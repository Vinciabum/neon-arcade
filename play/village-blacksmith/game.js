/* Village Blacksmith, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: village-blacksmith/three-LICENSE.txt */
(()=>{var Gp=Object.defineProperty;var Xp=(i,t,e)=>t in i?Gp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var tf=(i,t,e)=>Xp(i,typeof t!="symbol"?t+"":t,e);var sf="village-blacksmith/",ef="village-blacksmith-save",rf=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),El={},qp=i=>{let t=globalThis.VBS_ASSETS?.[i];return t?(El[i]||(El[i]=URL.createObjectURL(new Blob([rf(t[1])],{type:t[0]})),t[1]=null),El[i]):null},of="village-blacksmith-mute",af=i=>{try{return localStorage.getItem(i)}catch{return null}},lf=(i,t)=>{try{return localStorage.setItem(i,t),!0}catch{return!1}},dn=null,Ps=null,rs=af(of)==="1",nf=!1,cf=!1,Tl={},Ii=new Map;function Rl(){if(!dn){if(!cf)return null;let i=globalThis.AudioContext||globalThis.webkitAudioContext;if(!i)return null;dn=new i,Ps=dn.createGain(),Ps.gain.value=rs?0:1,Ps.connect(dn.destination)}if(dn.state!=="running"&&!document.hidden&&dn.resume().catch(()=>{}),globalThis.VBS_SOUNDS)for(let i in VBS_SOUNDS){let t=VBS_SOUNDS[i];t&&(VBS_SOUNDS[i]=null,dn.decodeAudioData(rf(t).buffer,e=>{Tl[i]=e;let n=Ii.get(i);n&&!n.src&&hf(i,n)},()=>{}))}return dn}function hf(i,t){let e=dn.createBufferSource(),n=dn.createGain();e.buffer=Tl[i],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(Ps),e.start(),t.src=e,t.loop||(e.onended=()=>{Ii.get(i)===t&&Ii.delete(i)})}var uf={play(i,{volume:t=1,loop:e=!1}={}){if(!Rl()&&!e)return;e&&uf.stop(i);let s={volume:t,loop:e,src:null};(e||!Ii.get(i)?.loop)&&Ii.set(i,s),Tl[i]?hf(i,s):e||Ii.delete(i)},stop(i){let t=Ii.get(i);if(t){Ii.delete(i);try{t.src?.stop()}catch{}}}},To={},Yp=i=>globalThis.VBS_ASSETS?.[i]?Promise.resolve():To[i]||(To[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=sf+i+".js",n.onload=()=>t(),n.onerror=()=>{delete To[i],n.remove(),e(new Error("load "+i))},document.head.append(n)}));globalThis.pogl={asset:qp,need:Yp,audio:uf,load:async()=>{try{return JSON.parse(af(ef))}catch{return null}},save:async i=>{lf(ef,JSON.stringify(i))}};var Al=document.getElementById("mute"),ff=()=>{Al.textContent=rs?"Sound off":"Sound on",Al.setAttribute("aria-pressed",String(!rs))};Al.onclick=()=>{rs=!rs,lf(of,rs?"1":"0"),Ps&&(Ps.gain.value=rs?0:1),ff()};ff();document.addEventListener("visibilitychange",()=>{dn&&(document.hidden?dn.suspend():dn.resume()).catch(()=>{})});for(let i of["pointerup","keydown"])addEventListener(i,()=>{cf=!0,Rl()},!0);function df(){if(nf)return;nf=!0;let i=document.createElement("script");i.src=sf+"sounds.js",i.onload=()=>{dn&&Rl()},document.head.append(i)}globalThis.__mkbot=(i=.8,t=0)=>{let e="",n=0,s=0,r=null,o=Math.random,a=(u,f,d,g)=>{let x=u.cam.t.clone().set(f,d,g),p=u.screen(x);return[p.x,p.y]},l=()=>[innerWidth/2,innerHeight*.45],c=(u,f,d=.02)=>{u.touch=!0,u.tap(f[0],f[1]),s=d},h=u=>(o()-.5)*5.2*u*Math.max(.05,1.12-i)**1.2;return(u,f)=>{if(u.state==="result"||u.state!=="play"){s=0;return}if(s>0)if(s-=f,s<=0)u.lift(),n=.05+(1-i)*.25+t*(.2+.25*o());else return;if((n-=f)>0)return;if(u.step!==e&&(e=u.step,t)){n=t*(e==="heat"?.8:1.8);return}let d=u.P,g=u.I,x=g.temp(),p=u.W,m=p.bar,v=u.step;n=.06+(1-i)*o()*.3;let _=()=>.18+i*.3;if(v==="heat"){if(d.out)return;let y=.93+h(.1);x<y-.03?(u.hold.on||u.tap(...l()),s=0,n=.05):(u.lift(),u.act("main"),n=.4);return}if(u.hold.on&&!["twist","quench","grind"].includes(v)&&u.lift(),["ham","bend","punch","twist","fold","bell"].includes(v)&&x<(v==="fold"?.72:.54)&&!(v==="punch"&&d.deep>.5)&&!d.end){u.lift(),u.act("fire"),n=.3;return}if(v==="ham"){let y={a:g.fill(!1),b:g.fill(!0)},R=d.edge?y.b:y.a,w=d.edge?y.a:y.b,C=.955-(1-i)*.12;if(R.got>C&&R.left<.2){if(w.got<C||w.left>=.2){if(u.it.sp.v)return u.act("turn")}else if(d.got>.72){u.act("main"),n=.3;return}}let U=R.need;if(U<0)return u.act("main");c(u,a(u,m.root.position.x+m.x[U]+h(.012),.7535,0),R.left<.25?.05:_());return}if(v==="bend"){let y=g.fillK();if(y.need<0||y.got>.95-(1-i)*.1)return d.got>.8?u.act("main"):0;let R=(y.need+.5)/60,w=g.kt[y.need]-g.k[y.need]>0?1:-1;if((d.flip?-1:1)!==w){u.act("turn"),n=.25;return}d.want=R+h(.02),d.moved=!0,c(u,a(u,.292,.77,0),y.left>.25?_():.06);return}if(v==="punch"){if(d.k>=u.it.marks.length)return;if(d.set)c(u,l(),_());else{let y=d.m;if(!y)return;c(u,a(u,y.x+h(.008),.7535,y.z+h(.008)),.03)}return}if(v==="twist"){let y=u.it.twist[2];d.q<y-.12+h(.4)?(u.hold.on||u.tap(...l()),n=.02):u.lift();return}if(v==="fold"){if(d.st===0){if(d.ready)return u.act("main");let y=9,R=30;for(let w=14;w<60;w++)g.u[w]<y&&(y=g.u[w],R=w);c(u,a(u,m.root.position.x+m.x[R],.7535,0),_())}else d.st===2&&c(u,a(u,m.root.position.x+m.x[34],.7535,0),_());return}if(v==="quench"){d.st===0?(x<.79+h(.08)&&u.tap(...l()),n=.03):d.st===1&&(x<.2+h(.08)&&u.lift(),n=.03);return}if(v==="grind"){let[y,R]=u.it.blade,w=9,C=0;for(let K=y*60|0;K<Math.min(60,R*60|0);K++){let b=g.p[K]+g.h[K]*.9;b<w&&(w=b,C=K)}let U=.14+.72*((C/60-y)/(R-y));u.hold.on?u.drag(innerWidth*U,innerHeight*.5):u.tap(innerWidth*U,innerHeight*.5),n=.18+o()*.1;return}if(v==="tune"){if(d.ok||d.end||d.lis>0)return;let y=d.n[d.k][1]*2-d.c;if(!y)return;let R=Math.abs(y);c(u,[innerWidth*(y>0?.75:.25),innerHeight*.5],R>=3?.45:R===2?.2:.02),n=.25;return}if(v==="bell"){for(let y of d.b){if(y[1]<=0)continue;let R=(y[0]+d.a)%(Math.PI*2);if(R>Math.PI&&(R-=Math.PI*2),R>-.16+h(.15)&&R<-.02){c(u,l(),.05),n=.2;return}}n=.016;return}v==="test"&&(c(u,l(),.05),n=.5)}};var Ro=new URLSearchParams(location.search);if(Ro.has("show")){let i=+(Ro.get("job")||9),t=+(Ro.get("at")||9);document.documentElement.classList.add("show"),pogl.load=async()=>({v:1,job:i,money:900,stars:Array(12).fill(0).map((a,l)=>l<i?3:0),up:{ham2:1,anvil:1}}),pogl.save=async()=>{},pogl.audio={play(){},stop(){}};for(let a of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(a,l=>{l.isTrusted&&(l.stopImmediatePropagation(),l.preventDefault())},!0);let e=document.getElementById("ui"),n=!1,s=null,r=!1;new MutationObserver(()=>{let a=e.querySelector('[data-id="start"]');a&&!n&&(n=!0,setTimeout(()=>a.click(),300)),n&&e.querySelector('.brief [data-id="ok"]')?.click()}).observe(e,{childList:!0,subtree:!0});let o=Ro.get("cam")?.split(",").map(Number);globalThis.__show=a=>{if(s=a,o){let h=a.camera,u=h.lookAt;h.lookAt=function(...f){if(a.game.state!=="play")return u.apply(this,f);this.position.set(o[0],o[1],o[2]),u.call(this,o[3],o[4],o[5])}}let l=globalThis.__mkbot(.95,.3),c=t;s.bot=(h,u)=>{if(h.state==="play"){if(!r){r=!0;for(let f=0;f<3600&&(h.step!=="ham"||(c-=1/60)>0)&&(l(h,1/60),h.update(1/60),h.state==="play");f++);}l(h,u)}}}}var Ph="169";var Kp=0,pf=1,Zp=2;var Ud=1,Lh=2,pi=3,ei=0,nn=1,Ie=2,ki=0,$s=1,qr=2,mf=3,gf=4,Nh=5,ds=100,$p=101,Jp=102,jp=103,Qp=104,tm=200,Dh=201,em=202,nm=203,uc=204,Yr=205,im=206,sm=207,rm=208,om=209,am=210,lm=211,cm=212,hm=213,um=214,fc=0,dc=1,pc=2,tr=3,mc=4,gc=5,xc=6,_c=7,Od=0,fm=1,dm=2,zi=0,pm=1,mm=2,gm=3,Uh=4,xm=5,_m=6,ym=7,xf="attached",vm="detached",Fd=300,er=301,nr=302,yc=303,vc=304,Za=306,gs=1e3,gi=1001,Kr=1002,en=1003,Oh=1004;var Ys=1005;var pn=1006,kr=1007;var ti=1008;var _i=1009,Bd=1010,kd=1011,Zr=1012,Fh=1013,xs=1014,Zn=1015,mo=1016,Bh=1017,kh=1018,ir=1020,zd=35902,Hd=1021,Vd=1022,Pn=1023,Wd=1024,Gd=1025,Js=1026,sr=1027,zh=1028,Hh=1029,Xd=1030,Vh=1031;var Wh=1033,ra=33776,oa=33777,aa=33778,la=33779,bc=35840,Mc=35841,Sc=35842,wc=35843,Ec=36196,Ac=37492,Tc=37496,Rc=37808,Cc=37809,Ic=37810,Pc=37811,Lc=37812,Nc=37813,Dc=37814,Uc=37815,Oc=37816,Fc=37817,Bc=37818,kc=37819,zc=37820,Hc=37821,ca=36492,Vc=36494,Wc=36495,qd=36283,Gc=36284,Xc=36285,qc=36286;var rr=2300,or=2301,Cl=2302,_f=2400,yf=2401,vf=2402,bm=2500;var Yd=0,$a=1,go=2,Mm=3200,Sm=3201;var Kd=0,wm=1,Fi="",tn="srgb",qe="srgb-linear",Gh="display-p3",Ja="display-p3-linear",ua="linear",Se="srgb",fa="rec709",da="p3";var Ls=7680;var bf=519,Em=512,Am=513,Tm=514,Zd=515,Rm=516,Cm=517,Im=518,Pm=519,Yc=35044,gr=35048;var Mf="300 es",xi=2e3,pa=2001,Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,zr=Math.PI/180,ar=180/Math.PI;function Ln(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Xh(i,t){return(i%t+t)%t}function Lm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nm(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function Dm(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function Um(i,t=1){return t-Math.abs(Xh(i,t*2)-t)}function Om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function km(i,t){return i+Math.random()*(t-i)}function zm(i){return i*(.5-Math.random())}function Hm(i){i!==void 0&&(Sf=i);let t=Sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vm(i){return i*zr}function Wm(i){return i*ar}function Gm(i){return(i&i-1)===0&&i!==0}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ym(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $d={DEG2RAD:zr,RAD2DEG:ar,generateUUID:Ln,clamp:ke,euclideanModulo:Xh,mapLinear:Lm,inverseLerp:Nm,lerp:Hr,damp:Dm,pingpong:Um,smoothstep:Om,smootherstep:Fm,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Hm,degToRad:Vm,radToDeg:Wm,isPowerOfTwo:Gm,ceilPowerOfTwo:Xm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Ym,normalize:me,denormalize:Kn},dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],_=s[4],y=s[7],R=s[2],w=s[5],C=s[8];return r[0]=o*x+a*v+l*R,r[3]=o*p+a*_+l*w,r[6]=o*m+a*y+l*C,r[1]=c*x+h*v+u*R,r[4]=c*p+h*_+u*w,r[7]=c*m+h*y+u*C,r[2]=f*x+d*v+g*R,r[5]=f*p+d*_+g*w,r[8]=f*m+d*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Il.makeScale(t,e)),this}rotate(t){return this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new jt;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Km(){let i=$r("canvas");return i.style.display="block",i}var wf={};function ha(i){i in wf||(wf[i]=!0,console.warn(i))}function Zm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $m(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ef=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Af=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cr={[qe]:{transfer:ua,primaries:fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[tn]:{transfer:Se,primaries:fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ja]:{transfer:ua,primaries:da,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Af),fromReference:i=>i.applyMatrix3(Ef)},[Gh]:{transfer:Se,primaries:da,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Af),fromReference:i=>i.applyMatrix3(Ef).convertLinearToSRGB()}},jm=new Set([qe,Ja]),ae={enabled:!0,_workingColorSpace:qe,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!jm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Cr[t].toReference,s=Cr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Cr[i].primaries},getTransfer:function(i){return i===Fi?ua:Cr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Cr[t].luminanceCoefficients)}};function js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Kc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=$r("canvas")),Ns.width=t.width,Ns.height=t.height;let n=Ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(js(e[n]/255)*255):e[n]=js(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qm=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t0=0,Ze=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=pn,o=ti,a=Pn,l=_i,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ln(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Fd;Ze.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,R=(m+1)/2,w=(h+f)/4,C=(u+x)/4,U=(g+p)/4;return _>y&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=C/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let R=Math.sqrt(_),w=Math.atan2(R,m*v);p=Math.sin(p*w)/R,a=Math.sin(a*w)/R}let y=a*v;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new N,Tf=new Ue,Nn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Io.subVectors(this.max,Ir),Ds.subVectors(t.a,Ir),Us.subVectors(t.b,Ir),Os.subVectors(t.c,Ir),Pi.subVectors(Us,Ds),Li.subVectors(Os,Us),os.subVectors(Ds,Os);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-os.z,os.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,os.z,0,-os.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-os.y,os.x,0];return!Dl(e,Ds,Us,Os,Io)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,Ds,Us,Os,Io))?!1:(Po.crossVectors(Pi,Li),e=[Po.x,Po.y,Po.z],Dl(e,Ds,Us,Os,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,Co=new Nn,Ds=new N,Us=new N,Os=new N,Pi=new N,Li=new N,os=new N,Ir=new N,Io=new N,Po=new N,as=new N;function Dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var e0=new Nn,Pr=new N,Ul=new N,Mn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Ul)),this.expandByPoint(Pr.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new N,Ol=new N,Lo=new N,Ni=new N,Fl=new N,No=new N,Bl=new N,_s=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=Ni.dot(this.direction),l=-Ni.dot(Lo),c=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(Lo,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){Fl.subVectors(e,t),No.subVectors(n,t),Bl.crossVectors(Fl,No);let o=this.direction.dot(Bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let l=a*this.direction.dot(No.crossVectors(Ni,No));if(l<0)return null;let c=a*this.direction.dot(Fl.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(Bl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Di.crossVectors(n,vn),Di.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Di.crossVectors(n,vn)),Di.normalize(),Do.crossVectors(vn,Di),s[0]=Di.x,s[4]=Do.x,s[8]=vn.x,s[1]=Di.y,s[5]=Do.y,s[9]=vn.y,s[2]=Di.z,s[6]=Do.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],_=n[7],y=n[11],R=n[15],w=s[0],C=s[4],U=s[8],K=s[12],b=s[1],A=s[5],V=s[9],G=s[13],j=s[2],st=s[6],X=s[10],at=s[14],$=s[3],ft=s[7],ut=s[11],nt=s[15];return r[0]=o*w+a*b+l*j+c*$,r[4]=o*C+a*A+l*st+c*ft,r[8]=o*U+a*V+l*X+c*ut,r[12]=o*K+a*G+l*at+c*nt,r[1]=h*w+u*b+f*j+d*$,r[5]=h*C+u*A+f*st+d*ft,r[9]=h*U+u*V+f*X+d*ut,r[13]=h*K+u*G+f*at+d*nt,r[2]=g*w+x*b+p*j+m*$,r[6]=g*C+x*A+p*st+m*ft,r[10]=g*U+x*V+p*X+m*ut,r[14]=g*K+x*G+p*at+m*nt,r[3]=v*w+_*b+y*j+R*$,r[7]=v*C+_*A+y*st+R*ft,r[11]=v*U+_*V+y*X+R*ut,r[15]=v*K+_*G+y*at+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,_=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,R=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,w=e*v+n*_+s*y+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=v*C,t[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*C,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*C,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*C,t[4]=_*C,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*C,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*C,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*C,t[8]=y*C,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*m-e*u*m)*C,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*C,t[12]=R*C,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*p+e*u*p)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=l*c,_=l*h,y=l*u,R=n.x,w=n.y,C=n.z;return s[0]=(1-(x+m))*R,s[1]=(d+y)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+_)*C,s[9]=(p-v)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let c=1/r,h=1/o,u=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===xi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,g,x;if(a===xi)g=(o+r)*u,x=-2*u;else if(a===pa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fs=new N,qn=new Bt,n0=new N(0,0,0),i0=new N(1,1,1),Di=new N,Do=new N,vn=new N,Rf=new Bt,Cf=new Ue,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,If=new N,Bs=new Ue,hi=new Bt,Uo=new N,Lr=new N,r0=new N,o0=new Ue,Pf=new N(1,0,0),Lf=new N(0,1,0),Nf=new N(0,0,1),Df={type:"added"},a0={type:"removed"},ks={type:"childadded",child:null},kl={type:"childremoved",child:null},we=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new sn,n=new Ue,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new jt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Lr,Uo,this.up):hi.lookAt(Uo,Lr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(hi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a0),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new N(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new N,ui=new N,zl=new N,fi=new N,zs=new N,Hs=new N,Uf=new N,Hl=new N,Vl=new N,Wl=new N,Gl=new le,Xl=new le,ql=new le,ps=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),ui.subVectors(n,e),zl.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(ui),l=Yn.dot(zl),c=ui.dot(ui),h=ui.dot(zl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Gl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),ui.subVectors(t,e),Yn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Yn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,n),Hs.subVectors(r,n),Hl.subVectors(t,n);let l=zs.dot(Hl),c=Hs.dot(Hl);if(l<=0&&c<=0)return e.copy(n);Vl.subVectors(t,s);let h=zs.dot(Vl),u=Hs.dot(Vl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(zs,o);Wl.subVectors(t,r);let d=zs.dot(Wl),g=Hs.dot(Wl);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Hs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Uf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Uf,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(zs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Xh(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yl(o,r,t+1/3),this.g=Yl(o,r,t),this.b=Yl(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=Pl(t.r),this.g=Pl(t.g),this.b=Pl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ae.fromWorkingColorSpace(Qe.copy(this),t),Math.round(ke(Qe.r*255,0,255))*65536+Math.round(ke(Qe.g*255,0,255))*256+Math.round(ke(Qe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=tn){ae.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Oo);let n=Hr(Ui.h,Oo.h,e),s=Hr(Ui.s,Oo.s,e),r=Hr(Ui.l,Oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ft;Ft.NAMES=jd;var l0=0,Sn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=$s,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=Yr,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new N,Fo=new dt,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}};var xa=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},c0=0,In=new Bt,Kl=new we,Vs=new N,bn=new Nn,Nr=new Nn,Ge=new N,de=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?_a:xa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(bn.min,Nr.min),bn.expandByPoint(Ge),Ge.addVectors(bn.max,Nr.max),bn.expandByPoint(Ge)):(bn.expandByPoint(Nr.min),bn.expandByPoint(Nr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),Ge.add(Vs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new N,l[U]=new N;let c=new N,h=new N,u=new N,f=new dt,d=new dt,g=new dt,x=new N,p=new N;function m(U,K,b){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,K),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,K),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[U].add(x),a[K].add(x),a[b].add(x),l[U].add(p),l[K].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,K=v.length;U<K;++U){let b=v[U],A=b.start,V=b.count;for(let G=A,j=A+V;G<j;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let _=new N,y=new N,R=new N,w=new N;function C(U){R.fromBufferAttribute(s,U),w.copy(R);let K=a[U];_.copy(K),_.sub(R.multiplyScalar(R.dot(K))).normalize(),y.crossVectors(w,K);let A=y.dot(l[U])<0?-1:1;o.setXYZW(U,_.x,_.y,_.z,A)}for(let U=0,K=v.length;U<K;++U){let b=v[U],A=b.start,V=b.count;for(let G=A,j=A+V;G<j;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new Bt,ls=new _s,Bo=new Mn,Ff=new N,ko=new N,zo=new N,Ho=new N,Zl=new N,Vo=new N,Bf=new N,Wo=new N,$t=class extends we{constructor(t=new de,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Zl.fromBufferAttribute(u,t),o?Vo.addScaledVector(Zl,h):Vo.addScaledVector(Zl.sub(e),h))}e.add(Vo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Bo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Bo,Ff)===null||ls.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Of.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,R=_;y<R;y+=3){let w=a.getX(y),C=a.getX(y+1),U=a.getX(y+2);s=Go(this,m,t,n,c,h,u,w,C,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=Go(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,R=_;y<R;y+=3){let w=y,C=y+1,U=y+2;s=Go(this,m,t,n,c,h,u,w,C,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,_=p+1,y=p+2;s=Go(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function h0(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ei,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ko),i.getVertexPosition(l,zo),i.getVertexPosition(c,Ho);let h=h0(i,t,e,n,ko,zo,Ho,Bf);if(h){let u=new N;ps.getBarycoord(Bf,ko,zo,Ho,u),s&&(h.uv=ps.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=ps.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=ps.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};ps.getNormal(ko,zo,Ho,f.normal),h.face=f,h.barycoord=u}return h}var Vi=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,p,m,v,_,y,R,w,C,U,K){let b=y/C,A=R/U,V=y/2,G=R/2,j=w/2,st=C+1,X=U+1,at=0,$=0,ft=new N;for(let ut=0;ut<X;ut++){let nt=ut*A-G;for(let kt=0;kt<st;kt++){let Nt=kt*b-V;ft[x]=Nt*v,ft[p]=nt*_,ft[m]=j,c.push(ft.x,ft.y,ft.z),ft[x]=0,ft[p]=0,ft[m]=w>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(kt/C),u.push(1-ut/U),at+=1}}for(let ut=0;ut<U;ut++)for(let nt=0;nt<C;nt++){let kt=f+nt+st*ut,Nt=f+nt+st*(ut+1),Q=f+(nt+1)+st*(ut+1),ot=f+(nt+1)+st*ut;l.push(kt,Nt,ot),l.push(Nt,Q,ot),$+=6}a.addGroup(d,$,K),d+=$,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function u0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var f0={clone:lr,merge:cn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ya=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new N,kf=new dt,zf=new dt,ze=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,kf,zf),e.subVectors(zf,kf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Gs=1,Jc=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Ws,Gs,t,e);s.layers=this.layers,this.add(s);let r=new ze(Ws,Gs,t,e);r.layers=this.layers,this.add(r);let o=new ze(Ws,Gs,t,e);o.layers=this.layers,this.add(o);let a=new ze(Ws,Gs,t,e);a.layers=this.layers,this.add(a);let l=new ze(Ws,Gs,t,e);l.layers=this.layers,this.add(l);let c=new ze(Ws,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},va=class extends Ze{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ki});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=pn),new Jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$l=new N,m0=new N,g0=new jt,mi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g0.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Mn,Xo=new N,jr=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,p-d,y-m).normalize(),n[1].setComponents(l+r,f+c,p+d,y+m).normalize(),n[2].setComponents(l+o,f+h,p+g,y+v).normalize(),n[3].setComponents(l-o,f-h,p-g,y-v).normalize(),n[4].setComponents(l-a,f-u,p-x,y-_).normalize(),e===xi)n[5].setComponents(l+a,f+u,p+x,y+_).normalize();else if(e===pa)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hn=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),R=v+1+c*(m+1),w=v+1+c*m;d.push(_,y,w),d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,V0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`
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
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`struct PhysicalMaterial {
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
}`,xg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Ax=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:_0,alphahash_pars_fragment:y0,alphamap_fragment:v0,alphamap_pars_fragment:b0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:w0,aomap_pars_fragment:E0,batching_pars_vertex:A0,batching_vertex:T0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:I0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:O0,color_fragment:F0,color_pars_fragment:B0,color_pars_vertex:k0,color_vertex:z0,common:H0,cube_uv_reflection_fragment:V0,defaultnormal_vertex:W0,displacementmap_pars_vertex:G0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:K0,colorspace_pars_fragment:Z0,envmap_fragment:$0,envmap_common_pars_fragment:J0,envmap_pars_fragment:j0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:hg,envmap_vertex:tg,fog_vertex:eg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:fg,lights_phong_fragment:dg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:xg,lights_fragment_maps:_g,lights_fragment_end:yg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:wg,map_pars_fragment:Eg,map_particle_fragment:Ag,map_particle_pars_fragment:Tg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Ig,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Dg,normal_fragment_begin:Ug,normal_fragment_maps:Og,normal_pars_fragment:Fg,normal_pars_vertex:Bg,normal_vertex:kg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Gg,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Kg,dithering_fragment:Zg,dithering_pars_fragment:$g,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ox,specularmap_fragment:ax,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:fx,uv_pars_fragment:dx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:_x,backgroundCube_vert:yx,backgroundCube_frag:vx,cube_vert:bx,cube_frag:Mx,depth_vert:Sx,depth_frag:wx,distanceRGBA_vert:Ex,distanceRGBA_frag:Ax,equirect_vert:Tx,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Ix,meshbasic_vert:Px,meshbasic_frag:Lx,meshlambert_vert:Nx,meshlambert_frag:Dx,meshmatcap_vert:Ux,meshmatcap_frag:Ox,meshnormal_vert:Fx,meshnormal_frag:Bx,meshphong_vert:kx,meshphong_frag:zx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:Wx,meshtoon_frag:Gx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Kx,sprite_vert:Zx,sprite_frag:$x},yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Qn={basic:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:cn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:cn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:cn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:cn([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:cn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:cn([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:cn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:cn([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:cn([yt.common,yt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:cn([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Qn.physical={uniforms:cn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var qo={r:0,b:0,g:0},hs=new sn,Jx=new Bt;function jx(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=g(v);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Za)?(h===void 0&&(h=new $t(new Vi(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:lr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(_.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(hs)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==Se,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new hn(2,2),new Xe({name:"BackgroundMaterial",uniforms:lr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(qo,Qd(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:p}}function Qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,A,V,G,j){let st=!1,X=u(G,V,A);r!==X&&(r=X,c(r.object)),st=d(b,G,V,j),st&&g(b,G,V,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(b,A,V,G),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,A,V){let G=V.wireframe===!0,j=n[b.id];j===void 0&&(j={},n[b.id]=j);let st=j[A.id];st===void 0&&(st={},j[A.id]=st);let X=st[G];return X===void 0&&(X=f(l()),st[G]=X),X}function f(b){let A=[],V=[],G=[];for(let j=0;j<e;j++)A[j]=0,V[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:V,attributeDivisors:G,object:b,attributes:{},index:null}}function d(b,A,V,G){let j=r.attributes,st=A.attributes,X=0,at=V.getAttributes();for(let $ in at)if(at[$].location>=0){let ut=j[$],nt=st[$];if(nt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),ut===void 0||ut.attribute!==nt||nt&&ut.data!==nt.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function g(b,A,V,G){let j={},st=A.attributes,X=0,at=V.getAttributes();for(let $ in at)if(at[$].location>=0){let ut=st[$];ut===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));let nt={};nt.attribute=ut,ut&&ut.data&&(nt.data=ut.data),j[$]=nt,X++}r.attributes=j,r.attributesNum=X,r.index=G}function x(){let b=r.newAttributes;for(let A=0,V=b.length;A<V;A++)b[A]=0}function p(b){m(b,0)}function m(b,A){let V=r.newAttributes,G=r.enabledAttributes,j=r.attributeDivisors;V[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),j[b]!==A&&(i.vertexAttribDivisor(b,A),j[b]=A)}function v(){let b=r.newAttributes,A=r.enabledAttributes;for(let V=0,G=A.length;V<G;V++)A[V]!==b[V]&&(i.disableVertexAttribArray(V),A[V]=0)}function _(b,A,V,G,j,st,X){X===!0?i.vertexAttribIPointer(b,A,V,j,st):i.vertexAttribPointer(b,A,V,G,j,st)}function y(b,A,V,G){x();let j=G.attributes,st=V.getAttributes(),X=A.defaultAttributeValues;for(let at in st){let $=st[at];if($.location>=0){let ft=j[at];if(ft===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){let ut=ft.normalized,nt=ft.itemSize,kt=t.get(ft);if(kt===void 0)continue;let Nt=kt.buffer,Q=kt.type,ot=kt.bytesPerElement,pt=Q===i.INT||Q===i.UNSIGNED_INT||ft.gpuType===Fh;if(ft.isInterleavedBufferAttribute){let mt=ft.data,Ct=mt.stride,St=ft.offset;if(mt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<$.locationSize;Ht++)m($.location+Ht,mt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ht=0;Ht<$.locationSize;Ht++)p($.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let Ht=0;Ht<$.locationSize;Ht++)_($.location+Ht,nt/$.locationSize,Q,ut,Ct*ot,(St+nt/$.locationSize*Ht)*ot,pt)}else{if(ft.isInstancedBufferAttribute){for(let mt=0;mt<$.locationSize;mt++)m($.location+mt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let mt=0;mt<$.locationSize;mt++)p($.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let mt=0;mt<$.locationSize;mt++)_($.location+mt,nt/$.locationSize,Q,ut,nt*ot,nt/$.locationSize*mt*ot,pt)}}else if(X!==void 0){let ut=X[at];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv($.location,ut);break;case 3:i.vertexAttrib3fv($.location,ut);break;case 4:i.vertexAttrib4fv($.location,ut);break;default:i.vertexAttrib1fv($.location,ut)}}}}v()}function R(){U();for(let b in n){let A=n[b];for(let V in A){let G=A[V];for(let j in G)h(G[j].object),delete G[j];delete A[V]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let V in A){let G=A[V];for(let j in G)h(G[j].object),delete G[j];delete A[V]}delete n[b.id]}function C(b){for(let A in n){let V=n[A];if(V[b.id]===void 0)continue;let G=V[b.id];for(let j in G)h(G[j].object),delete G[j];delete V[b.id]}}function U(){K(),o=!0,r!==s&&(r=s,c(r.object))}function K(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:K,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function t_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];for(let x=0;x<f.length;x++)e.update(g,n,f[x])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==_i&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Zn&&!U)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:w}}function n_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(g,f,_,d);for(let R=0;R!==_;++R)y[R]=e[R];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function i_(i){let t=new WeakMap;function e(o,a){return a===yc?o.mapping=er:a===vc&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yc||a===vc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cr=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,Hf=[.125,.215,.35,.446,.526,.582],ms=20,Jl=new cr,Vf=new Ft,jl=null,Ql=0,tc=0,ec=!1,fs=(1+Math.sqrt(5))/2,Xs=1/fs,Wf=[new N(-fs,Xs,0),new N(fs,Xs,0),new N(-Xs,0,fs),new N(Xs,0,fs),new N(0,fs,-Xs),new N(0,fs,Xs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jl,Ql,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,Yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:mo,format:Pn,colorSpace:qe,depthBuffer:!1},s=Gf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s_(r)),this._blurMaterial=r_(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Jl)}_sceneToCubeUV(t,e,n,s){let a=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vf),h.toneMapping=zi,h.autoClear=!1;let d=new rn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new $t(new Vi,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Vf),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Yo(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Jl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wf[(s-r-1)%Wf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ms-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ms;p>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ms}`);let m=[],v=0;for(let C=0;C<ms;++C){let U=C/x,K=Math.exp(-U*U/2);m.push(K),C===0?v+=K:C<p&&(v+=2*K)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],R=3*y*(s>_-Ks?s-_+Ks:0),w=4*(this._cubeSize-y);Yo(e,R,w,3*y,2*y),l.setRenderTarget(e),l.render(u,Jl)}};function s_(i){let t=[],e=[],n=[],s=i,r=i-Ks+1+Hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ks?l=Hf[o-i+Ks-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),_=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,U=w>2?0:-1,K=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];v.set(K,x*g*w),_.set(f,p*g*w);let b=[w,w,w,w,w,w];y.set(b,m*g*w)}let R=new de;R.setAttribute("position",new ge(v,x)),R.setAttribute("uv",new ge(_,p)),R.setAttribute("faceIndex",new ge(y,m)),t.push(R),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gf(i,t,e){let n=new yi(i,t,e);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function r_(i,t,e){let n=new Float32Array(ms),s=new N(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Xf(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function qf(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function o_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===yc||l===vc,h=l===er||l===nr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new hr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new hr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function a_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ha("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let R=v[_+0],w=v[_+1],C=v[_+2];f.push(R,w,w,C,C,R)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let R=_+0,w=_+1,C=_+2;f.push(R,w,w,C,C,R)}}else return;let p=new(Jd(f)?_a:xa)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function c_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v];for(let v=0;v<x.length;v++)e.update(m,n,x[v])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function h_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u_(i,t,e){let n=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let K=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",K)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*R*4*u),C=new ga(w,y,R,u);C.type=Zn,C.needsUpdate=!0;let U=_*4;for(let b=0;b<u;b++){let A=p[b],V=m[b],G=v[b],j=y*R*4*b;for(let st=0;st<A.count;st++){let X=st*U;d===!0&&(s.fromBufferAttribute(A,st),w[j+X+0]=s.x,w[j+X+1]=s.y,w[j+X+2]=s.z,w[j+X+3]=0),g===!0&&(s.fromBufferAttribute(V,st),w[j+X+4]=s.x,w[j+X+5]=s.y,w[j+X+6]=s.z,w[j+X+7]=0),x===!0&&(s.fromBufferAttribute(G,st),w[j+X+8]=s.x,w[j+X+9]=s.y,w[j+X+10]=s.z,w[j+X+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new dt(y,R)},n.set(a,f),a.addEventListener("dispose",K)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function f_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ba=class extends Ze{constructor(t,e,n,s,r,o,a,l,c,h=Js){if(h!==Js&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Js&&(n=xs),n===void 0&&h===sr&&(n=ir),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ep=new Ze,Yf=new ba(1,1),np=new ga,ip=new $c,sp=new va,Kf=[],Zf=[],$f=new Float32Array(16),Jf=new Float32Array(9),jf=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ja(i,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;jf.set(n),i.uniformMatrix2fv(this.addr,!1,jf),Ve(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),Ve(e,n)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),Ve(e,n)}}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yf.compareFunction=Zd,r=Yf):r=ep,e.setTexture2D(t||r,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sp,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function L_(i){switch(i){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return E_;case 36295:return A_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}function N_(i,t){i.uniform1fv(this.addr,t)}function D_(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function O_(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k_(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function H_(i,t){i.uniform2iv(this.addr,t)}function V_(i,t){i.uniform3iv(this.addr,t)}function W_(i,t){i.uniform4iv(this.addr,t)}function G_(i,t){i.uniform1uiv(this.addr,t)}function X_(i,t){i.uniform2uiv(this.addr,t)}function q_(i,t){i.uniform3uiv(this.addr,t)}function Y_(i,t){i.uniform4uiv(this.addr,t)}function K_(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ep,r[o])}function Z_(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ip,r[o])}function $_(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sp,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||np,r[o])}function j_(i){switch(i){case 5126:return N_;case 35664:return D_;case 35665:return U_;case 35666:return O_;case 35674:return F_;case 35675:return B_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return G_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return J_}}var Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L_(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j_(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Qf(i,t){i.seq.push(t),i.map[t.id]=t}function Q_(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),o=nc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qf(e,c===void 0?new Qc(a,i,t):new th(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new eh(a),Qf(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function td(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ty=37297,ey=0;function ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function iy(i){let t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(i),n;switch(t===e?n="":t===da&&e===fa?n="LinearDisplayP3ToLinearSRGB":t===fa&&e===da&&(n="LinearSRGBToLinearDisplayP3"),i){case qe:case Ja:return[n,"LinearTransferOETF"];case tn:case Gh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(t),o)}else return s}function sy(i,t){let e=iy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ry(i,t){let e;switch(t){case pm:e="Linear";break;case mm:e="Reinhard";break;case gm:e="Cineon";break;case Uh:e="ACESFilmic";break;case _m:e="AgX";break;case ym:e="Neutral";break;case xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new N;function oy(){ae.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(hy,fy)}var uy=new Map;function fy(i,t){let e=Jt[t];if(e===void 0){let n=uy.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nh(e)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(dy,py)}function py(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function my(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function gy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function _y(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Od:t="ENVMAP_BLENDING_MULTIPLY";break;case fm:t="ENVMAP_BLENDING_MIX";break;case dm:t="ENVMAP_BLENDING_ADD";break}return t}function yy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=my(e),c=gy(e),h=xy(e),u=_y(e),f=yy(e),d=ay(e),g=ly(r),x=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(p=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==zi?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,sy("linearToOutputTexel",e.outputColorSpace),oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=nh(o),o=nd(o,e),o=id(o,e),a=nh(a),a=nd(a,e),a=id(a,e),o=sd(o),a=sd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+p+o,y=v+m+a,R=td(s,s.VERTEX_SHADER,_),w=td(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(R).trim(),j=s.getShaderInfoLog(w).trim(),st=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,w);else{let at=ed(s,R,"vertex"),$=ed(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+at+`
`+$)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||j==="")&&(X=!1);X&&(A.diagnostics={runnable:st,programLog:V,vertexShader:{log:G,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(R),s.deleteShader(w),U=new Qs(s,x),K=cy(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let K;this.getAttributes=function(){return K===void 0&&C(this),K};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,ty)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}var by=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function My(i,t,e,n,s,r,o){let a=new Jr,l=new ih,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,A,V,G,j){let st=G.fog,X=j.geometry,at=b.isMeshStandardMaterial?G.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||at),ft=$&&$.mapping===Za?$.image.height:null,ut=x[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=nt!==void 0?nt.length:0,Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let Q,ot,pt,mt;if(ut){let ne=Qn[ut];Q=ne.vertexShader,ot=ne.fragmentShader}else Q=b.vertexShader,ot=b.fragmentShader,l.update(b),pt=l.getVertexShaderID(b),mt=l.getFragmentShaderID(b);let Ct=i.getRenderTarget(),St=j.isInstancedMesh===!0,Ht=j.isBatchedMesh===!0,re=!!b.map,Vt=!!b.matcap,F=!!$,Ae=!!b.aoMap,Dt=!!b.lightMap,zt=!!b.bumpMap,It=!!b.normalMap,oe=!!b.displacementMap,Ut=!!b.emissiveMap,I=!!b.metalnessMap,E=!!b.roughnessMap,H=b.anisotropy>0,Z=b.clearcoat>0,D=b.dispersion>0,z=b.iridescence>0,tt=b.sheen>0,et=b.transmission>0,lt=H&&!!b.anisotropyMap,Ot=Z&&!!b.clearcoatMap,rt=Z&&!!b.clearcoatNormalMap,gt=Z&&!!b.clearcoatRoughnessMap,Tt=z&&!!b.iridescenceMap,bt=z&&!!b.iridescenceThicknessMap,ht=tt&&!!b.sheenColorMap,Zt=tt&&!!b.sheenRoughnessMap,qt=!!b.specularMap,M=!!b.specularColorMap,S=!!b.specularIntensityMap,L=et&&!!b.transmissionMap,P=et&&!!b.thicknessMap,O=!!b.gradientMap,W=!!b.alphaMap,J=b.alphaTest>0,xt=!!b.alphaHash,Mt=!!b.extensions,Kt=zi;b.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Lt={shaderID:ut,shaderType:b.type,shaderName:b.name,vertexShader:Q,fragmentShader:ot,defines:b.defines,customVertexShaderID:pt,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Ht,batchingColor:Ht&&j._colorsTexture!==null,instancing:St,instancingColor:St&&j.instanceColor!==null,instancingMorph:St&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:qe,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:Vt,envMap:F,envMapMode:F&&$.mapping,envMapCubeUVHeight:ft,aoMap:Ae,lightMap:Dt,bumpMap:zt,normalMap:It,displacementMap:d&&oe,emissiveMap:Ut,normalMapObjectSpace:It&&b.normalMapType===wm,normalMapTangentSpace:It&&b.normalMapType===Kd,metalnessMap:I,roughnessMap:E,anisotropy:H,anisotropyMap:lt,clearcoat:Z,clearcoatMap:Ot,clearcoatNormalMap:rt,clearcoatRoughnessMap:gt,dispersion:D,iridescence:z,iridescenceMap:Tt,iridescenceThicknessMap:bt,sheen:tt,sheenColorMap:ht,sheenRoughnessMap:Zt,specularMap:qt,specularColorMap:M,specularIntensityMap:S,transmission:et,transmissionMap:L,thicknessMap:P,gradientMap:O,opaque:b.transparent===!1&&b.blending===$s&&b.alphaToCoverage===!1,alphaMap:W,alphaTest:J,alphaHash:xt,combine:b.combine,mapUv:re&&p(b.map.channel),aoMapUv:Ae&&p(b.aoMap.channel),lightMapUv:Dt&&p(b.lightMap.channel),bumpMapUv:zt&&p(b.bumpMap.channel),normalMapUv:It&&p(b.normalMap.channel),displacementMapUv:oe&&p(b.displacementMap.channel),emissiveMapUv:Ut&&p(b.emissiveMap.channel),metalnessMapUv:I&&p(b.metalnessMap.channel),roughnessMapUv:E&&p(b.roughnessMap.channel),anisotropyMapUv:lt&&p(b.anisotropyMap.channel),clearcoatMapUv:Ot&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&p(b.sheenRoughnessMap.channel),specularMapUv:qt&&p(b.specularMap.channel),specularColorMapUv:M&&p(b.specularColorMap.channel),specularIntensityMapUv:S&&p(b.specularIntensityMap.channel),transmissionMapUv:L&&p(b.transmissionMap.channel),thicknessMapUv:P&&p(b.thicknessMap.channel),alphaMapUv:W&&p(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(It||H),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!X.attributes.uv&&(re||W),fog:!!st,useFog:b.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:j.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:Nt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ie,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&b.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function v(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let V in b.defines)A.push(V),A.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(_(A,b),y(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function _(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function y(b,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),b.push(a.mask)}function R(b){let A=x[b.type],V;if(A){let G=Qn[A];V=f0.clone(G.uniforms)}else V=b.uniforms;return V}function w(b,A){let V;for(let G=0,j=h.length;G<j;G++){let st=h[G];if(st.cacheKey===A){V=st,++V.usedTimes;break}}return V===void 0&&(V=new vy(i,A,b,r),h.push(V)),V}function C(b){if(--b.usedTimes===0){let A=h.indexOf(b);h[A]=h[h.length-1],h.pop(),b.destroy()}}function U(b){l.remove(b)}function K(){l.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:R,acquireProgram:w,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:K}}function Sy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||wy),n.length>1&&n.sort(f||od),s.length>1&&s.sort(f||od)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ry=0;function Cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iy(i){let t=new Ay,e=Ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Bt,o=new Bt;function a(c){let h=0,u=0,f=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,_=0,y=0,R=0,w=0,C=0;c.sort(Cy);for(let K=0,b=c.length;K<b;K++){let A=c[K],V=A.color,G=A.intensity,j=A.distance,st=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=V.r*G,u+=V.g*G,f+=V.b*G;else if(A.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(A.sh.coefficients[X],G);C++}else if(A.isDirectionalLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let at=A.shadow,$=e.get(A);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=X,d++}else if(A.isSpotLight){let X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(V).multiplyScalar(G),X.distance=j,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,n.spot[x]=X;let at=A.shadow;if(A.map&&(n.spotLightMap[R]=A.map,R++,at.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[x]=at.matrix,A.castShadow){let $=e.get(A);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=st,y++}x++}else if(A.isRectAreaLight){let X=t.get(A);X.color.copy(V).multiplyScalar(G),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=X,p++}else if(A.isPointLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let at=A.shadow,$=e.get(A);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,$.shadowCameraNear=at.camera.near,$.shadowCameraFar=at.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=X,g++}else if(A.isHemisphereLight){let X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(G),X.groundColor.copy(A.groundColor).multiplyScalar(G),n.hemi[m]=X,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==p||U.hemiLength!==m||U.numDirectionalShadows!==v||U.numPointShadows!==_||U.numSpotShadows!==y||U.numSpotMaps!==R||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=p,U.hemiLength=m,U.numDirectionalShadows=v,U.numPointShadows=_,U.numSpotShadows=y,U.numSpotMaps=R,U.numLightProbes=C,n.version=Ry++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function ld(i){let t=new Iy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Py(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ld(i),t.set(s,[a])):r>=o.length?(a=new ld(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rh=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`;function Dy(i,t,e){let n=new jr,s=new dt,r=new dt,o=new le,a=new rh({depthPacking:Sm}),l=new oh,c={},h=e.maxTextureSize,u={[ei]:nn,[nn]:ei,[Ie]:Ie},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Ly,fragmentShader:Ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let m=this.type;this.render=function(w,C,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let K=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ki),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=m!==pi&&this.type===pi,j=m===pi&&this.type!==pi;for(let st=0,X=w.length;st<X;st++){let at=w[st],$=at.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ft=$.getFrameExtents();if(s.multiply(ft),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,$.mapSize.y=r.y)),$.map===null||G===!0||j===!0){let nt=this.type!==pi?{minFilter:en,magFilter:en}:{};$.map!==null&&$.map.dispose(),$.map=new yi(s.x,s.y,nt),$.map.texture.name=at.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ut=$.getViewportCount();for(let nt=0;nt<ut;nt++){let kt=$.getViewport(nt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),V.viewport(o),$.updateMatrices(at,nt),n=$.getFrustum(),y(C,U,$.camera,at,this.type)}$.isPointLightShadow!==!0&&this.type===pi&&v($,U),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(K,b,A)};function v(w,C){let U=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,U,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,U,d,x,null)}function _(w,C,U,K){let b=null,A=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)b=A;else if(b=U.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let V=b.uuid,G=C.uuid,j=c[V];j===void 0&&(j={},c[V]=j);let st=j[G];st===void 0&&(st=b.clone(),j[G]=st,C.addEventListener("dispose",R)),b=st}if(b.visible=C.visible,b.wireframe=C.wireframe,K===pi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=i.properties.get(b);V.light=U}return b}function y(w,C,U,K,b){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===pi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let G=t.update(w),j=w.material;if(Array.isArray(j)){let st=G.groups;for(let X=0,at=st.length;X<at;X++){let $=st[X],ft=j[$.materialIndex];if(ft&&ft.visible){let ut=_(w,ft,K,b);w.onBeforeShadow(i,w,C,U,G,ut,$),i.renderBufferDirect(U,null,G,ut,w,$),w.onAfterShadow(i,w,C,U,G,ut,$)}}}else if(j.visible){let st=_(w,j,K,b);w.onBeforeShadow(i,w,C,U,G,st,null),i.renderBufferDirect(U,null,G,st,w,null),w.onAfterShadow(i,w,C,U,G,st,null)}}let V=w.children;for(let G=0,j=V.length;G<j;G++)y(V[G],C,U,K,b)}function R(w){w.target.removeEventListener("dispose",R);for(let U in c){let K=c[U],b=w.target.uuid;b in K&&(K[b].dispose(),delete K[b])}}}var Uy={[fc]:dc,[pc]:xc,[mc]:_c,[tr]:gc,[dc]:fc,[xc]:pc,[_c]:mc,[gc]:tr};function Oy(i){function t(){let S=!1,L=new le,P=null,O=new le(0,0,0,0);return{setMask:function(W){P!==W&&!S&&(i.colorMask(W,W,W,W),P=W)},setLocked:function(W){S=W},setClear:function(W,J,xt,Mt,Kt){Kt===!0&&(W*=Mt,J*=Mt,xt*=Mt),L.set(W,J,xt,Mt),O.equals(L)===!1&&(i.clearColor(W,J,xt,Mt),O.copy(L))},reset:function(){S=!1,P=null,O.set(-1,0,0,0)}}}function e(){let S=!1,L=!1,P=null,O=null,W=null;return{setReversed:function(J){L=J},setTest:function(J){J?pt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(J){P!==J&&!S&&(i.depthMask(J),P=J)},setFunc:function(J){if(L&&(J=Uy[J]),O!==J){switch(J){case fc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=J}},setLocked:function(J){S=J},setClear:function(J){W!==J&&(i.clearDepth(J),W=J)},reset:function(){S=!1,P=null,O=null,W=null}}}function n(){let S=!1,L=null,P=null,O=null,W=null,J=null,xt=null,Mt=null,Kt=null;return{setTest:function(Lt){S||(Lt?pt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Lt){L!==Lt&&!S&&(i.stencilMask(Lt),L=Lt)},setFunc:function(Lt,ne,xn){(P!==Lt||O!==ne||W!==xn)&&(i.stencilFunc(Lt,ne,xn),P=Lt,O=ne,W=xn)},setOp:function(Lt,ne,xn){(J!==Lt||xt!==ne||Mt!==xn)&&(i.stencilOp(Lt,ne,xn),J=Lt,xt=ne,Mt=xn)},setLocked:function(Lt){S=Lt},setClear:function(Lt){Kt!==Lt&&(i.clearStencil(Lt),Kt=Lt)},reset:function(){S=!1,L=null,P=null,O=null,W=null,J=null,xt=null,Mt=null,Kt=null}}}let s=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,v=null,_=null,y=null,R=null,w=new Ft(0,0,0),C=0,U=!1,K=null,b=null,A=null,V=null,G=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,X=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(at)[1]),st=X>=1):at.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),st=X>=2);let $=null,ft={},ut=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),kt=new le().fromArray(ut),Nt=new le().fromArray(nt);function Q(S,L,P,O){let W=new Uint8Array(4),J=i.createTexture();i.bindTexture(S,J),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<P;xt++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(L+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return J}let ot={};ot[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),r.setFunc(tr),Dt(!1),zt(pf),pt(i.CULL_FACE),F(ki);function pt(S){c[S]!==!0&&(i.enable(S),c[S]=!0)}function mt(S){c[S]!==!1&&(i.disable(S),c[S]=!1)}function Ct(S,L){return h[S]!==L?(i.bindFramebuffer(S,L),h[S]=L,S===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=L),S===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=L),!0):!1}function St(S,L){let P=f,O=!1;if(S){P=u.get(L),P===void 0&&(P=[],u.set(L,P));let W=S.textures;if(P.length!==W.length||P[0]!==i.COLOR_ATTACHMENT0){for(let J=0,xt=W.length;J<xt;J++)P[J]=i.COLOR_ATTACHMENT0+J;P.length=W.length,O=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,O=!0);O&&i.drawBuffers(P)}function Ht(S){return d!==S?(i.useProgram(S),d=S,!0):!1}let re={[ds]:i.FUNC_ADD,[$p]:i.FUNC_SUBTRACT,[Jp]:i.FUNC_REVERSE_SUBTRACT};re[jp]=i.MIN,re[Qp]=i.MAX;let Vt={[tm]:i.ZERO,[Dh]:i.ONE,[em]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[am]:i.SRC_ALPHA_SATURATE,[rm]:i.DST_COLOR,[im]:i.DST_ALPHA,[nm]:i.ONE_MINUS_SRC_COLOR,[Yr]:i.ONE_MINUS_SRC_ALPHA,[om]:i.ONE_MINUS_DST_COLOR,[sm]:i.ONE_MINUS_DST_ALPHA,[lm]:i.CONSTANT_COLOR,[cm]:i.ONE_MINUS_CONSTANT_COLOR,[hm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function F(S,L,P,O,W,J,xt,Mt,Kt,Lt){if(S===ki){g===!0&&(mt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),S!==Nh){if(S!==x||Lt!==U){if((p!==ds||_!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,_=ds),Lt)switch(S){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qr:i.blendFunc(i.ONE,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}m=null,v=null,y=null,R=null,w.set(0,0,0),C=0,x=S,U=Lt}return}W=W||L,J=J||P,xt=xt||O,(L!==p||W!==_)&&(i.blendEquationSeparate(re[L],re[W]),p=L,_=W),(P!==m||O!==v||J!==y||xt!==R)&&(i.blendFuncSeparate(Vt[P],Vt[O],Vt[J],Vt[xt]),m=P,v=O,y=J,R=xt),(Mt.equals(w)===!1||Kt!==C)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Kt),w.copy(Mt),C=Kt),x=S,U=!1}function Ae(S,L){S.side===Ie?mt(i.CULL_FACE):pt(i.CULL_FACE);let P=S.side===nn;L&&(P=!P),Dt(P),S.blending===$s&&S.transparent===!1?F(ki):F(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),r.setFunc(S.depthFunc),r.setTest(S.depthTest),r.setMask(S.depthWrite),s.setMask(S.colorWrite);let O=S.stencilWrite;o.setTest(O),O&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),oe(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(S){K!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),K=S)}function zt(S){S!==Kp?(pt(i.CULL_FACE),S!==b&&(S===pf?i.cullFace(i.BACK):S===Zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),b=S}function It(S){S!==A&&(st&&i.lineWidth(S),A=S)}function oe(S,L,P){S?(pt(i.POLYGON_OFFSET_FILL),(V!==L||G!==P)&&(i.polygonOffset(L,P),V=L,G=P)):mt(i.POLYGON_OFFSET_FILL)}function Ut(S){S?pt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function I(S){S===void 0&&(S=i.TEXTURE0+j-1),$!==S&&(i.activeTexture(S),$=S)}function E(S,L,P){P===void 0&&($===null?P=i.TEXTURE0+j-1:P=$);let O=ft[P];O===void 0&&(O={type:void 0,texture:void 0},ft[P]=O),(O.type!==S||O.texture!==L)&&($!==P&&(i.activeTexture(P),$=P),i.bindTexture(S,L||ot[S]),O.type=S,O.texture=L)}function H(){let S=ft[$];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function D(){try{i.compressedTexImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function z(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function tt(){try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function bt(S){kt.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),kt.copy(S))}function ht(S){Nt.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),Nt.copy(S))}function Zt(S,L){let P=l.get(L);P===void 0&&(P=new WeakMap,l.set(L,P));let O=P.get(S);O===void 0&&(O=i.getUniformBlockIndex(L,S.name),P.set(S,O))}function qt(S,L){let O=l.get(L).get(S);a.get(L)!==O&&(i.uniformBlockBinding(L,O,S.__bindingPointIndex),a.set(L,O))}function M(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},$=null,ft={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,v=null,_=null,y=null,R=null,w=new Ft(0,0,0),C=0,U=!1,K=null,b=null,A=null,V=null,G=null,kt.set(0,0,i.canvas.width,i.canvas.height),Nt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:pt,disable:mt,bindFramebuffer:Ct,drawBuffers:St,useProgram:Ht,setBlending:F,setMaterial:Ae,setFlipSided:Dt,setCullFace:zt,setLineWidth:It,setPolygonOffset:oe,setScissorTest:Ut,activeTexture:I,bindTexture:E,unbindTexture:H,compressedTexImage2D:Z,compressedTexImage3D:D,texImage2D:gt,texImage3D:Tt,updateUBOMapping:Zt,uniformBlockBinding:qt,texStorage2D:Ot,texStorage3D:rt,texSubImage2D:z,texSubImage3D:tt,compressedTexSubImage2D:et,compressedTexSubImage3D:lt,scissor:bt,viewport:ht,reset:M}}function cd(i,t,e,n){let s=Fy(n);switch(e){case Hd:return i*t;case Wd:return i*t;case Gd:return i*t*2;case zh:return i*t/s.components*s.byteLength;case Hh:return i*t/s.components*s.byteLength;case Xd:return i*t*2/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case Vd:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Wh:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ca:case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qd:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fy(i){switch(i){case _i:case Bd:return{byteLength:1,components:1};case Zr:case kd:case mo:return{byteLength:2,components:1};case Bh:case kh:return{byteLength:2,components:4};case xs:case Fh:case Zn:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function By(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):$r("canvas")}function x(I,E,H){let Z=1,D=Ut(I);if((D.width>H||D.height>H)&&(Z=H/Math.max(D.width,D.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let z=Math.floor(Z*D.width),tt=Math.floor(Z*D.height);u===void 0&&(u=g(z,tt));let et=E?g(z,tt):u;return et.width=z,et.height=tt,et.getContext("2d").drawImage(I,0,0,z,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+z+"x"+tt+")."),et}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==en&&I.minFilter!==pn}function m(I){i.generateMipmap(I)}function v(I,E,H,Z,D=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let z=E;if(E===i.RED&&(H===i.FLOAT&&(z=i.R32F),H===i.HALF_FLOAT&&(z=i.R16F),H===i.UNSIGNED_BYTE&&(z=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(z=i.R8UI),H===i.UNSIGNED_SHORT&&(z=i.R16UI),H===i.UNSIGNED_INT&&(z=i.R32UI),H===i.BYTE&&(z=i.R8I),H===i.SHORT&&(z=i.R16I),H===i.INT&&(z=i.R32I)),E===i.RG&&(H===i.FLOAT&&(z=i.RG32F),H===i.HALF_FLOAT&&(z=i.RG16F),H===i.UNSIGNED_BYTE&&(z=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(z=i.RG8UI),H===i.UNSIGNED_SHORT&&(z=i.RG16UI),H===i.UNSIGNED_INT&&(z=i.RG32UI),H===i.BYTE&&(z=i.RG8I),H===i.SHORT&&(z=i.RG16I),H===i.INT&&(z=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(z=i.RGB16UI),H===i.UNSIGNED_INT&&(z=i.RGB32UI),H===i.BYTE&&(z=i.RGB8I),H===i.SHORT&&(z=i.RGB16I),H===i.INT&&(z=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),H===i.UNSIGNED_INT&&(z=i.RGBA32UI),H===i.BYTE&&(z=i.RGBA8I),H===i.SHORT&&(z=i.RGBA16I),H===i.INT&&(z=i.RGBA32I)),E===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),E===i.RGBA){let tt=D?ua:ae.getTransfer(Z);H===i.FLOAT&&(z=i.RGBA32F),H===i.HALF_FLOAT&&(z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(z=tt===Se?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function _(I,E){let H;return I?E===null||E===xs||E===ir?H=i.DEPTH24_STENCIL8:E===Zn?H=i.DEPTH32F_STENCIL8:E===Zr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xs||E===ir?H=i.DEPTH_COMPONENT24:E===Zn?H=i.DEPTH_COMPONENT32F:E===Zr&&(H=i.DEPTH_COMPONENT16),H}function y(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==pn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=I.target;E.removeEventListener("dispose",R),C(E),E.isVideoTexture&&h.delete(E)}function w(I){let E=I.target;E.removeEventListener("dispose",w),K(E)}function C(I){let E=n.get(I);if(E.__webglInit===void 0)return;let H=I.source,Z=f.get(H);if(Z){let D=Z[E.__cacheKey];D.usedTimes--,D.usedTimes===0&&U(I),Object.keys(Z).length===0&&f.delete(H)}n.remove(I)}function U(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let H=I.source,Z=f.get(H);delete Z[E.__cacheKey],o.memory.textures--}function K(I){let E=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let D=0;D<E.__webglFramebuffer[Z].length;D++)i.deleteFramebuffer(E.__webglFramebuffer[Z][D]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=I.textures;for(let Z=0,D=H.length;Z<D;Z++){let z=n.get(H[Z]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(H[Z])}n.remove(I)}let b=0;function A(){b=0}function V(){let I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function G(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function j(I,E){let H=n.get(I);if(I.isVideoTexture&&It(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(H,I,E);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function st(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Nt(H,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function X(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Nt(H,I,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function at(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Q(H,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let $={[gs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Kr]:i.MIRRORED_REPEAT},ft={[en]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[kr]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},ut={[Em]:i.NEVER,[Pm]:i.ALWAYS,[Am]:i.LESS,[Zd]:i.LEQUAL,[Tm]:i.EQUAL,[Im]:i.GEQUAL,[Rm]:i.GREATER,[Cm]:i.NOTEQUAL};function nt(I,E){if(E.type===Zn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===pn||E.magFilter===kr||E.magFilter===Ys||E.magFilter===ti||E.minFilter===pn||E.minFilter===kr||E.minFilter===Ys||E.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ft[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ft[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==Ys&&E.minFilter!==ti||E.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function kt(I,E){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",R));let Z=E.source,D=f.get(Z);D===void 0&&(D={},f.set(Z,D));let z=G(E);if(z!==I.__cacheKey){D[z]===void 0&&(D[z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),D[z].usedTimes++;let tt=D[I.__cacheKey];tt!==void 0&&(D[I.__cacheKey].usedTimes--,tt.usedTimes===0&&U(E)),I.__cacheKey=z,I.__webglTexture=D[z].texture}return H}function Nt(I,E,H){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let D=kt(I,E),z=E.source;e.bindTexture(Z,I.__webglTexture,i.TEXTURE0+H);let tt=n.get(z);if(z.version!==tt.__version||D===!0){e.activeTexture(i.TEXTURE0+H);let et=ae.getPrimaries(ae.workingColorSpace),lt=E.colorSpace===Fi?null:ae.getPrimaries(E.colorSpace),Ot=E.colorSpace===Fi||et===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let rt=x(E.image,!1,s.maxTextureSize);rt=oe(E,rt);let gt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),bt=v(E.internalFormat,gt,Tt,E.colorSpace,E.isVideoTexture);nt(Z,E);let ht,Zt=E.mipmaps,qt=E.isVideoTexture!==!0,M=tt.__version===void 0||D===!0,S=z.dataReady,L=y(E,rt);if(E.isDepthTexture)bt=_(E.format===sr,E.type),M&&(qt?e.texStorage2D(i.TEXTURE_2D,1,bt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,bt,rt.width,rt.height,0,gt,Tt,null));else if(E.isDataTexture)if(Zt.length>0){qt&&M&&e.texStorage2D(i.TEXTURE_2D,L,bt,Zt[0].width,Zt[0].height);for(let P=0,O=Zt.length;P<O;P++)ht=Zt[P],qt?S&&e.texSubImage2D(i.TEXTURE_2D,P,0,0,ht.width,ht.height,gt,Tt,ht.data):e.texImage2D(i.TEXTURE_2D,P,bt,ht.width,ht.height,0,gt,Tt,ht.data);E.generateMipmaps=!1}else qt?(M&&e.texStorage2D(i.TEXTURE_2D,L,bt,rt.width,rt.height),S&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,gt,Tt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,bt,rt.width,rt.height,0,gt,Tt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){qt&&M&&e.texStorage3D(i.TEXTURE_2D_ARRAY,L,bt,Zt[0].width,Zt[0].height,rt.depth);for(let P=0,O=Zt.length;P<O;P++)if(ht=Zt[P],E.format!==Pn)if(gt!==null)if(qt){if(S)if(E.layerUpdates.size>0){let W=cd(ht.width,ht.height,E.format,E.type);for(let J of E.layerUpdates){let xt=ht.data.subarray(J*W/ht.data.BYTES_PER_ELEMENT,(J+1)*W/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,J,ht.width,ht.height,1,gt,xt,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,ht.width,ht.height,rt.depth,gt,ht.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,P,bt,ht.width,ht.height,rt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?S&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,ht.width,ht.height,rt.depth,gt,Tt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,P,bt,ht.width,ht.height,rt.depth,0,gt,Tt,ht.data)}else{qt&&M&&e.texStorage2D(i.TEXTURE_2D,L,bt,Zt[0].width,Zt[0].height);for(let P=0,O=Zt.length;P<O;P++)ht=Zt[P],E.format!==Pn?gt!==null?qt?S&&e.compressedTexSubImage2D(i.TEXTURE_2D,P,0,0,ht.width,ht.height,gt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,P,bt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?S&&e.texSubImage2D(i.TEXTURE_2D,P,0,0,ht.width,ht.height,gt,Tt,ht.data):e.texImage2D(i.TEXTURE_2D,P,bt,ht.width,ht.height,0,gt,Tt,ht.data)}else if(E.isDataArrayTexture)if(qt){if(M&&e.texStorage3D(i.TEXTURE_2D_ARRAY,L,bt,rt.width,rt.height,rt.depth),S)if(E.layerUpdates.size>0){let P=cd(rt.width,rt.height,E.format,E.type);for(let O of E.layerUpdates){let W=rt.data.subarray(O*P/rt.data.BYTES_PER_ELEMENT,(O+1)*P/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,rt.width,rt.height,1,gt,Tt,W)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,Tt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,rt.width,rt.height,rt.depth,0,gt,Tt,rt.data);else if(E.isData3DTexture)qt?(M&&e.texStorage3D(i.TEXTURE_3D,L,bt,rt.width,rt.height,rt.depth),S&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,Tt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,rt.width,rt.height,rt.depth,0,gt,Tt,rt.data);else if(E.isFramebufferTexture){if(M)if(qt)e.texStorage2D(i.TEXTURE_2D,L,bt,rt.width,rt.height);else{let P=rt.width,O=rt.height;for(let W=0;W<L;W++)e.texImage2D(i.TEXTURE_2D,W,bt,P,O,0,gt,Tt,null),P>>=1,O>>=1}}else if(Zt.length>0){if(qt&&M){let P=Ut(Zt[0]);e.texStorage2D(i.TEXTURE_2D,L,bt,P.width,P.height)}for(let P=0,O=Zt.length;P<O;P++)ht=Zt[P],qt?S&&e.texSubImage2D(i.TEXTURE_2D,P,0,0,gt,Tt,ht):e.texImage2D(i.TEXTURE_2D,P,bt,gt,Tt,ht);E.generateMipmaps=!1}else if(qt){if(M){let P=Ut(rt);e.texStorage2D(i.TEXTURE_2D,L,bt,P.width,P.height)}S&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Tt,rt)}else e.texImage2D(i.TEXTURE_2D,0,bt,gt,Tt,rt);p(E)&&m(Z),tt.__version=z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,H){if(E.image.length!==6)return;let Z=kt(I,E),D=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let z=n.get(D);if(D.version!==z.__version||Z===!0){e.activeTexture(i.TEXTURE0+H);let tt=ae.getPrimaries(ae.workingColorSpace),et=E.colorSpace===Fi?null:ae.getPrimaries(E.colorSpace),lt=E.colorSpace===Fi||tt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ot=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let O=0;O<6;O++)!Ot&&!rt?gt[O]=x(E.image[O],!0,s.maxCubemapSize):gt[O]=rt?E.image[O].image:E.image[O],gt[O]=oe(E,gt[O]);let Tt=gt[0],bt=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),Zt=v(E.internalFormat,bt,ht,E.colorSpace),qt=E.isVideoTexture!==!0,M=z.__version===void 0||Z===!0,S=D.dataReady,L=y(E,Tt);nt(i.TEXTURE_CUBE_MAP,E);let P;if(Ot){qt&&M&&e.texStorage2D(i.TEXTURE_CUBE_MAP,L,Zt,Tt.width,Tt.height);for(let O=0;O<6;O++){P=gt[O].mipmaps;for(let W=0;W<P.length;W++){let J=P[W];E.format!==Pn?bt!==null?qt?S&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W,0,0,J.width,J.height,bt,J.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W,Zt,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?S&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W,0,0,J.width,J.height,bt,ht,J.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W,Zt,J.width,J.height,0,bt,ht,J.data)}}}else{if(P=E.mipmaps,qt&&M){P.length>0&&L++;let O=Ut(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,L,Zt,O.width,O.height)}for(let O=0;O<6;O++)if(rt){qt?S&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,gt[O].width,gt[O].height,bt,ht,gt[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Zt,gt[O].width,gt[O].height,0,bt,ht,gt[O].data);for(let W=0;W<P.length;W++){let xt=P[W].image[O].image;qt?S&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W+1,0,0,xt.width,xt.height,bt,ht,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W+1,Zt,xt.width,xt.height,0,bt,ht,xt.data)}}else{qt?S&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,bt,ht,gt[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Zt,bt,ht,gt[O]);for(let W=0;W<P.length;W++){let J=P[W];qt?S&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W+1,0,0,bt,ht,J.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,W+1,Zt,bt,ht,J.image[O])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),z.__version=D.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ot(I,E,H,Z,D,z){let tt=r.convert(H.format,H.colorSpace),et=r.convert(H.type),lt=v(H.internalFormat,tt,et,H.colorSpace);if(!n.get(E).__hasExternalTextures){let rt=Math.max(1,E.width>>z),gt=Math.max(1,E.height>>z);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?e.texImage3D(D,z,lt,rt,gt,E.depth,0,tt,et,null):e.texImage2D(D,z,lt,rt,gt,0,tt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),zt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,D,n.get(H).__webglTexture,0,Dt(E)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,D,n.get(H).__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(I,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let Z=E.depthTexture,D=Z&&Z.isDepthTexture?Z.type:null,z=_(E.stencilBuffer,D),tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=Dt(E);zt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,z,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,I)}else{let Z=E.textures;for(let D=0;D<Z.length;D++){let z=Z[D],tt=r.convert(z.format,z.colorSpace),et=r.convert(z.type),lt=v(z.internalFormat,tt,et,z.colorSpace),Ot=Dt(E);H&&zt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,lt,E.width,E.height):zt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);let Z=n.get(E.depthTexture).__webglTexture,D=Dt(E);if(E.depthTexture.format===Js)zt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(E.depthTexture.format===sr)zt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ct(I){let E=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let D=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",D)};Z.addEventListener("dispose",D),E.__depthDisposeCallback=D}E.__boundDepthTexture=Z}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");mt(E.__webglFramebuffer,I)}else if(H){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[Z],I,!1);else{let D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,D)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,E,H){let Z=n.get(I);E!==void 0&&ot(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ct(I)}function Ht(I){let E=I.texture,H=n.get(I),Z=n.get(E);I.addEventListener("dispose",w);let D=I.textures,z=I.isWebGLCubeRenderTarget===!0,tt=D.length>1;if(tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,o.memory.textures++),z){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let lt=0;lt<E.mipmaps.length;lt++)H.__webglFramebuffer[et][lt]=i.createFramebuffer()}else H.__webglFramebuffer[et]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)H.__webglFramebuffer[et]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(tt)for(let et=0,lt=D.length;et<lt;et++){let Ot=n.get(D[et]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&zt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<D.length;et++){let lt=D[et];H.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let Ot=r.convert(lt.format,lt.colorSpace),rt=r.convert(lt.type),gt=v(lt.internalFormat,Ot,rt,lt.colorSpace,I.isXRRenderTarget===!0),Tt=Dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,gt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,H.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),nt(i.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)ot(H.__webglFramebuffer[et][lt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt);else ot(H.__webglFramebuffer[et],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let et=0,lt=D.length;et<lt;et++){let Ot=D[et],rt=n.get(Ot);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),nt(i.TEXTURE_2D,Ot),ot(H.__webglFramebuffer,I,Ot,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,0),p(Ot)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Z.__webglTexture),nt(et,E),E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)ot(H.__webglFramebuffer[lt],I,E,i.COLOR_ATTACHMENT0,et,lt);else ot(H.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,et,0);p(E)&&m(et),e.unbindTexture()}I.depthBuffer&&Ct(I)}function re(I){let E=I.textures;for(let H=0,Z=E.length;H<Z;H++){let D=E[H];if(p(D)){let z=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,tt=n.get(D).__webglTexture;e.bindTexture(z,tt),m(z),e.unbindTexture()}}}let Vt=[],F=[];function Ae(I){if(I.samples>0){if(zt(I)===!1){let E=I.textures,H=I.width,Z=I.height,D=i.COLOR_BUFFER_BIT,z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(I),et=E.length>1;if(et)for(let lt=0;lt<E.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let lt=0;lt<E.length;lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[lt]);let Ot=n.get(E[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,D,i.NEAREST),l===!0&&(Vt.length=0,F.length=0,Vt.push(i.COLOR_ATTACHMENT0+lt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Vt.push(z),F.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let lt=0;lt<E.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[lt]);let Ot=n.get(E[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Dt(I){return Math.min(s.maxSamples,I.samples)}function zt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function oe(I,E){let H=I.colorSpace,Z=I.format,D=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==qe&&H!==Fi&&(ae.getTransfer(H)===Se?(Z!==Pn||D!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=A,this.setTexture2D=j,this.setTexture2DArray=st,this.setTexture3D=X,this.setTextureCube=at,this.rebindTextures=St,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=zt}function ky(i,t){function e(n,s=Fi){let r,o=ae.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return i.BYTE;if(n===kd)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Fh)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===mo)return i.HALF_FLOAT;if(n===Hd)return i.ALPHA;if(n===Vd)return i.RGB;if(n===Pn)return i.RGBA;if(n===Wd)return i.LUMINANCE;if(n===Gd)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===zh)return i.RED;if(n===Hh)return i.RED_INTEGER;if(n===Xd)return i.RG;if(n===Vh)return i.RG_INTEGER;if(n===Wh)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Mc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Ac||n===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Ac)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Fc||n===Bc||n===kc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===Vc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qd||n===Gc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ah=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},zy={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:Hy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new lh,p=e.getContextAttributes(),m=null,v=null,_=[],y=[],R=new dt,w=null,C=new ze;C.layers.enable(1),C.viewport=new le;let U=new ze;U.layers.enable(2),U.viewport=new le;let K=[C,U],b=new ah;b.layers.enable(1),b.layers.enable(2);let A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=_[Q];return ot===void 0&&(ot=new Vr,_[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=_[Q];return ot===void 0&&(ot=new Vr,_[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=_[Q];return ot===void 0&&(ot=new Vr,_[Q]=ot),ot.getHandSpace()};function G(Q){let ot=y.indexOf(Q.inputSource);if(ot===-1)return;let pt=_[ot];pt!==void 0&&(pt.update(Q.inputSource,Q.frame,c||o),pt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function j(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",st);for(let Q=0;Q<_.length;Q++){let ot=y[Q];ot!==null&&(y[Q]=null,_[Q].disconnect(ot))}A=null,V=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",j),s.addEventListener("inputsourceschange",st),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let ot={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new yi(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ot=null,pt=null,mt=null;p.depth&&(mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=p.stencil?sr:Js,pt=p.stencil?ir:xs);let Ct={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new yi(f.textureWidth,f.textureHeight,{format:Pn,type:_i,depthTexture:new ba(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(Q){for(let ot=0;ot<Q.removed.length;ot++){let pt=Q.removed[ot],mt=y.indexOf(pt);mt>=0&&(y[mt]=null,_[mt].disconnect(pt))}for(let ot=0;ot<Q.added.length;ot++){let pt=Q.added[ot],mt=y.indexOf(pt);if(mt===-1){for(let St=0;St<_.length;St++)if(St>=y.length){y.push(pt),mt=St;break}else if(y[St]===null){y[St]=pt,mt=St;break}if(mt===-1)break}let Ct=_[mt];Ct&&Ct.connect(pt)}}let X=new N,at=new N;function $(Q,ot,pt){X.setFromMatrixPosition(ot.matrixWorld),at.setFromMatrixPosition(pt.matrixWorld);let mt=X.distanceTo(at),Ct=ot.projectionMatrix.elements,St=pt.projectionMatrix.elements,Ht=Ct[14]/(Ct[10]-1),re=Ct[14]/(Ct[10]+1),Vt=(Ct[9]+1)/Ct[5],F=(Ct[9]-1)/Ct[5],Ae=(Ct[8]-1)/Ct[0],Dt=(St[8]+1)/St[0],zt=Ht*Ae,It=Ht*Dt,oe=mt/(-Ae+Dt),Ut=oe*-Ae;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ut),Q.translateZ(oe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ct[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let I=Ht+oe,E=re+oe,H=zt-Ut,Z=It+(mt-Ut),D=Vt*re/E*I,z=F*re/E*I;Q.projectionMatrix.makePerspective(H,Z,D,z,I,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ft(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,pt=Q.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),b.near=U.near=C.near=ot,b.far=U.far=C.far=pt,(A!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,V=b.far);let mt=Q.parent,Ct=b.cameras;ft(b,mt);for(let St=0;St<Ct.length;St++)ft(Ct[St],mt);Ct.length===2?$(b,C,U):b.projectionMatrix.copy(C.projectionMatrix),ut(Q,b,mt)};function ut(Q,ot,pt){pt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(pt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ar*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let nt=null;function kt(Q,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let mt=!1;pt.length!==b.cameras.length&&(b.cameras.length=0,mt=!0);for(let St=0;St<pt.length;St++){let Ht=pt[St],re=null;if(d!==null)re=d.getViewport(Ht);else{let F=u.getViewSubImage(f,Ht);re=F.viewport,St===0&&(t.setRenderTargetTextures(v,F.colorTexture,f.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(v))}let Vt=K[St];Vt===void 0&&(Vt=new ze,Vt.layers.enable(St),Vt.viewport=new le,K[St]=Vt),Vt.matrix.fromArray(Ht.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ht.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(re.x,re.y,re.width,re.height),St===0&&(b.matrix.copy(Vt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),mt===!0&&b.cameras.push(Vt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let St=u.getDepthInformation(pt[0]);St&&St.isValid&&St.texture&&x.init(t,St,s.renderState)}}for(let pt=0;pt<_.length;pt++){let mt=y[pt],Ct=_[pt];mt!==null&&Ct!==void 0&&Ct.update(mt,ot,c||o)}nt&&nt(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Nt=new tp;Nt.setAnimationLoop(kt),this.setAnimationLoop=function(Q){nt=Q},this.dispose=function(){}}},us=new sn,Wy=new Bt;function Gy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(p.envMap.value=_,us.copy(y),us.x*=-1,us.y*=-1,us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),p.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(us)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));let R=_.program;n.updateUBOMapping(v,R);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),R=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,C=y.length;w<C;w++){let U=Array.isArray(y[w])?y[w]:[y[w]];for(let K=0,b=U.length;K<b;K++){let A=U[K];if(d(A,w,K,R)===!0){let V=A.__offset,G=Array.isArray(A.value)?A.value:[A.value],j=0;for(let st=0;st<G.length;st++){let X=G[st],at=x(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,V+j,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,j),j+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,R){let w=v.value,C=_+"_"+y;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let U=R[C];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return R[C]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(v){let _=v.uniforms,y=0,R=16;for(let C=0,U=_.length;C<U;C++){let K=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,A=K.length;b<A;b++){let V=K[b],G=Array.isArray(V.value)?V.value:[V.value];for(let j=0,st=G.length;j<st;j++){let X=G[j],at=x(X),$=y%R,ft=$%at.boundary,ut=$+ft;y+=ft,ut!==0&&R-ut<at.storage&&(y+=R-ut),V.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=at.storage}}}let w=y%R;return w>0&&(y+=R-w),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ma=class{constructor(t={}){let{canvas:e=Km(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,y=!1,R=0,w=0,C=null,U=-1,K=null,b=new le,A=new le,V=null,G=new Ft(0),j=0,st=e.width,X=e.height,at=1,$=null,ft=null,ut=new le(0,0,st,X),nt=new le(0,0,st,X),kt=!1,Nt=new jr,Q=!1,ot=!1,pt=new Bt,mt=new Bt,Ct=new N,St=new le,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Vt(){return C===null?at:1}let F=n;function Ae(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ph}`),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",J,!1),F===null){let B="webgl2";if(F=Ae(B,T),F===null)throw Ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Dt,zt,It,oe,Ut,I,E,H,Z,D,z,tt,et,lt,Ot,rt,gt,Tt,bt,ht,Zt,qt,M,S;function L(){Dt=new a_(F),Dt.init(),qt=new ky(F,Dt),zt=new e_(F,Dt,t,qt),It=new Oy(F),zt.reverseDepthBuffer&&It.buffers.depth.setReversed(!0),oe=new h_(F),Ut=new Sy,I=new By(F,Dt,It,Ut,zt,qt,oe),E=new i_(_),H=new o_(_),Z=new x0(F),M=new Qx(F,Z),D=new l_(F,Z,oe,M),z=new f_(F,D,Z,oe),bt=new u_(F,zt,I),rt=new n_(Ut),tt=new My(_,E,H,Dt,zt,M,rt),et=new Gy(_,Ut),lt=new Ey,Ot=new Py(Dt),Tt=new jx(_,E,H,It,z,f,l),gt=new Dy(_,z,zt),S=new Xy(F,oe,zt,It),ht=new t_(F,Dt,oe),Zt=new c_(F,Dt,oe),oe.programs=tt.programs,_.capabilities=zt,_.extensions=Dt,_.properties=Ut,_.renderLists=lt,_.shadowMap=gt,_.state=It,_.info=oe}L();let P=new ch(_,F);this.xr=P,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(T){T!==void 0&&(at=T,this.setSize(st,X,!1))},this.getSize=function(T){return T.set(st,X)},this.setSize=function(T,B,q=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=T,X=B,e.width=Math.floor(T*at),e.height=Math.floor(B*at),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(st*at,X*at).floor()},this.setDrawingBufferSize=function(T,B,q){st=T,X=B,at=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,B,q,Y){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,B,q,Y),It.viewport(b.copy(ut).multiplyScalar(at).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,B,q,Y){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,B,q,Y),It.scissor(A.copy(nt).multiplyScalar(at).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){It.setScissorTest(kt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let k=!1;if(C!==null){let ct=C.texture.format;k=ct===Wh||ct===Vh||ct===Hh}if(k){let ct=C.texture.type,vt=ct===_i||ct===xs||ct===Zr||ct===ir||ct===Bh||ct===kh,wt=Tt.getClearColor(),At=Tt.getClearAlpha(),Wt=wt.r,Gt=wt.g,Rt=wt.b;vt?(d[0]=Wt,d[1]=Gt,d[2]=Rt,d[3]=At,F.clearBufferuiv(F.COLOR,0,d)):(g[0]=Wt,g[1]=Gt,g[2]=Rt,g[3]=At,F.clearBufferiv(F.COLOR,0,g))}else Y|=F.COLOR_BUFFER_BIT}B&&(Y|=F.DEPTH_BUFFER_BIT,F.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",J,!1),lt.dispose(),Ot.dispose(),Ut.dispose(),E.dispose(),H.dispose(),z.dispose(),M.dispose(),S.dispose(),tt.dispose(),P.dispose(),P.removeEventListener("sessionstart",wo),P.removeEventListener("sessionend",Ri),ss.stop()};function O(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=oe.autoReset,B=gt.enabled,q=gt.autoUpdate,Y=gt.needsUpdate,k=gt.type;L(),oe.autoReset=T,gt.enabled=B,gt.autoUpdate=q,gt.needsUpdate=Y,gt.type=k}function J(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let B=T.target;B.removeEventListener("dispose",xt),Mt(B)}function Mt(T){Kt(T),Ut.remove(T)}function Kt(T){let B=Ut.get(T).programs;B!==void 0&&(B.forEach(function(q){tt.releaseProgram(q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,k,ct){B===null&&(B=Ht);let vt=k.isMesh&&k.matrixWorld.determinant()<0,wt=zp(T,B,q,Y,k);It.setMaterial(Y,vt);let At=q.index,Wt=1;if(Y.wireframe===!0){if(At=D.getWireframeAttribute(q),At===void 0)return;Wt=2}let Gt=q.drawRange,Rt=q.attributes.position,pe=Gt.start*Wt,Me=(Gt.start+Gt.count)*Wt;ct!==null&&(pe=Math.max(pe,ct.start*Wt),Me=Math.min(Me,(ct.start+ct.count)*Wt)),At!==null?(pe=Math.max(pe,0),Me=Math.min(Me,At.count)):Rt!=null&&(pe=Math.max(pe,0),Me=Math.min(Me,Rt.count));let Ce=Me-pe;if(Ce<0||Ce===1/0)return;M.setup(k,Y,wt,q,At);let _n,ue=ht;if(At!==null&&(_n=Z.get(At),ue=Zt,ue.setIndex(_n)),k.isMesh)Y.wireframe===!0?(It.setLineWidth(Y.wireframeLinewidth*Vt()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(k.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),It.setLineWidth(Pt*Vt()),k.isLineSegments?ue.setMode(F.LINES):k.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else k.isPoints?ue.setMode(F.POINTS):k.isSprite&&ue.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ue.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Pt=k._multiDrawStarts,Ke=k._multiDrawCounts,fe=k._multiDrawCount,Gn=At?Z.get(At).bytesPerElement:1,Is=Ut.get(Y).currentProgram.getUniforms();for(let yn=0;yn<fe;yn++)Is.setValue(F,"_gl_DrawID",yn),ue.render(Pt[yn]/Gn,Ke[yn])}else if(k.isInstancedMesh)ue.renderInstances(pe,Ce,k.count);else if(q.isInstancedBufferGeometry){let Pt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ke=Math.min(q.instanceCount,Pt);ue.renderInstances(pe,Ce,Ke)}else ue.render(pe,Ce)};function Lt(T,B,q){T.transparent===!0&&T.side===Ie&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,Ao(T,B,q),T.side=ei,T.needsUpdate=!0,Ao(T,B,q),T.side=Ie):Ao(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),p=Ot.get(q),p.init(B),v.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ct=k.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){let wt=ct[vt];Lt(wt,q,k),Y.add(wt)}else Lt(ct,q,k),Y.add(ct)}),v.pop(),p=null,Y},this.compileAsync=function(T,B,q=null){let Y=this.compile(T,B,q);return new Promise(k=>{function ct(){if(Y.forEach(function(vt){Ut.get(vt).currentProgram.isReady()&&Y.delete(vt)}),Y.size===0){k(T);return}setTimeout(ct,10)}Dt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ne=null;function xn(T){ne&&ne(T)}function wo(){ss.stop()}function Ri(){ss.start()}let ss=new tp;ss.setAnimationLoop(xn),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(T){ne=T,P.setAnimationLoop(T),T===null?ss.stop():ss.start()},P.addEventListener("sessionstart",wo),P.addEventListener("sessionend",Ri),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(B),B=P.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,C),p=Ot.get(T,v.length),p.init(B),v.push(p),mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Nt.setFromProjectionMatrix(mt),ot=this.localClippingEnabled,Q=rt.init(this.clippingPlanes,ot),x=lt.get(T,m.length),x.init(),m.push(x),P.enabled===!0&&P.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&bl(ct,B,-1/0,_.sortObjects)}bl(T,B,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort($,ft),re=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,re&&Tt.addToRenderList(x,T),this.info.render.frame++,Q===!0&&rt.beginShadows();let q=p.state.shadowsArray;gt.render(q,T,B),Q===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=x.opaque,k=x.transmissive;if(p.setupLights(),B.isArrayCamera){let ct=B.cameras;if(k.length>0)for(let vt=0,wt=ct.length;vt<wt;vt++){let At=ct[vt];Zu(Y,k,T,At)}re&&Tt.render(T);for(let vt=0,wt=ct.length;vt<wt;vt++){let At=ct[vt];Ku(x,T,At,At.viewport)}}else k.length>0&&Zu(Y,k,T,B),re&&Tt.render(T),Ku(x,T,B);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,B),M.resetDefaultState(),U=-1,K=null,v.pop(),v.length>0?(p=v[v.length-1],Q===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function bl(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Nt.intersectsSprite(T)){Y&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);let vt=z.update(T),wt=T.material;wt.visible&&x.push(T,vt,wt,q,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Nt.intersectsObject(T))){let vt=z.update(T),wt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),St.copy(vt.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(wt)){let At=vt.groups;for(let Wt=0,Gt=At.length;Wt<Gt;Wt++){let Rt=At[Wt],pe=wt[Rt.materialIndex];pe&&pe.visible&&x.push(T,vt,pe,q,St.z,Rt)}}else wt.visible&&x.push(T,vt,wt,q,St.z,null)}}let ct=T.children;for(let vt=0,wt=ct.length;vt<wt;vt++)bl(ct[vt],B,q,Y)}function Ku(T,B,q,Y){let k=T.opaque,ct=T.transmissive,vt=T.transparent;p.setupLightsView(q),Q===!0&&rt.setGlobalState(_.clippingPlanes,q),Y&&It.viewport(b.copy(Y)),k.length>0&&Eo(k,B,q),ct.length>0&&Eo(ct,B,q),vt.length>0&&Eo(vt,B,q),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Zu(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new yi(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?mo:_i,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ct=p.state.transmissionRenderTarget[Y.id],vt=Y.viewport||b;ct.setSize(vt.z,vt.w);let wt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(G),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),re&&Tt.render(q);let At=_.toneMapping;_.toneMapping=zi;let Wt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Q===!0&&rt.setGlobalState(_.clippingPlanes,Y),Eo(T,q,Y),I.updateMultisampleRenderTarget(ct),I.updateRenderTargetMipmap(ct),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Rt=0,pe=B.length;Rt<pe;Rt++){let Me=B[Rt],Ce=Me.object,_n=Me.geometry,ue=Me.material,Pt=Me.group;if(ue.side===Ie&&Ce.layers.test(Y.layers)){let Ke=ue.side;ue.side=nn,ue.needsUpdate=!0,$u(Ce,q,Y,_n,ue,Pt),ue.side=Ke,ue.needsUpdate=!0,Gt=!0}}Gt===!0&&(I.updateMultisampleRenderTarget(ct),I.updateRenderTargetMipmap(ct))}_.setRenderTarget(wt),_.setClearColor(G,j),Wt!==void 0&&(Y.viewport=Wt),_.toneMapping=At}function Eo(T,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ct=T.length;k<ct;k++){let vt=T[k],wt=vt.object,At=vt.geometry,Wt=Y===null?vt.material:Y,Gt=vt.group;wt.layers.test(q.layers)&&$u(wt,B,q,At,Wt,Gt)}}function $u(T,B,q,Y,k,ct){T.onBeforeRender(_,B,q,Y,k,ct),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,B,q,Y,T,ct),k.transparent===!0&&k.side===Ie&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,_.renderBufferDirect(q,B,Y,k,T,ct),k.side=ei,k.needsUpdate=!0,_.renderBufferDirect(q,B,Y,k,T,ct),k.side=Ie):_.renderBufferDirect(q,B,Y,k,T,ct),T.onAfterRender(_,B,q,Y,k,ct)}function Ao(T,B,q){B.isScene!==!0&&(B=Ht);let Y=Ut.get(T),k=p.state.lights,ct=p.state.shadowsArray,vt=k.state.version,wt=tt.getParameters(T,k.state,ct,B,q),At=tt.getProgramCacheKey(wt),Wt=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?H:E).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",xt),Wt=new Map,Y.programs=Wt);let Gt=Wt.get(At);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===vt)return ju(T,wt),Gt}else wt.uniforms=tt.getUniforms(T),T.onBeforeCompile(wt,_),Gt=tt.acquireProgram(wt,At),Wt.set(At,Gt),Y.uniforms=wt.uniforms;let Rt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),ju(T,wt),Y.needsLights=Vp(T),Y.lightsStateVersion=vt,Y.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function Ju(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ju(T,B){let q=Ut.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function zp(T,B,q,Y,k){B.isScene!==!0&&(B=Ht),I.resetTextureUnits();let ct=B.fog,vt=Y.isMeshStandardMaterial?B.environment:null,wt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qe,At=(Y.isMeshStandardMaterial?H:E).get(Y.envMap||vt),Wt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Gt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,Ce=zi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=_.toneMapping);let _n=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=_n!==void 0?_n.length:0,Pt=Ut.get(Y),Ke=p.state.lights;if(Q===!0&&(ot===!0||T!==K)){let Cn=T===K&&Y.id===U;rt.setState(Y,T,Cn)}let fe=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ke.state.version||Pt.outputColorSpace!==wt||k.isBatchedMesh&&Pt.batching===!1||!k.isBatchedMesh&&Pt.batching===!0||k.isBatchedMesh&&Pt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Pt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Pt.instancing===!1||!k.isInstancedMesh&&Pt.instancing===!0||k.isSkinnedMesh&&Pt.skinning===!1||!k.isSkinnedMesh&&Pt.skinning===!0||k.isInstancedMesh&&Pt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pt.instancingMorph===!1&&k.morphTexture!==null||Pt.envMap!==At||Y.fog===!0&&Pt.fog!==ct||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==Gt||Pt.morphTargets!==Rt||Pt.morphNormals!==pe||Pt.morphColors!==Me||Pt.toneMapping!==Ce||Pt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Pt.__version=Y.version);let Gn=Pt.currentProgram;fe===!0&&(Gn=Ao(Y,B,k));let Is=!1,yn=!1,Ml=!1,Ne=Gn.getUniforms(),Ci=Pt.uniforms;if(It.useProgram(Gn.program)&&(Is=!0,yn=!0,Ml=!0),Y.id!==U&&(U=Y.id,yn=!0),Is||K!==T){zt.reverseDepthBuffer?(pt.copy(T.projectionMatrix),$m(pt),Jm(pt),Ne.setValue(F,"projectionMatrix",pt)):Ne.setValue(F,"projectionMatrix",T.projectionMatrix),Ne.setValue(F,"viewMatrix",T.matrixWorldInverse);let Cn=Ne.map.cameraPosition;Cn!==void 0&&Cn.setValue(F,Ct.setFromMatrixPosition(T.matrixWorld)),zt.logarithmicDepthBuffer&&Ne.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ne.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,yn=!0,Ml=!0)}if(k.isSkinnedMesh){Ne.setOptional(F,k,"bindMatrix"),Ne.setOptional(F,k,"bindMatrixInverse");let Cn=k.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ne.setValue(F,"boneTexture",Cn.boneTexture,I))}k.isBatchedMesh&&(Ne.setOptional(F,k,"batchingTexture"),Ne.setValue(F,"batchingTexture",k._matricesTexture,I),Ne.setOptional(F,k,"batchingIdTexture"),Ne.setValue(F,"batchingIdTexture",k._indirectTexture,I),Ne.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&Ne.setValue(F,"batchingColorTexture",k._colorsTexture,I));let Sl=q.morphAttributes;if((Sl.position!==void 0||Sl.normal!==void 0||Sl.color!==void 0)&&bt.update(k,q,Gn),(yn||Pt.receiveShadow!==k.receiveShadow)&&(Pt.receiveShadow=k.receiveShadow,Ne.setValue(F,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ci.envMap.value=At,Ci.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Ci.envMapIntensity.value=B.environmentIntensity),yn&&(Ne.setValue(F,"toneMappingExposure",_.toneMappingExposure),Pt.needsLights&&Hp(Ci,Ml),ct&&Y.fog===!0&&et.refreshFogUniforms(Ci,ct),et.refreshMaterialUniforms(Ci,Y,at,X,p.state.transmissionRenderTarget[T.id]),Qs.upload(F,Ju(Pt),Ci,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qs.upload(F,Ju(Pt),Ci,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ne.setValue(F,"center",k.center),Ne.setValue(F,"modelViewMatrix",k.modelViewMatrix),Ne.setValue(F,"normalMatrix",k.normalMatrix),Ne.setValue(F,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Cn=Y.uniformsGroups;for(let wl=0,Wp=Cn.length;wl<Wp;wl++){let Qu=Cn[wl];S.update(Qu,Gn),S.bind(Qu,Gn)}}return Gn}function Hp(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Vp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,q){Ut.get(T.texture).__webglTexture=B,Ut.get(T.depthTexture).__webglTexture=q;let Y=Ut.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let q=Ut.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,q=0){C=T,R=B,w=q;let Y=!0,k=null,ct=!1,vt=!1;if(T){let At=Ut.get(T);if(At.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(At.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(At.__hasExternalTextures)I.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Rt=T.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&Ut.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(vt=!0);let Gt=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?k=Gt[B][q]:k=Gt[B],ct=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?k=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[q]:k=Gt,b.copy(T.viewport),A.copy(T.scissor),V=T.scissorTest}else b.copy(ut).multiplyScalar(at).floor(),A.copy(nt).multiplyScalar(at).floor(),V=kt;if(It.bindFramebuffer(F.FRAMEBUFFER,k)&&Y&&It.drawBuffers(T,k),It.viewport(b),It.scissor(A),It.setScissorTest(V),ct){let At=Ut.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,q)}else if(vt){let At=Ut.get(T.texture),Wt=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.__webglTexture,q||0,Wt)}U=-1},this.readRenderTargetPixels=function(T,B,q,Y,k,ct,vt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt){It.bindFramebuffer(F.FRAMEBUFFER,wt);try{let At=T.texture,Wt=At.format,Gt=At.type;if(!zt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k&&F.readPixels(B,q,Y,k,qt.convert(Wt),qt.convert(Gt),ct)}finally{let At=C!==null?Ut.get(C).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,k,ct,vt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt){let At=T.texture,Wt=At.format,Gt=At.type;if(!zt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k){It.bindFramebuffer(F.FRAMEBUFFER,wt);let Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(B,q,Y,k,qt.convert(Wt),qt.convert(Gt),0);let pe=C!==null?Ut.get(C).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,pe);let Me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zm(F,Me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.deleteBuffer(Rt),F.deleteSync(Me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,q=0){T.isTexture!==!0&&(ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-q),k=Math.floor(T.image.width*Y),ct=Math.floor(T.image.height*Y),vt=B!==null?B.x:0,wt=B!==null?B.y:0;I.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,vt,wt,k,ct),It.unbindTexture()},this.copyTextureToTexture=function(T,B,q=null,Y=null,k=0){T.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],B=arguments[2],k=arguments[3]||0,q=null);let ct,vt,wt,At,Wt,Gt;q!==null?(ct=q.max.x-q.min.x,vt=q.max.y-q.min.y,wt=q.min.x,At=q.min.y):(ct=T.image.width,vt=T.image.height,wt=0,At=0),Y!==null?(Wt=Y.x,Gt=Y.y):(Wt=0,Gt=0);let Rt=qt.convert(B.format),pe=qt.convert(B.type);I.setTexture2D(B,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Me=F.getParameter(F.UNPACK_ROW_LENGTH),Ce=F.getParameter(F.UNPACK_IMAGE_HEIGHT),_n=F.getParameter(F.UNPACK_SKIP_PIXELS),ue=F.getParameter(F.UNPACK_SKIP_ROWS),Pt=F.getParameter(F.UNPACK_SKIP_IMAGES),Ke=T.isCompressedTexture?T.mipmaps[k]:T.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,At),T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,Wt,Gt,ct,vt,Rt,pe,Ke.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,Wt,Gt,Ke.width,Ke.height,Rt,Ke.data):F.texSubImage2D(F.TEXTURE_2D,k,Wt,Gt,ct,vt,Rt,pe,Ke),F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce),F.pixelStorei(F.UNPACK_SKIP_PIXELS,_n),F.pixelStorei(F.UNPACK_SKIP_ROWS,ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Pt),k===0&&B.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(T,B,q=null,Y=null,k=0){T.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],B=arguments[3],k=arguments[4]||0);let ct,vt,wt,At,Wt,Gt,Rt,pe,Me,Ce=T.isCompressedTexture?T.mipmaps[k]:T.image;q!==null?(ct=q.max.x-q.min.x,vt=q.max.y-q.min.y,wt=q.max.z-q.min.z,At=q.min.x,Wt=q.min.y,Gt=q.min.z):(ct=Ce.width,vt=Ce.height,wt=Ce.depth,At=0,Wt=0,Gt=0),Y!==null?(Rt=Y.x,pe=Y.y,Me=Y.z):(Rt=0,pe=0,Me=0);let _n=qt.convert(B.format),ue=qt.convert(B.type),Pt;if(B.isData3DTexture)I.setTexture3D(B,0),Pt=F.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)I.setTexture2DArray(B,0),Pt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Ke=F.getParameter(F.UNPACK_ROW_LENGTH),fe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=F.getParameter(F.UNPACK_SKIP_PIXELS),Is=F.getParameter(F.UNPACK_SKIP_ROWS),yn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,At),F.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gt),T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Pt,k,Rt,pe,Me,ct,vt,wt,_n,ue,Ce.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,k,Rt,pe,Me,ct,vt,wt,_n,Ce.data):F.texSubImage3D(Pt,k,Rt,pe,Me,ct,vt,wt,_n,ue,Ce),F.pixelStorei(F.UNPACK_ROW_LENGTH,Ke),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Is),F.pixelStorei(F.UNPACK_SKIP_IMAGES,yn),k===0&&B.generateMipmaps&&F.generateMipmap(Pt),It.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){R=0,w=0,C=null,It.reset(),M.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Gh?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===Ja?"display-p3":"srgb"}};var Sa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qr=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},to=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new N,eo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hd=new N,ud=new le,fd=new le,qy=new N,dd=new Bt,Zo=new N,ic=new Mn,pd=new Bt,sc=new _s,wa=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),t.ray.intersectsSphere(ic)!==!1&&(pd.copy(s).invert(),sc.copy(t.ray).applyMatrix4(pd),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ud.fromBufferAttribute(s.attributes.skinIndex,t),fd.fromBufferAttribute(s.attributes.skinWeight,t),hd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=fd.getComponent(r);if(o!==0){let a=ud.getComponent(r);dd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qy.copy(hd).applyMatrix4(dd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},no=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ea=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new Bt,Yy=new Bt,Aa=class i{constructor(t=[],e=[]){this.uuid=Ln(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Yy;md.multiplyMatrices(a,e[r]),md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ea(e,t,t,Pn,Zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new no),this.bones.push(o),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},$n=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Bt,gd=new Bt,$o=[],xd=new Nn,Ky=new Bt,Dr=new $t,Ur=new Mn,Wi=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ky)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),xd.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Ur.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),gd.multiplyMatrices(n,qs),Dr.matrixWorld=gd,Dr.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,zh,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var io=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ta=new N,Ra=new N,_d=new Bt,Or=new _s,Jo=new Mn,rc=new N,yd=new N,ur=class extends we{constructor(t=new de,e=new io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),Ra.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(Ra);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;_d.copy(s).invert(),Or.copy(t.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),v=h.getX(x+1),_=jo(this,t,Or,l,m,v);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=jo(this,t,Or,l,x,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=jo(this,t,Or,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=jo(this,t,Or,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),Ra.fromBufferAttribute(o,r),e.distanceSqToSegment(Ta,Ra,rc,yd)>n)return;rc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(rc);if(!(l<t.near||l>t.far))return{distance:l,point:yd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var vd=new N,bd=new N,Ca=class extends ur{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vd.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(bd);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends ur{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new Bt,hh=new _s,Qo=new Mn,ta=new N,Pa=class extends we{constructor(t=new de,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Md.copy(s).invert(),hh.copy(t.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);ta.fromBufferAttribute(u,p),Sd(ta,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ta.fromBufferAttribute(u,g),Sd(ta,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(i,t,e,n,s,r,o){let a=hh.distanceSqToPoint(i);if(a<e){let l=new N;hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,l=new Bt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ro=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uh=class extends ro{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ea=new N,oc=new Yh,ac=new Yh,lc=new Yh,La=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),oc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),ac.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),lc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ac.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),lc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oc.calc(l),ac.calc(l),lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Zy(i,t){let e=1-i;return e*e*t}function $y(i,t){return 2*(1-i)*i*t}function Jy(i,t){return i*i*t}function Wr(i,t,e,n){return Zy(i,t)+$y(i,e)+Jy(i,n)}function jy(i,t){let e=1-i;return e*e*e*t}function Qy(i,t){let e=1-i;return 3*e*e*i*t}function tv(i,t){return 3*(1-i)*i*i*t}function ev(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return jy(i,t)+Qy(i,e)+tv(i,n)+ev(i,s)}var Na=class extends Dn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fh=class extends Dn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends Dn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends Dn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Dn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends Dn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wd(a,l.x,c.x,h.x,u.x),wd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Ed=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:La,CubicBezierCurve:Na,CubicBezierCurve3:fh,EllipseCurve:ro,LineCurve:Da,LineCurve3:dh,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:ph,SplineCurve:Oa}),mh=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ed[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ed[s.type]().fromJSON(s))}return this}},Fa=class extends mh{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Da(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Na(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ro(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ba=class i extends de{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new dt,d=new N,g=new N,x=new N,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let _=n+v*h*s,y=Math.sin(_),R=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*R,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);let C=l[3*w+0]*y,U=l[3*w+1],K=l[3*w+0]*R;c.push(C,U,K)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,R=y,w=y+t.length,C=y+t.length+1,U=y+1;r.push(R,w,U),r.push(C,U,w)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ka=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var gh=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new N,y=new N,R=new N;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],y),d(e[w+2],R),l(_,y,R,v)}function l(v,_,y,R){let w=R+1,C=[];for(let U=0;U<=w;U++){C[U]=[];let K=v.clone().lerp(y,U/w),b=_.clone().lerp(y,U/w),A=w-U;for(let V=0;V<=A;V++)V===0&&U===w?C[U][V]=K:C[U][V]=K.clone().lerp(b,V/A)}for(let U=0;U<w;U++)for(let K=0;K<2*(w-U)-1;K++){let b=Math.floor(K/2);K%2===0?(f(C[U][b+1]),f(C[U+1][b]),f(C[U][b])):(f(C[U][b+1]),f(C[U+1][b+1]),f(C[U+1][b]))}}function c(v){let _=new N;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new N;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=p(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;o.push(y,1-R)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],R=o[v+4],w=Math.max(_,y,R),C=Math.min(_,y,R);w>.9&&C<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new N,_=new N,y=new N,R=new N,w=new dt,C=new dt,U=new dt;for(let K=0,b=0;K<r.length;K+=9,b+=6){v.set(r[K+0],r[K+1],r[K+2]),_.set(r[K+3],r[K+4],r[K+5]),y.set(r[K+6],r[K+7],r[K+8]),w.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),R.copy(v).add(_).add(y).divideScalar(3);let A=p(R);x(w,b+0,v,A),x(C,b+2,_,A),x(U,b+4,y,A)}}function x(v,_,y,R){R<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=R/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var oo=class extends Fa{constructor(t){super(t),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fa().fromJSON(s))}return this}},nv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=av(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ao(r,o,e,a,l,d,0),o}};function rp(i,t,e,n,s){let r,o;if(s===_v(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ad(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ad(r,i[r],i[r+1],o);return o&&Qa(o,o.next)&&(co(o),o=o.next),o}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qa(e,e.next)||Te(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sv(i,n,s,r):iv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rv(ys(i),t,e),ao(i,t,e,n,s,r,2)):o===2&&ov(i,t,e,n,s,r):ao(ys(i),t,e,n,s,r,1);break}}}function iv(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zs(s,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=xh(d,g,t,e,n),v=xh(x,p,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Zs(a,h,l,u,c,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Zs(a,h,l,u,c,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Qa(s,r)&&op(s,n,n.next,r)&&lo(s,r)&&lo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),co(n),co(n.next),n=i=r),n=n.next}while(n!==i);return ys(n)}function ov(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mv(o,a)){let l=ap(o,a);o=ys(o,o.next),l=ys(l,l.next),ao(o,t,e,n,s,r,0),ao(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function av(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=rp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(pv(c));for(s.sort(lv),r=0;r<s.length;r++)e=cv(s[r],e);return e}function lv(i,t){return i.x-t.x}function cv(i,t){let e=hv(i,t);if(!e)return t;let n=ap(e,i);return ys(n,n.next),ys(e,e.next)}function hv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Zs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),lo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&uv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function uv(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function fv(i,t,e,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dv(s)}function dv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gv(i,t)&&(lo(i,t)&&lo(t,i)&&xv(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Qa(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qa(i,t){return i.x===t.x&&i.y===t.y}function op(i,t,e,n){let s=ia(Te(i,t,e)),r=ia(Te(i,t,n)),o=ia(Te(e,n,i)),a=ia(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function gv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function xv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ap(i,t){let e=new _h(i.i,i.x,i.y),n=new _h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ad(i,t,e,n){let s=new _h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _v(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Td(t),Rd(n,t);let o=t.length;e.forEach(Td);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rd(n,e[l]);let a=nv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var za=class i extends gh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ho=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new N,g=new dt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,_=v,y=v+n+1,R=v+n+2,w=v+1;a.push(_,y,w),a.push(y,R,w)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ha=class i extends de{constructor(t=new oo([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Xr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Xr.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=Xr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],_=v[0]+u,y=v[1]+u,R=v[2]+u;n.push(_,y,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return yv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function yv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var uo=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let w=R/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(w+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],R=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,w),(m!==n-1||l<Math.PI)&&d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Va=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Un=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wn=class extends Un{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bv(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Cd(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function lp(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yh=class extends Gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=t,a=2*e-n;break;case vf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yf:o=t,l=2*n-e;break;case vf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+v*o[c+R]+_*o[l+R]+y*o[u+R];return r}},vh=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},bh=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case or:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return or;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&vv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=or;var Xi=class extends On{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=rr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends On{};Wa.prototype.ValueTypeName="color";var vi=class extends On{};vi.prototype.ValueTypeName="number";var Mh=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},bi=class extends On{InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends On{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=rr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends On{};Mi.prototype.ValueTypeName="vector";var Ga=class{constructor(t="",e=-1,n=[],s=bm){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Sv(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=bv(l);l=Cd(l,1,h),c=Cd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new vi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let p=[],m=[];lp(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}s.push(new vi(".morphTargetInfluence["+x+"]",p,m))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(Mi,d+".position",f,"pos",s),n(bi,d+".quaternion",f,"rot",s),n(Mi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Mv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return Wa;case"quaternion":return bi;case"bool":case"boolean":return Xi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Sv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Mv(i.type);if(i.times===void 0){let e=[],n=[];lp(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var Bi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},wv=new Sh,Si=class{constructor(t){this.manager=t!==void 0?t:wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var di={},wh=class extends Error{constructor(t,e){super(t),this.response=e}},fo=class extends Si{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(di[t]!==void 0){di[t].push({onLoad:e,onProgress:n,onError:s});return}di[t]=[],di[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=di[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,C=h.length;w<C;w++){let U=h[w];U.onProgress&&U.onProgress(R)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(p)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Bi.add(t,c);let h=di[t];delete di[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=di[t];if(h===void 0)throw this.manager.itemError(t),c;delete di[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Eh=class extends Si{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=$r("img");function l(){h(),Bi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Xa=class extends Si{constructor(t){super(t)}load(t,e,n,s){let r=new Ze,o=new Eh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},fr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qa=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new Bt,Id=new N,Pd=new N,po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ah=class extends po{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ar*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},dr=class extends fr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ah}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ld=new Bt,Fr=new N,hc=new N,Th=class extends po{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),hc.copy(n.position),hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},Yi=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rh=class extends po{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ki=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},mr=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ya=class extends Si{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Bi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Bi.add(t,l),r.manager.itemStart(t)}};var Kh="\\[\\]\\.:\\/",Ev=new RegExp("["+Kh+"]","g"),Zh="[^"+Kh+"]",Av="[^"+Kh.replace("\\.","")+"]",Tv=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Rv=/(WCOD+)?/.source.replace("WCOD",Av),Cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Pv=new RegExp("^"+Tv+Rv+Cv+Iv+"$"),Lv=["material","materials","bones","map"],Ch=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ev,"")}static parseTrackName(t){let e=Pv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Ch;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Nd=new Bt,Ka=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(t,e=!0,n=[]){return Ih(t,this,n,e),n.sort(Dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ih(t[s],this,n,e);return n.sort(Dd),n}};function Dd(i,t){return i.distance-t.distance}function Ih(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ih(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ph);var it={title:"Village Blacksmith",tagline:"Strike while it still glows",loading:"Lighting the forge",failed:"The picture did not load. Please refresh the page",startNew:"Light the forge",cont:"Keep forging",startJob:"Take order {n}",dailyBtn:"Order of the day",dailyDone:"Forge it again",pick:"Choose an order",book:"Things made",restart:"Start over",restartAsk:"You will lose your orders, coins and tools. Start again from the first day?",yes:"Start over",no:"Keep them",close:"Close",keys:"Aim with the mouse and click, or use ← → and Space",keysTitle:"Tap the iron and the hammer falls",pause:"Taking a break",resume:"Back to work",again:"Restart this order",againShort:"Again",retry:"Try again",quit:"To the title",home:"Title",next:"Next order",sound:"Sound",on:"on",off:"off",go:"Start",pair:"{a} first, then: {b}",nextItem:"Next piece",contToast:"Right where you left off",help:["The brighter the iron, the softer it is. When it turns dull red, put it back in the fire.","Hold and let go to hit harder. The triangle points to the part that needs it most."],keysPlay:"Space strike · F turn · R fire · Enter next · Esc pause",won:"{n} coins",stars:"{n} stars",jobNo:"Order {n}",dailySub:"Order of the day",dailyName:"Rush order: {a}",time:"Time left",step:"Step {n} of {m}",shop:"Tools to buy",buy:"{n} coins",need:"{n} short",owned:"Yours",bookSub:"{n} of 14 pieces forged",notFound:"Not forged yet",places:["Village forge","Forge at the market","Old mountain ironworks"],ranks:["Bellows hand","Striker","Forge hand","Blacksmith","Master smith"],steps:{heat:"Heat",ham:"Hammer",bend:"Bend",punch:"Punch",twist:"Twist",fold:"Fold and weld",quench:"Quench",grind:"Grind",tune:"Tune",bell:"Round the bell",test:"Try it out"},acts:{takeOut:"Take out",fire:"Into the fire",turn:"Turn",next:"Next step",fold:"Fold",listen:"Hear the note"},notes:{heatBlow:"Press and hold to work the bellows",heatHold:"Hold until the iron glows yellow",heatNow:"Now. Take it out",heatOver:"Too hot. Take it out quickly",hamFlat:"Tap the iron. Widen it to the white line",hamEdge:"It is on edge now. Narrow the tip",turnNow:"This side is done. Turn it",cold:"It has gone cold. Back into the fire",over:"Too wide. Turn it and hit the side",bend:"Press at the triangle to bend it on the horn",flipNow:"It has to bend the other way. Turn it",overBend:"Bent too far. Turn it and ease it back",punchSet:"Set the punch on the chalk mark",punchHit:"Strike the punch through",twist:"Press and hold to twist the bar",twistStop:"Let go",foldFlat:"Hit it all over to spread it out",foldNow:"Wide enough. Fold it",weld:"Strike fast and weld it before it cools",quenchWait:"Let it cool a little, down to orange",quenchNow:"Press now to dip it",quenchHold:"Keep holding",quenchOut:"Let go now",grind:"Hold the edge to the stone and slide it",grindMove:"The edge is hot. Slide along",tuneUp:"The note is low. Hit the right side",tuneDown:"The note is high. Hit the left side",bell:"Strike when a bulge is under the hammer",test:"Tap to try it out"},keyNotes:{heatBlow:"Hold Space to work the bellows",hamFlat:"Move with ← → and strike with Space, out to the white line",bend:"Move to the triangle and press Space to bend",twist:"Hold Space to twist the bar",quenchNow:"Press Space now to dip it",grind:"Hold Space and slide the edge with ← →",test:"Press Space to try it out"},pops:{burn:"It is burning",colour:"Lovely color",early:"A bit early",late:"A bit late",cold:"Cold",coldHit:"Too cold",solid:"Solid",beat:"On the beat",exact:"Spot on",holed:"Through",twisted:"Twisted",welded:"Welded",keen:"Hard and true",tough:"Quenched",tooHot:"It was too hot",tooCool:"It was too cool",soon:"Out too soon",long:"In too long",blue:"The edge went blue",mirror:"Like a mirror",sharp:"Sharp",tuned:"In tune",nearHit:"Close",missBell:"Missed",coldQuench:"Too cold, heat it again"},items:{homi:"Hand hoe",ring:"Door knocker",sickle:"Sickle",shoe:"Horseshoe",pothook:"Cauldron hook",knife:"Kitchen knife",axe:"Axe",chime:"Wind chime",lamp:"Lamp bracket",damask:"Folded knife",bell:"Bell",shears:"Shear half",poker:"Fire poker",hook:"Wall hook"},memo:{homi:"A wide blade for digging",ring:"The whole house can hear it",sickle:"The edge is on the inside",shoe:"Four nail holes",pothook:"The twist makes it strong",knife:"Thick back, thin edge",axe:"Heavy head, thin edge",chime:"With a little iron fish",lamp:"A long neck off the wall",damask:"Folded three times",bell:"It takes two to forge",shears:"Made to fit the old half",poker:"For stirring the embers",hook:"Held up by two nails"},jobs:[["The neck of my hoe snapped, and the potatoes are waiting. Make me a nice wide one.","Granny Okrye","Heat it bright, hammer it flat, then bend the neck.","It slides right into the soil. You are quicker than your teacher."],["My door knocker wore out and I never hear my guests. Can you curl me a new one?","Duchil","Turn the iron to stand it on edge and hit the side.","They will hear that behind the hill."],["Your teacher made me this sickle ten years ago. Could you make one just like it?","Hagyeong","Blades get dipped in water, then sharpened on the stone.","The grass falls at a touch. It is just the same."],["The stable ring fell off and the horse needs a shoe. We have to walk to the market.","Duchil","Set the punch on the chalk marks and make the nail holes.","Even his steps sound better. Come along to the market with us."],["I got a bigger soup pot and the hook bent. I need a wall hook for the ladle too.","Hagyeong","When you twist a bar, let go at the right number of turns.","Filled to the brim, and it does not budge."],["I have a hundred radishes to slice. A thin, straight knife, please, and a fire poker.","Granny Okrye","Quench it at orange. Take it out at dark red.","It slices them as thin as paper."],["I have to cut grass and split wood before the snow. A sickle, and an axe with a heavy head.","Duchil","Your helper swings too. Take turns and the iron sinks deeper.","One swing and it splits. I hear your teacher is up at the old ironworks."],["Three chimes for the eaves, please, and they all have to sound different. And a hook for them!","Sori","A longer bar sounds lower. A shorter one sounds higher.","When the wind blows, it plays a song!"],["It is dark up here at night. I would like a hook for the pot and a lamp bracket for the wall.","Granny Okrye","Twist, bend and punch, all on one piece.","Now I can see the wall. Is that half a pair of shears up there?"],["The mountain road ate another horseshoe. And that wavy knife your teacher has, can you make one?","Hagyeong","Spread it, fold it, and weld it while it is hot. Three times.","The waves really do flow."],["The fire bell got dented. Please make it round again. And a chime to tell us about the wind.","Sori","The bell turns. Strike when a bulge is under the hammer.","They heard it all the way down in the village!"],["I hurt my hand with only half the shears done. Warm up on a knife, then forge me the other half.","Your teacher","Use everything you have learned. It has to fit the old half.","That is a good sound when they close. The forge is yours now."]],dailyJob:["I really need it today. Can you hurry?","A hurried guest","Short on time, but it pays well. The piece changes every day.","So soon? Thank you."],ups:{ham2:["Heavy hammer","Sinks deeper with each hit"],tongs:["Long tongs","The iron cools more slowly"],bellows:["Big bellows","Heats up in no time"],stone:["Fine grindstone","Sharpens faster"],anvil:["Wide anvil","Each hit covers more"],helper:["Hire a helper","Swings with you every time"],ham3:["Your teacher's hammer","The deepest, widest hit"],hood:["Brick hearth","The iron stays hot longer"]},res:{shape:"Shape",heat:"Heat",fin:"Finish",mark:"No flaws",pay:"Pay",tip:"Early tip",two:"This will do nicely. Thank you.",one:"A little crooked, but I can use it.",next2:"Match the pattern more closely for two stars",next3:"Get both the color and the shape right for three stars",promo:"New rank: {r}",late:"The customer went home",lateSub:"{a}: want to give it another try?",end:"All twelve orders are done. A rush order now comes in every day."}};function $h(i,t){if(t===Yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===go||t===$a){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===go)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var tl=class extends Si{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new iu(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new du(e)}),this.register(function(e){return new pu(e)}),this.register(function(e){return new mu(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new lu(e)}),this.register(function(e){return new cu(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new hu(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new fu(e)}),this.register(function(e){return new uu(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new gu(e)}),this.register(function(e){return new xu(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(t);o=Ki.resolveURL(c,this.path)}else o=Ki.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new fo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===dp){try{o[ee.KHR_BINARY_GLTF]=new _u(t)}catch(u){s&&s(u);return}r=JSON.parse(o[ee.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Eu(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ee.KHR_MATERIALS_UNLIT:o[u]=new eu;break;case ee.KHR_DRACO_MESH_COMPRESSION:o[u]=new yu(r,this.dracoLoader);break;case ee.KHR_TEXTURE_TRANSFORM:o[u]=new vu;break;case ee.KHR_MESH_QUANTIZATION:o[u]=new bu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function Nv(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var ee={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(t){this.parser=t,this.name=ee.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Ft(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],qe);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yi(h),c.distance=u;break;case"spot":c=new dr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},eu=class{constructor(){this.name=ee.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(t,e,n){let s=[];t.color=new Ft(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],qe),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,tn))}return Promise.all(s)}},nu=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},iu=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new dt(a,a)}return Promise.all(r)}},su=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ru=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ou=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Ft(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],qe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,tn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},au=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},lu=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ft().setRGB(a[0],a[1],a[2],qe),Promise.all(r)}},cu=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},hu=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ft().setRGB(a[0],a[1],a[2],qe),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,tn)),Promise.all(r)}},uu=class{constructor(t){this.parser=t,this.name=ee.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},fu=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},du=class{constructor(t){this.parser=t,this.name=ee.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},pu=class{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},mu=class{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},gu=class{constructor(t){this.name=ee.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},xu=class{constructor(t){this.name=ee.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Bt,p=new N,m=new Ue,v=new N(1,1,1),_=new Wi(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(p,m,v));for(let y in l)if(y==="_COLOR_0"){let R=l[y];_.instanceColor=new $n(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);we.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},dp="glTF",xo=12,cp={JSON:1313821514,BIN:5130562},_u=class{constructor(t){this.name=ee.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xo,r=new DataView(t,xo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===cp.JSON){let c=new Uint8Array(t,xo+o,a);this.content=n.decode(c)}else if(l===cp.BIN){let c=xo+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ee.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Su[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Su[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=_r[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(d)},a,c,qe,f)})})}},vu=class{constructor(){this.name=ee.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},bu=class{constructor(){this.name=ee.KHR_MESH_QUANTIZATION}},el=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,p=-2*d+3*f,m=d-f,v=1-p,_=m-f+u;for(let y=0;y!==a;y++){let R=o[x+y+a],w=o[x+y+l]*h,C=o[g+y+a],U=o[g+y]*h;r[y]=v*R+_*w+p*C+m*U}return r}},Dv=new Ue,Mu=class extends el{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Dv.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hp={9728:en,9729:pn,9984:Oh,9985:kr,9986:Ys,9987:ti},up={33071:gi,33648:Kr,10497:gs},Jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uv={CUBICSPLINE:void 0,LINEAR:or,STEP:rr},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ov(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Un({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function bs(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function wi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Fv(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Bv(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kv(i){let t,e=i.extensions&&i.extensions[ee.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Qh(e.attributes):t=i.indices+":"+Qh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Qh(i.targets[n]);return t}function Qh(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Hv=new Bt,Eu=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Nv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Xa(this.options.manager):this.textureLoader=new Ya(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return bs(r,a,s),wi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ee.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ki.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Jh[s.type],a=_r[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ge(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Jh[s.type],c=_r[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=e.cache.get(v);_||(x=new c(a,m*d,s.count*d/h),_=new to(x,d/h),e.cache.add(v,_)),p=new eo(_,l,f%d/h,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),p=new ge(x,l,g);if(s.sparse!==void 0){let m=Jh.SCALAR,v=_r[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new v(o[1],_,s.sparse.count*m),w=new c(o[2],y,s.sparse.count*l);a!==null&&(p=new ge(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let C=0,U=R.length;C<U;C++){let K=R[C];if(p.setX(K,w[C*l]),l>=2&&p.setY(K,w[C*l+1]),l>=3&&p.setZ(K,w[C*l+2]),l>=4&&p.setW(K,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=hp[f.magFilter]||pn,h.minFilter=hp[f.minFilter]||ti,h.wrapS=up[f.wrapS]||gs,h.wrapT=up[f.wrapT]||gs,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let p=new Ze(x);p.needsUpdate=!0,f(p)}),e.load(Ki.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),wi(u,o),u.userData.mimeType=o.mimeType||zv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ee.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ee.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ee.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new so,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new io,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Un}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[ee.KHR_MATERIALS_UNLIT]){let u=s[ee.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ft(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],qe),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,tn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ie);let h=r.alphaMode||jh.OPAQUE;if(h===jh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new dt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==rn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rn){let u=r.emissiveFactor;a.emissive=new Ft().setRGB(u[0],u[1],u[2],qe)}return r.emissiveTexture!==void 0&&o!==rn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,tn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),wi(u,r),e.associations.set(u,{materials:t}),r.extensions&&bs(s,u,r),u})}createUniqueName(t){let e=ve.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ee.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return fp(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=kv(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ee.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=fp(new de,c,e),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Ov(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=o[d],m,v=c[d];if(p.mode===Fn.TRIANGLES||p.mode===Fn.TRIANGLE_STRIP||p.mode===Fn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new wa(x,v):new $t(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Fn.TRIANGLE_STRIP?m.geometry=$h(m.geometry,$a):p.mode===Fn.TRIANGLE_FAN&&(m.geometry=$h(m.geometry,go));else if(p.mode===Fn.LINES)m=new Ca(x,v);else if(p.mode===Fn.LINE_STRIP)m=new ur(x,v);else if(p.mode===Fn.LINE_LOOP)m=new Ia(x,v);else if(p.mode===Fn.POINTS)m=new Pa(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Bv(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),wi(m,r),p.extensions&&bs(s,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&bs(s,u[0],r),u[0];let f=new be;r.extensions&&bs(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ze($d.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new cr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),wi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Bt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Aa(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let v=0,_=f.length;v<_;v++){let y=f[v],R=d[v],w=g[v],C=x[v],U=p[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let K=n._createAnimationTracks(y,R,w,C,U);if(K)for(let b=0;b<K.length;b++)m.push(K[b])}return new Ga(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Hv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new no:c.length>1?h=new be:c.length===1?h=c[0]:h=new we,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),wi(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){let u=new Bt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new be;n.name&&(r.name=s.createUniqueName(n.name)),wi(r,n),n.extensions&&bs(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Sn||f instanceof Ze)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];Zi[r.path]===Zi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Zi[r.path]){case Zi.weights:c=vi;break;case Zi.rotation:c=bi;break;case Zi.position:case Zi.scale:c=Mi;break;default:switch(n.itemSize){case 1:c=vi;break;case 2:case 3:default:c=Mi;break}break}let h=s.interpolation!==void 0?Uv[s.interpolation]:or,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Zi[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=wu(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof bi?Mu:el;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vv(i,t,e){let n=t.attributes,s=new Nn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=wu(_r[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=wu(_r[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function fp(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Su[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return ae.workingColorSpace!==qe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),wi(i,t),Vv(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Fv(i,t.targets,e):i})}var $e=i=>new Ft(i),ce=(i=0,t=0,e=0)=>new N(i,t,e),Yt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Au=(i,t,e)=>i+(t-i)*e,Ee=(i,t,e)=>(e=Yt((e-i)/(t-i)),e*e*(3-2*e));var $i=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},pp=(i,t=0,e=0)=>{let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=u=>u*u*(3-2*u),a=o(i-n),l=o(t-s),c=o(e-r),h=Au;return h(h(h($i(n,s,r),$i(n+1,s,r),a),h($i(n,s+1,r),$i(n+1,s+1,r),a),l),h(h($i(n,s,r+1),$i(n+1,s,r+1),a),h($i(n,s+1,r+1),$i(n+1,s+1,r+1),a),l),c)*2-1},Tb=new Bt,Wv=new Ue,Gv=new sn,mp=(i=0,t=0,e=0,n=0,s=0,r=0,o=1)=>new Bt().compose(ce(i,t,e),Wv.setFromEuler(Gv.set(n,s,r)).clone(),Array.isArray(o)?ce(...o):ce(o,o,o)),Ms=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n={}){if(t=t.clone(),e&&t.applyMatrix4(e),!t.index){let h=t.attributes.position.count;t.setIndex([...Array(h).keys()])}(!t.attributes.normal||n.fix)&&t.computeVertexNormals();let s=t.attributes.position,r=t.attributes.normal,o=this.p.length/3,a=ce(),l=ce(),c=typeof n.col=="function"?null:$e(n.col??"#fff");for(let h=0;h<s.count;h++){a.fromBufferAttribute(s,h),l.fromBufferAttribute(r,h),this.p.push(a.x,a.y,a.z),this.n.push(l.x,l.y,l.z);let u=c||n.col(a,l);this.c.push(u.r,u.g,u.b,n.surf??1)}for(let h of t.index.array)this.i.push(h+o);return this}build(){let t=new de,e=(n,s)=>new ge(new Float32Array(n),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,4)),t.setIndex(this.i),t.computeBoundingSphere(),t}},gp=(i,t=32)=>new Ba(i.map(([e,n])=>new dt(Math.max(e,1e-4),n)),t),xp=(i,t)=>{let e=i.attributes.position,n=i.attributes.normal,s=ce(),r=ce();for(let o=0;o<e.count;o++)s.fromBufferAttribute(e,o),r.fromBufferAttribute(n,o),s.addScaledVector(r,t(s,r)),e.setXYZ(o,s.x,s.y,s.z);return i.computeVertexNormals(),i};var Ji={value:0},Ss=`float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.28+n3(p*4.3+3.)*.17;}
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}`,Xv=i=>{i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.82:sf>.62?.38:sf>.37?.32:sf>.12?.08:.5;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.85:0.;").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},qv={value:1},Tu=(i={})=>{let t=new Un({vertexColors:!0,...i});return t.onBeforeCompile=e=>{e.uniforms.glow=qv,Xv(e),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float glow;`).replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*(.05+glow*2.2);")},t.customProgramCacheKey=()=>"surf"+(i.side??0),t},Yv="vec3 hotc(float h){float a=smoothstep(.27,.5,h),b=smoothstep(.48,.72,h),c=smoothstep(.7,.92,h),d=smoothstep(.92,1.12,h);vec3 k=mix(vec3(.55,.012,.002),vec3(1.,.1,.006),b);k=mix(k,vec3(1.,.36,.035),c);k=mix(k,vec3(1.,.8,.42),d);return k*(a*.22+b*.95+c*1.9+d*2.6);}",_o=()=>{let i={uT:Ji,uLay:{value:0},uSeed:{value:0},uWet:{value:0},uTem:{value:0},uHol:{value:Array.from({length:4},()=>new le)},uCr:{value:0}},t=new Un({metalness:.8,roughness:.5,side:Ie});return t.userData.u=i,t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT;attribute vec3 aM;varying vec4 vT;varying vec3 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT;vM=aM;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;varying vec3 vM;uniform mat3 normalMatrix;uniform float uLay,uSeed,uWet,uTem,uCr;uniform vec4 uHol[4];${Ss}${Yv}`).replace("#include <color_fragment>",`for(int i=0;i<4;i++){vec4 q=uHol[i];if(q.z>0.&&distance(vM.xz,q.xy)<q.z)discard;}
float nA=fb(vM*vec3(230.,160.,230.)+uSeed*.7),nB=n3(vM*vec3(900.,500.,900.)),nC=n3(vM*vec3(70.,60.,70.)+4.);
float pol=smoothstep(.15,.85,vT.y+(nC-.5)*.35*(1.-vT.y));float sc=smoothstep(.47,.6,nA)*(1.-vT.z)*(1.-pol);
vec3 st=mix(vec3(.075,.078,.088),vec3(.14,.135,.135),nB*.6+nC*.4);st=mix(st,vec3(.05,.045,.05),sc*.6);st=mix(st,vec3(.2,.1,.055),smoothstep(.62,.8,nC)*.35);
float ln=n3(vM*vec3(2600.,60.,90.));vec3 br=mix(vec3(.5,.51,.53),vec3(.78,.79,.8),ln);
if(uLay>1.){float wv=fb(vec3(vM.xz*vec2(38.,55.),2.))*1.6+vM.z*30.;float bd=abs(fract((wv+nC*.5)*uLay*.22)-.5)*2.;br=mix(vec3(.17,.18,.2),br*1.06,smoothstep(.3,.62,bd+(nB-.5)*.2));}
br=mix(br,mix(vec3(.75,.55,.22),vec3(.28,.33,.6),smoothstep(.3,.8,uTem)),uTem*.35*(1.-vT.w));
diffuseColor.rgb=mix(st,br,pol);float crk=uCr*smoothstep(.035,.0,abs(fb(vM*vec3(150.,90.,60.)+9.)-.5))*smoothstep(.5,.62,nC+uCr*.25);diffuseColor.rgb*=1.-.93*min(1.,crk);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.46,.72,sc),.2+.12*ln,pol)*(1.-.55*uWet);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.72,.96,pol);").replace("#include <normal_fragment_maps>","{vec3 q=vM*vec3(190.,120.,190.)+uSeed*.7;float e=.3,h0=fb(q);vec3 g=vec3(fb(q+vec3(e,0,0))-h0,0.,fb(q+vec3(0,0,e))-h0)/e;normal=normalize(normal-(normalMatrix*g)*.42*(1.-pol*.92));}").replace("#include <emissivemap_fragment>","float hh=vT.x+(nC-.5)*.07-sc*.13+vT.z*.05;float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);totalEmissiveRadiance+=hotc(hh-rim*.05)*(1.-sc*.45)*(1.-.8*min(1.,crk));diffuseColor.rgb*=1.-.85*smoothstep(.45,.8,hh);")},t.customProgramCacheKey=()=>"iron",t},_p={transparent:!0,depthWrite:!1,toneMapped:!1},ws=(i="#ff7a22",t=1)=>new Xe({..._p,blending:qr,uniforms:{c:{value:$e(i)},a:{value:t},s:{value:new dt(1,1)}},vertexShader:"uniform vec2 s;varying vec2 v;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*s;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;uniform float a;varying vec2 v;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4(c*a*(d*d*.55+d*d*d*d*.6),1.);}"}),yp=()=>{let i={uT:Ji,uB:{value:0}},t=new Xe({..._p,blending:qr,side:Ie,uniforms:i,vertexShader:"attribute float ph;varying vec2 v;varying float f;uniform float uB;void main(){v=uv;f=ph;vec3 p=position;p.y*=.55+uB*.75;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;varying float f;uniform float uT,uB;${Ss}void main(){vec2 p=vec2(v.x*2.-1.,v.y);float n=fb(vec3(p.x*1.6+f*9.,p.y*2.2-uT*(1.9+uB*1.8),f*7.+uT*.4));p.x+=(n-.5)*1.1*p.y;float w=(1.-p.y)*(.35+.65*smoothstep(0.,.25,p.y));float d=smoothstep(w,w*.2,abs(p.x)+(n-.45)*.55);d*=smoothstep(1.,.55,p.y+n*.25)*smoothstep(0.,.08,p.y);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.72,.3),smoothstep(.25,.95,d*(1.15-p.y)));gl_FragColor=vec4(c*d*(.55+uB*.6),1.);}`});return t.userData.u=i,t},vp=()=>{let i={uT:Ji,uH:{value:1}},t=new Un({roughness:.95});return t.userData.u=i,t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=(modelMatrix*vec4(position,1.)).xyz;
#ifdef USE_INSTANCING
vO=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
#endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uH;${Ss}`).replace("#include <color_fragment>","float a=fb(vO*46.),f=fb(vec3(vO.xz*22.,uT*.7)),r=1.-smoothstep(.05,.235,distance(vO.xz,vec2(-.52,-1.08)));diffuseColor.rgb=mix(vec3(.012,.011,.012),vec3(.09,.082,.08),smoothstep(.5,.8,a)*(1.-r*.7));").replace("#include <emissivemap_fragment>","float g=clamp(smoothstep(.62,.3,a)*(r*1.25+.05)+r*r*.55*f,0.,1.5);totalEmissiveRadiance+=(vec3(1.,.07,.004)*g*1.1+vec3(1.,.36,.04)*g*g*g*.9)*uH*(.5+.7*f);")},t.customProgramCacheKey=()=>"coal",t};var{exp:ji,abs:Es,min:Qi,max:ni,log:bp,PI:Pb}=Math,un=(i,t=0,e=1)=>Qi(e,ni(t,i)),Je=(i,t,e)=>(e=un((e-i)/(t-i)),e*e*(3-2*e)),mn=(i,t,e=.08,n=e)=>s=>Je(i-e,i,s)*(1-Je(t,t+n,s)),Ru=()=>0,Oe=()=>new Float32Array(60),ii=class i{constructor(t){this.sp=t;let e=this.o={u:t.u||Ru,v:t.v||Ru,off:t.off||Ru};this.u=Oe(),this.v=Oe(),this.k=Oe(),this.q=Oe(),this.h=Oe(),this.p=Oe(),this.ut=Oe(),this.vt=Oe(),this.kt=Oe(),this.qt=Oe(),this.j=Oe(),this.mt=Oe(),this.wt=Oe();for(let r=0;r<60;r++){let o=(r+.5)/60;this.ut[r]=e.u(o),this.vt[r]=e.v(o),this.j[r]=Math.sin(r*12.99)*.5+Math.sin(r*5.3)*.5,this.mt[r]=-this.ut[r]+.5*this.vt[r],this.wt[r]=.74*this.ut[r]-this.vt[r]}let n=0,s=Oe();for(let[r,o,a]of t.bend||[]){let l=0,c=Oe();for(let h=0;h<60;h++)c[h]=mn(r,o,.02)((h+.5)/60),l+=c[h];for(let h=0;h<60;h++)s[h]+=c[h]/l*a;n++}this.kt.set(s),this.crack=0,this.burn=0,this.holes=[],this.layers=1,this.hits=0,this.wet=0,this.hard=0,this.sumU=0;for(let r=0;r<60;r++)this.sumU+=this.ut[r]+this.vt[r];this.sumK=this.kt.reduce((r,o)=>r+Es(o),0)}t(t){return this.sp.t*ji(-this.u[t]+.5*this.v[t])}w(t){return this.sp.w*ji(.74*this.u[t]-this.v[t])}d(t){return this.sp.len/60*ji(.26*this.u[t]+.5*this.v[t])}tT(t){return this.sp.t*ji(this.mt[t])}wT(t){return this.sp.w*ji(this.wt[t])}off(t){let e=this.ut[t]>.05?Qi(1.2,this.u[t]/this.ut[t]):0;return this.o.off((t+.5)/60)*e}len(){let t=0;for(let e=0;e<60;e++)t+=this.d(e);return t}pos(t){let e=0;for(let n=0;n<60;n++){let s=this.d(n);t[n]=e+s/2,e+=s}return e}soft(t){return Je(.4,.74,this.h[t])}hit(t,e,n,s={}){let r=s.sig||.02,o=i.P||(i.P=Oe());this.pos(o);let a=0,l=0,c=0;this.hits++;for(let h=0;h<60;h++){let u=ji(-(((o[h]-t)/r)**2));if(u<.02)continue;let f=this.soft(h);l+=this.h[h]*u,c+=u;let d=n?this.v:this.u,g=n?this.vt:this.ut,x=g[h]-d[h],p=e*u*f*(s.gain||.3)/(1+.35*d[h]);x<.12&&(p*=un(s.help??.5)),x<-.1&&(p*=.75),d[h]+=p,a+=p}return l=c?l/c:0,l<.44&&!s.safe&&(this.crack=Qi(1,this.crack+e*.055*(.44-l)/.2)),{done:a,hot:l}}bend(t,e,n,s={}){let r=i.P||(i.P=Oe());this.pos(r);let o=0,a=0,l=0,c=0;for(let h=0;h<60;h++)c+=ji(-(((r[h]-t)/.017)**2));for(let h=0;h<60;h++){let u=ji(-(((r[h]-t)/.017)**2));if(u<.02)continue;o+=this.h[h]*u,a+=u;let f=(this.kt[h]-this.k[h])*n,d=e*.62*u*this.soft(h)*(s.gain||1)/c;f<d&&(d=ni(0,f)+(d-ni(0,f))*(1-(s.help??.6))),this.k[h]+=d*n,l+=d}return o=a?o/a:0,o<.44&&!s.safe&&(this.crack=Qi(1,this.crack+e*.055*(.44-o)/.2)),{done:l,hot:o}}fill(t){let e=t?this.v:this.u,n=t?this.vt:this.ut,s=0,r=0,o=0,a=-1,l=.1;for(let c=0;c<60;c++){if(n[c]<.02&&e[c]<.02)continue;r+=n[c],s+=Qi(n[c],e[c]),o+=ni(0,e[c]-n[c]-.14);let h=(n[c]-e[c])*(c<6?.18:1);h>l&&(l=h,a=c)}return{got:a<0?1:s/r,over:r?o/(r+1):0,need:a,left:l}}fillK(){let t=0,e=0,n=0,s=-1,r=.02,o=0,a=Oe.b||(Oe.b=Oe());for(let l=0;l<60;l++){let c=this.kt[l],h=c<0?-1:1,u=this.k[l]*h;e+=Es(c),t+=un(u,0,Es(c)),n+=c===0?Es(u):ni(0,u-Es(c)),o=0;for(let f=ni(0,l-2);f<=Qi(59,l+2);f++){let d=this.kt[f]<0?-1:1;o+=ni(0,this.kt[f]*d-this.k[f]*d)}a[l]=o,o>r&&(r=o,s=l)}return{got:e?t/e:1,over:e?n/e:0,need:s,left:r}}shape(){let t=0,e=0;for(let s=0;s<60;s++){let r=.35+this.ut[s]+this.vt[s],o=Es(bp(this.w(s)/this.wT(s))),a=Es(bp(this.t(s)/this.tT(s)));t+=r*un((ni(o,a*.6)-.07)/.5),e+=r}let n=1-t/e;if(this.sumK){let s=this.fillK();n*=un(s.got*1.04)*(1-un(s.over*1.3))}return un(n)}heat(t,e,n={}){let[s,r]=this.sp.hot||[.1,1],o=.52+.74*e,a=0;for(let l=0;l<60;l++){let c=mn(s,r,.1)((l+.5)/60),h=o*(.25+.75*c);this.h[l]+=(h-this.h[l])*t*(h>this.h[l]?.2+.34*e:.12)*(n.fast||1),a=ni(a,this.h[l])}return a>1.06&&(this.burn=Qi(1,this.burn+(a-1.06)*t*1.6)),a}cool(t,e=1){for(let n=0;n<60;n++){let s=un(.012/this.t(n),.7,1.7);this.h[n]=ni(0,this.h[n]-t*e*s*(.01+.05*this.h[n]*this.h[n]))}for(let n=1;n<59;n++)this.h[n]+=(this.h[n-1]+this.h[n+1]-2*this.h[n])*Qi(.2,t*1.2)}temp(){let[t,e]=this.sp.hot||[.1,1],n=0,s=0;for(let r=0;r<60;r++){let o=(r+.5)/60;o>t&&o<e&&(n+=this.h[r],s++)}return n/s}fold(){for(let t=0;t<60;t++)this.u[t]*=.12;this.layers*=2}save(){let t=(e,n)=>Array.from(e,s=>Math.round(s*n));return{u:t(this.u,500),v:t(this.v,500),k:t(this.k,2e3),q:t(this.q,1e3),h:t(this.h,200),p:t(this.p,100),c:Math.round(this.crack*1e3),b:Math.round(this.burn*1e3),l:this.layers,H:this.holes}}load(t){let e=(n,s,r,o,a)=>{if(!Array.isArray(s)||s.length!==60)throw 0;for(let l=0;l<60;l++){let c=+s[l]/r;n[l]=Number.isFinite(c)?un(c,o,a):0}};return e(this.u,t.u,500,0,3),e(this.v,t.v,500,0,3),e(this.k,t.k,2e3,-1,1),e(this.q,t.q,1e3,-30,30),e(this.h,t.h,200,0,1.3),e(this.p,t.p,100,0,1),this.crack=un(+t.c/1e3||0),this.burn=un(+t.b/1e3||0),this.layers=un(+t.l||1,1,64),this.holes=(Array.isArray(t.H)?t.H:[]).slice(0,4).map(n=>[un(+n[0]||0),un(+n[1]||0,-1,1),un(+n[2]||0,0,.02)]),this}};var te=16,on=61,Bn=new Float32Array(on),si=new Float32Array(on),Ei=new Float32Array(on),Ob=new Float32Array(60),Cu=Array.from({length:te},(i,t)=>{let e=(t+.5)/te*Math.PI*2,n=s=>Math.sign(s)*Math.abs(s)**.34;return[n(Math.sin(e))/1,n(Math.cos(e))]}),Mp=Cu.reduce((i,t)=>Math.max(i,t[0],t[1]),0);for(let i of Cu)i[0]/=Mp,i[1]/=Mp;var nl=class{constructor(){let t=this.g=new de,e=on*te+2,n=(l,c)=>{let h=new ge(new Float32Array(e*c),c);return h.setUsage(gr),t.setAttribute(l,h),h.array};this.p=n("position",3),this.nn=n("normal",3),this.T=n("aT",4),this.M=n("aM",3);let s=[];for(let l=0;l<60;l++)for(let c=0;c<te;c++){let h=l*te+c,u=l*te+(c+1)%te,f=h+te,d=u+te;s.push(h,f,u,u,f,d)}for(let l=0;l<te;l++)s.push(on*te,l,(l+1)%te,on*te+1,60*te+(l+1)%te,60*te+l);t.setIndex(s),this.mat=_o(),this.mesh=new $t(t,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.root=new be,this.root.add(this.mesh),this.halo=new $t(new hn(2,2),ws("#ff6a1c",0)),this.halo.frustumCulled=!1,this.halo.renderOrder=5,this.root.add(this.halo);let r=this.og=new de,o=on*4;this.op=new Float32Array(o*3),this.oc=new Float32Array(o*4);for(let[l,c,h]of[["position",this.op,3],["color",this.oc,4]]){let u=new ge(c,h);u.setUsage(gr),r.setAttribute(l,u)}let a=[];for(let l=0;l<60;l++)for(let c of[0,2]){let h=l*4+c;a.push(h,h+4,h+1,h+1,h+4,h+5)}r.setIndex(a),this.line=new $t(r,new rn({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,side:Ie,toneMapped:!1})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.root.add(this.line),this.bare=new Float32Array(60),this.bent=!1,this.sy=1,this.sz=0,this.anchor=-1,this.x=new Float32Array(60),this.y=new Float32Array(60),this.len=0,this.c=[0,0]}set(t){this.I=t,this.bare.fill(0),this.sync()}curve(t,e,n){let s=0,r=0,o=0;for(let a=0;a<on;a++)if(Bn[a]=s,si[a]=r,Ei[a]=o,a<60){let l=t.d(a);o-=e[a]/2,s+=Math.cos(o)*l,r+=Math.sin(o)*l,o-=e[a]/2}if(n>=0){let a=Math.round(n*60),l=Bn[a],c=si[a],h=-Ei[a],u=Math.cos(h),f=Math.sin(h);for(let d=0;d<on;d++){let g=Bn[d]-l,x=si[d]-c;Bn[d]=g*u-x*f,si[d]=g*f+x*u,Ei[d]+=h}}}sync(t=0){let e=this.I,n=e.sp.edge&&this.bent,s=e.sp.bev||0,r=this.p,o=this.nn,a=this.T,l=this.M,c=e.sp.len/60;this.curve(e,e.k,this.anchor);let h=0,u=0,f=0,d=0,g=0,x=9,p=-9,m=9,v=-9;for(let w=0;w<60;w++){this.x[w]=(Bn[w]+Bn[w+1])/2,this.y[w]=(si[w]+si[w+1])/2,this.bare[w]=Math.max(0,this.bare[w]-t*.22);let C=e.h[w],U=Yt((C-.45)*2.2);u+=this.x[w]*U,f+=this.y[w]*U,d+=U,g=Math.max(g,C),x=Math.min(x,Bn[w]),p=Math.max(p,Bn[w+1]),m=Math.min(m,si[w]),v=Math.max(v,si[w+1])}this.c[0]=(x+p)/2,this.c[1]=(m+v)/2,this.box=[x,m,p,v];for(let w=0;w<on;w++){let C=Math.max(0,w-1),U=Math.min(59,w),K=(e.t(C)+e.t(U))/4,b=(e.w(C)+e.w(U))/4,A=(e.off(C)+e.off(U))/2,V=Math.cos(Ei[w]),G=Math.sin(Ei[w]),j=(e.h[C]+e.h[U])/2,st=(e.p[C]+e.p[U])/2,X=(this.bare[C]+this.bare[U])/2,at=s*((e.sp.bevel?.((w+.5)/60)??1)*(.3+.7*st)),$=1+.05*e.j[U],ft=w===0||w===60?.86:1;w<60&&(h+=e.q[U]);let ut=Math.cos(h),nt=Math.sin(h);for(let kt=0;kt<te;kt++){let Nt=w*te+kt,Q=Cu[kt],ot=(Q[1]+1)/2,pt=Q[0]*K*ft*$*(1-at*Yt((ot-.35)/.65)*.93),mt=Q[1]*b*ft+A;if(h){let Ht=pt*ut-mt*nt;mt=pt*nt+mt*ut,pt=Ht}pt+=K*this.sy,mt+=b*this.sz;let Ct=n?mt:pt,St=n?-pt:mt;r[Nt*3]=Bn[w]-G*Ct,r[Nt*3+1]=si[w]+V*Ct,r[Nt*3+2]=St,a[Nt*4]=j,a[Nt*4+1]=st,a[Nt*4+2]=X,a[Nt*4+3]=ot,l[Nt*3]=w*c,l[Nt*3+1]=Q[0]*.012,l[Nt*3+2]=Q[1]*.012*(1+e.u[U])}}for(let[w,C]of[[on*te,0],[on*te+1,60]]){let U=0,K=0,b=0;for(let A=0;A<te;A++){let V=(C*te+A)*3;U+=r[V],K+=r[V+1],b+=r[V+2]}r[w*3]=U/te,r[w*3+1]=K/te,r[w*3+2]=b/te;for(let A=0;A<4;A++)a[w*4+A]=a[C*te*4+A];l[w*3]=l[C*te*3]}for(let w=0;w<on;w++)for(let C=0;C<te;C++){let U=w*te+C,K=(Math.max(0,w-1)*te+C)*3,b=(Math.min(60,w+1)*te+C)*3,A=(w*te+(C+te-1)%te)*3,V=(w*te+(C+1)%te)*3,G=r[b]-r[K],j=r[b+1]-r[K+1],st=r[b+2]-r[K+2],X=r[V]-r[A],at=r[V+1]-r[A+1],$=r[V+2]-r[A+2],ft=j*$-st*at,ut=st*X-G*$,nt=G*at-j*X,kt=Math.hypot(ft,ut,nt)||1,Nt=n?-1:1;o[U*3]=ft/kt*Nt,o[U*3+1]=ut/kt*Nt,o[U*3+2]=nt/kt*Nt}for(let[w,C,U]of[[on*te,0,-1],[on*te+1,60,1]])o[w*3]=Math.cos(Ei[C])*U,o[w*3+1]=Math.sin(Ei[C])*U,o[w*3+2]=0;for(let w of["position","normal","aT","aM"])this.g.attributes[w].needsUpdate=!0;this.len=Bn[60];let _=this.mat.userData.u;_.uLay.value=e.layers,_.uWet.value=e.wet,_.uTem.value=e.hard,_.uCr.value=e.crack;for(let w=0;w<4;w++){let C=e.holes[w];C?_.uHol.value[w].set(C[0]*e.sp.len,C[1]*.012,C[2],0):_.uHol.value[w].set(0,0,0,0)}this.hot=g,d>0?(this.hx=u/d,this.hy=f/d,this.hs=d/60):this.hs=0;let y=this.halo;y.position.set(this.hx||0,this.hy||0,0);let R=Yt((g-.42)*1.5)*(.25+.75*Math.min(1,this.hs*3));y.material.uniforms.a.value=R*.42,y.material.uniforms.s.value.set(.16+this.hs*.12,.15),y.visible=R>.01}guide(t,e=0){if(this.line.visible=t!=="off",t==="off")return;let n=this.I,s=this.op,r=this.oc,o=.0011,a=n.sp.edge&&this.bent;t==="bend"&&this.curve(n,n.kt,this.anchor);for(let l=0;l<on;l++){let c=Math.max(0,l-1),h=Math.min(59,l),u=l*4,f,d,g;if(t==="bend"){let _=(a?n.w(h):n.t(h))/2+.0015,y=Math.cos(Ei[l]),R=Math.sin(Ei[l]);for(let[w,C]of[[0,_-o],[1,_+o],[2,-_-o],[3,-_+o]]){let U=(u+w)*3;s[U]=Bn[l]-R*C,s[U+1]=si[l]+y*C,s[U+2]=0}g=Math.abs(n.kt[h]-n.k[h])*4}else{let _=t==="flat",y=b=>(_?n.wT(b):n.tT(b))/2,R=(y(c)+y(h))/2,w=_?n.o.off((l+.5)/60):0,C=_?n.w(h):n.t(h),U=_?n.wT(h):n.tT(h);g=Math.log(U/C)*1.6,f=R+w,d=-R+w;let K=_?n.ut[h]-n.u[h]:n.vt[h]-n.v[h];(!_||K<.1)&&(g=Math.min(g,g<0?g:.1));for(let[b,A]of[[0,f-o],[1,f+o],[2,d-o],[3,d+o]]){let V=(u+b)*3;s[V]=Bn[l],_?(s[V+1]=0,s[V+2]=A):(s[V+1]=A,s[V+2]=0)}}let x=Yt(g*1.6),p=Yt(-g*1.6-.35),m=Yt(.28+x*.7+p),v=.85+.15*Math.sin(e*5-l*.35);for(let _=0;_<4;_++){let y=(u+_)*4;r[y]=(.95-.5*x)*(1-p)+p,r[y+1]=(.78+.17*x)*(1-p*.8),r[y+2]=(.45+.55*x)*(1-p*.8),r[y+3]=m*v}}this.og.attributes.position.needsUpdate=this.og.attributes.color.needsUpdate=!0}};var yr=Math.PI,ie=Math.random,Kv={smithy:{sky:["#0b1526","#2b4263","#6d7f98"],fog:["#1b2a40",6,40],hemi:["#7f93b4","#4a3527",.85],door:["#8fb4e6",1.5,[2.6,2.4,-3.4]],fire:1,snow:[2.6,1.3,-4.6,3.4,3,3],lamp:"#ffb163"},market:{sky:["#101634","#4a4163","#c97f5a"],fog:["#463a52",9,60],hemi:["#9a96bd","#4a3527",.9],door:["#ffb489",1.1,[3.4,3,-5]],fire:.8,snow:[0,3,-6,14,5,9],lamp:"#ffb869"},ruin:{sky:["#050a18","#14264a","#3d5a86"],fog:["#101d38",8,70],hemi:["#7f9cd0","#363040",.85],door:["#a9c8ff",1.7,[2.2,5,-4]],fire:1.25,snow:[0,3.4,-5,16,7,10],lamp:"#ffa24c"}},_e=ce(-.52,.86,-1.08),En=ce(.78,0,.02),Ai=ce(1.62,0,-.2),An=ce(.98,.9,-.82),yo=ce(30,0,0),se=.7415,Ti=ce(.292,.734,0),vr={title:[[.8,1.14,.7],[-.16,.85,-.12],.36,40],fire:[[-.16,1.44,-.26],[-.5,.9,-1.06],.27,36],anvil:[[0,1.36,.42],[0,.775,-.015],.172,36],horn:[[1.02,.95,.05],[.25,.715,0],.15,33],tub:[[.72,1.36,.86],[.76,.74,0],.26,38],stone:[[1.6,1.32,.72],[1.62,.84,-.18],.2,36],vise:[[1.02,1.32,.02],[.98,1,-.82],.2,34],tune:[[-.1,1.28,.46],[.01,.775,-.01],.185,36],bell:[[-.16,1.22,.64],[.02,.85,0],.18,36],show:[[0,1.16,.62],[0,.93,0],.2,36]},Iu={smithy:{sky:["#5f8fc4","#a9c8e6","#eaf0f2"],fog:["#c3d3e3",7,46],hemi:["#cfe0f4","#8b7a6c",1.25],sun:["#fff0d6",13.5],door:["#ffe2b8",1.1,[3,4,3]],fill:["#ffe9cf",.8]},market:{sky:["#3d4f86","#c98a78","#ffcf94"],fog:["#d3a48c",7,46],hemi:["#d9bccb","#7d6250",1.05],sun:["#ffc88e",14],door:["#ffae70",1.3,[-4,2,2]],fill:["#ffcf9a",1.1]},ruin:{sky:["#071127","#1d3560","#5474a4"],fog:["#223a62",7,46],hemi:["#8fb0e4","#4b4a58",.95],sun:["#cfdcff",10],door:["#ffb872",.55,[3,2,1]],fill:["#ffb469",2]}},Zv=()=>new Xe({side:nn,depthWrite:!1,fog:!1,uniforms:{a:{value:$e("#000")},b:{value:$e("#000")},c:{value:$e("#000")}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 vD;uniform vec3 a,b,c;${Ss}
void main(){vec3 d=normalize(vD);float h=d.y;vec3 col=mix(c,b,smoothstep(-.02,.2,h));col=mix(col,a,smoothstep(.12,.7,h));float n=fb(vec3(d.x*3.,h*7.,d.z*3.));col=mix(col,mix(c,vec3(.8),.15),smoothstep(.5,.85,n)*.35*smoothstep(.6,.05,h));float s=step(.9975,h3(floor(d*190.)));col+=s*.5*smoothstep(.2,.6,h)*(1.-smoothstep(.4,.6,n));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Pu=class{constructor(t){this.n=t,this.k=0,this.live=0,this.P=new Float32Array(t*3),this.S=new Float32Array(t*3),this.L=new Float32Array(t),this.m=new Float32Array(t),this.w=new Float32Array(t),this.kd=new Uint8Array(t),this.fl=new Float32Array(t);let e=new mr,n=new hn(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=(o,a)=>{let l=new $n(new Float32Array(t*a),a);return l.setUsage(gr),e.setAttribute(o,l),l};this.a=s("iA",4),this.b=s("iB",4),this.c=s("iC",4),e.instanceCount=0;let r=new Xe({side:Ie,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Nh,blendSrc:Dh,blendDst:Yr,vertexShader:"attribute vec4 iA,iB,iC;varying vec2 v;varying vec4 c;void main(){v=position.xy*2.;c=iC;vec4 a=modelViewMatrix*vec4(iA.xyz,1.),b=modelViewMatrix*vec4(iA.xyz-iB.xyz,1.);vec2 d=a.xy-b.xy;float l=length(d);d=l>1e-5?d/l:vec2(0.,1.);vec2 e=vec2(-d.y,d.x);vec4 p=mix(b,a,position.y+.5);p.xy+=e*position.x*iB.w+d*position.y*iB.w;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying vec4 c;void main(){float d=1.-smoothstep(.15,1.,abs(v.x));d*=1.-smoothstep(.55,1.,abs(v.y));float k=c.a>1.?1.:smoothstep(-1.,1.,v.y)*.9+.1;gl_FragColor=c.a>1.?vec4(c.rgb*d,d):vec4(c.rgb*d*k,0.);}"});this.mesh=new $t(e,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.col=new Float32Array(t*3)}put(t,e,n,s,r,o,a,l,c=0,h=0,u=null){let f=this.k;this.k=(f+1)%this.n;let d=f*3;this.P[d]=t,this.P[d+1]=e,this.P[d+2]=n,this.S[d]=s,this.S[d+1]=r,this.S[d+2]=o,this.L[f]=this.m[f]=a,this.w[f]=l,this.kd[f]=c,this.fl[f]=h,u&&(this.col[d]=u.r,this.col[d+1]=u.g,this.col[d+2]=u.b)}update(t){let e=0,n=this.a.array,s=this.b.array,r=this.c.array;for(let o=0;o<this.n;o++){if(this.L[o]<=0)continue;this.L[o]-=t;let a=o*3,l=this.kd[o],c=this.P,h=this.S,u=l===0?1.6:.5;h[a+1]-=9.8*t*(l===0?.75:1);let f=1-u*t;h[a]*=f,h[a+1]*=f,h[a+2]*=f,c[a]+=h[a]*t,c[a+1]+=h[a+1]*t,c[a+2]+=h[a+2]*t,c[a+1]<this.fl[o]&&h[a+1]<0&&(c[a+1]=this.fl[o],h[a+1]*=l===0?-.42:-.15,h[a]*=.6,h[a+2]*=.6,Math.abs(c[a])>.2&&this.fl[o]>.6&&(this.fl[o]=.01));let d=Yt(this.L[o]/this.m[o]),g=e*4,x=l===0?.02:.004;if(n[g]=c[a],n[g+1]=c[a+1],n[g+2]=c[a+2],s[g]=h[a]*x,s[g+1]=h[a+1]*x,s[g+2]=h[a+2]*x,s[g+3]=this.w[o]*(l===0?.5+.5*d:1),l===0){let p=d*1.1;r[g]=1.9*Ee(0,.25,p),r[g+1]=1.25*Ee(.12,.95,p),r[g+2]=.62*Ee(.5,1.1,p),r[g+3]=0}else if(l===1){let p=Ee(.45,1,d);r[g]=.03+p*1.3,r[g+1]=.028+p*.3,r[g+2]=.03+p*.03,r[g+3]=2}else l===2?(r[g]=.3*d,r[g+1]=.36*d,r[g+2]=.42*d,r[g+3]=0):(r[g]=this.col[a],r[g+1]=this.col[a+1],r[g+2]=this.col[a+2],r[g+3]=2);e++}this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0,e&&(this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0)}},Lu=class{constructor(t){this.n=t,this.k=0,this.d=Array.from({length:t},()=>({l:0,m:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.1,g:.2,a:.5,r:0,w:0}));let e=new mr,n=new hn(2,2);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=r=>{let o=new $n(new Float32Array(t*4),4);return o.setUsage(gr),e.setAttribute(r,o),o};this.a=s("iA"),this.b=s("iB"),e.instanceCount=0,this.u={warm:{value:ce(0,0,0)}},this.mesh=new $t(e,new Xe({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 iA,iB;varying vec2 v;varying vec4 b;void main(){v=position.xy;b=iB;vec4 p=modelViewMatrix*vec4(iA.xyz,1.);float c=cos(iB.y),s=sin(iB.y);p.xy+=mat2(c,s,-s,c)*position.xy*iA.w;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;varying vec4 b;uniform vec3 warm;${Ss}void main(){float r=length(v);float n=fb(vec3(v*1.7+b.z,b.z*3.+b.w));float a=smoothstep(1.,.25,r+(n-.5)*.9)*b.x;gl_FragColor=vec4(vec3(.62,.66,.74)*(.45+.6*n)+warm*(.4+.6*v.y*-.5),a);
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}put(t,e,n,s,r,o,a,l,c,h){let u=this.d[this.k];this.k=(this.k+1)%this.n,u.l=u.m=a,u.x=t,u.y=e,u.z=n,u.vx=s,u.vy=r,u.vz=o,u.s=l,u.g=c,u.a=h,u.r=ie()*6,u.w=ie()*9}update(t){let e=0,n=this.a.array,s=this.b.array;for(let r of this.d){if(r.l<=0)continue;r.l-=t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.vx*=1-t,r.vy*=1-.7*t,r.vz*=1-t,r.s+=r.g*t,r.r+=t*.25;let o=Yt(r.l/r.m),a=e*4;n[a]=r.x,n[a+1]=r.y,n[a+2]=r.z,n[a+3]=r.s,s[a]=r.a*Ee(0,.5,o)*Ee(1,.88,o),s[a+1]=r.r,s[a+2]=r.w,s[a+3]=1-o,e++}this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0,e&&(this.a.needsUpdate=this.b.needsUpdate=!0)}},$v=()=>{let t=new mr,e=new hn(1,1),n=new Float32Array(260*4);for(let o=0;o<260*4;o++)n[o]=ie();t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("iA",new $n(n,4)),t.instanceCount=260;let s=new Xe({transparent:!0,depthWrite:!1,uniforms:{uT:Ji,o:{value:ce()},s:{value:ce(1,1,1)}},vertexShader:"attribute vec4 iA;uniform float uT;uniform vec3 o,s;varying vec2 v;varying float f;void main(){v=position.xy*2.;float y=fract(iA.y-uT*(.05+.05*iA.w));vec3 p=o+(vec3(iA.x+.05*sin(uT*.7+iA.w*20.),y,iA.z)-.5)*s;vec4 q=viewMatrix*vec4(p,1.);q.xy+=position.xy*(.012+.016*iA.w);f=smoothstep(0.,.1,y)*smoothstep(1.,.9,y);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float f;void main(){float a=smoothstep(1.,.3,length(v))*f*.85;gl_FragColor=vec4(.85,.91,1.,a);}"}),r=new $t(t,s);return r.frustumCulled=!1,r},Jv=()=>{let i={uT:Ji,uH:{value:ce(0,0,0)},uK:{value:0}},t=new Un({color:"#0b1216",roughness:.06,metalness:.1});return t.userData.u=i,t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uK;uniform vec3 uH;${Ss}`).replace("#include <normal_fragment_maps>","{vec2 d=vO.xz-uH.xy;float l=length(d);vec2 g=vec2(fb(vec3(vO.xz*24.,uT*1.4))-.5,fb(vec3(vO.xz*24.+7.,uT*1.4))-.5)*(.12+uK*.9);g+=d/max(l,.004)*sin(l*150.-uT*16.)*.22*uK*exp(-l*9.);normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}").replace("#include <emissivemap_fragment>","{float l=length(vO.xz-uH.xy);totalEmissiveRadiance+=vec3(1.,.28,.04)*uH.z*(exp(-l*l*220.)*1.1+exp(-l*9.)*.16);float b=n3(vec3(vO.xz*190.,uT*5.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.58,.62),uK*smoothstep(.55,.8,b)*exp(-l*8.));}")},t.customProgramCacheKey=()=>"water",t},jv=()=>{let i=new Ms,t=[];for(let o=0;o<28;o++){let a=yr*2*o/28,l=Math.cos(a);t.push([l<0?-.06+.345*l:-.06+.54*l,.258*Math.sin(a)*(l<0?1:1-.72*l)])}let e=12,n=[],s=[];for(let o=0;o<=e;o++)for(let[a,l]of t){let c=o%2?.9:1;n.push((a+.03)*c-.03,o/e,l*c)}for(let o=0;o<e;o++)for(let a=0;a<28;a++){let l=o*28+a,c=o*28+(a+1)%28;s.push(l,l+28,c,c,l+28,c+28)}let r=new de;return r.setAttribute("position",new Qt(n,3)),r.setIndex(s),r.computeVertexNormals(),i.add(r,null,{col:(o,a)=>$e(a.y>.1?"#7a4a28":"#4a2c1a"),surf:1}),i.build()};async function Sp(i,t){let e=new tl,n=new Qr,s=Tu({side:Ie,envMapIntensity:.5}),r=Tu({envMapIntensity:.7}),o={},a={},l=async D=>{let z;for(let et=0;!z;et++)try{z=await pogl.need(D).then(()=>e.loadAsync(pogl.asset(D)))}catch(lt){if(et>4)throw lt;await new Promise(Ot=>setTimeout(Ot,400<<et))}let tt={};for(let et of[...z.scene.children])et.material=et.name==="anvil"?r:s,et.castShadow=et.receiveShadow=!0,tt[et.name]=et;return tt};n.fog=new Sa("#1b2a40",6,40);let c=new $t(new uo(90,24,16),Zv());c.frustumCulled=!1,n.add(c);let h=new Qr,u=(D,z,tt,et,lt,Ot,rt)=>{let gt=new $t(new hn(Ot,rt),new rn({color:$e(D).multiplyScalar(z),side:Ie}));gt.position.set(tt,et,lt),gt.lookAt(0,0,0),h.add(gt)};h.background=$e("#0b0a0c"),u("#ff7a2a",9,-4,.6,-3,3,2),u("#9fc0f0",3.2,4,2,-4,2.4,4),u("#ffc890",1.6,1,4,4,5,2),u("#40506a",.8,0,6,0,9,9);let f=new hr(i);n.environment=f.fromScene(h,.03).texture,n.environmentIntensity=.55,f.dispose();let d=new qa("#5b7296","#2a1a12",.5),g=new dr("#ffc08a",40,9,1,.55,1),x=new pr("#8fb4e6",1.4),p=new Yi("#ff9d5c",6,7,.9),m=new Yi("#ff7a2e",0,2.4,1.8),v=new Yi("#ffb678",1.6,5,1.6);g.castShadow=!0,g.shadow.mapSize.setScalar(t?1024:2048),g.shadow.camera.near=.2,g.shadow.camera.far=7,g.shadow.bias=-6e-4,g.shadow.normalBias=.006,g.shadow.radius=3,i.shadowMap.enabled=!0,i.shadowMap.type=Lh,n.add(d,g,g.target,x,x.target,p,m,v);let _=(D,z=0,tt=0,et=0,lt=0)=>(D.position.set(z,tt,et),D.rotation.y=lt,n.add(D),D),y=(D,...z)=>{let tt=new be;return tt.add(D),_(tt,...z)};Object.assign(o,...await Promise.all(["anvil","hammers","hands","tubs","smithy"].map(D=>l(D).then(z=>D!=="smithy"?z:(a.smithy=z,{})))));let R=y(o.anvil),w=y(o.stump),C=y(o.barrel,En.x,0,En.z),U=y(o.frame,Ai.x,0,Ai.z,yr/2),K=y(o.wheel,Ai.x,.625,Ai.z,yr/2),b=y(o.vise,An.x,An.y,An.z),A=new $t(new ka(.2,40).rotateX(-yr/2),Jv());_(A,En.x,.545,En.z),A.receiveShadow=!0;let V=new be,G=new $t(jv(),s);G.castShadow=!0;for(let D of["bbot","nozz","btop"])V.add(o[D]);V.add(G);let j={};for(let D of["btop","nozz"])j[D]=o[D].position.y;_(V,_e.x-.95,.62,_e.z-.02,0);let st=D=>{let z=.09+.2*(1-D);G.position.y=.026,G.scale.y=z,o.btop.position.y=j.btop+.026+z,o.nozz.position.y=j.nozz+.06};st(0);let X=vp(),at=xp(new za(.028,1),D=>.006*pp(D.x*90,D.y*90,D.z*90)),$=new Wi(at,X,120),ft=new Bt;{let D=new Ue,z=new sn;for(let tt=0;tt<120;tt++){let et=tt*2.4,lt=Math.sqrt((tt+.5)/120)*.2,Ot=.05*Math.exp(-lt*lt*60)+(ie()-.5)*.02-.03;$.setMatrixAt(tt,ft.compose(ce(Math.cos(et)*lt*1.15,Ot,Math.sin(et)*lt*.9),D.setFromEuler(z.set(ie()*6,ie()*6,0)),ce(1,1,1).multiplyScalar(.7+ie()*.8)))}}_($,_e.x,_e.y,_e.z),$.receiveShadow=!1;let ut=new de,nt=[],kt=[],Nt=[],Q=[];for(let D=0;D<11;D++){let z=D*2.4,tt=.13*Math.sqrt(D/11),et=.09+.05*ie(),lt=.26+.16*ie()-tt*.7,Ot=Math.cos(z)*tt,rt=Math.sin(z)*tt*.8,gt=Math.cos(.42+D%3*.35-.35),Tt=Math.sin(.42+D%3*.35-.35);for(let[ht,Zt]of[[0,0],[1,0],[0,1],[1,1]])nt.push(Ot+(ht-.5)*2*et*gt,Zt*lt-.02,rt-(ht-.5)*2*et*Tt),kt.push(ht,Zt),Nt.push(D*.37);let bt=D*4;Q.push(bt,bt+1,bt+2,bt+2,bt+1,bt+3)}ut.setAttribute("position",new Qt(nt,3)),ut.setAttribute("uv",new Qt(kt,2)),ut.setAttribute("ph",new Qt(Nt,1)),ut.setIndex(Q);let ot=yp(),pt=_(new $t(ut,ot),_e.x,_e.y,_e.z);pt.renderOrder=4,pt.frustumCulled=!1;let mt=_(new $t(new hn(2,2),ws("#ff5a14",.5)),_e.x,_e.y+.1,_e.z);mt.material.uniforms.s.value.set(.75,.6),mt.renderOrder=3;let Ct=new nl;n.add(Ct.root);let St=new Pu(t?240:420),Ht=new Lu(46),re=$v();n.add(St.mesh,Ht.mesh,re);let Vt=_(new $t(new hn(2,2),ws("#ffd9a0",0)));Vt.renderOrder=9;let F=-.72,Ae=new be,Dt=new be,zt=new be;Ae.add(Dt),Dt.add(zt),n.add(Ae),o.right.position.add(ce(.245,.058,0));for(let D of["h1","h2","h3","right"])zt.add(o[D]);zt.rotation.y=F;let It=ce(.245+.25,0,.28).applyAxisAngle(ce(0,1,0),F),oe=ce(-It.x,0,-It.z).normalize().cross(ce(0,1,0));Dt.position.copy(It),zt.position.copy(It).negate();let Ut=new be;n.add(Ut),Ut.add(o.tongs,o.left),o.left.position.add(ce(-.36,0,0)),o.left.rotation.y=-.35;let I=_(o.punch),E=_(o.wrench),H=new be;n.add(H);let Z={scene:n,M:s,glb:l,sets:a,part:o,bar:Ct,sparks:St,puffs:Ht,right:Ae,left:Ut,punch:I,wrench:E,wheel:K,barrel:C,AX:oe,water:A,vise:b,anvil:R,bel:V,key:g,hotL:m,fire:p,fill:v,contact:Vt,coals:$,flames:pt,blow:0,air:0,place:null,ham:0,kick:0,spin:0,dim:1,bellow:st,light:1,lift(D){Dt.quaternion.setFromAxisAngle(oe,D)},hammer(D){this.ham=D,["h1","h2","h3"].forEach((z,tt)=>{o[z].visible=tt===D})},async stage(D){if(a[D]||(a[D]=await l(D)),!(this.place===D&&!this.yd)){for(let z in a)for(let tt in a[z])z===D?n.add(a[z][tt]):n.remove(a[z][tt]);this.place=D,this.look(D)}},yard(D){this.look(D,!0);for(let z in a[D])n.remove(a[D][z]);for(let z in a.yard){let tt=a.yard[z];tt.castShadow=!1,tt.userData.at||(tt.userData.at=1,tt.position.add(yo)),n.add(tt)}},look(D,z){let tt=z?{...Iu[D],fire:1,snow:[30,1.8,-2.2,9,4,7],lamp:Iu[D].fill[0]}:Kv[D];if(this.yd=z?Iu[D]:null,this.lampK=0,!z){for(let ht in a.yard||{})n.remove(a.yard[ht]);for(let ht in a[D])n.add(a[D][ht])}this.place3(!!z);let et=c.material.uniforms;["a","b","c"].forEach((ht,Zt)=>et[ht].value.set(tt.sky[Zt])),n.fog.color.set(tt.fog[0]),n.fog.near=tt.fog[1],n.fog.far=tt.fog[2],d.color.set(tt.hemi[0]),d.groundColor.set(tt.hemi[1]),this.hem=tt.hemi[2],x.color.set(tt.door[0]),x.intensity=tt.door[1],x.position.set(...tt.door[2]).add(x.target.position),this.fk=tt.fire,g.color.set(z?tt.sun[0]:"#ffc08a"),p.color.set("#ff9d5c");let[lt,Ot,rt,gt,Tt,bt]=tt.snow;re.material.uniforms.o.value.set(lt,Ot,rt),re.material.uniforms.s.value.set(gt,Tt,bt),v.color.set(tt.lamp)},burst(D,z,tt,et,lt,Ot=se){let rt=Math.round((14+78*et)*Ee(.45,.95,lt)*(t?.7:1));for(let Tt=0;Tt<rt;Tt++){let bt=ie()*yr*2,ht=(.5+ie()*ie()*3.2)*(.5+.8*et);St.put(D+Math.cos(bt)*.012,z+.004,tt+Math.sin(bt)*.012,Math.cos(bt)*ht,.25+ie()*ie()*2.4*(.4+et),Math.sin(bt)*ht*.85,.22+ie()*.65,.0022+ie()*.0022,0,Ot)}let gt=Math.round(3+7*et);for(let Tt=0;Tt<gt;Tt++){let bt=ie()*yr*2,ht=.2+ie()*.7;St.put(D+Math.cos(bt)*.015,z+.003,tt+Math.sin(bt)*.015,Math.cos(bt)*ht,.3+ie()*.8,Math.sin(bt)*ht,.9+ie()*1.2,.003+ie()*.004,1,Ot)}},steam(D,z,tt,et){Ht.put(D+(ie()-.5)*.12,z,tt+(ie()-.5)*.1,(ie()-.5)*.25,.5+ie()*.6*et,(ie()-.5)*.2,1.1+ie()*1.1,.05+ie()*.05,.16+.14*et,.32*et)},place3(D){D?(g.position.set(28.3,3.3,2.3),g.target.position.set(30,.6,-.1),p.position.set(30,1,.3),v.position.set(30.9,1.7,.7),x.target.position.set(30,0,0)):(g.position.set(_e.x+.02,_e.y+.6,_e.z+.06),g.target.position.set(.25,.62,.05),p.position.set(_e.x+.1,_e.y+.34,_e.z+.2),v.position.set(.9,1.75,.95),x.target.position.set(0,0,0))},update(D){Ji.value+=D;let z=Ji.value,tt=.86+.1*Math.sin(z*11.3)*Math.sin(z*7.1)+.06*Math.sin(z*23.7);this.air+=(this.blow-this.air)*Math.min(1,D*5);let et=this.air,lt=this.fk*this.light;X.userData.u.uH.value=.75+et*.95,ot.userData.u.uB.value=et*.9+.12,mt.material.uniforms.a.value=(.34+.4*et)*tt,g.intensity=(13+15*et)*tt*lt,p.intensity=(1.7+2.6*et)*tt*lt,d.intensity=this.hem*this.dim,v.intensity=1.15*this.light,this.yd&&(g.intensity=this.yd.sun[1],d.intensity=this.yd.hemi[2],v.intensity=this.yd.fill[1],p.intensity=this.lampK*tt);let Ot=Yt((Ct.hot-.45)*1.9)*Math.min(1,Ct.hs*4);this.kick=Math.max(0,this.kick-D*5),m.intensity=Ot*1.15+this.kick*1.8;let rt=m.position;rt.set(Ct.hx||0,Ct.hy||0,0),Ct.root.localToWorld(rt),rt.y+=.07,rt.z+=.03,Vt.material.uniforms.a.value=this.kick*1.1,Vt.material.uniforms.s.value.setScalar(.07+.16*this.kick),Vt.visible=this.kick>.01,et>.3&&ie()<D*40*et&&this.fires!==!1&&St.put(_e.x+(ie()-.5)*.2,_e.y+.08,_e.z+(ie()-.5)*.15,(ie()-.5)*.7,1+ie()*1.8,(ie()-.5)*.6,.5+ie()*.7,.003,0,.8),St.update(D),Ht.update(D),this.spin&&K.rotateZ(-D*this.spin),A.material.userData.u.uK.value=this.boil||0}};return Z.hammer(0),Z.lift(0),I.visible=E.visible=!1,Z}var{PI:Nu}=Math,an={homi:{sp:{len:.21,w:.02,t:.017,u:i=>1*mn(.66,.9,.16,.12)(i),hot:[.42,1],bend:[[.42,.54,1.25]]},steps:["heat","ham","heat","bend","test"],handle:1},ring:{sp:{len:.25,w:.016,t:.016,u:i=>.2*Je(.34,.46,i),v:i=>.42*Je(.66,1,i),hot:[.25,1],bend:[[.36,.96,5]]},steps:["heat","ham","heat","bend","test"]},sickle:{sp:{len:.27,w:.021,t:.015,edge:1,bev:1,u:i=>.82*mn(.4,.84,.13,.17)(i),hot:[.24,1],bend:[[.42,.88,1.9]],bevel:mn(.36,1,.06)},steps:["heat","ham","heat","bend","heat","quench","grind","test"],handle:1,blade:[.36,.97]},shoe:{sp:{len:.27,w:.021,t:.014,edge:1,u:i=>.42*mn(.12,.88,.08)(i),hot:[.1,.95],bend:[[.2,.8,3.15]]},steps:["heat","ham","heat","bend","heat","punch","test"],marks:[[.22,.05,.0034],[.36,.05,.0034],[.64,.05,.0034],[.78,.05,.0034]]},pothook:{sp:{len:.27,w:.018,t:.018,u:()=>.06,v:i=>.5*Je(.74,1,i)+.36*(1-Je(0,.2,i)),hot:[.02,1],bend:[[.05,.31,-2.7],[.69,.95,2.7]]},steps:["heat","ham","heat","twist","heat","bend","test"],twist:[.36,.64,Nu*3]},knife:{sp:{len:.25,w:.024,t:.016,bev:1,u:i=>1*mn(.4,.88,.05,.14)(i),v:i=>.4*(1-Je(.2,.32,i)),hot:[.1,1],bevel:mn(.38,1,.04)},steps:["heat","ham","heat","quench","grind","test"],handle:1,blade:[.4,.97]},axe:{sp:{len:.155,w:.036,t:.03,bev:1,u:i=>1.05*Je(.36,.98,i),hot:[.3,1],bevel:i=>.2+.8*Je(.6,1,i)},steps:["heat","ham","heat","punch","heat","quench","grind","test"],duo:1,handle:1,blade:[.55,1],marks:[[.17,0,.0085]]},chime:{sp:{len:.17,w:.026,t:.013,u:i=>.98*Math.exp(-(((i-.58)/.2)**2))+.7*(1-Je(.04,.2,i)),hot:[0,1]},steps:["heat","ham","heat","punch","tune","test"],marks:[[.86,0,.003]],notes:[[1,3],[5,4],[2,6]]},lamp:{sp:{len:.29,w:.017,t:.017,u:()=>.06,v:i=>.55*Je(.7,1,i),hot:[.05,1],bend:[[.3,.5,1.5],[.68,.96,-3.6]]},steps:["heat","ham","heat","twist","heat","bend","heat","punch","test"],twist:[.08,.28,Nu*4],marks:[[.04,0,.0034]]},damask:{sp:{len:.23,w:.025,t:.017,bev:1,u:i=>.98*mn(.38,.9,.05,.12)(i),v:i=>.36*(1-Je(.18,.3,i)),hot:[.1,1],bevel:mn(.36,1,.04)},steps:["heat","fold","heat","fold","heat","fold","heat","ham","heat","quench","grind","test"],handle:1,blade:[.38,.97]},bell:{sp:{len:.2,w:.02,t:.02,hot:[0,1]},steps:["heat","bell","heat","bell","tune","test"],duo:1,notes:[[6,2]]},shears:{sp:{len:.28,w:.02,t:.014,bev:1,u:i=>.72*mn(.52,.92,.07,.12)(i),v:i=>.3*mn(.04,.36,.04)(i),hot:[.02,1],bend:[[.05,.36,4.9]],bevel:mn(.54,1,.04),edge:1},steps:["heat","ham","heat","bend","heat","punch","heat","quench","grind","test"],blade:[.54,.97],marks:[[.47,0,.0036]],twin:1},poker:{sp:{len:.3,w:.017,t:.017,u:()=>.06,v:i=>.62*Je(.5,1,i),hot:[.05,1]},steps:["heat","ham","heat","twist","test"],twist:[.1,.36,Nu*5]},hook:{sp:{len:.25,w:.02,t:.014,u:i=>.5*(1-Je(.2,.34,i)),v:i=>.5*Je(.62,1,i),hot:[.02,1],bend:[[.5,.92,3.3]]},steps:["heat","ham","heat","bend","heat","punch","test"],marks:[[.06,0,.0034],[.2,0,.0034]]}},As=[{it:"homi",at:"smithy",time:150,pay:60,who:"gran"},{it:"ring",at:"smithy",time:150,pay:80,who:"man"},{it:"sickle",at:"smithy",time:220,pay:110,who:"woman"},{it:"shoe",pre:"ring",at:"smithy",time:270,pay:140,who:"man"},{it:"pothook",pre:"hook",at:"market",time:270,pay:160,who:"woman"},{it:"knife",pre:"poker",at:"market",time:300,pay:190,who:"gran"},{it:"axe",pre:"sickle",at:"market",time:310,pay:220,who:"man"},{it:"chime",pre:"hook",at:"market",time:270,pay:240,who:"kid"},{it:"lamp",pre:"pothook",at:"ruin",time:310,pay:270,who:"gran"},{it:"damask",pre:"shoe",at:"ruin",time:540,pay:320,who:"woman"},{it:"bell",pre:"chime",at:"ruin",time:270,pay:360,who:"kid"},{it:"shears",pre:"knife",at:"ruin",time:420,pay:420,who:"master"}],fn=As.length,Du=Object.keys(an),ri={ham2:70,tongs:110,bellows:160,stone:210,anvil:260,helper:320,ham3:420,hood:500},kn=()=>{let i=new Date;return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()},il=i=>{let t=i*2654435761>>>0,e=()=>(t=Math.imul(t^t>>>15,2246822519)+2654435769>>>0)/4294967296,n=["poker","hook","sickle","shoe","pothook","knife","axe","chime","lamp","damask","bell"],s=e()*n.length|0,r=n[s],o=n[(s+1+(e()*(n.length-1)|0))%n.length],a=As.find(l=>l.it===r);return{it:r,pre:o,at:["smithy","market","ruin"][e()*3|0],time:Math.round((a?.time||270)*.82),pay:Math.round((a?.pay||200)*1.3),who:["gran","man","woman","kid"][e()*4|0],daily:!0,twist:e()}},vo=i=>i>=12?4:i>=8?3:i>=4?2:i>=2?1:0;var{PI:Rn,abs:ts,min:Tn,max:Rs,exp:rl,sin:wp,cos:Ep,round:sl,hypot:Uu}=Math,Fe=Math.random,Qv=["hit1","hit2","hit3","hit4"],tb=["ring1","ring2"],ol=["n00","n01","n02","n03","n04","n05","n06","n07","n08","n09","n10","n11","n12"],al=["b00","b01","b02","b03","b04","b05","b06","b07","b08","b09","b10","b11","b12"],Ap=i=>i[Fe()*i.length|0],Fu=(i,t,e)=>i+(t-i)*e,zn=(i,t,e,n=12)=>Fu(i,t,1-rl(-e*n)),es=(i,t,e,n,s,r,o=1)=>{let a=i.W;a.burst(t,e,n,s*o,r,se),a.kick=Rs(a.kick,s*Yt((r-.3)*1.8)),i.shake=Rs(i.shake,.0035+.0075*s*s),i.play(r>.42?Ap(Qv):Ap(tb),.35+.55*s),r>.8&&s>.7&&i.play("sizz",.25)},Ou=(i,t)=>{let e=i.W.bar,n=i.I,s=e.root;i.edge=zn(i.edge,i.P.edge?1:0,t,16),e.sy=1-i.edge,e.sz=i.edge,s.rotation.set(-i.edge*Rn/2,0,0),s.position.set(zn(s.position.x,-e.len*.52,t,6),se+i.jump,0)},Ye=i=>i.I.temp()<.47,Ts={down(i){let t=i.hm;if(t.mode==="down"){t.again=!0;return}t.mode="up",t.t=0},up(i){let t=i.hm;t.again=!1,t.mode==="up"&&(t.p=i.force(),t.mode="down",t.t=0,t.a0=t.a)}},Be={heat:{cam:"fire",in:{x:0,y:0},tool:"",band:[.86,1.04],enter(i){i.P.pump=0,i.P.wait=0,i.W.bar.bent=!0,i.lay(),i.W.bar.anchor=-1},pose(i,t){let e=i.W.bar,n=e.root,s=2.36,r=Ep(s),o=wp(s),a=e.len*.66,l=i.P.out||0;e.sy=1,e.sz=0,n.rotation.set(0,s,0),n.position.set(_e.x-r*a+l*.16,_e.y+.035+l*.16-.006*i.W.air,_e.z+o*a+l*.2)},update(i,t){let e=i.P,n=i.W,s=i.up;if(e.out){e.out=Tn(1,e.out+t*3.4),n.blow=0,e.out>=1&&i.took();return}let r=i.hold.on;n.blow=zn(n.blow,r?1:0,t,r?7:3),e.pump=r?e.pump+t*1.5:e.pump*(1-t*3),n.bellow(r?.5-.5*Ep(e.pump*Rn*2):zn(n.bk||0,0,t,4)),r&&e.pump%1<t*1.5&&i.play("bellows",.7);let o=i.I.heat(t,n.blow,{fast:s.bellows&&i.I.temp()<.82?1.5:1.08}),a=i.I.temp();e.T=a,i.W.bar.sync(t),o>1.06&&Fe()<t*40&&(n.sparks.put(_e.x,_e.y+.08,_e.z,(Fe()-.5)*2,1.5+Fe()*2,(Fe()-.5)*2,.6,.005,0,.8),(e.wait-=t*6)<0&&(e.wait=1,i.play("spit",.5),i.pop("burn","bad"))),a>.86&&!e.said&&(e.said=!0,i.play("ready",.5)),i.note(a>1.04?"heatOver":a>.86?"heatNow":r?"heatHold":"heatBlow",a<.86)},acts:i=>[{id:"main",label:"takeOut",hot:i.P.T>.86,off:i.P.T<.62}],act(i){let t=i.I.temp();if(i.P.out||t<.62)return;i.P.out=.01;let e=t<.86?1-(.86-t)*4:t>1.04?1-(t-1.04)*6:1;i.grade("heat",e),i.pop(e>.98?"colour":t<.86?"early":"late",e>.98?"perfect":"ok"),i.play("tongs",.6)},gauge:i=>({v:i.P.T||i.I.temp(),band:[.86,1.04]})},ham:{cam:"anvil",tool:"ham",...Ts,first:!0,enter(i){let t=i.I;i.P.edge=!1,i.P.done=0,i.W.bar.bent=!1,i.W.bar.anchor=-1,t.fill(!1).got>.95&&t.fill(!0).got<.95&&(i.P.edge=!0)},fills(i){let t=i.I.fill(!1),e=i.I.fill(!0);return{a:t,b:e,all:Tn(t.got,e.got),now:i.P.edge?e:t,other:i.P.edge?t:e}},strike(i,t){let e=i.I,n=i.W,s=n.bar,r=i.aim.x-s.root.position.x,o=i.P.edge,a=i.near(r),l=(o?e.t(a):e.w(a))/2,c=se+(o?e.w(a):e.t(a));if(!(r>-.008&&r<s.len+.012&&ts(i.aim.z)<l+.03)){es(i,i.aim.x,se,i.aim.z,t,0);return}let u=i.beatHit(),f=e.hit(r,t,o,{sig:.0175*i.sig,gain:.2*i.gain*u,help:.6/(i.gain*u)});i.jump=.006*t;let d=i.P.need;s.bare[a]=1;for(let g=-3;g<=3;g++)a+g>=0&&a+g<60&&(s.bare[a+g]=Rs(s.bare[a+g],(1-ts(g)/4)*t));es(i,i.aim.x,c,0,t,f.hot),i.hitDone(f,d!=null&&ts(d-a)<6&&t>.8)},update(i,t){let e=i.P;i.I.cool(t,i.cold),Ou(i,t),i.W.bar.sync(t);let s=this.fills(i),r=s.now;e.need=r.left>.1&&r.need>=0?r.need:null,e.got=s.all,i.W.bar.guide(e.edge?"edge":"flat",i.time),i.markBar(e.need),s.a.got>.965&&s.b.got>.965&&s.a.left<.19&&s.b.left<.19&&i.hm.mode==="idle"?(e.done+=t,e.done>.35&&i.next()):e.done=0;let o=r.got>.93&&r.left<.19&&s.other.got<.96;e.turn=o,i.note(Ye(i)?"cold":o?"turnNow":r.over>.12?"over":e.edge?"hamEdge":"hamFlat",!Ye(i)&&!o&&r.over<=.12)},acts:i=>[{id:"fire",label:"fire",hot:Ye(i)},...i.it.sp.v?[{id:"turn",label:"turn",hot:i.P.turn}]:[],{id:"main",label:"next",off:!(i.P.got>.72)}],act(i,t){t==="turn"?(i.P.edge=!i.P.edge,i.play("tongs",.5)):i.P.got>.72&&i.next()},gauge:i=>({v:i.I.temp(),band:[.62,1.04]}),prog:i=>i.P.got||0},bend:{cam:"horn",tool:"ham",...Ts,enter(i){i.P.done=0,i.P.flip=!1,i.P.fl=0;let t=i.W.bar;t.bent=!0,i.edge=0,i.P.s=i.I.fillK().need/60||.5,t.anchor=i.P.s},strike(i,t){let e=i.I,n=i.W.bar,s=Yt(sl(i.P.s*60),0,59),r=0;for(let u=0;u<s;u++)r+=e.d(u);r+=e.d(s)/2;let o=e.kt[s]<0?-1:1,a=i.P.flip?-1:1,l=i.beatHit(),c=e.bend(r,t,a,{gain:.66*i.gain*l,help:1-.28/(i.gain*l)});n.bare[s]=1,i.jump=.004*t;let h=e.sp.edge?e.w(s):e.t(s);es(i,Ti.x,Ti.y+.03+h,0,t,c.hot,.9),i.hitDone(c,ts(e.kt[s])>.001&&o===a&&t>.8)},update(i,t){let e=i.P,n=i.I,s=i.W.bar,r=s.root;n.cool(t,i.cold);let o=n.fillK();if(e.need=o.need>=0?o.need:null,e.got=o.got,i.hm.mode!=="down"){let u=s.len,f=i.aim.b!=null?i.aim.b:null;f!=null&&(e.want=Yt(e.s+f/u,.02,.98),i.aim.b=null),e.want!=null&&(e.s=zn(e.s,e.want,t,14),ts(e.s-e.want)<.004&&(e.want=null))}s.anchor=e.s,e.fl=zn(e.fl,e.flip?1:0,t,14),s.sy=e.fl>.5?-1:1,s.sz=0;let a=Yt(sl(e.s*60),0,59),l=n.sp.edge,c=l?n.w(a)/2:0;r.rotation.set(e.fl*Rn,Rn/2,0,"YXZ"),r.position.set(Ti.x,Ti.y+.03+c+i.jump,0),s.sync(t),s.guide("bend",i.time),i.markBar(e.need,!0),e.need!=null&&i.save.job<2&&e.want==null&&!i.hold.on&&!e.moved&&(e.want=(e.need+.5)/60);let h=e.need!=null&&n.kt[e.need]*(e.flip?-1:1)<0;e.turn=h,o.got>.955&&i.hm.mode==="idle"?(e.done+=t,e.done>.35&&i.next()):e.done=0,i.note(Ye(i)?"cold":h?"flipNow":o.over>.16?"overBend":"bend",!Ye(i)&&!h)},acts:i=>[{id:"fire",label:"fire",hot:Ye(i)},{id:"turn",label:"turn",hot:i.P.turn},{id:"main",label:"next",off:!(i.P.got>.8)}],act(i,t){t==="turn"?(i.P.flip=!i.P.flip,i.play("tongs",.5)):i.P.got>.8&&i.next()},gauge:i=>({v:i.I.temp(),band:[.62,1.04]}),prog:i=>i.P.got||0},punch:{cam:"anvil",tool:"ham",...Ts,enter(i){let t=i.P,e=i.W.bar;t.k=i.I.holes.length,t.deep=0,t.set=!1,t.edge=!1,e.bent=!0,e.anchor=i.it.sp.edge&&i.I.sumK?.5:-1},at(i,t,e){let[n,s]=i.it.marks[t],r=i.W.bar,o=i.I,a=Tn(59,n*60|0),l=o.sp.edge,c=s*o.w(a)/2;return e.x=r.root.position.x+r.x[a],e.z=l?-r.y[a]:c,e.y=se+o.t(a),e},down(i){let t=i.P,e=i.hm;if(!(t.k>=i.it.marks.length)){if(!t.set){let n=this.at(i,t.k,{});if(Uu(i.aim.x-n.x,i.aim.z-n.z)>.07&&!i.keys)return;t.px=i.keys?n.x+(Fe()-.5)*.004:i.aim.x,t.pz=i.keys?n.z:i.aim.z;let r=Uu(t.px-n.x,t.pz-n.z);if(r<.03){let o=r<.009?1:.35;t.px=Fu(t.px,n.x,o),t.pz=Fu(t.pz,n.z,o)}t.set=!0,t.off=Uu(t.px-n.x,t.pz-n.z),i.play("tongs",.5),t.fresh=!0;return}Ts.down(i)}},up(i){if(i.P.fresh){i.P.fresh=!1;return}Ts.up(i)},strike(i,t){if(i.P.k>=i.it.marks.length)return;let e=i.P,n=i.I,s=this.at(i,e.k,{}),r=n.temp(),o=.18+.82*Ee(.4,.72,r);if(e.deep+=t*.33*o*(i.sig>1?1.2:1),es(i,e.px,s.y+.02,e.pz,t*.8,r,.7),r<.44&&(n.crack=Tn(1,n.crack+.03)),e.deep>=1){let a=i.it.marks[e.k],l=Tn(59,a[0]*60|0);n.holes.push([a[0]+(e.px-s.x)/n.sp.len,a[1]*(1+n.u[l])+(e.pz-s.z)/.012,a[2]]),i.grade("acc",1-Yt((e.off-.003)/.02)),i.play("pierce",.8),i.W.sparks.put(e.px,se-.01,e.pz,.2,.4,.5,1.6,.008,1,.01),i.pop(e.off<.004?"exact":"holed",e.off<.004?"perfect":"ok"),e.k++,e.set=!1,e.deep=0,e.k>=i.it.marks.length&&(e.end=.7),i.write()}},update(i,t){let e=i.P,n=i.I,s=i.W.bar,r=i.W;n.cool(t,i.cold*.8),n.sp.edge?(s.sy=1,s.sz=0,s.root.rotation.set(-Rn/2,0,0),s.root.position.set(-s.c[0]*.8,se,s.anchor>=0?s.c[1]*.9:0),i.lay(!0)):(e.edge=!1,Ou(i,t)),s.sync(t),s.guide("off"),e.k<i.it.marks.length?(this.at(i,e.k,e.m||(e.m={})),i.mark(e.m.x,e.m.y,e.m.z,!e.set)):i.mark(),r.punch.visible=e.set,e.set&&r.punch.position.set(e.px,e.m.y-e.deep*n.t(30)*.8,e.pz),e.end&&(e.end-=t)<=0&&i.next(),e.got=(e.k+e.deep)/i.it.marks.length,i.note(Ye(i)?"cold":e.set?"punchHit":"punchSet",!Ye(i))},aimY:i=>i.P.set&&i.P.m?[i.P.px,i.P.m.y+.098-i.P.deep*.008,i.P.pz]:null,acts:i=>[{id:"fire",label:"fire",hot:Ye(i)}],act(){},gauge:i=>({v:i.I.temp(),band:[.62,1.04]}),prog:i=>i.P.got||0},twist:{cam:"vise",tool:"",enter(i){i.P.q=i.I.q.reduce((t,e)=>t+e,0),i.P.sp=0,i.W.bar.bent=!1,i.W.bar.anchor=-1},update(i,t){let e=i.P,n=i.I,s=i.W,r=s.bar,[o,a,l]=i.it.twist,c=i.hold.on,h=.12+.88*Ee(.42,.72,n.temp());n.cool(t,i.cold),e.sp=zn(e.sp,c?2.5*h:0,t,c?4:22);let u=o*60|0,f=a*60|0,d=e.sp*t/(f-u);for(let m=u;m<f;m++)n.q[m]+=d;e.q+=e.sp*t,c&&h<.4&&(n.crack=Tn(1,n.crack+t*.04)),e.sp>.3&&(e.tick=(e.tick||0)+e.sp*t)>Rn/4&&(e.tick=0,i.play("creak",.3),s.puffs.put(An.x+.06,An.y+.02,An.z,0,.12,0,.7,.02,.06,.12));let g=0,x=0;for(let m=0;m<f;m++)m<u&&(g+=n.d(m)),x+=n.d(m);r.sy=0,r.sz=0,r.root.rotation.set(0,0,0),r.root.position.set(An.x-g-.02,An.y+.012,An.z),r.sync(t),r.guide("off"),s.wrench.visible=!0,s.wrench.position.set(An.x-g-.02+x+.012,An.y+.012,An.z),s.wrench.rotation.set(e.q,0,0),e.got=Yt(e.q/l);let p=e.q>l-.35;e.q>l+1.1&&this.act(i),i.note(Ye(i)?"cold":p?"twistStop":"twist",!p&&!Ye(i))},up(i){let t=i.it.twist[2];i.P.q>t-.45&&this.act(i)},acts:i=>[{id:"fire",label:"fire",hot:Ye(i)}],act(i,t){if(t==="fire"||i.P.end)return;i.P.end=1;let e=ts(i.P.q-i.it.twist[2]);i.grade("acc",1-Yt((e-.22)/1.1)),i.pop(e<.25?"exact":"twisted",e<.25?"perfect":"ok"),i.next()},gauge:i=>({v:i.I.temp(),band:[.62,1.04]}),dial:i=>({v:i.P.q/i.it.twist[2],n:sl(i.it.twist[2]/Rn)/2}),prog:i=>i.P.got||0},fold:{cam:"anvil",tool:"ham",...Ts,enter(i){let t=i.P;t.st=t.st||0,t.edge=!1,t.n=t.n||0,i.W.bar.bent=!1,i.W.bar.anchor=-1,t.fk=0},strike(i,t){let e=i.P,n=i.I,s=i.W.bar,r=i.aim.x-s.root.position.x,o=i.near(r);if(r<-.01||r>s.len+.01||e.st===1)return es(i,i.aim.x,se,i.aim.z,t,0);let a;if(e.st===0){a={hot:n.h[o],done:0};let l=n.soft(o);for(let c=0;c<60;c++){let h=rl(-(((c-o)/7)**2));n.u[c]=Tn(.62,n.u[c]+t*h*l*.36*i.gain*(c>12?1:.2))}a.hot<.44&&(n.crack=Tn(1,n.crack+.03*t))}else{a={hot:n.h[o],done:1};let l=a.hot>.68;e.n+=l?1:.4,e.weld=(e.weld||0)+(l?1:.35),e.tot=(e.tot||0)+1,l&&(i.W.burst(i.aim.x,se+n.t(o),.01,1.3,1,se),i.W.burst(i.aim.x,se+n.t(o),-.01,.8,1,se));for(let c=0;c<60;c++)n.u[c]=Tn(.2,n.u[c]+.03)}s.bare[o]=1,i.jump=.006*t,es(i,i.aim.x,se+n.t(o),0,t,a.hot),i.hitDone(a,t>.8),e.st===2&&e.n>=5&&(i.grade("acc",Yt(e.weld/e.tot)),i.pop("welded","perfect"),e.st=3,e.end=.6)},update(i,t){let e=i.P,n=i.I,s=i.W.bar;n.cool(t,i.cold*.8);let r=0,o=9,a=30;for(let l=14;l<60;l++)r+=Tn(.55,n.u[l]),n.u[l]<o&&(o=n.u[l],a=l);if(e.got=e.st?e.st===1?.6:.6+e.n*.08:r/(46*.55)*.55,e.ready=e.st===0&&r/(46*.55)>.86,e.st===1){e.fk+=t*1.6;let l=Ee(0,1,e.fk)*Rn;for(let c=0;c<60;c++)n.k[c]=0;for(let c=35;c<39;c++)n.k[c]=-l/4;if(e.fk>=1){for(let c=0;c<60;c++)n.k[c]=0;n.fold(),e.st=2,e.n=e.weld=e.tot=0,i.play("hit4",.7),i.shake=.006,i.W.burst(s.root.position.x+s.len/2,se+.02,0,.6,.9,se),i.write()}}Ou(i,t),s.sync(t),s.guide("off"),i.markBar(e.st===0&&!e.ready?a:e.st===2?34:null),e.end&&(e.end-=t)<=0&&i.next(),i.note(Ye(i)?"cold":e.st===2?"weld":e.ready?"foldNow":"foldFlat",!Ye(i)&&!e.ready)},acts:i=>[{id:"fire",label:"fire",hot:Ye(i)},...i.P.st===0?[{id:"main",label:"fold",hot:i.P.ready,off:!i.P.ready}]:[]],act(i){i.P.st===0&&i.P.ready&&(i.P.st=1,i.P.fk=0,i.play("tongs",.6))},gauge:i=>({v:i.I.temp(),band:[.68,1.04]}),prog:i=>i.P.got||0},quench:{cam:"tub",tool:"",enter(i){let t=i.P;t.st=0,t.dip=0,i.W.bar.bent=!0,i.W.bar.anchor=-1,i.lay()},down(i){let t=i.P;if(t.st)return;let e=i.I.temp();t.st=1,t.T=e,t.g=e>.8?1-(e-.8)*3.4:e<.64?1-(.64-e)*3.4:1,e>.9&&(i.I.crack=Tn(1,i.I.crack+(e-.9)*1.2)),i.play("quench",.9),i.shake=.004},up(i){i.P.st===1&&this.out(i)},out(i){let t=i.P,e=i.I.temp(),n=e>.24?1-(e-.24)*2.6:e<.1?1-(.1-e)*5:1;t.st=2,t.end=.9,i.I.wet=1,i.I.hard=1;let s=Yt(t.g)*.6+Yt(n)*.4;i.grade("quench",s),i.pop(s>.97?"keen":t.g<.9?t.T>.8?"tooHot":"tooCool":n<.9?e>.24?"soon":"long":"tough",s>.97?"perfect":"ok"),i.play("ready",s>.97?.6:.2)},update(i,t){let e=i.P,n=i.I,s=i.W,r=s.bar,o=n.temp();if(e.st===1){for(let l=0;l<60;l++)n.h[l]*=rl(-t*.92*(.8+.4*(l/60)));Fe()<t*60*Yt(o*2)&&s.steam(En.x,.56,En.z,Yt(o*1.8)),Fe()<t*50*o&&s.sparks.put(En.x+(Fe()-.5)*.1,.55,En.z+(Fe()-.5)*.1,(Fe()-.5)*.6,.7+Fe(),(Fe()-.5)*.6,.6,.004,2,.5),o<.06&&this.out(i)}else e.st===0&&n.cool(t,1.5);if(e.st===0&&o<.5){i.toast("coldQuench"),i.reheat();return}e.dip=zn(e.dip,e.st===1?1:0,t,e.st===1?14:7),s.boil=e.st===1?Yt(o*1.6):zn(s.boil||0,0,t,2),s.water.material.userData.u.uH.value.set(En.x,En.z,e.dip*Yt((o-.3)*1.6)),r.sy=r.sz=0,r.root.rotation.set(0,0,-Rn/2+.16);let a=r.box[2];r.root.position.set(En.x-.05,.6+a-e.dip*a*.74+.004*wp(i.time*3),En.z),r.sync(t),r.guide("off"),e.end&&(e.end-=t)<=0&&i.next(),i.note(e.st===1?o<.24?"quenchOut":"quenchHold":e.st?"":o>.8?"quenchWait":"quenchNow",e.st===1?o>=.24:o>.8)},acts:()=>[],act(){},gauge:i=>({v:i.I.temp(),band:i.P.st===1?[.1,.24]:[.64,.8]})},grind:{cam:"stone",tool:"",enter(i){let t=i.P,[e,n]=i.it.blade;t.s=t.want=(e+n)/2,t.load=0,t.over=0,i.W.bar.bent=!0,i.I.h.fill(0),i.I.wet=0},update(i,t){let e=i.P,n=i.I,s=i.W,r=s.bar,[o,a]=i.it.blade;i.keys&&i.keyX?e.want=Yt(e.want+i.keyX*t*.6,o,a):i.hold.on&&(e.want=o+(a-o)*Yt((i.hold.nx-.14)/.72)),e.s=zn(e.s,e.want,t,11);let l=i.hold.on&&!e.end;e.load=zn(e.load,l?1:0,t,14),s.spin=zn(s.spin,15-5*e.load,t,4);let c=e.s*60,h=(i.up.stone?1.5:.95)*e.load*t,u=0,f=0,d=0,g=o*60|0,x=Tn(60,a*60|0);for(let y=0;y<60;y++){let R=rl(-(((y-c)/2.8)**2));n.p[y]=Tn(1,n.p[y]+h*R),n.h[y]=Rs(0,n.h[y]+t*(e.load*R*(.2+.4*n.p[y])-.16*n.h[y]-(e.load?.02:.2))),u=Rs(u,n.h[y]),y>=g&&y<x&&(f+=n.p[y],d++)}if(e.got=f/d,u>.56?(e.over+=t,e.said||(e.said=1,i.pop("blue","bad"))):u<.4&&(e.said=0),e.load>.2){let y=e.load*t*90*(.6+Fe());for(let R=0;R<y;R++)s.sparks.put(Ai.x+(Fe()-.5)*.025,.866,Ai.z+.03,(Fe()-.5)*.9,.2+Fe()*1.3,1.6+Fe()*2.4,.25+Fe()*.45,.0024,0,.01)}l!==e.snd&&(e.snd=l,l?i.loop("grindl",.5):i.stop("grindl"));let p=Yt(sl(c),0,59);r.anchor=e.s,r.sy=1,r.sz=0;let m=n.sp.edge;r.root.rotation.set(m?-Rn/2+.5:.5,0,0),r.root.position.set(Ai.x,.868+.02*(1-e.load),Ai.z+.022),r.sync(t),r.guide("off"),e.got>.95&&!e.end&&(e.end=.6,i.grade("grind",1-Yt(e.over/2.5)),i.pop(e.over<.2?"mirror":"sharp",e.over<.2?"perfect":"ok"),i.stop("grindl")),e.end&&(e.end-=t)<=0&&(s.spin=0,i.next());let v=-1,_=.8;for(let y=g;y<x;y++)n.p[y]<_&&(_=n.p[y],v=y);e.need=v,i.note(u>.42?"grindMove":"grind",u<=.42)},leave(i){i.stop("grindl"),i.W.spin=0,i.W.bar.anchor=-1},acts:()=>[],act(){},strip:i=>({a:i.I.p,h:i.I.h,r:i.it.blade,s:i.P.s}),prog:i=>i.P.got||0},tune:{cam:"tune",tool:"ham",...Ts,enter(i){let t=i.P;t.k=t.k||0,t.n=i.it.notes,t.c=t.n[t.k][0]*2,t.miss=0,i.ring?.(t.k,t.c,0),t.lis=1,i.W.bar.root.visible=!1},leave(i){i.W.bar.root.visible=!0},strike(i,t){let e=i.P;if(e.end||e.ok)return;let n=i.aim.side<0?-1:1,s=t<.62?1:t<.86?2:3;e.c=Yt(e.c+n*s,0,12),e.miss++,es(i,i.aim.x,i.aim.y,0,t*.7,.3),this.say(i,e.c),e.wob=1,e.c-e.n[e.k][1]*2||(e.ok=.7,i.pop("tuned","perfect"),i.play("ready",.4))},say(i,t){i.play((i.it===i.items.bell?al:ol)[t],.85),i.P.wob=1},act(i){this.say(i,i.P.n[i.P.k][1]*2),i.P.lis=0},update(i,t){let e=i.P;if(e.lis>0&&(e.lis-=t)<=0&&this.say(i,e.n[e.k][1]*2),e.wob=Rs(0,(e.wob||0)-t*.9),e.view?.(i,e,t),e.ok&&(e.ok-=t)<=0&&(e.ok=0,i.grade("tune",1-Yt((e.miss-3)/6)),e.miss=0,e.k<e.n.length-1?(e.k++,e.c=e.n[e.k][0]*2,e.lis=.5):(e.end=1.5,e.mel=0)),e.end){let s=Math.floor((1.5-e.end)/.3);s>e.mel&&s<=e.n.length&&(e.mel=s,this.say(i,e.n[s-1][1]*2)),(e.end-=t)<=0&&i.next()}e.got=(e.k+(e.ok||e.end?1:0))/e.n.length;let n=e.n[e.k][1]*2-e.c;i.note(n>0?"tuneUp":n<0?"tuneDown":"",!0)},acts:()=>[{id:"main",label:"listen"}],pitch:i=>({v:i.P.c/12,t:i.P.n[i.P.k][1]*2/12}),prog:i=>i.P.got||0},bell:{cam:"bell",tool:"ham",enter(i){let t=i.P;t.a=0,t.end=0,t.b||(t.b=[0,.9,1.75,2.6,3.7,4.5,5.4].map(e=>[e+.2*Fe(),1]),t.ring=i.sub>2?1:0,t.hit=t.tot=0),i.W.bar.root.visible=!1},leave(i){i.W.bar.root.visible=!0},down(i){let t=i.hm;t.mode!=="down"&&(t.p=.9,t.a0=Rs(t.a,.5),t.mode="down",t.t=0)},up(){},strike(i,t){let e=i.P,n=i.I.temp(),s=null,r=9;for(let o of e.b){if(o[1]<=0)continue;let a=(o[0]+e.a)%(2*Rn);a>Rn&&(a-=2*Rn),ts(a)<r&&(r=ts(a),s=o)}e.tot++,es(i,i.aim.x,i.aim.y,0,t,n,.8),r<.34&&n>.42?(s[1]-=r<.15?1:.55,s[1]<.1&&(s[1]=0,e.hit++),i.pop(r<.15?"exact":"nearHit",r<.15?"perfect":"ok"),i.combo++):(i.pop("missBell","bad"),i.combo=0)},update(i,t){let e=i.P;i.I.cool(t,i.cold*.75),e.a+=t*(1.15+.25*e.ring);let n=e.b.reduce((s,r)=>s+r[1],0);e.got=1-n/e.b.length,e.view?.(i,e,t),n<=0&&!e.end&&(e.end=.7,i.grade("acc",Yt(1.15-(e.tot-7)*.05)),i.I.shapeB=(i.I.shapeB||0)+.5),e.end&&(e.end-=t)<=0&&i.next(),i.note(Ye(i)?"cold":"bell",!Ye(i))},acts:i=>[{id:"fire",label:"fire",hot:Ye(i)}],act(){},gauge:i=>({v:i.I.temp(),band:[.62,1.04]}),prog:i=>i.P.got||0}};var{PI:ye,sin:xe,cos:br,max:he,min:ns,abs:Mr,exp:Sr,floor:Bu}=Math,Xt=Math.random,Cs=(i,t,e,n)=>i+(t-i)*(1-Sr(-e*n)),Pe=yo.x,eb=$e("#4a3726"),Tp=$e("#a89276"),nb=$e("#d9cfae"),ib=$e("#c89a64"),Rp=$e("#7da04a"),sb=i=>i<=0||i>=.72?0:i<.16?-Ee(0,.16,i):i<.27?Au(-1,1,((i-.16)/.11)**2):i<.42?1:1-Ee(.42,.72,i),ku=.265,ll={gran:1.42,man:1.68,woman:1.56,kid:1.1,master:1.62},rb={gran:1.02,man:1.08,woman:.96,kid:1.06,master:1.04},Cp={homi:"hafthomi",sickle:"haftsickle",knife:"haftknife",damask:"haftdamask",axe:"haftaxe"},ob=["mound","clod","potato","door","plate","stub","leg","mtail","nail","hang","pot","table","board","radish","leaf","bamboo","block","half","eaves","bellcup","post","oil","flame","frame","ram","brazier","ember","wall","hat","gourd","cloth","rack","rod",...new Set(Object.values(Cp))];function Ip(i){let t=i.W,e=t.bar,n=t.scene,s=new be,r={},o={},a=new Ms().add(new Vi(.01,.01,.01)).build(),l=new we,c={cam:"title",n:0};s.position.copy(yo),n.add(s);let h=150,u=new Wi(a,t.M,h*2);u.castShadow=!1,u.receiveShadow=!0,u.frustumCulled=!1,u.visible=!1,s.add(u);let f=Array.from({length:h},(M,S)=>{let L=S*2.4,P=.02+.145*Math.sqrt(S/h);return{x:br(L)*P*1.35,z:xe(L)*P*.75,ry:Xt()*6.3,l:.12+Xt()*.22,h:.85+Xt()*.45,cut:0,t:0,vx:0,vz:0}}),d=(()=>{let M=[[0,.118],[.022,.117],[.036,.11],[.043,.098],[.0445,.075],[.047,.05],[.052,.028],[.06,.01],[.0635,0],[.0585,-.002],[.055,.008],[.047,.03],[.042,.055],[.0395,.09],[.03,.104],[0,.109]],S=gp(M,44),L=new Va(.0125,.0042,8,18).applyMatrix4(mp(0,.127,0)),P=new Ms().add(S).add(L).build(),O=P.attributes.position.count,W=new Float32Array(O*4),J=new Float32Array(O*3),xt=P.attributes.position.array;for(let Mt=0;Mt<O;Mt++)J[Mt*3]=xt[Mt*3]*.8,J[Mt*3+1]=xt[Mt*3+1]*.8,J[Mt*3+2]=xt[Mt*3+2]*.8,W[Mt*4+1]=.1;return P.deleteAttribute("color"),P.setAttribute("aT",new ge(W,4)),P.setAttribute("aM",new ge(J,3)),P.userData.p=xt.slice(),P})(),g=_o(),x=new $t(d,g);x.castShadow=x.receiveShadow=!0,x.visible=!1,n.add(x);let p=new be;n.add(p);let m=(M,S=.1)=>{let L=d.attributes.aT,P=L.array;if(!(Mr(P[0]-M)<.004&&P[1]===S)){for(let O=0;O<P.length;O+=4)P[O]=M,P[O+1]=S;L.needsUpdate=!0}},v="",_=M=>{let S=M?M.map(W=>W[1].toFixed(2)).join():"";if(S===v)return;v=S;let L=d.userData.p,P=d.attributes.position,O=P.array;for(let W=0;W<P.count;W++){let J=L[W*3],xt=L[W*3+1],Mt=L[W*3+2],Kt=Math.hypot(J,Mt),Lt=0;if(M&&Kt>.03&&xt<.11){let ne=Math.atan2(Mt,J);for(let[xn,wo]of M){let Ri=(ne-xn)%(2*ye);Ri>ye&&(Ri-=2*ye),Ri<-ye&&(Ri+=2*ye),Lt+=wo*.011*Sr(-((Ri/.2)**2))*Sr(-(((xt-.045)/.03)**2))}}O[W*3]=J*(1+Lt/he(Kt,.01)),O[W*3+1]=xt,O[W*3+2]=Mt*(1+Lt/he(Kt,.01))}P.needsUpdate=!0,d.computeVertexNormals()},y=_o();y.color.set("#ffffff");let R=new $t(e.g,y);R.frustumCulled=!1,R.castShadow=R.receiveShadow=!0,R.visible=!1,R.scale.y=-1;let w=new be;w.add(R),n.add(w);let C=new $t(new hn(2,2),ws("#ffab4a",0));C.renderOrder=6,C.visible=!1,s.add(C);let U=(M,S,L,P,O)=>{C.visible=O>.01,C.position.set(M,S,L),C.material.uniforms.s.value.set(P,P),C.material.uniforms.a.value=O},K=t.part.right,b=K.geometry.clone(),A=new be,V=b.attributes.position,G=ce(),j=new Float32Array(V.count*3);K.updateMatrix();for(let M=0;M<V.count;M++){G.fromBufferAttribute(V,M).applyMatrix4(K.matrix),G.x-=.245,G.y-=.058;let S=he(0,G.z-.14);G.z+=S*2.4,G.x+=S*.5,G.y-=S*.3,G.toArray(j,M*3)}b.setAttribute("position",new ge(j,3)),b.computeBoundingSphere();let st=new $t(b,t.M);A.add(st),st.castShadow=!0,A.visible=!1,e.root.add(A);let X=t.right.clone();X.visible=!1,n.add(X);let at=X.children[0],$=ce();at.children[0].children.forEach((S,L)=>{S.visible=L===2||L===3}),$.copy(t.AX);let ft={},ut=M=>{o[M]=(o[M]||0)+1;let S=r[M]||(r[M]=[]),L=S[o[M]-1];return L||(L=new $t(ft[M]||a,t.M),L.castShadow=L.receiveShadow=!0,s.add(L),S.push(L)),L.visible=!0,L.position.set(0,0,0),L.rotation.set(0,0,0),L.scale.setScalar(1),L},nt=(M,S=0,L=0,P=0,O=0,W=0,J=0,xt=1)=>{let Mt=ut(M);return Mt.position.set(S,L,P),Mt.rotation.set(O,W,J),Array.isArray(xt)?Mt.scale.set(...xt):Mt.scale.setScalar(xt),Mt},kt=()=>{for(let M in r)for(let S of r[M])S.visible=!1,S.parent!==s&&s.add(S);for(let M in o)o[M]=0;u.visible=C.visible=A.visible=R.visible=x.visible=!1;for(let M of Object.values(Nt))M.g.visible=!1;e.mesh.position.set(0,0,0)},Nt={},Q="gran",ot=null,pt=0,mt=(M,S,L=0)=>{let P=Nt[Q];ot=P,P&&(P.g.visible=!0,P.g.position.set(M,0,S),P.g.rotation.y=L,P.x=M)},Ct=(M,S)=>{if(!ot?.g.visible)return;let L=ot,P=xe(S*1.7)*.5;pt=he(0,pt-M);let O=ns(1,pt*1.4);L.g.position.y=O*Mr(xe(S*9))*(Q==="kid"?.05:.012),L.h.rotation.set(.1+P*.03+O*.13*xe(S*7),xe(S*.6)*.12,0),L.b.rotation.z=P*.006,L.l.rotation.set(-.1-O*1.35,0,-.06-O*(.42+.2*xe(S*15))),L.r.rotation.set(-.1-O*1.35,0,.06+O*(.42+.2*xe(S*15)))},St=[],Ht=(M,S,L,P,O=.02,W=6)=>{St.push({m:M,vx:S,vy:L,vz:P,f:O,w:(Xt()-.5)*W,u:(Xt()-.5)*W})},re=M=>{for(let S of St){let L=S.m;S.vy-=9.5*M,L.position.x+=S.vx*M,L.position.y+=S.vy*M,L.position.z+=S.vz*M,L.rotation.x+=S.w*M,L.rotation.z+=S.u*M,L.position.y<S.f&&S.vy<0&&(L.position.y=S.f,S.vy*=-.28,S.vx*=.55,S.vz*=.55,S.w*=.4,S.u*=.4,Mr(S.vy)<.2&&(S.vy=0,S.vx*=.6,S.vz*=.6,S.w=S.u=0))}},Vt=(M,S,L,P,O,W=1.2,J=.7,xt=.006,Mt=0)=>{for(let Kt=0;Kt<P;Kt++){let Lt=Xt()*6.3,ne=Xt()*J;t.sparks.put(Pe+M+(Xt()-.5)*.03,S,L+(Xt()-.5)*.03,br(Lt)*ne,W*(.4+Xt()),xe(Lt)*ne,.5+Xt()*.5,xt*(.6+Xt()*.8),3,Mt,O)}},F=(M,S,L,P,O,W,J="XYZ")=>{let xt=e.root;xt.position.set(Pe+M,S,L),xt.rotation.set(P,O,W,J)},Ae=M=>{let S=nt(Cp[M]);return e.root.add(S),S},Dt=ce(),zt=ce(),It=ce(),oe=new Bt,Ut=new Ue,I=(M,S,L,P,O)=>{Dt.set(...P).normalize(),zt.set(...O),zt.addScaledVector(Dt,-zt.dot(Dt)).normalize(),It.crossVectors(zt,Dt),oe.makeBasis(Dt,It,zt),e.root.quaternion.setFromRotationMatrix(oe),e.root.position.set(Pe+M,S,L)},E=(M,S)=>{e.root.updateMatrixWorld(),Dt.set(...M).applyQuaternion(e.root.quaternion).normalize(),zt.set(...S),zt.addScaledVector(Dt,-zt.dot(Dt)).normalize(),It.crossVectors(zt,Dt),oe.makeBasis(Dt,It,zt),A.quaternion.setFromRotationMatrix(oe).premultiply(Ut.copy(e.root.quaternion).invert())},H=(M,S,L,P,O,W)=>{A.visible=!0,A.position.set(M,S,L),A.rotation.set(P,O,W)},Z=null,D=null,z={},tt=1.64,et={homi:{cam:[[.22,.86,1.5],[0,.55,-.1],.38,34],n:3,who:[-.3,-1.35,.15],set(M){nt("mound"),M.p=[0,1,2].map(S=>nt("potato",-.2+S*.19,.09,.02,S,S*2,0,1.15)),M.c=Array.from({length:9},(S,L)=>nt("clod",-.24+L%3*.17+Bu(L/3)*.03,.1,.02+Bu(L/3)*.02,L,L,L,.8)),Ae("homi"),H(-.035,0,0,.2,-.5,0),M.x=-.1},move(M,S){M.x=Cs(M.x,-.14+ns(2,he(0,M.i-1))*.19,1/60,12),F(M.x-.13-.02*S,.3-.13*he(0,S)+.1*he(0,-S),.05,0,0,-.55+.75*he(0,-S)-.22*he(0,S))},hit(M,S){let L=-.2+S*.19;Ht(M.p[S],.1+Xt()*.12,1.55,.6,.035);for(let P=0;P<3;P++)Ht(M.c[S+P*3],(Xt()-.4)*.9,.9+Xt()*.7,.2+Xt()*.6,.015);Vt(L,.15,.05,26,eb,1.5,.9,.007),i.play("pierce",.5),i.play("step",.7)}},ring:{cam:[[.3,1.36,1.25],[-.12,1.18,-.2],.34,34],n:3,who:[-.5,0,.9],set(M){nt("door",0,0,-.25),nt("plate",0,1.27,-.222,ye/2),M.a=0,M.v=0},move(M,S,L){let P=he(0,-S);M.t<ku&&M.t>0?M.a=.75*P+.75*he(0,S<0?0:1-S):(M.v+=(-M.a*260-M.v*9)*L,M.a+=M.v*L,M.a<0&&(M.a=0,M.v*=-.35)),e.anchor=-1;let O=e.box,W=(O[0]+O[2])/2;F(-W*0-0,1.275,-.195,-M.a,0,0),e.mesh.position.set(-(O[0]+O[2])/2-M.off,-O[3]+.012,0)},hit(){i.play("ring1",.9),i.play("step",.9),i.shake=.004,Vt(0,1.12,-.18,8,Tp,.3,.3,.004)},off:0},sickle:{cam:[[.16,.86,1.5],[.03,.55,-.1],.36,34],n:3,who:[-.35,-1.4,.15],set(){nt("stub"),u.visible=!0;for(let M of f)M.cut=0,M.t=0;gt(0),Ae("sickle"),H(-.05,0,0,.3,-.7,.4)},move(M,S,L){let P=S>=0?S:S*.5,O=ns(2,he(0,M.i-1)),W=M.t>.16&&M.t<.42?Ee(.16,.36,M.t):M.t>=.42?1-Ee(.42,.72,M.t):0;F(.3-.42*W+.04*P,.13+.05*(1-W),.14-O*.05-.05*W,-ye/2,0,ye*.72+.5*W,"XYZ"),gt(L)},hit(M,S){let L=0;f.forEach(P=>{!P.cut&&(S===2||P.z>.035-S*.07)&&(P.cut=1,P.t=0,P.vx=-.5-Xt()*.5,P.vz=(Xt()-.3)*.5,L++)}),Vt(-.02,.16,.04,24,Rp,.8,.8,.005),i.play("grass",.8)}},shoe:{cam:[[.14,1.02,1.3],[.07,.68,0],.27,42],n:4,who:[-.4,-1.05,.3],set(M){nt("leg",0,.55,0),M.tail=nt("mtail",.611,.985,-1.674),M.T=0,M.nl=[0,1,2,3].map(()=>nt("nail"))},move(M,S,L){M.T+=L,M.tail.rotation.set(.05*xe(M.T*1.3),0,.055+.05*xe(M.T*1.9));let P=e.box;e.anchor=-1,e.root.rotation.set(0,0,0),F(0,.55,.012,0,0,-ye/2),e.mesh.position.set(-(P[0]+P[2])/2,-(P[1]+P[3])/2,0);let O=i.I,W=O.holes;M.nl.forEach((J,xt)=>{let Mt=W[xt];if(!Mt)return;let Kt=ns(59,Bu(Mt[0]*60)),Lt=e.x[Kt]+e.mesh.position.x,ne=e.y[Kt]+e.mesh.position.y;J.position.set(ne,.55-Lt,xt<M.k?.022:xt===M.k?.05+.02*he(0,-S):-9),J.visible=xt<=M.k,M.at=xt===M.k?J.position:M.at}),M.i<=4&&M.at&&(A.visible=!1,t.right.visible=M.k<4,t.right.position.set(Pe+M.at.x,M.at.y,.07+(M.k<4?0:.2)),t.right.rotation.set(ye/2,0,0),t.lift(.55+.4*he(0,-S)-.55*he(0,S)))},hit(M,S){M.k=S+1;let L=M.at;if(L){t.sparks.put(Pe+L.x,L.y,.05,.3,.5,.4,.3,.003,0,0);for(let P=0;P<8;P++)t.sparks.put(Pe+L.x,L.y,.05,(Xt()-.5)*1.4,Xt(),Xt()*.8,.3,.0025,0,0);i.play("ring2",.7),i.play("pierce",.5),i.shake=.003}}},pothook:{cam:[[.45,1.3,1.8],[.02,1.12,0],.42,36],n:2,who:[-.84,-1.1,.46],set(M){nt("hang").scale.y=tt/1.475,M.pot=nt("pot",0,.96,0),M.dy=.3,M.w=0},move(M,S,L){let P=e.box,O=M.i>0,W=O?Ee(0,.5,M.t+(M.i>1?1:0)):0;M.w=O?xe(M.T*5)*.05*Sr(-M.T*.35)*W:0,F(0,tt,0,0,0,-ye/2+M.w),e.mesh.position.set(-P[0]-.02,-(P[1]+P[3])/2,0);let J=P[2]-P[0];M.pot.position.set(xe(M.w)*J+(1-W)*.42,tt-J-.13-(1-W)*.24+.03*xe(W*ye),(1-W)*.16),M.pot.rotation.z=M.w*1.5,M.i>1&&(U(0,.14,.12,.42,.45+.1*xe(M.T*13)),t.lampK=1.6,Xt()<L*22&&t.sparks.put(Pe+(Xt()-.5)*.2,.14,(Xt()-.5)*.2,(Xt()-.5)*.4,.9+Xt(),(Xt()-.5)*.4,.5,.003,0,0),Xt()<L*20&&t.steam(Pe,1.18,0,.55))},hit(M,S){S?(i.play("flare",.7),i.play("sizz",.6),Vt(0,.12,0,6,Tp,.6,.4)):(i.play("hitch",.8),M.T=0)}},knife:{fa:[.38,-.08,.92],cam:[[.2,1.42,1.1],[0,1,0],.3,34],n:5,who:[-.25,-.9,.12],set(M){nt("table"),nt("board",0,.795,0),M.r=[0,1,2,3,4,5].map(S=>nt("radish",-.16+S*.053,.876,0,0,0,0,1)),nt("leaf",-.2,.876,0),Ae("knife"),H(-.035,0,0,.1,-.9,0),M.x=.12},move(M,S){M.x=Cs(M.x,.13-ns(4,he(0,M.i-1))*.053,1/60,14),I(M.x,.935+.08*he(0,-S)-.075*he(0,S)+(M.i?0:.03),.2,[0,.35*he(0,-S),-1],[0,-1,0])},hit(M,S){let L=M.r[5-S];Ht(L,.22+Xt()*.1,.35,.05+Xt()*.1,.858,0),St[St.length-1].u=-5,Vt(.13-S*.053,.86,.02,5,nb,.6,.4,.004,.83),i.play("chop",.85)}},damask:{fa:[.75,-.6,.6],cam:[[.3,1.2,1.7],[.04,.9,0],.38,36],n:4,who:[-.55,-.9,.35],set(M){M.b=Array.from({length:5},(S,L)=>nt("bamboo",0,L*.21,0)),Ae("damask"),H(-.05,0,0,.1,-.8,0),M.y=.95},move(M,S){M.y=Cs(M.y,.9-ns(3,he(0,M.i-1))*.21,1/60,14);let L=M.t>.16&&M.t<.42?Ee(.16,.3,M.t):M.t>=.42?1-Ee(.42,.72,M.t):0;I(.3-.06*L,M.y+.3-.36*L,.12-.02*L,[-1,.5-.75*L,-.35],[-.35,-1,.1])},hit(M,S){let L=M.b[4-S];Ht(L,-.5,.7,.35,.04,9),Vt(0,.84-S*.21,0,14,Rp,.8,.7,.004),i.play("chop",.9),i.play("swish",.7)}},axe:{ax:[0,0,1],fa:[.7,-.75,.35],cam:[[.6,1.3,1.8],[-.02,.85,0],.44,36],n:3,who:[-.75,-.9,.45],set(M){nt("block"),M.new=S=>{M.h=[nt("half",0,.487,0),nt("half",0,.487,0,0,ye,0)],M.k=S},M.new(0),Ae("axe"),A.visible=!0,A.position.set(.0266,0,.4),A.rotation.set(0,-ye/2-.2,ye/2)},move(M,S){let L=1.45*he(0,-S)+(S>=0?.55*(1-S):.55);M.need&&M.t>.62&&(M.need=0,M.new(M.k+1));let P=.42,O=L,W=.72+P*xe(O)*.95,J=.44-P*br(O)+(P-.42);F(0,W,J+0,O,0,-ye/2,"XYZ")},hit(M,S){Ht(M.h[0],1.1,1,.25,.09,5),Ht(M.h[1],-1.1,1,.2,.09,5),Vt(0,.65,.05,26,ib,1.4,1.2,.007),i.play("split",1),i.shake=.01,S<2&&(M.need=1)}},chime:{cam:[[.32,1.5,1.35],[0,1.55,.05],.34,36],n:3,who:[-.74,-1.4,.4],set(M){nt("eaves"),M.c=nt("bellcup",0,1.86,.12),M.a=0,M.v=0},move(M,S,L){M.v+=(-M.a*26-M.v*.5)*L,M.a+=M.v*L,M.c.rotation.z=M.a*.35;let P=e.box;F(xe(M.a*.35)*.1,1.795,.12,0,.35+M.a*.5,-ye/2+M.a,"XYZ"),e.root.rotation.set(0,0,0),e.root.rotation.order="YXZ",e.root.rotation.set(0,.5+.5*M.a,ye/2+M.a),e.mesh.position.set(-P[2]+.008,0,0),e.mesh.rotation.x=ye/2,M.q&&M.T>M.q[0]&&(i.play(ol[M.q[1]],.6),M.q=M.q[2]),Xt()<L*14&&Mr(M.a)>.1&&t.puffs.put(Pe-.6,1.5+Xt()*.5,.2,1.1,.05,0,.8,.02,.05,.1)},hit(M,S){M.v+=3.4*(S%2,1);let L=M.T,P=[[6,8,12],[12,8,6],[6,12,8]][S];M.q=[L+.02,P[0],[L+.24,P[1],[L+.5,P[2],null]]],i.play("wind",.6)}},lamp:{cam:[[.5,1.5,1.4],[.03,1.38,0],.34,36],n:2,who:[-.6,-.75,.45],set(M){nt("post"),M.o=nt("oil",0,0,0),M.f=nt("flame"),M.f.visible=!1},move(M,S,L){let P=e.box;F(0,1.66,-0,0,0,0);let O=M.i>0?Ee(0,.45,M.i>1?1:M.t):0,W=0;for(let ne=40;ne<60;ne++)e.y[ne]<e.y[W]&&(W=ne);let J=e.x[W],xt=1.66+e.y[W],Mt=xe(M.T*4)*.08*Sr(-M.T*.5)*O;M.o.position.set(J+.3*(1-O),xt-.2*(1-O),.2*(1-O)),M.o.rotation.z=Mt;let Kt=M.lit||0;M.lit=Cs(Kt,M.i>1&&M.t>ku||M.i>2?1:0,L,5),M.f.visible=Kt>.05;let Lt=.16;M.f.position.set(J+xe(Mt)*Lt,xt-br(Mt)*Lt,0),M.f.scale.setScalar(Kt*(.95+.1*xe(M.T*17))),U(J,xt-Lt+.02,.02,.36,Kt*(.75+.06*xe(M.T*11))),t.lampK=Kt*4.5,Kt>0&&t.fire.position.set(Pe+J,xt-Lt,.12)},hit(M,S){S?i.play("spit",.8):(i.play("hitch",.8),M.T=0)}},bell:{cam:[[.55,1.2,2],[.08,1.15,0],.52,36],n:3,who:[-.65,-.9,.4],set(M){nt("frame"),M.r=nt("ram",.21,1.1,0),_(null),m(0,.55),x.visible=!0,M.a=M.v=0,M.R=.9,e.root.visible=!1},move(M,S,L){M.v+=(-M.a*22-M.v*.7)*L,M.a+=M.v*L,x.scale.setScalar(2.35),x.rotation.set(0,0,M.a),x.position.set(Pe-xe(-M.a)*.33*1,1.42-br(M.a)*.33,0),M.r.position.x=.21+.17*he(0,-S)-.045*he(0,S),M.w=he(0,(M.w||0)-L*.8),M.w>.2&&Xt()<L*60&&t.puffs.put(Pe+(Xt()-.5)*.9,1.75,(Xt()-.5)*.4,0,-.5,0,.9,.02,.02,.5)},hit(M,S){M.v-=1.1,M.w=1,i.play(al[4],1),i.shake=.009;for(let L=0;L<24;L++)t.sparks.put(Pe-.5+Xt(),1.62+Xt()*.05,(Xt()-.5)*.3,(Xt()-.5)*.2,-.2,0,1+Xt(),.006,3,0,lt)}},shears:{ax:[0,-1,0],fa:[.7,.4,.8],cam:[[.2,1.45,.85],[.1,.9,0],.3,34],n:4,who:[-.3,-.95,.15],set(M){nt("table"),M.c=[nt("cloth",0,.802,0),nt("cloth",0,.802,0)],M.c[0].geometry=Ot,M.c[1].geometry=rt,R.visible=!0,M.x=.3,y.userData.u.uTem.value=0,H(.03,0,0,0,0,0)},move(M,S,L){let P=e.box,O=M.t>0&&M.t<.72?.26*(1-he(0,S)):.26;M.x=Cs(M.x,.26-ns(4,M.k||0)*.17,L,9);let W=ye/2,J=e.x[29],xt=e.y[29];A.position.set(0,P[1]-xt+.03,0);for(let[Kt,Lt,ne]of[[e.root,e.mesh,1],[w,R,-1]])Kt.position.set(Pe+M.x+.1,.826+ne*.003,0),Kt.rotation.set(-ye/2,0,W+ne*O,"XYZ"),Lt.position.set(-J,-ne*xt,0);let Mt=M.cut||0;M.cut=Cs(Mt,(M.k||0)/4,L,9),M.c[0].rotation.y=-.1*M.cut,M.c[1].rotation.y=.1*M.cut,M.c[0].position.z=.035*M.cut*(M.k>3?2:1),M.c[1].position.z=-.035*M.cut*(M.k>3?2:1)},hit(M,S){M.k=S+1,i.play("snip",1)}},poker:{cam:[[.45,1.1,1.5],[0,.68,0],.36,36],n:3,who:[-.45,-1.1,.3],set(M){nt("brazier"),nt("ember"),H(.03,0,0,.2,-.6,0),M.g=.4},move(M,S,L){F(.3-.06*he(0,S),.72-.1*he(0,S)+.05*he(0,-S),.16,0,.5-.35*he(0,S),ye+.95+.2*S,"YXZ"),M.g=Cs(M.g,.4+.2*M.i,L,3),U(0,.44,.05,.42,M.g+.08*xe(M.T*12)),t.lampK=2*M.g,t.fire.position.set(Pe,.75,.15)},hit(){for(let M=0;M<60;M++)t.sparks.put(Pe+(Xt()-.5)*.2,.44,(Xt()-.5)*.2,(Xt()-.5)*.9,1+Xt()*2,(Xt()-.5)*.9,.6+Xt()*.8,.0035,0,0);i.play("spit",.9),i.play("flare",.7)}},hook:{cam:[[-.05,1.45,1.5],[-.12,1.3,0],.4,36],n:2,who:[-.4,.12,.6],set(M){nt("wall"),M.a=[nt("hat"),nt("gourd")]},move(M,S,L){let P=e.box;F(0,1.56,.02,0,-ye/2,-ye/2,"YXZ"),e.mesh.position.set(-.03,0,0);let O=0;for(let Mt=30;Mt<60;Mt++)e.x[Mt]>e.x[O]&&(O=Mt);let W=e.x[O]-.03,J=Mr(e.y[O]),xt=Math.sign(e.y[O])||1;M.a.forEach((Mt,Kt)=>{let Lt=M.i>Kt,ne=Lt?Ee(0,.45,M.i>Kt+1?1:M.t):0,xn=xe(M.T*4+Kt)*.12*Sr(-M.T*.7)*ne;Mt.visible=Lt,Mt.position.set((1-ne)*.35+(Kt?.02:0),1.56-W-0-(1-ne)*.12,.02+J+(Kt?.05:.02)+(1-ne)*.25),Mt.rotation.z=xn})},hit(M){i.play("hitch",.85),M.T=0}}},lt=$e("#ffffff"),Ot=a,rt=a,gt=M=>{let S=0;for(let L of f){let P=.05*xe(i.time*2.2+L.x*9);if(l.position.set(L.x,0,L.z),l.rotation.set(L.l*br(L.ry)+P,L.ry,L.l*xe(L.ry)*.6),l.scale.set(1,L.h*(L.cut?.22:1),1),l.updateMatrix(),u.setMatrixAt(S,l.matrix),L.cut){L.t+=M;let O=ns(L.t,.55),W=he(.012,.08+.7*O-4*O*O);l.position.set(L.x+L.vx*O*.6,W,L.z+L.vz*O*.6),l.rotation.set(1.45*Ee(0,.35,O),L.ry,.5*O),l.scale.set(1,L.h*.78,1)}else l.scale.setScalar(1e-4);l.updateMatrix(),u.setMatrixAt(S+h,l.matrix),S++}u.instanceMatrix.needsUpdate=!0},Tt=M=>{M.updateMatrix();let S=M.geometry.attributes.position,L=new Float32Array(S.count*3),P=ce();for(let O=0;O<S.count;O++)P.fromBufferAttribute(S,O).applyMatrix4(M.matrix),P.toArray(L,O*3);M.geometry.setAttribute("position",new ge(L,3)),M.geometry.computeBoundingSphere(),M.geometry.computeBoundingBox(),M.position.set(0,0,0),M.quaternion.identity(),M.scale.setScalar(1)},bt=M=>{let S=M.clone();S.name=M.name.replace("_l","_r");let L=S.geometry=M.geometry.clone(),P=L.attributes.position,O=L.attributes.normal,W=L.index.array;for(let J=0;J<P.count;J++)P.setX(J,-P.getX(J)),O.setX(J,-O.getX(J));for(let J=0;J<W.length;J+=3){let xt=W[J];W[J]=W[J+1],W[J+1]=xt}return L.computeBoundingSphere(),L.computeBoundingBox(),S},ht=(M,S)=>{let L=M.attributes.position,P=M.index.array,O=[];for(let J=0;J<P.length;J+=3)(L.getZ(P[J])+L.getZ(P[J+1])+L.getZ(P[J+2]))*S>=0&&O.push(P[J],P[J+1],P[J+2]);let W=new de;for(let J in M.attributes)W.setAttribute(J,M.attributes[J]);return W.setIndex(O),W.computeBoundingSphere(),W},Zt=(M,S,L)=>{if(S.t0=(S.t0||0)+L,M.it===an.bell){let O=S.wob*.02*xe(S.t0*95);_(null),m(0,.3),x.visible=!0,x.scale.set(1+O+(6-S.c)*.006,1-(6-S.c)*.004,1-O),x.position.set(0,se+.002,0),x.rotation.set(0,0,S.wob*.03*xe(S.t0*30));return}D.rods.forEach((O,W)=>{let J=W===S.k?S.c:W<S.k?S.n[W][1]*2:S.n[W][0]*2,xt=.215-J*.0085,Mt=W===S.k?S.wob:0;O.scale.set(1.5,xt,1.5),W===S.k&&!S.end?(O.position.set(xt/2-Pe,se+.007+Mt*.0016*Mr(xe(S.t0*90)),.018),O.rotation.set(0,0,ye/2)):(O.scale.set(1.2,xt,1.2),O.position.set((W-1)*.09-Pe,se+.232,-.052),O.rotation.set(0,0,(S.end&&S.mel===W+1?.09:.012)*xe(S.t0*14+W)))})},qt=(M,S,L)=>{x.visible=!0,_(S.b),m(M.I.temp()),x.scale.setScalar(1),x.rotation.set(0,0,0),x.rotation.order="ZYX",x.rotation.set(0,-S.a+ye,ye/2,"ZYX"),x.position.set(.055,se+.062,0),t.hotL&&t.hotL.position.set(0,se+.2,.05)};Object.assign(c,{far(){return this.q||(this.q=t.glb("yard").then(M=>{t.sets.yard=M}).catch(M=>{throw this.q=null,M}))},async load(){return this.p?this.p:this.p=(async()=>{let[M,S,L]=await Promise.all([t.glb("props"),t.glb("folk"),t.glb("ups")]);for(let P of[M,S])for(let O in P)Tt(P[O]);for(let P in M)ft[P]=M[P].geometry;for(let P in r)for(let O of r[P])O.geometry=ft[P];u.geometry=ft.blade,Ot=ht(ft.cloth,1),rt=ht(ft.cloth,-1);for(let P in ll){S[`${P}_r`]=bt(S[`${P}_l`]);let O=new be,W=ll[P]/1.6,J={g:O};for(let[xt,Mt,Kt]of[["b",0,0],["h",0,1.275],["l",-.15,1.155],["r",.15,1.155]]){let Lt=S[`${P}_${xt}`];Lt.position.set(Mt*W*rb[P],Kt*W,0),O.add(Lt),J[xt]=Lt}O.visible=!1,s.add(O),Nt[P]=J}this.up=L;for(let P in L)L[P].visible=!1,n.add(L[P]);this.gear(i.up)})().catch(M=>{throw this.p=null,M})},gear(M){let S=this.up;if(S)for(let L in S)S[L].visible=!!M[L]},off(){kt(),Z=null,D=null,St.length=0,X.visible=!1,e.mesh.rotation.x=0,e.root.rotation.order="XYZ",t.right.rotation.set(0,0,0),this.cam="title"},guest(M){Q=ll[M]?M:"man"},start(M){kt(),Z=et[M],St.length=0,D={i:0,t:0,T:9,k:0,off:0,done:0},pt=0,t.yard(t.place),t.bar.root.visible=!0,e.bent=!0,e.anchor=-1,e.sy=e.sz=0;let S=i.I;S.h.fill(.03),S.wet=0,e.guide("off"),e.sync(),e.mesh.position.set(0,0,0),Z.set(D),mt(...Z.who),this.head=[Pe+Z.who[0],ll[Q]+.1,Z.who[1]];let[L,P,O,W]=Z.cam;this.cam=[[Pe+L[0],L[1],L[2]],[Pe+P[0],P[1],P[2]],O,W],this.n=Z.n,t.contact&&(t.contact.visible=!1),Z.move(D,0,1/60),i.play("step",.5)},view(M){kt(),e.mesh.rotation.x=0,M==="tune"?(D={rods:[]},i.it!==an.bell&&(nt("rack",-Pe,se,-.052),D.rods=[0,1,2].map(()=>nt("rod"))),i.P.view=Zt):M==="bell"&&(D={},i.P.view=qt)},tap(){!Z||D.done||D.t>0&&D.t<.5||D.i>=Z.n||(D.i++,D.t=1e-4,D.hit=0,i.note(""),(D.i>1||Z.n<3)&&i.play("swish",.35))},update(M){Z&&(D.i===0&&(D.w=(D.w||0)+M,i.note("test",D.w<1)),D.t>0&&(D.t+=M,!D.hit&&D.t>=ku&&(D.hit=1,Z.hit(D,D.i-1),pt=he(pt,D.i===Z.n?2.4:.55),i.ui?.count?.(D.i,Z.n)),D.t>.72&&D.i<Z.n&&(D.t=0)),D.i===Z.n&&D.hit&&(D.done+=M,D.done>1.15&&!D.fin&&(D.fin=1,i.finish())))},idle(M){let S=i.mate,L=i.duo&&i.state!=="title"&&["ham","bend","fold","bell"].includes(i.step)&&i.state!=="result";if(X.visible=L,L){let P=i.hm.x,O=i.hm.y;X.position.set(S.t>0?S.at.x??P:P+.05,se+.012,-.004-.02*S.a),i.step==="bend"&&(X.position.y=O),i.step==="bell"&&(X.position.y=se+.12),X.rotation.y=2.35,at.quaternion.setFromAxisAngle($,.12+S.a*.75)}Z&&(D.T+=M,D.fin&&D.t<.73&&(D.t+=M),re(M),Z.move(D,sb(D.t),M),A.visible&&E(Z.ax||[-1,0,0],Z.fa||[.45,-.5,.75]),Ct(M,i.time))},anvilAt(M){if(M.step==="bell")return[0,se+.125,0];if(M.it===an.bell)return[M.aim.side<0?-.047:.047,se+.09,0];let S=.215-M.P.c*.0085;return[M.aim.side<0?-.02:S/2-.008,se+.014,.018]}});for(let M of ob)ut(M);for(let M=0;M<3;M++)ut("rod");return kt(),c}var cl={},Le=i=>(i*1e3).toFixed(1);function Pp(i){if(cl[i])return cl[i];if(i==="bell")return cl[i]={box:"0 0 100 100",d:"M46 8h8v7h-8zM50 15c16 0 21 14 22 34 1 14 5 21 11 26v8H17v-8c6-5 10-12 11-26 1-20 6-34 22-34zM44 86h12v6H44z"};let t=an[i],e=new ii(t.sp),n=t.sp.edge,s=0,r=0,o=0,a=[],l=[],c=(v,_)=>(h[0]=Math.min(h[0],v),h[1]=Math.min(h[1],_),h[2]=Math.max(h[2],v),h[3]=Math.max(h[3],_),Le(v)+" "+Le(-_)),h=[9,9,-9,-9],u=[],f=t.sp.bend,d=n||!f;e.u.set(e.ut),e.v.set(e.vt);for(let v=0;v<60;v++){let _=e.t(v),y=e.w(v),R=e.d(v),w=Math.max(d?y:_,.007)/2;f&&(s+=e.kt[v]),u.push([r,o,s,w]),r+=Math.cos(s)*R,o+=Math.sin(s)*R}for(let[v,_,y,R]of u){let w=Math.sin(y)*R,C=Math.cos(y)*R;a.push(c(v-w,_+C)),l.unshift(c(v+w,_-C))}let g="M"+a.join("L")+"L"+l.join("L")+"Z";for(let[v,_,y]of t.marks||[]){let R=u[Math.min(59,v*60|0)],w=R[0]-Math.sin(R[2])*_*R[3],C=-(R[1]+Math.cos(R[2])*_*R[3]);d&&(g+=`M${Le(w-y)} ${Le(C)}a${Le(y)} ${Le(y)} 0 1 0 ${Le(2*y)} 0a${Le(y)} ${Le(y)} 0 1 0 ${Le(-2*y)} 0`)}if(t.handle&&!t.marks){let[v,_,,y]=u[0],R=.1;g+=`M${Le(v+.03)} ${Le(-(_+y*1.5))}L${Le(v-R)} ${Le(-(_+y*1.9))}L${Le(v-R)} ${Le(-(_-y*1.9))}L${Le(v+.03)} ${Le(-(_-y*1.5))}Z`,c(v-R,_-y*2)}let x=.012,p=h[2]-h[0]+2*x,m=h[3]-h[1]+2*x;return cl[i]={box:`${Le(h[0]-x)} ${Le(-h[3]-x)} ${Le(p)} ${Le(m)}`,d:g}}var Hn=(i,t={})=>i.replace(/\{(\w+)\}/g,(e,n)=>t[n]),hl=i=>Hn(it.won,{n:i.toLocaleString("en-US")}),_t=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Re=(i,t,e,n)=>{let s=_t("button",i,t);return s.dataset.id=e,s.onclick=r=>{r.detail&&s.blur(),n?.(r)},s},zu=i=>{let t=_t("span","stars");t.setAttribute("role","img"),t.setAttribute("aria-label",Hn(it.stars,{n:i}));for(let e=0;e<3;e++)t.append(_t("i",e<i?"on":""));return t},ul=i=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg"),e=document.createElementNS("http://www.w3.org/2000/svg","path"),n=Pp(i);return t.setAttribute("viewBox",n.box),t.setAttribute("class","pic"),t.setAttribute("aria-hidden","true"),e.setAttribute("d",n.d),e.setAttribute("fill-rule","evenodd"),t.append(e),t},ab=["smithy","market","ruin"],fl=i=>Math.max(0,Math.min(100,i/1.2*100)),dl=class{constructor(t){this.root=t;let e=(a,l=t,c="div")=>{let h=_t(c,a);return l.append(h),h};this.pops=e("pops"),this.hud=e("hud hide");let n=e("top",this.hud),s=e("left",n);this.nameE=e("",s,"b"),this.stepE=e("nails",s);let r=e("incense",n);r.setAttribute("role","img"),r.setAttribute("aria-label",it.time),this.incE=e("",r,"i"),this.inc=r,this.pauseB=Re("chip","","pause",()=>this.onpause?.()),this.pauseB.setAttribute("aria-label",it.pause),this.pauseB.append(_t("i")),n.append(this.pauseB),this.met=e("meter",this.hud),this.band=e("band",this.met),this.need=e("needle",this.met),this.cv=e("strip",this.met,"canvas"),this.cv.width=60,this.cv.height=1,this.dialE=e("dial",this.met,"b"),this.low=e("lowbar",this.hud),this.noteE=e("note hide",this.low);let o=e("prog",this.low);this.prog=o,this.progE=e("",o,"i"),this.actE=e("acts",this.low),this.B=new Map,this.toastE=e("toast"),this.toastE.setAttribute("role","status"),this.layer=e(""),e("").id="tiny",document.getElementById("tiny").textContent=it.tiny}play(t){this.hud.classList.toggle("hide",!t),t||(this.note(""),this.acts([]),this.pops.replaceChildren(),this.toastE.className="toast")}order(t,e,n){this.nameE.textContent=t,this.steps=e,this.stepE.replaceChildren(...e.map(()=>_t("i"))),this.step(n)}step(t,e){if(!this.steps)return;[...this.stepE.children].forEach((s,r)=>{s.className=r<t?"done":r===t?"now":""});let n=this.stepT;n||(n=this.stepT=_t("span")),n.textContent=it.steps[e?"heat":this.steps[t]]||"",this.stepE.append(n)}time(t){let e=Math.round(t*200);e!==this.tk&&(this.tk=e,this.incE.style.transform=`scaleX(${e/200})`,this.inc.classList.toggle("low",t<.18))}acts(t){let e=new Set;for(let n of t){e.add(n.id);let s=this.B.get(n.id);s||(s=Re("plate "+n.id,"","act-"+n.id,null),s.onpointerdown=a=>{a.stopPropagation()},s.onclick=a=>{a.detail&&s.blur(),this.onact?.(n.id)},this.actE.append(s),this.B.set(n.id,s));let r=it.acts[n.label],o=r+!!n.hot+!!n.off;s.key!==o&&(s.key=o,s.textContent=r,s.classList.toggle("hot",!!n.hot&&!n.off),s.disabled=!!n.off),s.hidden=!1}for(let[n,s]of this.B)e.has(n)||(s.hidden=!0)}meter(t,e){let n=this.met,s=t?.k||"";if(this.mk!==s&&(this.mk=s,n.className="meter "+(s||"hide")),!t){this.prog.classList.add("hide");return}if(s==="heat"){this.need.style.left=fl(t.v)+"%",this.set(this.band,t.band);let o=t.dial?`${Math.max(0,t.dial.v*t.dial.n).toFixed(1)} / ${t.dial.n}`:"";this.dk!==o&&(this.dk=o,this.dialE.textContent=o,this.dialE.hidden=!o)}else this.dk&&(this.dk="",this.dialE.hidden=!0),s==="pitch"?(this.need.style.left=5+t.v*90+"%",this.set(this.band,null,5+t.t*90)):this.strip(t);let r=e==null?-1:Math.round(e*100);r!==this.pv&&(this.pv=r,this.prog.classList.toggle("hide",r<0),this.progE.style.transform=`scaleX(${Math.max(0,r)/100})`)}set(t,e,n){let s=e?`left:${fl(e[0])}%;width:${fl(e[1])-fl(e[0])}%`:`left:calc(${n}% - 9px);width:18px`;t.sk!==s&&(t.sk=s,t.style.cssText=s)}strip({a:t,h:e,r:n,s}){let r=this.cx||(this.cx=this.cv.getContext("2d")),o=this.im||(this.im=r.createImageData(60,1)),a=o.data;for(let l=0;l<60;l++){let c=n[0]+(n[1]-n[0])*l/60,h=Math.min(t.length-1,c*t.length|0),u=t[h],f=Math.min(1,e[h]*1.6);a[l*4]=40+u*190+f*60,a[l*4+1]=38+u*192-f*90,a[l*4+2]=40+u*200-f*40,a[l*4+3]=255}r.putImageData(o,0,0),this.need.style.left=Math.max(0,Math.min(1,(s-n[0])/(n[1]-n[0])))*100+"%"}toast(t,e="",n=""){this.toastE.replaceChildren(_t("b","",t),...e?[_t("small","",e)]:[]),this.toastE.className="toast",this.toastE.offsetWidth,this.toastE.className="toast on "+n}note(t){this.nk!==t&&(this.nk=t,this.noteE.classList.toggle("hide",!t),t&&(this.noteE.textContent=t))}pop(t,e,n){for(let l of[...this.pops.children])l.textContent===t&&l.remove();let s=_t("div","pop "+n,t),r=Math.max(80,Math.min(innerWidth-80,e.x)),o=this.toastE.getBoundingClientRect(),a=Math.max(o.bottom+58,e.y-28);for(let l=0;l<5;l++){let c=[...this.pops.children].find(h=>Math.abs(h.py-a)<28);if(!c)break;a=c.py+30}for(s.py=a,s.style.cssText=`left:${r}px;top:${a}px`,this.pops.append(s),s.onanimationend=()=>s.remove();this.pops.children.length>3;)this.pops.firstChild.remove()}modal(t,e="modal"){if(this.layer.replaceChildren(),this.root.classList.toggle("modal-on",!!t),t){let n=_t("div",e);n.append(t),this.layer.append(n)}}loading(t){this.modal(_t("div","",t),"load")}title(t){let e=_t("div","titlebox"),n=_t("div","sign"),s=_t("div","low"),r=t.save,o=r.job||r.part;if(n.append(_t("h1","",it.title),_t("p","",it.tagline)),o){let c=_t("div","meta");c.append(_t("span","",t.rank),_t("span","",hl(r.money))),s.append(c)}let a=o?r.job>=fn?r.part?.k==="daily"&&r.part.d===kn()?it.cont:r.daily===kn()?it.dailyDone:it.dailyBtn:r.part?.k===String(r.job)?it.cont:Hn(it.startJob,{n:r.job+1}):it.startNew,l=Re("big",a,"start",t.start);if(l.dataset.poglCard="start",s.append(l),o){let c=_t("div","two");c.append(Re("big sub",it.pick,"jobs",()=>this.jobs(t)),Re("big sub",it.book,"book",()=>this.book(t))),s.append(c)}else s.append(_t("p","keys",matchMedia("(pointer:coarse)").matches?it.keysTitle:it.keys));e.append(n,s),this.modal(e,"tw")}ask(t,e,n,s,r){let o=_t("div","sheet");o.append(_t("p","body",t),Re("big",n,"no",r),Re("big sub",e,"yes",s)),this.modal(o)}jobs(t){let e=_t("div","sheet"),n=t.save;e.append(_t("h2","",it.pick)),n.job>=fn&&e.append(Re("big",n.daily===kn()?it.dailyDone:it.dailyBtn,"daily",()=>t.go("daily"))),it.places.forEach((s,r)=>{e.append(_t("h3","",s));let o=_t("div","list");As.forEach((a,l)=>{if(a.at!==ab[r])return;let c=Re("",null,"j"+l,()=>t.go(l));c.append(ul(a.it),_t("b","",it.items[a.it])),c.disabled=l>n.job,n.stars[l]&&c.append(zu(n.stars[l])),o.append(c)}),e.append(o)}),e.append(Re("big sub",it.restart,"restart",()=>this.ask(it.restartAsk,it.yes,it.no,t.restart,()=>this.jobs(t))),Re("big stay",it.close,"ok",()=>this.title(t))),this.modal(e)}book(t){let e=_t("div","sheet"),n=t.save.met;e.append(_t("h2","",it.book),_t("p","dim",Hn(it.bookSub,{n:Du.filter(r=>n[r]).length})));let s=_t("div","book");for(let r of Du){let o=n[r]||0,a=_t("div",o?"on":"");a.append(ul(r)),o?a.append(_t("b","",it.items[r]),zu(o),_t("p","",it.memo[r])):a.append(_t("p","",it.notFound)),s.append(a)}e.append(s,Re("big stay",it.close,"ok",()=>this.title(t))),this.modal(e)}brief(t,e,n){return new Promise(s=>{let r=_t("div","sheet brief"),o=_t("div","head"),a=_t("div");a.append(_t("p","small",t),_t("h2","",e.name));let l=_t("div","pics");for(let c of[].concat(n))l.append(ul(c));o.append(a,l),r.append(o,...e.say?[_t("p","body",e.say),_t("p","by",e.by)]:[],_t("p","rule",e.rule),Re("big",it.go,"ok",()=>{this.modal(null),s()})),this.modal(r,"modal low")})}paused(t){let e=_t("div","sheet"),n=()=>Hn("{a}: {b}",{a:it.sound,b:t.muted?it.off:it.on}),s=Re("big sub",n(),"mute",()=>{t.muted=t.mute(),s.textContent=n()});e.append(_t("h2","",it.pause),...it.help.map(r=>_t("p","",r)),...matchMedia("(pointer:coarse)").matches?[]:[_t("p","dim",it.keysPlay)],Re("big",it.resume,"resume",t.resume),s,Re("big sub",it.again,"again",t.again),Re("big sub",it.quit,"quit",t.quit)),this.modal(e)}failed(t){return new Promise(e=>{let n=_t("div","sheet"),s=r=>()=>{this.modal(null),e(r)};n.append(_t("h2","",it.res.late),_t("p","body",Hn(it.res.lateSub,{a:t.name})),Re("big",it.retry,"again",s("again")),Re("big sub",it.home,"home",s("home"))),this.modal(n,"modal low")})}result(t){return new Promise(e=>{let n=()=>{let s=_t("div","sheet res"),r=_t("div","rows"),o=_t("div","head"),a=_t("div"),l=it.res;a.append(_t("h2","",t.name),zu(t.stars)),o.append(a,ul(t.it)),s.append(o,_t("p","body",t.say));for(let[g,x]of t.rows){let p=_t("div"),m=_t("i"),v=_t("em");v.style.width=Math.round(x*100)+"%",v.className=x>=.9?"hi":"",m.append(v),p.append(_t("span","",g),m,_t("span","n",String(Math.round(x*100)))),r.append(p)}s.append(r,_t("p","pay",`${it.res.pay} ${hl(t.base)} · ${it.res.tip} ${hl(t.tip)}`)),t.stars<3&&s.append(_t("p","dim",t.stars<2?l.next2:l.next3)),t.promo&&s.append(_t("p","promo",Hn(l.promo,{r:t.promo}))),t.last&&s.append(_t("p","promo",l.end));let c=this.layer.firstChild?.firstChild?.scrollTop||0,h=_t("div","ups"),u=_t("h3","",it.shop);u.append(_t("span","",hl(t.save.money))),h.append(u);for(let g of Object.keys(ri).sort((x,p)=>t.save.up[x]-t.save.up[p])){let x=t.save.up[g],p=t.save.money>=ri[g],m=_t("div","up"+(x?" own":"")),v=_t("div");v.append(_t("b","",it.ups[g][0]),_t("span","",it.ups[g][1]));let _=Re("",x?it.owned:Hn(p?it.buy:it.need,{n:(p?ri[g]:ri[g]-t.save.money).toLocaleString("en-US")}),"up-"+g,()=>{t.buy(g),n()});_.disabled=!!x||!p,m.append(v,_),h.append(m)}s.append(h);let f=_t("div","stay trio"),d=g=>()=>{this.modal(null),e(g)};f.append(Re("big",t.save.job>=fn?it.dailyBtn:it.next,"next",d("next")),Re("big sub",it.againShort,"again",d("again")),Re("big sub",it.home,"home",d("home"))),s.append(f),this.modal(s,"modal low"),s.scrollTop=c};n()})}};var{PI:wr,min:We,max:gn,exp:ml,abs:is,round:Er,floor:Hu}=Math,Ar=(i,t,e,n)=>i+(t-i)*(1-ml(-e*n)),bo=(...i)=>new N(...i),lb=["heat","ham","bend","punch","fold","quench","grind"],Vu=new Ka,Jn=bo(),Lp=new Ue,pl=new Ue,cb=bo(0,0,1),Np=bo(0,1,0),Dp=new sn,gl=class{constructor(t){tf(this,"wr",0);Object.assign(this,t),this.items=an,this.state="load",this.time=0,this.hold={on:!1,t:0,nx:.5,ny:.5},this.aim={x:0,y:0,z:0,b:null,side:1},this.hm={mode:"idle",t:0,a:.5,p:0,x:0,y:1,z:0,vis:0},this.shake=0,this.jump=0,this.edge=0,this.combo=0,this.P={},this.keys=!1,this.keyX=0,this.cam={p:bo(...vr.title[0]),t:bo(...vr.title[1]),w:vr.title[2],f:vr.title[3],k:4},this.mate={t:0,last:9,at:0,a:0},this.freeze=0;let e=(s,r)=>new rn({color:s,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,toneMapped:!1,side:Ie});this.ringM=new $t(new ho(.0085,.0105,28).rotateX(-wr/2),e("#fff",.75));let n=new oo([new dt(0,0),new dt(.008,.013),new dt(-.008,.013)]);this.tri=new $t(new Ha(n),e("#ffe08a",.95)),this.spot=new $t(new ho(.004,.0062,20).rotateX(-wr/2),e("#fff6dc",.95));for(let s of[this.ringM,this.tri,this.spot])s.renderOrder=20,s.frustumCulled=!1,this.W.scene.add(s),s.visible=!1;this.props=Ip(this)}get up(){return this.save.up}get save(){return this.store.data}play(t,e){this.audio.play(t,e)}loop(t,e){this.audio.loop(t,e)}stop(t){this.audio.stop(t)}stage(t){return this.W.stage(t==="daily"?il(kn()).at:As[We(fn-1,t)].at)}gear(){let t=this.up;this.gain=t.ham3?1.42:t.ham2?1.2:1,this.sig=(t.ham3?1.08:1)*(t.anvil?1.12:1),this.cold=(t.tongs?.8:1)*(t.hood?.86:1),this.duo=!!(this.it?.duo||t.helper),this.W.hammer(t.ham3?2:t.ham2?1:0),this.props.gear(t)}title(){this.leave(),this.state="title",this.k=null,this.it=an.sickle,this.ui.play(!1),this.demo();let t=this.save;this.gear(),this.ui.title({save:t,rank:this.store.rank(),start:()=>this.begin(t.job<fn?t.job:"daily"),go:e=>this.begin(e),restart:()=>{this.store.reset(),this.stage(0).then(()=>this.title())},daily:il(kn())})}demo(){this.I=new ii({...this.it.sp,hot:[.2,1]}),this.I.h.fill(1);for(let t=0;t<14;t++)this.I.h[t]=.25+t*.05;this.W.bar.set(this.I),this.step="ham",this.P={edge:!1},this.dt=.6}async begin(t){if(this.busy)return;this.busy=!0,this.audio.play("tap",.6);let e=this.save,n=t==="daily"?il(kn()):As[t];this.leave(),this.store.shade(!0),this.ui.modal(null);try{await Promise.all([this.stage(t),this.props.load()])}catch(o){console.warn(o),this.busy=!1,this.store.shade(!1),this.title(),this.ui.toast(it.failed);return}this.props.far().catch(()=>{}),this.k=t,this.J=n,this.list=n.pre?[n.pre,n.it]:[n.it],this.n=0,this.rs=[],this.store.submit();let s=e.part;if(s&&(s.k!==String(t)||t==="daily"&&s.d!==kn())&&(s=null),s&&(this.n=We(s.n,this.list.length-1),this.rs=s.R.slice(0,this.n),this.rs.length<this.n&&(this.n=0,this.rs=[],s=null)),this.id=this.list[this.n],this.it=an[this.id],this.gear(),this.I=new ii(this.it.sp),this.sub=0,this.sc={},this.left=this.total=n.time,this.state="brief",this.back=null,this.best=0,this.play1=0,s)try{this.I.load(s.I),this.I.wet=s.w?1:0,this.I.hard=s.w?1:0,this.sub=We(s.i,this.it.steps.length-1),this.left=gn(20,We(n.time,s.t)),this.sc=s.s,this.I.shapeB=s.B}catch{this.I=new ii(this.it.sp),this.sub=0,this.sc={},this.left=n.time}this.W.bar.set(this.I),this.shown={},this.props.guest(n.who),this.enter(this.it.steps[this.sub]),this.camNow(),this.store.shade(!1),this.busy=!1;let r=it.jobs[t]||it.dailyJob;s?this.ui.toast(it.contToast):await this.ui.brief(t==="daily"?it.dailySub:Hn(it.jobNo,{n:t+1})+" · "+it.places[["smithy","market","ruin"].indexOf(n.at)],{name:t==="daily"?Hn(it.dailyName,{a:it.items[n.it]}):it.items[n.it],say:r[0],by:r[1],rule:n.pre?Hn(it.pair,{a:it.items[n.pre],b:it.items[n.it]}):r[2]},this.list),this.ui.play(!0),this.label(),this.state="play",this.store.stage("playing"),this.play("tongs",.5),this.loop("fire",.35),this.write()}label(){this.ui.order(it.items[this.id]+(this.list.length>1?` ${this.n+1}/${this.list.length}`:""),this.it.steps,this.sub)}async more(){this.state="brief",this.leave(),this.n++,this.id=this.list[this.n],this.it=an[this.id],this.gear(),this.I=new ii(this.it.sp),this.sub=0,this.sc={},this.W.bar.set(this.I),this.enter(this.it.steps[0]),this.camNow(),this.write(),this.ui.play(!1);let t=it.jobs[this.k]||it.dailyJob;await this.ui.brief(it.nextItem,{name:it.items[this.id],say:"",by:"",rule:t[2]},[this.id]),this.state==="brief"&&(this.ui.play(!0),this.label(),this.state="play",this.play("tongs",.5),this.loop("fire",.35),this.write())}write(){this.state!=="play"&&this.state!=="brief"||this.step!=="test"&&(this.save.part={k:String(this.k),n:this.n,R:this.rs,d:kn(),i:this.sub,t:Er(this.left),s:this.sc,I:this.I.save(),w:this.I.hard?1:0,B:this.I.shapeB||0},this.store.write())}leave(){this.step&&Be[this.step]?.leave?.(this),this.stop("grindl"),this.stop("fire");let t=this.W;t.blow=0,t.spin=0,t.boil=0,t.punch.visible=t.wrench.visible=!1,t.bar.root.visible=!0,this.W.bar.guide("off"),this.mark(),this.props.off(),this.hold.on=!1,this.hm.mode="idle",this.back=null,this.W.look?.(this.W.place),this.W.dim=1}async toYard(){if(this.W.sets.yard)return this.props.start(this.id);let t=this.I,e=this.store;for(e.shade(!0);!this.W.sets.yard;)try{await this.props.far()}catch{await new Promise(n=>setTimeout(n,1500))}this.busy||e.shade(!1),this.state!=="title"&&this.I===t&&this.step==="test"&&this.props.start(this.id)}enter(t,e){if(this.step=t,this.W.bar.guide?.("off"),this.mark(),this.W.punch.visible=this.W.wrench.visible=!1,this.P=e||{},this.hold.on=!1,this.hm.mode="idle",this.hm.again=!1,t==="test"){this.ui.step?.(this.sub),this.toYard();return}this.props.view(t),Be[t].enter(this),this.ui.step?.(this.sub,this.back)}next(){Be[this.step]?.leave?.(this),this.sub++;let t=this.it.steps[this.sub];t==="heat"&&this.I.temp()>.84&&(this.sub++,t=this.it.steps[this.sub]),this.play("step",.5),this.ui.toast(it.steps[t],"","step"),this.enter(t),this.write()}reheat(){if(this.step==="heat"||this.hm.mode==="down")return;let t={k:this.step,P:this.P};Be[this.step].leave?.(this),this.back=t,this.play("tongs",.5),this.enter("heat"),this.reh=(this.reh||0)+1}took(){if(this.P.out=0,this.back){let t=this.back;this.back=null,this.enter(t.k,t.P),this.write()}else this.next()}grade(t,e){var n;((n=this.sc)[t]||(n[t]=[])).push(Er(Yt(e)*100))}lay(){}force(){return .5+.5*We(1,this.hold.t/.42)}near(t){let e=this.W.bar.x,n=0,s=9;for(let r=0;r<60;r++){let o=is(e[r]-t);o<s&&(s=o,n=r)}return n}mark(t,e,n,s=!0){let r=this.spot;r.visible=t!=null,r.visible&&(r.position.set(t,e+.001,n),r.scale.setScalar(s?1+.18*Math.sin(this.time*7):.8)),t==null&&(this.tri.visible=!1,this.ringM.visible=!1)}markBar(t,e){let n=this.tri,s=this.W.bar;n.visible=t!=null&&this.state!=="title",n.visible&&(Jn.set(s.x[t],s.y[t],0),s.root.localToWorld(Jn),n.position.copy(Jn),n.position.y+=(e?.05:.034)+.006*is(Math.sin(this.time*4.5)),n.quaternion.copy(this.camera.quaternion))}beatHit(){if(!this.duo)return 1;let t=this.mate.last,e=t>.12&&t<.62;return e&&(this.sc.beatN=We(999,(this.sc.beatN||0)+1),this.beatShow=1),this.mate.t=.4,this.mate.at={x:this.aim.x,s:this.P.s},e?1.35:1}hitDone(t,e){t.hot<.44?(this.combo=0,this.play("crack",.4),this.pop("coldHit","bad")):this.beatShow?(this.combo++,this.pop("beat","perfect")):e?(this.combo++,this.combo%3===1&&this.pop("solid","perfect")):this.combo=0,this.beatShow=0,this.play1++,this.state==="play"&&++this.wr%6===0&&this.write()}pop(t,e){if(this.state!=="play")return;let n=it.pops[t];Jn.set(this.aim.x,.83,0);let s=null;this.step==="ham"||this.step==="punch"||this.step==="fold"||this.step==="bell"?s=this.screen(Jn):s={x:innerWidth/2,y:innerHeight*.36},this.ui.pop(n,s,e)}toast(t){this.ui.toast(it.pops[t],"","bad")}note(t,e){if(this.state!=="play")return;let n=this.save.learn;e&&t&&(n[t]||0)>=2&&(t=""),t&&(this.shown[t]=1);let s=t?it.notes[t]:"";this.ui.note(s?this.touch?s:it.keyNotes[t]||s:"")}screen(t){return t.project(this.camera),{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight}}look(t,e){let n=this.hold,s=this.aim;n.nx=t/innerWidth,n.ny=e/innerHeight,Vu.setFromCamera({x:n.nx*2-1,y:1-n.ny*2},this.camera);let r=Vu.ray.origin,o=Vu.ray.direction,a=this.step;if(a==="bend"){let l=(Ti.x-r.x)/o.x;s.wz=r.z+o.z*l}else if(a==="tune"||a==="bell"){let l=-r.z/o.z;s.px=r.x+o.x*l,s.side=s.px<0?-1:1}else{let l=(se+.012-r.y)/o.y;s.x=r.x+o.x*l,s.z=r.z+o.z*l}}tap(t,e){if(this.state!=="title"&&this.state==="play"){if(this.keys=!1,this.look(t,e),this.hold.on=!0,this.hold.t=0,this.hold.x=t,this.step==="test")return this.props.tap();this.step==="bend"&&is(this.aim.wz)<.5&&(this.aim.b=-this.aim.wz,this.P.moved=!0,is(this.aim.b)<.014&&(this.aim.b=null)),Be[this.step].down?.(this)}}drag(t,e){if(!(this.state!=="play"||this.step==="test")&&(this.hold.on||!this.touch)){this.keys=!1;let n=this.aim.b;this.look(t,e),this.hold.on||(this.aim.b=n)}}lift(){this.hold.on&&(this.state==="play"&&this.step!=="test"&&Be[this.step].up?.(this),this.hold.on=!1)}key(t,e){if(this.state!=="play")return!1;let n=t==="ArrowLeft"||t==="KeyA"?-1:t==="ArrowRight"||t==="KeyD"?1:0;if(n)return e?(this.keys=!0,this.keyX=n,this.aim.side=n,(this.step==="ham"||this.step==="fold")&&(this.aim.z=0,this.aim.x=Yt(this.aim.x,this.W.bar.root.position.x,this.W.bar.root.position.x+this.W.bar.len))):this.keyX===n&&(this.keyX=0),!0;if(t==="Space"){if(e){if(this.hold.on)return!0;this.keys=!0,this.step==="tune"&&(this.aim.px=0),this.aim.z=0,this.hold.on=!0,this.hold.t=0,this.step==="test"?this.props.tap():Be[this.step].down?.(this)}else this.lift();return!0}return e?t==="Enter"?(this.act("main"),!0):t==="KeyF"?(this.act("turn"),!0):t==="KeyR"?(this.act("fire"),!0):t==="Escape"||t==="KeyP"?(this.pause(),!0):!1:!1}act(t){this.state!=="play"||this.step==="test"||!Be[this.step].acts(this).find(n=>n.id===t&&!n.off)||(t==="fire"?this.reheat():Be[this.step].act(this,t))}pause(){this.state==="play"&&(this.state="pause",this.hold.on=!1,this.hm.mode="idle",this.keyX=0,this.write(),this.stop("grindl"),this.P.snd=null,this.ui.paused({muted:this.audio.muted,mute:()=>this.audio.mute(),resume:()=>{this.ui.modal(null),this.state="play"},again:()=>{this.save.part=null,this.state="x",this.begin(this.k)},quit:()=>{this.store.write(),this.title()}}))}score(){let t=this.sc,e=h=>Array.isArray(h)&&h.length?h.reduce((u,f)=>u+f,0)/h.length/100:null,n=this.I,s=this.it===an.bell?Yt(n.shapeB||0):Yt((n.shape()-.5)/.47),r=["acc","quench","grind","tune"].map(h=>e(t[h])).filter(h=>h!=null),o=r.length?r.reduce((h,u)=>h+u,0)/r.length:null,a=e(t.heat)??.8,l=1-Yt(n.crack*.7+n.burn*.6),c=Yt((o==null?.72*s+.28*a:.46*s+.16*a+.38*o)*l);return{v:c,sh:s,h:a,f:o,mar:l,stars:Up(c)}}sum(){let t=n=>{let s=this.rs.map(r=>r[n]).filter(r=>r!=null);return s.length?s.reduce((r,o)=>r+o,0)/s.length:null},e=t(0);return{v:e,sh:t(1),h:t(2),f:t(3),mar:t(4),stars:Up(e)}}async finish(t){this.state="result",this.ui.play(!1),this.stop("fire");let e=this.save,n=this.J,s=this.k,r=e.job,o=this.score();if(t)return this.play("late",.6),e.part=this.n?{k:String(s),n:this.n,R:this.rs,d:kn(),i:0,t:Er(n.time*.75),s:{},I:new ii(this.it.sp).save(),w:0,B:0}:null,this.store.write(),await this.ui.failed({name:it.items[this.id]})==="again"?this.begin(s):this.title();if(e.met[this.id]=gn(e.met[this.id]||0,o.stars),this.rs.push([o.v,o.sh,o.h,o.f,o.mar].map(d=>d==null?null:Er(d*1e3)/1e3)),this.n<this.list.length-1)return this.play("fan",.5),this.more();o=this.sum();let a=Er(n.pay*(.45+.55*o.v)/5)*5,l=Er(n.pay*.35*Yt(this.left/n.time)/5)*5,c=a+l;e.money+=c,e.best=gn(e.best,c),e.part=null;for(let d in this.shown)e.learn[d]=We(9,(e.learn[d]||0)+1);let h=null;s==="daily"?e.daily=kn():(e.stars[s]=gn(e.stars[s],o.stars),s===e.job&&e.job++,vo(e.job)>vo(r)&&(h=this.store.rank())),this.store.write(),this.store.earned(c),this.store.submit(),this.play(o.stars===3?"fan3":"fan",.7),this.play("coin",.5);let u=it.jobs[s]||it.dailyJob,f=await this.ui.result({name:it.items[n.it],it:n.it,stars:o.stars,say:o.stars===3?u[3]:o.stars===2?it.res.two:it.res.one,rows:[[it.res.shape,o.sh],[it.res.heat,o.h],...o.f!=null?[[it.res.fin,o.f]]:[],...o.mar<.985?[[it.res.mark,o.mar]]:[]],base:a,tip:l,pay:c,promo:h,last:s===fn-1,save:e,buy:d=>{e.up[d]||e.money<ri[d]||(e.money-=ri[d],e.up[d]=1,this.play("buy",.8),this.store.write(),this.gear())}});f==="next"?this.begin(e.job<fn?s==="daily"?e.job:We(e.job,s+1):"daily"):f==="again"?this.begin(s):this.title()}update(t){t=We(t,.05),this.acc=(this.acc||0)+t;let e=0;for(;this.acc>=1/60-1e-6&&e++<4;)this.acc-=1/60,this.tick(1/60);e>=4&&(this.acc=0)}tick(t){this.time+=t;let e=this.W,n=this.state;if(this.shake*=ml(-t*13),this.jump*=ml(-t*22),n!=="pause"){if(e.bk=e.bk||0,this.mate.last+=t,n==="title")this.auto(t);else if(n==="play"){if(this.hold.on&&(this.hold.t+=t),this.step!=="test"){if(this.left-=t,this.left<=0&&!this.P.end){this.left=0,this.finish(!0);return}this.left<20&&Hu(this.left)!==this.tk&&(this.tk=Hu(this.left),this.play("tick",.3))}if(this.keyX&&this.step!=="grind"){let s=e.bar;this.step==="ham"||this.step==="fold"?this.aim.x=gn(s.root.position.x,We(s.root.position.x+s.len,this.aim.x+this.keyX*t*.17)):this.step==="bend"&&(this.P.moved=!0,this.P.want=Yt((this.P.want??this.P.s)+this.keyX*t*.7,.02,.98))}if(this.step==="test")this.props.update(t);else{let s=Be[this.step];this.swing(t,s),s.update(this,t),this.step==="heat"&&Be.heat.pose(this,t)}this.state==="play"&&this.hud()}else if(n==="brief"){let s=Be[this.step];this.step==="heat"?s.pose(this,t):s.update(this,1e-4),e.bar.sync(0)}this.hands(t),this.props.idle(t),e.update(t),this.camera1(t)}}auto(t){let e=this.hm,n=this.I,s=hb(this);if(Be.ham.update.call({fills:Be.ham.fills},new Proxy(this,{get:(r,o)=>o==="next"?()=>{}:o==="cold"?.12:o==="note"?()=>{}:typeof r[o]=="function"?r[o].bind(r):r[o],set:(r,o,a)=>(r[o]=a,!0)}),t),s.guide("off"),this.dt-=t,e.mode==="idle"&&this.dt<0){let r=n.fill(!1);if(r.got>.95||n.temp()<.6){this.demo();return}this.aim.x=s.root.position.x+s.x[gn(18,r.need)]+Math.sin(this.time*7)*.012,this.aim.z=0,e.mode="up",e.t=0,this.hold.t=.4}e.mode==="up"&&e.t>.36&&(e.p=.95,e.a0=e.a,e.mode="down",e.t=0,this.dt=.22),this.swing(t,Be.ham),this.tri.visible=!1}swing(t,e){let n=this.hm;if(n.vis=e.tool==="ham"?1:0,!n.vis)return;n.t+=t;let s=.42+.85*We(1,this.hold.t/.42);if(n.mode==="up")n.a=Ar(n.a,s,t,16);else if(n.mode==="down"){let o=We(1,n.t/.075);n.a=n.a0*(1-o*o),o>=1&&(n.a=0,n.mode="idle",n.rest=0,e.strike(this,n.p),n.again&&this.hold.on&&(n.again=!1,n.mode="up",n.t=0,this.hold.t=0))}else n.rest=(n.rest||0)+t,n.a=Ar(n.a,.3+(n.rest>.6?.18:0),t,n.rest<.12?14:7);let r=this.mate;r.t>0&&(r.t-=t)<=0&&this.mateHit(),r.a=Ar(r.a,r.t>0?r.t>.13?1:0:.25,t,r.t>0&&r.t<=.13?30:9)}mateHit(){let t=this.mate,e=this.I,n=this.W.bar,s=t.at.x;if(t.last=0,t.a=0,this.step==="ham"){let r=s-n.root.position.x,o=e.hit(r,.8,this.P.edge,{sig:.0175,gain:.15,help:.12,safe:1}),a=this.near(r);n.bare[a]=1,this.W.burst(s,se+e.t(a),0,.8,o.hot,se),this.W.kick=.7}else this.step==="bend"&&e.bend(this.near1(t.at.s),.6,this.P.flip?-1:1,{gain:.45,help:.97,safe:1});this.shake=gn(this.shake,.005),this.play("mate",.55)}near1(t){let e=0;for(let n=0;n<(t||0)*60;n++)e+=this.I.d(n);return e}hands(t){let e=this.W,n=this.hm,s=e.bar,r=s.root,o=this.state,a=o!=="result"&&this.step!=="test"&&Be[this.step]?.tool==="ham";if(e.right.visible=!!a,a){let h=this.aim.x,u,f=0,d=0,g=this.I,x=this.step,p=this.P;if(x==="bend"){h=Ti.x;let v=We(59,Hu((p.s||0)*60));u=Ti.y+.03+(g.sp.edge?g.w(v):g.t(v)),d=.75}else if(x==="punch"){let v=Be.punch.aimY(this);v?[h,u,f]=v:(h=this.aim.x,f=this.aim.z,u=se+.1)}else if(x==="tune"||x==="bell")[h,u,f]=this.props.anvilAt(this),this.aim.x=h,this.aim.y=u,d=.95;else{h=gn(-.24,We(.3,h));let v=this.near(h-r.position.x),_=h>r.position.x-.01&&h<r.position.x+s.len+.01;u=se+(_?p.edge?g.w(v):g.t(v):0)+this.jump,f=_?0:gn(-.05,We(.05,this.aim.z))}n.x=Ar(n.x,h,t,26),n.y=Ar(n.y,u,t,26),n.z=Ar(n.z,f,t,26),n.mode==="down"&&(n.x=h,n.y=u,n.z=f),e.right.position.set(n.x,n.y,n.z),e.right.rotation.y=d,e.lift(n.a);let m=this.ringM;m.visible=o==="play"&&(x==="ham"||x==="fold")&&(n.mode==="up"||!this.touch||this.keys),m.position.set(n.x,n.y+.001,n.z),m.scale.setScalar(1.9-.9*We(1,this.hold.on?this.hold.t/.42:0))}else this.ringM.visible=!1;let l=e.left,c=o!=="result"&&lb.includes(this.step);if(l.visible=c,c){let h=Math.atan2(s.y[2]-s.y[0],s.x[2]-s.x[0]);Jn.set(s.x[0]-.004,s.y[0]+s.sy*this.I.t(0)/2,s.sz*this.I.w(0)/2),r.localToWorld(Jn),l.position.copy(Jn),Dp.set((this.step==="quench"||this.step==="heat",0),r.rotation.y,r.rotation.z),Lp.setFromEuler(Dp),this.step==="punch"&&this.I.sp.edge?pl.setFromAxisAngle(Np,h):this.step==="grind"&&this.I.sp.edge?pl.setFromAxisAngle(Np,h*.8):pl.setFromAxisAngle(cb,h),l.quaternion.copy(Lp).multiply(pl)}}hud(){let t=Be[this.step],e=this.ui;if(e.time(this.left/this.total),this.step==="test"){e.acts([]),e.meter(null);return}e.acts(t.acts(this)),e.meter(t.strip?{k:"strip",...t.strip(this)}:t.pitch?{k:"pitch",...t.pitch(this)}:{k:"heat",...t.gauge(this),dial:t.dial?.(this)},t.prog?.(this))}camGoal(){let t=this.state,e=t==="title"?"title":this.step==="test"?this.props.cam:t==="result"?"show":this.step==="tune"&&this.it===an.bell?"bell":Be[this.step]?.cam||"anvil";return typeof e=="string"?vr[e]:e}camNow(){let t=this.camGoal();this.cam.p.set(...t[0]),this.cam.t.set(...t[1]),this.cam.w=t[2],this.cam.f=t[3],this.camera1(1e-4)}camera1(t){let e=this.camGoal(),n=this.cam,s=1-ml(-t*5.5);is(e[1][0]-n.t.x)>8&&(n.p.set(...e[0]),n.t.set(...e[1]),n.w=e[2],n.f=e[3]),n.p.lerp(Jn.set(...e[0]),s),n.t.lerp(Jn.set(...e[1]),s),n.w+=(e[2]-n.w)*s,n.f+=(e[3]-n.f)*s;let r=this.camera,o=n.p.distanceTo(n.t),a=r.aspect,l=this.time,c=this.shake,h=gn(n.f*wr/180,2*Math.atan(n.w/o/a)),u=1;h>1.02&&(u=Math.tan(h/2)/Math.tan(.51),h=1.02),r.fov=h*180/wr,r.position.copy(n.t).addScaledVector(Jn.copy(n.p).sub(n.t),u),r.position.x+=.004*Math.sin(l*.7)+c*Math.sin(l*91),r.position.y+=.003*Math.sin(l*.9)-c*.8*is(Math.sin(l*73)),r.lookAt(n.t);let f=this.props.head;if(f&&is(f[0]-n.t.x)<4){let d=r.position,g=(K,b,A)=>Math.atan2(b-d.y,Math.hypot(K-d.x,A-d.z)),x=r.fov*wr/360,p=g(n.t.x,n.t.y,n.t.z)-x,m=g(...f),v=.62,_=Math.atan2(d.x-n.t.x,d.z-n.t.z),y=We(v,gn(x,(m-p)/1.76)),R=Math.atan2(d.x-f[0],d.z-f[2])-_,w=is(R)+.15/Math.hypot(f[0]-d.x,f[2]-d.z),C=()=>Math.atan(Math.tan(y)*a);w>C()&&(y=gn(y,We(v,Math.atan(Math.tan(w)/a))),_+=Math.sign(R)*We(.14,gn(0,w-C())));let U=gn(p+y,m-.76*y);r.fov=y*360/wr,r.rotation.reorder("YXZ"),r.rotation.set(U,_,0)}r.updateProjectionMatrix()}render(){this.renderer.render(this.W.scene,this.camera)}},Up=i=>i>=.92?3:i>=.75?2:1,hb=i=>i.W.bar;var Wn=globalThis.pogl,jn=Wn?.performance,Rr=Wn?.kit,Vn=document.getElementById("game"),vl=document.getElementById("shade"),So=new dl(document.getElementById("ui"));document.title=it.title;Vn.setAttribute("aria-label",it.title);So.loading(it.loading);vl.style.opacity=.35;var Tr=new Map,Wu={},ai=null,ub=()=>{Wn?.audio||(ai||(ai=new AudioContext),ai.state==="suspended"&&ai.resume().catch(()=>{}))},Fp=async(i,t,e,n)=>{if(!ai)return;let s=await(Wu[i]||(Wu[i]=fetch(`assets/${i}.wav`).then(a=>a.arrayBuffer()).then(a=>ai.decodeAudioData(a)))).catch(()=>null);if(!s||n&&!n())return;let r=ai.createBufferSource(),o=ai.createGain();return r.buffer=s,r.loop=e,o.gain.value=t,r.connect(o),o.connect(ai.destination),r.start(),r},qu=(i,t)=>{Wn?.audio?Wn.audio.play(i,{volume:t.v,loop:!0}):Fp(i,t.v,!0,()=>Tr.get(i)===t&&!yl.muted&&!t.s).then(e=>{e&&(t.s=e)})},Op=(i,t)=>{Wn?.audio&&Wn.audio.stop(i),t.s?.stop(),t.s=null},yl={muted:!1,play(i,t=1){this.muted||(Wn?.audio?Wn.audio.play(i,{volume:t,loop:!1}):Fp(i,t,!1))},loop(i,t=1){this.stop(i);let e={v:t,s:null};Tr.set(i,e),this.muted||qu(i,e)},stop(i){let t=Tr.get(i);t&&(Op(i,t),Tr.delete(i))},mute(){this.muted=!this.muted;for(let[i,t]of Tr)this.muted?Op(i,t):qu(i,t);return this.muted}};for(let i of["pointerdown","keydown"])addEventListener(i,()=>{let t=!ai;if(ub(),t&&ai&&!yl.muted)for(let[e,n]of Tr)qu(e,n)},!0);var Gu=i=>Object.fromEntries(Object.keys(i).map(t=>[t,0])),Yu=()=>({v:1,job:0,money:0,best:0,daily:0,stars:Array(fn).fill(0),met:Gu(an),learn:Gu(it.notes),up:Gu(ri),part:null}),oi=(i,t=1e12)=>Number.isInteger(i)&&i>=0?Math.min(t,i):0,fb=i=>{let t=Yu();t.job=oi(i.job,fn);for(let n of["money","best","daily"])t[n]=oi(i[n]);t.stars=t.stars.map((n,s)=>oi(i.stars?.[s],3));for(let[n,s]of[["met",3],["learn",9],["up",1]])for(let r in t[n])t[n][r]=oi(i[n]?.[r],s);let e=i.part;if(e&&(e.k==="daily"||/^\d+$/.test(e.k)&&+e.k<=Math.min(t.job,fn-1))&&e.I&&typeof e.I=="object"){let n={};for(let s of["heat","acc","quench","grind","tune"])Array.isArray(e.s?.[s])&&(n[s]=e.s[s].slice(0,20).map(r=>oi(r,100)));t.part={k:String(e.k),d:oi(e.d),n:oi(e.n,1),R:(Array.isArray(e.R)?e.R:[]).filter(Array.isArray).slice(0,2).map(s=>[0,1,2,3,4].map(r=>r===3&&s[3]==null?null:Math.max(0,Math.min(1,+s[r]||0)))),i:oi(e.i,12),t:oi(e.t,999),s:n,I:e.I,w:oi(e.w,1),B:Math.max(0,Math.min(1,+e.B||0))}}return t},Xu=!1,_l=!1,xl=!1,Mo={data:Yu(),async load(){if(!Wn?.load)return!0;try{let i=await Wn.load();if(_l)return i==null&&(Xu=!0,this.write()),!1;Xu=!0,i&&i.v===1&&(this.data=fb(i))}catch(i){console.warn("load",i)}return!0},write(){Xu&&Promise.resolve(Wn.save(this.data)).catch(i=>console.warn("save",i))},reset(){let{best:i,learn:t}=this.data;this.data=Yu(),this.data.best=i,this.write()},rank(){let i=this.data.job;return it.ranks[vo(i)]},earned(i){xl||(Rr?.score?.start(),xl=!0),i>0&&Rr?.score?.add(i,"pay")},submit(){xl&&Rr?.score?.end(),xl=!1},stage(i){jn?.reportStage?.(i)},shade(i){vl.style.opacity=i?1:0}};async function db(){let i=matchMedia("(pointer:coarse)").matches,t=new Ma({canvas:Vn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Uh;let e=new ze(50,1,.05,160),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,i?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},s=null;if(jn)try{s=jn.fitRenderer(t,e),jn.registerSurface(Vn,{kind:"webgl2",resize:s,dispose:()=>t.dispose()})}catch(R){console.warn(R),s=null}s||(n(),addEventListener("resize",n));let r=Mo.load(),o=await Sp(t,i);o.left.visible=o.right.visible=!1;let a=new gl({W:o,renderer:t,camera:e,ui:So,audio:yl,store:Mo});a.touch=i,So.onpause=()=>a.pause(),So.onact=R=>a.act(R);let l=await Promise.race([r.then(()=>!0),new Promise(R=>setTimeout(R,4e3,!1))]),c=Mo.data;await a.stage(c.job<fn?c.job:"daily"),Rr?.bind?.(Vn);let h=()=>{t.toneMappingExposure=Rr?.value?.("light","exposure",1)??1};h(),Rr?.onValue?.(h);let u=null;Vn.addEventListener("pointerdown",R=>{if(Vn.focus({preventScroll:!0}),a.touch=R.pointerType!=="mouse",R.button===0){try{Vn.setPointerCapture(R.pointerId)}catch{}u=R.pointerId,a.tap(R.clientX,R.clientY)}R.preventDefault()}),Vn.addEventListener("pointermove",R=>{(u==null||R.pointerId===u)&&a.drag(R.clientX,R.clientY)});let f=R=>{R.pointerId===u&&(u=null,a.lift())};Vn.addEventListener("pointerup",f),Vn.addEventListener("pointercancel",f),addEventListener("keydown",R=>{if(!(R.metaKey||R.ctrlKey||R.target.closest?.("button"))){if(R.repeat){R.code==="Space"&&R.preventDefault();return}a.state==="play"&&(a.touch=!1),a.key(R.code,!0)&&R.preventDefault()}}),addEventListener("keyup",R=>{a.key(R.code,!1)&&R.preventDefault()}),addEventListener("blur",()=>{a.lift(),a.keyX=0}),document.addEventListener("contextmenu",R=>R.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&a.pause()}),a.title(),yl.loop("song",.2);let d=a.begin.bind(a);a.begin=(...R)=>(_l=!0,d(...R)),l||r.then(async R=>{if(!R||_l||a.state!=="title")return;let w=Mo.data;(w.job||w.part)&&await a.stage(w.job<fn?w.job:"daily"),_l||a.title()});let g=()=>{let R=[];o.scene.traverse(w=>{w.visible||(R.push(w),w.visible=!0)}),jn&&jn.warm(t,o.scene,e),t.render(o.scene,e);for(let w of R)w.visible=!1};a.update(.016),g(),a.render(),vl.style.opacity=0,jn?.reportPlayable(),a.props.load().then(()=>(g(),a.render(),a.props.far())).catch(R=>console.warn(R));let x=1,p=!1,m=!1;jn?.onLifecycle?.(({active:R})=>{m=!R,m&&a.pause()}),Vn.addEventListener("webglcontextlost",R=>{R.preventDefault(),p=!0}),Vn.addEventListener("webglcontextrestored",()=>{p=!1});let v=R=>{if(!p&&!m)for(let w=0;w<x;w++)y.bot?.(a,R),a.update(Math.min(R>0?R:0,.05))},_=()=>{p||a.render()},y={game:a,W:o,renderer:t,camera:e,store:Mo,bot:null,set speed(R){x=R}};if(jn)jn.createLoop({adaptiveRender:!0,update:v,render:_});else{let R=performance.now(),w=C=>{v((C-R)/1e3),R=C,_(),requestAnimationFrame(w)};requestAnimationFrame(w)}globalThis.__show?.(y),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=y)}db().catch(i=>{console.error(i),So.loading(it.failed),vl.style.opacity=0,jn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var kp=document.getElementById("ui"),pb=document.getElementById("boot"),Bp=()=>kp.querySelector('[data-id="start"]')?(pb?.remove(),setTimeout(df,300),!0):!1;if(!Bp()){let i=new MutationObserver(()=>{Bp()&&i.disconnect()});i.observe(kp,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
