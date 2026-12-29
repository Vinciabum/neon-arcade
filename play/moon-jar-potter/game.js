/* Moon Jar Potter, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: moon-jar-potter/three-LICENSE.txt */
(()=>{var Bh="moon-jar-potter/",Fh="moon-jar-potter-save",kh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Ca={},od=s=>{let t=globalThis.MJP_ASSETS?.[s];return t?(Ca[s]||(Ca[s]=URL.createObjectURL(new Blob([kh(t)],{type:"model/gltf-binary"})),globalThis.MJP_ASSETS[s]="-"),Ca[s]):null},zh="moon-jar-potter-mute",Hh=s=>{try{return localStorage.getItem(s)}catch{return null}},Vh=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},rn=null,ss=null,Li=Hh(zh)==="1",Oh=!1,Ia={},hi=new Map;function La(){if(!rn){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;rn=new s,ss=rn.createGain(),ss.gain.value=Li?0:1,ss.connect(rn.destination)}if(rn.state!=="running"&&!document.hidden&&rn.resume().catch(()=>{}),globalThis.MJP_SOUNDS)for(let s in MJP_SOUNDS){let t=MJP_SOUNDS[s];t&&(MJP_SOUNDS[s]=null,rn.decodeAudioData(kh(t).buffer,e=>{Ia[s]=e;let n=hi.get(s);n&&!n.src&&Gh(s,n)},()=>{}))}return rn}function Gh(s,t){let e=rn.createBufferSource(),n=rn.createGain();e.buffer=Ia[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(ss),e.start(),t.src=e,t.loop||(e.onended=()=>{hi.get(s)===t&&hi.delete(s)})}var Wh={play(s,{volume:t=1,loop:e=!1}={}){if(!La())return;e&&Wh.stop(s);let n={volume:t,loop:e,src:null};(e||!hi.get(s)?.loop)&&hi.set(s,n),Ia[s]?Gh(s,n):e||hi.delete(s)},stop(s){let t=hi.get(s);if(t){hi.delete(s);try{t.src?.stop()}catch{}}}},no={},ad=s=>globalThis.MJP_ASSETS?.[s]?Promise.resolve():no[s]||(no[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=Bh+s+".js",n.onload=()=>t(),n.onerror=()=>{delete no[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:od,need:ad,audio:Wh,load:async()=>JSON.parse(Hh(Fh)||"null"),save:async s=>{Vh(Fh,JSON.stringify(s))}};var Pa=document.getElementById("mute"),Xh=()=>{Pa.textContent=Li?"Sound off":"Sound on",Pa.setAttribute("aria-pressed",String(!Li))};Pa.onclick=()=>{Li=!Li,Vh(zh,Li?"1":"0"),ss&&(ss.gain.value=Li?0:1),Xh()};Xh();document.addEventListener("visibilitychange",()=>{rn&&(document.hidden?rn.suspend():rn.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>La(),!0);function qh(){if(Oh)return;Oh=!0;let s=document.createElement("script");s.src=Bh+"sounds.js",s.onload=()=>{rn&&La()},document.head.append(s)}var Na=new URLSearchParams(location.search);if(Na.has("show")){let s=+(Na.get("job")||3),t=+(Na.get("from")||.5);pogl.load=async()=>({v:1,job:s,money:900,stars:Array(s).fill(3),ups:{deco0:1,deco1:1}}),pogl.save=async()=>{};for(let i of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(i,r=>{r.isTrusted&&(r.stopImmediatePropagation(),r.preventDefault())},!0);document.head.append(Object.assign(document.createElement("style"),{textContent:"#ui,#mute{visibility:hidden!important}"}));let e=document.getElementById("ui"),n=0;globalThis.__show=i=>{let r=i.game,o=async()=>{n=1,await r.brief(),e.querySelector('[data-id="begin"]').click(),r.quiet=!1,r.auto=.95,i.speed=12,i.bot=a=>{a.ph&&a.list[a.i]==="Throw"?(a.ph.mt||0)>t&&(i.speed=1):a.state==="play"&&(i.speed=1),a.state==="result"&&(a.title(),n=0)}};setInterval(()=>{!n&&r.state==="title"&&o()},100)}}var Ac="169";var ld=0,Yh=1,cd=2;var hf=1,Ec=2,Jn=3,dn=0,Ye=1,Xe=2,_i=0,bs=1,Es=2,Kh=3,Zh=4,hd=5,zi=100,ud=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,_d=203,dl=204,pl=205,yd=206,vd=207,Md=208,bd=209,wd=210,Sd=211,Ad=212,Ed=213,Td=214,ml=0,gl=1,xl=2,Ts=3,_l=4,yl=5,vl=6,Ml=7,uf=0,Rd=1,Cd=2,yi=0,Pd=1,Id=2,Ld=3,Tc=4,Nd=5,Ud=6,Dd=7,Jh="attached",Fd="detached",ff=300,Rs=301,Cs=302,bl=303,wl=304,ha=306,In=1e3,$n=1001,vr=1002,qe=1003,Rc=1004;var vs=1005;var Be=1006,gr=1007;var yn=1008;var ti=1009,df=1010,pf=1011,Mr=1012,Cc=1013,Gi=1014,fn=1015,Dr=1016,Pc=1017,Ic=1018,Ps=1020,mf=35902,gf=1021,xf=1022,tn=1023,_f=1024,yf=1025,ws=1026,Is=1027,Lc=1028,Nc=1029,vf=1030,Uc=1031;var Dc=1033,Io=33776,Lo=33777,No=33778,Uo=33779,Sl=35840,Al=35841,El=35842,Tl=35843,Rl=36196,Cl=37492,Pl=37496,Il=37808,Ll=37809,Nl=37810,Ul=37811,Dl=37812,Fl=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,Do=36492,Xl=36494,ql=36495,Mf=36283,Yl=36284,Kl=36285,Zl=36286;var Ls=2300,Ns=2301,Ua=2302,jh=2400,$h=2401,Qh=2402,Od=2500;var bf=0,ua=1,Fr=2,Bd=3200,Fc=3201;var wf=0,kd=1,Hn="",Ge="srgb",Fe="srgb-linear",Oc="display-p3",fa="display-p3-linear",Oo="linear",Me="srgb",Bo="rec709",ko="p3";var rs=7680;var tu=519,zd=512,Hd=513,Vd=514,Sf=515,Gd=516,Wd=517,Xd=518,qd=519,Jl=35044;var eu="300 es",Qn=2e3,zo=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,xr=Math.PI/180,Us=180/Math.PI;function Pn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function We(s,t,e){return Math.max(t,Math.min(e,s))}function Bc(s,t){return(s%t+t)%t}function Yd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Kd(s,t,e){return s!==t?(e-s)/(t-s):0}function _r(s,t,e){return(1-e)*s+e*t}function Zd(s,t,e,n){return _r(s,t,1-Math.exp(-e*n))}function Jd(s,t=1){return t-Math.abs(Bc(s,t*2)-t)}function jd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function $d(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Qd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function tp(s,t){return s+Math.random()*(t-s)}function ep(s){return s*(.5-Math.random())}function np(s){s!==void 0&&(nu=s);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ip(s){return s*xr}function sp(s){return s*Us}function rp(s){return(s&s-1)===0&&s!==0}function op(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ap(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lp(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Af={DEG2RAD:xr,RAD2DEG:Us,generateUUID:Pn,clamp:We,euclideanModulo:Bc,mapLinear:Yd,inverseLerp:Kd,lerp:_r,damp:Zd,pingpong:Jd,smoothstep:jd,smootherstep:$d,randInt:Qd,randFloat:tp,randFloatSpread:ep,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:pe,denormalize:Cn},Kt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],M=i[1],_=i[4],y=i[7],C=i[2],E=i[5],T=i[8];return r[0]=o*x+a*M+l*C,r[3]=o*m+a*_+l*E,r[6]=o*p+a*y+l*T,r[1]=c*x+h*M+u*C,r[4]=c*m+h*_+u*E,r[7]=c*p+h*y+u*T,r[2]=f*x+d*M+g*C,r[5]=f*m+d*_+g*E,r[8]=f*p+d*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Da=new zt;function Ef(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cp(){let s=br("canvas");return s.style.display="block",s}var iu={};function Fo(s){s in iu||(iu[s]=!0,console.warn(s))}function hp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function up(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var su=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ru=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),or={[Fe]:{transfer:Oo,primaries:Bo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ge]:{transfer:Me,primaries:Bo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[fa]:{transfer:Oo,primaries:ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(ru),fromReference:s=>s.applyMatrix3(su)},[Oc]:{transfer:Me,primaries:ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(ru),fromReference:s=>s.applyMatrix3(su).convertLinearToSRGB()}},dp=new Set([Fe,fa]),ae={enabled:!0,_workingColorSpace:Fe,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!dp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=or[t].toReference,i=or[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return or[s].primaries},getTransfer:function(s){return s===Hn?Oo:or[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(or[t].luminanceCoefficients)}};function Ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var os,jl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=br("canvas")),os.width=t.width,os.height=t.height;let n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Oa(i[o].image)):r.push(Oa(i[o]))}else r=Oa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,De=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=Be,o=yn,a=tn,l=ti,c=s.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Pn(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=ff;De.DEFAULT_ANISOTROPY=1;var Jt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,C=(p+1)/2,E=(h+f)/4,T=(u+x)/4,F=(g+m)/4;return _>y&&_>C?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=T/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=F/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=T/r,i=F/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends $l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vo=class extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,p*M);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let y=a*M;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new N,ou=new on,vn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),so.subVectors(this.max,ar),as.subVectors(t.a,ar),ls.subVectors(t.b,ar),cs.subVectors(t.c,ar),ui.subVectors(ls,as),fi.subVectors(cs,ls),Ni.subVectors(as,cs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ni.z,Ni.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ni.z,0,-Ni.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ni.y,Ni.x,0];return!ka(e,as,ls,cs,so)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,as,ls,cs,so))?!1:(ro.crossVectors(ui,fi),e=[ro.x,ro.y,ro.z],ka(e,as,ls,cs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,io=new vn,as=new N,ls=new N,cs=new N,ui=new N,fi=new N,Ni=new N,ar=new N,so=new N,ro=new N,Ui=new N;function ka(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ui.fromArray(s,r);let a=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gp=new vn,lr=new N,za=new N,en=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(za)),this.expandByPoint(lr.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new N,Ha=new N,oo=new N,di=new N,Va=new N,ao=new N,Ga=new N,Wi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ha.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Ha);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=di.dot(this.direction),l=-di.dot(oo),c=di.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ha).addScaledVector(oo,f),d}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,r){Va.subVectors(e,t),ao.subVectors(n,t),Ga.crossVectors(Va,ao);let o=this.direction.dot(Ga),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let l=a*this.direction.dot(ao.crossVectors(di,ao));if(l<0)return null;let c=a*this.direction.dot(Va.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(Ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,_p)}lookAt(t,e,n){let i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),pi.crossVectors(n,hn),pi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),pi.crossVectors(n,hn)),pi.normalize(),lo.crossVectors(hn,pi),i[0]=pi.x,i[4]=lo.x,i[8]=hn.x,i[1]=pi.y,i[5]=lo.y,i[9]=hn.y,i[2]=pi.z,i[6]=lo.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],_=n[7],y=n[11],C=n[15],E=i[0],T=i[4],F=i[8],Z=i[12],v=i[1],S=i[5],X=i[9],H=i[13],q=i[2],et=i[6],G=i[10],nt=i[14],W=i[3],_t=i[7],yt=i[11],bt=i[15];return r[0]=o*E+a*v+l*q+c*W,r[4]=o*T+a*S+l*et+c*_t,r[8]=o*F+a*X+l*G+c*yt,r[12]=o*Z+a*H+l*nt+c*bt,r[1]=h*E+u*v+f*q+d*W,r[5]=h*T+u*S+f*et+d*_t,r[9]=h*F+u*X+f*G+d*yt,r[13]=h*Z+u*H+f*nt+d*bt,r[2]=g*E+x*v+m*q+p*W,r[6]=g*T+x*S+m*et+p*_t,r[10]=g*F+x*X+m*G+p*yt,r[14]=g*Z+x*H+m*nt+p*bt,r[3]=M*E+_*v+y*q+C*W,r[7]=M*T+_*S+y*et+C*_t,r[11]=M*F+_*X+y*G+C*yt,r[15]=M*Z+_*H+y*nt+C*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,E=e*M+n*_+i*y+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=M*T,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*T,t[4]=_*T,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*T,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*T,t[8]=y*T,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=C*T,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=l*c,_=l*h,y=l*u,C=n.x,E=n.y,T=n.z;return i[0]=(1-(x+p))*C,i[1]=(d+y)*C,i[2]=(g-_)*C,i[3]=0,i[4]=(d-y)*E,i[5]=(1-(f+p))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+_)*T,i[9]=(m-M)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=hs.set(i[0],i[1],i[2]).length(),o=hs.set(i[4],i[5],i[6]).length(),a=hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let c=1/r,h=1/o,u=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Qn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===Qn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Qn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h,g,x;if(a===Qn)g=(o+r)*u,x=-2*u;else if(a===zo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new N,Tn=new Bt,xp=new N(0,0,0),_p=new N(1,1,1),pi=new N,lo=new N,hn=new N,au=new Bt,lu=new on,Mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yp=0,cu=new N,us=new on,qn=new Bt,co=new N,cr=new N,vp=new N,Mp=new on,hu=new N(1,0,0),uu=new N(0,1,0),fu=new N(0,0,1),du={type:"added"},bp={type:"removed"},fs={type:"childadded",child:null},Wa={type:"childremoved",child:null},be=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new Mn,n=new on,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new zt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(cr,co,this.up):qn.lookAt(co,cr,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),us.setFromRotationMatrix(qn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};be.DEFAULT_UP=new N(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new N,Yn=new N,Xa=new N,Kn=new N,ds=new N,ps=new N,pu=new N,qa=new N,Ya=new N,Ka=new N,Za=new Jt,Ja=new Jt,ja=new Jt,Hi=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),Yn.subVectors(n,e),Xa.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Yn),l=Rn.dot(Xa),c=Yn.dot(Yn),h=Yn.dot(Xa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Za.setScalar(0),Ja.setScalar(0),ja.setScalar(0),Za.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Yn.subVectors(t,e),Rn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ds.subVectors(i,n),ps.subVectors(r,n),qa.subVectors(t,n);let l=ds.dot(qa),c=ps.dot(qa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,i);let h=ds.dot(Ya),u=ps.dot(Ya);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ds,o);Ka.subVectors(t,r);let d=ds.dot(Ka),g=ps.dot(Ka);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ps,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return pu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(pu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(ds,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function $a(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Bc(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$a(o,r,t+1/3),this.g=$a(o,r,t),this.b=$a(o,r,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Fa(t.r),this.g=Fa(t.g),this.b=Fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ae.fromWorkingColorSpace(Ve.copy(this),t),Math.round(We(Ve.r*255,0,255))*65536+Math.round(We(Ve.g*255,0,255))*256+Math.round(We(Ve.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,i=Ve.g,r=Ve.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ge){ae.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,i=Ve.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(ho);let n=_r(mi.h,ho.h,e),i=_r(mi.s,ho.s,e),r=_r(mi.l,ho.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new It;It.NAMES=Tf;var wp=0,pn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=bs,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new N,uo=new Kt,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jl&&(t.usage=this.usage),t}};var Go=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sp=0,_n=new Bt,Qa=new be,ms=new N,un=new vn,hr=new vn,Ue=new N,ge=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?Wo:Go)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new he(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(un.min,hr.min),un.expandByPoint(Ue),Ue.addVectors(un.max,hr.max),un.expandByPoint(Ue)):(un.expandByPoint(hr.min),un.expandByPoint(hr.max))}un.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ue.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(t,c),Ue.add(ms)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new N,l[F]=new N;let c=new N,h=new N,u=new N,f=new Kt,d=new Kt,g=new Kt,x=new N,m=new N;function p(F,Z,v){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,Z),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[F].add(x),a[Z].add(x),a[v].add(x),l[F].add(m),l[Z].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let F=0,Z=M.length;F<Z;++F){let v=M[F],S=v.start,X=v.count;for(let H=S,q=S+X;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new N,y=new N,C=new N,E=new N;function T(F){C.fromBufferAttribute(i,F),E.copy(C);let Z=a[F];_.copy(Z),_.sub(C.multiplyScalar(C.dot(Z))).normalize(),y.crossVectors(E,Z);let S=y.dot(l[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,S)}for(let F=0,Z=M.length;F<Z;++F){let v=M[F],S=v.start,X=v.count;for(let H=S,q=S+X;H<q;H+=3)T(t.getX(H+0)),T(t.getX(H+1)),T(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Bt,Di=new Wi,fo=new en,gu=new N,po=new N,mo=new N,go=new N,tl=new N,xo=new N,xu=new N,_o=new N,ue=class extends be{constructor(t=new ge,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(tl.fromBufferAttribute(u,t),o?xo.addScaledVector(tl,h):xo.addScaledVector(tl.sub(e),h))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(fo.containsPoint(Di.origin)===!1&&(Di.intersectSphere(fo,gu)===null||Di.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),Di.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,C=_;y<C;y+=3){let E=a.getX(y),T=a.getX(y+1),F=a.getX(y+2);i=yo(this,p,t,n,c,h,u,E,T,F),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=yo(this,o,t,n,c,h,u,M,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,C=_;y<C;y+=3){let E=y,T=y+1,F=y+2;i=yo(this,p,t,n,c,h,u,E,T,F),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,y=m+2;i=yo(this,o,t,n,c,h,u,M,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ap(s,t,e,n,i,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===dn,a),l===null)return null;_o.copy(a),_o.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:s}}function yo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,po),s.getVertexPosition(l,mo),s.getVertexPosition(c,go);let h=Ap(s,t,e,n,po,mo,go,xu);if(h){let u=new N;Hi.getBarycoord(xu,po,mo,go,u),i&&(h.uv=Hi.getInterpolatedAttribute(i,a,l,c,u,new Kt)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,u,new Kt)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Hi.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}var Sr=class s extends ge{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(x,m,p,M,_,y,C,E,T,F,Z){let v=y/T,S=C/F,X=y/2,H=C/2,q=E/2,et=T+1,G=F+1,nt=0,W=0,_t=new N;for(let yt=0;yt<G;yt++){let bt=yt*S-H;for(let se=0;se<et;se++){let Wt=se*v-X;_t[x]=Wt*M,_t[m]=bt*_,_t[p]=q,c.push(_t.x,_t.y,_t.z),_t[x]=0,_t[m]=0,_t[p]=E>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(se/T),u.push(1-yt/F),nt+=1}}for(let yt=0;yt<F;yt++)for(let bt=0;bt<T;bt++){let se=f+bt+et*yt,Wt=f+bt+et*(yt+1),K=f+(bt+1)+et*(yt+1),it=f+(bt+1)+et*yt;l.push(se,Wt,it),l.push(Wt,K,it),W+=6}a.addGroup(d,W,Z),d+=W,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function Ep(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Tp={clone:Ds,merge:Qe},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xo=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new N,_u=new Kt,yu=new Kt,Te=class extends Xo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,_u,yu),e.subVectors(yu,_u)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,tc=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Te(gs,xs,t,e);i.layers=this.layers,this.add(i);let r=new Te(gs,xs,t,e);r.layers=this.layers,this.add(r);let o=new Te(gs,xs,t,e);o.layers=this.layers,this.add(o);let a=new Te(gs,xs,t,e);a.layers=this.layers,this.add(a);let l=new Te(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new Te(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qo=class extends De{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ec=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Sr(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:_i});r.uniforms.tEquirect.value=e;let o=new ue(i,r),a=e.minFilter;return e.minFilter===yn&&(e.minFilter=Be),new tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},el=new N,Pp=new N,Ip=new zt,jn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=el.subVectors(n,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(el),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),i=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new en,vo=new N,Ar=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,r=new jn,o=new jn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],M=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+o,f+h,m+g,y+M).normalize(),n[3].setComponents(l-o,f-h,m-g,y-M).normalize(),n[4].setComponents(l-a,f-u,m-x,y-_).normalize(),e===Qn)n[5].setComponents(l+a,f+u,m+x,y+_).normalize();else if(e===zo)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(vo.x=i.normal.x>0?t.max.x:t.min.x,vo.y=i.normal.y>0?t.max.y:t.min.y,vo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Lp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Xi=class s extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let _=M+c*p,y=M+c*(p+1),C=M+1+c*(p+1),E=M+1+c*p;d.push(_,y,E),d.push(y,C,E)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`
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
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Dp,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:kp,aomap_pars_fragment:zp,batching_pars_vertex:Hp,batching_vertex:Vp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:jp,color_fragment:$p,color_pars_fragment:Qp,color_pars_vertex:tm,color_vertex:em,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Am,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:vm,lightmap_pars_fragment:Mm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:wm,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Im,lights_fragment_begin:Lm,lights_fragment_maps:Nm,lights_fragment_end:Um,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:km,map_pars_fragment:zm,map_particle_fragment:Hm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Km,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:jm,normal_pars_fragment:$m,normal_pars_vertex:Qm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:y0,skinning_vertex:v0,skinnormal_vertex:M0,specularmap_fragment:b0,specularmap_pars_fragment:w0,tonemapping_fragment:S0,tonemapping_pars_fragment:A0,transmission_fragment:E0,transmission_pars_fragment:T0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:I0,background_vert:L0,background_frag:N0,backgroundCube_vert:U0,backgroundCube_frag:D0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:k0,distanceRGBA_vert:z0,distanceRGBA_frag:H0,equirect_vert:V0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:K0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:j0,meshnormal_vert:$0,meshnormal_frag:Q0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},zn={basic:{uniforms:Qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Qe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Qe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Qe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Qe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Qe([ut.points,ut.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Qe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Qe([ut.common,ut.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Qe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Qe([ut.sprite,ut.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Qe([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Qe([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};zn.physical={uniforms:Qe([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Mo={r:0,b:0,g:0},Oi=new Mn,fg=new Bt;function dg(s,t,e,n,i,r,o){let a=new It(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ha)?(h===void 0&&(h=new ue(new Sr(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ds(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Oi.copy(_.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Oi)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==Me,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new Xi(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ds(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Mo,Rf(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m}}function pg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(v,S,X,H,q){let et=!1,G=u(H,X,S);r!==G&&(r=G,c(r.object)),et=d(v,H,X,q),et&&g(v,H,X,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,y(v,S,X,H),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,S,X){let H=X.wireframe===!0,q=n[v.id];q===void 0&&(q={},n[v.id]=q);let et=q[S.id];et===void 0&&(et={},q[S.id]=et);let G=et[H];return G===void 0&&(G=f(l()),et[H]=G),G}function f(v){let S=[],X=[],H=[];for(let q=0;q<e;q++)S[q]=0,X[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:X,attributeDivisors:H,object:v,attributes:{},index:null}}function d(v,S,X,H){let q=r.attributes,et=S.attributes,G=0,nt=X.getAttributes();for(let W in nt)if(nt[W].location>=0){let yt=q[W],bt=et[W];if(bt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(bt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(bt=v.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function g(v,S,X,H){let q={},et=S.attributes,G=0,nt=X.getAttributes();for(let W in nt)if(nt[W].location>=0){let yt=et[W];yt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor));let bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),q[W]=bt,G++}r.attributes=q,r.attributesNum=G,r.index=H}function x(){let v=r.newAttributes;for(let S=0,X=v.length;S<X;S++)v[S]=0}function m(v){p(v,0)}function p(v,S){let X=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;X[v]=1,H[v]===0&&(s.enableVertexAttribArray(v),H[v]=1),q[v]!==S&&(s.vertexAttribDivisor(v,S),q[v]=S)}function M(){let v=r.newAttributes,S=r.enabledAttributes;for(let X=0,H=S.length;X<H;X++)S[X]!==v[X]&&(s.disableVertexAttribArray(X),S[X]=0)}function _(v,S,X,H,q,et,G){G===!0?s.vertexAttribIPointer(v,S,X,q,et):s.vertexAttribPointer(v,S,X,H,q,et)}function y(v,S,X,H){x();let q=H.attributes,et=X.getAttributes(),G=S.defaultAttributeValues;for(let nt in et){let W=et[nt];if(W.location>=0){let _t=q[nt];if(_t===void 0&&(nt==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),nt==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),_t!==void 0){let yt=_t.normalized,bt=_t.itemSize,se=t.get(_t);if(se===void 0)continue;let Wt=se.buffer,K=se.type,it=se.bytesPerElement,wt=K===s.INT||K===s.UNSIGNED_INT||_t.gpuType===Cc;if(_t.isInterleavedBufferAttribute){let mt=_t.data,Ut=mt.stride,Dt=_t.offset;if(mt.isInstancedInterleavedBuffer){for(let $t=0;$t<W.locationSize;$t++)p(W.location+$t,mt.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let $t=0;$t<W.locationSize;$t++)m(W.location+$t);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let $t=0;$t<W.locationSize;$t++)_(W.location+$t,bt/W.locationSize,K,yt,Ut*it,(Dt+bt/W.locationSize*$t)*it,wt)}else{if(_t.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)p(W.location+mt,_t.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let mt=0;mt<W.locationSize;mt++)_(W.location+mt,bt/W.locationSize,K,yt,bt*it,bt/W.locationSize*mt*it,wt)}}else if(G!==void 0){let yt=G[nt];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(W.location,yt);break;case 3:s.vertexAttrib3fv(W.location,yt);break;case 4:s.vertexAttrib4fv(W.location,yt);break;default:s.vertexAttrib1fv(W.location,yt)}}}}M()}function C(){F();for(let v in n){let S=n[v];for(let X in S){let H=S[X];for(let q in H)h(H[q].object),delete H[q];delete S[X]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let S=n[v.id];for(let X in S){let H=S[X];for(let q in H)h(H[q].object),delete H[q];delete S[X]}delete n[v.id]}function T(v){for(let S in n){let X=n[S];if(X[v.id]===void 0)continue;let H=X[v.id];for(let q in H)h(H[q].object),delete H[q];delete X[v.id]}}function F(){Z(),o=!0,r!==i&&(r=i,c(r.object))}function Z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:Z,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function mg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];for(let x=0;x<f.length;x++)e.update(g,n,f[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==tn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let F=T===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ti&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fn&&!F)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function xg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new jn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,_=M*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let C=0;C!==_;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _g(s){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=Rs:a===wl&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===wl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ec(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fs=class extends Xo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ms=4,vu=[.125,.215,.35,.446,.526,.582],Vi=20,nl=new Fs,Mu=new It,il=null,sl=0,rl=0,ol=!1,ki=(1+Math.sqrt(5))/2,_s=1/ki,bu=[new N(-ki,_s,0),new N(ki,_s,0),new N(-_s,0,ki),new N(_s,0,ki),new N(0,ki,-_s),new N(0,ki,_s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Os=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=ol,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:Dr,format:tn,colorSpace:Fe,depthBuffer:!1},i=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yg(r)),this._blurMaterial=vg(r,t,e)}return i}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,nl)}_sceneToCubeUV(t,e,n,i){let a=new Te(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Mu),h.toneMapping=yi,h.autoClear=!1;let d=new an({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new ue(new Sr,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Mu),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;bo(i,M*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Rs||t.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(i-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let p=[],M=0;for(let T=0;T<Vi;++T){let F=T/x,Z=Math.exp(-F*F/2);p.push(Z),T===0?M+=Z:T<m&&(M+=2*Z)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[i],C=3*y*(i>_-Ms?i-_+Ms:0),E=4*(this._cubeSize-y);bo(e,C,E,3*y,2*y),l.setRenderTarget(e),l.render(u,nl)}};function yg(s){let t=[],e=[],n=[],i=s,r=s-Ms+1+vu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ms?l=vu[o-s+Ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,F=E>2?0:-1,Z=[T,F,0,T+2/3,F,0,T+2/3,F+1,0,T,F,0,T+2/3,F+1,0,T,F+1,0];M.set(Z,x*g*E),_.set(f,m*g*E);let v=[E,E,E,E,E,E];y.set(v,p*g*E)}let C=new ge;C.setAttribute("position",new ie(M,x)),C.setAttribute("uv",new ie(_,m)),C.setAttribute("faceIndex",new ie(y,p)),t.push(C),i>Ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(s,t,e){let n=new ei(s,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function vg(s,t,e){let n=new Float32Array(Vi),i=new N(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Su(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Au(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function Mg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===bl||l===wl,h=l===Rs||l===Cs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Os(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Os(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Fo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wg(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,y=M.length;_<y;_+=3){let C=M[_+0],E=M[_+1],T=M[_+2];f.push(C,E,E,T,T,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){let C=_+0,E=_+1,T=_+2;f.push(C,E,E,T,T,C)}}else return;let m=new(Ef(f)?Wo:Go)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sg(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M];for(let M=0;M<x.length;M++)e.update(p,n,x[M])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ag(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Eg(s,t,e){let n=new WeakMap,i=new Jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let Z=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",Z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*C*4*u),T=new Vo(E,y,C,u);T.type=fn,T.needsUpdate=!0;let F=_*4;for(let v=0;v<u;v++){let S=m[v],X=p[v],H=M[v],q=y*C*4*v;for(let et=0;et<S.count;et++){let G=et*F;d===!0&&(i.fromBufferAttribute(S,et),E[q+G+0]=i.x,E[q+G+1]=i.y,E[q+G+2]=i.z,E[q+G+3]=0),g===!0&&(i.fromBufferAttribute(X,et),E[q+G+4]=i.x,E[q+G+5]=i.y,E[q+G+6]=i.z,E[q+G+7]=0),x===!0&&(i.fromBufferAttribute(H,et),E[q+G+8]=i.x,E[q+G+9]=i.y,E[q+G+10]=i.z,E[q+G+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new Kt(y,C)},n.set(a,f),a.addEventListener("dispose",Z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Tg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yo=class extends De{constructor(t,e,n,i,r,o,a,l,c,h=ws){if(h!==ws&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=Gi),n===void 0&&h===Is&&(n=Ps),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pf=new De,Eu=new Yo(1,1),If=new Vo,Lf=new Ql,Nf=new qo,Tu=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Xs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Tu[i];if(r===void 0&&(r=new Float32Array(i),Tu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function da(s,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function Lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Iu.set(n),s.uniformMatrix2fv(this.addr,!1,Iu),Pe(e,n)}}function Ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Pu.set(n),s.uniformMatrix3fv(this.addr,!1,Pu),Pe(e,n)}}function Ug(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Cu.set(n),s.uniformMatrix4fv(this.addr,!1,Cu),Pe(e,n)}}function Dg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Eu.compareFunction=Sf,r=Eu):r=Pf,e.setTexture2D(t||r,i)}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lf,i)}function Xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Nf,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||If,i)}function Yg(s){switch(s){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Dg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return zg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Kg(s,t){s.uniform1fv(this.addr,t)}function Zg(s,t){let e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function Jg(s,t){let e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function jg(s,t){let e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function $g(s,t){let e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qg(s,t){let e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function tx(s,t){let e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ex(s,t){s.uniform1iv(this.addr,t)}function nx(s,t){s.uniform2iv(this.addr,t)}function ix(s,t){s.uniform3iv(this.addr,t)}function sx(s,t){s.uniform4iv(this.addr,t)}function rx(s,t){s.uniform1uiv(this.addr,t)}function ox(s,t){s.uniform2uiv(this.addr,t)}function ax(s,t){s.uniform3uiv(this.addr,t)}function lx(s,t){s.uniform4uiv(this.addr,t)}function cx(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Pf,r[o])}function hx(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Lf,r[o])}function ux(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Nf,r[o])}function fx(s,t,e){let n=this.cache,i=t.length,r=da(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||If,r[o])}function dx(s){switch(s){case 5126:return Kg;case 35664:return Zg;case 35665:return Jg;case 35666:return jg;case 35674:return $g;case 35675:return Qg;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}},ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dx(e.type)}},sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function px(s,t,e){let n=s.name,i=n.length;for(al.lastIndex=0;;){let r=al.exec(n),o=al.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Lu(e,c===void 0?new nc(a,s,t):new ic(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new sc(a),Lu(e,u)),e=u}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);px(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Nu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var mx=37297,gx=0;function xx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function _x(s){let t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(s),n;switch(t===e?n="":t===ko&&e===Bo?n="LinearDisplayP3ToLinearSRGB":t===Bo&&e===ko&&(n="LinearSRGBToLinearDisplayP3"),s){case Fe:case fa:return[n,"LinearTransferOETF"];case Ge:case Oc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Uu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+xx(s.getShaderSource(t),o)}else return i}function yx(s,t){let e=_x(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function vx(s,t){let e;switch(t){case Pd:e="Linear";break;case Id:e="Reinhard";break;case Ld:e="Cineon";break;case Tc:e="ACESFilmic";break;case Ud:e="AgX";break;case Dd:e="Neutral";break;case Nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new N;function Mx(){ae.getLuminanceCoefficients(wo);let s=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function wx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function mr(s){return s!==""}function Du(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(s){return s.replace(Ax,Tx)}var Ex=new Map;function Tx(s,t){let e=Vt[t];if(e===void 0){let n=Ex.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(s){return s.replace(Rx,Cx)}function Cx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Px(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ix(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Nx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case uf:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function Ux(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Dx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Px(e),c=Ix(e),h=Lx(e),u=Nx(e),f=Ux(e),d=bx(e),g=wx(r),x=i.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==yi?vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),o=rc(o),o=Du(o,e),o=Fu(o,e),a=rc(a),a=Du(a,e),a=Fu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,y=M+p+a,C=Nu(i,i.VERTEX_SHADER,_),E=Nu(i,i.FRAGMENT_SHADER,y);i.attachShader(x,C),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(S){if(s.debug.checkShaderErrors){let X=i.getProgramInfoLog(x).trim(),H=i.getShaderInfoLog(C).trim(),q=i.getShaderInfoLog(E).trim(),et=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(et=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,E);else{let nt=Uu(i,C,"vertex"),W=Uu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+X+`
`+nt+`
`+W)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||q==="")&&(G=!1);G&&(S.diagnostics={runnable:et,programLog:X,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(C),i.deleteShader(E),F=new As(i,x),Z=Sx(i,x)}let F;this.getUniforms=function(){return F===void 0&&T(this),F};let Z;this.getAttributes=function(){return Z===void 0&&T(this),Z};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,mx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var Fx=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ac(t),e.set(t,n)),n}},ac=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(s,t,e,n,i,r,o){let a=new wr,l=new oc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,X,H,q){let et=H.fog,G=q.geometry,nt=v.isMeshStandardMaterial?H.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||nt),_t=W&&W.mapping===ha?W.image.height:null,yt=x[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,se=bt!==void 0?bt.length:0,Wt=0;G.morphAttributes.position!==void 0&&(Wt=1),G.morphAttributes.normal!==void 0&&(Wt=2),G.morphAttributes.color!==void 0&&(Wt=3);let K,it,wt,mt;if(yt){let Ee=zn[yt];K=Ee.vertexShader,it=Ee.fragmentShader}else K=v.vertexShader,it=v.fragmentShader,l.update(v),wt=l.getVertexShaderID(v),mt=l.getFragmentShaderID(v);let Ut=s.getRenderTarget(),Dt=q.isInstancedMesh===!0,$t=q.isBatchedMesh===!0,ce=!!v.map,Xt=!!v.matcap,P=!!W,ze=!!v.aoMap,Ht=!!v.lightMap,Zt=!!v.bumpMap,At=!!v.normalMap,le=!!v.displacementMap,Lt=!!v.emissiveMap,A=!!v.metalnessMap,b=!!v.roughnessMap,B=v.anisotropy>0,j=v.clearcoat>0,tt=v.dispersion>0,Y=v.iridescence>0,St=v.sheen>0,lt=v.transmission>0,vt=B&&!!v.anisotropyMap,Qt=j&&!!v.clearcoatMap,st=j&&!!v.clearcoatNormalMap,xt=j&&!!v.clearcoatRoughnessMap,Ft=Y&&!!v.iridescenceMap,Nt=Y&&!!v.iridescenceThicknessMap,pt=St&&!!v.sheenColorMap,te=St&&!!v.sheenRoughnessMap,kt=!!v.specularMap,re=!!v.specularColorMap,I=!!v.specularIntensityMap,dt=lt&&!!v.transmissionMap,V=lt&&!!v.thicknessMap,Q=!!v.gradientMap,ct=!!v.alphaMap,gt=v.alphaTest>0,qt=!!v.alphaHash,xe=!!v.extensions,Oe=yi;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(Oe=s.toneMapping);let oe={shaderID:yt,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:it,defines:v.defines,customVertexShaderID:wt,customFragmentShaderID:mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:$t,batchingColor:$t&&q._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&q.instanceColor!==null,instancingMorph:Dt&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:Fe,alphaToCoverage:!!v.alphaToCoverage,map:ce,matcap:Xt,envMap:P,envMapMode:P&&W.mapping,envMapCubeUVHeight:_t,aoMap:ze,lightMap:Ht,bumpMap:Zt,normalMap:At,displacementMap:d&&le,emissiveMap:Lt,normalMapObjectSpace:At&&v.normalMapType===kd,normalMapTangentSpace:At&&v.normalMapType===wf,metalnessMap:A,roughnessMap:b,anisotropy:B,anisotropyMap:vt,clearcoat:j,clearcoatMap:Qt,clearcoatNormalMap:st,clearcoatRoughnessMap:xt,dispersion:tt,iridescence:Y,iridescenceMap:Ft,iridescenceThicknessMap:Nt,sheen:St,sheenColorMap:pt,sheenRoughnessMap:te,specularMap:kt,specularColorMap:re,specularIntensityMap:I,transmission:lt,transmissionMap:dt,thicknessMap:V,gradientMap:Q,opaque:v.transparent===!1&&v.blending===bs&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:qt,combine:v.combine,mapUv:ce&&m(v.map.channel),aoMapUv:ze&&m(v.aoMap.channel),lightMapUv:Ht&&m(v.lightMap.channel),bumpMapUv:Zt&&m(v.bumpMap.channel),normalMapUv:At&&m(v.normalMap.channel),displacementMapUv:le&&m(v.displacementMap.channel),emissiveMapUv:Lt&&m(v.emissiveMap.channel),metalnessMapUv:A&&m(v.metalnessMap.channel),roughnessMapUv:b&&m(v.roughnessMap.channel),anisotropyMapUv:vt&&m(v.anisotropyMap.channel),clearcoatMapUv:Qt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:st&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(v.sheenRoughnessMap.channel),specularMapUv:kt&&m(v.specularMap.channel),specularColorMapUv:re&&m(v.specularColorMap.channel),specularIntensityMapUv:I&&m(v.specularIntensityMap.channel),transmissionMapUv:dt&&m(v.transmissionMap.channel),thicknessMapUv:V&&m(v.thicknessMap.channel),alphaMapUv:ct&&m(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(At||B),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(ce||ct),fog:!!et,useFog:v.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:q.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ce&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xe,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&v.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function M(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let X in v.defines)S.push(X),S.push(v.defines[X]);return v.isRawShaderMaterial===!1&&(_(S,v),y(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function y(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),v.push(a.mask)}function C(v){let S=x[v.type],X;if(S){let H=zn[S];X=Tp.clone(H.uniforms)}else X=v.uniforms;return X}function E(v,S){let X;for(let H=0,q=h.length;H<q;H++){let et=h[H];if(et.cacheKey===S){X=et,++X.usedTimes;break}}return X===void 0&&(X=new Dx(s,S,v,r),h.push(X)),X}function T(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function F(v){l.remove(v)}function Z(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:C,acquireProgram:E,releaseProgram:T,releaseShaderCache:F,programs:h,dispose:Z}}function Bx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function kx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||kx),n.length>1&&n.sort(f||ku),i.length>1&&i.sort(f||ku)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function zx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new zu,s.set(n,[o])):i>=r.length?(o=new zu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Hx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Vx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Gx=0;function Wx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xx(s){let t=new Hx,e=Vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new Bt,o=new Bt;function a(c){let h=0,u=0,f=0;for(let Z=0;Z<9;Z++)n.probe[Z].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,_=0,y=0,C=0,E=0,T=0;c.sort(Wx);for(let Z=0,v=c.length;Z<v;Z++){let S=c[Z],X=S.color,H=S.intensity,q=S.distance,et=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=X.r*H,u+=X.g*H,f+=X.b*H;else if(S.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(S.sh.coefficients[G],H);T++}else if(S.isDirectionalLight){let G=t.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let nt=S.shadow,W=e.get(S);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=S.shadow.matrix,M++}n.directional[d]=G,d++}else if(S.isSpotLight){let G=t.get(S);G.position.setFromMatrixPosition(S.matrixWorld),G.color.copy(X).multiplyScalar(H),G.distance=q,G.coneCos=Math.cos(S.angle),G.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),G.decay=S.decay,n.spot[x]=G;let nt=S.shadow;if(S.map&&(n.spotLightMap[C]=S.map,C++,nt.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[x]=nt.matrix,S.castShadow){let W=e.get(S);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=et,y++}x++}else if(S.isRectAreaLight){let G=t.get(S);G.color.copy(X).multiplyScalar(H),G.halfWidth.set(S.width*.5,0,0),G.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=G,m++}else if(S.isPointLight){let G=t.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),G.distance=S.distance,G.decay=S.decay,S.castShadow){let nt=S.shadow,W=e.get(S);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,W.shadowCameraNear=nt.camera.near,W.shadowCameraFar=nt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=S.shadow.matrix,_++}n.point[g]=G,g++}else if(S.isHemisphereLight){let G=t.get(S);G.skyColor.copy(S.color).multiplyScalar(H),G.groundColor.copy(S.groundColor).multiplyScalar(H),n.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==M||F.numPointShadows!==_||F.numSpotShadows!==y||F.numSpotMaps!==C||F.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,F.directionalLength=d,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=M,F.numPointShadows=_,F.numSpotShadows=y,F.numSpotMaps=C,F.numLightProbes=T,n.version=Gx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Hu(s){let t=new Xx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Hu(s),t.set(i,[a])):r>=o.length?(a=new Hu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Er=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lc=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function Zx(s,t,e){let n=new Ar,i=new Kt,r=new Kt,o=new Jt,a=new Er({depthPacking:Fc}),l=new lc,c={},h=e.maxTextureSize,u={[dn]:Ye,[Ye]:dn,[Xe]:Xe},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Yx,fragmentShader:Kx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let p=this.type;this.render=function(E,T,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let Z=s.getRenderTarget(),v=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),X=s.state;X.setBlending(_i),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=p!==Jn&&this.type===Jn,q=p===Jn&&this.type!==Jn;for(let et=0,G=E.length;et<G;et++){let nt=E[et],W=nt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let _t=W.getFrameExtents();if(i.multiply(_t),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_t.x),i.x=r.x*_t.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_t.y),i.y=r.y*_t.y,W.mapSize.y=r.y)),W.map===null||H===!0||q===!0){let bt=this.type!==Jn?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new ei(i.x,i.y,bt),W.map.texture.name=nt.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let yt=W.getViewportCount();for(let bt=0;bt<yt;bt++){let se=W.getViewport(bt);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),X.viewport(o),W.updateMatrices(nt,bt),n=W.getFrustum(),y(T,F,W.camera,nt,this.type)}W.isPointLightShadow!==!0&&this.type===Jn&&M(W,F),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(Z,v,S)};function M(E,T){let F=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ei(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,F,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,F,d,x,null)}function _(E,T,F,Z){let v=null,S=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)v=S;else if(v=F.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let X=v.uuid,H=T.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let et=q[H];et===void 0&&(et=v.clone(),q[H]=et,T.addEventListener("dispose",C)),v=et}if(v.visible=T.visible,v.wireframe=T.wireframe,Z===Jn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let X=s.properties.get(v);X.light=F}return v}function y(E,T,F,Z,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Jn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);let H=t.update(E),q=E.material;if(Array.isArray(q)){let et=H.groups;for(let G=0,nt=et.length;G<nt;G++){let W=et[G],_t=q[W.materialIndex];if(_t&&_t.visible){let yt=_(E,_t,Z,v);E.onBeforeShadow(s,E,T,F,H,yt,W),s.renderBufferDirect(F,null,H,yt,E,W),E.onAfterShadow(s,E,T,F,H,yt,W)}}}else if(q.visible){let et=_(E,q,Z,v);E.onBeforeShadow(s,E,T,F,H,et,null),s.renderBufferDirect(F,null,H,et,E,null),E.onAfterShadow(s,E,T,F,H,et,null)}}let X=E.children;for(let H=0,q=X.length;H<q;H++)y(X[H],T,F,Z,v)}function C(E){E.target.removeEventListener("dispose",C);for(let F in c){let Z=c[F],v=E.target.uuid;v in Z&&(Z[v].dispose(),delete Z[v])}}}var Jx={[ml]:gl,[xl]:vl,[_l]:Ml,[Ts]:yl,[gl]:ml,[vl]:xl,[Ml]:_l,[yl]:Ts};function jx(s){function t(){let I=!1,dt=new Jt,V=null,Q=new Jt(0,0,0,0);return{setMask:function(ct){V!==ct&&!I&&(s.colorMask(ct,ct,ct,ct),V=ct)},setLocked:function(ct){I=ct},setClear:function(ct,gt,qt,xe,Oe){Oe===!0&&(ct*=xe,gt*=xe,qt*=xe),dt.set(ct,gt,qt,xe),Q.equals(dt)===!1&&(s.clearColor(ct,gt,qt,xe),Q.copy(dt))},reset:function(){I=!1,V=null,Q.set(-1,0,0,0)}}}function e(){let I=!1,dt=!1,V=null,Q=null,ct=null;return{setReversed:function(gt){dt=gt},setTest:function(gt){gt?wt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(gt){V!==gt&&!I&&(s.depthMask(gt),V=gt)},setFunc:function(gt){if(dt&&(gt=Jx[gt]),Q!==gt){switch(gt){case ml:s.depthFunc(s.NEVER);break;case gl:s.depthFunc(s.ALWAYS);break;case xl:s.depthFunc(s.LESS);break;case Ts:s.depthFunc(s.LEQUAL);break;case _l:s.depthFunc(s.EQUAL);break;case yl:s.depthFunc(s.GEQUAL);break;case vl:s.depthFunc(s.GREATER);break;case Ml:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=gt}},setLocked:function(gt){I=gt},setClear:function(gt){ct!==gt&&(s.clearDepth(gt),ct=gt)},reset:function(){I=!1,V=null,Q=null,ct=null}}}function n(){let I=!1,dt=null,V=null,Q=null,ct=null,gt=null,qt=null,xe=null,Oe=null;return{setTest:function(oe){I||(oe?wt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!I&&(s.stencilMask(oe),dt=oe)},setFunc:function(oe,Ee,Ne){(V!==oe||Q!==Ee||ct!==Ne)&&(s.stencilFunc(oe,Ee,Ne),V=oe,Q=Ee,ct=Ne)},setOp:function(oe,Ee,Ne){(gt!==oe||qt!==Ee||xe!==Ne)&&(s.stencilOp(oe,Ee,Ne),gt=oe,qt=Ee,xe=Ne)},setLocked:function(oe){I=oe},setClear:function(oe){Oe!==oe&&(s.clearStencil(oe),Oe=oe)},reset:function(){I=!1,dt=null,V=null,Q=null,ct=null,gt=null,qt=null,xe=null,Oe=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,m=null,p=null,M=null,_=null,y=null,C=null,E=new It(0,0,0),T=0,F=!1,Z=null,v=null,S=null,X=null,H=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,G=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(nt)[1]),et=G>=1):nt.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),et=G>=2);let W=null,_t={},yt=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),se=new Jt().fromArray(yt),Wt=new Jt().fromArray(bt);function K(I,dt,V,Q){let ct=new Uint8Array(4),gt=s.createTexture();s.bindTexture(I,gt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<V;qt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(dt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return gt}let it={};it[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),wt(s.DEPTH_TEST),r.setFunc(Ts),Ht(!1),Zt(Yh),wt(s.CULL_FACE),P(_i);function wt(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function mt(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function Ut(I,dt){return h[I]!==dt?(s.bindFramebuffer(I,dt),h[I]=dt,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=dt),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Dt(I,dt){let V=f,Q=!1;if(I){V=u.get(dt),V===void 0&&(V=[],u.set(dt,V));let ct=I.textures;if(V.length!==ct.length||V[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,qt=ct.length;gt<qt;gt++)V[gt]=s.COLOR_ATTACHMENT0+gt;V.length=ct.length,Q=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,Q=!0);Q&&s.drawBuffers(V)}function $t(I){return d!==I?(s.useProgram(I),d=I,!0):!1}let ce={[zi]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[fd]:s.FUNC_REVERSE_SUBTRACT};ce[dd]=s.MIN,ce[pd]=s.MAX;let Xt={[md]:s.ZERO,[gd]:s.ONE,[xd]:s.SRC_COLOR,[dl]:s.SRC_ALPHA,[wd]:s.SRC_ALPHA_SATURATE,[Md]:s.DST_COLOR,[yd]:s.DST_ALPHA,[_d]:s.ONE_MINUS_SRC_COLOR,[pl]:s.ONE_MINUS_SRC_ALPHA,[bd]:s.ONE_MINUS_DST_COLOR,[vd]:s.ONE_MINUS_DST_ALPHA,[Sd]:s.CONSTANT_COLOR,[Ad]:s.ONE_MINUS_CONSTANT_COLOR,[Ed]:s.CONSTANT_ALPHA,[Td]:s.ONE_MINUS_CONSTANT_ALPHA};function P(I,dt,V,Q,ct,gt,qt,xe,Oe,oe){if(I===_i){g===!0&&(mt(s.BLEND),g=!1);return}if(g===!1&&(wt(s.BLEND),g=!0),I!==hd){if(I!==x||oe!==F){if((m!==zi||_!==zi)&&(s.blendEquation(s.FUNC_ADD),m=zi,_=zi),oe)switch(I){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.ONE,s.ONE);break;case Kh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Kh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}p=null,M=null,y=null,C=null,E.set(0,0,0),T=0,x=I,F=oe}return}ct=ct||dt,gt=gt||V,qt=qt||Q,(dt!==m||ct!==_)&&(s.blendEquationSeparate(ce[dt],ce[ct]),m=dt,_=ct),(V!==p||Q!==M||gt!==y||qt!==C)&&(s.blendFuncSeparate(Xt[V],Xt[Q],Xt[gt],Xt[qt]),p=V,M=Q,y=gt,C=qt),(xe.equals(E)===!1||Oe!==T)&&(s.blendColor(xe.r,xe.g,xe.b,Oe),E.copy(xe),T=Oe),x=I,F=!1}function ze(I,dt){I.side===Xe?mt(s.CULL_FACE):wt(s.CULL_FACE);let V=I.side===Ye;dt&&(V=!V),Ht(V),I.blending===bs&&I.transparent===!1?P(_i):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),i.setMask(I.colorWrite);let Q=I.stencilWrite;o.setTest(Q),Q&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?wt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(I){Z!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),Z=I)}function Zt(I){I!==ld?(wt(s.CULL_FACE),I!==v&&(I===Yh?s.cullFace(s.BACK):I===cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),v=I}function At(I){I!==S&&(et&&s.lineWidth(I),S=I)}function le(I,dt,V){I?(wt(s.POLYGON_OFFSET_FILL),(X!==dt||H!==V)&&(s.polygonOffset(dt,V),X=dt,H=V)):mt(s.POLYGON_OFFSET_FILL)}function Lt(I){I?wt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function A(I){I===void 0&&(I=s.TEXTURE0+q-1),W!==I&&(s.activeTexture(I),W=I)}function b(I,dt,V){V===void 0&&(W===null?V=s.TEXTURE0+q-1:V=W);let Q=_t[V];Q===void 0&&(Q={type:void 0,texture:void 0},_t[V]=Q),(Q.type!==I||Q.texture!==dt)&&(W!==V&&(s.activeTexture(V),W=V),s.bindTexture(I,dt||it[I]),Q.type=I,Q.texture=dt)}function B(){let I=_t[W];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ft(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(I){se.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),se.copy(I))}function pt(I){Wt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Wt.copy(I))}function te(I,dt){let V=l.get(dt);V===void 0&&(V=new WeakMap,l.set(dt,V));let Q=V.get(I);Q===void 0&&(Q=s.getUniformBlockIndex(dt,I.name),V.set(I,Q))}function kt(I,dt){let Q=l.get(dt).get(I);a.get(dt)!==Q&&(s.uniformBlockBinding(dt,Q,I.__bindingPointIndex),a.set(dt,Q))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},W=null,_t={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,m=null,p=null,M=null,_=null,y=null,C=null,E=new It(0,0,0),T=0,F=!1,Z=null,v=null,S=null,X=null,H=null,se.set(0,0,s.canvas.width,s.canvas.height),Wt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:wt,disable:mt,bindFramebuffer:Ut,drawBuffers:Dt,useProgram:$t,setBlending:P,setMaterial:ze,setFlipSided:Ht,setCullFace:Zt,setLineWidth:At,setPolygonOffset:le,setScissorTest:Lt,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:xt,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:kt,texStorage2D:Qt,texStorage3D:st,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:vt,scissor:Nt,viewport:pt,reset:re}}function Vu(s,t,e,n){let i=$x(n);switch(e){case gf:return s*t;case _f:return s*t;case yf:return s*t*2;case Lc:return s*t/i.components*i.byteLength;case Nc:return s*t/i.components*i.byteLength;case vf:return s*t*2/i.components*i.byteLength;case Uc:return s*t*2/i.components*i.byteLength;case xf:return s*t*3/i.components*i.byteLength;case tn:return s*t*4/i.components*i.byteLength;case Dc:return s*t*4/i.components*i.byteLength;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:case Tl:return Math.max(s,16)*Math.max(t,8)/4;case Sl:case El:return Math.max(s,8)*Math.max(t,8)/2;case Rl:case Cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Do:case Xl:case ql:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mf:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Kl:case Zl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $x(s){switch(s){case ti:case df:return{byteLength:1,components:1};case Mr:case pf:case Dr:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case Gi:case Cc:case fn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Qx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):br("canvas")}function x(A,b,B){let j=1,tt=Lt(A);if((tt.width>B||tt.height>B)&&(j=B/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(j*tt.width),St=Math.floor(j*tt.height);u===void 0&&(u=g(Y,St));let lt=b?g(Y,St):u;return lt.width=Y,lt.height=St,lt.getContext("2d").drawImage(A,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+St+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps&&A.minFilter!==qe&&A.minFilter!==Be}function p(A){s.generateMipmap(A)}function M(A,b,B,j,tt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=b;if(b===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),b===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),b===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),b===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),b===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),b===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),b===s.RGBA){let St=tt?Oo:ae.getTransfer(j);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=St===Me?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(A,b){let B;return A?b===null||b===Gi||b===Ps?B=s.DEPTH24_STENCIL8:b===fn?B=s.DEPTH32F_STENCIL8:b===Mr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gi||b===Ps?B=s.DEPTH_COMPONENT24:b===fn?B=s.DEPTH_COMPONENT32F:b===Mr&&(B=s.DEPTH_COMPONENT16),B}function y(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==Be?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){let b=A.target;b.removeEventListener("dispose",C),T(b),b.isVideoTexture&&h.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),Z(b)}function T(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,j=f.get(B);if(j){let tt=j[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(A),Object.keys(j).length===0&&f.delete(B)}n.remove(A)}function F(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let B=A.source,j=f.get(B);delete j[b.__cacheKey],o.memory.textures--}function Z(A){let b=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let tt=0;tt<b.__webglFramebuffer[j].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[j][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let j=0,tt=B.length;j<tt;j++){let Y=n.get(B[j]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[j])}n.remove(A)}let v=0;function S(){v=0}function X(){let A=v;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),v+=1,A}function H(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){let B=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(B,A,b);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function et(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Wt(B,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function G(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Wt(B,A,b);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function nt(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let W={[In]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[vr]:s.MIRRORED_REPEAT},_t={[qe]:s.NEAREST,[Rc]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[Be]:s.LINEAR,[gr]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},yt={[zd]:s.NEVER,[qd]:s.ALWAYS,[Hd]:s.LESS,[Sf]:s.LEQUAL,[Vd]:s.EQUAL,[Xd]:s.GEQUAL,[Gd]:s.GREATER,[Wd]:s.NOTEQUAL};function bt(A,b){if(b.type===fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Be||b.magFilter===gr||b.magFilter===vs||b.magFilter===yn||b.minFilter===Be||b.minFilter===gr||b.minFilter===vs||b.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,W[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,W[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,W[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,_t[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qe||b.minFilter!==vs&&b.minFilter!==yn||b.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));let j=b.source,tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));let Y=H(b);if(Y!==A.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),tt[Y].usedTimes++;let St=tt[A.__cacheKey];St!==void 0&&(tt[A.__cacheKey].usedTimes--,St.usedTimes===0&&F(b)),A.__cacheKey=Y,A.__webglTexture=tt[Y].texture}return B}function Wt(A,b,B){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);let tt=se(A,b),Y=b.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+B);let St=n.get(Y);if(Y.version!==St.__version||tt===!0){e.activeTexture(s.TEXTURE0+B);let lt=ae.getPrimaries(ae.workingColorSpace),vt=b.colorSpace===Hn?null:ae.getPrimaries(b.colorSpace),Qt=b.colorSpace===Hn||lt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let st=x(b.image,!1,i.maxTextureSize);st=le(b,st);let xt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),Nt=M(b.internalFormat,xt,Ft,b.colorSpace,b.isVideoTexture);bt(j,b);let pt,te=b.mipmaps,kt=b.isVideoTexture!==!0,re=St.__version===void 0||tt===!0,I=Y.dataReady,dt=y(b,st);if(b.isDepthTexture)Nt=_(b.format===Is,b.type),re&&(kt?e.texStorage2D(s.TEXTURE_2D,1,Nt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Nt,st.width,st.height,0,xt,Ft,null));else if(b.isDataTexture)if(te.length>0){kt&&re&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,te[0].width,te[0].height);for(let V=0,Q=te.length;V<Q;V++)pt=te[V],kt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,xt,Ft,pt.data):e.texImage2D(s.TEXTURE_2D,V,Nt,pt.width,pt.height,0,xt,Ft,pt.data);b.generateMipmaps=!1}else kt?(re&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,st.width,st.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,xt,Ft,st.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,st.width,st.height,0,xt,Ft,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Nt,te[0].width,te[0].height,st.depth);for(let V=0,Q=te.length;V<Q;V++)if(pt=te[V],b.format!==tn)if(xt!==null)if(kt){if(I)if(b.layerUpdates.size>0){let ct=Vu(pt.width,pt.height,b.format,b.type);for(let gt of b.layerUpdates){let qt=pt.data.subarray(gt*ct/pt.data.BYTES_PER_ELEMENT,(gt+1)*ct/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,gt,pt.width,pt.height,1,xt,qt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,st.depth,xt,pt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Nt,pt.width,pt.height,st.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,st.depth,xt,Ft,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Nt,pt.width,pt.height,st.depth,0,xt,Ft,pt.data)}else{kt&&re&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,te[0].width,te[0].height);for(let V=0,Q=te.length;V<Q;V++)pt=te[V],b.format!==tn?xt!==null?kt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,xt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Nt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,pt.width,pt.height,xt,Ft,pt.data):e.texImage2D(s.TEXTURE_2D,V,Nt,pt.width,pt.height,0,xt,Ft,pt.data)}else if(b.isDataArrayTexture)if(kt){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Nt,st.width,st.height,st.depth),I)if(b.layerUpdates.size>0){let V=Vu(st.width,st.height,b.format,b.type);for(let Q of b.layerUpdates){let ct=st.data.subarray(Q*V/st.data.BYTES_PER_ELEMENT,(Q+1)*V/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,xt,Ft,ct)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,Ft,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,st.width,st.height,st.depth,0,xt,Ft,st.data);else if(b.isData3DTexture)kt?(re&&e.texStorage3D(s.TEXTURE_3D,dt,Nt,st.width,st.height,st.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,Ft,st.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,st.width,st.height,st.depth,0,xt,Ft,st.data);else if(b.isFramebufferTexture){if(re)if(kt)e.texStorage2D(s.TEXTURE_2D,dt,Nt,st.width,st.height);else{let V=st.width,Q=st.height;for(let ct=0;ct<dt;ct++)e.texImage2D(s.TEXTURE_2D,ct,Nt,V,Q,0,xt,Ft,null),V>>=1,Q>>=1}}else if(te.length>0){if(kt&&re){let V=Lt(te[0]);e.texStorage2D(s.TEXTURE_2D,dt,Nt,V.width,V.height)}for(let V=0,Q=te.length;V<Q;V++)pt=te[V],kt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,xt,Ft,pt):e.texImage2D(s.TEXTURE_2D,V,Nt,xt,Ft,pt);b.generateMipmaps=!1}else if(kt){if(re){let V=Lt(st);e.texStorage2D(s.TEXTURE_2D,dt,Nt,V.width,V.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Ft,st)}else e.texImage2D(s.TEXTURE_2D,0,Nt,xt,Ft,st);m(b)&&p(j),St.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function K(A,b,B){if(b.image.length!==6)return;let j=se(A,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let Y=n.get(tt);if(tt.version!==Y.__version||j===!0){e.activeTexture(s.TEXTURE0+B);let St=ae.getPrimaries(ae.workingColorSpace),lt=b.colorSpace===Hn?null:ae.getPrimaries(b.colorSpace),vt=b.colorSpace===Hn||St===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Qt&&!st?xt[Q]=x(b.image[Q],!0,i.maxCubemapSize):xt[Q]=st?b.image[Q].image:b.image[Q],xt[Q]=le(b,xt[Q]);let Ft=xt[0],Nt=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),te=M(b.internalFormat,Nt,pt,b.colorSpace),kt=b.isVideoTexture!==!0,re=Y.__version===void 0||j===!0,I=tt.dataReady,dt=y(b,Ft);bt(s.TEXTURE_CUBE_MAP,b);let V;if(Qt){kt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,te,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){V=xt[Q].mipmaps;for(let ct=0;ct<V.length;ct++){let gt=V[ct];b.format!==tn?Nt!==null?kt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,te,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,0,0,gt.width,gt.height,Nt,pt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,te,gt.width,gt.height,0,Nt,pt,gt.data)}}}else{if(V=b.mipmaps,kt&&re){V.length>0&&dt++;let Q=Lt(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,Nt,pt,xt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,xt[Q].width,xt[Q].height,0,Nt,pt,xt[Q].data);for(let ct=0;ct<V.length;ct++){let qt=V[ct].image[Q].image;kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,0,0,qt.width,qt.height,Nt,pt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,te,qt.width,qt.height,0,Nt,pt,qt.data)}}else{kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,pt,xt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,Nt,pt,xt[Q]);for(let ct=0;ct<V.length;ct++){let gt=V[ct];kt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,0,0,Nt,pt,gt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,te,Nt,pt,gt.image[Q])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),Y.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function it(A,b,B,j,tt,Y){let St=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),vt=M(B.internalFormat,St,lt,B.colorSpace);if(!n.get(b).__hasExternalTextures){let st=Math.max(1,b.width>>Y),xt=Math.max(1,b.height>>Y);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,vt,st,xt,b.depth,0,St,lt,null):e.texImage2D(tt,Y,vt,st,xt,0,St,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Zt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,tt,n.get(B).__webglTexture,0,Ht(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,tt,n.get(B).__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(A,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let j=b.depthTexture,tt=j&&j.isDepthTexture?j.type:null,Y=_(b.stencilBuffer,tt),St=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Ht(b);Zt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,Y,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,A)}else{let j=b.textures;for(let tt=0;tt<j.length;tt++){let Y=j[tt],St=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),vt=M(Y.internalFormat,St,lt,Y.colorSpace),Qt=Ht(b);B&&Zt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,vt,b.width,b.height):Zt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,vt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,vt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let j=n.get(b.depthTexture).__webglTexture,tt=Ht(b);if(b.depthTexture.format===ws)Zt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(b.depthTexture.format===Is)Zt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ut(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");mt(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),wt(b.__webglDepthbuffer[j],A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),wt(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(A,b,B){let j=n.get(A);b!==void 0&&it(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ut(A)}function $t(A){let b=A.texture,B=n.get(A),j=n.get(b);A.addEventListener("dispose",E);let tt=A.textures,Y=A.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let vt=0;vt<b.mipmaps.length;vt++)B.__webglFramebuffer[lt][vt]=s.createFramebuffer()}else B.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)B.__webglFramebuffer[lt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(St)for(let lt=0,vt=tt.length;lt<vt;lt++){let Qt=n.get(tt[lt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Zt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let vt=tt[lt];B.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);let Qt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),xt=M(vt.internalFormat,Qt,st,vt.colorSpace,A.isXRRenderTarget===!0),Ft=Ht(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,xt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),wt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),bt(s.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)it(B.__webglFramebuffer[lt][vt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt);else it(B.__webglFramebuffer[lt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,vt=tt.length;lt<vt;lt++){let Qt=tt[lt],st=n.get(Qt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),bt(s.TEXTURE_2D,Qt),it(B.__webglFramebuffer,A,Qt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),m(Qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,j.__webglTexture),bt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)it(B.__webglFramebuffer[vt],A,b,s.COLOR_ATTACHMENT0,lt,vt);else it(B.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,lt,0);m(b)&&p(lt),e.unbindTexture()}A.depthBuffer&&Ut(A)}function ce(A){let b=A.textures;for(let B=0,j=b.length;B<j;B++){let tt=b[B];if(m(tt)){let Y=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,St=n.get(tt).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}let Xt=[],P=[];function ze(A){if(A.samples>0){if(Zt(A)===!1){let b=A.textures,B=A.width,j=A.height,tt=s.COLOR_BUFFER_BIT,Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(A),lt=b.length>1;if(lt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Qt=n.get(b[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,B,j,0,0,B,j,tt,s.NEAREST),l===!0&&(Xt.length=0,P.length=0,Xt.push(s.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Xt.push(Y),P.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Qt=n.get(b[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ht(A){return Math.min(i.maxSamples,A.samples)}function Zt(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function le(A,b){let B=A.colorSpace,j=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Fe&&B!==Hn&&(ae.getTransfer(B)===Me?(j!==tn||tt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=S,this.setTexture2D=q,this.setTexture2DArray=et,this.setTexture3D=G,this.setTextureCube=nt,this.rebindTextures=Dt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Zt}function t_(s,t){function e(n,i=Hn){let r,o=ae.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===Pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return s.BYTE;if(n===pf)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Cc)return s.INT;if(n===Gi)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===Dr)return s.HALF_FLOAT;if(n===gf)return s.ALPHA;if(n===xf)return s.RGB;if(n===tn)return s.RGBA;if(n===_f)return s.LUMINANCE;if(n===yf)return s.LUMINANCE_ALPHA;if(n===ws)return s.DEPTH_COMPONENT;if(n===Is)return s.DEPTH_STENCIL;if(n===Lc)return s.RED;if(n===Nc)return s.RED_INTEGER;if(n===vf)return s.RG;if(n===Uc)return s.RG_INTEGER;if(n===Dc)return s.RGBA_INTEGER;if(n===Io||n===Lo||n===No||n===Uo)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===Al||n===El||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ll||n===Nl||n===Ul||n===Dl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mf||n===Yl||n===Kl||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var cc=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},e_={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new De,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new hc,m=e.getContextAttributes(),p=null,M=null,_=[],y=[],C=new Kt,E=null,T=new Te;T.layers.enable(1),T.viewport=new Jt;let F=new Te;F.layers.enable(2),F.viewport=new Jt;let Z=[T,F],v=new cc;v.layers.enable(1),v.layers.enable(2);let S=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=_[K];return it===void 0&&(it=new yr,_[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=_[K];return it===void 0&&(it=new yr,_[K]=it),it.getGripSpace()},this.getHand=function(K){let it=_[K];return it===void 0&&(it=new yr,_[K]=it),it.getHandSpace()};function H(K){let it=y.indexOf(K.inputSource);if(it===-1)return;let wt=_[it];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||o),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",et);for(let K=0;K<_.length;K++){let it=y[K];it!==null&&(y[K]=null,_[K].disconnect(it))}S=null,X=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",q),i.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ei(d.framebufferWidth,d.framebufferHeight,{format:tn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,wt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Is:ws,wt=m.stencil?Ps:Gi);let Ut={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ei(f.textureWidth,f.textureHeight,{format:tn,type:ti,depthTexture:new Yo(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(K){for(let it=0;it<K.removed.length;it++){let wt=K.removed[it],mt=y.indexOf(wt);mt>=0&&(y[mt]=null,_[mt].disconnect(wt))}for(let it=0;it<K.added.length;it++){let wt=K.added[it],mt=y.indexOf(wt);if(mt===-1){for(let Dt=0;Dt<_.length;Dt++)if(Dt>=y.length){y.push(wt),mt=Dt;break}else if(y[Dt]===null){y[Dt]=wt,mt=Dt;break}if(mt===-1)break}let Ut=_[mt];Ut&&Ut.connect(wt)}}let G=new N,nt=new N;function W(K,it,wt){G.setFromMatrixPosition(it.matrixWorld),nt.setFromMatrixPosition(wt.matrixWorld);let mt=G.distanceTo(nt),Ut=it.projectionMatrix.elements,Dt=wt.projectionMatrix.elements,$t=Ut[14]/(Ut[10]-1),ce=Ut[14]/(Ut[10]+1),Xt=(Ut[9]+1)/Ut[5],P=(Ut[9]-1)/Ut[5],ze=(Ut[8]-1)/Ut[0],Ht=(Dt[8]+1)/Dt[0],Zt=$t*ze,At=$t*Ht,le=mt/(-ze+Ht),Lt=le*-ze;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Lt),K.translateZ(le),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let A=$t+le,b=ce+le,B=Zt-Lt,j=At+(mt-Lt),tt=Xt*ce/b*A,Y=P*ce/b*A;K.projectionMatrix.makePerspective(B,j,tt,Y,A,b),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _t(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let it=K.near,wt=K.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),v.near=F.near=T.near=it,v.far=F.far=T.far=wt,(S!==v.near||X!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,X=v.far);let mt=K.parent,Ut=v.cameras;_t(v,mt);for(let Dt=0;Dt<Ut.length;Dt++)_t(Ut[Dt],mt);Ut.length===2?W(v,T,F):v.projectionMatrix.copy(T.projectionMatrix),yt(K,v,mt)};function yt(K,it,wt){wt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Us*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let bt=null;function se(K,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let mt=!1;wt.length!==v.cameras.length&&(v.cameras.length=0,mt=!0);for(let Dt=0;Dt<wt.length;Dt++){let $t=wt[Dt],ce=null;if(d!==null)ce=d.getViewport($t);else{let P=u.getViewSubImage(f,$t);ce=P.viewport,Dt===0&&(t.setRenderTargetTextures(M,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let Xt=Z[Dt];Xt===void 0&&(Xt=new Te,Xt.layers.enable(Dt),Xt.viewport=new Jt,Z[Dt]=Xt),Xt.matrix.fromArray($t.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray($t.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ce.x,ce.y,ce.width,ce.height),Dt===0&&(v.matrix.copy(Xt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),mt===!0&&v.cameras.push(Xt)}let Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Dt=u.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,i.renderState)}}for(let wt=0;wt<_.length;wt++){let mt=y[wt],Ut=_[wt];mt!==null&&Ut!==void 0&&Ut.update(mt,it,c||o)}bt&&bt(K,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Wt=new Cf;Wt.setAnimationLoop(se),this.setAnimationLoop=function(K){bt=K},this.dispose=function(){}}},Bi=new Mn,s_=new Bt;function r_(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(Bi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o_(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=i[M.id];y===void 0&&(g(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(M,C);let E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){let _=u();M.__bindingPointIndex=_;let y=s.createBuffer(),C=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=i[M.id],y=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,T=y.length;E<T;E++){let F=Array.isArray(y[E])?y[E]:[y[E]];for(let Z=0,v=F.length;Z<v;Z++){let S=F[Z];if(d(S,E,Z,C)===!0){let X=S.__offset,H=Array.isArray(S.value)?S.value:[S.value],q=0;for(let et=0;et<H.length;et++){let G=H[et],nt=x(G);typeof G=="number"||typeof G=="boolean"?(S.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,X+q,S.__data)):G.isMatrix3?(S.__data[0]=G.elements[0],S.__data[1]=G.elements[1],S.__data[2]=G.elements[2],S.__data[3]=0,S.__data[4]=G.elements[3],S.__data[5]=G.elements[4],S.__data[6]=G.elements[5],S.__data[7]=0,S.__data[8]=G.elements[6],S.__data[9]=G.elements[7],S.__data[10]=G.elements[8],S.__data[11]=0):(G.toArray(S.__data,q),q+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,_,y,C){let E=M.value,T=_+"_"+y;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let F=C[T];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return C[T]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function g(M){let _=M.uniforms,y=0,C=16;for(let T=0,F=_.length;T<F;T++){let Z=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,S=Z.length;v<S;v++){let X=Z[v],H=Array.isArray(X.value)?X.value:[X.value];for(let q=0,et=H.length;q<et;q++){let G=H[q],nt=x(G),W=y%C,_t=W%nt.boundary,yt=W+_t;y+=_t,yt!==0&&C-yt<nt.storage&&(y+=C-yt),X.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=nt.storage}}}let E=y%C;return E>0&&(y+=C-E),M.__size=y,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Ko=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=yi,this.toneMappingExposure=1;let _=this,y=!1,C=0,E=0,T=null,F=-1,Z=null,v=new Jt,S=new Jt,X=null,H=new It(0),q=0,et=e.width,G=e.height,nt=1,W=null,_t=null,yt=new Jt(0,0,et,G),bt=new Jt(0,0,et,G),se=!1,Wt=new Ar,K=!1,it=!1,wt=new Bt,mt=new Bt,Ut=new N,Dt=new Jt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Xt(){return T===null?nt:1}let P=n;function ze(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ac}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){let U="webgl2";if(P=ze(U,w),P===null)throw ze(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Zt,At,le,Lt,A,b,B,j,tt,Y,St,lt,vt,Qt,st,xt,Ft,Nt,pt,te,kt,re,I;function dt(){Ht=new bg(P),Ht.init(),kt=new t_(P,Ht),Zt=new gg(P,Ht,t,kt),At=new jx(P),Zt.reverseDepthBuffer&&At.buffers.depth.setReversed(!0),le=new Ag(P),Lt=new Bx,A=new Qx(P,Ht,At,Lt,Zt,kt,le),b=new _g(_),B=new Mg(_),j=new Lp(P),re=new pg(P,j),tt=new wg(P,j,le,re),Y=new Tg(P,tt,j,le),Nt=new Eg(P,Zt,A),st=new xg(Lt),St=new Ox(_,b,B,Ht,Zt,re,st),lt=new r_(_,Lt),vt=new zx,Qt=new qx(Ht),Ft=new dg(_,b,B,At,Y,f,l),xt=new Zx(_,Y,Zt),I=new o_(P,le,Zt,At),pt=new mg(P,Ht,le),te=new Sg(P,Ht,le),le.programs=St.programs,_.capabilities=Zt,_.extensions=Ht,_.properties=Lt,_.renderLists=vt,_.shadowMap=xt,_.state=At,_.info=le}dt();let V=new uc(_,P);this.xr=V,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w!==void 0&&(nt=w,this.setSize(et,G,!1))},this.getSize=function(w){return w.set(et,G)},this.setSize=function(w,U,k=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=w,G=U,e.width=Math.floor(w*nt),e.height=Math.floor(U*nt),k===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(et*nt,G*nt).floor()},this.setDrawingBufferSize=function(w,U,k){et=w,G=U,nt=k,e.width=Math.floor(w*k),e.height=Math.floor(U*k),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(v)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,U,k,z){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,U,k,z),At.viewport(v.copy(yt).multiplyScalar(nt).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,U,k,z){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,U,k,z),At.scissor(S.copy(bt).multiplyScalar(nt).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){At.setScissorTest(se=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(w=!0,U=!0,k=!0){let z=0;if(w){let D=!1;if(T!==null){let $=T.texture.format;D=$===Dc||$===Uc||$===Nc}if(D){let $=T.texture.type,R=$===ti||$===Gi||$===Mr||$===Ps||$===Pc||$===Ic,L=Ft.getClearColor(),O=Ft.getClearAlpha(),J=L.r,rt=L.g,ot=L.b;R?(d[0]=J,d[1]=rt,d[2]=ot,d[3]=O,P.clearBufferuiv(P.COLOR,0,d)):(g[0]=J,g[1]=rt,g[2]=ot,g[3]=O,P.clearBufferiv(P.COLOR,0,g))}else z|=P.COLOR_BUFFER_BIT}U&&(z|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),k&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),vt.dispose(),Qt.dispose(),Lt.dispose(),b.dispose(),B.dispose(),Y.dispose(),re.dispose(),I.dispose(),St.dispose(),V.dispose(),V.removeEventListener("sessionstart",Bn),V.removeEventListener("sessionend",ir),kn.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let w=le.autoReset,U=xt.enabled,k=xt.autoUpdate,z=xt.needsUpdate,D=xt.type;dt(),le.autoReset=w,xt.enabled=U,xt.autoUpdate=k,xt.needsUpdate=z,xt.type=D}function gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let U=w.target;U.removeEventListener("dispose",qt),xe(U)}function xe(w){Oe(w),Lt.remove(w)}function Oe(w){let U=Lt.get(w).programs;U!==void 0&&(U.forEach(function(k){St.releaseProgram(k)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,k,z,D,$){U===null&&(U=$t);let R=D.isMesh&&D.matrixWorld.determinant()<0,L=to(w,U,k,z,D);At.setMaterial(z,R);let O=k.index,J=1;if(z.wireframe===!0){if(O=tt.getWireframeAttribute(k),O===void 0)return;J=2}let rt=k.drawRange,ot=k.attributes.position,Et=rt.start*J,Pt=(rt.start+rt.count)*J;$!==null&&(Et=Math.max(Et,$.start*J),Pt=Math.min(Pt,($.start+$.count)*J)),O!==null?(Et=Math.max(Et,0),Pt=Math.min(Pt,O.count)):ot!=null&&(Et=Math.max(Et,0),Pt=Math.min(Pt,ot.count));let Ot=Pt-Et;if(Ot<0||Ot===1/0)return;re.setup(D,z,L,k,O);let de,Ct=pt;if(O!==null&&(de=j.get(O),Ct=te,Ct.setIndex(de)),D.isMesh)z.wireframe===!0?(At.setLineWidth(z.wireframeLinewidth*Xt()),Ct.setMode(P.LINES)):Ct.setMode(P.TRIANGLES);else if(D.isLine){let ht=z.linewidth;ht===void 0&&(ht=1),At.setLineWidth(ht*Xt()),D.isLineSegments?Ct.setMode(P.LINES):D.isLineLoop?Ct.setMode(P.LINE_LOOP):Ct.setMode(P.LINE_STRIP)}else D.isPoints?Ct.setMode(P.POINTS):D.isSprite&&Ct.setMode(P.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Ct.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Ct.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ht=D._multiDrawStarts,ee=D._multiDrawCounts,Yt=D._multiDrawCount,Se=O?j.get(O).bytesPerElement:1,_e=Lt.get(z).currentProgram.getUniforms();for(let ne=0;ne<Yt;ne++)_e.setValue(P,"_gl_DrawID",ne),Ct.render(ht[ne]/Se,ee[ne])}else if(D.isInstancedMesh)Ct.renderInstances(Et,Ot,D.count);else if(k.isInstancedBufferGeometry){let ht=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ee=Math.min(k.instanceCount,ht);Ct.renderInstances(Et,Ot,ee)}else Ct.render(Et,Ot)};function oe(w,U,k){w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,Ci(w,U,k),w.side=dn,w.needsUpdate=!0,Ci(w,U,k),w.side=Xe):Ci(w,U,k)}this.compile=function(w,U,k=null){k===null&&(k=w),m=Qt.get(k),m.init(U),M.push(m),k.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),w!==k&&w.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let z=new Set;return w.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let $=D.material;if($)if(Array.isArray($))for(let R=0;R<$.length;R++){let L=$[R];oe(L,k,D),z.add(L)}else oe($,k,D),z.add($)}),M.pop(),m=null,z},this.compileAsync=function(w,U,k=null){let z=this.compile(w,U,k);return new Promise(D=>{function $(){if(z.forEach(function(R){Lt.get(R).currentProgram.isReady()&&z.delete(R)}),z.size===0){D(w);return}setTimeout($,10)}Ht.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Ee=null;function Ne(w){Ee&&Ee(w)}function Bn(){kn.stop()}function ir(){kn.start()}let kn=new Cf;kn.setAnimationLoop(Ne),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(w){Ee=w,V.setAnimationLoop(w),w===null?kn.stop():kn.start()},V.addEventListener("sessionstart",Bn),V.addEventListener("sessionend",ir),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,T),m=Qt.get(w,M.length),m.init(U),M.push(m),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Wt.setFromProjectionMatrix(mt),it=this.localClippingEnabled,K=st.init(this.clippingPlanes,it),x=vt.get(w,p.length),x.init(),p.push(x),V.enabled===!0&&V.isPresenting===!0){let $=_.xr.getDepthSensingMesh();$!==null&&is($,U,-1/0,_.sortObjects)}is(w,U,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(W,_t),ce=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,ce&&Ft.addToRenderList(x,w),this.info.render.frame++,K===!0&&st.beginShadows();let k=m.state.shadowsArray;xt.render(k,w,U),K===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=x.opaque,D=x.transmissive;if(m.setupLights(),U.isArrayCamera){let $=U.cameras;if(D.length>0)for(let R=0,L=$.length;R<L;R++){let O=$[R];Gn(z,D,w,O)}ce&&Ft.render(w);for(let R=0,L=$.length;R<L;R++){let O=$[R];sr(x,w,O,O.viewport)}}else D.length>0&&Gn(z,D,w,U),ce&&Ft.render(w),sr(x,w,U);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,U),re.resetDefaultState(),F=-1,Z=null,M.pop(),M.length>0?(m=M[M.length-1],K===!0&&st.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function is(w,U,k,z){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Wt.intersectsSprite(w)){z&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(mt);let R=Y.update(w),L=w.material;L.visible&&x.push(w,R,L,k,Dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Wt.intersectsObject(w))){let R=Y.update(w),L=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(mt)),Array.isArray(L)){let O=R.groups;for(let J=0,rt=O.length;J<rt;J++){let ot=O[J],Et=L[ot.materialIndex];Et&&Et.visible&&x.push(w,R,Et,k,Dt.z,ot)}}else L.visible&&x.push(w,R,L,k,Dt.z,null)}}let $=w.children;for(let R=0,L=$.length;R<L;R++)is($[R],U,k,z)}function sr(w,U,k,z){let D=w.opaque,$=w.transmissive,R=w.transparent;m.setupLightsView(k),K===!0&&st.setGlobalState(_.clippingPlanes,k),z&&At.viewport(v.copy(z)),D.length>0&&ci(D,U,k),$.length>0&&ci($,U,k),R.length>0&&ci(R,U,k),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Gn(w,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new ei(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Dr:ti,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let $=m.state.transmissionRenderTarget[z.id],R=z.viewport||v;$.setSize(R.z,R.w);let L=_.getRenderTarget();_.setRenderTarget($),_.getClearColor(H),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Ft.render(k);let O=_.toneMapping;_.toneMapping=yi;let J=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),K===!0&&st.setGlobalState(_.clippingPlanes,z),ci(w,k,z),A.updateMultisampleRenderTarget($),A.updateRenderTargetMipmap($),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let ot=0,Et=U.length;ot<Et;ot++){let Pt=U[ot],Ot=Pt.object,de=Pt.geometry,Ct=Pt.material,ht=Pt.group;if(Ct.side===Xe&&Ot.layers.test(z.layers)){let ee=Ct.side;Ct.side=Ye,Ct.needsUpdate=!0,Qr(Ot,k,z,de,Ct,ht),Ct.side=ee,Ct.needsUpdate=!0,rt=!0}}rt===!0&&(A.updateMultisampleRenderTarget($),A.updateRenderTargetMipmap($))}_.setRenderTarget(L),_.setClearColor(H,q),J!==void 0&&(z.viewport=J),_.toneMapping=O}function ci(w,U,k){let z=U.isScene===!0?U.overrideMaterial:null;for(let D=0,$=w.length;D<$;D++){let R=w[D],L=R.object,O=R.geometry,J=z===null?R.material:z,rt=R.group;L.layers.test(k.layers)&&Qr(L,U,k,O,J,rt)}}function Qr(w,U,k,z,D,$){w.onBeforeRender(_,U,k,z,D,$),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),D.onBeforeRender(_,U,k,z,w,$),D.transparent===!0&&D.side===Xe&&D.forceSinglePass===!1?(D.side=Ye,D.needsUpdate=!0,_.renderBufferDirect(k,U,z,D,w,$),D.side=dn,D.needsUpdate=!0,_.renderBufferDirect(k,U,z,D,w,$),D.side=Xe):_.renderBufferDirect(k,U,z,D,w,$),w.onAfterRender(_,U,k,z,D,$)}function Ci(w,U,k){U.isScene!==!0&&(U=$t);let z=Lt.get(w),D=m.state.lights,$=m.state.shadowsArray,R=D.state.version,L=St.getParameters(w,D.state,$,U,k),O=St.getProgramCacheKey(L),J=z.programs;z.environment=w.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,J===void 0&&(w.addEventListener("dispose",qt),J=new Map,z.programs=J);let rt=J.get(O);if(rt!==void 0){if(z.currentProgram===rt&&z.lightsStateVersion===R)return rr(w,L),rt}else L.uniforms=St.getUniforms(w),w.onBeforeCompile(L,_),rt=St.acquireProgram(L,O),J.set(O,rt),z.uniforms=L.uniforms;let ot=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ot.clippingPlanes=st.uniform),rr(w,L),z.needsLights=Ii(w),z.lightsStateVersion=R,z.needsLights&&(ot.ambientLightColor.value=D.state.ambient,ot.lightProbe.value=D.state.probe,ot.directionalLights.value=D.state.directional,ot.directionalLightShadows.value=D.state.directionalShadow,ot.spotLights.value=D.state.spot,ot.spotLightShadows.value=D.state.spotShadow,ot.rectAreaLights.value=D.state.rectArea,ot.ltc_1.value=D.state.rectAreaLTC1,ot.ltc_2.value=D.state.rectAreaLTC2,ot.pointLights.value=D.state.point,ot.pointLightShadows.value=D.state.pointShadow,ot.hemisphereLights.value=D.state.hemi,ot.directionalShadowMap.value=D.state.directionalShadowMap,ot.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ot.spotShadowMap.value=D.state.spotShadowMap,ot.spotLightMatrix.value=D.state.spotLightMatrix,ot.spotLightMap.value=D.state.spotLightMap,ot.pointShadowMap.value=D.state.pointShadowMap,ot.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=rt,z.uniformsList=null,rt}function Pi(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=As.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function rr(w,U){let k=Lt.get(w);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function to(w,U,k,z,D){U.isScene!==!0&&(U=$t),A.resetTextureUnits();let $=U.fog,R=z.isMeshStandardMaterial?U.environment:null,L=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Fe,O=(z.isMeshStandardMaterial?B:b).get(z.envMap||R),J=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,rt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ot=!!k.morphAttributes.position,Et=!!k.morphAttributes.normal,Pt=!!k.morphAttributes.color,Ot=yi;z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ot=_.toneMapping);let de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ct=de!==void 0?de.length:0,ht=Lt.get(z),ee=m.state.lights;if(K===!0&&(it===!0||w!==Z)){let sn=w===Z&&z.id===F;st.setState(z,w,sn)}let Yt=!1;z.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==ee.state.version||ht.outputColorSpace!==L||D.isBatchedMesh&&ht.batching===!1||!D.isBatchedMesh&&ht.batching===!0||D.isBatchedMesh&&ht.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&ht.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&ht.instancing===!1||!D.isInstancedMesh&&ht.instancing===!0||D.isSkinnedMesh&&ht.skinning===!1||!D.isSkinnedMesh&&ht.skinning===!0||D.isInstancedMesh&&ht.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ht.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ht.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ht.instancingMorph===!1&&D.morphTexture!==null||ht.envMap!==O||z.fog===!0&&ht.fog!==$||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==st.numPlanes||ht.numIntersection!==st.numIntersection)||ht.vertexAlphas!==J||ht.vertexTangents!==rt||ht.morphTargets!==ot||ht.morphNormals!==Et||ht.morphColors!==Pt||ht.toneMapping!==Ot||ht.morphTargetsCount!==Ct)&&(Yt=!0):(Yt=!0,ht.__version=z.version);let Se=ht.currentProgram;Yt===!0&&(Se=Ci(z,U,D));let _e=!1,ne=!1,Ze=!1,me=Se.getUniforms(),Je=ht.uniforms;if(At.useProgram(Se.program)&&(_e=!0,ne=!0,Ze=!0),z.id!==F&&(F=z.id,ne=!0),_e||Z!==w){Zt.reverseDepthBuffer?(wt.copy(w.projectionMatrix),up(wt),fp(wt),me.setValue(P,"projectionMatrix",wt)):me.setValue(P,"projectionMatrix",w.projectionMatrix),me.setValue(P,"viewMatrix",w.matrixWorldInverse);let sn=me.map.cameraPosition;sn!==void 0&&sn.setValue(P,Ut.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&me.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,ne=!0,Ze=!0)}if(D.isSkinnedMesh){me.setOptional(P,D,"bindMatrix"),me.setOptional(P,D,"bindMatrixInverse");let sn=D.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),me.setValue(P,"boneTexture",sn.boneTexture,A))}D.isBatchedMesh&&(me.setOptional(P,D,"batchingTexture"),me.setValue(P,"batchingTexture",D._matricesTexture,A),me.setOptional(P,D,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",D._indirectTexture,A),me.setOptional(P,D,"batchingColorTexture"),D._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",D._colorsTexture,A));let je=k.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Nt.update(D,k,Se),(ne||ht.receiveShadow!==D.receiveShadow)&&(ht.receiveShadow=D.receiveShadow,me.setValue(P,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Je.envMap.value=O,Je.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Je.envMapIntensity.value=U.environmentIntensity),ne&&(me.setValue(P,"toneMappingExposure",_.toneMappingExposure),ht.needsLights&&eo(Je,Ze),$&&z.fog===!0&&lt.refreshFogUniforms(Je,$),lt.refreshMaterialUniforms(Je,z,nt,G,m.state.transmissionRenderTarget[w.id]),As.upload(P,Pi(ht),Je,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(As.upload(P,Pi(ht),Je,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&me.setValue(P,"center",D.center),me.setValue(P,"modelViewMatrix",D.modelViewMatrix),me.setValue(P,"normalMatrix",D.normalMatrix),me.setValue(P,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let sn=z.uniformsGroups;for(let Ra=0,rd=sn.length;Ra<rd;Ra++){let Dh=sn[Ra];I.update(Dh,Se),I.bind(Dh,Se)}}return Se}function eo(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ii(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,U,k){Lt.get(w.texture).__webglTexture=U,Lt.get(w.depthTexture).__webglTexture=k;let z=Lt.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let k=Lt.get(w);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,k=0){T=w,C=U,E=k;let z=!0,D=null,$=!1,R=!1;if(w){let O=Lt.get(w);if(O.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(O.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(O.__hasExternalTextures)A.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(O.__boundDepthTexture!==ot){if(ot!==null&&Lt.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let J=w.texture;(J.isData3DTexture||J.isDataArrayTexture||J.isCompressedArrayTexture)&&(R=!0);let rt=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(rt[U])?D=rt[U][k]:D=rt[U],$=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?D=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(rt)?D=rt[k]:D=rt,v.copy(w.viewport),S.copy(w.scissor),X=w.scissorTest}else v.copy(yt).multiplyScalar(nt).floor(),S.copy(bt).multiplyScalar(nt).floor(),X=se;if(At.bindFramebuffer(P.FRAMEBUFFER,D)&&z&&At.drawBuffers(w,D),At.viewport(v),At.scissor(S),At.setScissorTest(X),$){let O=Lt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,O.__webglTexture,k)}else if(R){let O=Lt.get(w.texture),J=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,O.__webglTexture,k||0,J)}F=-1},this.readRenderTargetPixels=function(w,U,k,z,D,$,R){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&R!==void 0&&(L=L[R]),L){At.bindFramebuffer(P.FRAMEBUFFER,L);try{let O=w.texture,J=O.format,rt=O.type;if(!Zt.textureFormatReadable(J)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-z&&k>=0&&k<=w.height-D&&P.readPixels(U,k,z,D,kt.convert(J),kt.convert(rt),$)}finally{let O=T!==null?Lt.get(T).__webglFramebuffer:null;At.bindFramebuffer(P.FRAMEBUFFER,O)}}},this.readRenderTargetPixelsAsync=async function(w,U,k,z,D,$,R){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&R!==void 0&&(L=L[R]),L){let O=w.texture,J=O.format,rt=O.type;if(!Zt.textureFormatReadable(J))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-z&&k>=0&&k<=w.height-D){At.bindFramebuffer(P.FRAMEBUFFER,L);let ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.bufferData(P.PIXEL_PACK_BUFFER,$.byteLength,P.STREAM_READ),P.readPixels(U,k,z,D,kt.convert(J),kt.convert(rt),0);let Et=T!==null?Lt.get(T).__webglFramebuffer:null;At.bindFramebuffer(P.FRAMEBUFFER,Et);let Pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hp(P,Pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,$),P.deleteBuffer(ot),P.deleteSync(Pt),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,k=0){w.isTexture!==!0&&(Fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let z=Math.pow(2,-k),D=Math.floor(w.image.width*z),$=Math.floor(w.image.height*z),R=U!==null?U.x:0,L=U!==null?U.y:0;A.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,R,L,D,$),At.unbindTexture()},this.copyTextureToTexture=function(w,U,k=null,z=null,D=0){w.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],U=arguments[2],D=arguments[3]||0,k=null);let $,R,L,O,J,rt;k!==null?($=k.max.x-k.min.x,R=k.max.y-k.min.y,L=k.min.x,O=k.min.y):($=w.image.width,R=w.image.height,L=0,O=0),z!==null?(J=z.x,rt=z.y):(J=0,rt=0);let ot=kt.convert(U.format),Et=kt.convert(U.type);A.setTexture2D(U,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Pt=P.getParameter(P.UNPACK_ROW_LENGTH),Ot=P.getParameter(P.UNPACK_IMAGE_HEIGHT),de=P.getParameter(P.UNPACK_SKIP_PIXELS),Ct=P.getParameter(P.UNPACK_SKIP_ROWS),ht=P.getParameter(P.UNPACK_SKIP_IMAGES),ee=w.isCompressedTexture?w.mipmaps[D]:w.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,ee.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ee.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,L),P.pixelStorei(P.UNPACK_SKIP_ROWS,O),w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,D,J,rt,$,R,ot,Et,ee.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,D,J,rt,ee.width,ee.height,ot,ee.data):P.texSubImage2D(P.TEXTURE_2D,D,J,rt,$,R,ot,Et,ee),P.pixelStorei(P.UNPACK_ROW_LENGTH,Pt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot),P.pixelStorei(P.UNPACK_SKIP_PIXELS,de),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ct),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ht),D===0&&U.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(w,U,k=null,z=null,D=0){w.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,w=arguments[2],U=arguments[3],D=arguments[4]||0);let $,R,L,O,J,rt,ot,Et,Pt,Ot=w.isCompressedTexture?w.mipmaps[D]:w.image;k!==null?($=k.max.x-k.min.x,R=k.max.y-k.min.y,L=k.max.z-k.min.z,O=k.min.x,J=k.min.y,rt=k.min.z):($=Ot.width,R=Ot.height,L=Ot.depth,O=0,J=0,rt=0),z!==null?(ot=z.x,Et=z.y,Pt=z.z):(ot=0,Et=0,Pt=0);let de=kt.convert(U.format),Ct=kt.convert(U.type),ht;if(U.isData3DTexture)A.setTexture3D(U,0),ht=P.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)A.setTexture2DArray(U,0),ht=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let ee=P.getParameter(P.UNPACK_ROW_LENGTH),Yt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Se=P.getParameter(P.UNPACK_SKIP_PIXELS),_e=P.getParameter(P.UNPACK_SKIP_ROWS),ne=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,O),P.pixelStorei(P.UNPACK_SKIP_ROWS,J),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rt),w.isDataTexture||w.isData3DTexture?P.texSubImage3D(ht,D,ot,Et,Pt,$,R,L,de,Ct,Ot.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(ht,D,ot,Et,Pt,$,R,L,de,Ot.data):P.texSubImage3D(ht,D,ot,Et,Pt,$,R,L,de,Ct,Ot),P.pixelStorei(P.UNPACK_ROW_LENGTH,ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Se),P.pixelStorei(P.UNPACK_SKIP_ROWS,_e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ne),D===0&&U.generateMipmaps&&P.generateMipmap(ht),At.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){C=0,E=0,T=null,At.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Oc?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===fa?"display-p3":"srgb"}};var Zo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tr=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new N,Cr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Gu=new N,Wu=new Jt,Xu=new Jt,a_=new N,qu=new Bt,So=new N,ll=new en,Yu=new Bt,cl=new Wi,Jo=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),t.ray.intersectsSphere(ll)!==!1&&(Yu.copy(i).invert(),cl.copy(t.ray).applyMatrix4(Yu),!(this.boundingBox!==null&&cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,cl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Wu.fromBufferAttribute(i.attributes.skinIndex,t),Xu.fromBufferAttribute(i.attributes.skinWeight,t),Gu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Xu.getComponent(r);if(o!==0){let a=Wu.getComponent(r);qu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(a_.copy(Gu).applyMatrix4(qu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Pr=class extends be{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends De{constructor(t=null,e=1,n=1,i,r,o,a,l,c=qe,h=qe,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ku=new Bt,l_=new Bt,jo=class s{constructor(t=[],e=[]){this.uuid=Pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:l_;Ku.multiplyMatrices(a,e[r]),Ku.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mi(e,t,t,tn,fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pr),this.bones.push(o),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},qi=class extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new Bt,Zu=new Bt,Ao=[],Ju=new vn,c_=new Bt,ur=new ue,fr=new en,ni=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,c_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Ju.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),fr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ys),Zu.multiplyMatrices(n,ys),ur.matrixWorld=Zu,ur.raycast(t,Ao);for(let o=0,a=Ao.length;o<a;o++){let l=Ao[o];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(i*this.count),i,this.count,Lc,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ir=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new N,Qo=new N,ju=new Bt,dr=new Wi,Eo=new en,hl=new N,$u=new N,Bs=class extends be{constructor(t=new ge,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)$o.fromBufferAttribute(e,i-1),Qo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Qo);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;ju.copy(i).invert(),dr.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),_=To(this,t,dr,l,p,M);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=To(this,t,dr,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=To(this,t,dr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=To(this,t,dr,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function To(s,t,e,n,i,r){let o=s.geometry.attributes.position;if($o.fromBufferAttribute(o,i),Qo.fromBufferAttribute(o,r),e.distanceSqToSegment($o,Qo,hl,$u)>n)return;hl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(hl);if(!(l<t.near||l>t.far))return{distance:l,point:$u.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Qu=new N,tf=new N,ta=class extends Bs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Qu.fromBufferAttribute(e,i),tf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qu.distanceTo(tf);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends Bs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new Bt,fc=new Wi,Ro=new en,Co=new N,Yi=class extends be{constructor(t=new ge,e=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(i),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;ef.copy(i).invert(),fc.copy(t.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Co.fromBufferAttribute(u,m),nf(Co,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Co.fromBufferAttribute(u,g),nf(Co,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(s,t,e,n,i,r,o){let a=fc.distanceSqToPoint(s);if(a<e){let l=new N;fc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ks=class extends De{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zs=class s extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var na=class s extends ge{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new N,g=new Kt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,_=M,y=M+n+1,C=M+n+2,E=M+1;a.push(_,y,E),a.push(y,C,E)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ia=class s extends ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+y,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let _=h[p][M+1],y=h[p][M],C=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&d.push(_,y,E),(p!==n-1||l<Math.PI)&&d.push(y,C,E)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nn=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wf,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Po(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function h_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function u_(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function sf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Uf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var bi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends bi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case Qh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*n-e;break;case Qh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+M*o[c+C]+_*o[l+C]+y*o[u+C];return r}},pc=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},mc=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case Ns:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&h_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ns;var wi=class extends bn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ls;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends bn{};sa.prototype.ValueTypeName="color";var ii=class extends bn{};ii.prototype.ValueTypeName="number";var gc=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},si=class extends bn{InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};si.prototype.ValueTypeName="quaternion";si.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends bn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Ls;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends bn{};ri.prototype.ValueTypeName="vector";var ra=class{constructor(t="",e=-1,n=[],i=Od){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Pn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(d_(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=u_(l);l=sf(l,1,h),c=sf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ii(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Uf(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new ii(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(ri,d+".position",f,"pos",i),n(si,d+".quaternion",f,"rot",i),n(ri,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function f_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ii;case"vector":case"vector2":case"vector3":case"vector4":return ri;case"color":return sa;case"quaternion":return si;case"bool":case"boolean":return wi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function d_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=f_(s.type);if(s.times===void 0){let e=[],n=[];Uf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var xi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},xc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},p_=new xc,oi=class{constructor(t){this.manager=t!==void 0?t:p_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},_c=class extends Error{constructor(t,e){super(t),this.response=e}},Nr=class extends oi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=xi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Zn[t]!==void 0){Zn[t].push({onLoad:e,onProgress:n,onError:i});return}Zn[t]=[],Zn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){let F=h[E];F.onProgress&&F.onProgress(C)}p.enqueue(y),M()}},_=>{p.error(_)})}}});return new Response(m)}else throw new _c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{xi.add(t,c);let h=Zn[t];delete Zn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Zn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Zn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var yc=class extends oi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=xi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=br("img");function l(){h(),xi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var oa=class extends oi{constructor(t){super(t)}load(t,e,n,i){let r=new De,o=new yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Hs=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ul=new Bt,rf=new N,of=new N,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(of),e.updateMatrixWorld(),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=class extends Ur{constructor(){super(new Te(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Us*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},la=class extends Hs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},af=new Bt,pr=new N,fl=new N,Mc=class extends Ur{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(pr),fl.copy(n.position),fl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fl),n.updateMatrixWorld(),i.makeTranslation(-pr.x,-pr.y,-pr.z),af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af)}},Vs=class extends Hs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bc=class extends Ur{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ai=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var ca=class extends oi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=xi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return xi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),xi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});xi.add(t,l),r.manager.itemStart(t)}};var zc="\\[\\]\\.:\\/",m_=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",g_="[^"+zc.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",Hc),__=/(WCOD+)?/.source.replace("WCOD",g_),y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),v_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),M_=new RegExp("^"+x_+__+y_+v_+"$"),b_=["material","materials","bones","map"],wc=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m_,"")}static parseTrackName(t){let e=M_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);b_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=wc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var lf=new Bt,Ws=class{constructor(t,e,n=0,i=1/0){this.ray=new Wi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,n=[]){return Sc(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Sc(t[i],this,n,e);return n.sort(cf),n}};function cf(s,t){return s.distance-t.distance}function Sc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Sc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);var Mt={title:"Moon Jar Potter",sub:"Throw it, glaze it, fire it in a mountain kiln",loading:"Wiping down the wheel",failed:"The game could not open. Please reload the page.",start:"Touch the clay",go:"Keep throwing",today:"Today's order",freeB:"Make anything",dexB:"Kiln notebook",shopB:"Studio shop",shelfB:"Past orders",coin:"{n} coins",rankL:"{r}",ranks:["Clay Kneader","Wheel Apprentice","Bowl Maker","Kiln Keeper","Gallery Potter","Moon Jar Master"],places:["Mountain studio","Market stall","Gallery"],begin:"Start throwing",back:"Back",next:"Next order",retry:"Make it again",home:"Title",resume:"Resume",close:"Close",pause:"Pause",pauseL:"Paused",quit:"Back to title",reset:"Start over",resetQ:"Erase everything and start from the first order?",yes:"Erase it",no:"Keep it",btn:{water:"Add water",again:"New clay",done:"Done",log:"Add wood",damper:"Close vent",pour:"Pour",dip:"Dip",mk_line:"Line",mk_comb:"Comb",mk_white:"Slip",mk_flower:"Flower",mk_leaf:"Leaf",mk_hole:"Hole",mk_crane:"Crane"},phase:{Throw:"Throw",Wire:"Cut off",Trim:"Trim",Carve:"Decorate",Attach:"Attach",Join:"Join",Dip:"Glaze",Pour:"Glaze",Kiln:"Fire",Mend:"Mend",Reveal:"Unload"},thin:"Wall",thick:"Coat",cover:"Covered",hint:{pair:["One more! Match it to the first","One more! Match it to the first"],center:["Hold the clay to steady it","Hold Space to centre the clay"],open:["Press and hold the clay","Hold Space to open the clay"],pull:["Hold the wall and drag upward","Hold ↑ to raise the wall · ← → to narrow or widen"],water:["Dry clay drags. Add water","Press E for water when it drags · ↑ to raise"],free:["Press to open, then shape it your way","Space opens · arrows shape · Enter when done"],wire:["Swipe sideways to cut it off the wheel","Press Space to cut it off"],trim:["Shave the thick base up and down","Space shaves · ↑ ↓ to move"],band:["Hold the tool at the dotted line","Hold Space · ↑ ↓ to line it up"],wave:["Follow the wave up and down","Follow the wave with ↑ ↓"],dots:["Tap each circle to stamp it","Space when a circle faces you"],carve:["Pick a tool and carve freely","Space carves · Enter when done"],spout:["Drag the spout into place","Move the spout with the arrows"],handle:["Now the handle","Move the handle with the arrows"],join:["Lower it as it swings to the middle","Press ↓ as it swings to the middle"],seam:["Rub the seam away","Hold Space to rub the seam away"],dip:["Drag down to dip, let go when the coat is right","Hold ↓ to dip, let go when the coat is right"],dip2:["Second glaze: dip only the lip","Second glaze: a short ↓ for the lip"],pour:["Pour the glaze near the top","Space pours · Enter when covered"],kiln:["Add wood to stay on the yellow band","Space adds wood. Stay on the band"],reduce:["On the red stretch, hold Close vent","Space adds wood · hold Shift on the red"],mend:["Trace the crack with gold","Hold Space to trace the crack"],reveal:["Drag to turn it around","Turn it with ← →"]},toast:{wob:"The wall is thin and swaying. Slow, near the base!",fall:["Splat!","Clay always gets a second try","Back to a lump","Nearly noodles"],dry:"The clay is dry. Water!",thin:"Too thin a coat. Dip a bit longer",miss:"No circle in front yet",net:"The kiln did not load. Trying again",money:"Not quite enough coins"},jobs:{cup:["Teacup","Pinebrook Tea Farm","The new tea is in and we're out of cups. Something that fits the hand.","The tea looks right at home in it."],soup:["Soup bowl","Dobbin's Soup House","People lift the whole bowl and drink. Two roomy ones, please.","Not a drop left in it."],planter:["Leaf planter","First Sprout Florist","One seedling left and nowhere to plant it.","It perked up the moment it went in!"],bottle:["Long-neck bottle","Moonhill Brewery","Narrow neck, round belly. Two of them, a matching pair.","Pop! That is the sound."],plate:["Marbled plate","Skillet's Pancakes","A plate made of two clays at once. Two the same, please.","Everyone eats faster to see the pattern."],lantern:["Pierced lantern","Night Market Club","We want one that scatters flowers over the table when lit.","The whole alley lit up."],teapot:["Galaxy teapot","Cloudstep Teahouse","All I ask is a spout that does not dribble.","Not one drip."],jar:["Wave storage jar","Bonnie of the Jar Yard","It is for soybean paste. Big enough for our youngest to fit in.","He is already in there. Out you come!"],vase:["Crane vase","Gallery prep room","Broad shoulders, slim waist. It goes in the first spot.","One branch, and the room feels full."],twin:["Two-glaze vase","Riverbend Dyer","I want to see the place where red meets white.","Only fire paints like that."],mend:["Broken bowl","Parcel with no name","I dropped it. I cannot throw it out. Could you mend it with gold?","I use it more than before it broke."],moon:["Moon jar","Last page of the notebook","Join two large bowls, rim to rim. The next line is blank.","Two moons tonight."],daily:["Today's order","Note in the mailbox","An order for today only. Please follow the sample.","Tomorrow brings a different one."],free:["My own pot","Me","No sample this time. Shape it however you like.","It is up on the shelf."]},score:{shape:"Shape",carve:"Finish",glaze:"Glaze",kiln:"Fire"},stars:"{n} stars",newDex:"New in the notebook: {n}",pay:"Earned",want:"Glaze: {g}",note:{4:`First page of your teacher's notebook: "Put your pots out at the market."`,8:"Tucked between the pages is the gallery's card.",11:"The last page has a drawing of the moon and no instructions.",12:"You drew your own jar on the page that was blank."},rank:"You are now a {r}",dexT:"Kiln notebook",dexS:"{n} / 14",unknown:"Not found yet",dexNote:"Each order you finish fills in more of the page.",dex:{clear:["Clear glaze","The clay shows right through"],milk:["Milk glaze","The clay peeks out at the lip"],ash:["Ash glaze","Melted wood ash runs down the side"],celadon:["Jade glaze","It pools and deepens in the hollows"],amber:["Amber glaze","Thick coats turn to honey"],cobalt:["Cobalt glaze","As deep as the night sky"],copper:["Copper red","Only turns red with the vent closed"],moss:["Moss glaze","Brown drifts through the green"],dusk:["Sunset glaze","The sun goes down toward the foot"],galaxy:["Galaxy glaze","Every drip becomes a trail of stars"],twice:["Double glaze","Two glazes meet and make a third colour"],flare:["High-fire runs","Fire above the band and the glaze runs"],speck:["Low-fire bloom","Fire below the band and it turns misty"],seam:["Gold seam","The break becomes the pattern"]},shopT:"Studio shop",shopTools:"Tools",shopDeco:"Decor",have:"Owned",ups:{sponge:["Sea sponge","Clay stays wet longer"],wheel1:["Stone wheel head","Less wobble"],rib:["Pearwood rib","Smoother walls"],tongs:["Long glaze tongs","Easier to judge the coat"],kiln:["New kiln bricks","A wider heat band"],wheel2:["Steel-shaft wheel","Hardly any wobble"],deco0:["Patchwork curtain","For the window"],deco1:["Windowsill plants","A little green"],deco2:["Paper lantern","Hangs from the ceiling"],deco3:["Cat cushion","Someone comes to nap"]},bodies:["Yellow clay","Grey clay","Red clay","Marbled clay","White clay"],bodyT:"Choose a clay",doneAll:"Every order is done",best:"Best score {n}",saved:"Saves by itself"};function Vc(s,t){if(t===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Fr||t===ua){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Fr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var ma=class extends oi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Zc(e)}),this.register(function(e){return new Jc(e)}),this.register(function(e){return new rh(e)}),this.register(function(e){return new oh(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new Kc(e)}),this.register(function(e){return new nh(e)}),this.register(function(e){return new jc(e)}),this.register(function(e){return new sh(e)}),this.register(function(e){return new ih(e)}),this.register(function(e){return new qc(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new ch(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ai.extractUrlBase(t);o=Ai.resolveURL(c,this.path)}else o=Ai.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Nr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===kf){try{o[jt.KHR_BINARY_GLTF]=new hh(t)}catch(u){i&&i(u);return}r=JSON.parse(o[jt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case jt.KHR_MATERIALS_UNLIT:o[u]=new Yc;break;case jt.KHR_DRACO_MESH_COMPRESSION:o[u]=new uh(r,this.dracoLoader);break;case jt.KHR_TEXTURE_TRANSFORM:o[u]=new fh;break;case jt.KHR_MESH_QUANTIZATION:o[u]=new dh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function w_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qc=class{constructor(t){this.parser=t,this.name=jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new It(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Fe);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vs(h),c.distance=u;break;case"spot":c=new la(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Yc=class{constructor(){this.name=jt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(t,e,n){let i=[];t.color=new It(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Fe),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ge))}return Promise.all(i)}},Kc=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Zc=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Kt(a,a)}return Promise.all(r)}},Jc=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},jc=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},$c=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new It(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Fe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ge)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qc=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},th=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new It().setRGB(a[0],a[1],a[2],Fe),Promise.all(r)}},eh=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nh=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new It().setRGB(a[0],a[1],a[2],Fe),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ge)),Promise.all(r)}},ih=class{constructor(t){this.parser=t,this.name=jt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},sh=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rh=class{constructor(t){this.parser=t,this.name=jt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},oh=class{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},ah=class{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},lh=class{constructor(t){this.name=jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},ch=class{constructor(t){this.name=jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Bt,m=new N,p=new on,M=new N(1,1,1),_=new ni(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(m,p,M));for(let y in l)if(y==="_COLOR_0"){let C=l[y];_.instanceColor=new qi(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);be.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},kf="glTF",Or=12,Df={JSON:1313821514,BIN:5130562},hh=class{constructor(t){this.name=jt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Or),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==kf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Or,r=new DataView(t,Or),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Df.JSON){let c=new Uint8Array(t,Or+o,a);this.content=n.decode(c)}else if(l===Df.BIN){let c=Or+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=mh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=mh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=qs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,Fe,f)})})}},fh=class{constructor(){this.name=jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},dh=class{constructor(){this.name=jt.KHR_MESH_QUANTIZATION}},ga=class extends bi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,m=-2*d+3*f,p=d-f,M=1-m,_=p-f+u;for(let y=0;y!==a;y++){let C=o[x+y+a],E=o[x+y+l]*h,T=o[g+y+a],F=o[g+y]*h;r[y]=M*C+_*E+m*T+p*F}return r}},S_=new on,ph=class extends ga{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return S_.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ff={9728:qe,9729:Be,9984:Rc,9985:gr,9986:vs,9987:yn},Of={33071:$n,33648:vr,10497:In},Gc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},A_={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Ls},Wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function E_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),s.DefaultMaterial}function Ki(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ai(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function T_(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function R_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function C_(s){let t,e=s.extensions&&s.extensions[jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xc(e.attributes):t=s.indices+":"+Xc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Xc(s.targets[n]);return t}function Xc(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function gh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var I_=new Bt,xh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new w_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new oa(this.options.manager):this.textureLoader=new ca(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ki(r,a,i),ai(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[jt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ai.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Gc[i.type],a=qs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ie(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Gc[i.type],c=qs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=e.cache.get(M);_||(x=new c(a,p*d,i.count*d/h),_=new Rr(x,d/h),e.cache.add(M,_)),m=new Cr(_,l,f%d/h,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new ie(x,l,g);if(i.sparse!==void 0){let p=Gc.SCALAR,M=qs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,C=new M(o[1],_,i.sparse.count*p),E=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new ie(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,F=C.length;T<F;T++){let Z=C[T];if(m.setX(Z,E[T*l]),l>=2&&m.setY(Z,E[T*l+1]),l>=3&&m.setZ(Z,E[T*l+2]),l>=4&&m.setW(Z,E[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ff[f.magFilter]||Be,h.minFilter=Ff[f.minFilter]||yn,h.wrapS=Of[f.wrapS]||In,h.wrapT=Of[f.wrapT]||In,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let m=new De(x);m.needsUpdate=!0,f(m)}),e.load(Ai.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ai(u,o),u.userData.mimeType=o.mimeType||P_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[jt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[jt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[jt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Lr,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ir,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return nn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[jt.KHR_MATERIALS_UNLIT]){let u=i[jt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new It(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Fe),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ge)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Xe);let h=r.alphaMode||Wc.OPAQUE;if(h===Wc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Kt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==an&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){let u=r.emissiveFactor;a.emissive=new It().setRGB(u[0],u[1],u[2],Fe)}return r.emissiveTexture!==void 0&&o!==an&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ge)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ai(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ki(i,u,r),u})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Bf(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=C_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[jt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Bf(new ge,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?E_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,M=c[d];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Jo(x,M):new ue(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===wn.TRIANGLE_STRIP?p.geometry=Vc(p.geometry,ua):m.mode===wn.TRIANGLE_FAN&&(p.geometry=Vc(p.geometry,Fr));else if(m.mode===wn.LINES)p=new ta(x,M);else if(m.mode===wn.LINE_STRIP)p=new Bs(x,M);else if(m.mode===wn.LINE_LOOP)p=new ea(x,M);else if(m.mode===wn.POINTS)p=new Yi(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&R_(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ai(p,r),m.extensions&&Ki(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Ki(i,u[0],r),u[0];let f=new Re;r.extensions&&Ki(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Te(Af.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Fs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ai(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Bt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new jo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let M=0,_=f.length;M<_;M++){let y=f[M],C=d[M],E=g[M],T=x[M],F=m[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let Z=n._createAnimationTracks(y,C,E,T,F);if(Z)for(let v=0;v<Z.length;v++)p.push(Z[v])}return new ra(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,I_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Pr:c.length>1?h=new Re:c.length===1?h=c[0]:h=new be,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ai(h,r),r.extensions&&Ki(n,h,r),r.matrix!==void 0){let u=new Bt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new Re;n.name&&(r.name=i.createUniqueName(n.name)),ai(r,n),n.extensions&&Ki(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof pn||f instanceof De)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];Ei[r.path]===Ei.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ei[r.path]){case Ei.weights:c=ii;break;case Ei.rotation:c=si;break;case Ei.position:case Ei.scale:c=ri;break;default:switch(n.itemSize){case 1:c=ii;break;case 2:case 3:default:c=ri;break}break}let h=i.interpolation!==void 0?A_[i.interpolation]:Ns,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ei[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=gh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof si?ph:ga;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function L_(s,t,e){let n=t.attributes,i=new vn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=gh(qs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=gh(qs[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new en;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Bf(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=mh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ae.workingColorSpace!==Fe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),ai(s,t),L_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?T_(s,t.targets,e):s})}var xa={cup:{pts:[[0,.4],[.12,.42],[.5,.52],[1.02,.57]],wall:.1},bowl:{pts:[[0,.5],[.1,.5],[.3,.82],[.62,1.05],[.95,1.16]],wall:.12},planter:{pts:[[0,.62],[.4,.7],[1.1,.85],[1.3,.98],[1.45,1]],wall:.13},bottle:{pts:[[0,.62],[.35,.9],[.8,1],[1.25,.72],[1.65,.34],[2,.3],[2.25,.42]],wall:.12},plate:{pts:[[0,.95],[.1,1],[.24,1.45],[.42,1.85]],wall:.2},lantern:{pts:[[0,.72],[.3,.98],[.85,1.14],[1.4,.98],[1.75,.62],[1.9,.6]],wall:.12},teapot:{pts:[[0,.64],[.25,.92],[.6,1.08],[.95,.92],[1.14,.58],[1.24,.56]],wall:.11},jar:{pts:[[0,.98],[.6,1.3],[1.5,1.68],[2.3,1.56],[2.8,1.2],[3.05,1.28]],wall:.19},vase:{pts:[[0,.66],[.6,.66],[1.4,.92],[2.15,1.18],[2.6,.86],[2.78,.4],[2.95,.46]],wall:.13},twin:{pts:[[0,.7],[.4,1],[.85,1.06],[1.3,.7],[1.55,.6],[1.95,.8],[2.2,.98]],wall:.12},wide:{pts:[[0,.46],[.12,.46],[.3,.86],[.55,1.2],[.8,1.38]],wall:.12},half:{pts:[[0,.84],[.35,1.28],[.85,1.66],[1.3,1.82],[1.55,1.85]],wall:.16}};var fe=Math.PI,ft=(s,t,e)=>s<t?t:s>e?e:s,Tt=(s,t,e)=>s+(t-s)*e,Gt=(s,t,e)=>{let n=ft((e-s)/(t-s),0,1);return n*n*(3-2*n)};function _h(s){let t=s.length,e=s[t-1][0],n=new Float32Array(t);for(let r=0;r<t;r++){let o=s[Math.max(0,r-1)],a=s[Math.min(t-1,r+1)];n[r]=(a[1]-o[1])/(a[0]-o[0])}let i=r=>{r=ft(r,0,e);let o=0;for(;o<t-2&&r>s[o+1][0];)o++;let[a,l]=s[o],[c,h]=s[o+1],u=c-a,f=(r-a)/u,d=f*f,g=d*f;return(2*g-3*d+1)*l+(g-2*d+f)*u*n[o]+(3*d-2*g)*h+(g-d)*u*n[o+1]};i.h=e,i.max=0;for(let r=0;r<=40;r++)i.max=Math.max(i.max,i(e*r/40));return i}var Br=class{constructor(){this.R=new Float32Array(65),this.Y=new Float32Array(65),this.m=new Float32Array(64),this.r=new Float32Array(65),this.t=new Float32Array(65),this.w=new Float32Array(65),this.a=new Float32Array(65),this.b=new Float32Array(65),this.c=new Float32Array(65),this.d0=new Float32Array(64),this.d1=new Float32Array(64),this.R0=new Float32Array(65),this.R1=new Float32Array(65),this.old=null}get H(){return this.Y[64]}lump(t,e=.15,n=1.3){let i=0,r=t.h;for(let u=0;u<80;u++){let f=t(r*(u+.5)/80),d=Math.max(0,f-e);i+=fe*(f*f-d*d)*r/80}i*=n,this.wall=e,this.T=t,this.size=Math.max(.55,Math.min(1.5,Math.sqrt(t.max*r)*.75)),this.m.fill(i/64);let o=ft(Tt(t(r*.15),t(r*.6),.5),t(0)*.95,t(0)*1.6),a=Math.max(t(0)*1.05,Math.cbrt(i/2.4)),l=Math.min(o*.62,e*2.5),c=i/(fe*(o*o-(o-l)**2));for(let u=0;u<=64;u++){let f=u/64;this.R0[u]=a*Math.pow(Math.max(5e-4,1-f**3.2),.42)*(1-.05*(1-f))+.06,this.R1[u]=o*(.97+.1*Math.sin(f*2.6))}for(let u=0;u<64;u++){let f=(this.R0[u]+this.R0[u+1])/2;this.d0[u]=this.m[u]/(fe*f*f),this.d1[u]=c/64}let h=0;for(let u=0;u<64;u++)this.d0[u]=Math.min(this.d0[u],i/64/(fe*a*a)*4),h+=this.d0[u];return this.o=0,this.wet=1,this.wob=0,this.spin=0,this.open(0),this.old=null,this}open(t){let e=this.o=Math.min(1,this.o+t),n=e*e*(3-2*e);this.Y[0]=0;for(let i=0;i<=64;i++)this.R[i]=Tt(this.R0[i],this.R1[i],n)*(1+.1*Math.sin(e*fe)),i<64&&(this.Y[i+1]=this.Y[i]+Tt(this.d0[i],this.d1[i],n));return this.solve(),e}solve(){let{R:t,Y:e,m:n,t:i,r}=this;if(this.o>=1)for(let o=63;o>0;o--){let a=(t[o]+t[o+1])/2,l=fe*a*a*Math.max(1e-5,e[o+1]-e[o])*.78;n[o]>l&&(n[o-1]+=n[o]-l,n[o]=l)}for(let o=0;o<64;o++){let a=(t[o]+t[o+1])/2,l=e[o+1]-e[o],c=n[o]/(fe*a*a);this.a[o]=l<c?c:l}for(let o=0;o<64;o++){e[o+1]=e[o]+this.a[o];let a=(t[o]+t[o+1])/2;this.b[o]=a-Math.sqrt(Math.max(0,a*a-n[o]/(fe*this.a[o])))}for(let o=0;o<=64;o++)i[o]=o===0?this.b[0]:o===64?this.b[63]:(this.b[o-1]+this.b[o])/2,r[o]=Math.max(0,t[o]-i[o])}idx(t){let e=this.Y,n=0,i=64;for(;i-n>1;){let r=n+i>>1;e[r]>t?i=r:n=r}return n}at(t,e){e=ft(e,0,this.H);let n=this.idx(e),i=this.Y[n+1]-this.Y[n];return Tt(t[n],t[n+1],i>1e-6?(e-this.Y[n])/i:0)}hand(t,e,n,i,r={}){let{R:o,Y:a,w:l}=this,c=this.H,h=this.size*(r.wide||.2),u=.45+.55*Math.min(1,this.wet*1.6),f=this.size*2.6*i;t=ft(t,.02,c);let d=this.at(o,t),g=ft((e-d)*Math.min(1,15*i)*u,-f,f),x=9;for(let M=0;M<=64;M++){let _=(a[M]-t)/h;l[M]=Math.exp(-_*_),l[M]>.4&&(x=Math.min(x,this.t[M])),l[M]>.004&&(o[M]=Math.max(.17,o[M]+g*l[M]*(a[M]<.1?.35+a[M]*6.5:1)))}let m=0,p=t>c-h*.6;if(n>0){let M=Gt(.035,this.wall*.8,x)*u,_=r.pull||1;m=n*.17*M*_,p&&(m=n*.3*M*_)}else n<0&&p&&(m=Math.max(n*.9,-c*.03));if(r.cap&&c>r.cap&&(m=Math.min(m,Math.max(-c*.4*i,r.cap-c))),m){r.cap&&m>0&&(m=Math.min(m,Math.max(0,r.cap-c)));let M=p?h*3:h*1.25,_=0;for(let y=0;y<64;y++){let C=((a[y]+a[y+1])/2-t)/M,E=a[y+1]-a[y];this.b[y]=Math.exp(-C*C)*E*(m>0?Gt(.03,this.wall,this.t[y])+.02:1),_+=this.b[y]}if(_>1e-7){let y=0;for(let C=0;C<64;C++){let E=a[C+1]-a[C];this.a[C]=Math.max(E*.86,E+m*this.b[C]/_)}for(let C=0;C<64;C++)y+=this.a[C],a[C+1]=y}}return this.smooth(t,h*1.6,.22),this.even(t,h*2,.5),this.solve(),this.tm=x,this.near=d,Math.abs(g)+Math.abs(m)}smooth(t,e,n,i=1){let{R:r,Y:o,c:a}=this;for(let l=0;l<i;l++){for(let c=0;c<=64;c++){let h=r[c?c-1:1],u=r[c<64?c+1:63];a[c]=c&&c<64?(h+u)/2-r[c]:0}for(let c=1;c<64;c++){let h=(o[c]-t)/e;r[c]+=a[c]*n*Math.exp(-h*h)}}}even(t,e,n){let{m:i,Y:r,t:o}=this;for(let a=0;a<63;a++){let l=(r[a]-t)/e,c=n*Math.exp(-l*l)*ft((o[a]-o[a+1])/this.wall,-1,1)*Math.min(i[a],i[a+1])*.3;i[a]-=c,i[a+1]+=c}}remesh(){let{R:t,Y:e,m:n,a:i,b:r,c:o}=this,a=this.H;r[0]=0;for(let c=0;c<64;c++)r[c+1]=r[c]+n[c];let l=0;for(let c=0;c<=64;c++){let h=a*c/64;for(;l<63&&e[l+1]<h;)l++;let u=ft((h-e[l])/Math.max(1e-6,e[l+1]-e[l]),0,1);i[c]=Tt(t[l],t[l+1],u),o[c]=Tt(r[l],r[l+1],u)}for(let c=0;c<=64;c++)t[c]=i[c],e[c]=a*c/64,c<64&&(n[c]=o[c+1]-o[c]);this.solve()}shake(t,e,n,i=1){let r=Gt(this.wall*.6,this.wall*.26,this.tm??1),o=Gt(.3,0,this.wet),a=ft(n/this.size-2.6,0,3);return e&&(this.wob+=t*i*(r*.75+o*.3+a*.32),this.wet=Math.max(0,this.wet-t*(this.dry||.035))),this.wob=Math.max(0,this.wob-t*(e?.13:.5)),this.wob}snap(){return{R:this.R.slice(),Y:this.Y.slice(),m:this.m.slice(),o:this.o}}back(t){this.R.set(t.R),this.Y.set(t.Y),this.m.set(t.m),this.o=t.o,this.wob=0,this.solve()}match(t=this.T){let e=this.H,n=t.max*.7+t.h*.15,i=0;for(let o=0;o<=40;o++){let a=o/40;i+=Math.abs(this.at(this.R,e*a)-t(t.h*a))}i=i/41/n;let r=Math.abs(e-t.h)/t.h;return ft(1.07-i*3.7-r*.9,0,1)}evenness(){let t=0,e=0,n=0;for(let i=6;i<62;i++)t+=this.t[i],e+=this.t[i]**2,n++;return t/=n,ft(1.12-Math.sqrt(Math.max(0,e/n-t*t))/t*1.3,0,1)}};var N_=s=>new It(s),Ks=Math.PI*2,Ie=[{id:"clear",thin:"#f3ead9",main:"#e6e3d2",pool:"#b9cdbd",raw:"#e9dcd6",op:.12,gl:.1,cr:.35,sp:0,st:.25,va:"#dfe8dd",vm:.1},{id:"milk",thin:"#e2c9a6",main:"#f5f0e2",pool:"#fffdf4",raw:"#f3eeee",op:.94,gl:.24,cr:.12,sp:.1,st:.45,va:"#efe2cf",vm:.25},{id:"ash",thin:"#b98a56",main:"#9fa06a",pool:"#4f7a5c",raw:"#cfc7b8",op:.5,gl:.16,cr:.4,sp:.5,st:1,va:"#c9b26e",vm:.6},{id:"celadon",thin:"#c9cdb0",main:"#8fb7a2",pool:"#3f8273",raw:"#d9cfc6",op:.45,gl:.08,cr:.75,sp:0,st:.2,va:"#a9c9b8",vm:.2},{id:"amber",thin:"#c8742c",main:"#7c3514",pool:"#2a0f0a",raw:"#b5725a",op:.78,gl:.07,cr:0,sp:.2,st:.8,va:"#d98a35",vm:.5},{id:"cobalt",thin:"#8fa9c9",main:"#1f4c9a",pool:"#0a1f55",raw:"#a99fb4",op:.82,gl:.07,cr:0,sp:.15,st:.7,va:"#4e8fd0",vm:.5},{id:"copper",thin:"#e4c7ac",main:"#94271e",pool:"#4a0a14",raw:"#a8c0ae",op:.86,gl:.06,cr:.1,sp:0,st:.9,va:"#c9735a",vm:.42},{id:"moss",thin:"#c79a4a",main:"#5f7d48",pool:"#24493a",raw:"#b7bda0",op:.72,gl:.08,cr:.2,sp:.1,st:1,va:"#8fae4e",vm:.6},{id:"dusk",thin:"#d9894f",main:"#e3a183",pool:"#f3e3d6",raw:"#e7cdbd",op:.85,gl:.3,cr:.25,sp:.6,st:.5,va:"#b8502c",vm:.8},{id:"galaxy",thin:"#6a3a24",main:"#17224a",pool:"#0b1030",raw:"#8f8792",op:.92,gl:.05,cr:0,sp:.1,st:1.3,va:"#7fb4dc",vm:1.15}],bh=[{dry:"#c9b7a2",fire:"#dcc4a4",b:"#c9b7a2"},{dry:"#b3a595",fire:"#a9a394",b:"#b3a595"},{dry:"#b07a58",fire:"#94492b",b:"#b07a58"},{dry:"#dccfbd",fire:"#ead9bd",b:"#7b4a34"},{dry:"#ddd6ca",fire:"#f1ece1",b:"#ddd6ca"}],Zi=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ln=null;function wh(){if(Ln)return Ln;let s=256,t=new Uint8Array(s*s*4),e=11,n=[],i=o=>o*o*(3-2*o);for(let o=0;o<e;o++)for(let a=0;a<e;a++)n.push([(a+.15+.7*Zi(a,o))/e,(o+.15+.7*Zi(a+9,o+5))/e]);let r=(o,a,l,c,h)=>{o*=l,a*=c;let u=Math.floor(o),f=Math.floor(a),d=i(o-u),g=i(a-f),x=(m,p)=>Zi(m%l+h,p%c+h*3);return Tt(Tt(x(u,f),x(u+1,f),d),Tt(x(u,f+1),x(u+1,f+1),d),g)};for(let o=0;o<s;o++)for(let a=0;a<s;a++){let l=a/s,c=o/s,h=0,u=.5;for(let y=0;y<5;y++)h+=u*r(l,c,4<<y,4<<y,y*7+1),u*=.5;let f=9,d=9,g=l+(r(l,c,16,16,40)-.5)*.03,x=c+(r(l,c,16,16,50)-.5)*.03,m=Math.floor(g*e),p=Math.floor(x*e);for(let y=-2;y<=2;y++)for(let C=-2;C<=2;C++){let E=m+C,T=p+y,F=n[(T+e)%e*e+(E+e)%e],Z=Math.hypot(F[0]+Math.floor(E/e)-g,F[1]+Math.floor(T/e)-x);Z<f?(d=f,f=Z):Z<d&&(d=Z)}let M=0;u=.55;for(let y=0;y<4;y++)M+=u*r(l,c,12<<y,2<<(y>>1),y*5+60),u*=.5;let _=(o*s+a)*4;t[_]=h*262,t[_+1]=r(l,c,128,128,80)*160+Zi(a,o)*95,t[_+2]=Math.min(255,(d-f)*e*420),t[_+3]=Math.min(255,M*265)}return Ln=new Mi(t,s,s),Ln.wrapS=Ln.wrapT=In,Ln.magFilter=Be,Ln.minFilter=yn,Ln.generateMipmaps=!0,Ln.anisotropy=4,Ln.needsUpdate=!0,Ln}var Gf=`
#ifndef PART
attribute vec2 kt;uniform sampler2D pTex;uniform vec4 wb;uniform float cr,KN;
vec3 pp(float k,float a){vec4 p=texelFetch(pTex,ivec2(int(clamp(k,0.,KN-1.)),0),0);float r=p.x,y=p.y,H=max(.2,wb.w),q=y/H;r*=1.+wb.z*q*q*cos(2.*a);
if(cr>0.){float c=cr;y*=1.-.72*c*(.55+.45*q);r*=1.+c*(.55*sin(q*3.1+.4)+.22*cos(3.*a+q*5.)+.12*cos(5.*a-q*9.));}
float e=pow(q,1.5);return vec3(cos(a)*r+wb.x*e+cr*.5*q*H*.5,y,sin(a)*r+wb.y*e);}
#endif
varying vec4 vP;varying vec3 vTe,vTk;varying float vH,vRg;`,U_=`
#ifdef PART
vec3 objectNormal=normal;vP=vec4(uv,1.,1.);vTe=vec3(0.);vTk=vec3(0.);vH=1.;vRg=.2;
#else
vec4 p0=texelFetch(pTex,ivec2(int(kt.x),0),0);vec3 qp=pp(kt.x,kt.y),ka=pp(kt.x-1.,kt.y),kb=pp(kt.x+1.,kt.y);vec3 tk=kb-ka,te=vec3(-sin(kt.y),0.,cos(kt.y));
vec3 objectNormal=normalize(cross(tk+vec3(1e-6,0.,1e-6),te));float kd=step(1.5,p0.w);vP=vec4(kt.y/6.2831853,p0.z,kd,p0.x);vRg=p0.w-kd*2.;vH=wb.w;vTe=normalMatrix*te;vTk=normalMatrix*normalize(tk+vec3(0.,1e-6,0.))*(kd*2.-1.);
#endif
`,D_=`
uniform sampler2D gTex,cTex,nTex,kTex;uniform vec3 bDry,bFire,bB,A0,A1,A2,AR,AV,B0,B1,B2,BR,BV;uniform vec4 Am,An,Bm,Bn;uniform vec4 st;uniform vec4 fx;uniform float marble,gin,candle,sel;
varying vec4 vP;varying vec3 vTe,vTk;varying float vH,vRg;
vec3 pN,pC,pE;float pR,pMet;
vec3 ember(float t){return vec3(smoothstep(0.,.6,t)*1.15,smoothstep(.3,1.1,t)*.62,smoothstep(.75,1.3,t)*.4)*(.2+t*1.15);}
vec3 glz(vec3 body,float t,vec3 c0,vec3 c1,vec3 c2,vec3 cv,vec4 m,vec4 n,vec4 nn,float sk){
  float hot=max(0.,fx.x);t*=.72+(.42+hot*.4)*n.x*(sk*.7+nn.r*.3-.5)*1.45+.28;
  vec3 c=mix(c0,c1,smoothstep(.12,.62,t));c=mix(c,c2,smoothstep(.75,1.5,t));
  float vv=smoothstep(.42,.75,sk*.45+nn.r*.72-.1)*smoothstep(.25,.8,t);c=mix(c,cv,clamp(vv*n.y*(.8+hot*.6),0.,.92));
  vec3 cl=body*mix(vec3(1.),c*1.35,clamp(t*1.25,0.,1.));return mix(cl,c,m.x*smoothstep(.05,.5,t));}
void surf(){
  float Q=max(.3,fx.y);vec2 q=vec2(vP.x,vP.y);float R=max(vP.w,.2),outr=vP.z,y=q.y*vH;pMet=0.;pE=vec3(0.);
#ifdef PART
  R=.8;y=q.y*1.2;
#endif
  vec4 cc=texture2D(cTex,q);
  if(cc.b>.5)discard;
  vec2 w=vec2(q.x*floor(Q*3.+1.),y*.5);vec4 n1=texture2D(nTex,w),n2=texture2D(nTex,vec2(q.x*floor(Q*8.+2.),y*1.4)+.37);
  float hgt=(cc.r-.5)*outr;

  float ph=(y*7.5+q.x)*6.2831853,am=vRg*(.55+.9*n1.r)*(1.-.35*st.y)*(1.-.5*st.z),rd=sin(ph+n1.r*2.5)*am;
  float e1=1./768.,e2=1./240.;vec2 dc=vec2(texture2D(cTex,q+vec2(e1,0.)).r-texture2D(cTex,q-vec2(e1,0.)).r,texture2D(cTex,q+vec2(0.,e2)).r-texture2D(cTex,q-vec2(0.,e2)).r)*outr;
  float gr=(n2.g-.5);
  vec3 nd=vTe*(dc.x*27./(R*6.28)*.35+gr*.05*(1.-st.x*.7))+vTk*(dc.y*3.9/max(.6,vH)*2.+cos(ph+n1.r*2.5)*am*.34+(n1.a-.5)*.05);

  float mb=0.;if(marble>0.){float s=texture2D(nTex,vec2(q.x+y*.35,y*.2)).r,s2=texture2D(nTex,vec2(q.x*2.-y*.7+s*.35,y*.62+s*.5)).r;mb=smoothstep(.46,.54,fract(s2*3.6+s*1.6+y*.35+q.x*2.))*smoothstep(1.,.93,fract(s2*3.6+s*1.6+y*.35+q.x*2.));}
  vec3 dry=mix(bDry,bB,mb*marble),fir=mix(bFire,bB*.8,mb*marble);dry=mix(dry,vec3(.93,.91,.86),cc.g);fir=mix(fir,vec3(.95,.93,.87),cc.g);dry=mix(dry,vec3(.17,.13,.12),cc.a*(1.-fx.w));fir=mix(fir,vec3(.09,.07,.07),cc.a*(1.-fx.w));
  float wet=st.x*(.82+.36*n1.r);vec3 body=mix(dry*(.9+.2*n1.r)*mix(1.,.5,clamp(wet,0.,1.)),fir*(.86+.24*n1.r)*(.94+.1*n2.g),st.y);body*=1.-.25*clamp(-hgt*2.2,0.,1.)*(1.-cc.g*.6)*(1.-cc.a);body*=1.+rd*.16;
  float rBody=mix(mix(.95,.2+.34*n2.r,clamp(wet*1.1,0.,1.)),.9,st.y);

  vec4 g=texture2D(gTex,q);float ta=g.r*2.,tb=g.g*2.;if(outr<.5){ta=gin*.9;tb=0.;}
#ifdef PART
  ta=smoothstep(0.,.25,ta)*(.62+.25*n1.r);
#endif
  float rim=smoothstep(.985,1.,q.y)*outr+(1.-outr)*smoothstep(.96,1.,q.y);float th=clamp(-hgt*2.6,-.45,1.)*.9-rim*.5+rd*-.22;
  float ca=smoothstep(.04,.14,ta+gr*.05),cb=smoothstep(.04,.14,tb+gr*.05);float sk=texture2D(nTex,vec2(q.x*floor(Q*2.+1.),y*.13+.2)).a,sk2=texture2D(nTex,vec2(q.x*floor(Q*2.+2.)+.4,y*.12)).a;
  vec3 col=body;float ro=rBody;
  if(ca>0.||cb>0.){
    vec3 rawc=mix(body,mix(AR*(.92+.16*n2.r),BR*(.92+.16*n2.r),cb),max(ca,cb));
    float tA=max(0.,ta+th*step(.1,ta)),tB=max(0.,tb+th*.7*step(.1,tb));vec3 k=mix(body,glz(body,tA,A0,A1,A2,AV,Am,An,n1,sk),ca);k=mix(k,glz(k,tB,B0,B1,B2,BV,Bm,Bn,n1,sk2),cb*clamp(.35+tB,0.,1.));
    float bz=smoothstep(.1,.5,tb)*smoothstep(1.1,.45,tb)*ca;k=mix(k,mix(AV,BV,.5)*1.15,bz*.35);
    float cx=mix(Am.z,Bm.z,cb),sp=mix(Am.w,Bm.w,cb);vec4 cg=texture2D(nTex,vec2(q.x*floor(Q*5.+1.),y*.8));k*=1.-cx*.42*smoothstep(.2,.03,cg.b)*smoothstep(.25,.7,max(tA,tB));
    float dots=smoothstep(.8,.9,texture2D(nTex,vec2(q.x*floor(Q*4.+1.),y*.62)+.13).g*.45+n1.r*.75);k=mix(k,k*vec3(.32,.2,.14),dots*sp);
    float glossy=mix(Am.y,Bm.y,cb)+max(0.,-fx.x)*.5+.05*n1.r;col=mix(rawc,k,st.z);ro=mix(mix(rBody,.96,max(ca,cb)),glossy,st.z);nd*=1.-.72*st.z*clamp(max(tA,tB)*1.2,0.,1.);nd+=vTk*(sk-.5)*.05*st.z;
  }
  if(outr>.5){float bl=smoothstep(.16,.45,cc.b);col=mix(col,fir*.55,bl);

    if(fx.w>0.){float kk=texture2D(kTex,q).r,ln=smoothstep(.22,.42,kk)*fx.w,go=smoothstep(.2,.5,cc.a);vec3 dk=vec3(.05,.04,.035);col=mix(col,mix(dk,vec3(1.,.68,.26),go),ln);ro=mix(ro,mix(.9,.24,go),ln);pMet=ln*go*.55;pE+=vec3(.42,.22,.04)*ln*go;}
  }else{float d=.3+.7*smoothstep(0.,1.,q.y);col*=mix(d,1.,smoothstep(1.6,2.8,R)*.6);pE+=vec3(1.,.55,.2)*candle*(.35+.65*smoothstep(1.,.1,abs(q.y-.35)*1.5));}
  if(sel>0.&&outr>.5)pE+=vec3(1.,.8,.5)*sel*.12;
  col*=mix(.62,1.,smoothstep(0.,.09,y)*outr+(1.-outr));
  float gw=st.w;if(gw>0.){float e=gw*(.86+.3*n1.r)+(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))))*gw*.12;pE+=ember(e);col*=1.-.75*min(1.,gw*1.4);ro=mix(ro,.6,min(1.,gw));}
  pC=col;pN=nd;pR=ro;}
`;function zf(s,t){let e=new nn({envMapIntensity:1,side:t?dn:dn});return t&&(e.defines={...e.defines,PART:1}),e.onBeforeCompile=n=>{Object.assign(n.uniforms,s),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+Gf).replace("#include <beginnormal_vertex>",U_).replace("#include <begin_vertex>",`#ifdef PART
vec3 transformed=position;
#else
vec3 transformed=qp;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>").replace("void main() {",D_+"void main() {").replace("#include <map_fragment>","surf();diffuseColor.rgb=pC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=pR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=pMet;").replace("#include <normal_fragment_maps>","normal=normalize(normal-pN);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=pE;")},e.customProgramCacheKey=()=>"pot"+(t?1:0),e}var F_=s=>{let t=new Er({depthPacking:Fc});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+Gf+"varying vec2 vq;").replace("#include <begin_vertex>","vec3 transformed=pp(kt.x,kt.y);vec4 pz=texelFetch(pTex,ivec2(int(kt.x),0),0);vq=vec2(kt.y/6.2831853,pz.z);vP=vec4(0.);vTe=vTk=vec3(0.);vH=vRg=0.;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D cTex;varying vec2 vq;`).replace("#include <map_fragment>","if(texture2D(cTex,vq).b>.5)discard;")},t.customProgramCacheKey=()=>"potd",t},Wf=[{o:64,i:40,s:84,gw:128,gh:64,cw:768,ch:240},{o:26,i:12,s:30,gw:64,gh:32,cw:128,ch:64}],yh=[];function O_(s){if(yh[s])return yh[s];let{o:t,i:e,s:n}=Wf[s],i=t+e+9,r=new Float32Array(i*(n+1)*2),o=new Uint16Array((i-1)*n*6),a=0;for(let c=0;c<i;c++)for(let h=0;h<=n;h++)r[a++]=c,r[a++]=h/n*Ks;a=0;for(let c=0;c<i-1;c++)for(let h=0;h<n;h++){let u=c*(n+1)+h,f=u+n+1;o[a++]=u,o[a++]=f,o[a++]=u+1,o[a++]=f,o[a++]=f+1,o[a++]=u+1}let l=new ge;return l.setAttribute("position",new ie(new Float32Array(i*(n+1)*3),3)),l.setAttribute("normal",new ie(new Float32Array(i*(n+1)*3),3)),l.setAttribute("kt",new ie(r,2)),l.setIndex(new ie(o,1)),l.boundingSphere=new en(new N(0,1.5,0),5),yh[s]=l}var Mh=(s,t,e,n=Be)=>{let i=new Mi(s,t,e,tn);return i.wrapS=In,i.magFilter=i.minFilter=n,i.needsUpdate=!0,i},B_=null,k_=()=>B_||(B_=Mh(new Uint8Array([0,0,0,255]),1,1)),Hf=["line","comb","flower","hole","white","crane","gold","leaf"],Zs=class{constructor(t=0){let e=this.L=Wf[t],n=this.K=e.o+e.i+9;this.pd=new Float32Array(n*4),this.pt=new Mi(this.pd,n,1,tn,fn),this.pt.needsUpdate=!0,this.ga=new Float32Array(e.gw*e.gh),this.gb=new Float32Array(e.gw*e.gh),this.gd=new Uint8Array(e.gw*e.gh*4),this.gt=Mh(this.gd,e.gw,e.gh),this.cd=new Uint8Array(e.cw*e.ch*4),this.ct=Mh(this.cd,e.cw,e.ch),this.wipe();let i=r=>({value:r});this.U={pTex:i(this.pt),gTex:i(this.gt),cTex:i(this.ct),nTex:i(wh()),kTex:i(k_()),KN:i(n),wb:i(new Jt(0,0,0,1)),cr:i(0),st:i(new Jt(1,0,0,0)),fx:i(new Jt(0,0,0,0)),marble:i(0),gin:i(0),candle:i(0),sel:i(0)};for(let r of["bDry","bFire","bB","A0","A1","A2","AR","AV","B0","B1","B2","BR","BV"])this.U[r]=i(N_("#888"));for(let r of["Am","An","Bm","Bn"])this.U[r]=i(new Jt);this.g=new Re,this.mesh=new ue(O_(t),zf(this.U)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=F_(this.U),this.g.add(this.mesh),this.partM=null,this.body(0),this.glaze(0,0),this.glaze(1,3),this.pts=[],this.H=1,this.ridge=1}body(t){let e=bh[t];this.bodyI=t,this.U.bDry.value.set(e.dry),this.U.bFire.value.set(e.fire),this.U.bB.value.set(e.b),this.U.marble.value=t===3?1:0}glaze(t,e){let n=Ie[e],i=t?"B":"A",r=this.U;t?this.zb=e:this.za=e,r[i+"0"].value.set(n.thin),r[i+"1"].value.set(n.main),r[i+"2"].value.set(n.pool),r[i+"R"].value.set(n.raw),r[i+"V"].value.set(n.va),r[i+"m"].value.set(n.op,n.gl,n.cr,n.sp),r[i+"n"].value.set(n.st,n.vm,0,0)}state(t,e,n,i=0){this.U.st.value.set(t,e,n,i)}path(t,e,n,i,r=this.ridge){let{pd:o,L:a,K:l}=this,c=a.o,h=a.i,u=0,f=(M,_,y)=>{o[u*4]=M,o[u*4+1]=_,o[u*4+2]=ft(_/t,0,1),o[u*4+3]=y,u++},d=typeof r=="function"?r:()=>r;f(0,.03,2),f(e(0)*.86,.03,2),f(e(0)*.9,0,2);for(let M=0;M<=c;M++){let _=M/c,y=t*_;f(e(y)-(M===0?.015:0),M?y:.012,2+.98*ft(d(_),0,1))}let g=e(t),x=Math.max(0,n(t)),m=g-x;f(g-m*.28,t+Math.min(.05,m*.3),2),f(g-m*.72,t+Math.min(.045,m*.28),.1);for(let M=0;M<=h-1;M++){let _=1-M/(h-1),y=Tt(i,t,_);f(Math.max(0,n(y)),y,.98*ft(d(_)*.8,0,1))}for(;u<l;)f(u===l-1?0:Math.max(0,n(i))*.6,i,0);this.pt.needsUpdate=!0;let p=.3;for(let M=0;M<=12;M++)p=Math.max(p,e(t*M/12));this.U.fx.value.y=this.ref||p,this.H=t,this.U.wb.value.w=t,this.F=e,this.I=n}fromClay(t){this.path(t.H,e=>t.at(t.R,e),e=>t.at(t.r,e),Math.min(t.H,.1))}keep(t,e=25){this.pts=Array.from({length:e},(n,i)=>Math.round(t.at(t.R,t.H*i/(e-1))*100)),this.hh=Math.round(t.H*100),this.wall=Math.round(ft(t.at(t.t,t.H*.7),.05,.3)*100)}fromPts(t,e,n=11){this.pts=t,this.hh=e,this.wall=n;let i=e/100,r=t.length-1,o=a=>{let l=ft(a/i,0,1)*r,c=Math.min(r-1,l|0),h=l-c,u=t[Math.max(0,c-1)],f=t[c],d=t[c+1],g=t[Math.min(r,c+2)];return .5*(2*f+(d-u)*h+(2*u-5*f+4*d-g)*h*h+(3*f-u-3*d+g)*h*h*h)/100};this.path(i,o,a=>o(a)-n/100,.1)}wipe(){let t=this.cd;for(let e=0;e<t.length;e+=4)t[e]=128,t[e+1]=t[e+2]=t[e+3]=0;this.ct.needsUpdate=!0,this.log=[],this.seen=new Set}dab(t,e,n,i=1){let{cw:r,ch:o}=this.L,a=this.cd,l=Math.max(.3,this.F?this.F(e*this.H):.8),c=r/(Ks*l),h=o/this.H,u=z_[n],f=u.r*i,d=Math.ceil(f*c+1),g=Math.ceil(f*h+1),x=t*r,m=e*o;for(let p=-g;p<=g;p++){let M=Math.floor(m)+p;if(!(M<1||M>=o))for(let _=-d;_<=d;_++){let y=((Math.floor(x)+_)%r+r)%r,C=(Math.floor(x)+_+.5-x)/c/f,E=(M+.5-m)/h/f,T=(M*r+y)*4;u.f(a,T,C,E)}}this.dirtyC=!0}mark(t,e,n){t=(t%1+1)%1,e=ft(e,.02,.985),this.dab(t,e,n);let i=Math.round(t*64)%64,r=Math.round(e*63),o=Hf.indexOf(n),a=o*4096+i*64+r;this.log.length<420&&!this.seen.has(a)&&(this.seen.add(a),this.log.push(a))}bare(){this.ga.fill(0),this.gb.fill(0),this.dirtyG=!0}coat(t,e,n,i,r=1){let{gw:o,gh:a}=this.L,l=t?this.gb:this.ga;for(let c=0;c<a;c++)for(let h=0;h<o;h++){let u=h/o,f=.018*Math.sin(u*Ks*2+r)+.01*Math.sin(u*Ks*5+r*2),d=(c+.5)/a,g=Gt(e+f-.012,e+f+.012,d)*(1-Gt(n+f-.012,n+f+.012,d));g>0&&(l[c*o+h]=Math.max(l[c*o+h],g*i*(.9+.2*Zi(h>>2,r))))}this.dirtyG=!0}pour(t,e,n,i,r=.05){let{gw:o,gh:a}=this.L,l=t?this.gb:this.ga,c=e*o,h=ft(Math.round(n*a),0,a-1),u=Math.ceil(r*o*2);for(let f=-u;f<=u;f++){let d=f/(r*o),g=Math.exp(-d*d)*i,x=((Math.floor(c)+f)%o+o)%o;l[h*o+x]=Math.min(1.3,l[h*o+x]+g),h>0&&(l[(h-1)*o+x]=Math.min(1.3,l[(h-1)*o+x]+g*.6))}this.dirtyG=!0}flow(t,e=.075){let{gw:n,gh:i}=this.L;for(let r of[this.ga,this.gb])for(let o=0;o<n;o++){let a=.35+1.3*Zi(o*.37,3)*Zi((o>>2)*1.7,8)+.25*Math.sin(o/n*Ks*3);for(let l=1;l<i;l++){let c=l*n+o,h=r[c]-.34;if(h<=0)continue;let u=l/i,f=Math.min(h,h*h*t*a*1.6);f*=Gt(e,e+.05,u),r[c]-=f,r[c-n]+=f}}this.dirtyG=!0}level(t){let e=t?this.gb:this.ga,n=0;for(let i of e)i>.08&&n++;return n/e.length}sync(){if(this.dirtyG){let{ga:t,gb:e,gd:n}=this;for(let i=0;i<t.length;i++)n[i*4]=Math.min(255,t[i]*200),n[i*4+1]=Math.min(255,e[i]*200);this.gt.needsUpdate=!0,this.dirtyG=!1}this.dirtyC&&(this.ct.needsUpdate=!0,this.dirtyC=!1)}parts(t){if(this.pm)for(let e of this.pm)this.g.remove(e),e.geometry.dispose();if(this.pm=[],this.plist=t,!!t?.length){this.partM||(this.partM=zf(this.U,!0));for(let[e,n,i]of t){let r=new ue(H_(e,i,this),this.partM);r.rotation.y=-n,r.castShadow=r.receiveShadow=!0,this.g.add(r),this.pm.push(r)}}}save(){return{p:this.pts,h:this.hh,w:this.wall,b:this.bodyI,z:this.zz||[],c:this.log.map(t=>t.toString(36).padStart(3,"0")).join(""),t:Math.round((this.heat||0)*100),l:(this.plist||[]).map(([t,e,n])=>[t,Math.round(e*100),Math.round(n*100)]),k:this.kin?1:0,r:Math.round(this.ridge*100)}}restore(t,e=!0){this.body(t.b),this.ridge=t.r/100,this.fromPts(t.p,t.h,t.w),this.wipe();let n=-1,i=0,r=-1;for(let o=0;o+2<t.c.length;o+=3){let a=parseInt(t.c.slice(o,o+3),36),l=a>>12&7,c=a>>6&63,h=a&63,u=(c-n+96)%64-32,f=Hf[l];if(r===l&&Math.abs(u)<4&&Math.abs(h-i)<4&&(l<2||l===4||l===6))for(let d=1;d<4;d++)this.dab(((n+u*d/4)/64+1)%1,(i+(h-i)*d/4)/63,f);this.mark(c/64,h/63,f),n=c,i=h,r=l}this.bare(),this.zz=t.z,this.heat=t.t/100;for(let[o,a,l,c,h]of t.z)this.glaze(o,a),c<=100?this.coat(o,l/100,c/100,h/100,a+1):this.pour(o,l/100,(c-101)/100,h/100,.035);if(e)for(let o=0;o<26;o++)this.flow(.5+Math.max(0,this.heat)*.5);return this.parts(t.l.map(([o,a,l])=>[o,a/100,l/100])),this.kin=!!t.k,this.U.fx.value.x=this.heat,this.U.fx.value.w=t.k,t.k&&(this.U.kTex.value=kr()),e&&(this.state(0,1,1),this.U.gin.value=t.z.length?.9:0),this.sync(),this}free(){for(let t of[this.pt,this.gt,this.ct])t.dispose();this.mesh.material.dispose(),this.mesh.customDepthMaterial.dispose(),this.partM?.dispose(),this.parts([]),this.g.removeFromParent()}},Ys=(s,t,e)=>{let n=128-e*127;s[t]>n&&(s[t]=n)},Ti=(s,t,e,n)=>{n=Math.min(255,n*255),s[t+e]<n&&(s[t+e]=n)},Vf=(s,t,e,n)=>{let i=Math.hypot(s,t),r=Math.atan2(t,s);return i/(.5+.42*Math.abs(Math.cos(r*e/2+n)))},Vn=(s,t,e,n,i,r,o,a)=>{let l=i-e,c=r-n,h=ft(((s-e)*l+(t-n)*c)/(l*l+c*c),0,1);return Math.hypot(s-e-l*h,t-n-c*h)/(o+(a-o)*h)},z_={line:{r:.055,f(s,t,e,n){let i=Math.hypot(e,n);i<1?Ys(s,t,.9*(1-i*i)):i<1.3&&s[t]===128&&(s[t]=140)}},comb:{r:.15,f(s,t,e,n){if(Math.abs(e)<.35&&Math.abs(n)<1){let i=Math.cos(n*Math.PI*5)*.5+.5;Ys(s,t,.75*i)}}},flower:{r:.16,f(s,t,e,n){let i=Vf(e,n,6,0),r=Math.hypot(e,n);i<1&&(Ys(s,t,.45),Ti(s,t,1,Gt(1,.86,i))),r<.2&&(s[t+1]=0,Ti(s,t,3,Gt(.2,.13,r)))}},leaf:{r:.17,f(s,t,e,n){let i=Math.abs(e)/(.42*Math.cos(ft(n,-1,1)*1.5)+.001);i<1&&Math.abs(n)<1&&(Ys(s,t,.5),Ti(s,t,1,Gt(1,.8,i)*(Math.abs(e)<.05?0:1)))}},crane:{r:.47,f(s,t,e,n){let i=9,r=9;i=Math.min(Vn(e,n,-.36,-.1,.22,.04,.07,.12),Vn(e,n,.2,.05,.52,.2,.08,.05),Vn(e,n,.52,.2,.8,.2,.05,.045)),r=Math.min(Vn(e,n,.8,.2,1,.16,.035,.012),Vn(e,n,.74,.25,.82,.23,.03,.03),Vn(e,n,-.36,-.1,-.98,-.18,.03,.022),Vn(e,n,-.34,-.14,-.94,-.27,.03,.022));for(let o=0;o<7;o++){let a=1.25+o*.2,l=.86-o*.055,c=.12-o*.045,h=Math.cos(a),u=Math.sin(a);i=Math.min(i,Vn(e,n,c,.05,c+h*l,.05+u*l,.06,.05)),o<5&&(r=Math.min(r,Vn(e,n,c+h*l*.8,.05+u*l*.8,c+h*l,.05+u*l,.05,.045)))}for(let o=0;o<5;o++){let a=-1.75-o*.2,l=.62-o*.06,c=.02-o*.05;i=Math.min(i,Vn(e,n,c,-.02,c+Math.cos(a)*l,-.02+Math.sin(a)*l,.055,.045))}r<1?(Ys(s,t,.4),s[t+1]=0,Ti(s,t,3,Gt(1,.6,r))):i<1&&(Ys(s,t,.4),Ti(s,t,1,Gt(1,.6,i)))}},hole:{r:.17,f(s,t,e,n){let i=Vf(e,n,5,.2)*1.02;i<1.18&&Ti(s,t,2,i<.9?1:Gt(1.18,.9,i)*.45)}},white:{r:.1,f(s,t,e,n){let i=Math.max(Math.abs(e),Math.abs(n));i<1&&Ti(s,t,1,Gt(1,.6,i)*.96)}},gold:{r:.13,f(s,t,e,n){let i=Math.hypot(e,n);i<1&&Ti(s,t,3,Gt(1,.5,i))}}},vh=null,_a=[];function kr(){if(vh)return vh;let s=document.createElement("canvas");s.width=512,s.height=160;let t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,512,160),t.strokeStyle="#fff",t.lineJoin="round";let e=5,n=()=>(e=e*16807%2147483647,e/2147483647-.5),i=(o,a,l,c,h,u,f)=>{let d=[[o,a]];for(let g=0;g<h;g++)o+=l+n()*13,a+=c+n()*11,d.push([o,a]);for(let g of[-512,0,512])t.lineWidth=u,t.beginPath(),d.forEach((x,m)=>t[m?"lineTo":"moveTo"](x[0]+g,x[1])),t.stroke();{let g=d.map(x=>[x[0]/512,x[1]/160]);g.main=f,_a.push(g)}return d};for(let[o,a,l]of[[70,3,-13],[200,-9,-12],[330,9,-12],[440,2,-13]]){let c=i(o,160,a,l,11,3.4,!0);i(c[4][0],c[4][1],14,-3+n()*8,5,2.6),i(c[7][0],c[7][1],-13,4+n()*8,4,2.4)}let r=new ks(s);return r.wrapS=In,r.flipY=!1,r.colorSpace=Hn,vh=r}function H_(s,t,e){let n=e.H,i=e.F,r=[],o=[],a=ft(t,.05,.95)*n,l=s===0;if(l){let p=i(a),M=.95;for(let _=0;_<=14;_++){let y=_/14,C=y*y*(3-2*y);r.push([p-.12+M*(.15+.85*y)*y**.45*.95,a+(n*1.04-a)*C,0]),o.push(Tt(.27,.105,y**.7)*(1+(y>.93?.18:0)))}}else{let p=Math.max(n*.12,a-n*.52),M=i(a),_=i(p),y=Math.max(.42,n*.34);for(let C=0;C<=18;C++){let E=C/18,T=Math.sin(E*Math.PI),F=T**.72;r.push([Tt(M,_,E)-.05+y*F*(1.05-.25*E),Tt(a,p,E)+T*.14*(1-E)*1.5,0]),o.push(.1+.035*Math.abs(Math.cos(E*Math.PI)))}}let c=r.length,h=14,u=[],f=[],d=[],g=[],x=l?1:.72;for(let p=0;p<c;p++){let M=r[Math.max(0,p-1)],_=r[Math.min(c-1,p+1)],y=_[0]-M[0],C=_[1]-M[1],E=Math.hypot(y,C)||1,T=-C/E,F=y/E;for(let Z=0;Z<=h;Z++){let v=Z/h*Ks,S=Math.cos(v),X=Math.sin(v);if(u.push(r[p][0]+T*S*o[p]*x,r[p][1]+F*S*o[p]*x,X*o[p]*(l?1:1.35)),f.push(T*S,F*S,X),d.push(.02+.04*X+p/c*.1,ft(r[p][1]/n,.02,.97)),p<c-1&&Z<h){let H=p*(h+1)+Z;g.push(H,H+h+1,H+1,H+h+1,H+h+2,H+1)}}}if(l){let p=c-1,M=u.length/3;u.push(r[p][0]-.02,r[p][1]-.05,0),f.push(0,1,0),d.push(.05,.02);for(let _=0;_<h;_++)g.push(M,p*(h+1)+_+1,p*(h+1)+_)}let m=new ge;return m.setAttribute("position",new he(u,3)),m.setAttribute("normal",new he(f,3)),m.setAttribute("uv",new he(d,2)),m.setIndex(g),m}var ln=Object.fromEntries(Ie.map((s,t)=>[s.id,t]));var Sh=[[0,.05],[7,.4],[14,.74],[22,.8]],ya=[[0,.05],[8,.34],[13,.4],[21,.82],[29,.86]],va=[[0,.05],[7,.45],[12,.45],[19,.86],[25,.72],[32,.76]],Ma=[[0,.05],[6,.3],[11,.55],[16,.55],[24,.92],[31,.92],[36,.8]],gn=(s,t,e=0)=>({k:"band",tool:s,y:t,wave:e}),Ji=(s,t,e,n=0)=>({k:"dots",tool:s,y:t,n:e,o:n}),ji=[{id:"cup",place:0,shape:"cup",body:0,glaze:[["milk",.2]],how:"dip",deco:[],kiln:Sh,help:.8,dry:.004,pay:60},{id:"soup",set:1,pull:.5,place:0,shape:"bowl",body:1,glaze:[["dusk",.2]],how:"dip",deco:[gn("comb",.66)],kiln:Sh,help:.7,dry:.055,pay:80},{id:"planter",pull:.42,place:0,shape:"planter",body:2,glaze:[["moss",0]],how:"pour",deco:[Ji("leaf",.42,7),gn("line",.68)],kiln:ya,help:.62,dry:.04,pay:95},{id:"bottle",set:1,pull:.34,trim:1,place:0,shape:"bottle",body:1,glaze:[["ash",0]],how:"pour",deco:[gn("white",.36),gn("line",.29)],kiln:ya,help:.62,dry:.04,pay:115},{id:"plate",set:1,pull:.45,place:1,shape:"plate",body:3,glaze:[["clear",.3]],how:"dip",deco:[],kiln:ya,help:.6,dry:.045,pay:120},{id:"lantern",pull:.34,trim:1,place:1,shape:"lantern",body:4,glaze:[["cobalt",.16]],how:"dip",deco:[Ji("hole",.62,7),Ji("hole",.36,7,.5)],kiln:va,help:.55,dry:.045,pay:140},{id:"teapot",pull:.38,trim:1,place:1,shape:"teapot",body:1,glaze:[["galaxy",0]],how:"pour",deco:[],attach:1,kiln:va,help:.55,dry:.045,pay:165},{id:"jar",pull:.3,trim:1,place:1,shape:"jar",body:2,glaze:[["amber",0]],how:"pour",deco:[gn("line",.6,.045),gn("comb",.82)],kiln:va,help:.52,dry:.05,pay:190},{id:"vase",pull:.3,trim:1,place:2,shape:"vase",body:1,glaze:[["celadon",.1]],how:"dip",deco:[Ji("crane",.66,5),gn("white",.3)],kiln:Ma,help:.5,dry:.045,pay:230},{id:"twin",pull:.32,trim:1,place:2,shape:"twin",body:4,glaze:[["copper",.14],["milk",.68]],how:"dip",deco:[],kiln:Ma,reduce:[19,25],help:.45,dry:.045,pay:260},{id:"mend",place:2,shape:"wide",body:4,glaze:[["celadon",.12]],how:"mend",deco:[],pay:240,help:.5},{id:"moon",pull:.34,trim:1,place:2,shape:"half",body:4,glaze:[["milk",0]],how:"pour",deco:[],join:1,set:2,kiln:Ma,help:.5,dry:.04,pay:500}],Sn=ji.length,zr=["workshop","market","gallery"],Hr=s=>s<4?0:s<8?1:2,$i={sponge:90,wheel1:160,rib:200,tongs:260,kiln:340,wheel2:480,deco0:80,deco1:90,deco2:130,deco3:150},Xf=["sponge","wheel1","rib","tongs","kiln","wheel2"],qf=["deco0","deco1","deco2","deco3"],V_=["twice","flare","speck","seam"],Vr=[...Ie.map(s=>s.id),...V_],G_=s=>()=>(s=s*1664525+1013904223>>>0,s/4294967296);function Yf(s=new Date){return Math.floor((s.getTime()-s.getTimezoneOffset()*6e4)/864e5)}function Kf(s){let t=G_(s*7919+13),e=c=>c[Math.floor(t()*c.length)];for(let c=0;c<5;c++)t();let n=e(["cup","bowl","planter","bottle","plate","lantern","teapot","jar","vase","twin"]),i=Math.floor(t()*10),r=(i+1+Math.floor(t()*9))%10,o=t()<.4,a=[[gn("line",.5),gn("line",.42)],[Ji("flower",.55,6)],[gn("comb",.6)],[Ji("leaf",.5,7),gn("line",.74)],[gn("white",.6),gn("line",.6,.03)],[Ji("crane",.6,5)],[]],l=o?"dip":e(["dip","pour"]);return{id:"daily",pull:.36,day:s,place:0,shape:n,trim:n==="plate"?0:1,sx:.92+t()*.16,sy:.92+t()*.18,body:e([0,1,2,3,4]),glaze:l==="dip"?[[Ie[i].id,.12+t()*.1],...o?[[Ie[r].id,.6+t()*.15]]:[]]:[[Ie[i].id,0]],how:l,deco:n==="plate"?[]:e(a),attach:n==="teapot"?1:0,kiln:e([ya,va,Ma]),help:.42,dry:.05,pay:150}}var Zf=()=>({id:"free",pull:.7,place:0,shape:null,body:0,glaze:[],how:"dip",deco:[],kiln:Sh,help:0,dry:.03,pay:40});function Jf(s){let t=xa[s.shape||"planter"];return{pts:t.pts.map(([e,n])=>[e*(s.sy||1),n*(s.sx||1)]),wall:t.wall}}var W_=globalThis.pogl,X_=(s,t)=>W_?.asset?.(s)||`assets/${s}.${t}`,Js=s=>new It(s),cn=(s=0,t=0,e=0)=>new N(s,t,e),Ah=Math.PI*2,Gr={workshop:{d:[-9,10,6.5],sc:"#ffd9a0",si:3.1,top:"#6fa3cf",hor:"#ffe9c4",cl:"#fff6e4",hs:"#f1e3cf",hg:"#6b4a30",hi:.75,fog:["#f3dcb4",60,260],e:["#6b5842","#5b4028","#ffe2b4","#9fb8d8"]},market:{d:[-8,12,7],sc:"#fff0d2",si:3.3,top:"#4a93cf",hor:"#d4e8ee",cl:"#ffffff",hs:"#d6e6f7",hg:"#84694a",hi:.95,fog:["#d5e4e6",50,220],e:["#8b8272","#7a6245","#fff0d0","#a8cbea"]},gallery:{d:[-8,11,8],sc:"#fff3df",si:2.7,top:"#7fa6c4",hor:"#e9e6da",cl:"#ffffff",hs:"#eef1f4",hg:"#8d8478",hi:.95,fog:["#e6e4d9",60,240],e:["#b9b4aa","#8c8478","#fffaf0","#c4d4e4"]},night:{d:[-7,13,7],sc:"#9db4e6",si:1,top:"#0b1530",hor:"#2c3c63",cl:"#31406a",hs:"#4d5f92",hg:"#2a2430",hi:.55,fog:["#1b2645",40,190],e:["#1a2238","#241d22","#7f97d0","#38486e"]}};async function jf(s,t){let e=new ma,n=new Tr,i=new Map,r=R=>(i.has(R)||i.set(R,pogl.need(R).then(()=>e.loadAsync(X_(R,"glb"))).then(L=>L.scene).catch(L=>{throw i.delete(R),L})),i.get(R));s.shadowMap.enabled=!0,s.shadowMap.type=Ec,s.shadowMap.autoUpdate=!1;let o=new Gs("#fff",3),a=new aa("#fff","#888",1),l=new Vs("#ff8a3a",0,40,1.4);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1536:2048),Object.assign(o.shadow.camera,{left:-7,right:7,top:8,bottom:-6,near:1,far:60}),o.shadow.bias=-3e-4,o.shadow.normalBias=.02,n.add(o,o.target,a,l),n.fog=new Zo("#fff",50,220);let c=new nn({vertexColors:!0,envMapIntensity:.7});c.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.86:sf>.62?.36:sf>.37?.38:sf>.12?.1:.4;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.8:0.;").replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*.8;").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},c.customProgramCacheKey=()=>"surf";let h={value:0},u=(R,L=!0,O=!0)=>(R.traverse(J=>{J.isMesh&&(J.material=c,J.castShadow=L,J.receiveShadow=O)}),R),f={top:{value:Js("#fff")},hor:{value:Js("#fff")},cc:{value:Js("#fff")},sd:{value:cn(0,1,0)},sc:{value:Js("#fff")},lum:{value:1},moon:{value:new Jt(0,0,-1,0)}},d=new ue(new ia(240,32,20),new Ke({side:Ye,depthWrite:!1,fog:!1,uniforms:f,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,cc,sd,sc;uniform float lum;uniform vec4 moon;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.7,y),.6));vec2 q=v.xz/(y+.22)*1.5;float f=n(q)*.5+n(q*2.1+3.)*.28+n(q*4.3+9.)*.15+n(q*9.)*.07;float k=smoothstep(.5,.75,f)*smoothstep(.02,.2,y);c=mix(c,cc,k*.7);c+=sc*pow(max(dot(v,sd),0.),9.)*.12;
    if(moon.w>0.){float m=dot(v,normalize(moon.xyz));float e=smoothstep(.99905,.9992,m);c=mix(c,vec3(1.25,1.2,1.05)*(.86+.2*n(v.xy*90.)),e*moon.w);c+=vec3(.55,.58,.62)*pow(max(m,0.),260.)*.9*moon.w;}
    gl_FragColor=vec4(c*lum,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));d.renderOrder=-1,d.frustumCulled=!1,n.add(d);let g=t?260:420,x=new Float32Array(g*3),m=new Float32Array(g*4),p=new Float32Array(g),M=Array.from({length:g},()=>({l:0,m:1,v:cn(),g:9,s:0,k:0,a:1,f:-5})),_=new ge;_.setAttribute("position",new ie(x,3)),_.setAttribute("col",new ie(m,4)),_.setAttribute("size",new ie(p,1));let y=new Ke({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/max(.2,-p.z),220.);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=c.a*smoothstep(1.,c.a>.6?.55:0.,d);if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),C=new Yi(_,y);C.frustumCulled=!1,C.renderOrder=5,n.add(C);let E=0,T=(R,L,O,J,rt,ot,Et,Pt,Ot,de,Ct,ht,ee=9,Yt=0,Se=-5)=>{let _e=E=(E+1)%g,ne=M[_e];ne.l=ne.m=Et,ne.v.set(J,rt,ot),ne.g=ee,ne.s=Pt,ne.k=Yt,ne.a=ht,ne.f=Se,x[_e*3]=R,x[_e*3+1]=L,x[_e*3+2]=O,m[_e*4]=Ot,m[_e*4+1]=de,m[_e*4+2]=Ct},F=70,Z=new Float32Array(F*3);for(let R=0;R<F;R++)Z.set([Math.sin(R*12.9)*9-1,R*.618%1*9-2,Math.sin(R*7.7)*7-3],R*3);let v=new ge;v.setAttribute("position",new ie(Z,3));let S=new Ke({transparent:!0,depthWrite:!1,blending:Es,uniforms:{t:h,h:y.uniforms.h,a:{value:.5}},vertexShader:"uniform float t,h;varying float k;void main(){vec3 p=position;p.x+=sin(t*.11+position.z*3.)*1.4;p.y+=sin(t*.09+position.x*2.)*1.2;p.z+=cos(t*.07+position.y)*1.;k=.5+.5*sin(t*.8+position.x*9.);vec4 q=modelViewMatrix*vec4(p,1.);gl_PointSize=.055*h/max(.2,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float k;uniform float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.86,.6,smoothstep(1.,0.,d)*k*a);}"}),X=new Yi(v,S);X.frustumCulled=!1,X.renderOrder=6,n.add(X);let H=new ge,q=[],et=[],G=[];[[-8.6,2.6],[-5.4,2.4],[-2.4,2.2]].forEach(([R,L],O)=>{let J=O*4;q.push(R,9.6,-17,R+L,9.6,-17,R+11,-5,-3,R+L+13,-5,-3),et.push(0,0,1,0,0,1,1,1),G.push(J,J+1,J+2,J+1,J+3,J+2)}),H.setAttribute("position",new he(q,3)),H.setAttribute("uv",new he(et,2)),H.setIndex(G);let nt=new ue(H,new Ke({transparent:!0,depthWrite:!1,side:Xe,blending:Es,uniforms:{t:h,a:{value:.16}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,a;void main(){float e=smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x)*smoothstep(1.,.25,u.y)*smoothstep(0.,.06,u.y);gl_FragColor=vec4(1.,.82,.52,e*a*(.85+.15*sin(t*.5+u.x*7.)));}"}));nt.frustumCulled=!1,nt.renderOrder=4,n.add(nt);let[W,_t,yt,bt,se]=await Promise.all(["wheel","hands","tools","tub","bits"].map(r));for(let R of[W,_t,yt,bt,se])u(R);let Wt=(R,L)=>R.getObjectByName(L)||(()=>{throw new Error("no "+L)})(),K=(R,L)=>{let O=Wt(R,L),J=new Re;return J.add(O),J.visible=!1,n.add(J),J},it={base:Wt(W,"wheel__base"),fly:Wt(W,"wheel__fly"),heads:[0,1,2].map(R=>Wt(W,"wheel__head"+R))};n.add(W);let wt=Wt(_t,"hands__hand"),mt=new Re,Ut=new Re,Dt=wt.clone();mt.add(wt),Ut.add(Dt),n.add(mt,Ut),mt.visible=Ut.visible=!1;for(let R of[mt,Ut])R.rotation.order="YXZ";let $t={};for(let R of["sponge","rib","wire","knife","stamp","brush","bristle","ladle","gold","log","bat","cork"])$t[R]=K(yt,"tools__"+R);let ce={};for(let R of["sprout","rice","candle","kid","branch","pancake"])ce[R]=K(se,"bits__"+R);let Xt=new Re;Xt.add(bt),Xt.position.set(22,0,-2),n.add(Xt);let P=Wt(bt,"tub__turn"),ze={value:cn(0,0,0)},Ht=new ue(new zs(2.62,48).rotateX(-Math.PI/2),new nn({color:"#eee",roughness:.12,envMapIntensity:1.1}));Ht.material.onBeforeCompile=R=>{R.uniforms.t=h,R.uniforms.rip=ze,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position.xz;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wp;uniform float t;uniform vec3 rip;`).replace("#include <color_fragment>","float rr=length(wp),aa=atan(wp.y,wp.x);diffuseColor.rgb*=.9+.1*sin(rr*5.-aa*2.+t*.35+sin(rr*3.));").replace("#include <normal_fragment_maps>","float w1=length(wp-rip.xy);float ww=cos(w1*9.-t*11.)*rip.z*exp(-w1*.8);normal=normalize(normal+(viewMatrix*vec4((wp.x-rip.x)/max(w1,.05)*ww*.35+sin(wp.y*3.+t)*.012,0.,(wp.y-rip.y)/max(w1,.05)*ww*.35+cos(wp.x*3.+t*.8)*.012,0.)).xyz);")},Ht.position.set(22,-.16,-2),Ht.receiveShadow=!0,n.add(Ht);let Zt=12,At=8,le=new ge,Lt=new Float32Array((Zt+1)*(At+1)*3),A=new Float32Array((Zt+1)*(At+1)*3),b=[];for(let R=0;R<Zt;R++)for(let L=0;L<At;L++){let O=R*(At+1)+L;b.push(O,O+1,O+At+1,O+1,O+At+2,O+At+1)}le.setAttribute("position",new ie(Lt,3)),le.setAttribute("normal",new ie(A,3)),le.setIndex(b);let B=new ue(le,new nn({color:"#fff",roughness:.12}));B.frustumCulled=!1,B.visible=!1,n.add(B);let j=(R,L,O,J,rt,ot,Et=.09,Pt=0)=>{B.visible=!0;let Ot=h.value;for(let de=0;de<=Zt;de++){let Ct=de/Zt,ht=Pt?Ct:1-(1-Ct)**2.2,ee=R+(J-R)*ht,Yt=O+(ot-O)*ht,Se=L+(rt-L)*Ct*Ct+Pt*Ct*(1-Ct)*4,_e=Et*(1.25-.5*Ct)*(1+.16*Math.sin(Ct*17-Ot*26)+.08*Math.sin(Ct*41-Ot*47));for(let ne=0;ne<=At;ne++){let Ze=ne/At*Ah,me=Math.cos(Ze),Je=Math.sin(Ze),je=(de*(At+1)+ne)*3;Lt[je]=ee+me*_e,Lt[je+1]=Se,Lt[je+2]=Yt+Je*_e,A[je]=me,A[je+1]=.15,A[je+2]=Je}}le.attributes.position.needsUpdate=le.attributes.normal.needsUpdate=!0},tt=48,Y=new ge,St=new Float32Array((tt+1)*4*3),lt=new Float32Array((tt+1)*4*4),vt=[];for(let R=0;R<2;R++)for(let L=0;L<tt;L++){let O=R*(tt+1)*2+L*2;vt.push(O,O+1,O+2,O+1,O+3,O+2)}Y.setAttribute("position",new ie(St,3)),Y.setAttribute("color",new ie(lt,4)),Y.setIndex(vt);let Qt=R=>new an({transparent:!0,depthWrite:!1,toneMapped:!1,side:Xe,fog:!1,...R}),st=new ue(Y,Qt({vertexColors:!0,depthTest:!1}));st.frustumCulled=!1,st.renderOrder=8,st.visible=!1,n.add(st);let xt=document.createElement("canvas");xt.width=xt.height=64;{let R=xt.getContext("2d");R.fillStyle="#000",R.fillRect(0,0,64,64),R.filter="blur(2px)",R.fillStyle="#fff";for(let L=0;L<5;L++){let O=L*Math.PI*.4;R.beginPath(),R.arc(32+Math.cos(O)*12,32+Math.sin(O)*12,9.5,0,7),R.fill()}}let Ft=new ks(xt),Nt=34,pt=new ni(new Xi(1,1),new an({map:Ft,color:0,blending:Es,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Nt);pt.frustumCulled=!1,pt.visible=!1,n.add(pt);let te=(R,L,O)=>{let J=new Ws,rt=new N(R,L,O),ot=new N,Et=new N(0,0,1),Pt=new be,Ot=new zt,de=[k],Ct=0;J.far=7;for(let ht=0;ht<Nt;ht++){let ee=ht%3,Yt=Math.PI*(ht/Nt*1.7-.35)+ee*.3,Se=[-.36,-.27,-.6][ee];ot.set(-Math.cos(Yt)*Math.cos(Se),Math.sin(Se),-Math.sin(Yt)*Math.cos(Se)).normalize(),J.set(rt,ot);let _e=J.intersectObjects(de,!0).find(Ze=>Ze.object.visible&&Ze.face);if(!_e||_e.distance<.5)continue;Ot.getNormalMatrix(_e.object.matrixWorld);let ne=_e.face.normal.clone().applyMatrix3(Ot).normalize();ne.dot(ot)>0&&ne.negate(),Pt.position.copy(_e.point).addScaledVector(ne,.02),Pt.quaternion.setFromUnitVectors(Et,ne),Pt.rotateZ(ht),Pt.scale.setScalar(Math.min(1.3,.3+_e.distance*.09)),Pt.updateMatrix(),pt.setMatrixAt(Ct++,Pt.matrix)}return pt.count=Ct,pt.instanceMatrix.needsUpdate=!0,Ct},kt=(R,L,O=.02,J=0)=>{let rt=R.h,ot=.01;for(let Et=0;Et<2;Et++)for(let Pt=0;Pt<=tt;Pt++){let Ot=rt*Pt/tt,de=R(Ot),Ct=(R(Math.min(rt,Ot+ot))-R(Math.max(0,Ot-ot)))/(2*ot),ht=Math.hypot(1,Ct),ee=1/ht,Yt=-Ct/ht,Se=L(Ot),_e=Et?-1:1,ne=(Et*(tt+1)+Pt)*2;for(let Ze=0;Ze<2;Ze++){let me=Ze?O*(1+Se*.9):0,Je=(ne+Ze)*3,je=(ne+Ze)*4;St[Je]=_e*(de+.012+ee*me),St[Je+1]=J+Ot+Yt*me,St[Je+2]=0;let sn=Math.floor(Pt/2)%2?1:.35;lt[je]=1,lt[je+1]=1-Se*.22,lt[je+2]=1-Se*.72,lt[je+3]=Se>.6?.95:sn*.85}}Y.attributes.position.needsUpdate=Y.attributes.color.needsUpdate=!0},re=72,I=new ge,dt=new Float32Array((re+1)*2*3),V=new Float32Array((re+1)*2*4),Q=[];for(let R=0;R<re;R++){let L=R*2;Q.push(L,L+1,L+2,L+1,L+3,L+2)}I.setAttribute("position",new ie(dt,3)),I.setAttribute("color",new ie(V,4)),I.setIndex(Q);let ct=new ue(I,Qt({vertexColors:!0}));ct.frustumCulled=!1,ct.renderOrder=7,ct.visible=!1,n.add(ct);let gt=(R,L,O,J)=>{for(let rt=0;rt<=re;rt++){let ot=rt/re*Ah,Et=L(rt/re),Pt=J?J(rt/re):0;for(let Ot=0;Ot<2;Ot++){let de=Et+(Ot?O:-O),Ct=R(de)+.022,ht=(rt*2+Ot)*3,ee=(rt*2+Ot)*4;dt[ht]=Math.cos(ot)*Ct,dt[ht+1]=de,dt[ht+2]=Math.sin(ot)*Ct,V[ee]=1,V[ee+1]=.8+.2*(1-Pt),V[ee+2]=.35+.6*(1-Pt),V[ee+3]=Pt?0:rt%4<2?.8:.3}}I.attributes.position.needsUpdate=I.attributes.color.needsUpdate=!0},qt=new ni(new na(.72,1,28),Qt({color:"#ffe08a"}),16);qt.frustumCulled=!1,qt.renderOrder=7,qt.visible=!1,n.add(qt);let xe=18,Oe=[],oe=[];for(let R=0;R<=26;R++){let L=R/26,O=L*Ah*2.1,J=.05+L*.075;for(let rt of[-1,1])Oe.push(Math.cos(O)*J+.02,Math.sin(O)*J,rt*(.05-.02*L)+L*.05);if(R<26){let rt=R*2;oe.push(rt,rt+1,rt+2,rt+1,rt+3,rt+2)}}let Ee=new ge;Ee.setAttribute("position",new he(Oe,3)),Ee.setIndex(oe),Ee.computeVertexNormals();let Ne=new ni(Ee,new nn({color:"#8d6b52",roughness:.75,side:Xe}),xe);Ne.frustumCulled=!1,Ne.visible=!1,n.add(Ne);let Bn=Array.from({length:xe},()=>({s:0,p:cn(),v:cn(),r:cn(),w:cn(),fly:0})),ir=new Bt,kn=new on,is=new Mn,sr=cn(),Gn=0,ci=R=>{let L=Bn[R];is.set(L.r.x,L.r.y,L.r.z),kn.setFromEuler(is),sr.setScalar(Math.max(1e-4,L.s)),ir.compose(L.p,kn,sr),Ne.setMatrixAt(R,ir),Ne.instanceMatrix.needsUpdate=!0},Qr={mesh:Ne,reset(R){Ne.visible=!0,Ne.material.color.set(["#8d6547","#8f857b","#86472f","#93745c","#d3c8b8"][R]||"#8d6b52");for(let L=0;L<xe;L++)Bn[L].s=0,Bn[L].fly=0,ci(L)},grab(){Gn=(Gn+1)%xe;let R=Bn[Gn];R.fly=0,R.r.set(.3,-.6,Math.random()*2)},grow(R,L,O,J,rt){let ot=Bn[Gn];ot.s=.35+1.5*R,ot.p.set(L+.09,O+.02,J+.1),ot.r.z-=.16,ci(Gn)},drop(R,L,O){let J=Bn[Gn];J.fly=1,J.v.set(.9+Math.random()*1.2,.9+Math.random(),.5+Math.random()*1.1),J.w.set(Math.random()*8-4,Math.random()*8-4,7)},tick(R){for(let L=0;L<xe;L++){let O=Bn[L];if(!O.fly)continue;O.v.y-=11*R,O.p.addScaledVector(O.v,R),O.r.addScaledVector(O.w,R);let J=Math.hypot(O.p.x,O.p.z)<2.3?.08:-1.2;O.p.y<J&&O.v.y<0&&(O.v.y<-1.4?(O.v.y*=-.28,O.v.x*=.5,O.v.z*=.5):(O.fly=0,O.r.x=1.45),O.p.y=J),ci(L)}}},Ci=new Ke({transparent:!0,depthWrite:!1,side:Xe,uniforms:{t:h,k:{value:0},nz:{value:wh()},dk:{value:0}},vertexShader:"varying vec2 u;varying float s;void main(){u=uv;s=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;varying float s;uniform float t,k,dk;uniform sampler2D nz;void main(){float bk=step(s,-7.),x=u.x*(1.5+bk*.4)+s*.37;vec2 w=vec2(texture2D(nz,vec2(x*.5,u.y*.35-t*.42)).r-.5,0.)*(.1+u.y*.35);float n=texture2D(nz,vec2(x*.8,u.y*.24-t*(.4+s*.015))+w).r*.7+texture2D(nz,vec2(x*2.1,u.y*.6-t*.8)+w).r*.3;float e=1.-abs(u.x*2.-1.),h=(.25+k*.9)*mix(.5+.45*smoothstep(.6,.0,e),1.25,bk);n=clamp((n-.5)*2.1+.5,0.,1.);float v=n*1.15+.12-u.y/h;float f=smoothstep(.02,.34,v)*smoothstep(0.,.22,e+n*.12-.06)*smoothstep(0.,.05,u.y);float c1=smoothstep(.12,.75,v);vec3 c=mix(vec3(1.5,.1,.0),vec3(1.9,.46,.02),c1);c=mix(c,vec3(2.3,1.3,.28),smoothstep(.7,1.3,v)*.8);c=mix(c,vec3(.2,.42,1.),dk*.65);gl_FragColor=vec4(c*(.75+k*.7),f*smoothstep(0.,.1,k)*mix(.86,.8,bk));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),Pi=new ge,rr=[],to=[],eo=[];[[-2.4,6.6,4.8],[-3.6,6.8,5.6],[-7.6,6.6,6.4]].forEach(([R,L,O],J)=>{let rt=J*4;rr.push(-L/2,.02,R,L/2,.02,R,-L/2,.3+O,R,L/2,.3+O,R),to.push(0,0,1,0,0,1,1,1),eo.push(rt,rt+1,rt+2,rt+1,rt+3,rt+2)}),Pi.setAttribute("position",new he(rr,3)),Pi.setAttribute("uv",new he(to,2)),Pi.setIndex(eo);let Ii=new ue(Pi,Ci);Ii.renderOrder=3,Ii.visible=!1,n.add(Ii);let w=new Os(s),U={},k=new Re,z=new Re;n.add(k,z),z.visible=!1;let D=R=>{if(U[R])return U[R];let L=Gr[R].e,O=new Tr;O.background=Js(Gr[R].hg);let J=(ot,Et,Pt,Ot,de,Ct,ht)=>{let ee=new ue(new Xi(ot,Et),new an({color:Js(Ct).multiplyScalar(ht),side:2}));ee.position.set(Pt,Ot,de),ee.lookAt(0,1,0),O.add(ee)},rt=R==="night";J(24,24,0,14,0,L[0],1),J(40,40,0,-5,0,L[1],.8);for(let ot of[-7.6,-4.4])for(let Et of[3.2,6.6])J(2.7,2.9,ot,Et,7.4+(ot+7.6)*.5,L[2],rt?2.4:8);return J(6,4,10,4,3,L[3],rt?.8:1.5),J(12,7,-4,4,-12,L[2],rt?.5:1.6),U[R]=w.fromScene(O,.012).texture},$={scene:n,renderer:s,sun:o,hemi:a,fire:l,sky:d,M:c,U:f,puff:T,wheel:it,wg:W,R:mt,L:Ut,tool:$t,bit:ce,tub:Xt,turn:P,liquid:Ht,rip:ze,stream:B,pour:j,ghost:st,outline:kt,ring:ct,hoop:gt,spots:qt,curls:Qr,flame:Ii,fm:Ci,room:k,yard:z,time:h,dust:X,ray:nt,pm:y,place:-1,look:null,dim:1,decos:[],cur:null,preload:R=>r(zr[R]).catch(()=>{}),light(R){if($.look===R)return;$.look=R;let L=Gr[R];f.top.value.set(L.top),f.hor.value.set(L.hor),f.cc.value.set(L.cl),f.sd.value.set(...L.d).normalize(),f.sc.value.set(L.sc),o.color.set(L.sc),a.color.set(L.hs),a.groundColor.set(L.hg),n.fog.color.set(L.fog[0]),n.fog.near=L.fog[1],n.fog.far=L.fog[2],n.environment=D(R),nt.visible=R==="workshop"&&k.visible,X.visible=R!=="night",$.bright($.dim)},petals:pt,petalsAt:te,bright(R){$.dim=R;let L=Gr[$.look];o.intensity=L.si*R,a.intensity=L.hi*(.12+.88*R),n.environmentIntensity=.62*(.1+.9*R),f.lum.value=.1+.9*R,nt.material.uniforms.a.value=.17*R,n.fog.color.set(L.fog[0]).multiplyScalar(.1+.9*R)},focus(R,L,O){let J=Gr[$.look].d;o.target.position.set(R,L,O),o.position.set(R+J[0]*1.6,L+J[1]*1.6,O+J[2]*1.6),X.position.set(R,0,0)},async stage(R){if($.place===R)return;let L=await r(zr[R]);$.cur&&k.remove($.cur),L.traverse(O=>{if(O.isMesh){let J=O.name.split("__")[1],rt=!/shell|garden|far/.test(J)&&!(R===2&&J==="frame");O.material=c,O.castShadow=rt,O.receiveShadow=!0}}),$.cur=L,k.add(L),$.place=R,$.decos=[0,1,2,3].map(O=>L.getObjectByName(`workshop__deco${O}`)).filter(Boolean),$.look=null,$.light(zr[R])},async kilnYard(){if($.kiln)return;let[R,L]=await Promise.all([r("kiln"),r("yard")]);if($.kiln)return;u(R),u(L);let O=Wt(L,"yard__pine"),J=new ni(O.geometry,c,16),rt=new Bt,ot=new on;O.updateMatrix(),O.removeFromParent();for(let Et=0;Et<16;Et++){let Pt=-.25+Et/15*3.64,Ot=30+Et*7%5*5;ot.setFromAxisAngle(cn(0,1,0),Et*2.4),rt.compose(cn(Math.cos(Pt)*Ot,-.3+(Math.sin(Pt)>.4?3:0),-12-Math.sin(Pt)*Ot*.9),ot,cn(1,1,1).multiplyScalar(1.1+Et*3%4*.25)),J.setMatrixAt(Et,rt.clone().multiply(O.matrix))}J.frustumCulled=!1,J.castShadow=!1,L.add(J);for(let Et of["yard__ground"])Wt(L,Et).castShadow=!1;z.add(R,L),$.kiln=R},outside(R){z.visible=Ii.visible=R,k.visible=W.visible=Xt.visible=Ht.visible=!R,$.light(R?"night":zr[$.place]),nt.visible=!R&&$.place===0},heads(R){it.heads.forEach((L,O)=>{L.visible=O===R}),$.head=it.heads[R]},tick(R){h.value+=R;for(let L=0;L<g;L++){let O=M[L];if(O.l<=0){p[L]&&(p[L]=0);continue}O.l-=R,O.v.y-=O.g*R,O.g<3&&O.v.multiplyScalar(1-1.6*R),x[L*3]+=O.v.x*R,x[L*3+1]+=O.v.y*R,x[L*3+2]+=O.v.z*R,x[L*3+1]<O.f&&O.g>3&&(O.l=0);let J=Math.max(0,O.l/O.m);p[L]=O.l>0?O.s+(1-J)*O.k:0,m[L*4+3]=O.a*Math.min(1,J*2)*(O.g<3?Math.min(1,(1-J)*6):1)}},flush(){_.attributes.position.needsUpdate=_.attributes.col.needsUpdate=_.attributes.size.needsUpdate=!0}};return Wt(bt,"tub__tub"),$}var ke=fe*2,Un=fe/4,Th=s=>s-Math.floor(s),An=class{constructor(t){this.g=t,this.W=t.W,this.t=0,this.speed=1.2,this.hold=!1,this.end=0}get P(){return this.g.ptr}enter(){}exit(){}down(){}up(){}btn(){}update(){}auto(){}home(){return[1,1]}center(){return[0,0,0]}},li=class extends An{enter(t){let{g:e,W:n}=this,i=e.job,r=e.T;this.free=i.id==="free",this.s1=e.sc.shape??.8,this.c=new Br().lump(r,e.wall,this.free?1.7:1.3),this.falls=0,this.strokes=0,this.fall=-1,this.open=0,this.hy=.1,this.hot=0,this.hold=!0,this.speed=this.c.size*.95,this.rough=.75,this.seen=0,this.mt=0,this.cen=i.id==="cup"||t?1:0,t&&(this.c.back({R:t.R.map(o=>o/1e3),Y:t.Y.map(o=>o/1e3),m:t.m.map(o=>o/1e6),o:1}),this.strokes=3),this.last=this.c.snap(),e.pot.g.position.set(0,0,0),e.pot.ref=r.max,e.pot.state(1,0,0),e.pot.ridge=.4,e.pot.sync(),this.draw(),e.view([0,Math.max(r.h,.9)*.5-.02,0],r.max*2+1.25,Math.max(r.h,.8)+.42,.2),n.ghost.visible=!this.free,e.audio.loop("wheelsnd",.5),this.buttons()}home(){return this.cen<1?[this.c.at(this.c.R,this.c.H*.4),this.c.H*.4]:[this.c.at(this.c.R,.12),.12]}buttons(){let{g:t}=this,e=[];t.job.id!=="cup"&&e.push(["water","water"]),e.push(["again","again"],["done","done",this.ready()?2:0]),t.ui.btns(e)}ready(){return this.c.o>=1&&(this.free?this.strokes>0:this.mt>=.5)}btn(t){let{g:e,c:n}=this;this.fall>=0||(t==="water"?this.splash():t==="again"?(this.c=new Br().lump(e.T,e.wall,this.free?1.7:1.3),this.last=this.c.snap(),this.mt=0,this.wasReady=0,this.cen=e.job.id==="cup"?1:0,e.hintFor(this.cen?"open":"center"),e.audio.play("slap",.7),this.buttons()):t==="done"&&this.ready()&&e.next())}splash(){let{c:t,W:e,g:n}=this;t.wet=1,this.drip=.7,n.audio.play("water",.7);for(let i=0;i<26;i++){let r=Math.random()*ke,o=t.at(t.R,t.H)*1.05;e.puff(Math.cos(r)*o,t.H+.35+Math.random()*.5,Math.sin(r)*o,0,-1,0,.7,.05,.75,.85,.9,.8,9,0,-.1)}}down(){this.fresh=!0}up(){let{c:t,g:e}=this;this.fall>=0||t.o<1||this.touched&&(t.remesh(),this.last=t.snap(),this.strokes++,this.touched=!1,e.partClay(t))}update(t){let{g:e,c:n,W:i,P:r}=this,o=e.T,a=e.job,l=e.store.data.up;n.dry=e.job.dry*(l.sponge?.6:1);let c=!1,h=0;if(e.rot+=t*8.2,this.fall>=0){this.fall+=t;let m=this.fall;e.pot.U.cr.value=m<1.35?Gt(0,.35,m)*(1+.12*Math.sin(Math.min(m,.7)*22)*Math.exp(-m*5)):1-Gt(1.35,1.7,m),m>1.35&&!this.mended&&(this.mended=1,n.back(this.last),n.wet=1,e.audio.play("slap",.8),this.draw()),m>1.7&&(this.fall=-1,e.pot.U.cr.value=0,r.on=!1),i.R.visible=i.L.visible=!1;return}if(this.cen<1){let m=e.pot.U.wb.value,p=Math.abs(r.wx-(this.cx??r.wx))+Math.abs(r.wy-(this.cy??r.wy));if(this.cx=r.wx,this.cy=r.wy,this.mvv=Tt(this.mvv||0,p/t,t*6),this.hot=ft(this.hot+(r.on?8:-5)*t,0,1),r.on){if(this.cen=Math.min(1,this.cen+t*.36*ft(1.25-this.mvv*.45,.15,1)),this.sq||(this.sq=1,e.audio.loop("clay",.5)),(this.pf=(this.pf||0)+t)>.07){this.pf=0;let F=n.at(n.R,.4*n.H),Z=Math.random();i.puff(F*.98,n.H*(.2+Z*.4),.1,.6+Z*1.4,.5+Math.random(),.5+Math.random(),.55,.02+Z*.03,.42,.31,.22,.95,7,0,-.1)}e.shake=Math.max(e.shake||0,.05*(1-this.cen))}else this.cx=this.cy=null,this.sq&&(this.sq=0,e.audio.stop("clay")),this.cen=Math.max(0,this.cen-t*.05);let M=(1-this.cen)**1.3;m.x=M*.2*n.size,m.z=M*.1;let _=n.at(n.R,n.H*.4),y=this.hot,C=Math.cos(e.rot)*m.x*.5,E=i.R,T=i.L;E.visible=T.visible=!0,E.position.set(_+(1-y)*.9+.02+C*y,n.H*.42,.14),E.rotation.set(.12,-.42,.26),E.scale.setScalar(.8),T.position.set(-_-(1-y)*.9-.02+C*y,n.H*.42,.14),T.rotation.set(.12,.42,-.26),T.scale.set(-.8,.8,.8),this.cen>=1&&(m.x=m.z=0,this.sq=0,e.audio.stop("clay"),e.audio.play("ding",.6),e.shake=.12,r.on=!1,this.hot=0,this.wipe=.35,e.hintFor("open")),this.t+=t,e.even&&(this.draw(),e.ui.section(n,this.free?null:o,n.wet,0));return}if(this.wipe>0&&(this.wipe-=t,e.auto&&(r.on=!1)),r.on){c=!0;let m=n.size*2.3;if(n.o<1){let p=n.o;n.open(t/1.05),h=.02,this.hy=n.H*Tt(1,.75,n.o),this.hx=Tt(.12,n.at(n.R,this.hy)*.6,n.o),p===0&&e.audio.play("squish",.7),n.o>=1&&(n.remesh(),this.last=n.snap(),e.audio.play("pop",.5),this.fresh=!0,e.hintDone("open"))}else{this.fresh&&(this.fresh=!1,this.hy=ft(r.wy,.05,n.H),this.r0=n.at(n.R,this.hy),this.x0=r.wx*r.out,this.touched=!0);let p=Math.max(.05,r.wy),M=this.hy;this.hy=ft(this.hy+ft(p-this.hy,-m*t,m*t),.05,n.H);let _=this.hy-M;p>n.H&&this.hy>=n.H-1e-4&&(_=m*t*Math.min(1,(p-n.H)*5)*.8);let C=Math.max(.17,this.r0+(r.wx*r.out-this.x0)-.028*n.size),E=C;if(!this.free){let F=o(Math.min(this.hy,o.h)),Z=(C-F)/(n.size*.62);E=Tt(C,F,e.job.help*Math.exp(-Z*Z))}let T=n.H;h=n.hand(this.hy,E,_,t,{cap:this.free?o.h*1.5:o.h,pull:a.pull}),this.sp=Math.abs(_)/t,n.H>T+1e-5&&(this.rise=.3),this.rough=ft(this.rough+(_>0?t*.4:-t*.25),l.rib?.12:.4,l.rib?.35:.85),e.pot.ridge=Tt(e.pot.ridge,this.rough,t*2),this.mt=this.free?1:n.match(o)}if(this.hot=Math.min(1,this.hot+t*8),(this.pf=(this.pf||0)+t*(.35+h*260))>.05){this.pf=0;let p=n.at(n.R,this.hy),M=Math.random();i.puff(p*.98,this.hy+(M-.5)*.08,.1,.5+M*1.3,.4+Math.random()*.9,.5+Math.random(),.55,.018+M*.03,.42,.31,.22,.95,7,0,-.1)}}else this.hot=Math.max(0,this.hot-t*5);let u=c&&n.o>0&&h>4e-4;u&&!this.sq?(this.sq=1,e.audio.loop("clay",.55)):!u&&this.sq&&(this.sqt=(this.sqt||0)+t)>.12&&(this.sq=0,this.sqt=0,e.audio.stop("clay"));let f=e.up.wheel,d=n.o>=1?n.shake(t,c,this.sp||0,[1,.72,.52][f]*(e.job.id==="cup"?.45:1)):0;this.sp=0;let g=d*d*.16*n.size;if(e.pot.U.wb.value.x=g,e.pot.U.wb.value.z=d*d*.09,d>.55&&!this.wn&&(this.wn=1,e.audio.play("wobble",.6),e.toastFor("wob",6)),d<.3&&(this.wn=0),d>=1){this.fall=0,this.mended=0,this.falls++,this.touched=!1,e.audio.play("flop",1),e.audio.stop("clay"),this.sq=0,e.shake=.35,e.toastFor("fall",0);for(let m=0;m<40;m++){let p=Math.random()*ke;i.puff(Math.cos(p)*.5,.3+Math.random()*n.H*.5,Math.sin(p)*.5,Math.cos(p)*3,1.5+Math.random()*3,Math.sin(p)*3,.8,.05+Math.random()*.06,.45,.34,.25,1,9,0,-.1)}return}n.wet<.22&&n.o>=1&&e.job.id!=="cup"&&e.toastFor("dry",7);let x=this.ready();!!this.wasReady!==x&&(this.wasReady=x,this.buttons()),x&&this.mt>=.86&&!this.good&&(this.good=1,e.audio.play("ding",.5),e.ui.pulse("done")),this.mt<.8&&(this.good=0),this.t+=t,e.even&&this.draw(),this.hands(c,t),e.even&&e.ui.section(n,this.free?null:o,n.wet,this.mt)}draw(){let{g:t,c:e,W:n}=this,i=t.T;t.pot.fromClay(e),t.pot.U.st.value.x=Tt(.35,1,e.wet),this.free||n.outline(i,r=>e.o<1||r>e.H+.03?0:ft(1.35-Math.abs(e.at(e.R,r)-i(r))/(e.size*.065),0,1),.013*e.size)}hands(t,e){let{W:n,c:i,hot:r}=this,o=n.R,a=n.L,l=r*r*(3-2*r);o.visible=!0;let c=i.o<1,h=i.at(i.R,this.hy),u=this.hy;if(c){o.position.set(Tt(1.5,this.hx||.1,l),Tt(i.H+.9,i.H*(1-.35*i.o),l),.08),o.rotation.set(0,-.35,.85),a.visible=!1,o.scale.setScalar(.8);return}let f=i.wob*.05*Math.sin(this.t*50);o.position.set(h+(1-l)*.7+.01+f,u+(1-l)*.12,.12),o.rotation.set(.12,-.42,.26),o.scale.setScalar(.8);let d=i.at(i.r,u);a.visible=t&&d>.36&&i.at(i.r,i.H)>.42,a.visible&&(a.position.set(d-.03+f,u+.02,-.12),a.rotation.set(0,2.2,1.12),a.scale.set(.8,.8,-.8))}score(){return ft(this.mt*.82+this.c.evenness()*.2-Math.min(.12,this.falls*.03),0,1)}exit(){let{g:t,W:e,c:n}=this;this.sq&&t.audio.stop("clay"),e.R.visible=e.L.visible=e.ghost.visible=!1,t.audio.stop("wheelsnd"),n.remesh(),t.pot.U.wb.value.x=t.pot.U.wb.value.z=0,t.pot.keep(n),t.pot.wall=Math.min(t.pot.wall,20),t.pot.fromClay(n);let i=this.free?1:this.score();t.sc.shape=t.mate?(this.s1+i)/2:i,t.pot2.g.visible=!1,t.stat.falls=this.falls}auto(t,e){let{c:n,g:i,P:r}=this,o=i.T;if(this.fall>=0)return;let a=this.b||(this.b={s:0,w:0});if(this.cen<1){r.on=!0,r.wx=1,r.wy=.4;return}if(n.o<1){r.on=!(this.wipe>0);return}if(a.w>0){a.w-=t,r.on&&(r.on=!1,this.up());return}if(n.wet<.3&&i.job.id!=="cup"){this.splash(),a.w=.3;return}if(a.done){this.ready()&&i.next();return}if(!r.on||a.y==null){r.on&&this.up(),a.y=.06;let h=n.at(n.R,.06);a.x=h,r.on=!0,r.out=1,r.wx=h,r.wy=a.y,this.down(),a.s++,a.n=(Math.random()-.5)*(1-e)*.7;return}let l=Math.max(.5,o.h*.62);a.y+=l*t,r.wy=a.y;let c=o(Math.min(a.y,o.h));r.wx=c+.028*n.size+a.n*n.size*Math.sin(a.y*4)*.5,a.y>(n.H<o.h*.97?n.H+.12:n.H)&&(a.w=.32,(this.mt>.8+e*.13&&n.H>o.h*.95||a.s>30)&&(a.done=1))}},Wr=class extends An{enter(){let{g:t}=this,e=t.pot.H;this.k=0,this.lift=0,t.view([0,e*.4,0],t.R*2+2.2,e+.9,.16),this.W.tool.wire.visible=!0,t.ui.btns([]),this.speed=2.2,this.hold=!0,this.home=()=>[2,0]}down(){this.x=this.P.wx}update(t){let{g:e,W:n,P:i}=this,r=n.tool.wire,o=e.R+1.6;if(e.rot+=t*(this.lift?0:3),this.lift){this.lift+=t;let a=this.lift;e.pot.g.position.y=Math.sin(Math.min(1,a/.9)*fe)*.35,e.pot.U.st.value.x=Tt(1,0,Gt(.2,1.1,a)),r.position.x=-o-a*4,a>1.15&&e.next()}else{if(i.on){let a=Math.abs(i.wx-this.x);this.x=i.wx,this.k=Math.min(1,this.k+Math.min(a,.3)/(e.R*1.9+.4)),a>.004&&!this.s&&(this.s=1,e.audio.play("wire",.8))}r.position.set(Tt(o,-o,this.k),.03,.2),r.rotation.y=fe/2,this.k>=1&&(this.lift=.001,e.audio.play("snap",.7))}}exit(){this.W.tool.wire.visible=!1,this.g.pot.g.position.y=0,this.g.pot.state(0,0,0),this.g.pot.ridge=Math.min(this.g.pot.ridge,.6)}auto(t){let{P:e}=this;e.on||(e.on=!0,e.wx=2,this.down()),e.wx-=t*3}},Nn=28,wa=class extends An{enter(){let{g:t,W:e}=this,n=t.pot,i=this.H=n.H;this.raw=n.F,this.I0=n.I,this.sz=Math.max(.8,Math.min(1.5,t.R)),this.top=Math.min(i*.52,1.5),this.E=new Float32Array(Nn+1),this.th=.17*this.sz,this.sum0=0;let r=t.job.id==="free"?null:t.T;this.F0=a=>{let l=this.raw(a);if(!r)return l;let c=.9*(1-Gt(.45,1,a/this.top));return c>0?Math.min(l,Tt(l,r(a/i*r.h),c)):l};for(let a=0;a<=Nn;a++){let l=a/Nn;this.E[a]=this.raw(l*this.top)-this.F0(l*this.top)+this.th*(1-Gt(.62,1,l))*(.86+.14*Math.sin(l*19)),this.sum0+=this.E[a]}this.k=0,this.over=0,this.speed=.9,this.ci=0,this.cg=-1,this.idle=0,this.done=0,n.g.rotation.x=fe,n.g.position.y=i,n.state(.14,0,0),this.shape(),t.view([0,i*.5,0],t.R*2+1.3,i+.8,.16),t.audio.loop("slow",.4),t.ui.btns([]),t.hintFor("trim"),e.curls.reset(n.bodyI),e.ghost.visible=!0;let o=a=>this.F0(ft(i-a,0,i));o.h=i,this.T=o}home(){return[this.g.R*.7,this.H*.93]}e(t){let e=t/this.top*Nn;if(e>=Nn)return 0;let n=Math.max(0,e|0),i=Math.max(0,e-n);return Tt(this.E[n],this.E[n+1],i)}shape(){let{g:t}=this;t.pot.path(this.H,e=>this.F0(e)+this.e(e),this.I0,.1)}update(t){let{g:e,W:n,P:i,H:r,E:o}=this;this.t+=t,e.rot+=t*(this.done?2:5.4);let a=0,l=ft(i.wy,r-this.top-.1,r-.02),c=r-l;if(this.y=i.on&&!this.done?Tt(this.y??c,c,Math.min(1,t*16)):this.y??this.top*.4,i.on&&!this.done){let p=.085*this.sz,M=.27*this.sz*t,_=0;for(let y=0;y<=Nn;y++){let C=(y/Nn*this.top-this.y)/p,E=Math.exp(-C*C);if(E>.02){let T=o[y]>0?Math.min(o[y],M*E):0;T>0?(o[y]-=T,a+=T):E>.5&&this.y<this.top*.62&&(o[y]=Math.max(-.05,o[y]-M*E*.018),this.over+=t/Nn)}_+=Math.max(0,o[y])}if(this.k=1-_/this.sum0,e.pot.ridge=Tt(e.pot.ridge,.22,t*.35),a/=M*2,this.k>.965){this.done=.001,e.audio.play("ding",.7);for(let y=0;y<=Nn;y++)o[y]=Math.min(o[y],0)}}let h=this.F0(this.y)+Math.max(0,this.e(this.y)),u=Math.cos(Un)*h,f=Math.sin(Un)*h;this.cut=Tt(this.cut||0,Math.min(1,a),Math.min(1,t*14)),this.cut>.12?(this.cg<0&&(this.cg=0,n.curls.grab()),this.cg+=t*(.8+this.cut),n.curls.grow(Math.min(1,this.cg/.75),u,r-this.y,f,this.t),this.cg>.75&&(this.cg=-1,n.curls.drop(u,r-this.y,f),e.audio.play("snap",.12)),(this.pf=(this.pf||0)+t)>.06&&(this.pf=0,n.puff(u,r-this.y,f,.9+Math.random(),.5+Math.random(),1,.6,.03,.62,.5,.4,.9,7))):this.cg>=0&&(this.cg=-1,n.curls.drop(u,r-this.y,f)),n.curls.tick(t);let d=this.cut>.1;if(d!==!!this.sq&&(this.sq=d,d?e.audio.loop("scrape",.6):e.audio.stop("scrape")),e.shakeSoft=d,this.done&&(this.done+=t,this.done>.9)){e.next();return}let g=n.tool.knife;g.visible=!this.done;let x=i.on?0:.38,m=h+x;g.position.set(Math.cos(Un)*m,r-this.y+(d?Math.sin(this.t*60)*.006:0),Math.sin(Un)*m),g.rotation.set(0,-Un,.4,"YXZ"),g.scale.setScalar(.85),e.even&&(this.shape(),n.outline(this.T,p=>this.done||r-p>this.top?0:ft(1-this.e(r-p)/(this.th*.4),0,1),.012*this.sz),n.ghost.visible=!this.done)}exit(){let{g:t,W:e,E:n}=this,i=t.pot;t.audio.stop("slow"),t.audio.stop("scrape"),e.tool.knife.visible=e.ghost.visible=!1,e.curls.mesh.visible=!1,t.shakeSoft=!1;let r=i.pts.length-1,o=i.pts.map((a,l)=>Math.round((this.F0(l/r*this.H)+Math.min(0,this.e(l/r*this.H)))*100));i.g.rotation.x=0,i.g.position.y=0,i.fromPts(o,i.hh,i.wall),i.state(0,0,0),t.sc.trim=ft(1.03-this.over*.35,0,1)}auto(t,e){let{P:n,E:i,H:r}=this;if(this.done){n.on=!1;return}let o=0;for(let a=1;a<=Nn;a++)i[a]>i[o]&&(o=a);n.on||(n.on=!0,n.wy=r-this.top*.4,n.wx=this.g.R*.7),this.ab=this.ab??o,i[this.ab]<this.th*(.25-e*.2)&&(this.ab=o),n.wy+=ft(r-this.ab/Nn*this.top-n.wy,-t*.9,t*.9)}},ba={line:"knife",comb:"knife",white:"bristle",flower:"stamp",leaf:"stamp",crane:"stamp",hole:"stamp"},js=class extends An{enter(){let{g:t}=this;this.free=t.job.id==="free",this.i=0,this.pts=[],this.miss=0,this.vy=0,t.pot.state(.12,0,0),t.view([0,t.pot.H*.5,0],t.R*2+1,t.pot.H+.7,.14),t.audio.loop("slow",.35),this.set(),this.speed=.7,this.spin=0}home(){return[q_(this.g),this.d?this.d.y*this.g.pot.H*.8:this.g.pot.H/2]}get d(){return this.free?null:this.g.job.deco[this.i]}set(){let{g:t,W:e,d:n}=this;for(let i in e.tool)e.tool[i].visible=!1;e.ring.visible=e.spots.visible=!1,this.cov=new Uint8Array(64),this.n=0,this.err=0,this.hit=[],this.tl=n?n.tool:t.carveTool||"line",this.model=e.tool[ba[this.tl]],n?(n.k==="band"?(e.ring.visible=!0,this.guide()):(e.spots.visible=!0,this.place()),t.ui.btns([]),t.hintFor(n.wave?"wave":n.k==="band"?"band":"dots")):t.ui.btns([...["line","comb","white","flower","leaf","hole","crane"].map(i=>["t_"+i,"mk_"+i,i===this.tl?3:1]),["done","done",2]])}btn(t){let{g:e}=this;t==="done"?e.next():t.startsWith("t_")&&(e.carveTool=t.slice(2),e.audio.play("tap",.5),this.set())}gy(t){let{d:e}=this;return e.y+(e.wave?e.wave*Math.sin(t*ke*6):0)}guide(){let{g:t,W:e,d:n}=this;e.hoop(t.pot.F,i=>this.gy(i)*t.pot.H,.02+t.R*.008,i=>this.cov[Math.floor(i*64)%64]?1:0)}place(){let{g:t,W:e,d:n}=this,i=e.sun.matrix.clone(),r=e.spots,o=this.m4||(this.m4=i),a=this.v3||(this.v3=e.sun.position.clone()),l=this.s3||(this.s3=a.clone()),c=this.q4||(this.q4=r.quaternion.clone()),h=t.pot.H,u=n.y*h,f=t.pot.F(u)+.03,d=Math.atan2(t.pot.F(u+.02)-t.pot.F(u-.02),.04),g=.12+t.R*.03;for(let x=0;x<n.n;x++){let m=(x+n.o)/n.n*ke;a.set(Math.cos(m)*f,u,Math.sin(m)*f),this.e3||(this.e3=e.R.rotation.clone()),this.e3.set(d,fe/2-m,0,"YXZ"),c.setFromEuler(this.e3),l.setScalar(this.hit[x]?1e-4:g),o.compose(a,c,l),r.setMatrixAt(x,o)}r.count=n.n,r.instanceMatrix.needsUpdate=!0}near(){let{g:t,d:e,P:n}=this,i=-1,r=9;for(let o=0;o<e.n;o++){if(this.hit[o])continue;let a=(o+e.o)/e.n*ke-t.rot,l=e.y*t.pot.H,c=t.pot.F(l);if(Math.sin(a)<.15)continue;let h=Math.cos(a)*c,u=Math.hypot(h-n.wx,(l-n.wy)*.9);u<r&&(r=u,i=o)}return[i,r]}down(t){let{g:e,d:n,P:i}=this;if(n&&n.k==="dots"){let r=i.wy;t&&(i.wy-=e.lift);let[o,a]=this.near(),l=Math.max(.3,e.R*.3);o>=0&&a<l?this.stamp(o,a/l):this.dragging=i.wx,i.wy=r}else if(!n&&ba[this.tl]==="stamp"){let r=i.wy;t&&(i.wy-=e.lift);let o=ft(i.wy,.08,e.pot.H*.94),a=e.pot.F(o),l=Math.acos(ft(i.wx/a,-.95,.95));e.pot.mark((l+e.rot)/ke,o/e.pot.H,this.tl),this.fx(l,o),i.wy=r}}fx(t,e){let{g:n,W:i}=this,r=n.pot.F(e);this.jab=1,this.ja=t,this.jy=e,n.audio.play(this.tl==="hole"?"punch":"stamp",.8);for(let o=0;o<9;o++)i.puff(Math.cos(t)*r,e,Math.sin(t)*r,Math.cos(t)*1.4+Math.random()-.5,Math.random()*1.5,Math.sin(t)*1.4,.7,.04,.75,.62,.5,.9,7,0,0)}stamp(t,e){let{g:n,d:i}=this,r=(t+i.o)/i.n*ke;this.hit[t]=1,this.n++,this.err+=e*e,n.pot.mark(r/ke+(Math.random()-.5)*.012*e,i.y+(Math.random()-.5)*.03*e,i.tool),this.fx(r-n.rot,i.y*n.pot.H),this.place(),this.n>=i.n&&this.stepDone(ft(1.05-this.err/this.n*.5,0,1))}stepDone(t){this.pts.push(t),this.wait=.55,this.g.audio.play("ding",.6)}update(t){let{g:e,W:n,P:i,d:r}=this;this.t+=t;let o=r?r.k==="band":ba[this.tl]!=="stamp";i.on&&this.dragging!=null?(e.rot-=(i.wx-this.dragging)/e.R,this.dragging=i.wx):(i.on||(this.dragging=null),e.rot+=t*(this.wait>0?.3:o?r?.wave?1.05:2.4:e.bot?1.5:.62)),this.jab=Math.max(0,(this.jab||0)-t*4);let l=e.pot.H,c=ft(i.wy,.05,l*.985),h=!1;if(this.wait>0){if(this.wait-=t,this.wait<=0){if(this.i++,this.i>=e.job.deco.length){e.next();return}e.partSave(),this.set()}}else if(o&&i.on){h=!0;let M=Th((Un+e.rot)/ke);if(r){let y=this.gy(M)*l,C=c-y;Math.abs(C)<.16+e.R*.05&&(c=y+C*(r.wave?.45:.3))}let _=Math.max(1,Math.ceil(t*2.4/.035));for(let y=0;y<_;y++)e.pot.mark(M-y/_*t*2.4/ke,c/l,this.tl);if(r){let y=Math.abs(c/l-this.gy(M))*l,C=Math.floor(M*64)%64,E=.075+e.R*.02;if(y<E)for(let T=0;T<2;T++){let F=(C+64-T)%64;this.cov[F]||(this.cov[F]=1,this.n++,this.err+=y/E)}else this.miss+=t;e.even&&this.guide(),this.n>=62&&this.stepDone(ft(1.08-this.err/this.n*.3-this.miss*.06,0,1))}if((this.pf=(this.pf||0)+t)>.05){this.pf=0;let y=e.pot.F(c);n.puff(Math.cos(Un)*y,c,Math.sin(Un)*y,.6+Math.random(),.3+Math.random(),.8,.7,.035,this.tl==="white"?.95:.7,this.tl==="white"?.93:.56,this.tl==="white"?.88:.42,.95,7,0,0)}}h!==!!this.sq&&(this.sq=h,h?e.audio.loop("scrape",this.tl==="white"?.3:.55):e.audio.stop("scrape"));let u=this.model,f=ba[this.tl]==="stamp";u.visible=f?this.jab>.02:!0;let d=f&&this.ja||Un,g=f?this.jy||0:h?c:this.my??(this.my=l*.6),x=f?.02+(1-this.jab)**2*.8:h?.01:.35;this.my=g;let m=e.pot.F(g)+x,p=f?0:.4;u.position.set(Math.cos(d)*m,g,Math.sin(d)*m),u.rotation.set(0,-d,f?-fe/2:p,"YXZ"),u.scale.setScalar(f?.6:.75),e.even&&e.pot.sync()}exit(){let{g:t,W:e}=this;t.audio.stop("slow"),t.audio.stop("scrape"),e.ring.visible=e.spots.visible=!1;for(let n in e.tool)e.tool[n].visible=!1;this.free||(t.sc.carve=this.pts.reduce((n,i)=>n+i,0)/Math.max(1,this.pts.length))}auto(t,e){let{g:n,d:i,P:r}=this;if(this.wait>0){r.on=!1;return}if(!i){this.fb=(this.fb||0)+t,r.on=this.fb<2.8,r.wx=1,r.wy=n.pot.H*.6,this.fb>3&&n.next();return}if(i.k==="band")r.on=!0,r.wx=1,r.wy=this.gy(Th((Un+n.rot)/ke))*n.pot.H+Math.sin(this.t*3)*(1-e)*.2;else{if(this.cd=(this.cd||0)-t,r.on=!1,this.cd>0)return;for(let o=0;o<i.n;o++)if(!this.hit[o]){let a=(o+i.o)/i.n*ke-n.rot;if(Math.sin(a)>.93){r.wx=Math.cos(a)*n.pot.F(i.y*n.pot.H)+(Math.random()-.5)*(1-e)*.4,r.wy=i.y*n.pot.H,this.down(),this.cd=.28;break}}}}},q_=s=>s.R*.7,Xr=class extends An{enter(){let{g:t}=this;t.pot.parts([]),this.i=0,this.err=0,t.rot=0,this.speed=1.4,t.view([.1,t.pot.H*.55,0],t.R*2+2.9,t.pot.H+1.3,.16),t.ui.btns([]),this.want=[[0,0,.42],[1,fe,.8]],this.set()}home(){return[this.x,this.y]}set(){let{g:t,W:e}=this,[n,i,r]=this.want[this.i];t.pot.parts([...t.pot.plist.slice(0,this.i),[n,i,r]]),this.m=t.pot.pm[this.i],this.s=Math.cos(i),this.x=this.s*(t.R+1),this.y=t.pot.H+.55,this.gap=0,e.spots.visible=!0;let o=e.spots,a=t.pot.F(r*t.pot.H);o.count=1;let l=this.m.matrix.clone();l.makeRotationY(fe/2),l.scale({x:.3,y:.3,z:.3}),l.setPosition(this.s*(a+.05),r*t.pot.H,0),o.setMatrixAt(0,l),o.instanceMatrix.needsUpdate=!0,t.hintFor(n?"handle":"spout"),this.pose()}pose(){let{g:t}=this,[,e,n]=this.want[this.i],i=t.pot.F(n*t.pot.H);this.m.position.set(this.x-this.s*i,this.y-n*t.pot.H,0),this.m.rotation.y=-e}down(){this.gx=this.P.wx-this.x,this.gyy=this.P.wy-this.y}update(t){let{g:e,W:n,P:i}=this,[,,r]=this.want[this.i],o=r*e.pot.H,a=e.pot.F(o);if(this.t+=t,this.gap>0){this.gap-=t;let h=this.gap/.5;this.m.scale.set(1+Math.sin(h*12)*.12*h,1-Math.sin(h*12)*.1*h,1),this.gap<=0&&(this.m.scale.set(1,1,1),this.i++,this.i>1?e.next():this.set());return}i.on&&(this.x=Tt(this.x,i.wx-this.gx,Math.min(1,t*18)),this.y=Tt(this.y,i.wy-this.gyy,Math.min(1,t*18))),this.x=this.s*Math.max(a-.02,this.s*this.x);let l=this.s*this.x-a,c=Math.abs(this.y-o);if(l<.16&&c<.5){let h=Math.min(1,c/.42);this.err+=h;let u=ft(this.y/e.pot.H,.2,.88),f=e.pot.plist.slice(0,this.i);f.push([this.want[this.i][0],this.want[this.i][1],Tt(r,u,.7)]),e.pot.parts(f),this.m=e.pot.pm[this.i],this.gap=.5,e.audio.play("squish",.9),n.spots.visible=!1;for(let d=0;d<14;d++)n.puff(this.s*a,o,.1,this.s*1+Math.random()-.5,Math.random()*2,1,.6,.05,.6,.5,.42,.9,7,0,0);return}this.pose(),i.on||(this.m.position.y+=Math.sin(this.t*3)*.02)}exit(){this.W.spots.visible=!1,this.g.sc.carve=ft(1.05-this.err*.3,0,1)}auto(t,e){let{g:n,P:i}=this,[,,r]=this.want[this.i];if(this.gap>0){i.on=!1,this.bs=0;return}i.on||(i.on=!0,i.wx=this.x,i.wy=this.y,this.down()),this.bs=(this.bs||0)+t;let o=r*n.pot.H+(1-e)*.3;i.wy+=ft(o-i.wy,-t*1.5,t*1.5),Math.abs(i.wy-o)<.05&&(i.wx-=this.s*t*1.3)}},Ri=class extends An{enter(){let{g:t}=this,e=t.pot,n=t.pot2;this.half=e.pts.slice(),this.hh=e.hh;let i=t.mate;this.top=i&&i.p.length===this.half.length?i.p:this.half,n.body(e.bodyI),n.ref=e.ref,n.wipe(),n.bare(),n.parts([]),n.ridge=e.ridge,n.fromPts(this.top,this.hh,e.wall),n.state(.15,0,0),n.g.visible=!0,n.g.rotation.x=fe,this.H=this.hh/100,this.y=this.H+1.5,this.s=0,this.k=0,this.speed=1.2,t.view([0,this.H,0],t.R*2+1,this.H*2+1.7,.1),t.ui.btns([]),t.hintFor("join")}home(){return[0,2]}down(){this.py=this.P.wy}update(t){let{g:e,W:n,P:i,H:r}=this,o=e.pot2.g;if(this.t+=t,this.s){e.rot+=t*7;let a=i.on&&Math.abs(i.wy-r)<.55;if(a!==!!this.sq&&(this.sq=a,a?e.audio.loop("clay",.5):e.audio.stop("clay")),a){this.k=Math.min(1,this.k+t/3.2),n.R.visible=!0;let l=e.pot.F(i.wy);if(n.R.position.set(l+.01,i.wy,.12),n.R.rotation.set(.12,-.42,.2),e.even){let c=e.pot.cd,h=e.pot.L,u=h.ch*.44|0,f=h.ch*.56|0;for(let x=u*h.cw*4;x<f*h.cw*4;x+=4)c[x]!==128&&(c[x]+=Math.sign(128-c[x])*Math.min(3,Math.abs(128-c[x])));e.pot.dirtyC=!0;let d=this.half.length-1,g=.88*Gt(0,.9,this.k);for(let x=0;x<this.pts.length;x++)this.pts[x]=Tt(this.flat[x],this.round[x],g);this.pts[d]+=3*(1-this.k),e.pot.fromPts(this.pts,this.hh*2,e.pot.wall)}(this.pf=(this.pf||0)+t)>.06&&(this.pf=0,n.puff(l,i.wy,.1,1,1,1,.5,.035,.8,.76,.7,.9,7,0,0))}else n.R.visible=!1;this.k>=1&&(e.audio.play("ding",.7),e.next())}else{i.on&&(this.y-=ft(this.py-i.wy,-.12,.08),this.py=i.wy),this.y=ft(this.y,r,r+1.6);let a=(this.y-r)/1.5,l=Math.sin(this.t*1.9)*.34*Math.min(1,.25+a);if(o.position.set(l,this.y+r,0),o.rotation.z=l*.12,e.rot+=t*.5,this.y<=r+.004){this.off=Math.abs(l),this.s=1,e.audio.play("thud",.9),e.shake=.12,o.visible=!1,this.pts=[...this.half,...this.top.slice(0,-1).reverse()],this.flat=this.pts.slice(),this.round=this.pts.map((h,u)=>{let f=this.half.length-1,d=u<=f?u/f:(2*f-u)/f;return e.T(d*e.T.h)*100});let c=this.half.length-1;this.pts[c]+=3,e.pot.fromPts(this.pts,this.hh*2,e.pot.wall),e.pot.pts=this.pts;for(let h=0;h<90;h++)e.pot.mark(h/90,.5,"line");e.hintFor("seam"),e.audio.loop("wheelsnd",.4),this.speed=.8}}e.pot.sync()}exit(){let{g:t}=this;t.audio.stop("wheelsnd"),t.audio.stop("clay"),this.W.R.visible=!1,t.pot2.g.visible=!1,t.pot.log=[],t.pot.seen=new Set,t.sc.carve=ft(1.05-this.off*1.7,0,1),t.pot.state(0,0,0)}auto(t,e){let{P:n,H:i}=this;if(n.on||(n.on=!0,n.wy=3,this.down()),this.s)n.wy=i;else{if(this.y<i+.12&&Math.abs(Math.sin(this.t*1.9))>.3&&e>.4)return;n.wy-=t*.8}}},Qi=-.16,ts=class extends An{enter(){let{g:t,W:e}=this;this.i=0,this.free=t.job.id==="free",this.pts=[],e.turn.visible=!1,t.pot.g.position.set(22,0,-2),t.pot.g.rotation.x=fe,t.rot=.5,this.speed=1.3,t.pot.state(0,1,0),t.pot.U.gin.value=0,t.view([22,Math.max(1,t.pot.H*.62),-2],Math.max(t.R*2+1.6,4.4),t.pot.H*1.65+1.5,.34),this.set()}center(){return[22,0,-2]}home(){return[0,2]}set(){let{g:t,W:e}=this,n=t.job.glaze[this.i];this.gl=n?ln[n[0]]:t.freeGlaze??1,this.lo=n?n[1]:.15,t.pot.glaze(this.i,this.gl),e.liquid.material.color.set(Ie[this.gl].raw),this.ry=.75,this.reach=0,this.th=0,this.out=0,this.was=0,e.ring.visible=!!n,this.guide(),this.free?this.buttons():t.ui.btns([]),t.hintFor(this.i?"dip2":"dip")}buttons(){let{g:t}=this;t.ui.glazes(t.known(),this.gl,e=>{t.freeGlaze=e,t.audio.play("tap",.5),t.pot.bare(),this.set()}),t.ui.btns([["pour","pour",1],...this.pts.length?[["done","done",2]]:[]])}btn(t){let{g:e}=this;t==="done"&&e.next(),t==="pour"&&e.swap(new qr(e))}guide(){let{g:t,W:e}=this;e.ring.visible&&e.hoop(t.pot.F,()=>this.lo*t.pot.H,.018+t.R*.008)}down(){this.py=this.P.wy}update(t){let{g:e,W:n,P:i}=this,r=e.pot.H;this.t+=t;let o=0,a=Qi-r*(1-Math.max(.05,this.lo-(this.free?.07:.075)));if(this.out>0){if(this.out-=t,this.ry=Tt(this.ry,.75,Math.min(1,t*4)),(this.pf=(this.pf||0)+t)>.13){this.pf=0;let l=Math.random()*ke,c=e.pot.F(r)*.95,h=Ie[this.gl],u=n.liquid.material.color;n.puff(22+Math.cos(l)*c,this.ry-.03,-2+Math.sin(l)*c,0,0,0,.8,.07,u.r,u.g,u.b,1,9,0,Qi),n.rip.value.z=.35}this.out<=0&&(this.i++,this.free||this.i>=e.job.glaze.length?e.next():(e.partSave(),this.set()))}else{if(i.on){let h=ft(i.wy-this.py,-2.6*t,2.6*t);this.py+=h,o=h,this.ry=ft(this.ry+h,a,.75)}else this.reach>0&&(this.ry+=t*1.7,o=t,this.ry>Qi+.12&&(this.th<.34?(e.toastFor("thin",0),this.ry=.75,this.reach=0,this.was=0):(this.out=1,this.finish())));let l=Qi-this.ry,c=ft(l/r,0,1);c>0&&!this.was&&(this.was=1,e.audio.play("dip",.8),n.rip.value.z=1),c>0&&(this.reach=Math.max(this.reach,c),c>.35*(1-this.lo)&&(this.th=Math.min(1.1,this.th+t*(this.th<.3?.42:.24))),n.rip.value.z=Math.max(n.rip.value.z,Math.min(1,Math.abs(o)*14)),e.pot.U.gin.value=.9,e.even&&((this.i?e.pot.gb:e.pot.ga).fill(0),e.pot.coat(this.i,1-this.reach,1.1,Math.max(.2,this.th),this.gl+1)))}n.rip.value.x=0,n.rip.value.y=0,n.rip.value.z=Math.max(0,n.rip.value.z-t*.6),e.pot.g.position.y=this.ry+r,e.pot.sync(),n.R.visible=!0,n.R.scale.setScalar(.85),n.R.position.set(22+e.pot.F(0)*.9,e.pot.g.position.y-.12,-1.9),n.R.rotation.set(0,-.5,.55),e.even&&e.ui.gauge("thick",this.th,this.win())}win(){let t=this.g.up.tongs?.17:.11;return[.66-t,.66+t]}finish(){let{g:t}=this,[e,n]=this.win(),i=this.th,r=Math.abs(this.reach-(1-this.lo)),o=ft(1.12-r/.09*.5,0,1)*.5+.5*(i>=e&&i<=n?1:ft(1-(i<e?e-i:i-n)*2.6,0,1));this.pts.push(o),t.audio.play(o>.85?"ding":"drip",.7),(t.pot.zz=t.pot.zz||[]).push([this.i,this.gl,Math.round((1-this.reach)*100),100,Math.round(i*100)])}exit(){let{g:t,W:e}=this;t.pot.g.rotation.x=0,e.R.visible=e.ring.visible=!1,e.turn.visible=!0,t.ui.gauge(),t.ui.glazes(),this.pts.length&&(t.sc.glaze=this.free?1:this.pts.reduce((n,i)=>n+i,0)/this.pts.length)}auto(t,e){let{P:n}=this;if(this.out>0){n.on=!1;return}let i=this.g.pot.H,r=Qi-i*(1-this.lo);if(this.th>.6+(1-e)*.35){n.on=!1;return}n.on||(n.on=!0,n.wy=2,this.down()),this.ry>r+.01?n.wy=this.py-t*1.3:n.wy=this.py}},Eh=fe*.32,qr=class extends An{enter(){let{g:t,W:e}=this;this.free=t.job.id==="free";let n=t.job.glaze[0];this.gl=n?ln[n[0]]:t.freeGlaze??1,t.pot.glaze(0,this.gl),t.pot.bare(),t.pot.g.rotation.x=0,t.pot.g.position.set(22,.42,-2),e.turn.visible=!0,e.turn.position.y=(e.ty??(e.ty=e.turn.position.y))+.42,t.pot.state(0,1,0),t.pot.U.gin.value=.9,e.liquid.material.color.set(Ie[this.gl].raw),t.view([22,t.pot.H*.55+.4,-2],Math.max(t.R*2+1.7,4),t.pot.H+1.7,.24),e.tool.ladle.visible=!0,this.cov=0,this.speed=1.3,this.lx=1,this.ly=t.pot.H+1,this.used=0,this.hold=!0,this.buttons(),t.hintFor("pour")}center(){return[22,0,-2]}home(){return[this.g.R,this.g.pot.H+.4]}buttons(){let{g:t}=this;this.free&&t.ui.glazes(t.known(),this.gl,e=>{t.freeGlaze=e,t.audio.play("tap",.5),this.enter()}),t.ui.btns([...this.free?[["dip","dip",1]]:[],["done","done",this.cov>(this.free?.05:.72)?2:0]]),this.rd=this.cov>(this.free?.05:.72)}btn(t){let{g:e}=this;t==="done"&&this.rd&&e.next(),t==="dip"&&e.swap(new ts(e))}update(t){let{g:e,W:n,P:i}=this,r=e.pot.H;this.t+=t,e.rot+=t*2.1;let o=i.on,a=ft((o?i.wy:this.ly)-.42,.1,r*.985);o&&(this.ly=i.wy);let l=e.pot.F(a),c=Math.cos(Eh)*l,h=Math.sin(Eh)*l,u=n.tool.ladle,f=this.kk=Tt(this.kk||0,o?1:0,Math.min(1,t*9));if(u.position.set(22+c*1.05+.45,a+.42+.55-.1*f,-2+h+.18),u.rotation.set(0,-.45,.1+f*.62),u.scale.setScalar(.8),o){let d=Th((Eh+e.rot)/ke);if(this.used+=t,e.pot.pour(0,d,a/r,26*t,.055),n.pour(u.position.x-.5,u.position.y+.12,u.position.z,22+c*.99,a+.42,-2+h*.99,.085),n.stream.material.color.copy(n.liquid.material.color),this.note(d,a/r),(this.pf=(this.pf||0)+t)>.05){this.pf=0;let g=n.liquid.material.color;n.puff(22+c,a+.45,-2+h,Math.random()-.3,.8+Math.random(),.8,.5,.04,g.r,g.g,g.b,1,8,0,Qi)}}else n.stream.visible=!1;if(o!==!!this.sq&&(this.sq=o,o?e.audio.loop("pour",.6):e.audio.stop("pour")),e.even&&(e.pot.flow(1.5,.02),e.pot.flow(1.5,.02),e.pot.sync()),(this.ct=(this.ct||0)+t)>.2){this.ct=0,this.cov=ft(e.pot.level(0)/.97,0,1),e.ui.gauge("cover",this.cov,[.93,1]),this.cov>(this.free?.05:.72)!==this.rd&&this.buttons(),this.cov>.97&&!this.good&&(this.good=1,e.audio.play("ding",.6),e.ui.pulse("done"));let g=0;for(let x=0;x<8;x++)e.pot.ga[128+x*16]>.5&&g++;if(g){let x=n.liquid.material.color,m=Math.random()*ke,p=e.pot.F(0);n.puff(22+Math.cos(m)*p,.42,-2+Math.sin(m)*p,0,0,0,.6,.07,x.r,x.g,x.b,1,9,0,Qi),n.rip.value.set(Math.cos(m)*p,Math.sin(m)*p,.5)}}n.rip.value.z=Math.max(0,n.rip.value.z-t*.6)}note(t,e){let n=this.zz||(this.zz=[]),i=Math.round(t*20)*5,r=Math.round(e*20)*5,o=n.find(a=>a[2]===i&&a[3]===101+r);o?o[4]=Math.min(120,o[4]+3):n.length<60&&n.push([0,this.gl,i,101+r,40])}exit(){let{g:t,W:e}=this;t.audio.stop("pour"),e.stream.visible=e.tool.ladle.visible=!1,e.turn.position.y=e.ty,t.ui.gauge(),t.ui.glazes(),t.pot.zz=this.zz||[];let n=0,i=0;for(let o of t.pot.ga)o>.08&&(n+=o,i++);if(n/=i||1,t.sc.glaze=this.free?1:ft(Gt(.55,.98,this.cov)*.75+.3*(1-ft((n-.75)*2,0,1)),0,1),!this.used)return;t.pot.level(0)<.5&&(t.pot.zz=this.zz),this.cov>.85&&(t.pot.zz=[[0,this.gl,0,100,Math.round(ft(n*.8,.3,1.1)*100)],...(this.zz||[]).slice(0,12).map(o=>[...o.slice(0,4),24])])}auto(t,e){let{P:n,g:i}=this;if(this.cov>.8+e*.17||this.used>40){n.on=!1,this.w=(this.w||0)+t,this.w>.8&&this.rd&&i.next();return}n.on=!0,n.wx=1,n.wy=.42+i.pot.H*(.95-.35*(.5+.5*Math.sin(this.t*.7+2)))}},$s=class extends An{enter(){let{g:t,W:e}=this,n=this.K=t.job.kiln;e.outside(!0),this.T=n[0][1],this.f=.35,this.tt=-1.2,this.L=n[n.length-1][0],this.sum=0,this.n=0,this.dev=0,this.dn=0,this.line=[],this.logs=[],this.shut=0,this.rs=0,this.rn=0,this.bw=t.up.kiln?.105:.082,t.rot=.6,t.pot.g.position.set(0,1.76,-5.6),t.pot.state(0,1,0),t.view([0,3.25,0],7.7,8,.05,0),t.audio.loop("fire",.35);let i=[["log","log",2]];t.job.reduce&&i.unshift(["damper","damper",1]),t.ui.btns(i),t.ui.chart(this),t.hintFor(t.job.reduce?"reduce":"kiln")}want(t){let e=this.K;t=ft(t,0,this.L);let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let i=ft((t-e[n][0])/(e[n+1][0]-e[n][0]),0,1),r=i*i*(3-2*i);return Tt(e[n][1],e[n+1][1],Tt(i,r,.6))}home(){return[0,3]}toss(){let{g:t,W:e}=this;if(this.cd>0||this.tt>this.L)return;this.cd=.16;let n=this.logs.find(i=>i.t>1)||(this.logs.length<4?(()=>{let i=e.tool.log.clone();e.scene.add(i);let r={m:i,t:2};return this.logs.push(r),r})():null);t.audio.play("toss",.7),n?(n.t=0,n.m.visible=!0,n.r=Math.random()*6):this.heat(),t.hintDone("kiln")}heat(){let{g:t,W:e}=this;this.f=Math.min(1.7,this.f+.33),this.flare=1,t.audio.play("ember",.55);for(let n=0;n<14;n++)e.puff((Math.random()-.5)*2.5,1.2,-2.2,(Math.random()-.5)*2,2+Math.random()*3,1.5+Math.random()*2,.9+Math.random()*.6,.09,1.6,.75+Math.random()*.3,.25,1,1.5,-.05)}down(){this.g.damp||this.toss()}btn(t,e){t==="log"&&this.toss(),t==="damper"&&(this.shut=e===!1?0:1,this.g.audio.play("stone",.6))}step(t,e,n){return[ft(t+(.165*e-.052*(.35+t))*n,0,1.12),e*(1-.52*n)]}update(t){let{g:e,W:n,P:i}=this;if(this.t+=t,this.cd=(this.cd||0)-t,this.tt<0)this.tt+=t,this.tt>=0&&(this.tt=0);else if(this.tt<this.L){this.tt+=t,[this.T,this.f]=this.step(this.T,this.f,t);let c=this.T-this.want(this.tt),h=Math.abs(c);this.sum+=ft(1.25-Math.max(0,h-this.bw*.5)/(this.bw*1.9),0,1)*t,this.n+=t,this.tt>this.L*.45&&(this.dev+=c*t,this.dn+=t),this.in=h<this.bw;let u=e.job.reduce;u&&this.tt>u[0]&&this.tt<u[1]&&(this.rn+=t,this.shut&&(this.rs+=t)),this.line.length<this.tt*6&&this.line.push(this.T),this.tt>=this.L&&(e.audio.play("stone",.9),e.audio.play("ding",.6),this.fin=0,e.ui.btns([]))}else if(this.fin+=t,this.fin>1.3){e.next();return}i.on&&!e.bot&&(this.hd=(this.hd||0)+t)>.62&&(this.hd=0,this.toss()),i.on||(this.hd=0);for(let c of this.logs){if(c.t>1){c.m.visible=!1;continue}c.t+=t*2.6;let h=Math.min(1,c.t);c.m.position.set(Tt(5.2,.4*Math.sin(c.r),h),Tt(1.4,.9,h)+Math.sin(h*fe)*1.9,Tt(5.5,-2.2,h)),c.m.rotation.set(c.r+h*3,.4,h*4),c.m.scale.setScalar(.62),c.t>=1&&(c.t=2,c.m.visible=!1,this.heat())}this.flare=Math.max(0,(this.flare||0)-t*1.6);let r=this.T,o=this.sh=Tt(this.sh||0,this.shut,Math.min(1,t*5)),a=ft(r*.75+this.f*.22+this.flare*.2,0,1.15)*(1-o*.45);n.fm.uniforms.k.value=a,n.fm.uniforms.dk.value=o;let l=.86+.1*Math.sin(this.t*13)+.06*Math.sin(this.t*31+1);n.fire.position.set(0,3,1.2),n.fire.color.setRGB(1,.46+r*.12,.16+r*.14+o*.2),n.fire.intensity=(12+a*130)*l,e.pot.U.st.value.w=Gt(.25,1.05,r)*.8,e.pot.U.st.value.z=Gt(.6,.95,r),(this.pf=(this.pf||0)+t*(.5+r))>.09&&(this.pf=0,n.puff((Math.random()-.5)*4,3+Math.random()*3,-.6,(Math.random()-.5)*.8,1.5+Math.random()*2,1.2,1.4,.05+Math.random()*.04,1.7,.8,.25,.9,-.5),o>.5&&n.puff((Math.random()-.5)*5,6.6,.4,0,1.4,.4,2,1,.12,.11,.12,.5,-.2,2),n.puff(Math.random()-.5,23,-27,.6,2,0,3,1.2,.35,.36,.42,.3,-.2,3)),e.even&&e.ui.chart(this)}exit(){let{g:t,W:e}=this;t.audio.stop("fire"),e.fm.uniforms.k.value=0,e.fire.intensity=0;for(let r of this.logs)e.scene.remove(r.m);t.ui.chart(null);let n=t.pot.heat=ft(this.dev/(this.dn||1)/.12,-1,1);t.pot.U.fx.value.x=n*.9;let i=this.sum/(this.n||1);if(t.job.reduce){let r=this.rs/(this.rn||1);t.stat.reduced=r>.5,i=i*.75+.25*ft(r*1.15,0,1),r<=.5&&(t.pot.glaze(0,ln.moss),t.pot.zz=t.pot.zz.map(o=>o[0]===0?[0,ln.moss,...o.slice(2)]:o))}t.sc.kiln=t.job.id==="free"?1:i;for(let r=0;r<26;r++)t.pot.flow(.55+Math.max(0,n)*.6);t.pot.sync(),e.outside(!1)}auto(t,e){let n=this.T,i=this.f;for(let o=0;o<9;o++)[n,i]=this.step(n,i,.15);let r=this.g.job.reduce;r&&(this.shut=this.tt>r[0]&&this.tt<r[1]?1:0),this.bc=(this.bc||0)-t,this.tt>=0&&n<this.want(this.tt+1.35)+(1-e)*.1&&this.bc<=0&&(this.bc=.3+(1-e)*.3,this.toss())}},Yr=class extends An{enter(){let{g:t,W:e}=this,n=t.pot,i=t.T,r=24;n.ref=i.max,n.ridge=.35,n.body(4),n.fromPts(Array.from({length:r+1},(o,a)=>Math.round(i(i.h*a/r)*100)),Math.round(i.h*100),11),n.zz=[[0,ln.celadon,12,100,62]],n.glaze(0,ln.celadon),n.bare(),n.coat(0,.12,1.1,.62,3);for(let o=0;o<20;o++)n.flow(.5);n.state(0,1,1),n.U.gin.value=.9,n.U.kTex.value=kr(),n.U.fx.value.w=1,n.kin=1,n.sync(),n.g.position.set(0,0,0),this.main=_a.slice(),this.i=0,this.j=0,this.err=0,this.cn=0,t.view([0,n.H*.5,0],t.R*2+.9,n.H+1,.1),e.tool.gold.visible=!0,e.spots.visible=!0,t.ui.btns([]),this.speed=.55,this.hold=!0,t.hintFor("mend"),this.path()}path(){let t=this.main[this.i];this.a0=t[Math.floor(t.length/2)][0],this.x=null,this.j=0}pt(t){let e=this.main[this.i],n=ft(t,0,e.length-1),i=Math.floor(n),r=Math.min(e.length-1,i+1),o=Tt(e[i][0],e[r][0],n-i),a=ft(Tt(e[i][1],e[r][1],n-i),.03,.97);return[o,a]}at(t){let{g:e}=this,[n,i]=this.pt(t),r=n*ke-e.rot,o=i*e.pot.H,a=e.pot.F(o);return[Math.cos(r)*a,o,Math.sin(r)*a]}home(){let[t,e]=this.at(this.j);return[t,e]}down(){this.ox=0,this.oy=0}update(t){let{g:e,W:n,P:i}=this,r=this.main[this.i],o=this.a0*ke-fe/2;if(this.t+=t,e.rot+=Math.atan2(Math.sin(o-e.rot),Math.cos(o-e.rot))*Math.min(1,t*4),this.wait>0){if(this.wait-=t,this.wait<=0){if(this.i++,this.i>=this.main.length){if(this.i--,!this.br){this.br=1;for(let m of _a)if(!m.main)for(let p=0;p<m.length-1;p++)for(let M=0;M<4;M++)e.pot.mark(Tt(m[p][0],m[p+1][0],M/4),Tt(m[p][1],m[p+1][1],M/4),"gold");e.pot.sync(),e.audio.play("chime",.7),this.wait=.9,this.i=this.main.length;return}e.next();return}this.path()}return}if(this.br){e.next();return}let[a,l,c]=this.at(this.j);if(i.on){let p=0;for(let M=0;M<8;M++){let[_,y]=this.at(this.j+.14),[C,E]=this.at(this.j),T=Math.hypot(i.wx-C,i.wy-E),F=Math.hypot(i.wx-_,i.wy-y);if(F<T&&F<.55&&this.j<r.length-1){this.j+=.14,p+=.14;let[Z,v]=this.pt(this.j);if(e.pot.mark(Z,v,"gold"),this.err+=Math.max(0,F-.16),this.cn++,p>t*5)break}else break}p&&!this.sq&&(this.sq=1,e.audio.loop("brush",.5)),p&&Math.random()<.3&&n.puff(a,l,c+.05,Math.random()-.5,Math.random(),.4,.7,.03,1.5,1.05,.4,1,2),!p&&this.sq&&(this.sqt=(this.sqt||0)+t)>.15&&(this.sq=0,this.sqt=0,e.audio.stop("brush"))}else this.sq&&(this.sq=0,e.audio.stop("brush"));this.j>=r.length-1.1&&(this.wait=.45,e.audio.play("ding",.6),this.sq&&(this.sq=0,e.audio.stop("brush")));let h=n.tool.gold;h.position.set(a,l,c+.02),h.rotation.set(0,-.7,.45),h.scale.setScalar(.8);let u=n.spots,[f,d,g]=this.at(Math.min(r.length-1,this.j+1.4));u.count=1;let x=h.matrix.clone().identity();x.scale({x:.13,y:.13,z:.13}),x.setPosition(f,d,g+.05),u.setMatrixAt(0,x),u.instanceMatrix.needsUpdate=!0,u.rotation.y=0,e.even&&e.pot.sync()}exit(){let{g:t,W:e}=this;e.tool.gold.visible=e.spots.visible=!1,t.audio.stop("brush"),t.sc.carve=ft(1.04-this.err/Math.max(1,this.cn)*2.2,0,1)}auto(t,e){let{P:n}=this;if(this.wait>0||this.br){n.on=!1;return}n.on=!0,this.bj=this.j+.5;let[i,r]=this.at(this.bj);n.wx=i+(1-e)*.25*Math.sin(this.t*5),n.wy=r}};var Y_=fe*2,we=-24,ve=-2,Qs=4.2,Kr=class{constructor(t){this.g=t,this.W=t.W,this.t=0,this.speed=1.6}center(){return[we,0,ve]}home(){return[0,1]}enter(){let{g:t,W:e}=this,n=t.pot,i=n.H,r=this.id=t.job.id;if(n.g.position.set(we,.02,ve),n.g.rotation.set(0,0,0),this.hot=r!=="mend",n.state(0,1,1,this.hot?.6:0),n.U.sel.value=0,this.tail={cup:5,soup:4.5,planter:4.8,bottle:4.2,plate:4.2,lantern:5.2,teapot:6,jar:5,vase:4,twin:4.8,mend:4,moon:8}[r]||2.6,this.hot||(this.t=Qs-1),e.light(r==="moon"?"night":["workshop","market","gallery"][e.place]),e.bright(this.hot?.12:1),t.view([we,i*.5+.1,ve],Math.max(t.R*2+1.7,2.6),i+(r==="teapot"?1.6:1.3),{cup:.5,soup:.55,planter:.4,plate:.6}[r]||.2,0,1),this.stage=0,this.vel=.5,this.ting=.4,t.ui.btns([]),t.hintFor("reveal"),t.mate&&t.job.set===1){let o=t.pot2;o.restore({...n.save(),p:t.mate.p,h:t.mate.h,w:t.mate.w});let a=r==="plate";o.g.position.set(we-t.R*(a?.8:1.05),.02,ve+t.R*(a?1.95:-2.1)),o.g.rotation.set(0,0,0),o.g.visible=!0}if(r==="twin"&&t.stat.reduced){let o=n.U;this.c0=[o.A0,o.A1,o.A2,o.AV].map(a=>a.value.clone())}}down(){this.px=this.g.ptr.wx}up(){}btn(){}auto(){}exit(){let{g:t,W:e}=this;for(let n in e.bit)e.bit[n].visible=!1;e.tool.cork.visible=e.petals.visible=!1,e.stream.visible=!1,t.fill.visible=!1,e.fire.intensity=0,t.pot2.g.visible=!1,t.pot2.g.rotation.set(0,0,0),t.pot.U.candle.value=0,t.pot.g.rotation.set(0,0,0),e.U.moon.value.w=0,e.light(["workshop","market","gallery"][e.place]),e.bright(1)}put(t,e,n=1,i=0){t.visible=!0,t.position.set(we+i,e,ve),t.scale.setScalar(n)}liquid(t,e){let{g:n}=this,i=n.fill,r=n.pot;i.visible=!0,i.material.color.set(e),i.position.set(we,t+.02,ve),i.scale.setScalar(Math.max(.05,r.I(t)-.004))}steam(t){if(Math.random()<t){let{W:e,g:n}=this;e.puff(we+(Math.random()-.5)*n.R,n.pot.H*.95,ve+(Math.random()-.5)*.4,(Math.random()-.5)*.12,.55,0,2.2,.16,1,.98,.94,.13,-.12,.65)}}spark(t,e,n,i){let{W:r,g:o}=this,a=o.pot;for(let l=0;l<t;l++){let c=Math.random()*Y_,h=Math.random()*a.H,u=a.F(h)+.05;r.puff(we+Math.cos(c)*u,h,ve+Math.sin(c)*u,Math.cos(c)*.5,.3+Math.random()*.5,Math.sin(c)*.5,1+Math.random(),.045,e,n,i,1,-.1)}}update(t){let{g:e,W:n,id:i}=this,r=e.pot,o=e.ptr,a=r.H,l=e.audio;this.t+=t;let c=this.t,h=c-Qs;if(o.on&&this.px!=null){let u=o.wx-this.px;this.px=o.wx,e.rot-=u/e.R,this.vel=ft(-u/e.R/t,-5,5)*.4+this.vel*.6}else this.vel=Tt(this.vel,.45,t*1.2),e.rot+=this.vel*t;if(this.hot&&c<Qs+.4){let u=ft(c/Qs,0,1),f=(1-u)**1.6*.6;r.U.st.value.w=f,n.fire.position.set(we,a*.6,ve+2.2),n.fire.color.setRGB(1,.42,.14),n.fire.intensity=f*26,n.bright(i==="moon"?Tt(.12,1,Gt(.3,1,u)):Tt(.12,1,Gt(.25,1,u))),this.ting-=t,this.ting<0&&(this.ting=.16+Math.random()*.55*(.4+u),l.play(["ting1","ting2","ting3"][Math.random()*3|0],.22+Math.random()*.3)),Math.random()<.3*(1-u)&&n.puff(we+(Math.random()-.5)*e.R*2,a*Math.random(),ve+.4,0,.8,0,1.2,.03,1.6,.7,.2,.9,-.3)}if(e.mate&&e.pot2.U.st.value.copy(r.U.st.value),this.c0){let u=Gt(Qs-.6,Qs+1.8,c),f=r.U;[f.A0,f.A1,f.A2,f.AV].forEach((d,g)=>{let x=this.c0[g];d.value.setRGB(Tt(.1+g*.03,x.r,u),Tt(.13,x.g,u),Tt(.12,x.b,u))})}h>0&&!this.stage&&(this.stage=1,this.hot&&(r.U.st.value.w=0,n.fire.intensity=0),l.play("chime",.8),this.spark(26,1.5,1.25,.8)),h>0&&this.moment(i,h,t),h>this.tail&&!this.shown&&(this.shown=1,e.finish())}moment(t,e,n){let{g:i,W:r}=this,o=i.pot,a=o.H,l=i.audio,c=(u,f)=>{this.stage<u&&(this.stage=u,f())},h=r.bit;if(t==="cup"){let u=Gt(.6,2.6,e);e>.4&&e<2.7?(c(2,()=>l.play("pourin",.7)),r.pour(we+.35,a+1.9,ve,we+.1,a*(.12+.66*u),ve,.045),r.stream.material.color.set("#9a5a22")):r.stream.visible=!1,e>.5&&this.liquid(a*(.12+.66*u),"#8a4a18"),e>1.4&&this.steam(.12)}else if(t==="soup"){c(2,()=>l.play("plop",.7));let u=a*.62,f=Math.min(1,e/.45);if(this.put(h.rice,Tt(a+1.8,u-.24,f*f),o.I(u)*.72),this.liquid(u,"#b0633a"),f>=1&&(this.steam(.18),!this.sp)){this.sp=1;for(let d=0;d<14;d++)r.puff(we,u,ve,(Math.random()-.5)*2,2+Math.random(),(Math.random()-.5)*2,.6,.05,.75,.4,.22,1,9,0,-.1)}}else if(t==="planter"){this.liquid(a*.86,"#3a2416");let u=Gt(.4,2.8,e),f=1+.16*Math.sin(e*7)*Math.exp(-Math.max(0,e-1.4));c(2,()=>l.play("grow",.7)),this.put(h.sprout,a*.86,u*f*.62*Math.max(.8,o.F(a))),h.sprout.rotation.y=i.rot*-1,e>2.4&&c(3,()=>{l.play("pop",.6),this.spark(14,.7,1.2,.5)})}else if(t==="bottle"){let u=r.tool.cork,f=o.I(a)/.29;if(c(2,()=>l.play("squish",.4)),e<1.3)this.put(u,a-.02+.03*Math.sin(e*40)*Gt(.6,1.3,e),f);else{c(3,()=>{l.play("cork",.9),i.shake=.08;for(let g=0;g<16;g++)r.puff(we,a,ve,(Math.random()-.5)*1.6,2+Math.random()*2,Math.random(),.7,.05,.95,.95,.9,.8,7,0,-.1)});let d=e-1.3;this.put(u,a+6*d-5.5*d*d,f,d*1.1),u.rotation.z=-d*9,u.visible=u.position.y>0}}else if(t==="plate"){let u=Math.min(1,e/.7),f=Math.max(a*.5,.16);this.put(h.pancake,f+(1-u)*2.6,o.I(a*.6)*.66),h.pancake.rotation.x=(1-u)*7,u>=1&&(c(2,()=>{l.play("sizzle",.7),i.shake=.05}),this.steam(.2))}else if(t==="lantern"){let u=Gt(.3,1.4,e);if(this.put(h.candle,.1,Math.min(1,a*.5)),r.bright(e>1.2?1.3:Tt(1,.13,u)),e>1.2){c(2,()=>{l.play("match",.8),r.light("night"),r.petalsAt(we,a*.55+.02,ve)});let f=Gt(1.2,1.7,e)*(.9+.1*Math.sin(e*17));o.U.candle.value=f*1.3,r.fire.position.set(we,a*.55,ve),r.fire.color.setRGB(1,.62,.28),r.fire.intensity=f*16,r.petals.visible=!0,r.petals.material.color.setRGB(f*.75,f*.42,f*.14),Math.random()<.12&&this.spark(1,1.6,.9,.35)}}else if(t==="teapot"){let u=i.pot2;c(2,()=>{let d=xa.cup;u.body(0),u.parts([]),u.wipe(),u.bare(),u.ref=0,u.fromPts(Array.from({length:13},(g,x)=>Math.round(i.curve(d.pts)(.95*x/12)*66)),62,9),u.glaze(0,ln.milk),u.coat(0,.15,1.1,.7,2),u.state(0,1,1),u.U.gin.value=.9,u.sync(),u.g.visible=!0,u.g.rotation.set(0,0,0),i.view([we+.55,a*.55+.1,ve],i.R*2+3.6,a+2,.18,0,1)}),i.rot=Math.atan2(Math.sin(i.rot),Math.cos(i.rot))*Math.exp(-n*6),this.vel=0,u.g.position.set(we+i.R+1.35,.02,ve+.1);let f=Gt(1,1.8,e)*(1-Gt(4.4,5.2,e));if(o.g.rotation.z=-f*.42,o.g.position.set(we-f*.25,.02+f*.85,ve),e>1.9&&e<4.4){c(3,()=>l.play("pourin",.8));let d=Math.sin(-.42),g=Math.cos(.42),x=i.R+.72,m=a*1,p=we-.25+x*g-m*d,M=.87+x*d+m*g;r.pour(p,M-.02,ve,we+i.R+1.35,.2,ve+.1,.04),r.stream.material.color.set("#a8662a")}else r.stream.visible=!1;e>3&&Math.random()<.1&&r.puff(u.g.position.x,.7,ve+.1,0,.5,0,2,.12,1,1,1,.13,-.1,.5)}else if(t==="jar"){let u=e<.6?0:1+.35*Math.sin((e-.6)*9)*Math.exp(-(e-.6)*2.4)-Math.exp(-(e-.6)*11);c(2,()=>l.play("knock",.8)),e<.6?o.g.rotation.z=Math.sin(e*45)*.012:o.g.rotation.z=0,e>.6&&c(3,()=>{l.play("boing",.8),i.shake=.06});let f=o.I(a)*.62;this.put(h.kid,a-.15-(1-u)*1.5,f),h.kid.rotation.y=Math.sin(e*1.3)*.35,h.kid.visible=e>.5,e>2.2&&c(4,()=>l.play("giggle",.7))}else if(t==="vase"){let u=1-(1-Math.min(1,e/1))**3;c(2,()=>{l.play("rustle",.7),i.view([we,a*.62+.9,ve],i.R*2+3.4,a+3.4,.14,0,1)}),this.put(h.branch,a*.35+(1-u)*3,.62),h.branch.rotation.set(0,.6,.12+.02*Math.sin(e*2)),Math.random()<.05&&r.puff(we+(Math.random()-.3)*2,a+2,ve,.3,-.2,.2,3,.07,1,.75,.78,.95,.35,0,0)}else if(t==="twin")e>1.2&&c(2,()=>{l.play("chime",.7),this.spark(40,1.7,.5,.35)}),Math.random()<.08&&this.spark(1,1.6,.8,.5);else if(t==="mend")c(2,()=>{l.play("chime",.8),this.spark(50,1.7,1.2,.4)}),Math.random()<.15&&this.spark(1,1.6,1.1,.4);else if(t==="moon"){c(2,()=>{l.play("moon",.8),i.view([we,a*.62,ve],i.R*2+2.6,a+2.4,.03,0,.7)});let u=Gt(.4,6,e),f=r.U.moon.value,d=i.camera.position,g=Gt(.1,2.2,e);r.fire.position.set(we-1.9,a*.5+2.6,ve+6.2),r.fire.color.setRGB(.86,.93,1),r.fire.intensity=g*78,r.sun.intensity=1-g*.8,f.set(-.17+u*.03,Tt(.02,.27,u),-1,Gt(.2,1.4,e)),Math.random()<.05&&this.spark(1,1.1,1.15,1.4)}else Math.random()<.05&&this.spark(1,1.5,1.25,.8)}};var Sa=Math.tan(16*fe/180),K_={Throw:li,Wire:Wr,Trim:wa,Carve:js,Attach:Xr,Join:Ri,Dip:ts,Pour:qr,Kiln:$s,Mend:Yr,Reveal:Kr},Rh=1/60,Z_=s=>s.how==="mend"?["Mend","Reveal"]:["Throw","Wire",...s.set?["Throw","Wire"]:[],...s.trim?["Trim"]:[],...s.join?["Join"]:[],...s.deco.length||s.id==="free"?["Carve"]:[],...s.attach?["Attach"]:[],s.how==="pour"?"Pour":"Dip","Kiln","Reveal"],$f=s=>s==="Dip"||s==="Pour"?1:s==="Kiln"?2:s==="Reveal"?3:0,Zr=class{constructor(t){Object.assign(this,t);let{W:e}=this;this.curve=_h,this.camera.fov=32,this.camera.near=.5,this.camera.far=400,this.state="boot",this.ptr={on:!1,wx:0,wy:0,out:1},this.keys={},this.kon=!1,this.rot=0,this.shake=0,this.lift=0,this.time=0,this.acc=0,this.fr=0,this.ph=null,this.sc={},this.stat={},this.said={},this.R=1,this.pot=new Zs(0),this.pot2=new Zs(0),e.scene.add(this.pot.g,this.pot2.g),this.pot2.g.visible=!1,this.shelf=[],this.fill=new ue(new zs(1,40).rotateX(-fe/2),new nn({color:"#8a4a18",roughness:.15})),this.fill.visible=!1,this.fill.receiveShadow=!0,e.scene.add(this.fill),this.cg={x:0,y:1,z:0,d:9,p:.2,yaw:0,sx:0,sy:0},this.cc={...this.cg},this.vw=null,this.ray=new Ws,this.nd=new Kt,this.v=cn(),this.v2=cn();let n=this.ui.root;this.ui.on=(i,r)=>{this.state==="play"&&!this.wait&&this.ph?.btn(i,r)}}get up(){let t=this.store.data.up;return{wheel:t.wheel2?2:t.wheel1?1:0,sponge:t.sponge,rib:t.rib,tongs:t.tongs,kiln:t.kiln}}known(){let t=this.store.data.dex;return Ie.map((e,n)=>n).filter(e=>e<2||t[Ie[e].id])}view(t,e,n,i=.2,r=0,o=0){this.vw={c:t,w:e,h:n,pitch:i,yaw:r},this.slow=o,this.fit()}fit(){let t=this.vw;if(!t)return;let e=innerWidth,n=innerHeight,i=this.ui.insets(this.state),r=Math.max(80,e-i.l-i.r),o=Math.max(80,n-i.t-i.b),a=Math.max(t.h*n/(2*Sa*o),t.w*n/(2*Sa*r)),l=n/(2*Sa*a),c=this.cg;c.x=t.c[0],c.y=t.c[1],c.z=t.c[2],c.d=a,c.p=t.pitch,c.yaw=t.yaw,c.sx=-(i.l-i.r)/2/l,c.sy=-(i.b-i.t)/2/l,this.lift=this.touch?60/l:0,this.ppu=l}snapCam(){this.fit(),Object.assign(this.cc,this.cg)}cam(t){let e=this.cc,n=this.cg,i=1-Math.exp(-t*(this.slow?2.4:4.6));for(let f in n)e[f]+=(n[f]-e[f])*i;let r=this.camera,o=Math.cos(e.p),a=Math.sin(e.p),l=Math.sin(e.yaw),c=Math.cos(e.yaw),h=this.shake*.12,u=this.time;r.position.set(e.x+l*o*e.d+c*e.sx+Math.sin(u*61)*h,e.y+a*e.d+o*e.sy+Math.sin(u*53+1)*h,e.z+c*o*e.d-l*e.sx-a*e.sy),this.v.set(e.x+c*e.sx,e.y+o*e.sy,e.z-l*e.sx-a*e.sy),r.lookAt(this.v),this.shake=Math.max(0,this.shake-t*.8)}stock(){for(let l of this.shelf)l.free();this.shelf=[];let t=this.store.data,e=this.W.place;if(e>1)return;let n=t.shelf.slice(-12),i=e?-13.9:-15.9,r=e?[2.1,5.8,-1.6]:[2.1,5.8,-1.6],o=3.9,a=0;for(let l of n)try{let c=new Zs(1);c.restore(l.s);let h=Math.max(.6,...l.s.p.map(f=>f/100)),u=Math.min(1.12,2.7/(l.s.h/100));o+h*u>16&&a<2&&(a++,o=3.9),c.g.scale.setScalar(u),c.g.position.set(o+h*u*.6,r[a]+.02,i+.1),c.g.rotation.y=.5,c.mesh.castShadow=!1,o+=h*u*2+.7,this.W.room.add(c.g),this.shelf.push(c)}catch(c){console.warn("shelf",c)}}decos(){let t=this.store.data.up;this.W.decos.forEach((e,n)=>{e.visible=!!t["deco"+n]}),this.W.heads(this.up.wheel)}async stage(t){await this.W.stage(t),this.stock(),this.decos()}setJob(t){this.job=t,this.mate=null;let{pts:e,wall:n}=Jf(t);this.T=_h(e),this.wall=n,this.R=this.T.max;let i=this.pot;i.ref=this.T.max,i.kin=0,i.heat=0,i.zz=[],i.parts([]),i.body(t.body),i.wipe(),i.bare(),i.sync(),i.U.fx.value.set(0,this.R,0,0),i.U.cr.value=0,i.U.wb.value.x=i.U.wb.value.z=0,i.U.gin.value=0,i.U.sel.value=0,i.g.rotation.set(0,0,0),i.g.visible=!0,t.glaze.forEach(([r],o)=>i.glaze(o,ln[r])),t.glaze.length<2&&i.glaze(1,ln.celadon),this.list=Z_(t),this.sc={},this.stat={falls:0}}jobNow(){let t=this.store.data.job;return t<Sn?{...ji[t],n:t}:Kf(Yf())}title(){this.quit(),this.state="title",this.store.stage("room"),this.demo(),this.ui.title(this)}demo(){this.setJob({...ji[0],help:.85}),this.quiet=!0,this.i=0,this.ph=new li(this),this.ph.enter(),this.W.ghost.visible=!1,this.auto=.95,this.snapCam()}quit(){this.ph&&(this.quiet=!0,this.ph.exit(),this.ph=null);for(let t of["wheelsnd","slow","clay","scrape","pour","fire","brush"])this.audio.stop(t);this.W.yard.visible&&this.W.outside(!1),this.auto=0,this.quiet=!1,this.ptr.on=!1,this.wait=0,this.pot2.g.visible=!1,this.fill.visible=!1,this.W.bright(1),this.ui.clear()}async brief(t=this.jobNow()){this.quit(),this.store.touch();let e=this.store.data.part;if(e&&e.id===t.id&&(t.id!=="daily"||e.day===t.day))return this.resume(t,e);this.state="brief",this.W.place!==t.place&&(this.store.shade(!0),await this.stage(t.place),this.store.shade(!1)),this.setJob(t),this.sample(t),this.pot.g.visible=!1,this.view([-24,this.sampH*.5,-2],Math.max(this.sampR*2+.9,2.2),this.sampH+.7,.2),this.snapCam(),this.ui.brief(t,this),this.W.kilnYard().catch(()=>{}),this.store.stage("playing")}sample(t){let e=this.pot2,n=this.T,i=t.join,r=24,o=Array.from({length:r+1},(a,l)=>Math.round(n(n.h*l/r)*100));e.ref=n.max,e.ridge=.35,e.body(t.body),e.wipe(),e.parts([]),e.kin=0,e.fromPts(i?[...o,...o.slice(0,-1).reverse()]:o,Math.round(n.h*(i?200:100)),Math.round(this.wall*100)),e.bare(),e.U.fx.value.x=0,e.U.fx.value.w=0,e.heat=0;for(let a of t.deco)if(a.k==="band")for(let l=0;l<180;l++)e.mark(l/180,a.y+(a.wave?a.wave*Math.sin(l/180*fe*12):0),a.tool);else for(let l=0;l<a.n;l++)e.mark((l+a.o)/a.n,a.y,a.tool);t.glaze.forEach(([a,l],c)=>{e.glaze(c,ln[a]),e.coat(c,l,1.1,.68,c+2)}),t.how==="mend"&&(e.kin=1,e.save&&(e.U.fx.value.w=1),this.crack(e)),t.attach&&e.parts([[0,0,.42],[1,fe,.8]]);for(let a=0;a<26;a++)e.flow(.55);e.state(0,1,1),e.U.gin.value=.9,e.sync(),e.g.visible=!0,e.g.position.set(-24,.02,-2),e.g.rotation.set(0,0,0),this.sampH=e.H,this.sampR=n.max+(t.attach?.7:0)}crack(t){t.kin=1,t.U.kTex.value=kr(),t.U.fx.value.w=1}bed(){let t=["amb0","amb1","amb2"][this.W.place],e=this.audio;this.am!==t&&(this.am?e.stop(this.am):e.loop("music",.2),this.am=t,e.loop(t,.4))}begin(){let t=this.job;this.bed(),this.said={},this.pot2.g.visible=!1,this.pot.g.visible=!0,this.i=0,this.state="play",this.ui.play(this),this.save(),this.open()}async resume(t,e){this.state="brief",this.W.place!==t.place&&(this.store.shade(!0),await this.stage(t.place),this.store.shade(!1)),this.W.kilnYard().catch(()=>{}),this.store.stage("playing"),this.setJob(t),this.bed(),this.said={},this.i=Math.min(e.ph,this.list.length-2),this.sc={...e.sc},this.stat={falls:e.falls||0,reduced:!!e.red};let n=this.list[this.i],i=null;this.mate=t.set&&e.mate?e.mate:null,n==="Throw"&&this.i===2&&!this.mate&&(this.i=0),n==="Throw"?i=e.clay:e.pot?(this.pot.restore({...e.pot,z:n==="Kiln"?e.pot.z:[]},!1),(n==="Dip"||n==="Pour")&&(this.pot.bare(),this.pot.zz=[]),t.glaze.forEach(([r],o)=>this.pot.glaze(o,ln[r]))):n!=="Mend"&&(this.i=0),this.state="play",this.ui.play(this),this.open(i),this.snapCam()}open(t){let e=this.list[this.i],n=this.ph=new K_[e](this);this.kon=!1,this.ptr.on=!1,this.ui.phase(this),this.ui.hint(),this.pot.g.visible=!0,e==="Throw"&&(this.mated(),t?this.hintFor("pull"):this.hintFor(this.i?"pair":this.job.id==="cup"?"open":"center")),e==="Wire"&&this.hintFor("wire"),e==="Carve"&&this.job.id==="free"&&this.hintFor("carve"),n.enter(t)}mated(){let t=this.pot2;if(!this.mate){t.g.visible=!1;return}t.restore({...this.mate,z:[],c:""},!1),t.ref=this.T.max,t.state(.2,0,0),t.g.rotation.set(0,0,0),t.g.position.set(-1.15,-.1,-2.9),t.g.visible=!0}swap(t){this.ph.exit(),this.ph=t,this.kon=!1,this.ptr.on=!1,t.enter()}next(){let t=this.list[this.i];if(this.demoing()){this.ph.exit(),this.pot.state(1,0,0),this.demo();return}if(this.wait)return;let e=this.ph;this.ptr.on=!1,this.kon=!1,this.i++;let n=this.list[this.i],i=()=>{e.exit(),this.audio.play("step",.5),n==="Throw"&&(this.mate=this.pot.save()),n==="Reveal"?this.commit():this.save(),this.open()};$f(n)!==$f(t)?(this.ui.btns([]),this.store.shade(!0),this.wait=.45,this.after=()=>{if(n==="Kiln"&&!this.W.kiln){this.W.kilnYard().then(()=>{i(),this.snapCam(),this.store.shade(!1)}).catch(()=>{this.ui.toast("net"),this.wait=1,this.after=this.again}),this.again=this.after;return}i(),this.snapCam(),this.store.shade(!1)}):i()}demoing(){return this.state==="title"||this.state==="boot"}save(t){let e=this.job,n=this.pot;if(this.state!=="play"||e.id==="free"||this.bot===2)return;let i={id:e.id,day:e.day||0,ph:this.i,sc:{...this.sc},falls:this.stat.falls||0,red:this.stat.reduced?1:0,pot:this.i>0&&n.pts.length?n.save():null,mate:this.mate,clay:t||null};this.store.data.part=i,this.store.write()}partClay(t){this.state==="play"&&this.save({R:Array.from(t.R,e=>Math.round(e*1e3)),Y:Array.from(t.Y,e=>Math.round(e*1e3)),m:Array.from(t.m,e=>Math.round(e*1e6))})}partSave(){}commit(){let t=this.job,e=this.sc;e.trim!=null&&(e.carve=e.carve==null?e.trim:(e.carve+e.trim)/2,delete e.trim);let n={shape:50,carve:15,glaze:15,kiln:20},i=this.store.data,r=0,o=0;for(let x in n)e[x]!=null&&(r+=e[x]*n[x],o+=n[x]);let a=t.id==="free"?1:r/(o||1),l=a>=.93?3:a>=.8?2:1,c={q:a,st:l,sc:{...e},news:[],free:t.id==="free"};c.pay=Math.round(t.pay*(c.free?1:.7+.2*l)/5)*5,t.id==="daily"&&(i.daily===t.day&&(c.pay=Math.round(c.pay*.3)),i.daily=t.day,i.days++),i.money+=c.pay;let h=x=>{i.dex[x]||(i.dex[x]=1,c.news.push(x))},u=new Set((this.pot.zz||[]).map(x=>x[1]));for(let x of u)h(Ie[x].id);u.size>1&&h("twice");let f=this.pot.heat||0;f>.6&&h("flare"),f<-.45&&h("speck"),t.how==="mend"&&h("seam"),t.n!=null&&(i.stars[t.n]=Math.max(i.stars[t.n],l),i.job===t.n&&(i.job++,c.first=!0));let d={id:t.id,st:l,s:this.pot.save()},g=i.shelf.findIndex(x=>x.id===t.id&&t.id!=="daily"&&t.id!=="free");for(g>=0&&i.shelf.splice(g,1),i.shelf.push(d);i.shelf.length>12;)i.shelf.splice(Math.max(0,i.shelf.findIndex(x=>x.id==="free"||x.id==="daily")),1);i.part=null,this.res=c,this.store.score(c.free?0:Math.round(a*100)),this.store.write()}finish(){this.state==="play"&&(this.state="result",this.ui.result(this.job,this.res,this),this.fit(),this.audio.play(this.res.st>2?"fanfare":"done",.7))}hintFor(t){this.quiet||((t==="pull"||t==="water"||t==="open"||t==="center")&&(this.said[t]=1),this.ui.hint(t,!this.touch),this.hk=t)}hintDone(t){this.quiet||(t==="open"?this.hintFor(this.job.id==="free"?"free":this.job.dry>.02&&this.job.n===1?"water":"pull"):this.hk===t&&this.ui.hint())}toastFor(t,e){this.quiet||e&&this.said["t_"+t]>this.time-e||(this.said["t_"+t]=this.time,this.ui.toast(t))}point(t,e,n){if(this.state!=="play"&&this.state!=="brief"&&this.state!=="result")return;let i=this.ptr;if(this.state!=="play"){this.turn(t,n);return}let r=this.ph;if(!r||this.wait||this.auto)return;let o=this.touch?60:0;this.nd.set(t/innerWidth*2-1,1-(e-o)/innerHeight*2),this.camera.updateMatrixWorld(),this.ray.setFromCamera(this.nd,this.camera);let a=r.center(),l=this.ray.ray,c=(a[2]-l.origin.z)/l.direction.z,h=l.origin.x+l.direction.x*c-a[0],u=l.origin.y+l.direction.y*c;n==="down"?(this.kon=!1,i.wx=h,i.wy=u,i.out=h<0?-1:1,i.on=!0,r.down(!0)):i.on&&!this.kon&&(i.wx=h,i.wy=u)}turn(t,e){e==="down"?this.tx=t:this.tx!=null&&(this.rot-=(t-this.tx)*.011,this.tx=t)}lift_(){this.tx=null,this.ptr.on&&!this.kon&&(this.ptr.on=!1,this.ph?.up?.())}key(t,e){let n={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"s"}[t];if(this.state!=="play"||!this.ph||this.wait||this.auto)return n&&(this.keys[n]=!1),this.state==="play"&&!!n;let i={Enter:"done",KeyE:"water",KeyR:"again",ShiftLeft:"damper",ShiftRight:"damper"}[t];if(i)return(e||i==="damper")&&this.ui.press(i,e),!0;if(!n)return!1;if(this.keys[n]=e,e){let r=this.ph;if(r instanceof $s)return r.toss(),!0;if(r instanceof js&&r.model&&(r.d&&r.d.k==="dots")&&n==="s"){this.ptr.wx=0,this.ptr.wy=r.d.y*this.pot.H;let[o,a]=r.near();return o>=0&&a<Math.max(.42,this.R*.42)?r.stamp(o,a/Math.max(.42,this.R*.42)):this.toastFor("miss",1),!0}}return!0}keyMove(t){let e=this.keys,n=this.ptr,i=this.ph,r=e.u||e.d||e.l||e.r||e.s;if(!i||i instanceof $s)return;if(!r){this.kon&&(this.kon=!1,n.on=!1,i.up?.());return}if(!this.kon){if(n.on)return;let c=i.home();if((this.kp!==i||i instanceof Kr)&&(n.wx=c[0],n.wy=c[1],this.kp=i),i instanceof li){let h=i.c.H;e.u&&n.wy>h*.8&&(n.wy=.06),n.wx=i.c.at(i.c.R,ft(n.wy,0,h))+.02}else(i instanceof ts||i instanceof Ri||i instanceof Xr)&&(n.wx=c[0],n.wy=c[1]);i instanceof Ri&&i.s&&(n.wy=i.H),i instanceof js&&i.kd!==i.i&&(i.kd=i.i,n.wy=c[1]),n.out=1,n.on=this.kon=!0,i.down(!1)}if(i instanceof Yr){let[c,h]=i.at(i.j+.4);n.wx=c+.03,n.wy=h;return}if(i instanceof Wr){n.wx-=t*3;return}if(i instanceof Ri&&i.s)return;let o=i.speed*t*(i instanceof li,1),a=i instanceof li?o*.4:o;n.wy+=((e.u?1:0)-(e.d?1:0))*o,n.wx+=((e.r?1:0)-(e.l?1:0))*a;let l=i instanceof li?i.c.H+.15:9;n.wy=ft(n.wy,i instanceof ts||i instanceof Ri?-9:.03,l)}step(t){if(this.time+=t,this.wait>0){if(this.wait-=t,this.wait<=0){this.wait=0;let e=this.after;this.after=null,e?.()}}else this.ph&&!this.paused&&(this.state==="play"||this.state==="title"||this.state==="result"||this.state==="boot")&&(this.auto?this.ph.auto(t,this.auto):this.keyMove(t),this.ph.update(t));this.state==="brief"&&this.tx==null&&(this.rot+=t*.5),this.W.tick(t),this.cam(t)}update(t){this.acc=Math.min(this.acc+t,.1);let e=Math.floor(this.acc/Rh+1e-6);for(this.acc-=e*Rh,this.fr++;e>0;e--)this.even=e===1&&(!this.fast||this.fr%6===0),this.step(Rh)}render(){let{W:t,pot:e,pot2:n}=this;e.g.rotation.y=this.rot,n.g.rotation.y=this.job?.id==="teapot"&&this.state!=="brief"?0:n.g.rotation.x?-this.rot:this.rot;for(let o of t.wheel.heads)o.rotation.y=this.rot;t.wheel.fly.rotation.y=this.rot,t.turn.rotation.y=this.rot;let i=this.ph?.center?.()||[-24,0,-2],r=this.state==="brief"?[-24,0,-2]:i;t.focus(r[0],1.5,r[2]),(++this.sf%2||!this.touch)&&(this.renderer.shadowMap.needsUpdate=!0),t.pm.uniforms.h.value=this.renderer.domElement.height/(2*Sa),t.flush(),this.renderer.render(t.scene,this.camera)}};Zr.prototype.sf=0;var jr=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),at=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Le=(s,t,e,n)=>{let i=at("button",s,t);return i.type="button",i.dataset.id=e,i.onclick=n,i},Jr=s=>jr(Mt.coin,{n:s.toLocaleString("en-US")}),Qf=s=>{let t=at("span","stars");t.setAttribute("role","img"),t.setAttribute("aria-label",jr(Mt.stars,{n:s}));for(let e=0;e<3;e++)t.append(at("i",e<s?"on":""));return t},Ch=s=>{let t=at("i","sw");return t.style.background=`radial-gradient(circle at 34% 26%,#fffc 0 5%,transparent 17%),radial-gradient(circle at 42% 32%,${s.thin},${s.main} 46%,${s.pool} 92%)`,t},Aa=class{constructor(t){this.root=t,this.last={},t.replaceChildren(),this.hud=at("div","hud"),this.box=at("div","box"),this.tw=at("div","toasts"),this.tw.setAttribute("role","status"),t.append(this.hud,this.box,this.tw)}insets(t){let e=innerWidth,n=innerHeight,i=e>n,r=n<520&&i,o=this.box.querySelector(".card");if(t==="title"||t==="boot")return r?{t:24,b:20,l:e*.44,r:30}:i?{t:90,b:60,l:e*.42,r:60}:{t:n*.25,b:n*.33,l:18,r:18};if(o&&(t==="brief"||t==="result"))return i?{t:40,b:40,l:30,r:o.offsetWidth+40}:{t:26,b:o.offsetHeight+26,l:16,r:16};let a=this.ch;return r?a?{t:92,b:8,l:120,r:120}:{t:50,b:this.gz?60:14,l:150,r:150}:{t:a?236:124,b:(this.gz?150:92)+(this.gg?34:0),l:i?90:12,r:i?90:12}}open(t,e=""){this.box.replaceChildren(t),this.root.className="modal "+e,t.querySelector("[data-focus]")?.focus({preventScroll:!0})}shut(){this.box.replaceChildren(),this.root.className=""}clear(){this.hud.replaceChildren(),this.shut(),this.ch=this.gz=this.gg=this.sec=null,this.bt=null,this.hn=null}loading(t){let e=at("div","titlebox");e.append(at("h1","",Mt.title),at("p","sub",Mt.sub),at("p","wait",t)),this.open(e,"titled")}title(t){let e=t.store.data,n=at("div","titlebox"),i=e.job>=Sn,r=!e.job&&!e.part;n.dataset.poglCard="start",n.append(at("h1","",Mt.title),at("p","sub",Mt.sub));let o=Le("big",r?Mt.start:i?Mt.today:Mt.go,"start",()=>{t.audio.play("tap",.6),r?(t.store.touch(),t.quit(),t.setJob({...ji[0],n:0}),t.begin()):t.brief()});o.dataset.focus=1;let a=at("div","acts");if(a.append(o),!r){let l=at("div","row");l.append(Le("sm",Mt.freeB,"free",()=>this.freePick(t)),Le("sm",Mt.dexB,"dex",()=>this.dex(t)),Le("sm",Mt.shopB,"shop",()=>this.shop(t))),e.job>0&&l.append(Le("sm",Mt.shelfB,"list",()=>this.list(t))),a.append(l,at("p","me",`${t.store.rank()} · ${Jr(e.money)}`))}n.append(a),this.open(n,"titled"),t.fit()}brief(t,e){let n=Mt.jobs[t.id],i=at("div","card brief");i.append(at("p","from",n[1]),at("h2","",n[0]),at("p","say",n[2]));let r=at("div","want");for(let[l]of t.glaze){let c=Ie.find(u=>u.id===l),h=at("span","chip");h.append(Ch(c),document.createTextNode(Mt.dex[l][0])),r.append(h)}r.append(at("span","chip money",Jr(t.pay))),i.append(r);let o=at("div","acts"),a=Le("big",Mt.begin,"begin",()=>{e.audio.play("tap",.6),this.shut(),e.begin()});a.dataset.focus=1,o.append(a,Le("txt",Mt.back,"back",()=>e.title())),i.append(o),this.open(i,"side"),e.fit()}play(t){this.shut(),this.hud.replaceChildren(),this.g=t;let e=t.job,n=at("div","tile");n.append(at("b","",Mt.jobs[e.id][0])),this.dots=at("span","dots");for(let o of t.list)this.dots.append(at("i"));this.pn=at("em");let i=at("span","pl");i.append(this.dots,this.pn),n.append(i);let r=Le("ico","","pause",()=>this.pause(t));r.setAttribute("aria-label",Mt.pauseL),r.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',this.hn=at("div","hint"),this.bt=at("div","btns"),this.hud.append(n,r,this.hn,this.bt)}phase(t){[...this.dots.children].forEach((e,n)=>{e.className=n<t.i?"on":n===t.i?"now":""}),this.pn.textContent=Mt.phase[t.list[t.i]],this.section()}hint(t,e){if(!this.hn)return;let n=t&&Mt.hint[t];this.hn.textContent=n?n[e?1:0]:"",this.hn.classList.toggle("on",!!n)}toast(t){let e=Mt.toast[t];Array.isArray(e)&&(e=e[this.ti=((this.ti??-1)+1)%e.length]);let n=at("div","toast",e);this.tw.replaceChildren(n),clearTimeout(this.tt),this.tt=setTimeout(()=>n.remove(),1900)}btns(t){if(!this.bt)return;let e=JSON.stringify(t);if(!(this.bk===e&&this.bt.childElementCount)){this.bk=e,this.bt.replaceChildren(),this.bt.classList.toggle("many",t.length>4);for(let[n,i,r=1]of t){let o=at("button","b"+r+(n==="log"?" fire":""),Mt.btn[i]);o.type="button",o.dataset.id=n,o.disabled=r===0,n==="damper"?(o.onpointerdown=a=>{o.classList.add("held");try{o.setPointerCapture(a.pointerId)}catch{}this.on(n,!0)},o.onpointerup=o.onpointercancel=()=>{o.classList.remove("held"),this.on(n,!1)}):n==="log"||n==="water"?o.onpointerdown=a=>{a.preventDefault(),this.on(n)}:o.onclick=()=>this.on(n),this.bt.append(o)}}}press(t,e){let n=this.bt?.querySelector(`[data-id=${t}]`);!n||n.disabled||(t==="damper"?(n.classList.toggle("held",e),this.on(t,e)):(n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit"),this.on(t)))}pulse(t){this.bt?.querySelector(`[data-id=${t}]`)?.classList.add("pulse")}section(t,e,n,i){if(!t||!this.bt){this.sec&&(this.sec.remove(),this.sec=null);return}if(this.root.classList.contains("titled"))return;this.sec||(this.sec=at("canvas","sec"),this.sec.width=168,this.sec.height=168,this.sec.setAttribute("aria-hidden","true"),this.hud.append(this.sec));let r=this.sec.getContext("2d"),o=Math.max(e?e.h:t.H,t.H),a=Math.max(e?e.max:.6,t.at(t.R,t.H),.5),l=Math.min(128/o,66/a),c=150;if(r.clearRect(0,0,168,168),e){r.strokeStyle="#1d3f86",r.lineWidth=2,r.setLineDash([5,5]);for(let f of[-1,1]){r.beginPath();for(let d=0;d<=24;d++){let g=e.h*d/24;r.lineTo(84+f*e(g)*l,c-g*l)}r.stroke()}r.setLineDash([])}let h=26,u=t.size*.075;for(let f of[-1,1])for(let d=0;d<h;d++){let g=t.H*d/h,x=t.H*(d+1)/h+.004,m=t.at(t.R,g),p=t.at(t.r,g),M=m-p,_=Math.max(0,Math.min(1,(u*1.5-M)/u));r.fillStyle=t.o<1?"#a8794f":`rgb(${168+40*_},${121-75*_},${79-40*_})`,r.fillRect(84+(f<0?-m:p)*l,c-x*l,Math.max(1.5,M*l),(x-g)*l+.8)}r.fillStyle="#a8794f",r.fillRect(84-t.at(t.R,0)*l,c-.1*l,t.at(t.R,0)*2*l,.1*l),r.fillStyle="#cfd9e6",r.fillRect(14,158,140,5),r.fillStyle=n<.25?"#c0392b":"#3f74b8",r.fillRect(14,158,140*n,5)}gauge(t,e,n){if(!t){this.gg?.remove(),this.gg=null;return}this.gg||(this.gg=at("div","gauge"),this.gg.append(at("span"),at("div","bar")),this.gg.lastChild.append(at("u"),at("i")),this.hud.append(this.gg),this.g?.fit());let i=this.gg,r=i.lastChild;i.firstChild.textContent=Mt[t];let o=t==="thick"?1/1.1:1;r.firstChild.style.left=n[0]*o*100+"%",r.firstChild.style.width=(n[1]-n[0])*o*100+"%",r.lastChild.style.width=Math.min(100,e*o*100)+"%",i.classList.toggle("ok",e>=n[0]&&e<=n[1])}glazes(t,e,n){if(this.gz?.remove(),this.gz=null,!t)return;let i=this.gz=at("div","glz");for(let r of t){let o=Ie[r],a=Le(r===e?"on":"",null,"g"+r,()=>n(r));a.append(Ch(o)),a.setAttribute("aria-label",Mt.dex[o.id][0]),i.append(a)}this.hud.append(i)}chart(t){if(!t){this.ch?.remove(),this.ch=null;return}this.ch||(this.ch=at("canvas","chart"),this.ch.setAttribute("aria-hidden","true"),this.hud.append(this.ch),this.ch.width=Math.round(this.ch.clientWidth*2),this.ch.height=Math.round(this.ch.clientHeight*2),this.g?.fit());let e=this.ch,n=e.getContext("2d"),i=e.width,r=e.height,o=t.L,a=u=>16+(i-32)*u/o,l=u=>r-16-(r-30)*u/1.1;n.clearRect(0,0,i,r);let c=t.g.job.reduce;c&&(n.fillStyle="#b8332a2e",n.fillRect(a(c[0]),0,a(c[1])-a(c[0]),r),n.fillStyle="#b8332a",n.fillRect(a(c[0]),r-9,a(c[1])-a(c[0]),9)),n.beginPath();for(let u=0;u<=50;u++)n.lineTo(a(o*u/50),l(t.want(o*u/50)+t.bw));for(let u=50;u>=0;u--)n.lineTo(a(o*u/50),l(t.want(o*u/50)-t.bw));n.closePath(),n.fillStyle=t.in?"#f0b93a":"#e8c878",n.fill(),n.lineJoin=n.lineCap="round",n.lineWidth=6,n.strokeStyle="#8e2a1c",n.beginPath(),t.line.forEach((u,f)=>n.lineTo(a(f/6),l(u)));let h=Math.max(0,t.tt);if(n.lineTo(a(Math.min(o,h)),l(t.T)),n.stroke(),h<o){let u=t.T,f=t.f;n.lineWidth=4,n.setLineDash([3,9]),n.beginPath(),n.moveTo(a(h),l(u));for(let d=1;d<=24;d++){[u,f]=t.step(u,f,.13);let g=h+d*.13;if(g>o)break;n.lineTo(a(g),l(u))}n.stroke(),n.setLineDash([])}n.beginPath(),n.arc(a(Math.min(o,h)),l(t.T),11,0,7),n.fillStyle=t.in?"#fff":"#c0392b",n.fill(),n.lineWidth=5,n.stroke()}result(t,e,n){this.hint(),this.btns([]);let i=Mt.jobs[t.id],r=n.store.data,o=at("div","card result");if(o.append(at("p","from",i[1]),at("h2","",i[0])),e.free||o.append(Qf(e.st)),o.append(at("p","say",i[3])),!e.free){let h=at("div","bars");for(let u of["shape","carve","glaze","kiln"])if(e.sc[u]!=null){let f=at("div","br"),d=at("div","bar"),g=at("i");g.style.width=Math.round(e.sc[u]*100)+"%",d.append(g),f.append(at("span","",Mt.score[u]),d),h.append(f)}o.append(h)}o.append(at("p","pay",`${Mt.pay} +${Jr(e.pay)}`)),e.news.length&&o.append(at("p","new",jr(Mt.newDex,{n:e.news.map(h=>Mt.dex[h][0]).join(", ")}))),e.first&&Mt.note[r.job]&&o.append(at("p","note",Mt.note[r.job])),e.first&&n.store.rankAt(r.job)!==n.store.rankAt(r.job-1)&&o.append(at("p","new",jr(Mt.rank,{r:n.store.rank()})));let a=at("div","acts"),l=Le("big",r.job>=Sn&&t.id!=="daily"?Mt.today:Mt.next,"next",()=>{n.audio.play("tap",.6),n.brief()});(t.id==="daily"||e.free)&&(l.textContent=Mt.home,l.onclick=()=>n.title()),l.dataset.focus=1;let c=at("div","row");c.append(Le("sm",Mt.retry,"retry",()=>e.free?this.freePick(n):n.brief(t))),c.append(Le("sm",Mt.shopB,"shop",()=>this.shop(n,()=>{this.result(t,{...e,news:[],first:!1},n)}))),a.append(l,c),o.append(a),this.open(o,"side done"),n.fit()}pause(t){if(t.state!=="play")return;t.paused=!0,t.ptr.on=!1;for(let r of["clay","scrape","pour","brush"])t.audio.stop(r);let e=at("div","card"),n=Le("big",Mt.resume,"resume",()=>{t.paused=!1,this.shut()});n.dataset.focus=1;let i=at("div","acts");i.append(n,Le("sm",Mt.quit,"quit",()=>{t.paused=!1,t.title()})),e.append(at("h2","",Mt.pause),at("p","say",Mt.saved),i),this.open(e,"mid paused")}sheet(t,e,n,i){let r=at("div","card sheet"+(i?" wide":"")),o=at("div","head");o.append(at("h2","",t),at("span","cnt",e),Le("x",Mt.close,"close",n));let a=at("div","list");return r.append(o,a),this.open(r,"mid"),a}dex(t){let e=t.store.data.dex,n=this.sheet(Mt.dexT,jr(Mt.dexS,{n:Vr.filter(r=>e[r]).length}),()=>t.title(),1);n.classList.add("dex");let i={twice:["#e9d9c0","#a03028","#efe9dc"],flare:["#ffcf7a","#b5551f","#3a1a10"],speck:["#f4f2ea","#c9cfc6","#7f8c84"],seam:["#ffe9a8","#c9962e","#5d3d10"]};for(let r of Vr){let o=at("div","dx"+(e[r]?"":" no")),a=Ie.find(c=>c.id===r)||{thin:i[r][0],main:i[r][1],pool:i[r][2]};e[r]?o.append(Ch(a)):o.append(at("i","sw"));let l=at("div");l.append(at("b","",e[r]?Mt.dex[r][0]:Mt.unknown),at("span","",Mt.dex[r][1])),o.append(l),n.append(o)}}shop(t,e=()=>t.title()){let n=t.store.data,i=()=>{let r=this.sheet(Mt.shopT,Jr(n.money),e,1);for(let[o,a]of[[Mt.shopTools,Xf],[Mt.shopDeco,qf]]){r.append(at("h3","",o));let l=at("div","goods");for(let c of a){let h=Le("good"+(n.up[c]?" have":n.money<$i[c]?" poor":""),null,"buy_"+c,()=>{if(n.up[c])return;if(n.money<$i[c]){this.toast("money");return}n.money-=$i[c],n.up[c]=1,t.store.write(),t.audio.play("coin",.8),t.decos();let u=this.box.querySelector(".list").scrollTop;i(),this.box.querySelector(".list").scrollTop=u});h.append(at("b","",Mt.ups[c][0]),at("span","",Mt.ups[c][1]),at("em","",n.up[c]?Mt.have:Jr($i[c]))),l.append(h)}r.append(l)}};i()}list(t){let e=t.store.data,n=this.sheet(Mt.shelfB,t.store.rank(),()=>t.title(),1);if(ji.forEach((i,r)=>{if(r>e.job||r===e.job&&r>=Sn)return;r%4===0&&n.append(at("h3","",Mt.places[Hr(r)]));let o=Le("jobrow",null,"job"+r,()=>t.brief({...i,n:r}));o.append(at("b","",Mt.jobs[i.id][0]),Qf(e.stars[r])),n.append(o)}),e.job>=Sn){let i=Le("jobrow",Mt.today,"daily",()=>t.brief());n.append(i)}}freePick(t){let e=this.sheet(Mt.bodyT,"",()=>t.title());bh.forEach((n,i)=>{let r=Le("jobrow",null,"body"+i,()=>{t.audio.play("tap",.6),t.free(i)}),o=at("i","sw");o.style.background=i===3?`repeating-linear-gradient(28deg,${n.fire} 0 5px,${n.b} 5px 9px)`:n.fire,r.append(o,at("b","",Mt.bodies[i])),e.append(r)})}};var On=globalThis.pogl,Fn=On?.performance,nr=On?.kit,Dn=document.getElementById("game"),Uh=document.getElementById("shade"),ns=new Aa(document.getElementById("ui"));document.title=Mt.title;Dn.setAttribute("aria-label",Mt.title);ns.loading(Mt.loading);var er=new Map,Lh=!0,J_={play(s,t=1){if(!(Rt?.quiet||Lh))if(On?.audio)On.audio.play(s,{volume:t,loop:!1});else{let e=new Audio(`assets/${s}.wav`);e.volume=Math.min(1,t),e.play().catch(()=>{})}},loop(s,t=1){if(!(Rt?.quiet||Lh))if(this.stop(s),On?.audio)On.audio.play(s,{volume:t,loop:!0}),er.set(s,null);else{let e=new Audio(`assets/${s}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),er.set(s,e)}},stop(s){er.has(s)&&(On?.audio&&On.audio.stop(s),er.get(s)?.pause(),er.delete(s))}};addEventListener("visibilitychange",()=>{for(let s of er.values())s&&(document.hidden?s.pause():s.play().catch(()=>{}))});var Rt=null,td=s=>Object.fromEntries(s.map(t=>[t,0])),nd=()=>({v:1,job:0,money:0,best:0,daily:0,days:0,stars:Array(Sn).fill(0),up:td(Object.keys($i)),dex:td(Vr),shelf:[],part:null}),tr=(s,t=1e9)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,es=(s,t,e)=>typeof s=="number"&&s>=t&&s<=e,$r=(s,t,e,n,i)=>Array.isArray(s)&&s.length>=t&&s.length<=e&&s.every(r=>Number.isInteger(r)&&r>=n&&r<=i),Ph=s=>!!s&&typeof s=="object"&&$r(s.p,5,80,5,400)&&es(s.h,10,700)&&es(s.w,2,60)&&$r([s.b],1,1,0,4)&&es(s.t,-200,200)&&es(s.r,0,200)&&typeof s.c=="string"&&s.c.length<=1300&&/^[0-9a-z]*$/.test(s.c)&&Array.isArray(s.z)&&s.z.length<=80&&s.z.every(t=>Array.isArray(t)&&t.length===5&&t.every(e=>es(e,-50,300))&&t[1]<10&&Number.isInteger(t[1])&&t[1]>=0)&&Array.isArray(s.l)&&s.l.length<=2&&s.l.every(t=>Array.isArray(t)&&t.length===3&&t.every(e=>es(e,-700,700))),ed=s=>{let t=nd();t.job=tr(s.job,Sn);for(let n of["money","best","daily","days"])t[n]=tr(s[n]);t.stars=t.stars.map((n,i)=>tr(s.stars?.[i],3));for(let n of["up","dex"])for(let i in t[n])t[n][i]=s[n]?.[i]?1:0;Array.isArray(s.shelf)&&(t.shelf=s.shelf.filter(n=>n&&typeof n.id=="string"&&Ph(n.s)).slice(-12).map(n=>({id:n.id,st:tr(n.st,3),s:n.s})));let e=s.part;if(e&&typeof e.id=="string"&&Number.isInteger(e.ph)&&e.ph>=0&&e.ph<9){let n=e.clay,i={};for(let r of["shape","carve","glaze","kiln","trim"])es(e.sc?.[r],0,1)&&(i[r]=e.sc[r]);t.part={id:e.id,day:tr(e.day),ph:e.ph,sc:i,falls:tr(e.falls,99),red:e.red?1:0,pot:Ph(e.pot)?e.pot:null,mate:Ph(e.mate)?e.mate:null,clay:n&&$r(n.R,65,65,0,5e3)&&$r(n.Y,65,65,0,6e3)&&$r(n.m,64,64,0,2e7)?n:null}}return t},Ih=!1,Nh=!1,Ea=0,Ta=!1,xn={data:nd(),async load(){if(!On?.load)return!0;try{let s=await On.load();if(Nh)return s==null&&(Ih=!0,this.write()),!1;Ih=!0,s&&s.v===1&&(this.data=ed(s))}catch(s){console.info("load",s)}return!0},write(){Ih&&Promise.resolve(On.save(this.data)).catch(s=>console.info("save",s))},touch(){Nh=!0,Lh=!1},rankAt(s){return Mt.ranks[s>=12?5:s>=9?4:s>=7?3:s>=4?2:s>=2?1:0]},rank(){return this.rankAt(this.data.job)},score(s){s&&(Ta||(nr?.score?.start(),Ta=!0,Ea=0),Ea+=s,nr?.score?.add(s,"pots"),Ea>this.data.best&&(this.data.best=Ea))},submit(){Ta&&nr?.score?.end(),Ta=!1},stage(s){Fn?.reportStage?.(s)},shade(s){Uh.style.opacity=s?1:0},read:ed};async function j_(){let s=matchMedia("(pointer:coarse)").matches,t=new Ko({canvas:Dn,antialias:!0,powerPreference:"high-performance"});xn.stage("assets"),t.toneMapping=Tc;let e=new Te(32,1,.5,400),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.6:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),Rt?.fit()},i=null;if(Fn)try{i=Fn.fitRenderer(t,e),Fn.registerSurface(Dn,{kind:"webgl2",resize:(..._)=>{i(..._),Rt?.fit()},dispose:()=>t.dispose()})}catch(_){console.info(_),i=null}i?addEventListener("resize",()=>Rt?.fit()):(n(),addEventListener("resize",n));let r=xn.load(),o=await jf(t,s);Rt=new Zr({W:o,renderer:t,camera:e,ui:ns,audio:J_,store:xn}),Rt.touch=s;let a=await Promise.race([r.then(()=>!0),new Promise(_=>setTimeout(_,4e3,!1))]);await Rt.stage(Hr(Math.min(xn.data.job,Sn-1))),nr?.bind?.(Dn);let l=()=>{t.toneMappingExposure=nr?.value?.("light","exposure",.95)??.95};l(),nr?.onValue?.(l);let c=Rt.title.bind(Rt);Rt.title=()=>{xn.submit();let _=Hr(Math.min(xn.data.job,Sn-1));o.place!==_?(xn.shade(!0),Rt.stage(_).then(()=>{c(),xn.shade(!1)})):(Rt.stock(),c())},Rt.free=_=>{let y={...Zf(),body:_};Rt.quit(),xn.touch(),o.kilnYard().catch(()=>{}),Rt.setJob(y),Rt.begin()};let h=null;Dn.addEventListener("pointerdown",_=>{if(h!==null)return;Dn.focus({preventScroll:!0});let y=_.pointerType!=="mouse";y!==Rt.touch&&(Rt.touch=y,Rt.fit()),h=_.pointerId;try{Dn.setPointerCapture(h)}catch{}Rt.point(_.clientX,_.clientY,"down"),_.preventDefault()}),Dn.addEventListener("pointermove",_=>{_.pointerId===h&&Rt.point(_.clientX,_.clientY,"move")});for(let _ of["pointerup","pointercancel","lostpointercapture"])Dn.addEventListener(_,y=>{y.pointerId===h&&(h=null,Rt.lift_())});addEventListener("keydown",_=>{if(!(_.metaKey||_.ctrlKey||_.altKey)){if(_.code==="Escape"&&!_.repeat){Rt.state==="play"&&(Rt.paused?(Rt.paused=!1,ns.shut()):ns.pause(Rt));return}if(!(Rt.state!=="play"||Rt.paused)){if(_.repeat){/^(Arrow|Space)/.test(_.code)&&_.preventDefault();return}Rt.touch&&(Rt.touch=!1,Rt.fit()),Rt.key(_.code,!0)&&_.preventDefault()}}}),addEventListener("keyup",_=>{Rt.state==="play"?Rt.key(_.code,!1)&&_.preventDefault():Rt.keys={}}),addEventListener("blur",()=>{Rt.keys={},Rt.lift_(),h=null}),document.addEventListener("contextmenu",_=>_.preventDefault());let u=Rt.brief.bind(Rt);Rt.brief=_=>u(_).then(()=>{let y=xn.data.job;y===3&&o.preload(1),y===7&&o.preload(2)}).catch(y=>{console.info(y),xn.shade(!1),ns.toast("net"),setTimeout(()=>Rt.title(),1200)}),xn.stage("graphics"),Rt.title(),a||r.then(_=>{_&&!Nh&&Rt.state==="title"&&Rt.title()}),Rt.update(.017);let f=[];o.scene.traverse(_=>{!_.visible&&(_.isMesh||_.isGroup||_.isPoints||_.isInstancedMesh)&&f.push(_)}),f.forEach(_=>{_.visible=!0}),Rt.pot2.fromPts([60,80,90,80,70],120,10),Rt.pot2.parts([[0,0,.4]]),t.shadowMap.needsUpdate=!0,Fn&&Fn.warm(t,o.scene,e),t.render(o.scene,e),f.forEach(_=>{_.visible=!1}),Rt.pot2.parts([]);for(let _ of["night"]){let y=o.look;o.light(_),o.light(y)}Rt.render(),Uh.style.opacity=0,Fn?.reportPlayable(),setTimeout(()=>o.kilnYard().catch(()=>{}),2500);let d=1,g=!1,x=!1;Fn?.onLifecycle?.(({active:_})=>{x=!_}),Dn.addEventListener("webglcontextlost",_=>{_.preventDefault(),g=!0}),Dn.addEventListener("webglcontextrestored",()=>{g=!1});let m={game:Rt,W:o,renderer:t,camera:e,store:xn,ui:ns,bot:null,set speed(_){d=_,Rt.fast=_>1}},p=_=>{if(!g&&!x)for(let y=0;y<d;y++)m.bot?.(Rt,_),Rt.update(d>1?1/60:Math.min(_>0?_:0,.05))},M=()=>{g||Rt.render()};if(Fn)Fn.createLoop({adaptiveRender:!0,update:p,render:M});else{let _=performance.now(),y=C=>{p((C-_)/1e3),_=C,M(),requestAnimationFrame(y)};requestAnimationFrame(y)}globalThis.__show?.(m),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=m)}j_().catch(s=>{console.error(s),ns.loading(Mt.failed),Uh.style.opacity=0,Fn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var sd=document.getElementById("ui"),id=()=>sd.querySelector('[data-id="start"]')?(setTimeout(qh,300),!0):!1;if(!id()){let s=new MutationObserver(()=>{id()&&s.disconnect()});s.observe(sd,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
