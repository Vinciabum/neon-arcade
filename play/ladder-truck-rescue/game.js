/* Ladder Truck Rescue, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: ladder-truck-rescue/three-LICENSE.txt */
(()=>{var _h="ladder-truck-rescue/",gh="ladder-truck-rescue-save",yh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),xa={},Hf=s=>{let t=globalThis.LT_ASSETS?.[s];return t?(xa[s]||(xa[s]=URL.createObjectURL(new Blob([yh(t[1])],{type:t[0]})),t[1]=null),xa[s]):null},vh="ladder-truck-rescue-mute",Mh=s=>{try{return localStorage.getItem(s)}catch{return null}},bh=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},en=null,rs=null,Ii=Mh(vh)==="1",xh=!1,ya={},hi=new Map;function va(){if(!en){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;en=new s,rs=en.createGain(),rs.gain.value=Ii?0:1,rs.connect(en.destination)}if(en.state!=="running"&&!document.hidden&&en.resume().catch(()=>{}),globalThis.LT_SOUNDS)for(let s in LT_SOUNDS){let t=LT_SOUNDS[s];t&&(LT_SOUNDS[s]=null,en.decodeAudioData(yh(t).buffer,e=>{ya[s]=e;let n=hi.get(s);n&&!n.src&&wh(s,n)},()=>{}))}return en}function wh(s,t){let e=en.createBufferSource(),n=en.createGain();e.buffer=ya[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(rs);let i=t.loop&&globalThis.LT_LOOPS?.[s];i?(e.loopStart=.2,e.loopEnd=.2+i,e.start(0,.2)):e.start(),t.src=e,t.loop||(e.onended=()=>{hi.get(s)===t&&hi.delete(s)})}var Sh={play(s,{volume:t=1,loop:e=!1}={}){if(!va())return;e&&Sh.stop(s);let n={volume:t,loop:e,src:null};(e||!hi.get(s)?.loop)&&hi.set(s,n),ya[s]?wh(s,n):e||hi.delete(s)},stop(s){let t=hi.get(s);if(t){hi.delete(s);try{t.src?.stop()}catch{}}}},Hr={},Vf=s=>globalThis.LT_ASSETS?.[s]?Promise.resolve():Hr[s]||(Hr[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=_h+s+".js",n.onload=()=>t(),n.onerror=()=>{delete Hr[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:Hf,need:Vf,audio:Sh,load:async()=>{try{return JSON.parse(Mh(gh)||"null")}catch{return null}},save:async s=>{bh(gh,JSON.stringify(s))}};var _a=document.getElementById("mute"),Th=()=>{_a.textContent=Ii?"Sound off":"Sound on",_a.setAttribute("aria-pressed",String(!Ii))};_a.onclick=()=>{Ii=!Ii,bh(vh,Ii?"1":"0"),rs&&(rs.gain.value=Ii?0:1),Th()};Th();document.addEventListener("visibilitychange",()=>{en&&(document.hidden?en.suspend():en.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>va(),!0);function Ah(){if(xh)return;xh=!0;let s=document.createElement("script");s.src=_h+"sounds.js",s.onload=()=>{en&&va()},document.head.append(s)}var Qs=Math.hypot;function Eh(s=1){let t=null,e=0,n=0;return(i,r)=>{if(n+=r,e-=r,i.state!=="play"){i.spray=!1;return}let a=i.L,o=i.tools||[0,1,2],c=i.people.filter(f=>f.st==="wait"&&i.t>=f.from);if(e<=0){e=s>.8?.35:.9;let f=null,d=0;for(let p of i.cells){if(!p.on&&!(p.pre&&p.wet<.6&&s>.8)&&!(p.shut&&p.T>.45)&&!(p.kind==="gas"&&p.T>.4&&!p.gone))continue;let w=p.kind==="room"?2:1;w+=Math.min(2,p.val*.3);for(let v=0;v<p.L.length;v+=3){let M=p.L[v];!M.on&&M.fuel>.2&&M.T>.15&&(w+=M.val*p.L[v+1]*2.5*(.4+M.T))}for(let v of c){let M=Qs(p.x-v.x,p.y-v.y-.8);M<5&&(w+=(5-M)*1.6*(.4+v.s))}p.kind==="gas"&&(w+=6*p.T),p.shut&&(w+=p.T*5),p.kind==="box"&&(w+=o.includes(2)&&i.foam>1?3:-9),w/=1+Qs(p.x-i.pos.x,p.y-i.pos.y-1)*.12,p===t&&(w*=1.25),w>d&&(d=w,f=p)}t=f;let m=i.aboard.length>=i.seats,x=c.sort((p,w)=>w.s-p.s)[0],g=!t||i.burning<3;if(i.aboard.length&&!i.go&&(m||!x||x.s<.5&&i.aboard.length>1))i.row!==0&&i.move(0,-9);else if(x&&!m&&!i.go&&i.safe(x)&&(x.s>.3||g||s>.8&&Qs(x.x-i.pos.x,x.y-i.pos.y)<6))i.fetch(x);else if(!i.hooked&&i.water<i.cap*.45&&!i.go&&!(x&&x.s>.7))(i.row||i.col!==i.job.hydrant-1)&&i.move(i.job.hydrant-1-i.col,-9);else if(!i.go&&t&&!(i.aboard.length&&i.row===0&&i.rest>0)){let p=i.near(a.cols,t.x),w=i.near(a.rows,Math.max(a.rows[0],t.y-.7));Qs(t.x-i.pos.x,(t.y-1.2-i.pos.y)*.8)>2.7&&(p!==i.col||w!==i.row)&&i.move(p-i.col,w-i.row)}i.heli&&i.burning>9&&t&&i.t>30&&(i.aim.x=t.x,i.aim.y=t.y,i.call())}if(!t||i.dry&&i.water<5){i.spray=!1;return}let l=i.cells.filter(f=>f.on&&f!==t&&Qs(f.x-t.x,f.y-t.y)<1.9).length,h=t.kind==="box";i.tool(h&&o.includes(2)?2:o.includes(1)&&(t.shut?t.T>.45:l>3&&t.kind!=="room")?1:0);let u=s>.8?.2:.75;i.aim.x=t.x+Math.sin(n*3.1)*u,i.aim.y=t.y+Math.cos(n*2.3)*u*.7,i.aim.z=t.z,i.spray=t.fuel>0}}if(new URLSearchParams(location.search).has("show")){document.documentElement.classList.add("show");let s={pump1:1,tank:1,basket:1,foam:1};pogl.load=async()=>({v:1,job:4,money:0,best:0,stars:[3,3,2,3],folk:[],up:s}),pogl.save=async()=>{},pogl.audio.play=()=>{};for(let r of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(r,a=>{a.isTrusted&&(a.stopImmediatePropagation(),a.preventDefault())},!0);let t=+(new URLSearchParams(location.search).get("show")||3),e=+(new URLSearchParams(location.search).get("at")||24),n=null,i=!1;globalThis.__show=r=>{r.bot=(a,o)=>{!i&&(a.state==="title"||a.state==="end"||a.state==="play"&&a.sim.t>e+60)&&(i=!0,a.manual=1,a.begin(t,!0).then(()=>{n=Eh(.8);let c=a.sim;for(let l=0;c.t<e&&l<9e3;l++)n(c,1/60),c.step(),c.ev.length=0;a.t=99,i=!1})),a.state==="play"&&n&&!i&&n(a.sim,o)}}}var dc="169";var Gf=0,Rh=1,Wf=2;var Wu=1,pc=2,Yn=3,Nn=0,Ze=1,qe=2,yi=0,ws=1,pr=2,Ch=3,Ih=4,mc=5,Fi=100,Xf=101,qf=102,Yf=103,Kf=104,Zf=200,gc=201,$f=202,Jf=203,tl=204,mr=205,jf=206,Qf=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,od=214,el=0,nl=1,il=2,Es=3,sl=4,rl=5,ol=6,al=7,Xu=0,ad=1,ld=2,Dn=0,cd=1,hd=2,ud=3,xc=4,fd=5,dd=6,pd=7,Ph="attached",md="detached",qu=300,Rs=301,Cs=302,ll=303,cl=304,$o=306,Jn=1e3,Zn=1001,gr=1002,Ye=1003,_c=1004;var Ms=1005;var ke=1006,hr=1007;var fn=1008;var jn=1009,Yu=1010,Ku=1011,xr=1012,yc=1013,Hi=1014,bn=1015,Ir=1016,vc=1017,Mc=1018,Is=1020,Zu=35902,$u=1021,Ju=1022,dn=1023,ju=1024,Qu=1025,Ss=1026,Ps=1027,bc=1028,wc=1029,tf=1030,Sc=1031;var Tc=1033,go=33776,xo=33777,_o=33778,yo=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,bl=37813,wl=37814,Sl=37815,Tl=37816,Al=37817,El=37818,Rl=37819,Cl=37820,Il=37821,vo=36492,Pl=36494,Ll=36495,ef=36283,Dl=36284,Nl=36285,Ul=36286;var Ls=2300,Ds=2301,Ma=2302,Lh=2400,Dh=2401,Nh=2402,gd=2500;var nf=0,Jo=1,Pr=2,xd=3200,_d=3201;var sf=0,yd=1,xi="",We="srgb",Be="srgb-linear",Ac="display-p3",jo="display-p3-linear",bo="linear",Se="srgb",wo="rec709",So="p3";var os=7680;var Uh=519,vd=512,Md=513,bd=514,rf=515,wd=516,Sd=517,Td=518,Ad=519,Ol=35044,Qo=35048;var Oh="300 es",$n=2e3,To=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,ur=Math.PI/180,Ns=180/Math.PI;function wn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Xe(s,t,e){return Math.max(t,Math.min(e,s))}function Ec(s,t){return(s%t+t)%t}function Ed(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Rd(s,t,e){return s!==t?(e-s)/(t-s):0}function fr(s,t,e){return(1-e)*s+e*t}function Cd(s,t,e,n){return fr(s,t,1-Math.exp(-e*n))}function Id(s,t=1){return t-Math.abs(Ec(s,t*2)-t)}function Pd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ld(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Nd(s,t){return s+Math.random()*(t-s)}function Ud(s){return s*(.5-Math.random())}function Od(s){s!==void 0&&(kh=s);let t=kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(s){return s*ur}function Fd(s){return s*Ns}function Bd(s){return(s&s-1)===0&&s!==0}function zd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vd(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var of={DEG2RAD:ur,RAD2DEG:Ns,generateUUID:wn,clamp:Xe,euclideanModulo:Ec,mapLinear:Ed,inverseLerp:Rd,lerp:fr,damp:Cd,pingpong:Id,smoothstep:Pd,smootherstep:Ld,randInt:Dd,randFloat:Nd,randFloatSpread:Ud,seededRandom:Od,degToRad:kd,radToDeg:Fd,isPowerOfTwo:Bd,ceilPowerOfTwo:zd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Vd,normalize:xe,denormalize:Mn},jt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],w=i[1],v=i[4],M=i[7],L=i[2],T=i[5],E=i[8];return r[0]=a*x+o*w+c*L,r[3]=a*g+o*v+c*T,r[6]=a*p+o*M+c*E,r[1]=l*x+h*w+u*L,r[4]=l*g+h*v+u*T,r[7]=l*p+h*M+u*E,r[2]=f*x+d*w+m*L,r[5]=f*g+d*v+m*T,r[8]=f*p+d*M+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ba=new Zt;function af(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gd(){let s=_r("canvas");return s.style.display="block",s}var Fh={};function Mo(s){s in Fh||(Fh[s]=!0,console.warn(s))}function Wd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Bh=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zh=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),tr={[Be]:{transfer:bo,primaries:wo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[We]:{transfer:Se,primaries:wo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[jo]:{transfer:bo,primaries:So,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(zh),fromReference:s=>s.applyMatrix3(Bh)},[Ac]:{transfer:Se,primaries:So,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(zh),fromReference:s=>s.applyMatrix3(Bh).convertLinearToSRGB()}},Yd=new Set([Be,jo]),pe={enabled:!0,_workingColorSpace:Be,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Yd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=tr[t].toReference,i=tr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return tr[s].primaries},getTransfer:function(s){return s===xi?bo:tr[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(tr[t].luminanceCoefficients)}};function Ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var as,kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=_r("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,Ao=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sa(i[a].image)):r.push(Sa(i[a]))}else r=Sa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,He=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=ke,a=fn,o=dn,c=jn,l=s.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=wn(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=qu;He.DEFAULT_ANISOTROPY=1;var ge=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(d+1)/2,L=(p+1)/2,T=(h+f)/4,E=(u+x)/4,D=(m+g)/4;return v>M&&v>L?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=E/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=D/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=E/r,i=D/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new He(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ao(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-o,p=c*f+l*d+h*m+u*x,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let L=Math.sqrt(v),T=Math.atan2(L,p*w);g=Math.sin(g*T)/L,o=Math.sin(o*T)/L}let M=o*w;if(c=c*g+f*M,l=l*g+d*M,h=h*g+m*M,u=u*g+x*M,g===1-o){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new P,Hh=new $e,nn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Gr.subVectors(this.max,er),ls.subVectors(t.a,er),cs.subVectors(t.b,er),hs.subVectors(t.c,er),ui.subVectors(cs,ls),fi.subVectors(hs,cs),Pi.subVectors(ls,hs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return!Aa(e,ls,cs,hs,Gr)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,ls,cs,hs,Gr))?!1:(Wr.crossVectors(ui,fi),e=[Wr.x,Wr.y,Wr.z],Aa(e,ls,cs,hs,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new P,new P,new P,new P,new P,new P,new P,new P],_n=new P,Vr=new nn,ls=new P,cs=new P,hs=new P,ui=new P,fi=new P,Pi=new P,er=new P,Gr=new P,Wr=new P,Li=new P;function Aa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Li.fromArray(s,r);let o=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $d=new nn,nr=new P,Ea=new P,Qe=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(nr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Ea)),this.expandByPoint(nr.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new P,Ra=new P,Xr=new P,di=new P,Ca=new P,qr=new P,Ia=new P,Vi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ra.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Ra);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=di.dot(this.direction),c=-di.dot(Xr),l=di.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ra).addScaledVector(Xr,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,r){Ca.subVectors(e,t),qr.subVectors(n,t),Ia.crossVectors(Ca,qr);let a=this.direction.dot(Ia),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);let c=o*this.direction.dot(qr.crossVectors(di,qr));if(c<0)return null;let l=o*this.direction.dot(Ca.cross(di));if(l<0||c+l>a)return null;let h=-o*di.dot(Ia);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class s{constructor(t,e,n,i,r,a,o,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,d,m,x,g)}set(t,e,n,i,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,jd)}lookAt(t,e,n){let i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(n,rn),pi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(n,rn)),pi.normalize(),Yr.crossVectors(rn,pi),i[0]=pi.x,i[4]=Yr.x,i[8]=rn.x,i[1]=pi.y,i[5]=Yr.y,i[9]=rn.y,i[2]=pi.z,i[6]=Yr.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],w=n[3],v=n[7],M=n[11],L=n[15],T=i[0],E=i[4],D=i[8],q=i[12],_=i[1],S=i[5],V=i[9],H=i[13],W=i[2],st=i[6],K=i[10],at=i[14],j=i[3],Mt=i[7],Tt=i[11],Dt=i[15];return r[0]=a*T+o*_+c*W+l*j,r[4]=a*E+o*S+c*st+l*Mt,r[8]=a*D+o*V+c*K+l*Tt,r[12]=a*q+o*H+c*at+l*Dt,r[1]=h*T+u*_+f*W+d*j,r[5]=h*E+u*S+f*st+d*Mt,r[9]=h*D+u*V+f*K+d*Tt,r[13]=h*q+u*H+f*at+d*Dt,r[2]=m*T+x*_+g*W+p*j,r[6]=m*E+x*S+g*st+p*Mt,r[10]=m*D+x*V+g*K+p*Tt,r[14]=m*q+x*H+g*at+p*Dt,r[3]=w*T+v*_+M*W+L*j,r[7]=w*E+v*S+M*st+L*Mt,r[11]=w*D+v*V+M*K+L*Tt,r[15]=w*q+v*H+M*at+L*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+x*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],w=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,v=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,M=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,L=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,T=e*w+n*v+i*M+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=w*E,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*E,t[2]=(o*g*r-x*c*r+x*i*l-n*g*l-o*i*p+n*c*p)*E,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*E,t[4]=v*E,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*E,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*E,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*d+e*c*d)*E,t[8]=M*E,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(a*x*r-m*o*r+m*n*l-e*x*l-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*E,t[12]=L*E,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*E,t[14]=(m*o*i-a*x*i-m*n*c+e*x*c+a*n*g-e*o*g)*E,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,w=c*l,v=c*h,M=c*u,L=n.x,T=n.y,E=n.z;return i[0]=(1-(x+p))*L,i[1]=(d+M)*L,i[2]=(m-v)*L,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(f+p))*T,i[6]=(g+w)*T,i[7]=0,i[8]=(m+v)*E,i[9]=(g-w)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=us.set(i[0],i[1],i[2]).length(),a=us.set(i[4],i[5],i[6]).length(),o=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);let l=1/r,h=1/a,u=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=$n){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,m;if(o===$n)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===To)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=$n){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*l,d=(n+i)*h,m,x;if(o===$n)m=(a+r)*u,x=-2*u;else if(o===To)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new P,yn=new Kt,Jd=new P(0,0,0),jd=new P(1,1,1),pi=new P,Yr=new P,rn=new P,Vh=new Kt,Gh=new $e,Un=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qd=0,Wh=new P,fs=new $e,Gn=new Kt,Kr=new P,ir=new P,tp=new P,ep=new $e,Xh=new P(1,0,0),qh=new P(0,1,0),Yh=new P(0,0,1),Kh={type:"added"},np={type:"removed"},ds={type:"childadded",child:null},Pa={type:"childremoved",child:null},Re=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Un,n=new $e,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Zt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ir,Kr,this.up):Gn.lookAt(Kr,ir,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(Gn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new P,Wn=new P,La=new P,Xn=new P,ps=new P,ms=new P,Zh=new P,Da=new P,Na=new P,Ua=new P,Oa=new ge,ka=new ge,Fa=new ge,Bi=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){vn.subVectors(i,e),Wn.subVectors(n,e),La.subVectors(t,e);let a=vn.dot(vn),o=vn.dot(Wn),c=vn.dot(La),l=Wn.dot(Wn),h=Wn.dot(La),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(a,Xn.y),c.addScaledVector(o,Xn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Oa.setScalar(0),ka.setScalar(0),Fa.setScalar(0),Oa.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Wn.subVectors(t,e),vn.cross(Wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),vn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ps.subVectors(i,n),ms.subVectors(r,n),Da.subVectors(t,n);let c=ps.dot(Da),l=ms.dot(Da);if(c<=0&&l<=0)return e.copy(n);Na.subVectors(t,i);let h=ps.dot(Na),u=ms.dot(Na);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ps,a);Ua.subVectors(t,r);let d=ps.dot(Ua),m=ms.dot(Ua);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ms,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Zh.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Zh,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ba(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Ec(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return pe.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Xe(Ge.r*255,0,255))*65536+Math.round(Xe(Ge.g*255,0,255))*256+Math.round(Xe(Ge.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,i=Ge.g,r=Ge.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=We){pe.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,i=Ge.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Zr);let n=fr(mi.h,Zr.h,e),i=fr(mi.s,Zr.s,e),r=fr(mi.l,Zr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Ft;Ft.NAMES=lf;var ip=0,an=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=ws,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=mr,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==mr&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pn=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new P,$r=new jt,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}};var Us=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ro=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},sp=0,un=new Kt,za=new Re,gs=new P,on=new nn,sr=new nn,Oe=new P,Ce=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?Ro:Us)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(on.min,sr.min),on.expandByPoint(Oe),Oe.addVectors(on.max,sr.max),on.expandByPoint(Oe)):(on.expandByPoint(sr.min),on.expandByPoint(sr.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Oe.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(t,l),Oe.add(gs)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new P,c[D]=new P;let l=new P,h=new P,u=new P,f=new jt,d=new jt,m=new jt,x=new P,g=new P;function p(D,q,_){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,q),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,q),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let S=1/(d.x*m.y-m.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(S),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(S),o[D].add(x),o[q].add(x),o[_].add(x),c[D].add(g),c[q].add(g),c[_].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,q=w.length;D<q;++D){let _=w[D],S=_.start,V=_.count;for(let H=S,W=S+V;H<W;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new P,M=new P,L=new P,T=new P;function E(D){L.fromBufferAttribute(i,D),T.copy(L);let q=o[D];v.copy(q),v.sub(L.multiplyScalar(L.dot(q))).normalize(),M.crossVectors(T,q);let S=M.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,S)}for(let D=0,q=w.length;D<q;++D){let _=w[D],S=_.start,V=_.count;for(let H=S,W=S+V;H<W;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Kt,Di=new Vi,Jr=new Qe,Jh=new P,jr=new P,Qr=new P,to=new P,Ha=new P,eo=new P,jh=new P,no=new P,_e=class extends Re{constructor(t=new Ce,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ha.fromBufferAttribute(u,t),a?eo.addScaledVector(Ha,h):eo.addScaledVector(Ha.sub(e),h))}e.add(eo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Jr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Jr,Jh)===null||Di.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Di.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=w,L=v;M<L;M+=3){let T=o.getX(M),E=o.getX(M+1),D=o.getX(M+2);i=io(this,p,t,n,l,h,u,T,E,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let w=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);i=io(this,a,t,n,l,h,u,w,v,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=w,L=v;M<L;M+=3){let T=M,E=M+1,D=M+2;i=io(this,p,t,n,l,h,u,T,E,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let w=g,v=g+1,M=g+2;i=io(this,a,t,n,l,h,u,w,v,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function rp(s,t,e,n,i,r,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Nn,o),c===null)return null;no.copy(o),no.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(no);return l<e.near||l>e.far?null:{distance:l,point:no.clone(),object:s}}function io(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,jr),s.getVertexPosition(c,Qr),s.getVertexPosition(l,to);let h=rp(s,t,e,n,jr,Qr,to,jh);if(h){let u=new P;Bi.getBarycoord(jh,jr,Qr,to,u),i&&(h.uv=Bi.getInterpolatedAttribute(i,o,c,l,u,new jt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,c,l,u,new jt)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new P,materialIndex:0};Bi.getNormal(jr,Qr,to,f.normal),h.face=f,h.barycoord=u}return h}var vr=class s extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function m(x,g,p,w,v,M,L,T,E,D,q){let _=M/E,S=L/D,V=M/2,H=L/2,W=T/2,st=E+1,K=D+1,at=0,j=0,Mt=new P;for(let Tt=0;Tt<K;Tt++){let Dt=Tt*S-H;for(let ue=0;ue<st;ue++){let me=ue*_-V;Mt[x]=me*w,Mt[g]=Dt*v,Mt[p]=W,l.push(Mt.x,Mt.y,Mt.z),Mt[x]=0,Mt[g]=0,Mt[p]=T>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),u.push(ue/E),u.push(1-Tt/D),at+=1}}for(let Tt=0;Tt<D;Tt++)for(let Dt=0;Dt<E;Dt++){let ue=f+Dt+st*Tt,me=f+Dt+st*(Tt+1),et=f+(Dt+1)+st*(Tt+1),ht=f+(Dt+1)+st*Tt;c.push(ue,me,ht),c.push(me,et,ht),j+=6}o.addGroup(d,j,q),d+=j,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function op(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var ap={clone:Os,merge:je},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Co=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new P,Qh=new jt,tu=new jt,Ie=class extends Co{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,_s=1,zl=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ie(xs,_s,t,e);i.layers=this.layers,this.add(i);let r=new Ie(xs,_s,t,e);r.layers=this.layers,this.add(r);let a=new Ie(xs,_s,t,e);a.layers=this.layers,this.add(a);let o=new Ie(xs,_s,t,e);o.layers=this.layers,this.add(o);let c=new Ie(xs,_s,t,e);c.layers=this.layers,this.add(c);let l=new Ie(xs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Io=class extends He{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Io(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vr(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:yi});r.uniforms.tEquirect.value=e;let a=new _e(i,r),o=e.minFilter;return e.minFilter===fn&&(e.minFilter=ke),new zl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Va=new P,hp=new P,up=new Zt,Kn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Va.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Va),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||up.getNormalMatrix(t),i=this.coplanarPoint(Va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new Qe,so=new P,Mr=class{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],w=i[13],v=i[14],M=i[15];if(n[0].setComponents(c-r,f-l,g-d,M-p).normalize(),n[1].setComponents(c+r,f+l,g+d,M+p).normalize(),n[2].setComponents(c+a,f+h,g+m,M+w).normalize(),n[3].setComponents(c-a,f-h,g-m,M-w).normalize(),n[4].setComponents(c-o,f-u,g-x,M-v).normalize(),e===$n)n[5].setComponents(c+o,f+u,g+x,M+v).normalize();else if(e===To)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(so.x=i.normal.x>0?t.max.x:t.min.x,so.y=i.normal.y>0?t.max.y:t.min.y,so.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hf(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fp(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var ks=class s extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let w=p*f-a;for(let v=0;v<l;v++){let M=v*u-r;m.push(M,-w,0),x.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let v=w+l*p,M=w+l*(p+1),L=w+1+l*(p+1),T=w+1+l*p;d.push(v,M,T),d.push(M,L,T)}this.setIndex(d),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`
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
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:_p,aomap_fragment:yp,aomap_pars_fragment:vp,batching_pars_vertex:Mp,batching_vertex:bp,begin_vertex:wp,beginnormal_vertex:Sp,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Up,common:Op,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Bp,displacementmap_vertex:zp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Vp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:rm,envmap_vertex:Zp,fog_vertex:$p,fog_pars_vertex:Jp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:ym,map_pars_fragment:vm,map_particle_fragment:Mm,map_particle_pars_fragment:bm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Em,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Im,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Nm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Zm,shadowmap_vertex:$m,shadowmask_pars_fragment:Jm,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:_g,depth_frag:yg,distanceRGBA_vert:vg,distanceRGBA_frag:Mg,equirect_vert:bg,equirect_frag:wg,linedashed_vert:Sg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Og,meshphysical_frag:kg,meshtoon_vert:Fg,meshtoon_frag:Bg,points_vert:zg,points_frag:Hg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:Xg},xt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ln={basic:{uniforms:je([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:je([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:je([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:je([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:je([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:je([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:je([xt.points,xt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:je([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:je([xt.common,xt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:je([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:je([xt.sprite,xt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:je([xt.common,xt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:je([xt.lights,xt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ln.physical={uniforms:je([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ro={r:0,b:0,g:0},Ui=new Un,qg=new Kt;function Yg(s,t,e,n,i,r,a){let o=new Ft(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function x(w){let v=!1,M=m(w);M===null?p(o,c):M&&M.isColor&&(p(M,1),v=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(w,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===$o)?(h===void 0&&(h=new _e(new vr(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Os(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Ui)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==Se,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _e(new ks(2,2),new Fe({name:"BackgroundMaterial",uniforms:Os(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,v){w.getRGB(ro,cf(s)),n.buffers.color.setClear(ro.r,ro.g,ro.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:x,addToRenderList:g}}function Kg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(_,S,V,H,W){let st=!1,K=u(H,V,S);r!==K&&(r=K,l(r.object)),st=d(_,H,V,W),st&&m(_,H,V,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,M(_,S,V,H),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,S,V){let H=V.wireframe===!0,W=n[_.id];W===void 0&&(W={},n[_.id]=W);let st=W[S.id];st===void 0&&(st={},W[S.id]=st);let K=st[H];return K===void 0&&(K=f(c()),st[H]=K),K}function f(_){let S=[],V=[],H=[];for(let W=0;W<e;W++)S[W]=0,V[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:V,attributeDivisors:H,object:_,attributes:{},index:null}}function d(_,S,V,H){let W=r.attributes,st=S.attributes,K=0,at=V.getAttributes();for(let j in at)if(at[j].location>=0){let Tt=W[j],Dt=st[j];if(Dt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(Dt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(Dt=_.instanceColor)),Tt===void 0||Tt.attribute!==Dt||Dt&&Tt.data!==Dt.data)return!0;K++}return r.attributesNum!==K||r.index!==H}function m(_,S,V,H){let W={},st=S.attributes,K=0,at=V.getAttributes();for(let j in at)if(at[j].location>=0){let Tt=st[j];Tt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(Tt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(Tt=_.instanceColor));let Dt={};Dt.attribute=Tt,Tt&&Tt.data&&(Dt.data=Tt.data),W[j]=Dt,K++}r.attributes=W,r.attributesNum=K,r.index=H}function x(){let _=r.newAttributes;for(let S=0,V=_.length;S<V;S++)_[S]=0}function g(_){p(_,0)}function p(_,S){let V=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;V[_]=1,H[_]===0&&(s.enableVertexAttribArray(_),H[_]=1),W[_]!==S&&(s.vertexAttribDivisor(_,S),W[_]=S)}function w(){let _=r.newAttributes,S=r.enabledAttributes;for(let V=0,H=S.length;V<H;V++)S[V]!==_[V]&&(s.disableVertexAttribArray(V),S[V]=0)}function v(_,S,V,H,W,st,K){K===!0?s.vertexAttribIPointer(_,S,V,W,st):s.vertexAttribPointer(_,S,V,H,W,st)}function M(_,S,V,H){x();let W=H.attributes,st=V.getAttributes(),K=S.defaultAttributeValues;for(let at in st){let j=st[at];if(j.location>=0){let Mt=W[at];if(Mt===void 0&&(at==="instanceMatrix"&&_.instanceMatrix&&(Mt=_.instanceMatrix),at==="instanceColor"&&_.instanceColor&&(Mt=_.instanceColor)),Mt!==void 0){let Tt=Mt.normalized,Dt=Mt.itemSize,ue=t.get(Mt);if(ue===void 0)continue;let me=ue.buffer,et=ue.type,ht=ue.bytesPerElement,Ct=et===s.INT||et===s.UNSIGNED_INT||Mt.gpuType===yc;if(Mt.isInterleavedBufferAttribute){let bt=Mt.data,Ot=bt.stride,Bt=Mt.offset;if(bt.isInstancedInterleavedBuffer){for(let ie=0;ie<j.locationSize;ie++)p(j.location+ie,bt.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let ie=0;ie<j.locationSize;ie++)g(j.location+ie);s.bindBuffer(s.ARRAY_BUFFER,me);for(let ie=0;ie<j.locationSize;ie++)v(j.location+ie,Dt/j.locationSize,et,Tt,Ot*ht,(Bt+Dt/j.locationSize*ie)*ht,Ct)}else{if(Mt.isInstancedBufferAttribute){for(let bt=0;bt<j.locationSize;bt++)p(j.location+bt,Mt.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let bt=0;bt<j.locationSize;bt++)g(j.location+bt);s.bindBuffer(s.ARRAY_BUFFER,me);for(let bt=0;bt<j.locationSize;bt++)v(j.location+bt,Dt/j.locationSize,et,Tt,Dt*ht,Dt/j.locationSize*bt*ht,Ct)}}else if(K!==void 0){let Tt=K[at];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv(j.location,Tt);break;case 3:s.vertexAttrib3fv(j.location,Tt);break;case 4:s.vertexAttrib4fv(j.location,Tt);break;default:s.vertexAttrib1fv(j.location,Tt)}}}}w()}function L(){D();for(let _ in n){let S=n[_];for(let V in S){let H=S[V];for(let W in H)h(H[W].object),delete H[W];delete S[V]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let S=n[_.id];for(let V in S){let H=S[V];for(let W in H)h(H[W].object),delete H[W];delete S[V]}delete n[_.id]}function E(_){for(let S in n){let V=n[S];if(V[_.id]===void 0)continue;let H=V[_.id];for(let W in H)h(H[W].object),delete H[W];delete V[_.id]}}function D(){q(),a=!0,r!==i&&(r=i,l(r.object))}function q(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:q,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Zg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];for(let x=0;x<f.length;x++)e.update(m,n,f[x])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $g(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==dn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let D=E===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==jn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bn&&!D)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:L,maxSamples:T}}function Jg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Kn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let w=r?0:n,v=w*4,M=p.clippingState||null;c.value=M,M=h(m,f,v,d);for(let L=0;L!==v;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,M=d;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(w,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function jg(s){let t=new WeakMap;function e(a,o){return o===ll?a.mapping=Rs:o===cl&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ll||o===cl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Hl(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fs=class extends Co{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,eu=[.125,.215,.35,.446,.526,.582],zi=20,Ga=new Fs,nu=new Ft,Wa=null,Xa=0,qa=0,Ya=!1,ki=(1+Math.sqrt(5))/2,ys=1/ki,iu=[new P(-ki,ys,0),new P(ki,ys,0),new P(-ys,0,ki),new P(ys,0,ki),new P(0,ki,-ys),new P(0,ki,ys),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,Xa,qa),this._renderer.xr.enabled=Ya,t.scissorTest=!1,oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:Ir,format:dn,colorSpace:Be,depthBuffer:!1},i=su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=t0(r,t,e)}return i}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,n,i){let o=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nu),h.toneMapping=Dn,h.autoClear=!1;let d=new pn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new _e(new vr,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(nu),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):w===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let v=this._cubeSize;oo(i,w*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Rs||t.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new _e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ga)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=iu[(i-r-1)%iu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],w=0;for(let E=0;E<zi;++E){let D=E/x,q=Math.exp(-D*D/2);p.push(q),E===0?w+=q:E<g&&(w+=2*q)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let M=this._sizeLods[i],L=3*M*(i>v-bs?i-v+bs:0),T=4*(this._cubeSize-M);oo(e,L,T,3*M,2*M),c.setRenderTarget(e),c.render(u,Ga)}};function Qg(s){let t=[],e=[],n=[],i=s,r=s-bs+1+eu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-bs?c=eu[a-s+bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*d),v=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,D=T>2?0:-1,q=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];w.set(q,x*m*T),v.set(f,g*m*T);let _=[T,T,T,T,T,T];M.set(_,p*m*T)}let L=new Ce;L.setAttribute("position",new Te(w,x)),L.setAttribute("uv",new Te(v,g)),L.setAttribute("faceIndex",new Te(M,p)),t.push(L),i>bs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function su(s,t,e){let n=new Qn(s,t,e);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function t0(s,t,e){let n=new Float32Array(zi),i=new P(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ru(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ou(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function e0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ll||c===cl,h=c===Rs||c===Cs;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Bs(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Bs(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function i0(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let v=0,M=w.length;v<M;v+=3){let L=w[v+0],T=w[v+1],E=w[v+2];f.push(L,T,T,E,E,L)}}else if(m!==void 0){let w=m.array;x=m.version;for(let v=0,M=w.length/3-1;v<M;v+=3){let L=v+0,T=v+1,E=v+2;f.push(L,T,T,E,E,L)}}else return;let g=new(af(f)?Ro:Us)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function s0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w];for(let w=0;w<x.length;w++)e.update(p,n,x[w])}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function o0(s,t,e){let n=new WeakMap,i=new ge;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let q=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",q)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*L*4*u),E=new Eo(T,M,L,u);E.type=bn,E.needsUpdate=!0;let D=v*4;for(let _=0;_<u;_++){let S=g[_],V=p[_],H=w[_],W=M*L*4*_;for(let st=0;st<S.count;st++){let K=st*D;d===!0&&(i.fromBufferAttribute(S,st),T[W+K+0]=i.x,T[W+K+1]=i.y,T[W+K+2]=i.z,T[W+K+3]=0),m===!0&&(i.fromBufferAttribute(V,st),T[W+K+4]=i.x,T[W+K+5]=i.y,T[W+K+6]=i.z,T[W+K+7]=0),x===!0&&(i.fromBufferAttribute(H,st),T[W+K+8]=i.x,T[W+K+9]=i.y,T[W+K+10]=i.z,T[W+K+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new jt(M,L)},n.set(o,f),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function a0(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Po=class extends He{constructor(t,e,n,i,r,a,o,c,l,h=Ss){if(h!==Ss&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Hi),n===void 0&&h===Ps&&(n=Is),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=c!==void 0?c:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},uf=new He,au=new Po(1,1),ff=new Eo,df=new Bl,pf=new Io,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function qs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=lu[i];if(r===void 0&&(r=new Float32Array(i),lu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ta(s,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function l0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function h0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function u0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function f0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;fu.set(n),s.uniformMatrix2fv(this.addr,!1,fu),Ne(e,n)}}function d0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;uu.set(n),s.uniformMatrix3fv(this.addr,!1,uu),Ne(e,n)}}function p0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;hu.set(n),s.uniformMatrix4fv(this.addr,!1,hu),Ne(e,n)}}function m0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function g0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function x0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function y0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function w0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(au.compareFunction=rf,r=au):r=uf,e.setTexture2D(t||r,i)}function S0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||df,i)}function T0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pf,i)}function A0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ff,i)}function E0(s){switch(s){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return y0;case 36294:return v0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function R0(s,t){s.uniform1fv(this.addr,t)}function C0(s,t){let e=qs(t,this.size,2);s.uniform2fv(this.addr,e)}function I0(s,t){let e=qs(t,this.size,3);s.uniform3fv(this.addr,e)}function P0(s,t){let e=qs(t,this.size,4);s.uniform4fv(this.addr,e)}function L0(s,t){let e=qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function D0(s,t){let e=qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function N0(s,t){let e=qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function U0(s,t){s.uniform1iv(this.addr,t)}function O0(s,t){s.uniform2iv(this.addr,t)}function k0(s,t){s.uniform3iv(this.addr,t)}function F0(s,t){s.uniform4iv(this.addr,t)}function B0(s,t){s.uniform1uiv(this.addr,t)}function z0(s,t){s.uniform2uiv(this.addr,t)}function H0(s,t){s.uniform3uiv(this.addr,t)}function V0(s,t){s.uniform4uiv(this.addr,t)}function G0(s,t,e){let n=this.cache,i=t.length,r=ta(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||uf,r[a])}function W0(s,t,e){let n=this.cache,i=t.length,r=ta(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||df,r[a])}function X0(s,t,e){let n=this.cache,i=t.length,r=ta(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||pf,r[a])}function q0(s,t,e){let n=this.cache,i=t.length,r=ta(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ff,r[a])}function Y0(s){switch(s){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return O0;case 35668:case 35672:return k0;case 35669:case 35673:return F0;case 5125:return B0;case 36294:return z0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}},Wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Ka=/(\w+)(\])?(\[|\.)?/g;function du(s,t){s.seq.push(t),s.map[t.id]=t}function K0(s,t,e){let n=s.name,i=n.length;for(Ka.lastIndex=0;;){let r=Ka.exec(n),a=Ka.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){du(e,l===void 0?new Vl(o,s,t):new Gl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Wl(o),du(e,u)),e=u}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);K0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function pu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Z0=37297,$0=0;function J0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function j0(s){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(s),n;switch(t===e?n="":t===So&&e===wo?n="LinearDisplayP3ToLinearSRGB":t===wo&&e===So&&(n="LinearSRGBToLinearDisplayP3"),s){case Be:case jo:return[n,"LinearTransferOETF"];case We:case Ac:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function mu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+J0(s.getShaderSource(t),a)}else return i}function Q0(s,t){let e=j0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function tx(s,t){let e;switch(t){case cd:e="Linear";break;case hd:e="Reinhard";break;case ud:e="Cineon";break;case xc:e="ACESFilmic";break;case dd:e="AgX";break;case pd:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ao=new P;function ex(){pe.getLuminanceCoefficients(ao);let s=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function ix(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function cr(s){return s!==""}function gu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(s){return s.replace(rx,ax)}var ox=new Map;function ax(s,t){let e=Qt[t];if(e===void 0){let n=ox.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(s){return s.replace(lx,cx)}function cx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function hx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function ux(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function dx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xu:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function px(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function mx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=hx(e),l=ux(e),h=fx(e),u=dx(e),f=px(e),d=nx(e),m=ix(r),x=i.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(g=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=Xl(a),a=gu(a,e),a=xu(a,e),o=Xl(o),o=gu(o,e),o=xu(o,e),a=_u(a),o=_u(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+g+a,M=w+p+o,L=pu(i,i.VERTEX_SHADER,v),T=pu(i,i.FRAGMENT_SHADER,M);i.attachShader(x,L),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(S){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),H=i.getShaderInfoLog(L).trim(),W=i.getShaderInfoLog(T).trim(),st=!0,K=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(st=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,L,T);else{let at=mu(i,L,"vertex"),j=mu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+V+`
`+at+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||W==="")&&(K=!1);K&&(S.diagnostics={runnable:st,programLog:V,vertexShader:{log:H,prefix:g},fragmentShader:{log:W,prefix:p}})}i.deleteShader(L),i.deleteShader(T),D=new As(i,x),q=sx(i,x)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let q;this.getAttributes=function(){return q===void 0&&E(this),q};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,Z0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}var gx=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yl(t),e.set(t,n)),n}},Yl=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(s,t,e,n,i,r,a){let o=new yr,c=new ql,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures,m=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,V,H,W){let st=H.fog,K=W.geometry,at=_.isMeshStandardMaterial?H.environment:null,j=(_.isMeshStandardMaterial?e:t).get(_.envMap||at),Mt=j&&j.mapping===$o?j.image.height:null,Tt=x[_.type];_.precision!==null&&(m=i.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let Dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ue=Dt!==void 0?Dt.length:0,me=0;K.morphAttributes.position!==void 0&&(me=1),K.morphAttributes.normal!==void 0&&(me=2),K.morphAttributes.color!==void 0&&(me=3);let et,ht,Ct,bt;if(Tt){let Ee=Ln[Tt];et=Ee.vertexShader,ht=Ee.fragmentShader}else et=_.vertexShader,ht=_.fragmentShader,c.update(_),Ct=c.getVertexShaderID(_),bt=c.getFragmentShaderID(_);let Ot=s.getRenderTarget(),Bt=W.isInstancedMesh===!0,ie=W.isBatchedMesh===!0,fe=!!_.map,te=!!_.matcap,R=!!j,Pe=!!_.aoMap,ee=!!_.lightMap,le=!!_.bumpMap,Ht=!!_.normalMap,ce=!!_.displacementMap,Wt=!!_.emissiveMap,A=!!_.metalnessMap,y=!!_.roughnessMap,F=_.anisotropy>0,Q=_.clearcoat>0,ot=_.dispersion>0,tt=_.iridescence>0,Lt=_.sheen>0,pt=_.transmission>0,At=F&&!!_.anisotropyMap,se=Q&&!!_.clearcoatMap,ut=Q&&!!_.clearcoatNormalMap,It=Q&&!!_.clearcoatRoughnessMap,kt=tt&&!!_.iridescenceMap,Gt=tt&&!!_.iridescenceThicknessMap,Et=Lt&&!!_.sheenColorMap,re=Lt&&!!_.sheenRoughnessMap,Yt=!!_.specularMap,Jt=!!_.specularColorMap,C=!!_.specularIntensityMap,St=pt&&!!_.transmissionMap,J=pt&&!!_.thicknessMap,it=!!_.gradientMap,dt=!!_.alphaMap,wt=_.alphaTest>0,oe=!!_.alphaHash,ve=!!_.extensions,we=Dn;_.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(we=s.toneMapping);let he={shaderID:Tt,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:ht,defines:_.defines,customVertexShaderID:Ct,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:ie,batchingColor:ie&&W._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&W.instanceColor!==null,instancingMorph:Bt&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Be,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:te,envMap:R,envMapMode:R&&j.mapping,envMapCubeUVHeight:Mt,aoMap:Pe,lightMap:ee,bumpMap:le,normalMap:Ht,displacementMap:d&&ce,emissiveMap:Wt,normalMapObjectSpace:Ht&&_.normalMapType===yd,normalMapTangentSpace:Ht&&_.normalMapType===sf,metalnessMap:A,roughnessMap:y,anisotropy:F,anisotropyMap:At,clearcoat:Q,clearcoatMap:se,clearcoatNormalMap:ut,clearcoatRoughnessMap:It,dispersion:ot,iridescence:tt,iridescenceMap:kt,iridescenceThicknessMap:Gt,sheen:Lt,sheenColorMap:Et,sheenRoughnessMap:re,specularMap:Yt,specularColorMap:Jt,specularIntensityMap:C,transmission:pt,transmissionMap:St,thicknessMap:J,gradientMap:it,opaque:_.transparent===!1&&_.blending===ws&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:wt,alphaHash:oe,combine:_.combine,mapUv:fe&&g(_.map.channel),aoMapUv:Pe&&g(_.aoMap.channel),lightMapUv:ee&&g(_.lightMap.channel),bumpMapUv:le&&g(_.bumpMap.channel),normalMapUv:Ht&&g(_.normalMap.channel),displacementMapUv:ce&&g(_.displacementMap.channel),emissiveMapUv:Wt&&g(_.emissiveMap.channel),metalnessMapUv:A&&g(_.metalnessMap.channel),roughnessMapUv:y&&g(_.roughnessMap.channel),anisotropyMapUv:At&&g(_.anisotropyMap.channel),clearcoatMapUv:se&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&g(_.sheenRoughnessMap.channel),specularMapUv:Yt&&g(_.specularMap.channel),specularColorMapUv:Jt&&g(_.specularColorMap.channel),specularIntensityMapUv:C&&g(_.specularIntensityMap.channel),transmissionMapUv:St&&g(_.transmissionMap.channel),thicknessMapUv:J&&g(_.thicknessMap.channel),alphaMapUv:dt&&g(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ht||F),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(fe||dt),fog:!!st,useFog:_.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:W.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ve&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&_.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function w(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let V in _.defines)S.push(V),S.push(_.defines[V]);return _.isRawShaderMaterial===!1&&(v(S,_),M(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),_.push(o.mask)}function L(_){let S=x[_.type],V;if(S){let H=Ln[S];V=ap.clone(H.uniforms)}else V=_.uniforms;return V}function T(_,S){let V;for(let H=0,W=h.length;H<W;H++){let st=h[H];if(st.cacheKey===S){V=st,++V.usedTimes;break}}return V===void 0&&(V=new mx(s,S,_,r),h.push(V)),V}function E(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function D(_){c.remove(_)}function q(){c.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:L,acquireProgram:T,releaseProgram:E,releaseShaderCache:D,programs:h,dispose:q}}function _x(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function yx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||yx),n.length>1&&n.sort(f||vu),i.length>1&&i.sort(f||vu)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function vx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Mu,s.set(n,[a])):i>=r.length?(a=new Mu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function bx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var wx=0;function Sx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tx(s){let t=new Mx,e=bx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new Kt,a=new Kt;function o(l){let h=0,u=0,f=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,w=0,v=0,M=0,L=0,T=0,E=0;l.sort(Sx);for(let q=0,_=l.length;q<_;q++){let S=l[q],V=S.color,H=S.intensity,W=S.distance,st=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=V.r*H,u+=V.g*H,f+=V.b*H;else if(S.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(S.sh.coefficients[K],H);E++}else if(S.isDirectionalLight){let K=t.get(S);if(K.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let at=S.shadow,j=e.get(S);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=S.shadow.matrix,w++}n.directional[d]=K,d++}else if(S.isSpotLight){let K=t.get(S);K.position.setFromMatrixPosition(S.matrixWorld),K.color.copy(V).multiplyScalar(H),K.distance=W,K.coneCos=Math.cos(S.angle),K.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),K.decay=S.decay,n.spot[x]=K;let at=S.shadow;if(S.map&&(n.spotLightMap[L]=S.map,L++,at.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[x]=at.matrix,S.castShadow){let j=e.get(S);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=st,M++}x++}else if(S.isRectAreaLight){let K=t.get(S);K.color.copy(V).multiplyScalar(H),K.halfWidth.set(S.width*.5,0,0),K.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=K,g++}else if(S.isPointLight){let K=t.get(S);if(K.color.copy(S.color).multiplyScalar(S.intensity),K.distance=S.distance,K.decay=S.decay,S.castShadow){let at=S.shadow,j=e.get(S);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=S.shadow.matrix,v++}n.point[m]=K,m++}else if(S.isHemisphereLight){let K=t.get(S);K.skyColor.copy(S.color).multiplyScalar(H),K.groundColor.copy(S.groundColor).multiplyScalar(H),n.hemi[p]=K,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==v||D.numSpotShadows!==M||D.numSpotMaps!==L||D.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=v,D.numSpotShadows=M,D.numSpotMaps=L,D.numLightProbes=E,n.version=wx++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let v=l[p];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function bu(s){let t=new Tx(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ax(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new bu(s),t.set(i,[o])):r>=a.length?(o=new bu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kl=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Cx(s,t,e){let n=new Mr,i=new jt,r=new jt,a=new ge,o=new Kl({depthPacking:_d}),c=new Zl,l={},h=e.maxTextureSize,u={[Nn]:Ze,[Ze]:Nn,[qe]:qe},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Ex,fragmentShader:Rx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let p=this.type;this.render=function(T,E,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let q=s.getRenderTarget(),_=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),V=s.state;V.setBlending(yi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let H=p!==Yn&&this.type===Yn,W=p===Yn&&this.type!==Yn;for(let st=0,K=T.length;st<K;st++){let at=T[st],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let Mt=j.getFrameExtents();if(i.multiply(Mt),r.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Mt.x),i.x=r.x*Mt.x,j.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Mt.y),i.y=r.y*Mt.y,j.mapSize.y=r.y)),j.map===null||H===!0||W===!0){let Dt=this.type!==Yn?{minFilter:Ye,magFilter:Ye}:{};j.map!==null&&j.map.dispose(),j.map=new Qn(i.x,i.y,Dt),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();let Tt=j.getViewportCount();for(let Dt=0;Dt<Tt;Dt++){let ue=j.getViewport(Dt);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),V.viewport(a),j.updateMatrices(at,Dt),n=j.getFrustum(),M(E,D,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===Yn&&w(j,D),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(q,_,S)};function w(T,E){let D=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,D,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,D,d,x,null)}function v(T,E,D,q){let _=null,S=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)_=S;else if(_=D.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let V=_.uuid,H=E.uuid,W=l[V];W===void 0&&(W={},l[V]=W);let st=W[H];st===void 0&&(st=_.clone(),W[H]=st,E.addEventListener("dispose",L)),_=st}if(_.visible=E.visible,_.wireframe=E.wireframe,q===Yn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=s.properties.get(_);V.light=D}return _}function M(T,E,D,q,_){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Yn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let H=t.update(T),W=T.material;if(Array.isArray(W)){let st=H.groups;for(let K=0,at=st.length;K<at;K++){let j=st[K],Mt=W[j.materialIndex];if(Mt&&Mt.visible){let Tt=v(T,Mt,q,_);T.onBeforeShadow(s,T,E,D,H,Tt,j),s.renderBufferDirect(D,null,H,Tt,T,j),T.onAfterShadow(s,T,E,D,H,Tt,j)}}}else if(W.visible){let st=v(T,W,q,_);T.onBeforeShadow(s,T,E,D,H,st,null),s.renderBufferDirect(D,null,H,st,T,null),T.onAfterShadow(s,T,E,D,H,st,null)}}let V=T.children;for(let H=0,W=V.length;H<W;H++)M(V[H],E,D,q,_)}function L(T){T.target.removeEventListener("dispose",L);for(let D in l){let q=l[D],_=T.target.uuid;_ in q&&(q[_].dispose(),delete q[_])}}}var Ix={[el]:nl,[il]:ol,[sl]:al,[Es]:rl,[nl]:el,[ol]:il,[al]:sl,[rl]:Es};function Px(s){function t(){let C=!1,St=new ge,J=null,it=new ge(0,0,0,0);return{setMask:function(dt){J!==dt&&!C&&(s.colorMask(dt,dt,dt,dt),J=dt)},setLocked:function(dt){C=dt},setClear:function(dt,wt,oe,ve,we){we===!0&&(dt*=ve,wt*=ve,oe*=ve),St.set(dt,wt,oe,ve),it.equals(St)===!1&&(s.clearColor(dt,wt,oe,ve),it.copy(St))},reset:function(){C=!1,J=null,it.set(-1,0,0,0)}}}function e(){let C=!1,St=!1,J=null,it=null,dt=null;return{setReversed:function(wt){St=wt},setTest:function(wt){wt?Ct(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(wt){J!==wt&&!C&&(s.depthMask(wt),J=wt)},setFunc:function(wt){if(St&&(wt=Ix[wt]),it!==wt){switch(wt){case el:s.depthFunc(s.NEVER);break;case nl:s.depthFunc(s.ALWAYS);break;case il:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case sl:s.depthFunc(s.EQUAL);break;case rl:s.depthFunc(s.GEQUAL);break;case ol:s.depthFunc(s.GREATER);break;case al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=wt}},setLocked:function(wt){C=wt},setClear:function(wt){dt!==wt&&(s.clearDepth(wt),dt=wt)},reset:function(){C=!1,J=null,it=null,dt=null}}}function n(){let C=!1,St=null,J=null,it=null,dt=null,wt=null,oe=null,ve=null,we=null;return{setTest:function(he){C||(he?Ct(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(he){St!==he&&!C&&(s.stencilMask(he),St=he)},setFunc:function(he,Ee,sn){(J!==he||it!==Ee||dt!==sn)&&(s.stencilFunc(he,Ee,sn),J=he,it=Ee,dt=sn)},setOp:function(he,Ee,sn){(wt!==he||oe!==Ee||ve!==sn)&&(s.stencilOp(he,Ee,sn),wt=he,oe=Ee,ve=sn)},setLocked:function(he){C=he},setClear:function(he){we!==he&&(s.clearStencil(he),we=he)},reset:function(){C=!1,St=null,J=null,it=null,dt=null,wt=null,oe=null,ve=null,we=null}}}let i=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],d=null,m=!1,x=null,g=null,p=null,w=null,v=null,M=null,L=null,T=new Ft(0,0,0),E=0,D=!1,q=null,_=null,S=null,V=null,H=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,K=0,at=s.getParameter(s.VERSION);at.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(at)[1]),st=K>=1):at.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),st=K>=2);let j=null,Mt={},Tt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),ue=new ge().fromArray(Tt),me=new ge().fromArray(Dt);function et(C,St,J,it){let dt=new Uint8Array(4),wt=s.createTexture();s.bindTexture(C,wt),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let oe=0;oe<J;oe++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(St+oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return wt}let ht={};ht[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ct(s.DEPTH_TEST),r.setFunc(Es),ee(!1),le(Rh),Ct(s.CULL_FACE),R(yi);function Ct(C){l[C]!==!0&&(s.enable(C),l[C]=!0)}function bt(C){l[C]!==!1&&(s.disable(C),l[C]=!1)}function Ot(C,St){return h[C]!==St?(s.bindFramebuffer(C,St),h[C]=St,C===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=St),C===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=St),!0):!1}function Bt(C,St){let J=f,it=!1;if(C){J=u.get(St),J===void 0&&(J=[],u.set(St,J));let dt=C.textures;if(J.length!==dt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,oe=dt.length;wt<oe;wt++)J[wt]=s.COLOR_ATTACHMENT0+wt;J.length=dt.length,it=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,it=!0);it&&s.drawBuffers(J)}function ie(C){return d!==C?(s.useProgram(C),d=C,!0):!1}let fe={[Fi]:s.FUNC_ADD,[Xf]:s.FUNC_SUBTRACT,[qf]:s.FUNC_REVERSE_SUBTRACT};fe[Yf]=s.MIN,fe[Kf]=s.MAX;let te={[Zf]:s.ZERO,[gc]:s.ONE,[$f]:s.SRC_COLOR,[tl]:s.SRC_ALPHA,[nd]:s.SRC_ALPHA_SATURATE,[td]:s.DST_COLOR,[jf]:s.DST_ALPHA,[Jf]:s.ONE_MINUS_SRC_COLOR,[mr]:s.ONE_MINUS_SRC_ALPHA,[ed]:s.ONE_MINUS_DST_COLOR,[Qf]:s.ONE_MINUS_DST_ALPHA,[id]:s.CONSTANT_COLOR,[sd]:s.ONE_MINUS_CONSTANT_COLOR,[rd]:s.CONSTANT_ALPHA,[od]:s.ONE_MINUS_CONSTANT_ALPHA};function R(C,St,J,it,dt,wt,oe,ve,we,he){if(C===yi){m===!0&&(bt(s.BLEND),m=!1);return}if(m===!1&&(Ct(s.BLEND),m=!0),C!==mc){if(C!==x||he!==D){if((g!==Fi||v!==Fi)&&(s.blendEquation(s.FUNC_ADD),g=Fi,v=Fi),he)switch(C){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pr:s.blendFunc(s.ONE,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ih:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ih:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}p=null,w=null,M=null,L=null,T.set(0,0,0),E=0,x=C,D=he}return}dt=dt||St,wt=wt||J,oe=oe||it,(St!==g||dt!==v)&&(s.blendEquationSeparate(fe[St],fe[dt]),g=St,v=dt),(J!==p||it!==w||wt!==M||oe!==L)&&(s.blendFuncSeparate(te[J],te[it],te[wt],te[oe]),p=J,w=it,M=wt,L=oe),(ve.equals(T)===!1||we!==E)&&(s.blendColor(ve.r,ve.g,ve.b,we),T.copy(ve),E=we),x=C,D=!1}function Pe(C,St){C.side===qe?bt(s.CULL_FACE):Ct(s.CULL_FACE);let J=C.side===Ze;St&&(J=!J),ee(J),C.blending===ws&&C.transparent===!1?R(yi):R(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),i.setMask(C.colorWrite);let it=C.stencilWrite;a.setTest(it),it&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Ct(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(C){q!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),q=C)}function le(C){C!==Gf?(Ct(s.CULL_FACE),C!==_&&(C===Rh?s.cullFace(s.BACK):C===Wf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),_=C}function Ht(C){C!==S&&(st&&s.lineWidth(C),S=C)}function ce(C,St,J){C?(Ct(s.POLYGON_OFFSET_FILL),(V!==St||H!==J)&&(s.polygonOffset(St,J),V=St,H=J)):bt(s.POLYGON_OFFSET_FILL)}function Wt(C){C?Ct(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function A(C){C===void 0&&(C=s.TEXTURE0+W-1),j!==C&&(s.activeTexture(C),j=C)}function y(C,St,J){J===void 0&&(j===null?J=s.TEXTURE0+W-1:J=j);let it=Mt[J];it===void 0&&(it={type:void 0,texture:void 0},Mt[J]=it),(it.type!==C||it.texture!==St)&&(j!==J&&(s.activeTexture(J),j=J),s.bindTexture(C,St||ht[C]),it.type=C,it.texture=St)}function F(){let C=Mt[j];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ot(){try{s.compressedTexImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function tt(){try{s.texSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Lt(){try{s.texSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function At(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{s.texStorage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ut(){try{s.texStorage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function It(){try{s.texImage2D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Gt(C){ue.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),ue.copy(C))}function Et(C){me.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),me.copy(C))}function re(C,St){let J=c.get(St);J===void 0&&(J=new WeakMap,c.set(St,J));let it=J.get(C);it===void 0&&(it=s.getUniformBlockIndex(St,C.name),J.set(C,it))}function Yt(C,St){let it=c.get(St).get(C);o.get(St)!==it&&(s.uniformBlockBinding(St,it,C.__bindingPointIndex),o.set(St,it))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},j=null,Mt={},h={},u=new WeakMap,f=[],d=null,m=!1,x=null,g=null,p=null,w=null,v=null,M=null,L=null,T=new Ft(0,0,0),E=0,D=!1,q=null,_=null,S=null,V=null,H=null,ue.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:Ct,disable:bt,bindFramebuffer:Ot,drawBuffers:Bt,useProgram:ie,setBlending:R,setMaterial:Pe,setFlipSided:ee,setCullFace:le,setLineWidth:Ht,setPolygonOffset:ce,setScissorTest:Wt,activeTexture:A,bindTexture:y,unbindTexture:F,compressedTexImage2D:Q,compressedTexImage3D:ot,texImage2D:It,texImage3D:kt,updateUBOMapping:re,uniformBlockBinding:Yt,texStorage2D:se,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:pt,compressedTexSubImage3D:At,scissor:Gt,viewport:Et,reset:Jt}}function wu(s,t,e,n){let i=Lx(n);switch(e){case $u:return s*t;case ju:return s*t;case Qu:return s*t*2;case bc:return s*t/i.components*i.byteLength;case wc:return s*t/i.components*i.byteLength;case tf:return s*t*2/i.components*i.byteLength;case Sc:return s*t*2/i.components*i.byteLength;case Ju:return s*t*3/i.components*i.byteLength;case dn:return s*t*4/i.components*i.byteLength;case Tc:return s*t*4/i.components*i.byteLength;case go:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _o:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(s,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(s,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vo:case Pl:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ef:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Nl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lx(s){switch(s){case jn:case Yu:return{byteLength:1,components:1};case xr:case Ku:case Ir:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Hi:case yc:case bn:return{byteLength:4,components:1};case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Dx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return d?new OffscreenCanvas(A,y):_r("canvas")}function x(A,y,F){let Q=1,ot=Wt(A);if((ot.width>F||ot.height>F)&&(Q=F/Math.max(ot.width,ot.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let tt=Math.floor(Q*ot.width),Lt=Math.floor(Q*ot.height);u===void 0&&(u=m(tt,Lt));let pt=y?m(tt,Lt):u;return pt.width=tt,pt.height=Lt,pt.getContext("2d").drawImage(A,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Lt+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),A;return A}function g(A){return A.generateMipmaps&&A.minFilter!==Ye&&A.minFilter!==ke}function p(A){s.generateMipmap(A)}function w(A,y,F,Q,ot=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt=y;if(y===s.RED&&(F===s.FLOAT&&(tt=s.R32F),F===s.HALF_FLOAT&&(tt=s.R16F),F===s.UNSIGNED_BYTE&&(tt=s.R8)),y===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(tt=s.R8UI),F===s.UNSIGNED_SHORT&&(tt=s.R16UI),F===s.UNSIGNED_INT&&(tt=s.R32UI),F===s.BYTE&&(tt=s.R8I),F===s.SHORT&&(tt=s.R16I),F===s.INT&&(tt=s.R32I)),y===s.RG&&(F===s.FLOAT&&(tt=s.RG32F),F===s.HALF_FLOAT&&(tt=s.RG16F),F===s.UNSIGNED_BYTE&&(tt=s.RG8)),y===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(tt=s.RG8UI),F===s.UNSIGNED_SHORT&&(tt=s.RG16UI),F===s.UNSIGNED_INT&&(tt=s.RG32UI),F===s.BYTE&&(tt=s.RG8I),F===s.SHORT&&(tt=s.RG16I),F===s.INT&&(tt=s.RG32I)),y===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),F===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),F===s.UNSIGNED_INT&&(tt=s.RGB32UI),F===s.BYTE&&(tt=s.RGB8I),F===s.SHORT&&(tt=s.RGB16I),F===s.INT&&(tt=s.RGB32I)),y===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),F===s.UNSIGNED_INT&&(tt=s.RGBA32UI),F===s.BYTE&&(tt=s.RGBA8I),F===s.SHORT&&(tt=s.RGBA16I),F===s.INT&&(tt=s.RGBA32I)),y===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),y===s.RGBA){let Lt=ot?bo:pe.getTransfer(Q);F===s.FLOAT&&(tt=s.RGBA32F),F===s.HALF_FLOAT&&(tt=s.RGBA16F),F===s.UNSIGNED_BYTE&&(tt=Lt===Se?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(A,y){let F;return A?y===null||y===Hi||y===Is?F=s.DEPTH24_STENCIL8:y===bn?F=s.DEPTH32F_STENCIL8:y===xr&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hi||y===Is?F=s.DEPTH_COMPONENT24:y===bn?F=s.DEPTH_COMPONENT32F:y===xr&&(F=s.DEPTH_COMPONENT16),F}function M(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==ke?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=A.target;y.removeEventListener("dispose",L),E(y),y.isVideoTexture&&h.delete(y)}function T(A){let y=A.target;y.removeEventListener("dispose",T),q(y)}function E(A){let y=n.get(A);if(y.__webglInit===void 0)return;let F=A.source,Q=f.get(F);if(Q){let ot=Q[y.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&D(A),Object.keys(Q).length===0&&f.delete(F)}n.remove(A)}function D(A){let y=n.get(A);s.deleteTexture(y.__webglTexture);let F=A.source,Q=f.get(F);delete Q[y.__cacheKey],a.memory.textures--}function q(A){let y=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ot=0;ot<y.__webglFramebuffer[Q].length;ot++)s.deleteFramebuffer(y.__webglFramebuffer[Q][ot]);else s.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[Q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=A.textures;for(let Q=0,ot=F.length;Q<ot;Q++){let tt=n.get(F[Q]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(F[Q])}n.remove(A)}let _=0;function S(){_=0}function V(){let A=_;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),_+=1,A}function H(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function W(A,y){let F=n.get(A);if(A.isVideoTexture&&Ht(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(F,A,y);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+y)}function st(A,y){let F=n.get(A);if(A.version>0&&F.__version!==A.version){me(F,A,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+y)}function K(A,y){let F=n.get(A);if(A.version>0&&F.__version!==A.version){me(F,A,y);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+y)}function at(A,y){let F=n.get(A);if(A.version>0&&F.__version!==A.version){et(F,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+y)}let j={[Jn]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[gr]:s.MIRRORED_REPEAT},Mt={[Ye]:s.NEAREST,[_c]:s.NEAREST_MIPMAP_NEAREST,[Ms]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[hr]:s.LINEAR_MIPMAP_NEAREST,[fn]:s.LINEAR_MIPMAP_LINEAR},Tt={[vd]:s.NEVER,[Ad]:s.ALWAYS,[Md]:s.LESS,[rf]:s.LEQUAL,[bd]:s.EQUAL,[Td]:s.GEQUAL,[wd]:s.GREATER,[Sd]:s.NOTEQUAL};function Dt(A,y){if(y.type===bn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ke||y.magFilter===hr||y.magFilter===Ms||y.magFilter===fn||y.minFilter===ke||y.minFilter===hr||y.minFilter===Ms||y.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,j[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,j[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,j[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Mt[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Mt[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ye||y.minFilter!==Ms&&y.minFilter!==fn||y.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ue(A,y){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",L));let Q=y.source,ot=f.get(Q);ot===void 0&&(ot={},f.set(Q,ot));let tt=H(y);if(tt!==A.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ot[tt].usedTimes++;let Lt=ot[A.__cacheKey];Lt!==void 0&&(ot[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&D(y)),A.__cacheKey=tt,A.__webglTexture=ot[tt].texture}return F}function me(A,y,F){let Q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=s.TEXTURE_3D);let ot=ue(A,y),tt=y.source;e.bindTexture(Q,A.__webglTexture,s.TEXTURE0+F);let Lt=n.get(tt);if(tt.version!==Lt.__version||ot===!0){e.activeTexture(s.TEXTURE0+F);let pt=pe.getPrimaries(pe.workingColorSpace),At=y.colorSpace===xi?null:pe.getPrimaries(y.colorSpace),se=y.colorSpace===xi||pt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ut=x(y.image,!1,i.maxTextureSize);ut=ce(y,ut);let It=r.convert(y.format,y.colorSpace),kt=r.convert(y.type),Gt=w(y.internalFormat,It,kt,y.colorSpace,y.isVideoTexture);Dt(Q,y);let Et,re=y.mipmaps,Yt=y.isVideoTexture!==!0,Jt=Lt.__version===void 0||ot===!0,C=tt.dataReady,St=M(y,ut);if(y.isDepthTexture)Gt=v(y.format===Ps,y.type),Jt&&(Yt?e.texStorage2D(s.TEXTURE_2D,1,Gt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Gt,ut.width,ut.height,0,It,kt,null));else if(y.isDataTexture)if(re.length>0){Yt&&Jt&&e.texStorage2D(s.TEXTURE_2D,St,Gt,re[0].width,re[0].height);for(let J=0,it=re.length;J<it;J++)Et=re[J],Yt?C&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Et.width,Et.height,It,kt,Et.data):e.texImage2D(s.TEXTURE_2D,J,Gt,Et.width,Et.height,0,It,kt,Et.data);y.generateMipmaps=!1}else Yt?(Jt&&e.texStorage2D(s.TEXTURE_2D,St,Gt,ut.width,ut.height),C&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut.width,ut.height,It,kt,ut.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,ut.width,ut.height,0,It,kt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Yt&&Jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Gt,re[0].width,re[0].height,ut.depth);for(let J=0,it=re.length;J<it;J++)if(Et=re[J],y.format!==dn)if(It!==null)if(Yt){if(C)if(y.layerUpdates.size>0){let dt=wu(Et.width,Et.height,y.format,y.type);for(let wt of y.layerUpdates){let oe=Et.data.subarray(wt*dt/Et.data.BYTES_PER_ELEMENT,(wt+1)*dt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,wt,Et.width,Et.height,1,It,oe,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ut.depth,It,Et.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Gt,Et.width,Et.height,ut.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?C&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ut.depth,It,kt,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,Gt,Et.width,Et.height,ut.depth,0,It,kt,Et.data)}else{Yt&&Jt&&e.texStorage2D(s.TEXTURE_2D,St,Gt,re[0].width,re[0].height);for(let J=0,it=re.length;J<it;J++)Et=re[J],y.format!==dn?It!==null?Yt?C&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Et.width,Et.height,It,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,J,Gt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?C&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Et.width,Et.height,It,kt,Et.data):e.texImage2D(s.TEXTURE_2D,J,Gt,Et.width,Et.height,0,It,kt,Et.data)}else if(y.isDataArrayTexture)if(Yt){if(Jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Gt,ut.width,ut.height,ut.depth),C)if(y.layerUpdates.size>0){let J=wu(ut.width,ut.height,y.format,y.type);for(let it of y.layerUpdates){let dt=ut.data.subarray(it*J/ut.data.BYTES_PER_ELEMENT,(it+1)*J/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,It,kt,dt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,It,kt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,ut.width,ut.height,ut.depth,0,It,kt,ut.data);else if(y.isData3DTexture)Yt?(Jt&&e.texStorage3D(s.TEXTURE_3D,St,Gt,ut.width,ut.height,ut.depth),C&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,It,kt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,ut.width,ut.height,ut.depth,0,It,kt,ut.data);else if(y.isFramebufferTexture){if(Jt)if(Yt)e.texStorage2D(s.TEXTURE_2D,St,Gt,ut.width,ut.height);else{let J=ut.width,it=ut.height;for(let dt=0;dt<St;dt++)e.texImage2D(s.TEXTURE_2D,dt,Gt,J,it,0,It,kt,null),J>>=1,it>>=1}}else if(re.length>0){if(Yt&&Jt){let J=Wt(re[0]);e.texStorage2D(s.TEXTURE_2D,St,Gt,J.width,J.height)}for(let J=0,it=re.length;J<it;J++)Et=re[J],Yt?C&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,It,kt,Et):e.texImage2D(s.TEXTURE_2D,J,Gt,It,kt,Et);y.generateMipmaps=!1}else if(Yt){if(Jt){let J=Wt(ut);e.texStorage2D(s.TEXTURE_2D,St,Gt,J.width,J.height)}C&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,kt,ut)}else e.texImage2D(s.TEXTURE_2D,0,Gt,It,kt,ut);g(y)&&p(Q),Lt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function et(A,y,F){if(y.image.length!==6)return;let Q=ue(A,y),ot=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);let tt=n.get(ot);if(ot.version!==tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);let Lt=pe.getPrimaries(pe.workingColorSpace),pt=y.colorSpace===xi?null:pe.getPrimaries(y.colorSpace),At=y.colorSpace===xi||Lt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let se=y.isCompressedTexture||y.image[0].isCompressedTexture,ut=y.image[0]&&y.image[0].isDataTexture,It=[];for(let it=0;it<6;it++)!se&&!ut?It[it]=x(y.image[it],!0,i.maxCubemapSize):It[it]=ut?y.image[it].image:y.image[it],It[it]=ce(y,It[it]);let kt=It[0],Gt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),re=w(y.internalFormat,Gt,Et,y.colorSpace),Yt=y.isVideoTexture!==!0,Jt=tt.__version===void 0||Q===!0,C=ot.dataReady,St=M(y,kt);Dt(s.TEXTURE_CUBE_MAP,y);let J;if(se){Yt&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,re,kt.width,kt.height);for(let it=0;it<6;it++){J=It[it].mipmaps;for(let dt=0;dt<J.length;dt++){let wt=J[dt];y.format!==dn?Gt!==null?Yt?C&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,0,0,wt.width,wt.height,Gt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,re,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,0,0,wt.width,wt.height,Gt,Et,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,re,wt.width,wt.height,0,Gt,Et,wt.data)}}}else{if(J=y.mipmaps,Yt&&Jt){J.length>0&&St++;let it=Wt(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,re,it.width,it.height)}for(let it=0;it<6;it++)if(ut){Yt?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It[it].width,It[it].height,Gt,Et,It[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,re,It[it].width,It[it].height,0,Gt,Et,It[it].data);for(let dt=0;dt<J.length;dt++){let oe=J[dt].image[it].image;Yt?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,0,0,oe.width,oe.height,Gt,Et,oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,re,oe.width,oe.height,0,Gt,Et,oe.data)}}else{Yt?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Gt,Et,It[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,re,Gt,Et,It[it]);for(let dt=0;dt<J.length;dt++){let wt=J[dt];Yt?C&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,0,0,Gt,Et,wt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,re,Gt,Et,wt.image[it])}}}g(y)&&p(s.TEXTURE_CUBE_MAP),tt.__version=ot.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ht(A,y,F,Q,ot,tt){let Lt=r.convert(F.format,F.colorSpace),pt=r.convert(F.type),At=w(F.internalFormat,Lt,pt,F.colorSpace);if(!n.get(y).__hasExternalTextures){let ut=Math.max(1,y.width>>tt),It=Math.max(1,y.height>>tt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,At,ut,It,y.depth,0,Lt,pt,null):e.texImage2D(ot,tt,At,ut,It,0,Lt,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),le(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ot,n.get(F).__webglTexture,0,ee(y)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ot,n.get(F).__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(A,y,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let Q=y.depthTexture,ot=Q&&Q.isDepthTexture?Q.type:null,tt=v(y.stencilBuffer,ot),Lt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=ee(y);le(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,tt,y.width,y.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,tt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,tt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,A)}else{let Q=y.textures;for(let ot=0;ot<Q.length;ot++){let tt=Q[ot],Lt=r.convert(tt.format,tt.colorSpace),pt=r.convert(tt.type),At=w(tt.internalFormat,Lt,pt,tt.colorSpace),se=ee(y);F&&le(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,At,y.width,y.height):le(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,At,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,At,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);let Q=n.get(y.depthTexture).__webglTexture,ot=ee(y);if(y.depthTexture.format===Ss)le(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Ps)le(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ot(A){let y=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let ot=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",ot)};Q.addEventListener("dispose",ot),y.__depthDisposeCallback=ot}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");bt(y.__webglFramebuffer,A)}else if(F){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=s.createRenderbuffer(),Ct(y.__webglDepthbuffer[Q],A,!1);else{let ot=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ct(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(A,y,F){let Q=n.get(A);y!==void 0&&ht(Q.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Ot(A)}function ie(A){let y=A.texture,F=n.get(A),Q=n.get(y);A.addEventListener("dispose",T);let ot=A.textures,tt=A.isWebGLCubeRenderTarget===!0,Lt=ot.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=y.version,a.memory.textures++),tt){F.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[pt]=[];for(let At=0;At<y.mipmaps.length;At++)F.__webglFramebuffer[pt][At]=s.createFramebuffer()}else F.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)F.__webglFramebuffer[pt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let pt=0,At=ot.length;pt<At;pt++){let se=n.get(ot[pt]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&le(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){let At=ot[pt];F.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[pt]);let se=r.convert(At.format,At.colorSpace),ut=r.convert(At.type),It=w(At.internalFormat,se,ut,At.colorSpace,A.isXRRenderTarget===!0),kt=ee(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,It,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,F.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Ct(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let At=0;At<y.mipmaps.length;At++)ht(F.__webglFramebuffer[pt][At],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,At);else ht(F.__webglFramebuffer[pt],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let pt=0,At=ot.length;pt<At;pt++){let se=ot[pt],ut=n.get(se);e.bindTexture(s.TEXTURE_2D,ut.__webglTexture),Dt(s.TEXTURE_2D,se),ht(F.__webglFramebuffer,A,se,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),g(se)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,Q.__webglTexture),Dt(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let At=0;At<y.mipmaps.length;At++)ht(F.__webglFramebuffer[At],A,y,s.COLOR_ATTACHMENT0,pt,At);else ht(F.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,pt,0);g(y)&&p(pt),e.unbindTexture()}A.depthBuffer&&Ot(A)}function fe(A){let y=A.textures;for(let F=0,Q=y.length;F<Q;F++){let ot=y[F];if(g(ot)){let tt=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Lt=n.get(ot).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}let te=[],R=[];function Pe(A){if(A.samples>0){if(le(A)===!1){let y=A.textures,F=A.width,Q=A.height,ot=s.COLOR_BUFFER_BIT,tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(A),pt=y.length>1;if(pt)for(let At=0;At<y.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let At=0;At<y.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let se=n.get(y[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,F,Q,0,0,F,Q,ot,s.NEAREST),c===!0&&(te.length=0,R.length=0,te.push(s.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push(tt),R.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let At=0;At<y.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let se=n.get(y[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,se,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ee(A){return Math.min(i.maxSamples,A.samples)}function le(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ht(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function ce(A,y){let F=A.colorSpace,Q=A.format,ot=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Be&&F!==xi&&(pe.getTransfer(F)===Se?(Q!==dn||ot!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=S,this.setTexture2D=W,this.setTexture2DArray=st,this.setTexture3D=K,this.setTextureCube=at,this.rebindTextures=Bt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=le}function Nx(s,t){function e(n,i=xi){let r,a=pe.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===vc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return s.BYTE;if(n===Ku)return s.SHORT;if(n===xr)return s.UNSIGNED_SHORT;if(n===yc)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===Ir)return s.HALF_FLOAT;if(n===$u)return s.ALPHA;if(n===Ju)return s.RGB;if(n===dn)return s.RGBA;if(n===ju)return s.LUMINANCE;if(n===Qu)return s.LUMINANCE_ALPHA;if(n===Ss)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===bc)return s.RED;if(n===wc)return s.RED_INTEGER;if(n===tf)return s.RG;if(n===Sc)return s.RG_INTEGER;if(n===Tc)return s.RGBA_INTEGER;if(n===go||n===xo||n===_o||n===yo)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===wl||n===Sl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ef||n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $l=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new He,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:Ox,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new Jl,g=e.getContextAttributes(),p=null,w=null,v=[],M=[],L=new jt,T=null,E=new Ie;E.layers.enable(1),E.viewport=new ge;let D=new Ie;D.layers.enable(2),D.viewport=new ge;let q=[E,D],_=new $l;_.layers.enable(1),_.layers.enable(2);let S=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ht=v[et];return ht===void 0&&(ht=new dr,v[et]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(et){let ht=v[et];return ht===void 0&&(ht=new dr,v[et]=ht),ht.getGripSpace()},this.getHand=function(et){let ht=v[et];return ht===void 0&&(ht=new dr,v[et]=ht),ht.getHandSpace()};function H(et){let ht=M.indexOf(et.inputSource);if(ht===-1)return;let Ct=v[ht];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,l||a),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",st);for(let et=0;et<v.length;et++){let ht=M[et];ht!==null&&(M[et]=null,v[et].disconnect(ht))}S=null,V=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,w=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",W),i.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Qn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,Ct=null,bt=null;g.depth&&(bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Ps:Ss,Ct=g.stencil?Is:Hi);let Ot={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Qn(f.textureWidth,f.textureHeight,{format:dn,type:jn,depthTexture:new Po(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(et){for(let ht=0;ht<et.removed.length;ht++){let Ct=et.removed[ht],bt=M.indexOf(Ct);bt>=0&&(M[bt]=null,v[bt].disconnect(Ct))}for(let ht=0;ht<et.added.length;ht++){let Ct=et.added[ht],bt=M.indexOf(Ct);if(bt===-1){for(let Bt=0;Bt<v.length;Bt++)if(Bt>=M.length){M.push(Ct),bt=Bt;break}else if(M[Bt]===null){M[Bt]=Ct,bt=Bt;break}if(bt===-1)break}let Ot=v[bt];Ot&&Ot.connect(Ct)}}let K=new P,at=new P;function j(et,ht,Ct){K.setFromMatrixPosition(ht.matrixWorld),at.setFromMatrixPosition(Ct.matrixWorld);let bt=K.distanceTo(at),Ot=ht.projectionMatrix.elements,Bt=Ct.projectionMatrix.elements,ie=Ot[14]/(Ot[10]-1),fe=Ot[14]/(Ot[10]+1),te=(Ot[9]+1)/Ot[5],R=(Ot[9]-1)/Ot[5],Pe=(Ot[8]-1)/Ot[0],ee=(Bt[8]+1)/Bt[0],le=ie*Pe,Ht=ie*ee,ce=bt/(-Pe+ee),Wt=ce*-Pe;if(ht.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Wt),et.translateZ(ce),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ot[10]===-1)et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let A=ie+ce,y=fe+ce,F=le-Wt,Q=Ht+(bt-Wt),ot=te*fe/y*A,tt=R*fe/y*A;et.projectionMatrix.makePerspective(F,Q,ot,tt,A,y),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Mt(et,ht){ht===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ht.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let ht=et.near,Ct=et.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),_.near=D.near=E.near=ht,_.far=D.far=E.far=Ct,(S!==_.near||V!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,V=_.far);let bt=et.parent,Ot=_.cameras;Mt(_,bt);for(let Bt=0;Bt<Ot.length;Bt++)Mt(Ot[Bt],bt);Ot.length===2?j(_,E,D):_.projectionMatrix.copy(E.projectionMatrix),Tt(et,_,bt)};function Tt(et,ht,Ct){Ct===null?et.matrix.copy(ht.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(ht.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ns*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(et){c=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Dt=null;function ue(et,ht){if(h=ht.getViewerPose(l||a),m=ht,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let bt=!1;Ct.length!==_.cameras.length&&(_.cameras.length=0,bt=!0);for(let Bt=0;Bt<Ct.length;Bt++){let ie=Ct[Bt],fe=null;if(d!==null)fe=d.getViewport(ie);else{let R=u.getViewSubImage(f,ie);fe=R.viewport,Bt===0&&(t.setRenderTargetTextures(w,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(w))}let te=q[Bt];te===void 0&&(te=new Ie,te.layers.enable(Bt),te.viewport=new ge,q[Bt]=te),te.matrix.fromArray(ie.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ie.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(_.matrix.copy(te.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),bt===!0&&_.cameras.push(te)}let Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Bt=u.getDepthInformation(Ct[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,i.renderState)}}for(let Ct=0;Ct<v.length;Ct++){let bt=M[Ct],Ot=v[Ct];bt!==null&&Ot!==void 0&&Ot.update(bt,ht,l||a)}Dt&&Dt(et,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let me=new hf;me.setAnimationLoop(ue),this.setAnimationLoop=function(et){Dt=et},this.dispose=function(){}}},Oi=new Un,Fx=new Kt;function Bx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cf(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,w,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,w,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),v=w.envMap,M=w.envMapRotation;v&&(g.envMap.value=v,Oi.copy(M),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Oi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zx(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let M=v.program;n.uniformBlockBinding(w,M)}function l(w,v){let M=i[w.id];M===void 0&&(m(w),M=h(w),i[w.id]=M,w.addEventListener("dispose",g));let L=v.program;n.updateUBOMapping(w,L);let T=t.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function h(w){let v=u();w.__bindingPointIndex=v;let M=s.createBuffer(),L=w.__size,T=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let v=i[w.id],M=w.uniforms,L=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,E=M.length;T<E;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let q=0,_=D.length;q<_;q++){let S=D[q];if(d(S,T,q,L)===!0){let V=S.__offset,H=Array.isArray(S.value)?S.value:[S.value],W=0;for(let st=0;st<H.length;st++){let K=H[st],at=x(K);typeof K=="number"||typeof K=="boolean"?(S.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,V+W,S.__data)):K.isMatrix3?(S.__data[0]=K.elements[0],S.__data[1]=K.elements[1],S.__data[2]=K.elements[2],S.__data[3]=0,S.__data[4]=K.elements[3],S.__data[5]=K.elements[4],S.__data[6]=K.elements[5],S.__data[7]=0,S.__data[8]=K.elements[6],S.__data[9]=K.elements[7],S.__data[10]=K.elements[8],S.__data[11]=0):(K.toArray(S.__data,W),W+=at.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,v,M,L){let T=w.value,E=v+"_"+M;if(L[E]===void 0)return typeof T=="number"||typeof T=="boolean"?L[E]=T:L[E]=T.clone(),!0;{let D=L[E];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return L[E]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function m(w){let v=w.uniforms,M=0,L=16;for(let E=0,D=v.length;E<D;E++){let q=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,S=q.length;_<S;_++){let V=q[_],H=Array.isArray(V.value)?V.value:[V.value];for(let W=0,st=H.length;W<st;W++){let K=H[W],at=x(K),j=M%L,Mt=j%at.boundary,Tt=j+Mt;M+=Mt,Tt!==0&&L-Tt<at.storage&&(M+=L-Tt),V.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=at.storage}}}let T=M%L;return T>0&&(M+=L-T),w.__size=M,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function g(w){let v=w.target;v.removeEventListener("dispose",g);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Lo=class{constructor(t={}){let{canvas:e=Gd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=Dn,this.toneMappingExposure=1;let v=this,M=!1,L=0,T=0,E=null,D=-1,q=null,_=new ge,S=new ge,V=null,H=new Ft(0),W=0,st=e.width,K=e.height,at=1,j=null,Mt=null,Tt=new ge(0,0,st,K),Dt=new ge(0,0,st,K),ue=!1,me=new Mr,et=!1,ht=!1,Ct=new Kt,bt=new Kt,Ot=new P,Bt=new ge,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function te(){return E===null?at:1}let R=n;function Pe(b,I){return e.getContext(b,I)}try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),R===null){let I="webgl2";if(R=Pe(I,b),R===null)throw Pe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ee,le,Ht,ce,Wt,A,y,F,Q,ot,tt,Lt,pt,At,se,ut,It,kt,Gt,Et,re,Yt,Jt,C;function St(){ee=new n0(R),ee.init(),Yt=new Nx(R,ee),le=new $g(R,ee,t,Yt),Ht=new Px(R),le.reverseDepthBuffer&&Ht.buffers.depth.setReversed(!0),ce=new r0(R),Wt=new _x,A=new Dx(R,ee,Ht,Wt,le,Yt,ce),y=new jg(v),F=new e0(v),Q=new fp(R),Jt=new Kg(R,Q),ot=new i0(R,Q,ce,Jt),tt=new a0(R,ot,Q,ce),Gt=new o0(R,le,A),ut=new Jg(Wt),Lt=new xx(v,y,F,ee,le,Jt,ut),pt=new Bx(v,Wt),At=new vx,se=new Ax(ee),kt=new Yg(v,y,F,Ht,tt,f,c),It=new Cx(v,tt,le),C=new zx(R,ce,le,Ht),Et=new Zg(R,ee,ce),re=new s0(R,ee,ce),ce.programs=Lt.programs,v.capabilities=le,v.extensions=ee,v.properties=Wt,v.renderLists=At,v.shadowMap=It,v.state=Ht,v.info=ce}St();let J=new jl(v,R);this.xr=J,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=ee.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ee.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(b){b!==void 0&&(at=b,this.setSize(st,K,!1))},this.getSize=function(b){return b.set(st,K)},this.setSize=function(b,I,B=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=b,K=I,e.width=Math.floor(b*at),e.height=Math.floor(I*at),B===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(st*at,K*at).floor()},this.setDrawingBufferSize=function(b,I,B){st=b,K=I,at=B,e.width=Math.floor(b*B),e.height=Math.floor(I*B),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(_)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,I,B,z){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,I,B,z),Ht.viewport(_.copy(Tt).multiplyScalar(at).round())},this.getScissor=function(b){return b.copy(Dt)},this.setScissor=function(b,I,B,z){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,I,B,z),Ht.scissor(S.copy(Dt).multiplyScalar(at).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(b){Ht.setScissorTest(ue=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){Mt=b},this.getClearColor=function(b){return b.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(b=!0,I=!0,B=!0){let z=0;if(b){let N=!1;if(E!==null){let ft=E.texture.format;N=ft===Tc||ft===Sc||ft===wc}if(N){let ft=E.texture.type,vt=ft===jn||ft===Hi||ft===xr||ft===Is||ft===vc||ft===Mc,Rt=kt.getClearColor(),Pt=kt.getClearAlpha(),Vt=Rt.r,zt=Rt.g,Ut=Rt.b;vt?(d[0]=Vt,d[1]=zt,d[2]=Ut,d[3]=Pt,R.clearBufferuiv(R.COLOR,0,d)):(m[0]=Vt,m[1]=zt,m[2]=Ut,m[3]=Pt,R.clearBufferiv(R.COLOR,0,m))}else z|=R.COLOR_BUFFER_BIT}I&&(z|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),B&&(z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),At.dispose(),se.dispose(),Wt.dispose(),y.dispose(),F.dispose(),tt.dispose(),Jt.dispose(),C.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ri),J.removeEventListener("sessionend",ts),ze.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=ce.autoReset,I=It.enabled,B=It.autoUpdate,z=It.needsUpdate,N=It.type;St(),ce.autoReset=b,It.enabled=I,It.autoUpdate=B,It.needsUpdate=z,It.type=N}function wt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){let I=b.target;I.removeEventListener("dispose",oe),ve(I)}function ve(b){we(b),Wt.remove(b)}function we(b){let I=Wt.get(b).programs;I!==void 0&&(I.forEach(function(B){Lt.releaseProgram(B)}),b.isShaderMaterial&&Lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,B,z,N,ft){I===null&&(I=ie);let vt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=Br(b,I,B,z,N);Ht.setMaterial(z,vt);let Pt=B.index,Vt=1;if(z.wireframe===!0){if(Pt=ot.getWireframeAttribute(B),Pt===void 0)return;Vt=2}let zt=B.drawRange,Ut=B.attributes.position,O=zt.start*Vt,U=(zt.start+zt.count)*Vt;ft!==null&&(O=Math.max(O,ft.start*Vt),U=Math.min(U,(ft.start+ft.count)*Vt)),Pt!==null?(O=Math.max(O,0),U=Math.min(U,Pt.count)):Ut!=null&&(O=Math.max(O,0),U=Math.min(U,Ut.count));let Z=U-O;if(Z<0||Z===1/0)return;Jt.setup(N,z,Rt,B,Pt);let Y,G=Et;if(Pt!==null&&(Y=Q.get(Pt),G=re,G.setIndex(Y)),N.isMesh)z.wireframe===!0?(Ht.setLineWidth(z.wireframeLinewidth*te()),G.setMode(R.LINES)):G.setMode(R.TRIANGLES);else if(N.isLine){let $=z.linewidth;$===void 0&&($=1),Ht.setLineWidth($*te()),N.isLineSegments?G.setMode(R.LINES):N.isLineLoop?G.setMode(R.LINE_LOOP):G.setMode(R.LINE_STRIP)}else N.isPoints?G.setMode(R.POINTS):N.isSprite&&G.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)G.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))G.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let $=N._multiDrawStarts,rt=N._multiDrawCounts,ct=N._multiDrawCount,mt=Pt?Q.get(Pt).bytesPerElement:1,Nt=Wt.get(z).currentProgram.getUniforms();for(let _t=0;_t<ct;_t++)Nt.setValue(R,"_gl_DrawID",_t),G.render($[_t]/mt,rt[_t])}else if(N.isInstancedMesh)G.renderInstances(O,Z,N.count);else if(B.isInstancedBufferGeometry){let $=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,rt=Math.min(B.instanceCount,$);G.renderInstances(O,Z,rt)}else G.render(O,Z)};function he(b,I,B){b.transparent===!0&&b.side===qe&&b.forceSinglePass===!1?(b.side=Ze,b.needsUpdate=!0,zn(b,I,B),b.side=Nn,b.needsUpdate=!0,zn(b,I,B),b.side=qe):zn(b,I,B)}this.compile=function(b,I,B=null){B===null&&(B=b),g=se.get(B),g.init(I),w.push(g),B.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),b!==B&&b.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),g.setupLights();let z=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ft=N.material;if(ft)if(Array.isArray(ft))for(let vt=0;vt<ft.length;vt++){let Rt=ft[vt];he(Rt,B,N),z.add(Rt)}else he(ft,B,N),z.add(ft)}),w.pop(),g=null,z},this.compileAsync=function(b,I,B=null){let z=this.compile(b,I,B);return new Promise(N=>{function ft(){if(z.forEach(function(vt){Wt.get(vt).currentProgram.isReady()&&z.delete(vt)}),z.size===0){N(b);return}setTimeout(ft,10)}ee.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ee=null;function sn(b){Ee&&Ee(b)}function Ri(){ze.stop()}function ts(){ze.start()}let ze=new hf;ze.setAnimationLoop(sn),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(b){Ee=b,J.setAnimationLoop(b),b===null?ze.stop():ze.start()},J.addEventListener("sessionstart",Ri),J.addEventListener("sessionend",ts),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(I),I=J.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,I,E),g=se.get(b,w.length),g.init(I),w.push(g),bt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),me.setFromProjectionMatrix(bt),ht=this.localClippingEnabled,et=ut.init(this.clippingPlanes,ht),x=At.get(b,p.length),x.init(),p.push(x),J.enabled===!0&&J.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&ci(ft,I,-1/0,v.sortObjects)}ci(b,I,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(j,Mt),fe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,fe&&kt.addToRenderList(x,b),this.info.render.frame++,et===!0&&ut.beginShadows();let B=g.state.shadowsArray;It.render(B,b,I),et===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=x.opaque,N=x.transmissive;if(g.setupLights(),I.isArrayCamera){let ft=I.cameras;if(N.length>0)for(let vt=0,Rt=ft.length;vt<Rt;vt++){let Pt=ft[vt];es(z,N,b,Pt)}fe&&kt.render(b);for(let vt=0,Rt=ft.length;vt<Rt;vt++){let Pt=ft[vt];Ci(x,b,Pt,Pt.viewport)}}else N.length>0&&es(z,N,b,I),fe&&kt.render(b),Ci(x,b,I);E!==null&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(v,b,I),Jt.resetDefaultState(),D=-1,q=null,w.pop(),w.length>0?(g=w[w.length-1],et===!0&&ut.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ci(b,I,B,z){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||me.intersectsSprite(b)){z&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);let vt=tt.update(b),Rt=b.material;Rt.visible&&x.push(b,vt,Rt,B,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||me.intersectsObject(b))){let vt=tt.update(b),Rt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Bt.copy(vt.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){let Pt=vt.groups;for(let Vt=0,zt=Pt.length;Vt<zt;Vt++){let Ut=Pt[Vt],O=Rt[Ut.materialIndex];O&&O.visible&&x.push(b,vt,O,B,Bt.z,Ut)}}else Rt.visible&&x.push(b,vt,Rt,B,Bt.z,null)}}let ft=b.children;for(let vt=0,Rt=ft.length;vt<Rt;vt++)ci(ft[vt],I,B,z)}function Ci(b,I,B,z){let N=b.opaque,ft=b.transmissive,vt=b.transparent;g.setupLightsView(B),et===!0&&ut.setGlobalState(v.clippingPlanes,B),z&&Ht.viewport(_.copy(z)),N.length>0&&ns(N,I,B),ft.length>0&&ns(ft,I,B),vt.length>0&&ns(vt,I,B),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function es(b,I,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[z.id]===void 0&&(g.state.transmissionRenderTarget[z.id]=new Qn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Ir:jn,minFilter:fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ft=g.state.transmissionRenderTarget[z.id],vt=z.viewport||_;ft.setSize(vt.z,vt.w);let Rt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(H),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),fe&&kt.render(B);let Pt=v.toneMapping;v.toneMapping=Dn;let Vt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),g.setupLightsView(z),et===!0&&ut.setGlobalState(v.clippingPlanes,z),ns(b,B,z),A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft),ee.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ut=0,O=I.length;Ut<O;Ut++){let U=I[Ut],Z=U.object,Y=U.geometry,G=U.material,$=U.group;if(G.side===qe&&Z.layers.test(z.layers)){let rt=G.side;G.side=Ze,G.needsUpdate=!0,Cn(Z,B,z,Y,G,$),G.side=rt,G.needsUpdate=!0,zt=!0}}zt===!0&&(A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft))}v.setRenderTarget(Rt),v.setClearColor(H,W),Vt!==void 0&&(z.viewport=Vt),v.toneMapping=Pt}function ns(b,I,B){let z=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ft=b.length;N<ft;N++){let vt=b[N],Rt=vt.object,Pt=vt.geometry,Vt=z===null?vt.material:z,zt=vt.group;Rt.layers.test(B.layers)&&Cn(Rt,I,B,Pt,Vt,zt)}}function Cn(b,I,B,z,N,ft){b.onBeforeRender(v,I,B,z,N,ft),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,I,B,z,b,ft),N.transparent===!0&&N.side===qe&&N.forceSinglePass===!1?(N.side=Ze,N.needsUpdate=!0,v.renderBufferDirect(B,I,z,N,b,ft),N.side=Nn,N.needsUpdate=!0,v.renderBufferDirect(B,I,z,N,b,ft),N.side=qe):v.renderBufferDirect(B,I,z,N,b,ft),b.onAfterRender(v,I,B,z,N,ft)}function zn(b,I,B){I.isScene!==!0&&(I=ie);let z=Wt.get(b),N=g.state.lights,ft=g.state.shadowsArray,vt=N.state.version,Rt=Lt.getParameters(b,N.state,ft,I,B),Pt=Lt.getProgramCacheKey(Rt),Vt=z.programs;z.environment=b.isMeshStandardMaterial?I.environment:null,z.fog=I.fog,z.envMap=(b.isMeshStandardMaterial?F:y).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",oe),Vt=new Map,z.programs=Vt);let zt=Vt.get(Pt);if(zt!==void 0){if(z.currentProgram===zt&&z.lightsStateVersion===vt)return In(b,Rt),zt}else Rt.uniforms=Lt.getUniforms(b),b.onBeforeCompile(Rt,v),zt=Lt.acquireProgram(Rt,Pt),Vt.set(Pt,zt),z.uniforms=Rt.uniforms;let Ut=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=ut.uniform),In(b,Rt),z.needsLights=Xt(b),z.lightsStateVersion=vt,z.needsLights&&(Ut.ambientLightColor.value=N.state.ambient,Ut.lightProbe.value=N.state.probe,Ut.directionalLights.value=N.state.directional,Ut.directionalLightShadows.value=N.state.directionalShadow,Ut.spotLights.value=N.state.spot,Ut.spotLightShadows.value=N.state.spotShadow,Ut.rectAreaLights.value=N.state.rectArea,Ut.ltc_1.value=N.state.rectAreaLTC1,Ut.ltc_2.value=N.state.rectAreaLTC2,Ut.pointLights.value=N.state.point,Ut.pointLightShadows.value=N.state.pointShadow,Ut.hemisphereLights.value=N.state.hemi,Ut.directionalShadowMap.value=N.state.directionalShadowMap,Ut.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ut.spotShadowMap.value=N.state.spotShadowMap,Ut.spotLightMatrix.value=N.state.spotLightMatrix,Ut.spotLightMap.value=N.state.spotLightMap,Ut.pointShadowMap.value=N.state.pointShadowMap,Ut.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=zt,z.uniformsList=null,zt}function xn(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=As.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function In(b,I){let B=Wt.get(b);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function Br(b,I,B,z,N){I.isScene!==!0&&(I=ie),A.resetTextureUnits();let ft=I.fog,vt=z.isMeshStandardMaterial?I.environment:null,Rt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Be,Pt=(z.isMeshStandardMaterial?F:y).get(z.envMap||vt),Vt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,zt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!B.morphAttributes.position,O=!!B.morphAttributes.normal,U=!!B.morphAttributes.color,Z=Dn;z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Z=v.toneMapping);let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,G=Y!==void 0?Y.length:0,$=Wt.get(z),rt=g.state.lights;if(et===!0&&(ht===!0||b!==q)){let ne=b===q&&z.id===D;ut.setState(z,b,ne)}let ct=!1;z.version===$.__version?($.needsLights&&$.lightsStateVersion!==rt.state.version||$.outputColorSpace!==Rt||N.isBatchedMesh&&$.batching===!1||!N.isBatchedMesh&&$.batching===!0||N.isBatchedMesh&&$.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&$.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&$.instancing===!1||!N.isInstancedMesh&&$.instancing===!0||N.isSkinnedMesh&&$.skinning===!1||!N.isSkinnedMesh&&$.skinning===!0||N.isInstancedMesh&&$.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&$.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&$.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&$.instancingMorph===!1&&N.morphTexture!==null||$.envMap!==Pt||z.fog===!0&&$.fog!==ft||$.numClippingPlanes!==void 0&&($.numClippingPlanes!==ut.numPlanes||$.numIntersection!==ut.numIntersection)||$.vertexAlphas!==Vt||$.vertexTangents!==zt||$.morphTargets!==Ut||$.morphNormals!==O||$.morphColors!==U||$.toneMapping!==Z||$.morphTargetsCount!==G)&&(ct=!0):(ct=!0,$.__version=z.version);let mt=$.currentProgram;ct===!0&&(mt=zn(z,I,N));let Nt=!1,_t=!1,X=!1,k=mt.getUniforms(),lt=$.uniforms;if(Ht.useProgram(mt.program)&&(Nt=!0,_t=!0,X=!0),z.id!==D&&(D=z.id,_t=!0),Nt||q!==b){le.reverseDepthBuffer?(Ct.copy(b.projectionMatrix),Xd(Ct),qd(Ct),k.setValue(R,"projectionMatrix",Ct)):k.setValue(R,"projectionMatrix",b.projectionMatrix),k.setValue(R,"viewMatrix",b.matrixWorldInverse);let ne=k.map.cameraPosition;ne!==void 0&&ne.setValue(R,Ot.setFromMatrixPosition(b.matrixWorld)),le.logarithmicDepthBuffer&&k.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&k.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,_t=!0,X=!0)}if(N.isSkinnedMesh){k.setOptional(R,N,"bindMatrix"),k.setOptional(R,N,"bindMatrixInverse");let ne=N.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),k.setValue(R,"boneTexture",ne.boneTexture,A))}N.isBatchedMesh&&(k.setOptional(R,N,"batchingTexture"),k.setValue(R,"batchingTexture",N._matricesTexture,A),k.setOptional(R,N,"batchingIdTexture"),k.setValue(R,"batchingIdTexture",N._indirectTexture,A),k.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&k.setValue(R,"batchingColorTexture",N._colorsTexture,A));let qt=B.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&Gt.update(N,B,mt),(_t||$.receiveShadow!==N.receiveShadow)&&($.receiveShadow=N.receiveShadow,k.setValue(R,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(lt.envMap.value=Pt,lt.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&I.environment!==null&&(lt.envMapIntensity.value=I.environmentIntensity),_t&&(k.setValue(R,"toneMappingExposure",v.toneMappingExposure),$.needsLights&&ga(lt,X),ft&&z.fog===!0&&pt.refreshFogUniforms(lt,ft),pt.refreshMaterialUniforms(lt,z,at,K,g.state.transmissionRenderTarget[b.id]),As.upload(R,xn($),lt,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(As.upload(R,xn($),lt,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&k.setValue(R,"center",N.center),k.setValue(R,"modelViewMatrix",N.modelViewMatrix),k.setValue(R,"normalMatrix",N.normalMatrix),k.setValue(R,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let ne=z.uniformsGroups;for(let de=0,is=ne.length;de<is;de++){let ss=ne[de];C.update(ss,mt),C.bind(ss,mt)}}return mt}function ga(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Xt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,I,B){Wt.get(b.texture).__webglTexture=I,Wt.get(b.depthTexture).__webglTexture=B;let z=Wt.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){let B=Wt.get(b);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,B=0){E=b,L=I,T=B;let z=!0,N=null,ft=!1,vt=!1;if(b){let Pt=Wt.get(b);if(Pt.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(R.FRAMEBUFFER,null),z=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Pt.__hasExternalTextures)A.rebindTextures(b,Wt.get(b.texture).__webglTexture,Wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ut=b.depthTexture;if(Pt.__boundDepthTexture!==Ut){if(Ut!==null&&Wt.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);let zt=Wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[I])?N=zt[I][B]:N=zt[I],ft=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?N=Wt.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[B]:N=zt,_.copy(b.viewport),S.copy(b.scissor),V=b.scissorTest}else _.copy(Tt).multiplyScalar(at).floor(),S.copy(Dt).multiplyScalar(at).floor(),V=ue;if(Ht.bindFramebuffer(R.FRAMEBUFFER,N)&&z&&Ht.drawBuffers(b,N),Ht.viewport(_),Ht.scissor(S),Ht.setScissorTest(V),ft){let Pt=Wt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+I,Pt.__webglTexture,B)}else if(vt){let Pt=Wt.get(b.texture),Vt=I||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.__webglTexture,B||0,Vt)}D=-1},this.readRenderTargetPixels=function(b,I,B,z,N,ft,vt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){Ht.bindFramebuffer(R.FRAMEBUFFER,Rt);try{let Pt=b.texture,Vt=Pt.format,zt=Pt.type;if(!le.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-z&&B>=0&&B<=b.height-N&&R.readPixels(I,B,z,N,Yt.convert(Vt),Yt.convert(zt),ft)}finally{let Pt=E!==null?Wt.get(E).__webglFramebuffer:null;Ht.bindFramebuffer(R.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,I,B,z,N,ft,vt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){let Pt=b.texture,Vt=Pt.format,zt=Pt.type;if(!le.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-z&&B>=0&&B<=b.height-N){Ht.bindFramebuffer(R.FRAMEBUFFER,Rt);let Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,ft.byteLength,R.STREAM_READ),R.readPixels(I,B,z,N,Yt.convert(Vt),Yt.convert(zt),0);let O=E!==null?Wt.get(E).__webglFramebuffer:null;Ht.bindFramebuffer(R.FRAMEBUFFER,O);let U=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Wd(R,U,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ft),R.deleteBuffer(Ut),R.deleteSync(U),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,B=0){b.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);let z=Math.pow(2,-B),N=Math.floor(b.image.width*z),ft=Math.floor(b.image.height*z),vt=I!==null?I.x:0,Rt=I!==null?I.y:0;A.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,B,0,0,vt,Rt,N,ft),Ht.unbindTexture()},this.copyTextureToTexture=function(b,I,B=null,z=null,N=0){b.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],I=arguments[2],N=arguments[3]||0,B=null);let ft,vt,Rt,Pt,Vt,zt;B!==null?(ft=B.max.x-B.min.x,vt=B.max.y-B.min.y,Rt=B.min.x,Pt=B.min.y):(ft=b.image.width,vt=b.image.height,Rt=0,Pt=0),z!==null?(Vt=z.x,zt=z.y):(Vt=0,zt=0);let Ut=Yt.convert(I.format),O=Yt.convert(I.type);A.setTexture2D(I,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);let U=R.getParameter(R.UNPACK_ROW_LENGTH),Z=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Y=R.getParameter(R.UNPACK_SKIP_PIXELS),G=R.getParameter(R.UNPACK_SKIP_ROWS),$=R.getParameter(R.UNPACK_SKIP_IMAGES),rt=b.isCompressedTexture?b.mipmaps[N]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,rt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Rt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pt),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,N,Vt,zt,ft,vt,Ut,O,rt.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,N,Vt,zt,rt.width,rt.height,Ut,rt.data):R.texSubImage2D(R.TEXTURE_2D,N,Vt,zt,ft,vt,Ut,O,rt),R.pixelStorei(R.UNPACK_ROW_LENGTH,U),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Z),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Y),R.pixelStorei(R.UNPACK_SKIP_ROWS,G),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$),N===0&&I.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),Ht.unbindTexture()},this.copyTextureToTexture3D=function(b,I,B=null,z=null,N=0){b.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,b=arguments[2],I=arguments[3],N=arguments[4]||0);let ft,vt,Rt,Pt,Vt,zt,Ut,O,U,Z=b.isCompressedTexture?b.mipmaps[N]:b.image;B!==null?(ft=B.max.x-B.min.x,vt=B.max.y-B.min.y,Rt=B.max.z-B.min.z,Pt=B.min.x,Vt=B.min.y,zt=B.min.z):(ft=Z.width,vt=Z.height,Rt=Z.depth,Pt=0,Vt=0,zt=0),z!==null?(Ut=z.x,O=z.y,U=z.z):(Ut=0,O=0,U=0);let Y=Yt.convert(I.format),G=Yt.convert(I.type),$;if(I.isData3DTexture)A.setTexture3D(I,0),$=R.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)A.setTexture2DArray(I,0),$=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);let rt=R.getParameter(R.UNPACK_ROW_LENGTH),ct=R.getParameter(R.UNPACK_IMAGE_HEIGHT),mt=R.getParameter(R.UNPACK_SKIP_PIXELS),Nt=R.getParameter(R.UNPACK_SKIP_ROWS),_t=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Z.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Z.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,zt),b.isDataTexture||b.isData3DTexture?R.texSubImage3D($,N,Ut,O,U,ft,vt,Rt,Y,G,Z.data):I.isCompressedArrayTexture?R.compressedTexSubImage3D($,N,Ut,O,U,ft,vt,Rt,Y,Z.data):R.texSubImage3D($,N,Ut,O,U,ft,vt,Rt,Y,G,Z),R.pixelStorei(R.UNPACK_ROW_LENGTH,rt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ct),R.pixelStorei(R.UNPACK_SKIP_PIXELS,mt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Nt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,_t),N===0&&I.generateMipmaps&&R.generateMipmap($),Ht.unbindTexture()},this.initRenderTarget=function(b){Wt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ht.unbindTexture()},this.resetState=function(){L=0,T=0,E=null,Ht.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ac?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===jo?"display-p3":"srgb"}};var Do=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},br=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new P,Sr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Su=new P,Tu=new ge,Au=new ge,Hx=new P,Eu=new Kt,lo=new P,Za=new Qe,Ru=new Kt,$a=new Vi,zs=class extends _e{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),t.ray.intersectsSphere(Za)!==!1&&(Ru.copy(i).invert(),$a.copy(t.ray).applyMatrix4(Ru),!(this.boundingBox!==null&&$a.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,$a)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===md?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Tu.fromBufferAttribute(i.attributes.skinIndex,t),Au.fromBufferAttribute(i.attributes.skinWeight,t),Su.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Au.getComponent(r);if(a!==0){let o=Tu.getComponent(r);Eu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Hx.copy(Su).applyMatrix4(Eu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Gi=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends He{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ye,h=Ye,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cu=new Kt,Vx=new Kt,Hs=class s{constructor(t=[],e=[]){this.uuid=wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Vx;Cu.multiplyMatrices(o,e[r]),Cu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mi(e,t,t,dn,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Gi),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},ti=class extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new Kt,Iu=new Kt,co=[],Pu=new nn,Gx=new Kt,rr=new _e,or=new Qe,No=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Pu.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),or.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),Iu.multiplyMatrices(n,vs),rr.matrixWorld=Iu,rr.raycast(t,co);for(let a=0,o=co.length;a<o;a++){let c=co[a];c.instanceId=r,c.object=this,e.push(c)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(i*this.count),i,this.count,bc,bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Tr=class extends an{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uo=new P,Oo=new P,Lu=new Kt,ar=new Vi,ho=new Qe,Ja=new P,Du=new P,Vs=class extends Re{constructor(t=new Ce,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Uo.fromBufferAttribute(e,i-1),Oo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Uo.distanceTo(Oo);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;Lu.copy(i).invert(),ar.copy(t.ray).applyMatrix4(Lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),w=h.getX(x+1),v=uo(this,t,ar,c,p,w);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=uo(this,t,ar,c,x,g);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=uo(this,t,ar,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=uo(this,t,ar,c,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uo(s,t,e,n,i,r){let a=s.geometry.attributes.position;if(Uo.fromBufferAttribute(a,i),Oo.fromBufferAttribute(a,r),e.distanceSqToSegment(Uo,Oo,Ja,Du)>n)return;Ja.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ja);if(!(c<t.near||c>t.far))return{distance:c,point:Du.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Nu=new P,Uu=new P,ko=class extends Vs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Nu.fromBufferAttribute(e,i),Uu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nu.distanceTo(Uu);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Vs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ar=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new Kt,Ql=new Vi,fo=new Qe,po=new P,Gs=class extends Re{constructor(t=new Ce,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;Ou.copy(i).invert(),Ql.copy(t.ray).applyMatrix4(Ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);po.fromBufferAttribute(u,g),ku(po,g,c,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)po.fromBufferAttribute(u,m),ku(po,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ku(s,t,e,n,i,r,a){let o=Ql.distanceSqToPoint(s);if(o<e){let c=new P;Ql.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Bo=class s extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new jt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},tc=class s extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;w(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(d,2));function w(){let M=new P,L=new P,T=0,E=(e-t)/n;for(let D=0;D<=r;D++){let q=[],_=D/r,S=_*(e-t)+t;for(let V=0;V<=i;V++){let H=V/i,W=H*c+o,st=Math.sin(W),K=Math.cos(W);L.x=S*st,L.y=-_*n+g,L.z=S*K,u.push(L.x,L.y,L.z),M.set(st,E,K).normalize(),f.push(M.x,M.y,M.z),d.push(H,1-_),q.push(m++)}x.push(q)}for(let D=0;D<i;D++)for(let q=0;q<r;q++){let _=x[q][D],S=x[q+1][D],V=x[q+1][D+1],H=x[q][D+1];t>0&&(h.push(_,S,H),T+=3),e>0&&(h.push(S,V,H),T+=3)}l.addGroup(p,T,0),p+=T}function v(M){let L=m,T=new jt,E=new P,D=0,q=M===!0?t:e,_=M===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let S=m;for(let V=0;V<=i;V++){let W=V/i*c+o,st=Math.cos(W),K=Math.sin(W);E.x=q*K,E.y=g*_,E.z=q*st,u.push(E.x,E.y,E.z),f.push(0,_,0),T.x=st*.5+.5,T.y=K*.5*_+.5,d.push(T.x,T.y),m++}for(let V=0;V<i;V++){let H=L+V,W=S+V;M===!0?h.push(W,W+1,H):h.push(W+1,W,H),D+=3}l.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class s extends tc{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ho=class s extends Ce{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/i,d=new P,m=new jt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let w=p+g,v=w,M=w+n+1,L=w+n+2,T=w+1;o.push(v,M,T),o.push(M,L,T)}}this.setIndex(o),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Er=class s extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let w=[],v=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){let T=L/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+M,1-v),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let v=h[p][w+1],M=h[p][w],L=h[p+1][w],T=h[p+1][w+1];(p!==0||a>0)&&d.push(v,M,T),(p!==n-1||c<Math.PI)&&d.push(M,L,T)}this.setIndex(d),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bi=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ln=class extends bi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function mo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Fu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function mf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}var wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,o=2*e-n;break;case Nh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dh:a=t,c=2*n-e;break;case Nh:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,w=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+w*a[l+L]+v*a[c+L]+M*a[u+L];return r}},nc=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},ic=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case Ds:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Wx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ds;var Si=class extends mn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Ls;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends mn{};Vo.prototype.ValueTypeName="color";var ei=class extends mn{};ei.prototype.ValueTypeName="number";var sc=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)$e.slerpFlat(r,0,a,l-o,a,l,c);return r}},ni=class extends mn{InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ls;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends mn{};ii.prototype.ValueTypeName="vector";var Go=class{constructor(t="",e=-1,n=[],i=gd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Yx(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Xx(c);c=Fu(c,1,h),l=Fu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ei(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];mf(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let w=0;w!==f[m].morphTargets.length;++w){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new ei(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+e[u].name+"]";n(ii,d+".position",f,"pos",i),n(ni,d+".quaternion",f,"rot",i),n(ii,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function qx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ii;case"color":return Vo;case"quaternion":return ni;case"bool":case"boolean":return Si;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Yx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=qx(s.type);if(s.times===void 0){let e=[],n=[];mf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var _i={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},rc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Kx=new rc,si=class{constructor(t){this.manager=t!==void 0?t:Kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn={},oc=class extends Error{constructor(t,e){super(t),this.response=e}},Rr=class extends si{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=_i.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(qn[t]!==void 0){qn[t].push({onLoad:e,onProgress:n,onError:i});return}qn[t]=[],qn[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=qn[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){w();function w(){u.read().then(({done:v,value:M})=>{if(v)p.close();else{x+=M.byteLength;let L=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,E=h.length;T<E;T++){let D=h[T];D.onProgress&&D.onProgress(L)}p.enqueue(M),w()}},v=>{p.error(v)})}}});return new Response(g)}else throw new oc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{_i.add(t,l);let h=qn[t];delete qn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=qn[t];if(h===void 0)throw this.manager.itemError(t),l;delete qn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var ac=class extends si{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=_i.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=_r("img");function c(){h(),_i.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Wo=class extends si{constructor(t){super(t)}load(t,e,n,i){let r=new He,a=new ac(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ws=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xo=class extends Ws{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ja=new Kt,Bu=new P,zu=new P,Cr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lc=class extends Cr{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ns*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},qo=class extends Ws{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Hu=new Kt,lr=new P,Qa=new P,cc=class extends Cr{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(lr),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),Hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu)}},Wi=class extends Ws{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hc=class extends Cr{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ai=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Yo=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ko=class extends si{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=_i.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),_i.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});_i.add(t,c),r.manager.itemStart(t)}};var Cc="\\[\\]\\.:\\/",Zx=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",$x="[^"+Cc.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",Ic),jx=/(WCOD+)?/.source.replace("WCOD",$x),Qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),e_=new RegExp("^"+Jx+jx+Qx+t_+"$"),n_=["material","materials","bones","map"],uc=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(t){let e=e_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);n_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=uc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var Vu=new Kt,Zo=class{constructor(t,e,n=0,i=1/0){this.ray=new Vi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)fc(t[i],this,n,e);return n.sort(Gu),n}};function Gu(s,t){return s.distance-t.distance}function fc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)fc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);var nt={title:"Ladder Truck Rescue",tagline:"Read how the fire will spread, then pick what to hit first.",loading:"Filling the tank",failed:"The game could not start. Please reload the page.",startNew:"Roll out",startJob:"Call {n}",dailyBtn:"Today's call",dailyDone:"Today's call again",pick:"Call log",book:"Rescues",shop:"Gear",best:"Best {n}",won:"₩{n}",keys:`Hold mouse to spray · WASD ladder · 1 2 3 nozzle
E rescue · F bring down`,close:"Close",yes:"Yes",no:"No",restart:"Start over",restartAsk:"Clear the call log, the rescue book and all gear?",pause:"Paused",resume:"Resume",again:"Try again",quit:"Back to station",help:["Hold and drag on the screen. Water goes where you point.","Move the ladder with the arrows. Water hits harder up close.","Tap a waving person and the basket goes to them.","Fire climbs fast. Wet what is above it first."],envs:["Shop street","Old flats","Market yard","Temple under the hill"],ranks:["Rookie","Firefighter","Senior firefighter","Crew leader","Lieutenant","Hero of the block"],tools:["Jet","Fog","Foam"],heliBtn:"Heli",down:"Bring them down",hydrant:"Hydrant",kept:"Building",out:"Flare-ups",left:"{n} fires left",late:"Backup",count:"{a}/{b} out",up:"Up",dn:"Down",lf:"Left",rt:"Right",rescue:"Rescue {n}",jobs:[["Snack bar awning","The awning at the snack bar has caught. First call, Han. Take it steady.","I never noticed the soup boiling dry. Thanks for the lift down, rookie."],["Steam at the laundry","All the water we have is on the truck. If it runs low, hook up to the hydrant on the left.","Every shirt made it. Is it true they want to close your station?"],["Radio shop neon","No water on the live fuse boxes. Smother them with foam.","I switched this radio on after thirty years and it picked up your crew."],["Three homes","People at three windows. The basket only takes two.","I'll speak up at the residents' meeting. We need that station."],["Ivy and the cat","Ivy goes up in seconds. Use the fog, wet it wide and break the path.","They say the cat sat down in the basket first. I'm going to paint that."],["The closed room","If a door glows at the edges, don't open it yet. Cool it with fog, then go in.","All my boxes are still here. Let me carry the petition around."],["Gas at the market","Hot gas bottles turn a small fire into a big one. Cool the bottles first.","Not one crate of fish lost. The whole market has signed."],["Wind at the cloth shop","The wind is turning. Wet the side the fire is about to reach.","The silk got wet, but nothing burned. We'll sew you a banner."],["The dark warehouse","The fire behind that shutter is short of air. Cool it, then open it slowly.","My torch died, but I could hear the water, so I knew you were there."],["Holding the line","The hill fire is coming down on the temple. Soak the trees and make a line.","The fawn found its way home. I watched it go."],["Under the temple eaves","The chopper is here. It carries two loads, so call it when it counts.","The bell on the eaves still rings. Can you hear it?"],["The biggest fire of the year","We just have to get through tonight. The whole town is watching.","The petition is stacked to the station door. Nobody is closing it now."]],who:{chief:"Captain Dodam"},daily:["Today's call","New wind, new fire. Take a good look and decide.","Thanks for coming out again today."],hints:{spray:"Press and hold on the fire to spray",sprayPc:"Aim at the fire and hold the mouse button",base:"Hit the base of the flames, not the tips",move:"Move the ladder with the arrows",movePc:"Move the ladder with WASD",fetch:"Tap the person waving",drop:"Now take them down",next:"Smoke means it will catch soon. Wet it first",hydrant:"Water is low. Go down to the hydrant",foam:"Switch to foam for the fuse boxes",basket:"Take two people, then come down",fog:"Fog wets a wide area",door:"Cool a glowing door with fog, then open it with the jet",gas:"Cool the hot gas bottles first",wind:"Wet the side the wind is blowing to",goggles:"Heat glows through the shutter",line:"Soak the trees ahead of the fire",heli:"The chopper drops water where you aim",last:"People first, then what is about to catch, then the big fire"},says:{block:"Too hot to get close. Clear the window first",full:"The basket is full",empty:"Out of water",nofoam:"Out of foam",zap:"Live wires! Use foam",hook:"Hydrant connected. The tank keeps filling",back:"Opened too hot. The fire burst out",open:"The door is safely open",gas:"A gas bottle blew. Stop the spread",wind:"The wind has turned",taken:"Another crew brought {n} out",board:"{n} is in the basket",off:"{n} is safely down",held:"It was wet, so it did not catch",heli:"The chopper is on its way"},folk:{cook:["Sunae, snack bar","Would not let go of the soup pot."],laundry:["Manbok, laundry","Came down in the shirt he was ironing."],student:["Daon, student","Saved the exam notes first."],radio:["Gitae, radio shop","Had four broken radios in his arms."],granny:["Granny Okbun","Handed out sweets on landing."],twins:["The older twin","The younger one was at class."],nurse:["Serin, nurse","Checked everyone's hands on the ground."],cat:["Pepper the cat","Started purring in the basket."],painter:["Doyun, painter","Smiled with paint on his face."],mover:["Taesik, mover","Called the neighbours before his boxes."],drummer:["Yura, drummer","Tapped on the sill to show where she was."],fishwife:["Malsuk, fish stall","Climbed aboard in her rubber boots."],ricecake:["Jeongsu, rice cakes","Shared rice cakes with the crew."],tailor:["Yeonhui, cloth shop","Still had a tape measure round her neck."],dog:["Barley the dog","The tail never stopped."],guard:["Byeongcheol, guard","Signalled with his torch."],driver:["Changsu, driver","Kept a tight grip on his truck keys."],hiker:["Eunho, hiker","Got lost and followed the lights."],deer:["The fawn","Ran for the woods on landing."],cookmonk:["Haean, temple cook","Turned off the rice pot first."],novice:["Jiu, young novice","First ride on a ladder truck."],elder:["The head monk","“What a fine sound water makes.”"],girl:["Soi, temple child","Gave us a little wind bell."],owl:["Moon the owl","Turned its head all the way to say hello."]},unknown:"Not met yet",bookSub:"{n} of {m} met",ups:{pump1:["Stronger pump","A thicker jet that cools fire faster"],tank:["Bigger tank","Carry more water on the truck"],basket:["Wide basket","Room for three, and quicker to board"],foam:["Foam drum","Almost twice as much foam"],ladder:["Fast ladder","The ladder moves much faster"],goggles:["Heat goggles","See heat in walls and hidden fire"],hose:["Thick supply hose","The hydrant fills the tank faster"],pump2:["Twin pump","The thickest, strongest jet"],paint:["Sunset paint","Truck and basket in sunset gold"]},buy:"₩{n}",need:"₩{n} short",owned:"Fitted",locked:"After call {n}",end:{out:"Put the fire out",all:"Brought everyone down",keep:"Saved over {n}% of the building",pay:"Call-out pay",saved:"Rescue pay",extra:"Building saved",total:"Total",next:"Next call",again:"Try again",home:"Back to station",shop:"Gear",met:"New in the rescue book",promoted:"Promoted. You are now: {r}"},fail:["Backup has arrived","Backup put out the rest and nobody was hurt. Have another go and you can beat them to it.","The fire is a little calmer this time. Wet the upper part first."],finale:["The station stays open","The log of your twelve calls and the rescue book went on top of the petition. Han still climbs the ladder truck every day, and there is a new call each morning.","Carry on"],tiny:"This window is small. Make it bigger to play"};function Pc(s,t){if(t===nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Pr||t===Jo){let e=s.getIndex();if(e===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Pr)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var na=class extends si{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Fc(e)}),this.register(function(e){return new Bc(e)}),this.register(function(e){return new Kc(e)}),this.register(function(e){return new Zc(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new Hc(e)}),this.register(function(e){return new Vc(e)}),this.register(function(e){return new Gc(e)}),this.register(function(e){return new Wc(e)}),this.register(function(e){return new kc(e)}),this.register(function(e){return new Xc(e)}),this.register(function(e){return new zc(e)}),this.register(function(e){return new Yc(e)}),this.register(function(e){return new qc(e)}),this.register(function(e){return new Uc(e)}),this.register(function(e){return new Jc(e)}),this.register(function(e){return new jc(e)})}load(t,e,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ai.extractUrlBase(t);a=Ai.resolveURL(l,this.path)}else a=Ai.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Rr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===vf){try{a[ae.KHR_BINARY_GLTF]=new Qc(t)}catch(u){i&&i(u);return}r=JSON.parse(a[ae.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new oh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ae.KHR_MATERIALS_UNLIT:a[u]=new Oc;break;case ae.KHR_DRACO_MESH_COMPRESSION:a[u]=new th(r,this.dracoLoader);break;case ae.KHR_TEXTURE_TRANSFORM:a[u]=new eh;break;case ae.KHR_MESH_QUANTIZATION:a[u]=new nh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function i_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var ae={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uc=class{constructor(t){this.parser=t,this.name=ae.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Ft(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Be);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Wi(h),l.distance=u;break;case"spot":l=new qo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},Oc=class{constructor(){this.name=ae.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(t,e,n){let i=[];t.color=new Ft(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Be),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,We))}return Promise.all(i)}},kc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Fc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new jt(o,o)}return Promise.all(r)}},Bc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},zc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Hc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Ft(0,0,0),e.sheenRoughness=0,e.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Be)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,We)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Vc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Gc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Ft().setRGB(o[0],o[1],o[2],Be),Promise.all(r)}},Wc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return e.specularColor=new Ft().setRGB(o[0],o[1],o[2],Be),a.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,We)),Promise.all(r)}},qc=class{constructor(t){this.parser=t,this.name=ae.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}},Yc=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Kc=class{constructor(t){this.parser=t,this.name=ae.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Zc=class{constructor(t){this.parser=t,this.name=ae.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},$c=class{constructor(t){this.parser=t,this.name=ae.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Jc=class{constructor(t){this.name=ae.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},jc=class{constructor(t){this.name=ae.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==gn.TRIANGLES&&l.mode!==gn.TRIANGLE_STRIP&&l.mode!==gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Kt,g=new P,p=new $e,w=new P(1,1,1),v=new No(m.geometry,m.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&w.fromBufferAttribute(c.SCALE,M),v.setMatrixAt(M,x.compose(g,p,w));for(let M in c)if(M==="_COLOR_0"){let L=c[M];v.instanceColor=new ti(L.array,L.itemSize,L.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);Re.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},vf="glTF",Lr=12,gf={JSON:1313821514,BIN:5130562},Qc=class{constructor(t){this.name=ae.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Lr,r=new DataView(t,Lr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===gf.JSON){let l=new Uint8Array(t,Lr+a,o);this.content=n.decode(l)}else if(c===gf.BIN){let l=Lr+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},th=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ae.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=sh[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=sh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Ys[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},o,l,Be,f)})})}},eh=class{constructor(){this.name=ae.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},nh=class{constructor(){this.name=ae.KHR_MESH_QUANTIZATION}},ia=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,x=m-l,g=-2*d+3*f,p=d-f,w=1-g,v=p-f+u;for(let M=0;M!==o;M++){let L=a[x+M+o],T=a[x+M+c]*h,E=a[m+M+o],D=a[m+M]*h;r[M]=w*L+v*T+g*E+p*D}return r}},s_=new $e,ih=class extends ia{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return s_.fromArray(r).normalize().toArray(r),r}},gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xf={9728:Ye,9729:ke,9984:_c,9985:hr,9986:Ms,9987:fn},_f={33071:Zn,33648:gr,10497:Jn},Lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r_={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},Dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),s.DefaultMaterial}function Xi(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ri(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function a_(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function l_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c_(s){let t,e=s.extensions&&s.extensions[ae.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Nc(e.attributes):t=s.indices+":"+Nc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Nc(s.targets[n]);return t}function Nc(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function rh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var u_=new Kt,oh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new i_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Wo(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Xi(r,o,i),ri(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ae.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ai.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=Lc[i.type],o=Ys[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Te(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Lc[i.type],l=Ys[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=e.cache.get(w);v||(x=new l(o,p*d,i.count*d/h),v=new wr(x,d/h),e.cache.add(w,v)),g=new Sr(v,c,f%d/h,m)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),g=new Te(x,c,m);if(i.sparse!==void 0){let p=Lc.SCALAR,w=Ys[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,L=new w(a[1],v,i.sparse.count*p),T=new l(a[2],M,i.sparse.count*c);o!==null&&(g=new Te(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,D=L.length;E<D;E++){let q=L[E];if(g.setX(q,T[E*c]),c>=2&&g.setY(q,T[E*c+1]),c>=3&&g.setZ(q,T[E*c+2]),c>=4&&g.setW(q,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let i=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=xf[f.magFilter]||ke,h.minFilter=xf[f.minFilter]||fn,h.wrapS=_f[f.wrapS]||Jn,h.wrapT=_f[f.wrapT]||Jn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let a=i.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){let g=new He(x);g.needsUpdate=!0,f(g)}),e.load(Ai.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),ri(u,a),u.userData.mimeType=a.mimeType||h_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ae.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ae.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ae.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ar,an.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Tr,an.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return bi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},l=[];if(c[ae.KHR_MATERIALS_UNLIT]){let u=i[ae.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ft(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Be),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,We)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=qe);let h=r.alphaMode||Dc.OPAQUE;if(h===Dc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Dc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==pn&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new jt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==pn&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==pn){let u=r.emissiveFactor;o.emissive=new Ft().setRGB(u[0],u[1],u[2],Be)}return r.emissiveTexture!==void 0&&a!==pn&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,We)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ri(u,r),e.associations.set(u,{materials:t}),r.extensions&&Xi(i,u,r),u})}createUniqueName(t){let e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ae.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return yf(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],h=c_(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ae.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=yf(new Ce,l,e),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?o_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=a[d],p,w=l[d];if(g.mode===gn.TRIANGLES||g.mode===gn.TRIANGLE_STRIP||g.mode===gn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new zs(x,w):new _e(x,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===gn.TRIANGLE_STRIP?p.geometry=Pc(p.geometry,Jo):g.mode===gn.TRIANGLE_FAN&&(p.geometry=Pc(p.geometry,Pr));else if(g.mode===gn.LINES)p=new ko(x,w);else if(g.mode===gn.LINE_STRIP)p=new Vs(x,w);else if(g.mode===gn.LINE_LOOP)p=new Fo(x,w);else if(g.mode===gn.POINTS)p=new Gs(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&l_(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ri(p,r),g.extensions&&Xi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Xi(i,u[0],r),u[0];let f=new Ke;r.extensions&&Xi(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ie(of.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Fs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ri(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Kt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Hs(o,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,w=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",w)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let w=0,v=f.length;w<v;w++){let M=f[w],L=d[w],T=m[w],E=x[w],D=g[w];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let q=n._createAnimationTracks(M,L,T,E,D);if(q)for(let _=0;_<q.length;_++)p.push(q[_])}return new Go(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,u_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Gi:l.length>1?h=new Ke:l.length===1?h=l[0]:h=new Re,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ri(h,r),r.extensions&&Xi(n,h,r),r.matrix!==void 0){let u=new Kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new Ke;n.name&&(r.name=i.createUniqueName(n.name)),ri(r,n),n.extensions&&Xi(e,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof an||f instanceof He)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let a=[],o=t.name?t.name:t.uuid,c=[];Ei[r.path]===Ei.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Ei[r.path]){case Ei.weights:l=ei;break;case Ei.rotation:l=ni;break;case Ei.position:case Ei.scale:l=ii;break;default:switch(n.itemSize){case 1:l=ei;break;case 2:case 3:default:l=ii;break}break}let h=i.interpolation!==void 0?r_[i.interpolation]:Ds,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Ei[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=rh(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ni?ih:ia;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function f_(s,t,e){let n=t.attributes,i=new nn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=rh(Ys[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=rh(Ys[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Qe;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function yf(s,t,e){let n=t.attributes,i=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=sh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(t.indices!==void 0&&!s.index){let a=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});i.push(a)}return pe.workingColorSpace!==Be&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),ri(s,t),f_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?a_(s,t.targets,e):s})}var Ks=(s=0,t=0,e=0)=>new P(s,t,e),d_={b:["b",0,0,0],h:["b",0,1.5,0],ul:["b",.205,1.4,0],fl:["ul",0,-.29,0],ur:["b",-.205,1.4,0],fr:["ur",0,-.29,0],tl:["b",.09,.92,0],sl:["tl",0,-.45,0],tr:["b",-.09,.92,0],sr:["tr",0,-.45,0]},Nr={cat:[[0,.36,.04],[0,.05,-.17]],dog:[[0,.52,.27],[0,.42,-.27]],deer:[[0,1.4,.54],[0,.95,-.45]],owl:[[0,.4,0],[0,.1,-.1]]},Sf=s=>!!Nr[s];function lh(s,t,e){let n=Nr[t]?{b:["b",0,0,0],h:["b",...Nr[t][0]],t:["b",...Nr[t][1]]}:d_,i={},r=[],a=[],o=[],c=[],l=[],h=[],u=[],f=Ks();for(let p in n){let w=s.getObjectByName(`${t}_${p}`);if(!w)continue;let v=new Gi,M=n[p];v.position.set(M[1],M[2],M[3]),v.name=p,p!=="b"&&i[M[0]].add(v),i[p]=v;let L=r.push(v)-1;w.updateWorldMatrix(!0,!0);let T=0,E=0,D=0;for(let q=p;q!=="b";q=n[q][0])T+=n[q][1],E+=n[q][2],D+=n[q][3];w.traverse(q=>{if(!q.isMesh)return;let _=q.geometry,S=_.attributes.position,V=_.attributes.normal,H=_.attributes.color,W=a.length/3,st=q.matrixWorld,K=new Zt().getNormalMatrix(st);for(let at=0;at<S.count;at++)f.fromBufferAttribute(S,at).applyMatrix4(st),a.push(f.x+T,f.y+E,f.z+D),f.fromBufferAttribute(V,at).applyMatrix3(K).normalize(),o.push(f.x,f.y,f.z),c.push(H.getX(at),H.getY(at),H.getZ(at),H.getW(at)),l.push(L,0,0,0),h.push(1,0,0,0);for(let at=0;at<_.index.count;at++)u.push(W+_.index.getX(at))})}let d=new Ce,m=be;d.setAttribute("position",new m(a,3)),d.setAttribute("normal",new m(o,3)),d.setAttribute("color",new m(c,4)),d.setAttribute("skinIndex",new Us(l,4)),d.setAttribute("skinWeight",new m(h,4)),d.setIndex(u);let x=new zs(d,e);x.add(i.b),x.bind(new Hs(r)),x.castShadow=!0,x.receiveShadow=!0,x.frustumCulled=!1;let g=new Ke;return g.add(x),{o:g,m:x,j:i,name:t,beast:!!Nr[t],t:Math.random()*9}}var Ae=Math.sin,p_=Math.cos;function Yi(s,t,e,n=1){let i=s.j,r=s.t+=e,a=1-Math.exp(-e*9),o=(l,h,u=0,f=0)=>{l&&(l.rotation.x+=(h-l.rotation.x)*a,l.rotation.y+=(u-l.rotation.y)*a,l.rotation.z+=(f-l.rotation.z)*a)},c=0;if(s.beast){let l=s.name;o(i.h,l==="deer"?.12+.1*Ae(r*.7):.1*Ae(r*1.3),.5*Ae(r*.6)),o(i.t,l==="owl"?.1:.2*Ae(r*2),l==="dog"?.6*Ae(r*11):.35*Ae(r*2.2)),t==="walk"&&(c=.05*Math.abs(Ae(r*8)))}else if(t==="wave"){let l=Ae(r*7.5),h=Math.max(0,Ae(r*3.1));o(i.ur,-.25,0,-2.75-.32*l),o(i.fr,0,0,.35-.5*l),o(i.ul,-.9,0,.25),o(i.fl,-1.1),o(i.h,-.1,.12*Ae(r*2.1)),o(i.b,.1,.1*Ae(r*1.7),.04*l),o(i.tl,-.05),o(i.tr,.05),o(i.sl,.1),o(i.sr,.1),c=.05*h*n}else if(t==="both"){let l=Ae(r*8);o(i.ur,-.2,0,-2.6-.3*l),o(i.ul,-.2,0,2.6+.3*l),o(i.fr,0,0,.3-.3*l),o(i.fl,0,0,-.3+.3*l),o(i.h,-.12,.1*Ae(r*2)),o(i.b,.06,0,.05*l),c=.05*Math.abs(Ae(r*4))}else if(t==="walk"){let l=Ae(r*8.5),h=p_(r*8.5);o(i.tl,-.62*l),o(i.tr,.62*l),o(i.sl,.15+.7*Math.max(0,h)),o(i.sr,.15+.7*Math.max(0,-h)),o(i.ul,.5*l,0,.1),o(i.ur,-.5*l,0,-.1),o(i.fl,-.45),o(i.fr,-.45),o(i.b,.07,0,0),o(i.h,0,.15*Ae(r*1.1)),c=.03*Math.abs(h)}else if(t==="ride")o(i.ul,-.75,0,.12),o(i.ur,-.75,0,-.12),o(i.fl,-.8,0,-.25),o(i.fr,-.8,0,.25),o(i.tl,-.06,0,.05),o(i.tr,.06,0,-.05),o(i.sl,.08),o(i.sr,.08),o(i.b,.04*Ae(r*1.6)),o(i.h,.05*Ae(r),.35*Ae(r*.6));else if(t==="step")o(i.ul,-1.7,0,.2),o(i.ur,-1.7,0,-.2),o(i.fl,-.3),o(i.fr,-.3),o(i.tl,-1.2),o(i.sl,1.3),o(i.tr,.3),o(i.sr,.4),o(i.b,.2),o(i.h,-.1),c=.25;else if(t==="bow"){let l=.5+.5*Ae(r*2.4-1.5);o(i.b,.55*l),o(i.h,.2*l),o(i.ul,.1-.4*l,0,.1),o(i.ur,.1-.4*l,0,-.1),o(i.fl,-.4*l),o(i.fr,-.4*l),o(i.tl,-.55*l),o(i.tr,-.55*l),o(i.sl,0),o(i.sr,0)}else o(i.ul,.05*Ae(r*1.3),0,.1),o(i.ur,-.05*Ae(r*1.3),0,-.1),o(i.fl,-.2),o(i.fr,-.2),o(i.tl,0,0,.04),o(i.tr,0,0,-.04),o(i.sl,.04),o(i.sr,.04),o(i.b,.02*Ae(r*1.6)),o(i.h,.04*Ae(r*.9),.25*Ae(r*.5));i.b.position.y+=(c-i.b.position.y)*Math.min(1,e*16)}var Dr=Ks(),qi=Ks(),sa=Ks(),Mf=Ks(),bf=new $e,X_=new $e,wf=Ks(0,-1,0),ah=new Kt;function ch(s,t,e,n){let i=s.j["u"+t],r=s.j["f"+t],a=.29,o=.31;s.o.updateWorldMatrix(!0,!0),Dr.setFromMatrixPosition(i.matrixWorld),ah.copy(s.j.b.matrixWorld).invert(),qi.copy(e).applyMatrix4(ah).sub(sa.copy(Dr).applyMatrix4(ah));let c=Math.min(a+o-.005,Math.max(.12,qi.length()));qi.setLength(1);let l=(a*a+c*c-o*o)/(2*a*c),h=Math.acos(Math.min(1,Math.max(-1,l)));Mf.copy(n).addScaledVector(qi,-n.dot(qi)).normalize(),sa.copy(qi).multiplyScalar(Math.cos(h)).addScaledVector(Mf,Math.sin(h)).normalize(),i.quaternion.setFromUnitVectors(wf,sa),Dr.copy(qi).multiplyScalar(c).addScaledVector(sa,-a).normalize(),bf.copy(i.quaternion).invert(),Dr.applyQuaternion(bf),r.quaternion.setFromUnitVectors(wf,Dr)}var Ki=[{id:"snack",soft:85,floor:1,beat:6,calm:.35,b:0,env:"alley",sky:"dusk",free:1,heat:.42,limit:150,len:70,gap:12,start:6,gush:1,keep:.8,pay:3e4,at:[1,0],fire:[["a",1,.3,.5]],people:[{who:"cook",r:3,pat:150,from:16}],events:[{t:9,ign:[["a",0,.85,.5]]},{t:20,ign:[["a",1,.8,.5]]},{t:34,ign:[["a",2,.5,.3]]},{t:52,ign:[["a",3,.3,.4],["a",1,.6,.5]]}]},{id:"laundry",soft:105,floor:3,beat:4.5,calm:.35,b:1,env:"alley",sky:"dusk",hydrant:1,heat:.45,limit:200,len:88,gap:12,start:5,gush:1,keep:.87,pay:42e3,at:[1,0],give:"hydrant",fire:[["r",1],["a",0,.8,.5]],people:[{who:"laundry",r:3,pat:95},{who:"student",r:8,pat:130,from:30}],events:[{t:26,ign:[["a",1,.4,.5]]},{t:48,ign:[["r",5]]},{t:72,ign:[["a",3,.5,.4],["r",6]]}]},{id:"radio",soft:55,floor:4,beat:4,calm:.4,b:2,env:"alley",sky:"night",hydrant:1,heat:.55,limit:215,len:105,gap:12,start:7,gush:2,keep:.76,pay:56e3,at:[1,1],give:"foam",fire:[["o",0],["a",1,.9,.5]],people:[{who:"radio",r:3,pat:100,from:8}],events:[{t:24,ign:[["a",0,.3,.5]]},{t:42,ign:[["o",1],["r",2]]},{t:70,ign:[["a",2,.5,.5]]},{t:88,ign:[["r",1],["a",2,.1,.5]]}]},{id:"villa",floor:5,beat:4,calm:.5,b:3,env:"villa",sky:"dusk",hydrant:1,heat:.72,limit:240,len:122,gap:13,start:8,gush:2,keep:.77,pay:7e4,at:[1,1],give:"basket",fire:[["r",1],["r",5]],people:[{who:"granny",r:9,pat:85},{who:"twins",r:14,pat:105},{who:"nurse",r:16,pat:120,from:22}],events:[{t:24,ign:[["a",0,.3,.5]]},{t:46,ign:[["r",7]]},{t:74,ign:[["r",12],["a",5,.5,.5]]}]},{id:"ivy",floor:6,beat:4,calm:.42,b:4,env:"villa",sky:"dusk",hydrant:1,wind:.35,heat:.66,limit:240,len:128,gap:13,start:10,gush:2,keep:.75,pay:8e4,at:[0,1],give:"fog",fire:[["a",0,.4,.1],["a",0,.7,.3]],people:[{who:"cat",x:1.4,y:12.75,z:-.35,pat:140,from:10},{who:"painter",r:7,pat:105,from:14}],events:[{t:26,ign:[["r",3],["a",1,.4,.5]]},{t:52,ign:[["a",2,.3,.4]]},{t:78,ign:[["a",3,.5,.5],["r",8]]}]},{id:"sealed",floor:6,beat:4,calm:.5,b:5,env:"villa",sky:"night",hydrant:1,heat:.72,limit:275,len:138,gap:14,start:8,gush:2,keep:.76,pay:95e3,at:[1,0],give:"door",fire:[["r",1,60],["a",0,.5,.1]],people:[{who:"mover",r:9,pat:100,from:6},{who:"drummer",r:15,pat:125,from:34}],events:[{t:26,ign:[["r",7,66]]},{t:48,ign:[["a",0,.7,.6],["r",4]]},{t:74,ign:[["r",13,64],["r",2,80]]}]},{id:"market",floor:7,beat:3.8,calm:.5,b:6,env:"market",sky:"dusk",hydrant:1,heat:.8,limit:260,len:140,gap:12,start:10,gush:2,keep:.65,pay:11e4,at:[1,0],give:"gas",fire:[["a",0,.5,.5],["a",5,.5,.5]],people:[{who:"fishwife",r:6,pat:90},{who:"ricecake",r:8,pat:120,from:20}],events:[{t:22,ign:[["a",7,.5,.5]]},{t:44,ign:[["a",2,.5,.5],["r",9]]},{t:70,ign:[["a",8,.5,.5],["r",5]]}]},{id:"cloth",floor:7,beat:3.8,calm:.5,b:7,env:"market",sky:"dusk",hydrant:4,wind:.55,heat:.78,limit:270,len:145,gap:12,start:12,gush:2,keep:.75,pay:125e3,at:[1,0],give:"wind",embers:1,fire:[["a",0,.2,.4],["a",0,.4,.7]],people:[{who:"tailor",r:5,pat:105,from:8},{who:"dog",r:7,pat:130,from:30}],events:[{t:24,ign:[["r",3]]},{t:42,wind:-.65,ign:[["a",1,.8,.5]]},{t:70,wind:.6,ign:[["a",2,.3,.5],["r",1]]}]},{id:"store",floor:7,beat:4,calm:.5,b:8,env:"market",sky:"night",hydrant:1,heat:.76,limit:295,len:150,gap:13,start:12,gush:2,keep:.8,pay:145e3,at:[1,0],give:"goggles",dark:1,fire:[["r",0,62],["a",1,.5,.3]],people:[{who:"guard",r:4,pat:95},{who:"driver",r:5,pat:125,from:36}],events:[{t:26,ign:[["r",2,72],["a",6,.5,.5]]},{t:52,ign:[["r",1,62],["o",2]]},{t:82,ign:[["a",5,.3,.5],["r",3]]}]},{id:"ridge",floor:7,beat:4,calm:.7,b:9,env:"temple",sky:"dusk",hydrant:4,wind:.5,heat:1.05,limit:275,len:150,gap:12,start:12,gush:3,keep:.6,pay:16e4,at:[1,0],give:"line",embers:1,soaked:0,fire:[["o",0],["o",3],["a",3,.1,.5]],people:[{who:"hiker",x:3.6,y:.2,z:1.6,pat:105,from:12},{who:"deer",x:-3.9,y:.2,z:1.8,pat:90}],events:[{t:26,ign:[["o",15]]},{t:48,wind:-.55,ign:[["o",14],["o",20]]},{t:78,wind:.4,ign:[["o",6],["a",4,.6,.5]]}]},{id:"hall",floor:7,beat:3.6,calm:.6,b:10,env:"temple",sky:"night",hydrant:1,wind:.3,heat:.88,limit:300,len:160,gap:12,start:12,gush:2,keep:.75,pay:18e4,at:[1,0],give:"heli",heli:2,embers:1,fire:[["o",0],["a",0,.05,.5],["o",2]],people:[{who:"cookmonk",r:2,pat:95},{who:"novice",r:6,pat:120,from:26}],events:[{t:26,ign:[["o",1],["o",3]]},{t:50,ign:[["a",1,.5,.5],["r",0]]},{t:80,wind:-.4,ign:[["r",4],["a",0,.9,.5]]}]},{id:"pagoda",floor:8,beat:3.6,calm:.6,b:11,env:"temple",sky:"night",hydrant:1,wind:.35,heat:.88,limit:345,len:195,gap:12,start:14,gush:3,keep:.62,pay:26e4,at:[1,0],give:"last",heli:2,embers:1,fire:[["a",3,.5,.5],["r",5],["o",0]],people:[{who:"elder",r:4,pat:120},{who:"girl",r:3,pat:115,from:20},{who:"owl",x:2.2,y:12.75,z:1.1,pat:150,from:44}],events:[{t:24,ign:[["a",0,.1,.5]]},{t:46,ign:[["o",6],["a",4,.5,.5]]},{t:72,wind:-.5,ign:[["r",6,0],["a",1,.8,.5]]},{t:104,ign:[["a",2,.5,.5],["o",3],["r",1]]}]}],Sn=Ki.length;var Zi=[...new Set(Ki.flatMap(s=>s.people.map(t=>t.who)))],Ur={cat:1,dog:1,deer:1,owl:1},On={pump1:35e3,tank:6e4,basket:8e4,foam:9e4,ladder:11e4,goggles:12e4,hose:14e4,pump2:19e4,paint:24e4},Or={pump1:1,tank:1,basket:3,foam:3,ladder:4,goggles:5,hose:6,pump2:7,paint:9},Tf=[0,6,13,20,28,36],Zs=()=>{let s=new Date;return s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate()};function Af(s){let t=s*48271%2147483647,e=()=>(t=t*48271%2147483647)/2147483647;e(),e();let n=Ki[2+(e()*(Sn-2)|0)],i=[...n.fire,...n.events.flatMap(c=>c.ign||[])],r=i.map(c=>[e(),c]).sort((c,l)=>c[0]-l[0]).map(c=>c[1]),a=r.splice(0,n.fire.length),o=n.events.map(c=>({t:Math.round(c.t*(.8+e()*.35)),ign:r.splice(0,c.ign?.length||0),wind:Math.round((e()-.5)*14)/10}));return{...n,fire:a,events:o,wind:Math.round((e()-.5)*12)/10,sky:e()<.5?"dusk":"night",heat:n.heat*(.95+e()*.15),give:null,pay:Math.round(n.pay*.006)*100,daily:s,seed:1+(e()*9999|0)}}var m_=globalThis.pogl,g_=(s,t)=>m_?.asset?.(s)||`assets/${s}.${t}`,cn=s=>new Ft(s),kn=(s=0,t=0,e=0)=>new P(s,t,e),x_=Math.PI*2,__=Math.random,oi=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Js=Math.hypot,hh={dusk:{d:[-11,12,15],sc:"#ffb9a0",si:1.15,top:"#1d3260",mid:"#7d5a86",hor:"#ff9a58",cl:"#e07a62",hs:"#7f95d0",hg:"#6b4a44",hi:1.25,fog:["#8a6478",40,260],star:.25,ei:.7},night:{d:[12,15,13],sc:"#a9c0ff",si:.75,top:"#060c1e",mid:"#152444",hor:"#3d4468",cl:"#2a3350",hs:"#5a72b0",hg:"#33303c",hi:1,fog:["#232c48",34,230],star:1,ei:.55}};var $s=`#include <tonemapping_fragment>
#include <colorspace_fragment>
`;async function y_(s){if(!s.ok)throw Error("model "+s.status);let t=await s.arrayBuffer(),e=new DataView(t),n=e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n)));return new Response(new Blob([new Uint8Array(t,28+n,i.buffers[0].byteLength)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function v_(s=256){let t=new Uint8Array(s*s*4),e=[],n=11,i=()=>(n=n*48271%2147483647)/2147483647;for(let o=0;o<4096;o++)e.push(i());let r=(o,c,l,h)=>{let u=Math.floor(o),f=Math.floor(c),d=o-u,m=c-f,x=d*d*(3-2*d),g=m*m*(3-2*m),p=(w,v)=>e[(w%l+l)%l*71+(v%l+l)%l*193+h*911&4095];return(p(u,f)*(1-x)+p(u+1,f)*x)*(1-g)+(p(u,f+1)*(1-x)+p(u+1,f+1)*x)*g};for(let o=0;o<s;o++)for(let c=0;c<s;c++)for(let l=0;l<4;l++){let h=0,u=.5,f=l===3?16:4;for(let d=0;d<5;d++){let m=r(c/s*f,o/s*f,f,l*7+d);l===1&&(m=1-Math.abs(m*2-1)),h+=m*u,u*=.5,f*=2}t[(o*s+c)*4+l]=oi((h-.5)*(l===1?1.5:1.9)+.5-(l===1?.12:0))*255}let a=new Mi(t,s,s);return a.wrapS=a.wrapT=Jn,a.magFilter=ke,a.minFilter=fn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function M_(s,t){let e=s.geometry,n=e.attributes.position,i=e.index;s.updateWorldMatrix(!0,!1);let r=kn(),a=kn(),o=kn(),c=Array.from({length:8},()=>[[],[]]);for(let l=0;l<i.count;l+=3){let h=i.getX(l),u=i.getX(l+1),f=i.getX(l+2);r.fromBufferAttribute(n,h).applyMatrix4(s.matrixWorld),a.fromBufferAttribute(n,u).applyMatrix4(s.matrixWorld),o.fromBufferAttribute(n,f).applyMatrix4(s.matrixWorld);let d=Math.floor((Math.atan2(r.x+a.x+o.x,r.z+a.z+o.z-33)/x_+.5)*8+.5)&7,m=Js(r.x,r.z-4),x=Math.max(r.y,a.y,o.y);a.sub(r),o.sub(r),c[d][x>.12&&m<21&&a.cross(o).length()>.03?0:1].push(h,u,f)}return c.filter(l=>l[0].length+l[1].length).map(([l,h])=>{let u=new Ce,f=l.concat(h);for(let x in e.attributes)u.setAttribute(x,e.attributes[x]);u.setIndex(f);let d=new nn;for(let x of f)d.expandByPoint(r.fromBufferAttribute(n,x));u.boundingBox=d,u.boundingSphere=d.getBoundingSphere(new Qe);let m=new _e(u,s.material);return m.name=s.name,m.castShadow=t&&l.length>0,m.receiveShadow=!0,m.onBeforeShadow=()=>u.setDrawRange(0,l.length),m.onAfterShadow=()=>u.setDrawRange(0,1/0),s.parent.add(m),m.position.copy(s.position),m.quaternion.copy(s.quaternion),m.scale.copy(s.scale),m})}function Ef(s,t){let e=new Yo,n=new ks(2,2);e.index=n.index,e.setAttribute("position",n.attributes.position);let i=t.map(([r,a])=>{let o=new ti(new Float32Array(s*a),a);return o.setUsage(Qo),e.setAttribute(r,o),o});return e.instanceCount=0,[e,...i]}async function Rf(s,t){let e=new na,n=new br,i=new Map,r=O=>(i.has(O)||i.set(O,pogl.need(O).then(()=>fetch(g_(O,"glb"))).then(y_).then(U=>e.parseAsync(U,"")).then(U=>U.scene).catch(U=>{throw i.delete(O),U})),i.get(O));s.shadowMap.enabled=!0,s.shadowMap.type=pc,s.shadowMap.autoUpdate=!1;let a=new Xs("#fff",1),o=new Xo("#fff","#888",1);a.castShadow=!0,a.shadow.mapSize.setScalar(t?1024:2048),Object.assign(a.shadow.camera,{left:-21,right:21,top:21,bottom:-17,near:1,far:80}),a.shadow.bias=-6e-4,a.shadow.normalBias=.07,n.add(a,a.target,o),n.fog=new Do("#fff",60,300);let c=v_(),l={tm:{value:0},noise:{value:c},burn:{value:null},glow:{value:null},paint:{value:cn("#c81f1a")},fl:{value:1},wind:{value:0},gog:{value:0},lampK:{value:1.5}},h=(O,U)=>{let Z=new bi({vertexColors:!0,envMapIntensity:1});return U&&(Z.side=qe),Z.onBeforeCompile=Y=>{Object.assign(Y.uniforms,l),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wp;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
wp=(modelMatrix*q).xyz;}`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp;uniform float tm,fl,gog,lampK;uniform sampler2D noise,burn,glow;uniform vec3 paint;`).replace("#include <color_fragment>",`#include <color_fragment>
float sf=vColor.a;if(sf>.6&&sf<.7)diffuseColor.rgb*=paint;`+(U?`vec2 bu=vec2((wp.x+12.)/24.,(wp.y+1.)/20.);vec4 bm=texture2D(burn,bu);vec4 n0=texture2D(noise,wp.xy*.23+wp.z*.17),n1=texture2D(noise,wp.xy*.9+wp.z*.31);float nn=n0.r*.6+n1.g*.4;float ch=smoothstep(.02,.8,bm.r*1.15+(nn-.5)*.55*step(.02,bm.r));
      float thin=step(.85,sf)*step(sf,.965);if(thin>.5&&bm.r+(nn-.5)*.5>.8)discard;float edge=thin*smoothstep(.5,.78,bm.r+(nn-.5)*.5);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.019,.018)*(.6+nn),ch*.96);float wet=smoothstep(.12,.7,bm.b+(n1.r-.5)*.25);diffuseColor.rgb*=1.-.42*wet;float fm=smoothstep(.25,.6,bm.a+(n1.g-.45)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.95,.96)*(.78+.3*n1.r),fm);`:"")).replace("#include <roughnessmap_fragment>","float roughnessFactor=sf>.8?.9:sf>.7?.42:sf>.6?.28:sf>.37?.35:sf>.12?.08:.4;"+(U?"roughnessFactor=mix(mix(roughnessFactor,.95,ch*.8),.12,wet*.75);":"")).replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.6)?.7:0.;").replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*lampK"+(U?"*(1.-ch)":"")+";"+(U?`vec3 gl=texture2D(glow,bu).rgb;float dz=wp.z<-.4?1.7:exp(-max(0.,wp.z-1.)*.35);vec3 Nw=normalize(inverseTransformDirection(normalize(vNormal),viewMatrix));float fc=.55+.45*abs(Nw.z)+.35*max(0.,-Nw.y);totalEmissiveRadiance+=(diffuseColor.rgb*.92+.02)*gl.r*fl*fc*dz*vec3(1.25,.36,.07);
      float cr=smoothstep(.62,.9,n1.g+.25*sin(tm*2.3+n0.r*20.)*.3);totalEmissiveRadiance+=vec3(2.6,.42,.05)*ch*bm.g*cr*(1.-wet)*.9;totalEmissiveRadiance+=vec3(3.6,1.,.16)*edge*(.3+bm.g)*(1.-wet);
      totalEmissiveRadiance+=vec3(1.5,.16,.03)*smoothstep(.35,.95,gl.g)*(.55+.45*sin(tm*7.+n0.r*9.))*(1.-ch)*.4;totalEmissiveRadiance=mix(totalEmissiveRadiance,totalEmissiveRadiance+vec3(.75,.12,.02)*gl.g*(.35+.9*smoothstep(.36,.5,abs(fract(gl.g*4.)-.5))),gog*step(wp.z,1.2)*(1.-gl.r)*.8);`:"")).replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},Z.customProgramCacheKey=()=>O,Z},u=h("surf"),f=h("bld",!0),d={top:{value:cn("#fff")},mid:{value:cn("#fff")},hor:{value:cn("#fff")},cc:{value:cn("#fff")},star:{value:0},noise:{value:c}},m=new _e(new Er(390,32,20),new Fe({side:Ze,depthWrite:!1,fog:!1,uniforms:d,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,cc;uniform float star;uniform sampler2D noise;float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);float az=.55+.45*dot(normalize(v.xz+1e-4),normalize(vec2(-.35,-1.)));vec3 c=mix(mix(mid,hor,az),mid,smoothstep(0.,.2+.1*az,y));c=mix(c,top,smoothstep(.1,.62,y));vec2 q=v.xz/(y+.22)*.22;float f=texture2D(noise,q).r*.65+texture2D(noise,q*3.1+.3).r*.35;float k=smoothstep(.5,.78,f)*smoothstep(.02,.16,y)*(1.-smoothstep(.4,.9,y));float lit=1.-smoothstep(.0,.5,y);c=mix(c,mix(top*1.25,cc,lit*az),k*.75);
    vec3 g=floor(v*170.);float s=h(g);vec3 fr=fract(v*170.)-.5;c+=star*step(.9965,s)*smoothstep(.45,.1,length(fr))*smoothstep(.12,.4,y)*(1.-k)*(.5+.7*h(g+3.));gl_FragColor=vec4(c,1.);
${$s}}`}));m.renderOrder=-1,m.frustumCulled=!1,n.add(m);let x=new Bs(s),g={},p=O=>{if(g[O])return g[O];let U=new br,Z=new _e(new Er(40,24,16),m.material);U.add(Z);let Y=new _e(new Bo(40,20).rotateX(-Math.PI/2),new pn({color:O==="dusk"?"#4a3a40":"#14161e"}));Y.position.y=-2,U.add(Y);let G=s.toneMapping;return s.toneMapping=Dn,g[O]=x.fromScene(U,.02).texture,s.toneMapping=G,g[O]},w=[0,1,2].map(()=>{let O=new Wi("#ff8a35",0,34,1.7);return O.position.set(0,4,3),n.add(O),{l:O,x:0,y:4,z:3,w:0}}),v=new Wi("#ff2a18",0,22,1.8);v.position.set(0,4,14),n.add(v);let M=96,L=80,T=24/M,E=20/L,D=new Uint8Array(M*L*4),q=new Float32Array(M*L*4),_=new Mi(D,M,L);_.magFilter=_.minFilter=ke,_.needsUpdate=!0,l.burn.value=_;let S=32,V=26,H=new Uint8Array(S*V*4),W=new Float32Array(S*V*2),st=new Mi(H,S,V);st.magFilter=st.minFilter=ke,st.needsUpdate=!0,l.glow.value=st;let K=(O,U)=>{let Z=oi(Math.round((O+12)/24*S-.5),0,S-1),Y=oi(Math.round((U+1)/20*V-.5),0,V-1);return W[(Y*S+Z)*2]},at=[],j=O=>{q.fill(0),at=O.cells.map(U=>{let Z=[],Y=[],G=U.kind==="room"?2.1:U.kind==="grass"?.2:.9,$=U.kind==="room"?.35:.3;for(let rt=0;rt<L;rt++){let ct=(rt+.5)*E-1;if(!(ct<U.y-U.h/2-.35||ct>U.y+U.h/2+G))for(let mt=0;mt<M;mt++){let Nt=(mt+.5)*T-12,_t=Math.max(0,Math.abs(Nt-U.x)-U.w/2),X=ct>U.y?Math.max(0,ct-U.y-U.h/2):Math.max(0,U.y-U.h/2-ct),k=ct>U.y+U.h/2,lt=k?(1-X/G)*(_t<.1+X*.25?.85:.85*Math.max(0,1-(_t-.1-X*.25)/.4)):1-Js(_t,X)/$;lt<=.02||Z.push((rt*M+mt)*4,Math.min(1,lt),k||_t+X>0?0:1)}}for(let rt=0;rt<V;rt++)for(let ct=0;ct<S;ct++){let mt=(ct+.5)*24/S-12,Nt=(rt+.5)*20/V-1,_t=Js(Math.max(0,Math.abs(mt-U.x)-U.w/2),Math.max(0,Math.abs(Nt-U.y-.4)-U.h/2)*(Nt>U.y?.8:1)),X=Math.exp(-_t*_t/(Nt>U.y?7:4.5));X>.02&&Y.push((rt*S+ct)*2,X)}return{a:Z,g:Y}})},Mt=0,Tt=(O,U)=>{if(Mt===0){for(let Z=0;Z<q.length;Z+=4)q[Z+1]=0,q[Z+3]=0;W.fill(0),O.cells.forEach((Z,Y)=>{let{a:G,g:$}=at[Y],rt=Z.shut?0:oi((1-Z.fuel)*1.25+(Z.fuel<1||Z.on?.12*Z.I:0)),ct=Z.shut?0:Z.on?Z.I:oi(Z.T*.3-.13)*.8,mt=Z.wet*.8,Nt=Z.foam;for(let k=0;k<G.length;k+=3){let lt=G[k],qt=G[k+1],ne=rt*qt;ne>q[lt]&&(q[lt]=ne),ct*qt>q[lt+1]&&(q[lt+1]=ct*qt),G[k+2]&&(mt>q[lt+2]&&(q[lt+2]=mt),Nt>q[lt+3]&&(q[lt+3]=Nt))}let _t=Z.shut?0:Z.on?Z.I*Math.min(1.8,Z.out):0,X=Z.shut?Z.T*.8:Z.pre?.6+.1*(5-Z.pre):Z.on?.3:0;if(_t>.01||X>.01)for(let k=0;k<$.length;k+=2){W[$[k]]+=_t*$[k+1]*.3;let lt=X*$[k+1]*$[k+1]*$[k+1];lt>W[$[k]+1]&&(W[$[k]+1]=lt)}})}else if(Mt===1)for(let Z=0;Z<L;Z++)for(let Y=0;Y<M;Y++){let G=(Z*M+Y)*4+2,$=q[G];if($>.01){if($*=.985,Z>0&&$>.3){let rt=G-M*4;q[rt]<$*.97&&(q[rt]+=($-q[rt])*.35*(Y*7%5>1?1:.3))}q[G]=$}}else if(Mt===2){for(let Z=0;Z<q.length;Z++)D[Z]=oi(q[Z])*255;_.needsUpdate=!0;for(let Z=0;Z<S*V;Z++)H[Z*4]=oi(W[Z*2]/1.6)*255,H[Z*4+1]=oi(W[Z*2+1])*255,H[Z*4+3]=255;st.needsUpdate=!0}Mt=(Mt+1)%3},Dt=(O,U,Z,Y)=>{let G=Math.floor((O+12-Z)/T),$=Math.ceil((O+12+Z)/T),rt=Math.floor((U+1-Z)/E),ct=Math.ceil((U+1+Z)/E);for(let mt=Math.max(0,rt);mt<=Math.min(L-1,ct);mt++)for(let Nt=Math.max(0,G);Nt<=Math.min(M-1,$);Nt++){let _t=Js((Nt+.5)*T-12-O,(mt+.5)*E-1-U);if(_t<Z){let X=(mt*M+Nt)*4+2;q[X]=Math.min(1,q[X]+Y*(1-_t/Z))}}},ue=t?230:340,[me,et,ht]=Ef(ue,[["iA",4],["iB",4]]),Ct=new _e(me,new Fe({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:mc,blendSrc:gc,blendDst:mr,uniforms:{tm:l.tm,noise:l.noise,wind:l.wind},vertexShader:`attribute vec4 iA,iB;varying vec2 u;varying vec4 b;varying float asp;uniform float wind,tm;void main(){b=iB;vec3 q=iA.xyz;vec3 r=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);r=normalize(r);float w=iA.w,h=iB.x;asp=w/h;
    if(iB.w>.5&&iB.w<1.5){u=position.xy;vec4 p=viewMatrix*vec4(q,1.);p.xy+=position.xy*w;p.z+=.4;gl_Position=projectionMatrix*p;return;}
    float v=position.y*.5+.5;u=vec2(position.x,v);float s=iB.y;q+=r*position.x*w*(1.+.25*v);q.y+=v*h;q.x+=(wind*1.1+sin(tm*2.1+s*40.)*.16)*v*v*h*.55;if(iB.w<.5)q.z+=v*.45;vec4 e=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*e;if(iB.w<1.5||iB.w>2.5){e.z+=.5;vec4 g=projectionMatrix*e;gl_Position.z=g.z/max(.1,g.w)*gl_Position.w;}}`,fragmentShader:`varying vec2 u;varying vec4 b;varying float asp;uniform float tm;uniform sampler2D noise;void main(){float I=b.z;
    if(b.w>.5&&b.w<1.5){float r=length(u);float a=max(0.,1.-r);a*=a;gl_FragColor=vec4(vec3(1.,.3,.05)*a*I*.4,0.);
    ${$s}return;}
    float y=u.y,s=b.y,t=tm*(.75+.35*s);vec2 q=vec2(u.x*asp*.55+s*7.3,y*.62-t*.62)*.62;float a0=texture2D(noise,q*.55+vec2(0.,-t*.05)).r;vec2 wob=vec2((a0-.5)*1.5*(.15+y),0.);float n1=texture2D(noise,q+wob*.25+vec2(s*3.,0.)).g;float n2=texture2D(noise,q*2.3+wob*.4-vec2(0.,t*.35)).r;float n=n1*.62+n2*.38;
    float x=u.x+wob.x*.75;float tip=.62+.3*sin(s*31.+x*3.)*.5+.38*a0;float yy=y/tip;float w=b.w>1.5?.86:mix(.92,.22,pow(clamp(yy,0.,1.),.85));float bd=1.-pow(abs(x)/w,2.);bd=max(bd,-1.)*smoothstep(1.,.72,abs(u.x));
    float f=-.3*smoothstep(.5,1.,abs(u.x))+bd*(1.12-yy)*1.25+(n-.5)*(1.1+.62*y)-.16;f*=smoothstep(1.,.8,y);f=f*(.55+.6*I);float al=smoothstep(.02,.32,f)*smoothstep(.0,.3,y-.26*x*x+.5*(n-.5)+.06)*(b.w>.1&&b.w<.5?smoothstep(.02,.5,y+(n2-.5)*.34):smoothstep(0.,.2,y+(n2-.5)*.1))*smoothstep(1.,.8,abs(u.x));if(al<.01)discard;float k=smoothstep(.08,1.05,f+(n2-.5)*.25);
    k=clamp(k*(1.12-.62*yy),0.,1.);vec3 c=mix(vec3(.42,.02,.002),vec3(1.25,.13,.006),smoothstep(0.,.25,k));c=mix(c,vec3(1.9,.46,.018),smoothstep(.2,.5,k));c=mix(c,vec3(2.3,1.02,.08),smoothstep(.45,.78,k));c=mix(c,vec3(2.7,1.75,.42),smoothstep(.8,1.,k));al*=min(1.,I*3.);gl_FragColor=vec4(c*al,al*(.62+.36*k));
    ${$s}}`}));Ct.frustumCulled=!1,Ct.renderOrder=6,n.add(Ct);let bt=0,Ot=(O,U,Z,Y,G,$,rt,ct)=>{if(bt>=ue)return;let mt=bt++*4,Nt=et.array,_t=ht.array;Nt[mt]=O,Nt[mt+1]=U,Nt[mt+2]=Z,Nt[mt+3]=Y,_t[mt]=G,_t[mt+1]=$,_t[mt+2]=rt,_t[mt+3]=ct},Bt=t?150:240,[ie,fe,te,R]=Ef(Bt,[["iP",4],["iD",4],["iC",2]]),Pe=new Fe({transparent:!0,depthWrite:!1,uniforms:{noise:l.noise,amb:{value:cn("#fff")},sky:{value:cn("#fff")},fl:l.fl,gog:l.gog,part:{value:0}},vertexShader:"attribute vec4 iP,iD;attribute vec2 iC;uniform float part;varying vec2 u;varying vec4 d;varying vec2 c;varying float fd,wy,ca,sa;void main(){d=iD;c=iC;vec4 p=viewMatrix*vec4(iP.xyz,1.);fd=-p.z;float a=iD.y*6.28+iD.x*.5*(iD.y-.5);ca=cos(a);sa=sin(a);u=position.xy;p.xy+=u*iP.w;wy=iP.y+u.y*iP.w;gl_Position=projectionMatrix*p;if(step(.45,iC.x)!=part)gl_Position=vec4(9.,9.,9.,1.);}",fragmentShader:`varying vec2 u;varying vec4 d;varying vec2 c;varying float fd,wy,ca,sa;uniform sampler2D noise;uniform vec3 amb,sky;uniform float fl,gog;void main(){float r=length(u);if(r>1.)discard;vec2 v=vec2(ca*u.x-sa*u.y,sa*u.x+ca*u.y);vec2 q=v*.17+d.y*vec2(3.1,7.7);float n=texture2D(noise,q+d.x*.012).r,n2=texture2D(noise,q*2.7+.3-d.x*.02).g;float e=n*.6+n2*.4;float a=smoothstep(1.,.2,r+(.52-e)*1.35)*smoothstep(1.,.55,r)*d.z;a*=mix(1.,mix(.35,1.,c.x),gog);if(a<.012)discard;
    vec3 N=normalize(vec3(u+(e-.5)*1.1,.8));float up=clamp(N.y*.5+.5,0.,1.);float dn=clamp(-N.y*.65+.4+(e-.5)*1.3,0.,1.);vec3 base=mix(vec3(.05,.048,.052),vec3(.8,.84,.88),c.x);vec3 col=base*(amb*(.55+.5*e)+sky*up*(.6+e));col+=mix(vec3(1.,.36,.09)*(.1+.1*e),vec3(1.,.55,.25)*.55,c.x)*d.w*fl*(.25+1.5*dn*dn);gl_FragColor=vec4(col,a*smoothstep(.8,3.8,fd)*smoothstep(-.1,.9,wy));
    ${$s}}`}),ee=new _e(ie,Pe);ee.frustumCulled=!1,ee.renderOrder=4,n.add(ee);let le=Pe.clone();for(let O in Pe.uniforms)O!=="part"&&(le.uniforms[O]=Pe.uniforms[O]);le.uniforms.part.value=1;let Ht=new _e(ie,le);Ht.frustumCulled=!1,Ht.renderOrder=7,n.add(Ht);let ce=Array.from({length:Bt},()=>({l:0,m:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:1,a:1,r:0,w:0,up:0,q:0})),Wt=ce.map((O,U)=>U),A=0,y=(O,U,Z,Y,G,$,rt,ct,mt,Nt,_t=0,X=0)=>{let k=ce[A=(A+1)%Bt];for(let lt=0;lt<9&&k.l>k.m*.3;lt++)k=ce[A=(A+1)%Bt];k.l=k.m=rt,k.x=O,k.y=U,k.z=Z,k.vx=Y,k.vy=G,k.vz=$,k.s=ct,k.g=mt,k.a=Nt,k.r=__(),k.w=_t,k.up=X},F=t?700:1300,Q=new Float32Array(F*3),ot=new Float32Array(F*4),tt=new Float32Array(F),Lt=Array.from({length:F},()=>({l:0,m:1,x:0,y:0,z:0,g:9,s:0,a:1,k:0,e:0})),pt=new Ce;pt.setAttribute("position",new Te(Q,3)),pt.setAttribute("col",new Te(ot,4)),pt.setAttribute("size",new Te(tt,1));let At=new Fe({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/max(.2,-p.z),90.);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=c.a*smoothstep(1.,.3,d);if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
${$s}}`}),se=new Gs(pt,At);se.frustumCulled=!1,se.renderOrder=7,n.add(se);let ut=0,It=(O,U,Z,Y,G,$,rt,ct,mt,Nt,_t,X,k=9,lt=0,qt=0)=>{let ne=Lt[ut=(ut+1)%F],de=ut;ne.l=ne.m=rt,ne.x=Y,ne.y=G,ne.z=$,ne.g=k,ne.s=ct,ne.k=lt,ne.a=X,ne.e=qt,Q[de*3]=O,Q[de*3+1]=U,Q[de*3+2]=Z,ot[de*4]=mt,ot[de*4+1]=Nt,ot[de*4+2]=_t},kt=170,Gt=O=>{let U=new Ce,Z=new Float32Array(kt*6),Y=new Float32Array(kt*8),G=[];for(let rt=0;rt<kt-1;rt++)G.push(rt*2,rt*2+1,rt*2+2,rt*2+2,rt*2+1,rt*2+3);U.setAttribute("position",new Te(Z,3).setUsage(Qo)),U.setAttribute("d",new Te(Y,4).setUsage(Qo)),U.setIndex(G),U.setDrawRange(0,0);let $=new _e(U,Et);return $.frustumCulled=!1,$.renderOrder=O,n.add($),{g:U,p:Z,d:Y,m:$}},Et=new Fe({transparent:!0,depthWrite:!1,side:qe,uniforms:{noise:l.noise,amb:{value:cn("#fff")},sky:{value:cn("#fff")},tm:l.tm},vertexShader:"attribute vec4 d;varying vec4 e;void main(){e=d;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 e;uniform sampler2D noise;uniform vec3 amb,sky;void main(){float x=e.x,s=e.y,t=e.z,k=fract(e.w)*2.,mist=step(1.,e.w);float foam=step(2.,e.w);float n=texture2D(noise,vec2(s*.21,x*.16+s*.013)).r,n2=texture2D(noise,vec2(s*.9,x*.45)).g,n3=texture2D(noise,vec2(s*2.3,x*.9)).r;float ed=1.-abs(x);
    float a,l;if(mist>.5&&foam<.5){a=smoothstep(0.,.9,ed)*(.1+.5*n*n2)*smoothstep(.03,.4,t);l=.8+.6*n;}else{float br=smoothstep(.25,.85,t);a=smoothstep(0.,.35,ed+(n2-.5)*(.4+1.2*br))*(1.-br*.55*smoothstep(.35,.7,n3));l=.55+.75*smoothstep(.35,.8,n2)+.5*smoothstep(.65,.9,n3)+.35*x;a=mix(a,min(1.,a*1.2),foam);}
    vec3 c=mix(vec3(.62,.76,.88),vec3(.97,.98,1.),foam)*(amb*.9+sky*1.3)*l+vec3(1.,.5,.18)*k*(.25+.5*l)*l;gl_FragColor=vec4(c,a*.92);if(a<.01)discard;
    ${$s}}`}),re=Gt(8),Yt=Gt(5),Jt=[],C=new _e(new Ho(6.1,7.1,64,1,0,Math.PI),new Fe({transparent:!0,depthWrite:!1,depthTest:!1,blending:pr,side:qe,uniforms:{a:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float a;void main(){float r=(length(p)-6.1)/1.;vec3 c=clamp(vec3(1.5-abs(r*6.-4.6),1.4-abs(r*6.-3.),1.5-abs(r*6.-1.4)),0.,1.);float e=smoothstep(0.,.2,r)*smoothstep(1.,.8,r)*smoothstep(0.,3.6,p.y);gl_FragColor=vec4((c*.8+.2)*e*a*.42,1.);}"}));C.renderOrder=9,C.visible=!1,n.add(C);let[St,J,it]=await Promise.all([r("kit"),r("hero"),r("folk")]),dt=(O,U=!0)=>{let Z=St.getObjectByName(O),Y=new Ke;return Z.updateWorldMatrix(!0,!0),Z.traverse(G=>{if(G.isMesh){let $=new _e(G.geometry,u);$.applyMatrix4(G.matrixWorld),$.castShadow=U,$.receiveShadow=!0,Y.add($)}}),Y},wt=dt("truck"),oe=dt("turret"),ve=[0,1,2,3].map(O=>dt("lad"+O)),we=dt("basket"),he=dt("wide"),Ee=dt("gun"),sn=[0,1,2].map(O=>dt("tip"+O)),Ri=dt("hydrant"),ts=dt("beacon",!1),ze=dt("heli"),ci=dt("rotor",!1),Ci=dt("bucket"),es=dt("bird"),ns=dt("crew"),Cn=new Ke;Cn.add(wt,ns,oe,ts),n.add(Cn,we,Ri,ze,es);let zn=new Ke;zn.add(...ve),n.add(zn),we.add(he,Ee),Ee.add(...sn),ze.add(ci,Ci),ci.position.set(0,0,0),ze.visible=!1,es.visible=!1,he.visible=!1;let xn=lh(J,"hero",u);we.add(xn.o);let In={},Br=O=>(In[O]||(In[O]=lh(it,O,u),n.add(In[O].o)),In[O]),ga=[0,1].map(O=>{let U=new zo(1.5,7,20,1,!0).translate(0,-3.5,0).rotateZ(Math.PI/2),Z=new _e(U,new Fe({transparent:!0,depthWrite:!1,side:qe,blending:pr,uniforms:{a:{value:1}},vertexShader:"varying vec3 p,n,v;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 p,n,v;uniform float a;void main(){float k=1.-clamp(abs(p.x)/7.,0.,1.);float f=pow(abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(vec3(1.,.08,.04)*k*k*f*.5*a,1.);}"}));return Z.frustumCulled=!1,n.add(Z),Z}),Xt={scene:n,sun:a,hemi:o,M:u,U:l,D:ce,P:Lt,cloud:y,puff:It,soak:Dt,flame:Ot,glowAt:K,glb:r,hero:xn,truck:wt,rig:Cn,basket:we,wide:he,gun:Ee,tips:sn,heli:ze,rotor:ci,bucket:Ci,bird:es,hydrant:Ri,beacon:ts,bow:C,fire:Ct,dust:ee,pts:se,folk:In,low:t,camera:null,shotV:null,bld:null,doors:[],load:0,red:v,lit:w,J1:re,J2:Yt},b={x:0,y:3.2,z:13.6},I=kn(),B=kn(),z=kn(),N=kn(),ft=(O,U)=>{bt=0;let Z=Xt.dim;for(let Y of O.cells){if(Y.I<.03||Y.shut)continue;let G=Y.I,$=Y.i*.618%1,rt=Y.kind,ct=Math.max(Y.z,0),mt=.9+.13*Math.sin(U*5+$*30)+.08*Math.sin(U*11.3+$*50);if(rt==="room"){let Nt=Y.y-Y.h/2;if(Ot(Y.x,Nt-.1,-1.25,Y.w*.62,Y.h*1.18*(.6+.5*G)*mt,$,G,2),G>.25){let _t=oi((G-.25)/.6);for(let X=0;X<3;X++)Ot(Y.x+(X-1)*Y.w*.24,Y.y-Y.h*(X===1?.34:.22),.1+.07*X,Y.w*(.36+.1*_t),(1.7+1.6*_t)*mt*(X===1?1.15:.85+.12*$),($+X*.37)%1,G*(.7+.3*_t),.3)}Ot(Y.x,Y.y+.4,.6,Y.w*1.9,0,0,.34*G*mt,1)}else if(rt==="tree"){for(let Nt=0;Nt<6;Nt++){let _t=Nt*2.4+$*6,X=Y.w*.33*Math.sqrt((Nt+.5)/6);Ot(Y.x+Math.cos(_t)*X*1.2,Y.y-Y.h*.42+Y.h*.62*Nt/6,Y.z+Math.sin(_t)*X+.5,.75+.35*G,(1.6+1.2*G)*mt,($+Nt*.29)%1,G,3)}Ot(Y.x,Y.y,Y.z+1,Y.w*1.5,0,0,.32*G*mt,1)}else if(rt==="grass")Ot(Y.x-Y.w*.2,Y.y-Y.h*.5,ct+.15,Y.w*.5,(.7+.5*G)*mt,$,G,0),Ot(Y.x+Y.w*.25,Y.y-Y.h*.5,ct+.3,Y.w*.45,(.55+.5*G)*mt,($+.4)%1,G,0);else{let Nt=rt==="cloth"||rt==="vine"?1.25:rt==="eave"?1.9:1.6,_t=(Y.i*.755%1-.5)*Y.h*.7;Ot(Y.x-Y.w*.16+_t*.3,Y.y-Y.h*.62+_t,ct+.12,Y.w*(.62+.16*$)+.1,(Y.h*.5+Nt*(.35+.75*G))*mt,$,G,0),Ot(Y.x+Y.w*.24-_t*.4,Y.y-Y.h*.34-_t,ct+.22,Y.w*.42+.08,(Y.h*.4+Nt*(.25+.6*G))*(1.9-mt),($+.53)%1,G,0),Y.i%2&&Ot(Y.x,Y.y+.3,ct+.6,2.1,0,0,.2*G*mt,1)}}},vt=kn(),Rt=kn(),Pt=(O,U,Z,Y,G)=>{let $=U.par,rt=U.noz;Y.rx=Y.x,Y.ry=Y.y,Y.rz=Y.z;let ct=0,mt=O.p,Nt=O.d;Jt.length=0;for(let k=$.length-1;k>=0;k--)$[k].n!==1&&Jt.push($[k]);if(Jt.length<2){O.g.setDrawRange(0,0);return}let _t=Math.min(Jt.length,kt);for(let k=0;k<_t;k++){let lt=Jt[k];lt.rx=lt.x,lt.ry=lt.y,lt.rz=lt.z}for(let k=0;k<4;k++)for(let lt=1;lt<_t-1;lt++){let qt=Jt[lt],ne=Jt[lt-1],de=Jt[lt+1];ne.id-de.id>3||(qt.rx=qt.rx*.5+(ne.rx+de.rx)*.25,qt.ry=qt.ry*.5+(ne.ry+de.ry)*.25,qt.rz=qt.rz*.5+(ne.rz+de.rz)*.25)}let X=U.flow&&Jt[0].id>=U.shots-2;for(let k=X?-1:0;k<_t&&ct<kt-1;k++){let lt=k<0?Y:Jt[k],qt=Jt[Math.min(_t-1,k+1)],ne=k>0?Jt[k-1]:lt;if(vt.set(qt.rx-ne.rx,qt.ry-ne.ry,qt.rz-ne.rz),k>0&&Jt[k-1].id-Jt[k].id>1){let Pn=ct-1;for(let Ue=0;Ue<2;Ue++){mt[ct*6+Ue*3]=mt[Pn*6],mt[ct*6+Ue*3+1]=mt[Pn*6+1],mt[ct*6+Ue*3+2]=mt[Pn*6+2];for(let hn=0;hn<4;hn++)Nt[ct*8+Ue*4+hn]=Nt[Pn*8+hn]}ct++;for(let Ue=0;Ue<2;Ue++){mt[ct*6+Ue*3]=lt.rx,mt[ct*6+Ue*3+1]=lt.ry,mt[ct*6+Ue*3+2]=lt.rz;for(let hn=0;hn<4;hn++)Nt[ct*8+Ue*4+hn]=0}if(ct++,ct>=kt-1)break}Rt.set(Z.x-lt.rx,Z.y-lt.ry,Z.z-lt.rz).cross(vt).normalize();let de=k<0?0:lt.t,is=(k<0?rt:lt.n)===2,ss=G?.12+de*.75:is?.075+de*.36:.045+de*.15,Bf=k<0?U.shots:lt.id,zf=Math.min(.499,K(lt.x,lt.y)*Math.max(0,1-Math.max(0,lt.z)/9)*.3);for(let Pn=0;Pn<2;Pn++){let Ue=Pn?1:-1,hn=ct*6+Pn*3,zr=ct*8+Pn*4;mt[hn]=lt.rx+Rt.x*ss*Ue,mt[hn+1]=lt.ry+Rt.y*ss*Ue,mt[hn+2]=lt.rz+Rt.z*ss*Ue,Nt[zr]=Ue,Nt[zr+1]=Bf*.29,Nt[zr+2]=de,Nt[zr+3]=(G?1:0)+(is?2:0)+zf}ct++}O.g.setDrawRange(0,Math.max(0,ct-1)*6),O.g.attributes.position.needsUpdate=O.g.attributes.d.needsUpdate=!0};Object.assign(Xt,{commit(){return me.instanceCount=bt,et.needsUpdate=ht.needsUpdate=!0,bt},TUR:b,who:Br,pose:Yi,isBeast:Sf,async place(O){let U=++Xt.load,Z=O.env,[Y,G]=await Promise.all([r(Z),r("b"+O.b)]);if(U!==Xt.load)return!1;if(!Y.userData.ok){Y.userData.ok=1;let $=[];Y.traverse(rt=>{rt.isMesh&&$.push(rt)});for(let rt of $){rt.material=u;let ct=!1;for(let mt=rt;mt;mt=mt.parent)mt.name==="far"&&(ct=!0);M_(rt,!ct),rt.removeFromParent()}}return G.userData.ok||(G.userData.ok=1,G.traverse($=>{$.isMesh&&($.material=f,$.castShadow=$.receiveShadow=!0)})),Xt.env!==Y&&(Xt.env&&n.remove(Xt.env),n.add(Xt.env=Y)),Xt.bld!==G&&(Xt.bld&&n.remove(Xt.bld),n.add(Xt.bld=G)),Xt.light(O.sky),!0},lift(O){let U=Xt.skyK==="night",Z=Math.min(1,O);o.intensity+=(hh[Xt.skyK].hi*(U?2.7:1.35)-o.intensity)*Z,a.intensity+=(hh[Xt.skyK].si*(U?2.4:1.2)-a.intensity)*Z},light(O){let U=hh[O];Xt.skyK=O,a.color.set(U.sc),a.intensity=U.si,a.position.set(...U.d).multiplyScalar(1.7),a.target.position.set(0,3,4),a.position.add(a.target.position),o.color.set(U.hs),o.groundColor.set(U.hg),o.intensity=U.hi,d.top.value.set(U.top),d.mid.value.set(U.mid),d.hor.value.set(U.hor),d.cc.value.set(U.cl),d.star.value=U.star,n.fog.color.set(U.fog[0]),n.fog.near=U.fog[1],n.fog.far=U.fog[2],n.environment=p(O),n.environmentIntensity=U.ei;let Z=cn(U.hs).multiplyScalar(O==="dusk"?.55:.3),Y=cn(U.sc).multiplyScalar(O==="dusk"?.42:.24);Pe.uniforms.amb.value.copy(Z),Pe.uniforms.sky.value.copy(Y),Et.uniforms.amb.value.copy(cn(U.hs)).multiplyScalar(O==="dusk"?.9:.6),Et.uniforms.sky.value.copy(cn(U.sc)).multiplyScalar(O==="dusk"?.45:.35),Xt.amb=O==="dusk"?.8:.5},ready(O,U){j(O),Mt=0;for(let G=0;G<3;G++)Tt(O,0);Xt.doors=[],Xt.bld.traverse(G=>{let $=/^dr(\d+)$/.exec(G.name);if(!$)return;let rt=O.L.room[+$[1]],ct=(O.L.shut||[]).includes(+$[1]);if(G.visible=ct,!ct)return;let mt=rt[0]-rt[2]/2,Nt=rt[1]-rt[3]/2;G.userData.base||(G.userData.base={p:G.position.clone(),q:G.quaternion.clone()}),G.position.copy(G.userData.base.p),G.quaternion.copy(G.userData.base.q),Xt.doors.push({o:G,i:+$[1],px:mt,py:Nt,a:0,v:0,open:!1})});for(let G of ce)G.l=0;for(let G of Lt)G.l=0;for(let G in In)In[G].o.visible=!1;Xt.walk=[];let Z=U.hydrant?O.L.cols[U.hydrant-1]:0;Ri.visible=!!U.hydrant,Ri.position.set(Z+(Z<0?-1.4:1.4),0,5.6),Xt.hx=Z;let Y=Z<=0?1:-1;Cn.position.set(2.6+(U.b>8?0:Y*.6),0,13.6),b.x=Cn.position.x-2.6,ze.visible=!1,Xt.first=!0;for(let G of w)G.w=0;Xt.dim=0,Xt.last=0,s.shadowMap.needsUpdate=!0},door(O){let U=Xt.doors.find(Z=>Z.i===O);U&&(U.open=!0)},equip(O){he.visible=!!O.basket,l.gog.value=O.goggles?1:0,l.paint.value.set(O.paint?"#d9a514":"#c81f1a"),ve[3].visible=!0},rigging(O,U){let Z=O.pos,Y=l.tm.value,G=O.flow?.035:0,$=G*Math.sin(Y*31),rt=Math.sin(Y*1.3)*.03+Z.vx*.02;we.position.set(Z.x+rt,Z.y+Math.sin(Y*1.7)*.02,Z.z+$*.5+(O.flow?.06:0)),we.rotation.set(-Z.vz*.02+$*.15,-O.dir.yaw*.12,-Z.vx*.025),I.set(b.x,b.y,b.z),B.set(Z.x,Z.y+.15,Z.z+.72),z.copy(B).sub(I);let ct=z.length(),mt=Math.atan2(z.x,z.z),Nt=Math.atan2(z.y,Js(z.x,z.z));zn.position.copy(I),zn.rotation.set(-Nt,mt,0,"YXZ"),oe.position.set(-2.6,2.2,0),oe.rotation.y=mt;let _t=6.4,X=4,k=Math.max(0,(ct-_t)/(X-1));for(let de=0;de<X;de++)ve[de].position.set(0,-0+de*0,Math.min(k*de,ct-.3)),ve[de].visible=ct>_t*.5||de===0;if(Xt.ladL=ct,ct<_t)for(let de=0;de<X;de++)ve[de].position.z=ct-_t;Ee.position.set(0,1.28,-.3),Ee.rotation.set(O.dir.pitch,-O.dir.yaw-we.rotation.y,0,"YXZ"),sn.forEach((de,is)=>{de.visible=is===O.noz}),O.flow&&(Ee.position.z+=.03*Math.sin(Y*47));let lt=-O.dir.yaw*.85;xn.o.position.set(Math.sin(lt)*.74,.02,-.3+Math.cos(lt)*.74),xn.o.rotation.y=Math.PI+lt,Yi(xn,O.moving>.6?"ride":"",U);let qt=xn.j,ne=O.flow?.24:.1;qt.b.rotation.x+=(ne-qt.b.rotation.x)*.2,qt.h.rotation.x=-O.dir.pitch*.5-ne*.6,qt.h.rotation.y=-O.dir.yaw*.15,qt.tl.rotation.set(-.35,0,.08),qt.tr.rotation.set(.22,0,-.08),qt.sl.rotation.x=.25,qt.sr.rotation.x=.1,we.updateWorldMatrix(!0,!0),ch(xn,"l",N.set(-.19,.08,.42).applyMatrix4(Ee.matrixWorld),I.set(.3,-1,.1)),ch(xn,"r",N.set(.19,.08,.42).applyMatrix4(Ee.matrixWorld),I.set(-.3,-1,.1))},tip(O,U){return O.set(0,0,U.noz===1?-.95:-1.06).applyMatrix4(Ee.matrixWorld)},people(O,U){let Z=Xt.camera,Y=0;for(let G of O.people){let $=Br(G.who),rt=$.o;if(rt.visible=O.t>=G.from||!!G.st&&G.st!=="wait",!rt.visible)continue;let ct=G.r!=null,mt=ct?O.L.room[G.r]:null,Nt=ct&&mt[3]<2.1?.78:0;if(G.st==="wait")rt.position.set(G.x,G.y-Nt*(1-Math.min(1,G.b*2)),G.z+(O.go===G&&G.b>0?G.b*1.5:0)),rt.rotation.y=Math.atan2(Z.position.x-G.x,Z.position.z-G.z)*.5,Yi($,O.go===G&&G.b>0?"step":G.s>.55?"both":"wave",U);else if(G.st==="on"){let _t=Y++;I.set([-.68,.72,-.95][_t]||0,0,.28+.1*_t),we.localToWorld(I),rt.position.lerp(I,1-Math.exp(-U*10)),rt.position.distanceTo(I)>2&&rt.position.copy(I),rt.rotation.y+=(Math.PI+we.rotation.y-.5*(_t?-1:1)-rt.rotation.y)*Math.min(1,U*6),Yi($,"ride",U)}else if(G.st==="down"||G.st==="taken"){let _t=Xt.walk.find(qt=>qt.p===G);if(!_t){let qt=G.x<0?-1:1;Xt.walk.push(_t={p:G,t:0,s:qt,x:qt*(O.L.w/2+3.4+Xt.walk.length*1.1),z:6.2+Xt.walk.length*.5}),G.st==="taken"?rt.position.set(qt*(O.L.w/2+.6),0,1.6):rt.position.set(O.pos.x+.2,0,O.pos.z-1.2)}let X=_t.x-rt.position.x,k=_t.z-rt.position.z,lt=Js(X,k);if(rt.position.y=Math.max(0,rt.position.y-U*3),lt>.1){let qt=Math.min(lt,1.7*U);rt.position.x+=X/lt*qt,rt.position.z+=k/lt*qt,rt.rotation.y=Math.atan2(X,k),Yi($,"walk",U)}else rt.rotation.y+=(Math.atan2(O.pos.x-rt.position.x,O.pos.z-rt.position.z+(Xt.done?6:0))-rt.rotation.y)*Math.min(1,U*4),Yi($,_t.t<3?"bow":Xt.done?"both":"",U),_t.t+=U}}},tick(O,U,Z){let Y=l.tm.value+=U;l.fl.value=1+.1*Math.sin(Y*9.1)+.07*Math.sin(Y*17.3+1)+.05*Math.sin(Y*27.7),l.wind.value+=((O.wind||0)-l.wind.value)*Math.min(1,U*.8),Tt(O,U),ft(O,Y);let G=Vt;for(let X=0;X<3;X++)G[X][0]=G[X][1]=G[X][2]=G[X][3]=0;let $=O.L.w/6;for(let X of O.cells)if(X.on&&!X.shut){let k=G[X.x<-$?0:X.x>$?2:1],lt=X.I*X.out;k[0]+=X.x*lt,k[1]+=X.y*lt,k[2]+=Math.max(0,X.z)*lt,k[3]+=lt}w.forEach((X,k)=>{let lt=G[k],qt=Math.min(1,U*4);lt[3]>.05&&(X.x+=(lt[0]/lt[3]-X.x)*qt,X.y+=(lt[1]/lt[3]-X.y)*qt,X.z+=(lt[2]/lt[3]-X.z)*qt),X.w+=(Math.sqrt(lt[3])-X.w)*qt,X.l.position.set(X.x+.15*Math.sin(Y*7+k),X.y+.5+.15*Math.sin(Y*9+k*2),X.z+2.6),X.l.intensity=X.w*21*l.fl.value*(Xt.skyK==="dusk"?1:.85)});let rt=Y*5.2;ts.children.forEach(()=>{}),v.position.set(Cn.position.x+2.2+Math.cos(rt)*1.2,4,13.6+Math.sin(rt)*1.6),v.intensity=20*(.35+.65*Math.max(0,Math.sin(rt*.5))**2),ga.forEach((X,k)=>{X.position.set(Cn.position.x+2.75,3.5,13.6+(k?.6:-.6)),X.rotation.y=rt*(k?-1:1)+k,X.visible=Z.position.z>13});for(let X of Xt.doors)if(X.open&&X.a<1.5){X.v+=U*7,X.a=Math.min(1.5,X.a+X.v*U);let k=X.o,lt=k.userData.base;zt.setFromAxisAngle(Ut,X.a),I.set(X.px,X.py,0),k.position.copy(lt.p).sub(I).applyQuaternion(zt).add(I),k.quaternion.copy(zt).multiply(lt.q),X.a>=1.5&&(k.visible=!1)}Xt.tip(B,O),Pt(re,O,Z.position,B,!1),Pt(Yt,O,Z.position,B,!0);let ct=l.wind.value,mt=0;for(let X of ce)if(X.l>0){X.l-=U;let k=Math.exp(-U*(X.w>.5?1.7:.75));X.vx=X.vx*k+ct*U*1.5,X.vy=X.vy*k+(X.up-X.vy)*(1-k),X.vz*=k,X.x+=X.vx*U,X.y+=X.vy*U,X.z+=X.vz*U,X.s+=X.g*U*(.35+.65*X.l/X.m)}let Nt=Z.position,_t=Z.getWorldDirection(z);for(let X of ce)X.q=X.l>0?(X.x-Nt.x)*_t.x+(X.y-Nt.y)*_t.y+(X.z-Nt.z)*_t.z:-1;Wt.sort((X,k)=>ce[k].q-ce[X].q);for(let X of Wt){let k=ce[X];if(k.q<.3)break;let lt=mt*4,qt=1-k.l/k.m;fe.array[lt]=k.x,fe.array[lt+1]=k.y,fe.array[lt+2]=k.z,fe.array[lt+3]=k.s,te.array[lt]=qt*k.m,te.array[lt+1]=k.r,te.array[lt+2]=k.a*Math.min(1,qt*7)*Math.min(1,(1-qt)*1.6),te.array[lt+3]=Math.min(2.2,K(k.x,k.y-.8))*Math.max(0,1-Math.max(0,k.z-1)/7)*(k.y>17?.5:1),R.array[mt*2]=k.w,mt++}ie.instanceCount=mt,fe.needsUpdate=te.needsUpdate=R.needsUpdate=!0;for(let X=0;X<F;X++){let k=Lt[X];if(k.l<=0){tt[X]&&(tt[X]=0,ot[X*4+3]=0);continue}k.l-=U,k.y-=k.g*U,k.e&&(k.x+=(ct*3-k.x)*U*1.2+Math.sin(Y*6+X)*U*2,k.z+=Math.cos(Y*5+X*2)*U*1.5),Q[X*3]+=k.x*U,Q[X*3+1]+=k.y*U,Q[X*3+2]+=k.z*U,Q[X*3+1]<.02&&!k.e&&(Q[X*3+1]=.02,k.y*=-.2,k.x*=.5,k.z*=.5);let lt=k.l/k.m;tt[X]=Math.max(0,k.s+k.k*(1-lt)),ot[X*4+3]=k.a*Math.min(1,lt*2.5)*(k.e?.6+.4*Math.sin(Y*20+X):1)}if(pt.attributes.position.needsUpdate=pt.attributes.col.needsUpdate=pt.attributes.size.needsUpdate=!0,O.drop){let X=O.drop,k=X.x+(X.t-5)*9,lt=X.y+9.5;ze.visible=!0,ze.position.set(k,lt+3.6,X.z+1.2),ze.rotation.set(0,0,-.1),ci.rotation.y=Y*34,Ci.position.set(0,-4.1,0),Ci.rotation.z=.12*Math.sin(Y*2.2)}else ze.visible=!1;C.material.uniforms.a.value+=((Xt.rain||0)-C.material.uniforms.a.value)*Math.min(1,U*1.5),C.visible=C.material.uniforms.a.value>.004,At.uniforms.h.value=s.domElement.height*.9,Xt.fr=(Xt.fr||0)+1,(O.moving>.05||Xt.fr%5===0||Xt.first)&&(s.shadowMap.needsUpdate=!0,Xt.first=!1)}});let Vt=[[0,0,0,0],[0,0,0,0],[0,0,0,0]],zt=new $e,Ut=kn(1,0,0);return Xt}var Cf=[{id:"b0",w:10.4,h:7.6,fl:2,fh:3.35,cols:[-3.4,0,3.4],rows:[2.6,5.8],room:[[-2.4,1.4,4.4,2.3],[2.7,1.4,3.2,2.3],[-3.4,5.15,1.7,1.5],[0,5.15,1.7,1.5],[3.4,5.15,1.7,1.5]],area:[["awn",-4.8,2.65,4.7,3.35,1],["sign",-4.6,3.5,2.2,4.2,.28],["sign",4.55,3.9,5.2,6.8,.62],["cloth",-3.6,7.9,2,9.1,-1]],one:[]},{id:"b1",w:11.6,h:10.6,fl:3,fh:3.3,cols:[-4,0,4],rows:[2.6,5.8,9],room:[[-3.2,1.4,4,2.3],[2.8,1.4,3.6,2.3],[-4.2,5,1.5,1.5],[-1.4,5,1.5,1.5],[1.4,5,1.5,1.5],[4.2,5,1.5,1.5],[-4.2,8.3,1.5,1.5],[-1.4,8.3,1.5,1.5],[1.4,8.3,1.5,1.5],[4.2,8.3,1.5,1.5]],area:[["awn",-5.4,2.6,.2,3.3,1],["sign",-5.2,3.42,4.4,4.05,.28],["sign",5.2,4.4,5.85,8.9,.62],["cloth",-5,10.9,4.6,12.4,-1]],one:[]},{id:"b2",w:12.4,h:7.4,fl:2,fh:3.35,cols:[-4,0,4],rows:[2.6,5.8,9],room:[[-3.4,1.4,4.2,2.3],[2.6,1.4,5,2.3],[-4.5,5.15,1.6,1.5],[-1.5,5.15,1.6,1.5],[1.5,5.15,1.6,1.5],[4.5,5.15,1.6,1.5]],area:[["sign",-5.6,3.5,5.6,4.15,.28],["awn",.2,2.6,5.5,3.3,1],["neon",-4.4,8.2,4.4,11,-.6]],one:[["box",5.85,2.1,.3,1],["box",-5.9,4.9,.3,1]]},{id:"b3",w:14.4,h:15.7,fl:5,fh:3,cols:[-5,-1.7,1.7,5],rows:[2.4,5.4,8.4,11.4,14.2],room:[[-5.1,1.65,2.3,1.9],[-1.7,1.65,2.3,1.9],[1.7,1.65,2.3,1.9],[5.1,1.65,2.3,1.9],[-5.1,4.65,1.9,1.6],[-1.7,4.65,1.9,1.6],[1.7,4.65,1.9,1.6],[5.1,4.65,1.9,1.6],[-5.1,7.65,1.9,1.6],[-1.7,7.65,1.9,1.6],[1.7,7.65,1.9,1.6],[5.1,7.65,1.9,1.6],[-5.1,10.65,1.9,1.6],[-1.7,10.65,1.9,1.6],[1.7,10.65,1.9,1.6],[5.1,10.65,1.9,1.6],[-5.1,13.65,1.9,1.6],[-1.7,13.65,1.9,1.6],[1.7,13.65,1.9,1.6],[5.1,13.65,1.9,1.6]],area:[["wood",-6.7,3.35,-3.5,4.2,1.1],["wood",3.5,3.35,6.7,4.2,1.1],["wood",-6.7,6.35,-3.5,7.2,1.1],["wood",3.5,6.35,6.7,7.2,1.1],["wood",-6.7,9.35,-3.5,10.2,1.1],["wood",3.5,9.35,6.7,10.2,1.1],["wood",-6.7,12.35,-3.5,13.2,1.1],["wood",3.5,12.35,6.7,13.2,1.1]],one:[]},{id:"b4",w:12.6,h:12.7,fl:4,fh:3,cols:[-4,0,4],rows:[2.4,5.4,8.4,11.4,13.8],room:[[-2.4,1.65,2.1,1.6],[1.2,1.65,2.1,1.6],[4.6,1.65,2.1,1.6],[-2.4,4.65,2.1,1.6],[1.2,4.65,2.1,1.6],[4.6,4.65,2.1,1.6],[-2.4,7.65,2.1,1.6],[1.2,7.65,2.1,1.6],[4.6,7.65,2.1,1.6],[-2.4,10.65,2.1,1.6],[1.2,10.65,2.1,1.6],[4.6,10.65,2.1,1.6]],area:[["vine",-6.2,.4,-3.9,11.6,.22],["vine",-3.9,2.8,5.8,3.4,.22],["wood",-5.4,12.9,3.2,15.2,-1.2],["crate",3.6,12.8,5.8,13.8,-.8]],one:[]},{id:"b5",w:14.4,h:12.9,fl:4,fh:3,cols:[-5,-1.7,1.7,5],rows:[2.4,5.4,8.4,11.4],room:[[-5.1,1.65,2.5,2.2],[-1.7,1.65,2.5,2.2],[1.7,1.65,2.5,2.2],[5.1,1.65,2.5,2.2],[-5.1,4.65,1.9,1.6],[-1.7,4.65,1.9,1.6],[1.7,4.65,1.9,1.6],[5.1,4.65,1.9,1.6],[-5.1,7.65,1.9,1.6],[-1.7,7.65,1.9,1.6],[1.7,7.65,1.9,1.6],[5.1,7.65,1.9,1.6],[-5.1,10.65,1.9,1.6],[-1.7,10.65,1.9,1.6],[1.7,10.65,1.9,1.6],[5.1,10.65,1.9,1.6]],shut:[1,2,7,13],area:[["cloth",-7.3,3.4,-.2,11.9,1.25],["wood",-7.3,2.9,7.3,3.3,1]],one:[]},{id:"b6",w:18,h:7.4,fl:2,fh:3.4,cols:[-6,-2,2,6],rows:[2.6,5.6],room:[[-7,1.35,2.9,2.3],[-3.5,1.35,2.9,2.3],[0,1.35,2.9,2.3],[3.5,1.35,2.9,2.3],[7,1.35,2.9,2.3],[-7,5.3,1.7,1.5],[-3.5,5.3,1.7,1.5],[0,5.3,1.7,1.5],[3.5,5.3,1.7,1.5],[7,5.3,1.7,1.5]],area:[["awn",-8.6,2.7,-5.3,3.4,1.4],["awn",-5.1,2.7,-1.8,3.4,1.4],["awn",-1.6,2.7,1.6,3.4,1.4],["awn",1.8,2.7,5.1,3.4,1.4],["awn",5.3,2.7,8.6,3.4,1.4],["crate",-8.4,.1,-5.8,1,1.7],["crate",-1.4,.1,1.4,1,1.7],["crate",5.8,.1,8.4,1,1.7],["sign",-8.6,3.65,8.6,4.3,.28]],one:[["gas",-5.2,.75,1.5,1],["gas",-1.75,.75,1.5,1],["gas",1.75,.75,1.5,1],["gas",5.2,.75,1.5,1]]},{id:"b7",w:17,h:10.6,fl:2,fh:5,cols:[-5.5,-1.8,1.8,5.5],rows:[2.6,5.8,9],room:[[0,1.95,4.4,3.6],[-6,1.9,2.2,1.8],[6,1.9,2.2,1.8],[-6.2,6.6,1.7,2.4],[-3.1,6.6,1.7,2.4],[0,6.6,1.7,2.4],[3.1,6.6,1.7,2.4],[6.2,6.6,1.7,2.4]],area:[["cloth",-8.3,.6,-3,4.3,1.9],["cloth",3.2,.6,8.3,4.3,1.9],["eave",-8.9,8.75,8.9,9.4,.45],["sign",-3.6,4.15,3.6,4.85,.28]],one:[["box",8,5,.3,1]]},{id:"b8",w:17,h:9.8,fl:2,fh:4.4,cols:[-5.5,-1.8,1.8,5.5],rows:[2.6,5.8,9],room:[[-5.6,1.95,3.4,3.3],[0,1.95,3.4,3.3],[5.6,1.95,3.4,3.3],[-5.6,6.3,2,1.6],[0,6.3,2,1.6],[5.6,6.3,2,1.6]],shut:[0,1,2],area:[["wood",-8.4,.2,-7.4,8.1,.1],["wood",-3.8,.2,-1.8,5.2,.1],["wood",1.8,.2,3.8,5.2,.1],["wood",7.4,.2,8.4,8.1,.1],["wood",-7.3,4,7.3,5.2,.12],["eave",-9,8.2,9,8.9,.8],["crate",-4,.1,-1.9,1,1.5]],one:[["gas",2.5,.75,1.3,1],["gas",3.2,.75,1.3,1],["box",-7,5.6,.35,1]]},{id:"b9",sol:[[4.3,4.5]],w:9,h:7.5,fl:1,fh:4,cols:[-6,-2,2,6],rows:[2.6,5.6,8.6],room:[],area:[["eave",-4.4,4.5,4.4,5.2,.9],["wood",-3.2,.3,-2.4,4.3,0],["wood",2.4,.3,3.2,4.3,0],["grass",-11,.1,-4.6,.5,1.2],["grass",4.6,.1,11,.5,1.2]],one:[["tree",-10.4,2.2,-.8,1],["tree",-8,2.4,-1.6,1],["tree",-5.8,2.6,-.9,1],["tree",-9.4,5.2,-4.2,1],["tree",-7,5.4,-4,1],["tree",-4.6,5.8,-4.6,1],["tree",-2.2,6.9,-5.4,1],["tree",.4,7.1,-5.8,1],["tree",2.8,6.9,-5.2,1],["tree",5,5.7,-4.4,1],["tree",7.3,5.3,-4.2,1],["tree",9.7,5.1,-4,1],["tree",6,2.6,-.9,1],["tree",8.2,2.4,-1.5,1],["tree",10.5,2.2,-.8,1],["tree",-10.6,8,-7.6,1],["tree",-7.8,8.4,-7.8,1],["tree",-5,8.8,-8,1],["tree",5.4,8.7,-8,1],["tree",8.2,8.3,-7.8,1],["tree",10.8,7.9,-7.6,1]]},{id:"b10",sol:[[8,4.8],[5.6,8.3]],w:17,h:12,fl:2,fh:4.5,cols:[-5.5,-1.8,1.8,5.5],rows:[2.8,5.8,8.8],room:[[-6,2.55,2.2,2.6],[-3,2.55,2.2,2.6],[0,2.55,2.2,2.6],[3,2.55,2.2,2.6],[6,2.55,2.2,2.6],[-3,7.1,1.7,1.1],[0,7.1,1.7,1.1],[3,7.1,1.7,1.1]],area:[["eave",-9.2,4.55,9.2,5.3,1.4],["eave",-6.6,8.3,6.6,9,1],["wood",-7.6,1.2,-7.2,4.4,.3],["wood",7.2,1.2,7.6,4.4,.3],["cloth",-7.6,3.6,7.6,4.3,1.9]],one:[["tree",-10.6,2.6,-1.2,1.1],["tree",10.6,2.6,-1.2,1.1],["tree",-10.4,5.8,-4,1.1],["tree",10.4,5.8,-4,1.1],["tree",-8.6,8.4,-6.5,1.1],["tree",8.6,8.4,-6.5,1.1]]},{id:"b11",sol:[[9.2,4],[4,8.4],[2.2,12.2]],w:18,h:16,fl:3,fh:4,cols:[-6,-2,2,6],rows:[2.8,5.8,8.8,11.8,14.4],room:[[-1.5,2.4,1.9,2.3],[1.5,2.4,1.9,2.3],[-1.2,6.7,1.5,1.3],[1.2,6.7,1.5,1.3],[0,10.7,1.6,1.2],[-7.2,2.2,2.4,2.1],[7.2,2.2,2.4,2.1]],area:[["eave",-5,4.3,5,5.05,1.3],["eave",-4,8.2,4,8.9,1],["eave",-3,12,3,12.7,.8],["eave",-9.6,3.9,-5.2,4.6,1.1],["eave",5.2,3.9,9.6,4.6,1.1],["wood",-3.4,1.2,-2.8,4.2,.2],["wood",2.8,1.2,3.4,4.2,.2],["cloth",-5.2,3,5.2,3.6,2]],one:[["tree",-10.8,5.6,-3.4,1.1],["tree",-7.6,7.4,-4.6,1.1],["tree",7.6,7.4,-4.6,1.1],["tree",10.8,5.6,-3.4,1.1],["tree",-5.4,9.6,-7,1.1],["tree",5.4,9.6,-7,1.1],["box",-5.4,2,.5,1]]}];var $t=1/60,If=7.6,b_=+(globalThis.WATER??1.8),w_=+(globalThis.DOUSE??1.7),S_=+(globalThis.HEAT??.65),$i=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Fn=Math.hypot,Pf={room:{life:150,cap:5.2,out:2.3,val:7},awn:{life:24,cap:.62,out:1,val:1},sign:{life:34,cap:.85,out:1,val:1},neon:{life:40,cap:1.1,out:1.1,val:1.2},wood:{life:46,cap:1.05,out:1.05,val:1.2},eave:{life:60,cap:1.15,out:1.15,val:1.6},cloth:{life:26,cap:.6,out:.85,val:.6},crate:{life:50,cap:1,out:1.15,val:1},vine:{life:19,cap:.5,out:.85,val:.5},tree:{life:52,cap:1.5,out:1.7,val:2},grass:{life:14,cap:.42,out:.8,val:.3},box:{life:90,cap:1,out:1.2,val:2},gas:{life:1,cap:2.2,out:0,val:3}},Lf=[{v:17.5,r:.62,p:1,sp:.006},{v:13.5,r:1.35,p:.85,sp:.115},{v:13,r:.95,p:.8,sp:.03}],Ji={pump:[1,1.3,1.65],tank:[24,38],fill:[.62,1.05],ladder:[3.1,5],seats:[2,3],foam:[13,22],board:[1.7,1]};function T_(s){let t=typeof s=="number"?Cf[s]:s,e=[],n=(i,r,a,o,c,l,h)=>{e.push({i:e.length,kind:i,x:r,y:a,z:o,w:c,h:l,...h})};return t.room.forEach(([i,r,a,o],c)=>n("room",i,r,-.25,a,o,{room:c,shut:t.shut?.includes(c)?1:0})),t.area.forEach(([i,r,a,o,c,l],h)=>{let u=o-r,f=c-a,d=u*f>16&&i==="cloth"?1.45:.9,m=Math.max(1,Math.round(u/d)),x=Math.max(1,Math.round(f/d));for(let g=0;g<x;g++)for(let p=0;p<m;p++)n(i,r+u*(p+.5)/m,a+f*(g+.5)/x,l,u/m,f/x,{area:h,u:(p+.5)/m,v:(g+.5)/x})}),t.one.forEach(([i,r,a,o,c],l)=>n(i,r,a,o,i==="tree"?2.1*c:.55,i==="tree"?2.6*c:1.1,{one:l})),{L:t,cells:e}}var ra=class{constructor(t,e={}){this.job=t;let{L:n,cells:i}=T_(t.b);this.L=n,this.cells=i,this.seed=t.seed||5,this.heat=(t.heat||1)*S_*(t.ease?.75:1),this.t=0,this.ev=[],this.state="play",this.pump=Ji.pump[e.pump2?2:e.pump1?1:0],this.cap=Ji.tank[e.tank?1:0],this.fill=Ji.fill[e.hose?1:0],this.fast=Ji.ladder[e.ladder?1:0],this.seats=Ji.seats[e.basket?1:0],this.boardT=Ji.board[e.basket?1:0],this.foamCap=Ji.foam[e.foam?1:0],this.water=this.cap,this.foam=this.foamCap,this.hooked=!t.hydrant,this.hookT=0,this.dry=!1,this.wind=t.wind||0,this.heli=t.heli||0,this.drop=null;for(let r of i){let a=Pf[r.kind];Object.assign(r,{T:0,on:!1,fuel:1,wet:0,foam:0,I:0,burnt:0,cap:a.cap,out:a.out,life:a.life,val:a.val,back:0,zap:0,hot:0}),r.shut&&(r.cap=3,r.out=.5,r.fuse=70),t.soaked&&(r.wet=t.soaked)}this.link(),this.total=i.reduce((r,a)=>r+a.val,0),this.events=(t.events||[]).map(r=>({...r})).sort((r,a)=>r.t-a.t),this.col=t.at?.[0]??Math.floor(n.cols.length/2),this.row=t.at?.[1]??0,this.pos={x:n.cols[this.col],y:n.rows[this.row],z:If,vx:0,vy:0,vz:0},this.go=null,this.rest=0,this.aim={x:0,y:4,z:0},this.spray=!1,this.noz=0,this.dir={yaw:0,pitch:0,vy:0,vp:0},this.cut=0,this.par=[],this.used=0,this.shots=0,this.people=(t.people||[]).map((r,a)=>{let o=r.r!=null?n.room[r.r]:null;return{i:a,who:r.who,pat:r.pat,r:r.r,x:o?o[0]+(r.dx||0):r.x,y:o?o[1]-o[3]/2:r.y,z:o?-.35:r.z??0,s:0,st:"wait",b:0,from:r.from||0,near:0}});for(let r of this.people)r.r!=null&&(i[r.r].guest=1);this.aboard=[],this.saved=0,this.lx=99,this.next=t.lead??14,this.quiet=0;for(let r of t.fire||[])this.ignite(r,!0);this.burning=0,this.count();for(let r=0;r<1600&&this.burning<(t.start||1);r++)this.burn($t*3);for(let r of i)r.on&&(r.fuel=Math.max(r.fuel,.75)),r.burnt=0;this.count(),this.kept0=this.kept,this.ev.length=0}rnd(){return this.seed=this.seed*48271%2147483647,this.seed/2147483647}link(){let t=this.cells;for(let e of t)e.L=[];for(let e of t)for(let n of t){if(e===n)continue;let i=n.x-e.x,r=n.y-e.y,a=n.z-e.z,o=Math.max(0,Math.abs(i)-(e.w+n.w)/2),c=Math.max(0,Math.abs(r)-(e.h+n.h)/2),l=Math.max(0,Math.abs(a)-.9),h=Fn(o,c,l*.8),u=r>0&&c>o;if(h>(u?2.3:1.7))continue;let f=Fn(i,r,a)||1,d=r/f,m=(d>.35?.13+(d-.35)*.28:d<-.35?.045:.13)*Math.exp(-h*(u?1.05:1.7));e.kind==="room"&&n.kind==="room"?m=r>1.5?.105:r<-1.5?.02:.062:e.kind==="room"&&(m*=.62),n.kind==="room"&&(m*=e.kind==="room"?1:.8),m>.006&&e.L.push(n,m,i/f)}}pick(t){let e=this.cells;if(t[0]==="r")return e[t[1]];if(t[0]==="o")return e.find(r=>r.one===t[1]);let n=t[2]??.5,i=t[3]??.5;return e.filter(r=>r.area===t[1]).sort((r,a)=>Math.abs(r.u-n)+Math.abs(r.v-i)-Math.abs(a.u-n)-Math.abs(a.v-i))[0]}ignite(t,e){let n=this.pick(t);if(!(!n||n.guest||n.fuel<=.02)){if(n.kind==="gas"){n.T=Math.max(n.T,.5);return}n.T=1,n.on=!0,n.wet=0,n.foam=0,n.shut&&(n.T=1.25,n.back=0,n.fuse=t[2]||70),e||this.ev.push({k:"new",c:n})}}warn(t,e){return!t||t.on||t.gone||t.guest||t.fuel<.3||t.pre?!1:t.shut||t.kind==="gas"?(this.ignite(e),!0):(t.pre=5,this.ev.push({k:"warn",c:t}),!0)}leak(){let t=this.cells,e=null,n=0;for(let r=0;r<14;r++){let a=t[this.rnd()*t.length|0];if(a.on||a.pre||a.shut||a.guest||a.gone||a.fuel<.5||a.kind==="grass"||a.kind==="box")continue;let o=this.rnd()+a.val*.25+(a.kind==="gas"?-5:0)-a.wet*1.5-a.foam*2-(Math.abs(a.x-this.lx)<2.5?.8:0);o>n&&(n=o,e=a)}if(!e)return;this.lx=e.x,this.warn(e);let i=(this.job.gush||1)-1;for(let r=0;r<e.L.length&&i>0;r+=3){let a=e.L[r];a.kind!=="gas"&&a.kind!=="box"&&!a.shut&&a.wet<.5&&this.warn(a)&&i--}}move(t,e){let n=this.L;if(this.state!=="play"&&this.state!=="free")return!1;if(this.go){let o=this.pos;this.go.back,this.go=null,this.col=this.near(n.cols,o.x),this.row=this.near(n.rows,o.y)}let i=$i(this.col+t,0,n.cols.length-1),r=$i(this.row+e,0,n.rows.length-1),a=i!==this.col||r!==this.row;return this.col=i,this.row=r,a&&this.ev.push({k:"ladder"}),a}near(t,e){let n=0;return t.forEach((i,r)=>{Math.abs(i-e)<Math.abs(t[n]-e)&&(n=r)}),n}fetch(t){if(t==="down"){this.go=null,this.row=0,this.ev.push({k:"ladder"});return}if(!(!t||t.st!=="wait"||this.t<t.from)){if(this.aboard.length>=this.seats){this.ev.push({k:"full"});return}this.go=t,this.ev.push({k:"ladder"})}}safe(t){let e=t.r!=null?this.cells[t.r]:null;if(e&&(e.on||e.T>.75))return!1;for(let n of this.cells)if(n.on&&n.I>.15&&Math.max(0,Math.abs(n.x-t.x)-n.w/2-.35)+Math.max(0,Math.abs(n.y-t.y-.8)-n.h/2-.8)+Math.max(0,Math.abs(n.z-t.z)-1.6)<.25)return!1;return!0}tool(t){t!==this.noz&&(this.noz=t,this.ev.push({k:"tool",n:t}))}call(){return this.heli<1||this.drop||this.state!=="play"?!1:(this.heli--,this.drop={x:this.aim.x,y:this.aim.y,z:this.aim.z,t:0,done:0},this.ev.push({k:"heli"}),!0)}muzzle(t){let e=this.pos;return t.x=e.x+Math.sin(this.dir.yaw)*1.25,t.y=e.y+1.28+Math.sin(this.dir.pitch)*.7,t.z=e.z-.55-Math.cos(this.dir.yaw)*.75,t}step(){if(this.t+=$t,this.f=(this.f||0)+1,this.moveLadder(),this.gun(),this.parcels(),this.f%3===0&&this.burn($t*3),this.folk(),this.air(),this.state!=="play")return;for(;this.events.length&&this.events[0].t<=this.t;)this.fire(this.events.shift());this.burning===0?this.quiet+=$t:this.quiet=0;let t=this.job;if(this.t>this.next&&this.t<t.len&&(this.next=this.t+(t.gap||13)*(.8+this.rnd()*.4)*(this.burning>12?1.5:1),this.leak(),this.burning<3&&this.rnd()<.6&&this.leak()),this.quiet>4&&this.events.length){let a=this.events[0].t-this.t;if(a>0)for(let o of this.events)o.t-=a}this.quiet>4&&this.next>this.t+1&&(this.next=this.t+1);let e=t.floor||3,n=0;for(let a of this.cells)a.pre&&n++;if(this.n2=this.n2??3,this.n2-=$t,this.t<t.len&&this.burning+n<e&&this.n2<0&&(this.n2=t.beat||3,this.leak()),this.burning>e*2.4){for(let a of this.events)a.t+=$t*.7;this.next+=$t*.7}let i=this.people.some(a=>a.st==="wait"),r=this.cells.some(a=>a.pre||a.shut&&a.T>.5);this.quiet>1.2&&this.t>=t.len&&!this.events.length&&!i&&!r&&!this.drop?(this.state="won",this.ev.push({k:"won"})):this.t>this.job.limit&&this.burning&&(this.state="late",this.ev.push({k:"late"}))}fire(t){for(let e of t.ign||[])this.warn(this.pick(e),e);t.wind!=null&&(this.wind=t.wind),t.say&&this.ev.push({k:"say",n:t.say}),t.wind!=null&&this.ev.push({k:"wind",w:t.wind})}moveLadder(){let t=this.pos,e=this.L,n=this.go,i=e.cols[this.col],r=e.rows[this.row],a=If,o=!1;if(n)if(n.st!=="wait")this.go=null,this.col=this.near(e.cols,t.x),this.row=this.near(e.rows,t.y);else{let x=this.safe(n);i=n.x,r=Math.max(.9,n.y-.35),a=x?n.z+1.75:5.4,x?this.block=0:this.block=(this.block||0)+$t,this.block>.8&&this.block<.8+$t*1.5&&this.ev.push({k:"block"}),o=x&&Fn(t.x-i,t.y-r,t.z-a)<.22}let c=i-t.x,l=r-t.y,h=a-t.z,u=Fn(c,l,h),f=Math.min(this.fast,Math.sqrt(2*3.4*this.fast*.8*u)),d=u>.004?f/u:0,m=1-Math.exp(-6*$t);if(t.vx+=(c*d-t.vx)*m,t.vy+=(l*d-t.vy)*m,t.vz+=(h*d-t.vz)*m,t.x+=t.vx*$t,t.y+=t.vy*$t,t.z+=t.vz*$t,this.moving=Fn(t.vx,t.vy,t.vz),o&&(n.b+=$t/this.boardT,n.b>=1&&(n.st="on",n.r!=null&&(this.cells[n.r].guest=0),this.aboard.push(n),this.ev.push({k:"board",p:n}),this.saved++)),this.aboard.length&&!this.go&&this.row===0&&Math.abs(t.y-e.rows[0])<.2&&this.moving<.3){if(this.rest+=$t,this.rest>.8){this.rest=0;let x=this.aboard.shift();x.st="down",this.ev.push({k:"off",p:x})}}else this.rest=0;!this.hooked&&!this.go&&this.row===0&&Math.abs(t.y-e.rows[0])<.25&&this.col===this.job.hydrant-1&&this.moving<.3&&(this.hookT+=$t/1.6,this.hookT>=1&&(this.hooked=!0,this.ev.push({k:"hook"})))}gun(){let t=Lf[this.noz],e=this.dir,n=this.muzzle(this.mz||(this.mz={})),i=this.aim.x-n.x,r=n.z-this.aim.z,a=this.aim.y-n.y,o=Math.max(.6,Fn(i,r)),c=t.v*t.v,l=c*c-9.8*(9.8*o*o+2*a*c),h=l>0?Math.atan((c-Math.sqrt(l))/(9.8*o)):.7,u=$i(Math.atan2(i,Math.max(.4,r)),-1.25,1.25),f=this.spray?95:130,d=2*Math.sqrt(f)*.92;e.vy+=((u-e.yaw)*f-e.vy*d)*$t,e.vp+=((h-e.pitch)*f-e.vp*d)*$t,e.yaw+=e.vy*$t,e.pitch+=e.vp*$t,this.cut=Math.max(0,this.cut-$t);let m=this.noz===2,x=this.job.free,g=m?this.foam:this.water;g<=0&&(this.dry=!0),this.dry&&(g>(m?.1:3.2)||x)&&(this.dry=!1);let p=this.spray&&!this.cut&&(x&&!m||!this.dry&&g>0);if(this.flow=p,this.spray&&!p&&!this.cut&&!this.told&&(this.told=!0,this.ev.push({k:m?"nofoam":"empty"})),p&&(this.told=!1),p){m?this.foam=Math.max(0,this.foam-$t):x||(this.water=Math.max(0,this.water-$t)),this.used+=$t;let w=e.yaw+(this.rnd()-.5)*2*t.sp,v=e.pitch+(this.rnd()-.5)*2*t.sp,M=Math.cos(v)*t.v;this.par.push({x:n.x,y:n.y,z:n.z,vx:Math.sin(w)*M+this.pos.vx,vy:Math.sin(v)*t.v+this.pos.vy,vz:-Math.cos(w)*M+this.pos.vz,t:0,n:this.noz,id:this.shots++})}else this.shots++;this.hooked&&!x&&(this.water=Math.min(this.cap,this.water+this.fill*$t))}parcels(){let t=this.par,e=this.L,n=this.cells,i=0;for(let r of t){let a=r.x,o=r.z;r.t+=$t,r.vy-=9.8*$t,r.vx+=this.wind*.5*$t,r.x+=r.vx*$t,r.y+=r.vy*$t,r.z+=r.vz*$t;let c=null,l=!1;if(r.z<2.6){for(let h of n)if(o>h.z&&r.z<=h.z+(h.kind==="tree"?.7:0)&&Math.abs(r.x-h.x)<h.w/2+.06&&Math.abs(r.y-h.y)<h.h/2+.06){if(h.gone||h.fuel<=0&&h.kind!=="room"&&h.kind!=="tree")continue;if(h.kind==="cloth"){r.thru||(r.thru=1,this.splash(r,h,!0,.7));continue}c=h;break}}if(!c&&r.z<=.02&&o>.02&&r.y>0&&this.solid(r.x,r.y)){l=!0;for(let h of n){if(h.kind!=="room")break;if(Math.abs(r.x-h.x)<h.w/2&&Math.abs(r.y-h.y)<h.h/2){l=h.shut>0,l&&(c=h);break}}}if(c||l||r.y<.04||r.z<-9||r.t>2.4){r.t<=2.4&&r.z>=-9&&this.splash(r,c,l||!!c);continue}t[i++]=r}t.length=i}solid(t,e){let n=this.L.sol;if(t=Math.abs(t),!n)return t<this.L.w/2&&e<this.L.h;for(let i of n)if(t<i[0]&&e<i[1])return!0;return!1}splash(t,e,n,i=1){let r=Lf[t.n],a=t.n===2,o=0,c=this.nb||(this.nb=[]),l=Fn(t.vx,t.vy,t.vz),h=-t.vz/l;c.length=0;let u=0;for(let d of this.cells){let m=Fn(Math.max(0,Math.abs(t.x-d.x)-d.w/2),Math.max(0,Math.abs(t.y-d.y)-d.h/2),Math.max(0,Math.abs(t.z-d.z)-.5)*.7);if(m>r.r)continue;let x=1-m/r.r;d.kind==="room"&&!d.shut&&(x=d===e?.12+.88*$i((h-.5)/.35):x*.12),x>.02&&(c.push(d,x),o+=x)}let f=i*(t.thru&&i===1?.7:1)*$t*this.pump*r.p*b_*(1+.8*(this.mild||0))/Math.max(1,o*.62);for(let d=0;d<c.length;d+=2){let m=c[d],x=f*c[d+1];if(m.shut){t.n===0&&m===e&&(m.jam=(m.jam||0)+$t,m.jam>.75&&this.breach(m)),m.T=Math.max(0,m.T-x*(t.n===1?1.9:.5)/m.cap),u+=m.T>.4?x:0;continue}if(m.kind==="box"&&m.on&&!a&&m.T>.3){if(!this.cut){this.cut=1.3,m.T=1,this.ev.push({k:"zap",c:m});for(let p=0;p<m.L.length;p+=3)m.L[p].kind!=="room"&&(m.L[p].T+=.22*(1-m.L[p].wet))}continue}let g=m.T;(m.on||m.T>.4)&&(u+=x*(m.kind==="room"?1.6:1)),m.T=Math.max(0,m.T-x*(a?1.35:1)/m.cap/(m.kind==="room"?w_:1.15)*(m.kind==="tree"&&a?.7:1)),m.wet=Math.min(1,m.wet+x*1.25/Math.max(.6,m.cap*.7)),a&&(m.foam=Math.min(1,m.foam+x*2.2/Math.max(.6,m.cap*.6))),m.on&&m.T<.3&&g>=0&&this.kill(m)}this.ev.push({k:"splash",x:t.x,y:t.y,z:t.z,n:t.n,s:u,w:n,c:e,vx:t.vx,vz:t.vz})}kill(t){t.on=!1,t.T=Math.min(t.T,.22),this.ev.push({k:"out",c:t})}breach(t){let e=t.T>.5;t.shut=0;let n=Pf.room;t.cap=n.cap,t.out=n.out,e?this.blast(t,"back"):(t.on=t.fuel>.3,t.T=t.on?.55:.2,this.ev.push({k:"open",c:t}))}blast(t,e){this.ev.push({k:e,c:t}),e==="back"&&(t.on=!0,t.T=1);for(let n of this.cells){if(n===t||n.fuel<=.02)continue;let i=Fn(n.x-t.x,n.y-t.y,n.z-t.z);i<5&&(n.T+=(n.kind==="room"?.35:.85)*(1-i/5.5)*(1-n.wet*.85)*(1-n.foam))}}burn(t){let e=this.cells,n=this.job,i=this.mild=n.soft?$i((this.t-n.soft)/30):0,r=this.heat*t*(1-.92*i)*(this.t>this.job.len?.6:1)*(this.burning>(this.job.floor||3)*3?this.job.calm??.8:1);for(let o of e)o.q=0;for(let o of e){if(!o.on||o.I<.05)continue;let c=o.I*o.out;for(let l=0;l<o.L.length;l+=3){let h=o.L[l];h.q+=c*o.L[l+1]*$i(1+this.wind*o.L[l+2]*.85,.25,2.2)}}let a=0;for(let o of e){let c=(1-o.wet*.92)*(1-o.foam*.97);o.pre&&(o.pre-=t,o.T+=t*.24*c,o.pre<=0?(o.pre=0,!o.on&&o.T<1&&(o.wet+o.foam>.45?this.ev.push({k:"held",c:o}):o.T=1.08)):o.T>.97&&(o.T=Math.min(o.T,.97))),o.hot=o.q;let l=Math.min(.34,o.q/o.cap)*r*c;o.on?(o.T=Math.min(1.15,o.T+.3/Math.sqrt(o.cap)*t*c*(1-.75*i)+l),o.fuel=Math.max(0,o.fuel-t*o.I/o.life),o.I+=($i(o.T*1.15)*(o.fuel<.12?o.fuel/.12:1)-o.I)*(1-Math.exp(-2.2*t)),o.shut&&(o.T=Math.min(1.3,o.T+t*.05),o.fuse-=t*(o.T>.6?1:.25),o.I=.35,o.fuse<=0&&this.breach(o)),o.T<.3&&this.kill(o),o.fuel<=0&&(o.on=!1,o.I=0,o.T=.2,this.ev.push({k:"ash",c:o}))):(o.T=Math.max(0,o.T+l-o.T*t*(o.T>.35&&o.hot<.02?.13:.03)),o.I*=Math.exp(-5*t),o.T>=1&&o.fuel>.02&&!o.gone&&(o.kind==="gas"?(o.gone=!0,o.fuel=0,this.blast(o,"gas")):(o.on=!0,o.wet=0,this.ev.push({k:"catch",c:o})))),o.guest&&!o.shut&&(o.T=Math.min(o.T,.7),o.on=!1),o.wet=Math.max(0,o.wet-t*(.028+o.hot*.09+(o.on?.3:0))),o.foam=Math.max(0,o.foam-t*(.013+o.hot*.012)),o.on&&a++}this.burning=a}count(){this.burning=this.cells.filter(e=>e.on).length;let t=0;for(let e of this.cells)t+=e.val*e.fuel;return this.kept=t/this.total}folk(){for(let t of this.people){if(t.st!=="wait"||this.t<t.from)continue;let e=.45;for(let n of this.cells)n.on&&n.I>.1&&Fn(n.x-t.x,n.y-t.y-.8,(n.z-t.z)*.6)<2.9&&(e=Math.min(1.9,e+(n.kind==="room"?.55:.2)));this.burning||(e=.15),t.r8=e,this.go===t&&t.b>0&&(e=0),t.s+=$t*e/t.pat,t.s>=1&&(t.st="taken",t.r!=null&&(this.cells[t.r].guest=0),this.go===t&&(this.go=null),this.ev.push({k:"taken",p:t}))}}air(){let t=this.drop;if(t){if(t.t+=$t,t.t>4.2&&t.t<5.8){let e=t.x+(t.t-5)*7;for(let n of this.cells)Math.abs(n.x-e)<1.6&&Math.abs(n.y-t.y)<4.6&&(n.T=Math.max(0,n.T-$t*5.5/n.cap*(n.shut?.3:1)),n.wet=Math.min(1,n.wet+$t*4),n.on&&n.T<.3&&this.kill(n))}t.t>9&&(this.drop=null)}}verdict(){let t=this.count(),e=this.people.filter(n=>n.st!=="taken").length===this.people.length;return{kept:t,all:e,stars:this.state==="late"?0:1+(e?1:0)+(t>=this.job.keep?1:0),saved:this.saved,t:this.t}}};var gt=Math.random,A_=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),oa=class{constructor(t,e){this.W=t,this.audio=e,this.last={},this.t=0,this.shake=0,this.flash=0,this.sm=0,this.em=0,this.st=0,this.dr=0,this.quiet=1}reset(){this.shake=this.flash=this.sm=this.em=this.st=0}say(t,e,n=.08){e*this.quiet<.02||this.t-(this.last[t]??-9)<n||(this.last[t]=this.t,this.audio.play(t,A_(e*this.quiet)))}one(t,e,n){this.say(t[gt()*t.length|0],e,n)}steam(t,e,n,i,r=1){for(let a=0;a<r;a++)this.W.cloud(t+(gt()-.5)*.7,e+(gt()-.3)*.5,n+.2+gt()*.4,(gt()-.5)*1.8,.6+gt()*1.4,.5+gt()*1.4,1.1+gt()*1.2,.28+i*.3,.8+i*.75,.2+.17*i,1,1.5+gt())}drops(t,e,n,i,r,a,o=.55){for(let c=0;c<i;c++){let l=gt()*6.283,h=r*(.25+gt());this.W.puff(t,e,n+.06,Math.cos(l)*h,a*(gt()-.1),.4+Math.abs(Math.sin(l))*h,.3+gt()*.4,.035+gt()*.05,.78,.88,.98,o,9)}}sparks(t,e,n,i,r,a=[2.6,1,.25],o=.6){for(let c=0;c<i;c++){let l=gt()*6.283,h=r*(.3+gt());this.W.puff(t,e,n,Math.cos(l)*h,gt()*r,Math.abs(Math.sin(l))*h,o*(.4+gt()),.05+gt()*.05,a[0],a[1],a[2],1,7)}}soot(t,e=1){this.W.cloud(t.x+(gt()-.5)*t.w*.7,t.y+t.h*(t.kind==="room"?.5:.35)+gt()*.3,Math.max(t.z,0)+.35+gt()*.5,(gt()-.5)*.5,1.6+gt()*1.2,.15+gt()*.5,3.4+gt()*2.4,.5*e+gt()*.25,.75+e*.35,.5+.22*e,0,2+gt()*.8)}event(t,e){let n=t.c;if(t.k==="splash"){this.W.soak&&this.W.soak(t.x,t.y,t.n===1?.8:.45,t.n===2?.02:.1);let i=this.W.low?.55:1;t.s>5e-4&&(this.st+=(t.n===1?.34:.42)*i,this.st>1&&(this.st-=1,this.steam(t.x,t.y,t.z,t.n===1?.9:.7),this.one(["hiss1","hiss2"],.42,.3))),t.n===2?gt()<.5*i&&this.W.puff(t.x,t.y,t.z+.1,(gt()-.5)*2,gt()*1.4,.6+gt()*1.4,.6,.1+gt()*.12,.95,.97,1,.8,6):gt()<.85*i&&this.drops(t.x,t.y,t.z,t.w?2:1,t.n===1?1.4:2.8,t.w?2.6:1.8),t.w&&t.n!==2&&gt()<.16*i&&this.W.cloud(t.x,t.y,t.z+.2,(gt()-.5)*2,gt()*.8,1+gt(),.55,.28,1.3,.2,1,.2)}else if(t.k==="catch"||t.k==="new")this.say("whoof",.5,.25),this.sparks(n.x,n.y,Math.max(0,n.z)+.4,8,2.4);else if(t.k==="warn"){this.say("crackle",.5,.2);for(let i=0;i<3;i++)this.soot(n,.5)}else if(t.k==="out")this.steam(n.x,n.y,Math.max(0,n.z)+.3,1.1,n.kind==="room"?5:2),this.one(["hiss1","hiss2"],n.kind==="room"?.75:.45,.12),n.kind==="room"&&this.say("good",.5,.4);else if(t.k==="ash")this.sparks(n.x,n.y,Math.max(0,n.z)+.3,6,1.4),this.say("crackle",.4,.2);else if(t.k==="back"||t.k==="gas"){this.say("boom",1,.1),this.shake=Math.max(this.shake,1),this.flash=1,this.blast={x:n.x,y:n.y,z:Math.max(0,n.z),t:0,k:t.k==="gas"?1.2:1},this.sparks(n.x,n.y,Math.max(0,n.z)+.5,46,8,[3,1.2,.3],1);for(let i=0;i<10;i++)this.W.cloud(n.x+(gt()-.5)*1.6,n.y+(gt()-.5),.8+gt(),(gt()-.5)*5,1+gt()*2.5,2+gt()*4,2.5+gt()*2,.7,1.6,.7,0,1.6);t.k==="back"&&this.W.door(n.room)}else t.k==="open"?(this.W.door(n.room),this.say("clang",.7),this.steam(n.x,n.y,.5,1,5)):t.k==="zap"?(this.say("zap",.8,.2),this.shake=Math.max(this.shake,.3),this.flash=Math.max(this.flash,.35),this.sparks(n.x,n.y,n.z+.4,34,5,[.9,1.8,3],.45)):t.k==="hook"?(this.say("clank",.8),this.say("gush",.7)):t.k==="ladder"?this.say("servo",.35,.35):t.k==="tool"?this.say("click",.5):t.k==="board"?(this.say("step",.7),this.say("good",.8)):t.k==="off"?this.say("thanks",.8):t.k==="taken"?this.say("low",.5):t.k==="full"||t.k==="block"||t.k==="empty"||t.k==="nofoam"?this.say("low",.4,.5):t.k==="held"?this.say("good",.35,.3):t.k==="heli"&&this.say("radio",.6)}tick(t,e){if(this.t+=t,this.shake*=Math.exp(-3.6*t),this.flash=Math.max(0,this.flash-t*3.5),!e)return;let n=0;for(let l of e.cells)l.on&&!l.shut&&(n+=l.I*(l.kind==="room"?2.4:l.kind==="grass"?.5:1));let i=this.W.low,r=Math.min(i?20:34,n*2.6+(n>0?3:0));this.sm+=r*t,this.em+=Math.min(i?22:45,n*4)*t;let a=()=>{let l=gt()*n;for(let h of e.cells)if(h.on&&!h.shut&&(l-=h.I*(h.kind==="room"?2.4:h.kind==="grass"?.5:1),l<=0))return h;return null};for(;this.sm>1;){this.sm--;let l=a();l&&this.soot(l,l.kind==="room"?1.5:.85)}for(;this.em>1;){this.em--;let l=a();l&&this.W.puff(l.x+(gt()-.5)*l.w,l.y+gt()*.8,Math.max(0,l.z)+.3+gt()*.6,(gt()-.5)*1.6,1.8+gt()*3,gt()*1.4,1.2+gt()*1.8,.035+gt()*.045,3,1.1,.22,1,-.5,0,1)}for(let l of e.cells)l.pre&&gt()<t*9?this.W.cloud(l.x+(gt()-.5)*l.w*.8,l.y-l.h*.1,Math.max(0,l.z)+.2,(gt()-.5)*.3,.9+gt()*.6,.3,1.6,.2,.55,.5,.35,1.2):l.shut&&l.T>.4&&gt()<t*7*l.T?this.W.cloud(l.x+(gt()-.5)*l.w,l.y+l.h*.46,.2,(gt()-.5)*.3,1+gt(),.5,2,.22,.6,.6*l.T,.1,1.4):!l.on&&l.fuel<.97&&l.fuel>.05&&l.T>.1&&!l.shut&&gt()<t*.5&&this.W.cloud(l.x+(gt()-.5)*l.w*.7,l.y,Math.max(0,l.z)+.3,0,.7,.2,2.4,.3,.5,.22,.8,1);let o=this.blast;o&&(o.t+=t,o.t>.55&&(this.blast=null));let c=e.drop;if(c&&c.t>4.1&&c.t<5.9){let l=c.x+(c.t-5)*9;for(let h=0;h<(i?8:15);h++)this.W.puff(l+(gt()-.5)*2.2,c.y+8.2+gt(),c.z+1.2+(gt()-.5)*1.6,3+(gt()-.5)*2.4,-5-gt()*4,(gt()-.5)*1.5,1.05,.05+gt()*gt()*.13,.74,.86,1,.42,8,.05);for(let h=0;h<2;h++)this.W.cloud(l+(gt()-.5)*1.4,c.y+8-gt()*2,c.z+1.4,3,-7-gt()*3,.5,.95,.55,1.3,.55,1,-7);gt()<.5&&this.W.cloud(l+(gt()-.5)*3,c.y-.5-gt(),c.z+1.5,(gt()-.5)*3,.6,1,1.8,.7,1.6,.4,1,.3),this.say("gush",.9,1.5)}}ball(){let t=this.blast;if(!t)return;let e=t.t/.55,n=(1.2+4.2*Math.sqrt(e))*t.k;for(let i=0;i<5;i++){let r=i*1.26+t.x;this.W.flame(t.x+Math.cos(r)*n*.35,t.y-n*.5+Math.sin(r)*n*.25,t.z+.8+e*2.4,n*.5,n*1.5,r*.37%1,1.3*(1-e*e),3)}this.W.flame(t.x,t.y,t.z+2,n*2.4,0,0,1.6*(1-e),1)}};var tn=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),uh=s=>Math.abs(s).toLocaleString("en-US"),aa=s=>tn(nt.won,{n:uh(s)}),Df=s=>(s=Math.max(0,Math.ceil(s)),`${s/60|0}:${String(s%60).padStart(2,"0")}`),yt=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},ye=(s,t,e,n)=>{let i=yt("button",s,t);return i.type="button",i.dataset.id=e,n&&(i.onclick=n),i},Tn=(s,t="ic",e=24)=>{let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("viewBox",`0 0 ${e} ${e}`),n.setAttribute("class",t),n.setAttribute("aria-hidden","true"),n.innerHTML=s,n},Nf=s=>{let t=yt("span","stars");t.setAttribute("aria-label",s+" / 3");for(let e=0;e<3;e++)t.append(Tn('<path d="M12 1.8 15 8.6l7.4.7-5.6 4.9 1.7 7.3L12 17.6l-6.5 3.9 1.7-7.3L1.6 9.3 9 8.6z" fill="currentColor"/>',e<s?"on":""));return t},ji='fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"',ai={t0:`<path ${ji} d="M2 20 22 4"/><path ${ji} d="M15 3.2 22 4l.6 7" stroke-opacity=".6"/>`,t1:`<path ${ji} d="M3 21 21 3M3 21 22 12M3 21 12 2"/><path ${ji} d="M3 21 23 19M3 21 5 1" stroke-opacity=".45"/>`,t2:'<g fill="currentColor"><circle cx="8" cy="15" r="6"/><circle cx="16.5" cy="13" r="4.8"/><circle cx="12" cy="7" r="3.6"/></g><circle cx="6.4" cy="13" r="1.5" fill="#fff" fill-opacity=".7"/>',heli:`<path ${ji} d="M2 4h20M12 4v3"/><path d="M4 13c0-4 4-6 8-6s7 2 7 5l4-2v5l-4 0c-1 2-4 3-7 3-5 0-8-2-8-5z" fill="currentColor"/><path ${ji} d="M6 21h12"/>`,pause:'<path d="M6 4h4.4v16H6zM13.6 4H18v16h-4.4z" fill="currentColor"/>',arrow:'<path d="M12 4 21 17H3z" fill="currentColor"/>',man:'<circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M4 22c0-6 3-8.4 8-8.4s8 2.4 8 8.4z" fill="currentColor"/>',paw:'<g fill="currentColor"><ellipse cx="12" cy="16" rx="5.4" ry="4.6"/><circle cx="5.2" cy="10.4" r="2.4"/><circle cx="9.6" cy="6.6" r="2.5"/><circle cx="14.4" cy="6.6" r="2.5"/><circle cx="18.8" cy="10.4" r="2.4"/></g>',hyd:'<path d="M9 3h6v3H9zM7 6h10v3H7zM8 9h8v11H8zM4 11h4v4H4zM16 11h4v4h-4zM6 20h12v2.4H6z" fill="currentColor"/>',warn:'<path d="M12 2 23 21H1z" fill="currentColor"/><path d="M10.8 8h2.4l-.4 6h-1.6zM10.8 15.6h2.4V18h-2.4z" fill="#2a0c06"/>',down:`<path ${ji} d="M12 3v12M6 10l6 6 6-6M3 21h18"/>`},E_='<path d="M13 28c-3-3-6-8-8-11-1.2-2 1.2-3.6 2.8-2l3.2 3.4V6.5c0-2.8 4-2.8 4 0V15l1-.2c.6-2 3.6-1.6 3.6.6 1-1.4 3.4-.8 3.4 1.2 1.2-.8 3 0 3 1.8 0 5-1 8-3 10.6z" fill="#fff" stroke="#1c1e20" stroke-width="1.6" stroke-linejoin="round"/>',R_=(()=>{let s='<circle cx="32" cy="32" r="31" fill="#b98a35"/><circle cx="32" cy="32" r="31" fill="none" stroke="#6d4b16" stroke-width="1.5"/><circle cx="32" cy="32" r="26.5" fill="#f6efdc"/><path d="M15.7 48.3A23 23 0 0 1 11 22" fill="none" stroke="#cf2d1d" stroke-width="4.5"/>';for(let t=0;t<=10;t++){let e=(-225+t*27)*Math.PI/180,n=t%5?20.5:18;s+=`<path d="M${32+Math.cos(e)*24} ${32+Math.sin(e)*24}L${32+Math.cos(e)*n} ${32+Math.sin(e)*n}" stroke="#2b2419" stroke-width="${t%5?1.4:2.6}"/>`}return s+'<g class="needle"><path d="M30.4 36 32 10l1.6 26z" fill="#1d1a16"/></g><circle cx="32" cy="32" r="4" fill="#1d1a16"/><path d="M12 20a24 24 0 0 1 20-13" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/>'})(),la=class{constructor(t){this.root=t;let e=(o,c="div",l=t)=>{let h=yt(c,o);return l.append(h),h};this.marks=e("marks hide"),this.mk={},this.hud=e("hud hide");let n=e("panel","div",this.hud);this.dial=Tn(R_,"dial",64),n.append(this.dial),this.needle=this.dial.querySelector(".needle");let i=e("info","div",n);this.nameE=e("nm","b",i),this.lineE=e("ln","div",i),this.timeE=e("tm","span",this.lineE),this.cntE=e("ct","span",this.lineE);let r=e("kb","div",i);this.keepI=e("","i",r),this.keepT=e("","em",r),this.keepN=e("kn","b",i),this.pauseB=ye("sq",null,"pause",()=>this.onpause?.()),this.pauseB.append(Tn(ai.pause)),this.pauseB.setAttribute("aria-label",nt.pause),this.hud.append(this.pauseB),this.hintE=e("hint hide"),this.hintE.setAttribute("role","status"),this.toastE=e("toast"),this.radioE=e("radio hide"),this.pad=e("pad hide");let a=e("cross","div",this.pad);this.arrows={};for(let[o,c,l,h,u]of[["u",0,1,0,nt.up],["l",-1,0,-90,nt.lf],["r",1,0,90,nt.rt],["d",0,-1,180,nt.dn]]){let f=ye("ar a-"+o,null,"go-"+o),d=Tn(ai.arrow);d.style.transform=`rotate(${h}deg)`,f.append(d),f.setAttribute("aria-label",u),f.addEventListener("pointerdown",m=>{m.preventDefault(),this.onmove?.(c,l)}),f.addEventListener("click",m=>{m.detail||this.onmove?.(c,l)}),a.append(f),this.arrows[o]=f}this.downB=ye("drop hide",nt.down,"down",()=>this.ondown?.()),this.downB.prepend(Tn(ai.down)),this.pad.append(this.downB),this.rail=e("rail","div",this.pad),this.tb=nt.tools.map((o,c)=>{let l=ye("tool",null,"tool-"+c,()=>this.ontool?.(c));return l.append(Tn(ai["t"+c]),yt("span","",o),yt("i")),this.rail.append(l),l}),this.heliB=ye("tool heli",null,"heli",()=>this.onheli?.()),this.heliB.append(Tn(ai.heli),yt("span","",nt.heliBtn),yt("em")),this.rail.append(this.heliB),this.handE=e("hand hide"),this.handE.append(Tn(E_,"",32)),this.tinyE=e("tiny","div"),this.tinyE.id="tiny",this.tinyE.textContent=nt.tiny,this.layer=e("")}play(t){this.hud.classList.toggle("hide",!t),this.pad.classList.toggle("hide",!t),this.marks.classList.toggle("hide",!t),t||(this.hint(""),this.hand(null),this.radio(""))}set(t,e,n,i){let r=t.__m||(t.__m={});r[e]!==n&&(r[e]=n,i(n))}name(t){this.nameE.textContent=t}state(t,e,n){let i=t.noz===2,r=i?t.foam/t.foamCap:e.free?1:t.water/t.cap,a=Math.round(-135+r*270);this.set(this.dial,"a",a,()=>{this.needle.style.transform=`rotate(${a}deg)`}),this.set(this.dial,"l",r<.22,m=>this.dial.classList.toggle("low",m));let o=e.len-t.t,c=o<=0,l=e.limit-t.t;this.set(this.timeE,"t",l<45?`${nt.late} ${Df(l)}`:c?tn(nt.left,{n:t.burning}):`${nt.out} ${Df(o)}`,m=>{this.timeE.textContent=m}),this.set(this.timeE,"c",l<45,m=>this.timeE.classList.toggle("bad",m));let h=t.people.length,u=t.people.filter(m=>m.st==="down").length;this.set(this.cntE,"t",tn(nt.count,{a:u,b:h}),m=>{this.cntE.textContent=m});let f=Math.round(t.kept*200)/2;this.set(this.keepI,"k",f,()=>{this.keepI.style.width=f+"%"}),this.set(this.keepN,"k",Math.round(f),m=>{this.keepN.textContent=`${nt.kept} ${m}%`}),this.set(this.keepT,"k",e.keep,m=>{this.keepT.style.left=m*100+"%"}),this.set(this.keepI,"c",t.kept<e.keep,m=>this.keepI.classList.toggle("bad",m)),this.tb.forEach((m,x)=>{this.set(m,"h",!n.includes(x),p=>m.classList.toggle("hide",p)),this.set(m,"c",t.noz===x,p=>{m.classList.toggle("cur",p),m.setAttribute("aria-pressed",p)});let g=x===2?t.foam/t.foamCap:e.free?1:t.water/t.cap;this.set(m,"w",Math.round(g*40),p=>{m.lastChild.style.width=p*2.5+"%"})}),this.set(this.rail,"one",n.length<2,m=>this.rail.classList.toggle("hide",m&&!e.heli)),this.set(this.heliB,"h",e.heli?t.heli:-1,m=>{this.heliB.classList.toggle("hide",m<0),this.heliB.lastChild.textContent=m,this.heliB.classList.toggle("no",!m)}),this.set(this.downB,"h",t.aboard.length>0&&!(t.row===0&&!t.go),m=>this.downB.classList.toggle("hide",!m));let d=this.arrows;this.set(d.u,"d",t.row>=t.L.rows.length-1,m=>d.u.classList.toggle("no",m)),this.set(d.d,"d",t.row<=0,m=>d.d.classList.toggle("no",m)),this.set(d.l,"d",t.col<=0,m=>d.l.classList.toggle("no",m)),this.set(d.r,"d",t.col>=t.L.cols.length-1,m=>d.r.classList.toggle("no",m))}mark(t,e,n,i,r,a,o,c,l){let h=this.mk[t];if(!h){let f=c?ye("mark m-"+e,null,"mark-"+t,c):yt("div","mark m-"+e),d=e==="man"||e==="paw"||e==="hyd"?Tn('<circle cx="24" cy="24" r="20.5" class="bg"/><circle cx="24" cy="24" r="20.5" class="fg" pathLength="100" transform="rotate(-90 24 24)"/>',"ring",48):null;d&&f.append(d),f.append(Tn(ai[e]||ai.warn));let m=yt("i","ptr");f.append(m),o&&f.setAttribute("aria-label",o),this.marks.append(f),h=this.mk[t]={b:f,a:m,fg:d?.querySelector(".fg"),k:"mark m-"+e}}h.live=this.mf,this.set(h.b,"xy",Math.round(n*2)+","+Math.round(i*2),()=>{h.b.style.transform=`translate(${n.toFixed(1)}px,${i.toFixed(1)}px)`}),h.fg&&this.set(h.b,"v",Math.round(r*60),()=>{h.fg.style.strokeDasharray=`${(r*100).toFixed(1)} 100`});let u=h.k+" "+a+(l==null?"":" edge");this.set(h.b,"c",u,()=>{h.b.className=u}),l!=null&&this.set(h.a,"r",Math.round(l*20),()=>{h.a.style.transform=`rotate(${l}rad)`})}begin(){this.mf=(this.mf||0)+1}sweep(){for(let t in this.mk)this.mk[t].live!==this.mf&&(this.mk[t].b.remove(),delete this.mk[t])}hint(t){this.hk!==t&&(this.hk=t,this.hintE.classList.toggle("hide",!t),t&&(this.hintE.textContent=t))}hand(t,e,n=""){let i=t==null,r=i?"hand hide":"hand "+n;this.handE.className!==r&&(this.handE.className=r),i||(this.handE.style.transform=`translate(${t|0}px,${e|0}px)`)}toast(t,e=""){this.toastE.replaceChildren(yt("div","",t)),this.toastE.className="toast",this.toastE.offsetWidth,this.toastE.className="toast on "+e}radio(t,e){this.radioE.classList.toggle("hide",!t),t&&this.radioE.replaceChildren(yt("b","",t),yt("p","",e))}shift(t,e){let n=this.open;return e<1?t==="title"?[0,.03]:t==="end"&&n?[0,.25]:[0,0]:t==="title"?[-.17,0]:n&&t==="end"?[.2,0]:[0,0]}modal(t,e="modal"){if(this.layer.replaceChildren(),this.root.classList.toggle("modal-on",!!t),this.open=!!t,t){let n=yt("div",e);n.append(t),this.layer.append(n)}}sheet(t="",e){let n=yt("div","sheet "+t);return e&&n.append(yt("h2","tab",e)),n}loading(t){this.modal(yt("div","",t),"load"),this.open=!1}title(t){let e=yt("div","titlebox"),n=yt("div","tt"),i=yt("div","tl"),r=t.save,a=t.met;if(n.append(yt("h1","",nt.title),yt("p","",nt.tagline)),r.job||r.money){let c=yt("div","meta");c.append(yt("b","",t.rank),yt("span","",aa(r.money)),yt("span","",tn(nt.best,{n:uh(r.best)}))),i.append(c)}let o=ye("big",r.job?r.job>=Sn?r.daily===Zs()?nt.dailyDone:nt.dailyBtn:tn(nt.startJob,{n:r.job+1}):nt.startNew,"start",t.start);if(o.dataset.poglCard="start",i.append(o),r.job){let c=yt("div","three");c.append(ye("sub",nt.pick,"jobs",()=>this.jobs(t)),ye("sub",nt.shop,"shop",()=>this.shop(t)),ye("sub",`${nt.book} ${a}`,"book",()=>this.book(t))),i.append(c)}else i.append(yt("p","keys",nt.keys));e.append(n,i),this.modal(e,"tw")}ask(t,e,n){let i=this.sheet();i.append(yt("p","body",t),ye("big",nt.no,"no",n),ye("sub",nt.yes,"yes",e)),this.modal(i)}jobs(t){let e=this.sheet("",nt.pick),n=t.save;n.job>=Sn&&e.append(ye("big",n.daily===Zs()?nt.dailyDone:nt.dailyBtn,"daily",()=>t.go("daily"))),nt.envs.forEach((r,a)=>{e.append(yt("h3","",r));let o=yt("div","list");Ki.forEach((c,l)=>{if((l/3|0)!==a)return;let h=ye("row",null,"j"+l,()=>t.go(l));h.append(yt("em","",l+1),yt("span","",nt.jobs[l][0]),Nf(n.stars[l])),h.disabled=l>n.job,o.append(h)}),e.append(o)});let i=yt("div","stay");i.append(ye("big",nt.close,"ok",()=>this.title(t))),e.append(ye("sub",nt.restart,"restart",()=>this.ask(nt.restartAsk,t.restart,()=>this.jobs(t))),i),this.modal(e)}card(t,e,n){let i=yt("div",e?"card on":"card"),r=yt("div","pic");e&&n?r.append(n(t)):r.append(Tn(Ur[t]?ai.paw:ai.man));let a=yt("div");return a.append(yt("b","",e?nt.folk[t][0]:"· · ·"),yt("span","",e?nt.folk[t][1]:nt.unknown)),i.append(r,a),i}book(t){let e=this.sheet("wide",nt.book),n=t.save,i=yt("div","cards");e.append(yt("p","sm",tn(nt.bookSub,{n:t.met,m:Zi.length}))),Zi.forEach((a,o)=>i.append(this.card(a,n.folk[o],t.pic)));let r=yt("div","stay");r.append(ye("big",nt.close,"ok",()=>this.title(t))),e.append(i,r),this.modal(e)}ups(t,e){let n=yt("div","ups");for(let i in On){let r=t.save.up[i],a=!r&&t.save.job<Or[i],o=!a&&t.save.money>=On[i],c=yt("div","up"+(r?" own":"")),l=yt("div");l.append(yt("b","",nt.ups[i][0]),yt("span","",nt.ups[i][1]));let h=ye("",r?nt.owned:a?tn(nt.locked,{n:Or[i]}):tn(o?nt.buy:nt.need,{n:uh(o?On[i]:On[i]-t.save.money)}),"up-"+i,()=>{t.buy(i),e()});h.disabled=!!r||!o,c.append(l,h),n.append(c)}return n}shop(t){let e=()=>{let n=this.layer.querySelector(".sheet")?.scrollTop||0,i=this.sheet("",nt.end.shop);i.append(yt("p","sm",aa(t.save.money)),this.ups(t,e));let r=yt("div","stay");r.append(ye("big",nt.close,"ok",()=>this.title(t))),i.append(r),this.modal(i),i.scrollTop=n};e()}paused(t){let e=this.sheet("",nt.pause);nt.help.forEach(i=>e.append(yt("p","li",i))),e.append(yt("p","keys",nt.keys),ye("big",nt.resume,"resume",t.resume));let n=yt("div","two");n.append(ye("sub",nt.again,"again",t.again),ye("sub",nt.quit,"quit",t.quit)),e.append(n),this.modal(e)}fail(t){let e=this.sheet("",nt.fail[0]);e.append(yt("p","body",nt.fail[1]),yt("p","body",t.ease?nt.fail[2]:""),ye("big",nt.again,"again",t.again),ye("sub",nt.quit,"quit",t.quit)),this.modal(e,"modal low")}finale(){return new Promise(t=>{let e=yt("div","titlebox end"),n=yt("div","tt"),i=yt("div","tl");n.append(yt("h1","",nt.finale[0]),yt("p","",nt.finale[1])),i.append(ye("big",nt.finale[2],"ok",()=>{this.modal(null),t()})),e.append(n,i),this.modal(e,"tw")})}result(t){return new Promise(e=>{let n=a=>{this.modal(null),e(a)},i=!0,r=()=>{let a=this.layer.querySelector(".sheet")?.scrollTop||0,o=this.sheet("res"+(i?" first":""),t.name),c=yt("div","grade");c.append(Nf(t.v.stars)),o.append(c);let l=yt("ul","goals");[[t.v.stars>0,nt.end.out],[t.v.all,nt.end.all],[t.v.good,tn(nt.end.keep,{n:Math.round(t.keep*100)})]].forEach(([m,x])=>l.append(yt("li",m?"on":"no",x))),o.append(l);let h=yt("blockquote","",t.say);h.append(yt("cite","",t.who)),o.append(h);let u=yt("div","rows");if(t.rows.forEach(([m,x],g)=>{let p=yt("div",g===t.rows.length-1?"sum":"");p.append(yt("span","",m),yt("span","",aa(x))),u.append(p)}),o.append(u),t.promoted&&o.append(yt("p","promo",tn(nt.end.promoted,{r:t.promoted}))),t.met.length){o.append(yt("h3","",nt.end.met));let m=yt("div","cards");t.met.forEach(x=>m.append(this.card(x,!0,t.pic))),o.append(m)}o.append(yt("h3","",`${nt.end.shop} · ${aa(t.save.money)}`),this.ups(t,r));let f=yt("div","two");f.append(ye("sub",nt.end.again,"redo",()=>n("again")),ye("sub",nt.end.home,"home",()=>n("home"))),o.append(f);let d=yt("div","stay");if(d.append(ye("big",nt.end.next,"next",()=>n("next"))),o.append(d),this.modal(o,"modal low"),o.scrollTop=a,i)for(let m=1;m<=t.v.stars;m++)setTimeout(()=>t.star(m),250+m*280);i=!1};r()})}};var Qi=(s=0,t=0,e=0)=>new P(s,t,e),li=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),C_=s=>s*s*(3-2*s),Uf=Math.hypot,ca=Qi(),uy=Qi(),fy=Qi(),fh=new Zo,Of=new jt,Bn={x:0,y:0,z:0},I_=s=>s<2?[0]:s<4?[0,2]:[0,1,2],ha=class{constructor({W:t,renderer:e,camera:n,ui:i,audio:r,store:a}){Object.assign(this,{W:t,renderer:e,camera:n,ui:i,audio:r,store:a}),t.camera=n,this.fx=new oa(t,r),this.state="load",this.t=0,this.acc=0,this.keys={},this.ptr={x:0,y:0,on:!1,seen:!1},this.idx=0,this.fails={},this.cam={p:Qi(0,4,20),l:Qi(0,4,0),f:60},this.to={p:Qi(),l:Qi(),f:60},this.tools=[0],this.on={},this.hintT=0,this.slow=1,this.touch=!1,this.done={},i.onmove=(o,c)=>this.climb(o,c),i.ontool=o=>this.pick(o),i.onheli=()=>this.heli(),i.ondown=()=>this.sim?.fetch("down"),i.onpause=()=>this.pause()}front(){let t=this.store.data.job;return t<Sn?t:"daily"}job(t){return t==="daily"?Af(Zs()):Ki[t]}words(t){return t==="daily"?nt.daily:nt.jobs[t]}async stage(t){let e={...this.job(t)},n=t==="daily"?"daily":t;return(this.fails[n]||0)>1&&(e.ease=!0),await this.W.place(e)?(this.idx=t,this.jb=e,this.W.equip(this.store.data.up),this.sim=new ra(e,this.store.data.up),this.tools=t==="daily"?[0,1,2]:I_(t),this.sim.tools=this.tools,this.W.done=!1,this.W.rain=0,this.W.ready(this.sim,e),this.fx.reset(),this.done={},this.pts=0,this.sim.aim.y=this.sim.L.rows[0]+2,this.W.stats=null,!0):!1}show(){let t=this.sim,e=t.L,n=t.cells.find(a=>a.on&&!a.shut)||t.cells[0];for(let a of t.cells.filter(o=>!o.shut&&!o.guest&&o.kind!=="gas"&&o.kind!=="box"&&o.fuel>.1).sort((o,c)=>Math.hypot(o.x-n.x,o.y-n.y)-Math.hypot(c.x-n.x,c.y-n.y)).slice(0,15))a.on=!0;t.count(),t.lit=t.cells.filter(a=>a.on&&!a.shut);for(let a of t.lit)a.T=1,a.I=.9,a.fuel=Math.max(.8,a.fuel);t.row=Math.min(1,e.rows.length-1),t.col=Math.min(e.cols.length-1,t.col+1),t.pos.x=e.cols[t.col],t.pos.y=e.rows[t.row]-.6;let i=0,r=0;for(let a of t.lit)i+=a.x,r+=a.y;t.aim.x=i/t.lit.length,t.aim.y=r/t.lit.length,t.aim.z=0,t.spray=!0,t.dir.yaw=-.5,t.ev.length=0}title(){this.state="title",this.t=0,this.show(),this.loops(!1),this.ui.play(!1),this.store.stage("room");let t=this.store.data;this.ui.title({save:t,rank:nt.ranks[this.rank()],met:t.folk.filter(Boolean).length,start:()=>this.begin(this.front()),go:e=>this.begin(e),buy:e=>this.buy(e),pic:e=>this.pic(e),restart:async()=>{this.store.reset(),await this.stage(0),this.title()}})}rank(){let t=this.store.data.stars.reduce((n,i)=>n+i,0),e=0;return Tf.forEach((n,i)=>{t>=n&&(e=i)}),e}buy(t){let e=this.store.data;e.up[t]||e.money<On[t]||e.job<Or[t]||(e.money-=On[t],e.up[t]=1,this.audio.play("clank",.7),this.audio.play("good",.6),this.store.write(),this.W.equip(e.up),this.W.first=!0)}async begin(t,e){if(this.busy)return;this.busy=!0,this.ui.modal(null),this.store.shade(!0),await new Promise(r=>setTimeout(r,e?120:260)),this.store.stage("assets");let n=!1;try{n=await this.stage(t)}catch(r){console.warn("stage",r)}if(this.busy=!1,!n){this.store.shade(!1),this.title();return}this.state="intro",this.t=0,this.quick=e,this.store.stage("playing");let i=this.words(t);this.ui.name(i[0]),this.ui.radio(nt.who.chief,i[1]),this.audio.play("radio",.5),e||this.audio.play("siren",.45),this.loops(!0),this.store.shade(!1),this.snap=!0}loops(t){if(t!==this.lo){if(this.lo=t,t)this.audio.loop("engine",.16),this.audio.loop("blaze",.4),this.audio.loop("tune",.3);else for(let e of["engine","blaze","tune","roar","hose","mist","foam","chop"])this.audio.stop(e);this.on={}}}hold(t,e,n){!!this.on[t]!=!!e&&(this.on[t]=e,e?this.audio.loop(t,n):this.audio.stop(t))}go(){this.state="play",this.t=0,this.ui.radio(""),this.ui.play(!0),this.hintT=0}point(t,e,n){let i=this.ptr;i.x=t,i.y=e,i.seen=!0,n&&(i.on=!0,this.state==="intro"&&this.t>.5&&(this.t=99))}climb(t,e){this.state==="play"&&(this.sim.move(t,e)?this.done.move=!0:this.fx.say("low",.15,.3))}pick(t){this.state==="play"&&this.tools.includes(t)&&this.sim.tool(t)}heli(){this.state==="play"&&this.jb.heli&&this.sim.call()&&(this.ui.toast(nt.says.heli),this.done.heli=!0)}fetch(t){this.state==="play"&&(this.sim.fetch(t),this.done.fetch=!0)}press(t,e){if(this.state==="intro"&&e&&(t==="Space"||t==="Enter"))return this.t>.5&&(this.t=99),!0;if(t==="Space")return this.state!=="play"?!1:(this.keys.Space=e,!0);if(!e)return!1;if(t==="Escape"||t==="KeyP")return this.state==="play"?this.pause():this.state==="pause"&&this.resume(),!0;if(this.state!=="play")return!1;let n={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]}[t];if(n)return this.climb(...n),!0;let i={Digit1:0,Digit2:1,Digit3:2}[t];if(i!=null)return this.pick(i),!0;if(t==="KeyE"){let r=this.sim,a=r.people.filter(o=>o.st==="wait"&&r.t>=o.from).sort((o,c)=>Uf(o.x-r.pos.x,o.y-r.pos.y)-Uf(c.x-r.pos.x,c.y-r.pos.y))[0];return a&&this.fetch(a),!0}return t==="KeyF"?(this.sim.fetch("down"),!0):t==="KeyH"||t==="KeyQ"?(this.heli(),!0):!1}pause(){this.state==="play"&&(this.state="pause",this.ptr.on=!1,this.loops(!1),this.ui.paused({resume:()=>this.resume(),again:()=>{this.ui.play(!1),this.begin(this.idx,!0)},quit:()=>this.home()}))}resume(){this.ui.modal(null),this.state="play",this.loops(!0)}async home(){this.ui.modal(null),this.ui.play(!1),this.loops(!1),this.store.submit(),this.store.shade(!0),await new Promise(t=>setTimeout(t,260)),await this.stage(this.front()),this.store.shade(!1),this.snap=!0,this.title()}aimAt(){let t=this.sim,e=this.ptr;Of.set(e.x,e.y),fh.setFromCamera(Of,this.camera);let n=fh.ray.origin,i=fh.ray.direction;if(i.z>-.05)return;let r=(0-n.z)/i.z,a=0;if(i.y<0){let o=(.05-n.y)/i.y;o<r&&(r=o)}for(let o of t.cells){if(o.gone||o.kind==="room"||o.fuel<=.01)continue;let c=(o.z-n.z)/i.z;c>0&&c<r&&Math.abs(n.x+i.x*c-o.x)<o.w/2+.1&&Math.abs(n.y+i.y*c-o.y)<o.h/2+.15&&(r=c,a=o.z)}t.aim.x=li(n.x+i.x*r,-13,13),t.aim.y=li(n.y+i.y*r,0,19),t.aim.z=Math.min(3,n.z+i.z*r)}update(t){this.t+=t;let e=this.sim,n=this.state;if(!e)return;let i=n==="play"||n==="outro";if(n!=="pause"){if(n==="intro"&&this.t>(this.quick?1.2:4.4)&&this.go(),i){this.manual||(this.ptr.seen&&this.aimAt(),e.spray=this.ptr.on||!!this.keys.Space),this.acc+=t*this.slow;let r=0;for(;this.acc>=$t&&r++<6&&(this.acc-=$t,e.step(),this.drain(),this.state===n););r>=6&&(this.acc=0)}else if(n==="title"||n==="intro"||n==="end"){e.f=(e.f||0)+1;for(let r of e.cells)r.on&&!r.shut&&(r.I+=(li(r.T*1.15)-r.I)*t*2);if(n!=="intro")for(this.acc=Math.min(.1,this.acc+t);this.acc>=$t;)this.acc-=$t,e.gun(),e.parcels(),n==="end"&&e.moveLadder();if(n==="title"){e.water=e.cap;for(let r of e.ev)r.k==="splash"&&this.fx.event(r,e);for(let r of e.lit||[])r.T=Math.max(.86,r.T),r.on=!0}e.ev.length=0}this.fx.tick(t,e),this.W.rigging(e,t),this.W.people(e,t),this.look(t),this.W.tick(e,t,this.camera),this.fx.ball(),this.W.fire.geometry.instanceCount=this.W.commit(),n==="play"&&this.hud(t),n==="outro"&&(this.W.rain=this.t>.8?.5:0,this.t>4.2&&this.settle()),this.lo&&(this.hold("roar",i&&e.burning>8,.5),this.hold("hose",i&&e.flow&&e.noz===0,.5),this.hold("mist",i&&e.flow&&e.noz===1,.5),this.hold("foam",i&&e.flow&&e.noz===2,.5),this.hold("chop",!!e.drop&&i,.5))}}drain(){let t=this.sim,e=this.ui,n=nt.says;for(let i of t.ev){this.fx.event(i,t);let r=i.p?nt.folk[i.p.who][0]:"";i.k==="out"?(this.pts+=i.c.kind==="room"?25:8,this.done.out=(this.done.out||0)+1):i.k==="board"?e.toast(tn(n.board,{n:r}),"good"):i.k==="off"?(e.toast(tn(n.off,{n:r}),"good"),this.pts+=150,this.done.off=!0):i.k==="taken"?e.toast(tn(n.taken,{n:r}),"bad"):i.k==="zap"||i.k==="back"||i.k==="gas"?e.toast(n[i.k],"bad"):i.k==="hook"||i.k==="open"?(e.toast(n[i.k],"good"),this.done[i.k]=!0):i.k==="block"||i.k==="full"||i.k==="empty"||i.k==="nofoam"||i.k==="wind"&&Math.abs(i.w)>.1?e.toast(n[i.k]):i.k==="held"&&!this.done.held&&(this.done.held=!0,e.toast(n.held,"good")),i.k==="won"?this.win():i.k==="late"&&this.lose()}t.ev.length=0}win(){this.state="outro",this.t=0,this.ptr.on=!1,this.keys={},this.ui.play(!1),this.W.done=!0,this.sim.state="free",this.audio.play("win",.7),this.loops(!1)}lose(){this.state="end",this.t=0,this.ptr.on=!1,this.keys={},this.ui.play(!1),this.sim.spray=!1,this.loops(!1),this.audio.play("low",.7);let t=this.idx;this.fails[t]=(this.fails[t]||0)+1;for(let e of this.sim.cells)e.on&&this.sim.kill(e);for(let e of this.sim.people)e.st==="wait"&&(e.st="taken");this.sim.ev.length=0,this.last={stars:0,late:!0},this.ui.fail({ease:this.fails[t]>1,again:()=>this.begin(t,!0),quit:()=>this.home()})}async settle(){this.state="end",this.sim.spray=!1;let t=this.store.data,e=this.idx,n=this.sim,i=this.jb,r=n.verdict(),a=this.rank();r.good=r.kept>=i.keep;let o=Math.round(i.pay*(e!=="daily"&&t.stars[e]?.5:1)/1e3)*1e3,c=n.saved*Math.round(i.pay*.12/1e3)*1e3,l=Math.round(i.pay*.5*li((r.kept-.6)/.4)/1e3)*1e3,h=o+c+l,u=[];for(let p of n.people)if(p.st==="down"||p.st==="on"){let w=Zi.indexOf(p.who);t.folk[w]||(t.folk[w]=1,u.push(p.who))}t.money+=h;let f=!1;e==="daily"?t.daily=Zs():(t.stars[e]=Math.max(t.stars[e],r.stars),e===t.job&&(t.job++,f=e===Sn-1)),this.fails[e]=0,this.store.score(this.pts+Math.round(r.kept*300)+r.stars*100),this.store.write(),this.last={...r,i:e};let d=this.words(e),m=this.rank();m>a&&this.audio.play("fan",.7);let x=e==="daily"?nt.folk[i.people[0].who][0]:nt.folk[i.people[e===3?0:e===4?1:e===9?0:e===10?1:0].who][0],g=await this.ui.result({name:d[0],v:r,keep:i.keep,say:d[2],who:x,rows:[[nt.end.pay,o],[nt.end.saved,c],[nt.end.extra,l],[nt.end.total,h]],promoted:m>a?nt.ranks[m]:null,met:u,save:t,pic:p=>this.pic(p),buy:p=>this.buy(p),star:p=>this.audio.play(["star1","star2","star3"][p-1],.6)});if(f&&(this.audio.play("fan",.8),await this.ui.finale()),g==="home")return this.home();this.begin(g==="again"?e:e==="daily"?"daily":e+1<Sn?e+1:"daily")}look(t){let e=this.sim,n=this.camera,i=n.aspect,r=i<1,a=this.to,o=this.state,c=e.L,l=e.pos,h=this.W,u=5,f=(M,L,T,E)=>{a.p.set(Math.sin(M)*L,T,Math.cos(M)*L),a.l.set(0,E,0),a.f=r?62:46};if(o==="title"){let M=.5*Math.sin(this.t*.15);r?a.p.set(-6.5+M,5.6,26):a.p.set(-9.5+M,3.9,25),a.l.set(r?-.1:1.3,r?4.6:4.3,7),a.f=r?54:38}else if(o==="intro"){let M=C_(li(this.t/4.4));f(.44-.24*M,(r?27:22)-4*M,3+5*M,c.h*.45),(this.t>3.2||this.quick)&&this.play(a,r,l,e),u=this.t>3.2?3.2:6}else if(o==="outro"||o==="end"){h.lift(t);let M=this.last?.late?0:this.t;f(-.42+M*.02,r?25:21,3.4,c.h*.46),u=1.6}else this.play(a,r,l,e);this.snap&&(this.snap=!1,u=1e3);let d=1-Math.exp(-u*t),m=this.cam;if(m.p.lerp(a.p,d),m.l.lerp(a.l,d),m.f+=(a.f-m.f)*d,n.position.copy(m.p),this.fx.shake>.01){let M=this.fx.shake*.16;n.position.x+=Math.sin(this.t*71)*M,n.position.y+=Math.sin(this.t*83+1)*M}n.lookAt(m.l);let x=this.ui.shift(o,i),[g,p]=this.sh||(this.sh=[0,0]),w=g+(x[0]-g)*Math.min(1,t*5),v=p+(x[1]-p)*Math.min(1,t*5);this.sh=[w,v],n.fov=m.f,Math.abs(w)+Math.abs(v)>.002?n.setViewOffset(1e3,1e3,w*1e3,v*1e3,1e3,1e3):n.view&&n.clearViewOffset(),n.aspect=i,n.updateProjectionMatrix(),n.updateMatrixWorld()}play(t,e,n,i){let r=i.aim,a=li((r.x-n.x)*.16,-1.3,1.3),o=li((r.y-n.y-1)*.1,-.5,.9),c=n.x>0?-1:1;this.sd=(this.sd??1)+((this.sd>0?n.x>1.4?-1:1:n.x<-1.4?1:-1)-(this.sd??1))*.02,t.p.set(n.x+(e?1.15:1.9)*this.sd,n.y+(e?2.55:2.25),n.z+(e?5.2:3.7)),t.l.set(n.x+a+(e?.2:.9)*this.sd,n.y+(e?1.5:1.75)+o,0),t.f=e?74:60}proj(t,e,n){ca.set(t,e,n).project(this.camera);let i=innerWidth,r=innerHeight,a=(ca.x+1)/2*i,o=(1-ca.y)/2*r;return ca.z>1&&(a=i-a,o=r),Bn.x=a,Bn.y=o,Bn}hud(t){let e=this.sim,n=this.ui,i=innerWidth,r=innerHeight,a=r<480;e.count(),n.state(e,this.jb,this.tools),n.begin();let o=a?[88,84,i-96,r-40]:[38,128,i-38,r-Math.max(226,60+72*(this.tools.length+(this.jb.heli?1:0)))];i>=1e3&&(o[1]=110,o[3]=r-60,o[0]=210,o[2]=i-110);let c=(u,f,d,m=0)=>{let x=this.proj(u,f,d);x.hit=0;let g=li(x.x,o[0]-m,o[2]+m),p=li(x.y,o[1],o[3]),v=Math.abs(g-x.x)+Math.abs(p-x.y)>14?Math.atan2(x.y-p,x.x-g):null;x.x=g,x.y=p;for(let M=0;M<l.length;M+=2)Math.abs(l[M]-x.x)<46&&Math.abs(l[M+1]-x.y)<46&&(x.x=l[M]+(x.x<l[M]||l[M]>i-90?-48:48),x.hit=1);return l.push(x.x,x.y),v},l=this.mk||(this.mk=[]);l.length=0;for(let u of e.people)if(u.st==="wait"&&e.t>=u.from){let f=Ur[u.who],d=c(u.x,u.y+(f?1.2:u.r!=null&&e.L.room[u.r][3]<2.1?1.75:2.35),u.z+.3);u.fn||(u.fn=()=>this.fetch(u)),n.mark("p"+u.i,f?"paw":"man",Bn.x,Bn.y,1-u.s,(e.go===u?"sel ":"")+(u.s>.72?"hot":u.s>.45?"mid":"")+(e.safe(u)?"":" shut"),tn(nt.rescue,{n:nt.folk[u.who][0]}),u.fn,d)}let h=0;for(let u of e.cells){if(h>2)break;let f=u.kind==="gas"&&!u.gone&&u.T>.35,d=u.shut&&u.T>.5;if(!(u.pre&&u.wet+u.foam<.45)&&!f&&!d)continue;h++;let m=c(u.x,u.y+(u.shut?u.h/2+.4:.5),Math.max(u.z,0)+.3);Bn.hit&&!f&&!d||n.mark("c"+u.i,"warn",Bn.x,Bn.y,0,f||d?"hot":"","",null,m)}if(!e.hooked&&(e.water<e.cap*.5||e.hookT>0)){let u=c(this.W.hydrant.position.x,1.6,5.6);this.hy||(this.hy=()=>{if(this.state!=="play")return;let f=this.sim;f.go=null,f.move(this.jb.hydrant-1-f.col,-9),this.done.move=!0}),n.mark("hyd","hyd",Bn.x,Bn.y,e.hookT,e.water<e.cap*.25?"hot":"",nt.hydrant,this.hy,u)}n.sweep(),this.teach(e,n,t)}teach(t,e,n){let i=this.done,r=this.idx,a=this.jb.give,o="",c=null,l,h,u=t.people.find(d=>d.st==="wait"&&t.t>=d.from),f=u&&!i.fetch;if(r===0)if(i.out)if(t.aboard.length&&t.row)o=nt.hints.drop;else if(f){o=nt.hints.fetch;let d=this.ui.mk["p"+u.i];if(d){let m=new DOMMatrixReadOnly(getComputedStyle(d.b).transform);c=m.e,l=m.f+8,h="tap"}}else!i.move&&t.t>7?o=this.touch?nt.hints.move:nt.hints.movePc:i.out===1?o=nt.hints.base:t.cells.some(d=>d.pre)&&!i.held&&(o=nt.hints.next);else{o=this.touch?nt.hints.spray:nt.hints.sprayPc;let d=t.cells.filter(m=>m.on).sort((m,x)=>x.I-m.I)[0];if(d&&!t.spray){let m=this.proj(d.x,d.y,d.z);c=m.x,l=m.y+(this.touch?58:0),h="drag"}}else if(a&&nt.hints[a]){let d=a==="hydrant"?i.hook:a==="heli"?i.heli:a==="door"?i.open:!1;(a==="hydrant"?!d&&t.water<t.cap*.6:a==="heli"?!d&&t.burning>6:a==="door"?!d&&t.t<40:a==="foam"?t.t>22&&t.t<32||t.t<7:t.t<8)&&(o=nt.hints[a])}e.hint(o),e.hand(c,l,h)}pic(t){let e=t,n=this.pics||(this.pics={});if(!n[e]){let r=this.W,a=this.renderer,o=document.createElement("canvas");o.width=o.height=120;let c=r.scene.children.filter(W=>W.visible&&!W.isLight);c.forEach(W=>{W.visible=!1});let l=r.who(t),h=l.o.position.clone(),u=l.o.rotation.y,f=l.o.visible;l.o.visible=!0,l.o.position.set(0,0,40),l.o.rotation.y=.35,l.j.b.rotation.set(0,0,0),l.j.h.rotation.set(0,0,0);let d=this.pc||(this.pc=new Ie(24,1,.1,60)),m=Ur[t],x=t==="deer"?1.15:t==="dog"?.4:t==="cat"?.28:t==="owl"?.3:1.5,g=m?t==="deer"?3.8:1.9:1.75;l.o.updateWorldMatrix(!0,!0);let p=m?x:l.j.h.getWorldPosition(new P).y+.02;d.position.set(0,p+.08,40+g),d.lookAt(0,p,40);let w=r.sun,v=r.hemi,M=r.skyK,L=w.position.clone(),T=v.intensity,E=w.intensity;w.color.set("#fff3df"),w.intensity=2.6,w.position.set(w.target.position.x+9,w.target.position.y+14,w.target.position.z+22),v.color.set("#dfe8ff"),v.groundColor.set("#a08a70"),v.intensity=2.2;let D=a.getDrawingBufferSize(new jt),q=a.getPixelRatio(),_=Math.min(D.x,D.y,240),S=r.scene.background,V=[r.scene.fog.near,r.scene.fog.far];r.scene.fog.near=500,r.scene.fog.far=900,r.scene.background=r.paper||(r.paper=new Ft("#8f7d5c"));let H=a.shadowMap.needsUpdate;a.setViewport(0,0,_/q,_/q),a.setScissor(0,0,_/q,_/q),a.setScissorTest(!0),a.render(r.scene,d),o.getContext("2d").drawImage(a.domElement,0,D.y-_,_,_,0,0,120,120),r.light(M),w.position.copy(L),v.intensity=T,w.intensity=E,a.setScissorTest(!1),a.setViewport(0,0,D.x/q,D.y/q),r.scene.background=S,[r.scene.fog.near,r.scene.fog.far]=V,a.shadowMap.needsUpdate=!0,l.o.position.copy(h),l.o.rotation.y=u,l.o.visible=f,c.forEach(W=>{W.visible=!0}),n[e]=o}let i=document.createElement("canvas");return i.width=i.height=120,i.getContext("2d").drawImage(n[e],0,0),i}cast(){return this.sim.people.map(t=>this.W.who(t.who).o)}render(){this.renderer.render(this.W.scene,this.camera)}};var Rn=globalThis.pogl,En=Rn?.performance,js=Rn?.kit,An=document.getElementById("game"),ma=document.getElementById("shade"),mh=new la(document.getElementById("ui"));document.title=nt.title;An.setAttribute("aria-label",nt.title);mh.loading(nt.loading);ma.style.opacity=.35;var kr=new Map,P_={play(s,t=1){if(Rn?.audio)Rn.audio.play(s,{volume:t,loop:!1});else{let e=new Audio(`assets/${s}.wav`);e.volume=Math.min(1,t),e.play().catch(()=>{})}},loop(s,t=1){if(this.stop(s),Rn?.audio)Rn.audio.play(s,{volume:t,loop:!0}),kr.set(s,null);else{let e=new Audio(`assets/${s}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),kr.set(s,e)}},stop(s){if(!kr.has(s))return;Rn?.audio&&Rn.audio.stop(s);let t=kr.get(s);t&&t.pause(),kr.delete(s)}},ph=()=>({v:1,job:0,money:0,best:0,daily:0,stars:Array(Sn).fill(0),folk:Array(Zi.length).fill(0),up:Object.fromEntries(Object.keys(On).map(s=>[s,0]))}),ua=(s,t=1e9)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,L_=s=>{let t=ph();t.job=ua(s.job,Sn);for(let e of["money","best","daily"])t[e]=ua(s[e]);t.stars=t.stars.map((e,n)=>ua(s.stars?.[n],3)),t.folk=t.folk.map((e,n)=>ua(s.folk?.[n],1));for(let e in t.up)t.up[e]=s.up?.[e]?1:0;return t},dh=!1,pa=!1,fa=0,da=!1,Fr={data:ph(),async load(){if(!Rn?.load)return!0;try{let s=await Rn.load();if(pa)return s==null&&(dh=!0,this.write()),!1;dh=!0,s&&s.v===1&&(this.data=L_(s))}catch(s){console.warn("load",s)}return!0},write(){dh&&Promise.resolve(Rn.save(this.data)).catch(s=>console.warn("save",s))},reset(){let s=this.data.best;this.data=ph(),this.data.best=s,this.write()},score(s){s>0&&(da||(js?.score?.start(),da=!0,fa=0),fa+=s,js?.score?.add(s,"points"),fa>this.data.best&&(this.data.best=fa))},submit(){da&&js?.score?.end(),da=!1},stage(s){En?.reportStage?.(s)},shade(s){ma.style.opacity=s?1:0}};async function D_(){let s=matchMedia("(pointer:coarse)").matches,t=new Lo({canvas:An,antialias:!0,powerPreference:"high-performance"});t.toneMapping=xc;let e=new Ie(50,1,.3,900),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(En)try{i=En.fitRenderer(t,e),En.registerSurface(An,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(T){console.warn(T),i=null}i||(n(),addEventListener("resize",n));let r=Fr.load(),a=await Rf(t,s),o=new ha({W:a,renderer:t,camera:e,ui:mh,audio:P_,store:Fr});o.touch=s;let c=await Promise.race([r.then(()=>!0),new Promise(T=>setTimeout(T,4e3,!1))]),l=Fr.data;await o.stage(o.front()),js?.bind?.(An);let h=()=>{t.toneMappingExposure=js?.value?.("light","exposure",1.05)??1.05};h(),js?.onValue?.(h);let u=null,f=(T,E)=>{let D=T.pointerType==="mouse"?0:58;o.point(T.clientX/innerWidth*2-1,1-(T.clientY-D)/innerHeight*2,E)};An.addEventListener("pointerdown",T=>{if(An.focus({preventScroll:!0}),o.touch=T.pointerType!=="mouse",u==null){u=T.pointerId;try{An.setPointerCapture(u)}catch{}f(T,!0)}T.preventDefault()}),An.addEventListener("pointermove",T=>{T.pointerId===u?f(T):u==null&&T.pointerType==="mouse"&&(o.touch=!1,f(T))});for(let T of["pointerup","pointercancel","lostpointercapture"])An.addEventListener(T,E=>{E.pointerId===u&&(u=null,o.ptr.on=!1)});addEventListener("keydown",T=>{T.metaKey||T.ctrlKey||T.target.tagName==="BUTTON"&&(T.code==="Space"||T.code==="Enter")&&o.state!=="play"||(T.repeat?T.code.startsWith("Arrow")||T.code==="Space":o.press(T.code,!0))&&T.preventDefault()}),addEventListener("keyup",T=>o.press(T.code,!1)),addEventListener("blur",()=>{o.keys={},o.ptr.on=!1,u=null}),document.addEventListener("contextmenu",T=>T.preventDefault()),o.title();let d=o.begin.bind(o);o.begin=(...T)=>(pa=!0,d(...T)),c||r.then(async T=>{if(!T||pa||o.state!=="title")return;Fr.data.job&&await o.stage(o.front()),pa||o.title()}),o.update(.016);let m=[a.heli,a.bird,a.wide,a.bow,a.hydrant,a.J1.m,a.J2.m,...o.cast()],x=m.map(T=>T.visible);m.forEach(T=>{T.visible=!0}),t.shadowMap.needsUpdate=!0,En&&En.warm(t,a.scene,e),t.render(a.scene,e),m.forEach((T,E)=>{T.visible=x[E]}),t.shadowMap.needsUpdate=!0,o.render(),ma.style.opacity=0,En?.reportPlayable();let g=1,p=!1,w=!1;En?.onLifecycle?.(({active:T})=>{w=!T}),An.addEventListener("webglcontextlost",T=>{T.preventDefault(),p=!0}),An.addEventListener("webglcontextrestored",()=>{p=!1});let v=T=>{if(!p&&!w)for(let E=0;E<g;E++)L.bot?.(o,T),o.update(Math.min(T>0?T:0,.05))},M=()=>{p||o.render()},L={game:o,W:a,renderer:t,camera:e,store:Fr,bot:null,set speed(T){g=T}};if(En)En.createLoop({adaptiveRender:!0,update:v,render:M});else{let T=performance.now(),E=D=>{v((D-T)/1e3),T=D,M(),requestAnimationFrame(E)};requestAnimationFrame(E)}globalThis.__show?.(L),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=L)}D_().catch(s=>{console.error(s),mh.loading(nt.failed),ma.style.opacity=0,En?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var Ff=document.getElementById("ui"),N_=document.getElementById("boot"),kf=()=>Ff.querySelector('[data-id="start"]')?(N_?.remove(),setTimeout(Ah,300),!0):!1;if(!kf()){let s=new MutationObserver(()=>{kf()&&s.disconnect()});s.observe(Ff,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
