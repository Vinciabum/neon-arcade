/* Demolition Crew, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: demolition-crew/three-LICENSE.txt */
(()=>{var _u="demolition-crew/",xu="demolition-crew-save",vu=r=>Uint8Array.from(atob(r),t=>t.charCodeAt(0)),$a={},ip=r=>{let t=globalThis.DC_ASSETS?.[r];return t?($a[r]||($a[r]=URL.createObjectURL(new Blob([vu(t[1])],{type:t[0]})),t[1]=null),$a[r]):null},bu="demolition-crew-mute",Mu=r=>{try{return localStorage.getItem(r)}catch{return null}},wu=(r,t)=>{try{return localStorage.setItem(r,t),!0}catch{return!1}},nn=null,ls=null,ki=Mu(bu)==="1",yu=!1,tl={},gi=new Map;function el(){if(!nn){let r=globalThis.AudioContext||globalThis.webkitAudioContext;if(!r)return null;nn=new r,ls=nn.createGain(),ls.gain.value=ki?0:1,ls.connect(nn.destination)}if(nn.state!=="running"&&!document.hidden&&nn.resume().catch(()=>{}),globalThis.DC_SOUNDS)for(let r in DC_SOUNDS){let t=DC_SOUNDS[r];t&&(DC_SOUNDS[r]=null,nn.decodeAudioData(vu(t).buffer,e=>{tl[r]=e;let n=gi.get(r);n&&!n.src&&Su(r,n)},()=>{}))}return nn}function Su(r,t){let e=nn.createBufferSource(),n=nn.createGain();e.buffer=tl[r],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(ls);let i=t.loop&&globalThis.DC_LOOPS?.[r];i?(e.loopStart=.2,e.loopEnd=.2+i,e.start(0,.2)):e.start(),t.src=e,t.loop||(e.onended=()=>{gi.get(r)===t&&gi.delete(r)})}var Au={play(r,{volume:t=1,loop:e=!1}={}){if(!el())return;e&&Au.stop(r);let n={volume:t,loop:e,src:null};(e||!gi.get(r)?.loop)&&gi.set(r,n),tl[r]?Su(r,n):e||gi.delete(r)},stop(r){let t=gi.get(r);if(t){gi.delete(r);try{t.src?.stop()}catch{}}}},Qr={},sp=r=>globalThis.DC_ASSETS?.[r]?Promise.resolve():Qr[r]||(Qr[r]=new Promise((t,e)=>{let n=document.createElement("script");n.src=_u+r+".js",n.onload=()=>t(),n.onerror=()=>{delete Qr[r],n.remove(),e(new Error("load "+r))},document.head.append(n)}));globalThis.pogl={asset:ip,need:sp,audio:Au,load:async()=>{try{return JSON.parse(Mu(xu)||"null")}catch{return null}},save:async r=>{wu(xu,JSON.stringify(r))}};var Qa=document.getElementById("mute"),Eu=()=>{Qa.textContent=ki?"Sound off":"Sound on",Qa.setAttribute("aria-pressed",String(!ki))};Qa.onclick=()=>{ki=!ki,wu(bu,ki?"1":"0"),ls&&(ls.gain.value=ki?0:1),Eu()};Eu();document.addEventListener("visibilitychange",()=>{nn&&(document.hidden?nn.suspend():nn.resume()).catch(()=>{})});for(let r of["pointerup","keydown"])addEventListener(r,()=>el(),!0);function Tu(){if(yu)return;yu=!0;let r=document.createElement("script");r.src=_u+"sounds.js",r.onload=()=>{nn&&el()},document.head.append(r)}if(new URLSearchParams(location.search).has("show")){pogl.load=async()=>({v:1,job:8,money:640,best:212,stars:[3,3,2,3,3,2,3,3],items:[1,1,1,1,1,1,1,1],up:{ball1:1,boom:1}}),pogl.save=async()=>{},pogl.audio.play=()=>({stop(){},set(){}});for(let n of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(n,i=>{i.isTrusted&&(i.stopImmediatePropagation(),i.preventDefault())},!0);let r=0,t=!1,e=!1;globalThis.__show=n=>{n.bot=(i,s)=>{if(r+=s,i.state==="title"&&!t&&r>.6&&(t=!0,i.go(8,!0).then(()=>{r=0,e=!1})),i.state==="play"&&!e&&r>.9){e=!0;let o=i.site,a=[[0,0],[-3.2,.15],[3.2,.15],[-6.4,.3],[6.4,.3]];for(let[l,c]of a){let h=null,u=9;for(let d of o.W.pieces){let g=Math.hypot(d.x-l,d.y-1.28,d.z);!d.ball&&d.kind!=="guard"&&g<u&&(u=g,h=d)}let f=h&&o.mark(h);f&&(f.d=c)}i.bars(),i.action(!0)}i.state==="end"&&(document.querySelector('[data-id="again"]')?.click(),r=0,e=!1)}}}var oh="169";var rp=0,Ru=1,op=2;var Jf=1,ah=2,ei=3,Bn=0,We=1,sn=2,Ai=0,Ts=1,Cu=2,Iu=3,Pu=4,ap=5,Xi=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,kl=204,Fl=205,gp=206,xp=207,yp=208,_p=209,vp=210,bp=211,Mp=212,wp=213,Sp=214,Bl=0,Hl=1,Vl=2,Ps=3,Gl=4,Wl=5,ql=6,Xl=7,$f=0,Ap=1,Ep=2,Ei=0,Tp=1,Rp=2,Cp=3,lh=4,Ip=5,Pp=6,Lp=7,Lu="attached",Dp="detached",Qf=300,Ls=301,Ds=302,Yl=303,jl=304,ba=306,ri=1e3,ii=1001,vr=1002,Ge=1003,ch=1004;var Ss=1005;var Ve=1006,dr=1007;var vn=1008;var oi=1009,td=1010,ed=1011,br=1012,hh=1013,Ki=1014,Un=1015,Fr=1016,uh=1017,fh=1018,Ns=1020,nd=35902,id=1021,sd=1022,bn=1023,rd=1024,od=1025,Rs=1026,Us=1027,dh=1028,ph=1029,ad=1030,mh=1031;var gh=1033,Po=33776,Lo=33777,Do=33778,No=33779,Kl=35840,Zl=35841,Jl=35842,$l=35843,Ql=36196,tc=37492,ec=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,Uo=36492,gc=36494,xc=36495,ld=36283,yc=36284,_c=36285,vc=36286;var zs=2300,Os=2301,nl=2302,Du=2400,Nu=2401,Uu=2402,Np=2500;var cd=0,Ma=1,Br=2,Up=3200,zp=3201;var hd=0,Op=1,wi="",De="srgb",ze="srgb-linear",xh="display-p3",wa="display-p3-linear",Oo="linear",ye="srgb",ko="rec709",Fo="p3";var cs=7680;var zu=519,kp=512,Fp=513,Bp=514,ud=515,Hp=516,Vp=517,Gp=518,Wp=519,bc=35044,js=35048;var Ou="300 es",si=2e3,Bo=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,pr=Math.PI/180,ks=180/Math.PI;function Mn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[r&255]+Be[r>>8&255]+Be[r>>16&255]+Be[r>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ne(r,t,e){return Math.max(t,Math.min(e,r))}function yh(r,t){return(r%t+t)%t}function qp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Xp(r,t,e){return r!==t?(e-r)/(t-r):0}function mr(r,t,e){return(1-e)*r+e*t}function Yp(r,t,e,n){return mr(r,t,1-Math.exp(-e*n))}function jp(r,t=1){return t-Math.abs(yh(r,t*2)-t)}function Kp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Zp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Jp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function $p(r,t){return r+Math.random()*(t-r)}function Qp(r){return r*(.5-Math.random())}function tm(r){r!==void 0&&(ku=r);let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(r){return r*pr}function nm(r){return r*ks}function im(r){return(r&r-1)===0&&r!==0}function sm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function rm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function om(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function he(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var fd={DEG2RAD:pr,RAD2DEG:ks,generateUUID:Mn,clamp:Ne,euclideanModulo:yh,mapLinear:qp,inverseLerp:Xp,lerp:mr,damp:Yp,pingpong:jp,smoothstep:Kp,smootherstep:Zp,randInt:Jp,randFloat:$p,randFloatSpread:Qp,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:he,denormalize:Nn},wt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],_=i[4],v=i[7],R=i[2],S=i[5],E=i[8];return s[0]=o*x+a*y+l*R,s[3]=o*m+a*_+l*S,s[6]=o*p+a*v+l*E,s[1]=c*x+h*y+u*R,s[4]=c*m+h*_+u*S,s[7]=c*p+h*v+u*E,s[2]=f*x+d*y+g*R,s[5]=f*m+d*_+g*S,s[8]=f*p+d*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(il.makeScale(t,e)),this}rotate(t){return this.premultiply(il.makeRotation(-t)),this}translate(t,e){return this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new Xt;function dd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Mr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function am(){let r=Mr("canvas");return r.style.display="block",r}var Fu={};function zo(r){r in Fu||(Fu[r]=!0,console.warn(r))}function lm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function cm(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hm(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Bu=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hu=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ir={[ze]:{transfer:Oo,primaries:ko,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[De]:{transfer:ye,primaries:ko,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[wa]:{transfer:Oo,primaries:Fo,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Hu),fromReference:r=>r.applyMatrix3(Bu)},[xh]:{transfer:ye,primaries:Fo,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Hu),fromReference:r=>r.applyMatrix3(Bu).convertLinearToSRGB()}},um=new Set([ze,wa]),ne={enabled:!0,_workingColorSpace:ze,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!um.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=ir[t].toReference,i=ir[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return ir[r].primaries},getTransfer:function(r){return r===wi?Oo:ir[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(ir[t].luminanceCoefficients)}};function Cs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function sl(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var hs,Mc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=Mr("canvas")),hs.width=t.width,hs.height=t.height;let n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Cs(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(rl(i[o].image)):s.push(rl(i[o]))}else s=rl(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function rl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Mc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dm=0,Ue=class r extends Ti{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ii,i=ii,s=Ve,o=vn,a=bn,l=oi,c=r.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Mn(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Qf;Ue.DEFAULT_ANISOTROPY=1;var se=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,R=(p+1)/2,S=(h+f)/4,E=(u+x)/4,I=(g+m)/4;return _>v&&_>R?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=S/n,s=E/n):v>R?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=I/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=E/s,i=I/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vo=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),S=Math.atan2(R,p*y);m=Math.sin(m*S)/R,a=Math.sin(a*S)/R}let v=a*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new P,Vu=new ve,rn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),eo.subVectors(this.max,sr),us.subVectors(t.a,sr),fs.subVectors(t.b,sr),ds.subVectors(t.c,sr),xi.subVectors(fs,us),yi.subVectors(ds,fs),Fi.subVectors(us,ds);let e=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!al(e,us,fs,ds,eo)||(e=[1,0,0,0,1,0,0,0,1],!al(e,us,fs,ds,eo))?!1:(no.crossVectors(xi,yi),e=[no.x,no.y,no.z],al(e,us,fs,ds,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new P,new P,new P,new P,new P,new P,new P,new P],Pn=new P,to=new rn,us=new P,fs=new P,ds=new P,xi=new P,yi=new P,Fi=new P,sr=new P,eo=new P,no=new P,Bi=new P;function al(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Bi.fromArray(r,s);let a=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pm=new rn,rr=new P,ll=new P,Je=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(ll)),this.expandByPoint(rr.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new P,cl=new P,io=new P,_i=new P,hl=new P,so=new P,ul=new P,Zi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){cl.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(cl);let s=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=_i.dot(this.direction),l=-_i.dot(io),c=_i.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(cl).addScaledVector(io,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,i,s){hl.subVectors(e,t),so.subVectors(n,t),ul.crossVectors(hl,so);let o=this.direction.dot(ul),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let l=a*this.direction.dot(so.crossVectors(_i,so));if(l<0)return null;let c=a*this.direction.dot(hl.cross(_i));if(c<0||l+c>o)return null;let h=-a*_i.dot(ul);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),s=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,n){let i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),vi.crossVectors(n,hn),vi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),vi.crossVectors(n,hn)),vi.normalize(),ro.crossVectors(hn,vi),i[0]=vi.x,i[4]=ro.x,i[8]=hn.x,i[1]=vi.y,i[5]=ro.y,i[9]=hn.y,i[2]=vi.z,i[6]=ro.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],R=n[15],S=i[0],E=i[4],I=i[8],F=i[12],M=i[1],w=i[5],z=i[9],H=i[13],q=i[2],Z=i[6],X=i[10],Q=i[14],Y=i[3],rt=i[7],ot=i[11],xt=i[15];return s[0]=o*S+a*M+l*q+c*Y,s[4]=o*E+a*w+l*Z+c*rt,s[8]=o*I+a*z+l*X+c*ot,s[12]=o*F+a*H+l*Q+c*xt,s[1]=h*S+u*M+f*q+d*Y,s[5]=h*E+u*w+f*Z+d*rt,s[9]=h*I+u*z+f*X+d*ot,s[13]=h*F+u*H+f*Q+d*xt,s[2]=g*S+x*M+m*q+p*Y,s[6]=g*E+x*w+m*Z+p*rt,s[10]=g*I+x*z+m*X+p*ot,s[14]=g*F+x*H+m*Q+p*xt,s[3]=y*S+_*M+v*q+R*Y,s[7]=y*E+_*w+v*Z+R*rt,s[11]=y*I+_*z+v*X+R*ot,s[15]=y*F+_*H+v*Q+R*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,R=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,S=e*y+n*_+i*v+s*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=y*E,t[1]=(x*f*s-u*m*s-x*i*d+n*m*d+u*i*p-n*f*p)*E,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*E,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=_*E,t[5]=(h*m*s-g*f*s+g*i*d-e*m*d-h*i*p+e*f*p)*E,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*E,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=v*E,t[9]=(g*u*s-h*x*s-g*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=R*E,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,y=l*c,_=l*h,v=l*u,R=n.x,S=n.y,E=n.z;return i[0]=(1-(x+p))*R,i[1]=(d+v)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+p))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(g+_)*E,i[9]=(m-y)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ln.copy(this);let c=1/s,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=si){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===si)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Bo)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=si){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h,g,x;if(a===si)g=(o+s)*u,x=-2*u;else if(a===Bo)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new P,Ln=new Ot,mm=new P(0,0,0),gm=new P(1,1,1),vi=new P,ro=new P,hn=new P,Gu=new Ot,Wu=new ve,wn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,qu=new P,ms=new ve,Jn=new Ot,oo=new P,or=new P,ym=new P,_m=new ve,Xu=new P(1,0,0),Yu=new P(0,1,0),ju=new P(0,0,1),Ku={type:"added"},vm={type:"removed"},gs={type:"childadded",child:null},fl={type:"childremoved",child:null},be=class r extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new P,e=new wn,n=new ve,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Xt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Xu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(or,oo,this.up):Jn.lookAt(oo,or,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(Jn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};be.DEFAULT_UP=new P(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new P,$n=new P,dl=new P,Qn=new P,xs=new P,ys=new P,Zu=new P,pl=new P,ml=new P,gl=new P,xl=new se,yl=new se,_l=new se,Yi=class r{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Dn.subVectors(i,e),$n.subVectors(n,e),dl.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot($n),l=Dn.dot(dl),c=$n.dot($n),h=$n.dot(dl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return xl.setScalar(0),yl.setScalar(0),_l.setScalar(0),xl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xl,s.x),o.addScaledVector(yl,s.y),o.addScaledVector(_l,s.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),$n.subVectors(t,e),Dn.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Dn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;xs.subVectors(i,n),ys.subVectors(s,n),pl.subVectors(t,n);let l=xs.dot(pl),c=ys.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,i);let h=xs.dot(ml),u=ys.dot(ml);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(xs,o);gl.subVectors(t,s);let d=xs.dot(gl),g=ys.dot(gl);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ys,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Zu.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Zu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(xs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function vl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=yh(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vl(o,s,t+1/3),this.g=vl(o,s,t),this.b=vl(o,s,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=De){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=sl(t.r),this.g=sl(t.g),this.b=sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ne.fromWorkingColorSpace(He.copy(this),t),Math.round(Ne(He.r*255,0,255))*65536+Math.round(Ne(He.g*255,0,255))*256+Math.round(Ne(He.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,s=He.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=De){ne.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(ao);let n=mr(bi.h,ao.h,e),i=mr(bi.s,ao.s,e),s=mr(bi.l,ao.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new zt;zt.NAMES=pd;var bm=0,fn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Ts,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Fl,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$e=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new P,lo=new wt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}};var Go=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mm=0,_n=new Ot,bl=new be,_s=new P,un=new rn,ar=new rn,Le=new P,Ae=class r extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?Wo:Go)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(un.min,ar.min),un.expandByPoint(Le),Le.addVectors(un.max,ar.max),un.expandByPoint(Le)):(un.expandByPoint(ar.min),un.expandByPoint(ar.max))}un.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Le.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),Le.add(_s)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let c=new P,h=new P,u=new P,f=new wt,d=new wt,g=new wt,x=new P,m=new P;function p(I,F,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,F),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[I].add(x),a[F].add(x),a[M].add(x),l[I].add(m),l[F].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,F=y.length;I<F;++I){let M=y[I],w=M.start,z=M.count;for(let H=w,q=w+z;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new P,v=new P,R=new P,S=new P;function E(I){R.fromBufferAttribute(i,I),S.copy(R);let F=a[I];_.copy(F),_.sub(R.multiplyScalar(R.dot(F))).normalize(),v.crossVectors(S,F);let w=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,w)}for(let I=0,F=y.length;I<F;++I){let M=y[I],w=M.start,z=M.count;for(let H=w,q=w+z;H<q;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new Ot,Hi=new Zi,co=new Je,$u=new P,ho=new P,uo=new P,fo=new P,Ml=new P,po=new P,Qu=new P,mo=new P,ge=class extends be{constructor(t=new Ae,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){po.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ml.fromBufferAttribute(u,t),o?po.addScaledVector(Ml,h):po.addScaledVector(Ml.sub(e),h))}e.add(po)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),Hi.copy(t.ray).recast(t.near),!(co.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(co,$u)===null||Hi.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Ju.copy(s).invert(),Hi.copy(t.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,R=_;v<R;v+=3){let S=a.getX(v),E=a.getX(v+1),I=a.getX(v+2);i=go(this,p,t,n,c,h,u,S,E,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);i=go(this,o,t,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,R=_;v<R;v+=3){let S=v,E=v+1,I=v+2;i=go(this,p,t,n,c,h,u,S,E,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;i=go(this,o,t,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function wm(r,t,e,n,i,s,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Bn,a),l===null)return null;mo.copy(a),mo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:r}}function go(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,ho),r.getVertexPosition(l,uo),r.getVertexPosition(c,fo);let h=wm(r,t,e,n,ho,uo,fo,Qu);if(h){let u=new P;Yi.getBarycoord(Qu,ho,uo,fo,u),i&&(h.uv=Yi.getInterpolatedAttribute(i,a,l,c,u,new wt)),s&&(h.uv1=Yi.getInterpolatedAttribute(s,a,l,c,u,new wt)),o&&(h.normal=Yi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Yi.getNormal(ho,uo,fo,f.normal),h.face=f,h.barycoord=u}return h}var Ji=class r extends Ae{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(x,m,p,y,_,v,R,S,E,I,F){let M=v/E,w=R/I,z=v/2,H=R/2,q=S/2,Z=E+1,X=I+1,Q=0,Y=0,rt=new P;for(let ot=0;ot<X;ot++){let xt=ot*w-H;for(let Gt=0;Gt<Z;Gt++){let Ft=Gt*M-z;rt[x]=Ft*y,rt[m]=xt*_,rt[p]=q,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Gt/E),u.push(1-ot/I),Q+=1}}for(let ot=0;ot<I;ot++)for(let xt=0;xt<E;xt++){let Gt=f+xt+Z*ot,Ft=f+xt+Z*(ot+1),J=f+(xt+1)+Z*(ot+1),st=f+(xt+1)+Z*ot;l.push(Gt,Ft,st),l.push(Ft,J,st),Y+=6}a.addGroup(d,Y,F),d+=Y,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(r){let t={};for(let e=0;e<r.length;e++){let n=Fs(r[e]);for(let i in n)t[i]=n[i]}return t}function Sm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function md(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Am={clone:Fs,merge:Ke},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new P,tf=new wt,ef=new wt,Re=class extends qo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,bs=1,Ac=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Re(vs,bs,t,e);i.layers=this.layers,this.add(i);let s=new Re(vs,bs,t,e);s.layers=this.layers,this.add(s);let o=new Re(vs,bs,t,e);o.layers=this.layers,this.add(o);let a=new Re(vs,bs,t,e);a.layers=this.layers,this.add(a);let l=new Re(vs,bs,t,e);l.layers=this.layers,this.add(l);let c=new Re(vs,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends Ue{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ji(5,5,5),s=new Qe({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Ai});s.uniforms.tEquirect.value=e;let o=new ge(i,s),a=e.minFilter;return e.minFilter===vn&&(e.minFilter=Ve),new Ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},wl=new P,Rm=new P,Cm=new Xt,ni=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wl.subVectors(n,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cm.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Je,xo=new P,Sr=class{constructor(t=new ni,e=new ni,n=new ni,i=new ni,s=new ni,o=new ni){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],_=i[14],v=i[15];if(n[0].setComponents(l-s,f-c,m-d,v-p).normalize(),n[1].setComponents(l+s,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+y).normalize(),n[3].setComponents(l-o,f-h,m-g,v-y).normalize(),n[4].setComponents(l-a,f-u,m-x,v-_).normalize(),e===si)n[5].setComponents(l+a,f+u,m+x,v+_).normalize();else if(e===Bo)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(xo.x=i.normal.x>0?t.max.x:t.min.x,xo.y=i.normal.y>0?t.max.y:t.min.y,xo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Im(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ri=class r extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*u-s;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),S=y+1+c*p;d.push(_,v,S),d.push(v,R,S)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`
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
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,cx=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:zm,aomap_fragment:Om,aomap_pars_fragment:km,batching_pars_vertex:Fm,batching_vertex:Bm,begin_vertex:Hm,beginnormal_vertex:Vm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Km,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:Qm,common:tg,cube_uv_reflection_fragment:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:wg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:bg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:zg,map_fragment:Og,map_pars_fragment:kg,map_particle_fragment:Fg,map_particle_pars_fragment:Bg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Gg,morphcolor_vertex:Wg,morphnormal_vertex:qg,morphtarget_pars_vertex:Xg,morphtarget_vertex:Yg,normal_fragment_begin:jg,normal_fragment_maps:Kg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:a0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:d0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:b0,tonemapping_fragment:M0,tonemapping_pars_fragment:w0,transmission_fragment:S0,transmission_pars_fragment:A0,uv_pars_fragment:E0,uv_pars_vertex:T0,uv_vertex:R0,worldpos_vertex:C0,background_vert:I0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:D0,cube_vert:N0,cube_frag:U0,depth_vert:z0,depth_frag:O0,distanceRGBA_vert:k0,distanceRGBA_frag:F0,equirect_vert:B0,equirect_frag:H0,linedashed_vert:V0,linedashed_frag:G0,meshbasic_vert:W0,meshbasic_frag:q0,meshlambert_vert:X0,meshlambert_frag:Y0,meshmatcap_vert:j0,meshmatcap_frag:K0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:Q0,meshphysical_vert:tx,meshphysical_frag:ex,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},_t={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new zt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ke([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ke([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new zt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ke([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ke([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ke([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ke([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ke([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ke([_t.lights,_t.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Fn.physical={uniforms:Ke([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var yo={r:0,b:0,g:0},Gi=new wn,hx=new Ot;function ux(r,t,e,n,i,s,o){let a=new zt(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===ba)?(h===void 0&&(h=new ge(new Ji(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Fs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(Gi)),h.material.toneMapped=ne.getTransfer(v.colorSpace)!==ye,(u!==v||f!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new Ri(2,2),new Qe({name:"BackgroundMaterial",uniforms:Fs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(yo,md(r)),n.buffers.color.setClear(yo.r,yo.g,yo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function fx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,w,z,H,q){let Z=!1,X=u(H,z,w);s!==X&&(s=X,c(s.object)),Z=d(M,H,z,q),Z&&g(M,H,z,q),q!==null&&t.update(q,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(M,w,z,H),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,w,z){let H=z.wireframe===!0,q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[w.id];Z===void 0&&(Z={},q[w.id]=Z);let X=Z[H];return X===void 0&&(X=f(l()),Z[H]=X),X}function f(M){let w=[],z=[],H=[];for(let q=0;q<e;q++)w[q]=0,z[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,w,z,H){let q=s.attributes,Z=w.attributes,X=0,Q=z.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ot=q[Y],xt=Z[Y];if(xt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),ot===void 0||ot.attribute!==xt||xt&&ot.data!==xt.data)return!0;X++}return s.attributesNum!==X||s.index!==H}function g(M,w,z,H){let q={},Z=w.attributes,X=0,Q=z.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ot=Z[Y];ot===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let xt={};xt.attribute=ot,ot&&ot.data&&(xt.data=ot.data),q[Y]=xt,X++}s.attributes=q,s.attributesNum=X,s.index=H}function x(){let M=s.newAttributes;for(let w=0,z=M.length;w<z;w++)M[w]=0}function m(M){p(M,0)}function p(M,w){let z=s.newAttributes,H=s.enabledAttributes,q=s.attributeDivisors;z[M]=1,H[M]===0&&(r.enableVertexAttribArray(M),H[M]=1),q[M]!==w&&(r.vertexAttribDivisor(M,w),q[M]=w)}function y(){let M=s.newAttributes,w=s.enabledAttributes;for(let z=0,H=w.length;z<H;z++)w[z]!==M[z]&&(r.disableVertexAttribArray(z),w[z]=0)}function _(M,w,z,H,q,Z,X){X===!0?r.vertexAttribIPointer(M,w,z,q,Z):r.vertexAttribPointer(M,w,z,H,q,Z)}function v(M,w,z,H){x();let q=H.attributes,Z=z.getAttributes(),X=w.defaultAttributeValues;for(let Q in Z){let Y=Z[Q];if(Y.location>=0){let rt=q[Q];if(rt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let ot=rt.normalized,xt=rt.itemSize,Gt=t.get(rt);if(Gt===void 0)continue;let Ft=Gt.buffer,J=Gt.type,st=Gt.bytesPerElement,Mt=J===r.INT||J===r.UNSIGNED_INT||rt.gpuType===hh;if(rt.isInterleavedBufferAttribute){let dt=rt.data,Dt=dt.stride,Rt=rt.offset;if(dt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<Y.locationSize;Bt++)p(Y.location+Bt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt);r.bindBuffer(r.ARRAY_BUFFER,Ft);for(let Bt=0;Bt<Y.locationSize;Bt++)_(Y.location+Bt,xt/Y.locationSize,J,ot,Dt*st,(Rt+xt/Y.locationSize*Bt)*st,Mt)}else{if(rt.isInstancedBufferAttribute){for(let dt=0;dt<Y.locationSize;dt++)p(Y.location+dt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let dt=0;dt<Y.locationSize;dt++)m(Y.location+dt);r.bindBuffer(r.ARRAY_BUFFER,Ft);for(let dt=0;dt<Y.locationSize;dt++)_(Y.location+dt,xt/Y.locationSize,J,ot,xt*st,xt/Y.locationSize*dt*st,Mt)}}else if(X!==void 0){let ot=X[Q];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(Y.location,ot);break;case 3:r.vertexAttrib3fv(Y.location,ot);break;case 4:r.vertexAttrib4fv(Y.location,ot);break;default:r.vertexAttrib1fv(Y.location,ot)}}}}y()}function R(){I();for(let M in n){let w=n[M];for(let z in w){let H=w[z];for(let q in H)h(H[q].object),delete H[q];delete w[z]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let z in w){let H=w[z];for(let q in H)h(H[q].object),delete H[q];delete w[z]}delete n[M.id]}function E(M){for(let w in n){let z=n[w];if(z[M.id]===void 0)continue;let H=z[M.id];for(let q in H)h(H[q].object),delete H[q];delete z[M.id]}}function I(){F(),o=!0,s!==i&&(s=i,c(s.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:F,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function dx(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];for(let x=0;x<f.length;x++)e.update(g,n,f[x])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function px(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==bn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==oi&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Un&&!I)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:S}}function mx(r){let t=this,e=null,n=0,i=!1,s=!1,o=new ni,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let R=0;R!==_;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function gx(r){let t=new WeakMap;function e(o,a){return a===Yl?o.mapping=Ls:a===jl&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yl||a===jl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ec(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Bs=class extends qo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},As=4,nf=[.125,.215,.35,.446,.526,.582],ji=20,Sl=new Bs,sf=new zt,Al=null,El=0,Tl=0,Rl=!1,qi=(1+Math.sqrt(5))/2,Ms=1/qi,rf=[new P(-qi,Ms,0),new P(qi,Ms,0),new P(-Ms,0,qi),new P(Ms,0,qi),new P(0,qi,-Ms),new P(0,qi,Ms),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Al=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,El,Tl),this._renderer.xr.enabled=Rl,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Fr,format:bn,colorSpace:ze,depthBuffer:!1},i=of(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xx(s)),this._blurMaterial=yx(s,t,e)}return i}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,n,i){let a=new Re(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(sf),h.toneMapping=Ei,h.autoClear=!1;let d=new $e({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new ge(new Ji,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(sf),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;_o(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ls||t.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;_o(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rf[(i-s-1)%rf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ji-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):ji;m>ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let p=[],y=0;for(let E=0;E<ji;++E){let I=E/x,F=Math.exp(-I*I/2);p.push(F),E===0?y+=F:E<m&&(y+=2*F)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[i],R=3*v*(i>_-As?i-_+As:0),S=4*(this._cubeSize-v);_o(e,R,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Sl)}};function xx(r){let t=[],e=[],n=[],i=r,s=r-As+1+nf.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-As?l=nf[o-r+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,I=S>2?0:-1,F=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];y.set(F,x*g*S),_.set(f,m*g*S);let M=[S,S,S,S,S,S];v.set(M,p*g*S)}let R=new Ae;R.setAttribute("position",new xe(y,x)),R.setAttribute("uv",new xe(_,m)),R.setAttribute("faceIndex",new xe(v,p)),t.push(R),i>As&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function of(r,t,e){let n=new ai(r,t,e);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function yx(r,t,e){let n=new Float32Array(ji),i=new P(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function af(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function lf(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function _x(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yl||l===jl,h=l===Ls||l===Ds;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hs(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Hs(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&zo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bx(r,t,e,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let R=y[_+0],S=y[_+1],E=y[_+2];f.push(R,S,S,E,E,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let R=_+0,S=_+1,E=_+2;f.push(R,S,S,E,E,R)}}else return;let m=new(dd(f)?Wo:Go)(f,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Mx(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y];for(let y=0;y<x.length;y++)e.update(p,n,x[y])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sx(r,t,e){let n=new WeakMap,i=new se;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let F=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*R*4*u),E=new Vo(S,v,R,u);E.type=Un,E.needsUpdate=!0;let I=_*4;for(let M=0;M<u;M++){let w=m[M],z=p[M],H=y[M],q=v*R*4*M;for(let Z=0;Z<w.count;Z++){let X=Z*I;d===!0&&(i.fromBufferAttribute(w,Z),S[q+X+0]=i.x,S[q+X+1]=i.y,S[q+X+2]=i.z,S[q+X+3]=0),g===!0&&(i.fromBufferAttribute(z,Z),S[q+X+4]=i.x,S[q+X+5]=i.y,S[q+X+6]=i.z,S[q+X+7]=0),x===!0&&(i.fromBufferAttribute(H,Z),S[q+X+8]=i.x,S[q+X+9]=i.y,S[q+X+10]=i.z,S[q+X+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new wt(v,R)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Ax(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Yo=class extends Ue{constructor(t,e,n,i,s,o,a,l,c,h=Rs){if(h!==Rs&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Ki),n===void 0&&h===Us&&(n=Ns),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=l!==void 0?l:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new Ue,cf=new Yo(1,1),yd=new Vo,_d=new Sc,vd=new Xo,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Ks(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=hf[i];if(s===void 0&&(s=new Float32Array(i),hf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ce(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ie(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Sa(r,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ex(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2fv(this.addr,t),Ie(e,t)}}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;r.uniform3fv(this.addr,t),Ie(e,t)}}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4fv(this.addr,t),Ie(e,t)}}function Ix(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;pf.set(n),r.uniformMatrix2fv(this.addr,!1,pf),Ie(e,n)}}function Px(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;df.set(n),r.uniformMatrix3fv(this.addr,!1,df),Ie(e,n)}}function Lx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;ff.set(n),r.uniformMatrix4fv(this.addr,!1,ff),Ie(e,n)}}function Dx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2iv(this.addr,t),Ie(e,t)}}function Ux(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3iv(this.addr,t),Ie(e,t)}}function zx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4iv(this.addr,t),Ie(e,t)}}function Ox(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function kx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2uiv(this.addr,t),Ie(e,t)}}function Fx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3uiv(this.addr,t),Ie(e,t)}}function Bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4uiv(this.addr,t),Ie(e,t)}}function Hx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(cf.compareFunction=ud,s=cf):s=xd,e.setTexture2D(t||s,i)}function Vx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_d,i)}function Gx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vd,i)}function Wx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yd,i)}function qx(r){switch(r){case 5126:return Ex;case 35664:return Tx;case 35665:return Rx;case 35666:return Cx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return zx;case 5125:return Ox;case 36294:return kx;case 36295:return Fx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}function Xx(r,t){r.uniform1fv(this.addr,t)}function Yx(r,t){let e=Ks(t,this.size,2);r.uniform2fv(this.addr,e)}function jx(r,t){let e=Ks(t,this.size,3);r.uniform3fv(this.addr,e)}function Kx(r,t){let e=Ks(t,this.size,4);r.uniform4fv(this.addr,e)}function Zx(r,t){let e=Ks(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Jx(r,t){let e=Ks(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $x(r,t){let e=Ks(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Qx(r,t){r.uniform1iv(this.addr,t)}function ty(r,t){r.uniform2iv(this.addr,t)}function ey(r,t){r.uniform3iv(this.addr,t)}function ny(r,t){r.uniform4iv(this.addr,t)}function iy(r,t){r.uniform1uiv(this.addr,t)}function sy(r,t){r.uniform2uiv(this.addr,t)}function ry(r,t){r.uniform3uiv(this.addr,t)}function oy(r,t){r.uniform4uiv(this.addr,t)}function ay(r,t,e){let n=this.cache,i=t.length,s=Sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||xd,s[o])}function ly(r,t,e){let n=this.cache,i=t.length,s=Sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||_d,s[o])}function cy(r,t,e){let n=this.cache,i=t.length,s=Sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||vd,s[o])}function hy(r,t,e){let n=this.cache,i=t.length,s=Sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yd,s[o])}function uy(r){switch(r){case 5126:return Xx;case 35664:return Yx;case 35665:return jx;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Qx;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},Rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function mf(r,t){r.seq.push(t),r.map[t.id]=t}function fy(r,t,e){let n=r.name,i=n.length;for(Cl.lastIndex=0;;){let s=Cl.exec(n),o=Cl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){mf(e,c===void 0?new Tc(a,r,t):new Rc(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Cc(a),mf(e,u)),e=u}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);fy(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function gf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var dy=37297,py=0;function my(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function gy(r){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(r),n;switch(t===e?n="":t===Fo&&e===ko?n="LinearDisplayP3ToLinearSRGB":t===ko&&e===Fo&&(n="LinearSRGBToLinearDisplayP3"),r){case ze:case wa:return[n,"LinearTransferOETF"];case De:case xh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function xf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+my(r.getShaderSource(t),o)}else return i}function xy(r,t){let e=gy(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function yy(r,t){let e;switch(t){case Tp:e="Linear";break;case Rp:e="Reinhard";break;case Cp:e="Cineon";break;case lh:e="ACESFilmic";break;case Pp:e="AgX";break;case Lp:e="Neutral";break;case Ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vo=new P;function _y(){ne.getLuminanceCoefficients(vo);let r=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function by(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function My(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function fr(r){return r!==""}function yf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _f(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(r){return r.replace(wy,Ay)}var Sy=new Map;function Ay(r,t){let e=qt[t];if(e===void 0){let n=Sy.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(r){return r.replace(Ey,Ty)}function Ty(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function bf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ry(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Jf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Cy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Iy(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Py(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case $f:t="ENVMAP_BLENDING_MULTIPLY";break;case Ap:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function Ly(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Dy(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ry(e),c=Cy(e),h=Iy(e),u=Py(e),f=Ly(e),d=vy(e),g=by(s),x=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(m=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,xy("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=Ic(o),o=yf(o,e),o=_f(o,e),a=Ic(a),a=yf(a,e),a=_f(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,R=gf(i,i.VERTEX_SHADER,_),S=gf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,R),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(w){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),H=i.getShaderInfoLog(R).trim(),q=i.getShaderInfoLog(S).trim(),Z=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,R,S);else{let Q=xf(i,R,"vertex"),Y=xf(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+Q+`
`+Y)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||q==="")&&(X=!1);X&&(w.diagnostics={runnable:Z,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(R),i.deleteShader(S),I=new Is(i,x),F=My(i,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let F;this.getAttributes=function(){return F===void 0&&E(this),F};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,dy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=py++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}var Ny=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lc(t),e.set(t,n)),n}},Lc=class{constructor(t){this.id=Ny++,this.code=t,this.usedTimes=0}};function Uy(r,t,e,n,i,s,o){let a=new wr,l=new Pc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,w,z,H,q){let Z=H.fog,X=q.geometry,Q=M.isMeshStandardMaterial?H.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||Q),rt=Y&&Y.mapping===ba?Y.image.height:null,ot=x[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Gt=xt!==void 0?xt.length:0,Ft=0;X.morphAttributes.position!==void 0&&(Ft=1),X.morphAttributes.normal!==void 0&&(Ft=2),X.morphAttributes.color!==void 0&&(Ft=3);let J,st,Mt,dt;if(ot){let pe=Fn[ot];J=pe.vertexShader,st=pe.fragmentShader}else J=M.vertexShader,st=M.fragmentShader,l.update(M),Mt=l.getVertexShaderID(M),dt=l.getFragmentShaderID(M);let Dt=r.getRenderTarget(),Rt=q.isInstancedMesh===!0,Bt=q.isBatchedMesh===!0,Yt=!!M.map,Kt=!!M.matcap,U=!!Y,Pe=!!M.aoMap,kt=!!M.lightMap,Ht=!!M.bumpMap,pt=!!M.normalMap,Jt=!!M.displacementMap,Ut=!!M.emissiveMap,C=!!M.metalnessMap,A=!!M.roughnessMap,G=M.anisotropy>0,k=M.clearcoat>0,j=M.dispersion>0,W=M.iridescence>0,ct=M.sheen>0,et=M.transmission>0,lt=G&&!!M.anisotropyMap,Et=k&&!!M.clearcoatMap,nt=k&&!!M.clearcoatNormalMap,ht=k&&!!M.clearcoatRoughnessMap,Tt=W&&!!M.iridescenceMap,Ct=W&&!!M.iridescenceThicknessMap,vt=ct&&!!M.sheenColorMap,Vt=ct&&!!M.sheenRoughnessMap,Pt=!!M.specularMap,te=!!M.specularColorMap,D=!!M.specularIntensityMap,yt=et&&!!M.transmissionMap,K=et&&!!M.thicknessMap,tt=!!M.gradientMap,ut=!!M.alphaMap,mt=M.alphaTest>0,Wt=!!M.alphaHash,de=!!M.extensions,we=Ei;M.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(we=r.toneMapping);let Zt={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:st,defines:M.defines,customVertexShaderID:Mt,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Bt,batchingColor:Bt&&q._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&q.instanceColor!==null,instancingMorph:Rt&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Dt===null?r.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ze,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:Kt,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:rt,aoMap:Pe,lightMap:kt,bumpMap:Ht,normalMap:pt,displacementMap:d&&Jt,emissiveMap:Ut,normalMapObjectSpace:pt&&M.normalMapType===Op,normalMapTangentSpace:pt&&M.normalMapType===hd,metalnessMap:C,roughnessMap:A,anisotropy:G,anisotropyMap:lt,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:nt,clearcoatRoughnessMap:ht,dispersion:j,iridescence:W,iridescenceMap:Tt,iridescenceThicknessMap:Ct,sheen:ct,sheenColorMap:vt,sheenRoughnessMap:Vt,specularMap:Pt,specularColorMap:te,specularIntensityMap:D,transmission:et,transmissionMap:yt,thicknessMap:K,gradientMap:tt,opaque:M.transparent===!1&&M.blending===Ts&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:mt,alphaHash:Wt,combine:M.combine,mapUv:Yt&&m(M.map.channel),aoMapUv:Pe&&m(M.aoMap.channel),lightMapUv:kt&&m(M.lightMap.channel),bumpMapUv:Ht&&m(M.bumpMap.channel),normalMapUv:pt&&m(M.normalMap.channel),displacementMapUv:Jt&&m(M.displacementMap.channel),emissiveMapUv:Ut&&m(M.emissiveMap.channel),metalnessMapUv:C&&m(M.metalnessMap.channel),roughnessMapUv:A&&m(M.roughnessMap.channel),anisotropyMapUv:lt&&m(M.anisotropyMap.channel),clearcoatMapUv:Et&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&m(M.sheenRoughnessMap.channel),specularMapUv:Pt&&m(M.specularMap.channel),specularColorMapUv:te&&m(M.specularColorMap.channel),specularIntensityMapUv:D&&m(M.specularIntensityMap.channel),transmissionMapUv:yt&&m(M.transmissionMap.channel),thicknessMapUv:K&&m(M.thicknessMap.channel),alphaMapUv:ut&&m(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(pt||G),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!X.attributes.uv&&(Yt||ut),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:q.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:Ft,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:we,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===sn,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:de&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&M.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function y(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let z in M.defines)w.push(z),w.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(_(w,M),v(w,M),w.push(r.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),M.push(a.mask)}function R(M){let w=x[M.type],z;if(w){let H=Fn[w];z=Am.clone(H.uniforms)}else z=M.uniforms;return z}function S(M,w){let z;for(let H=0,q=h.length;H<q;H++){let Z=h[H];if(Z.cacheKey===w){z=Z,++z.usedTimes;break}}return z===void 0&&(z=new Dy(r,w,M,s),h.push(z)),z}function E(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function I(M){l.remove(M)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:R,acquireProgram:S,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:F}}function zy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Oy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Mf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function wf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Oy),n.length>1&&n.sort(f||Mf),i.length>1&&i.sort(f||Mf)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function ky(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new wf,r.set(n,[o])):i>=s.length?(o=new wf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Fy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new zt};break;case"SpotLight":e={position:new P,direction:new P,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function By(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Hy=0;function Vy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Gy(r){let t=new Fy,e=By(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,s=new Ot,o=new Ot;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,R=0,S=0,E=0;c.sort(Vy);for(let F=0,M=c.length;F<M;F++){let w=c[F],z=w.color,H=w.intensity,q=w.distance,Z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(w.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(w.sh.coefficients[X],H);E++}else if(w.isDirectionalLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,Y=e.get(w);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=X,d++}else if(w.isSpotLight){let X=t.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(z).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[x]=X;let Q=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,Q.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[x]=Q.matrix,w.castShadow){let Y=e.get(w);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=Z,v++}x++}else if(w.isRectAreaLight){let X=t.get(w);X.color.copy(z).multiplyScalar(H),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=X,m++}else if(w.isPointLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let Q=w.shadow,Y=e.get(w);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=w.shadow.matrix,_++}n.point[g]=X,g++}else if(w.isHemisphereLight){let X=t.get(w);X.skyColor.copy(w.color).multiplyScalar(H),X.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[p]=X,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=E,n.version=Hy++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Sf(r){let t=new Gy(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Wy(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Sf(r),t.set(i,[a])):s>=o.length?(a=new Sf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dc=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nc=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function Yy(r,t,e){let n=new Sr,i=new wt,s=new wt,o=new se,a=new Dc({depthPacking:zp}),l=new Nc,c={},h=e.maxTextureSize,u={[Bn]:We,[We]:Bn,[sn]:sn},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:qy,fragmentShader:Xy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let p=this.type;this.render=function(S,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let F=r.getRenderTarget(),M=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Ai),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==ei&&this.type===ei,q=p===ei&&this.type!==ei;for(let Z=0,X=S.length;Z<X;Z++){let Q=S[Z],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let rt=Y.getFrameExtents();if(i.multiply(rt),s.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/rt.x),i.x=s.x*rt.x,Y.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/rt.y),i.y=s.y*rt.y,Y.mapSize.y=s.y)),Y.map===null||H===!0||q===!0){let xt=this.type!==ei?{minFilter:Ge,magFilter:Ge}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ai(i.x,i.y,xt),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let ot=Y.getViewportCount();for(let xt=0;xt<ot;xt++){let Gt=Y.getViewport(xt);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),z.viewport(o),Y.updateMatrices(Q,xt),n=Y.getFrustum(),v(E,I,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===ei&&y(Y,I),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(F,M,w)};function y(S,E){let I=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ai(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(E,null,I,d,x,null)}function _(S,E,I,F){let M=null,w=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)M=w;else if(M=I.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let z=M.uuid,H=E.uuid,q=c[z];q===void 0&&(q={},c[z]=q);let Z=q[H];Z===void 0&&(Z=M.clone(),q[H]=Z,E.addEventListener("dispose",R)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,F===ei?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=r.properties.get(M);z.light=I}return M}function v(S,E,I,F,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ei)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let H=t.update(S),q=S.material;if(Array.isArray(q)){let Z=H.groups;for(let X=0,Q=Z.length;X<Q;X++){let Y=Z[X],rt=q[Y.materialIndex];if(rt&&rt.visible){let ot=_(S,rt,F,M);S.onBeforeShadow(r,S,E,I,H,ot,Y),r.renderBufferDirect(I,null,H,ot,S,Y),S.onAfterShadow(r,S,E,I,H,ot,Y)}}}else if(q.visible){let Z=_(S,q,F,M);S.onBeforeShadow(r,S,E,I,H,Z,null),r.renderBufferDirect(I,null,H,Z,S,null),S.onAfterShadow(r,S,E,I,H,Z,null)}}let z=S.children;for(let H=0,q=z.length;H<q;H++)v(z[H],E,I,F,M)}function R(S){S.target.removeEventListener("dispose",R);for(let I in c){let F=c[I],M=S.target.uuid;M in F&&(F[M].dispose(),delete F[M])}}}var jy={[Bl]:Hl,[Vl]:ql,[Gl]:Xl,[Ps]:Wl,[Hl]:Bl,[ql]:Vl,[Xl]:Gl,[Wl]:Ps};function Ky(r){function t(){let D=!1,yt=new se,K=null,tt=new se(0,0,0,0);return{setMask:function(ut){K!==ut&&!D&&(r.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){D=ut},setClear:function(ut,mt,Wt,de,we){we===!0&&(ut*=de,mt*=de,Wt*=de),yt.set(ut,mt,Wt,de),tt.equals(yt)===!1&&(r.clearColor(ut,mt,Wt,de),tt.copy(yt))},reset:function(){D=!1,K=null,tt.set(-1,0,0,0)}}}function e(){let D=!1,yt=!1,K=null,tt=null,ut=null;return{setReversed:function(mt){yt=mt},setTest:function(mt){mt?Mt(r.DEPTH_TEST):dt(r.DEPTH_TEST)},setMask:function(mt){K!==mt&&!D&&(r.depthMask(mt),K=mt)},setFunc:function(mt){if(yt&&(mt=jy[mt]),tt!==mt){switch(mt){case Bl:r.depthFunc(r.NEVER);break;case Hl:r.depthFunc(r.ALWAYS);break;case Vl:r.depthFunc(r.LESS);break;case Ps:r.depthFunc(r.LEQUAL);break;case Gl:r.depthFunc(r.EQUAL);break;case Wl:r.depthFunc(r.GEQUAL);break;case ql:r.depthFunc(r.GREATER);break;case Xl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){ut!==mt&&(r.clearDepth(mt),ut=mt)},reset:function(){D=!1,K=null,tt=null,ut=null}}}function n(){let D=!1,yt=null,K=null,tt=null,ut=null,mt=null,Wt=null,de=null,we=null;return{setTest:function(Zt){D||(Zt?Mt(r.STENCIL_TEST):dt(r.STENCIL_TEST))},setMask:function(Zt){yt!==Zt&&!D&&(r.stencilMask(Zt),yt=Zt)},setFunc:function(Zt,pe,ee){(K!==Zt||tt!==pe||ut!==ee)&&(r.stencilFunc(Zt,pe,ee),K=Zt,tt=pe,ut=ee)},setOp:function(Zt,pe,ee){(mt!==Zt||Wt!==pe||de!==ee)&&(r.stencilOp(Zt,pe,ee),mt=Zt,Wt=pe,de=ee)},setLocked:function(Zt){D=Zt},setClear:function(Zt){we!==Zt&&(r.clearStencil(Zt),we=Zt)},reset:function(){D=!1,yt=null,K=null,tt=null,ut=null,mt=null,Wt=null,de=null,we=null}}}let i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,m=null,p=null,y=null,_=null,v=null,R=null,S=new zt(0,0,0),E=0,I=!1,F=null,M=null,w=null,z=null,H=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,X=0,Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=X>=1):Q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=X>=2);let Y=null,rt={},ot=r.getParameter(r.SCISSOR_BOX),xt=r.getParameter(r.VIEWPORT),Gt=new se().fromArray(ot),Ft=new se().fromArray(xt);function J(D,yt,K,tt){let ut=new Uint8Array(4),mt=r.createTexture();r.bindTexture(D,mt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Wt=0;Wt<K;Wt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(yt,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(yt+Wt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return mt}let st={};st[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),st[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),st[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Mt(r.DEPTH_TEST),s.setFunc(Ps),kt(!1),Ht(Ru),Mt(r.CULL_FACE),U(Ai);function Mt(D){c[D]!==!0&&(r.enable(D),c[D]=!0)}function dt(D){c[D]!==!1&&(r.disable(D),c[D]=!1)}function Dt(D,yt){return h[D]!==yt?(r.bindFramebuffer(D,yt),h[D]=yt,D===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=yt),D===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=yt),!0):!1}function Rt(D,yt){let K=f,tt=!1;if(D){K=u.get(yt),K===void 0&&(K=[],u.set(yt,K));let ut=D.textures;if(K.length!==ut.length||K[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Wt=ut.length;mt<Wt;mt++)K[mt]=r.COLOR_ATTACHMENT0+mt;K.length=ut.length,tt=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,tt=!0);tt&&r.drawBuffers(K)}function Bt(D){return d!==D?(r.useProgram(D),d=D,!0):!1}let Yt={[Xi]:r.FUNC_ADD,[lp]:r.FUNC_SUBTRACT,[cp]:r.FUNC_REVERSE_SUBTRACT};Yt[hp]=r.MIN,Yt[up]=r.MAX;let Kt={[fp]:r.ZERO,[dp]:r.ONE,[pp]:r.SRC_COLOR,[kl]:r.SRC_ALPHA,[vp]:r.SRC_ALPHA_SATURATE,[yp]:r.DST_COLOR,[gp]:r.DST_ALPHA,[mp]:r.ONE_MINUS_SRC_COLOR,[Fl]:r.ONE_MINUS_SRC_ALPHA,[_p]:r.ONE_MINUS_DST_COLOR,[xp]:r.ONE_MINUS_DST_ALPHA,[bp]:r.CONSTANT_COLOR,[Mp]:r.ONE_MINUS_CONSTANT_COLOR,[wp]:r.CONSTANT_ALPHA,[Sp]:r.ONE_MINUS_CONSTANT_ALPHA};function U(D,yt,K,tt,ut,mt,Wt,de,we,Zt){if(D===Ai){g===!0&&(dt(r.BLEND),g=!1);return}if(g===!1&&(Mt(r.BLEND),g=!0),D!==ap){if(D!==x||Zt!==I){if((m!==Xi||_!==Xi)&&(r.blendEquation(r.FUNC_ADD),m=Xi,_=Xi),Zt)switch(D){case Ts:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Cu:r.blendFunc(r.ONE,r.ONE);break;case Iu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Pu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ts:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Cu:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Iu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Pu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}p=null,y=null,v=null,R=null,S.set(0,0,0),E=0,x=D,I=Zt}return}ut=ut||yt,mt=mt||K,Wt=Wt||tt,(yt!==m||ut!==_)&&(r.blendEquationSeparate(Yt[yt],Yt[ut]),m=yt,_=ut),(K!==p||tt!==y||mt!==v||Wt!==R)&&(r.blendFuncSeparate(Kt[K],Kt[tt],Kt[mt],Kt[Wt]),p=K,y=tt,v=mt,R=Wt),(de.equals(S)===!1||we!==E)&&(r.blendColor(de.r,de.g,de.b,we),S.copy(de),E=we),x=D,I=!1}function Pe(D,yt){D.side===sn?dt(r.CULL_FACE):Mt(r.CULL_FACE);let K=D.side===We;yt&&(K=!K),kt(K),D.blending===Ts&&D.transparent===!1?U(Ai):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),i.setMask(D.colorWrite);let tt=D.stencilWrite;o.setTest(tt),tt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Jt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(r.SAMPLE_ALPHA_TO_COVERAGE):dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){F!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),F=D)}function Ht(D){D!==rp?(Mt(r.CULL_FACE),D!==M&&(D===Ru?r.cullFace(r.BACK):D===op?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):dt(r.CULL_FACE),M=D}function pt(D){D!==w&&(Z&&r.lineWidth(D),w=D)}function Jt(D,yt,K){D?(Mt(r.POLYGON_OFFSET_FILL),(z!==yt||H!==K)&&(r.polygonOffset(yt,K),z=yt,H=K)):dt(r.POLYGON_OFFSET_FILL)}function Ut(D){D?Mt(r.SCISSOR_TEST):dt(r.SCISSOR_TEST)}function C(D){D===void 0&&(D=r.TEXTURE0+q-1),Y!==D&&(r.activeTexture(D),Y=D)}function A(D,yt,K){K===void 0&&(Y===null?K=r.TEXTURE0+q-1:K=Y);let tt=rt[K];tt===void 0&&(tt={type:void 0,texture:void 0},rt[K]=tt),(tt.type!==D||tt.texture!==yt)&&(Y!==K&&(r.activeTexture(K),Y=K),r.bindTexture(D,yt||st[D]),tt.type=D,tt.texture=yt)}function G(){let D=rt[Y];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function k(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(D){Gt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Gt.copy(D))}function vt(D){Ft.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),Ft.copy(D))}function Vt(D,yt){let K=l.get(yt);K===void 0&&(K=new WeakMap,l.set(yt,K));let tt=K.get(D);tt===void 0&&(tt=r.getUniformBlockIndex(yt,D.name),K.set(D,tt))}function Pt(D,yt){let tt=l.get(yt).get(D);a.get(yt)!==tt&&(r.uniformBlockBinding(yt,tt,D.__bindingPointIndex),a.set(yt,tt))}function te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Y=null,rt={},h={},u=new WeakMap,f=[],d=null,g=!1,x=null,m=null,p=null,y=null,_=null,v=null,R=null,S=new zt(0,0,0),E=0,I=!1,F=null,M=null,w=null,z=null,H=null,Gt.set(0,0,r.canvas.width,r.canvas.height),Ft.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:Mt,disable:dt,bindFramebuffer:Dt,drawBuffers:Rt,useProgram:Bt,setBlending:U,setMaterial:Pe,setFlipSided:kt,setCullFace:Ht,setLineWidth:pt,setPolygonOffset:Jt,setScissorTest:Ut,activeTexture:C,bindTexture:A,unbindTexture:G,compressedTexImage2D:k,compressedTexImage3D:j,texImage2D:ht,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Pt,texStorage2D:Et,texStorage3D:nt,texSubImage2D:W,texSubImage3D:ct,compressedTexSubImage2D:et,compressedTexSubImage3D:lt,scissor:Ct,viewport:vt,reset:te}}function Af(r,t,e,n){let i=Zy(n);switch(e){case id:return r*t;case rd:return r*t;case od:return r*t*2;case dh:return r*t/i.components*i.byteLength;case ph:return r*t/i.components*i.byteLength;case ad:return r*t*2/i.components*i.byteLength;case mh:return r*t*2/i.components*i.byteLength;case sd:return r*t*3/i.components*i.byteLength;case bn:return r*t*4/i.components*i.byteLength;case gh:return r*t*4/i.components*i.byteLength;case Po:case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Zl:case $l:return Math.max(r,16)*Math.max(t,8)/4;case Kl:case Jl:return Math.max(r,8)*Math.max(t,8)/2;case Ql:case tc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ec:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Uo:case gc:case xc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ld:case yc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case _c:case vc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zy(r){switch(r){case oi:case td:return{byteLength:1,components:1};case br:case ed:case Fr:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case Ki:case hh:case Un:return{byteLength:4,components:1};case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Jy(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,A){return d?new OffscreenCanvas(C,A):Mr("canvas")}function x(C,A,G){let k=1,j=Ut(C);if((j.width>G||j.height>G)&&(k=G/Math.max(j.width,j.height)),k<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let W=Math.floor(k*j.width),ct=Math.floor(k*j.height);u===void 0&&(u=g(W,ct));let et=A?g(W,ct):u;return et.width=W,et.height=ct,et.getContext("2d").drawImage(C,0,0,W,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+W+"x"+ct+")."),et}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps&&C.minFilter!==Ge&&C.minFilter!==Ve}function p(C){r.generateMipmap(C)}function y(C,A,G,k,j=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=A;if(A===r.RED&&(G===r.FLOAT&&(W=r.R32F),G===r.HALF_FLOAT&&(W=r.R16F),G===r.UNSIGNED_BYTE&&(W=r.R8)),A===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.R8UI),G===r.UNSIGNED_SHORT&&(W=r.R16UI),G===r.UNSIGNED_INT&&(W=r.R32UI),G===r.BYTE&&(W=r.R8I),G===r.SHORT&&(W=r.R16I),G===r.INT&&(W=r.R32I)),A===r.RG&&(G===r.FLOAT&&(W=r.RG32F),G===r.HALF_FLOAT&&(W=r.RG16F),G===r.UNSIGNED_BYTE&&(W=r.RG8)),A===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RG8UI),G===r.UNSIGNED_SHORT&&(W=r.RG16UI),G===r.UNSIGNED_INT&&(W=r.RG32UI),G===r.BYTE&&(W=r.RG8I),G===r.SHORT&&(W=r.RG16I),G===r.INT&&(W=r.RG32I)),A===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGB8UI),G===r.UNSIGNED_SHORT&&(W=r.RGB16UI),G===r.UNSIGNED_INT&&(W=r.RGB32UI),G===r.BYTE&&(W=r.RGB8I),G===r.SHORT&&(W=r.RGB16I),G===r.INT&&(W=r.RGB32I)),A===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),G===r.UNSIGNED_INT&&(W=r.RGBA32UI),G===r.BYTE&&(W=r.RGBA8I),G===r.SHORT&&(W=r.RGBA16I),G===r.INT&&(W=r.RGBA32I)),A===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),A===r.RGBA){let ct=j?Oo:ne.getTransfer(k);G===r.FLOAT&&(W=r.RGBA32F),G===r.HALF_FLOAT&&(W=r.RGBA16F),G===r.UNSIGNED_BYTE&&(W=ct===ye?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(C,A){let G;return C?A===null||A===Ki||A===Ns?G=r.DEPTH24_STENCIL8:A===Un?G=r.DEPTH32F_STENCIL8:A===br&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ki||A===Ns?G=r.DEPTH_COMPONENT24:A===Un?G=r.DEPTH_COMPONENT32F:A===br&&(G=r.DEPTH_COMPONENT16),G}function v(C,A){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==Ve?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function R(C){let A=C.target;A.removeEventListener("dispose",R),E(A),A.isVideoTexture&&h.delete(A)}function S(C){let A=C.target;A.removeEventListener("dispose",S),F(A)}function E(C){let A=n.get(C);if(A.__webglInit===void 0)return;let G=C.source,k=f.get(G);if(k){let j=k[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&I(C),Object.keys(k).length===0&&f.delete(G)}n.remove(C)}function I(C){let A=n.get(C);r.deleteTexture(A.__webglTexture);let G=C.source,k=f.get(G);delete k[A.__cacheKey],o.memory.textures--}function F(C){let A=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(A.__webglFramebuffer[k]))for(let j=0;j<A.__webglFramebuffer[k].length;j++)r.deleteFramebuffer(A.__webglFramebuffer[k][j]);else r.deleteFramebuffer(A.__webglFramebuffer[k]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[k])}else{if(Array.isArray(A.__webglFramebuffer))for(let k=0;k<A.__webglFramebuffer.length;k++)r.deleteFramebuffer(A.__webglFramebuffer[k]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let k=0;k<A.__webglColorRenderbuffer.length;k++)A.__webglColorRenderbuffer[k]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[k]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=C.textures;for(let k=0,j=G.length;k<j;k++){let W=n.get(G[k]);W.__webglTexture&&(r.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(G[k])}n.remove(C)}let M=0;function w(){M=0}function z(){let C=M;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),M+=1,C}function H(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function q(C,A){let G=n.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let k=C.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(G,C,A);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+A)}function Z(C,A){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Ft(G,C,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+A)}function X(C,A){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Ft(G,C,A);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+A)}function Q(C,A){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+A)}let Y={[ri]:r.REPEAT,[ii]:r.CLAMP_TO_EDGE,[vr]:r.MIRRORED_REPEAT},rt={[Ge]:r.NEAREST,[ch]:r.NEAREST_MIPMAP_NEAREST,[Ss]:r.NEAREST_MIPMAP_LINEAR,[Ve]:r.LINEAR,[dr]:r.LINEAR_MIPMAP_NEAREST,[vn]:r.LINEAR_MIPMAP_LINEAR},ot={[kp]:r.NEVER,[Wp]:r.ALWAYS,[Fp]:r.LESS,[ud]:r.LEQUAL,[Bp]:r.EQUAL,[Gp]:r.GEQUAL,[Hp]:r.GREATER,[Vp]:r.NOTEQUAL};function xt(C,A){if(A.type===Un&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ve||A.magFilter===dr||A.magFilter===Ss||A.magFilter===vn||A.minFilter===Ve||A.minFilter===dr||A.minFilter===Ss||A.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Y[A.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Y[A.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Y[A.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,rt[A.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,rt[A.minFilter]),A.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ge||A.minFilter!==Ss&&A.minFilter!==vn||A.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Gt(C,A){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",R));let k=A.source,j=f.get(k);j===void 0&&(j={},f.set(k,j));let W=H(A);if(W!==C.__cacheKey){j[W]===void 0&&(j[W]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[W].usedTimes++;let ct=j[C.__cacheKey];ct!==void 0&&(j[C.__cacheKey].usedTimes--,ct.usedTimes===0&&I(A)),C.__cacheKey=W,C.__webglTexture=j[W].texture}return G}function Ft(C,A,G){let k=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(k=r.TEXTURE_3D);let j=Gt(C,A),W=A.source;e.bindTexture(k,C.__webglTexture,r.TEXTURE0+G);let ct=n.get(W);if(W.version!==ct.__version||j===!0){e.activeTexture(r.TEXTURE0+G);let et=ne.getPrimaries(ne.workingColorSpace),lt=A.colorSpace===wi?null:ne.getPrimaries(A.colorSpace),Et=A.colorSpace===wi||et===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let nt=x(A.image,!1,i.maxTextureSize);nt=Jt(A,nt);let ht=s.convert(A.format,A.colorSpace),Tt=s.convert(A.type),Ct=y(A.internalFormat,ht,Tt,A.colorSpace,A.isVideoTexture);xt(k,A);let vt,Vt=A.mipmaps,Pt=A.isVideoTexture!==!0,te=ct.__version===void 0||j===!0,D=W.dataReady,yt=v(A,nt);if(A.isDepthTexture)Ct=_(A.format===Us,A.type),te&&(Pt?e.texStorage2D(r.TEXTURE_2D,1,Ct,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Ct,nt.width,nt.height,0,ht,Tt,null));else if(A.isDataTexture)if(Vt.length>0){Pt&&te&&e.texStorage2D(r.TEXTURE_2D,yt,Ct,Vt[0].width,Vt[0].height);for(let K=0,tt=Vt.length;K<tt;K++)vt=Vt[K],Pt?D&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,vt.width,vt.height,ht,Tt,vt.data):e.texImage2D(r.TEXTURE_2D,K,Ct,vt.width,vt.height,0,ht,Tt,vt.data);A.generateMipmaps=!1}else Pt?(te&&e.texStorage2D(r.TEXTURE_2D,yt,Ct,nt.width,nt.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,ht,Tt,nt.data)):e.texImage2D(r.TEXTURE_2D,0,Ct,nt.width,nt.height,0,ht,Tt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Pt&&te&&e.texStorage3D(r.TEXTURE_2D_ARRAY,yt,Ct,Vt[0].width,Vt[0].height,nt.depth);for(let K=0,tt=Vt.length;K<tt;K++)if(vt=Vt[K],A.format!==bn)if(ht!==null)if(Pt){if(D)if(A.layerUpdates.size>0){let ut=Af(vt.width,vt.height,A.format,A.type);for(let mt of A.layerUpdates){let Wt=vt.data.subarray(mt*ut/vt.data.BYTES_PER_ELEMENT,(mt+1)*ut/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,mt,vt.width,vt.height,1,ht,Wt,0,0)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,vt.width,vt.height,nt.depth,ht,vt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Ct,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,vt.width,vt.height,nt.depth,ht,Tt,vt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Ct,vt.width,vt.height,nt.depth,0,ht,Tt,vt.data)}else{Pt&&te&&e.texStorage2D(r.TEXTURE_2D,yt,Ct,Vt[0].width,Vt[0].height);for(let K=0,tt=Vt.length;K<tt;K++)vt=Vt[K],A.format!==bn?ht!==null?Pt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,vt.width,vt.height,ht,vt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Ct,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?D&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,vt.width,vt.height,ht,Tt,vt.data):e.texImage2D(r.TEXTURE_2D,K,Ct,vt.width,vt.height,0,ht,Tt,vt.data)}else if(A.isDataArrayTexture)if(Pt){if(te&&e.texStorage3D(r.TEXTURE_2D_ARRAY,yt,Ct,nt.width,nt.height,nt.depth),D)if(A.layerUpdates.size>0){let K=Af(nt.width,nt.height,A.format,A.type);for(let tt of A.layerUpdates){let ut=nt.data.subarray(tt*K/nt.data.BYTES_PER_ELEMENT,(tt+1)*K/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,ht,Tt,ut)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Tt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ct,nt.width,nt.height,nt.depth,0,ht,Tt,nt.data);else if(A.isData3DTexture)Pt?(te&&e.texStorage3D(r.TEXTURE_3D,yt,Ct,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Tt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Ct,nt.width,nt.height,nt.depth,0,ht,Tt,nt.data);else if(A.isFramebufferTexture){if(te)if(Pt)e.texStorage2D(r.TEXTURE_2D,yt,Ct,nt.width,nt.height);else{let K=nt.width,tt=nt.height;for(let ut=0;ut<yt;ut++)e.texImage2D(r.TEXTURE_2D,ut,Ct,K,tt,0,ht,Tt,null),K>>=1,tt>>=1}}else if(Vt.length>0){if(Pt&&te){let K=Ut(Vt[0]);e.texStorage2D(r.TEXTURE_2D,yt,Ct,K.width,K.height)}for(let K=0,tt=Vt.length;K<tt;K++)vt=Vt[K],Pt?D&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,ht,Tt,vt):e.texImage2D(r.TEXTURE_2D,K,Ct,ht,Tt,vt);A.generateMipmaps=!1}else if(Pt){if(te){let K=Ut(nt);e.texStorage2D(r.TEXTURE_2D,yt,Ct,K.width,K.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ht,Tt,nt)}else e.texImage2D(r.TEXTURE_2D,0,Ct,ht,Tt,nt);m(A)&&p(k),ct.__version=W.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function J(C,A,G){if(A.image.length!==6)return;let k=Gt(C,A),j=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+G);let W=n.get(j);if(j.version!==W.__version||k===!0){e.activeTexture(r.TEXTURE0+G);let ct=ne.getPrimaries(ne.workingColorSpace),et=A.colorSpace===wi?null:ne.getPrimaries(A.colorSpace),lt=A.colorSpace===wi||ct===et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Et=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,ht=[];for(let tt=0;tt<6;tt++)!Et&&!nt?ht[tt]=x(A.image[tt],!0,i.maxCubemapSize):ht[tt]=nt?A.image[tt].image:A.image[tt],ht[tt]=Jt(A,ht[tt]);let Tt=ht[0],Ct=s.convert(A.format,A.colorSpace),vt=s.convert(A.type),Vt=y(A.internalFormat,Ct,vt,A.colorSpace),Pt=A.isVideoTexture!==!0,te=W.__version===void 0||k===!0,D=j.dataReady,yt=v(A,Tt);xt(r.TEXTURE_CUBE_MAP,A);let K;if(Et){Pt&&te&&e.texStorage2D(r.TEXTURE_CUBE_MAP,yt,Vt,Tt.width,Tt.height);for(let tt=0;tt<6;tt++){K=ht[tt].mipmaps;for(let ut=0;ut<K.length;ut++){let mt=K[ut];A.format!==bn?Ct!==null?Pt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,0,0,mt.width,mt.height,Ct,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,Vt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,0,0,mt.width,mt.height,Ct,vt,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,Vt,mt.width,mt.height,0,Ct,vt,mt.data)}}}else{if(K=A.mipmaps,Pt&&te){K.length>0&&yt++;let tt=Ut(ht[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,yt,Vt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){Pt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ht[tt].width,ht[tt].height,Ct,vt,ht[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,ht[tt].width,ht[tt].height,0,Ct,vt,ht[tt].data);for(let ut=0;ut<K.length;ut++){let Wt=K[ut].image[tt].image;Pt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,0,0,Wt.width,Wt.height,Ct,vt,Wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,Vt,Wt.width,Wt.height,0,Ct,vt,Wt.data)}}else{Pt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct,vt,ht[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,Ct,vt,ht[tt]);for(let ut=0;ut<K.length;ut++){let mt=K[ut];Pt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,0,0,Ct,vt,mt.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,Vt,Ct,vt,mt.image[tt])}}}m(A)&&p(r.TEXTURE_CUBE_MAP),W.__version=j.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function st(C,A,G,k,j,W){let ct=s.convert(G.format,G.colorSpace),et=s.convert(G.type),lt=y(G.internalFormat,ct,et,G.colorSpace);if(!n.get(A).__hasExternalTextures){let nt=Math.max(1,A.width>>W),ht=Math.max(1,A.height>>W);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,W,lt,nt,ht,A.depth,0,ct,et,null):e.texImage2D(j,W,lt,nt,ht,0,ct,et,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Ht(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,j,n.get(G).__webglTexture,0,kt(A)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,j,n.get(G).__webglTexture,W),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(C,A,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),A.depthBuffer){let k=A.depthTexture,j=k&&k.isDepthTexture?k.type:null,W=_(A.stencilBuffer,j),ct=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=kt(A);Ht(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,et,W,A.width,A.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,et,W,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,W,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,C)}else{let k=A.textures;for(let j=0;j<k.length;j++){let W=k[j],ct=s.convert(W.format,W.colorSpace),et=s.convert(W.type),lt=y(W.internalFormat,ct,et,W.colorSpace),Et=kt(A);G&&Ht(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,lt,A.width,A.height):Ht(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et,lt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,lt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function dt(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),q(A.depthTexture,0);let k=n.get(A.depthTexture).__webglTexture,j=kt(A);if(A.depthTexture.format===Rs)Ht(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0);else if(A.depthTexture.format===Us)Ht(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Dt(C){let A=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let k=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),k){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,k.removeEventListener("dispose",j)};k.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=k}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");dt(A.__webglFramebuffer,C)}else if(G){A.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[k]),A.__webglDepthbuffer[k]===void 0)A.__webglDepthbuffer[k]=r.createRenderbuffer(),Mt(A.__webglDepthbuffer[k],C,!1);else{let j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer[k];r.bindRenderbuffer(r.RENDERBUFFER,W),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,W)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Mt(A.__webglDepthbuffer,C,!1);else{let k=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,k,r.RENDERBUFFER,j)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(C,A,G){let k=n.get(C);A!==void 0&&st(k.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Dt(C)}function Bt(C){let A=C.texture,G=n.get(C),k=n.get(A);C.addEventListener("dispose",S);let j=C.textures,W=C.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=A.version,o.memory.textures++),W){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let lt=0;lt<A.mipmaps.length;lt++)G.__webglFramebuffer[et][lt]=r.createFramebuffer()}else G.__webglFramebuffer[et]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)G.__webglFramebuffer[et]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(ct)for(let et=0,lt=j.length;et<lt;et++){let Et=n.get(j[et]);Et.__webglTexture===void 0&&(Et.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Ht(C)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<j.length;et++){let lt=j[et];G.__webglColorRenderbuffer[et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let Et=s.convert(lt.format,lt.colorSpace),nt=s.convert(lt.type),ht=y(lt.internalFormat,Et,nt,lt.colorSpace,C.isXRRenderTarget===!0),Tt=kt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,ht,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.RENDERBUFFER,G.__webglColorRenderbuffer[et])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Mt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(W){e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),xt(r.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps&&A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)st(G.__webglFramebuffer[et][lt],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt);else st(G.__webglFramebuffer[et],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(A)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){for(let et=0,lt=j.length;et<lt;et++){let Et=j[et],nt=n.get(Et);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),xt(r.TEXTURE_2D,Et),st(G.__webglFramebuffer,C,Et,r.COLOR_ATTACHMENT0+et,r.TEXTURE_2D,0),m(Et)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let et=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(et,k.__webglTexture),xt(et,A),A.mipmaps&&A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)st(G.__webglFramebuffer[lt],C,A,r.COLOR_ATTACHMENT0,et,lt);else st(G.__webglFramebuffer,C,A,r.COLOR_ATTACHMENT0,et,0);m(A)&&p(et),e.unbindTexture()}C.depthBuffer&&Dt(C)}function Yt(C){let A=C.textures;for(let G=0,k=A.length;G<k;G++){let j=A[G];if(m(j)){let W=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,ct=n.get(j).__webglTexture;e.bindTexture(W,ct),p(W),e.unbindTexture()}}}let Kt=[],U=[];function Pe(C){if(C.samples>0){if(Ht(C)===!1){let A=C.textures,G=C.width,k=C.height,j=r.COLOR_BUFFER_BIT,W=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=n.get(C),et=A.length>1;if(et)for(let lt=0;lt<A.length;lt++)e.bindFramebuffer(r.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let lt=0;lt<A.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),et){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ct.__webglColorRenderbuffer[lt]);let Et=n.get(A[lt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Et,0)}r.blitFramebuffer(0,0,G,k,0,0,G,k,j,r.NEAREST),l===!0&&(Kt.length=0,U.length=0,Kt.push(r.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Kt.push(W),U.push(W),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),et)for(let lt=0;lt<A.length;lt++){e.bindFramebuffer(r.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,ct.__webglColorRenderbuffer[lt]);let Et=n.get(A[lt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,Et,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let A=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function kt(C){return Math.min(i.maxSamples,C.samples)}function Ht(C){let A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(C){let A=o.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Jt(C,A){let G=C.colorSpace,k=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ze&&G!==wi&&(ne.getTransfer(G)===ye?(k!==bn||j!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=w,this.setTexture2D=q,this.setTexture2DArray=Z,this.setTexture3D=X,this.setTextureCube=Q,this.rebindTextures=Rt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ht}function $y(r,t){function e(n,i=wi){let s,o=ne.getTransfer(i);if(n===oi)return r.UNSIGNED_BYTE;if(n===uh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return r.BYTE;if(n===ed)return r.SHORT;if(n===br)return r.UNSIGNED_SHORT;if(n===hh)return r.INT;if(n===Ki)return r.UNSIGNED_INT;if(n===Un)return r.FLOAT;if(n===Fr)return r.HALF_FLOAT;if(n===id)return r.ALPHA;if(n===sd)return r.RGB;if(n===bn)return r.RGBA;if(n===rd)return r.LUMINANCE;if(n===od)return r.LUMINANCE_ALPHA;if(n===Rs)return r.DEPTH_COMPONENT;if(n===Us)return r.DEPTH_STENCIL;if(n===dh)return r.RED;if(n===ph)return r.RED_INTEGER;if(n===ad)return r.RG;if(n===mh)return r.RG_INTEGER;if(n===gh)return r.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===No)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Zl||n===Jl||n===$l)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===tc||n===ec)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ql||n===tc)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ec)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===gc||n===xc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Uo)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ld||n===yc||n===_c||n===vc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Uo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Uc=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ze=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qy={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ue,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Ti{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new zc,m=e.getContextAttributes(),p=null,y=null,_=[],v=[],R=new wt,S=null,E=new Re;E.layers.enable(1),E.viewport=new se;let I=new Re;I.layers.enable(2),I.viewport=new se;let F=[E,I],M=new Uc;M.layers.enable(1),M.layers.enable(2);let w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=_[J];return st===void 0&&(st=new gr,_[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=_[J];return st===void 0&&(st=new gr,_[J]=st),st.getGripSpace()},this.getHand=function(J){let st=_[J];return st===void 0&&(st=new gr,_[J]=st),st.getHandSpace()};function H(J){let st=v.indexOf(J.inputSource);if(st===-1)return;let Mt=_[st];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||o),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<_.length;J++){let st=v[J];st!==null&&(v[J]=null,_[J].disconnect(st))}w=null,z=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",q),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ai(d.framebufferWidth,d.framebufferHeight,{format:bn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Mt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Us:Rs,Mt=m.stencil?Ns:Ki);let Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ai(f.textureWidth,f.textureHeight,{format:bn,type:oi,depthTexture:new Yo(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(J){for(let st=0;st<J.removed.length;st++){let Mt=J.removed[st],dt=v.indexOf(Mt);dt>=0&&(v[dt]=null,_[dt].disconnect(Mt))}for(let st=0;st<J.added.length;st++){let Mt=J.added[st],dt=v.indexOf(Mt);if(dt===-1){for(let Rt=0;Rt<_.length;Rt++)if(Rt>=v.length){v.push(Mt),dt=Rt;break}else if(v[Rt]===null){v[Rt]=Mt,dt=Rt;break}if(dt===-1)break}let Dt=_[dt];Dt&&Dt.connect(Mt)}}let X=new P,Q=new P;function Y(J,st,Mt){X.setFromMatrixPosition(st.matrixWorld),Q.setFromMatrixPosition(Mt.matrixWorld);let dt=X.distanceTo(Q),Dt=st.projectionMatrix.elements,Rt=Mt.projectionMatrix.elements,Bt=Dt[14]/(Dt[10]-1),Yt=Dt[14]/(Dt[10]+1),Kt=(Dt[9]+1)/Dt[5],U=(Dt[9]-1)/Dt[5],Pe=(Dt[8]-1)/Dt[0],kt=(Rt[8]+1)/Rt[0],Ht=Bt*Pe,pt=Bt*kt,Jt=dt/(-Pe+kt),Ut=Jt*-Pe;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ut),J.translateZ(Jt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let C=Bt+Jt,A=Yt+Jt,G=Ht-Ut,k=pt+(dt-Ut),j=Kt*Yt/A*C,W=U*Yt/A*C;J.projectionMatrix.makePerspective(G,k,j,W,C,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function rt(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let st=J.near,Mt=J.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),M.near=I.near=E.near=st,M.far=I.far=E.far=Mt,(w!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,z=M.far);let dt=J.parent,Dt=M.cameras;rt(M,dt);for(let Rt=0;Rt<Dt.length;Rt++)rt(Dt[Rt],dt);Dt.length===2?Y(M,E,I):M.projectionMatrix.copy(E.projectionMatrix),ot(J,M,dt)};function ot(J,st,Mt){Mt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ks*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let xt=null;function Gt(J,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let dt=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let Rt=0;Rt<Mt.length;Rt++){let Bt=Mt[Rt],Yt=null;if(d!==null)Yt=d.getViewport(Bt);else{let U=u.getViewSubImage(f,Bt);Yt=U.viewport,Rt===0&&(t.setRenderTargetTextures(y,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(y))}let Kt=F[Rt];Kt===void 0&&(Kt=new Re,Kt.layers.enable(Rt),Kt.viewport=new se,F[Rt]=Kt),Kt.matrix.fromArray(Bt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Bt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Rt===0&&(M.matrix.copy(Kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push(Kt)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Rt=u.getDepthInformation(Mt[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(t,Rt,i.renderState)}}for(let Mt=0;Mt<_.length;Mt++){let dt=v[Mt],Dt=_[Mt];dt!==null&&Dt!==void 0&&Dt.update(dt,st,c||o)}xt&&xt(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Ft=new gd;Ft.setAnimationLoop(Gt),this.setAnimationLoop=function(J){xt=J},this.dispose=function(){}}},Wi=new wn,n_=new Ot;function i_(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,md(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Wi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function s_(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(y,R);let S=t.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=r.createBuffer(),R=y.__size,S=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,R,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=i[y.id],v=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,E=v.length;S<E;S++){let I=Array.isArray(v[S])?v[S]:[v[S]];for(let F=0,M=I.length;F<M;F++){let w=I[F];if(d(w,S,F,R)===!0){let z=w.__offset,H=Array.isArray(w.value)?w.value:[w.value],q=0;for(let Z=0;Z<H.length;Z++){let X=H[Z],Q=x(X);typeof X=="number"||typeof X=="boolean"?(w.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,z+q,w.__data)):X.isMatrix3?(w.__data[0]=X.elements[0],w.__data[1]=X.elements[1],w.__data[2]=X.elements[2],w.__data[3]=0,w.__data[4]=X.elements[3],w.__data[5]=X.elements[4],w.__data[6]=X.elements[5],w.__data[7]=0,w.__data[8]=X.elements[6],w.__data[9]=X.elements[7],w.__data[10]=X.elements[8],w.__data[11]=0):(X.toArray(w.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,_,v,R){let S=y.value,E=_+"_"+v;if(R[E]===void 0)return typeof S=="number"||typeof S=="boolean"?R[E]=S:R[E]=S.clone(),!0;{let I=R[E];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return R[E]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,R=16;for(let E=0,I=_.length;E<I;E++){let F=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,w=F.length;M<w;M++){let z=F[M],H=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Z=H.length;q<Z;q++){let X=H[q],Q=x(X),Y=v%R,rt=Y%Q.boundary,ot=Y+rt;v+=rt,ot!==0&&R-ot<Q.storage&&(v+=R-ot),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Q.storage}}}let S=v%R;return S>0&&(v+=R-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var jo=class{constructor(t={}){let{canvas:e=am(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Ei,this.toneMappingExposure=1;let _=this,v=!1,R=0,S=0,E=null,I=-1,F=null,M=new se,w=new se,z=null,H=new zt(0),q=0,Z=e.width,X=e.height,Q=1,Y=null,rt=null,ot=new se(0,0,Z,X),xt=new se(0,0,Z,X),Gt=!1,Ft=new Sr,J=!1,st=!1,Mt=new Ot,dt=new Ot,Dt=new P,Rt=new se,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Kt(){return E===null?Q:1}let U=n;function Pe(b,T){return e.getContext(b,T)}try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oh}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){let T="webgl2";if(U=Pe(T,b),U===null)throw Pe(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let kt,Ht,pt,Jt,Ut,C,A,G,k,j,W,ct,et,lt,Et,nt,ht,Tt,Ct,vt,Vt,Pt,te,D;function yt(){kt=new vx(U),kt.init(),Pt=new $y(U,kt),Ht=new px(U,kt,t,Pt),pt=new Ky(U),Ht.reverseDepthBuffer&&pt.buffers.depth.setReversed(!0),Jt=new wx(U),Ut=new zy,C=new Jy(U,kt,pt,Ut,Ht,Pt,Jt),A=new gx(_),G=new _x(_),k=new Im(U),te=new fx(U,k),j=new bx(U,k,Jt,te),W=new Ax(U,j,k,Jt),Ct=new Sx(U,Ht,C),nt=new mx(Ut),ct=new Uy(_,A,G,kt,Ht,te,nt),et=new i_(_,Ut),lt=new ky,Et=new Wy(kt),Tt=new ux(_,A,G,pt,W,f,l),ht=new Yy(_,W,Ht),D=new s_(U,Jt,Ht,pt),vt=new dx(U,kt,Jt),Vt=new Mx(U,kt,Jt),Jt.programs=ct.programs,_.capabilities=Ht,_.extensions=kt,_.properties=Ut,_.renderLists=lt,_.shadowMap=ht,_.state=pt,_.info=Jt}yt();let K=new Oc(_,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(Z,X,!1))},this.getSize=function(b){return b.set(Z,X)},this.setSize=function(b,T,L=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,X=T,e.width=Math.floor(b*Q),e.height=Math.floor(T*Q),L===!0&&(e.style.width=b+"px",e.style.height=T+"px"),this.setViewport(0,0,b,T)},this.getDrawingBufferSize=function(b){return b.set(Z*Q,X*Q).floor()},this.setDrawingBufferSize=function(b,T,L){Z=b,X=T,Q=L,e.width=Math.floor(b*L),e.height=Math.floor(T*L),this.setViewport(0,0,b,T)},this.getCurrentViewport=function(b){return b.copy(M)},this.getViewport=function(b){return b.copy(ot)},this.setViewport=function(b,T,L,O){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,T,L,O),pt.viewport(M.copy(ot).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,T,L,O){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,T,L,O),pt.scissor(w.copy(xt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(b){pt.setScissorTest(Gt=b)},this.setOpaqueSort=function(b){Y=b},this.setTransparentSort=function(b){rt=b},this.getClearColor=function(b){return b.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(b=!0,T=!0,L=!0){let O=0;if(b){let N=!1;if(E!==null){let it=E.texture.format;N=it===gh||it===mh||it===ph}if(N){let it=E.texture.type,at=it===oi||it===Ki||it===br||it===Ns||it===uh||it===fh,bt=Tt.getClearColor(),St=Tt.getClearAlpha(),At=bt.r,Nt=bt.g,It=bt.b;at?(d[0]=At,d[1]=Nt,d[2]=It,d[3]=St,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=At,g[1]=Nt,g[2]=It,g[3]=St,U.clearBufferiv(U.COLOR,0,g))}else O|=U.COLOR_BUFFER_BIT}T&&(O|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),L&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),lt.dispose(),Et.dispose(),Ut.dispose(),A.dispose(),G.dispose(),W.dispose(),te.dispose(),D.dispose(),ct.dispose(),K.dispose(),K.removeEventListener("sessionstart",an),K.removeEventListener("sessionend",kn),Yn.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let b=Jt.autoReset,T=ht.enabled,L=ht.autoUpdate,O=ht.needsUpdate,N=ht.type;yt(),Jt.autoReset=b,ht.enabled=T,ht.autoUpdate=L,ht.needsUpdate=O,ht.type=N}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Wt(b){let T=b.target;T.removeEventListener("dispose",Wt),de(T)}function de(b){we(b),Ut.remove(b)}function we(b){let T=Ut.get(b).programs;T!==void 0&&(T.forEach(function(L){ct.releaseProgram(L)}),b.isShaderMaterial&&ct.releaseShaderCache(b))}this.renderBufferDirect=function(b,T,L,O,N,it){T===null&&(T=Bt);let at=N.isMesh&&N.matrixWorld.determinant()<0,bt=en(b,T,L,O,N);pt.setMaterial(O,at);let St=L.index,At=1;if(O.wireframe===!0){if(St=j.getWireframeAttribute(L),St===void 0)return;At=2}let Nt=L.drawRange,It=L.attributes.position,jt=Nt.start*At,ie=(Nt.start+Nt.count)*At;it!==null&&(jt=Math.max(jt,it.start*At),ie=Math.min(ie,(it.start+it.count)*At)),St!==null?(jt=Math.max(jt,0),ie=Math.min(ie,St.count)):It!=null&&(jt=Math.max(jt,0),ie=Math.min(ie,It.count));let Se=ie-jt;if(Se<0||Se===1/0)return;te.setup(N,O,bt,L,St);let ln,oe=vt;if(St!==null&&(ln=k.get(St),oe=Vt,oe.setIndex(ln)),N.isMesh)O.wireframe===!0?(pt.setLineWidth(O.wireframeLinewidth*Kt()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(N.isLine){let Lt=O.linewidth;Lt===void 0&&(Lt=1),pt.setLineWidth(Lt*Kt()),N.isLineSegments?oe.setMode(U.LINES):N.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else N.isPoints?oe.setMode(U.POINTS):N.isSprite&&oe.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)oe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))oe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Lt=N._multiDrawStarts,Fe=N._multiDrawCounts,ae=N._multiDrawCount,In=St?k.get(St).bytesPerElement:1,as=Ut.get(O).currentProgram.getUniforms();for(let cn=0;cn<ae;cn++)as.setValue(U,"_gl_DrawID",cn),oe.render(Lt[cn]/In,Fe[cn])}else if(N.isInstancedMesh)oe.renderInstances(jt,Se,N.count);else if(L.isInstancedBufferGeometry){let Lt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,Fe=Math.min(L.instanceCount,Lt);oe.renderInstances(jt,Se,Fe)}else oe.render(jt,Se)};function Zt(b,T,L){b.transparent===!0&&b.side===sn&&b.forceSinglePass===!1?(b.side=We,b.needsUpdate=!0,pi(b,T,L),b.side=Bn,b.needsUpdate=!0,pi(b,T,L),b.side=sn):pi(b,T,L)}this.compile=function(b,T,L=null){L===null&&(L=b),m=Et.get(L),m.init(T),y.push(m),L.traverseVisible(function(N){N.isLight&&N.layers.test(T.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),b!==L&&b.traverseVisible(function(N){N.isLight&&N.layers.test(T.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let O=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let it=N.material;if(it)if(Array.isArray(it))for(let at=0;at<it.length;at++){let bt=it[at];Zt(bt,L,N),O.add(bt)}else Zt(it,L,N),O.add(it)}),y.pop(),m=null,O},this.compileAsync=function(b,T,L=null){let O=this.compile(b,T,L);return new Promise(N=>{function it(){if(O.forEach(function(at){Ut.get(at).currentProgram.isReady()&&O.delete(at)}),O.size===0){N(b);return}setTimeout(it,10)}kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let pe=null;function ee(b){pe&&pe(b)}function an(){Yn.stop()}function kn(){Yn.start()}let Yn=new gd;Yn.setAnimationLoop(ee),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(b){pe=b,K.setAnimationLoop(b),b===null?Yn.stop():Yn.start()},K.addEventListener("sessionstart",an),K.addEventListener("sessionend",kn),this.render=function(b,T){if(T!==void 0&&T.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(T),T=K.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,T,E),m=Et.get(b,y.length),m.init(T),y.push(m),dt.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Ft.setFromProjectionMatrix(dt),st=this.localClippingEnabled,J=nt.init(this.clippingPlanes,st),x=lt.get(b,p.length),x.init(),p.push(x),K.enabled===!0&&K.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&nr(it,T,-1/0,_.sortObjects)}nr(b,T,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Y,rt),Yt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(x,b),this.info.render.frame++,J===!0&&nt.beginShadows();let L=m.state.shadowsArray;ht.render(L,b,T),J===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=x.opaque,N=x.transmissive;if(m.setupLights(),T.isArrayCamera){let it=T.cameras;if(N.length>0)for(let at=0,bt=it.length;at<bt;at++){let St=it[at];$r(O,N,b,St)}Yt&&Tt.render(b);for(let at=0,bt=it.length;at<bt;at++){let St=it[at];Jr(x,b,St,St.viewport)}}else N.length>0&&$r(O,N,b,T),Yt&&Tt.render(b),Jr(x,b,T);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(_,b,T),te.resetDefaultState(),I=-1,F=null,y.pop(),y.length>0?(m=y[y.length-1],J===!0&&nt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function nr(b,T,L,O){if(b.visible===!1)return;if(b.layers.test(T.layers)){if(b.isGroup)L=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(T);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ft.intersectsSprite(b)){O&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(dt);let at=W.update(b),bt=b.material;bt.visible&&x.push(b,at,bt,L,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ft.intersectsObject(b))){let at=W.update(b),bt=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Rt.copy(at.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(dt)),Array.isArray(bt)){let St=at.groups;for(let At=0,Nt=St.length;At<Nt;At++){let It=St[At],jt=bt[It.materialIndex];jt&&jt.visible&&x.push(b,at,jt,L,Rt.z,It)}}else bt.visible&&x.push(b,at,bt,L,Rt.z,null)}}let it=b.children;for(let at=0,bt=it.length;at<bt;at++)nr(it[at],T,L,O)}function Jr(b,T,L,O){let N=b.opaque,it=b.transmissive,at=b.transparent;m.setupLightsView(L),J===!0&&nt.setGlobalState(_.clippingPlanes,L),O&&pt.viewport(M.copy(O)),N.length>0&&rs(N,T,L),it.length>0&&rs(it,T,L),at.length>0&&rs(at,T,L),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function $r(b,T,L,O){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[O.id]===void 0&&(m.state.transmissionRenderTarget[O.id]=new ai(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Fr:oi,minFilter:vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let it=m.state.transmissionRenderTarget[O.id],at=O.viewport||M;it.setSize(at.z,at.w);let bt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(H),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Tt.render(L);let St=_.toneMapping;_.toneMapping=Ei;let At=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),m.setupLightsView(O),J===!0&&nt.setGlobalState(_.clippingPlanes,O),rs(b,L,O),C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let It=0,jt=T.length;It<jt;It++){let ie=T[It],Se=ie.object,ln=ie.geometry,oe=ie.material,Lt=ie.group;if(oe.side===sn&&Se.layers.test(O.layers)){let Fe=oe.side;oe.side=We,oe.needsUpdate=!0,os(Se,L,O,ln,oe,Lt),oe.side=Fe,oe.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it))}_.setRenderTarget(bt),_.setClearColor(H,q),At!==void 0&&(O.viewport=At),_.toneMapping=St}function rs(b,T,L){let O=T.isScene===!0?T.overrideMaterial:null;for(let N=0,it=b.length;N<it;N++){let at=b[N],bt=at.object,St=at.geometry,At=O===null?at.material:O,Nt=at.group;bt.layers.test(L.layers)&&os(bt,T,L,St,At,Nt)}}function os(b,T,L,O,N,it){b.onBeforeRender(_,T,L,O,N,it),b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(_,T,L,O,b,it),N.transparent===!0&&N.side===sn&&N.forceSinglePass===!1?(N.side=We,N.needsUpdate=!0,_.renderBufferDirect(L,T,O,N,b,it),N.side=Bn,N.needsUpdate=!0,_.renderBufferDirect(L,T,O,N,b,it),N.side=sn):_.renderBufferDirect(L,T,O,N,b,it),b.onAfterRender(_,T,L,O,N,it)}function pi(b,T,L){T.isScene!==!0&&(T=Bt);let O=Ut.get(b),N=m.state.lights,it=m.state.shadowsArray,at=N.state.version,bt=ct.getParameters(b,N.state,it,T,L),St=ct.getProgramCacheKey(bt),At=O.programs;O.environment=b.isMeshStandardMaterial?T.environment:null,O.fog=T.fog,O.envMap=(b.isMeshStandardMaterial?G:A).get(b.envMap||O.environment),O.envMapRotation=O.environment!==null&&b.envMap===null?T.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",Wt),At=new Map,O.programs=At);let Nt=At.get(St);if(Nt!==void 0){if(O.currentProgram===Nt&&O.lightsStateVersion===at)return Oi(b,bt),Nt}else bt.uniforms=ct.getUniforms(b),b.onBeforeCompile(bt,_),Nt=ct.acquireProgram(bt,St),At.set(St,Nt),O.uniforms=bt.uniforms;let It=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=nt.uniform),Oi(b,bt),O.needsLights=V(b),O.lightsStateVersion=at,O.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.lightProbe.value=N.state.probe,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.directionalShadowMap.value=N.state.directionalShadowMap,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotShadowMap.value=N.state.spotShadowMap,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMap.value=N.state.pointShadowMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),O.currentProgram=Nt,O.uniformsList=null,Nt}function jn(b){if(b.uniformsList===null){let T=b.currentProgram.getUniforms();b.uniformsList=Is.seqWithValue(T.seq,b.uniforms)}return b.uniformsList}function Oi(b,T){let L=Ut.get(b);L.outputColorSpace=T.outputColorSpace,L.batching=T.batching,L.batchingColor=T.batchingColor,L.instancing=T.instancing,L.instancingColor=T.instancingColor,L.instancingMorph=T.instancingMorph,L.skinning=T.skinning,L.morphTargets=T.morphTargets,L.morphNormals=T.morphNormals,L.morphColors=T.morphColors,L.morphTargetsCount=T.morphTargetsCount,L.numClippingPlanes=T.numClippingPlanes,L.numIntersection=T.numClipIntersection,L.vertexAlphas=T.vertexAlphas,L.vertexTangents=T.vertexTangents,L.toneMapping=T.toneMapping}function en(b,T,L,O,N){T.isScene!==!0&&(T=Bt),C.resetTextureUnits();let it=T.fog,at=O.isMeshStandardMaterial?T.environment:null,bt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ze,St=(O.isMeshStandardMaterial?G:A).get(O.envMap||at),At=O.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,Nt=!!L.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),It=!!L.morphAttributes.position,jt=!!L.morphAttributes.normal,ie=!!L.morphAttributes.color,Se=Ei;O.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Se=_.toneMapping);let ln=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=ln!==void 0?ln.length:0,Lt=Ut.get(O),Fe=m.state.lights;if(J===!0&&(st===!0||b!==F)){let yn=b===F&&O.id===I;nt.setState(O,b,yn)}let ae=!1;O.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Fe.state.version||Lt.outputColorSpace!==bt||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==St||O.fog===!0&&Lt.fog!==it||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==At||Lt.vertexTangents!==Nt||Lt.morphTargets!==It||Lt.morphNormals!==jt||Lt.morphColors!==ie||Lt.toneMapping!==Se||Lt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Lt.__version=O.version);let In=Lt.currentProgram;ae===!0&&(In=pi(O,T,N));let as=!1,cn=!1,Ka=!1,Ee=In.getUniforms(),mi=Lt.uniforms;if(pt.useProgram(In.program)&&(as=!0,cn=!0,Ka=!0),O.id!==I&&(I=O.id,cn=!0),as||F!==b){Ht.reverseDepthBuffer?(Mt.copy(b.projectionMatrix),cm(Mt),hm(Mt),Ee.setValue(U,"projectionMatrix",Mt)):Ee.setValue(U,"projectionMatrix",b.projectionMatrix),Ee.setValue(U,"viewMatrix",b.matrixWorldInverse);let yn=Ee.map.cameraPosition;yn!==void 0&&yn.setValue(U,Dt.setFromMatrixPosition(b.matrixWorld)),Ht.logarithmicDepthBuffer&&Ee.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ee.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,cn=!0,Ka=!0)}if(N.isSkinnedMesh){Ee.setOptional(U,N,"bindMatrix"),Ee.setOptional(U,N,"bindMatrixInverse");let yn=N.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ee.setValue(U,"boneTexture",yn.boneTexture,C))}N.isBatchedMesh&&(Ee.setOptional(U,N,"batchingTexture"),Ee.setValue(U,"batchingTexture",N._matricesTexture,C),Ee.setOptional(U,N,"batchingIdTexture"),Ee.setValue(U,"batchingIdTexture",N._indirectTexture,C),Ee.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&Ee.setValue(U,"batchingColorTexture",N._colorsTexture,C));let Za=L.morphAttributes;if((Za.position!==void 0||Za.normal!==void 0||Za.color!==void 0)&&Ct.update(N,L,In),(cn||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,Ee.setValue(U,"receiveShadow",N.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(mi.envMap.value=St,mi.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&T.environment!==null&&(mi.envMapIntensity.value=T.environmentIntensity),cn&&(Ee.setValue(U,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&B(mi,Ka),it&&O.fog===!0&&et.refreshFogUniforms(mi,it),et.refreshMaterialUniforms(mi,O,Q,X,m.state.transmissionRenderTarget[b.id]),Is.upload(U,jn(Lt),mi,C)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Is.upload(U,jn(Lt),mi,C),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ee.setValue(U,"center",N.center),Ee.setValue(U,"modelViewMatrix",N.modelViewMatrix),Ee.setValue(U,"normalMatrix",N.normalMatrix),Ee.setValue(U,"modelMatrix",N.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let yn=O.uniformsGroups;for(let Ja=0,np=yn.length;Ja<np;Ja++){let gu=yn[Ja];D.update(gu,In),D.bind(gu,In)}}return In}function B(b,T){b.ambientLightColor.needsUpdate=T,b.lightProbe.needsUpdate=T,b.directionalLights.needsUpdate=T,b.directionalLightShadows.needsUpdate=T,b.pointLights.needsUpdate=T,b.pointLightShadows.needsUpdate=T,b.spotLights.needsUpdate=T,b.spotLightShadows.needsUpdate=T,b.rectAreaLights.needsUpdate=T,b.hemisphereLights.needsUpdate=T}function V(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,T,L){Ut.get(b.texture).__webglTexture=T,Ut.get(b.depthTexture).__webglTexture=L;let O=Ut.get(b);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=L===void 0,O.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,T){let L=Ut.get(b);L.__webglFramebuffer=T,L.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(b,T=0,L=0){E=b,R=T,S=L;let O=!0,N=null,it=!1,at=!1;if(b){let St=Ut.get(b);if(St.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(U.FRAMEBUFFER,null),O=!1;else if(St.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(St.__hasExternalTextures)C.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let It=b.depthTexture;if(St.__boundDepthTexture!==It){if(It!==null&&Ut.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(at=!0);let Nt=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[T])?N=Nt[T][L]:N=Nt[T],it=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?N=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?N=Nt[L]:N=Nt,M.copy(b.viewport),w.copy(b.scissor),z=b.scissorTest}else M.copy(ot).multiplyScalar(Q).floor(),w.copy(xt).multiplyScalar(Q).floor(),z=Gt;if(pt.bindFramebuffer(U.FRAMEBUFFER,N)&&O&&pt.drawBuffers(b,N),pt.viewport(M),pt.scissor(w),pt.setScissorTest(z),it){let St=Ut.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+T,St.__webglTexture,L)}else if(at){let St=Ut.get(b.texture),At=T||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,L||0,At)}I=-1},this.readRenderTargetPixels=function(b,T,L,O,N,it,at){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(bt=bt[at]),bt){pt.bindFramebuffer(U.FRAMEBUFFER,bt);try{let St=b.texture,At=St.format,Nt=St.type;if(!Ht.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=b.width-O&&L>=0&&L<=b.height-N&&U.readPixels(T,L,O,N,Pt.convert(At),Pt.convert(Nt),it)}finally{let St=E!==null?Ut.get(E).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(b,T,L,O,N,it,at){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(bt=bt[at]),bt){let St=b.texture,At=St.format,Nt=St.type;if(!Ht.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(T>=0&&T<=b.width-O&&L>=0&&L<=b.height-N){pt.bindFramebuffer(U.FRAMEBUFFER,bt);let It=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,It),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(T,L,O,N,Pt.convert(At),Pt.convert(Nt),0);let jt=E!==null?Ut.get(E).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,jt);let ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lm(U,ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,It),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(It),U.deleteSync(ie),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,T=null,L=0){b.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),T=arguments[0]||null,b=arguments[1]);let O=Math.pow(2,-L),N=Math.floor(b.image.width*O),it=Math.floor(b.image.height*O),at=T!==null?T.x:0,bt=T!==null?T.y:0;C.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,L,0,0,at,bt,N,it),pt.unbindTexture()},this.copyTextureToTexture=function(b,T,L=null,O=null,N=0){b.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1],T=arguments[2],N=arguments[3]||0,L=null);let it,at,bt,St,At,Nt;L!==null?(it=L.max.x-L.min.x,at=L.max.y-L.min.y,bt=L.min.x,St=L.min.y):(it=b.image.width,at=b.image.height,bt=0,St=0),O!==null?(At=O.x,Nt=O.y):(At=0,Nt=0);let It=Pt.convert(T.format),jt=Pt.convert(T.type);C.setTexture2D(T,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,T.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=U.getParameter(U.UNPACK_ROW_LENGTH),Se=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ln=U.getParameter(U.UNPACK_SKIP_PIXELS),oe=U.getParameter(U.UNPACK_SKIP_ROWS),Lt=U.getParameter(U.UNPACK_SKIP_IMAGES),Fe=b.isCompressedTexture?b.mipmaps[N]:b.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,St),b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,At,Nt,it,at,It,jt,Fe.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,At,Nt,Fe.width,Fe.height,It,Fe.data):U.texSubImage2D(U.TEXTURE_2D,N,At,Nt,it,at,It,jt,Fe),U.pixelStorei(U.UNPACK_ROW_LENGTH,ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ln),U.pixelStorei(U.UNPACK_SKIP_ROWS,oe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Lt),N===0&&T.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),pt.unbindTexture()},this.copyTextureToTexture3D=function(b,T,L=null,O=null,N=0){b.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),L=arguments[0]||null,O=arguments[1]||null,b=arguments[2],T=arguments[3],N=arguments[4]||0);let it,at,bt,St,At,Nt,It,jt,ie,Se=b.isCompressedTexture?b.mipmaps[N]:b.image;L!==null?(it=L.max.x-L.min.x,at=L.max.y-L.min.y,bt=L.max.z-L.min.z,St=L.min.x,At=L.min.y,Nt=L.min.z):(it=Se.width,at=Se.height,bt=Se.depth,St=0,At=0,Nt=0),O!==null?(It=O.x,jt=O.y,ie=O.z):(It=0,jt=0,ie=0);let ln=Pt.convert(T.format),oe=Pt.convert(T.type),Lt;if(T.isData3DTexture)C.setTexture3D(T,0),Lt=U.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)C.setTexture2DArray(T,0),Lt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,T.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,T.unpackAlignment);let Fe=U.getParameter(U.UNPACK_ROW_LENGTH),ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),In=U.getParameter(U.UNPACK_SKIP_PIXELS),as=U.getParameter(U.UNPACK_SKIP_ROWS),cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,St),U.pixelStorei(U.UNPACK_SKIP_ROWS,At),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt),b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Lt,N,It,jt,ie,it,at,bt,ln,oe,Se.data):T.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,N,It,jt,ie,it,at,bt,ln,Se.data):U.texSubImage3D(Lt,N,It,jt,ie,it,at,bt,ln,oe,Se),U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,In),U.pixelStorei(U.UNPACK_SKIP_ROWS,as),U.pixelStorei(U.UNPACK_SKIP_IMAGES,cn),N===0&&T.generateMipmaps&&U.generateMipmap(Lt),pt.unbindTexture()},this.initRenderTarget=function(b){Ut.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){R=0,S=0,E=null,pt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xh?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===wa?"display-p3":"srgb"}};var Ko=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Er=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new P,Tr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ef=new P,Tf=new se,Rf=new se,r_=new P,Cf=new Ot,bo=new P,Il=new Je,If=new Ot,Pl=new Zi,Zo=class extends ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Je),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),t.ray.intersectsSphere(Il)!==!1&&(If.copy(i).invert(),Pl.copy(t.ray).applyMatrix4(If),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Pl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Tf.fromBufferAttribute(i.attributes.skinIndex,t),Rf.fromBufferAttribute(i.attributes.skinWeight,t),Ef.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Rf.getComponent(s);if(o!==0){let a=Tf.getComponent(s);Cf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(r_.copy(Ef).applyMatrix4(Cf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends be{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vs=class extends Ue{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ge,h=Ge,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pf=new Ot,o_=new Ot,Jo=class r{constructor(t=[],e=[]){this.uuid=Mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:o_;Pf.multiplyMatrices(a,e[s]),Pf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Vs(e,t,t,bn,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Rr),this.bones.push(o),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},dn=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new Ot,Lf=new Ot,Mo=[],Df=new rn,a_=new Ot,lr=new ge,cr=new Je,Hn=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,a_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Df.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),cr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ws),Lf.multiplyMatrices(n,ws),lr.matrixWorld=Lf,lr.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){let l=Mo[o];l.instanceId=s,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(i*this.count),i,this.count,dh,Un));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new P,Qo=new P,Nf=new Ot,hr=new Zi,wo=new Je,Ll=new P,Uf=new P,Gs=class extends be{constructor(t=new Ae,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)$o.fromBufferAttribute(e,i-1),Qo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Qo);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=s,t.ray.intersectsSphere(wo)===!1)return;Nf.copy(i).invert(),hr.copy(t.ray).applyMatrix4(Nf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),_=So(this,t,hr,l,p,y);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=So(this,t,hr,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=So(this,t,hr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=So(this,t,hr,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function So(r,t,e,n,i,s){let o=r.geometry.attributes.position;if($o.fromBufferAttribute(o,i),Qo.fromBufferAttribute(o,s),e.distanceSqToSegment($o,Qo,Ll,Uf)>n)return;Ll.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Ll);if(!(l<t.near||l>t.far))return{distance:l,point:Uf.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var zf=new P,Of=new P,ta=class extends Gs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)zf.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(Of);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends Gs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kf=new Ot,kc=new Zi,Ao=new Je,Eo=new P,Ws=class extends be{constructor(t=new Ae,e=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=s,t.ray.intersectsSphere(Ao)===!1)return;kf.copy(i).invert(),kc.copy(t.ray).applyMatrix4(kf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Eo.fromBufferAttribute(u,m),Ff(Eo,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Eo.fromBufferAttribute(u,g),Ff(Eo,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ff(r,t,e,n,i,s,o){let a=kc.distanceSqToPoint(r);if(a<e){let l=new P;kc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends Ue{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new wt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],s=[],o=[],a=new P,l=new Ot;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ne(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Ne(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends Sn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends Pr{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var To=new P,Dl=new vh,Nl=new vh,Ul=new vh,Bc=class extends Sn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(To.subVectors(i[0],i[1]).add(i[0]),c=To);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(To.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Dl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Nl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Ul.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Nl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ul.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Dl.calc(l),Nl.calc(l),Ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bf(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function l_(r,t){let e=1-r;return e*e*t}function c_(r,t){return 2*(1-r)*r*t}function h_(r,t){return r*r*t}function xr(r,t,e,n){return l_(r,t)+c_(r,e)+h_(r,n)}function u_(r,t){let e=1-r;return e*e*e*t}function f_(r,t){let e=1-r;return 3*e*e*r*t}function d_(r,t){return 3*(1-r)*r*r*t}function p_(r,t){return r*r*r*t}function yr(r,t,e,n,i){return u_(r,t)+f_(r,e)+d_(r,n)+p_(r,i)}var ia=class extends Sn{constructor(t=new wt,e=new wt,n=new wt,i=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new wt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,i.x,s.x,o.x,a.x),yr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hc=class extends Sn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,i.x,s.x,o.x,a.x),yr(t,i.y,s.y,o.y,a.y),yr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Sn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends Sn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Sn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xr(t,i.x,s.x,o.x),xr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends Sn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xr(t,i.x,s.x,o.x),xr(t,i.y,s.y,o.y),xr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Bf(a,l.x,c.x,h.x,u.x),Bf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new wt().fromArray(i))}return this}},Hf=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Bc,CubicBezierCurve:ia,CubicBezierCurve3:Hc,EllipseCurve:Pr,LineCurve:sa,LineCurve3:Vc,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Gc,SplineCurve:oa}),Wc=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Hf[i.type]().fromJSON(i))}return this}},aa=class extends Wc{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ra(this.currentPoint.clone(),new wt(t,e),new wt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new ia(this.currentPoint.clone(),new wt(t,e),new wt(n,i),new wt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Pr(t,e,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var la=class r extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new P,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ca=class r extends Ae{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function y(){let v=new P,R=new P,S=0,E=(e-t)/n;for(let I=0;I<=s;I++){let F=[],M=I/s,w=M*(e-t)+t;for(let z=0;z<=i;z++){let H=z/i,q=H*l+a,Z=Math.sin(q),X=Math.cos(q);R.x=w*Z,R.y=-M*n+m,R.z=w*X,u.push(R.x,R.y,R.z),v.set(Z,E,X).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-M),F.push(g++)}x.push(F)}for(let I=0;I<i;I++)for(let F=0;F<s;F++){let M=x[F][I],w=x[F+1][I],z=x[F+1][I+1],H=x[F][I+1];t>0&&(h.push(M,w,H),S+=3),e>0&&(h.push(w,z,H),S+=3)}c.addGroup(p,S,0),p+=S}function _(v){let R=g,S=new wt,E=new P,I=0,F=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let w=g;for(let z=0;z<=i;z++){let q=z/i*l+a,Z=Math.cos(q),X=Math.sin(q);E.x=F*X,E.y=m*M,E.z=F*Z,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=Z*.5+.5,S.y=X*.5*M+.5,d.push(S.x,S.y),g++}for(let z=0;z<i;z++){let H=R+z,q=w+z;v===!0?h.push(q,q+1,H):h.push(q+1,q,H),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qc=class r extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(s.slice(),3)),this.setAttribute("uv",new le(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new P,v=new P,R=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],R),l(_,v,R,y)}function l(y,_,v,R){let S=R+1,E=[];for(let I=0;I<=S;I++){E[I]=[];let F=y.clone().lerp(v,I/S),M=_.clone().lerp(v,I/S),w=S-I;for(let z=0;z<=w;z++)z===0&&I===S?E[I][z]=F:E[I][z]=F.clone().lerp(M,z/w)}for(let I=0;I<S;I++)for(let F=0;F<2*(S-I)-1;F++){let M=Math.floor(F/2);F%2===0?(f(E[I][M+1]),f(E[I+1][M]),f(E[I][M])):(f(E[I][M+1]),f(E[I+1][M+1]),f(E[I+1][M]))}}function c(y){let _=new P;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let y=new P;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let v=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(v,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],R=o[y+4],S=Math.max(_,v,R),E=Math.min(_,v,R);S>.9&&E<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let y=new P,_=new P,v=new P,R=new P,S=new wt,E=new wt,I=new wt;for(let F=0,M=0;F<s.length;F+=9,M+=6){y.set(s[F+0],s[F+1],s[F+2]),_.set(s[F+3],s[F+4],s[F+5]),v.set(s[F+6],s[F+7],s[F+8]),S.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),R.copy(y).add(_).add(v).divideScalar(3);let w=m(R);x(S,M+0,y,w),x(E,M+2,_,w),x(I,M+4,v,w)}}function x(y,_,v,R){R<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Lr=class extends aa{constructor(t){super(t),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new aa().fromJSON(i))}return this}},m_={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=bd(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=v_(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<i;g+=e)u=r[g],f=r[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Dr(s,o,e,a,l,d,0),o}};function bd(r,t,e,n,i){let s,o;if(i===P_(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Vf(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Vf(s,r[s],r[s+1],o);return o&&Aa(o,o.next)&&(Ur(o),o=o.next),o}function $i(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Aa(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&A_(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?x_(r,n,i,s):g_(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ur(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=y_($i(r),t,e),Dr(r,t,e,n,i,s,2)):o===2&&__(r,t,e,n,i,s):Dr($i(r),t,e,n,i,s,1);break}}}function g_(r){let t=r.prev,e=r,n=r.next;if(_e(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Es(i,a,s,l,o,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function x_(r,t,e,n){let i=r.prev,s=r,o=r.next;if(_e(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Xc(d,g,t,e,n),y=Xc(x,m,t,e,n),_=r.prevZ,v=r.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Es(a,h,l,u,c,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Es(a,h,l,u,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Es(a,h,l,u,c,f,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Es(a,h,l,u,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function y_(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Aa(i,s)&&Md(i,n,n.next,s)&&Nr(i,s)&&Nr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ur(n),Ur(n.next),n=r=s),n=n.next}while(n!==r);return $i(n)}function __(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&R_(o,a)){let l=wd(o,a);o=$i(o,o.next),l=$i(l,l.next),Dr(o,t,e,n,i,s,0),Dr(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function v_(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=bd(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(T_(c));for(i.sort(b_),s=0;s<i.length;s++)e=M_(i[s],e);return e}function b_(r,t){return r.x-t.x}function M_(r,t){let e=w_(r,t);if(!e)return t;let n=wd(e,r);return $i(n,n.next),$i(e,e.next)}function w_(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Es(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Nr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&S_(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function S_(r,t){return _e(r.prev,r,t.prev)<0&&_e(t.next,r,r.next)<0}function A_(r,t,e,n){let i=r;do i.z===0&&(i.z=Xc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,E_(i)}function E_(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Xc(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function T_(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Es(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function R_(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!C_(r,t)&&(Nr(r,t)&&Nr(t,r)&&I_(r,t)&&(_e(r.prev,r,t.prev)||_e(r,t.prev,t))||Aa(r,t)&&_e(r.prev,r,r.next)>0&&_e(t.prev,t,t.next)>0)}function _e(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Aa(r,t){return r.x===t.x&&r.y===t.y}function Md(r,t,e,n){let i=Co(_e(r,t,e)),s=Co(_e(r,t,n)),o=Co(_e(e,n,r)),a=Co(_e(e,n,t));return!!(i!==s&&o!==a||i===0&&Ro(r,e,t)||s===0&&Ro(r,n,t)||o===0&&Ro(e,r,n)||a===0&&Ro(e,t,n))}function Ro(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Co(r){return r>0?1:r<0?-1:0}function C_(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Nr(r,t){return _e(r.prev,r,r.next)<0?_e(r,t,r.next)>=0&&_e(r,r.prev,t)>=0:_e(r,t,r.prev)<0||_e(r,r.next,t)<0}function I_(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function wd(r,t){let e=new Yc(r.i,r.x,r.y),n=new Yc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Vf(r,t,e,n){let i=new Yc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ur(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Yc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function P_(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var _r=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Gf(t),Wf(n,t);let o=t.length;e.forEach(Gf);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Wf(n,e[l]);let a=m_.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Gf(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Wf(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ha=class r extends qc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var ua=class r extends Ae{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new P,g=new wt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,v=y+n+1,R=y+n+2,S=y+1;a.push(_,v,S),a.push(v,R,S)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fa=class r extends Ae{constructor(t=new Lr([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(i,3)),this.setAttribute("normal",new le(s,3)),this.setAttribute("uv",new le(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;_r.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];_r.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=_r.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],_=y[0]+u,v=y[1]+u,R=y[2]+u;n.push(_,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return L_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function L_(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var zr=class r extends Ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let S=R/e;u.x=-t*Math.cos(i+S*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+S*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],R=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,S),(p!==n-1||l<Math.PI)&&d.push(v,R,S)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pn=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hd,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends pn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Io(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function D_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function N_(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function qf(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Sd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Ci=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends Ci{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:s=t,a=2*e-n;break;case Uu:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:o=t,l=2*n-e;break;case Uu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let R=0;R!==a;++R)s[R]=p*o[h+R]+y*o[c+R]+_*o[l+R]+v*o[u+R];return s}},Kc=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Zc=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case Os:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&D_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Os;var Ii=class extends An{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=zs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends An{};da.prototype.ValueTypeName="color";var li=class extends An{};li.prototype.ValueTypeName="number";var Jc=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ve.slerpFlat(s,0,o,c-a,o,c,l);return s}},ci=class extends An{InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends An{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=zs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends An{};hi.prototype.ValueTypeName="vector";var pa=class{constructor(t="",e=-1,n=[],i=Np){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(z_(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(An.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=N_(l);l=qf(l,1,h),c=qf(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new li(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Sd(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new li(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(hi,d+".position",f,"pos",i),n(ci,d+".quaternion",f,"rot",i),n(hi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function U_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return da;case"quaternion":return ci;case"bool":case"boolean":return Ii;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function z_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=U_(r.type);if(r.times===void 0){let e=[],n=[];Sd(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var Si={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},$c=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},O_=new $c,ui=class{constructor(t){this.manager=t!==void 0?t:O_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var ti={},Qc=class extends Error{constructor(t,e){super(t),this.response=e}},Or=class extends ui{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Si.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ti[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,E=h.length;S<E;S++){let I=h[S];I.onProgress&&I.onProgress(R)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Qc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Si.add(t,c);let h=ti[t];delete ti[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ti[t];if(h===void 0)throw this.manager.itemError(t),c;delete ti[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var th=class extends ui{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Si.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=Mr("img");function l(){h(),Si.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var ma=class extends ui{constructor(t){super(t)}load(t,e,n,i){let s=new Ue,o=new th(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},qs=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ga=class extends qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zl=new Ot,Xf=new P,Yf=new P,kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eh=class extends kr{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ks*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},xa=class extends qs{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},jf=new Ot,ur=new P,Ol=new P,nh=class extends kr{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),Ol.copy(n.position),Ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ol),n.updateMatrixWorld(),i.makeTranslation(-ur.x,-ur.y,-ur.z),jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf)}},Xs=class extends qs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ih=class extends kr{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Li=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ya=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _a=class extends ui{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Si.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Si.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Si.add(t,l),s.manager.itemStart(t)}};var bh="\\[\\]\\.:\\/",k_=new RegExp("["+bh+"]","g"),Mh="[^"+bh+"]",F_="[^"+bh.replace("\\.","")+"]",B_=/((?:WC+[\/:])*)/.source.replace("WC",Mh),H_=/(WCOD+)?/.source.replace("WCOD",F_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),W_=new RegExp("^"+B_+H_+V_+G_+"$"),q_=["material","materials","bones","map"],sh=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(t){let e=W_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);q_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=sh;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var Kf=new Ot,va=class{constructor(t,e,n=0,i=1/0){this.ray=new Zi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kf),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(Zf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)rh(t[i],this,n,e);return n.sort(Zf),n}};function Zf(r,t){return r.distance-t.distance}function rh(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)rh(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);var $={title:"Demolition Crew",tagline:"Work out which way it wants to fall. Bring the building down in one go and leave the neighbours standing.",loading:"Loading the truck",failed:"The game could not load. Please refresh the page.",won:"${n}k",m:"{n} m",tons:"{n} t",startNew:"Go to the first site",startJob:"Go to site {n}",dailyBtn:"Today’s building",dailyDone:"Today’s done · play again",pick:"Site list",close:"Close",book:"Finds",yard:"Practice yard",yardSub:"A truck full of tools and any building you like, as many times as you like.",shop:"Equipment",best:"Best {n} t",keys:"Drag to look around · 1–5 tools · V structure · Space fire or reel · R rebuild",help:["Pick a tool, then use it on the building. Drag an empty spot to look around.","You are done when everything is below the yellow line. Debris that hits something you were asked to protect costs you a star.","Structure view paints the columns red where they carry the most weight."],pause:"Break",resume:"Back to work",again:"Rebuild",quit:"Leave site",restart:"Erase all progress",restartAsk:"Erase your money, equipment and finds?",yes:"Yes",no:"No",free:"Practice yard",today:"Today’s building",tools:{ball:"Ball",cut:"Cutter",boom:"Charge",wire:"Cable",claw:"Claw"},view:"Structure",fire:"Fire",reel:"Reel in",skip:"Tap to skip",replay:["Replay 1","Replay 2","Replay 3"],now:"Now",goal:"Goal",ranks:["Trainee","Wrecker","Senior wrecker","Site foreman","Master wrecker"],envs:["The back lane","The old works","The seaside park","Downtown"],guards:{jars:"Clay jars",house:"Next door",pole:"Power pole",tree:"Ginkgo tree",busstop:"Bus stop",cat:"Cat house",pipe:"Gas pipe",booth:"Ticket booth",statue:"Dolphin",van:"Snack van",keep:"Keep this one"},jobs:[["The leaning wall","The homeowner","The wall is tipping into the lane and the shed is no better. Those jars were my mother’s, so not one crack. And there is always somebody in the cat house.","I counted the jars, lids and all. Every one is there."],["Bathhouse chimney","The bathhouse owner","It has been cold for ten years. Lay it down in the empty lot, please. I live on the other side.","It was longer than I thought, once it was lying down."],["Hilltop water tower","The neighbourhood rep","They say there is still water in it. Nobody knows how old.","Well, that is everyone’s plants watered."],["The cannery","The caretaker","One line of trusses holds up that whole roof. Mind the gas pipe at the back. We still use it.","The lunch bell rang by itself, and then it fell."],["Twin silos","The snack van owner","There is corn left in there, apparently. I can’t move the van. It won’t start.","That settles today’s menu."],["The stuck Ferris wheel","The park manager","We can’t afford to fix it, so somebody said just roll it into the dry dock. I thought it was a joke. Then it was approved.","First full turn in thirty years."],["Wooden coaster","The ticket clerk","It creaks if you look at it. I used to polish that dolphin, so please leave it be.","The last two passengers were pigeons."],["Seaside hotel","The new owner","It must not fall sideways. Sit it straight down where it stands.","So the sea was this close all along. Nobody had seen it from here."],["Five-storey flats","The last tenant","Ours is on the fourth floor, the one with yellow wallpaper. You’ll see it when it comes down.","I saw it. Yellow. Thank you."],["The cut-off overpass","The district office","Bring it down in order, starting from one end. The first bus still stops under there tomorrow.","We had a call about how big the sky is now. A nice one. That’s new."],["Two joined buildings","Owner of the right one","Only the left one. I live in the right one. I’m in it now.","Not one cup fell. Come up and have some tea."],["The store and its tower","Foreman Oh","I put that tower up forty years ago and counted every bolt. So let us be the ones to bring it down.","A hundred and ninety-two bolts. All there."]],dailyJob:["Today’s building","The district office","This one came in today. You won’t get the same building twice.","There’ll be a different one tomorrow."],yardJob:["","Foreman Oh","Go on, enjoy yourself. Nobody counts stars or money in here.",""],items:[["Wall clock","It had stopped at ten past five. Off the wall, it started again."],["Locker key","Number 24. The lockers are long gone."],["Tin cup","It was at the very top of the tower. Somebody climbed up there for a drink."],["Lunch tin","There is a note inside: “Come home early today.”"],["Scale weight","It says 1 kg. It weighs 980 g."],["Half a ticket","One ride on the wheel. It might still be good."],["Group photo","Everyone blinked except one man, who is grinning. It’s Foreman Oh."],["Reception bell","Ring it and you half expect somebody to come."],["Letterbox","Flat 402. There was one real letter under the flyers. It went back to its owner."],["Opening plaque","Somebody scratched out the builder’s name. Foreman Oh says he has no idea."],["Shop sign","A hardware shop. One nail held it up for thirty years."],["Fuse cover","Writing on the inside: “To whoever takes this down. Start with the middle.”"]],found:"You found",unknown:"Not found yet",bookSub:"{n} / 12",hint:{ball:"Hold on the building, pull down and let go",orbit:"Drag an empty spot to look around",cut:"Press and hold a red part to cut it",lay:"Cut away the base on the arrow side and it falls that way",load:"Redder columns carry more. Cut two on one side and it tips that way",dust:"Go for columns, not walls. Cut one, then hit the one beside it",boom:"Tap the legs to stick charges on. Tap again to delay one",fire:"All set? Press Fire",wire:"Hold the wheel, drag along the arrow and let go",axle:"Cut both ends of the axle first",reel:"Hold Reel in to pull",delay:"Middle columns first, outer ones later, and it folds inward",claw:"First pull off the steel straps that join the two buildings",order:"Start at one end and delay each one a little more",last:"Middle first. Outside a beat later",more:"Some of it is still above the line",none:"None of those left",far:"Tap the building itself"},end:{ok:"Down",pay:"Fee",safe:"Nothing damaged",few:"Few tools",tons:"{n} t at once",fix:"Repairs",dust:"Dust complaints",total:"You earn",next:"Next site",again:"Try again",replay:"Watch again",home:"Main screen",shop:"Equipment",promoted:"You are now a {r}",goal:["Below the line","Nothing damaged","{n} tools or fewer"]},fail:{guard:"{g}: wrecked",keep:"The other building came down too",high:"Out of tools with {n} m to go",guardS:"Try dropping it the other way.",keepS:"Take the straps off first, then blow the far columns.",highS:"Turn on Structure view and look for the reddest column."},buy:"${n}k",need:"${n}k short",owned:"Owned",ups:{ball1:["7.5-tonne ball","Goes through two walls, not one"],blade:["Spare blades","Two more cuts per site"],scan:["Load meter","Structure view shows the load in numbers"],water:["Water cannon","Keeps the dust down, so nobody complains"],net:["Safety nets","Halves the damage to whatever you protect"],boom:["Box of charges","Two more charges per site"],ball2:["11-tonne ball","Heavy enough to make the crane lean"],fuse:["Long fuse","Delay a charge by up to 2 seconds"],winch:["Big winch","Pulls the cable half as hard again"]},finale:["The lane is open","The works are gone","You can see the sea","The tower is down"],finaleSub:["Foreman Oh was watching from the end of the lane. He had one thing to say: “That is not how you drop a wall.”","Foreman Oh left a drawing behind. It was the seaside park. In the corner, in a young man’s handwriting, was his name.","He built the hotel, and the wheel too. Why didn’t he say so? Nobody asked, he said.","Foreman Oh left his helmet on the ground. Inside it he had written: “Three years to put up. Ten seconds to bring down. Do both properly.”"],finaleBtn:"Go on",startGo:"Start work",signs:{hotel:"SEAGULL HOTEL",shops:["LUCKY RADIO","STARLIGHT CAFE","BIG DUMPLING","HARDWARE","GALAXY PHOTO","BARBER"],bills:[["TOFFEE GUM","Sweeter by the chew"],["BOLT NOODLES","Done in 3 minutes"],["CLOUD SOAP","So many bubbles"]],bath:"BATH",banner:"DEMOLITION · KEEP OUT",silo:"SUNNY GRAIN"}};function wh(r,t){if(t===cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Br||t===Ma){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Br)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Ea=class extends ui{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ih(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Bh(e)}),this.register(function(e){return new Hh(e)}),this.register(function(e){return new Vh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Gh(e)}),this.register(function(e){return new Wh(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Li.extractUrlBase(t);o=Li.resolveURL(c,this.path)}else o=Li.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Or(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Cd){try{o[$t.KHR_BINARY_GLTF]=new qh(t)}catch(u){i&&i(u);return}s=JSON.parse(o[$t.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $h(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case $t.KHR_MATERIALS_UNLIT:o[u]=new Rh;break;case $t.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xh(s,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:o[u]=new Yh;break;case $t.KHR_MESH_QUANTIZATION:o[u]=new jh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function X_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var $t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Th=class{constructor(t){this.parser=t,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new zt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ze);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ys(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xs(h),c.distance=u;break;case"spot":c=new xa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Rh=class{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return $e}extendParams(t,e,n){let i=[];t.color=new zt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ze),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,De))}return Promise.all(i)}},Ch=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},Ih=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new wt(a,a)}return Promise.all(s)}},Ph=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Lh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Dh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new zt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],ze)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,De)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Nh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Uh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new zt().setRGB(a[0],a[1],a[2],ze),Promise.all(s)}},zh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Oh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new zt().setRGB(a[0],a[1],a[2],ze),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,De)),Promise.all(s)}},kh=class{constructor(t){this.parser=t,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},Fh=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Bh=class{constructor(t){this.parser=t,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Hh=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Vh=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Gh=class{constructor(t){this.name=$t.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Wh=class{constructor(t){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Ot,m=new P,p=new ve,y=new P(1,1,1),_=new Hn(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,x.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let R=l[v];_.instanceColor=new dn(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);be.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Cd="glTF",Vr=12,Ad={JSON:1313821514,BIN:5130562},qh=class{constructor(t){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Vr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Vr,s=new DataView(t,Vr),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Ad.JSON){let c=new Uint8Array(t,Vr+o,a);this.content=n.decode(c)}else if(l===Ad.BIN){let c=Vr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Zh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Zh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Zs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,ze,f)})})}},Yh=class{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},jh=class{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}},Ta=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,m=-2*d+3*f,p=d-f,y=1-m,_=p-f+u;for(let v=0;v!==a;v++){let R=o[x+v+a],S=o[x+v+l]*h,E=o[g+v+a],I=o[g+v]*h;s[v]=y*R+_*S+m*E+p*I}return s}},Y_=new ve,Kh=class extends Ta{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return Y_.fromArray(s).normalize().toArray(s),s}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ed={9728:Ge,9729:Ve,9984:ch,9985:dr,9986:Ss,9987:vn},Td={33071:ii,33648:vr,10497:ri},Sh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j_={CUBICSPLINE:void 0,LINEAR:Os,STEP:zs},Ah={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),r.DefaultMaterial}function Qi(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function fi(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Z_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function J_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $_(r){let t,e=r.extensions&&r.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Eh(e.attributes):t=r.indices+":"+Eh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Eh(r.targets[n]);return t}function Eh(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Jh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var tv=new Ot,$h=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new X_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ma(this.options.manager):this.textureLoader=new _a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Qi(s,a,i),fi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Li.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Sh[i.type],a=Zs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new xe(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Sh[i.type],c=Zs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=e.cache.get(y);_||(x=new c(a,p*d,i.count*d/h),_=new Er(x,d/h),e.cache.add(y,_)),m=new Tr(_,l,f%d/h,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new xe(x,l,g);if(i.sparse!==void 0){let p=Sh.SCALAR,y=Zs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new y(o[1],_,i.sparse.count*p),S=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new xe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,I=R.length;E<I;E++){let F=R[E];if(m.setX(F,S[E*l]),l>=2&&m.setY(F,S[E*l+1]),l>=3&&m.setZ(F,S[E*l+2]),l>=4&&m.setW(F,S[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Ed[f.magFilter]||Ve,h.minFilter=Ed[f.minFilter]||vn,h.wrapS=Td[f.wrapS]||ri,h.wrapT=Td[f.wrapT]||ri,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let m=new Ue(x);m.needsUpdate=!0,f(m)}),e.load(Li.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),fi(u,o),u.userData.mimeType=o.mimeType||Q_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[$t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ir,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Cr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return pn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[$t.KHR_MATERIALS_UNLIT]){let u=i[$t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new zt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ze),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,De)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=sn);let h=s.alphaMode||Ah.OPAQUE;if(h===Ah.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ah.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==$e&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new wt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==$e&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==$e){let u=s.emissiveFactor;a.emissive=new zt().setRGB(u[0],u[1],u[2],ze)}return s.emissiveTexture!==void 0&&o!==$e&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,De)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),fi(u,s),e.associations.set(u,{materials:t}),s.extensions&&Qi(i,u,s),u})}createUniqueName(t){let e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Rd(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=$_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Rd(new Ae,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?K_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=c[d];if(m.mode===En.TRIANGLES||m.mode===En.TRIANGLE_STRIP||m.mode===En.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Zo(x,y):new ge(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===En.TRIANGLE_STRIP?p.geometry=wh(p.geometry,Ma):m.mode===En.TRIANGLE_FAN&&(p.geometry=wh(p.geometry,Br));else if(m.mode===En.LINES)p=new ta(x,y);else if(m.mode===En.LINE_STRIP)p=new Gs(x,y);else if(m.mode===En.LINE_LOOP)p=new ea(x,y);else if(m.mode===En.POINTS)p=new Ws(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&J_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),fi(p,s),m.extensions&&Qi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&Qi(i,u[0],s),u[0];let f=new Ze;s.extensions&&Qi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Re(fd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Bs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),fi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ot;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Jo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let v=f[y],R=d[y],S=g[y],E=x[y],I=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let F=n._createAnimationTracks(v,R,S,E,I);if(F)for(let M=0;M<F.length;M++)p.push(F[M])}return new pa(s,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Rr:c.length>1?h=new Ze:c.length===1?h=c[0]:h=new be,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),fi(h,s),s.extensions&&Qi(n,h,s),s.matrix!==void 0){let u=new Ot;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Ze;n.name&&(s.name=i.createUniqueName(n.name)),fi(s,n),n.extensions&&Qi(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof fn||f instanceof Ue)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];Di[s.path]===Di.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Di[s.path]){case Di.weights:c=li;break;case Di.rotation:c=ci;break;case Di.position:case Di.scale:c=hi;break;default:switch(n.itemSize){case 1:c=li;break;case 2:case 3:default:c=hi;break}break}let h=i.interpolation!==void 0?j_[i.interpolation]:Os,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Di[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Jh(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ci?Kh:Ta;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ev(r,t,e){let n=t.attributes,i=new rn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=Jh(Zs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new P,l=new P;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Jh(Zs[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Je;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Rd(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Zh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ne.workingColorSpace!==ze&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ne.workingColorSpace}" not supported.`),fi(r,t),ev(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Z_(r,t.targets,e):r})}var nv={col:[.22,1.28,.22],slab:[1.6,.12,1.6],win:[1.38,1.28,.1],winac:[1.38,1.28,.1],bal:[1.38,1.28,.1],wall:[1.38,1.28,.1],shop:[1.38,1.28,.1],arch:[1.38,1.28,.1],stone:[1.38,1.28,.1],para:[1.6,.45,.1],tank:[.74,.6,.74],hut:[1.2,1,1.2],fence:[1.34,1.6,.15],shedw:[.94,1.24,.1],shedd:[.94,1.24,.1],ring:[.17,.575,.62],bwin:[1.62,1.11,.11],tin:[1.8,.055,1.37],post:[.17,2.3,.17],leg:[.2,2.4,.18],wood:[.95,.09,1.95],truss:[.12,.42,2.6],brace:[1.6,.1,.1],shell:[.08,.8,.8],cone:[2,.4,2],water:[1.95,.14,1.95],grain:[2,.16,2],rim:[.22,1.48,.62],spoke:[3.2,.12,.4],hub:[.55,.55,.95],cabin:[.6,.62,.38],bent:[.13,1.5,.13],track:[1.35,.12,.95],train:[.75,.42,.6],pier:[.55,2.8,.62],cap:[.62,.35,3.1],deck:[1.35,.28,1.58],ledge:[.42,.16,.93],lamp:[.09,1.7,.09],board:[1,1,.1],lat:[.2,1.21,.2],clock:[.85,.78,.16],rebar:[1.6,.12,1.6],rebarc:[.22,1.28,.22]},tn=r=>{let t=new zt(r);return[t.r,t.g,t.b]},Qh=["#a3bfae","#b06a4c","#e0cfa2","#a4553c","#dc8f78","#e6e9e4","#dccdb0"].map(tn),Id=["#b7cba4","#e2b7a6","#a9c2d6","#e8d28d","#cdb6d6","#b58352"].map(tn),ts=[1,1,1],Pd=["#d9503f","#f0b83a","#4f9fb0","#e8e2d0","#6aa35a","#e07f3c","#5b6fae","#d67a9a"].map(tn),Ld={post:"#7f8f8a",brace:"#7f8f8a",tank0:"#4f86a0",tank1:"#d9b13a",tank2:"#5a9a8a",shell1:"#c9d2cc",shell2:"#d8cfb8",cone1:"#c05a3a",cone2:"#b98a5a",cone3:"#c9a24a",water:"#8d9a94",grain:"#a89a80",rim0:"#e3e0d2",rim1:"#d9654a",spoke:"#dcd8c8",hub:"#d9654a",leg:"#5f8f96",tin0:"#8f6a55",tin1:"#a3705a",lat:"#c8553d",board:"#b0452f",truss:"#6f7d78",bill:"#6f7d78",track:"#c9a06a",bent:"#e6dcc4"},Gr={};for(let r in Ld)Gr[r]=tn(Ld[r]);var iv={con:"cc",brick:"cb",steel:"cm",tin:"cm",wood:"ct",stone:"cw"},Dd={sign:r=>r.data.lamp?"lamp":"board",bill:()=>"board",deck:r=>r.hx<.6?"ledge":"deck",truss:r=>r.hz<.6?"ledge":"truss",brace:r=>r.mat==="wood"?"bent":"brace"};function sv(r,t,e){let n=r.kind,i=r.data,s=i.s,o=ts,a=ts,l=0,c=i.b;n==="slab"?(a=Id[[5,3,5,1,5,0][i.b]],c=i.top?7:6,o=Qh[i.a]||ts):/^(win|winac|bal|wall|shop|para|arch|stone|hut|bwin)$/.test(n)?(o=Qh[i.a]||Qh[2],a=Id[i.b%6],i.a===3&&(l=1),n==="shop"&&(o=[tn("#b8503c"),tn("#3f7f7a"),tn("#c99a3a")][i.b%3]),i.a===2&&n!=="shop"&&(l=2),i.a===0&&(l=3)):n==="col"?o=a=ts:n==="fence"?o=[tn("#b5654a"),tn("#a95c44"),tn("#bd7052")][i.b%3]:n==="shedw"||n==="shedd"?o=tn("#a9836a"):n==="ring"?o=i.a===1?tn("#efe6d2"):i.a===2?tn("#7d4a3a"):tn("#b8664a"):n==="cabin"?o=Pd[i.a%8]:n==="train"?o=Pd[0]:n==="wood"?o=tn("#a8845e"):n==="bent"||n==="brace"&&r.mat==="wood"?o=Gr.bent:n==="track"?o=Gr.track:o=Gr[n+i.a]||Gr[n]||ts;let h=.93+s*.12;return t[0]=o[0]*h,t[1]=o[1]*h,t[2]=o[2]*h,e[0]=a[0],e[1]=a[1],e[2]=a[2],[l,c]}function zd(){let t=new Uint8Array(262144),e=5,n=()=>(e=e*16807%2147483647)/2147483647,i=[4,8,16,32,64].map(c=>{let h=new Float32Array(c*c);for(let u=0;u<c*c;u++)h[u]=n();return[c,h]}),s=([c,h],u,f)=>{u*=c,f*=c;let d=Math.floor(u),g=Math.floor(f),x=u-d,m=f-g;x=x*x*(3-2*x),m=m*m*(3-2*m);let p=(y,_)=>h[(_%c+c)%c*c+(y%c+c)%c];return(p(d,g)*(1-x)+p(d+1,g)*x)*(1-m)+(p(d,g+1)*(1-x)+p(d+1,g+1)*x)*m},o=Array.from({length:26},()=>[n(),n()]),a=Array.from({length:256},()=>0);for(let c=0;c<40;c++){let h=n()*256|0,u=1+n()*5,f=n();for(let d=-8;d<=8;d++)a[(h+d+256)%256]=Math.max(a[(h+d+256)%256],f*Math.exp(-d*d/u/u))}for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=h/256,f=c/256,d=s(i[0],u,f)*.42+s(i[1],u,f)*.28+s(i[2],u,f)*.18+s(i[3],u,f)*.12,g=u+(s(i[2],u,f)-.5)*.09,x=f+(s(i[2],f,u)-.5)*.09,m=9,p=9;for(let _ of o){let v=Math.abs(g-_[0]),R=Math.abs(x-_[1]);v=Math.min(v,Math.abs(1-v)),R=Math.min(R,Math.abs(1-R));let S=Math.hypot(v,R);S<m?(p=m,m=S):S<p&&(p=S)}let y=(c*256+h)*4;t[y]=d*255,t[y+1]=255*Math.max(0,1-(p-m)*90)*Math.min(1,Math.max(0,(s(i[1],f,u)-.35)*4)),t[y+2]=255*a[h]*(.5+.5*s(i[2],u,f*.5)),t[y+3]=255*(s(i[4],u,f)*.6+s(i[3],f,u)*.4)}let l=new Vs(t,256,256);return l.wrapS=l.wrapT=ri,l.magFilter=Ve,l.minFilter=vn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var Js=new Ot,Vn=new ve,Nd=new ve,di=new P,Ra=new P,Ud=new ve().setFromAxisAngle(new P(0,1,0),Math.PI/2),rv=new ve().setFromAxisAngle(new P(1,0,0),Math.PI/2),ov=["sofa","wardrobe","fridge","table","futon"],Ca=class{constructor(t,e,n,i){this.scene=t,this.geo={},this.ims={},this.list=[],this.u={wear:{value:n},xray:{value:0},dustC:{value:new zt("#b8aa94")}},e.updateMatrixWorld(!0),e.traverse(o=>{if(!o.isMesh)return;let a=o.name,l=o.geometry.clone(),c=l.attributes.position,h=new Float32Array(c.count*3),u=nv[a]||[1,1,1];for(let f=0;f<c.count;f++)di.fromBufferAttribute(c,f).applyMatrix4(o.matrixWorld),h[f*3]=di.x/u[0],h[f*3+1]=di.y/u[1],h[f*3+2]=di.z/u[2];l.setAttribute("position",new xe(h,3)),this.geo[a]=l});let s=this.u;this.mat=new pn({vertexColors:!0,envMapIntensity:.7}),this.mat.onBeforeCompile=o=>{Object.assign(o.uniforms,{wear:s.wear,xray:s.xray,dustC:s.dustC}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iC;varying vec4 vA,vB,vC;varying vec3 vL,vN0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=position*sc;vN0=normal;vA=iA;vB=iB;vC=iC;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA,vB,vC;varying vec3 vL,vN0;uniform sampler2D wear;uniform float xray;uniform vec3 dustC;float gRough,gMetal,gLamp;`).replace("#include <color_fragment>",`float sf=vColor.a;vec3 c=vColor.rgb;vec3 an=abs(vN0);vec2 uv=an.y>an.x&&an.y>an.z?vL.xz:an.x>an.z?vL.zy:vL.xy;vec2 os=vec2(fract(vC.x*17.3),fract(vC.x*5.7));
if(xray>.5&&vC.z<-.5){vec2 fp=mod(floor(gl_FragCoord.xy),2.);if(fp.x+fp.y*2.!=0.)discard;}
vec4 w=texture2D(wear,uv*.17+os),w2=texture2D(wear,uv*.71+os.yx);float vert=1.-smoothstep(.5,.8,an.y);gRough=.92;gMetal=0.;gLamp=0.;
if(sf>.97){gRough=.88;c*=.9+.2*w2.a;}
else if(sf>.91){ // 바깥 칠
 vec3 k=vA.rgb;vec3 base=c*k;float pat=vA.a;
 if(pat>.5&&pat<1.5){vec2 q=uv/vec2(.42,.14);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float m=step(.04,f.x)*step(.1,f.y);float r=fract(sin(dot(floor(q),vec2(12.9,78.2)))*437.5);base=mix(vec3(.42,.38,.33),c*k*(.72+.45*r),m);}
 else if(pat>1.5&&pat<2.5){base=mix(base,c*vec3(.36,.14,.09),step(1.02,uv.y)*step(uv.y,1.16)*vert);}
 else if(pat>2.5){vec2 f=fract(uv/.2);base*=.8+.2*step(.08,f.x)*step(.08,f.y)+.12*(fract(sin(dot(floor(uv/.2),vec2(9.1,31.7)))*91.)-.5);}
 float peel=smoothstep(.6,.66,w.r*.72+w2.r*.3+vC.y*.1);if(pat<.5||pat>1.5)base=mix(base,vec3(.44,.41,.36)*(.8+.4*w2.a),peel*.9);
 base*=1.-.42*w.b*vert*smoothstep(1.4,-.6,-uv.y+.2);base*=.84+.28*w.r;base*=1.-.65*max(w.g*.8,w2.g*vC.y)*.8;c=base;}
else if(sf>.85){ // 벽지·장판
 vec3 k=vB.rgb;float p=vB.a;vec3 b=k;if(p<.5){vec2 f=fract(uv/.34+vec2(.5*mod(floor(uv.y/.34),2.),0.))-.5;b=mix(k,k*vec3(.55,.75,.5),smoothstep(.2,.14,length(f)));b=mix(b,vec3(.86,.6,.5),smoothstep(.09,.06,length(f)));}
 else if(p<1.5){b=mix(k,vec3(.84,.74,.64),step(.5,fract(uv.x/.26)));}else if(p<2.5){vec2 f=step(.5,fract(uv/.4));b=mix(k,k*.72,abs(f.x-f.y));}else if(p<3.5){vec2 f=abs(fract(uv/.5)-.5);b=mix(k,vec3(.78,.5,.24),smoothstep(.03,.0,abs(f.x+f.y-.4)));}else if(p<4.5){b=k*(.9+.2*sin(uv.x*24.));}else if(p<5.5){b=k*(.72+.4*step(.05,fract(uv.x/.3)))*(.9+.2*w2.a);}
 else if(p<6.5){b=k*(.7+.3*step(.03,fract(uv.x/.24)))*(.8+.35*fract(sin(floor(uv.x/.24)*7.7)*31.));}else{b=vec3(.23,.34,.24)*(.8+.5*w.r);}
 c*=b*(.8+.35*w.r);gRough=p>5.5?.6:.93;}
else if(sf>.78){c*=(.72+.5*w.r)*(.86+.28*w2.a);c*=1.-.55*w.g;c*=1.-.25*w.b*vert;}
else if(sf>.715){gRough=.4;c*=.86+.24*w.r;}
else if(sf>.65){c*=vA.rgb*(.7+.5*w.r)*(.88+.24*w2.a);c=mix(c,vec3(.6,.57,.52),smoothstep(.6,.74,w.r)*.35);}
else if(sf>.59){float r=smoothstep(.5,.68,w.r*.62+w2.r*.42+(1.-an.y)*.0+vC.y*.12);c*=vA.rgb*(.8+.3*w.r);c=mix(c,vec3(.27,.105,.045)*(.6+.9*w2.a),r*.85);gRough=mix(.45,.9,r);gMetal=(1.-r)*.25;c*=1.-.3*w.b*vert;}
else if(sf>.53){float g=texture2D(wear,vec2(uv.x*.9,uv.y*.06)+os).a;c*=vA.rgb*(.62+.65*g);}
else if(sf>.37){gRough=.38;gMetal=.75;c*=.8+.3*w.r;}
else if(sf>.12){gRough=.07;gMetal=.1;}
else{gLamp=1.;}
float du=vC.w*(an.y>.5?1.:.6)*smoothstep(.2,.7,w2.r+vC.w*.35);c=mix(c,dustC.rgb*(.7+.5*w2.a)*.62,clamp(du,0.,.85));if(sf<.37)gRough=mix(gRough,.9,du);
if(vC.z>0.){float h=min(vC.z,1.);vec3 hc=h<.5?mix(vec3(.10,.42,.30),vec3(.95,.62,.08),h*2.):mix(vec3(.95,.62,.08),vec3(.9,.05,.02),h*2.-1.);c=mix(c,hc,.82);}
diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMetal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=c*(gLamp*1.2+(vC.z>0.?.35+max(0.,vC.z-1.)*.8:0.));")}}im(t,e){let n=this.ims[t];if(n&&n.cap>=e)return n;n&&(this.scene.remove(n),n.dispose(),n.geometry.dispose()),e=Math.ceil(e*1.2)+4;let i=this.geo[t].clone(),s=c=>{let h=new dn(new Float32Array(e*4),4);return h.setUsage(js),i.setAttribute(c,h),h},o=s("iA"),a=s("iB"),l=s("iC");return n=new Hn(i,this.mat,e),n.instanceMatrix.setUsage(js),n.frustumCulled=!1,n.castShadow=t!=="rebar"&&t!=="rebarc",n.receiveShadow=!0,n.count=0,n.cap=e,n.A=o,n.B=a,n.C=l,n.name=t,n.ids=new Int32Array(e).fill(-1),this.ims[t]=n,this.scene.add(n),n}prep(t,e){for(let n of t)this.im(n,e)}stage(t){this.site=t;let e={};for(let n of t.pieces){n.mod=null;let i=this.modOf(n);e[i]=(e[i]||0)+1,n.kind==="slab"&&!n.data.top&&n.data.s>.35&&n.hx>1.4&&(n.data.prop=ov[Math.floor(n.data.s*97)%5],n.data.pa=n.data.s*40,e[n.data.prop]=(e[n.data.prop]||0)+1)}for(let n in this.ims)this.ims[n].count=0;for(let n in e)this.im(n,e[n]);this.im("rebar",e.slab||1),this.im("rebarc",e.col||1);for(let n of["cw","cb","cs","cc","cm","ct"])for(let i of[0,1])this.im(n+i,330);this.dirty=!0}modOf(t){if(t.mod)return t.mod;let e=t.kind;if(t.level){let n=t.data;e=(e==="slab"?"cs":/^(win|winac|bal|wall|shop|arch|para|hut|bwin|stone)$/.test(e)?n.a===3?"cb":"cw":e==="col"?"cc":iv[t.mat]||"cc")+(t.id&1)}else Dd[e]&&(e=Dd[e](t));return t.mod=e,e}draw(t,e=this.site.W.pieces,n=null){for(let i in this.ims)this.ims[i].n=0;for(let i=0;i<e.length;i++){let s=e[i];if(!s.on||s.ball||s.kind==="guard")continue;let o=this.modOf(s),a=this.ims[o];!a||a.n>=a.cap||(this.put(a,s,t,n),s.level||(s.rb&&(s.kind==="slab"||s.kind==="col")&&this.put(this.ims[s.kind==="slab"?"rebar":"rebarc"],s,t,null),s.data.prop&&this.prop(s,t)))}for(let i in this.ims){let s=this.ims[i];if(s.count||s.n){s.count=s.n,s.visible=s.n>0;for(let o of[s.instanceMatrix,s.A,s.B,s.C])o.clearUpdateRanges(),o.addUpdateRange(0,s.n*o.itemSize),o.needsUpdate=!0}else s.visible=!1}}pose(t,e){di.set(t.px+(t.x-t.px)*e,t.py+(t.y-t.py)*e,t.pz+(t.z-t.pz)*e);let n=t.pqx*t.qx+t.pqy*t.qy+t.pqz*t.qz+t.pqw*t.qw<0?-1:1,i=e*n,s=1-e;Vn.set(t.pqx*s+t.qx*i,t.pqy*s+t.qy*i,t.pqz*s+t.qz*i,t.pqw*s+t.qw*i).normalize()}poseOf(t,e,n,i){this.pose(t,e),n.copy(di),i.copy(Vn)}put(t,e,n,i){this.pose(e,n);let s=t.n*4,o=e.hx,a=e.hy,l=e.hz;e.level?(o*=1.12,a*=1.12,l*=1.12,e.hy<.09&&(a*=1.5)):(t.name==="brace"&&l>o?(Vn.multiply(Ud),o=e.hz,l=e.hx):t.name==="bent"&&l>a?(Vn.multiply(rv),a=e.hz,l=e.hy):t.name==="ledge"&&o>l?(Vn.multiply(Ud),o=e.hz,l=e.hx):t.name==="fence"||t.name,e.kind==="truss"&&e.data.flip&&Vn.multiply(Nd.set(0,1,0,0))),Ra.set(o,a,l),Js.compose(di,Vn,Ra).toArray(t.instanceMatrix.array,t.n*16);let c=t.A.array,h=t.B.array,u=t.C.array;if(!e.pc){e.pc=new Float32Array(8);let d=[0,0,0],g=[0,0,0],[x,m]=sv(e,d,g);e.pc.set([...d,x,...g,m])}let f=e.pc;for(let d=0;d<4;d++)c[s+d]=f[d],h[s+d]=f[4+d];u[s]=e.data.s+e.level*.13*(e.id%7),u[s+1]=Math.min(1,e.dmg*1.4+(e.level?.5:0)),u[s+2]=i?i(e):0,u[s+3]=Math.min(.8,e.dust||0),t.n++}prop(t,e){let n=this.ims[t.data.prop];if(!n||n.n>=n.cap)return;this.pose(t,e);let i=t.data.pa,s=Math.floor(i)%4;di.add(Ra.set((i*7.3%1-.5)*1.1,.12,(i*3.1%1-.5)*1.1).applyQuaternion(Vn)),Vn.multiply(Nd.set(0,Math.sin(s*Math.PI/4),0,Math.cos(s*Math.PI/4))),Js.compose(di,Vn,Ra.set(1,1,1)).toArray(n.instanceMatrix.array,n.n*16);let o=n.n*4;n.A.array.set(ts,o),n.B.array.set(ts,o),n.C.array[o]=i,n.C.array[o+1]=0,n.C.array[o+2]=0,n.C.array[o+3]=t.dust||0,n.n++}};var av=globalThis.pogl,lv=(r,t)=>av?.asset?.(r)||`assets/${r}.${t}`,Ni=r=>new zt(r),gn=(r=0,t=0,e=0)=>new P(r,t,e),tu=Math.PI*2,Od=gn(0,1,0),kd=["alley","works","shore","city"],Fd=[{d:[17,12.5,15],sc:"#ffc98a",si:4.1,top:"#4f86bd",hor:"#ffe0b4",cl:"#fff3df",hs:"#c4d6f2",hg:"#a07c58",hi:1.35,fog:[70,330],dust:"#c9b596"},{d:[-15,11,16],sc:"#ffbe7a",si:4.1,top:"#5a82a8",hor:"#f7d7a8",cl:"#ffeccd",hs:"#c3cfe4",hg:"#9a7450",hi:1.3,fog:[60,300],dust:"#c4ab88"},{d:[15,10,17],sc:"#ffbf83",si:4.2,top:"#3f86c0",hor:"#ffd9b4",cl:"#fff1e2",hs:"#c2daf6",hg:"#a5835f",hi:1.4,fog:[90,420],dust:"#d0bfa2"},{d:[-16,11.5,14],sc:"#ffb77c",si:4.1,top:"#4a72a6",hor:"#ffd2a4",cl:"#ffe9d2",hs:"#bccbe8",hg:"#8f7560",hi:1.35,fog:[70,340],dust:"#c2b29a"}],cv=r=>(r.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.8?.9:sf>.7?.42:sf>.6?.6:sf>.53?.8:sf>.37?.35:sf>.12?.08:.4;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.53)?.75:0.;").replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*1.1;").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"surf",r);function hv(r,t){let e=r.geometry,n=e.attributes.position,i=e.index;if(!i)return[r];r.updateWorldMatrix(!0,!1);let s=gn(),o=gn(),a=gn(),l=Array.from({length:8},()=>[[],[]]);for(let c=0;c<i.count;c+=3){let h=i.getX(c),u=i.getX(c+1),f=i.getX(c+2);s.fromBufferAttribute(n,h).applyMatrix4(r.matrixWorld),o.fromBufferAttribute(n,u).applyMatrix4(r.matrixWorld),a.fromBufferAttribute(n,f).applyMatrix4(r.matrixWorld);let d=Math.floor((Math.atan2(s.x+o.x+a.x,s.z+o.z+a.z)/tu+.5)*8)&7,g=Math.hypot(s.x,s.z),x=Math.max(s.y,o.y,a.y);o.sub(s),a.sub(s),l[d][x>.12&&g<34&&o.cross(a).length()>.03?0:1].push(h,u,f)}return l.filter(c=>c[0].length+c[1].length).map(([c,h])=>{let u=new Ae,f=c.concat(h);for(let x in e.attributes)u.setAttribute(x,e.attributes[x]);u.setIndex(f);let d=new rn;for(let x of f)d.expandByPoint(s.fromBufferAttribute(n,x));u.boundingBox=d,u.boundingSphere=d.getBoundingSphere(new Je);let g=new ge(u,r.material);return g.name=r.name,g.castShadow=t&&c.length>0,g.receiveShadow=!0,g.onBeforeShadow=()=>u.setDrawRange(0,c.length),g.onAfterShadow=()=>u.setDrawRange(0,1/0),r.parent.add(g),g.position.copy(r.position),g.quaternion.copy(r.quaternion),g.scale.copy(r.scale),g})}function uv(r){let t=r.clone(),e=t.attributes.position,n=new ha(1,0).attributes.position,i=gn(),s=gn(),o=[];for(let a=0;a<n.count;a++){i.fromBufferAttribute(n,a);let l=0,c=-1e9;for(let h=0;h<e.count;h++){let u=s.fromBufferAttribute(e,h).dot(i);u>c&&(c=u,l=h)}o.push(l)}return t.setIndex(o),t}async function fv(r){if(!r.ok)throw Error("model "+r.status);let t=await r.arrayBuffer(),e=new DataView(t),n=e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n)));return new Response(new Blob([new Uint8Array(t,28+n,i.buffers[0].byteLength)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Bd(r,t){let e=new Ea,n=new Ar,i=new Map,s=B=>(i.has(B)||i.set(B,pogl.need(B).then(()=>fetch(lv(B,"glb"))).then(fv).then(V=>e.parseAsync(V,"")).then(V=>V.scene).catch(V=>{throw i.delete(B),V})),i.get(B));r.shadowMap.enabled=!0,r.shadowMap.type=ah,r.shadowMap.autoUpdate=!1;let o=new Ys("#fff",3),a=new ga("#fff","#888",1);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1536:2048),Object.assign(o.shadow.camera,{near:1,far:130}),o.shadow.bias=-5e-4,o.shadow.normalBias=.06,n.add(o,o.target,a),n.fog=new Ko("#fff",60,300);let l=cv(new pn({vertexColors:!0,envMapIntensity:.6})),c=new ge(new zr(390,32,20),new Qe({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:Ni("#fff")},hor:{value:Ni("#fff")},cc:{value:Ni("#fff")},sd:{value:gn(0,1,0)},sc:{value:Ni("#fff")}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,cc,sd,sc;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.55));vec2 q=v.xz/(y+.2)*1.7;float f=n(q)*.5+n(q*2.1+3.)*.28+n(q*4.3+9.)*.15+n(q*9.)*.07;float k=smoothstep(.52,.74,f)*smoothstep(.02,.2,y);float lit=smoothstep(.5,.9,f-n(q+sd.xz*.35)*.25+.2);c=mix(c,cc*(.78+.3*lit),k*.85);float s=max(dot(v,sd),0.);c+=sc*(pow(s,420.)*2.4+pow(s,8.)*.16);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));c.renderOrder=-1,c.frustumCulled=!1,n.add(c);let h={value:0},u=new ge(new Ri(700,700).rotateX(-Math.PI/2),new pn({color:"#2b7690",roughness:.18,metalness:.1,envMapIntensity:1.1}));u.position.y=-2.6,u.material.onBeforeCompile=B=>{B.uniforms.wt=h,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wp;uniform float wt;`).replace("#include <clipping_planes_fragment>","if(abs(wp.x-30.)<14.6&&wp.y>-22.&&wp.y<22.)discard;").replace("#include <normal_fragment_maps>","vec2 q=wp*.55;vec3 wn=vec3(sin(q.x*1.7+wt+sin(q.y*.9))*.5+sin(q.x*.6-q.y*1.1+wt*.7)*.5,0.,sin(q.y*1.9-wt*.8+sin(q.x*.7))*.5+sin(q.y*.5+q.x*.8+wt*.5)*.5)*.09;normal=normalize(normal+(viewMatrix*vec4(wn,0.)).xyz);")},u.visible=!1,u.receiveShadow=!1,n.add(u);let[f,d]=await Promise.all([s("mods"),s("kit")]),g=zd(),x=new Ca(n,f,g);x.geo.bit=uv(x.geo.cc0),x.u.sun={value:gn(0,1,0)};let m=t?110:190,p=new ya;{let B=new Ri(2,2);p.index=B.index,p.setAttribute("position",B.attributes.position)}let y=new dn(new Float32Array(m*4),4),_=new dn(new Float32Array(m*4),4);p.setAttribute("iP",y),p.setAttribute("iD",_),y.setUsage(js),_.setUsage(js),p.instanceCount=0;let v=new Qe({transparent:!0,depthWrite:!1,uniforms:{wear:{value:g},sd:{value:gn(0,1,0)},lit:{value:Ni("#fff")},dark:{value:Ni("#888")},col:{value:Ni("#c9b596")}},vertexShader:"attribute vec4 iP,iD;varying vec2 u;varying vec4 d;varying float fd,wy;void main(){u=position.xy;d=iD;vec4 p=viewMatrix*vec4(iP.xyz,1.);fd=-p.z;float a=iD.y*6.28+iD.x*.35*(iD.y-.5);mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));p.xy+=u*iP.w;wy=iP.y+(viewMatrix[1][0]*u.x+viewMatrix[1][1]*u.y)*iP.w;u=r*u;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying vec4 d;varying float fd,wy;uniform sampler2D wear;uniform vec3 sd,lit,dark,col;void main(){float r=length(u);if(r>1.)discard;vec2 q=u*.3+d.y*vec2(3.1,7.7);float n=texture2D(wear,q).r,n2=texture2D(wear,q*2.6+.3).r;float e=n*.62+n2*.38;float a=smoothstep(1.,.25,r+(.5-e)*1.5)*d.z;if(a<.012)discard;float a0=d.y*6.28+d.x*.35*(d.y-.5);vec2 un=mat2(cos(a0),-sin(a0),sin(a0),cos(a0))*u;vec3 N=normalize(vec3(un+(e-.5)*.9,.75));vec3 L=(viewMatrix*vec4(sd,0.)).xyz;float l=clamp(dot(N,L)*.6+.42+(e-.45)*.9,0.,1.15);gl_FragColor=vec4(mix(col*dark,col*lit,l)*d.w,a*smoothstep(1.5,6.,fd)*smoothstep(-.1,1.3,wy));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),R=new ge(p,v);R.frustumCulled=!1,R.renderOrder=6,n.add(R);let S=Array.from({length:m},()=>({l:0,m:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:1,a:1,r:0,w:1,up:0})),E=0,I=7,F=()=>(I=I*16807%2147483647)/2147483647,M=(B,V,b,T,L,O,N,it,at,bt,St=1)=>{let At=S[E=(E+1)%m];for(let Nt=0;Nt<6&&At.l>At.m*.45;Nt++)At=S[E=(E+1)%m];At.l=At.m=N,At.x=B,At.y=V,At.z=b,At.vx=T,At.vy=L,At.vz=O,At.s=it,At.g=at,At.a=bt,At.r=F(),At.w=St},w=S.map((B,V)=>V),z=t?420:800,H=new Float32Array(z*3),q=new Float32Array(z*4),Z=new Float32Array(z),X=Array.from({length:z},()=>({l:0,m:1,x:0,y:0,z:0,g:9,s:0,a:1,k:0})),Q=new Ae;Q.setAttribute("position",new xe(H,3)),Q.setAttribute("col",new xe(q,4)),Q.setAttribute("size",new xe(Z,1));let Y=new Qe({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/max(.2,-p.z),120.);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=c.a*smoothstep(1.,c.a>.6?.55:0.,d);if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),rt=new Ws(Q,Y);rt.frustumCulled=!1,rt.renderOrder=7,n.add(rt);let ot=0,xt=(B,V,b,T,L,O,N,it,at,bt,St,At,Nt=9,It=0)=>{let jt=X[ot=(ot+1)%z],ie=ot;jt.l=jt.m=N,jt.x=T,jt.y=L,jt.z=O,jt.g=Nt,jt.s=it,jt.k=It,jt.a=At,H[ie*3]=B,H[ie*3+1]=V,H[ie*3+2]=b,q[ie*4]=at,q[ie*4+1]=bt,q[ie*4+2]=St},Gt=t?170:320,Ft=Array.from({length:Gt},()=>({on:!1})),J=0,st=[];x.im("bit",Gt);for(let B of["sofa","wardrobe","fridge","table","futon"])x.im(B,44);let Mt=(B,V,b,T,L,O,N,it,at,bt)=>{let St=Ft[J=(J+1)%Gt];Object.assign(St,{on:!0,x:B,y:V,z:b,vx:T,vy:L,vz:O,s:N,r:it,g:at,b:bt,ax:F()*tu,ay:F()*tu,wx:(F()-.5)*14,wy:(F()-.5)*14,k:.5+F()*.9,rest:!1})},dt=new wn,Dt=new ve,Rt=gn(),Bt=gn(),Yt=()=>0,Kt=(B,V,b)=>{if(B.rest)return;B.vy-=9.8*V,B.x+=B.vx*V,B.y+=B.vy*V,B.z+=B.vz*V,B.ax+=B.wx*V,B.ay+=B.wy*V;let T=Yt(B.x,B.z)+b;B.y<T&&(B.y=T,B.vy<-1.6?(B.vy*=-.28,B.vx*=.6,B.vz*=.6,B.wx*=.5,B.wy*=.5):B.rest=!0)},U=()=>{let B=x.ims.bit,V=0;for(let b of Ft){if(!b.on)continue;Dt.setFromEuler(dt.set(b.ax,b.ay,0)),Js.compose(Rt.set(b.x,b.y,b.z),Dt,Bt.set(b.s,b.s*b.k,b.s*.8)).toArray(B.instanceMatrix.array,V*16);let T=V*4;B.A.array[T]=b.r,B.A.array[T+1]=b.g,B.A.array[T+2]=b.b,B.A.array[T+3]=0,B.B.array[T]=b.r,B.B.array[T+1]=b.g,B.B.array[T+2]=b.b,B.C.array[T]=b.k,B.C.array[T+1]=0,B.C.array[T+2]=0,B.C.array[T+3]=b.rest?.3:0,V++}B.n=V,Pe(B);for(let b of st){let T=x.ims[b.mod];if(T.count>=T.cap)continue;let L=T.count++;Dt.setFromEuler(dt.set(b.ax,b.ay,0)),Js.compose(Rt.set(b.x,b.y,b.z),Dt,Bt.set(1,1,1)).toArray(T.instanceMatrix.array,L*16),T.C.array[L*4]=b.k,T.C.array[L*4+2]=0,T.C.array[L*4+3]=.5,T.n=T.count,T.visible=!0,Pe(T)}},Pe=B=>{B.count=B.n,B.visible=B.n>0;for(let V of[B.instanceMatrix,B.A,B.B,B.C])V.clearUpdateRanges(),V.addUpdateRange(0,B.n*V.itemSize),V.needsUpdate=!0},kt={};d.updateMatrixWorld(!0);for(let B of[...d.children])kt[B.name]=B,B.traverse(V=>{V.isMesh&&(V.material=l,V.castShadow=V.receiveShadow=!0)});let Ht=(B,V,b=!0)=>{let T=kt[B],L=T.geometry.clone(),O=L.attributes.position,N=new Float32Array(O.count*3);T.updateMatrix();for(let at=0;at<O.count;at++)Rt.fromBufferAttribute(O,at).applyMatrix4(T.matrix),Rt.toArray(N,at*3);L.setAttribute("position",new xe(N,3));let it=new Hn(L,l,V);return it.count=0,it.castShadow=b,it.receiveShadow=!0,it.frustumCulled=!1,n.add(it),it},pt=B=>{let V=new Ze,b=kt[B];return V.add(b),V.visible=!1,n.add(V),V},Jt=pt("crane"),Ut=pt("boom"),C=pt("ball"),A=pt("winch"),G=pt("claw"),k=pt("saw"),j=pt("cannon"),W=Ht("charge",16,!1),ct=new ca(1,1,1,6).translate(0,.5,0),et=new pn({color:"#3a3d40",roughness:.5,metalness:.6}),lt=[0,1,2,3].map(()=>{let B=new ge(ct,et);return B.visible=!1,B.castShadow=!0,n.add(B),B}),Et=gn(),nt=(B,V,b,T,L,O,N,it=.035)=>{let at=lt[B];Et.set(L-V,O-b,N-T);let bt=Et.length();at.visible=!0,at.position.set(V,b,T),at.quaternion.setFromUnitVectors(Od,Et.divideScalar(bt||1)),at.scale.set(it,bt,it)},ht=new Xs("#ffb066",0,34,1.6);n.add(ht);let Tt=new ge(new Ji(1,1,1),new Qe({transparent:!0,depthWrite:!1,side:sn,uniforms:{t:h,ok:{value:0}},vertexShader:"varying vec3 w;varying vec3 l;void main(){l=position;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w,l;uniform float t,ok;void main(){if(abs(l.y)>.499)discard;float s=step(.5,fract((w.x+w.z)*.55-w.y*.6-t*.25));vec3 c=mix(vec3(1.,.72,.05),vec3(.06),s);c=mix(c,mix(vec3(.25,.8,.45),vec3(.9),s),ok);gl_FragColor=vec4(c,.88);
#include <colorspace_fragment>
}`}));Tt.renderOrder=3,n.add(Tt);let Ct=new ge(new ua(.42,.6,28),new $e({color:"#ffd23c",transparent:!0,opacity:.95,depthTest:!1,side:sn}));Ct.renderOrder=9,Ct.visible=!1,n.add(Ct);let vt=new Hn(new zr(.13,8,6),new $e({color:"#ffe9a0",transparent:!0,opacity:.9,depthTest:!1}),20);vt.count=0,vt.frustumCulled=!1,vt.renderOrder=8,n.add(vt);let Vt=new Lr;[[-1.1,0],[-1.1,5],[-2.4,5],[0,8],[2.4,5],[1.1,5],[1.1,0]].forEach(([B,V],b)=>b?Vt.lineTo(B,V):Vt.moveTo(B,V));let Pt=new ge(new fa(Vt).rotateX(-Math.PI/2),new $e({color:"#ffcf3a",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Pt.position.y=.04,Pt.renderOrder=2,Pt.visible=!1,n.add(Pt);let te=document.createElement("canvas");te.width=1024,te.height=1024;let D=te.getContext("2d"),yt=new na(te);yt.colorSpace=De,yt.anisotropy=4;let K={},tt='"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif',ut=(B,V,b,T,L,O,N,it,at,bt)=>{K[B]=[V/1024,1-(b+L)/1024,T/1024,L/1024],D.fillStyle=O,D.fillRect(V,b,T,L),bt&&(D.fillStyle=bt,D.fillRect(V,b+L*.86,T,L*.14),D.fillRect(V,b,T,L*.06)),D.fillStyle=N,D.textAlign="center",D.textBaseline="middle";let St=L*(at?.46:.6);D.font=`900 ${St}px ${tt}`;let At=D.measureText(it).width;At>T*.86&&(St*=T*.86/At,D.font=`900 ${St}px ${tt}`),D.fillText(it,V+T/2,b+L*(at?.4:.5)),at&&(D.font=`700 ${L*.17}px ${tt}`,D.fillText(at,V+T/2,b+L*.74));for(let Nt=0;Nt<26;Nt++)D.globalAlpha=.05+.08*F(),D.fillStyle="#4a3522",D.fillRect(V+F()*T,b,1+F()*7,L*(.2+F()*.8));D.globalAlpha=1},mt=$.signs;ut("hotel",0,0,1024,248,"#b8432f","#fff3d6",mt.hotel),mt.shops.forEach((B,V)=>ut("shop"+V,V%2*512,256+(V>>1)*80,512,72,["#f2ead2","#2f6b66","#c8963a","#7a3a2e","#e9e4d2","#38507a"][V],["#a83a28","#fff6dc","#3a2412","#ffe9b8","#2f5a3a","#fff"][V],B)),mt.bills.forEach((B,V)=>ut("bill"+(V+1),V*341,512,336,256,["#1f5f6b","#f0b93a","#c8402e"][V],["#fff4d8","#5a2410","#fff4d8"][V],B[0],B[1],["#f0b93a","#c8402e","#fff4d8"][V])),ut("chim",0,776,160,240,"#efe6d2","#a83a28",mt.bath),ut("ban",170,776,600,110,"#f4c531","#1c1c1c",mt.banner,null,"#1c1c1c"),ut("silo",170,896,420,110,"#d8cfb8","#41618a",mt.silo),yt.needsUpdate=!0;let Wt=60,de=new Ri(1,1),we=new dn(new Float32Array(Wt*4),4);de.setAttribute("iU",we);let Zt=new pn({map:yt,roughness:.7,envMapIntensity:.4,polygonOffset:!0,polygonOffsetFactor:-1});Zt.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iU;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=iU.xy+uv*iU.zw;`)};let pe=new Hn(de,Zt,Wt);pe.count=0,pe.frustumCulled=!1,pe.receiveShadow=!0,n.add(pe);let ee=[],an=gn(0,0,0),kn=(B,V,b,T,L,O,N,it=0)=>ee.push({p:B,pid:B.id,born:B.born,id:V,x:b,y:T,z:L,w:O,h:N,q:new ve().setFromAxisAngle(Od,it)}),Yn=B=>{ee=[];let V=0;for(let b of B){let T=b.data;b.kind==="sign"&&T.sign==="hotel"?kn(b,"hotel",0,0,.15,5.9,1.36):b.kind==="sign"&&T.sign==="shop"?(kn(b,"shop3",0,0,.125,2.2,.66),kn(b,"shop3",0,0,-.125,2.2,.66,Math.PI)):b.kind==="bill"?kn(b,"bill"+T.bill,0,0,.13,3.1,2.2):b.kind==="shop"&&V<30?(kn(b,"shop"+Math.floor(T.s*53)%6,0,1.07*b.hy/1.28,.225,2.5,.3),V++):b.kind==="ring"&&T.row===13&&T.k%2===0?kn(b,"chim",.19,0,0,.8,1.1,Math.PI/2):b.kind==="shell"&&b.data.a===2&&b.data.b===3&&b.data.s>.55&&kn(b,"silo",.12,0,0,1.9,.9,Math.PI/2)}},nr=(B,V)=>{let b=0;for(let T of ee){let L=V?V(T):T.born===T.p.born?T.p:null;!L||!L.on||b>=Wt||(x.poseOf(L,B,Rt,Dt),an.set(T.x,T.y,T.z).applyQuaternion(Dt),Rt.add(an),Dt.multiply(T.q),Js.compose(Rt,Dt,Bt.set(T.w,T.h,1)).toArray(pe.instanceMatrix.array,b*16),we.array.set(K[T.id],b*4),b++)}(pe.count||b)&&(pe.count=b,pe.visible=b>0,pe.instanceMatrix.needsUpdate=we.needsUpdate=!0)},Jr=B=>{h.value+=B;for(let V=0;V<z;V++){let b=X[V];if(b.l<=0){Z[V]&&(Z[V]=0);continue}if(b.l-=B,b.y-=b.g*B,b.g<3){let L=1-1.8*B;b.x*=L,b.y*=L,b.z*=L}H[V*3]+=b.x*B,H[V*3+1]+=b.y*B,H[V*3+2]+=b.z*B,b.g>3&&H[V*3+1]<Yt(H[V*3],H[V*3+2])+.02&&(b.l=0);let T=Math.max(0,b.l/b.m);Z[V]=b.l>0?b.s+(1-T)*b.k:0,q[V*4+3]=b.a*Math.min(1,T*2)}Q.attributes.position.needsUpdate=Q.attributes.col.needsUpdate=Q.attributes.size.needsUpdate=!0;for(let V of S){if(V.l<=0)continue;V.l-=B;let b=Math.exp(-1.35*B);V.vx*=b,V.vz*=b,V.vy=V.vy*b+.12*B,V.x+=(V.vx+.35)*B,V.y+=V.vy*B,V.z+=V.vz*B}for(let V of Ft)V.on&&Kt(V,B,.06);for(let V of st)Kt(V,B,.15)},$r=B=>{let V=0;for(let b of S)b.zz=b.l>0?(b.x-B.position.x)**2+(b.y-B.position.y)**2+(b.z-B.position.z)**2:-1;w.sort((b,T)=>S[T].zz-S[b].zz);for(let b of w){let T=S[b];if(T.zz<0)break;let L=1-T.l/T.m,O=T.s+T.g*(1-Math.exp(-2.6*L)),N=V*4;y.array[N]=T.x,y.array[N+1]=T.y,y.array[N+2]=T.z,y.array[N+3]=O,_.array[N]=L*T.m,_.array[N+1]=T.r,_.array[N+2]=T.a*Math.min(1,L*14)*(1-L)**1.25,_.array[N+3]=T.w,V++}p.instanceCount=V,R.visible=V>0,V&&(y.needsUpdate=_.needsUpdate=!0)},rs=new Hs(r),os=new ge(new la(380,24).rotateX(-Math.PI/2),new $e({color:"#777"}));os.position.y=-2;let pi=null,jn=30,Oi=[],en={scene:n,sky:c,sun:o,hemi:a,mods:x,kit:kt,crane:Jt,boom:Ut,ball:C,winch:A,claw:G,saw:k,cannon:j,charge:W,ropes:lt,rope:nt,line:Tt,mark:Ct,dots:vt,arrow:Pt,flashL:ht,flash(B,V,b){ht.position.set(B,V+1,b)},sea:u,puff:xt,cloud:M,bit:Mt,falls:st,bits:Ft,tick:Jr,pm:Y,guards:Oi,env:null,rnd:F,low:t,preload:B=>s(kd[B]).catch(()=>{}),get floor(){return Yt},light(B){let V=Fd[B],b=c.material.uniforms;b.top.value.set(V.top),b.hor.value.set(V.hor),b.cc.value.set(V.cl),b.sd.value.set(...V.d).normalize(),b.sc.value.set(V.sc),o.color.set(V.sc),o.intensity=V.si,a.color.set(V.hs),a.groundColor.set(V.hg),a.intensity=V.hi,n.fog.color.set(V.hor),n.fog.near=V.fog[0],n.fog.far=V.fog[1],v.uniforms.sd.value.copy(b.sd.value),v.uniforms.col.value.set(V.dust),v.uniforms.lit.value.set(V.sc).lerp(Ni("#fff"),.45).multiplyScalar(1.5),v.uniforms.dark.value.set(V.hs).multiplyScalar(.5),x.u.dustC.value.set(V.dust),os.material.color.set(V.hg);let T=new Ar,L=c.parent;T.add(c,os);let O=pi;pi=rs.fromScene(T,.02,.1,800),L.add(c),n.environment=pi.texture,n.environmentIntensity=.5,O?.dispose()},frame(B){jn=Math.max(17,B.cam[2]*.62);let V=Fd[B.env],b=Math.hypot(...V.d);o.target.position.set(B.env===2?4:0,0,0),o.position.set(o.target.position.x+V.d[0]/b*60,V.d[1]/b*60,V.d[2]/b*60),Object.assign(o.shadow.camera,{left:-jn,right:jn,top:jn,bottom:-jn*.8}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=jn*.0022},async stage(B){let V=B.job,b=kd[V.env],T=await s(b);if(en.env!==T){en.env&&(n.remove(en.env),en.env.traverse(O=>{O.isMesh&&O.geometry.dispose()}),i.delete(en.envId)),T.traverse(O=>{if(O.isMesh){O.material=l;let N=/far/.test(O.name);O.castShadow=!N,O.receiveShadow=!0}}),n.add(T),T.updateMatrixWorld(!0);let L=[];T.traverse(O=>{O.isMesh&&L.push(O)});for(let O of L)hv(O,O.castShadow)[0]!==O&&(O.removeFromParent(),O.geometry.dispose());en.env=T,en.envId=b,en.light(V.env)}u.visible=V.env===2,en.reset(B)},reset(B){let V=B.job;Yt=B.W.floor||(()=>0),x.stage(B),Yn(B.pieces),en.frame(V);for(let L of Oi)n.remove(L.o);Oi.length=0;for(let L of B.guards){let O=kt["g_"+L.id].clone(),N=new Ze;N.add(O),N.position.set(L.x,0,L.z),N.rotation.y=L.a,n.add(N),Oi.push({g:L,o:N,fall:0})}en.clear();let b=0,T=0;for(let L of B.pieces)L.tag!=="keep"&&(b=Math.max(b,Math.abs(L.x)+L.hx),T=Math.max(T,Math.abs(L.z)+L.hz));if(Tt.scale.set(b*2+2.4,.24,T*2+2.4),Tt.position.set(0,V.line,0),V.keep&&(Tt.scale.x=b+1,Tt.position.x=-b/2-.4),Pt.visible=!!V.arrow,V.arrow){Pt.rotation.y=Math.atan2(-V.arrow[1],V.arrow[0])-Math.PI/2;let L=Math.hypot(...V.arrow);Pt.position.set(V.arrow[0]/L*4.2,.05,V.arrow[1]/L*4.2)}for(let L of lt)L.visible=!1;for(let L of[Jt,Ut,C,A,G,k,j])L.visible=!1;W.count=0,vt.count=0,Ct.visible=!1,Tt.material.uniforms.ok.value=0,ht.intensity=0,r.shadowMap.needsUpdate=!0},draw(B,V,b,T,L){x.draw(B,b,T),U(),nr(B,L),$r(V)},clear(){for(let B of S)B.l=0;for(let B of Ft)B.on=!1;for(let B of X)B.l=0;st.length=0},drop(B){B.data.prop&&(st.push({mod:B.data.prop,x:B.x,y:B.y+.4,z:B.z,vx:(F()-.5)*4,vy:1,vz:(F()-.5)*4,ax:0,ay:B.data.pa,wx:(F()-.5)*3,wy:(F()-.5)*2,k:B.data.s,rest:!1}),B.data.prop=null)}};return en}var Ui=Math.PI*2,Gn=Math.cos,Wn=Math.sin,qe=r=>[0,Wn(r/2),0,Gn(r/2)],Wr=r=>[0,0,Wn(r/2),Gn(r/2)];var dv={col:{cap:52,mat:"con"},slab:{cap:24,mat:"con"},win:{cap:10,mat:"brick",den:.9},winac:{cap:10,mat:"brick",den:.95},bal:{cap:11,mat:"brick",den:1},wall:{cap:12,mat:"brick",den:1.1},shop:{cap:9,mat:"brick",den:.8},para:{cap:9,mat:"brick",den:1.2},tank:{cap:9,mat:"tin",m:1.6},hut:{cap:12,mat:"brick",m:4},fence:{cap:90,mat:"brick"},shedw:{cap:60,mat:"brick",den:1.2},shedd:{cap:60,mat:"brick",den:1},ring:{cap:24,mat:"brick"},bwin:{cap:12,mat:"brick",den:1},tin:{cap:4,mat:"tin",den:.25},post:{cap:26,mat:"steel",den:.9},wood:{cap:6,mat:"wood"},truss:{cap:15,mat:"steel",den:.35},brace:{cap:9,mat:"steel",den:.5},shell:{cap:15,mat:"tin",den:1.1},cone:{cap:22,mat:"tin",den:.2},water:{cap:17,mat:"steel"},grain:{cap:26,mat:"steel"},rim:{cap:60,mat:"steel",den:.55},spoke:{cap:50,mat:"steel",den:.4},hub:{cap:90,mat:"steel",den:1},cabin:{cap:30,mat:"tin",m:.5},leg:{cap:34,mat:"steel",den:.7},bent:{cap:13,mat:"wood",den:.5},track:{cap:14,mat:"steel",den:.5},train:{cap:14,mat:"tin",m:.9},pier:{cap:95,mat:"con"},cap:{cap:60,mat:"con"},deck:{cap:44,mat:"con",den:1.7},sign:{cap:8,mat:"tin",den:.25},lat:{cap:22,mat:"steel",den:.16},bill:{cap:9,mat:"tin",den:.2},stone:{cap:17,mat:"stone",den:1.1},clock:{cap:14,mat:"tin",m:.8},arch:{cap:14,mat:"brick",den:.9}},eu=class{constructor(t){this.W=t,this.L=[],this.seed=7}r(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}p(t,e,n,i,s,o,a,l={}){let c=dv[t],h=l.g??.006,u=this.W.add({x:e,y:n,z:i,hx:s-h,hy:o-h,hz:a-h,q:l.q,kind:t,mat:l.mat||c.mat,cap:l.cap||c.cap,den:l.den||c.den,m:l.m||c.m,hard:l.hard,crush:l.crush,tag:l.tag,data:{a:l.a??0,b:l.b??0,s:this.r(),...l.d||{}}});if(!u)throw new Error("piece "+t);return u.sx=1,l.air&&(u.noGround=!0),this.L.push(u),u}block(t){let{nx:e,nz:n,fl:i}=t,s=t.x||0,o=t.z||0,a=t.y||0,l=d=>s+(d-e/2)*3.2,c=d=>o+(d-n/2)*3.2,h=t.wall||(()=>"win"),u=t.d||{};for(let d=0;d<i;d++){let g=a+d*2.8,x=(2.8-.24)/2,m=(y,_)=>!(t.hole&&t.hole(y,_,d));for(let y=0;y<=e;y++)for(let _=0;_<=n;_++)(m(y,_)||m(y-1,_)||m(y,_-1)||m(y-1,_-1))&&this.p("col",l(y),g+x,c(_),.44/2,x,.44/2,{a:t.ca??1,tag:t.tag,cap:t.ccap,d:u});for(let y=0;y<e;y++)for(let _=0;_<n;_++)m(y,_)&&this.p("slab",l(y)+3.2/2,g+2.8-.24/2,c(_)+3.2/2,3.2/2,.24/2,3.2/2,{a:t.a,b:(d*3+y+_*5)%6,tag:t.tag,d:{...u,top:d===i-1?1:0}});let p=(3.2-.44)/2;for(let y=0;y<e;y++){let _=h(d,y,0,e),v=h(d,y,2,e);_&&this.p(_,l(y)+3.2/2,g+x,c(n)+.02,p,x,.1,{a:t.a,b:(d*2+y)%6,tag:t.tag,d:u}),v&&this.p(v,l(y)+3.2/2,g+x,c(0)-.02,p,x,.1,{a:t.a,b:(d+y*2)%6,q:qe(Math.PI),tag:t.tag,d:u})}for(let y=0;y<n;y++){let _=h(d,y,1,n),v=h(d,y,3,n);_&&this.p(_,l(e)+.02,g+x,c(y)+3.2/2,p,x,.1,{a:t.a,b:(d+y)%6,q:qe(Math.PI/2),tag:t.tag,d:u}),v&&this.p(v,l(0)-.02,g+x,c(y)+3.2/2,p,x,.1,{a:t.a,b:(d*2+y+1)%6,q:qe(-Math.PI/2),tag:t.tag,d:u})}}let f=a+i*2.8;if(t.para!==!1){for(let d=0;d<e;d++)for(let[g,x]of[[c(n)-.1,0],[c(0)+.1,Math.PI]])this.p("para",l(d)+3.2/2,f+.45,g,3.2/2,.45,.1,{a:t.a,q:qe(x),tag:t.tag,d:u});for(let d=0;d<n;d++)for(let[g,x]of[[l(e)-.1,Math.PI/2],[l(0)+.1,-Math.PI/2]])this.p("para",g,f+.45,c(d)+3.2/2,3.2/2-.2,.45,.1,{a:t.a,q:qe(x),tag:t.tag,d:u})}return f}join(t){this.W.auto(this.L,.07,t)}},es=(r,t)=>{let e=n=>n==="win"||n==="winac"||n==="bal"||n==="wall"||n==="shop"||n==="para"||n==="bwin"||n==="stone"||n==="arch";return t?e(r.kind)&&e(t.kind)?{s:.25,k:.12}:e(r.kind)||e(t.kind)?{s:.34,k:.12}:{s:1}:{s:1}},pv={shed(r){let t=Math.PI;for(let e=0;e<3;e++)r.p("fence",-6.9+e*2.7,1.6,1.6,1.34,1.6,.15,{a:0,b:e});for(let e=0;e<2;e++)r.p(e?"shedw":"shedd",2.35+e*1.9,1.24,1.6,.94,1.24,.11,{a:1}),r.p("shedw",2.35+e*1.9,1.24,-1.7,.94,1.24,.11,{a:1,q:qe(t)});for(let e=0;e<2;e++)for(let n of[1.52,5.13])r.p("shedw",n,1.24,-.87+e*1.65,.8,1.24,.11,{a:1,q:qe(n<3?-t/2:t/2)});for(let e=0;e<2;e++)r.p("wood",2.4+e*1.9,2.58,-.05,.95,.09,1.95,{}),r.p("tin",2.4+e*1.9,2.75,-.05,1,.06,2.2,{a:0});r.p("tank",4.4,3.31,-.4,.62,.5,.62,{a:1}),r.join((e,n)=>n?e.kind==="fence"&&n.kind==="fence"?{s:30}:e.kind==="fence"||n.kind==="fence"?null:e.kind==="tin"||n.kind==="tin"||e.kind==="tank"||n.kind==="tank"?{s:.7}:e.kind==="wood"||n.kind==="wood"?{s:2.4}:{s:.3}:{s:e.kind==="fence"?.5:.35})},chimney(r){for(let i=0;i<17;i++)for(let s=0;s<8;s++){let o=(s+.5*(i%2))*Ui/8,a=1.5-.032*i,l=a*Math.tan(Math.PI/8);r.p("ring",Gn(o)*(a-.17),1.15/2+i*1.15,Wn(o)*(a-.17),.17,1.15/2,l*.95,{q:qe(-o),a:i===16?2:i%7===6?1:0,d:{row:i,k:s}})}for(let i=0;i<3;i++)for(let s=0;s<2;s++)r.p(s===0&&i===1?"arch":"wall",-6.4+i*1*1.6,1.28*(s*2+1)/2+0,-3.2,.8,.64,.1,{a:3,q:qe(Math.PI)});r.join((i,s)=>({s:i.kind==="ring"?1.25:.7}))},tower(r){for(let o=0;o<3;o++){let a=2.3-.22*o,l=2.3-.22*(o+1);for(let u of[-1,1])for(let f of[-1,1])r.p("post",u*(a+l)/2,o*2.3+2.3/2-.05,f*(a+l)/2,.16,2.3/2-.05,.16,{a:0,g:0});let c=(o+1)*2.3-.12,h=l+.16;for(let u of[-1,1])r.p("brace",0,c,u*l,h,.1,.12,{a:0}),r.p("brace",u*l,c,0,.12,.1,l-.13,{a:0})}let n=3*2.3;r.p("water",0,n+.12,0,1.95,.14,1.95,{m:9,d:{water:1}});let i=8,s=1.95;for(let o=0;o<2;o++)for(let a=0;a<i;a++){let l=(a+.5)*Ui/i;r.p("shell",Gn(l)*(s-.06),n+.27+.8+o*1.6,Wn(l)*(s-.06),.07,.8,s*Math.tan(Math.PI/i)*.96,{q:qe(-l),a:1,b:o})}r.p("cone",0,n+.27+3.2+.42,0,2,.4,2,{a:1}),r.join((o,a)=>({s:a?o.kind==="brace"||a.kind==="brace"?.7:1.1:1}))},factory(r){for(let s=0;s<5;s++){let o=(s-2)*3.6;for(let a of[-1,1])r.p("post",o,4.6/2,a*5.2,.17,4.6/2,.17,{a:1,cap:44});r.p("truss",o,4.6+.42,-5.2*.52,.12,.42,5.2*.5,{a:1}),r.p("truss",o,4.6+.42,5.2*.52,.12,.42,5.2*.5,{a:1,q:void 0,d:{flip:1}})}for(let s=0;s<4;s++){let o=(s-1.5)*3.6;for(let a=0;a<4;a++)r.p("tin",o,4.6+.84+.06,(a-1.5)*2.75,3.6/2,.055,1.37,{a:1,b:a});for(let a of[-1,1])for(let l=0;l<2;l++)r.p(l===1?"bwin":(s===1&&a>0?null:"wall")||"arch",o,1.12+l*2.24,a*5.2,3.6/2-.18,1.11,.11,{a:3,cap:32,q:a<0?qe(Math.PI):void 0})}for(let s of[-1,1])for(let o=0;o<4;o++)for(let a=0;a<2;a++)r.p(a===1&&o%3!==0?"bwin":"wall",s*(4/2*3.6+.02),1.12+a*2.24,(o-1.5)*2.52,1.24,1.11,.1,{a:3,cap:32,q:qe(s*Math.PI/2)});for(let s of[1,3])r.p("tank",(s-1.5)*3.6-1.8,4.6+1.5,0,.6,.55,.6,{a:2});r.join((s,o)=>o?/wall|bwin|arch/.test(s.kind+o.kind)?{s:.35,k:.15}:/tin/.test(s.kind+o.kind)?{s:.8}:{s:1.1}:{s:1})},silo(r){for(let[t,e,n,i]of[[-3.1,0,6,0],[3.1,0,4,1]]){for(let a=0;a<8;a++){let l=a*Ui/8;r.p("col",t+Gn(l)*(2.5-.3),1.2,Wn(l)*(2.5-.3)+e,.2,1.2,.2,{a:1,q:qe(-l),cap:34,d:{leg:1}})}r.p("grain",t,2.4+.17,e,2.5*.8,.16,2.5*.8,{m:16+n*2,cap:40,d:{grain:1}});for(let a=0;a<8;a++){let l=a*Ui/8;r.p("deck",t+Gn(l)*2.5*.83,2.57,e+Wn(l)*2.5*.83,.42,.16,2.5*.36,{q:qe(-l),den:1.6,cap:30,a:1})}for(let a=0;a<n;a++)for(let l=0;l<8;l++){let c=(l+.5*(a%2))*Ui/8;r.p("shell",t+Gn(c)*(2.5-.08),2.75+.72+a*1.44,e+Wn(c)*(2.5-.08),.09,.72,2.5*Math.tan(Math.PI/8)*.96,{q:qe(-c),a:2,b:a,den:1.8,d:{stripe:a===n-1?1:0}})}r.p("cone",t,2.75+n*1.44+.5,e,2.55,.5,2.55,{a:2})}r.p("truss",0,10.2-1.6,0,.8,.22,.35,{a:1,air:1}),r.join((t,e)=>({s:1}))},wheel(r){let i=r.p("hub",0,9.4,0,.55,.55,.95,{a:0,cap:200,crush:1e9}),s=[i];for(let u=0;u<16;u++){let f=(u+.5)*Ui/16;s.push(r.p("rim",Gn(f)*7.6,9.4+Wn(f)*7.6,0,.22,7.6*Math.tan(Math.PI/16)*.985,.62,{q:Wr(f),a:u%2,cap:150,crush:1e9}))}for(let u=0;u<8;u++){let f=u*Ui/8,d=(7.6-.55-.25)/2;s.push(r.p("spoke",Gn(f)*(.6+d),9.4+Wn(f)*(.6+d),0,d-.05,.12,.4,{q:Wr(f),a:0,cap:130,crush:1e9}))}let o=[];for(let u=0;u<8;u++){let f=u*Ui/8;o.push(r.p("cabin",Gn(f)*(7.6-1.05),9.4+Wn(f)*(7.6-1.05)-.15,(u%2?1:-1)*1.02,.6,.62,.38,{a:u,cap:18}))}for(let u of[-1,1])for(let f of[-1,1]){let d=u*1.75;for(let g=0;g<2;g++){let x=g/2,m=(g+1)/2,p=f*4.4*(1-x)+f*.42*x,y=f*4.4*(1-m)+f*.42*m,_=x*(9.4-.3),v=m*(9.4-.3),R=Math.atan2(-(y-p),v-_),S=Math.hypot(y-p,v-_)/2;r.p("leg",(p+y)/2,(_+v)/2,d,.24,S-.06,.2,{q:Wr(R),a:1,d:{leg:1}})}}let a=[];for(let u of[-1,1])a.push(r.p("hub",0,9.4,u*1.66,.62,.42,.62,{a:1,cap:40,d:{axle:1}}));let l=r.W,c=(u,f,d,g={})=>l.join(u,f,{s:d,...g});for(let u=0;u<16;u++)c(s[1+u],s[1+(u+1)%16],14,{mat:"steel"});for(let u=0;u<8;u++){let f=s[17+u];c(i,f,14,{mat:"steel"}),c(f,s[1+(u*2+16-1)%16],14,{mat:"steel"}),c(f,s[1+u*2%16],14,{mat:"steel"}),c(o[u],f,.9)}let h=r.L.filter(u=>u.kind==="leg");for(let u=0;u<h.length;u+=2)c(h[u],null,1.3),c(h[u],h[u+1],1.6,{mat:"steel"}),c(h[u+1],a[u<4?0:1],1.2,{mat:"steel"});c(i,a[0],1,{mat:"steel",tag:"axle"}),c(i,a[1],1,{mat:"steel",tag:"axle"})},coaster(r){let t=[2.4,4.2,6.6,8.8,10.2,9,6.4,4.4,5.4,4.6,2.8],e=t.length,n=2.5,i=s=>(s-(e-1)/2)*n;for(let s=0;s<e;s++){let o=t[s],a=Math.max(1,Math.round(o/3)),l=o/a;for(let c=0;c<a;c++)for(let h of[-1,1])r.p("bent",i(s),c*l+l/2-.06,h*1.35,.13,l/2-.07,.13,{a:0,d:{h:o}});for(let c=0;c<a;c++)r.p("brace",i(s),(c+1)*l-.13,0,.14,.13,1.62,{a:1,mat:"wood",den:.6})}for(let s=0;s<e-1;s++){let o=Math.atan2(t[s+1]-t[s],n),a=Math.hypot(n,t[s+1]-t[s])/2;r.p("track",(i(s)+i(s+1))/2,(t[s]+t[s+1])/2+.16,0,a*.99,.12,.95,{q:Wr(o),a:2})}for(let s=0;s<2;s++)r.p("train",i(4)-1+s*1.7-.4,10.75-.12+(s?.16:-.28),0,.75,.42,.6,{a:3,q:Wr(s?-.02:.38)});r.W.auto(r.L,.24,(s,o)=>o?s.kind==="train"||o.kind==="train"?{s:.6}:s.kind==="track"&&o.kind==="track"?{s:.5}:{s:1.5}:{s:1.3})},hotel(r){r.block({nx:3,nz:2,fl:7,a:4,ca:1,wall:(e,n,i,s)=>e===0?i===0||n===0?"shop":"wall":i===0||i===2?"bal":e%3===1?"winac":"win",d:{hotel:1}}),r.p("sign",0,7*2.8+.9+.02+.75,3,3.1,.75,.12,{a:1,d:{sign:"hotel"}}),r.p("hut",-1.6,7*2.8+1,-.9,1.2,1,1.2,{a:4}),r.join(es)},apart(r){r.block({nx:4,nz:2,fl:5,a:2,ca:1,wall:(e,n,i,s)=>i===0?e===0&&n===1?"arch":(n+e)%3===0?"winac":"bal":i===2?(n+e)%2?"win":"winac":"wall"}),r.p("tank",-3.2,5*2.8+.62,0,.8,.6,.8,{a:1}),r.p("tank",3.2,5*2.8+.62,0,.8,.6,.8,{a:2}),r.p("hut",0,5*2.8+1,0,1.2,1,1.2,{a:2}),r.join(es)},overpass(r){for(let i=0;i<6;i++){let s=(i-2.5)*5.4;if(r.p("pier",s,5.6/2,0,.55,5.6/2,.62,{a:1,d:{leg:1}}),r.p("cap",s,5.6+.35,0,.62,.35,3.1,{a:1}),i<5)for(let o=0;o<2;o++)for(let a of[-1,1])r.p("deck",s+5.4*(.25+o*.5),5.6+.7+.28,a*1.6,5.4/4,.28,1.58,{a:1,b:a>0?1:2});i%2&&r.p("sign",s,5.6+1.26+1.7,-2.8,.09,1.7,.09,{a:0,m:.2,d:{lamp:1}})}r.join((i,s)=>s?i.kind==="deck"&&s.kind==="deck"?{s:.8}:i.kind==="sign"||s.kind==="sign"?{s:1.2}:{s:.9}:{s:1.6})},twin(r){r.block({nx:2,nz:2,fl:4,x:-3.2,a:0,ca:1,wall:(e,n,i)=>i===1?null:e===0?i===0?"shop":"wall":i===0&&n?"winac":"win"}),r.p("tank",-3.2,4*2.8+.62,0,.8,.6,.8,{a:1}),r.p("sign",-3.2-1.6,2.2+.9,3.4,1.2,.38,.09,{a:2,d:{sign:"shop"},air:1});let t=r.L.length;r.block({nx:2,nz:2,fl:3,x:3.2+.5,a:5,ca:1,tag:"keep",wall:(e,n,i)=>e===0?i===0?"shop":"wall":i===3?"wall":"win",d:{keep:1}});for(let e=0;e<3;e++)for(let n of[-3.2,3.2])r.p("brace",.25+0,e*2.8+2.8-.4,n+(n>0?-.08:n<0?.08:0),.034,.12,.12,{a:0,d:{tie:1},m:.12});r.join((e,n)=>n?e.tag==="keep"!=(n.tag==="keep")&&e.kind!=="brace"&&n.kind!=="brace"?null:e.kind==="brace"||n.kind==="brace"?{s:1.6,mat:"steel"}:e.tag==="keep"?{...es(e,n),s:es(e,n).s*1.6}:es(e,n):{s:1})},store(r){r.block({nx:4,nz:3,fl:4,a:6,ca:1,wall:(s,o,a)=>s===0?a===0?"shop":"stone":a===0?s===1&&(o===1||o===2)?"win":"stone":o%2?"win":"stone",d:{store:1}});let e=4*2.8;r.p("clock",0,e+.9+.78,4.72,.85,.78,.16,{a:0});let n=1.55,i=2.6;for(let s=0;s<4;s++){for(let o of[-1,1])for(let a of[-1,1])r.p("lat",o*n,e+s*i+i/2-.09,a*n,.2,i/2-.09,.2,{a:1});for(let o of[-1,1])r.p("brace",0,e+(s+1)*i-.09,o*n,n+.2,.09,.12,{a:1}),r.p("brace",o*n,e+(s+1)*i-.09,0,.12,.09,n-.13,{a:1});if(s)for(let[o,a,l]of[[0,n+.32,0],[0,-n-.32,Math.PI],[n+.32,0,Math.PI/2],[-n-.32,0,-Math.PI/2]])r.p("bill",o,e+s*i+i/2,a,n+.1,i/2-.1,.1,{a:s,q:qe(l),d:{bill:s}})}r.p("cone",0,e+4*i+.5,0,1.2,.5,1.2,{a:3}),r.join(es)}};var Hd={jars:{hp:9,box:[[0,.7,0,1.3,.7,.9]]},house:{hp:30,box:[[0,1.5,0,3,1.5,2.2],[0,3.4,0,2.6,.5,1.3]]},pole:{hp:12,box:[[0,3.4,0,.2,3.4,.2]]},tree:{hp:16,box:[[0,1.7,0,.45,1.7,.45],[0,5.2,0,2,1.9,2]]},busstop:{hp:12,box:[[0,1.3,0,1.7,1.3,.7]]},cat:{hp:5,box:[[0,.55,0,.75,.55,.6]]},pipe:{hp:14,box:[[0,.6,0,4.5,.6,.6]]},booth:{hp:14,box:[[0,1.4,0,1.2,1.4,1.2]]},statue:{hp:10,box:[[0,1.3,0,.6,1.3,.6]]},van:{hp:12,box:[[0,1,0,2.3,1,1]]}},qn=[{id:"shed",k:.06,env:0,line:2.9,tools:{ball:6},par:3,cam:[.5,.3,19,0,1.6],por:[.6,.55,25,-.6,.9],guards:[["jars",9.4,2.6,.2],["cat",-.8,-4.6,.4]],crane:[-8,12],pay:80,item:"clock",teach:"ball"},{id:"chimney",k:.6,env:0,line:4,tools:{ball:3,cut:6},par:4,cam:[.75,.24,36,0,8],guards:[["house",-7.6,3.4,1],["pole",2.5,-6.2,0]],crane:[-9,14],pay:130,item:"key",teach:"cut",arrow:[1,.35],lay:1},{id:"tower",env:0,line:3.6,tools:{ball:2,cut:4},par:2,cam:[.5,.26,27,0,5],guards:[["tree",-7.2,-2.4,0],["jars",1.5,-7.2,0]],crane:[-10,12],pay:170,item:"cup",teach:"load"},{id:"factory",k:.2,env:1,line:4.95,tools:{ball:4,cut:4},par:5,cam:[.62,.36,33,0,2.6],guards:[["pipe",0,9.6,0],["tree",13.2,1.5,0]],crane:[-13,13],pay:230,item:"lunch",teach:"dust"},{id:"silo",k:.13,env:1,line:6,tools:{ball:1,boom:7},par:5,cam:[.5,.24,34,0,5.6],guards:[["van",10.5,3.6,.4],["pole",-9.2,-2.5,0]],crane:[-13,12],pay:290,item:"scale",teach:"boom"},{id:"wheel",env:2,line:9.8,tools:{ball:2,cut:3,wire:1},par:4,cam:[.35,.2,40,0,7.6],guards:[["booth",-8.5,3.4,.3],["cat",4.2,7,0]],crane:[-14,13],pay:360,item:"ticket",teach:"wire",arrow:[1,0],roll:1},{id:"coaster",k:.24,env:2,line:5.3,tools:{ball:3,boom:4,wire:1},par:5,cam:[.55,.26,42,0,4.5],por:[.8,.28,60,1.6,4],guards:[["booth",8.5,5.2,-.2],["statue",-8,-5.2,0]],crane:[-16,13],pay:430,item:"photo"},{id:"hotel",env:2,line:7.5,tools:{boom:7,wire:1},par:4,cam:[.6,.24,46,0,9],guards:[["booth",-9,2,.4],["tree",9.6,-3,0]],crane:[-15,14],pay:520,item:"bell",teach:"delay",ring:10.5},{id:"apart",env:3,line:6.2,tools:{ball:2,boom:6,cut:3},par:5,cam:[.62,.26,42,0,6.6],guards:[["busstop",2,8.4,0],["tree",-10,1,0]],crane:[-15,13],pay:600,item:"mailbox"},{id:"overpass",k:.5,env:3,line:4.2,tools:{boom:8,cut:2},par:6,cam:[.5,.3,42,0,3.4],por:[1.08,.3,54,0,3],guards:[["busstop",-5,8.4,0],["pole",8,-7.5,0]],crane:[-18,12],pay:680,item:"plate",order:1},{id:"twin",sf:2,env:3,line:5.2,tools:{ball:3,cut:3,boom:3,claw:7},par:9,cam:[-.55,.28,38,-1,5],guards:[["busstop",9,8.8,0],["cat",-11,3,0]],crane:[16.5,2.5],pay:780,item:"sign",teach:"claw",keep:1},{id:"store",env:3,line:8,tools:{ball:2,boom:9,wire:1,cut:2},par:8,cam:[.6,.22,54,0,11],guards:[["statue",0,11.8,0],["busstop",-12,8,0],["tree",13,3,0]],crane:[-18,15],pay:1e3,item:"fuse",last:1}],Xn={ball1:90,blade:140,scan:180,water:240,net:300,boom:380,ball2:480,fuse:560,winch:640},Xe=qn.length,ns=()=>{let r=new Date;return r.getFullYear()*1e4+(r.getMonth()+1)*100+r.getDate()},Vd={...qn[8],env:0,guards:[["tree",-9.5,1.5,0],["house",12.6,-5,-.5]],crane:[-9.5,14],cam:[.62,.2,40,0,6.4],por:[.62,.2,58,0,5.6]};function Gd(r){let t=r>>>0||1,e=()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296),n=2+(e()*3|0),i=1+(e()*2|0)+(n<3?1:0),s=3+(e()*4|0)-(n>3?1:0),o=e()*7|0,a=e()*4|0,l=["win","winac","bal"],c=l[e()*3|0],h=l[e()*3|0],u=(n+1)*(i+1),f=[["tree",n*1.6+5.5,1,0],["cat",-n*1.6-4.5,2.5,.3],["busstop",.5,i*1.6+6,0]],d=Math.ceil(u*.55);return{id:"daily",env:a,line:Math.round(s*2.8*.42*10)/10,tools:{ball:2,boom:d+2,cut:2,wire:1},par:d+1,cam:[.6,.26,24+s*3.4,0,s*1.35],guards:[f[e()*3|0],f[0]].filter((g,x,m)=>m.findIndex(p=>p[0]===g[0])===x),crane:[-n*1.6-10,13],pay:420+s*40,seed:r,make(g){g.block({nx:n,nz:i,fl:s,a:o,ca:1,wall:(x,m,p)=>x===0?p===0?"shop":"wall":p%2===0?m%2?c:h:x%2?"win":"wall"}),g.p("tank",-3.2/2,s*2.8+.62,0,.7,.6,.7,{a:1+o%2}),g.join(es)}}}function Wd(r,t){let e=new eu(r);return(t.make||pv[t.id])(e,t),e.L}var Tn=.016666666666666666,re=Math.abs,Ye=Math.sqrt,fe=Math.min,Qt=Math.max,nu=class{constructor(t){this.id=t,this.on=!1,this.hx=this.hy=this.hz=1,this.x=this.y=this.z=0,this.qx=this.qy=this.qz=0,this.qw=1,this.R=new Float64Array(9),this.L=new Float64Array(9),this.lx=this.ly=this.lz=0,this.lqx=this.lqy=this.lqz=0,this.lqw=1,this.px=this.py=this.pz=0,this.pqx=this.pqy=this.pqz=0,this.pqw=1,this.x0=this.x1=this.y0=this.y1=this.z0=this.z1=0,this.body=null,this.m=1,this.joints=[],this.cap=40,this.crush=30,this.dmg=0,this.level=0,this.hard=!1,this.fixed=!1,this.kind=0,this.mat="con",this.small=!1,this.tag=null,this.load=0,this.fx=this.fy=this.fz=this.tx=this.ty=this.tz=0,this.mark=0,this.idx=0,this.ball=0,this.data=null,this.born=0,this.hit=0}},iu=class{constructor(){this.p=[],this.x=this.y=this.z=0,this.qx=this.qy=this.qz=0,this.qw=1,this.vx=this.vy=this.vz=this.wx=this.wy=this.wz=0,this.im=0,this.m=0,this.I=new Float64Array(9),this.L=new Float64Array(9),this.W=new Float64Array(9),this.fixed=!1,this.sleep=!1,this.still=0,this.R=new Float64Array([1,0,0,0,1,0,0,0,1]),this.age=0,this.dead=!1,this.touch=!1,this.drag=0,this.lx=this.ly=this.lz=0,this.awx=this.awy=this.awz=0,this.res=1,this.dirty=!0,this.bax=this.bay=this.baz=this.wax=this.way=this.waz=0}},su=class{constructor(){this.a=null,this.b=null,this.pa=null,this.pb=null,this.nx=0,this.ny=1,this.nz=0,this.ax=this.ay=this.az=this.bx=this.by=this.bz=0,this.d=0,this.jn=this.j1=this.j2=0,this.mn=this.m1=this.m2=0,this.bias=0,this.t1x=this.t1y=this.t1z=this.t2x=this.t2y=this.t2z=0,this.cap=1e9,this.mu=.6,this.m=null,this.an=new Float64Array(9),this.bn=new Float64Array(9)}},ru=class{constructor(){this.pa=null,this.pb=null,this.n=0,this.c=[null,null,null,null],this.stamp=0,this.key=0}};function qd(r,t){let e=r.qx,n=r.qy,i=r.qz,s=r.qw;t[0]=1-2*(n*n+i*i),t[1]=2*(e*n-s*i),t[2]=2*(e*i+s*n),t[3]=2*(e*n+s*i),t[4]=1-2*(e*e+i*i),t[5]=2*(n*i-s*e),t[6]=2*(e*i-s*n),t[7]=2*(n*i+s*e),t[8]=1-2*(e*e+n*n)}function mv(r,t){let e=r[4]*r[8]-r[5]*r[7],n=r[5]*r[6]-r[3]*r[8],i=r[3]*r[7]-r[4]*r[6],s=1/(r[0]*e+r[1]*n+r[2]*i);t[0]=e*s,t[1]=(r[2]*r[7]-r[1]*r[8])*s,t[2]=(r[1]*r[5]-r[2]*r[4])*s,t[3]=n*s,t[4]=(r[0]*r[8]-r[2]*r[6])*s,t[5]=(r[2]*r[3]-r[0]*r[5])*s,t[6]=i*s,t[7]=(r[1]*r[6]-r[0]*r[7])*s,t[8]=(r[0]*r[4]-r[1]*r[3])*s}var gv={con:2.3,brick:1.8,steel:1.1,tin:.5,wood:.6,grain:1,stone:2.4},xv={con:[9e3,900,1300,1700],brick:[6e3,420,700,900],steel:[2e4,9e3,7e3,14e3],tin:[5e3,1400,1400,2200],wood:[4e3,1200,1200,2e3],stone:[9e3,500,900,1100],grain:[1,1,1,1]},Ia=class{constructor(t={}){this.max=t.max||760,this.pool=[],this.free=[],this.pieces=[],this.bodies=[],this.joints=[],this.events=[],this.t=0,this.stamp=0,this.man=new Map,this.cs=[],this.cpool=[],this.mpool=[],this.nc=0,this.iter=t.iter||10,this.pulls=[],this.ropes=[],this.seed=t.seed||1,this.cell=new Map,this.grid=new Int32Array(0),this.wind=0,this.quiet=!1,this.time={bp:0,np:0,solve:0,stress:0};for(let n=0;n<this.max;n++)this.pool.push(new nu(n)),this.free.push(this.max-1-n);let e=this.max*6;this.U=new Float64Array(e),this.Rr=new Float64Array(e),this.P=new Float64Array(e),this.K=new Float64Array(e),this.D=new Float64Array(e),this.F=new Float64Array(e),this.gn=61,this.gh=new Int32Array(this.gn*this.gn*24),this.gx=new Int32Array(this.max*96),this.gi=new Int32Array(this.max*96)}rnd(){let t=this.seed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}add(t){if(!this.free.length)return null;let e=this.pool[this.free.pop()];e.on=!0,e.hx=t.hx,e.hy=t.hy,e.hz=t.hz,e.x=t.x,e.y=t.y,e.z=t.z;let n=t.q;e.qx=n?n[0]:0,e.qy=n?n[1]:0,e.qz=n?n[2]:0,e.qw=n?n[3]:1,qd(e,e.R),this.aabb(e),this.prev(e),e.mat=t.mat||"con",e.ball=t.ball||0,e.m=t.m||Qt(.02,8*e.hx*e.hy*e.hz*(t.den||gv[e.mat])),e.cap=t.cap??40,e.crush=t.crush??e.cap*.8,e.fixed=!!t.fixed,e.hard=!!t.hard,e.kind=t.kind||0,e.tag=t.tag||null,e.data=t.data||null,e.joints.length=0,e.dmg=0,e.level=t.level||0,e.small=e.m<.18,e.body=null,e.load=0,e.born=this.t,e.hit=0,e.pushed=0,e.pc=e.mod=e.x00=null,e.rb=e.nohit=!1,e.dust=0,e.fx=e.fy=e.fz=0;let i=e.id*6;for(let s=0;s<6;s++)this.U[i+s]=0;return this.pieces.push(e),e}prev(t){t.px=t.x,t.py=t.y,t.pz=t.z,t.pqx=t.qx,t.pqy=t.qy,t.pqz=t.qz,t.pqw=t.qw}join(t,e,n={}){let i=0,s=0,o=0,a,l,c,h,u;if(!e)s=1,c=t.x,h=t.y-t.hy,u=t.z,a=4*t.hx*t.hz,l=2*fe(t.hx,t.hz);else{let x=fe(t.x1,e.x1)-Qt(t.x0,e.x0),m=fe(t.y1,e.y1)-Qt(t.y0,e.y0),p=fe(t.z1,e.z1)-Qt(t.z0,e.z0),y=Qt(x,.02),_=Qt(m,.02),v=Qt(p,.02);x<=m&&x<=p?(i=Math.sign(e.x-t.x)||1,a=_*v,l=fe(_,v)):m<=p?(s=Math.sign(e.y-t.y)||1,a=y*v,l=fe(y,v)):(o=Math.sign(e.z-t.z)||1,a=y*_,l=fe(y,_)),c=(Qt(t.x0,e.x0)+fe(t.x1,e.x1))/2,h=(Qt(t.y0,e.y0)+fe(t.y1,e.y1))/2,u=(Qt(t.z0,e.z0)+fe(t.z1,e.z1))/2}let f=xv[n.mat||(e&&(e.mat==="brick"||t.mat==="brick")?"brick":t.mat)],d=n.s??1;a=Qt(a,.03),l=Qt(l,.12);let g={a:t,b:e,on:!0,nx:i,ny:s,nz:o,rax:c-t.x,ray:h-t.y,raz:u-t.z,rbx:e?c-e.x:0,rby:e?h-e.y:0,rbz:e?u-e.z:0,k:4e5*Ye(a)*(n.k??1),kr:6e4*a*l*(n.kr??1)*10,C:f[0]*a*d,T:f[1]*a*d,S:f[2]*a*d,M:f[3]*a*l*.45*d,u:0,tag:n.tag||null,s:d,A:a};return n.pin&&(g.kr*=.02,g.M*=.4),this.joints.push(g),t.joints.push(g),e&&e.joints.push(g),g}auto(t,e=.09,n){for(let i=0;i<t.length;i++)for(let s=i+1;s<t.length;s++){let o=t[i],a=t[s],l=fe(o.x1,a.x1)-Qt(o.x0,a.x0),c=fe(o.y1,a.y1)-Qt(o.y0,a.y0),h=fe(o.z1,a.z1)-Qt(o.z0,a.z0);if(l<-e||c<-e||h<-e||(l>.06)+(c>.06)+(h>.06)<2)continue;let u=n?n(o,a):{};u&&this.join(o,a,u)}for(let i of t)if(i.y0<.12&&!i.noGround){let s=n?n(i,null):{};s&&this.join(i,null,s)}}build(t=2.2,e=900,n=1){if(n!==1)for(let s of this.joints)s.tag!=="firm"&&(s.C*=n,s.T*=n,s.S*=n,s.M*=n);let i=this.comps(this.pieces.filter(s=>!s.body));for(let s of i)this.mk(s,null);for(let s of this.bodies)if(s.fixed&&s.p.length>1){this.loads(s),this.cg(s,e,1e-5);for(let o of this.bj(s)){let a=this.jf(o);o.C=Qt(o.C,a.c*t),o.T=Qt(o.T,a.t*t),o.S=Qt(o.S,a.s*t),o.M=Qt(o.M,a.m*t),o.u0=0}this.rate(s)}return this}bj(t){let e=[];for(let n of t.p)for(let i of n.joints)i.on&&i.a===n&&e.push(i);return e}comps(t){let e=++this.stamp,n=++this.stamp,i=[];for(let s of t)s.mark=e;for(let s of t){if(s.mark!==e)continue;let o=[s];s.mark=n;for(let a=0;a<o.length;a++)for(let l of o[a].joints){if(!l.on||!l.b)continue;let c=l.a===o[a]?l.b:l.a;c.mark===e&&(c.mark=n,o.push(c))}i.push(o)}return i}mk(t,e){let n=new iu;n.p=t;let i=0,s=0,o=0,a=0,l=!1;for(let h of t){i+=h.m,s+=h.x*h.m,o+=h.y*h.m,a+=h.z*h.m,h.fixed&&(l=!0);for(let u of h.joints)u.on&&!u.b&&(l=!0)}n.m=i,n.x=s/i,n.y=o/i,n.z=a/i,n.fixed=l;let c=n.I;c.fill(0);for(let h of t){h.body=n,h.lx=h.x-n.x,h.ly=h.y-n.y,h.lz=h.z-n.z,h.lqx=h.qx,h.lqy=h.qy,h.lqz=h.qz,h.lqw=h.qw,h.L.set(h.R);let u=h.R,f=h.m/3*(h.hy*h.hy+h.hz*h.hz),d=h.m/3*(h.hx*h.hx+h.hz*h.hz),g=h.m/3*(h.hx*h.hx+h.hy*h.hy),x=h.ball?.4*h.m*h.ball*h.ball:0;for(let p=0;p<3;p++)for(let y=0;y<3;y++)c[p*3+y]+=h.ball?p===y?x:0:u[p*3]*u[y*3]*f+u[p*3+1]*u[y*3+1]*d+u[p*3+2]*u[y*3+2]*g;let m=h.lx*h.lx+h.ly*h.ly+h.lz*h.lz;c[0]+=h.m*(m-h.lx*h.lx),c[4]+=h.m*(m-h.ly*h.ly),c[8]+=h.m*(m-h.lz*h.lz),c[1]-=h.m*h.lx*h.ly,c[3]-=h.m*h.lx*h.ly,c[2]-=h.m*h.lx*h.lz,c[6]-=h.m*h.lx*h.lz,c[5]-=h.m*h.ly*h.lz,c[7]-=h.m*h.ly*h.lz}l||(n.im=1/i,mv(c,n.L),n.W.set(n.L));for(let h of t)for(let u of h.joints)u.on&&u.a===h&&this.jloc(u);if(e&&!e.fixed){let h=n.x-e.x,u=n.y-e.y,f=n.z-e.z;n.wx=e.wx,n.wy=e.wy,n.wz=e.wz,n.vx=e.vx+e.wy*f-e.wz*u,n.vy=e.vy+e.wz*h-e.wx*f,n.vz=e.vz+e.wx*u-e.wy*h}return this.bodies.push(n),n}jloc(t){if(!t.w){t.w=!0;return}let e=t.old;if(!e)return;let n=e.R,i=(s,o,a)=>[n[0]*s+n[1]*o+n[2]*a,n[3]*s+n[4]*o+n[5]*a,n[6]*s+n[7]*o+n[8]*a];[t.rax,t.ray,t.raz]=i(t.rax,t.ray,t.raz),[t.rbx,t.rby,t.rbz]=i(t.rbx,t.rby,t.rbz),[t.nx,t.ny,t.nz]=i(t.nx,t.ny,t.nz),t.old=null}split(t){if(t.dead)return;let e=this.comps(t.p);if(e.length===1){let i=!t.fixed;if(t.fixed)for(let s of t.p){s.fixed&&(i=!0);for(let o of s.joints)o.on&&!o.b&&(i=!0)}if(i){t.dirty=!0;return}}t.dead=!0,this.bodies.splice(this.bodies.indexOf(t),1);for(let i of t.p)for(let s of i.joints)s.on&&s.a===i&&(s.old=t.fixed?null:t);let n=null;for(let i of e){let s=this.mk(i,t);(!n||s.m>n.m)&&(n=s),s.age=t.fixed?0:t.age}return this.wakeNear(t),n}cut(t,e){if(!t.on)return;t.on=!1,this.njc=(this.njc||0)+1,t.a.body.dirty=!0,t.b&&(t.b.body.dirty=!0);let n=t.a,i=t.b;n.joints.length&&n.joints.splice(n.joints.indexOf(t),1),i&&i.joints.splice(i.joints.indexOf(t),1),t.dead=!0}loosen(t){let e=t.body;for(let n of[...t.joints])this.cut(n);e&&this.split(e)}remove(t){if(!t.on)return;let e=t.body;for(let n of[...t.joints])this.cut(n);if(t.on=!1,t.body=null,this.free.push(t.id),this.pieces.splice(this.pieces.indexOf(t),1),e)if(e.p.splice(e.p.indexOf(t),1),!e.p.length)this.wakeNear(e),e.dead=!0,this.bodies.splice(this.bodies.indexOf(e),1);else{let n=this.comps(e.p);e.dead=!0,this.bodies.splice(this.bodies.indexOf(e),1);for(let i of e.p)for(let s of i.joints)s.on&&s.a===i&&(s.old=e.fixed?null:e);for(let i of n)this.mk(i,e);this.wakeNear(e)}}wake(t){t&&t.sleep&&(t.sleep=!1,t.still=0)}wakeNear(t){for(let e of this.man.values()){if(!e.pb)continue;let n=e.pa.body,i=e.pb.body;(n===t||i===t||!n||!i||n.dead||i.dead)&&(this.wake(n),this.wake(i))}}wakeBox(t,e,n,i){for(let s of this.pieces)s.body&&s.body.sleep&&s.x1>t-i&&s.x0<t+i&&s.y1>e-i&&s.y0<e+i&&s.z1>n-i&&s.z0<n+i&&this.wake(s.body)}ev(t,e,n,i){this.events.length<220&&this.events.push({k:t,x:e.x,y:e.y,z:e.z,p:e,j:n,m:e.m,o:i||null})}crumble(t,e=0,n=0,i=0){if(!t.on||t.hard)return;let s=t.body,o=t.R,a=[t.hx,t.hy,t.hz],l=[t.x,t.y,t.z],c=s&&!s.fixed?[s.vx+s.wy*(t.z-s.z)-s.wz*(t.y-s.y),s.vy+s.wz*(t.x-s.x)-s.wx*(t.z-s.z),s.vz+s.wx*(t.y-s.y)-s.wy*(t.x-s.x),s.wx,s.wy,s.wz]:[0,0,0,0,0,0];this.ev("crumble",t,0);let h={mat:t.mat,kind:t.kind,data:t.data,tag:t.tag,level:t.level+1,cap:t.cap*.7,q:[t.qx,t.qy,t.qz,t.qw],src:t.id},u=t.level;this.remove(t);let f=[];if(u>=2||a[0]*a[1]*a[2]*8<.1)return f;let d=[[...a.map(()=>0),...a]],g=u?1:2;for(let x=0;x<g;x++){let m=[];for(let p of d){let y=0;if(p[4]>p[3+y]&&(y=1),p[5]>p[3+y]&&(y=2),p[3+y]<.28){m.push(p);continue}let _=.36+.28*this.rnd(),v=p[3+y],R=[...p],S=[...p];R[3+y]=v*_,R[y]=p[y]-v*(1-_),S[3+y]=v*(1-_),S[y]=p[y]+v*_,m.push(R,S)}d=m}for(let x of d){if(this.free.length<6)break;let m=this.add({...h,x:l[0]+o[0]*x[0]+o[1]*x[1]+o[2]*x[2],y:l[1]+o[3]*x[0]+o[4]*x[1]+o[5]*x[2],z:l[2]+o[6]*x[0]+o[7]*x[1]+o[8]*x[2],hx:Qt(.05,x[3]*.96),hy:Qt(.05,x[4]*.96),hz:Qt(.05,x[5]*.96),crush:t.cap*(u?3:1.4)});if(!m)break;m.off=x;let p=this.mk([m],null);if(p.fixed)continue;let y=m.x-l[0],_=m.y-l[1],v=m.z-l[2];p.vx=c[0]+e+c[4]*v-c[5]*_+y*.5,p.vy=c[1]+n+c[5]*y-c[3]*v,p.vz=c[2]+i+c[3]*_-c[4]*y+v*.5,p.wx=c[3]+(this.rnd()-.5)*1.2,p.wy=c[4]+(this.rnd()-.5)*1.2,p.wz=c[5]+(this.rnd()-.5)*1.2,f.push(m)}return f}aabb(t){if(t.ball){let o=t.ball;t.x0=t.x-o,t.x1=t.x+o,t.y0=t.y-o,t.y1=t.y+o,t.z0=t.z-o,t.z1=t.z+o;return}let e=t.R,n=re(e[0])*t.hx+re(e[1])*t.hy+re(e[2])*t.hz,i=re(e[3])*t.hx+re(e[4])*t.hy+re(e[5])*t.hz,s=re(e[6])*t.hx+re(e[7])*t.hy+re(e[8])*t.hz;t.x0=t.x-n,t.x1=t.x+n,t.y0=t.y-i,t.y1=t.y+i,t.z0=t.z-s,t.z1=t.z+s}pose(t){qd(t,t.R);let e=t.R;for(let g of t.p){g.x=t.x+e[0]*g.lx+e[1]*g.ly+e[2]*g.lz,g.y=t.y+e[3]*g.lx+e[4]*g.ly+e[5]*g.lz,g.z=t.z+e[6]*g.lx+e[7]*g.ly+e[8]*g.lz;let x=t.qx,m=t.qy,p=t.qz,y=t.qw,_=g.lqx,v=g.lqy,R=g.lqz,S=g.lqw;g.qx=y*_+x*S+m*R-p*v,g.qy=y*v-x*R+m*S+p*_,g.qz=y*R+x*v-m*_+p*S,g.qw=y*S-x*_-m*v-p*R;let E=g.L,I=g.R;for(let F=0;F<9;F+=3){let M=e[F],w=e[F+1],z=e[F+2];I[F]=M*E[0]+w*E[3]+z*E[6],I[F+1]=M*E[1]+w*E[4]+z*E[7],I[F+2]=M*E[2]+w*E[5]+z*E[8]}this.aabb(g)}let n=t.L,i=t.W,s=e[0]*n[0]+e[1]*n[3]+e[2]*n[6],o=e[0]*n[1]+e[1]*n[4]+e[2]*n[7],a=e[0]*n[2]+e[1]*n[5]+e[2]*n[8],l=e[3]*n[0]+e[4]*n[3]+e[5]*n[6],c=e[3]*n[1]+e[4]*n[4]+e[5]*n[7],h=e[3]*n[2]+e[4]*n[5]+e[5]*n[8],u=e[6]*n[0]+e[7]*n[3]+e[8]*n[6],f=e[6]*n[1]+e[7]*n[4]+e[8]*n[7],d=e[6]*n[2]+e[7]*n[5]+e[8]*n[8];i[0]=s*e[0]+o*e[1]+a*e[2],i[1]=i[3]=s*e[3]+o*e[4]+a*e[5],i[2]=i[6]=s*e[6]+o*e[7]+a*e[8],i[4]=l*e[3]+c*e[4]+h*e[5],i[5]=i[7]=l*e[6]+c*e[7]+h*e[8],i[8]=u*e[6]+f*e[7]+d*e[8]}step(){let t=Tn;this.t+=t,this.events.length=0,this.stamp++;for(let a of this.bodies)if(!(a.sleep||a.fixed))for(let l of a.p)this.prev(l);this.forces(t);let e=this.time,n=performance.now();this.pairs();let i=performance.now();this.solve(t);let s=performance.now();for(let a of this.bodies){if(a.sleep||a.fixed)continue;a.age+=t;let l=a.m>3?.9995:.996;a.vx*=l,a.vz*=l,a.wx*=.997,a.wy*=.994,a.wz*=.997;let c=Ye(a.wx*a.wx+a.wy*a.wy+a.wz*a.wz);if(c>9){let f=9/c;a.wx*=f,a.wy*=f,a.wz*=f}let h=Ye(a.vx*a.vx+a.vy*a.vy+a.vz*a.vz);if(h>32){let f=32/h;a.vx*=f,a.vy*=f,a.vz*=f}this.pose(a);let u=h*h+c*c*.6;if(u<.02&&a.touch&&(a.vx*=.93,a.vy*=.93,a.vz*=.93,a.wx*=.93,a.wy*=.93,a.wz*=.93),a.touch&&u<.05&&!a.awake){if(a.still+=t,a.still>.45){a.sleep=!0,a.vx=a.vy=a.vz=a.wx=a.wy=a.wz=0;for(let f of a.p)this.prev(f)}}else a.still=0;if(a.touch=!1,a.y<-30||re(a.x)>90||re(a.z)>90)for(let f of[...a.p])this.remove(f)}this.damage(),this.stress();let o=performance.now();e.np+=i-n,e.solve+=s-i,e.stress+=o-s}forces(t){for(let e of this.bodies)e.fixed||e.sleep||(e.bax=e.vx,e.bay=e.vy,e.baz=e.vz,e.wax=e.wx,e.way=e.wy,e.waz=e.wz);for(let e of this.pulls){let n=e.p;if(!n.on||!e.f)continue;let i=n.body,s=e.x-n.x,o=e.y-n.y,a=e.z-n.z,l=Ye(s*s+o*o+a*a)||1;if(e.len=l,s/=l,o/=l,a/=l,e.dx=s,e.dy=o,e.dz=a,i.fixed)continue;this.wake(i);let c=i.vx*s+i.vy*o+i.vz*a,h=Qt(0,e.f*(1-c/5))*t;c>5||this.imp(i,n.x,n.y,n.z,s*h,o*h,a*h)}}imp(t,e,n,i,s,o,a){if(t.fixed)return;let l=e-t.x,c=n-t.y,h=i-t.z,u=t.W;t.vx+=s*t.im,t.vy+=o*t.im,t.vz+=a*t.im;let f=c*a-h*o,d=h*s-l*a,g=l*o-c*s;t.wx+=u[0]*f+u[1]*d+u[2]*g,t.wy+=u[3]*f+u[4]*d+u[5]*g,t.wz+=u[6]*f+u[7]*d+u[8]*g}blast(t,e,n,i,s){for(let o of this.bodies)if(!o.fixed)for(let a of o.p){let l=a.x-t,c=a.y-e,h=a.z-n,u=Ye(l*l+c*c+h*h)+.3;if(u>i)continue;this.wake(o);let f=s*(1-u/i)*fe(1,a.m)/u;this.imp(o,a.x,a.y,a.z,l*f,(c+.25)*f,h*f)}this.wakeBox(t,e,n,i)}pairs(){this.nc=0;let t=this.stamp,e=this.gn,n=3,i=e*n/2,s=24,o=this.gh,a=this.gx,l=this.gi;o.fill(-1);let c=0,h=this.pieces,u=a.length,f=R=>R<-i?0:R>=i?e-1:(R+i)/n|0,d=R=>R<0?0:R>=s*n?s-1:R/n|0;this._c=0;let g=!1;for(let R of this.bodies)if(!R.fixed&&!R.sleep){g=!0;break}if(!g)return;let x=1e9,m=-1e9,p=1e9,y=-1e9,_=1e9,v=-1e9;for(let R of this.bodies)if(!R.fixed&&!R.sleep)for(let S of R.p)S.x0<x&&(x=S.x0),S.x1>m&&(m=S.x1),S.y0<p&&(p=S.y0),S.y1>y&&(y=S.y1),S.z0<_&&(_=S.z0),S.z1>v&&(v=S.z1);for(let R=0;R<h.length;R++){let S=h[R];if(S.x0>m||S.x1<x||S.y0>y||S.y1<p||S.z0>v||S.z1<_)continue;let E=S.body,I=!E.fixed&&!E.sleep,F=f(S.x0-.02),M=f(S.x1+.02),w=d(S.y0-.02),z=d(S.y1+.02),H=f(S.z0-.02),q=f(S.z1+.02);I&&S.y0<.03&&!S.nog&&this.ground(S);for(let Z=F;Z<=M;Z++)for(let X=w;X<=z;X++)for(let Q=H;Q<=q;Q++){let Y=(Z*e+Q)*s+X;for(let rt=o[Y];rt>=0;rt=a[rt]){let ot=h[l[rt]],xt=ot.body;xt!==E&&(!I&&(xt.fixed||xt.sleep)||S.x0>ot.x1+.02||ot.x0>S.x1+.02||S.y0>ot.y1+.02||ot.y0>S.y1+.02||S.z0>ot.z1+.02||ot.z0>S.z1+.02||S.small&&ot.small||Qt(F,f(ot.x0-.02))!==Z||Qt(w,d(ot.y0-.02))!==X||Qt(H,f(ot.z0-.02))!==Q||this.pair(S,ot))}c<u&&(l[c]=R,a[c]=o[Y],o[Y]=c++)}}for(let[R,S]of this.man)S.stamp!==t&&(this.man.delete(R),S.pa=S.pb=null,this.mpool.push(S))}mani(t,e){let n=t.id*2048+(e?e.id:2047),i=this.man.get(n);if(!i||i.pa!==t||i.pb!==e){i||(i=this.mpool.pop()||new ru,this.man.set(n,i)),i.pa=t,i.pb=e,i.n=0,i.key=n;for(let s=0;s<4;s++)i.c[s]=i.c[s]||{x:0,y:0,z:0,jn:0,j1:0,j2:0}}return i.stamp=this.stamp,i}put(t,e,n,i,s,o,a,l,c){let h=this.cs[this.nc]||(this.cs[this.nc]=new su);this.nc++;let u=t.pa.body,f=t.pb?t.pb.body:null;h.m=t,h.pa=t.pa,h.pb=t.pb,h.a=u,h.b=f,h.nx=s,h.ny=o,h.nz=a,h.d=l,h.px=e,h.py=n,h.pz=i,h.ax=e-u.x,h.ay=n-u.y,h.az=i-u.z,f&&(h.bx=e-f.x,h.by=n-f.y,h.bz=i-f.z),h.np=c,h.jn=h.j1=h.j2=0;let d=.09;for(let g=0;g<t.n;g++){let x=t.c[g],m=x.x-(e-t.pa.x),p=x.y-(n-t.pa.y),y=x.z-(i-t.pa.z),_=m*m+p*p+y*y;_<d&&(d=_,h.jn=x.jn,h.j1=x.j1,h.j2=x.j2)}}ground(t){if(this.floor){this.ground2(t);return}if(t.ball){if(t.y-t.ball<.01){let o=this.mani(t,null);this.put(o,t.x,0,t.z,0,1,0,t.y-t.ball,1)}return}let e=t.R,n=0,i=this.gv||(this.gv=new Float64Array(32));for(let o=0;o<8;o++){let a=o&1?t.hx:-t.hx,l=o&2?t.hy:-t.hy,c=o&4?t.hz:-t.hz,h=t.y+e[3]*a+e[4]*l+e[5]*c;h<.02&&(i[n*4]=t.x+e[0]*a+e[1]*l+e[2]*c,i[n*4+1]=h,i[n*4+2]=t.z+e[6]*a+e[7]*l+e[8]*c,n++)}if(!n)return;let s=this.mani(t,null);if(n>4){for(let o=0;o<4;o++)for(let a=o+1;a<n;a++)if(i[a*4+1]<i[o*4+1]-1e-6)for(let l=0;l<3;l++){let c=i[o*4+l];i[o*4+l]=i[a*4+l],i[a*4+l]=c}n=4}for(let o=0;o<n;o++)this.put(s,i[o*4],i[o*4+1],i[o*4+2],0,1,0,i[o*4+1],n)}ground2(t){let e=this.floor;if(t.ball){let a=e(t.x,t.z);t.y-t.ball<a+.01&&this.put(this.mani(t,null),t.x,a,t.z,0,1,0,t.y-t.ball-a,1);return}let n=t.R,i=0,s=this.gv||(this.gv=new Float64Array(32));for(let a=0;a<8;a++){let l=a&1?t.hx:-t.hx,c=a&2?t.hy:-t.hy,h=a&4?t.hz:-t.hz,u=t.x+n[0]*l+n[1]*c+n[2]*h,f=t.y+n[3]*l+n[4]*c+n[5]*h,d=t.z+n[6]*l+n[7]*c+n[8]*h,g=e(u,d),x=f-g;x<.02&&x>-1.2&&(s[i*4]=u,s[i*4+1]=x,s[i*4+2]=d,s[i*4+3]=g,i++)}if(!i)return;let o=this.mani(t,null);if(i>4){for(let a=0;a<4;a++)for(let l=a+1;l<i;l++)if(s[l*4+1]<s[a*4+1]-1e-6)for(let c=0;c<4;c++){let h=s[a*4+c];s[a*4+c]=s[l*4+c],s[l*4+c]=h}i=4}for(let a=0;a<i;a++)this.put(o,s[a*4],s[a*4+3],s[a*4+2],0,1,0,s[a*4+1],i)}pair(t,e){if(t.ball||e.ball){if(t.ball&&e.ball)return;this.sphere(t.ball?t:e,t.ball?e:t);return}vv(this,t,e)}sphere(t,e){let n=e.R,i=t.x-e.x,s=t.y-e.y,o=t.z-e.z,a=n[0]*i+n[3]*s+n[6]*o,l=n[1]*i+n[4]*s+n[7]*o,c=n[2]*i+n[5]*s+n[8]*o,h=Qt(-e.hx,fe(e.hx,a)),u=Qt(-e.hy,fe(e.hy,l)),f=Qt(-e.hz,fe(e.hz,c)),d=a-h,g=l-u,x=c-f,m=Ye(d*d+g*g+x*x),p;if(m>t.ball+.01)return;if(m<1e-6){let S=e.hx-re(a),E=e.hy-re(l),I=e.hz-re(c);S<E&&S<I?(d=Math.sign(a),g=x=0,p=-S):E<I?(g=Math.sign(l),d=x=0,p=-E):(x=Math.sign(c),d=g=0,p=-I),p-=t.ball}else d/=m,g/=m,x/=m,p=m-t.ball;let y=n[0]*d+n[1]*g+n[2]*x,_=n[3]*d+n[4]*g+n[5]*x,v=n[6]*d+n[7]*g+n[8]*x,R=this.mani(t,e);this.put(R,e.x+n[0]*h+n[1]*u+n[2]*f,e.y+n[3]*h+n[4]*u+n[5]*f,e.z+n[6]*h+n[7]*u+n[8]*f,y,_,v,p,1)}pcap(t){return t.hard?1e9:(t.body.p.length>1||t.body.fixed?t.cap:t.crush)*(1-t.dmg*.85)}solve(t){let e=this.nc,n=this.cs,i=this.sub||4,s=t/i,o=this.bodies;for(let h of o)h.jm=h.fixed||h.sleep?0:h.im;this.order(e);for(let h=0;h<e;h++){let u=n[h],f=u.a,d=u.b,{nx:g,ny:x,nz:m}=u,p,y,_;if(re(g)>.7){let E=1/Ye(g*g+x*x);p=x*E,y=-g*E,_=0}else{let E=1/Ye(x*x+m*m);p=0,y=m*E,_=-x*E}u.t1x=p,u.t1y=y,u.t1z=_;let v=x*_-m*y,R=m*p-g*_,S=g*y-x*p;u.t2x=v,u.t2y=R,u.t2z=S,u.mn=1/this.eff(u,f,d,g,x,m,0),u.m1=1/this.eff(u,f,d,p,y,_,3),u.m2=1/this.eff(u,f,d,v,R,S,6),u.cap=fe(this.pcap(u.pa),u.pb?this.pcap(u.pb):1e9)/u.np*1.25,u.mu=.62,u.jt=u.jt1=u.jt2=0,u.st=!d||!f.jm||!d.jm}let a=(h,u)=>{let f=2*Math.PI*h,d=2*10+s*f,g=s*f*d;return u.r=f/d,u.i=1/(1+g),u.m=g*u.i,u},l=a(30,this._s1||(this._s1={})),c=a(60,this._s2||(this._s2={}));for(let h=0;h<i;h++){for(let u of o)u.jm&&(u.vy-=9.8*s);for(let u=0;u<e;u++){let f=n[u],d=Qt(0,f.cap-f.jt);f.jn>d&&(f.jn=d),this.app(f,f.a,f.b,f.nx*f.jn+f.t1x*f.j1+f.t2x*f.j2,f.ny*f.jn+f.t1y*f.j1+f.t2y*f.j2,f.nz*f.jn+f.t1z*f.j1+f.t2z*f.j2)}for(let u=0;u<3;u++){let f=u===2,d=h+u&1;if(f){this.move(s);for(let g=0;g<e;g++){let x=n[g];x.d+=s*this.rel(x,x.a,x.b,x.nx,x.ny,x.nz)}}for(let g=0;g<e;g++){let x=n[d?e-1-g:g],m=x.a,p=x.b,y=x.an,_=x.bn,v=m.vx+m.wy*x.az-m.wz*x.ay,R=m.vy+m.wz*x.ax-m.wx*x.az,S=m.vz+m.wx*x.ay-m.wy*x.ax;p&&(v-=p.vx+p.wy*x.bz-p.wz*x.by,R-=p.vy+p.wz*x.bx-p.wx*x.bz,S-=p.vz+p.wx*x.by-p.wy*x.bx);let E=0,I=1,F=0;if(x.d>0)E=x.d/s;else if(!f){let rt=x.st?c:l;E=Qt(rt.r*fe(0,x.d+.006),-2.4),I=rt.m,F=rt.i}let M=x.jn,w=-x.mn*I*(v*x.nx+R*x.ny+S*x.nz+E)-F*M,z=M+w,H=x.cap-x.jt;if(z>H&&(z=H),z<0&&(z=0),x.jn=z,w=z-M,w!==0){let rt=x.nx*w,ot=x.ny*w,xt=x.nz*w;m.jm&&(m.vx+=rt*m.jm,m.vy+=ot*m.jm,m.vz+=xt*m.jm,m.wx+=y[0]*w,m.wy+=y[1]*w,m.wz+=y[2]*w),p&&p.jm&&(p.vx-=rt*p.jm,p.vy-=ot*p.jm,p.vz-=xt*p.jm,p.wx-=_[0]*w,p.wy-=_[1]*w,p.wz-=_[2]*w),v=m.vx+m.wy*x.az-m.wz*x.ay,R=m.vy+m.wz*x.ax-m.wx*x.az,S=m.vz+m.wx*x.ay-m.wy*x.ax,p&&(v-=p.vx+p.wy*x.bz-p.wz*x.by,R-=p.vy+p.wz*x.bx-p.wx*x.bz,S-=p.vz+p.wx*x.by-p.wy*x.bx)}if(!z&&!x.j1&&!x.j2)continue;let q=x.mu*z;w=-(v*x.t1x+R*x.t1y+S*x.t1z)*x.m1,M=x.j1,x.j1=M+w>q?q:M+w<-q?-q:M+w,w=x.j1-M;let Z=-(v*x.t2x+R*x.t2y+S*x.t2z)*x.m2;M=x.j2,x.j2=M+Z>q?q:M+Z<-q?-q:M+Z,Z=x.j2-M;let X=x.t1x*w+x.t2x*Z,Q=x.t1y*w+x.t2y*Z,Y=x.t1z*w+x.t2z*Z;m.jm&&(m.vx+=X*m.jm,m.vy+=Q*m.jm,m.vz+=Y*m.jm,m.wx+=y[3]*w+y[6]*Z,m.wy+=y[4]*w+y[7]*Z,m.wz+=y[5]*w+y[8]*Z),p&&p.jm&&(p.vx-=X*p.jm,p.vy-=Q*p.jm,p.vz-=Y*p.jm,p.wx-=_[3]*w+_[6]*Z,p.wy-=_[4]*w+_[7]*Z,p.wz-=_[5]*w+_[8]*Z)}for(let g of this.ropes)this.rope(g,s)}for(let u=0;u<e;u++){let f=n[u];f.jt+=f.jn,f.jt1+=f.j1,f.jt2+=f.j2}}for(let h=0;h<e;h++)n[h].m.n=0;for(let h=0;h<e;h++){let u=n[h],f=u.m,d=f.c[f.n++];d.x=u.px-u.pa.x,d.y=u.py-u.pa.y,d.z=u.pz-u.pa.z,d.jn=u.jn,d.j1=u.j1,d.j2=u.j2,u.jn=u.jt,u.j1=u.jt1,u.j2=u.jt2,u.a.touch=!0,u.b&&(u.b.touch=!0)}}move(t){for(let e of this.bodies){if(!e.jm)continue;e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let n=e.qx,i=e.qy,s=e.qz,o=e.qw,a=t/2,l=n+a*(e.wx*o+e.wy*s-e.wz*i),c=i+a*(e.wy*o+e.wz*n-e.wx*s),h=s+a*(e.wz*o+e.wx*i-e.wy*n),u=o-a*(e.wx*n+e.wy*i+e.wz*s),f=1/Ye(l*l+c*c+h*h+u*u);e.qx=l*f,e.qy=c*f,e.qz=h*f,e.qw=u*f}}order(t){let e=this.cs,n=this._oh||(this._oh=new Int32Array(258)),i=this._oo||(this._oo=[]);n.fill(0);for(let s=0;s<t;s++){let o=1+fe(255,Qt(0,e[s].py*8|0));e[s].ok=o,n[o+1<258?o+1:257]++}for(let s=1;s<258;s++)n[s]+=n[s-1];for(let s=0;s<t;s++)i[n[e[s].ok]++]=e[s];for(let s=0;s<t;s++)e[s]=i[s]}rope(t,e){let n=t.p.body;if(!n||n.fixed)return;let i=n.x-t.x,s=n.y-t.y,o=n.z-t.z,a=Ye(i*i+s*s+o*o);if(a<t.L-.001)return;let l=i/a,c=s/a,h=o/a,u=n.vx*l+n.vy*c+n.vz*h-(t.vx||0)*l-(t.vy||0)*c-(t.vz||0)*h,f=-fe(6,(a-t.L)*.2/e)-u;f<0&&(n.vx+=l*f,n.vy+=c*f,n.vz+=h*f)}eff(t,e,n,i,s,o,a){let l=0,c=t.an,h=t.bn;if(e.jm){let u=t.ay*o-t.az*s,f=t.az*i-t.ax*o,d=t.ax*s-t.ay*i,g=e.W,x=g[0]*u+g[1]*f+g[2]*d,m=g[3]*u+g[4]*f+g[5]*d,p=g[6]*u+g[7]*f+g[8]*d;c[a]=x,c[a+1]=m,c[a+2]=p,l+=e.jm+x*u+m*f+p*d}else c[a]=c[a+1]=c[a+2]=0;if(n&&n.jm){let u=t.by*o-t.bz*s,f=t.bz*i-t.bx*o,d=t.bx*s-t.by*i,g=n.W,x=g[0]*u+g[1]*f+g[2]*d,m=g[3]*u+g[4]*f+g[5]*d,p=g[6]*u+g[7]*f+g[8]*d;h[a]=x,h[a+1]=m,h[a+2]=p,l+=n.jm+x*u+m*f+p*d}else h[a]=h[a+1]=h[a+2]=0;return l||1}rel(t,e,n,i,s,o){let a=(e.vx+e.wy*t.az-e.wz*t.ay)*i+(e.vy+e.wz*t.ax-e.wx*t.az)*s+(e.vz+e.wx*t.ay-e.wy*t.ax)*o;return n&&(a-=(n.vx+n.wy*t.bz-n.wz*t.by)*i+(n.vy+n.wz*t.bx-n.wx*t.bz)*s+(n.vz+n.wx*t.by-n.wy*t.bx)*o),a}app(t,e,n,i,s,o){if(e.jm){let a=e.W,l=t.ay*o-t.az*s,c=t.az*i-t.ax*o,h=t.ax*s-t.ay*i;e.vx+=i*e.jm,e.vy+=s*e.jm,e.vz+=o*e.jm,e.wx+=a[0]*l+a[1]*c+a[2]*h,e.wy+=a[3]*l+a[4]*c+a[5]*h,e.wz+=a[6]*l+a[7]*c+a[8]*h}if(n&&n.jm){let a=n.W,l=t.by*o-t.bz*s,c=t.bz*i-t.bx*o,h=t.bx*s-t.by*i;n.vx-=i*n.jm,n.vy-=s*n.jm,n.vz-=o*n.jm,n.wx-=a[0]*l+a[1]*c+a[2]*h,n.wy-=a[3]*l+a[4]*c+a[5]*h,n.wz-=a[6]*l+a[7]*c+a[8]*h}}damage(){let t=this.cs,e=this.nc,n=[];for(let o of this.pieces)o.hit=0,o.fx=o.fy=o.fz=0;for(let o=0;o<e;o++){let a=t[o],l=a.pa,c=a.pb,h=a.nx*a.jn+a.t1x*a.j1+a.t2x*a.j2,u=a.ny*a.jn+a.t1y*a.j1+a.t2y*a.j2,f=a.nz*a.jn+a.t1z*a.j1+a.t2z*a.j2;if(l.hit+=a.jn,l.fx+=h,l.fy+=u,l.fz+=f,l.hp=c,c&&(c.hit+=a.jn,c.fx-=h,c.fy-=u,c.fz-=f,c.hp=l,(c.data&&c.data.guard||l.data&&l.data.guard)&&this.guardHit(c.data&&c.data.guard?c:l,a.jn,c.data&&c.data.guard?l:c),(l.body.fixed||l.body.sleep)!==(c.body.fixed||c.body.sleep))){let d=l.body.sleep?l.body:c.body.sleep?c.body:null,g=d===l.body?c.body:l.body;d&&!d.fixed&&!g.fixed&&g.vx*g.vx+g.vy*g.vy+g.vz*g.vz>.1&&this.wake(d)}a.jn>1.2&&a.jn>a.pa.m*.35+.6&&!(a.pa.lastHit>this.t-.12)&&(a.pa.lastHit=this.t,this.events.length<200&&this.events.push({k:"hit",x:a.px,y:a.py,z:a.pz,p:a.pa,j:a.jn,m:a.pa.m,o:c}))}for(let o of this.pieces){if(o.hard||!o.hit)continue;let a=o.body.p.length>1||o.body.fixed?o.cap:o.crush,l=o.hit/a;l>.45&&(o.dmg=fe(1,o.dmg+(l-.4)*.5)),o.hit>=a*(1-o.dmg*.85)*.93&&n.push(o)}let i=new Set,s=26;for(let o of n){if(!o.on||s--<0)continue;let a=o.body;if(a.p.length>1||a.fixed&&!o.fixed){this.ev("break",o,o.hit);for(let l of[...o.joints]){let c=l.a===o?l.b:l.a;c&&!c.hard&&(c.dmg=fe(1,c.dmg+.16)),this.cut(l)}o.dmg=0,i.add(a)}else o.fixed||o.crush<1e8&&this.crumble(o)}for(let o of i){let a=o.fixed;this.split(o),a&&this.push(o)}}push(t){if(t.dead){for(let e of t.p)if(e.on&&e.hit>2.5&&!e.pushed&&!e.body.fixed){e.pushed=this.t;let n=.85;this.imp(e.body,e.x,e.y,e.z,e.fx*n,e.fy*n*.5,e.fz*n)}}}guardHit(t,e,n){this.onGuard&&this.onGuard(t,e,n)}loads(t){let e=this.F,n=1/Tn,i=0,s=0,o=0,a=0,l=0,c=0,h=!t.fixed;for(let S of t.p){let E=S.id*6,I=S.fx*n,F=S.fy*n-S.m*9.8,M=S.fz*n;e[E]=I,e[E+1]=F,e[E+2]=M,e[E+3]=e[E+4]=e[E+5]=0}for(let S of this.pulls)if(S.p.on&&S.p.body===t&&S.f&&S.dx!==void 0){let E=S.p.id*6;e[E]+=S.dx*S.f,e[E+1]+=S.dy*S.f,e[E+2]+=S.dz*S.f}if(!h)return;let u=t.R;for(let S of t.p){let E=S.id*6,I=S.x-t.x,F=S.y-t.y,M=S.z-t.z,w=e[E],z=e[E+1],H=e[E+2];i+=w,s+=z,o+=H,a+=F*H-M*z,l+=M*w-I*H,c+=I*z-F*w}let f=t.W,d=i*t.im,g=s*t.im,x=o*t.im,m=t.wx,p=t.wy,y=t.wz,_=f[0]*a+f[1]*l+f[2]*c,v=f[3]*a+f[4]*l+f[5]*c,R=f[6]*a+f[7]*l+f[8]*c;for(let S of t.p){let E=S.id*6,I=S.x-t.x,F=S.y-t.y,M=S.z-t.z,w=p*M-y*F,z=y*I-m*M,H=m*F-p*I,q=d+v*M-R*F+p*H-y*z,Z=g+R*I-_*M+y*w-m*H,X=x+_*F-v*I+m*z-p*w,Q=e[E]-S.m*q,Y=e[E+1]-S.m*Z,rt=e[E+2]-S.m*X;e[E]=u[0]*Q+u[3]*Y+u[6]*rt,e[E+1]=u[1]*Q+u[4]*Y+u[7]*rt,e[E+2]=u[2]*Q+u[5]*Y+u[8]*rt}}mul(t,e,n,i){for(let s of i.p){let o=s.id*6;n[o]=n[o+1]=n[o+2]=n[o+3]=n[o+4]=n[o+5]=0}for(let s=0;s<t.length;s++){let o=t[s],a=o.a.id*6,l=o.rax,c=o.ray,h=o.raz,u=-(e[a]+e[a+4]*h-e[a+5]*c),f=-(e[a+1]+e[a+5]*l-e[a+3]*h),d=-(e[a+2]+e[a+3]*c-e[a+4]*l),g=-e[a+3],x=-e[a+4],m=-e[a+5];if(o.b){let p=o.b.id*6,y=o.rbx,_=o.rby,v=o.rbz;u+=e[p]+e[p+4]*v-e[p+5]*_,f+=e[p+1]+e[p+5]*y-e[p+3]*v,d+=e[p+2]+e[p+3]*_-e[p+4]*y,g+=e[p+3],x+=e[p+4],m+=e[p+5],u*=o.k,f*=o.k,d*=o.k,g*=o.kr,x*=o.kr,m*=o.kr,n[p]+=u,n[p+1]+=f,n[p+2]+=d,n[p+3]+=_*d-v*f+g,n[p+4]+=v*u-y*d+x,n[p+5]+=y*f-_*u+m}else u*=o.k,f*=o.k,d*=o.k,g*=o.kr,x*=o.kr,m*=o.kr;n[a]-=u,n[a+1]-=f,n[a+2]-=d,n[a+3]-=c*d-h*f+g,n[a+4]-=h*u-l*d+x,n[a+5]-=l*f-c*u+m}}cg(t,e,n){let i=0;for(let m of t.p){let p=m.id*6;i+=re(this.F[p])*1.3+re(this.F[p+1])*(1+p%7*.1)+re(this.F[p+2])*.7}let s=t.fixed&&t.js&&t.nj===this.njc&&re(i-t.lh)<1e-4*i&&t.rz>0;if(t.lh=i,t.nj=this.njc,s){this.cgrun(t,e,n);return}let o=this.bj(t);if(t.js=o,!o.length){t.res=0;return}let{U:a,Rr:l,P:c,K:h,D:u,F:f}=this,d=t.p;for(let m of d){let p=m.id*6;u[p]=u[p+3]=u[p+4]=u[p+5]=1e-9}for(let m of o){let p=m.a.id*6,y=m.rax*m.rax+m.ray*m.ray+m.raz*m.raz;if(u[p]+=m.k,u[p+3]+=m.kr+m.k*(y-m.rax*m.rax),u[p+4]+=m.kr+m.k*(y-m.ray*m.ray),u[p+5]+=m.kr+m.k*(y-m.raz*m.raz),m.b){let _=m.b.id*6,v=m.rbx*m.rbx+m.rby*m.rby+m.rbz*m.rbz;u[_]+=m.k,u[_+3]+=m.kr+m.k*(v-m.rbx*m.rbx),u[_+4]+=m.kr+m.k*(v-m.rby*m.rby),u[_+5]+=m.kr+m.k*(v-m.rbz*m.rbz)}}this.mul(o,a,h,t);let g=0,x=1e-9;for(let m of d){let p=m.id*6;u[p+1]=u[p+2]=u[p];for(let y=0;y<6;y++){let _=f[p+y]-h[p+y];l[p+y]=_;let v=_/u[p+y];c[p+y]=v,g+=_*v,x+=f[p+y]*f[p+y]/u[p+y]}}t.rz=g,t.ff=x,t.res=Ye(g/x),this.cgrun(t,e,n)}cgrun(t,e,n){let{U:i,Rr:s,P:o,K:a,D:l}=this,c=t.p,h=t.js,u=t.ff,f=t.rz,d=0;for(;d<e&&t.res>n;){this.mul(h,o,a,t);let g=0;for(let y of c){let _=y.id*6;for(let v=0;v<6;v++)g+=o[_+v]*a[_+v]}if(!(g>1e-14))break;let x=f/g,m=0;for(let y of c){let _=y.id*6;for(let v=0;v<6;v++){i[_+v]+=x*o[_+v];let R=s[_+v]-=x*a[_+v];m+=R*R/l[_+v]}}let p=m/f;f=m;for(let y of c){let _=y.id*6;for(let v=0;v<6;v++)o[_+v]=s[_+v]/l[_+v]+p*o[_+v]}t.res=Ye(f/u),d++}t.its=d,t.rz=f}jf(t){let e=this.U,n=t.a.id*6,i=t.rax,s=t.ray,o=t.raz,a=-(e[n]+e[n+4]*o-e[n+5]*s),l=-(e[n+1]+e[n+5]*i-e[n+3]*o),c=-(e[n+2]+e[n+3]*s-e[n+4]*i),h=-e[n+3],u=-e[n+4],f=-e[n+5],d=t.nx,g=t.ny,x=t.nz;if(t.b){let y=t.b.id*6,_=t.rbx,v=t.rby,R=t.rbz;a+=e[y]+e[y+4]*R-e[y+5]*v,l+=e[y+1]+e[y+5]*_-e[y+3]*R,c+=e[y+2]+e[y+3]*v-e[y+4]*_,h+=e[y+3],u+=e[y+4],f+=e[y+5]}else g=-1,d=x=0;a*=t.k,l*=t.k,c*=t.k;let m=a*d+l*g+c*x,p=this._f||(this._f={c:0,t:0,s:0,m:0});return p.c=m<0?-m:0,p.t=m>0?m:0,p.s=Ye(Qt(0,a*a+l*l+c*c-m*m)),p.m=Ye(h*h+u*u+f*f)*t.kr,p}rate(t){let e=0;for(let n of t.p)n.load=0;for(let n of t.js||this.bj(t)){if(!n.on)continue;let i=this.jf(n),s=i.c/n.C,o=Qt(s+i.m/(n.M*(1+fe(1,i.c/n.C*2))),i.t/n.T+i.m/n.M,i.s/(n.S+i.c*.6));n.u=o;let a=o;a>n.a.load&&(n.a.load=a),n.b&&a>n.b.load&&(n.b.load=a),o>e&&(e=o)}return e}stress(){for(let t=this.bodies.length-1;t>=0;t--){let e=this.bodies[t];if(!e||e.dead||e.sleep||e.p.length<2)continue;let n=this.pulls.some(c=>c.f&&c.p.body===e),i=!1;for(let c of e.p)if(c.hit>0){i=!0;break}if(e.fixed){if(e.fixed&&!e.dirty&&!n&&!i)continue}else if(e.p.length<3&&!i)continue;if(this.loads(e),this.cg(e,e.fixed?fe(240,Qt(30,42e3/((e.js||e.p).length+1)|0)):18,e.fixed?.01:.03),e.fixed&&e.res>.09){e.dirty=!0;continue}let s=this.rate(e);if(e.fixed&&(e.dirty=e.res>.012||i),e.worst=s,s<=1)continue;let o=e.js.filter(c=>c.u>1).sort((c,h)=>h.u-c.u),a=fe(o.length,Qt(2,o.length*(s>4?.7:.3)|0),s>4?44:14);for(let c=0;c<a;c++){let h=o[c];if(h.u<s*.45)break;if(this.events.length<220){let u=h.a;this.events.push({k:"snap",x:u.x+(e.fixed?h.rax:0),y:u.y+(e.fixed?h.ray:0),z:u.z+(e.fixed?h.raz:0),p:u,j:h.u,m:u.m,o:h.b})}this.cut(h)}let l=e.fixed;this.split(e),l&&this.push(e)}}energy(){let t=0;for(let e of this.bodies)!e.fixed&&!e.sleep&&(t+=.5*e.m*(e.vx*e.vx+e.vy*e.vy+e.vz*e.vz));return t}moving(){let t=0;for(let e of this.bodies)!e.fixed&&!e.sleep&&t++;return t}ray(t,e,n,i,s,o,a){let l=null,c=1e9,h=this._h||(this._h={p:null,t:0,x:0,y:0,z:0,nx:0,ny:0,nz:0});for(let u of this.pieces){if(a&&!a(u))continue;let f=u.R,d=t-u.x,g=e-u.y,x=n-u.z,m=0,p=c,y=-1,_=1;for(let v=0;v<3;v++){let R=f[v]*d+f[v+3]*g+f[v+6]*x,S=f[v]*i+f[v+3]*s+f[v+6]*o,E=v===0?u.hx:v===1?u.hy:u.hz;if(re(S)<1e-9){if(re(R)>E){m=1,p=0;break}continue}let I=(-E-R)/S,F=(E-R)/S,M=-1;if(I>F){let w=I;I=F,F=w,M=1}if(I>m&&(m=I,y=v,_=M),F<p&&(p=F),m>p)break}m<=p&&m<c&&y>=0&&(c=m,l=u,h.nx=f[y]*_,h.ny=f[y+3]*_,h.nz=f[y+6]*_)}return l?(h.p=l,h.t=c,h.x=t+i*c,h.y=e+s*c,h.z=n+o*c,h):null}},on=new Float64Array(9),ue=new Float64Array(9),qr=new Float64Array(3),yv=new Float64Array(64),_v=new Float64Array(64),Oe=new Float64Array(64);function vv(r,t,e){let n=t.R,i=e.R,s=t.hx,o=t.hy,a=t.hz,l=e.hx,c=e.hy,h=e.hz,u=e.x-t.x,f=e.y-t.y,d=e.z-t.z,g=n[0]*u+n[3]*f+n[6]*d,x=n[1]*u+n[4]*f+n[7]*d,m=n[2]*u+n[5]*f+n[8]*d,p=.02;for(let k=0;k<3;k++)for(let j=0;j<3;j++){let W=n[k]*i[j]+n[k+3]*i[j+3]+n[k+6]*i[j+6];on[k*3+j]=W,ue[k*3+j]=re(W)+1e-7}let y=-1e9,_=-1,v;if(v=re(g)-(s+l*ue[0]+c*ue[1]+h*ue[2]),v>p||(v>y&&(y=v,_=0),v=re(x)-(o+l*ue[3]+c*ue[4]+h*ue[5]),v>p)||(v>y&&(y=v,_=1),v=re(m)-(a+l*ue[6]+c*ue[7]+h*ue[8]),v>p))return;v>y&&(y=v,_=2);let R=g*on[0]+x*on[3]+m*on[6],S=g*on[1]+x*on[4]+m*on[7],E=g*on[2]+x*on[5]+m*on[8];if(v=re(R)-(l+s*ue[0]+o*ue[3]+a*ue[6]),v>p||(v>y+.002&&(y=v,_=3),v=re(S)-(c+s*ue[1]+o*ue[4]+a*ue[7]),v>p)||(v>y+.002&&(y=v,_=4),v=re(E)-(h+s*ue[2]+o*ue[5]+a*ue[8]),v>p))return;v>y+.002&&(y=v,_=5);let I=-1e9,F=-1,M=-1,w=0,z=0,H=0;qr[0]=g,qr[1]=x,qr[2]=m;let q=[s,o,a],Z=[l,c,h];for(let k=0;k<3;k++)for(let j=0;j<3;j++){let W=(k+1)%3,ct=(k+2)%3,et=(j+1)%3,lt=(j+2)%3,Et=1-on[k*3+j]*on[k*3+j];if(Et<.02)continue;let nt=1/Ye(Et);if(v=(re(qr[ct]*on[W*3+j]-qr[W]*on[ct*3+j])-(q[W]*ue[ct*3+j]+q[ct]*ue[W*3+j]+Z[et]*ue[k*3+lt]+Z[lt]*ue[k*3+et]))*nt,v>p)return;v>I&&Qt(ue[W*3+j],ue[ct*3+j],ue[k*3+et],ue[k*3+lt])*nt<.955&&(I=v,F=k,M=j)}if(F>=0&&I>y*.92+.004&&I>y+.004){let k=n[F],j=n[F+3],W=n[F+6],ct=i[M],et=i[M+3],lt=i[M+6],Et=j*lt-W*et,nt=W*ct-k*lt,ht=k*et-j*ct,Tt=1/Ye(Et*Et+nt*nt+ht*ht);Et*=Tt,nt*=Tt,ht*=Tt,Et*u+nt*f+ht*d>0&&(Et=-Et,nt=-nt,ht=-ht);let Ct=t.x,vt=t.y,Vt=t.z,Pt=e.x,te=e.y,D=e.z;for(let ee=0;ee<3;ee++){if(ee!==F){let an=n[ee]*Et+n[ee+3]*nt+n[ee+6]*ht>0?-q[ee]:q[ee];Ct+=n[ee]*an,vt+=n[ee+3]*an,Vt+=n[ee+6]*an}if(ee!==M){let an=i[ee]*Et+i[ee+3]*nt+i[ee+6]*ht>0?Z[ee]:-Z[ee];Pt+=i[ee]*an,te+=i[ee+3]*an,D+=i[ee+6]*an}}let yt=Pt-Ct,K=te-vt,tt=D-Vt,ut=k*ct+j*et+W*lt,mt=k*yt+j*K+W*tt,Wt=ct*yt+et*K+lt*tt,de=1-ut*ut,we=(mt-ut*Wt)/de,Zt=(ut*mt-Wt)/de,pe=r.mani(t,e);r.put(pe,(Ct+k*we+Pt+ct*Zt)/2,(vt+j*we+te+et*Zt)/2,(Vt+W*we+D+lt*Zt)/2,Et,nt,ht,I,1);return}let X=_<3,Q=X?t:e,Y=X?e:t,rt=Q.R,ot=Y.R,xt=_%3,Gt=X?q:Z,Ft=X?Z:q,J=rt[xt],st=rt[xt+3],Mt=rt[xt+6];J*(Y.x-Q.x)+st*(Y.y-Q.y)+Mt*(Y.z-Q.z)<0&&(J=-J,st=-st,Mt=-Mt);let dt=0,Dt=2,Rt=1;for(let k=0;k<3;k++){let j=ot[k]*J+ot[k+3]*st+ot[k+6]*Mt;-re(j)<Dt&&(Dt=-re(j),dt=k,Rt=j>0?-1:1)}let Bt=(dt+1)%3,Yt=(dt+2)%3,Kt=Y.x+ot[dt]*Rt*Ft[dt],U=Y.y+ot[dt+3]*Rt*Ft[dt],Pe=Y.z+ot[dt+6]*Rt*Ft[dt],kt=(xt+1)%3,Ht=(xt+2)%3,pt=yv,Jt=_v,Ut=4;for(let k=0;k<4;k++){let j=k===0||k===3?Ft[Bt]:-Ft[Bt],W=k<2?Ft[Yt]:-Ft[Yt],ct=Kt+ot[Bt]*j+ot[Yt]*W-Q.x,et=U+ot[Bt+3]*j+ot[Yt+3]*W-Q.y,lt=Pe+ot[Bt+6]*j+ot[Yt+6]*W-Q.z;pt[k*3]=ct*rt[kt]+et*rt[kt+3]+lt*rt[kt+6],pt[k*3+1]=ct*rt[Ht]+et*rt[Ht+3]+lt*rt[Ht+6],pt[k*3+2]=ct*J+et*st+lt*Mt-Gt[xt]}for(let k=0;k<4;k++){let j=k>>1,W=k&1?-1:1,ct=j?Gt[Ht]:Gt[kt],et=0;for(let Et=0;Et<Ut;Et++){let nt=(Et+1)%Ut,ht=pt[Et*3+j]*W-ct,Tt=pt[nt*3+j]*W-ct;if(ht<=0&&(Jt[et*3]=pt[Et*3],Jt[et*3+1]=pt[Et*3+1],Jt[et*3+2]=pt[Et*3+2],et++),ht<0&&Tt>0||ht>0&&Tt<0){let Ct=ht/(ht-Tt);Jt[et*3]=pt[Et*3]+(pt[nt*3]-pt[Et*3])*Ct,Jt[et*3+1]=pt[Et*3+1]+(pt[nt*3+1]-pt[Et*3+1])*Ct,Jt[et*3+2]=pt[Et*3+2]+(pt[nt*3+2]-pt[Et*3+2])*Ct,et++}}let lt=pt;if(pt=Jt,Jt=lt,Ut=et,!Ut)return}let C=0;for(let k=0;k<Ut;k++)pt[k*3+2]<p&&(Oe[C*3]=pt[k*3],Oe[C*3+1]=pt[k*3+1],Oe[C*3+2]=pt[k*3+2],C++);if(!C)return;if(C>4){let k=[0];for(let W=1;W<C;W++)Oe[W*3+2]<Oe[k[0]*3+2]-1e-5&&(k[0]=W);for(;k.length<4;){let W=-1,ct=-1;for(let et=0;et<C;et++){if(k.includes(et))continue;let lt=1e9;for(let Et of k){let nt=Oe[et*3]-Oe[Et*3],ht=Oe[et*3+1]-Oe[Et*3+1];lt=fe(lt,nt*nt+ht*ht)}lt>ct&&(ct=lt,W=et)}k.push(W)}k.map(W=>[Oe[W*3],Oe[W*3+1],Oe[W*3+2]]).forEach((W,ct)=>{Oe[ct*3]=W[0],Oe[ct*3+1]=W[1],Oe[ct*3+2]=W[2]}),C=4}let A=r.mani(t,e),G=X?-1:1;for(let k=0;k<C;k++){let j=Oe[k*3],W=Oe[k*3+1],ct=Oe[k*3+2],et=Gt[xt]+ct*.5;r.put(A,Q.x+rt[kt]*j+rt[Ht]*W+J*et,Q.y+rt[kt+3]*j+rt[Ht+3]*W+st*et,Q.z+rt[kt+6]*j+rt[Ht+6]*W+Mt*et,J*G,st*G,Mt*G,ct,C)}}var Pa=[{m:5,r:.66},{m:7.5,r:.78},{m:11,r:.9}],La=class{constructor(t,e={}){this.job=t,this.gear={ball:0,pull:120,net:0,...e.gear},this.W=new Ia({seed:t.seed||11,iter:10});let n=this.W;if(t.env===2&&(n.floor=(i,s)=>i>15.5?-7:0),this.pieces=Wd(n,t),n.build(t.sf||1.9,t.keep?6e3:900,t.k||1),this.tools={...t.tools},e.more)for(let i in e.more)this.tools[i]&&(this.tools[i]+=e.more[i]);this.total=0;for(let i of this.pieces)i.tag!=="keep"&&(this.total+=i.m);this.used=0,this.charges=[],this.fired=!1,this.fireT=0,this.ball=null,this.wire=null,this.cutting=null,this.claw=null,this.state="idle",this.calm=0,this.t=0,this.events=[],this.keepN=this.pieces.filter(i=>i.tag==="keep").length,this.keepLost=0,this.spill=!1,this.act=0,this.best=0,this.moved=0,this.guards=[];for(let i of t.guards||[]){let s=Hd[i[0]],o=Math.cos(i[3]||0),a=Math.sin(i[3]||0),l={id:i[0],x:i[1],z:i[2],a:i[3]||0,hp:s.hp,max:s.hp,boxes:[],shake:0,last:-9};for(let c of s.box){let h=n.add({x:i[1]+c[0]*o+c[2]*a,y:c[1],z:i[2]-c[0]*a+c[2]*o,hx:c[3],hy:c[4],hz:c[5],q:[0,Math.sin(l.a/2),0,Math.cos(l.a/2)],fixed:!0,hard:!0,kind:"guard",m:50,data:{guard:l}});n.mk([h],null),l.boxes.push(h)}this.guards.push(l)}n.onGuard=(i,s,o)=>{let a=i.data.guard;if(!a||s<1.1||o.body.sleep)return;let l=this.gear.net?.45:1;if(this.W.t-a.last<.05)return;a.last=this.W.t;let c=Math.min(a.max*.5,(s-.7)*.55*l);if(c<.15)return;let h=a.hp;a.hp=Math.max(0,a.hp-c),a.shake=1,this.events.push({k:"guard",g:a,d:c,dead:h>0&&a.hp<=0,x:i.x,y:i.y,z:i.z})};for(let i of this.pieces)i.x00=i.x,i.y00=i.y,i.z00=i.z;n.events.length=0,this.top0=this.top()}top(){let t=0;for(let e of this.W.pieces)!e.ball&&e.kind!=="guard"&&e.tag!=="keep"&&!(e.m<.12&&e.level)&&(t=Math.max(t,e.y1));return t}left(t){return this.tools[t]||0}any(){return Object.keys(this.tools).some(t=>this.tools[t]>0)||this.charges.length>0||this.wire&&!this.wire.done}busy(){return this.state==="move"||this.ball||this.cutting||this.claw||this.fired}use(t){return this.tools[t]>0?(this.tools[t]--,this.used++,this.moved=0,!0):!1}aim(t,e,n,i,s,o){let a=Pa[this.gear.ball],l=Math.hypot(i,s)||1;i/=l,s/=l;let c=Math.max(this.top0+4,e+8.5),h=c-e,u=t-i*(a.r+.05),f=n-s*(a.r+.05),d=.25+o*.95;return{px:u,py:c,pz:f,L:h,th:d,dx:i,dz:s,x:u-i*h*Math.sin(d),y:c-h*Math.cos(d),z:f-s*h*Math.sin(d),r:a.r}}swing(t,e,n,i,s,o){if(this.ball||!this.use("ball"))return!1;let a=this.aim(t,e,n,i,s,o),l=Pa[this.gear.ball],c=this.W.add({x:a.x,y:Math.max(l.r+.1,a.y),z:a.z,hx:l.r,hy:l.r,hz:l.r,ball:l.r,m:l.m,hard:!0,kind:"ball",mat:"steel"});if(!c)return this.tools.ball++,this.used--,!1;this.W.mk([c],null);let h={p:c,x:a.px,y:a.py,z:a.pz,L:a.L};return this.W.ropes.push(h),this.ball={p:c,r:h,t:0,hit:!1,a},this.go(),!0}cut(t){return this.cutting||!t.on||t.kind==="guard"||!this.use("cut")?!1:(this.cutting={p:t,t:0},!0)}mark(t){let e=this.charges.findIndex(i=>i.p===t);if(e>=0)return this.charges[e];if(t.kind==="guard"||t.ball||!this.use("boom"))return null;let n={p:t,d:0,done:!1,n:this.charges.length+1};return this.charges.push(n),n}unmark(t){let e=this.charges.indexOf(t);e<0||this.fired||(this.charges.splice(e,1),this.tools.boom++,this.used--)}fire(){return this.fired||!this.charges.length?!1:(this.fired=!0,this.fireT=0,!0)}hook(t,e,n){if(this.wire&&!this.wire.done||t.kind==="guard"||!this.use("wire"))return!1;let i=Math.hypot(e,n)||1,s=Math.max(13,t.y*1.5+5),o={p:t,x:t.x+e/i*s,y:.7,z:t.z+n/i*s,f:0};return this.W.pulls.push(o),this.wire={f:o,p:t,on:!1,t:0,done:!1,slack:0},!0}winch(t){this.wire&&!this.wire.done&&(this.wire.on=t)}grab(t){return this.claw||t.kind==="guard"||t.ball||!this.use("claw")?!1:(this.claw={p:t,t:0,x:t.x,y:t.y,z:t.z,id:t.id,got:!1},!0)}go(){this.state!=="move"&&(this.state="move",this.act=this.W.t),this.calm=0}step(){let t=this.W;if(this.t+=Tn,this.events.length=0,this.cutting){let n=this.cutting;if(n.t+=Tn,!n.p.on)this.cutting=null;else if(n.t>=.75){let i=n.p;this.cutting=null,this.events.push({k:"cutdone",x:i.x,y:i.y,z:i.z,p:i}),t.crumble(i),this.go()}}if(this.fired){this.fireT+=Tn;let n=0;for(let i of this.charges)if(!i.done)if(this.fireT>=i.d){i.done=!0;let s=i.p;if(s.on){let o=s.x,a=s.y,l=s.z,c=Math.max(s.hx,s.hy,s.hz);this.events.push({k:"boom",x:o,y:a,z:l,p:s,n:i.n});let h=s.body;for(let d of[...s.joints])d.b&&((d.a===s?d.b:d.a).dmg=Math.min(1,(d.a===s?d.b:d.a).dmg+.1));for(let d of t.crumble(s))d.on&&Math.max(d.hx,d.hy,d.hz)>.42&&t.crumble(d,(d.x-o)*2,0,(d.z-l)*2);for(let d of t.bodies)if(!d.fixed&&d.p.length===1&&d.age===0&&d.p[0].level&&Math.abs(d.x-o)<c+.6&&Math.abs(d.z-l)<c+.6&&Math.abs(d.y-a)<c+.6){let g=t.rnd()*6.283,x=2.5+t.rnd()*3.5;d.vx+=Math.cos(g)*x,d.vz+=Math.sin(g)*x}t.blast(o,a,l,3.4+c*.3,2.6);let u=t.rnd()-.5,f=t.rnd()-.5;for(let d of t.bodies)!d.fixed&&d.m>1.5&&Math.hypot(d.x-o,d.z-l)<3.5&&d.y>a&&d.p.length<6&&(d.wx+=u*.9,d.wz+=f*.9);this.go()}}else n++;n||(this.fired=!1,this.charges.length=0)}if(this.wire&&!this.wire.done){let n=this.wire,i=n.f;if(!n.p.on)n.done=!0;else{n.on?(i.f=Math.min(this.gear.pull,i.f+this.gear.pull*Tn/1.6),n.t+=Tn,this.go()):i.f=Math.max(0,i.f-this.gear.pull*Tn*2);let s=Math.hypot(n.p.x-i.x,n.p.z-i.z);(s<4||n.p.y<1.2&&s<9||n.p.x>15.5&&t.floor)&&(n.done=!0)}n.done&&(i.f=0,t.pulls.splice(t.pulls.indexOf(i),1),this.events.push({k:"wireoff"}))}if(this.claw){let n=this.claw;if(n.t+=Tn,!n.got&&n.t>.7){n.got=!0;let i=n.p;i.on&&(this.events.push({k:"grab",x:i.x,y:i.y,z:i.z,p:i}),t.wakeBox(i.x,i.y,i.z,3),t.remove(i),this.go())}n.t>1.9&&(this.claw=null)}if(this.ball){let n=this.ball;if(n.t+=Tn,!n.p.on)this.ball=null;else{if(n.t>3.4){let i=n.p.body;i.vx*=.96,i.vz*=.96,n.r.L=Math.max(2.4,n.r.L-.14),n.p.nohit=!0}(n.t>4.6||n.t>3.6&&n.r.L<4)&&(t.remove(n.p),t.ropes.length=0,this.ball=null,this.events.push({k:"ballup"}))}}let e=this.state==="move";t.step();for(let n of t.events)this.events.push(n),(n.k==="break"||n.k==="crumble")&&n.p.data&&(n.p.data.water||n.p.data.grain)&&(n.p.data.gone||(n.p.data.gone=1,this.events.push({k:n.p.data.water?"water":"grain",x:n.x,y:n.y,z:n.z})));for(let n of this.guards)n.shake*=.9;if(e&&this.job.id==="shed")for(let n of t.bodies){let i=n.p[0];if(n.fixed||n.tip||i.kind!=="fence")continue;n.tip=!0;let s=i.R[2],o=i.R[8],a=this.ball?.a,l=n.vx*s+n.vz*o+(a?(a.dx*s+a.dz*o)*.6:0)||.1,c=Math.sign(l)*Math.max(1.9,Math.abs(l)),h=Math.max(1,n.y);n.vx=s*c,n.vz=o*c,n.vy=0,n.wx=o*c/h,n.wy=0,n.wz=-s*c/h,n.sleep=!1}if(e){t.moving()<=(this.ball?1:0)||t.energy()<.12?this.calm+=Tn:this.calm=0;let n=t.t-this.act>17;!this.ball&&!this.fired&&!this.cutting&&(this.calm>(t.moving()?1.3:.5)||n)&&!(this.wire&&!this.wire.done&&this.wire.on)&&(!t.bodies.some(s=>s.fixed&&s.dirty&&s.p.length>1)||n||this.calm>2.5)&&(this.state="idle",this.tally(),this.events.push({k:"settled",top:this.now,tons:this.fell}))}}tally(){let t=0,e=0,n=0;for(let s of this.pieces)s.tag==="keep"&&(!s.on||s.level||s.body&&!s.body.fixed)&&e++;this.keepLost=e;let i=0;for(let s of this.W.pieces)s.ball||s.kind==="guard"||s.tag==="keep"||(s.level===0&&s.x00!=null&&Math.hypot(s.x-s.x00,s.y-s.y00,s.z-s.z00)<.6&&(i+=s.m),this.job.ring&&s.m>.4&&Math.hypot(s.x,s.z)>this.job.ring&&n++);t=Math.max(0,this.total-i),this.fell=Math.max(0,t-(this.down||0)),this.down=t,this.best=Math.max(this.best,this.fell),this.out=n,this.now=this.top()}verdict(){if(this.now===void 0)return null;if(this.guards.some(s=>s.hp<=0)||this.job.keep&&this.keepLost>this.keepN*.2)return{ok:!1,why:this.guards.some(s=>s.hp<=0)?"guard":"keep",end:!0};if(!(this.now<=this.job.line))return this.any()?null:{ok:!1,why:"high",end:!0};let n=this.guards.every(s=>s.hp>=s.max*.8)&&(!this.job.keep||this.keepLost<=2)&&(!this.job.ring||this.out<=6),i=this.used<=this.job.par;return{ok:!0,end:!0,safe:n,few:i,stars:1+(n?1:0)+(i?1:0)}}};var Da={shed:[["ball",-4.2,2,1.75,0,-1,1],["ball",4.2,1.6,1.7,.1,-1,1],["ball",2.35,1.5,1.7,0,-1,1]],chimney:[["cut",1.2,1.7,.5],["cut",1.2,1.7,-.5],["cut",.5,1.7,1.2],["cut",.5,1.7,-1.2]],tower:[["cut",2.2,1.1,2.2],["cut",2.2,1.1,-2.2]],factory:[["cut",-7.2,2.3,5.2],["ball",-3.6,2.3,5.2,-.99,.15,1]],silo:[["boom",[-.9,1.2,0,0],[1.54,1.2,1.56,.26],[-1.54,1.2,1.56,.4]],["ball",-1.54,1.2,-1.56,-1,-.07,1]],wheel:[["cut",0,9.4,1.7],["cut",0,9.4,-1.7],["wire",7,9.4,0,1,0,3]],coaster:[["boom",[5,2.14,-1.35,0],[10,3.39,1.35,.21],[12.5,1.34,-1.35,.64]],["wire",-2.2,10.79,0,.74,.68,3.5]],hotel:[["boom",[-1.6,1.28,0,0],[1.6,1.28,0,0],[-4.8,1.28,0,.3],[4.8,1.28,0,.3]]],apart:[["boom",[0,1.28,0,0],[-3.2,1.28,0,.15],[3.2,1.28,0,.15],[-6.4,1.28,0,.3],[6.4,1.28,0,.3]]],overpass:[["boom",[-13.5,1.4,0,0],[-8.1,1.4,0,.4],[-2.7,1.4,0,.8],[2.7,1.4,0,1.2],[8.1,1.4,0,1.6],[13.5,1.4,0,2]]],twin:[["claw",.25,2.4,3.1],["claw",.25,2.4,-3.1],["claw",.25,5.2,3.1],["claw",.25,5.2,-3.1],["claw",.25,8,3.1],["claw",.25,8,-3.1],["boom",[-6.4,1.3,0,0],[-3.2,1.3,0,.1],[-6.4,1.3,3.2,.2]]],store:[["boom",[0,1.3,1.6,0],[0,1.3,-1.6,0],[-3.2,1.3,1.6,.25],[-3.2,1.3,-1.6,.25],[3.2,1.3,1.6,.25],[3.2,1.3,-1.6,.25],[0,1.3,4.8,.5],[0,1.3,-4.8,.5]]]},$s=(r,t,e,n,i)=>{let s=null,o=1e9;for(let a of r.W.pieces){if(a.ball||a.kind==="guard"||i&&!i(a))continue;let l=Math.max(0,Math.abs(a.x-t)-.2),c=Math.hypot(a.x-t,a.y-e,a.z-n);c<o&&(o=c,s=a)}return s};function Xd(r,t){let e=t[0];if(e==="ball")return r.swing(...t.slice(1));if(e==="cut")return r.cut($s(r,t[1],t[2],t[3]));if(e==="claw")return r.grab($s(r,t[1],t[2],t[3]));if(e==="wire"){let n=r.hook($s(r,t[1],t[2],t[3]),t[4],t[5]);return r.winch(!0),r._w=t[6],n}if(e==="boom"){for(let n of t.slice(1)){let i=r.mark($s(r,n[0],n[1],n[2]));i&&(i.d=n[3])}return r.fire()}}var ft=Math.random,zi=(r,t,e)=>Math.min(e,Math.max(t,r)),Yd={con:[.62,.59,.54],brick:[.6,.33,.24],steel:[.4,.33,.28],tin:[.55,.55,.5],wood:[.55,.42,.28],stone:[.72,.67,.56]},Na=class{constructor(t,e){this.W=t,this.audio=e,this.shake=0,this.flash=0,this.last={},this.t=0,this.n=0,this.wet=!1,this.quiet=1,this.roll=0,this.dustN=0}reset(){this.shake=this.flash=this.roll=0,this.dustN=0}say(t,e,n=.06){let i=this.t;e*this.quiet<.02||i-(this.last[t]??-9)<n||(this.last[t]=i,this.audio.play(t,zi(e*this.quiet,0,1)))}one(t,e,n){this.say(t[ft()*t.length|0],e,n)}bits(t,e,n,i,s,o,a,l=.09){let c=Yd[s]||Yd.con,h=this.W.low?.5:1;for(let u=0;u<i*h;u++){let f=ft()*6.283,d=o*(.3+ft()),g=.75+ft()*.5;this.W.bit(t+(ft()-.5)*.8,e+(ft()-.5)*.6,n+(ft()-.5)*.8,Math.cos(f)*d,a*(.3+ft()),Math.sin(f)*d,l*(.5+ft()*1.3),c[0]*g,c[1]*g,c[2]*g)}}dust(t,e,n,i,s,o,a,l,c,h,u){this.dustN+=l,this.wet&&(h*=.55,a*=.6,c*=.7),this.W.cloud(t,e,n,i,s,o,a,l,c,h,u)}spark(t,e,n,i,s=0,o=0){for(let a=0;a<i;a++)this.W.puff(t,e,n,s*4+(ft()-.5)*5,ft()*4+.5,o*4+(ft()-.5)*5,.25+ft()*.4,.05+ft()*.05,1.6,1.1+ft()*.3,.35,1,12)}event(t,e){let{x:n,y:i,z:s}=t,o=t.m,a=t.j||0;if(e===void 0&&(e=t.p),t.k==="hit"){if(e?.ball){let h=zi(a/40,.15,1);this.shake=Math.max(this.shake,.5*h),this.say("slam",.5+.5*h,.1),this.say("clank",.35*h,.2),this.bits(n,i,s,5+14*h,"con",4+5*h,4,.1);for(let u=0;u<3+4*h;u++)this.dust(n+(ft()-.5),i+(ft()-.5),s+(ft()-.5),(ft()-.5)*4,ft()*1.5,(ft()-.5)*4,1.2+ft(),.5+h*.5,1.4+h,.75,1);return}let l=zi((a-1.2)/14,0,1)*zi(Math.sqrt(o/4),.2,1.4),c=i<1.2;if(l>.02&&(e?.mat==="steel"||e?.mat==="tin"?this.say("clank",.12+l*.6,.09):e?.mat==="wood"?this.say("wood",.15+l*.5,.1):this.one(["thud1","thud2","thud3"],.12+l*.8,.07)),ft()<.12+l*.8){let h=.35+l*1.5;this.dust(n,i+.1,s,(ft()-.5)*3*(1+l*2),.3+ft()*.5,(ft()-.5)*3*(1+l*2),1.5+ft()*1.8+l,h,h*2.4,.4+l*.4,.95)}l>.12&&(this.shake=Math.max(this.shake,l*.55),this.bits(n,i,s,2+l*8,e?.mat,3+l*4,3)),c&&o*a>22&&this.ring(n,s,zi(o*a/90,.25,1))}else if(t.k==="crumble"||t.k==="break"){let l=e?e.hx*e.hy*e.hz*8:.5,c=zi(l*1.2,.15,1.3);e?.mat==="steel"||e?.mat==="tin"?this.say("clank",.3,.1):e?.mat==="wood"?this.say("wood",.5,.08):this.one(["crack1","crack2"],.22+c*.35,.05),/win|bal|shop|bwin/.test(e?.kind)&&!e.level&&this.say("glass",.4,.22),t.k==="crumble"?(this.bits(n,i,s,2+c*5,e?.mat,2.5,2.5),ft()<.75&&this.dust(n,i,s,(ft()-.5)*1.6,-.4-ft(),(ft()-.5)*1.6,1.4+ft()*1.5,.4+c*.7,1.1+c,.55,1),e?.data&&this.W.drop(e)):(e&&(e.rb=!0),this.bits(n,i,s,2,e?.mat,2,2,.07))}else if(t.k==="snap")this.one(["crack1","crack2"],.16,.09),ft()<.3&&this.bits(n,i,s,1,"con",1.5,1.5,.06);else if(t.k==="cutdone"){this.say("slam",.45),this.shake=Math.max(this.shake,.18),this.spark(n,i,s,16),this.bits(n,i,s,12,e?.mat,2.5,3);for(let l=0;l<4;l++)this.dust(n,i,s,(ft()-.5)*3,ft(),(ft()-.5)*3,1.3+ft(),.4,1.1,.6,1)}else if(t.k==="boom"){this.say("boom",.95,.03),this.shake=Math.max(this.shake,.75),this.flash=1,this.W.flash?.(n,i,s);for(let l=0;l<14;l++){let c=ft()*6.283,h=4+ft()*7;this.dust(n+Math.cos(c)*.6,i+(ft()-.3),s+Math.sin(c)*.6,Math.cos(c)*h,ft()*2.4,Math.sin(c)*h,1.6+ft()*1.6,.7+ft()*.6,2.1,.85,1.02)}for(let l=0;l<22;l++){let c=ft()*6.283,h=3+ft()*9;this.W.puff(n,i,s,Math.cos(c)*h,(ft()-.2)*6,Math.sin(c)*h,.18+ft()*.3,.28+ft()*.3,2.6,1.5,.5,.95,4,-.2)}this.bits(n,i,s,26,"con",9,6,.1)}else if(t.k==="water"){this.say("splash",.9);for(let l=0;l<260;l++){let c=ft()*6.283,h=1+ft()*7;this.W.puff(n+(ft()-.5)*2.6,i+ft()*1.5,s+(ft()-.5)*2.6,Math.cos(c)*h,1+ft()*5,Math.sin(c)*h,.9+ft()*1.1,.2+ft()*.4,.66,.82,.88,.4,9,.5)}}else if(t.k==="grain"){this.say("grain",.9);for(let l=0;l<190;l++){let c=ft()*6.283,h=ft()*3.6;this.W.puff(n+(ft()-.5)*3.2,i-ft()*1,s+(ft()-.5)*3.2,Math.cos(c)*h,ft()*2,Math.sin(c)*h,.9+ft()*1.1,.07+ft()*.06,1,.72,.2,1,9)}}else t.k==="guard"?(this.say(t.dead?"slam":"thud1",t.dead?1:.5),this.say("glass",t.dead?.7:.25,.2),this.bits(n,i,s,t.dead?14:4,"wood",3,3)):t.k==="grab"&&(this.say("crunch",.8),this.shake=Math.max(this.shake,.2),this.bits(n,i,s,10,e?.mat,2.5,2.5),this.dust(n,i,s,0,.3,0,1.4,.5,1.2,.6,1))}front(t,e){let n=zi(Math.sqrt(e/220),.16,1);if((this.fq=(this.fq||0)+.22+n*.95)<1)return;this.fq-=1;let i=Math.hypot(t.x,t.z)||1,s=Math.atan2(t.z,t.x)+(ft()-.5)*1.5,o=(2.4+ft()*4.5)*(.5+n),a=ft()<.6?.5+ft()*1.2:zi(t.y*ft(),.6,9),l=ft()<.6?1:.5;this.dust(t.x+Math.cos(s)*l*1.2,a,t.z+Math.sin(s)*l*1.2,Math.cos(s)*o,.5+ft()*1.1*n+a*.06,Math.sin(s)*o,3+ft()*2.6+n*1.4,.9+n*1.5,1.5+n*3.2,.55+n*.45,.93+ft()*.12)}ring(t,e,n){if(this.t-this.roll<.16)return;this.roll=this.t;let i=5+n*9|0,s=ft()*6;for(let o=0;o<i;o++){let a=s+o/i*6.283,l=(5+ft()*4)*(.6+n*.9);this.dust(t+Math.cos(a)*.8,.35+ft()*.4,e+Math.sin(a)*.8,Math.cos(a)*l,.25+ft()*.4,Math.sin(a)*l,2.6+ft()*2.6,.8+n*.7,2+n*2.4,.62,.98)}this.shake=Math.max(this.shake,.3+n*.6),this.say("slam",.5+n*.5,.12)}tick(t){this.t+=t,this.shake*=Math.exp(-3.4*t),this.flash=Math.max(0,this.flash-t*7)}};var Rn=(r=0,t=0,e=0)=>new P(r,t,e),ou=Rn(0,1,0),Ua=new Ot,Xr=new ve,Me=Rn(),Qs=Rn(),za=Rn(),bv=Rn(1,1,1),Mv={house:3.6,tree:1.8,busstop:2,booth:2,van:2.4,statue:1.6,pipe:1.2,jars:1.4,cat:1,pole:.9},au=(r,t,e)=>e.set(r.px+(r.x-r.px)*t,r.py+(r.y-r.py)*t,r.pz+(r.z-r.pz)*t),Yr=class{constructor(t){this.W=t,this.tip=Rn(),this.rest=Rn(),this.bp=Rn(),this.piv=Rn(),this.nets=[0,1,2,3].map(()=>{let e=new Ze;return e.add(t.kit.net.clone()),e.visible=!1,t.scene.add(e),e}),t.kit.net.removeFromParent(),this.held=null,this.t=0}set(t,e){let n=this.W,i=t.job,[s,o]=i.crane,a=Math.hypot(s,o);if(this.site=t,this.has=!!(i.tools.ball||i.tools.claw),n.crane.visible=n.boom.visible=this.has,n.crane.position.set(s,0,o),this.rest.set(s*.52,Math.max(9.5,t.top0*.8+5),o*.62),this.tip.copy(this.rest),this.bp.set(this.rest.x,this.rest.y-4.5,this.rest.z),this.held=null,this.swing=0,this.nets.forEach((l,c)=>{let h=e.net&&t.guards[c];if(l.visible=!!h,!h)return;let u=Math.hypot(h.x,h.z)||1,f=Mv[h.id]||2;l.position.set(h.x-h.x/u*f,0,h.z-h.z/u*f),l.rotation.y=Math.atan2(h.x,h.z)}),n.cannon.visible=!!e.water,e.water){let l=-1,c=Math.max(9,a*.72);for(let h=0;h<16;h++){let u=h/16*6.283,f=Math.cos(u)*c,d=Math.sin(u)*c;if(d<2||i.env===2&&f>12)continue;let g=Math.hypot(f-s,d-o)*.8;for(let x of t.guards)g=Math.min(g,Math.hypot(f-x.x,d-x.z));g>l&&(l=g,n.cannon.position.set(f,0,d))}n.cannon.rotation.y=Math.atan2(n.cannon.position.z,-n.cannon.position.x)}}update(t,e,{aim:n,tool:i,yaw:s}){let o=this.W,a=this.site,l=o.ropes;this.t+=t;let c=this.rest,h=3.2,u=Pa[a.gear.ball].r,f=i==="ball"||a.ball||n;if(a.ball){let y=a.ball;Me.set(y.r.x,y.r.y,y.r.z),c=Me,h=20}else n?(Me.set(n.px,n.py,n.pz),c=Me,h=12):a.claw&&(Me.set(a.claw.x,Math.max(a.top0+4,a.claw.y+6),a.claw.z),c=Me,h=7);this.tip.lerp(c,1-Math.exp(-h*t));let d=Math.sin(this.t*1.3)*.12;if(this.has){let y=o.crane.position.x,_=o.crane.position.z,v=this.tip.x-y,R=this.tip.z-_,S=Math.hypot(v,R)||1;o.crane.rotation.y=Math.atan2(-R,v),this.piv.set(y+v/S*1.1,2,_+R/S*1.1),Me.copy(this.tip).sub(this.piv);let E=Me.length();Me.divideScalar(E),za.set(-R/S,0,v/S),Qs.crossVectors(Me,za),Ua.makeBasis(Qs,Me,za),o.boom.position.copy(this.piv),o.boom.quaternion.setFromRotationMatrix(Ua),o.boom.scale.set(1,E/20,1),o.rope(3,y-v/S*1.4,3.6,_-R/S*1.4,this.tip.x,this.tip.y,this.tip.z,.025),a.ball?au(a.ball.p,e,this.bp):n?this.bp.lerp(Qs.set(n.x,Math.max(u+.1,n.y),n.z),1-Math.exp(-14*t)):this.bp.lerp(Qs.set(this.tip.x+d,this.tip.y-(a.claw?2.5:4.5),this.tip.z+d*.6),1-Math.exp(-4*t)),o.ball.visible=!!f,f?(o.ball.position.copy(this.bp),o.ball.scale.setScalar(u),Me.copy(this.tip).sub(this.bp).normalize(),o.ball.quaternion.setFromUnitVectors(ou,Me),o.rope(0,this.bp.x+Me.x*u,this.bp.y+Me.y*u,this.bp.z+Me.z*u,this.tip.x,this.tip.y,this.tip.z,.045)):l[0].visible=!1}let g=a.claw;if(o.claw.visible=!!g||i==="claw"&&this.has,o.claw.visible){if(g){let y=g.t<.5?g.t/.5:g.t<.7?1:1-Math.min(1,(g.t-.7)/1.1);o.claw.position.set(g.x,g.y+(1-y)*5.5,g.z)}else o.claw.position.copy(this.bp);o.claw.rotation.y=0,o.rope(2,o.claw.position.x,o.claw.position.y+1.4,o.claw.position.z,this.tip.x,this.tip.y,this.tip.z,.045)}else l[2].visible=!1;!o.ball.visible&&!o.claw.visible&&this.has&&o.rope(0,this.bp.x,this.bp.y,this.bp.z,this.tip.x,this.tip.y,this.tip.z,.035);let x=a.wire;if(o.winch.visible=!!x&&!(x.done&&x.gone),x&&!x.done){let y=x.p.x-x.f.x,_=x.p.z-x.f.z;au(x.p,e,Me),o.winch.position.set(x.f.x,a.W.floor?a.W.floor(x.f.x,x.f.z):0,x.f.z),o.winch.rotation.y=Math.atan2(_,-y);let v=Math.hypot(y,_)||1;o.rope(1,x.f.x+y/v*1.4,o.winch.position.y+1.4,x.f.z+_/v*1.4,Me.x,Me.y,Me.z,x.on?.05:.035),x.on&&(o.winch.position.y+=Math.sin(this.t*60)*.015)}else l[1].visible=!1;let m=a.cutting;if(o.saw.visible=!!m,m){let y=m.p,_=Math.sin(s),v=Math.cos(s),R=Math.min(y.hx,y.hz)+.28;o.saw.position.set(y.x+_*R,y.y+Math.sin(this.t*9)*.05,y.z+v*R),o.saw.rotation.y=Math.atan2(v,-_)}let p=0;for(let y of a.charges){if(y.done||!y.p.on||p>=16)continue;let _=y.p;au(_,e,Me),Xr.set(_.qx,_.qy,_.qz,_.qw),y.o&&(Qs.copy(y.o).applyQuaternion(Xr),Me.add(Qs),Xr.multiply(y.q)),Ua.compose(Me,Xr,bv),o.charge.setMatrixAt(p++,Ua)}(o.charge.count||p)&&(o.charge.count=p,o.charge.instanceMatrix.needsUpdate=!0);for(let y of o.guards){let _=y.g;_.hp<=0&&(y.fall=Math.min(1,y.fall+t*(.5+y.fall*3)));let R=y.fall*y.fall,S=Math.atan2(_.x,_.z),E=_.shake*.05*Math.sin(this.t*50),I=R*(_.id==="house"||_.id==="pipe"?.18:1.35);y.o.rotation.set(0,0,0),y.o.quaternion.setFromAxisAngle(za.set(Math.cos(S),0,-Math.sin(S)),I+E).multiply(Xr.setFromAxisAngle(ou,_.a)),y.o.scale.y=_.id==="house"?1-R*.45:1}}spray(t){let e=this.W,n=e.cannon.position,i=this.site;if(!e.cannon.visible||t<=0)return;let s=Math.hypot(n.x,n.z),o=-n.x/s,a=-n.z/s,l=13;for(let c=0;c<5;c++){let h=(e.rnd()-.5)*.22,u=l*(.85+e.rnd()*.3);e.puff(n.x+o*1.6,1.9,n.z+a*1.6,(o*Math.cos(h)-a*Math.sin(h))*u,8.5+e.rnd()*1.4,(a*Math.cos(h)+o*Math.sin(h))*u,1.5,.09,.82,.9,.96,.5,9,.32)}}static stick(t,e){let n=t.p,i=new ve(n.qx,n.qy,n.qz,n.qw).invert(),s=Rn(e.nx,e.ny,e.nz);Math.abs(s.y)>.7?(s.set(0,0,1),t.o=Rn(0,0,n.hz)):t.o=Rn(e.x+e.nx*.03-n.x,e.y-n.y,e.z+e.nz*.03-n.z).applyQuaternion(i),t.q=i.clone().multiply(new ve().setFromAxisAngle(ou,Math.atan2(s.x,s.z)))}};var wv=0,Kd=11e4,jr=8,jd=.004,Sv=new Float32Array(9),Av=r=>({on:!0,id:r.id,hx:r.hx,hy:r.hy,hz:r.hz,kind:r.kind,mat:r.mat,level:r.level,tag:r.tag,m:r.m,dmg:r.dmg,dust:r.dust||0,rb:r.rb,pc:r.pc,mod:r.mod,data:{...r.data},load:0,ball:r.ball,R:Sv,x:r.x,y:r.y,z:r.z,qx:r.qx,qy:r.qy,qz:r.qz,qw:r.qw,px:r.x,py:r.y,pz:r.z,pqx:r.qx,pqy:r.qy,pqz:r.qz,pqw:r.qw,prop:r.data?.prop||null}),Oa=class{constructor(){this.b=new Float32Array(Kd*jr),this.clear()}clear(){this.uid=++wv,this.n=0,this.t=[],this.at=[],this.ev=[],this.fall=[],this.full=!1,this.seen=new Map,this.off=[],this.tons=0}},ka=class{constructor(){this.now=new Oa,this.keep=new Oa,this.on=!1,this.k=0}start(){this.now.clear(),this.on=!0,this.k=0}step(t,e){if(!this.on)return;let n=this.now;for(let o of e)o.k!=="snap"&&n.ev.length<4e3&&n.ev.push({f:n.at.length,k:o.k,x:o.x,y:o.y,z:o.z,m:o.m||0,j:o.j||0,p:o.p&&o.k==="crumble"?n.seen.get(o.p.id)??-1:-1});if(this.k++%2||n.full)return;n.at.push(n.n);let i=0,s=this.live||(this.live=new Set);s.clear();for(let o of t.W.pieces){if(o.kind==="guard")continue;let a=n.seen.get(o.id),l=a===void 0?null:n.t[a];!l||l.born!==o.born||l.hx!==o.hx?(l&&n.off.push([n.at.length-1,a]),l=Av(o),l.born=o.born,l.f0=n.at.length-1,l.dead=1e9,a=n.t.length,n.t.push(l),n.seen.set(o.id,a),this.put(n,a,o,l)):(l.dmg1=o.dmg,(Math.abs(o.x-l.x)+Math.abs(o.y-l.y)+Math.abs(o.z-l.z)>jd||Math.abs(o.qx-l.qx)+Math.abs(o.qy-l.qy)+Math.abs(o.qz-l.qz)+Math.abs(o.qw-l.qw)>jd)&&(l.y-o.y>.05&&(i+=o.m),this.put(n,a,o,l))),s.add(a)}for(let[o,a]of n.seen)s.has(a)||(n.t[a].dead=n.at.length-1,n.seen.delete(o));n.fall.push(i),n.n>Kd-900&&(n.full=!0)}put(t,e,n,i){let s=t.b,o=t.n++*jr;s[o]=e,s[o+1]=i.x=n.x,s[o+2]=i.y=n.y,s[o+3]=i.z=n.z,s[o+4]=i.qx=n.qx,s[o+5]=i.qy=n.qy,s[o+6]=i.qz=n.qz,s[o+7]=i.qw=n.qw}stop(t){if(this.on&&(this.on=!1,this.now.tons=t,t>=this.keep.tons)){let e=this.keep;this.keep=this.now,this.now=e}}forget(){this.keep.clear(),this.now.clear(),this.on=!1}span(){let t=this.keep.fall,e=t.length;if(e<20)return null;let n=0;for(let o of t)n=Math.max(n,o);if(n<1)return null;let i=t.findIndex(o=>o>n*.06),s=e-1;for(;s>i&&t[s]<n*.05;)s--;return[Math.max(0,i-14),Math.min(e-1,s+22)]}},Fa=class{constructor(t){this.T=t,this.pieces=[],this.rewind()}rewind(){let t=this.T;this.f=-1,this.e=0,this.acc=0,this.pieces.length=0;for(let e of t.t)e.on=!1,e.data.prop=e.prop}next(t){let e=this.T;if(this.f+1>=e.at.length)return!1;let n=++this.f,i=n+1<e.at.length?e.at[n+1]:e.n,s=e.b;for(let a of this.pieces)a.px=a.x,a.py=a.y,a.pz=a.z,a.pqx=a.qx,a.pqy=a.qy,a.pqz=a.qz,a.pqw=a.qw;for(let a=e.at[n]*jr,l=i*jr;a<l;a+=jr){let c=e.t[s[a]];c.x=s[a+1],c.y=s[a+2],c.z=s[a+3],c.qx=s[a+4],c.qy=s[a+5],c.qz=s[a+6],c.qw=s[a+7],c.on||(c.on=!0,c.px=c.x,c.py=c.y,c.pz=c.z,c.pqx=c.qx,c.pqy=c.qy,c.pqz=c.qz,c.pqw=c.qw,this.pieces.push(c))}let o=0;for(let a of this.pieces)a.dead>n?this.pieces[o++]=a:a.on=!1;for(this.pieces.length=o;this.e<e.ev.length&&e.ev[this.e].f<=n;){let a=e.ev[this.e++];t?.(a,a.p>=0?e.t[a.p]:null)}return!0}find(t){let e=t.tw;return(!e||e.tape!==this.T.uid)&&(e=this.T.t.find(n=>n.id===t.pid&&n.born===t.born)||{tape:0},e.tape=this.T.uid,t.tw=e),e.on?e:null}seek(t){for(this.rewind();this.f<t&&this.next(););for(let e of this.pieces)e.px=e.x,e.py=e.y,e.pz=e.z,e.pqx=e.qx,e.pqy=e.qy,e.pqz=e.qz,e.pqw=e.qw}};var ke=(r,t={})=>r.replace(/\{(\w+)\}/g,(e,n)=>t[n]),Ba=r=>Math.abs(r).toLocaleString("en-US"),lu=r=>ke($.won,{n:Ba(r)}),gt=(r,t,e)=>{let n=document.createElement(r);return t&&(n.className=t),e!=null&&(n.textContent=e),n},ce=(r,t,e,n)=>{let i=gt("button",r,t);return i.dataset.id=e,i.onclick=n,i},tr=(r,t="ic",e=24)=>{let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("viewBox",`0 0 ${e} ${e}`),n.setAttribute("class",t),n.setAttribute("aria-hidden","true"),n.innerHTML=r,n},Zd=r=>{let t=gt("span","stars");t.setAttribute("aria-label",r+" / 3");for(let e=0;e<3;e++)t.append(gt("i",e<r?"on":""));return t},is='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"',cu={ball:`<path ${is} d="M12 1v8"/><circle cx="12" cy="15.5" r="6.8" fill="currentColor"/><path d="M8.2 13.6a4.6 4.6 0 0 1 3-2.4" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>`,cut:`<circle cx="9" cy="14" r="7" fill="currentColor"/><circle cx="9" cy="14" r="2" fill="#fff" fill-opacity=".7"/><path ${is} d="M14.5 9.5 21 3M18 2.5 21.5 6"/>`,boom:`<rect x="3" y="8" width="4.6" height="13" rx="1.4" fill="currentColor"/><rect x="8.7" y="8" width="4.6" height="13" rx="1.4" fill="currentColor"/><rect x="14.4" y="8" width="4.6" height="13" rx="1.4" fill="currentColor"/><path d="M3 13.2h16v2.6H3z" fill="#fff" fill-opacity=".65"/><path ${is} d="M11 8c0-4 4-1.5 5-4s3-1.5 5-1"/>`,wire:`<path ${is} d="M2 20 12.5 9.5"/><path ${is} d="M13 9.5c-2-2.5-.4-6 2.8-6 3.4 0 5.2 3.6 3.4 6.2-1.3 1.9-3.3 1.5-3.3 3.8"/><circle cx="15.9" cy="16.8" r="1.4" fill="currentColor"/>`,claw:`<path ${is} d="M12 1v6M7 7h10M7 7c-5 4-4 10-1 14M17 7c5 4 4 10 1 14M12 7v9"/>`,view:`<path ${is} d="M3 21h18M4 4h16M7 4v17M17 4v17"/><path d="M10.5 7h3v11h-3z" fill="currentColor"/>`,pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>'},Jd=["#f2efe6","#f3b61f","#2e7dc2","#d8432b","#23262a"],$d=r=>tr(`<path d="M4 21a12 12 0 0 1 24 0z" fill="${Jd[r]}"/><path d="M13 9.6h6V21h-6z" fill="#fff" fill-opacity=".35"/><path d="M1.5 21h29v3.4h-29z" fill="${Jd[r]}"/><path d="M1.5 23h29v1.4h-29z" fill="#000" fill-opacity=".22"/>`,"helm",32),Ev=['<circle cx="16" cy="16" r="12"/><path class="l" d="M16 16v-8M16 16l5 3"/>','<circle cx="10" cy="11" r="6"/><circle cx="10" cy="11" r="2.2" class="h"/><path d="M13 13.5 26 26.5l-3 2-1.8-2-2 1.5-2-2.6z"/>','<path d="M7 7h15v19H7z"/><path class="l" d="M22 11c7 0 7 10 0 10M7 11h15"/>','<rect x="4" y="10" width="24" height="15" rx="4"/><path class="l" d="M4 16h24M12 10c0-5 8-5 8 0"/>','<path d="M12 9h8l4 19H8z"/><circle cx="16" cy="6" r="3.5"/><circle cx="16" cy="6" r="1.4" class="h"/>','<path d="M4 9h17l-2 3 2 3-2 3 2 3-2 2H4z"/><path class="l" d="M9 9v14"/>','<path d="M4 6h24v21H4z"/><path class="h" d="M7 9h18v11H7z"/><circle cx="12" cy="14" r="2"/><circle cx="20" cy="14" r="2"/>','<path d="M5 23a11 11 0 0 1 22 0z"/><path d="M3 24h26v3H3z"/><circle cx="16" cy="10" r="2.6"/>','<path d="M5 10h22v17H5z"/><path class="h" d="M9 14h14v3H9z"/><path class="l" d="M8 10l3-5h10l3 5"/>','<path d="M3 8h26v17H3z"/><path class="l" d="M7 13h18M7 17h10"/><circle cx="6" cy="22" r="1" class="h"/><circle cx="26" cy="22" r="1" class="h"/>','<path d="M3 11h26v12H3z"/><path class="l" d="M9 11V5M23 11V5M8 17h16"/>','<path d="M8 6h16v5H8zM10 11h12v14H10z"/><path class="l" d="M13 25v4M19 25v4M13 16l6 4"/>'],Tv='<path d="M13 28c-3-3-6-8-8-11-1.2-2 1.2-3.6 2.8-2l3.2 3.4V6.5c0-2.8 4-2.8 4 0V15l1-.2c.6-2 3.6-1.6 3.6.6 1-1.4 3.4-.8 3.4 1.2 1.2-.8 3 0 3 1.8 0 5-1 8-3 10.6z" fill="#fff" stroke="#1c1e20" stroke-width="1.6" stroke-linejoin="round"/>',Ha=class{constructor(t){this.root=t;let e=(a,l="div",c=t)=>{let h=gt(l,a);return c.append(h),h};this.hud=e("hud hide"),this.staffE=e("staff","div",this.hud),this.staffE.append(gt("i","pole")),this.goalE=e("goal","div",this.staffE),this.goalB=e("","b",this.goalE),this.nowE=e("now","div",this.staffE),this.nowB=e("","b",this.nowE);let n=e("head","div",this.hud);this.nameE=e("","b",n),this.parE=e("","small",n),this.right=e("right","div",this.hud),this.pauseB=ce("sq",null,"pause",()=>this.onpause?.()),this.pauseB.append(tr(cu.pause)),this.pauseB.setAttribute("aria-label",$.pause),this.right.append(this.pauseB),this.gE=e("guards","div",this.right),this.hintE=e("hint hide"),this.hintE.setAttribute("role","status"),this.toastE=e("toast"),this.noteE=e("memo hide"),this.labE=e("labs"),this.labs=[],this.handE=e("hand hide"),this.handE.append(tr(Tv,"",32)),this.ho=!0,this.pad=e("pad hide");let i=e("acts","div",this.pad);this.viewB=ce("view",$.view,"view",()=>this.onview?.()),this.viewB.prepend(tr(cu.view)),this.actB=ce("act hide","","act",null),i.append(this.viewB,this.actB),this.rail=e("rail","div",this.pad);let s=a=>{a.preventDefault();try{this.actB.setPointerCapture(a.pointerId)}catch{}this.onact?.(!0)},o=()=>this.onact?.(!1);this.actB.addEventListener("pointerdown",s);for(let a of["pointerup","pointercancel","lostpointercapture"])this.actB.addEventListener(a,o);this.actB.addEventListener("keydown",a=>{a.code==="Enter"&&!a.repeat&&this.onact?.(!0)}),this.actB.addEventListener("keyup",a=>{a.code==="Enter"&&this.onact?.(!1)}),this.rep=e("rep hide"),this.repB=e("","b",this.rep),this.repS=e("","small",this.rep),this.layer=e("")}play(t){this.hud.classList.toggle("hide",!t),this.pad.classList.toggle("hide",!t),t||(this.hint(""),this.hand(null),this.labels([]),this.noteE.classList.add("hide"))}calm(t){this.co!==t&&(this.co=t,this.pad.classList.toggle("calm",t))}name(t){this.nameE.textContent=t}view(t){this.viewB.classList.toggle("cur",t),this.viewB.setAttribute("aria-pressed",t)}tools(t,e,n,i,s){let o=Object.keys(t),a=o.join();this.tk!==a&&(this.tk=a,this.rail.replaceChildren(...o.map(l=>{let c=ce("tool",null,"tool-"+l,()=>this.ontool?.(l));return c.append(tr(cu[l]),gt("span","",$.tools[l]),gt("em")),c}))),o.forEach((l,c)=>{let h=this.rail.children[c];h.classList.toggle("cur",l===n),h.classList.toggle("out",!e[l]),h.setAttribute("aria-pressed",l===n),h.lastChild.textContent=e[l]}),this.parE.textContent=s?`${i} / ${s}`:"",this.parE.className=i>s?"over":"",s&&this.parE.setAttribute("aria-label",ke($.end.goal[2],{n:s}))}action(t){this.ak!==t&&(this.ak=t,this.actB.classList.toggle("hide",!t),this.actB.classList.toggle("fire",t==="fire"),t&&(this.actB.textContent=$[t]))}staff(t,e,n){let i=Math.round(t*10)+"/"+e+"/"+n;if(this.sk===i)return;this.sk=i;let s=Math.max(n*1.08,e*1.3),o=a=>(1-Math.min(1,Math.max(0,a/s)))*100;this.nowE.style.top=o(t)+"%",this.goalE.style.top=o(e)+"%",this.nowB.textContent=ke($.m,{n:Math.max(0,t).toFixed(1)}),this.goalB.textContent=ke($.m,{n:e}),this.nowE.classList.toggle("ok",t<=e),this.nowE.classList.toggle("near",Math.abs(o(t)-o(e))<13)}guards(t){let e=t.map(n=>n.id+Math.round(Math.max(0,n.hp)/n.max*20)).join();this.gk!==e&&(this.gk=e,this.gE.replaceChildren(...t.map(n=>{let i=gt("div",n.hp<=0?"dead":n.hp<n.max*.5?"bad":""),s=gt("i");return s.style.setProperty("--v",Math.max(0,n.hp/n.max)),i.append(gt("span","",$.guards[n.id]),s),i})))}hint(t){this.hk!==t&&(this.hk=t,this.hintE.classList.toggle("hide",!t),t&&(this.hintE.textContent=t))}hand(t,e,n){let i=t==null,s=i?"hand hide":"hand h-"+n;this.handE.className!==s&&(this.handE.className=s),i||(this.handE.style.transform=`translate(${t}px,${e}px)`)}labels(t){for(;this.labs.length<t.length;){let e=gt("span","lab");this.labE.append(e),this.labs.push(e)}this.labs.forEach((e,n)=>{let i=t[n],s=i?"lab "+i[3]:"lab hide";e.className!==s&&(e.className=s),i&&(e.textContent!==i[2]&&(e.textContent=i[2]),e.style.transform=`translate(${i[0]}px,${i[1]}px) translate(-50%,-50%)`)})}toast(t,e="",n=""){this.toastE.replaceChildren(gt("div","",t),gt("small","",e)),this.toastE.className="toast",this.toastE.offsetWidth,this.toastE.className="toast on "+n}note(t,e){this.noteE.classList.remove("hide"),this.noteE.replaceChildren(gt("b","",t),gt("p","",e)),clearTimeout(this.nt),this.nt=setTimeout(()=>this.noteE.classList.add("hide"),5200)}replay(t,e){this.rep.classList.toggle("hide",!t),t&&(this.repB.textContent=t,this.repS.textContent=e)}shift(t,e){let n=this.open;return e<1?t==="title"||t==="replay"?[0,0]:t==="end"&&n?[0,.24]:t==="brief"?[0,.16]:[0,.012]:t==="title"?[-.17,0]:n&&(t==="end"||t==="brief")?[.16,0]:[0,.075]}modal(t,e="modal"){if(this.layer.replaceChildren(),this.root.classList.toggle("modal-on",!!t),this.open=!!t,t){let n=gt("div",e);n.append(t),this.layer.append(n)}}sheet(t=""){let e=gt("div","sheet "+t);return e.append(gt("i","clip")),e}loading(t){this.modal(gt("div","",t),"load"),this.open=!1}title(t){let e=gt("div","titlebox"),n=gt("div"),i=gt("div"),s=t.save,o=s.items.filter(Boolean).length;if(n.append(gt("h1","",$.title),gt("p","",$.tagline)),s.job){let l=gt("div","meta"),c=gt("span","rk",t.rank);c.prepend($d(Math.max(0,$.ranks.indexOf(t.rank)))),l.append(c,gt("span","",lu(s.money)),gt("span","",ke($.best,{n:Ba(s.best)}))),i.append(l)}let a=ce("big",s.job?s.job>=Xe?s.daily===ns()?$.dailyDone:$.dailyBtn:ke($.startJob,{n:s.job+1}):$.startNew,"start",t.start);if(a.dataset.poglCard="start",i.append(a),s.job){let l=gt("div","two");l.append(ce("big sub",$.pick,"jobs",()=>this.jobs(t)),ce("big sub",`${$.book} ${o}/${Xe}`,"book",()=>this.book(t))),i.append(l)}else i.append(gt("p","keys",$.keys));e.append(n,i),this.modal(e,"tw")}ask(t,e,n,i,s){let o=this.sheet();o.append(gt("p","body",t),ce("big",n,"no",s),ce("big sub",e,"yes",i)),this.modal(o)}list(t,e){let n=document.createDocumentFragment(),i=t.save;return $.envs.forEach((s,o)=>{n.append(gt("h3","",s));let a=gt("div","list");qn.forEach((l,c)=>{if(l.env!==o)return;let h=ce("",$.jobs[c][0],(e?"y":"j")+c,()=>e?t.yard(c):t.go(c));h.disabled=c>i.job,e||h.append(Zd(i.stars[c])),a.append(h)}),n.append(a)}),n}jobs(t){let e=this.sheet(),n=t.save;e.append(gt("h2","",$.pick)),n.job>=Xe&&e.append(ce("big",n.daily===ns()?$.dailyDone:$.dailyBtn,"daily",()=>t.go("daily")),ce("big sub",$.yard,"yard",()=>{let i=this.sheet();i.append(gt("h2","",$.yard),gt("p","",$.yardSub),this.list(t,!0),ce("big stay",$.close,"ok",()=>this.jobs(t))),this.modal(i)})),e.append(this.list(t),ce("big sub",$.restart,"restart",()=>this.ask($.restartAsk,$.yes,$.no,t.restart,()=>this.jobs(t))),ce("big stay",$.close,"ok",()=>this.title(t))),this.modal(e)}item(t,e){let n=gt("div",e?"thing on":"thing");n.append(tr(e?Ev[t]:'<path class="l" stroke-dasharray="3 4" d="M5 5h22v22H5z"/>',"th",32));let i=gt("div");return i.append(gt("b","",e?$.items[t][0]:$.unknown),gt("span","",e?$.items[t][1]:$.jobs[t][0])),n.append(i),n}book(t){let e=this.sheet(),n=t.save;e.append(gt("h2","",$.book),gt("p","",ke($.bookSub,{n:n.items.filter(Boolean).length}))),$.items.forEach((i,s)=>e.append(this.item(s,n.items[s]))),e.append(ce("big stay",$.close,"ok",()=>this.title(t))),this.modal(e)}brief(t,e,n,i){return new Promise(s=>{let o=this.sheet("brief"),a=gt("ul","goals");i.forEach(l=>a.append(gt("li","",l))),o.append(gt("h2","",t),gt("p","body",n),gt("p","by",e),a,ce("big",$.startGo,"ok",()=>{this.modal(null),s()})),this.modal(o,"modal low")})}paused(t){let e=this.sheet();e.append(gt("h2","",$.pause),...$.help.map(n=>gt("p","",n)),gt("p","keys",$.keys),ce("big",$.resume,"resume",t.resume),ce("big sub",$.again,"again",t.again),ce("big sub",$.quit,"quit",t.quit)),this.modal(e)}fail(t,e,n,i){let s=this.sheet("fail");s.append(gt("h2","",t),gt("p","body",e),ce("big",$.again,"again",n),ce("big sub",$.end.home,"home",i)),this.modal(s,"modal low")}yardEnd(t){let e=this.sheet();e.append(gt("h2","",ke($.end.tons,{n:Ba(Math.round(t.tons))})),ce("big",$.again,"again",t.again),ce("big sub",$.end.home,"home",t.home)),this.modal(e,"modal low")}finale(t){return new Promise(e=>{let n=gt("div","titlebox end"),i=gt("div");i.append(gt("h1","",$.finale[t]),gt("p","",$.finaleSub[t])),n.append(i,ce("big",$.finaleBtn,"ok",()=>{this.modal(null),e()})),this.modal(n,"tw")})}result(t){return new Promise(e=>{let n=!0,i=o=>{this.modal(null),e(o)},s=()=>{let o=this.sheet("res"+(n?" first":"")),a=gt("div","rows"),l=gt("div","grade");l.append(gt("h2","",t.name),Zd(t.stars)),o.append(l);let c=gt("ul","goals");[[1,$.end.goal[0]],[t.v.safe,$.end.goal[1]],[t.v.few,ke($.end.goal[2],{n:t.par})]].forEach(([g,x])=>c.append(gt("li",g?"on":"no",x))),o.append(c,gt("p","body",t.say),gt("p","by",t.who));for(let[g,x,m]of t.rows){let p=gt("div",m);p.append(gt("span","",g),gt("span","",(x<0?"−":"")+lu(x))),a.append(p)}if(o.append(a),t.promoted){let g=gt("p","promo",ke($.end.promoted,{r:t.promoted}));g.prepend($d(Math.max(0,$.ranks.indexOf(t.promoted)))),o.append(g)}t.item!=null&&o.append(gt("h3","",$.found),this.item(t.item,!0));let h=this.layer.firstChild?.firstChild?.scrollTop||0,u=gt("div","stay");u.append(ce("big",$.end.next,"next",()=>i("next"))),o.append(u);let f=gt("div","ups");f.append(gt("h3","",$.end.shop+" · "+lu(t.save.money)));for(let g in Xn){let x=t.save.up[g],m=t.save.money>=Xn[g],p=gt("div","up"),y=gt("div");y.append(gt("b","",$.ups[g][0]),document.createTextNode($.ups[g][1]));let _=ce("",x?$.owned:ke(m?$.buy:$.need,{n:Ba(m?Xn[g]:Xn[g]-t.save.money)}),"up-"+g,()=>{t.buy(g),s()});_.disabled=!!x||!m,p.append(y,_),f.append(p)}o.append(f);let d=gt("div","two");if(d.append(ce("big sub",$.end.again,"redo",()=>i("again")),ce("big sub",$.end.replay,"replay",()=>{this.modal(null),t.replay().then(s)}),ce("big sub wide",$.end.home,"home",()=>i("home"))),o.append(d),this.modal(o,"modal low"),o.scrollTop=h,n){for(let g=1;g<=t.stars;g++)setTimeout(()=>t.star(g),200+g*260);n=!1}};s()})}};var fu=(r=0,t=0,e=0)=>new P(r,t,e),Va=1/60,Cn=(r,t,e)=>Math.min(e,Math.max(t,r)),Rv=r=>r*r*(3-2*r),hu=new Set(["col","post","leg","pier","ring","shell","bent","truss","brace","lat","hub","spoke","rim","fence","cap","wood"]),Cv={ball:"ball",cut:"cut",load:"cut",dust:"cut",boom:"boom",wire:"cut",delay:"boom",claw:"claw"},ss=fu(),p1=fu(),m1=fu(),uu=new va,Qd=new wt,Ga=class{constructor({W:t,renderer:e,camera:n,ui:i,audio:s,store:o}){Object.assign(this,{W:t,renderer:e,camera:n,ui:i,audio:s,store:o}),this.state="load",this.fx=new Na(t,s),this.rig=new Yr(t),this.rec=new ka,this.keys={},this.site=null,this.idx=0,this.t=0,this.acc=0,this.al=1,this.ts=1,this.cost=4,this.view=!1,this.vx=0,this.g=null,this.tool=null,this.frame=0,this.touch=!1,this.count=0,this.cam={yaw:.5,pitch:.3,dist:30,x:0,y:3,z:0},this.to={...this.cam},this.lab=[],this.music=null,i.ontool=a=>this.pick(a),i.onview=()=>this.look(!this.view),i.onpause=()=>this.pause(),i.onact=a=>this.action(a),this.hl=a=>this.g?.hit===a||this.site.cutting?.p===a?1.4:!this.xr||a.body&&!a.body.fixed&&a.body.m<this.site.total*.1?0:hu.has(a.kind)&&!a.level?Cn(a.load*1.5,.04,1):a.level?0:-1}get S(){return this.store.data}jobOf(t){return t==="front"?Vd:t==="daily"?Gd(ns()):this.free?{...qn[t],tools:{ball:9,cut:9,boom:12,wire:3,claw:6},teach:null}:qn[t]}name(t){return t==="daily"?$.dailyJob:$.jobs[t]}fresh(){let t=this.S.up,e=this.job;this.site=new La(e,{gear:{ball:t.ball2?2:t.ball1?1:0,pull:t.winch?180:120,net:t.net},more:{cut:t.blade?2:0,boom:t.boom?2:0}}),this.dirty=!0}async stage(t,e=!1){this.idx=t,this.free=e,this.job=this.jobOf(t),this.fresh(),this.S.up.water?this.fx.wet=!0:this.fx.wet=!1,await this.W.stage(this.site),this.ready(),this.snap()}ready(){this.dirty=!1,this.rig.set(this.site,this.S.up),this.rec.forget(),this.fx.reset(),this.play_=null,this.acc=0,this.ts=1,this.slow=0,this.count=0,this.over=0,this.g=null,this.hintDone={},this.said="",this.dustN=0,this.fell=0,this.handP=null}base(){let t=this.camera.aspect,e=t<1&&this.job.por,n=e||this.job.cam,i=e?Cn(.46/t,.92,1.3):t<1?Cn(.51/t,1,1.42):1;return{yaw:n[0],pitch:n[1],dist:n[2]*i,x:n[3],y:n[4]+(t<1?0:.5),z:0}}snap(){this.to=this.base(),this.cam={...this.to}}front(){let t=this.S.job;return t>=Xe?"daily":t||"front"}attract(t){if(this.idx!=="front"||this.demo>2||matchMedia("(prefers-reduced-motion: reduce)").matches)return;this.at=(this.at||0)+t;let e=this.site;this.at>3.2&&!this.shot&&(this.shot=1,Xd(e,Da.apart[0])),this.shot===1&&this.at>15&&(this.shot=2),this.shot===2&&this.at>4&&(this.shot=3,this.store.shade(!0),setTimeout(()=>{this.state==="title"&&(this.demo=(this.demo||0)+1,this.fresh(),this.W.reset(this.site),this.ready(),this.W.line.visible=this.W.arrow.visible=!1,this.at=this.shot=0,this.store.shade(!1))},300))}title(){this.state="title",this.at=this.shot=0,this.fx.quiet=0,this.view=!1,this.W.line.visible=!1,this.W.arrow.visible=!1,this.ui.play(!1),this.to=this.base(),this.to.dist*=1.04,this.to.yaw=this.base().yaw,this.amb();let t=this.S;this.ui.title({save:t,rank:this.store.rank(),start:()=>this.go(t.job<Xe?t.job:"daily"),go:e=>this.go(e),yard:e=>this.go(e,!0),restart:()=>{this.store.reset(),this.stage("front").then(()=>this.title())}})}amb(){let t=this.job.env;this.ambOn!==t&&(this.ambOn!=null&&this.audio.stop("amb"+this.ambOn),this.ambOn=t,this.wantAmb=!0),this.heard&&this.wantAmb&&(this.wantAmb=!1,this.audio.loop("amb"+t,.5),this.music||(this.music="music",this.audio.loop("music",.22)))}async go(t,e=!1){this.heard=!0,this.audio.play("blip",.5),this.ui.modal(null),this.state="load";let n=e?null:t;(this.idx!==t||this.free!==e||this.dirty||this.site.used||this.state==="end")&&(this.store.shade(!0),await new Promise(i=>setTimeout(i,240)),await this.stage(t,e),this.store.shade(!1)),this.amb(),await this.begin(n)}async begin(){this.fx.quiet=1;let t=this.idx,e=this.job,n=this.name(t),i=!this.S.job&&t===0;this.W.line.visible=!0,this.W.arrow.visible=!!e.arrow,this.store.stage("playing");let s=this.base();this.cam={...s,yaw:s.yaw-.7,dist:s.dist*1.25,pitch:s.pitch+.12},this.to=s,!i&&!this.free&&(this.state="brief",await this.ui.brief(n[0],n[1],n[2],[$.end.goal[0]+" ("+ke($.m,{n:e.line})+")",$.end.goal[1],ke($.end.goal[2],{n:e.par})])),this.start(),i&&this.ui.note(n[1],n[2]),t!=="daily"&&t+1<Xe&&qn[t+1].env!==e.env&&setTimeout(()=>this.W.preload(qn[t+1].env),6e3)}start(){this.state="play",this.W.line.visible=!0,this.ui.play(!0),this.ui.name(this.free?$.free:this.name(this.idx)[0]),this.offed=!1,this.look(!1,!0),this.pick(Cv[this.job.teach]||Object.keys(this.job.tools)[0],!0),this.bars()}again(){this.fx.quiet=1,this.state!=="load"&&(this.audio.play("rewind",.5),this.ui.modal(null),this.fresh(),this.W.reset(this.site),this.ready(),this.to=this.base(),this.start())}pause(){this.state==="play"&&(this.state="pause",this.audio.play("blip",.4),this.ui.paused({resume:()=>{this.ui.modal(null),this.state="play"},again:()=>this.again(),quit:()=>this.home()}))}async home(){this.ui.modal(null),this.ui.play(!1),this.store.submit(),this.store.shade(!0),this.state="load",await new Promise(t=>setTimeout(t,240)),await this.stage(this.front()),this.store.shade(!1),this.title()}pick(t,e){this.state!=="play"&&!e||!t||!(t in this.job.tools)||(this.tool=this.tool===t&&!e?null:t,e||(this.audio.play("blip",.4),this.hintDone.pick=1),this.tool==="cut"||this.tool==="boom"?this.offed||this.look(!0,!0):this.auto&&this.look(!1),this.bars())}look(t,e){!e&&this.state==="play"&&this.view&&!t&&(this.offed=!0),t&&!e&&(this.offed=!1),this.auto=t&&e,this.view=t,this.ui.view(t)}bars(){let t=this.site,e=t.wire;this.ui.tools(this.job.tools,t.tools,this.tool,t.used,this.free?0:this.job.par);let n=this.count>0?null:t.charges.length&&!t.fired?"fire":e&&!e.done?"reel":null;this.ui.action(n),this.act=n}action(t){this.state==="play"&&(this.act==="fire"&&t&&!this.count?(this.count=1.35,this.beep=0,this.ui.action(null),this.look(!1),this.auto=!1,this.g=null):this.act==="reel"&&(this.site.winch(t),t?this.audio.loop("winch",.5):this.audio.stop("winch")))}hitAt(t,e){let n=innerWidth,i=innerHeight,s=this.view,o=l=>!l.ball&&(!s||l.kind==="guard"||l.level>0||hu.has(l.kind)),a=this.touch?[0,12,24]:[0,7];for(let l of a)for(let c=0;c<(l?8:1);c++){let h=c*.7854;Qd.set((t+Math.cos(h)*l)/n*2-1,1-(e+Math.sin(h)*l)/i*2),uu.setFromCamera(Qd,this.camera);let u=uu.ray.origin,f=uu.ray.direction,d=this.site.W.ray(u.x,u.y,u.z,f.x,f.y,f.z,o);if(d&&d.p.kind!=="guard")return{p:d.p,x:d.x,y:d.y,z:d.z,nx:d.nx,ny:d.ny,nz:d.nz}}return null}flat(t,e){let n=Math.sin(this.cam.yaw),i=Math.cos(this.cam.yaw);return[i*t+n*e,-n*t+i*e]}down(t,e){if(this.state==="replay")return this.skip();if(this.state!=="play")return;this.heard=!0;let n=this.tool,i=this.site,s=n&&!this.count&&!i.fired?this.hitAt(t,e):null;if(this.g={k:"orbit",x:t,y:e,lx:t,ly:e,t:0,m:0},!s||s.p.tag==="floor"){this.g.miss=!!n;return}if(!(i.tools[n]>0)&&!(n==="boom"&&i.charges.some(o=>o.p===s.p))){this.g.none=!0;return}n==="ball"&&i.ball||n==="claw"&&i.claw||n==="wire"&&i.wire&&!i.wire.done||(Object.assign(this.g,{k:n,h:s,hit:s.p}),n==="cut"?i.cut(s.p)&&(this.audio.loop("saw",.5),this.bars()):(n==="ball"||n==="wire")&&this.audio.play("creak",.35))}move(t,e){let n=this.g;if(!n)return;let i=t-n.lx,s=e-n.ly;if(n.lx=t,n.ly=e,n.m=Math.max(n.m,Math.hypot(t-n.x,e-n.y)),((n.k==="boom"||n.k==="claw")&&n.m>9||n.k==="cut"&&n.m>26&&this.site.cutting)&&(n.k==="cut"&&this.uncut(),n.k="orbit",n.hit=null),n.k==="orbit"&&n.m>5&&this.orbit(i,s),n.k==="ball"||n.k==="wire"){let o=t-n.x,a=e-n.y,l=Math.hypot(o,a);n.pw=Cn(l/Math.min(170,innerHeight*.22),0,1),l>10&&([n.dx,n.dz]=this.flat(o/l,a/l),n.k==="ball"&&(n.dx*=-1,n.dz*=-1))}}up(t){let e=this.g;if(this.g=null,!e||this.state!=="play")return;let n=this.site,i=e.h;if(e.k==="cut")this.uncut();else{if(t)return;if(e.k==="ball")e.pw>.16?n.swing(i.x,i.y,i.z,e.dx,e.dz,e.pw)&&(this.audio.play("swing",.4+e.pw*.5),this.rec.start(),this.bars(),this.hintDone.ball=1):this.say("ball",2.4);else if(e.k==="wire"){let[s,o]=e.pw>.14?[e.dx,e.dz]:this.job.arrow||this.flat(0,1),a=this.job.arrow;if(a){let l=Math.hypot(...a);(s*a[0]+o*a[1])/l>.86&&([s,o]=[a[0]/l,a[1]/l])}n.hook(i.p,s,o)&&(this.audio.play("clank",.6),this.hintDone.wire=1,this.bars())}else if(e.k==="claw")n.grab(i.p)&&(this.audio.play("creak",.5),this.bars());else if(e.k==="boom"){let s=n.charges.find(a=>a.p===i.p),o=this.S.up.fuse?2:1;if(s)s.d+.2>o+.01?(n.unmark(s),this.audio.play("blip",.3)):(s.d=Math.round((s.d+.2)*10)/10,this.audio.play("click",.5));else{let a=n.mark(i.p);a&&(Yr.stick(a,i),a.d=0,this.audio.play("place",.6))}this.bars()}else e.m<9&&(e.none?(this.audio.play("buzz",.4),this.say("none",1.8)):e.miss&&this.say("far",1.8))}}uncut(){let t=this.site;t.cutting&&(t.cutting=null,t.tools.cut++,t.used--,this.say("cut",2)),this.audio.stop("saw"),this.bars()}orbit(t,e){let n=3.4/Math.min(innerWidth,900);this.to.yaw-=t*n*(innerWidth<900?1:1.1),this.to.pitch=Cn(this.to.pitch+e*n*.8,.03,1.25),this.hintDone.orbit=1}zoom(t){if(this.state==="play"){let e=this.base().dist;this.to.dist=Cn(this.to.dist*(1+t),e*.4,e*1.35)}}press(t,e){if(this.state==="replay"&&e&&(t==="Space"||t==="Enter"||t==="Escape"))return this.skip(),!0;if(this.state==="pause"&&e&&t==="Escape")return this.ui.modal(null),this.state="play",!0;if(this.state!=="play")return!1;this.keys[t]=e;let n=/^(?:Digit|Numpad)([1-5])$/.exec(t);if(t==="Space")return this.action(e),!0;if(!e)return!1;if(n){let i=Object.keys(this.job.tools)[+n[1]-1];return i&&this.pick(i),!0}return t==="KeyV"?(this.look(!this.view),!0):t==="KeyR"?(this.again(),!0):t==="KeyP"||t==="Escape"?(this.pause(),!0):t.startsWith("Arrow")}say(t,e=3){this.tell={k:t,t:e}}hint(){if(this.tell)return $.hint[this.tell.k];if(this.free||this.S.stars[this.idx]||this.over)return"";let t=this.site,e=this.job.teach,n=this.hintDone;if(t.state==="move"||t.ball||t.cutting||t.claw||this.count)return"";let i=t.charges.length;return i>=2&&!t.used0&&(e==="boom"||e==="delay"&&t.charges.some(s=>s.d))?$.hint.fire:e==="ball"?t.used?t.used===1&&!n.orbit?$.hint.orbit:t.used<3?$.hint.more:"":$.hint.ball:e==="cut"?t.used===0?$.hint.cut:t.used<4?$.hint.lay:"":e==="load"&&t.used<2?$.hint.load:e==="dust"&&t.used<2?$.hint.dust:e==="boom"&&i<2&&t.used<3?$.hint.boom:e==="wire"?t.wire?t.wire.done?"":$.hint.reel:t.used<2?$.hint.axle:$.hint.wire:e==="delay"&&t.used<6?$.hint.delay:e==="claw"&&t.used<6?$.hint.claw:this.job.order&&t.used<7?$.hint.order:this.job.last&&t.used<9?$.hint.last:""}hand(){let t=this.site,e=this.job;if(this.free||this.S.stars[this.idx]||this.g||t.used||t.state==="move"||!Da[e.id]||this.idx>5)return this.ui.hand(null);let n=Da[e.id][0],i=n[0]==="boom"?n[1]:n.slice(1);if(n[0]!==this.tool)return this.ui.hand(null);let s=this.handP||(this.handP=$s(t,i[0],i[1],i[2]));if(!s.on)return this.ui.hand(null);ss.set(s.x,s.y,s.z).project(this.camera),this.ui.hand((ss.x*.5+.5)*innerWidth,(.5-ss.y*.5)*innerHeight,n[0])}update(t){if(this.t+=t,this.frame++,this.state==="load"&&!this.site)return;let e=this.site,n=this.W;this.tell&&(this.tell.t-=t)<=0&&(this.tell=null),this.state==="title"&&this.attract(t),this.state==="replay"?this.replayTick(t):this.state!=="pause"&&this.sim(t),this.fx.tick(t),this.move_=this.state==="replay"||e.state==="move";let i=this.g,s=i?.k==="ball"&&i.pw>.05?e.aim(i.h.x,i.h.y,i.h.z,i.dx,i.dz,i.pw):null;if(this.rig.update(t,this.al,{aim:s,tool:this.state==="title"?"ball":this.tool,yaw:this.cam.yaw}),n.mark.visible=!!i?.h&&(i.k==="ball"||i.k==="wire"),n.mark.visible){let o=i.h;n.mark.position.set(o.x+o.nx*.05,o.y+o.ny*.05,o.z+o.nz*.05),n.mark.quaternion.copy(this.camera.quaternion),n.mark.scale.setScalar(1+.12*Math.sin(this.t*9))}this.dots(s,i),this.camera_(t),n.tick(this.state==="pause"?0:t*this.ts),this.big=Math.max(0,(this.big||0)-t*this.ts),this.xr=this.view&&!this.big&&!this.count&&this.state==="play",n.mods.u.xray.value=this.xr?1:0,this.ui.calm(this.big>0&&e.state==="move"&&!e.ball&&this.state==="play"&&!(e.wire&&!e.wire.done)),n.flashL.intensity=this.fx.flash*900,n.line.material.uniforms.ok.value=this.fell&&e.now<=this.job.line?1:0,this.state==="play"&&this.hud(t),this.amb()}dots(t,e){let n=this.W.dots,i=0,s=new Ot;if(t)for(let o=0;o<12;o++){let a=o/11,l=t.th*(1-a);s.makeTranslation(t.px-t.dx*t.L*Math.sin(l),Math.max(.2,t.py-t.L*Math.cos(l)),t.pz-t.dz*t.L*Math.sin(l)),n.setMatrixAt(i++,s)}else if(e?.k==="wire"&&e.pw>.14)for(let o=0;o<14;o++)s.makeTranslation(e.h.x+e.dx*o*.9,Math.max(.4,e.h.y*(1-o/14)),e.h.z+e.dz*o*.9),n.setMatrixAt(i++,s);(n.count||i)&&(n.count=i,n.instanceMatrix.needsUpdate=!0)}sim(t){let e=this.site;if(this.count>0){this.count-=t;let s=Math.ceil(this.count/.45);s!==this.beep&&this.count>0&&(this.beep=s,this.audio.play("beep",.55),this.ui.toast(String(s),"","cnt")),this.count<=0&&(this.count=0,this.rec.start(),e.fire(),this.bars())}this.slow>0?(this.slow-=t,this.ts=this.slow>.9?.3:.3+.7*Rv(1-Math.max(0,this.slow)/.9)):this.ts=1,this.acc+=t*this.ts;let n=0,i=this.cost>9?2:4;for(;this.acc>=Va&&n<i;){this.acc-=Va,n++;let s=performance.now();e.step();let o=performance.now()-s;if(this.cost+=(o-this.cost)*.1,this.eat(),this.state!=="play")break}if(this.acc>Va&&(this.acc=0),this.al=e.state==="move"||e.ball?Cn(this.acc/Va,0,1):1,e.cutting&&this.frame%2){let s=e.cutting.p,o=Math.sin(this.cam.yaw),a=Math.cos(this.cam.yaw),l=Math.min(s.hx,s.hz)+.1;this.fx.spark(s.x+o*l,s.y,s.z+a*l,4,o,a)}e.wire?.on&&!e.wire.done&&this.frame%7===0&&this.fx.say("creak",.25,.7),e.state==="move"&&this.S.up.water&&this.rig.spray(1),this.over>0&&(this.over-=t)<=0&&(this.over=0,this.finish())}eat(){let t=this.site,e=t.W;t.state==="move"&&!this.rec.on&&!this.wasMove&&this.rec.start(),this.wasMove=t.state==="move",this.rec.step(t,t.events);let n=0,i=null;for(let s of e.bodies)!s.fixed&&s.vy<-2.2&&(n+=s.m,s.m>.3&&Math.random()*n<s.m&&(i=s));if(n>Math.max(1.2,t.total*.025)&&(this.big=1.6),i&&n>1.5&&this.fx.front(i.p[Math.random()*i.p.length|0],n),this.job.roll||this.job.lay){let s=null;if(t.state==="move")for(let a of e.bodies)!a.fixed&&!a.p[0].ball&&a.m>t.total*.12&&(!s||a.m>s.m)&&(s=a);let o=this.job.cam;(s||t.state==="idle")&&(this.to.x=o[3]+(s?Cn(s.x,-16,22)*.5:0),this.to.z=s?Cn(s.z,-10,10)*.4:0)}if(n>Math.max(3,t.total*.16)&&!this.slowed&&(this.slowed=!0,this.slow=2.1,this.state==="play"&&this.audio.play("rumble",Cn(.35+t.total/500,.4,1))),n>1&&(this.fx.shake=Math.max(this.fx.shake,Cn(n/260,0,.45))),t.state==="move"){let s=e.pieces.length,o=(this.di=(this.di+7)%Math.max(1,s))|0;for(let a=0;a<7;a++){let l=e.pieces[(o+a)%s];l&&!l.fixed&&l.body&&!l.body.fixed&&!l.ball&&(l.dust=Math.min(.8,(l.dust||0)+(l.y<2?.05:.02)),l.body.vy<-3&&l.m>.4&&Math.random()<.3&&this.fx.dust(l.x,l.y,l.z,l.body.vx*.3,l.body.vy*.25,l.body.vz*.3,1.6,.5,1.6,.5,1))}}for(let s of t.events)if(s.k==="settled")this.settled(s);else if(this.fx.event(s),s.k==="cutdone")this.audio.stop("saw"),this.bars(),this.g?.k==="cut"&&(this.g=null);else if(s.k==="guard"){if(this.state!=="play")continue;this.ui.toast($.guards[s.g.id]+" −"+Math.round(s.d/s.g.max*100)+"%","","bad"),s.dead&&(this.slow=1.6,this.over||(this.over=1.7))}else s.k==="wireoff"?(this.audio.stop("winch"),this.audio.play("clank",.5),this.bars()):s.k==="boom"&&this.bars();!t.fired&&this.act===null&&t.wire&&!t.wire.done&&this.bars()}settled(t){let e=this.site;if(this.rec.stop(t.tons),this.wasMove=!1,this.slowed=!1,this.state==="title"){this.shot===1&&(this.shot=2,this.at=0);return}t.tons>e.total*.16&&this.look(!1,!0),this.audio.stop("winch"),this.fell=1,this.dustN=this.fx.dustN,this.bars(),t.tons>1.5&&this.ui.toast(ke($.end.tons,{n:Math.round(t.tons)}),"",""),this.free||this.store.tons(Math.round(t.tons));let n=e.verdict();if(!this.over){if(this.free){e.now<1.5&&(this.over=.8);return}n?.end?this.over=n.ok?.7:.5:t.tons>Math.max(2,e.total*.1)&&this.say("more",2.6)}}async finish(){let t=this.site;if(this.state!=="play")return;if(this.ui.modal(null),this.audio.stop("saw"),this.audio.stop("winch"),this.free)return this.state="end",this.ui.play(!1),await this.replay(),this.ui.yardEnd({again:()=>this.again(),home:()=>this.home(),tons:t.best});(t.now===void 0||t.state==="move")&&t.tally();let e=t.verdict()||{ok:!1,why:"high"};if(this.rec.on&&this.rec.stop(0),!e.ok){this.state="end",this.ui.play(!1),this.audio.play("fail",.6);let n=t.guards.find(i=>i.hp<=0);return this.ui.fail(e.why==="guard"?ke($.fail.guard,{g:$.guards[n.id]}):e.why==="keep"?$.fail.keep:ke($.fail.high,{n:Math.max(.1,t.now-this.job.line).toFixed(1)}),$.fail[e.why+"S"],()=>this.again(),()=>this.home())}this.ui.play(!1),this.state="end",await this.replay(),await this.pay(e)}async pay(t){let e=this.S,n=this.site,i=this.idx,s=this.job,o=i==="daily"?e.daily===ns()?1:0:e.stars[i],a=o?.4:1,l=y=>Math.round(y),c=n.guards.reduce((y,_)=>y+(1-_.hp/_.max),0),h=this.store.rank(),u=[[$.end.pay,l(s.pay*a)]];t.safe&&u.push([$.end.safe,l(s.pay*.25*a)]),t.few&&u.push([$.end.few,l(s.pay*.25*a)]),u.push([ke($.end.tons,{n:l(n.best)}),l(Math.min(120,n.best*.3)*a)]),c>.02&&u.push([$.end.fix,-l(s.pay*.2*Math.min(2,c)),"red"]),!e.up.water&&n.total>60&&u.push([$.end.dust,-l(s.pay*.1*a),"red"]);let f=u.reduce((y,_)=>y+_[1],0);u.push([$.end.total,f,"sum"]),e.money=Math.max(0,e.money+f);let d=null;i==="daily"?e.daily=ns():(!o&&!e.items[i]&&(e.items[i]=1,d=i),e.stars[i]=Math.max(o,t.stars),e.job===i&&(e.job=i+1)),this.store.write(),this.audio.play("fanfare",.7);let g=this.store.rank(),x=this.name(i),m=i!=="daily"&&!o&&(i+1===Xe||qn[i+1].env!==s.env),p=await this.ui.result({name:x[0],who:x[1],say:x[3],stars:t.stars,v:t,par:s.par,rows:u,item:d,promoted:g!==h?g:"",save:e,buy:y=>{e.up[y]||e.money<Xn[y]||(e.money-=Xn[y],e.up[y]=1,this.audio.play("coin",.7),this.dirty=!0,this.store.write())},replay:()=>this.replay().then(()=>{this.state="end"}),star:y=>this.audio.play("star"+y,.6)});if(m&&(this.audio.play("page",.5),await this.ui.finale(s.env)),p==="again")return this.store.shade(!0),await this.stage(i),this.store.shade(!1),this.begin();if(p==="home"||i==="daily"||e.job>=Xe&&i===Xe-1)return this.home();this.go(i+1<Xe?i+1:"daily")}replay(){let t=this.rec.span();return t?new Promise(e=>{let[n,i]=t,s=i-n,o=Math.min(s,84);this.state="replay",this.look(!1),this.R={p:new Fa(this.rec.keep),shots:[0,1,2].map(a=>[Math.round(n+(s-o)*a/2),o]),i:-1,done:e},this.fx.quiet=.55,this.W.line.visible=!1,this.W.arrow.visible=!1,this.nextShot()}):Promise.resolve()}nextShot(){let t=this.R;if(++t.i>=3){this.endReplay();return}let[e,n]=t.shots[t.i];for(this.W.clear(),this.fx.reset(),t.p.seek(Math.max(-1,e-20));t.p.f<e&&this.film();)this.W.tick(1/30);this.fx.shake=0,t.acc=0,t.f0=e,t.end=e+n,t.t=0,this.ui.replay($.replay[t.i],$.skip);let i=this.base(),s=this.job,o=this.site.top0,a=this.camera.aspect<1,l=[{yaw:i.yaw-1,pitch:.06,dist:i.dist*.8,x:i.x,y:o*.42,z:0,vy:.1},{yaw:i.yaw+.85,pitch:.62,dist:i.dist*.9,x:i.x,y:o*.25,z:0,vy:-.12},{yaw:i.yaw+.1,pitch:.1,dist:i.dist*(a?.7:.55),x:i.x,y:o*.3,z:0,vy:.16}][t.i],c=s.crane&&this.W.crane.visible?Math.atan2(s.crane[0],s.crane[1]):9,h=Math.atan2(Math.sin(l.yaw-c),Math.cos(l.yaw-c));if(c<9&&t.i!==1&&Math.abs(h)<.7){let u=h<0?-1:1;l.yaw=c+u*.7,l.vy=u*Math.abs(l.vy)}t.vy=l.vy,this.to=l,this.cam={...l},s.env===3&&(l.pitch=Math.max(.08,l.pitch))}film(){let t=this.R.p;if(!t.next((i,s)=>this.fx.event(i,s)))return!1;let e=0,n=null;for(let i of t.pieces)i.py-i.y>.075&&(e+=i.m,i.m>.3&&Math.random()*e<i.m&&(n=i));return n&&e>1.5&&(this.fx.front(n,e),this.fx.front(n,e)),!0}replayTick(t){let e=this.R;for(e.t+=t,this.ts=e.i===2?.38:.55,e.acc+=t*30*this.ts;e.acc>=1;)if(e.acc-=1,e.p.f>=e.end||!this.film()){this.nextShot();return}this.al=e.acc,this.to.yaw+=e.vy*t,this.cam.yaw=this.to.yaw}skip(){this.R&&this.R.t>.25&&this.endReplay()}endReplay(){let t=this.R;this.R=null,this.fx.quiet=1,this.ui.replay(null),this.to=this.base(),this.al=1,this.ts=1,this.state="end",t.done()}camera_(t){let e=this.to,n=this.cam,i=1-Math.exp(-(this.state==="play"?9:2.6)*t),s=this.keys;this.state==="play"&&(e.yaw+=((s.ArrowRight?1:0)-(s.ArrowLeft?1:0))*t*1.5,e.pitch=Cn(e.pitch+((s.ArrowUp?1:0)-(s.ArrowDown?1:0))*t,.03,1.25)),this.state==="title"&&(e.yaw=this.base().yaw+Math.sin(this.t*.12)*.35);for(let p in e)p in n&&(n[p]+=(e[p]-n[p])*i);let o=n.x,a=n.y,l=n.z,c=this.camera,h=this.ui.shift(this.state,c.aspect),u=Math.cos(n.pitch),f=Math.sin(n.yaw),d=Math.cos(n.yaw),g=n.dist;c.position.set(o+f*u*g,Math.max(1.2,a+Math.sin(n.pitch)*g),l+d*u*g);let x=this.fx.shake;if(x>.004){let p=x*g*.012;c.position.x+=(Math.random()-.5)*p,c.position.y+=(Math.random()-.5)*p,c.position.z+=(Math.random()-.5)*p}c.lookAt(o,a,l);let m=c.aspect<1?50:42;if(c.fov!==m||this.lx_!==h[0]||this.ly_!==h[1]||this.la!==c.aspect){c.fov=m,this.lx_=h[0],this.ly_=h[1],this.la=c.aspect;let p=1e3*c.aspect,y=1e3;h[0]||h[1]?c.setViewOffset(p,y,h[0]*p,h[1]*y,p,y):c.clearViewOffset(),c.updateProjectionMatrix()}}hud(t){let e=this.site,n=this.ui;this.topT=(this.topT||0)+t,this.topT>.1&&(this.topT=0,this.nowTop=e.state==="move"||e.used?e.top():e.top0,n.staff(this.nowTop,this.job.line,e.top0),n.guards(e.guards)),n.hint(this.hint()),this.hand();let i=this.lab;i.length=0;let s=(o,a,l,c=0)=>{ss.set(o.x,o.y+c,o.z).project(this.camera),ss.z<1&&i.push([(ss.x*.5+.5)*innerWidth,(.5-ss.y*.5)*innerHeight,a,l])};if(!e.fired&&!this.count)for(let o of e.charges)s(o.p,o.d?o.d.toFixed(1):"0","ch");if(this.view&&this.S.up.scan&&e.state!=="move"){let o=this.top8||(this.top8=[]);o.length=0;for(let a of e.W.pieces)!a.level&&hu.has(a.kind)&&a.load>.12&&a.body?.fixed&&o.push(a);o.sort((a,l)=>l.load-a.load);for(let a=0;a<Math.min(8,o.length);a++)e.charges.some(l=>l.p===o[a])||s(o[a],Math.min(99,Math.round(o[a].load*100))+"%","ld")}n.labels(i)}render(){let t=this.renderer,e=this.W;if(!this.site)return;(this.move_||this.site.ball||this.g?.k==="ball"||this.site.cutting||this.site.claw?!e.low||this.frame%2:this.frame%6===0)&&(t.shadowMap.needsUpdate=!0),e.pm.uniforms.h.value=t.domElement.height/(2*Math.tan(this.camera.fov*.00873)),this.state==="replay"&&this.R?e.draw(this.al,this.camera,this.R.p.pieces,null,i=>this.R.p.find(i)):e.draw(this.al,this.camera,this.site.W.pieces,this.hl),t.render(e.scene,this.camera)}};var On=globalThis.pogl,zn=On?.performance,er=On?.kit,xn=document.getElementById("game"),ja=document.getElementById("shade"),mu=new Ha(document.getElementById("ui"));document.title=$.title;xn.setAttribute("aria-label",$.title);mu.loading($.loading);ja.style.opacity=.35;var Kr=new Map,Iv={play(r,t=1){if(On?.audio)On.audio.play(r,{volume:t,loop:!1});else{let e=new Audio(`assets/${r}.wav`);e.volume=Math.min(1,t),e.play().catch(()=>{})}},loop(r,t=1){if(this.stop(r),On?.audio)On.audio.play(r,{volume:t,loop:!0}),Kr.set(r,null);else{let e=new Audio(`assets/${r}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),Kr.set(r,e)}},stop(r){if(!Kr.has(r))return;On?.audio&&On.audio.stop(r);let t=Kr.get(r);t&&t.pause(),Kr.delete(r)}},pu=()=>({v:1,job:0,money:0,best:0,daily:0,stars:Array(Xe).fill(0),items:Array(Xe).fill(0),up:Object.fromEntries(Object.keys(Xn).map(r=>[r,0]))}),Wa=(r,t=1e9)=>Number.isInteger(r)&&r>=0?Math.min(t,r):0,Pv=r=>{let t=pu();t.job=Wa(r.job,Xe);for(let e of["money","best","daily"])t[e]=Wa(r[e]);t.stars=t.stars.map((e,n)=>Wa(r.stars?.[n],3)),t.items=t.items.map((e,n)=>Wa(r.items?.[n],1));for(let e in t.up)t.up[e]=r.up?.[e]?1:0;return t},du=!1,Ya=!1,qa=0,Xa=!1,Zr={data:pu(),async load(){if(!On?.load)return!0;try{let r=await On.load();if(Ya)return r==null&&(du=!0,this.write()),!1;du=!0,r&&r.v===1&&(this.data=Pv(r))}catch(r){console.warn("load",r)}return!0},write(){du&&Promise.resolve(On.save(this.data)).catch(r=>console.warn("save",r))},reset(){let r=this.data.best;this.data=pu(),this.data.best=r,this.write()},rank(){let r=this.data.job;return $.ranks[r>=12?4:r>=8?3:r>=5?2:r>=2?1:0]},tons(r){r>0&&(Xa||(er?.score?.start(),Xa=!0,qa=0),r>qa&&(er?.score?.add(r-qa,"tons"),qa=r),r>this.data.best&&(this.data.best=r,this.write()))},submit(){Xa&&er?.score?.end(),Xa=!1},stage(r){zn?.reportStage?.(r)},shade(r){ja.style.opacity=r?1:0}};async function Lv(){let r=matchMedia("(pointer:coarse)").matches,t=new jo({canvas:xn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=lh;let e=new Re(50,1,.3,900),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,r?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(zn)try{i=zn.fitRenderer(t,e),zn.registerSurface(xn,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(w){console.warn(w),i=null}i||(n(),addEventListener("resize",n));let s=Zr.load(),o=await Bd(t,r),a=new Ga({W:o,renderer:t,camera:e,ui:mu,audio:Iv,store:Zr});a.touch=r;let l=await Promise.race([s.then(()=>!0),new Promise(w=>setTimeout(w,4e3,!1))]),c=Zr.data;await a.stage(a.front()),er?.bind?.(xn);let h=()=>{t.toneMappingExposure=er?.value?.("light","exposure",1)??1};h(),er?.onValue?.(h);let u=new Map,f=null,d=0,g=0,x=0,m=()=>{let[w,z]=[...u.values()];return g=(w.x+z.x)/2,x=(w.y+z.y)/2,Math.hypot(w.x-z.x,w.y-z.y)};xn.addEventListener("pointerdown",w=>{xn.focus({preventScroll:!0}),a.touch=w.pointerType!=="mouse",u.set(w.pointerId,{x:w.clientX,y:w.clientY});try{xn.setPointerCapture(w.pointerId)}catch{}u.size===1?(f=w.pointerId,w.button===2?a.g={k:"orbit",x:w.clientX,y:w.clientY,lx:w.clientX,ly:w.clientY,m:9,t:0}:a.down(w.clientX,w.clientY)):u.size===2&&(a.up(!0),f=null,d=m()),w.preventDefault()}),xn.addEventListener("pointermove",w=>{let z=u.get(w.pointerId);if(z)if(z.x=w.clientX,z.y=w.clientY,u.size>1){let H=g,q=x,Z=m();a.zoom((d-Z)*.004),a.orbit(g-H,x-q),d=Z}else w.pointerId===f&&a.move(w.clientX,w.clientY)});let p=w=>z=>{u.delete(z.pointerId),z.pointerId===f&&(f=null,a.up(w))};xn.addEventListener("pointerup",p(!1));for(let w of["pointercancel","lostpointercapture"])xn.addEventListener(w,p(!0));xn.addEventListener("wheel",w=>{a.zoom(Math.sign(w.deltaY)*.09),w.preventDefault()},{passive:!1}),addEventListener("keydown",w=>{w.metaKey||w.ctrlKey||w.target.tagName==="BUTTON"&&(w.code==="Space"||w.code==="Enter")||(w.repeat?w.code.startsWith("Arrow")||w.code==="Space":a.press(w.code,!0))&&w.preventDefault()}),addEventListener("keyup",w=>a.press(w.code,!1)),addEventListener("blur",()=>{a.keys={},a.up(!0),a.action(!1),u.clear(),f=null}),document.addEventListener("contextmenu",w=>w.preventDefault()),a.title();let y=a.begin.bind(a);a.begin=(...w)=>(Ya=!0,y(...w)),l||s.then(async w=>{if(!w||Ya||a.state!=="title")return;Zr.data.job&&await a.stage(a.front()),Ya||a.title()}),a.update(.016);let _=[o.crane,o.boom,o.ball,o.winch,o.claw,o.saw,o.cannon,o.mark,...a.rig.nets],v=_.map(w=>w.visible);_.forEach(w=>{w.visible=!0}),t.shadowMap.needsUpdate=!0,zn&&zn.warm(t,o.scene,e),t.render(o.scene,e),_.forEach((w,z)=>{w.visible=v[z]}),t.shadowMap.needsUpdate=!0,a.render(),ja.style.opacity=0,zn?.reportPlayable();let R=1,S=!1,E=!1;zn?.onLifecycle?.(({active:w})=>{E=!w}),xn.addEventListener("webglcontextlost",w=>{w.preventDefault(),S=!0}),xn.addEventListener("webglcontextrestored",()=>{S=!1});let I=w=>{if(!S&&!E)for(let z=0;z<R;z++)M.bot?.(a,w),a.update(Math.min(w>0?w:0,.05))},F=()=>{S||a.render()},M={game:a,W:o,renderer:t,camera:e,store:Zr,bot:null,set speed(w){R=w}};if(zn)zn.createLoop({adaptiveRender:!0,update:I,render:F});else{let w=performance.now(),z=H=>{I((H-w)/1e3),w=H,F(),requestAnimationFrame(z)};requestAnimationFrame(z)}globalThis.__show?.(M),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=M)}Lv().catch(r=>{console.error(r),mu.loading($.failed),ja.style.opacity=0,zn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var ep=document.getElementById("ui"),Dv=document.getElementById("boot"),tp=()=>ep.querySelector('[data-id="start"]')?(Dv?.remove(),setTimeout(Tu,300),!0):!1;if(!tp()){let r=new MutationObserver(()=>{tp()&&r.disconnect()});r.observe(ep,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
