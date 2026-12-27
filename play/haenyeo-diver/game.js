/* Haenyeo: One Breath Dive, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: haenyeo-diver/three-LICENSE.txt */
(()=>{var Ql="haenyeo-diver/",Jl="haenyeo-diver-save",th=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),jo={},md=s=>{let t=globalThis.HY_ASSETS?.[s];return t?(jo[s]||(jo[s]=URL.createObjectURL(new Blob([th(t[1])],{type:t[0]})),t[1]=null),jo[s]):null},eh="haenyeo-diver-mute",nh=s=>{try{return localStorage.getItem(s)}catch{return null}},ih=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},$e=null,qi=null,Ri=nh(eh)==="1",jl=!1,ta={},Fn=new Map;function ea(){if(!$e){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s||navigator.userActivation?.hasBeenActive===!1)return null;$e=new s,qi=$e.createGain(),qi.gain.value=Ri?0:1,qi.connect($e.destination)}if($e.state!=="running"&&!document.hidden&&$e.resume().catch(()=>{}),globalThis.HY_SOUNDS)for(let s in HY_SOUNDS){let t=HY_SOUNDS[s];t&&(HY_SOUNDS[s]=null,$e.decodeAudioData(th(t).buffer,e=>{ta[s]=e;let n=Fn.get(s);n&&!n.src&&sh(s,n)},()=>{}))}return $e}function sh(s,t){let e=$e.createBufferSource(),n=$e.createGain();e.buffer=ta[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(qi),e.start(),t.src=e,t.loop||(e.onended=()=>{Fn.get(s)===t&&Fn.delete(s)})}var rh={play(s,{volume:t=1,loop:e=!1}={}){if(!ea()){e&&Fn.set(s,{volume:t,loop:e,src:null});return}e&&rh.stop(s);let n={volume:t,loop:e,src:null};(e||!Fn.get(s)?.loop)&&Fn.set(s,n),ta[s]?sh(s,n):e||Fn.delete(s)},stop(s){let t=Fn.get(s);if(t){Fn.delete(s);try{t.src?.stop()}catch{}}}},vr={},gd=s=>globalThis.HY_ASSETS?.[s]?Promise.resolve():vr[s]||(vr[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=Ql+s+".js",n.onload=()=>t(),n.onerror=()=>{delete vr[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:md,need:gd,audio:rh,load:async()=>JSON.parse(nh(Jl)||"null"),save:async s=>{ih(Jl,JSON.stringify(s))}};var Qo=document.getElementById("mute"),oh=()=>{Qo.textContent=Ri?"Sound off":"Sound on",Qo.setAttribute("aria-pressed",String(!Ri))};Qo.onclick=()=>{Ri=!Ri,ih(eh,Ri?"1":"0"),qi&&(qi.gain.value=Ri?0:1),oh()};oh();document.addEventListener("visibilitychange",()=>{$e&&(document.hidden?$e.suspend():$e.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>ea(),!0);function ah(){if(jl)return;jl=!0;let s=document.createElement("script");s.src=Ql+"sounds.js",s.onload=()=>{$e&&ea()},document.head.append(s)}if(new URLSearchParams(location.search).has("show")){pogl.load=async()=>({v:1,day:10,money:64e3,best:98e3,stars:[3,2,3,2,3,2,2,3,2,3],keep:[1,1,0,1,1,1,0,1,0,1],dex:Array(16).fill(1),up:{lung:2,fin:2,lead:1,suit:1,hook:1,bag:1,glass:2}}),pogl.save=async()=>{},pogl.audio={play(){},stop(){}};for(let r of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(r,o=>{o.isTrusted&&(o.stopImmediatePropagation(),o.preventDefault())},!0);let s=document.getElementById("ui"),t=!1;new MutationObserver(()=>{let r=s.querySelector('[data-id="start"]');r&&!t&&(t=!0,setTimeout(()=>{r.click()},700))}).observe(s,{childList:!0,subtree:!0});let e=0,n=!1,i=(r,o)=>{e+=o;let a=r.d,c=r.in,l=r.P.P.c,d=Math.atan2(a.z-l[1],a.x-l[0])+.5,h=l[0]+Math.cos(d)*14-a.x,u=l[1]+Math.sin(d)*14-a.z,p=Math.hypot(h,u)||1,g=Math.sin(r.cam.yaw),x=Math.cos(r.cam.yaw);c.y=(h*g+u*x)/p,c.x=(-h*x+u*g)/p,c.dive=c.up=!1;let f=Math.max(r.P.h(a.x,a.z)+1.8,-4.6);if(r.br<.35&&(i.up=!0),r.mode==="float"&&r.br>.97&&(i.up=!1),i.up){c.up=!0,r.mode==="float"&&(c.x=c.y=0);return}a.y>f+.5?c.dive=!0:a.y<f-.7&&(c.up=!0)};globalThis.__show=r=>{r.bot=(o,a)=>{if(o.state!=="play"){o.ui.root?.querySelector('[data-id="go"]')?.click();return}if(!n){n=!0,o.W.light("blue"),o.touch=innerWidth<900;for(let c=0;c<60*40&&!(o.L.along&&o.mode==="swim"&&o.br>.8&&o.time>17);c++)i(o,1/60),o.update(1/60);for(let c=0;c<180;c++)i(o,1/60),o.update(1/60)}i(o,a)}}}var Yc="169";var xd=0,ch=1,yd=2;var bu=1,Kc=2,Wn=3,Pn=0,We=1,Ue=2,gi=0,hs=1,tr=2,lh=3,hh=4,_d=5,Oi=100,vd=101,Md=102,bd=103,Sd=104,wd=200,Ad=201,Ed=202,Td=203,Ua=204,Oa=205,Rd=206,Cd=207,Pd=208,Id=209,Ld=210,Dd=211,Nd=212,Ud=213,Od=214,Fa=0,ka=1,za=2,ps=3,Ba=4,Ha=5,Va=6,Ga=7,Su=0,Fd=1,kd=2,xi=0,zd=1,Bd=2,Hd=3,Zc=4,Vd=5,Gd=6,Wd=7,uh="attached",Xd="detached",wu=300,ms=301,gs=302,Wa=303,Xa=304,Co=306,Kn=1e3,qn=1001,er=1002,Ge=1003,$c=1004;var cs=1005;var Ve=1006,$s=1007;var hn=1008;var Zn=1009,Au=1010,Eu=1011,nr=1012,Jc=1013,zi=1014,wn=1015,dr=1016,jc=1017,Qc=1018,xs=1020,Tu=35902,Ru=1021,Cu=1022,un=1023,Pu=1024,Iu=1025,us=1026,ys=1027,tl=1028,el=1029,Lu=1030,nl=1031;var il=1033,Kr=33776,Zr=33777,$r=33778,Jr=33779,qa=35840,Ya=35841,Ka=35842,Za=35843,$a=36196,Ja=37492,ja=37496,Qa=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,cc=37817,lc=37818,hc=37819,uc=37820,dc=37821,jr=36492,fc=36494,pc=36495,Du=36283,mc=36284,gc=36285,xc=36286;var _s=2300,vs=2301,na=2302,dh=2400,fh=2401,ph=2402,qd=2500;var Nu=0,Po=1,fr=2,Yd=3200,Kd=3201;var Uu=0,Zd=1,pi="",Be="srgb",De="srgb-linear",sl="display-p3",Io="display-p3-linear",to="linear",ue="srgb",eo="rec709",no="p3";var Yi=7680;var mh=519,$d=512,Jd=513,jd=514,Ou=515,Qd=516,tf=517,ef=518,nf=519,yc=35044;var gh="300 es",Yn=2e3,io=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Js=Math.PI/180,Ms=180/Math.PI;function An(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function He(s,t,e){return Math.max(t,Math.min(e,s))}function rl(s,t){return(s%t+t)%t}function sf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function rf(s,t,e){return s!==t?(e-s)/(t-s):0}function js(s,t,e){return(1-e)*s+e*t}function of(s,t,e,n){return js(s,t,1-Math.exp(-e*n))}function af(s,t=1){return t-Math.abs(rl(s,t*2)-t)}function cf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function lf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function hf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function uf(s,t){return s+Math.random()*(t-s)}function df(s){return s*(.5-Math.random())}function ff(s){s!==void 0&&(xh=s);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pf(s){return s*Js}function mf(s){return s*Ms}function gf(s){return(s&s-1)===0&&s!==0}function xf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _f(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*d,c*h,c*u,a*l);break;case"YZY":s.set(c*u,a*d,c*h,a*l);break;case"ZXZ":s.set(c*h,c*u,a*d,a*l);break;case"XZX":s.set(a*d,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*d,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Fu={DEG2RAD:Js,RAD2DEG:Ms,generateUUID:An,clamp:He,euclideanModulo:rl,mapLinear:sf,inverseLerp:rf,lerp:js,damp:of,pingpong:af,smoothstep:cf,smootherstep:lf,randInt:hf,randFloat:uf,randFloatSpread:df,seededRandom:ff,degToRad:pf,radToDeg:mf,isPowerOfTwo:gf,ceilPowerOfTwo:xf,floorPowerOfTwo:yf,setQuaternionFromProperEuler:_f,normalize:re,denormalize:Sn},Yt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],x=i[0],f=i[3],m=i[6],y=i[1],_=i[4],b=i[7],P=i[2],A=i[5],R=i[8];return r[0]=o*x+a*y+c*P,r[3]=o*f+a*_+c*A,r[6]=o*m+a*b+c*R,r[1]=l*x+d*y+h*P,r[4]=l*f+d*_+h*A,r[7]=l*m+d*b+h*R,r[2]=u*x+p*y+g*P,r[5]=u*f+p*_+g*A,r[8]=u*m+p*b+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,u=a*c-d*r,p=l*r-o*c,g=e*h+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(i*l-d*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(d*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ia.makeScale(t,e)),this}rotate(t){return this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ia=new Gt;function ku(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vf(){let s=ir("canvas");return s.style.display="block",s}var yh={};function Qr(s){s in yh||(yh[s]=!0,console.warn(s))}function Mf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sf(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _h=new Gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vh=new Gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bs={[De]:{transfer:to,primaries:eo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Be]:{transfer:ue,primaries:eo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Io]:{transfer:to,primaries:no,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(vh),fromReference:s=>s.applyMatrix3(_h)},[sl]:{transfer:ue,primaries:no,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(vh),fromReference:s=>s.applyMatrix3(_h).convertLinearToSRGB()}},wf=new Set([De,Io]),$t={enabled:!0,_workingColorSpace:De,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!wf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Bs[t].toReference,i=Bs[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Bs[s].primaries},getTransfer:function(s){return s===pi?to:Bs[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Bs[t].luminanceCoefficients)}};function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ki,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=ir("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ra(i[o].image)):r.push(ra(i[o]))}else r=ra(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_c.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ef=0,Oe=class s extends yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=qn,i=qn,r=Ve,o=hn,a=un,c=Zn,l=s.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=An(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=wu;Oe.DEFAULT_ANISOTROPY=1;var ee=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],p=c[5],g=c[9],x=c[2],f=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,b=(p+1)/2,P=(m+1)/2,A=(d+u)/4,R=(h+x)/4,E=(g+f)/4;return _>b&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=R/n):b>P?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=E/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=R/r,i=E/r),this.set(n,i,r,e),this}let y=Math.sqrt((f-g)*(f-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(h-x)/y,this.z=(u-d)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Oe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new so(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],d=n[i+2],h=n[i+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==u||l!==p||d!==g){let f=1-a,m=c*u+l*p+d*g+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let P=Math.sqrt(_),A=Math.atan2(P,m*y);f=Math.sin(f*A)/P,a=Math.sin(a*A)/P}let b=a*y;if(c=c*f+u*b,l=l*f+p*b,d=d*f+g*b,h=h*f+x*b,f===1-a){let P=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=P,l*=P,d*=P,h*=P}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],d=n[i+3],h=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+d*h+c*p-l*u,t[e+1]=c*g+d*u+l*h-a*p,t[e+2]=l*g+d*p+a*u-c*h,t[e+3]=d*g-a*h-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(i/2),h=a(r/2),u=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h+u*p*g;break;case"YZX":this._x=u*d*h+l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h-u*p*g;break;case"XZY":this._x=u*d*h-l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(d-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+d)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+i*l-r*c,this._y=i*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-i*a,this._w=o*d-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),d=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*d,this.y=n+c*d+a*l-r*h,this.z=i+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new N,Mh=new Fe,dn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),br.subVectors(this.max,Hs),Zi.subVectors(t.a,Hs),$i.subVectors(t.b,Hs),Ji.subVectors(t.c,Hs),ci.subVectors($i,Zi),li.subVectors(Ji,$i),Ci.subVectors(Zi,Ji);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return!aa(e,Zi,$i,Ji,br)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,Zi,$i,Ji,br))?!1:(Sr.crossVectors(ci,li),e=[Sr.x,Sr.y,Sr.z],aa(e,Zi,$i,Ji,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,Mr=new dn,Zi=new N,$i=new N,Ji=new N,ci=new N,li=new N,Ci=new N,Hs=new N,br=new N,Sr=new N,Pi=new N;function aa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Pi.fromArray(s,r);let a=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),c=t.dot(Pi),l=e.dot(Pi),d=n.dot(Pi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Tf=new dn,Vs=new N,ca=new N,nn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(ca)),this.expandByPoint(Vs.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new N,la=new N,wr=new N,hi=new N,ha=new N,Ar=new N,ua=new N,bs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){la.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(la);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wr),a=hi.dot(this.direction),c=-hi.dot(wr),l=hi.lengthSq(),d=Math.abs(1-o*o),h,u,p,g;if(d>0)if(h=o*c-a,u=o*a-c,g=r*d,h>=0)if(u>=-g)if(u<=g){let x=1/d;h*=x,u*=x,p=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(la).addScaledVector(wr,u),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,i,r){ha.subVectors(e,t),Ar.subVectors(n,t),ua.crossVectors(ha,Ar);let o=this.direction.dot(ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);let c=a*this.direction.dot(Ar.crossVectors(hi,Ar));if(c<0)return null;let l=a*this.direction.dot(ha.cross(hi));if(l<0||c+l>o)return null;let d=-a*hi.dot(ua);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class s{constructor(t,e,n,i,r,o,a,c,l,d,h,u,p,g,x,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,d,h,u,p,g,x,f)}set(t,e,n,i,r,o,a,c,l,d,h,u,p,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*d,p=o*h,g=a*d,x=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,p=c*h,g=l*d,x=l*h;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,p=c*h,g=l*d,x=l*h;e[0]=u-x*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,p=o*h,g=a*d,x=a*h;e[0]=c*d,e[4]=g*l-p,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*d,e[4]=x-u*h,e[8]=g*h+p,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=p*h+g,e[10]=u-x*h}else if(t.order==="XZY"){let u=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+x,e[5]=o*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Cf)}lookAt(t,e,n){let i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ui.crossVectors(n,tn),ui.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ui.crossVectors(n,tn)),ui.normalize(),Er.crossVectors(tn,ui),i[0]=ui.x,i[4]=Er.x,i[8]=tn.x,i[1]=ui.y,i[5]=Er.y,i[9]=tn.y,i[2]=ui.z,i[6]=Er.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],x=n[6],f=n[10],m=n[14],y=n[3],_=n[7],b=n[11],P=n[15],A=i[0],R=i[4],E=i[8],q=i[12],v=i[1],w=i[5],K=i[9],z=i[13],V=i[2],$=i[6],D=i[10],Y=i[14],k=i[3],st=i[7],lt=i[11],ft=i[15];return r[0]=o*A+a*v+c*V+l*k,r[4]=o*R+a*w+c*$+l*st,r[8]=o*E+a*K+c*D+l*lt,r[12]=o*q+a*z+c*Y+l*ft,r[1]=d*A+h*v+u*V+p*k,r[5]=d*R+h*w+u*$+p*st,r[9]=d*E+h*K+u*D+p*lt,r[13]=d*q+h*z+u*Y+p*ft,r[2]=g*A+x*v+f*V+m*k,r[6]=g*R+x*w+f*$+m*st,r[10]=g*E+x*K+f*D+m*lt,r[14]=g*q+x*z+f*Y+m*ft,r[3]=y*A+_*v+b*V+P*k,r[7]=y*R+_*w+b*$+P*st,r[11]=y*E+_*K+b*D+P*lt,r[15]=y*q+_*z+b*Y+P*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15];return g*(+r*c*h-i*l*h-r*a*u+n*l*u+i*a*p-n*c*p)+x*(+e*c*p-e*l*u+r*o*u-i*o*p+i*l*d-r*c*d)+f*(+e*l*h-e*a*p-r*o*h+n*o*p+r*a*d-n*l*d)+m*(-i*a*d-e*c*h+e*a*u+i*o*h-n*o*u+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],y=h*f*l-x*u*l+x*c*p-a*f*p-h*c*m+a*u*m,_=g*u*l-d*f*l-g*c*p+o*f*p+d*c*m-o*u*m,b=d*x*l-g*h*l+g*a*p-o*x*p-d*a*m+o*h*m,P=g*h*c-d*x*c-g*a*u+o*x*u+d*a*f-o*h*f,A=e*y+n*_+i*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=y*R,t[1]=(x*u*r-h*f*r-x*i*p+n*f*p+h*i*m-n*u*m)*R,t[2]=(a*f*r-x*c*r+x*i*l-n*f*l-a*i*m+n*c*m)*R,t[3]=(h*c*r-a*u*r-h*i*l+n*u*l+a*i*p-n*c*p)*R,t[4]=_*R,t[5]=(d*f*r-g*u*r+g*i*p-e*f*p-d*i*m+e*u*m)*R,t[6]=(g*c*r-o*f*r-g*i*l+e*f*l+o*i*m-e*c*m)*R,t[7]=(o*u*r-d*c*r+d*i*l-e*u*l-o*i*p+e*c*p)*R,t[8]=b*R,t[9]=(g*h*r-d*x*r-g*n*p+e*x*p+d*n*m-e*h*m)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*m+e*a*m)*R,t[11]=(d*a*r-o*h*r-d*n*l+e*h*l+o*n*p-e*a*p)*R,t[12]=P*R,t[13]=(d*x*i-g*h*i+g*n*u-e*x*u-d*n*f+e*h*f)*R,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*f-e*a*f)*R,t[15]=(o*h*i-d*a*i+d*n*c-e*h*c-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,d*a+n,d*c-i*o,0,l*c-i*a,d*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,u=r*l,p=r*d,g=r*h,x=o*d,f=o*h,m=a*h,y=c*l,_=c*d,b=c*h,P=n.x,A=n.y,R=n.z;return i[0]=(1-(x+m))*P,i[1]=(p+b)*P,i[2]=(g-_)*P,i[3]=0,i[4]=(p-b)*A,i[5]=(1-(u+m))*A,i[6]=(f+y)*A,i[7]=0,i[8]=(g+_)*R,i[9]=(f-y)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ji.set(i[0],i[1],i[2]).length(),o=ji.set(i[4],i[5],i[6]).length(),a=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Mn.copy(this);let l=1/r,d=1/o,h=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=d,Mn.elements[5]*=d,Mn.elements[6]*=d,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Yn){let c=this.elements,l=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),p,g;if(a===Yn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===io)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Yn){let c=this.elements,l=1/(e-t),d=1/(n-i),h=1/(o-r),u=(e+t)*l,p=(n+i)*d,g,x;if(a===Yn)g=(o+r)*h,x=-2*h;else if(a===io)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new N,Mn=new kt,Rf=new N(0,0,0),Cf=new N(1,1,1),ui=new N,Er=new N,tn=new N,bh=new kt,Sh=new Fe,fn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],d=i[9],h=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pf=0,wh=new N,Qi=new Fe,Bn=new kt,Tr=new N,Gs=new N,If=new N,Lf=new Fe,Ah=new N(1,0,0),Eh=new N(0,1,0),Th=new N(0,0,1),Rh={type:"added"},Df={type:"removed"},ts={type:"childadded",child:null},da={type:"childremoved",child:null},me=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new fn,n=new Fe,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Gt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Gs,Tr,this.up):Bn.lookAt(Tr,Gs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Qi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Df),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,If),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};me.DEFAULT_UP=new N(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new N,Hn=new N,fa=new N,Vn=new N,es=new N,ns=new N,Ch=new N,pa=new N,ma=new N,ga=new N,xa=new ee,ya=new ee,_a=new ee,Fi=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Hn.subVectors(n,e),fa.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Hn),c=bn.dot(fa),l=Hn.dot(Hn),d=Hn.dot(fa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(l*c-a*d)*u,g=(o*d-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return xa.setScalar(0),ya.setScalar(0),_a.setScalar(0),xa.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),_a.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xa,r.x),o.addScaledVector(ya,r.y),o.addScaledVector(_a,r.z),o}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Hn.subVectors(t,e),bn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;es.subVectors(i,n),ns.subVectors(r,n),pa.subVectors(t,n);let c=es.dot(pa),l=ns.dot(pa);if(c<=0&&l<=0)return e.copy(n);ma.subVectors(t,i);let d=es.dot(ma),h=ns.dot(ma);if(d>=0&&h<=d)return e.copy(i);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(es,o);ga.subVectors(t,r);let p=es.dot(ga),g=ns.dot(ga);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ns,a);let f=d*g-p*h;if(f<=0&&h-d>=0&&p-g>=0)return Ch.subVectors(r,i),a=(h-d)/(h-d+(p-g)),e.copy(i).addScaledVector(Ch,a);let m=1/(f+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function va(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=rl(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=va(o,r,t+1/3),this.g=va(o,r,t),this.b=va(o,r,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return $t.fromWorkingColorSpace(ze.copy(this),t),Math.round(He(ze.r*255,0,255))*65536+Math.round(He(ze.g*255,0,255))*256+Math.round(He(ze.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,i=ze.g,r=ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Be){$t.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,i=ze.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Rr);let n=js(di.h,Rr.h,e),i=js(di.s,Rr.s,e),r=js(di.l,Rr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Ct;Ct.NAMES=zu;var Nf=0,sn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=An(),this.name="",this.type="Material",this.blending=hs,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Oa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},In=class extends sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new N,Cr=new Yt,Jt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var ao=class extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uf=0,ln=new kt,Ma=new me,is=new N,en=new dn,Ws=new dn,Ie=new N,we=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?co:ao)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(en.min,Ws.min),en.expandByPoint(Ie),Ie.addVectors(en.max,Ws.max),en.expandByPoint(Ie)):(en.expandByPoint(Ws.min),en.expandByPoint(Ws.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Ie.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(t,l),Ie.add(is)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new N,c[E]=new N;let l=new N,d=new N,h=new N,u=new Yt,p=new Yt,g=new Yt,x=new N,f=new N;function m(E,q,v){l.fromBufferAttribute(n,E),d.fromBufferAttribute(n,q),h.fromBufferAttribute(n,v),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,q),g.fromBufferAttribute(r,v),d.sub(l),h.sub(l),p.sub(u),g.sub(u);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(w),f.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(w),a[E].add(x),a[q].add(x),a[v].add(x),c[E].add(f),c[q].add(f),c[v].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,q=y.length;E<q;++E){let v=y[E],w=v.start,K=v.count;for(let z=w,V=w+K;z<V;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new N,b=new N,P=new N,A=new N;function R(E){P.fromBufferAttribute(i,E),A.copy(P);let q=a[E];_.copy(q),_.sub(P.multiplyScalar(P.dot(q))).normalize(),b.crossVectors(A,q);let w=b.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,w)}for(let E=0,q=y.length;E<q;++E){let v=y[E],w=v.start,K=v.count;for(let z=w,V=w+K;z<V;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,d=new N,h=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d),p=0,g=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*d;for(let m=0;m<d;m++)u[g++]=l[p++]}return new Jt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let u=l[d],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let p=l[h];d.push(p.toJSON(t.data))}d.length>0&&(i[c]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new kt,Ii=new bs,Pr=new nn,Ih=new N,Ir=new N,Lr=new N,Dr=new N,ba=new N,Nr=new N,Lh=new N,Ur=new N,de=class extends me{constructor(t=new we,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(ba.fromBufferAttribute(h,t),o?Nr.addScaledVector(ba,d):Nr.addScaledVector(ba.sub(e),d))}e.add(Nr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Pr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Pr,Ih)===null||Ii.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ph.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=o[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let b=y,P=_;b<P;b+=3){let A=a.getX(b),R=a.getX(b+1),E=a.getX(b+2);i=Or(this,m,t,n,l,d,h,A,R,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let y=a.getX(f),_=a.getX(f+1),b=a.getX(f+2);i=Or(this,o,t,n,l,d,h,y,_,b),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=o[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let b=y,P=_;b<P;b+=3){let A=b,R=b+1,E=b+2;i=Or(this,m,t,n,l,d,h,A,R,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let y=f,_=f+1,b=f+2;i=Or(this,o,t,n,l,d,h,y,_,b),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function Of(s,t,e,n,i,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Pn,a),c===null)return null;Ur.copy(a),Ur.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ur);return l<e.near||l>e.far?null:{distance:l,point:Ur.clone(),object:s}}function Or(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ir),s.getVertexPosition(c,Lr),s.getVertexPosition(l,Dr);let d=Of(s,t,e,n,Ir,Lr,Dr,Lh);if(d){let h=new N;Fi.getBarycoord(Lh,Ir,Lr,Dr,h),i&&(d.uv=Fi.getInterpolatedAttribute(i,a,c,l,h,new Yt)),r&&(d.uv1=Fi.getInterpolatedAttribute(r,a,c,l,h,new Yt)),o&&(d.normal=Fi.getInterpolatedAttribute(o,a,c,l,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};Fi.getNormal(Ir,Lr,Dr,u.normal),d.face=u,d.barycoord=h}return d}var sr=class s extends we{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(h,2));function g(x,f,m,y,_,b,P,A,R,E,q){let v=b/R,w=P/E,K=b/2,z=P/2,V=A/2,$=R+1,D=E+1,Y=0,k=0,st=new N;for(let lt=0;lt<D;lt++){let ft=lt*w-z;for(let Ut=0;Ut<$;Ut++){let Wt=Ut*v-K;st[x]=Wt*y,st[f]=ft*_,st[m]=V,l.push(st.x,st.y,st.z),st[x]=0,st[f]=0,st[m]=A>0?1:-1,d.push(st.x,st.y,st.z),h.push(Ut/R),h.push(1-lt/E),Y+=1}}for(let lt=0;lt<E;lt++)for(let ft=0;ft<R;ft++){let Ut=u+ft+$*lt,Wt=u+ft+$*(lt+1),J=u+(ft+1)+$*(lt+1),nt=u+(ft+1)+$*lt;c.push(Ut,Wt,nt),c.push(Wt,J,nt),k+=6}a.addGroup(p,k,q),p+=k,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){let t={};for(let e=0;e<s.length;e++){let n=Ss(s[e]);for(let i in n)t[i]=n[i]}return t}function Ff(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var kf={clone:Ss,merge:Ye},zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new N,Dh=new Yt,Nh=new Yt,Te=class extends lo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Nh),e.subVectors(Nh,Dh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,bc=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Te(ss,rs,t,e);i.layers=this.layers,this.add(i);let r=new Te(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Te(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Te(ss,rs,t,e);a.layers=this.layers,this.add(a);let c=new Te(ss,rs,t,e);c.layers=this.layers,this.add(c);let l=new Te(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ho=class extends Oe{constructor(t,e,n,i,r,o,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,i,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sc=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ho(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sr(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:gi});r.uniforms.tEquirect.value=e;let o=new de(i,r),a=e.minFilter;return e.minFilter===hn&&(e.minFilter=Ve),new bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Sa=new N,Hf=new N,Vf=new Gt,Xn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Sa.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vf.getNormalMatrix(t),i=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new nn,Fr=new N,rr=class{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],d=i[5],h=i[6],u=i[7],p=i[8],g=i[9],x=i[10],f=i[11],m=i[12],y=i[13],_=i[14],b=i[15];if(n[0].setComponents(c-r,u-l,f-p,b-m).normalize(),n[1].setComponents(c+r,u+l,f+p,b+m).normalize(),n[2].setComponents(c+o,u+d,f+g,b+y).normalize(),n[3].setComponents(c-o,u-d,f-g,b-y).normalize(),n[4].setComponents(c-a,u-h,f-x,b-_).normalize(),e===Yn)n[5].setComponents(c+a,u+h,f+x,b+_).normalize();else if(e===io)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fr.x=i.normal.x>0?t.max.x:t.min.x,Fr.y=i.normal.y>0?t.max.y:t.min.y,Fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Gf(s){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let d=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){let g=h[u],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];s.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Jn=class s extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,d=c+1,h=t/a,u=e/c,p=[],g=[],x=[],f=[];for(let m=0;m<d;m++){let y=m*u-o;for(let _=0;_<l;_++){let b=_*h-r;g.push(b,-y,0),x.push(0,0,1),f.push(_/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,b=y+l*(m+1),P=y+1+l*(m+1),A=y+1+l*m;p.push(_,b,A),p.push(b,P,A)}this.setIndex(p),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`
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
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Vp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:Kf,alphatest_pars_fragment:Zf,aomap_fragment:$f,aomap_pars_fragment:Jf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:ap,clipping_planes_vertex:cp,color_fragment:lp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:yp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:Mp,envmap_fragment:bp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:wp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Op,envmap_vertex:Ep,fog_vertex:Tp,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:Fp,lights_toon_pars_fragment:kp,lights_phong_fragment:zp,lights_phong_pars_fragment:Bp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Zp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:am,normal_fragment_maps:cm,normal_pars_fragment:lm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:Mm,dithering_pars_fragment:bm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Om,transmission_fragment:Fm,transmission_pars_fragment:km,uv_pars_fragment:zm,uv_pars_vertex:Bm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Gm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Km,depth_vert:Zm,depth_frag:$m,distanceRGBA_vert:Jm,distanceRGBA_frag:jm,equirect_vert:Qm,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:y0,shadow_vert:_0,shadow_frag:v0,sprite_vert:M0,sprite_frag:b0},ht={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ye([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ye([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ye([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ye([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ye([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ye([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ye([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ye([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ye([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ye([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ye([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ye([ht.common,ht.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ye([ht.lights,ht.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Cn.physical={uniforms:Ye([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var kr={r:0,b:0,g:0},Di=new fn,S0=new kt;function w0(s,t,e,n,i,r,o){let a=new Ct(0),c=r===!0?0:1,l,d,h=null,u=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,b=g(y);b===null?m(a,c):b&&b.isColor&&(m(b,1),_=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===Co)?(d===void 0&&(d=new de(new sr(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Ss(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Di.copy(_.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Di)),d.material.toneMapped=$t.getTransfer(b.colorSpace)!==ue,(h!==b||u!==b.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=b,u=b.version,p=s.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new de(new Jn(2,2),new Xe({name:"BackgroundMaterial",uniforms:Ss(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=$t.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(kr,Bu(s)),n.buffers.color.setClear(kr.r,kr.g,kr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:f}}function A0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(v,w,K,z,V){let $=!1,D=h(z,K,w);r!==D&&(r=D,l(r.object)),$=p(v,z,K,V),$&&g(v,z,K,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(v,w,K,z),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function d(v){return s.deleteVertexArray(v)}function h(v,w,K){let z=K.wireframe===!0,V=n[v.id];V===void 0&&(V={},n[v.id]=V);let $=V[w.id];$===void 0&&($={},V[w.id]=$);let D=$[z];return D===void 0&&(D=u(c()),$[z]=D),D}function u(v){let w=[],K=[],z=[];for(let V=0;V<e;V++)w[V]=0,K[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:K,attributeDivisors:z,object:v,attributes:{},index:null}}function p(v,w,K,z){let V=r.attributes,$=w.attributes,D=0,Y=K.getAttributes();for(let k in Y)if(Y[k].location>=0){let lt=V[k],ft=$[k];if(ft===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ft=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ft=v.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;D++}return r.attributesNum!==D||r.index!==z}function g(v,w,K,z){let V={},$=w.attributes,D=0,Y=K.getAttributes();for(let k in Y)if(Y[k].location>=0){let lt=$[k];lt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),V[k]=ft,D++}r.attributes=V,r.attributesNum=D,r.index=z}function x(){let v=r.newAttributes;for(let w=0,K=v.length;w<K;w++)v[w]=0}function f(v){m(v,0)}function m(v,w){let K=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;K[v]=1,z[v]===0&&(s.enableVertexAttribArray(v),z[v]=1),V[v]!==w&&(s.vertexAttribDivisor(v,w),V[v]=w)}function y(){let v=r.newAttributes,w=r.enabledAttributes;for(let K=0,z=w.length;K<z;K++)w[K]!==v[K]&&(s.disableVertexAttribArray(K),w[K]=0)}function _(v,w,K,z,V,$,D){D===!0?s.vertexAttribIPointer(v,w,K,V,$):s.vertexAttribPointer(v,w,K,z,V,$)}function b(v,w,K,z){x();let V=z.attributes,$=K.getAttributes(),D=w.defaultAttributeValues;for(let Y in $){let k=$[Y];if(k.location>=0){let st=V[Y];if(st===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),st!==void 0){let lt=st.normalized,ft=st.itemSize,Ut=t.get(st);if(Ut===void 0)continue;let Wt=Ut.buffer,J=Ut.type,nt=Ut.bytesPerElement,ct=J===s.INT||J===s.UNSIGNED_INT||st.gpuType===Jc;if(st.isInterleavedBufferAttribute){let at=st.data,Pt=at.stride,At=st.offset;if(at.isInstancedInterleavedBuffer){for(let It=0;It<k.locationSize;It++)m(k.location+It,at.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let It=0;It<k.locationSize;It++)f(k.location+It);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let It=0;It<k.locationSize;It++)_(k.location+It,ft/k.locationSize,J,lt,Pt*nt,(At+ft/k.locationSize*It)*nt,ct)}else{if(st.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)m(k.location+at,st.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<k.locationSize;at++)f(k.location+at);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let at=0;at<k.locationSize;at++)_(k.location+at,ft/k.locationSize,J,lt,ft*nt,ft/k.locationSize*at*nt,ct)}}else if(D!==void 0){let lt=D[Y];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(k.location,lt);break;case 3:s.vertexAttrib3fv(k.location,lt);break;case 4:s.vertexAttrib4fv(k.location,lt);break;default:s.vertexAttrib1fv(k.location,lt)}}}}y()}function P(){E();for(let v in n){let w=n[v];for(let K in w){let z=w[K];for(let V in z)d(z[V].object),delete z[V];delete w[K]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let K in w){let z=w[K];for(let V in z)d(z[V].object),delete z[V];delete w[K]}delete n[v.id]}function R(v){for(let w in n){let K=n[w];if(K[v.id]===void 0)continue;let z=K[v.id];for(let V in z)d(z[V].object),delete z[V];delete K[v.id]}}function E(){q(),o=!0,r!==i&&(r=i,l(r.object))}function q(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:q,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function E0(s,t,e){let n;function i(l){n=l}function r(l,d){s.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,h){h!==0&&(s.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,n,1)}function c(l,d,h,u){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x];for(let x=0;x<u.length;x++)e.update(g,n,u[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function T0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==un&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let E=R===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Zn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wn&&!E)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let R=t.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function R0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Xn,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!f)r?d(null):l();else{let y=r?0:n,_=y*4,b=m.clippingState||null;c.value=b,b=d(g,u,_,p);for(let P=0;P!==_;++P)b[P]=e[P];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,g){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let m=p+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,b=p;_!==x;++_,b+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(f,b),f[b+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function C0(s){let t=new WeakMap;function e(o,a){return a===Wa?o.mapping=ms:a===Xa&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===Xa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Sc(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ws=class extends lo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,Uh=[.125,.215,.35,.446,.526,.582],ki=20,wa=new ws,Oh=new Ct,Aa=null,Ea=0,Ta=0,Ra=!1,Ui=(1+Math.sqrt(5))/2,os=1/Ui,Fh=[new N(-Ui,os,0),new N(Ui,os,0),new N(-os,0,Ui),new N(os,0,Ui),new N(0,Ui,-os),new N(0,Ui,os),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],uo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Aa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Aa,Ea,Ta),this._renderer.xr.enabled=Ra,t.scissorTest=!1,zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Aa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:dr,format:un,colorSpace:De,depthBuffer:!1},i=kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=I0(r,t,e)}return i}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,i){let a=new Te(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Oh),d.toneMapping=xi,d.autoClear=!1;let p=new In({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new de(new sr,p),x=!1,f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,x=!0):(p.color.copy(Oh),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;zr(i,y*_,m>2?_:0,_,_),d.setRenderTarget(i),x&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ms||t.mapping===gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fh[(i-r-1)%Fh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new de(this._lodPlanes[i],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),x=r/g,f=isFinite(r)?1+Math.floor(d*x):ki;f>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ki}`);let m=[],y=0;for(let R=0;R<ki;++R){let E=R/x,q=Math.exp(-E*E/2);m.push(q),R===0?y+=q:R<f&&(y+=2*q)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let b=this._sizeLods[i],P=3*b*(i>_-ls?i-_+ls:0),A=4*(this._cubeSize-b);zr(e,P,A,3*b,2*b),c.setRenderTarget(e),c.render(h,wa)}};function P0(s){let t=[],e=[],n=[],i=s,r=s-ls+1+Uh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ls?c=Uh[o-s+ls-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,x=3,f=2,m=1,y=new Float32Array(x*g*p),_=new Float32Array(f*g*p),b=new Float32Array(m*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,E=A>2?0:-1,q=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];y.set(q,x*g*A),_.set(u,f*g*A);let v=[A,A,A,A,A,A];b.set(v,m*g*A)}let P=new we;P.setAttribute("position",new Jt(y,x)),P.setAttribute("uv",new Jt(_,f)),P.setAttribute("faceIndex",new Jt(b,m)),t.push(P),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kh(s,t,e){let n=new $n(s,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function I0(s,t,e){let n=new Float32Array(ki),i=new N(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zh(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Bh(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function L0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wa||c===Xa,d=c===ms||c===gs;if(l||d){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new uo(s)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||d&&p&&i(p)?(e===null&&(e=new uo(s)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function D0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Qr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function N0(s,t,e,n){let i={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let f=0,m=x.length;f<m;f++)t.remove(x[f])}u.removeEventListener("dispose",o),delete i[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let g in u)t.update(u[g],s.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let x=p[g];for(let f=0,m=x.length;f<m;f++)t.update(x[f],s.ARRAY_BUFFER)}}function l(h){let u=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,b=y.length;_<b;_+=3){let P=y[_+0],A=y[_+1],R=y[_+2];u.push(P,A,A,R,R,P)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let P=_+0,A=_+1,R=_+2;u.push(P,A,A,R,R,P)}}else return;let f=new(ku(u)?co:ao)(u,1);f.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,f)}function d(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function U0(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){s.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];e.update(f,n,1)}function h(u,p,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)l(u[m]/o,p[m],x[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=p[y];for(let y=0;y<x.length;y++)e.update(m,n,x[y])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function O0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F0(s,t,e){let n=new WeakMap,i=new ee;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==h){let q=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",q)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let b=a.attributes.position.count*_,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*P*4*h),R=new ro(A,b,P,h);R.type=wn,R.needsUpdate=!0;let E=_*4;for(let v=0;v<h;v++){let w=f[v],K=m[v],z=y[v],V=b*P*4*v;for(let $=0;$<w.count;$++){let D=$*E;p===!0&&(i.fromBufferAttribute(w,$),A[V+D+0]=i.x,A[V+D+1]=i.y,A[V+D+2]=i.z,A[V+D+3]=0),g===!0&&(i.fromBufferAttribute(K,$),A[V+D+4]=i.x,A[V+D+5]=i.y,A[V+D+6]=i.z,A[V+D+7]=0),x===!0&&(i.fromBufferAttribute(z,$),A[V+D+8]=i.x,A[V+D+9]=i.y,A[V+D+10]=i.z,A[V+D+11]=z.itemSize===4?i.w:1)}}u={count:h,texture:R,size:new Yt(b,P)},n.set(a,u),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function k0(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,h=t.get(c,d);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var fo=class extends Oe{constructor(t,e,n,i,r,o,a,c,l,d=us){if(d!==us&&d!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===us&&(n=zi),n===void 0&&d===ys&&(n=xs),super(null,i,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vu=new Oe,Hh=new fo(1,1),Gu=new ro,Wu=new Mc,Xu=new ho,Vh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function Ds(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Vh[i];if(r===void 0&&(r=new Float32Array(i),Vh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ce(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Lo(s,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function z0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function B0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Ce(e,t)}}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Ce(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Ce(e,t)}}function G0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;qh.set(n),s.uniformMatrix2fv(this.addr,!1,qh),Ce(e,n)}}function W0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Xh.set(n),s.uniformMatrix3fv(this.addr,!1,Xh),Ce(e,n)}}function X0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Wh.set(n),s.uniformMatrix4fv(this.addr,!1,Wh),Ce(e,n)}}function q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Ce(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Ce(e,t)}}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Ce(e,t)}}function $0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Ce(e,t)}}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Ce(e,t)}}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Ce(e,t)}}function tg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Hh.compareFunction=Ou,r=Hh):r=Vu,e.setTexture2D(t||r,i)}function eg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wu,i)}function ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xu,i)}function ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gu,i)}function sg(s){switch(s){case 5126:return z0;case 35664:return B0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return K0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(s,t){s.uniform1fv(this.addr,t)}function og(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function ag(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function cg(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function lg(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hg(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ug(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dg(s,t){s.uniform1iv(this.addr,t)}function fg(s,t){s.uniform2iv(this.addr,t)}function pg(s,t){s.uniform3iv(this.addr,t)}function mg(s,t){s.uniform4iv(this.addr,t)}function gg(s,t){s.uniform1uiv(this.addr,t)}function xg(s,t){s.uniform2uiv(this.addr,t)}function yg(s,t){s.uniform3uiv(this.addr,t)}function _g(s,t){s.uniform4uiv(this.addr,t)}function vg(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Vu,r[o])}function Mg(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Wu,r[o])}function bg(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Xu,r[o])}function Sg(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function wg(s){switch(s){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return cg;case 35674:return lg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return yg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}var wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function Yh(s,t){s.seq.push(t),s.map[t.id]=t}function Ag(s,t,e){let n=s.name,i=n.length;for(Ca.lastIndex=0;;){let r=Ca.exec(n),o=Ca.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Yh(e,l===void 0?new wc(a,s,t):new Ac(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Ec(a),Yh(e,h)),e=h}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ag(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Kh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Eg=37297,Tg=0;function Rg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Cg(s){let t=$t.getPrimaries($t.workingColorSpace),e=$t.getPrimaries(s),n;switch(t===e?n="":t===no&&e===eo?n="LinearDisplayP3ToLinearSRGB":t===eo&&e===no&&(n="LinearSRGBToLinearDisplayP3"),s){case De:case Io:return[n,"LinearTransferOETF"];case Be:case sl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Zh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Rg(s.getShaderSource(t),o)}else return i}function Pg(s,t){let e=Cg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ig(s,t){let e;switch(t){case zd:e="Linear";break;case Bd:e="Reinhard";break;case Hd:e="Cineon";break;case Zc:e="ACESFilmic";break;case Gd:e="AgX";break;case Wd:e="Neutral";break;case Vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Br=new N;function Lg(){$t.getLuminanceCoefficients(Br);let s=Br.x.toFixed(4),t=Br.y.toFixed(4),e=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Ng(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Zs(s){return s!==""}function $h(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(s){return s.replace(Og,kg)}var Fg=new Map;function kg(s,t){let e=Vt[t];if(e===void 0){let n=Fg.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Tc(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(s){return s.replace(zg,Bg)}function Bg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Hg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function Wg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Su:t="ENVMAP_BLENDING_MULTIPLY";break;case Fd:t="ENVMAP_BLENDING_MIX";break;case kd:t="ENVMAP_BLENDING_ADD";break}return t}function Xg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qg(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hg(e),l=Vg(e),d=Gg(e),h=Wg(e),u=Xg(e),p=Dg(e),g=Ng(r),x=i.createProgram(),f,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`)):(f=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),m=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==xi?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=Tc(o),o=$h(o,e),o=Jh(o,e),a=Tc(a),a=$h(a,e),a=Jh(a,e),o=jh(o),a=jh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+f+o,b=y+m+a,P=Kh(i,i.VERTEX_SHADER,_),A=Kh(i,i.FRAGMENT_SHADER,b);i.attachShader(x,P),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(w){if(s.debug.checkShaderErrors){let K=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(P).trim(),V=i.getShaderInfoLog(A).trim(),$=!0,D=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,A);else{let Y=Zh(i,P,"vertex"),k=Zh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+K+`
`+Y+`
`+k)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(z===""||V==="")&&(D=!1);D&&(w.diagnostics={runnable:$,programLog:K,vertexShader:{log:z,prefix:f},fragmentShader:{log:V,prefix:m}})}i.deleteShader(P),i.deleteShader(A),E=new fs(i,x),q=Ug(i,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let q;this.getAttributes=function(){return q===void 0&&R(this),q};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,Eg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var Yg=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Kg(s,t,e,n,i,r,o){let a=new oo,c=new Rc,l=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,p=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,K,z,V){let $=z.fog,D=V.geometry,Y=v.isMeshStandardMaterial?z.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||Y),st=k&&k.mapping===Co?k.image.height:null,lt=x[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let ft=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Ut=ft!==void 0?ft.length:0,Wt=0;D.morphAttributes.position!==void 0&&(Wt=1),D.morphAttributes.normal!==void 0&&(Wt=2),D.morphAttributes.color!==void 0&&(Wt=3);let J,nt,ct,at;if(lt){let yt=Cn[lt];J=yt.vertexShader,nt=yt.fragmentShader}else J=v.vertexShader,nt=v.fragmentShader,c.update(v),ct=c.getVertexShaderID(v),at=c.getFragmentShaderID(v);let Pt=s.getRenderTarget(),At=V.isInstancedMesh===!0,It=V.isBatchedMesh===!0,jt=!!v.map,Lt=!!v.matcap,I=!!k,ve=!!v.aoMap,Bt=!!v.lightMap,Kt=!!v.bumpMap,Rt=!!v.normalMap,oe=!!v.displacementMap,Ot=!!v.emissiveMap,T=!!v.metalnessMap,M=!!v.roughnessMap,B=v.anisotropy>0,j=v.clearcoat>0,et=v.dispersion>0,Q=v.iridescence>0,xt=v.sheen>0,ut=v.transmission>0,gt=B&&!!v.anisotropyMap,qt=j&&!!v.clearcoatMap,rt=j&&!!v.clearcoatNormalMap,dt=j&&!!v.clearcoatRoughnessMap,Et=Q&&!!v.iridescenceMap,Tt=Q&&!!v.iridescenceThicknessMap,pt=xt&&!!v.sheenColorMap,Ht=xt&&!!v.sheenRoughnessMap,Dt=!!v.specularMap,te=!!v.specularColorMap,L=!!v.specularIntensityMap,H=ut&&!!v.transmissionMap,C=ut&&!!v.thicknessMap,U=!!v.gradientMap,Z=!!v.alphaMap,tt=v.alphaTest>0,Mt=!!v.alphaHash,Zt=!!v.extensions,ce=xi;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ce=s.toneMapping);let zt={shaderID:lt,shaderType:v.type,shaderName:v.name,vertexShader:J,fragmentShader:nt,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:at,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:It,batchingColor:It&&V._colorsTexture!==null,instancing:At,instancingColor:At&&V.instanceColor!==null,instancingMorph:At&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:De,alphaToCoverage:!!v.alphaToCoverage,map:jt,matcap:Lt,envMap:I,envMapMode:I&&k.mapping,envMapCubeUVHeight:st,aoMap:ve,lightMap:Bt,bumpMap:Kt,normalMap:Rt,displacementMap:p&&oe,emissiveMap:Ot,normalMapObjectSpace:Rt&&v.normalMapType===Zd,normalMapTangentSpace:Rt&&v.normalMapType===Uu,metalnessMap:T,roughnessMap:M,anisotropy:B,anisotropyMap:gt,clearcoat:j,clearcoatMap:qt,clearcoatNormalMap:rt,clearcoatRoughnessMap:dt,dispersion:et,iridescence:Q,iridescenceMap:Et,iridescenceThicknessMap:Tt,sheen:xt,sheenColorMap:pt,sheenRoughnessMap:Ht,specularMap:Dt,specularColorMap:te,specularIntensityMap:L,transmission:ut,transmissionMap:H,thicknessMap:C,gradientMap:U,opaque:v.transparent===!1&&v.blending===hs&&v.alphaToCoverage===!1,alphaMap:Z,alphaTest:tt,alphaHash:Mt,combine:v.combine,mapUv:jt&&f(v.map.channel),aoMapUv:ve&&f(v.aoMap.channel),lightMapUv:Bt&&f(v.lightMap.channel),bumpMapUv:Kt&&f(v.bumpMap.channel),normalMapUv:Rt&&f(v.normalMap.channel),displacementMapUv:oe&&f(v.displacementMap.channel),emissiveMapUv:Ot&&f(v.emissiveMap.channel),metalnessMapUv:T&&f(v.metalnessMap.channel),roughnessMapUv:M&&f(v.roughnessMap.channel),anisotropyMapUv:gt&&f(v.anisotropyMap.channel),clearcoatMapUv:qt&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:rt&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&f(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&f(v.sheenRoughnessMap.channel),specularMapUv:Dt&&f(v.specularMap.channel),specularColorMapUv:te&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:H&&f(v.transmissionMap.channel),thicknessMapUv:C&&f(v.thicknessMap.channel),alphaMapUv:Z&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Rt||B),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(jt||Z),fog:!!$,useFog:v.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:V.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&K.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:jt&&v.map.isVideoTexture===!0&&$t.getTransfer(v.map.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ue,flipSided:v.side===We,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function y(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let K in v.defines)w.push(K),w.push(v.defines[K]);return v.isRawShaderMaterial===!1&&(_(w,v),b(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function b(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),v.push(a.mask)}function P(v){let w=x[v.type],K;if(w){let z=Cn[w];K=kf.clone(z.uniforms)}else K=v.uniforms;return K}function A(v,w){let K;for(let z=0,V=d.length;z<V;z++){let $=d[z];if($.cacheKey===w){K=$,++K.usedTimes;break}}return K===void 0&&(K=new qg(s,w,v,r),d.push(K)),K}function R(v){if(--v.usedTimes===0){let w=d.indexOf(v);d[w]=d[d.length-1],d.pop(),v.destroy()}}function E(v){c.remove(v)}function q(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:P,acquireProgram:A,releaseProgram:R,releaseShaderCache:E,programs:d,dispose:q}}function Zg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function $g(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function tu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function eu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,u,p,g,x,f){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:f},s[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=f),t++,m}function a(h,u,p,g,x,f){let m=o(h,u,p,g,x,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function c(h,u,p,g,x,f){let m=o(h,u,p,g,x,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||$g),n.length>1&&n.sort(u||tu),i.length>1&&i.sort(u||tu)}function d(){for(let h=t,u=s.length;h<u;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:d,sort:l}}function Jg(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new eu,s.set(n,[o])):i>=r.length?(o=new eu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function jg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ct};break;case"SpotLight":e={position:new N,direction:new N,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Qg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var tx=0;function ex(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function nx(s){let t=new jg,e=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let i=new N,r=new kt,o=new kt;function a(l){let d=0,h=0,u=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,y=0,_=0,b=0,P=0,A=0,R=0;l.sort(ex);for(let q=0,v=l.length;q<v;q++){let w=l[q],K=w.color,z=w.intensity,V=w.distance,$=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=K.r*z,h+=K.g*z,u+=K.b*z;else if(w.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(w.sh.coefficients[D],z);R++}else if(w.isDirectionalLight){let D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y=w.shadow,k=e.get(w);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=w.shadow.matrix,y++}n.directional[p]=D,p++}else if(w.isSpotLight){let D=t.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(K).multiplyScalar(z),D.distance=V,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,n.spot[x]=D;let Y=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,Y.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,w.castShadow){let k=e.get(w);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=$,b++}x++}else if(w.isRectAreaLight){let D=t.get(w);D.color.copy(K).multiplyScalar(z),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),n.rectArea[f]=D,f++}else if(w.isPointLight){let D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let Y=w.shadow,k=e.get(w);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=w.shadow.matrix,_++}n.point[g]=D,g++}else if(w.isHemisphereLight){let D=t.get(w);D.skyColor.copy(w.color).multiplyScalar(z),D.groundColor.copy(w.groundColor).multiplyScalar(z),n.hemi[m]=D,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==f||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==b||E.numSpotMaps!==P||E.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=f,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=b,E.numSpotMaps=P,E.numLightProbes=R,n.version=tx++)}function c(l,d){let h=0,u=0,p=0,g=0,x=0,f=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),h++}else if(_.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),p++}else if(_.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),u++}else if(_.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function nu(s){let t=new nx(s),e=[],n=[];function i(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ix(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new nu(s),t.set(i,[a])):r>=o.length?(a=new nu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pc=class extends sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`;function ox(s,t,e){let n=new rr,i=new Yt,r=new Yt,o=new ee,a=new Pc({depthPacking:Kd}),c=new Ic,l={},d=e.maxTextureSize,h={[Pn]:We,[We]:Pn,[Ue]:Ue},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let m=this.type;this.render=function(A,R,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let q=s.getRenderTarget(),v=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),K=s.state;K.setBlending(gi),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let z=m!==Wn&&this.type===Wn,V=m===Wn&&this.type!==Wn;for(let $=0,D=A.length;$<D;$++){let Y=A[$],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let st=k.getFrameExtents();if(i.multiply(st),r.copy(k.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/st.x),i.x=r.x*st.x,k.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/st.y),i.y=r.y*st.y,k.mapSize.y=r.y)),k.map===null||z===!0||V===!0){let ft=this.type!==Wn?{minFilter:Ge,magFilter:Ge}:{};k.map!==null&&k.map.dispose(),k.map=new $n(i.x,i.y,ft),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let lt=k.getViewportCount();for(let ft=0;ft<lt;ft++){let Ut=k.getViewport(ft);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),K.viewport(o),k.updateMatrices(Y,ft),n=k.getFrustum(),b(R,E,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===Wn&&y(k,E),k.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(q,v,w)};function y(A,R){let E=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $n(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,E,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,E,p,x,null)}function _(A,R,E,q){let v=null,w=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)v=w;else if(v=E.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let K=v.uuid,z=R.uuid,V=l[K];V===void 0&&(V={},l[K]=V);let $=V[z];$===void 0&&($=v.clone(),V[z]=$,R.addEventListener("dispose",P)),v=$}if(v.visible=R.visible,v.wireframe=R.wireframe,q===Wn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:h[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let K=s.properties.get(v);K.light=E}return v}function b(A,R,E,q,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let z=t.update(A),V=A.material;if(Array.isArray(V)){let $=z.groups;for(let D=0,Y=$.length;D<Y;D++){let k=$[D],st=V[k.materialIndex];if(st&&st.visible){let lt=_(A,st,q,v);A.onBeforeShadow(s,A,R,E,z,lt,k),s.renderBufferDirect(E,null,z,lt,A,k),A.onAfterShadow(s,A,R,E,z,lt,k)}}}else if(V.visible){let $=_(A,V,q,v);A.onBeforeShadow(s,A,R,E,z,$,null),s.renderBufferDirect(E,null,z,$,A,null),A.onAfterShadow(s,A,R,E,z,$,null)}}let K=A.children;for(let z=0,V=K.length;z<V;z++)b(K[z],R,E,q,v)}function P(A){A.target.removeEventListener("dispose",P);for(let E in l){let q=l[E],v=A.target.uuid;v in q&&(q[v].dispose(),delete q[v])}}}var ax={[Fa]:ka,[za]:Va,[Ba]:Ga,[ps]:Ha,[ka]:Fa,[Va]:za,[Ga]:Ba,[Ha]:ps};function cx(s){function t(){let L=!1,H=new ee,C=null,U=new ee(0,0,0,0);return{setMask:function(Z){C!==Z&&!L&&(s.colorMask(Z,Z,Z,Z),C=Z)},setLocked:function(Z){L=Z},setClear:function(Z,tt,Mt,Zt,ce){ce===!0&&(Z*=Zt,tt*=Zt,Mt*=Zt),H.set(Z,tt,Mt,Zt),U.equals(H)===!1&&(s.clearColor(Z,tt,Mt,Zt),U.copy(H))},reset:function(){L=!1,C=null,U.set(-1,0,0,0)}}}function e(){let L=!1,H=!1,C=null,U=null,Z=null;return{setReversed:function(tt){H=tt},setTest:function(tt){tt?ct(s.DEPTH_TEST):at(s.DEPTH_TEST)},setMask:function(tt){C!==tt&&!L&&(s.depthMask(tt),C=tt)},setFunc:function(tt){if(H&&(tt=ax[tt]),U!==tt){switch(tt){case Fa:s.depthFunc(s.NEVER);break;case ka:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case ps:s.depthFunc(s.LEQUAL);break;case Ba:s.depthFunc(s.EQUAL);break;case Ha:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}U=tt}},setLocked:function(tt){L=tt},setClear:function(tt){Z!==tt&&(s.clearDepth(tt),Z=tt)},reset:function(){L=!1,C=null,U=null,Z=null}}}function n(){let L=!1,H=null,C=null,U=null,Z=null,tt=null,Mt=null,Zt=null,ce=null;return{setTest:function(zt){L||(zt?ct(s.STENCIL_TEST):at(s.STENCIL_TEST))},setMask:function(zt){H!==zt&&!L&&(s.stencilMask(zt),H=zt)},setFunc:function(zt,yt,St){(C!==zt||U!==yt||Z!==St)&&(s.stencilFunc(zt,yt,St),C=zt,U=yt,Z=St)},setOp:function(zt,yt,St){(tt!==zt||Mt!==yt||Zt!==St)&&(s.stencilOp(zt,yt,St),tt=zt,Mt=yt,Zt=St)},setLocked:function(zt){L=zt},setClear:function(zt){ce!==zt&&(s.clearStencil(zt),ce=zt)},reset:function(){L=!1,H=null,C=null,U=null,Z=null,tt=null,Mt=null,Zt=null,ce=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},d={},h=new WeakMap,u=[],p=null,g=!1,x=null,f=null,m=null,y=null,_=null,b=null,P=null,A=new Ct(0,0,0),R=0,E=!1,q=null,v=null,w=null,K=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,D=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=D>=1):Y.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=D>=2);let k=null,st={},lt=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),Ut=new ee().fromArray(lt),Wt=new ee().fromArray(ft);function J(L,H,C,U){let Z=new Uint8Array(4),tt=s.createTexture();s.bindTexture(L,tt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Mt=0;Mt<C;Mt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(H,0,s.RGBA,1,1,U,0,s.RGBA,s.UNSIGNED_BYTE,Z):s.texImage2D(H+Mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Z);return tt}let nt={};nt[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),r.setFunc(ps),Bt(!1),Kt(ch),ct(s.CULL_FACE),I(gi);function ct(L){l[L]!==!0&&(s.enable(L),l[L]=!0)}function at(L){l[L]!==!1&&(s.disable(L),l[L]=!1)}function Pt(L,H){return d[L]!==H?(s.bindFramebuffer(L,H),d[L]=H,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=H),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=H),!0):!1}function At(L,H){let C=u,U=!1;if(L){C=h.get(H),C===void 0&&(C=[],h.set(H,C));let Z=L.textures;if(C.length!==Z.length||C[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Mt=Z.length;tt<Mt;tt++)C[tt]=s.COLOR_ATTACHMENT0+tt;C.length=Z.length,U=!0}}else C[0]!==s.BACK&&(C[0]=s.BACK,U=!0);U&&s.drawBuffers(C)}function It(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let jt={[Oi]:s.FUNC_ADD,[vd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};jt[bd]=s.MIN,jt[Sd]=s.MAX;let Lt={[wd]:s.ZERO,[Ad]:s.ONE,[Ed]:s.SRC_COLOR,[Ua]:s.SRC_ALPHA,[Ld]:s.SRC_ALPHA_SATURATE,[Pd]:s.DST_COLOR,[Rd]:s.DST_ALPHA,[Td]:s.ONE_MINUS_SRC_COLOR,[Oa]:s.ONE_MINUS_SRC_ALPHA,[Id]:s.ONE_MINUS_DST_COLOR,[Cd]:s.ONE_MINUS_DST_ALPHA,[Dd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Od]:s.ONE_MINUS_CONSTANT_ALPHA};function I(L,H,C,U,Z,tt,Mt,Zt,ce,zt){if(L===gi){g===!0&&(at(s.BLEND),g=!1);return}if(g===!1&&(ct(s.BLEND),g=!0),L!==_d){if(L!==x||zt!==E){if((f!==Oi||_!==Oi)&&(s.blendEquation(s.FUNC_ADD),f=Oi,_=Oi),zt)switch(L){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tr:s.blendFunc(s.ONE,s.ONE);break;case lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}m=null,y=null,b=null,P=null,A.set(0,0,0),R=0,x=L,E=zt}return}Z=Z||H,tt=tt||C,Mt=Mt||U,(H!==f||Z!==_)&&(s.blendEquationSeparate(jt[H],jt[Z]),f=H,_=Z),(C!==m||U!==y||tt!==b||Mt!==P)&&(s.blendFuncSeparate(Lt[C],Lt[U],Lt[tt],Lt[Mt]),m=C,y=U,b=tt,P=Mt),(Zt.equals(A)===!1||ce!==R)&&(s.blendColor(Zt.r,Zt.g,Zt.b,ce),A.copy(Zt),R=ce),x=L,E=!1}function ve(L,H){L.side===Ue?at(s.CULL_FACE):ct(s.CULL_FACE);let C=L.side===We;H&&(C=!C),Bt(C),L.blending===hs&&L.transparent===!1?I(gi):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),i.setMask(L.colorWrite);let U=L.stencilWrite;o.setTest(U),U&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):at(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(L){q!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),q=L)}function Kt(L){L!==xd?(ct(s.CULL_FACE),L!==v&&(L===ch?s.cullFace(s.BACK):L===yd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):at(s.CULL_FACE),v=L}function Rt(L){L!==w&&($&&s.lineWidth(L),w=L)}function oe(L,H,C){L?(ct(s.POLYGON_OFFSET_FILL),(K!==H||z!==C)&&(s.polygonOffset(H,C),K=H,z=C)):at(s.POLYGON_OFFSET_FILL)}function Ot(L){L?ct(s.SCISSOR_TEST):at(s.SCISSOR_TEST)}function T(L){L===void 0&&(L=s.TEXTURE0+V-1),k!==L&&(s.activeTexture(L),k=L)}function M(L,H,C){C===void 0&&(k===null?C=s.TEXTURE0+V-1:C=k);let U=st[C];U===void 0&&(U={type:void 0,texture:void 0},st[C]=U),(U.type!==L||U.texture!==H)&&(k!==C&&(s.activeTexture(C),k=C),s.bindTexture(L,H||nt[L]),U.type=L,U.texture=H)}function B(){let L=st[k];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(L){Ut.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Ut.copy(L))}function pt(L){Wt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Wt.copy(L))}function Ht(L,H){let C=c.get(H);C===void 0&&(C=new WeakMap,c.set(H,C));let U=C.get(L);U===void 0&&(U=s.getUniformBlockIndex(H,L.name),C.set(L,U))}function Dt(L,H){let U=c.get(H).get(L);a.get(H)!==U&&(s.uniformBlockBinding(H,U,L.__bindingPointIndex),a.set(H,U))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},k=null,st={},d={},h=new WeakMap,u=[],p=null,g=!1,x=null,f=null,m=null,y=null,_=null,b=null,P=null,A=new Ct(0,0,0),R=0,E=!1,q=null,v=null,w=null,K=null,z=null,Ut.set(0,0,s.canvas.width,s.canvas.height),Wt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:ct,disable:at,bindFramebuffer:Pt,drawBuffers:At,useProgram:It,setBlending:I,setMaterial:ve,setFlipSided:Bt,setCullFace:Kt,setLineWidth:Rt,setPolygonOffset:oe,setScissorTest:Ot,activeTexture:T,bindTexture:M,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:dt,texImage3D:Et,updateUBOMapping:Ht,uniformBlockBinding:Dt,texStorage2D:qt,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:xt,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Tt,viewport:pt,reset:te}}function iu(s,t,e,n){let i=lx(n);switch(e){case Ru:return s*t;case Pu:return s*t;case Iu:return s*t*2;case tl:return s*t/i.components*i.byteLength;case el:return s*t/i.components*i.byteLength;case Lu:return s*t*2/i.components*i.byteLength;case nl:return s*t*2/i.components*i.byteLength;case Cu:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case il:return s*t*4/i.components*i.byteLength;case Kr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(s,16)*Math.max(t,8)/4;case qa:case Ka:return Math.max(s,8)*Math.max(t,8)/2;case $a:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jr:case fc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Du:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lx(s){switch(s){case Zn:case Au:return{byteLength:1,components:1};case nr:case Eu:case dr:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case zi:case Jc:case wn:return{byteLength:4,components:1};case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function hx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,d=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):ir("canvas")}function x(T,M,B){let j=1,et=Ot(T);if((et.width>B||et.height>B)&&(j=B/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Q=Math.floor(j*et.width),xt=Math.floor(j*et.height);h===void 0&&(h=g(Q,xt));let ut=M?g(Q,xt):h;return ut.width=Q,ut.height=xt,ut.getContext("2d").drawImage(T,0,0,Q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+xt+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function f(T){return T.generateMipmaps&&T.minFilter!==Ge&&T.minFilter!==Ve}function m(T){s.generateMipmap(T)}function y(T,M,B,j,et=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=M;if(M===s.RED&&(B===s.FLOAT&&(Q=s.R32F),B===s.HALF_FLOAT&&(Q=s.R16F),B===s.UNSIGNED_BYTE&&(Q=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.R8UI),B===s.UNSIGNED_SHORT&&(Q=s.R16UI),B===s.UNSIGNED_INT&&(Q=s.R32UI),B===s.BYTE&&(Q=s.R8I),B===s.SHORT&&(Q=s.R16I),B===s.INT&&(Q=s.R32I)),M===s.RG&&(B===s.FLOAT&&(Q=s.RG32F),B===s.HALF_FLOAT&&(Q=s.RG16F),B===s.UNSIGNED_BYTE&&(Q=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.RG8UI),B===s.UNSIGNED_SHORT&&(Q=s.RG16UI),B===s.UNSIGNED_INT&&(Q=s.RG32UI),B===s.BYTE&&(Q=s.RG8I),B===s.SHORT&&(Q=s.RG16I),B===s.INT&&(Q=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),B===s.UNSIGNED_INT&&(Q=s.RGB32UI),B===s.BYTE&&(Q=s.RGB8I),B===s.SHORT&&(Q=s.RGB16I),B===s.INT&&(Q=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),B===s.UNSIGNED_INT&&(Q=s.RGBA32UI),B===s.BYTE&&(Q=s.RGBA8I),B===s.SHORT&&(Q=s.RGBA16I),B===s.INT&&(Q=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),M===s.RGBA){let xt=et?to:$t.getTransfer(j);B===s.FLOAT&&(Q=s.RGBA32F),B===s.HALF_FLOAT&&(Q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Q=xt===ue?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(T,M){let B;return T?M===null||M===zi||M===xs?B=s.DEPTH24_STENCIL8:M===wn?B=s.DEPTH32F_STENCIL8:M===nr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===xs?B=s.DEPTH_COMPONENT24:M===wn?B=s.DEPTH_COMPONENT32F:M===nr&&(B=s.DEPTH_COMPONENT16),B}function b(T,M){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ge&&T.minFilter!==Ve?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){let M=T.target;M.removeEventListener("dispose",P),R(M),M.isVideoTexture&&d.delete(M)}function A(T){let M=T.target;M.removeEventListener("dispose",A),q(M)}function R(T){let M=n.get(T);if(M.__webglInit===void 0)return;let B=T.source,j=u.get(B);if(j){let et=j[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&E(T),Object.keys(j).length===0&&u.delete(B)}n.remove(T)}function E(T){let M=n.get(T);s.deleteTexture(M.__webglTexture);let B=T.source,j=u.get(B);delete j[M.__cacheKey],o.memory.textures--}function q(T){let M=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let et=0;et<M.__webglFramebuffer[j].length;et++)s.deleteFramebuffer(M.__webglFramebuffer[j][et]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=T.textures;for(let j=0,et=B.length;j<et;j++){let Q=n.get(B[j]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(B[j])}n.remove(T)}let v=0;function w(){v=0}function K(){let T=v;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),v+=1,T}function z(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function V(T,M){let B=n.get(T);if(T.isVideoTexture&&Rt(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){let j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(B,T,M);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function $(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Wt(B,T,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function D(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Wt(B,T,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function Y(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){J(B,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}let k={[Kn]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[er]:s.MIRRORED_REPEAT},st={[Ge]:s.NEAREST,[$c]:s.NEAREST_MIPMAP_NEAREST,[cs]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[$s]:s.LINEAR_MIPMAP_NEAREST,[hn]:s.LINEAR_MIPMAP_LINEAR},lt={[$d]:s.NEVER,[nf]:s.ALWAYS,[Jd]:s.LESS,[Ou]:s.LEQUAL,[jd]:s.EQUAL,[ef]:s.GEQUAL,[Qd]:s.GREATER,[tf]:s.NOTEQUAL};function ft(T,M){if(M.type===wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ve||M.magFilter===$s||M.magFilter===cs||M.magFilter===hn||M.minFilter===Ve||M.minFilter===$s||M.minFilter===cs||M.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,k[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,k[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,k[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,st[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,st[M.minFilter]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ge||M.minFilter!==cs&&M.minFilter!==hn||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ut(T,M){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",P));let j=M.source,et=u.get(j);et===void 0&&(et={},u.set(j,et));let Q=z(M);if(Q!==T.__cacheKey){et[Q]===void 0&&(et[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),et[Q].usedTimes++;let xt=et[T.__cacheKey];xt!==void 0&&(et[T.__cacheKey].usedTimes--,xt.usedTimes===0&&E(M)),T.__cacheKey=Q,T.__webglTexture=et[Q].texture}return B}function Wt(T,M,B){let j=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=s.TEXTURE_3D);let et=Ut(T,M),Q=M.source;e.bindTexture(j,T.__webglTexture,s.TEXTURE0+B);let xt=n.get(Q);if(Q.version!==xt.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let ut=$t.getPrimaries($t.workingColorSpace),gt=M.colorSpace===pi?null:$t.getPrimaries(M.colorSpace),qt=M.colorSpace===pi||ut===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let rt=x(M.image,!1,i.maxTextureSize);rt=oe(M,rt);let dt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),Tt=y(M.internalFormat,dt,Et,M.colorSpace,M.isVideoTexture);ft(j,M);let pt,Ht=M.mipmaps,Dt=M.isVideoTexture!==!0,te=xt.__version===void 0||et===!0,L=Q.dataReady,H=b(M,rt);if(M.isDepthTexture)Tt=_(M.format===ys,M.type),te&&(Dt?e.texStorage2D(s.TEXTURE_2D,1,Tt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Tt,rt.width,rt.height,0,dt,Et,null));else if(M.isDataTexture)if(Ht.length>0){Dt&&te&&e.texStorage2D(s.TEXTURE_2D,H,Tt,Ht[0].width,Ht[0].height);for(let C=0,U=Ht.length;C<U;C++)pt=Ht[C],Dt?L&&e.texSubImage2D(s.TEXTURE_2D,C,0,0,pt.width,pt.height,dt,Et,pt.data):e.texImage2D(s.TEXTURE_2D,C,Tt,pt.width,pt.height,0,dt,Et,pt.data);M.generateMipmaps=!1}else Dt?(te&&e.texStorage2D(s.TEXTURE_2D,H,Tt,rt.width,rt.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,dt,Et,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Tt,rt.width,rt.height,0,dt,Et,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Dt&&te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,H,Tt,Ht[0].width,Ht[0].height,rt.depth);for(let C=0,U=Ht.length;C<U;C++)if(pt=Ht[C],M.format!==un)if(dt!==null)if(Dt){if(L)if(M.layerUpdates.size>0){let Z=iu(pt.width,pt.height,M.format,M.type);for(let tt of M.layerUpdates){let Mt=pt.data.subarray(tt*Z/pt.data.BYTES_PER_ELEMENT,(tt+1)*Z/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,C,0,0,tt,pt.width,pt.height,1,dt,Mt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,C,0,0,0,pt.width,pt.height,rt.depth,dt,pt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,C,Tt,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,C,0,0,0,pt.width,pt.height,rt.depth,dt,Et,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,C,Tt,pt.width,pt.height,rt.depth,0,dt,Et,pt.data)}else{Dt&&te&&e.texStorage2D(s.TEXTURE_2D,H,Tt,Ht[0].width,Ht[0].height);for(let C=0,U=Ht.length;C<U;C++)pt=Ht[C],M.format!==un?dt!==null?Dt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,C,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,C,Tt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?L&&e.texSubImage2D(s.TEXTURE_2D,C,0,0,pt.width,pt.height,dt,Et,pt.data):e.texImage2D(s.TEXTURE_2D,C,Tt,pt.width,pt.height,0,dt,Et,pt.data)}else if(M.isDataArrayTexture)if(Dt){if(te&&e.texStorage3D(s.TEXTURE_2D_ARRAY,H,Tt,rt.width,rt.height,rt.depth),L)if(M.layerUpdates.size>0){let C=iu(rt.width,rt.height,M.format,M.type);for(let U of M.layerUpdates){let Z=rt.data.subarray(U*C/rt.data.BYTES_PER_ELEMENT,(U+1)*C/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,U,rt.width,rt.height,1,dt,Et,Z)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,Et,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,rt.width,rt.height,rt.depth,0,dt,Et,rt.data);else if(M.isData3DTexture)Dt?(te&&e.texStorage3D(s.TEXTURE_3D,H,Tt,rt.width,rt.height,rt.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,Et,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,rt.width,rt.height,rt.depth,0,dt,Et,rt.data);else if(M.isFramebufferTexture){if(te)if(Dt)e.texStorage2D(s.TEXTURE_2D,H,Tt,rt.width,rt.height);else{let C=rt.width,U=rt.height;for(let Z=0;Z<H;Z++)e.texImage2D(s.TEXTURE_2D,Z,Tt,C,U,0,dt,Et,null),C>>=1,U>>=1}}else if(Ht.length>0){if(Dt&&te){let C=Ot(Ht[0]);e.texStorage2D(s.TEXTURE_2D,H,Tt,C.width,C.height)}for(let C=0,U=Ht.length;C<U;C++)pt=Ht[C],Dt?L&&e.texSubImage2D(s.TEXTURE_2D,C,0,0,dt,Et,pt):e.texImage2D(s.TEXTURE_2D,C,Tt,dt,Et,pt);M.generateMipmaps=!1}else if(Dt){if(te){let C=Ot(rt);e.texStorage2D(s.TEXTURE_2D,H,Tt,C.width,C.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Et,rt)}else e.texImage2D(s.TEXTURE_2D,0,Tt,dt,Et,rt);f(M)&&m(j),xt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function J(T,M,B){if(M.image.length!==6)return;let j=Ut(T,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+B);let Q=n.get(et);if(et.version!==Q.__version||j===!0){e.activeTexture(s.TEXTURE0+B);let xt=$t.getPrimaries($t.workingColorSpace),ut=M.colorSpace===pi?null:$t.getPrimaries(M.colorSpace),gt=M.colorSpace===pi||xt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let qt=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let U=0;U<6;U++)!qt&&!rt?dt[U]=x(M.image[U],!0,i.maxCubemapSize):dt[U]=rt?M.image[U].image:M.image[U],dt[U]=oe(M,dt[U]);let Et=dt[0],Tt=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),Ht=y(M.internalFormat,Tt,pt,M.colorSpace),Dt=M.isVideoTexture!==!0,te=Q.__version===void 0||j===!0,L=et.dataReady,H=b(M,Et);ft(s.TEXTURE_CUBE_MAP,M);let C;if(qt){Dt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,H,Ht,Et.width,Et.height);for(let U=0;U<6;U++){C=dt[U].mipmaps;for(let Z=0;Z<C.length;Z++){let tt=C[Z];M.format!==un?Tt!==null?Dt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z,0,0,tt.width,tt.height,Tt,tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z,Ht,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z,0,0,tt.width,tt.height,Tt,pt,tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z,Ht,tt.width,tt.height,0,Tt,pt,tt.data)}}}else{if(C=M.mipmaps,Dt&&te){C.length>0&&H++;let U=Ot(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,H,Ht,U.width,U.height)}for(let U=0;U<6;U++)if(rt){Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,dt[U].width,dt[U].height,Tt,pt,dt[U].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Ht,dt[U].width,dt[U].height,0,Tt,pt,dt[U].data);for(let Z=0;Z<C.length;Z++){let Mt=C[Z].image[U].image;Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z+1,0,0,Mt.width,Mt.height,Tt,pt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z+1,Ht,Mt.width,Mt.height,0,Tt,pt,Mt.data)}}else{Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Tt,pt,dt[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Ht,Tt,pt,dt[U]);for(let Z=0;Z<C.length;Z++){let tt=C[Z];Dt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z+1,0,0,Tt,pt,tt.image[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z+1,Ht,Tt,pt,tt.image[U])}}}f(M)&&m(s.TEXTURE_CUBE_MAP),Q.__version=et.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function nt(T,M,B,j,et,Q){let xt=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),gt=y(B.internalFormat,xt,ut,B.colorSpace);if(!n.get(M).__hasExternalTextures){let rt=Math.max(1,M.width>>Q),dt=Math.max(1,M.height>>Q);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,gt,rt,dt,M.depth,0,xt,ut,null):e.texImage2D(et,Q,gt,rt,dt,0,xt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Kt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,et,n.get(B).__webglTexture,0,Bt(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,et,n.get(B).__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(T,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){let j=M.depthTexture,et=j&&j.isDepthTexture?j.type:null,Q=_(M.stencilBuffer,et),xt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Bt(M);Kt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Q,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,T)}else{let j=M.textures;for(let et=0;et<j.length;et++){let Q=j[et],xt=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),gt=y(Q.internalFormat,xt,ut,Q.colorSpace),qt=Bt(M);B&&Kt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,gt,M.width,M.height):Kt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,gt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,gt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);let j=n.get(M.depthTexture).__webglTexture,et=Bt(M);if(M.depthTexture.format===us)Kt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(M.depthTexture.format===ys)Kt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pt(T){let M=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=j}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");at(M.__webglFramebuffer,T)}else if(B){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=s.createRenderbuffer(),ct(M.__webglDepthbuffer[j],T,!1);else{let et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ct(M.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(T,M,B){let j=n.get(T);M!==void 0&&nt(j.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Pt(T)}function It(T){let M=T.texture,B=n.get(T),j=n.get(M);T.addEventListener("dispose",A);let et=T.textures,Q=T.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=M.version,o.memory.textures++),Q){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let gt=0;gt<M.mipmaps.length;gt++)B.__webglFramebuffer[ut][gt]=s.createFramebuffer()}else B.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)B.__webglFramebuffer[ut]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(xt)for(let ut=0,gt=et.length;ut<gt;ut++){let qt=n.get(et[ut]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&Kt(T)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let gt=et[ut];B.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);let qt=r.convert(gt.format,gt.colorSpace),rt=r.convert(gt.type),dt=y(gt.internalFormat,qt,rt,gt.colorSpace,T.isXRRenderTarget===!0),Et=Bt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),ft(s.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)nt(B.__webglFramebuffer[ut][gt],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else nt(B.__webglFramebuffer[ut],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);f(M)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ut=0,gt=et.length;ut<gt;ut++){let qt=et[ut],rt=n.get(qt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),ft(s.TEXTURE_2D,qt),nt(B.__webglFramebuffer,T,qt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),f(qt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),ft(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)nt(B.__webglFramebuffer[gt],T,M,s.COLOR_ATTACHMENT0,ut,gt);else nt(B.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,ut,0);f(M)&&m(ut),e.unbindTexture()}T.depthBuffer&&Pt(T)}function jt(T){let M=T.textures;for(let B=0,j=M.length;B<j;B++){let et=M[B];if(f(et)){let Q=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,xt=n.get(et).__webglTexture;e.bindTexture(Q,xt),m(Q),e.unbindTexture()}}}let Lt=[],I=[];function ve(T){if(T.samples>0){if(Kt(T)===!1){let M=T.textures,B=T.width,j=T.height,et=s.COLOR_BUFFER_BIT,Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(T),ut=M.length>1;if(ut)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let qt=n.get(M[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,B,j,0,0,B,j,et,s.NEAREST),c===!0&&(Lt.length=0,I.length=0,Lt.push(s.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Lt.push(Q),I.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let qt=n.get(M[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Bt(T){return Math.min(i.maxSamples,T.samples)}function Kt(T){let M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(T){let M=o.render.frame;d.get(T)!==M&&(d.set(T,M),T.update())}function oe(T,M){let B=T.colorSpace,j=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==De&&B!==pi&&($t.getTransfer(B)===ue?(j!==un||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Ot(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=w,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=D,this.setTextureCube=Y,this.rebindTextures=At,this.setupRenderTarget=It,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Kt}function ux(s,t){function e(n,i=pi){let r,o=$t.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===jc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return s.BYTE;if(n===Eu)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===Jc)return s.INT;if(n===zi)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===dr)return s.HALF_FLOAT;if(n===Ru)return s.ALPHA;if(n===Cu)return s.RGB;if(n===un)return s.RGBA;if(n===Pu)return s.LUMINANCE;if(n===Iu)return s.LUMINANCE_ALPHA;if(n===us)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===tl)return s.RED;if(n===el)return s.RED_INTEGER;if(n===Lu)return s.RG;if(n===nl)return s.RG_INTEGER;if(n===il)return s.RGBA_INTEGER;if(n===Kr||n===Zr||n===$r||n===Jr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===fc||n===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jr)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Du||n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Lc=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),m=this._getHandJoint(l,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Oe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends yi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,g=null,x=new Dc,f=e.getContextAttributes(),m=null,y=null,_=[],b=[],P=new Yt,A=null,R=new Te;R.layers.enable(1),R.viewport=new ee;let E=new Te;E.layers.enable(2),E.viewport=new ee;let q=[R,E],v=new Lc;v.layers.enable(1),v.layers.enable(2);let w=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=_[J];return nt===void 0&&(nt=new Qs,_[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=_[J];return nt===void 0&&(nt=new Qs,_[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=_[J];return nt===void 0&&(nt=new Qs,_[J]=nt),nt.getHandSpace()};function z(J){let nt=b.indexOf(J.inputSource);if(nt===-1)return;let ct=_[nt];ct!==void 0&&(ct.update(J.inputSource,J.frame,l||o),ct.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let J=0;J<_.length;J++){let nt=b[J];nt!==null&&(b[J]=null,_[J].disconnect(nt))}w=null,K=null,x.reset(),t.setRenderTarget(m),p=null,u=null,h=null,i=null,y=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),f.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){let nt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new $n(p.framebufferWidth,p.framebufferHeight,{format:un,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let nt=null,ct=null,at=null;f.depth&&(at=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=f.stencil?ys:us,ct=f.stencil?xs:zi);let Pt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Pt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new $n(u.textureWidth,u.textureHeight,{format:un,type:Zn,depthTexture:new fo(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(J){for(let nt=0;nt<J.removed.length;nt++){let ct=J.removed[nt],at=b.indexOf(ct);at>=0&&(b[at]=null,_[at].disconnect(ct))}for(let nt=0;nt<J.added.length;nt++){let ct=J.added[nt],at=b.indexOf(ct);if(at===-1){for(let At=0;At<_.length;At++)if(At>=b.length){b.push(ct),at=At;break}else if(b[At]===null){b[At]=ct,at=At;break}if(at===-1)break}let Pt=_[at];Pt&&Pt.connect(ct)}}let D=new N,Y=new N;function k(J,nt,ct){D.setFromMatrixPosition(nt.matrixWorld),Y.setFromMatrixPosition(ct.matrixWorld);let at=D.distanceTo(Y),Pt=nt.projectionMatrix.elements,At=ct.projectionMatrix.elements,It=Pt[14]/(Pt[10]-1),jt=Pt[14]/(Pt[10]+1),Lt=(Pt[9]+1)/Pt[5],I=(Pt[9]-1)/Pt[5],ve=(Pt[8]-1)/Pt[0],Bt=(At[8]+1)/At[0],Kt=It*ve,Rt=It*Bt,oe=at/(-ve+Bt),Ot=oe*-ve;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ot),J.translateZ(oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let T=It+oe,M=jt+oe,B=Kt-Ot,j=Rt+(at-Ot),et=Lt*jt/M*T,Q=I*jt/M*T;J.projectionMatrix.makePerspective(B,j,et,Q,T,M),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function st(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let nt=J.near,ct=J.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),v.near=E.near=R.near=nt,v.far=E.far=R.far=ct,(w!==v.near||K!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,K=v.far);let at=J.parent,Pt=v.cameras;st(v,at);for(let At=0;At<Pt.length;At++)st(Pt[At],at);Pt.length===2?k(v,R,E):v.projectionMatrix.copy(R.projectionMatrix),lt(J,v,at)};function lt(J,nt,ct){ct===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ms*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ft=null;function Ut(J,nt){if(d=nt.getViewerPose(l||o),g=nt,d!==null){let ct=d.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let at=!1;ct.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let At=0;At<ct.length;At++){let It=ct[At],jt=null;if(p!==null)jt=p.getViewport(It);else{let I=h.getViewSubImage(u,It);jt=I.viewport,At===0&&(t.setRenderTargetTextures(y,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(y))}let Lt=q[At];Lt===void 0&&(Lt=new Te,Lt.layers.enable(At),Lt.viewport=new ee,q[At]=Lt),Lt.matrix.fromArray(It.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(It.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(jt.x,jt.y,jt.width,jt.height),At===0&&(v.matrix.copy(Lt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(Lt)}let Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let At=h.getDepthInformation(ct[0]);At&&At.isValid&&At.texture&&x.init(t,At,i.renderState)}}for(let ct=0;ct<_.length;ct++){let at=b[ct],Pt=_[ct];at!==null&&Pt!==void 0&&Pt.update(at,nt,l||o)}ft&&ft(J,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Wt=new Hu;Wt.setAnimationLoop(Ut),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},Ni=new fn,mx=new kt;function gx(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Bu(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),d(f,m)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,b)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,y,_):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===We&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===We&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,b=y.envMapRotation;_&&(f.envMap.value=_,Ni.copy(b),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),f.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(Ni)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,y,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=_*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let b=_.program;n.uniformBlockBinding(y,b)}function l(y,_){let b=i[y.id];b===void 0&&(g(y),b=d(y),i[y.id]=b,y.addEventListener("dispose",f));let P=_.program;n.updateUBOMapping(y,P);let A=t.render.frame;r[y.id]!==A&&(u(y),r[y.id]=A)}function d(y){let _=h();y.__bindingPointIndex=_;let b=s.createBuffer(),P=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=i[y.id],b=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,R=b.length;A<R;A++){let E=Array.isArray(b[A])?b[A]:[b[A]];for(let q=0,v=E.length;q<v;q++){let w=E[q];if(p(w,A,q,P)===!0){let K=w.__offset,z=Array.isArray(w.value)?w.value:[w.value],V=0;for(let $=0;$<z.length;$++){let D=z[$],Y=x(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,K+V,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,_,b,P){let A=y.value,R=_+"_"+b;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let E=P[R];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return P[R]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(y){let _=y.uniforms,b=0,P=16;for(let R=0,E=_.length;R<E;R++){let q=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,w=q.length;v<w;v++){let K=q[v],z=Array.isArray(K.value)?K.value:[K.value];for(let V=0,$=z.length;V<$;V++){let D=z[V],Y=x(D),k=b%P,st=k%Y.boundary,lt=k+st;b+=st,lt!==0&&P-lt<Y.storage&&(b+=P-lt),K.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=b,b+=Y.storage}}}let A=b%P;return A>0&&(b+=P-A),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function f(y){let _=y.target;_.removeEventListener("dispose",f);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var po=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=xi,this.toneMappingExposure=1;let _=this,b=!1,P=0,A=0,R=null,E=-1,q=null,v=new ee,w=new ee,K=null,z=new Ct(0),V=0,$=e.width,D=e.height,Y=1,k=null,st=null,lt=new ee(0,0,$,D),ft=new ee(0,0,$,D),Ut=!1,Wt=new rr,J=!1,nt=!1,ct=new kt,at=new kt,Pt=new N,At=new ee,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Lt(){return R===null?Y:1}let I=n;function ve(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yc}`),e.addEventListener("webglcontextlost",U,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",tt,!1),I===null){let O="webgl2";if(I=ve(O,S),I===null)throw ve(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Bt,Kt,Rt,oe,Ot,T,M,B,j,et,Q,xt,ut,gt,qt,rt,dt,Et,Tt,pt,Ht,Dt,te,L;function H(){Bt=new D0(I),Bt.init(),Dt=new ux(I,Bt),Kt=new T0(I,Bt,t,Dt),Rt=new cx(I),Kt.reverseDepthBuffer&&Rt.buffers.depth.setReversed(!0),oe=new O0(I),Ot=new Zg,T=new hx(I,Bt,Rt,Ot,Kt,Dt,oe),M=new C0(_),B=new L0(_),j=new Gf(I),te=new A0(I,j),et=new N0(I,j,oe,te),Q=new k0(I,et,j,oe),Tt=new F0(I,Kt,T),rt=new R0(Ot),xt=new Kg(_,M,B,Bt,Kt,te,rt),ut=new gx(_,Ot),gt=new Jg,qt=new ix(Bt),Et=new w0(_,M,B,Rt,Q,u,c),dt=new ox(_,Q,Kt),L=new xx(I,oe,Kt,Rt),pt=new E0(I,Bt,oe),Ht=new U0(I,Bt,oe),oe.programs=xt.programs,_.capabilities=Kt,_.extensions=Bt,_.properties=Ot,_.renderLists=gt,_.shadowMap=dt,_.state=Rt,_.info=oe}H();let C=new Nc(_,I);this.xr=C,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Bt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Bt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize($,D,!1))},this.getSize=function(S){return S.set($,D)},this.setSize=function(S,O,G=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,D=O,e.width=Math.floor(S*Y),e.height=Math.floor(O*Y),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set($*Y,D*Y).floor()},this.setDrawingBufferSize=function(S,O,G){$=S,D=O,Y=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(v)},this.getViewport=function(S){return S.copy(lt)},this.setViewport=function(S,O,G,W){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,O,G,W),Rt.viewport(v.copy(lt).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(ft)},this.setScissor=function(S,O,G,W){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,O,G,W),Rt.scissor(w.copy(ft).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(S){Rt.setScissorTest(Ut=S)},this.setOpaqueSort=function(S){k=S},this.setTransparentSort=function(S){st=S},this.getClearColor=function(S){return S.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(S=!0,O=!0,G=!0){let W=0;if(S){let F=!1;if(R!==null){let ot=R.texture.format;F=ot===il||ot===nl||ot===el}if(F){let ot=R.texture.type,mt=ot===Zn||ot===zi||ot===nr||ot===xs||ot===jc||ot===Qc,_t=Et.getClearColor(),vt=Et.getClearAlpha(),Nt=_t.r,Ft=_t.g,bt=_t.b;mt?(p[0]=Nt,p[1]=Ft,p[2]=bt,p[3]=vt,I.clearBufferuiv(I.COLOR,0,p)):(g[0]=Nt,g[1]=Ft,g[2]=bt,g[3]=vt,I.clearBufferiv(I.COLOR,0,g))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",U,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),gt.dispose(),qt.dispose(),Ot.dispose(),M.dispose(),B.dispose(),Q.dispose(),te.dispose(),L.dispose(),xt.dispose(),C.dispose(),C.removeEventListener("sessionstart",Qt),C.removeEventListener("sessionend",Pe),Ee.stop()};function U(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=oe.autoReset,O=dt.enabled,G=dt.autoUpdate,W=dt.needsUpdate,F=dt.type;H(),oe.autoReset=S,dt.enabled=O,dt.autoUpdate=G,dt.needsUpdate=W,dt.type=F}function tt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Mt(S){let O=S.target;O.removeEventListener("dispose",Mt),Zt(O)}function Zt(S){ce(S),Ot.remove(S)}function ce(S){let O=Ot.get(S).programs;O!==void 0&&(O.forEach(function(G){xt.releaseProgram(G)}),S.isShaderMaterial&&xt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,W,F,ot){O===null&&(O=It);let mt=F.isMesh&&F.matrixWorld.determinant()<0,_t=ud(S,O,G,W,F);Rt.setMaterial(W,mt);let vt=G.index,Nt=1;if(W.wireframe===!0){if(vt=et.getWireframeAttribute(G),vt===void 0)return;Nt=2}let Ft=G.drawRange,bt=G.attributes.position,se=Ft.start*Nt,he=(Ft.start+Ft.count)*Nt;ot!==null&&(se=Math.max(se,ot.start*Nt),he=Math.min(he,(ot.start+ot.count)*Nt)),vt!==null?(se=Math.max(se,0),he=Math.min(he,vt.count)):bt!=null&&(se=Math.max(se,0),he=Math.min(he,bt.count));let ye=he-se;if(ye<0||ye===1/0)return;te.setup(F,W,_t,G,vt);let je,ne=pt;if(vt!==null&&(je=j.get(vt),ne=Ht,ne.setIndex(je)),F.isMesh)W.wireframe===!0?(Rt.setLineWidth(W.wireframeLinewidth*Lt()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(F.isLine){let wt=W.linewidth;wt===void 0&&(wt=1),Rt.setLineWidth(wt*Lt()),F.isLineSegments?ne.setMode(I.LINES):F.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else F.isPoints?ne.setMode(I.POINTS):F.isSprite&&ne.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ne.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let wt=F._multiDrawStarts,Ne=F._multiDrawCounts,ie=F._multiDrawCount,_n=vt?j.get(vt).bytesPerElement:1,Xi=Ot.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<ie;Qe++)Xi.setValue(I,"_gl_DrawID",Qe),ne.render(wt[Qe]/_n,Ne[Qe])}else if(F.isInstancedMesh)ne.renderInstances(se,ye,F.count);else if(G.isInstancedBufferGeometry){let wt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ne=Math.min(G.instanceCount,wt);ne.renderInstances(se,ye,Ne)}else ne.render(se,ye)};function zt(S,O,G){S.transparent===!0&&S.side===Ue&&S.forceSinglePass===!1?(S.side=We,S.needsUpdate=!0,an(S,O,G),S.side=Pn,S.needsUpdate=!0,an(S,O,G),S.side=Ue):an(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),f=qt.get(G),f.init(O),y.push(f),G.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ot=F.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){let _t=ot[mt];zt(_t,G,F),W.add(_t)}else zt(ot,G,F),W.add(ot)}),y.pop(),f=null,W},this.compileAsync=function(S,O,G=null){let W=this.compile(S,O,G);return new Promise(F=>{function ot(){if(W.forEach(function(mt){Ot.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){F(S);return}setTimeout(ot,10)}Bt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let yt=null;function St(S){yt&&yt(S)}function Qt(){Ee.stop()}function Pe(){Ee.start()}let Ee=new Hu;Ee.setAnimationLoop(St),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(S){yt=S,C.setAnimationLoop(S),S===null?Ee.stop():Ee.start()},C.addEventListener("sessionstart",Qt),C.addEventListener("sessionend",Pe),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(O),O=C.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,R),f=qt.get(S,y.length),f.init(O),y.push(f),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Wt.setFromProjectionMatrix(at),nt=this.localClippingEnabled,J=rt.init(this.clippingPlanes,nt),x=gt.get(S,m.length),x.init(),m.push(x),C.enabled===!0&&C.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&Ze(ot,O,-1/0,_.sortObjects)}Ze(S,O,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(k,st),jt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,jt&&Et.addToRenderList(x,S),this.info.render.frame++,J===!0&&rt.beginShadows();let G=f.state.shadowsArray;dt.render(G,S,O),J===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=x.opaque,F=x.transmissive;if(f.setupLights(),O.isArrayCamera){let ot=O.cameras;if(F.length>0)for(let mt=0,_t=ot.length;mt<_t;mt++){let vt=ot[mt];xe(W,F,S,vt)}jt&&Et.render(S);for(let mt=0,_t=ot.length;mt<_t;mt++){let vt=ot[mt];ge(x,S,vt,vt.viewport)}}else F.length>0&&xe(W,F,S,O),jt&&Et.render(S),ge(x,S,O);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,O),te.resetDefaultState(),E=-1,q=null,y.pop(),y.length>0?(f=y[y.length-1],J===!0&&rt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Ze(S,O,G,W){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Wt.intersectsSprite(S)){W&&At.setFromMatrixPosition(S.matrixWorld).applyMatrix4(at);let mt=Q.update(S),_t=S.material;_t.visible&&x.push(S,mt,_t,G,At.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Wt.intersectsObject(S))){let mt=Q.update(S),_t=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),At.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),At.copy(mt.boundingSphere.center)),At.applyMatrix4(S.matrixWorld).applyMatrix4(at)),Array.isArray(_t)){let vt=mt.groups;for(let Nt=0,Ft=vt.length;Nt<Ft;Nt++){let bt=vt[Nt],se=_t[bt.materialIndex];se&&se.visible&&x.push(S,mt,se,G,At.z,bt)}}else _t.visible&&x.push(S,mt,_t,G,At.z,null)}}let ot=S.children;for(let mt=0,_t=ot.length;mt<_t;mt++)Ze(ot[mt],O,G,W)}function ge(S,O,G,W){let F=S.opaque,ot=S.transmissive,mt=S.transparent;f.setupLightsView(G),J===!0&&rt.setGlobalState(_.clippingPlanes,G),W&&Rt.viewport(v.copy(W)),F.length>0&&pe(F,O,G),ot.length>0&&pe(ot,O,G),mt.length>0&&pe(mt,O,G),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function xe(S,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new $n(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?dr:Zn,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let ot=f.state.transmissionRenderTarget[W.id],mt=W.viewport||v;ot.setSize(mt.z,mt.w);let _t=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(z),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),jt&&Et.render(G);let vt=_.toneMapping;_.toneMapping=xi;let Nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),J===!0&&rt.setGlobalState(_.clippingPlanes,W),pe(S,G,W),T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let bt=0,se=O.length;bt<se;bt++){let he=O[bt],ye=he.object,je=he.geometry,ne=he.material,wt=he.group;if(ne.side===Ue&&ye.layers.test(W.layers)){let Ne=ne.side;ne.side=We,ne.needsUpdate=!0,On(ye,G,W,je,ne,wt),ne.side=Ne,ne.needsUpdate=!0,Ft=!0}}Ft===!0&&(T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot))}_.setRenderTarget(_t),_.setClearColor(z,V),Nt!==void 0&&(W.viewport=Nt),_.toneMapping=vt}function pe(S,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ot=S.length;F<ot;F++){let mt=S[F],_t=mt.object,vt=mt.geometry,Nt=W===null?mt.material:W,Ft=mt.group;_t.layers.test(G.layers)&&On(_t,O,G,vt,Nt,Ft)}}function On(S,O,G,W,F,ot){S.onBeforeRender(_,O,G,W,F,ot),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(_,O,G,W,S,ot),F.transparent===!0&&F.side===Ue&&F.forceSinglePass===!1?(F.side=We,F.needsUpdate=!0,_.renderBufferDirect(G,O,W,F,S,ot),F.side=Pn,F.needsUpdate=!0,_.renderBufferDirect(G,O,W,F,S,ot),F.side=Ue):_.renderBufferDirect(G,O,W,F,S,ot),S.onAfterRender(_,O,G,W,F,ot)}function an(S,O,G){O.isScene!==!0&&(O=It);let W=Ot.get(S),F=f.state.lights,ot=f.state.shadowsArray,mt=F.state.version,_t=xt.getParameters(S,F.state,ot,O,G),vt=xt.getProgramCacheKey(_t),Nt=W.programs;W.environment=S.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(S.isMeshStandardMaterial?B:M).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Mt),Nt=new Map,W.programs=Nt);let Ft=Nt.get(vt);if(Ft!==void 0){if(W.currentProgram===Ft&&W.lightsStateVersion===mt)return Zl(S,_t),Ft}else _t.uniforms=xt.getUniforms(S),S.onBeforeCompile(_t,_),Ft=xt.acquireProgram(_t,vt),Nt.set(vt,Ft),W.uniforms=_t.uniforms;let bt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=rt.uniform),Zl(S,_t),W.needsLights=fd(S),W.lightsStateVersion=mt,W.needsLights&&(bt.ambientLightColor.value=F.state.ambient,bt.lightProbe.value=F.state.probe,bt.directionalLights.value=F.state.directional,bt.directionalLightShadows.value=F.state.directionalShadow,bt.spotLights.value=F.state.spot,bt.spotLightShadows.value=F.state.spotShadow,bt.rectAreaLights.value=F.state.rectArea,bt.ltc_1.value=F.state.rectAreaLTC1,bt.ltc_2.value=F.state.rectAreaLTC2,bt.pointLights.value=F.state.point,bt.pointLightShadows.value=F.state.pointShadow,bt.hemisphereLights.value=F.state.hemi,bt.directionalShadowMap.value=F.state.directionalShadowMap,bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,bt.spotShadowMap.value=F.state.spotShadowMap,bt.spotLightMatrix.value=F.state.spotLightMatrix,bt.spotLightMap.value=F.state.spotLightMap,bt.pointShadowMap.value=F.state.pointShadowMap,bt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ft,W.uniformsList=null,Ft}function yn(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=fs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Zl(S,O){let G=Ot.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function ud(S,O,G,W,F){O.isScene!==!0&&(O=It),T.resetTextureUnits();let ot=O.fog,mt=W.isMeshStandardMaterial?O.environment:null,_t=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:De,vt=(W.isMeshStandardMaterial?B:M).get(W.envMap||mt),Nt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ft=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),bt=!!G.morphAttributes.position,se=!!G.morphAttributes.normal,he=!!G.morphAttributes.color,ye=xi;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=_.toneMapping);let je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ne=je!==void 0?je.length:0,wt=Ot.get(W),Ne=f.state.lights;if(J===!0&&(nt===!0||S!==q)){let cn=S===q&&W.id===E;rt.setState(W,S,cn)}let ie=!1;W.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ne.state.version||wt.outputColorSpace!==_t||F.isBatchedMesh&&wt.batching===!1||!F.isBatchedMesh&&wt.batching===!0||F.isBatchedMesh&&wt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&wt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&wt.instancing===!1||!F.isInstancedMesh&&wt.instancing===!0||F.isSkinnedMesh&&wt.skinning===!1||!F.isSkinnedMesh&&wt.skinning===!0||F.isInstancedMesh&&wt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&wt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&wt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&wt.instancingMorph===!1&&F.morphTexture!==null||wt.envMap!==vt||W.fog===!0&&wt.fog!==ot||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==rt.numPlanes||wt.numIntersection!==rt.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Ft||wt.morphTargets!==bt||wt.morphNormals!==se||wt.morphColors!==he||wt.toneMapping!==ye||wt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,wt.__version=W.version);let _n=wt.currentProgram;ie===!0&&(_n=an(W,O,F));let Xi=!1,Qe=!1,Zo=!1,Me=_n.getUniforms(),ai=wt.uniforms;if(Rt.useProgram(_n.program)&&(Xi=!0,Qe=!0,Zo=!0),W.id!==E&&(E=W.id,Qe=!0),Xi||q!==S){Kt.reverseDepthBuffer?(ct.copy(S.projectionMatrix),bf(ct),Sf(ct),Me.setValue(I,"projectionMatrix",ct)):Me.setValue(I,"projectionMatrix",S.projectionMatrix),Me.setValue(I,"viewMatrix",S.matrixWorldInverse);let cn=Me.map.cameraPosition;cn!==void 0&&cn.setValue(I,Pt.setFromMatrixPosition(S.matrixWorld)),Kt.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,Qe=!0,Zo=!0)}if(F.isSkinnedMesh){Me.setOptional(I,F,"bindMatrix"),Me.setOptional(I,F,"bindMatrixInverse");let cn=F.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Me.setValue(I,"boneTexture",cn.boneTexture,T))}F.isBatchedMesh&&(Me.setOptional(I,F,"batchingTexture"),Me.setValue(I,"batchingTexture",F._matricesTexture,T),Me.setOptional(I,F,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",F._indirectTexture,T),Me.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",F._colorsTexture,T));let $o=G.morphAttributes;if(($o.position!==void 0||$o.normal!==void 0||$o.color!==void 0)&&Tt.update(F,G,_n),(Qe||wt.receiveShadow!==F.receiveShadow)&&(wt.receiveShadow=F.receiveShadow,Me.setValue(I,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ai.envMap.value=vt,ai.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(ai.envMapIntensity.value=O.environmentIntensity),Qe&&(Me.setValue(I,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&dd(ai,Zo),ot&&W.fog===!0&&ut.refreshFogUniforms(ai,ot),ut.refreshMaterialUniforms(ai,W,Y,D,f.state.transmissionRenderTarget[S.id]),fs.upload(I,yn(wt),ai,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(fs.upload(I,yn(wt),ai,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(I,"center",F.center),Me.setValue(I,"modelViewMatrix",F.modelViewMatrix),Me.setValue(I,"normalMatrix",F.normalMatrix),Me.setValue(I,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let cn=W.uniformsGroups;for(let Jo=0,pd=cn.length;Jo<pd;Jo++){let $l=cn[Jo];L.update($l,_n),L.bind($l,_n)}}return _n}function dd(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function fd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,O,G){Ot.get(S.texture).__webglTexture=O,Ot.get(S.depthTexture).__webglTexture=G;let W=Ot.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let G=Ot.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){R=S,P=O,A=G;let W=!0,F=null,ot=!1,mt=!1;if(S){let vt=Ot.get(S);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(vt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(vt.__hasExternalTextures)T.rebindTextures(S,Ot.get(S.texture).__webglTexture,Ot.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let bt=S.depthTexture;if(vt.__boundDepthTexture!==bt){if(bt!==null&&Ot.has(bt)&&(S.width!==bt.image.width||S.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(mt=!0);let Ft=Ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?F=Ft[O][G]:F=Ft[O],ot=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?F=Ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?F=Ft[G]:F=Ft,v.copy(S.viewport),w.copy(S.scissor),K=S.scissorTest}else v.copy(lt).multiplyScalar(Y).floor(),w.copy(ft).multiplyScalar(Y).floor(),K=Ut;if(Rt.bindFramebuffer(I.FRAMEBUFFER,F)&&W&&Rt.drawBuffers(S,F),Rt.viewport(v),Rt.scissor(w),Rt.setScissorTest(K),ot){let vt=Ot.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,vt.__webglTexture,G)}else if(mt){let vt=Ot.get(S.texture),Nt=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.__webglTexture,G||0,Nt)}E=-1},this.readRenderTargetPixels=function(S,O,G,W,F,ot,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){Rt.bindFramebuffer(I.FRAMEBUFFER,_t);try{let vt=S.texture,Nt=vt.format,Ft=vt.type;if(!Kt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-W&&G>=0&&G<=S.height-F&&I.readPixels(O,G,W,F,Dt.convert(Nt),Dt.convert(Ft),ot)}finally{let vt=R!==null?Ot.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,W,F,ot,mt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){let vt=S.texture,Nt=vt.format,Ft=vt.type;if(!Kt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-W&&G>=0&&G<=S.height-F){Rt.bindFramebuffer(I.FRAMEBUFFER,_t);let bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(O,G,W,F,Dt.convert(Nt),Dt.convert(Ft),0);let se=R!==null?Ot.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,se);let he=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Mf(I,he,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(bt),I.deleteSync(he),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,G=0){S.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-G),F=Math.floor(S.image.width*W),ot=Math.floor(S.image.height*W),mt=O!==null?O.x:0,_t=O!==null?O.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,mt,_t,F,ot),Rt.unbindTexture()},this.copyTextureToTexture=function(S,O,G=null,W=null,F=0){S.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],O=arguments[2],F=arguments[3]||0,G=null);let ot,mt,_t,vt,Nt,Ft;G!==null?(ot=G.max.x-G.min.x,mt=G.max.y-G.min.y,_t=G.min.x,vt=G.min.y):(ot=S.image.width,mt=S.image.height,_t=0,vt=0),W!==null?(Nt=W.x,Ft=W.y):(Nt=0,Ft=0);let bt=Dt.convert(O.format),se=Dt.convert(O.type);T.setTexture2D(O,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let he=I.getParameter(I.UNPACK_ROW_LENGTH),ye=I.getParameter(I.UNPACK_IMAGE_HEIGHT),je=I.getParameter(I.UNPACK_SKIP_PIXELS),ne=I.getParameter(I.UNPACK_SKIP_ROWS),wt=I.getParameter(I.UNPACK_SKIP_IMAGES),Ne=S.isCompressedTexture?S.mipmaps[F]:S.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ne.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_t),I.pixelStorei(I.UNPACK_SKIP_ROWS,vt),S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,F,Nt,Ft,ot,mt,bt,se,Ne.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,F,Nt,Ft,Ne.width,Ne.height,bt,Ne.data):I.texSubImage2D(I.TEXTURE_2D,F,Nt,Ft,ot,mt,bt,se,Ne),I.pixelStorei(I.UNPACK_ROW_LENGTH,he),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye),I.pixelStorei(I.UNPACK_SKIP_PIXELS,je),I.pixelStorei(I.UNPACK_SKIP_ROWS,ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wt),F===0&&O.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Rt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G=null,W=null,F=0){S.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],O=arguments[3],F=arguments[4]||0);let ot,mt,_t,vt,Nt,Ft,bt,se,he,ye=S.isCompressedTexture?S.mipmaps[F]:S.image;G!==null?(ot=G.max.x-G.min.x,mt=G.max.y-G.min.y,_t=G.max.z-G.min.z,vt=G.min.x,Nt=G.min.y,Ft=G.min.z):(ot=ye.width,mt=ye.height,_t=ye.depth,vt=0,Nt=0,Ft=0),W!==null?(bt=W.x,se=W.y,he=W.z):(bt=0,se=0,he=0);let je=Dt.convert(O.format),ne=Dt.convert(O.type),wt;if(O.isData3DTexture)T.setTexture3D(O,0),wt=I.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)T.setTexture2DArray(O,0),wt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let Ne=I.getParameter(I.UNPACK_ROW_LENGTH),ie=I.getParameter(I.UNPACK_IMAGE_HEIGHT),_n=I.getParameter(I.UNPACK_SKIP_PIXELS),Xi=I.getParameter(I.UNPACK_SKIP_ROWS),Qe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ft),S.isDataTexture||S.isData3DTexture?I.texSubImage3D(wt,F,bt,se,he,ot,mt,_t,je,ne,ye.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,F,bt,se,he,ot,mt,_t,je,ye.data):I.texSubImage3D(wt,F,bt,se,he,ot,mt,_t,je,ne,ye),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ie),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_n),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Qe),F===0&&O.generateMipmaps&&I.generateMipmap(wt),Rt.unbindTexture()},this.initRenderTarget=function(S){Ot.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Rt.unbindTexture()},this.resetState=function(){P=0,A=0,R=null,Rt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===sl?"display-p3":"srgb",e.unpackColorSpace=$t.workingColorSpace===Io?"display-p3":"srgb"}};var mo=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},or=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new N,ar=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var su=new N,ru=new ee,ou=new ee,yx=new N,au=new kt,Hr=new N,Pa=new nn,cu=new kt,Ia=new bs,As=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hr),this.boundingSphere.expandByPoint(Hr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),t.ray.intersectsSphere(Pa)!==!1&&(cu.copy(i).invert(),Ia.copy(t.ray).applyMatrix4(cu),!(this.boundingBox!==null&&Ia.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ia)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ru.fromBufferAttribute(i.attributes.skinIndex,t),ou.fromBufferAttribute(i.attributes.skinWeight,t),su.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ou.getComponent(r);if(o!==0){let a=ru.getComponent(r);au.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(yx.copy(su).applyMatrix4(au),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Bi=class extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}},Es=class extends Oe{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ge,d=Ge,h,u){super(null,o,a,c,l,d,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lu=new kt,_x=new kt,Ts=class s{constructor(t=[],e=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:_x;lu.multiplyMatrices(a,e[r]),lu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Es(e,t,t,un,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Bi),this.bones.push(o),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},jn=class extends Jt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new kt,hu=new kt,Vr=[],uu=new dn,vx=new kt,Xs=new de,qs=new nn,Rs=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),uu.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),qs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,as),hu.multiplyMatrices(n,as),Xs.matrixWorld=hu,Xs.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){let c=Vr[o];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(i*this.count),i,this.count,tl,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cr=class extends sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},go=new N,xo=new N,du=new kt,Ys=new bs,Gr=new nn,La=new N,fu=new N,Cs=class extends me{constructor(t=new we,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)go.fromBufferAttribute(e,i-1),xo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=go.distanceTo(xo);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;du.copy(i).invert(),Ys.copy(t.ray).applyMatrix4(du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,f=g-1;x<f;x+=l){let m=d.getX(x),y=d.getX(x+1),_=Wr(this,t,Ys,c,m,y);_&&e.push(_)}if(this.isLineLoop){let x=d.getX(g-1),f=d.getX(p),m=Wr(this,t,Ys,c,x,f);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,f=g-1;x<f;x+=l){let m=Wr(this,t,Ys,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Wr(this,t,Ys,c,g-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wr(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(go.fromBufferAttribute(o,i),xo.fromBufferAttribute(o,r),e.distanceSqToSegment(go,xo,La,fu)>n)return;La.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(La);if(!(c<t.near||c>t.far))return{distance:c,point:fu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var pu=new N,mu=new N,yo=class extends Cs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)pu.fromBufferAttribute(e,i),mu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pu.distanceTo(mu);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_o=class extends Cs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},lr=class extends sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gu=new kt,Uc=new bs,Xr=new nn,qr=new N,Hi=class extends me{constructor(t=new we,e=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;gu.copy(i).invert(),Uc.copy(t.ray).applyMatrix4(gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let f=l.getX(g);qr.fromBufferAttribute(h,f),xu(qr,f,c,i,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,x=p;g<x;g++)qr.fromBufferAttribute(h,g),xu(qr,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xu(s,t,e,n,i,r,o){let a=Uc.distanceSqToPoint(s);if(a<e){let c=new N;Uc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,d=new Yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Mo=class s extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new N,u=new N,p=[],g=[],x=[],f=[];for(let m=0;m<=n;m++){let y=[],_=m/n,b=0;m===0&&o===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let A=P/e;h.x=-t*Math.cos(i+A*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(i+A*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),f.push(A+b,1-_),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=d[m][y+1],b=d[m][y],P=d[m+1][y],A=d[m+1][y+1];(m!==0||o>0)&&p.push(_,b,A),(m!==n-1||c<Math.PI)&&p.push(b,P,A)}this.setIndex(p),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _i=class extends sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rn=class extends _i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Yr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function yu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function qu(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var vi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends vi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=t,a=2*e-n;break;case ph:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:o=t,c=2*n-e;break;case ph:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,f=x*g,m=-u*f+2*u*x-u*g,y=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-p)*f+(1.5+p)*x+.5*g,b=p*f-p*x;for(let P=0;P!==a;++P)r[P]=m*o[d+P]+y*o[l+P]+_*o[c+P]+b*o[h+P];return r}},Fc=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(i-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}},kc=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _s:e=this.InterpolantFactoryMethodDiscrete;break;case vs:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Mx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(i)c=!0;else{let h=a*n,u=h-n,p=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[u+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=vs;var Mi=class extends pn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=_s;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends pn{};bo.prototype.ValueTypeName="color";var Qn=class extends pn{};Qn.prototype.ValueTypeName="number";var zc=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let d=l+a;l!==d;l+=4)Fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},ti=class extends pn{InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends pn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=_s;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends pn{};ei.prototype.ValueTypeName="vector";var So=class{constructor(t="",e=-1,n=[],i=qd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(wx(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let d=bx(c);c=yu(c,1,d),l=yu(l,1,d),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qn(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],d=l.name.match(r);if(d&&d.length>1){let h=d[1],u=i[h];u||(i[h]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,p,g,x){if(p.length!==0){let f=[],m=[];qu(p,f,m,g),f.length!==0&&x.push(new h(u,f,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)p[u[g].morphTargets[x]]=-1;for(let x in p){let f=[],m=[];for(let y=0;y!==u[g].morphTargets.length;++y){let _=u[g];f.push(_.time),m.push(_.morphTarget===x?1:0)}i.push(new Qn(".morphTargetInfluence["+x+"]",f,m))}c=p.length*o}else{let p=".bones["+e[h].name+"]";n(ei,p+".position",u,"pos",i),n(ti,p+".quaternion",u,"rot",i),n(ei,p+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Sx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qn;case"vector":case"vector2":case"vector3":case"vector4":return ei;case"color":return bo;case"quaternion":return ti;case"bool":case"boolean":return Mi;case"string":return bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Sx(s.type);if(s.times===void 0){let e=[],n=[];qu(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var mi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Bc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&i.onStart!==void 0&&i.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,i.onProgress!==void 0&&i.onProgress(d,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}},Ax=new Bc,ni=class{constructor(t){this.manager=t!==void 0?t:Ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gn={},Hc=class extends Error{constructor(t,e){super(t),this.response=e}},hr=class extends ni{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=mi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Gn[t]!==void 0){Gn[t].push({onLoad:e,onProgress:n,onError:i});return}Gn[t]=[],Gn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let d=Gn[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,x=0,f=new ReadableStream({start(m){y();function y(){h.read().then(({done:_,value:b})=>{if(_)m.close();else{x+=b.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,R=d.length;A<R;A++){let E=d[A];E.onProgress&&E.onProgress(P)}m.enqueue(b),y()}},_=>{m.error(_)})}}});return new Response(f)}else throw new Hc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{mi.add(t,l);let d=Gn[t];delete Gn[t];for(let h=0,u=d.length;h<u;h++){let p=d[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let d=Gn[t];if(d===void 0)throw this.manager.itemError(t),l;delete Gn[t];for(let h=0,u=d.length;h<u;h++){let p=d[h];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Vc=class extends ni{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=mi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ir("img");function c(){d(),mi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){d(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var wo=class extends ni{constructor(t){super(t)}load(t,e,n,i){let r=new Oe,o=new Vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ps=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ao=class extends Ps{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Da=new kt,_u=new N,vu=new N,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_u.setFromMatrixPosition(t.matrixWorld),e.position.copy(_u),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gc=class extends ur{constructor(){super(new Te(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ms*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Is=class extends Ps{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Mu=new kt,Ks=new N,Na=new N,Wc=class extends ur{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),Na.copy(n.position),Na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Na),n.updateMatrixWorld(),i.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu)}},Eo=class extends Ps{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xc=class extends ur{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Ps{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Si=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},To=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ro=class extends ni{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=mi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),mi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});mi.add(t,c),r.manager.itemStart(t)}};var al="\\[\\]\\.:\\/",Ex=new RegExp("["+al+"]","g"),cl="[^"+al+"]",Tx="[^"+al.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",cl),Cx=/(WCOD+)?/.source.replace("WCOD",Tx),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),Lx=new RegExp("^"+Rx+Cx+Px+Ix+"$"),Dx=["material","materials","bones","map"],qc=class{constructor(t,e,n){let i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(t){let e=Lx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=qc;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);var X={title:"Haenyeo: One Breath Dive",tagline:"Go down on a single breath, and come up before it runs out",loading:"Waiting for the tide",failed:"The game could not start. Please reload the page",gl:"Redrawing the scene",start:"Head out to sea",cont:"Carry on diving",next:"On to dive day {n}",dailyBtn:"Today’s tide",dailyDone:"Today’s tide, once more",bulteok:"Visit the fire",restart:"Start over",restartAsk:"Your money, field guide and Grandma’s things will all be gone. Start from the beginning?",yes:"Yes, start over",no:"No",close:"Close",keys:"WASD swim · Shift or Space dive, let go to rise · E pick · Mouse look around",touch:"Swim with the left circle. Hold the float to go down, let go to come up",won:"₩{n}",m:"{n}m",breath:"Breath",stick:"Swim",dive:"Dive",rise:"Let go to rise",take:"Pick",takes:{octopus:"Pull",turtle:"Cut net",junk:"Clear",bell:"Wipe",keep:"Pick up",relic:"Pick up",miyeok:"Cut",abalone:"Pry",abalone2:"Pry",now:"Now!",wait:"Wait"},free:"Let it go",keepit:"Keep it",bag:"Net",pause:"Rest",endDay:"Finish the day",resume:"Keep diving",again:"Restart this day",quit:"Back to title",help:["When the breath ring turns red, let go of Dive and come up.","With abalone, press again when the shaking stops and it shines.","Surface with almost no breath left and your catch is worth more."],tut:["","Hold Dive to go down. Swim towards something that glints","Hold Shift to go down. Use WASD to reach something that glints","A conch. Press Pick","A conch. Press E","That whistle is the sumbisori. Each time you surface, your catch goes into the float","You have your breath back. Down you go","Well done. Keep picking until half your breath is left","Now let go of Dive and come up"],mercy:"The old divers showed you how to breathe again. Your breath lasts a little longer",low:"Not much breath left",full:"Your net is full. Come up",edge:"Open sea starts here",late:"The sun is nearly down",dusk:"The sun is down. Come up",sting:"A jellyfish stung you. You are losing breath",flow:"Strong current. Stay close to the rocks",air:"An air pocket. You can breathe here",pry:"Wait until the shaking stops",stuck:"Too soon. It has clamped down",small:"This one is still young",virtue:"The sea will remember that",oct:"An octopus. Tap fast to pull it out",octLost:"It slipped back into its pot",hold:{turtle:"Hold to cut the net",junk:"Hold to clear the net",bell:"Hold to wipe off the mud"},cutLeft:"{n} more to cut",freed:"The turtle circles you once and heads for open sea",bell:"The bell rings and the water clears",dolphin:"Dolphins. Swim along with them",relic:"Grandma’s prying iron. Now go up",found:"{k}. Take it back to the fire",stored:"{n} in the float",long:["Long breath, better price","Last breath, half as much again"],woke:"You blacked out and lost {n}",woke0:"You blacked out. Catch your breath first",goalDone:"That is everything for today",goalSub:"You can stay until sunset",more:"Dive on, or surface and finish the day",newDex:"Added to your guide",places:["Home bay","Kelp forest","Below the cliff","Night sea","Last Breath Rock"],ranks:["Beginner","Skilled diver","Master diver"],who:["Granny Sundeok","Auntie Okja","Granny Malsun"],days:[["First dive",0,"Look for conches stuck to the rocks","This float was your grandmother’s. Don’t be greedy. Five conches, that’s all. When half your breath is left, you come up."],["Three abalone",0,"Abalone cling to the sides of rocks","Touch an abalone and it clamps down. Slip the iron in and stay still. When the shaking stops, pull."],["Seaweed at sunset",1,"Hold the button to cut seaweed","Take the sickle today. The seaweed is at its prettiest when the sun goes down. Bring some urchins too."],["The kelp forest",1,"Silver fish gather in the middle of the forest","There’s a current in the forest. Don’t fight it, get behind a rock. The sea cucumbers will be lying on the sand."],["Something in the net",2,"Find the big net first","A net drifted in last night and something is struggling in it. You have the best eyes here. Go and see."],["A guest in the pot",2,"Octopuses live in the pots on the sand","You don’t catch an octopus with strength. Well, in the end you do. Ink or no ink, don’t let go."],["Below the cliff",0,"Follow the wall down","You’re a proper diver now, so you should see the bottom of the cliff. Breath goes faster down there. Keep clear of the jellyfish."],["Air in the cave",1,"There is air under the cave roof","Your grandmother knew a cave nobody else did. Right at the end you can breathe under the roof. That’s where all the big abalone live."],["The wreck’s bell",2,"Find the bell of the broken ship","On cloudy days they used to ring the sunken ship’s bell, and the water cleared. So they said. Go and hear for yourself."],["A sea full of lights",1,"The water glows as you swim","On a night with no moon the sea lights up. Six scallops, and take a good long look."],["Beside the dolphins",0,"Keep swimming, don’t stop","When the dolphins come we call out to them, go under, go under. Don’t be afraid. Swim along beside them."],["Last Breath Rock",0,"Under the rock, in the deepest place","Your grandmother left her iron at that rock on her last dive. She could have gone further, she said, but she came back. You come back too."]],daily:["Today’s tide",1,"Today’s sea is only here today","The sea is different every day. You can only see today’s today."],names:{turban:"Conch",urchin:"Urchin",abalone:"Abalone",abalone2:"Big abalone",cucumber:"Sea cucumber",cucumber2:"Red cucumber",squirt:"Sea squirt",scallop:"Scallop",miyeok:"Seaweed",octopus:"Octopus",jaridom:"Damselfish",dol:"Knifejaw",turtle:"Sea turtle",jelly:"Jellyfish",dolphin:"Dolphin",whale:"Humpback",junk:"Lost net",bell:"Ship’s bell",along:"With dolphins",relic:"Grandma’s iron",keep:"Grandma’s things"},dexNote:["Lives on the sides of rocks","Moves its spines slowly","Pull when the shaking stops","Deep down. Comes closer if you are kind","Lies about on the sand","Turns red in deep sand","Squirts when you touch it","Half buried in the sand","Cut it at the foot","Makes its home in a pot","Circles the rocks in a crowd","Has very neat stripes","Comes up to breathe","Stings if you get close","Follows you if you swim fast","Passes far out in winter"],keeps:[["One rubber shoe","She left them at the water’s edge when she went in. The other one is at home."],["Hairpin","She always wore this on dive days. It is worn smooth."],["Old goggles","Bought with her first pay. Her name is scratched inside."],["Chipped bowl","They all ate barley rice from this one by the fire."],["Hand hoe","When the tide was wrong she was in the field. It is on its third handle."],["Pebble","Wet it and you see a whale. It was always in her pocket."],["Glass float","Drifted here from a far island. Green when you hold it to the sun."],["Tin lunch box","Scratched into the lid with a nail: eat slowly, go slowly."],["Two buttons","From Grandpa’s jacket, from the day the boat did not come back."],["Tin can","Full of sweet wrappers. She ate them all but the ones for her grandchildren."],["A pair of jade rings","One is Mum’s. The other one is mine now."],["Grandma’s iron","Carved in the handle: breath is something you keep some of."]],tabs:{day:"Days",gear:"Gear",dex:"Guide",keep:"Grandma’s"},go:"Go diving",locked:"Not yet",goalH:"To do",money:"Money",stars:"Stars",virtueN:"Kindness to the sea {n}",best:"Best day {n}",ups:{fin:["Fins","Swim faster"],lung:["Breath training","Five more seconds of breath"],lead:["Lead weights","Sink and rise faster"],suit:["Rubber suit","Use less breath deep down"],hook:["Prying iron","More time to pry abalone"],bag:["Net bag","Carry four more at a time"],glass:["Goggles","See further, spot glints sooner"],cover:["Float cover","The flower cloth Grandma used to sew"]},max:"Complete",res:{ok:"Day done",no:"The sun went down",noSub:"You keep the money. Try the task again next tide",long:"Long breaths: {n}",lost:"Lost: {n}",rank:"From today: {r}",next:"Rest by the fire",again:"Try again",star:"Next star: {n}",sum:"Earned today",keep:"You found something of Grandma’s",dex:"New in your guide: {n}"},end:["Keep some breath","So said the handle. Grandma always turned back in time. There is another tide tomorrow.","Today’s tide is now open"],endBtn:"To the fire"};function ll(s,t){if(t===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===fr||t===Po){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===fr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Do=class extends ni{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new gl(e)}),this.register(function(e){return new xl(e)}),this.register(function(e){return new El(e)}),this.register(function(e){return new Tl(e)}),this.register(function(e){return new Rl(e)}),this.register(function(e){return new _l(e)}),this.register(function(e){return new vl(e)}),this.register(function(e){return new Ml(e)}),this.register(function(e){return new bl(e)}),this.register(function(e){return new ml(e)}),this.register(function(e){return new Sl(e)}),this.register(function(e){return new yl(e)}),this.register(function(e){return new Al(e)}),this.register(function(e){return new wl(e)}),this.register(function(e){return new fl(e)}),this.register(function(e){return new Cl(e)}),this.register(function(e){return new Pl(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Si.extractUrlBase(t);o=Si.resolveURL(l,this.path)}else o=Si.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new hr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(d){e(d),r.manager.itemEnd(t)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Ju){try{o[Xt.KHR_BINARY_GLTF]=new Il(t)}catch(h){i&&i(h);return}r=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new kl(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case Xt.KHR_MATERIALS_UNLIT:o[h]=new pl;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ll(r,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[h]=new Dl;break;case Xt.KHR_MESH_QUANTIZATION:o[h]=new Nl;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function Nx(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fl=class{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,d=new Ct(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],De);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Eo(d),l.distance=h;break;case"spot":l=new Is(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},pl=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(t,e,n){let i=[];t.color=new Ct(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],De),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Be))}return Promise.all(i)}},ml=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},gl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Yt(a,a)}return Promise.all(r)}},xl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},yl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},_l=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Ct(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],De)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Be)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ml=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ct().setRGB(a[0],a[1],a[2],De),Promise.all(r)}},bl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Sl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ct().setRGB(a[0],a[1],a[2],De),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Be)),Promise.all(r)}},wl=class{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Al=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},El=class{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Tl=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Rl=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Cl=class{constructor(t){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,d=i.count,h=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,u,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(p),d,h,u,i.mode,i.filter),p})})}else return null}},Pl=class{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==mn.TRIANGLES&&l.mode!==mn.TRIANGLE_STRIP&&l.mode!==mn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(d=>(c[l]=d,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,p=[];for(let g of h){let x=new kt,f=new N,m=new Fe,y=new N(1,1,1),_=new Rs(g.geometry,g.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),_.setMatrixAt(b,x.compose(f,m,y));for(let b in c)if(b==="_COLOR_0"){let P=c[b];_.instanceColor=new jn(P.array,P.itemSize,P.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);me.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}},Ju="glTF",mr=12,Yu={JSON:1313821514,BIN:5130562},Il=class{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ju)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-mr,r=new DataView(t,mr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Yu.JSON){let l=new Uint8Array(t,mr+o,a);this.content=n.decode(l)}else if(c===Yu.BIN){let l=mr+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ll=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let d in o){let h=Ol[d]||d.toLowerCase();a[h]=o[d]}for(let d in t.attributes){let h=Ol[d]||d.toLowerCase();if(o[d]!==void 0){let u=n.accessors[t.attributes[d]],p=Ns[u.componentType];l[h]=p.name,c[h]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){i.decodeDracoFile(d,function(p){for(let g in p.attributes){let x=p.attributes[g],f=c[g];f!==void 0&&(x.normalized=f)}h(p)},a,l,De,u)})})}},Dl=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Nl=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},No=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,d=i-e,h=(n-e)/d,u=h*h,p=u*h,g=t*l,x=g-l,f=-2*p+3*u,m=p-u,y=1-f,_=m-u+h;for(let b=0;b!==a;b++){let P=o[x+b+a],A=o[x+b+c]*d,R=o[g+b+a],E=o[g+b]*d;r[b]=y*P+_*A+f*R+m*E}return r}},Ux=new Fe,Ul=class extends No{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Ux.fromArray(r).normalize().toArray(r),r}},mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ku={9728:Ge,9729:Ve,9984:$c,9985:$s,9986:cs,9987:hn},Zu={33071:qn,33648:er,10497:Kn},hl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ol={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ox={CUBICSPLINE:void 0,LINEAR:vs,STEP:_s},ul={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new _i({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),s.DefaultMaterial}function Vi(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ii(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function kx(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,d=t.length;l<d;l++){let h=t[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,d=t.length;l<d;l++){let h=t[l];if(n){let u=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):s.attributes.position;o.push(u)}if(i){let u=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let d=l[0],h=l[1],u=l[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function zx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bx(s){let t,e=s.extensions&&s.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+dl(e.attributes):t=s.indices+":"+dl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+dl(s.targets[n]);return t}function dl(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Fl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Vx=new kt,kl=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Nx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new wo(this.options.manager):this.textureLoader=new Ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Vi(r,a,i),ii(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,d]of o.children.entries())r(d,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Si.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=hl[i.type],a=Ns[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Jt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=hl[i.type],l=Ns[i.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,f;if(p&&p!==h){let m=Math.floor(u/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=e.cache.get(y);_||(x=new l(a,m*p,i.count*p/d),_=new or(x,p/d),e.cache.add(y,_)),f=new ar(_,c,u%p/d,g)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),f=new Jt(x,c,g);if(i.sparse!==void 0){let m=hl.SCALAR,y=Ns[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,P=new y(o[1],_,i.sparse.count*m),A=new l(o[2],b,i.sparse.count*c);a!==null&&(f=new Jt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let R=0,E=P.length;R<E;R++){let q=P[R];if(f.setX(q,A[R*c]),c>=2&&f.setY(q,A[R*c+1]),c>=3&&f.setZ(q,A[R*c+2]),c>=4&&f.setW(q,A[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return d.magFilter=Ku[u.magFilter]||Ve,d.minFilter=Ku[u.minFilter]||hn,d.wrapS=Zu[u.wrapS]||Kn,d.wrapT=Zu[u.wrapT]||Kn,i.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let u=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(c).then(function(h){return new Promise(function(u,p){let g=u;e.isImageBitmapLoader===!0&&(g=function(x){let f=new Oe(x);f.needsUpdate=!0,u(f)}),e.load(Si.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),ii(h,o),h.userData.mimeType=o.mimeType||Hx(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[t]=d,d}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new lr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new cr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return _i}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[Xt.KHR_MATERIALS_UNLIT]){let h=i[Xt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,e))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ct(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],De),a.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",h.baseColorTexture,Be)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ue);let d=r.alphaMode||ul.OPAQUE;if(d===ul.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===ul.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==In&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Yt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==In&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==In){let h=r.emissiveFactor;a.emissive=new Ct().setRGB(h[0],h[1],h[2],De)}return r.emissiveTexture!==void 0&&o!==In&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Be)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ii(h,r),e.associations.set(h,{materials:t}),r.extensions&&Vi(i,h,r),h})}createUniqueName(t){let e=le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return $u(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],d=Bx(l),h=i[d];if(h)o.push(h.promise);else{let u;l.extensions&&l.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=$u(new we,l,e),i[d]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let d=o[c].material===void 0?Fx(this.cache):this.getDependency("material",o[c].material);a.push(d)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let p=0,g=d.length;p<g;p++){let x=d[p],f=o[p],m,y=l[p];if(f.mode===mn.TRIANGLES||f.mode===mn.TRIANGLE_STRIP||f.mode===mn.TRIANGLE_FAN||f.mode===void 0)m=r.isSkinnedMesh===!0?new As(x,y):new de(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===mn.TRIANGLE_STRIP?m.geometry=ll(m.geometry,Po):f.mode===mn.TRIANGLE_FAN&&(m.geometry=ll(m.geometry,fr));else if(f.mode===mn.LINES)m=new yo(x,y);else if(f.mode===mn.LINE_STRIP)m=new Cs(x,y);else if(f.mode===mn.LINE_LOOP)m=new _o(x,y);else if(f.mode===mn.POINTS)m=new Hi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&zx(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),ii(m,r),f.extensions&&Vi(i,m,f),e.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)e.associations.set(h[p],{meshes:t,primitives:p});if(h.length===1)return r.extensions&&Vi(i,h[0],r),h[0];let u=new be;r.extensions&&Vi(i,u,r),e.associations.set(u,{meshes:t});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Te(Fu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ii(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,d=o.length;l<d;l++){let h=o[l];if(h){a.push(h);let u=new kt;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ts(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],d=[];for(let h=0,u=i.channels.length;h<u;h++){let p=i.channels[h],g=i.samplers[p.sampler],x=p.target,f=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){let u=h[0],p=h[1],g=h[2],x=h[3],f=h[4],m=[];for(let y=0,_=u.length;y<_;y++){let b=u[y],P=p[y],A=g[y],R=x[y],E=f[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let q=n._createAnimationTracks(b,P,A,R,E);if(q)for(let v=0;v<q.length;v++)m.push(q[v])}return new So(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,d=a.length;l<d;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Vx)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let d;if(r.isBone===!0?d=new Bi:l.length>1?d=new be:l.length===1?d=l[0]:d=new me,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(r.name&&(d.userData.name=r.name,d.name=o),ii(d,r),r.extensions&&Vi(n,d,r),r.matrix!==void 0){let h=new kt;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new be;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&Vi(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let d=0,h=c.length;d<h;d++)r.add(c[d]);let l=d=>{let h=new Map;for(let[u,p]of i.associations)(u instanceof sn||u instanceof Oe)&&h.set(u,p);return d.traverse(u=>{let p=i.associations.get(u);p!=null&&h.set(u,p)}),h};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];wi[r.path]===wi.weights?t.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(wi[r.path]){case wi.weights:l=Qn;break;case wi.rotation:l=ti;break;case wi.position:case wi.scale:l=ei;break;default:switch(n.itemSize){case 1:l=Qn;break;case 2:case 3:default:l=ei;break}break}let d=i.interpolation!==void 0?Ox[i.interpolation]:vs,h=this._getArrayFromAccessor(n);for(let u=0,p=c.length;u<p;u++){let g=new l(c[u]+"."+wi[r.path],e.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Fl(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ti?Ul:No;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gx(s,t,e){let n=t.attributes,i=new dn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let d=Fl(Ns[a.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,d=r.length;l<d;l++){let h=r[l];if(h.POSITION!==void 0){let u=e.json.accessors[h.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let x=Fl(Ns[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function $u(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ol[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return $t.workingColorSpace!==De&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$t.workingColorSpace}" not supported.`),ii(s,t),Gx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?kx(s,t.targets,e):s})}var Ln=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Uo=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},ri=(s,t)=>{let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=Uo(e,n),a=Uo(e+1,n),c=Uo(e,n+1),l=Uo(e+1,n+1);return o+(a-o)*i+(c-o)*r+(o-a-c+l)*i*r},Je=(s,t)=>ri(s,t)*.55+ri(s*2.1+7,t*2.1)*.28+ri(s*4.3,t*4.3+5)*.17,Ai=(s,t,e)=>{let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},zl=(s,t,e)=>s+(t-s)*e,Wx=[{id:"front",seed:11,c:[0,14],r:34,shore:-14,sand:.75,rocks:58,big:1.6,gam:90,tall:16,grass:320,red:110,soft:50,fan:8,anem:16,star:20,clam:26,h:(s,t)=>zl(-1.2,-6.6,Ai(-16,12,t))-2.6*Ai(12,46,t)+(Je(s*.07,t*.07)-.5)*3.2},{id:"forest",seed:23,c:[0,8],r:34,shore:-44,sand:.45,rocks:42,big:1.7,gam:210,tall:330,grass:160,red:90,soft:30,fan:12,anem:14,star:18,clam:30,h:(s,t)=>-9.4-1.7*Ai(4,34,t)+(Je(s*.06+9,t*.06)-.5)*4.6+1.4*Ai(16,34,Math.hypot(s,t-8))},{id:"cliff",seed:37,c:[0,12],r:38,shore:-48,sand:.4,rocks:38,big:1.8,gam:90,tall:24,grass:0,red:80,soft:150,fan:100,anem:26,star:16,clam:30,h:(s,t)=>zl(-7.2,-18.6,Ai(4.5,8.5,t+Math.sin(s*.18)*2.2))-2*Ai(12,48,t)+(Je(s*.07+3,t*.07+8)-.5)*2.4},{id:"night",seed:51,c:[0,10],r:32,shore:-36,sand:.8,rocks:46,big:1.6,gam:80,tall:60,grass:220,red:70,soft:70,fan:16,anem:34,star:20,clam:24,h:(s,t)=>-7.4-3.4*Ai(6,40,t)+(Je(s*.07+30,t*.07)-.5)*3.4},{id:"deep",seed:67,c:[0,10],r:36,shore:-60,sand:.35,rocks:40,big:2.1,gam:70,tall:14,grass:0,red:60,soft:160,fan:120,anem:24,star:12,clam:30,h:(s,t)=>zl(-11,-27.5,Ai(3,13,t+Math.sin(s*.15+1)*2))+(Je(s*.07+13,t*.07+2)-.5)*2.6}],si=(s,t,e,n,i,r,o,a=0)=>({t:s,x:t,y:e,z:n,s:[i,r,o],r:a,m:Math.min(i,r,o),R:Math.max(i,r,o)*1.55}),Oo=class{constructor(t,e){let n=Wx[t],i=Ln(n.seed),r=n.h;this.i=t,this.P=n,this.h=r,this.tabs=e,this.wreck=null,this.air=null;let o=this.rocks=[],a=(u,p,g)=>o.every(x=>Math.hypot(x.x-u,x.z-p)>g+x.R*.55),c=(u,p,g,x,f,m,y=.35)=>o.push(si(u,p,r(p,g)+f*(1-y)-f*.35,g,x,f,m,i()*6.28));if(n.id==="cliff"){for(let g=0;g<13;g++){let x=-39+g*6.5+i()*2,f=7.4-Math.sin(x*.18)*2.2,m=2.9+i()*1.3;Math.abs(x-17)>6&&o.push(si(g%3?3:1,x,-13.5+i()*2.6,f,m,m*1.3,m,i()*6))}let u=-19.2,p=16;for(let g=0;g<4;g++)for(let x of[-1,1])o.push(si(g%2?0:3,10.5+g*4.2,u+2.1,p+x*4.3,2.75,3.2,2.5,g*1.7+x));for(let g=0;g<4;g++)o.push(si(2,11+g*4,u+6.6,p,3.1,2.2,5,g*.2));o.push(si(0,27.4,u+2.8,p,2.6,4.2,4.2,1)),this.air={x:22,y:u+4.75,z:p,r:1.7},this.cave={x:16,y:u+1.6,z:p},this.wreck={x:-15,z:29,y:r(-15,29)-.35,r:.75,tilt:.2}}if(n.id==="deep"){o.push(si(1,0,r(0,28)+5,28,5.2,7.4,4.6,.4),si(3,-6,r(-6,31)+1.6,31,3,3.2,3,1),si(3,0+6.5,r(6,30)+1.4,30,2.7,2.8,2.7,2)),this.end={x:0,z:22.4},this.end.y=r(0,22.4);for(let g=0;g<11;g++){let x=-36+g*7.2+i()*2,f=7-Math.sin(x*.15+1)*2,m=3.2+i()*1.4;o.push(si(g%3?3:1,x,-18+i()*3,f,m,m*1.5,m,i()*6))}}n.id==="forest"&&(this.clear={x:0,z:8,r:6.5});let l=o.length;for(let u=0;o.length<l+n.rocks&&u<900;u++){let p=i()*6.283,g=Math.sqrt(i())*(n.r+5),x=n.c[0]+Math.cos(p)*g,f=n.c[1]+Math.sin(p)*g;if(f<n.shore+4)continue;let m=i()<.3,y=(m?1.7+i()*1.2:.55+i()*.7)*(m?n.big/1.5:1);if(this.clear&&Math.hypot(x-this.clear.x,f-this.clear.z)<this.clear.r+y||this.cave&&f>8&&f<24&&x>4||this.wreck&&Math.hypot(x+15,f-29)<10||this.end&&Math.hypot(x,f-24)<8||Math.hypot(x,f)<3.2+y||!a(x,f,y*(m?1.4:.5)))continue;let _=i()*4|0;if(c(_,x,f,y*(.85+i()*.4),y*(.8+i()*.5),y*(.85+i()*.4)),m)for(let b=0;b<3;b++){let P=i()*6.28,A=y*(1.1+i()*.5),R=y*(.25+i()*.25);c(i()*4|0,x+Math.cos(P)*A,f+Math.sin(P)*A,R,R*.9,R)}}this.flora={};let d=(u,p,g)=>{var x;return((x=this.flora)[u]||(x[u]=[])).push([p.x,p.y,p.z,g,i()*6.283,p.nx,p.ny,p.nz])},h=(u,p,g,x,f,m=.2,y=0)=>{for(let _=0,b=0;b<p&&_<p*6;_++){let P=g?this.onRock(i,m):this.onSand(i,y);P&&(d(u,P,x+i()*(f-x)),b++)}};h("gam",n.gam,1,.8,1.5,.45),h("red",n.red,1,.35,.75,.1),h("soft",n.soft,1,.6,1.5,-.2),h("fan",n.fan,1,.7,1.6,-.2),h("anem",n.anem,1,.8,1.7,.3),h("clam",n.clam,1,.8,1.8,-.1),h("star",n.star,0,.8,1.6),h("grass",n.grass,0,.6,1.25,0,1);for(let u=0,p=0;p<n.tall&&u<4e3;u++){let g=this.onSand(i,0);!g||Math.hypot(g.x,g.z)<4||n.tall>40&&Je(g.x*.1+60,g.z*.1)<.44||this.clear&&Math.hypot(g.x-this.clear.x,g.z-this.clear.z)<this.clear.r||(d("tall",g,Math.min(-g.y-.15,5.5+i()*5)),p++)}}tab(t,e,n,i){let r=this.tabs[t],o=(Math.atan2(i,e)/6.28319+1)%1*32,a=Math.min(15.99,Math.max(0,Math.acos(Math.max(-1,Math.min(1,n)))/Math.PI*16)),c=o|0,l=a|0,d=o-c,h=a-l,u=c+1&31,p=Math.min(15,l+1);return(r[l*32+(c&31)]*(1-d)+r[l*32+u]*d)*(1-h)+(r[p*32+(c&31)]*(1-d)+r[p*32+u]*d)*h}dRock(t,e,n,i){let r=e-t.x,o=n-t.y,a=i-t.z,c=Math.hypot(r,o,a);if(c>t.R+3)return c-t.R;let l=Math.cos(t.r),d=Math.sin(t.r),h=(l*r-d*a)/t.s[0],u=o/t.s[1],p=(d*r+l*a)/t.s[2],g=Math.hypot(h,u,p)||1e-4;return(1-this.tab(t.t,h/g,u/g,p/g)/g)*c}dWreck(t,e,n){let i=this.wreck;if(!i)return 99;let r=t-i.x,o=n-i.z,a=Math.cos(i.r),c=Math.sin(i.r),l=a*r-c*o,d=c*r+a*o,h=e-i.y,u=Math.cos(i.tilt),p=Math.sin(i.tilt),g=u*l+p*h,x=-p*l+u*h;if(l=g,h=x,Math.abs(d)>7.6||h<-.5||h>3.6)return 9;let f=(d+7)/14,m=2*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,.12+.86*f))),.55)*(f<.55?1:1-Math.pow((f-.55)/.45,2.2)*.98),y=2.3+.9*Math.pow(Math.max(0,f-.55),1.6)*2;if(h>y+.4)return h-y;if(l>0&&f>.3&&f<.62&&h>1.2)return 9;let _=m*Math.pow(Math.max(.02,Math.min(1,h/2.3)),.55);return Math.min(Math.abs(Math.abs(l)-_)-.12,Math.max(Math.abs(h-2.12)-.08,l*l>m*m?9:-9,f>.34&&f<.7?9:-9))}dist(t,e,n,i){let r=e-this.h(t,n);for(let o of this.rocks)if(o!==i){let a=this.dRock(o,t,e,n);a<r&&(r=a)}return Math.min(r,this.dWreck(t,e,n))}norm(t,e,n,i){let o=this.dist(t,e,n);i.nx=this.dist(t+.12,e,n)-o,i.ny=this.dist(t,e+.12,n)-o,i.nz=this.dist(t,e,n+.12)-o;let a=Math.hypot(i.nx,i.ny,i.nz)||1;return i.nx/=a,i.ny/=a,i.nz/=a,i}inside(t,e,n=0){return Math.hypot(t-this.P.c[0],e-this.P.c[1])<this.P.r-n&&e>this.P.shore+5}onSand(t,e=0,n=-3){let i=this.P,r=t()*6.283,o=Math.sqrt(t())*(i.r-n),a=i.c[0]+Math.cos(r)*o,c=i.c[1]+Math.sin(r)*o;if(c<i.shore+5||e&&Je(a*.13+40,c*.13)<.52)return null;let l=this.h(a,c);return l>-1.2||Math.min(this.dWreck(a,l+.3,c),...this.rocks.map(d=>this.dRock(d,a,l+.1,c)))<.35?null:this.norm(a,l,c,{x:a,y:l,z:c})}onRock(t,e=.2,n=-3){let i=this.rocks[t()*this.rocks.length|0],r=e+t()*(1-e),o=t()*6.283,a=Math.sqrt(Math.max(0,1-r*r));return this.at(i,Math.cos(o)*a,r,Math.sin(o)*a,n)}at(t,e,n,i,r=-3){let o=this.tab(t.t,e,n,i)*.985,a=e*o*t.s[0],c=n*o*t.s[1],l=i*o*t.s[2],d=Math.cos(t.r),h=Math.sin(t.r),u=t.x+d*a+h*l,p=t.y+c,g=t.z-h*a+d*l;if(p<this.h(u,g)+.12||p>-1.1||!this.inside(u,g,r)||this.dist(u,p,g,t)<.25)return null;let x={x:u,y:p,z:g,k:t},f=.15,m=(b,P,A)=>this.dRock(t,b,P,A),y=m(u,p,g);x.nx=m(u+f,p,g)-y,x.ny=m(u,p+f,g)-y,x.nz=m(u,p,g+f)-y;let _=Math.hypot(x.nx,x.ny,x.nz)||1;return x.nx/=_,x.ny/=_,x.nz/=_,x}};function ju(s,t){let e=new Float32Array(512);for(let n=0;n<16;n++)for(let i=0;i<32;i++){let r=i/32*6.28319,o=n/16*Math.PI,a=Math.cos(r)*Math.sin(o),c=Math.cos(o),l=Math.sin(r)*Math.sin(o),d=0,h=0;for(let u=0;u<t;u++){let p=s[u*3],g=s[u*3+1],x=s[u*3+2],f=Math.hypot(p,g,x),m=(p*a+g*c+x*l)/f;if(m>.965){let y=Math.pow((m-.965)*28,4)+1e-6;d+=y,h+=y*f}}e[n*32+i]=d?h/d:1}return e}var Fo=(s,t,e)=>new N(s,t,e),Qu=Math.PI,Dn={hips:[0,.93,0],chest:[0,1.1,0,"hips"],neck:[0,1.35,.005,"chest"]};for(let[s,t]of[["L",1],["R",-1]])Dn["arm"+s]=[t*.17,1.24,0,"chest"],Dn["fore"+s]=[t*.34,1.08,0,"arm"+s],Dn["hand"+s]=[t*.5,.905,.011,"fore"+s],Dn["leg"+s]=[t*.09,.87,0,"hips"],Dn["shin"+s]=[t*.1,.47,0,"leg"+s],Dn["foot"+s]=[t*.105,.085,-.01,"shin"+s];var Bl={hips:[[0,.86,0],[0,.98,0]],chest:[[0,1.05,0],[0,1.27,0]],neck:[[0,1.36,0],[0,1.45,0]]};for(let[s,t]of[["L",1],["R",-1]])Object.assign(Bl,{["arm"+s]:[[t*.19,1.225,0],[t*.34,1.08,0]],["fore"+s]:[[t*.34,1.08,0],[t*.5,.905,.01]],["hand"+s]:[[t*.51,.895,.01],[t*.58,.79,.02]],["leg"+s]:[[t*.09,.8,0],[t*.1,.47,0]],["shin"+s]:[[t*.1,.47,0],[t*.105,.09,0]],["foot"+s]:[[t*.105,.05,0],[t*.107,.035,.12]]});var ko=class{constructor(t,e,n){this.root=new be,this.root.rotation.order="YXZ";let i=Object.keys(Dn),r=this.b={},o=i.map(y=>{let _=new Bi;return _.name=y,r[y]=_,_});for(let y of i){let[_,b,P,A]=Dn[y];if(A){let R=Dn[A];r[y].position.set(_-R[0],b-R[1],P-R[2]),r[A].add(r[y])}else r[y].position.set(0,0,0)}let a=t.body,c=a.attributes.position,l=c.count,d=new Uint16Array(l*4),h=new Float32Array(l*4),u=Fo(),p=Fo(),g=Fo(),x=Fo();a.translate(0,-.93,0);for(let y=0;y<l;y++){u.fromBufferAttribute(c,y),u.y+=.93;let _=[];i.forEach((A,R)=>{let E=A.endsWith("L")?1:A.endsWith("R")?-1:0;if(E&&u.x*E<-.004||/arm|fore|hand/.test(A)&&(u.x*E<.12||u.y<.7)||/leg|shin|foot/.test(A)&&(u.y>.95||Math.abs(u.x)>.3)||!E&&Math.abs(u.x)>.24)return;p.set(...Bl[A][0]),g.set(...Bl[A][1]).sub(p),x.copy(u).sub(p);let q=Math.max(0,Math.min(1,x.dot(g)/g.lengthSq())),v=x.addScaledVector(g,-q).length()-(A==="chest"||A==="hips"?.05:0);_.push([R,1/Math.pow(Math.max(.004,v)+.012,5)])}),_.sort((A,R)=>R[1]-A[1]);let b=_.slice(0,3),P=b.reduce((A,R)=>A+R[1],0)||1;b.forEach(([A,R],E)=>{d[y*4+E]=A,h[y*4+E]=R/P}),b.length||(d[y*4]=0,h[y*4]=1)}a.setAttribute("skinIndex",new Jt(d,4)),a.setAttribute("skinWeight",new Jt(h,4));let f=this.body=new As(a,n.base);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,f.add(r.hips),this.root.add(f),this.root.updateMatrixWorld(!0),f.bind(new Ts(o));let m=(y,_,b=!0)=>{let P=e(y,n.base,y==="head",b),A=Dn[_];return P.position.set(-A[0],-A[1],-A[2]),P.frustumCulled=!1,r[_].add(P),P};m("head","neck"),m("scarf","neck"),m("glass","neck"),m("belt","hips"),this.lamp=m("lamp","neck",!1),this.fins=[0,1].map(y=>["L","R"].map(_=>{let b=e(y?"fin2":"fin1",n.base,!0,y===0);return b.frustumCulled=!1,b.position.set(0,.02,0),r["foot"+_].add(b),b})),this.tool=["hook","sickle"].map((y,_)=>{let b=e(y,n.base,!0,_===0);return b.frustumCulled=!1,b.position.set(-.045,-.06,.02),b.rotation.set(1.2,-.6,0),r.handR.add(b),b}),this.buoy=new be,this.float=e("float"),this.cover=e("cover",n.base,!0,!1),this.net=e("net",n.base,!1),this.buoy.add(this.float,this.cover,this.net),this.ph=0,this.st=0,this.reach=0,this.want={};for(let y of i)this.want[y]=[0,0,0]}gear(t,e){this.fins.forEach((n,i)=>n.forEach(r=>{r.visible=(t>1?1:0)===i})),this.cover.visible=!!e}hold(t){this.tool.forEach((e,n)=>{e.visible=n===t})}pose(t,e,n,i,r=0,o=0){this.ph+=t*(2.2+n*6.5),this.st+=t;let a=this.want,c=this.ph,l=this.st,d=.16+n*.34;for(let p in a)a[p][0]=a[p][1]=a[p][2]=0;let h=(p,g)=>{let x=Math.sin(c+g);a["leg"+p][0]=x*d-.03,a["shin"+p][0]=.16+Math.max(0,Math.sin(c+g-1.1))*d*1.5,a["foot"+p][0]=1+Math.sin(c+g-1.7)*d*.9};if(o){for(let p of["L","R"]){let g=p==="L"?1:-1;a["arm"+p][0]=-.7,a["arm"+p][2]=g*.5,a["fore"+p][0]=-.4,a["leg"+p][0]=-.35,a["shin"+p][0]=.5,a["foot"+p][0]=.8}a.neck[0]=.5}else if(e==="float"){h("L",0),h("R",Qu),a.chest[0]=.12,a.neck[0]=-.62+Math.sin(l*1.3)*.05;for(let p of["L","R"]){let g=p==="L"?1:-1;a["arm"+p][0]=-1.75,a["arm"+p][2]=-g*.35,a["fore"+p][0]=-.7,a["fore"+p][2]=-g*.35}}else{h("L",0),h("R",Qu),a.hips[2]=Math.sin(c)*.05,a.chest[0]=-.1+Math.sin(c*.5)*.03,a.chest[1]=Math.sin(c)*.06,a.neck[0]=-.5;let p=(Math.sin(l*2.3)+1)/2;for(let g of["L","R"]){let x=g==="L"?1:-1;a["arm"+g][0]=-.55-1.1*n*p,a["arm"+g][2]=x*(-.28+.35*p*(.4+n)),a["fore"+g][0]=-.35-.3*p,a["hand"+g][0]=-.2}i>0&&(a.armR[0]=a.armR[0]*(1-i)-2.1*i-Math.sin(l*16)*r*.22,a.armR[2]=a.armR[2]*(1-i)+.25*i,a.foreR[0]=-.35-.15*i,r&&(a.armL[0]=-2.1+Math.sin(l*16)*.22*r,a.armL[2]=-.25))}let u=1-Math.exp(-t*13);for(let p in a){let g=this.b[p].rotation,x=a[p];g.x+=(x[0]-g.x)*u,g.y+=(x[1]-g.y)*u,g.z+=(x[2]-g.z)*u}}};var Xx=globalThis.pogl,qx=(s,t)=>Xx?.asset?.(s)||`assets/${s}.${t}`,Ke=s=>new Ct(s),Nn=(s=0,t=0,e=0)=>new N(s,t,e),Yx={noon:{d:[7,20,8],sc:"#fff1d6",si:4.6,top:"#2f86cf",hor:"#cdeaf2",hs:"#bdf2f4",hg:"#6f9a86",hi:1.9,deep:"#0a5f7c",shal:"#4fd0cf",vis:.034,abs:[.105,.022,.014],cau:1,ray:1},morning:{d:[13,14,9],sc:"#ffe2ae",si:4.6,top:"#4a93cd",hor:"#ffe9c8",hs:"#c9f4e4",hg:"#7a9a78",hi:1.8,deep:"#0c6a70",shal:"#79dcbf",vis:.036,abs:[.09,.02,.018],cau:1,ray:1.25},forest:{d:[-9,17,7],sc:"#fff0b8",si:5,top:"#3f8fc4",hor:"#e2f0dc",hs:"#d8f2d2",hg:"#6f8a62",hi:1.8,deep:"#0d5a58",shal:"#a6d6a0",vis:.032,abs:[.05,.02,.03],cau:1,ray:1.5},gold:{d:[16,9,6],sc:"#ffb35c",si:5,top:"#5a7fb8",hor:"#ffcf8c",hs:"#ffe2b4",hg:"#5f8478",hi:1.55,deep:"#14506a",shal:"#f0b978",vis:.036,abs:[.06,.024,.022],cau:.9,ray:1.6},blue:{d:[6,20,9],sc:"#eaf6ff",si:5.4,top:"#2f78c8",hor:"#c6e2f4",hs:"#a8dcff",hg:"#3f6f92",hi:2.2,deep:"#063a68",shal:"#3f9fdc",vis:.027,abs:[.075,.02,.008],cau:.9,ray:1.35},murk:{d:[6,18,9],sc:"#e8ecd0",si:3.4,top:"#8a9aa4",hor:"#c9cfcc",hs:"#c4dcc0",hg:"#4f6f64",hi:2.1,deep:"#1c5452",shal:"#7fb49a",vis:.075,abs:[.06,.018,.022],cau:.4,ray:.6},dawn:{d:[-15,9,10],sc:"#ffb0a0",si:4.4,top:"#5a6fb4",hor:"#ffc2b0",hs:"#ffd6e4",hg:"#54708a",hi:1.8,deep:"#24477e",shal:"#f2a8b4",vis:.03,abs:[.05,.028,.012],cau:.9,ray:1.4},night:{d:[-6,18,9],sc:"#8fb4ff",si:1.1,top:"#0a1230",hor:"#24386a",hs:"#6a9ae6",hg:"#1c3c5c",hi:1.5,deep:"#07204a",shal:"#1f5c9c",vis:.04,abs:[.05,.02,.008],cau:.5,ray:.45,night:1}},Kx={gam:30,tall:34,grass:22,red:19,soft:23,fan:26,anem:15,star:13,clam:14},ae={uT:{value:0},uUnder:{value:1},uVis:{value:.03},uAbs:{value:Nn(.1,.03,.015)},uDeep:{value:Ke("#0a5f7c")},uShal:{value:Ke("#5fd6d6")},uSun:{value:Nn(0,1,0)},uSc:{value:Ke("#fff")},uTop:{value:Ke("#fff")},uHor:{value:Ke("#fff")},uCau:{value:1},uRay:{value:1},uNight:{value:0},uCa:{value:null},uNz:{value:null},uDv:{value:Nn()},uGlow:{value:0},uPt:{value:700}},zo=`
uniform float uT,uUnder,uVis,uCau,uNight,uRay;uniform vec3 uAbs,uDeep,uShal,uSun,uSc,uTop,uHor;uniform sampler2D uCa,uNz;
vec3 scat(vec3 d,float y){float u=d.y*.5+.5;vec3 c=mix(uDeep*.62,uShal,pow(u,2.3));float s=max(dot(d,normalize(vec3(uSun.x*.72,uSun.y,uSun.z*.72))),0.);c+=uShal*(pow(s,5.)*.42+pow(s,28.)*.6)*(1.-uNight*.6);return c*exp(min(y,0.)*(.028+uAbs*.18));}
vec3 skyc(vec3 v){float y=max(v.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.7,y),.65));vec2 q=v.xz/(y+.25);float f=texture2D(uNz,q*.13+uT*.001).r*.6+texture2D(uNz,q*.31).r*.4;c=mix(c,mix(uHor,vec3(1.),.6),smoothstep(.5,.72,f)*smoothstep(.02,.25,y)*(.75-uNight*.68));float s=max(dot(v,uSun),0.);c+=uSc*(pow(s,500.)*3.+pow(s,8.)*.16);return c;}
float caus(vec3 w){vec2 p=(w.xz-uSun.xz/uSun.y*w.y)*.15;float a=texture2D(uCa,p+vec2(uT*.021,uT*.013)).r,b=texture2D(uCa,p*1.27+vec2(-uT*.017,uT*.019)+.4).r;float k=min(a,b)*4.6;return mix(1.,k*1.1+.22,uCau*exp(min(w.y,0.)*.045));}
vec3 inWater(vec3 c,vec3 w){vec3 dv=w-cameraPosition;float d=length(dv);dv/=d;if(w.y<.05){float dep=max(-w.y,0.);c*=exp(-uAbs*dep);if(uUnder<.5)d*=dep/max(cameraPosition.y+dep,.01);c=c*exp(-(uAbs*.75+uVis*.9)*d)+scat(dv,min(cameraPosition.y,0.))*(1.-exp(-uVis*1.55*d));}else if(uUnder>.5)c=mix(c*.6,scat(dv,cameraPosition.y),1.-exp(-uVis*2.*d));else c=mix(c,uHor,1.-exp(-d*.0045));return c;}
`,Us=(s,t,e)=>Math.sin(s*.42+e*.9)*.09+Math.sin(t*.35-s*.2+e*1.15)*.1+Math.sin(s*.9+t*1.1+e*1.7)*.035,Zx="float wv(vec2 p){return sin(p.x*.42+uT*.9)*.09+sin(p.y*.35-p.x*.2+uT*1.15)*.1+sin(p.x*.9+p.y*1.1+uT*1.7)*.035;}";function $x(){let e=new Float32Array(65536),n=Ln(5),i=[];for(let a=0;a<22;a++){let c=Math.round((n()-.5)*11),l=Math.round((n()-.5)*11),d=Math.hypot(c,l)||1;i.push([c*6.28319,l*6.28319,n()*6.28,.0021/Math.pow(d,.85)])}for(let a=0;a<640;a++)for(let c=0;c<640;c++){let l=c/640,d=a/640,h=0,u=0;for(let[P,A,R,E]of i){let q=Math.cos(P*l+A*d+R)*E;h+=q*P,u+=q*A}let p=((l+h*.42)%1+1)%1*256,g=((d+u*.42)%1+1)%1*256,x=p|0,f=g|0,m=p-x,y=g-f,_=(x+1)%256,b=(f+1)%256;e[f%256*256+x%256]+=(1-m)*(1-y),e[f%256*256+_]+=m*(1-y),e[b*256+x%256]+=(1-m)*y,e[b*256+_]+=m*y}let r=new Uint8Array(256*256*4),o=256*256/(640*640);for(let a=0;a<256*256;a++){let c=Math.min(255,e[a]*o*64);r[a*4]=r[a*4+1]=r[a*4+2]=c,r[a*4+3]=255}return td(r,256)}function Jx(){let t=new Uint8Array(65536),e=(n,i,r)=>{let o=ri(n*r,i*r),a=ri((n-1)*r,i*r),c=ri(n*r,(i-1)*r),l=ri((n-1)*r,(i-1)*r);return(o*(1-n)+a*n)*(1-i)+(c*(1-n)+l*n)*i};for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=i/128,o=n/128,a=e(r,o,6)*.45+e(r,o,13)*.3+e(r,o,29)*.25,c=(n*128+i)*4;t[c]=t[c+1]=t[c+2]=Math.max(0,Math.min(255,(a-.5)*400+128)),t[c+3]=255}return td(t,128)}var td=(s,t)=>{let e=new Es(s,t,t);return e.wrapS=e.wrapT=Kn,e.magFilter=Ve,e.minFilter=hn,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e};function gn(s="",t={}){let e=new _i({vertexColors:!0,...t}),n={uB:{value:Nn(0,1,0)}};return e.own=n,e.onBeforeCompile=i=>{Object.assign(i.uniforms,ae,n);let r={sway:"float k=max(transformed.y,0.);vec3 ip=instanceMatrix[3].xyz;float hh=length(instanceMatrix[1].xyz);k*=k*(1.4-.4*k);float a=uT*.8+ip.x*.35+ip.z*.28;vec2 sw=vec2(sin(a)+.45*sin(a*2.3+transformed.y*3.),cos(a*.83)+.4*sin(a*1.9+transformed.y*3.5))*.11*k;float dd=length(ip.xz-uDv.xz);vec2 pu=(ip.xz-uDv.xz)/max(dd,.1)*smoothstep(2.2,.3,dd)*smoothstep(1.6,0.,abs(ip.y+hh*.6-uDv.y)-hh*.4)*.3*k;float cr=cos(instanceMatrix[0].x);transformed.xz+=sw/mix(1.,hh,.35)*1.6+pu/hh*2.;",fish:"float ph=uT*(8.+mod(float(gl_InstanceID)*1.7,4.))+float(gl_InstanceID)*2.1;float tl=smoothstep(uB.x*.35,-uB.x*.6,transformed.z);transformed.x+=sin(ph-transformed.z/uB.x*3.2)*uB.x*.13*tl*tl+sin(ph)*uB.x*.012;",bend:"float tl=(uB.y*.35-transformed.z)/uB.y;transformed.y+=sin(uB.x-tl*2.2)*uB.z*max(tl,0.)*abs(tl)-sin(uB.x)*uB.z*.06;",jelly:"float ph=uT*2.1+float(gl_InstanceID)*1.9;float pu=sin(ph);if(transformed.y>-.03){float e=1.-smoothstep(0.,.3,transformed.y);transformed.xz*=1.+pu*.17*e;transformed.y+=pu*.02;}else{float q=-transformed.y;transformed.xz*=1.+.17*sin(ph-q*2.)*(1.-q*.4);transformed.x+=sin(ph*.7-q*4.)*.09*q;transformed.z+=cos(ph*.6-q*3.6)*.09*q;}",arm:"float rr=length(transformed.xz);float aa=atan(transformed.z,transformed.x);float w=smoothstep(.12,.5,rr)*(1.-smoothstep(.12,.2,transformed.y));transformed.y+=w*(.05+.06*sin(uB.x*3.+rr*14.+aa*3.))*uB.y;transformed.xz*=1.+w*.1*sin(uB.x*2.+aa*5.);transformed.y*=1.+.05*sin(uB.x*2.);"}[s]||"";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform float uT;uniform vec3 uDv,uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+r).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=mat3(modelMatrix)*wn;`);let o=s==="rock"||s==="sand";i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;uniform vec3 uDv;
`+zo+(o?"vec3 bw;float tri(float s){return texture2D(uNz,vWP.zy*s).r*bw.x+texture2D(uNz,vWP.xz*s).r*bw.y+texture2D(uNz,vWP.xy*s).r*bw.z;}":"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(s==="sway"||s==="soft"||s==="jelly"?"vec3 ov=vWP-cameraPosition,od=uDv+vec3(0.,.2,0.)-cameraPosition;float nd=length(ov),oD=length(od),ot=dot(ov,od/oD),op=length(ov-od/oD*ot);float ok=min(smoothstep(.9,2.5,nd),max(smoothstep(.35,1.05,op),step(oD-.35,ot)));if(ok<1.&&ok<=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;":"")+(o?`bw=pow(abs(normalize(vWN)),vec3(3.));bw/=bw.x+bw.y+bw.z;float n1=tri(.17),n2=tri(.62),n3=tri(2.1);${s==="sand"?"float sd=smoothstep(.97,.92,vColor.a);float rp=sin((vWP.x*.45+vWP.z)*7.+n1*9.);":"float sd=0.,rp=0.;"}diffuseColor.rgb*=mix(.42+n1*.5+n2*.45+n3*.32,.86+n2*.16+rp*.07+n3*.08,sd);`:"")).replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.92:sf>.62?.45:sf>.37?.3:sf>.12?.1:.4;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.55:0.;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(o?"float nh=mix(n1*1.5+n2*.5+n3*.1,rp*.1+n2*.1,sd);vec3 gp=vec3(dFdx(nh),dFdy(nh),0.);vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-sign(dt)*.2*(gp.x*r1+gp.y*r2));":"")).replace("#include <emissivemap_fragment>",`if(vWP.y<-.4)totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(.5,.85,.95),uShal,.35)*smoothstep(3.4,.2,distance(vWP,uDv))*(.05+.34*smoothstep(8.,24.,-uDv.y)+uNight*.26);${s==="flame"?"float fk=abs(dot(normalize(normal),normalize(vViewPosition)));totalEmissiveRadiance+=mix(vec3(.75,.07,.0),vec3(1.,.36,.03),fk*fk)*1.1;diffuseColor.rgb*=.06;":"if(sf<.12)totalEmissiveRadiance+=vColor.rgb*2.2;"}${s==="sway"?"totalEmissiveRadiance+=diffuseColor.rgb*uSc*.34*(1.-uNight*.8);":""}${s==="jelly"?"totalEmissiveRadiance+=diffuseColor.rgb*(.35+uNight*.5);":""}${s==="soft"?"totalEmissiveRadiance+=diffuseColor.rgb*(.1+uNight*.12);":""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(vWP.y<0.){float kc=caus(vWP);reflectedLight.directDiffuse*=kc;reflectedLight.indirectDiffuse*=.72+.28*kc;}`).replace("#include <opaque_fragment>",`diffuseColor.a=${s==="jelly"?".78":"1."};
#include <opaque_fragment>
gl_FragColor.rgb=inWater(gl_FragColor.rgb,vWP);`)},e.customProgramCacheKey=()=>"w-"+s,e}var jx=s=>{s.updateWorldMatrix(!0,!1);let t=s.geometry,e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r=Nn();for(let a=0;a<n;a++)r.fromBufferAttribute(e,a).applyMatrix4(s.matrixWorld),r.toArray(i,a*3);let o=new we;return o.setAttribute("position",new Jt(i,3)),o.setAttribute("normal",t.attributes.normal),o.setAttribute("color",t.attributes.color),o.setIndex(t.index),o.computeBoundingSphere(),o.computeBoundingBox(),o},Hl=(s,t)=>{let e=s.boundingBox,n=Math.max(e.max.x-e.min.x,e.max.y-e.min.y,e.max.z-e.min.z)*t,i=s.attributes.position,r=new Map,o=new Uint32Array(i.count),a=[];for(let f=0;f<i.count;f++){let m=`${Math.round(i.getX(f)/n)},${Math.round(i.getY(f)/n)},${Math.round(i.getZ(f)/n)}`,y=r.get(m);y===void 0&&(r.set(m,y=a.length),a.push([f,0,0,0,0])),o[f]=y;let _=a[y];_[1]+=i.getX(f),_[2]+=i.getY(f),_[3]+=i.getZ(f),_[4]++}let c=[],l=new Set,d=s.index;for(let f=0;f<d.count;f+=3){let m=o[d.getX(f)],y=o[d.getX(f+1)],_=o[d.getX(f+2)];if(m===y||y===_||m===_)continue;let b=[m,y,_].sort((P,A)=>P-A).join();l.has(b)||(l.add(b),c.push(m,y,_))}let h=new we,u=s.attributes.color,p=u.itemSize,g=new Float32Array(a.length*3),x=new Float32Array(a.length*p);return a.forEach((f,m)=>{g.set([f[1]/f[4],f[2]/f[4],f[3]/f[4]],m*3);for(let y=0;y<p;y++)x[m*p+y]=u.getComponent(f[0],y)}),h.setAttribute("position",new Jt(g,3)),h.setAttribute("color",new Jt(x,p)),h.setIndex(c),h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h};async function ed(s,t){let e=new Do,n=new mo,i={},r=async H=>{let C=(await pogl.need(H).then(()=>e.loadAsync(qx(H,"glb")))).scene;C.updateMatrixWorld(!0),C.traverse(U=>{U.isMesh&&(i[U.name]=jx(U))})};await Promise.all(["diver","catch","sea","bed","shore"].map(r)),await new Promise(H=>setTimeout(H)),ae.uCa.value=$x(),ae.uNz.value=Jx(),s.shadowMap.enabled=!0,s.shadowMap.type=Kc;let o=new Ls("#fff",3),a=new Ao("#fff","#888",1),c=new Is("#ffe9b8",0,26,.52,1,1.3);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1024:2048),Object.assign(o.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:90}),o.shadow.bias=-6e-4,o.shadow.normalBias=.05,n.add(o,o.target,a,c,c.target);let l={base:gn(),rock:gn("rock"),sand:gn("sand"),sway:gn("sway",{side:Ue}),soft:gn("soft"),flame:gn("flame")},d=new de(new Mo(300,32,20),new Xe({side:We,depthWrite:!1,uniforms:ae,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${zo}void main(){vec3 v=normalize(d);gl_FragColor=vec4(uUnder>.5?scat(v,cameraPosition.y):skyc(v),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.renderOrder=-2,d.frustumCulled=!1,n.add(d);let h=new Xe({side:Ue,transparent:!0,uniforms:ae,vertexShader:`varying vec3 w;uniform float uT;${Zx}void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=wv(p.xz)*smoothstep(150.,40.,length(p.xz-cameraPosition.xz));w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 w;${zo}
    vec3 nrm(float d){vec2 p=w.xz;vec2 g=vec2(cos(p.x*.42+uT*.9)*.038-cos(p.y*.35-p.x*.2+uT*1.15)*.02,cos(p.y*.35-p.x*.2+uT*1.15)*.035);float e=.02;vec2 q=p*.09+vec2(uT*.012,uT*.02),r=p*.23-vec2(uT*.03,-uT*.018);float a=texture2D(uNz,q).r,b=texture2D(uNz,r).r;g+=vec2(texture2D(uNz,q+vec2(e,0.)).r-a,texture2D(uNz,q+vec2(0.,e)).r-a)*1.1+vec2(texture2D(uNz,r+vec2(e,0.)).r-b,texture2D(uNz,r+vec2(0.,e)).r-b)*.8;g*=mix(1.,.35,smoothstep(20.,120.,d));return normalize(vec3(-g.x,1.,-g.y));}
    void main(){vec3 v=w-cameraPosition;float d=length(v);v/=d;vec3 n=nrm(d),c;float a=1.;
    if(uUnder<.5){vec3 r=reflect(v,n);r.y=abs(r.y);float f=.03+.97*pow(1.-max(dot(-v,n),0.),5.);vec3 b=mix(uDeep*.8,uShal*.62,.42+.3*n.x);c=mix(b,skyc(r),clamp(f,0.,1.));c+=uSc*pow(max(dot(r,uSun),0.),260.)*3.;a=clamp(mix(.5,1.,f*2.+smoothstep(6.,46.,d)),0.,1.);c=mix(c,uHor,smoothstep(60.,170.,d)*.65);}
    else{vec3 t=refract(v,-n,1.333);vec3 rf=reflect(v,-n);vec3 tir=scat(rf,cameraPosition.y-3.)*1.05+uShal*.12;if(dot(t,t)<.01)c=tir;else{float f=pow(1.-max(dot(t,n),0.),4.);c=mix(skyc(t)*1.12+.06,tir,clamp(f,0.,1.));c+=uSc*pow(max(dot(t,uSun),0.),40.)*1.6*(1.-uNight*.7);}
    float k=texture2D(uCa,w.xz*.12+uT*.02).r;c+=uShal*k*k*.7*(1.-uNight*.6);c=c*exp(-(uAbs*.4+uVis*.75)*d)+scat(v,cameraPosition.y)*(1.-exp(-uVis*1.2*d));}
    gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),u=new de(new Jn(340,340,84,84).rotateX(-Math.PI/2),h);u.frustumCulled=!1,u.renderOrder=2,n.add(u);let p=new de(new vo(1.75,24).rotateX(-Math.PI/2),h);p.visible=!1,p.renderOrder=2,n.add(p);let g=26,x=new To,f=new Jn(1,1,1,4);x.index=f.index,x.setAttribute("position",f.attributes.position);let m=new Float32Array(g*4),y=Ln(3);for(let H=0;H<g;H++)m.set([y(),y(),y(),y()],H*4);x.setAttribute("r",new jn(m,4)),x.instanceCount=g;let _=new de(x,new Xe({transparent:!0,depthWrite:!1,side:Ue,blending:tr,uniforms:ae,vertexShader:"attribute vec4 r;varying vec2 u;varying float k;uniform float uT;uniform vec3 uSun;void main(){u=position.xy+.5;float S=46.;vec2 c=cameraPosition.xz;vec2 b=(fract(r.xy-c/S+vec2(uT*.0016,0.))-.5)*S+c;vec3 ax=normalize(vec3(uSun.x*.62,uSun.y,uSun.z*.62));float L=9.+r.z*15.;vec3 p0=vec3(b.x,0.,b.y)-ax*L*(1.-u.y);vec3 s=normalize(cross(ax,p0-cameraPosition));float w=(1.+r.w*3.2)*(1.3-u.y*.45);vec3 p=p0+s*(u.x-.5)*w;float d=length(b-c);k=(.5+.5*sin(uT*(.35+r.w*.5)+r.z*30.))*smoothstep(23.,14.,d)*smoothstep(1.5,5.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying float k;${zo}void main(){float e=u.x*2.-1.;float st=.6+.4*sin(u.x*17.+k*9.);float a=pow(max(1.-e*e,0.),2.5)*st*smoothstep(0.,.8,u.y)*smoothstep(1.,.86,u.y)*max(k,0.)*.115*uRay;gl_FragColor=vec4(mix(uShal,uSc,.45)*a,1.);
#include <colorspace_fragment>
}`}));_.frustumCulled=!1,_.renderOrder=4,n.add(_);let b=t?420:700,P=new we,A=new Float32Array(b*3);for(let H=0;H<b*3;H++)A[H]=y();P.setAttribute("position",new Jt(A,3));let R=new Hi(P,new Xe({transparent:!0,depthWrite:!1,blending:tr,uniforms:ae,vertexShader:"uniform float uT,uNight,uGlow,uPt;uniform vec3 uDv;varying vec4 c;void main(){float S=20.;vec3 o=position+vec3(uT*.006+sin(uT*.2+position.y*20.)*.01,-uT*.004,sin(uT*.17+position.x*20.)*.012);vec3 w=(fract(o-cameraPosition/S)-.5)*S+cameraPosition;vec4 q=viewMatrix*vec4(w,1.);float d=-q.z;float g=smoothstep(4.2,.4,length(w-uDv))*uGlow*uNight;float tw=.5+.5*sin(uT*3.+position.x*90.);c=vec4(mix(vec3(.75,.95,.9),vec3(.25,.95,1.),uNight),(.16+.2*position.z)*smoothstep(10.,5.,d)*smoothstep(.3,1.2,d)*step(w.y,-.1)*(1.-uNight*.5)+g*tw*1.4+uNight*.22*tw*step(.72,position.z)*step(w.y,-.1));gl_PointSize=clamp((.014+.022*position.z*position.z+g*.05)*uPt/max(d,.3),1.,26.);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=c.a*smoothstep(1.,.1,d);gl_FragColor=vec4(c.rgb*a,1.);
#include <colorspace_fragment>
}`}));R.frustumCulled=!1,R.renderOrder=5,n.add(R);let E=t?380:560,q=new Float32Array(E*3),v=new Float32Array(E*4),w=new Float32Array(E),K=new Float32Array(E),z=Array.from({length:E},()=>({l:0,m:1,x:0,y:0,z:0,g:0,s:0,k:0,a:1})),V=new we;V.setAttribute("position",new Jt(q,3)),V.setAttribute("col",new Jt(v,4)),V.setAttribute("size",new Jt(w,1)),V.setAttribute("kind",new Jt(K,1));let $=new Hi(V,new Xe({transparent:!0,depthWrite:!1,uniforms:ae,vertexShader:"attribute vec4 col;attribute float size,kind;varying vec4 c;varying float k;uniform float uPt;void main(){c=col;k=kind;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*uPt/max(.2,-p.z),220.);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float a;vec3 o=c.rgb;if(k>.5){a=c.a*(smoothstep(1.,.88,d)*(.16+.84*smoothstep(.5,.92,d))+smoothstep(.3,.1,length(q-vec2(-.16,-.18))*2.)*.9);if(d>1.)discard;}else a=c.a*smoothstep(1.,.05,d);if(a<.01)discard;gl_FragColor=vec4(o,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));$.frustumCulled=!1,$.renderOrder=6,n.add($);let D=0,Y=(H,C,U,Z,tt,Mt,Zt,ce,zt,yt,St,Qt,Pe=0,Ee=0,Ze=0)=>{D=(D+1)%E;let ge=z[D],xe=D;ge.l=ge.m=Zt,ge.x=Z,ge.y=tt,ge.z=Mt,ge.g=Pe,ge.s=ce,ge.k=Ee,ge.a=Qt,K[xe]=Ze,q[xe*3]=H,q[xe*3+1]=C,q[xe*3+2]=U,v[xe*4]=zt,v[xe*4+1]=yt,v[xe*4+2]=St},k=H=>{for(let C=0;C<E;C++){let U=z[C];if(U.l<=0){w[C]&&(w[C]=0);continue}U.l-=H,U.y-=U.g*H;let Z=q[C*3+1]<0?1-2.2*H:1;U.x*=Z,U.y*=Z,U.z*=Z,q[C*3]+=U.x*H,q[C*3+1]+=U.y*H,q[C*3+2]+=U.z*H,K[C]>.5&&(q[C*3]+=Math.sin(U.l*9+C)*.12*H,q[C*3+1]>0&&(U.l=0));let tt=Math.max(0,U.l/U.m);w[C]=U.l>0?U.s+(1-tt)*U.k:0,v[C*4+3]=U.a*Math.min(1,tt*2.4)}for(let C of["position","col","size","kind"])V.attributes[C].needsUpdate=!0},st=340/84,lt=104,ft=124,Ut=new Jn(ft,ft,lt,lt).rotateX(-Math.PI/2),Wt=new Float32Array((lt+1)**2*4),J=Float32Array.from(Ut.attributes.position.array);Ut.setAttribute("color",new Jt(Wt,4));let nt=new de(Ut,l.sand);nt.receiveShadow=!0,nt.frustumCulled=!1,n.add(nt);let ct=(H,C,U,Z)=>{let tt=new Rs(i[H],U,C);return tt.name=H,tt.count=0,tt.castShadow=!!Z,tt.receiveShadow=!0,tt.frustumCulled=!1,n.add(tt),tt},at=[0,1,2,3].map(H=>ct("rock"+H,34,l.rock,!0)).concat([0,1,2,3].map(H=>ct("peb"+H,70,l.rock,!0))),Pt={gam:ct("gam",150,l.sway,!0),tall:ct("tall",125,l.sway),grass:ct("grass",220,l.sway),red:ct("red",80,l.sway),soft:ct("soft",60,l.soft),fan:ct("fan",80,l.soft),anem:ct("anem",40,l.soft),star:ct("star",24,l.base),clam:ct("clam",40,l.base)},At={rock0:[.09],rock1:[.09],rock2:[.09],rock3:[.09],tall:[.06,10],soft:[.12,7],fan:[.05,9],gam:[.06,10],clam:[.08,6]},It={};for(let H in At){i[H+"L"]=Hl(i[H],At[H][0]);let C=Pt[H]||at[+H[4]];It[H]=ct(H+"L",C.instanceMatrix.count,C.material)}let jt=[0,1,2,3].map(H=>ju(i["rock"+H].attributes.position.array,i["rock"+H].attributes.position.count)),Lt=(H,C=l.base,U=!0,Z=!0)=>{let tt=new de(i[H],C);return tt.name=H,tt.castShadow=U,tt.receiveShadow=!0,tt.visible=Z,tt},I=new be,ve=new Jn(230,74,100,44).rotateX(-Math.PI/2),Bt=ve.attributes.position,Kt=new Float32Array(Bt.count*4),Rt=Ke("#fff");{let H=[Ke("#4c4a48"),Ke("#4c8650"),Ke("#86ab5e"),Ke("#3a3a3c")];for(let C=0;C<Bt.count;C++){let U=Bt.getX(C),Z=Bt.getZ(C),tt=3.2-Math.max(0,Z+4)*.42+(Je(U*.09,Z*.09)-.5)*4*Math.min(1,Math.abs(Z+14)*.09+.15)+Math.max(0,-Z-16)*.24+Math.max(0,Math.abs(U)-50)*-.11;Math.hypot(U-7,Z+1.5)<6&&(tt+=(1.9-tt)*Math.min(1,(6-Math.hypot(U-7,Z+1.5))/2.2)),Bt.setY(C,tt);let Mt=Math.min(1,Math.max(0,(tt-2.1+Je(U*.3,Z*.3))*.9));Rt.copy(H[0]).lerp(H[3],Je(U*.4,Z*.4)).lerp(H[1],Mt).lerp(H[2],Mt*Je(U*.2+5,Z*.2)),Kt.set([Rt.r,Rt.g,Rt.b,Math.hypot(U-7,Z+1.5)<7?.9:1-.1*Mt],C*4)}ve.computeVertexNormals(),ve.setAttribute("color",new Jt(Kt,4))}let oe=new de(ve,l.rock);oe.receiveShadow=!0,I.add(oe);let Ot=(H,C)=>{let U=Math.round((H+115)/2.3),Z=Math.round((C+37)/(74/44));return Bt.getY(Z*101+U)},T=(H,C,U,Z=0,tt=1,Mt=0)=>{let Zt=Lt(H);return Zt.position.set(C,Ot(C,U)+Mt,U),Zt.rotation.y=Z,Zt.scale.setScalar(tt),I.add(Zt),Zt},M=Nn(7,1.9,-1.5),B=Lt("bulteok");B.position.copy(M),B.rotation.y=0,I.add(B);let j=Lt("flame",l.flame,!1);j.position.copy(M),I.add(j),T("house0",-7,-13,.25),T("house1",-15,-15,-.2),T("house0",15,-16,-.3),T("house1",24,-14,-.5),T("house0",1.5,-20,.1),T("light",36,2.5,-.4,1.35,-.5);for(let[H,C,U]of[[-3,-9,.1],[-11,-10,.1],[11.5,-11,-.1],[19.5,-10.5,-.2]])T("wall",H,C,U);let et=Lt("boat");I.add(et),et.position.set(-13,-.1,11);let Q=[[-.5,1.65],[-1.57,1.8],[-2.64,1.65]].map(([H,C],U)=>{let Z=new be,tt=Lt("g"+U),Mt=(Zt,ce,zt,yt)=>{let St=new be,Qt=Lt(Zt);return St.position.set(ce,zt,yt),Qt.position.set(-ce,-zt,-yt),St.add(Qt),Z.add(St),St};return Z.add(tt),Z.head=Mt(`g${U}h`,0,.93,.06),Z.armL=Mt(`g${U}l`,.17,.82,.03),Z.armR=Mt(`g${U}r`,-.17,.82,.03),Z.position.set(M.x+C*Math.cos(H),M.y-.02,M.z+C*Math.sin(H)),Z.rotation.y=Math.atan2(-Math.cos(H),-Math.sin(H)),I.add(Z),Z});n.add(I);let xt=new ko(i,Lt,l);n.add(xt.root,xt.buoy);let ut=Lt("wreck"),gt=Lt("frame"),qt=Lt("bell"),rt=new be;rt.add(ut,gt,qt),rt.rotation.order="YXZ",gt.position.set(0,2.95,-5),qt.position.set(0,4.15,-5),n.add(rt);let dt=new kt,Et=new Fe,Tt=new Fe,pt=Nn(),Ht=Nn(),Dt=Nn(0,1,0),te=Nn(),L={scene:n,U:ae,G:i,M:l,sun:o,hemi:a,lamp:c,sea:u,dome:d,shore:I,gran:Q,flame:j,boat:et,diver:xt,puff:Y,tickP:k,mesh:Lt,inst:ct,rays:_,snow:R,wk:rt,bell:qt,airM:p,place:null,low:t,HP:M,ground:nt,rockI:at,floraI:Pt,pose(H,C,U,Z,tt,Mt=1){Et.setFromAxisAngle(Dt,tt),Ht.set(U.nx*Mt,1+(U.ny-1)*Mt,U.nz*Mt).normalize(),Tt.setFromUnitVectors(Dt,Ht),Tt.multiply(Et),dt.compose(pt.set(U.x,U.y,U.z),Tt,typeof Z=="number"?te.setScalar(Z):Z),H.setMatrixAt(C,dt)},build(H){if(L.place?.i===H)return L.place;let C=new Oo(H,jt);L.place=C;let U=Ut.attributes.position.array,Z=C.P.c[0],tt=C.P.c[1];nt.position.set(Z,0,tt);let Mt=Ke("#e2cda0"),Zt=Ke("#c4ab7c"),ce=Ke("#6f6448"),zt=Ke("#7c8a48"),yt=Ke("#fff");for(let St=0;St<U.length/3;St++){let Qt=J[St*3]+Z,Pe=J[St*3+2]+tt,Ee=C.h(Qt,Pe);U[St*3+1]=Ee;let Ze=.6,ge=Math.hypot(C.h(Qt+Ze,Pe)-Ee,C.h(Qt,Pe+Ze)-Ee)/Ze,xe=Je(Qt*.16+20,Pe*.16),pe=Math.min(1,Math.max(0,(xe-C.P.sand*.75)*7+Math.max(0,ge-.55)*4)),On=9;for(let yn of C.rocks)On=Math.min(On,Math.hypot(yn.x-Qt,yn.z-Pe)-Math.max(yn.s[0],yn.s[2]));let an=.55+.45*Math.min(1,Math.max(0,On/1.1));yt.copy(Mt).lerp(Zt,Je(Qt*.5,Pe*.5)).lerp(ce,pe).lerp(zt,pe*ri(Qt*.7,Pe*.7)*.8),Wt[St*4]=yt.r*an,Wt[St*4+1]=yt.g*an,Wt[St*4+2]=yt.b*an,Wt[St*4+3]=pe>.5?1:.9}if(Ut.attributes.position.needsUpdate=Ut.attributes.color.needsUpdate=!0,Ut.computeVertexNormals(),I.position.z=C.P.shore,I.position.y=0,L.wkOn=!!C.wreck,rt.visible=L.wkOn,C.wreck){let St=C.wreck;rt.position.set(St.x,St.y,St.z),rt.rotation.set(0,St.r,St.tilt)}return p.visible=!!C.air,C.air&&p.position.set(C.air.x,C.air.y,C.air.z),L.cullT=0,C},cull(H){let C=L.place,U=H.position.x,Z=H.position.z,tt=H.position.y;H.getWorldDirection(Ht);let Mt=Math.min(42,1.5/ae.uVis.value)*(ae.uUnder.value>.5?1:.72),Zt=(yt,St,Qt,Pe)=>{let Ee=yt-U,Ze=St-tt,ge=Qt-Z,xe=Math.hypot(Ee,Ze,ge);return xe<Mt+Pe&&(xe<7+Pe||(Ee*Ht.x+Ze*Ht.y+ge*Ht.z)/xe>.25-Pe/xe)},ce=[0,0,0,0,0,0,0,0],zt=[0,0,0,0];for(let yt of C.rocks)if(Zt(yt.x,yt.y,yt.z,yt.R)){Et.setFromAxisAngle(Dt,yt.r),dt.compose(pt.set(yt.x,yt.y,yt.z),Et,te.set(...yt.s));let St=yt.t+(yt.R<2?4:0),Qt=St<4&&Math.hypot(yt.x-U,yt.y-tt,yt.z-Z)-yt.R>9?It["rock"+St]:null;Qt?zt[St]<Qt.instanceMatrix.count&&Qt.setMatrixAt(zt[St]++,dt):ce[St]<at[St].instanceMatrix.count&&at[St].setMatrixAt(ce[St]++,dt)}zt.forEach((yt,St)=>{let Qt=It["rock"+St];Qt.count=yt,Qt.visible=yt>0,Qt.instanceMatrix.needsUpdate=!0}),at.forEach((yt,St)=>{yt.count=ce[St],yt.visible=ce[St]>0,yt.instanceMatrix.needsUpdate=!0});for(let yt in Pt){let St=Pt[yt],Qt=It[yt],Pe=Qt?At[yt][1]:99,Ee=C.flora[yt],Ze=Math.min(Mt,Kx[yt]),ge=0,xe=0;if(Ee){for(let pe of Ee)if(ge<St.instanceMatrix.count&&xe<St.instanceMatrix.count&&Zt(pe[0],pe[1],pe[2],yt==="tall"?7:1)){let On=Math.hypot(pe[0]-U,pe[2]-Z),an=Math.min(1,(Ze-On)/4);if(an<=.02)continue;Et.setFromAxisAngle(Dt,pe[4]);let yn=yt==="tall"?0:yt==="gam"||yt==="grass"?.35:yt==="red"?.7:1;pt.set(pe[5]*yn,1+(pe[6]-1)*yn,pe[7]*yn).normalize(),Tt.setFromUnitVectors(Dt,pt).multiply(Et),dt.compose(pt.set(pe[0],pe[1]-.02,pe[2]),Tt,yt==="tall"?te.set(3.2,pe[3]*an,3.2):te.setScalar(pe[3]*an)),On>Pe?Qt.setMatrixAt(xe++,dt):St.setMatrixAt(ge++,dt)}}St.count=ge,St.visible=ge>0,St.instanceMatrix.needsUpdate=!0,Qt&&(Qt.count=xe,Qt.visible=xe>0,Qt.instanceMatrix.needsUpdate=!0)}},lampOn(H,C=1){let U=L.U.uNight.value?1:Math.min(1,Math.max(0,(-H-11.5)/5));c.intensity=U*C*(L.U.uNight.value?56:44),xt.lamp.visible=U>.05},light(H){let C=Yx[H];L.sky=H,ae.uSun.value.set(...C.d).normalize(),ae.uSc.value.set(C.sc),ae.uTop.value.set(C.top),ae.uHor.value.set(C.hor),ae.uDeep.value.set(C.deep),ae.uShal.value.set(C.shal),ae.uVis.value=L.vis0=C.vis,ae.uAbs.value.set(...C.abs),ae.uCau.value=C.cau,ae.uRay.value=C.ray,ae.uNight.value=C.night||0,o.color.set(C.sc),o.intensity=C.si,a.color.set(C.hs),a.groundColor.set(C.hg),a.intensity=C.hi,L.lampOn(0),L.cullT=0},follow(H,C,U){let Z=34/o.shadow.mapSize.x,tt=Mt=>Math.round(Mt/Z/8)*Z*8;o.target.position.set(tt(H),tt(C),tt(U)),o.position.copy(ae.uSun.value).multiplyScalar(45).add(o.target.position)},tick(H,C){ae.uT.value+=H;let U=C.position.y<Us(C.position.x,C.position.z,ae.uT.value)-.02;ae.uUnder.value=U?1:0,_.visible=R.visible=U,d.position.copy(C.position),u.position.x=Math.round(C.position.x/st)*st,u.position.z=Math.round(C.position.z/st)*st,k(H),L.cullT=(L.cullT||0)-H,L.cullT<=0&&(L.cullT=.15,L.cull(C)),I.visible=!U,nt.visible=U||C.position.y<8;let Z=ae.uT.value;return I.visible&&(j.scale.set(1+.08*Math.sin(Z*11),1+.16*Math.sin(Z*9)*Math.sin(Z*5.3),1+.08*Math.cos(Z*12)),j.rotation.y=Z*1.3,et.position.y=Us(et.position.x,et.position.z,Z)-.1,et.rotation.z=Math.sin(Z*.9)*.05),U}};return L}var gr={turban:3e3,urchin:2500,abalone:15e3,abalone2:4e4,cucumber:6e3,cucumber2:12e3,squirt:4e3,scallop:5e3,miyeok:1e3,octopus:3e4,junk:4e3},Os=["turban","urchin","abalone","abalone2","cucumber","cucumber2","squirt","scallop","miyeok","octopus","jaridom","dol","turtle","jelly","dolphin","whale"],Fs={fin:[2e4,6e4,16e4],glass:[15e3,5e4,12e4],lead:[2e4,6e4,16e4],hook:[2e4,55e3,14e4],bag:[15e3,5e4,13e4],suit:[25e3,75e3,19e4],lung:[3e4,9e4,22e4]},Bo=2e4,Ae=12,nd=[32,38,46],Gi=s=>s>=8?2:s>=4?1:0,xr=[{p:0,sky:"morning",T:240,near:15,goal:{turban:5},put:{turban:15,urchin:5},fish:[["jaridom",34],["nol",8]],gold:[24e3,42e3]},{p:0,sky:"noon",T:240,near:21,goal:{abalone:3},put:{abalone:11,turban:12,urchin:6},fish:[["jaridom",30],["silver",40]],gold:[75e3,13e4]},{p:0,sky:"gold",T:240,near:22,goal:{urchin:6,miyeok:8},put:{urchin:14,miyeok:24,abalone:5,turban:8},fish:[["silver",60],["nol",10]],gold:[6e4,105e3],sickle:1},{p:1,sky:"forest",T:250,near:24,goal:{cucumber:5},put:{cucumber:14,abalone:6,turban:8,squirt:6},fish:[["silver",96],["jaridom",24]],ball:1,flow:1,gold:[95e3,17e4]},{p:1,sky:"morning",T:260,near:24,goal:{turtle:1,junk:2},put:{cucumber:9,abalone:7,squirt:7},fish:[["silver",70],["dol",4]],junk:3,turtle:1,flow:.6,gold:[9e4,17e4]},{p:0,sky:"blue",T:250,near:26,goal:{octopus:2},put:{abalone:7,scallop:9,turban:8},fish:[["jaridom",36],["dol",5]],octopus:3,gold:[14e4,23e4]},{p:2,sky:"blue",T:260,near:30,goal:{cucumber2:4},put:{cucumber2:12,squirt:8,abalone:7},fish:[["silver",80],["dol",5],["nol",10]],jelly:9,gold:[15e4,26e4]},{p:2,sky:"noon",T:270,near:32,goal:{abalone2:2},put:{abalone2:1,cucumber2:8,abalone:6,squirt:6},cave:{abalone2:5},fish:[["jaridom",36],["nol",14]],jelly:5,gold:[13e4,21e4]},{p:2,sky:"murk",T:270,near:32,goal:{bell:1,octopus:1},put:{cucumber2:8,abalone:6,scallop:8},fish:[["dol",6],["silver",60]],octopus:2,gold:[15e4,28e4]},{p:3,sky:"night",T:260,near:26,goal:{scallop:6},put:{scallop:16,abalone:6,abalone2:2,cucumber:6},fish:[["silver",80],["jaridom",20]],jelly:8,gold:[15e4,28e4]},{p:3,sky:"dawn",T:270,near:26,goal:{along:12,abalone:3},put:{abalone:10,abalone2:2,cucumber2:6,squirt:6},fish:[["silver",90]],dolphin:1,gold:[16e4,3e5]},{p:4,sky:"blue",T:300,near:32,goal:{relic:1},put:{abalone2:6,cucumber2:9,squirt:8},fish:[["silver",70],["dol",6],["jaridom",30]],jelly:5,whale:1,gold:[18e4,36e4]}],Ei=()=>{let s=new Date;return s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate()};function Vl(s,t=Ei()){let e=s(t),n=g=>g[e()*g.length|0],i=e()*5|0,r=i===2||i===4,o=n(i===3?["night","dawn","blue"]:i===1?["forest","morning","gold"]:["noon","gold","blue","murk","dawn"]),a=r?["cucumber2","abalone2","abalone","squirt"]:["turban","urchin","abalone","cucumber","scallop","miyeok"],c={},l={},d=n(a),h=n(a.filter(g=>g!==d)),u={abalone2:2,abalone:3,cucumber2:4,squirt:5,cucumber:5,scallop:5,miyeok:8,turban:6,urchin:6};for(let g of a)c[g]=g==="abalone2"?5:8;for(let g of[d,h])l[g]=u[g],c[g]=u[g]*2+3;let p={p:i,sky:o,T:260,near:r?30:24,seed:t,put:c,goal:l,fish:[["silver",80],["jaridom",30],[n(["dol","nol"]),6]],gold:[13e4,25e4]};return e()<.5&&(p.jelly=7),e()<.4&&(p.flow=.8),e()<.5&&(p.octopus=2,l.octopus=1),e()<.4&&(p.junk=2),e()<.3&&(p.dolphin=1),i===1&&(p.ball=1),c.miyeok&&(p.sickle=l.miyeok?1:0),p}var Ti=()=>new N,id=Math.PI*2,sd={turban:1.5,urchin:1.5,abalone:1.55,abalone2:1.9,cucumber:1.35,cucumber2:1.4,squirt:1.5,scallop:1.6,miyeok:1.15},Ho=class{constructor(t){let{G:e,M:n,scene:i,mesh:r}=t;this.W=t,this.m=new kt,this.q=new Fe,this.q2=new Fe,this.v=Ti(),this.s=Ti(),this.up=Ti().set(0,1,0),this.f=Ti().set(0,0,1),this.t=0,this.sets={};for(let d in sd)this.sets[d]=t.inst(d,40,d==="miyeok"?n.sway:n.soft);this.items=[];let o=d=>{e[d].computeBoundingBox();let h=e[d].boundingBox;return h.max.z-h.min.z};e.silver=Hl(e.silver,.04),this.sch=["jaridom","silver","dol","nol"].map((d,h)=>{let u=gn("fish");u.own.uB.value.x=o(d)/2;let p=[40,96,6,16][h],g=t.inst(d,p,u),x=Ln(h+5),f=Array.from({length:p},()=>({a:x()*id,b:x()*id,r:Math.sqrt(x()),h:x()-.5,s:.8+x()*.5,x:0,y:0,z:0}));return{n:d,o:g,F:f,k:h,c:Ti(),g:Ti(),sc:0,rad:[1.7,2.6,3.4,3][h],sp:[.28,.5,.2,.4][h],size:[1.05,.95,1.3,1.1][h],ball:0}});let a=gn("jelly",{transparent:!0,side:Ue,depthWrite:!1});this.jo=t.inst("jelly",20,a),this.jo.renderOrder=3,this.jel=[],this.dol=[0,1].map(d=>{let h=gn("bend"),u=r("dolphin",h,!1,!1);return h.own.uB.value.set(d,2.4,.22),u.frustumCulled=!1,i.add(u),{o:u,u:h.own.uB.value,p:Ti(),d:Ti().set(0,0,1),near:9}});let c=gn("bend");this.wu=c.own.uB.value.set(0,9,.55),this.whale=r("whale",c,!1,!1),this.whale.frustumCulled=!1,i.add(this.whale),this.wt=-1;let l=this.tur=new be;l.add(r("turtle")),this.tp={};for(let d of["t_head","t_fr","t_fl","t_br","t_bl"]){let h=e[d].attributes.position,u=9,p=[0,0,0];for(let f=0;f<h.count;f++){let m=d==="t_head"?h.getZ(f):Math.abs(h.getX(f));m<u&&(u=m,p=[h.getX(f),h.getY(f),h.getZ(f)])}let g=new be,x=r(d);g.position.set(...p),x.position.set(-p[0],-p[1],-p[2]),g.add(x),l.add(g),this.tp[d]=g}l.rotation.order="YXZ",this.tnet=r("junk",n.base,!1),this.tnet.scale.set(.62,.75,.62),this.tnet.rotation.x=-1.35,this.tnet.position.set(0,.16,.3),l.add(this.tnet),l.visible=!1,i.add(l),this.tk="net",this.ta=0,this.oct=[0,1,2].map(()=>{let d=gn("arm"),h=r("octopus",d,!0,!1),u=r("jar",n.base,!0,!1);return d.own.uB.value.set(0,1,0),i.add(h,u),{o:h,j:u,u:d.own.uB.value}}),this.jobj=[0,1,2,3].map(()=>{let d=r("junk",n.base,!0,!1);return i.add(d),d}),this.keep=Array.from({length:12},(d,h)=>{let u=r("k"+h,n.soft,!0,!1);return i.add(u),u}),this.kg=r("glow",n.base,!1,!1),i.add(this.kg)}setup(t={}){let e=Object.fromEntries(t.fish||[]);for(let n of this.sch)n.n0=e[n.n]||0,n.o.count=n.n0,n.o.visible=n.n0>0,n.ball=n.n==="silver"&&t.ball?1:0;this.jel=[];for(let n of this.dol)n.o.visible=!1;this.dolOn=0,this.whale.visible=!1,this.wt=-1,this.tur.visible=!1;for(let n of this.oct)n.o.visible=n.j.visible=!1;for(let n of[...this.jobj,...this.keep,this.kg])n.visible=!1;this.items=[],this.jo.count=0,this.jo.visible=!1}start(t,e,n){for(let i of this.sch){i.c.set(t+i.k*1.2-1.5,e+(i.k-1)*.5,n+i.k*.8),i.g.copy(i.c);for(let r of i.F)r.x=i.c.x+Math.cos(r.a)*r.r*i.rad,r.y=i.c.y+r.h*2,r.z=i.c.z+Math.sin(r.a)*r.r*i.rad,r.vx=.1,r.vy=0,r.vz=.1}}draw(t){let e={};for(let r in this.sets)e[r]=0;let n=t.position,i=Math.min(24,1.35/this.W.U.uVis.value);for(let r of this.items){let o=this.sets[r.t];if(!o||!(r.on||r.show&&r.fly>.3))continue;let a=Math.hypot(r.x-n.x,r.y-n.y,r.z-n.z);if(a>i)continue;let c=Math.min(1,(i-a)/3),l=r.shake?.02*r.shake:0;this.v.set(r.nx,r.ny,r.nz),this.q.setFromUnitVectors(this.up,this.v),this.q2.setFromAxisAngle(this.up,r.r+l*5*Math.sin(this.t*61)),this.q.multiply(this.q2),this.v.set(r.x+l*Math.sin(this.t*73),r.y,r.z+l*Math.cos(this.t*67)),this.m.compose(this.v,this.q,this.s.setScalar(r.s*sd[r.t]*c*(r.fly??1))),o.setMatrixAt(e[r.t]++,this.m)}for(let r in e){let o=this.sets[r];o.count=e[r],o.visible=e[r]>0,o.instanceMatrix.needsUpdate=!0}}tick(t,e,n){this.t+=t;let i=this.t,r=this.W,o=r.place,a=this.m,c=this.q,l=this.v,d=o.P.c;for(let h of this.sch){if(!h.n0)continue;let u=h.c;if(h.ball)h.g.set(o.clear?.x??0,-5.6+Math.sin(i*.3)*.8,o.clear?.z??8);else{let m=i*.05*(h.k%2?1:-1)+h.k*1.7,y=9+5*Math.sin(i*.07+h.k);h.g.set(e.x*.55+d[0]*.45+Math.cos(m)*y,0,e.z*.55+d[1]*.45+Math.sin(m)*y);let _=o.h(h.g.x,h.g.z),b=h.k===1?.45:.72;h.g.y=Math.min(-1.4,_*b-.2)}l.subVectors(h.g,u);let p=l.length()||1;u.addScaledVector(l,Math.min(1,t*(h.ball?1:h.sp*1.6)/Math.max(1,p*.7)));let g=1-Math.exp(-t*2.4),x=l.x/p,f=l.z/p;for(let m=0;m<h.n0;m++){let y=h.F[m],_,b,P;if(h.ball){let Y=y.a+i*(1+.35*(1-y.r)),k=(1.1+y.r*2.5)*(1+.16*Math.sin(i*.8+y.b));_=u.x+Math.cos(Y)*k,P=u.z+Math.sin(Y)*k,b=u.y+y.h*4.6+Math.sin(i*.7+y.b)*.4}else{let Y=y.a+i*.24*(.5+y.r),k=y.r*h.rad;_=u.x+Math.cos(Y)*k+x*y.h,P=u.z+Math.sin(Y)*k+f*y.h,b=u.y+y.h*(h.k===1?1.5:2.4)+Math.sin(i*.6+y.b)*.25}let A=(_-y.x)*1.5,R=(b-y.y)*1.2,E=(P-y.z)*1.5,q=y.x-e.x,v=y.y-e.y,w=y.z-e.z,K=Math.hypot(q,v,w);if(K<1.9){let Y=(1.9-K)*(3+h.sc*2)/(K+.1);A+=q*Y*2,R+=v*Y,E+=w*Y*2}let z=Math.hypot(A,R,E),V=h.ball?4:2.2;z>V&&(A*=V/z,R*=V/z,E*=V/z),y.vx+=(A-y.vx)*g,y.vy+=(R*.7-y.vy)*g,y.vz+=(E-y.vz)*g,y.x+=y.vx*t,y.y=Math.min(-.35,y.y+y.vy*t),y.z+=y.vz*t;let $=o.h(y.x,y.z)+.3;y.y<$&&(y.y+=($-y.y)*Math.min(1,t*4));let D=Math.hypot(y.vx,y.vz)+.05;y.yaw=Math.atan2(y.vx,y.vz),c.setFromEuler(rd.set(-Math.atan2(y.vy,D)*.8,y.yaw,0)),a.compose(l.set(y.x,y.y,y.z),c,this.s.setScalar(y.s*h.size)),h.o.setMatrixAt(m,a)}h.o.instanceMatrix.needsUpdate=!0}if(this.jel.length){let h=0;for(let u of this.jel)u.y=u.y0+Math.sin(i*.35+u.a)*.9,u.x=u.x0+Math.sin(i*.17+u.a*2)*1.6,u.z=u.z0+Math.cos(i*.15+u.a)*1.6,c.setFromEuler(rd.set(Math.sin(i*.4+u.a)*.25,u.a,Math.cos(i*.33+u.a)*.25)),a.compose(l.set(u.x,u.y,u.z),c,this.s.setScalar(u.s)),this.jo.setMatrixAt(h++,a);this.jo.count=h,this.jo.visible=!0,this.jo.instanceMatrix.needsUpdate=!0}for(let h of this.oct)h.o.visible&&(h.u.x+=t*1.4);if(this.kg.visible&&(this.kg.rotation.y=i,this.kg.position.y=this.kg.y0+Math.sin(i*2)*.05),this.tur.visible){let h=this.tur,u=this.tp,p=this.tk==="net"?.16:.62,g=i*(this.tk==="net"?3:2.1);if(u.t_fl.rotation.z=Math.sin(g)*p,u.t_fr.rotation.z=-Math.sin(g)*p,u.t_fl.rotation.y=Math.cos(g)*p*.5,u.t_fr.rotation.y=-Math.cos(g)*p*.5,u.t_bl.rotation.z=Math.sin(g+2)*p*.4,u.t_br.rotation.z=-Math.sin(g+2)*p*.4,u.t_head.rotation.x=Math.sin(i*.9)*.12,this.tk==="free"){this.ta+=t;let x=this.ta,f=Math.min(1.5,x*.9);h.rotation.y+=t*(x<9?.62:.05),h.rotation.x+=((x<9?-.12:-.35)-h.rotation.x)*t,h.position.x+=Math.sin(h.rotation.y)*f*t,h.position.z+=Math.cos(h.rotation.y)*f*t,h.position.y=Math.min(-.7,h.position.y-Math.sin(h.rotation.x)*f*t),this.tnet.visible=!1,x>30&&(h.visible=!1)}}if(this.dolOn)for(let h=0;h<2;h++){let u=this.dol[h],p=h?-1:1,g=this.along,x=this.por?1:1.7,f=this.por?h?1.7:2.6:.8;if(g)l.set(e.x+Math.cos(e.yaw)*p*x+Math.sin(e.yaw)*f,e.y+.15+Math.sin(i*.9+h)*.25,e.z-Math.sin(e.yaw)*p*x+Math.cos(e.yaw)*f);else{let _=i*.55+h*2.4;l.set(e.x+Math.cos(_)*5.4,Math.min(-.5,Math.max(o.h(e.x,e.z)+1.4,e.y*.7-1.2+Math.sin(i*.8+h)*1.3)),e.z+Math.sin(_)*5.4)}l.sub(u.p);let m=l.length(),y=Math.min(m*(g?2.2:1.2),5);m>.01&&(l.multiplyScalar(1/m),g&&(this.s.set(Math.sin(e.yaw),Math.sin(-.1)+e.vy*.2,Math.cos(e.yaw)),l.multiplyScalar(Math.min(1,m*.5)).add(this.s).normalize()),u.d.lerp(l,1-Math.exp(-t*3.2)).normalize()),l.set(g?e.x+Math.cos(e.yaw)*p*1.7+Math.sin(e.yaw)*.8-u.p.x:u.d.x,g?e.y+.15-u.p.y:u.d.y,g?e.z-Math.sin(e.yaw)*p*1.7+Math.cos(e.yaw)*.8-u.p.z:u.d.z).normalize(),u.p.addScaledVector(l,y*t),u.p.y=Math.min(-.45,u.p.y),u.near=Math.hypot(u.p.x-e.x,u.p.y-e.y,u.p.z-e.z),u.u.x+=t*(3.5+y*1.6),u.o.position.copy(u.p),u.o.rotation.set(-Math.asin(Math.max(-1,Math.min(1,u.d.y))),Math.atan2(u.d.x,u.d.z),0,"YXZ"),u.o.visible=!0}if(this.wt>=0){this.wt+=t;let h=this.wt/34,u=this.whale;this.wu.x+=t*1.15,u.visible=h<1,h>=1&&(this.wt=-1);let p=this.wc;u.position.set(p.x-38+h*76,p.y+Math.sin(h*5)*1.2+h*2,p.z-Math.sin(h*Math.PI)*9),u.rotation.set(-.12+Math.sin(this.wu.x)*.03,Math.PI/2+Math.cos(h*Math.PI)*.5,.18,"YXZ"),u.scale.setScalar(1.35)}this.draw(n)}scatter(){for(let t of this.sch)for(let e of t.F)e.vx*=-4,e.vz*=4}freeTurtle(){this.tk="free",this.ta=0}goWhale(t,e,n){this.wc={x:t,y:e,z:n},this.wt=7}},rd=new fn(0,0,0,"YXZ");var ks=1/60,Gl=Math.PI,yr=()=>new N,Wi=(s,t,e)=>s<t?t:s>e?e:s,_r=s=>Math.atan2(Math.sin(s),Math.cos(s)),_e=(s,t)=>1-Math.exp(-s*t),Qx=["turban","urchin","abalone","abalone2","squirt","miyeok"],ty=[[0,0],[0,-.35],[.45,0],[-.45,0],[0,-.75],[.45,-.4],[-.45,-.4],[.85,-.2],[-.85,-.2]],Vo=class{constructor(t){Object.assign(this,t),this.L=new Ho(this.W),this.state="load",this.t=0,this.acc=0,this.touch=!1,this.keys={},this.in={x:0,y:0,dive:!1,up:!1,act:!1,lx:0,ly:0},this.tap=0,this.cam={yaw:0,pit:-.1,d:3.4,free:0,p:yr(),q:yr()},this.shake=0,this.d={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pit:0,tilt:.9,sp:0},this.a=yr(),this.b=yr(),this.v=yr(),this.quiet=!1,this.busy=null}get S(){return this.store.data}sfx(t,e=1){this.quiet||this.audio.play(t,e)}stage(t){let e=this.D=t==="daily"?Vl(Ln):xr[t],n=this.S,i=this.W;this.k=t,this.di=t==="daily"?Ae:t;let r=this.P=i.build(e.p),o=Ln((e.seed||900)+this.di*77+5);i.light(e.sky),this.L.setup(e);let a=0,c=e.p===0?3:1;this.home=[a,c];let l=this.L.items,d=(f,m)=>l.every(y=>Math.hypot(y.x-f.x,y.y-f.y,y.z-f.z)>m),h=0,u=r.cave,p=(f,m,y)=>{let _=Qx.includes(f);for(let b=0,P=0;P<m&&b<5e3;b++){let A=_?r.onRock(o,f==="urchin"||f==="miyeok"?.4:-.05,4):r.onSand(o,0,4);if(!A||!d(A,1.1))continue;let R=Math.hypot(A.x-a,A.z-c);if((y?Math.hypot(A.x-y.x,(A.y-y.y)*1.4,A.z-y.z)>6.4:R>e.near*(.55+.45*Math.min(1,b/900))||u&&Math.hypot(A.x-u.x,A.z-u.z)<7)||(r.i===2||r.i===4)&&!y&&(f==="cucumber2"||f==="abalone2")&&A.y>-12||r.dist(A.x+A.nx*.8,A.y+A.ny*.8,A.z+A.nz*.8)<.45)continue;let E=f==="abalone"&&P%5===3;l.push({id:h++,t:f,x:A.x,y:A.y,z:A.z,nx:A.nx,ny:A.ny,nz:A.nz,r:o()*6.28,s:E?.62:f==="miyeok"?.8+o()*.4:.9+o()*.25,small:E,on:!0,hp:1}),P++}};for(let f in e.put)p(f,e.put[f]+(f==="abalone2"?Math.min(3,n.virtue/3|0)+(t===n.day?n.fail:0):0));if(e.cave)for(let f in e.cave)p(f,e.cave[f],r.cave);n.virtue>=3&&e.put.abalone&&!e.put.abalone2&&t!==0&&p("abalone2",Math.min(3,n.virtue/3|0));let g=(f,m=0,y=6)=>{let _=[];for(let b=0;_.length<f&&b<4e3;b++){let P=r.onSand(o,0,6);P&&P.y<-4&&P.ny>.86&&Math.hypot(P.x-a,P.z-c)<e.near&&r.dist(P.x,P.y+1,P.z)>.8&&d(P,1.5)&&_.every(A=>Math.hypot(A.x-P.x,A.z-P.z)>y)&&_.push(P)}return _};if(this.spec=[],g(e.octopus||0).forEach((f,m)=>{let y=this.L.oct[m];y.o.visible=y.j.visible=!0,y.j.position.set(f.x,f.y-.05,f.z),y.j.rotation.set(0,o()*6,0),y.o.position.set(f.x,f.y+.42,f.z),y.o.scale.setScalar(.75),this.spec.push({id:"o"+m,t:"octopus",x:f.x,y:f.y+.4,z:f.z,x0:f.x,y0:f.y+.42,z0:f.z,m:y,on:!0})}),g(e.junk||0).forEach((f,m)=>{let y=this.L.jobj[m];y.visible=!0,y.position.set(f.x,f.y,f.z),y.rotation.set(0,o()*6,0),y.scale.setScalar(1),this.spec.push({id:"n"+m,t:"junk",x:f.x,y:f.y+.35,z:f.z,m:y,on:!0,hold:1.8})}),e.turtle){let f=g(1)[0]||{x:6,y:r.h(6,12),z:12},m=this.L.tur;this.L.tk="net",m.visible=!0,this.L.tnet.visible=!0,this.L.tnet.scale.set(.62,.75,.62),m.position.set(f.x,f.y+1.1,f.z),m.rotation.set(.05,o()*6,.1),this.spec.push({id:"t",t:"turtle",x:f.x,y:f.y+1.2,z:f.z,on:!0,cut:0,hold:1.5})}if(r.wreck){let f=i.bell;i.wk.updateMatrixWorld(!0),f.getWorldPosition(this.v),this.bellP={x:this.v.x,y:this.v.y-.2,z:this.v.z},e.goal.bell&&this.spec.push({id:"b",t:"bell",...this.bellP,on:!0,hold:1.6})}if(this.di<Ae){let f;if(this.di===11)f={x:r.end.x,y:r.end.y,z:r.end.z};else{let m=-1;for(let y=0;y<60;y++){let _=r.onSand(o,0,8);if(!_||_.ny<.85||r.dist(_.x,_.y+.9,_.z)<.75)continue;let b=Math.hypot(_.x-a,_.z-c),P=-Math.abs(b-e.near*.62)-(d(_,1)?0:5);(m===-1||P>m)&&(m=P,f=_)}}if(f&&(!n.keep[this.di]||this.di===11)){let m=this.L.keep[this.di],y=this.L.kg;m.visible=y.visible=!0,m.scale.setScalar(1.7),m.position.set(f.x,f.y+.12,f.z),y.position.set(f.x,f.y+.6,f.z),y.y0=f.y+.6,this.spec.push({id:"k",t:this.di===11?"relic":"keep",x:f.x,y:f.y+.25,z:f.z,m,on:!0})}}this.L.jel=[];for(let f=0;this.L.jel.length<(e.jelly||0)&&f<400;f++){let m=o()*6.28,y=6+o()*(e.near-7),_=a+Math.cos(m)*y,b=c+6+Math.sin(m)*y,P=r.h(_,b);if(!r.inside(_,b,3))continue;let A=-2.2+(P+3.2)*o()*.8;r.dist(_,A,b)<1.6||this.L.jel.push({x0:_,y0:A,z0:b,x:_,y:A,z:b,a:o()*6.28,s:.9+o()*.7})}this.goal=Object.entries(e.goal).map(([f,m])=>({t:f,n:m,c:0})),this.time=0,this.earn=0,this.got={},this.bag=[],this.bagV=0,this.gone=[],this.long=0,this.lost=0,this.met=!1,this.last=!1,this.newK=!1,this.newD=[],this.dolT=0,this.clearT=0,this.ink=0,this.sting=0,this.flowA=o()*6.28,this.hintT=0,this.step1=0,this.whaled=!1,this.goalT=0,this.gear();let x=this.d;Object.assign(x,{x:a,z:c,y:-.2,vx:0,vy:0,vz:0,yaw:0,pit:0,tilt:.9,sp:0}),this.mode="float",this.br=1,this.rest=0,this.busy=null,this.tg=null,this.faint=0,this.ask=null,this.cam.yaw=0,this.cam.pit=-.25,this.L.start(a+2,-2.6,c+7),this.buoy={x:a,z:c+.6},this.beat=0,this.cam.q.set(0,0,0),this.cam.ready=!1}gear(){let t=this.S,e=t.up,n=Gi(t.day);this.max=nd[n]+e.lung*5+t.fail*4,this.spd=1.95+e.fin*.3,this.down=1.9+e.lead*.38,this.cap=8+e.bag*4,this.deepK=1/22*(1-e.suit*.17),this.hookW=.62+e.hook*.15,this.W.diver.gear(1+(e.fin>1),t.cover),this.W.diver.hold(this.D.sickle?1:0)}title(){this.state="title",this.t0=this.t,this.ui.play(!1),this.ambient("under");let t=this.S;this.mode="swim";let e={save:t,rank:Gi(t.day),start:()=>{let n=t.day<Ae?t.day:"daily";t.day===0||t.part?this.begin(t.part?t.part.k:n):this.camp()},camp:n=>this.camp(n),restart:()=>{this.store.reset(),this.stage(0),this.title()}};this.ui.title(e),this.store.stage("room")}begin(t){this.stage(t);let e=this.S.part;if(e&&e.k===t){this.time=Math.min(e.t,this.D.T-40),this.earn=e.e,this.goal.forEach((i,r)=>{i.c=Math.min(i.n,e.c[r]||0)});for(let i of e.g){let r=this.L.items.find(o=>o.id===i)||this.spec.find(o=>o.id===i);r&&this.hide(r)}this.gone=[...e.g],this.met=this.goal.every(i=>i.c>=i.n),this.met&&(this.last=!0)}else this.S.part=null;this.state="play",this.ui.modal(null),this.ui.play(!0),this.ui.goals(this.goal,this.bag),this.store.start(),this.store.stage("playing"),this.ambient("sea"),this.cam.free=0;let n=this.k==="daily"?X.daily:X.days[this.di];this.ui.toast(n[0],X.places[this.D.p]===n[0]?"":X.places[this.D.p]),this.k===0&&!this.S.stars[0]&&(this.step1=1),this.say(this.step1?X.tut[0]:this.S.fail?X.mercy:n[2],this.step1?99:7),this.store.shade(!1)}hide(t){t.on=!1,t.t==="octopus"&&(t.m.o.visible=!1),t.m&&t.t!=="octopus"&&(t.m.visible=!1),(t.t==="keep"||t.t==="relic")&&(this.L.kg.visible=!1),t.t==="turtle"&&(this.L.tur.visible=!1)}ambient(t){this.amb!==t&&(this.amb&&this.audio.stop(this.amb),this.amb=t,t&&this.audio.loop(t,{under:.5,sea:.5,fire:.6}[t]))}camp(t="day"){this.state="camp",document.pointerLockElement&&document.exitPointerLock(),this.ui.play(!1),this.ambient("fire"),this.W.light("gold"),this.ui.camp({daily:()=>Vl(Ln),save:this.S,rank:Gi(this.S.day),tab:t,go:e=>this.begin(e),buy:e=>this.buy(e),home:()=>{this.stage(this.S.day<Ae?this.S.day:"daily"),this.title()}}),this.store.stage("room")}buy(t){let e=this.S,n=t==="cover"?e.cover?0:Bo:Fs[t][e.up[t]];return!n||e.money<n?(this.sfx("no",.6),!1):(e.money-=n,t==="cover"?e.cover=1:e.up[t]++,this.sfx("coin",.9),this.store.write(),!0)}pause(){this.state!=="play"||this.ui.open||(document.pointerLockElement&&document.exitPointerLock(),this.paused=!0,this.drop(),this.ui.paused({resume:()=>{this.paused=!1,this.ui.modal(null)},again:()=>{this.paused=!1,this.S.part=null,this.begin(this.k)},end:this.met?()=>{this.paused=!1,this.finish()}:null,quit:()=>{this.paused=!1,this.store.submit(),this.store.write(),this.stage(this.S.day<Ae?this.S.day:"daily"),this.title()}}))}drop(){this.keys={},Object.assign(this.in,{x:0,y:0,dive:!1,up:!1,act:!1,lx:0,ly:0}),this.ui.release?.()}finish(){let t=this.S,e=this.k,n=this.met,i=this.D,r=n?this.earn>=i.gold[1]?3:this.earn>=i.gold[0]?2:1:0;document.pointerLockElement&&document.exitPointerLock(),this.drop(),this.state="result",this.ui.play(!1),t.money+=this.earn,t.part=null;let o=n&&e===t.day,a=!1,c=Gi(t.day);t.fail=n?0:Math.min(3,t.fail+1),n&&(e==="daily"?t.daily=Ei():(t.stars[e]=Math.max(t.stars[e],r),o&&t.day++)),a=Gi(t.day)>c,t.best=Math.max(t.best,this.earn),this.store.write(),this.store.submit(),this.W.light("gold"),this.ambient("fire"),this.sfx(n?"done":"dusk",.9);let l=this.newK?this.di:-1;this.res={ok:n,st:r},this.ui.result({ok:n,st:r,k:e,di:this.di,got:this.got,earn:this.earn,gold:i.gold,long:this.long,lost:this.lost,newD:this.newD,keep:l,up:a?Gi(t.day):-1,end:o&&e===Ae-1,next:()=>{o&&e===Ae-1?this.ending():this.camp("day")},again:()=>this.begin(e)});for(let d=0;d<r;d++)setTimeout(()=>this.sfx("star",.6),500+d*320)}ending(){this.ui.play(!1),this.W.light("dawn"),this.state="camp",this.ui.ending(()=>this.camp("day")),this.sfx("sumbi",.9)}say(t,e=4){this.ui.say(t),this.sayT=e}press(t,e){return this.keys[t]=e,this.state!=="play"||this.paused?!1:e&&(t==="KeyE"||t==="Enter")?(this.act(),!0):e&&t==="KeyQ"&&this.ask?(this.choose(!0),!0):e&&(t==="KeyP"||t==="Escape")?(this.pause(),!0):/^(Arrow|Space|Key[WASDEQ]|Shift)/.test(t)}look(t,e){let n=this.cam;n.yaw-=t*.0042,n.pit=Wi(n.pit-e*.0036,-1.25,1.1),n.free=2.6}act(){this.tap++}choose(t){let e=this.ask;e&&(this.ask=null,this.ui.choice(null),t?this.pick(e.it,gr.abalone*.4):(e.it.fly=1,this.S.virtue++,this.sfx("soft",.8),this.say(X.virtue,4),this.gone.push(e.it.id)))}see(t){let e=Os.indexOf(t),n=this.S;e<0||n.dex[e]||(n.dex[e]=1,this.newD.push(t),this.ui.badge(X.names[t]),this.sfx("page",.6))}store1(t,e){this.bag.push({it:t,t:t.t,v:e}),this.ui.goals(this.goal,this.bag),this.bagV+=e,this.see(t.t),this.bag.length>=this.cap&&this.say(X.full,4),this.ui.bag(this.bag.length,this.cap)}bubbles(t,e=1){let n=this.d,i=Math.sin(n.yaw)*Math.sin(n.tilt),r=Math.cos(n.yaw)*Math.sin(n.tilt),o=Math.cos(n.tilt)*.55;for(let a=0;a<t;a++)this.W.puff(n.x+i*.6+(Math.random()-.5)*.25,n.y+o+Math.random()*.2,n.z+r*.6+(Math.random()-.5)*.25,(Math.random()-.5)*.5,.7+Math.random()*.9,(Math.random()-.5)*.5,1.6+Math.random()*1.8,(.022+Math.random()*.045)*e,.85,1,1,.75,-1.4,.02,1)}splash(t){let e=this.d;for(let n=0;n<t;n++){let i=Math.random()*6.28,r=.6+Math.random()*2;this.W.puff(e.x+Math.cos(i)*.3,.05,e.z+Math.sin(i)*.3,Math.cos(i)*r,1.4+Math.random()*2.6,Math.sin(i)*r,.5+Math.random()*.6,.05+Math.random()*.07,.95,1,1,.85,7,.05)}}dust(t,e,n,i=8,r=[.8,.72,.55]){for(let o=0;o<i;o++){let a=Math.random()*6.28;this.W.puff(t,e,n,Math.cos(a)*.6,.2+Math.random()*.5,Math.sin(a)*.6,.8+Math.random()*.8,.1,...r,.4,0,.35)}}goDown(){let t=this.d;this.mode="swim",t.vy=-2.4,t.y-=.25,this.splash(26),this.sfx("dive",.9),this.ambient("under"),this.rise=0,this.deep=0,this.minB=1,this.cam.free<=0&&(this.cam.want=-.6),this.step1===1&&(this.step1=2,this.say(X.tut[this.touch?1:2],99))}surface(){let t=this.d,e=this.br;this.mode="float",this.busy=null,this.ask&&this.choose(!1),this.splash(34),this.sfx("out",.8),this.sfx("sumbi",.45+(1-e)*.5),this.ambient("sea"),this.shake=.12,this.beat=0,this.rest=0,this.buoyT=1;for(let n=0;n<9;n++)this.W.puff(t.x+Math.sin(t.yaw)*.3,.35,t.z+Math.cos(t.yaw)*.3,Math.sin(t.yaw)*.9+(Math.random()-.5)*.4,.5+Math.random()*.5,Math.cos(t.yaw)*.9,1.1,.08,1,1,1,.4,0,.5);if(this.bag.length){let n=e<.1?1.5:e<.25?1.2:1,i=Math.round(this.bagV*n/100)*100;n>1&&this.long++;let r=this.bag.length;for(let o of this.bag){this.got[o.t]=(this.got[o.t]||0)+1,this.gone.push(o.it.id);let a=this.goal.find(c=>c.t===o.t);a&&a.c<a.n&&a.c++}this.bag=[],this.bagV=0,this.earn+=i,this.store.add(i),this.sfx("coin",.7),this.ui.gain(i,n>1?X.long[n>1.3?1:0]:Wl(X.stored,r)),this.ui.bag(0,this.cap),this.step1>=2&&(this.step1=5,this.say(X.tut[5],6))}else this.step1>=2&&this.step1<5&&this.say(X.tut[6],5);if(this.kept){this.kept=!1,this.S.keep[this.di]=1,this.newK=!0,this.gone.push("k");let n=this.goal.find(i=>i.t==="relic");n&&(n.c=1)}this.check(),this.saveP()}saveP(){this.S.part={k:this.k,d:Ei(),t:Math.round(this.time),e:this.earn,c:this.goal.map(t=>Math.floor(t.c)),g:this.gone.slice(0,200)},this.store.write()}mark(t,e=1){let n=this.goal.find(i=>i.t===t);n&&n.c<n.n&&(n.c=Math.min(n.n,n.c+e),this.ui.goals(this.goal,this.bag))}check(){this.ui.goals(this.goal,this.bag),!this.met&&this.goal.every(t=>t.c>=t.n)&&(this.met=!0,this.sfx("goal",.9),this.ui.toast(X.goalDone,X.goalSub),this.ui.canEnd(!0),this.say(X.more,6))}blackout(){this.faint=.001,this.busy=null,this.ask=null,this.ui.choice(null),this.sfx("faint",.9),this.bubbles(26,1.5),this.lost+=this.bag.length}wake(){let t=this.bag.length,e=this.d;for(let n of this.bag){let i=n.it;i.on=!0,i.show=!1,i.fly=1,i.lock=0,i.x0!=null&&(i.x=i.x0,i.y=i.y0,i.z=i.z0),i.m&&(i.m.o.visible=!0,i.m.o.position.set(i.x0,i.y0,i.z0),i.m.o.scale.setScalar(.75))}if(this.bag=[],this.bagV=0,this.ui.goals(this.goal,this.bag),this.kept){this.kept=!1;let n=this.spec.find(i=>i.id==="k");n.on=!0,n.m.visible=this.L.kg.visible=!0}this.faint=0,this.br=.35,this.time=Math.min(this.D.T-5,this.time+10),this.mode="float",e.y=-.2,e.vx=e.vy=e.vz=0,this.buoyT=1,this.rest=0,this.ambient("sea"),this.sfx("gasp",.9),this.ui.bag(0,this.cap),this.say(t?Wl(X.woke,t):X.woke0,6),this.cam.ready=!1}reachList(){let t=this.d,e=this.near||(this.near=[]);e.length=0;let n=i=>{if(!i.on||i.t==="relic"&&this.kept)return;let r=Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z);r<12&&(i.dd=r,e.push(i))};for(let i of this.L.items)n(i);for(let i of this.spec)n(i);return e}goalAt(){let t=null,e=1e9,n=this.d,i=o=>this.goal.some(a=>a.c+this.bag.filter(c=>c.t===o).length<a.n&&a.t===o),r=o=>{if(!o.on||o.lock>1e8||!i(o.t))return;let a=Math.hypot(o.x-n.x,(o.y-n.y)*.7,o.z-n.z)+(o===this.goalK?-1.5:0);a<e&&(e=a,t=o)};for(let o of this.L.items)r(o);for(let o of this.spec)r(o);if(!t&&i("along")&&this.L.dolOn){let o=this.L.dol[0];t={t:"along",x:o.p.x,y:o.p.y,z:o.p.z}}return this.goalK=t,t}step(t){let e=this.d,n=this.P,i=this.in,r=this.W,o=this.D,a=this.keys,c=this.cam,l=r.U.uT.value;this.time+=t;let d=o.T-this.time,h=i.x,u=i.y;(a.KeyW||a.ArrowUp)&&(u+=1),(a.KeyS||a.ArrowDown)&&(u-=1),(a.KeyD||a.ArrowRight)&&(h+=1),(a.KeyA||a.ArrowLeft)&&(h-=1);let p=Math.hypot(h,u);p>1&&(h/=p,u/=p);let g=i.dive||a.ShiftLeft||a.ShiftRight||a.Space,x=i.up,f=i.act||a.KeyE||a.Enter,m=this.tap>0;if(this.tap=0,d<=0&&!this.dusk?(this.dusk=!0,this.sfx("dusk",.7),this.say(X.dusk,5)):d>0&&(this.dusk=!1),d<30&&d+t>=30&&this.say(X.late,5),this.dusk&&this.mode==="float"){this.finish();return}if(this.faint){this.faint+=t,e.vx*=.97,e.vz*=.97,e.vy+=(.5-e.vy)*t,e.x+=e.vx*t,e.y=Math.min(-.5,e.y+e.vy*t),e.z+=e.vz*t,e.tilt+=(.35-e.tilt)*t*2,this.faint>2.4&&this.wake();return}let y=Math.sin(c.yaw),_=Math.cos(c.yaw),b=y*u-_*h,P=_*u+y*h,A=Math.hypot(b,P),R=this.reachList(),E=this.busy,q=Us(e.x,e.z,l)-.2;if(this.mode==="float"){let D=this.spd*.85,Y=_e(4,t);e.vx+=(b*D-e.vx)*Y,e.vz+=(P*D-e.vz)*Y,e.vy=0,e.y+=(q-e.y)*_e(9,t),this.rest+=t,this.br<1&&(this.br=Math.min(1,this.br+t/2.1)),A>.1&&(e.yaw+=_r(Math.atan2(b,P)-e.yaw)*_e(4,t)),e.tilt+=(.95-e.tilt)*_e(6,t),g&&this.rest>.35&&this.goDown()}else{let D=-e.y,Y=E?0:1,k=this.spd*(E?0:1),st=_e(E?9:3.4,t),lt=b*k,ft=P*k,Ut,Wt=this.tg&&this.tg.dd<1.9;if(g&&!E?(Ut=-this.down*(A>.2?.82:1),this.rise=0):x&&!E?(Ut=this.down*.55+1.35,this.rise=1.5):E||Wt&&A<.3?(Ut=.02,this.rise=0):(this.rise=(this.rise||0)+t,Ut=Math.min(1.9,.08+this.rise*this.rise*.42),R.some(It=>It.dd<3&&It.on)&&(Ut*=.35)),o.flow){let It=Math.max(0,Math.sin(this.time*.42+1)),jt=n.dist(e.x,e.y,e.z)<1.3||E?.3:1,Lt=o.flow*(.25+It*It*1.15)*jt*Y;if(this.gust=It,lt+=Math.cos(this.flowA)*Lt,ft+=Math.sin(this.flowA)*Lt,It>.8&&!this.gw?(this.gw=!0,this.sfx("flow",.6),this.S.stars[3]||this.say(X.flow,4)):It<.2&&(this.gw=!1),Math.random()<t*14*It){let I=Math.random()*6.28,ve=1.5+Math.random()*3;r.puff(e.x+Math.cos(I)*ve,e.y+(Math.random()-.4)*3,e.z+Math.sin(I)*ve,Math.cos(this.flowA)*3.5,0,Math.sin(this.flowA)*3.5,1.1,.03,.8,1,.9,.5)}}e.vx+=(lt-e.vx)*st,e.vz+=(ft-e.vz)*st,e.vy+=(Ut-e.vy)*_e(E?9:g?3:2.6,t),A>.1&&!E?e.yaw+=_r(Math.atan2(b,P)-e.yaw)*_e(5,t):E&&E.it&&(e.yaw+=_r(Math.atan2(E.it.x-e.x,E.it.z-e.z)-e.yaw)*_e(7,t));let J=Math.hypot(e.vx,e.vz),nt=E?Wi(Math.atan2(E.it.y-e.y,Math.hypot(E.it.x-e.x,E.it.z-e.z)),-1.2,.8):Math.hypot(J,e.vy)<.35?-.25:Math.atan2(e.vy,J*.9+.12);e.pit+=(nt-e.pit)*_e(4.2,t),e.tilt=Gl/2-e.pit;let ct=(1+D*this.deepK)*(E?E.k==="oct"?1.5:1.12:1)*(this.step1&&this.step1<5?.62:1),at=n.air;if(at&&Math.hypot(e.x-at.x,e.z-at.z)<at.r&&e.y>at.y-1?(e.y>at.y-.35&&(e.y=at.y-.35,e.vy=Math.min(0,e.vy)),this.br<.98&&!this.airing&&(this.airing=!0,this.sfx("gasp",.8),this.say(X.air,4)),this.br=Math.min(1,this.br+t/2.4)):(this.airing=!1,this.br-=t*ct/this.max),this.minB=Math.min(this.minB,this.br),this.br<.3?(this.beat-=t,this.beat<=0&&(this.beat=.42+Math.max(0,this.br)*1.9,this.sfx("heart",1.05-this.br*1.8),this.ui.pulse(),this.shake=Math.max(this.shake,.03*(1-this.br*3))),this.warned||(this.warned=!0,this.say(X.low,3))):this.warned=!1,this.br<=0){this.br=0,this.blackout();return}this.bub=(this.bub||0)-t,this.bub<0&&(this.bub=this.br<.3?.35:1.5+Math.random(),this.bubbles(this.br<.3?2:3));let At=q+.05;e.y>At-.15&&e.vy>=-.1&&!g?this.surface():e.y>At&&(e.y=At),-e.y>(this.deep||0)&&(this.deep=-e.y)}e.x+=e.vx*t,e.y+=this.mode==="float"?0:e.vy*t,e.z+=e.vz*t,e.sp+=(Math.min(1,Math.hypot(e.vx,e.vy,e.vz)/this.spd)-e.sp)*_e(5,t);for(let D=0;D<2;D++){let Y=n.dist(e.x,e.y,e.z),k=.44;if(Y<k){n.norm(e.x,e.y,e.z,this.nn||(this.nn={}));let st=this.nn,lt=k-Y;e.x+=st.nx*lt,e.y+=st.ny*lt,e.z+=st.nz*lt;let ft=e.vx*st.nx+e.vy*st.ny+e.vz*st.nz;ft<0&&(e.vx-=st.nx*ft,e.vy-=st.ny*ft,e.vz-=st.nz*ft)}}this.mode==="float"&&e.y<q-.6&&(e.y=q-.6);let v=n.P,w=e.x-v.c[0],K=e.z-v.c[1],z=Math.hypot(w,K),V=v.r+1;z>V&&(e.x-=w/z*(z-V),e.z-=K/z*(z-V),this.sayT>0||this.say(X.edge,3)),e.z<v.shore+5.5&&(e.z=v.shore+5.5);let $=this.buoy;if(this.mode==="float"){let D=_e(3,t);$.x+=(e.x+Math.sin(e.yaw)*.72-$.x)*D,$.z+=(e.z+Math.cos(e.yaw)*.72-$.z)*D,Math.hypot(e.x-$.x,e.z-$.z)>14&&($.x=e.x,$.z=e.z)}this.target(t,R,f,m,A);for(let D of this.L.sch)D.n0&&(D.n==="jaridom"||D.n==="dol")&&Math.hypot(D.c.x-e.x,D.c.y-e.y,D.c.z-e.z)<3.4&&this.mode==="swim"&&this.see(D.n);for(let D of this.L.jel){let Y=Math.hypot(D.x-e.x,D.y-e.y,D.z-e.z);if(Y<3.6&&this.see("jelly"),Y<.95*D.s&&this.sting<=0&&this.mode==="swim"){this.sting=2.2,this.br=Math.max(.02,this.br-.13),this.busy=null;let k=3/(Y+.1);e.vx+=(e.x-D.x)*k,e.vy+=(e.y-D.y)*k,e.vz+=(e.z-D.z)*k,this.sfx("sting",.9),this.shake=.35,this.ui.flash("sting"),this.say(X.sting,3)}}if(this.sting-=t,o.dolphin&&!this.L.dolOn&&this.time>14&&(this.L.dolOn=1,this.L.dol.forEach((D,Y)=>D.p.set(e.x+16*(Y?1:-1),-2.5,e.z+14)),this.sfx("dolphin",.9),this.say(X.dolphin,6)),this.L.dolOn){let D=this.L;if(D.along=this.mode==="swim"&&Math.hypot(e.vx,e.vy,e.vz)>1.2&&Math.min(D.dol[0].near,D.dol[1].near)<7.5,Math.min(D.dol[0].near,D.dol[1].near)<4&&this.see("dolphin"),D.along&&Math.min(D.dol[0].near,D.dol[1].near)<3.2){let Y=this.goal.find(k=>k.t==="along");if(Y&&Y.c<Y.n){let k=Math.floor(Y.c);Y.c=Math.min(Y.n,Y.c+t),Math.floor(Y.c)!==k&&(this.ui.goals(this.goal,this.bag),k%4===0&&this.sfx("dolphin",.5)),Y.c>=Y.n&&this.sfx("goal",.7)}}}if(this.L.wt>0&&this.L.wt<30&&(this.L.wt>5&&this.see("whale"),this.shake=Math.max(this.shake,.025)),this.clearT>0&&(this.clearT-=t),this.ink>0&&(this.ink-=t),this.sayT>0&&(this.sayT-=t,this.sayT<=0&&this.ui.say("")),this.gl=(this.gl||0)-t,this.gl<0&&this.mode==="swim"){this.gl=.09;let D=5.5+this.S.up.glass*1.8,Y=R.filter(k=>k.dd<D&&k!==this.tg);if(Y.length){let k=Y[Math.random()*Y.length|0],st=gr[k.t]>9e3||k.t==="keep"||k.t==="relic";r.puff(k.x+(Math.random()-.5)*.4,k.y+.15+Math.random()*.3,k.z+(Math.random()-.5)*.4,0,.18,0,.8,st?.075:.05,1,st?.82:.96,st?.4:.75,.95)}}r.U.uNight.value&&this.mode==="swim"&&e.sp>.3&&Math.random()<t*40&&r.puff(e.x+(Math.random()-.5)*.8,e.y+(Math.random()-.5)*.6,e.z+(Math.random()-.5)*.8,0,0,0,1.4,.04,.3,.95,1,.9),this.tut(R)}tut(t){let e=this.step1;!e||e>4||(e===2&&this.tg&&(this.step1=3,this.say(X.tut[this.touch?3:4],99)),e===3&&this.bag.length&&(this.step1=4,this.say(X.tut[7],99)),e===4&&this.br<.45&&!this.t45&&(this.t45=!0,this.say(X.tut[8],99)))}target(t,e,n,i,r){let o=this.d,a=this.L,c=this.busy;for(let h of this.fly||[]){h.t+=t;let u=Math.min(1,h.t/.38),p=u*u,g=h.it;g.x=h.x+(o.x-h.x)*p,g.y=h.y+(o.y-h.y)*p+Math.sin(u*Gl)*.25,g.z=h.z+(o.z-h.z)*p,g.fly=1-p*.75,g.m&&(g.m.o.position.set(g.x,g.y,g.z),g.m.o.scale.setScalar(.75*g.fly)),u>=1&&(this.hideFly(g),h.done=!0)}if(this.fly=(this.fly||[]).filter(h=>!h.done),this.mode!=="swim"){this.tg&&(this.tg=null),this.ui.target(null);return}if(this.ask){this.ask.t-=t,this.ui.choice(this.ask.t/3.2),(i||this.ask.t<=0)&&this.choose(!1);return}if(!c){let h=null,u=1.72;for(let p of e){let g=p.dd-(p===this.tg?.25:0)-(p.t==="turtle"?.5:0)-(p.t==="bell"?.6:0);g<u&&!(p.lock>this.time)&&(u=g,h=p)}this.tg=h,i&&h?this.grab(h):i&&this.sfx("miss",.4),this.handK=(this.handK||0)*(1-_e(8,t));return}let l=c.it;c.t+=t,this.handK=1;let d=Math.hypot(l.x-o.x,l.y-o.y,l.z-o.z);if(d>1.15){let h=1.6*t/d;o.x+=(l.x-o.x)*h,o.y+=(l.y-o.y)*h,o.z+=(l.z-o.z)*h}if(d>3.2||r>.7&&c.t>.5&&!n&&c.k!=="oct"){this.end(l,.4);return}if(c.k==="pry")if(l.shake=c.t<c.wait?1:0,c.t<c.wait){if(c.r=(c.r||0)-t,c.r<0&&(c.r=.16,this.sfx("rattle",.45)),i&&!this.S.stars[1])c.wait+=.4,this.sfx("stuck",.5),this.say(X.pry,3);else if(i){l.lock=this.time+2.2,this.end(l),this.sfx("stuck",.9),this.say(X.stuck,3),this.shake=.12,this.dust(l.x,l.y,l.z,5),l.shake=0;return}}else{if(c.rd||(c.rd=!0,this.sfx("ready",.8),this.W.puff(l.x+l.nx*.3,l.y+l.ny*.3,l.z+l.nz*.3,0,0,0,.35,.5,1,.95,.7,.8,0,.4)),i){this.sfx("pry",1),this.shake=.16,this.dust(l.x,l.y,l.z,14),this.bubbles(6),this.busy=null,l.small?(l.on=!0,l.lock=1e9,this.ask={it:l,t:3.2},l.fly=1,this.ui.target(null),this.sfx("soft",.6),this.say(X.small,3.4)):this.pick(l);return}c.t>c.wait+this.hookW&&(c.t=0,c.rd=!1,c.wait=.7+Math.random()*.8)}else if(c.k==="cut"){if(!n&&c.t>.45){this.end(l);return}if(c.r=(c.r||.32)-t,l.shake=.8,c.r<0){l.shake=0,this.sfx("cut",.8),this.W.puff(l.x,l.y+.3,l.z,0,.2,0,.8,.12,.5,.55,.2,.5,0,.2),this.busy=null,this.pick(l);let h=e.find(u=>u.t==="miyeok"&&u!==l&&u.on&&u.dd<2.3);h&&n&&(this.busy={k:"cut",it:h,t:0})}}else if(c.k==="oct"){if(c.m-=t*.3,i&&(c.m+=.15,this.sfx("tug",.6),this.shake=.08,this.bubbles(1),c.p=1),c.p=(c.p||0)*(1-_e(9,t)),l.m.u.y=1+1.8*(1-c.m),l.m.o.position.set(l.x0+(o.x-l.x0)*c.m*.35+Math.sin(this.t*31)*.02,l.y0+c.m*.22,l.z0+(o.z-l.z0)*c.m*.35),l.m.o.scale.setScalar(.75+.25*c.m),c.m>.5&&!c.ink){c.ink=!0,this.ink=3,this.sfx("ink",.9);for(let h=0;h<36;h++){let u=Math.random()*6.28,p=Math.random()*1.6;this.W.puff(l.x,l.y+.2,l.z,Math.cos(u)*p,(Math.random()-.2)*1.3,Math.sin(u)*p,1.6+Math.random()*1.8,.22,.03,.03,.06,.55,0,.9)}}if(c.m>=1){this.busy=null,l.m.u.y=1,this.sfx("pry",.9),this.shake=.25,this.pick(l);return}if(c.m<0){l.m.o.position.set(l.x0,l.y0,l.z0),l.m.o.scale.setScalar(.75),l.m.u.y=1,l.lock=this.time+1.2,this.end(l),this.say(X.octLost,3);return}}else if(c.k==="hold"){if(!n&&c.t>.3){if(c.g=Math.max(0,c.g-t),c.t>.6&&c.g<=0){this.end(l);return}}else c.g+=t;c.r=(c.r||0)-t,c.r<0&&n&&(c.r=.3,this.sfx(l.t==="bell"?"rub":"cut",.5),this.W.puff(l.x+(Math.random()-.5)*.6,l.y+(Math.random()-.5)*.4,l.z+(Math.random()-.5)*.6,0,.3,0,.8,.09,.7,.75,.6,.5,0,.2)),c.g>=l.hold&&(this.busy=null,this.done(l))}this.ui.target(this.busy?this.busy.it:null)}hideFly(t){t.show=!1,t.m&&(t.m.o.visible=!1)}end(t,e=0){this.busy=null,t.shake=0,e&&(t.lock=this.time+e)}grab(t){if(t.t==="keep"||t.t==="relic"){t.on=!1,t.m.visible=this.L.kg.visible=!1,this.kept=!0,this.sfx("relic",1),this.dust(t.x,t.y,t.z,16,[1,.85,.5]),this.say(t.t==="relic"?X.relic:od(X.found,{k:X.keeps[this.di][0]}),6),t.t==="relic"&&(this.whaled=!0,this.L.goWhale(this.d.x,-9,this.d.z-8),this.sfx("whale",1));return}if(!t.hold&&this.bag.length>=this.cap){this.sfx("no",.7),this.say(X.full,3);return}if(t.t==="abalone"||t.t==="abalone2"){this.busy={k:"pry",it:t,t:0,wait:.75+Math.random()*.75},this.sfx("knock",.8),this.S.stars[1]||this.say(X.pry,3);return}if(t.t==="miyeok"){this.busy={k:"cut",it:t,t:0};return}if(t.t==="octopus"){this.busy={k:"oct",it:t,t:0,m:.3},this.sfx("tug",.8),this.say(X.oct,4);return}if(t.hold){this.busy={k:"hold",it:t,t:0,g:0},this.say(X.hold[t.t],4);return}this.pick(t)}pick(t,e=gr[t.t]){t.x0??(t.x0=t.x),t.y0??(t.y0=t.y),t.z0??(t.z0=t.z),t.on=!1;let n={it:t,x:t.x,y:t.y,z:t.z,t:0};t.show=!0,this.fly.push(n),this.dust(t.x,t.y,t.z,7),this.sfx("take",.9),this.handK=1,this.store1(t,e)}done(t){let e=this.S;if(t.t==="turtle")t.cut++,this.sfx("snap",.9),this.shake=.12,this.dust(t.x,t.y,t.z,12,[.4,.6,.5]),this.L.tnet.scale.multiplyScalar(.86),t.cut<3?(this.say(Wl(X.cutLeft,3-t.cut),3),this.busy={k:"hold",it:t,t:0,g:0}):(t.on=!1,this.L.freeTurtle(),this.sfx("free",1),this.see("turtle"),this.mark("turtle"),this.say(X.freed,6),this.gone.push("t"),e.virtue+=2,this.gainNow(2e4,X.names.turtle));else if(t.t==="junk")t.on=!1,t.m.visible=!1,this.sfx("snap",.9),this.dust(t.x,t.y,t.z,18),this.mark("junk"),this.gone.push(t.id),this.gainNow(gr.junk,X.names.junk);else if(t.t==="bell"){t.on=!1,this.sfx("bell",1),this.shake=.3,this.clearT=45,this.mark("bell"),this.gone.push("b"),this.say(X.bell,6),this.L.scatter(),this.gainNow(3e4,X.names.bell);for(let n=0;n<60;n++){let i=n/60*6.28;this.W.puff(t.x,t.y,t.z,Math.cos(i)*6,.2,Math.sin(i)*6,1.3,.12,1,.95,.75,.6,0,.3)}}}gainNow(t,e){this.earn+=t,this.store.add(t),this.ui.gain(t,e)}update(t){if(this.state==="load")return;let e=this.P,n=this.d,i=this.W;if(this.paused||this.state==="play"&&this.ui.open)return;this.acc=Math.min(.2,this.acc+t);let r=0;for(;this.acc>=ks-1e-6;)if(this.acc-=ks,this.t+=ks,this.state==="play"&&this.step(ks),r++,this.state!=="play"){this.acc=0;break}this.dt=r*ks;let o=r*ks;if(this.state==="title"){let a=(this.t-this.t0)*.22,c=e.P.c[0]*.3,l=this.home[1]+6;n.x=c+Math.sin(a)*5.5,n.z=l-Math.cos(a)*5.5;let d=e.h(n.x,n.z),h=Math.max(d+1.7,-3.1);n.y+=(Math.min(-1.3,h+Math.sin(a*2.1)*.4)-n.y)*Math.min(1,o*1.5);for(let u=0;u<14&&e.dist(n.x,n.y,n.z)<.8;u++)n.y+=.1;n.y=Math.min(-.9,n.y),n.yaw=Math.atan2(Math.cos(a),Math.sin(a)),n.pit=Math.cos(a*2.1)*.12,n.tilt=Gl/2-n.pit,n.sp=.6,n.vx=n.vy=n.vz=0,Math.random()<o*1.2&&this.bubbles(4)}o>0&&(this.draw(o),this.L.tick(o,n,this.camera))}draw(t){let e=this.d,n=this.W,i=n.U,r=n.diver,o=this.state==="play",a=this.state==="camp"||this.state==="result",c=this.cam,l=this.camera,d=l.aspect<.8;r.root.position.set(e.x,e.y,e.z),r.root.rotation.set(e.tilt,e.yaw,0),r.pose(t,this.mode==="float"&&!this.faint?"float":"swim",e.sp,this.handK||0,this.busy?1:0,this.faint?1:0),r.root.visible=!a;let h=this.buoy,u=Us(h.x,h.z,i.uT.value);r.buoy.position.set(h.x,u-.02,h.z),r.buoy.rotation.set(Math.sin(this.t*1.3)*.08,e.yaw*(this.mode==="float"?1:0),Math.cos(this.t*1.1)*.08),r.buoy.visible=this.state==="play";let p=Math.min(1.5,.75+Object.values(this.got||{}).reduce((z,V)=>z+V,0)*.03);r.net.scale.set(p,p,p),i.uDv.value.set(e.x,e.y,e.z),i.uGlow.value+=((e.sp>.25?1:.15)-i.uGlow.value)*_e(2,t),i.uPt.value=(this.renderer.domElement.height||700)*.9;let g=n.vis0*Math.pow(.88,this.S.up.glass)*(this.clearT>0?.42:1)*(1+Math.max(0,Math.min(1,this.ink))*2.6);if(i.uVis.value+=(g-i.uVis.value)*_e(this.ink>2.5?5:1.6,t),a){let z=n.HP,V=this.P.P.shore,$=Math.sin(this.t*.12)*.35;l.position.set(z.x+.4+$*2,z.y+(d?2.5:1.75),V+z.z+(d?6.2:4.4)),this.b.set(z.x+(d?0:-1.4),z.y+(d?-.9:.55),V+z.z-.6),l.lookAt(this.b),l.updateMatrixWorld(),n.gran.forEach((D,Y)=>{D.head.rotation.y=Math.sin(this.t*.7+Y*2)*.35,D.head.rotation.x=Math.sin(this.t*1.1+Y)*.08;let k=Math.max(0,Math.sin(this.t*.8+Y*2.1));D.armR.rotation.x=-k*.9+Math.sin(this.t*6)*k*.15,D.armL.rotation.x=-Math.max(0,Math.sin(this.t*.6+Y))*.4}),this.setFov(d?58:46),n.follow(z.x,z.y,V+z.z),n.tick(t,l);return}if(this.state==="title")c.yaw=e.yaw+2.35+Math.sin(this.t*.13)*.35,c.pit=.13,c.ready=c.ready&&this.t-this.t0>.1;else if(o&&c.free<=0){let z=Math.hypot(e.vx,e.vz);this.touch&&z>.5&&(c.yaw+=_r(e.yaw-c.yaw)*_e(1.15*Math.min(1,z/2)*(Math.abs(_r(e.yaw-c.yaw))>2.4?.15:1),t));let V=this.mode==="float"?d?-.3:-.2:this.busy||this.tg?-.3:e.vy<-.8?-.58:e.vy>.75?.3:-.16;c.pit+=(V-c.pit)*_e(this.mode==="float"?2.5:1.5,t)}c.free-=t,this.L.por=d;let x=this.mode==="float"&&!this.faint,f=this.state==="title"?d?3.7:3:(d?4.2:3.4)+(x?.6:0)+(this.L.along&&this.L.dolOn?.9:0)-(this.busy?.7:0)-(this.br<.3&&!x?(.3-this.br)*2.4:0),m=e.x,y=e.y+(x?.75:.42),_=e.z,b=(z,V)=>{let $=Math.cos(V),D=Math.sin(z)*$,Y=Math.sin(V),k=Math.cos(z)*$;for(let st=.7;st<=f+.01;st+=.3)if(this.P.dist(m-D*st,y-Y*st,_-k*st)<.28)return Math.max(.9,st-.3);return f};if((c.ck=(c.ck||0)-t)<=0&&(c.ck=.12,c.gy=c.gp=0,!x&&this.state==="play")){let z=-1;for(let[$,D]of ty){let Y=b(c.yaw+$,Wi(c.pit+D,-1.35,1.1)),k=Math.min(Y,f*.82)-Math.abs($)*.5-Math.abs(D)*.3+($===c.ly&&D===c.lp?.3:0);k>z+.01&&(z=k,c.gy=$,c.gp=D)}c.ly=c.gy,c.lp=c.gp;let V=this.whaled&&this.L.wt>7.4&&this.L.wt<23&&!x;if(this.airing||V){let $=this.L.whale.position,D=((V?Math.atan2($.x-e.x,$.z-e.z):Math.PI/2)-c.yaw)%6.28319;D>Math.PI?D-=6.28319:D<-Math.PI&&(D+=6.28319),c.gy=D,c.gp=(V?Wi(Math.atan2($.y-e.y,Math.hypot($.x-e.x,$.z-e.z))*.8,-.5,.75):.34)-c.pit}}c.oy=(c.oy||0)+((c.gy||0)-(c.oy||0))*_e(3.5,t),c.op=(c.op||0)+((c.gp||0)-(c.op||0))*_e(3.5,t);let P=c.yaw+c.oy,A=Wi(c.pit+c.op,-1.35,1.1),R=Math.cos(A),E=this.a.set(Math.sin(P)*R,Math.sin(A),Math.cos(P)*R),q=x?f:b(P,A);c.d+=(q-c.d)*_e(q<c.d?14:3,t),c.ready||(c.d=q),this.b.set(m-E.x*c.d,y-E.y*c.d,_-E.z*c.d);let v=Us(this.b.x,this.b.z,i.uT.value);x?this.b.y=Math.max(this.b.y,v+.62):this.b.y=Math.min(this.b.y,v-(e.y>-1.2?.3:.4));let w=this.P.h(this.b.x,this.b.z)+.3;this.b.y<w&&(this.b.y=w),c.ready?c.p.lerp(this.b,_e(x?7:11,t)):(c.p.copy(this.b),c.ready=!0),l.position.copy(c.p),this.shake*=1-_e(6,t),this.shake>.004&&(l.position.x+=Math.sin(this.t*91)*this.shake*.4,l.position.y+=Math.sin(this.t*77)*this.shake*.4),this.v.set(m+E.x*3,y+E.y*3+(this.state==="title"?d?-.35:0:d?.1:.25),_+E.z*3),this.state==="title"&&this.v.set(e.x,e.y+(d?.05:.35),e.z),l.lookAt(this.v),l.rotateZ(this.mode==="swim"?Math.sin(this.t*.7)*.012:0),this.setFov((d?74:62)-(this.br<.3&&this.mode==="swim"&&o?(.3-this.br)*34:0)),l.updateMatrixWorld(),n.lampOn(this.state==="play"?e.y:0,this.state==="play"?Wi(this.P.dist(e.x,e.y,e.z)/7,.13,1):1);let K=6;n.lamp.position.set(e.x+Math.sin(e.yaw)*.55,e.y+.25,e.z+Math.cos(e.yaw)*.55),n.lamp.target.position.set(e.x+Math.sin(e.yaw)*K*.8+E.x*2,e.y+Math.min(0,e.pit)*K-1.4,e.z+Math.cos(e.yaw)*K*.8+E.z*2),n.follow(e.x,e.y,e.z),n.tick(t,l)}setFov(t){let e=this.camera;Math.abs(e.fov-t)>.05&&(e.fov=t,e.updateProjectionMatrix())}hud(){if(this.state!=="play")return;let t=this.ui,e=this.d;t.breath(this.br,this.mode==="swim"?-e.y:0,this.mode==="float"&&this.br>=1),t.sun(this.time/this.D.T),t.money(this.S.money+this.earn),t.vig(this.faint?Math.min(1,this.faint/1.3):0,this.mode==="swim"?Wi((.32-this.br)/.32,0,1):0,this.ink>0?Math.min(1,this.ink):0),t.mode(this.mode,this.busy,this.tg,this.touch);let n=this.busy?this.busy.it:this.ask?null:this.tg;n?(this.v.set(n.x,n.y+.1,n.z).project(this.camera),t.target(this.v.x,this.v.y,n,this.busy,this.hookW)):t.target(null);let i=!n&&!this.ask&&!this.faint&&!this.met?this.goalAt():null;if(i){let r=Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z);this.v.set(i.x,i.y+.3,i.z);let o=this.b.copy(this.v).applyMatrix4(this.camera.matrixWorldInverse).z>0;this.v.project(this.camera),t.arrow(o?-this.v.x:this.v.x,o?-this.v.y:this.v.y,o,r)}else t.arrow(null)}render(){this.hud(),this.renderer.render(this.W.scene,this.camera)}},od=(s,t)=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),Wl=(s,t)=>od(s,{n:t});var En=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),oi=s=>En(X.won,{n:Math.round(s).toLocaleString("en-US")}),it=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},fe=(s,t,e,n)=>{let i=it("button",s,t);return i.dataset.id=e,i.type="button",i.onclick=n,i},ad=s=>{let t=it("span","stars");t.setAttribute("aria-label",s+" / 3");for(let e=0;e<3;e++)t.append(it("i",e<s?"on":""));return t},cd={turban:"M5 17c-1-7 4-12 9-13 1 3 5 5 5 10s-4 7-8 6-6-1-6-3zM9 15c1-4 4-5 6-3s0 5-3 4",urchin:"M12 7a5 5 0 1 0 .1 0M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3",abalone:"M4 14C4 8 9 5 14 6s7 5 5 9-7 5-11 4-4-3-4-5zM9 10h.1M12 9h.1M15 10h.1M8 15c3-3 6-3 8-1",abalone2:"M2 14C2 7 8 3 14 4s9 6 7 11-9 7-14 5-5-4-5-6zM8 9h.1M12 8h.1M16 9h.1M6 15c4-4 9-4 12-1",cucumber:"M3 14c0-4 4-5 9-5s9 1 9 5-4 4-9 4-9 0-9-4zM8 9V7M13 9V6M17 10l1-2",cucumber2:"M3 14c0-4 4-5 9-5s9 1 9 5-4 4-9 4-9 0-9-4zM8 9V6M13 9V5M17 10l1-3M8 14h.1M12 13h.1M16 14h.1",squirt:"M6 20c-3-5-2-10 1-12l1-4h2l1 3 2-3h2l1 4c3 2 4 7 1 12zM8 12h.1M12 14h.1M15 11h.1",scallop:"M12 20C6 18 3 13 4 8c3-4 13-4 16 0 1 5-2 10-8 12zM12 20V6M12 20 7 7M12 20l5-13",miyeok:"M12 22V3M12 8C8 8 6 6 5 3M12 8c4 0 6-2 7-5M12 14c-4 0-6-2-7-5M12 14c4 0 6-2 7-5",octopus:"M7 11a5 5 0 1 1 10 0c0 2 1 3 3 4M7 11c0 2-1 3-3 4M9 13c0 4-2 5-4 6M15 13c0 4 2 5 4 6M12 13v8M10 10h.1M14 10h.1",jaridom:"M3 12c3-5 9-6 14-1l4-3v8l-4-3c-5 5-11 4-14-1zM7 11h.1",dol:"M3 12c3-6 10-7 14-1l4-3v8l-4-3c-4 6-11 5-14-1zM9 8v8M13 8v8",turtle:"M6 12a6 5 0 1 0 12 0 6 5 0 1 0-12 0M18 12h3M8 8 5 4M16 8l2-4M8 16l-2 4M16 16l2 4M9 12h6M12 8v8",jelly:"M4 12a8 8 0 0 1 16 0zM7 12c0 4-2 5-1 9M12 12c0 4 1 6 0 9M17 12c0 4 2 5 1 9",dolphin:"M2 13c4-6 11-7 17-3l3-2-1 5 1 4-4-2c-4 1-9 2-13 0zM11 8l3-4 1 5",whale:"M2 14c2-6 9-8 14-5 2 1 3 0 4-3l2 3-2 4c-2 5-12 7-18 1zM6 13h.1M9 17l2 4 2-4",junk:"M4 4c6 3 10 3 16 0M4 4c0 7 3 13 8 16 5-3 8-9 8-16M8 6c0 5 2 9 4 14M16 6c0 5-2 9-4 14M5 10c5 2 9 2 14 0",bell:"M6 17c2-2 1-9 6-11 5 2 4 9 6 11zM12 6V3M10 20h4",along:"M2 10c4-5 11-5 17-2l3-2-1 5M3 18c4-5 11-5 17-2",relic:"M4 20 14 9M14 9c1-4 4-6 6-6 0 3-2 5-6 6zM5 16l3 3",keep:"M4 9h16v11H4zM4 9l3-5h10l3 5M9 13h6"},Go=(s,t="")=>{let e=it("span","ic "+t);return e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${cd[s]||cd.keep}"/></svg>`,e},Xl=class{constructor(t,e){this.i=e,this.e=it("div","stick"),this.e.setAttribute("aria-label",X.stick),this.k=it("i","knob"),this.e.append(this.k),t.append(this.e);let n=null,i=o=>{let a=this.e.getBoundingClientRect(),c=a.height*.36,l=(o.clientX-a.left-a.width/2)/c,d=-(o.clientY-a.top-a.height/2)/c,h=Math.max(1,Math.hypot(l,d));this.put(l/h,d/h)};this.e.addEventListener("pointerdown",o=>{if(n===null){n=o.pointerId;try{this.e.setPointerCapture(n)}catch{}i(o),o.preventDefault()}}),this.e.addEventListener("pointermove",o=>{o.pointerId===n&&i(o)});let r=o=>{o.pointerId===n&&this.drop()};for(let o of["pointerup","pointercancel","lostpointercapture"])this.e.addEventListener(o,r);this.drop=()=>{n=null,this.put(0,0)}}put(t,e){let n=r=>Math.abs(r)<.14?0:Math.sign(r)*(Math.abs(r)-.14)/.86;this.i.x=n(t),this.i.y=n(e);let i=this.R||(this.R=this.e.offsetHeight*.3||40);this.k.style.transform=`translate(${t*i}px,${-e*i}px)`}},Wo=class{constructor(t){this.root=t,this.inp={x:0,y:0};let e=(u,p="div",g=t)=>{let x=it(p,u);return g.append(x),x};this.vigE=e("vig"),this.inkE=e("inkv"),this.flE=e("flash"),this.tgE=e("tg hide"),this.tgE.innerHTML='<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="42" class="a"/><circle r="42" class="b" pathLength="100"/></svg>',this.tgR=this.tgE.querySelector(".b"),this.arE=e("arrow hide"),this.arI=it("i"),this.arT=it("b"),this.arE.append(this.arI,this.arT);let n=this.hudE=e("hud hide");this.goE=e("goals","div",n);let i=e("breath","div",n);i.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="bc"><path d="M50 5C74 5 94 24 94 50 94 76 75 95 50 95 25 95 6 76 6 50 6 24 26 5 50 5z"/></clipPath></defs><path class="bg" d="M50 5C74 5 94 24 94 50 94 76 75 95 50 95 25 95 6 76 6 50 6 24 26 5 50 5z"/><g clip-path="url(#bc)"><path class="wt" d="M-60 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0V110H-60z"/></g><path class="rm" d="M50 5C74 5 94 24 94 50 94 76 75 95 50 95 25 95 6 76 6 50 6 24 26 5 50 5z"/><path class="gl" d="M24 34c4-9 11-14 19-16"/></svg>',this.brE=i,this.brW=i.querySelector(".wt"),this.brT=e("","b",i),i.setAttribute("role","meter"),i.setAttribute("aria-label",X.breath);let r=e("right","div",n),o=e("sun","div",r);o.innerHTML='<svg viewBox="0 0 84 40" aria-hidden="true"><path d="M8 34A34 30 0 0 1 76 34" class="a"/><path d="M2 35h80" class="h"/><circle r="6.5" class="s"/></svg>',this.suC=o.querySelector(".s"),this.moE=e("money","b",r),this.paB=fe("chip",X.pause,"pause",()=>this.onpause?.()),r.append(this.paB),this.sayE=e("say hide"),this.sayE.setAttribute("role","status"),this.toE=e("toast"),this.gaE=e("gain"),this.baE=e("badge");let a=this.pad=e("pad hide");this.stick=new Xl(a,this.inp);let c=(u,p)=>{let g=null,x=f=>{g===null||f&&f.pointerId!==g||(g=null,u.classList.remove("press"),p(!1))};u.addEventListener("pointerdown",f=>{if(g===null){g=f.pointerId;try{u.setPointerCapture(g)}catch{}u.classList.add("press"),p(!0),f.preventDefault()}});for(let f of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(f,x);return()=>x()};this.diB=fe("dive","","dive"),this.diB.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="o"/><path d="M50 4v92M4 50h92M17 17l66 66M83 17 17 83" class="l"/><circle cx="50" cy="50" r="31" class="c"/></svg>';let l=it("span","",X.dive);l.append(it("small","","Shift")),this.diB.append(l),this.taB=fe("take","","take"),this.taT=it("span","",X.take),this.taK=it("small","","E"),this.taB.append(this.taT,this.taK),this.bgE=it("div","bagn"),this.enB=fe("endb hide",X.endDay,"end",()=>this.onend?.()),a.append(this.diB,this.taB,this.bgE,this.enB);let d=c(this.diB,u=>this.ondive?.(u)),h=c(this.taB,u=>this.ontake?.(u));this.release=()=>{this.stick.drop(),d(),h()},this.chE=e("choice hide"),this.chF=fe("big",X.free,"free",()=>this.onchoose?.(!1)),this.chK=fe("big sub",X.keepit,"keepit",()=>this.onchoose?.(!0)),this.chE.append(this.chF,this.chK),this.layer=e("layer"),addEventListener("resize",()=>{this.stick.R=0})}play(t){for(let e of[this.hudE,this.pad])e.classList.toggle("hide",!t);if(t)this.canEnd(!1),this.bag(0,8);else{this.say(""),this.arrow(null),this.target(null),this.choice(null),this.vig(0,0,0),this.release();for(let e of[this.toE,this.gaE,this.baE])e.classList.remove("on")}}goals(t,e=[]){this.goE.replaceChildren(...t.map(n=>{let i=it("div",n.c>=n.n?"ok":"");i.append(Go(n.t),it("span","",X.names[n.t]),it("b","",n.n>1?`${Math.floor(n.c)}/${n.n}`:""));let r=Math.min(n.n-n.c,e.filter(o=>o.t===n.t).length);return r>0&&i.append(it("i","",`+${r}`)),i}))}breath(t,e,n){let i=Math.round(t*200);this.bk!==i&&(this.bk=i,this.brE.classList.toggle("low",t<.3),this.brE.classList.toggle("mid",t>=.3&&t<.55));let r=performance.now()/1e3;this.brW.setAttribute("transform",`translate(${r*14%60} ${(95-t*88).toFixed(1)})`);let o=e>.8?En(X.m,{n:Math.round(e)}):X.breath;this.dk!==o&&(this.brT.textContent=this.dk=o)}pulse(){let t=this.brE;t.classList.remove("pu"),t.offsetWidth,t.classList.add("pu")}sun(t){let e=Math.round(Math.min(1,t)*100);if(this.sk===e)return;this.sk=e;let n=Math.PI*(1-e/100);this.suC.setAttribute("cx",42+Math.cos(n)*34),this.suC.setAttribute("cy",34-Math.sin(n)*28+(e>97?4:0)),this.suC.classList.toggle("late",e>82)}money(t){this.mk!==t&&(this.mk=t,this.moE.textContent=oi(t))}vig(t,e,n){let i=t*100|0,r=e*50|0,o=n*40|0;this.vk!==r&&(this.vk=r,this.vigE.style.opacity=r/50),this.vd!==i&&(this.vd=i,this.flE.style.opacity=i?i/100:"",this.flE.classList.toggle("black",i>0)),this.vi!==o&&(this.vi=o,this.inkE.style.opacity=o/50)}mode(t,e,n,i){this.tk!==i&&(this.tk=i,this.root.classList.toggle("mouse",!i));let r=e?.it||n,o=r?e?.k==="pry"?e.rd?X.takes.now:X.takes.wait:X.takes[r.t]||X.take:X.take,a="take"+(r&&t==="swim"?" on":"")+(e?.rd?" now":"");if(this.tn!==o&&(this.taT.textContent=this.tn=o),this.tc!==a){this.tc=a;let l=this.taB.classList.contains("press");this.taB.className=a+(l?" press":"")}let c=this.ce&&t==="float";this.en!==c&&(this.en=c,this.enB.classList.toggle("hide",!c))}target(t,e,n,i,r){let o=t==null;if(o!==this.th&&(this.th=o,this.tgE.classList.toggle("hide",o)),o)return;this.tgE.style.transform=`translate(${(t*.5+.5)*innerWidth}px,${(.5-e*.5)*innerHeight}px)`;let a=0,c="tg";i&&(i.k==="pry"?(a=i.rd?1-(i.t-i.wait)/r:Math.min(1,i.t/i.wait),c=i.rd?"tg now":"tg shake"):a=i.k==="oct"?i.m:i.k==="cut"?1-Math.max(0,i.r??.3)/.32:i.g/n.hold);let l=Math.round(Math.max(0,Math.min(1,a))*100);this.tp!==l&&(this.tp=l,this.tgR.style.strokeDashoffset=100-l),this.tx!==c&&(this.tgE.className=this.tx=c)}arrow(t,e,n,i){let r=t==null;if(r!==this.ah&&(this.ah=r,this.arE.classList.toggle("hide",r)),r)return;let o=innerWidth,a=innerHeight,c=Math.max(60,o*.1),l=190,d=o<700?230:120,h=(t*.5+.5)*o,u=(.5-e*.5)*a;if(n||h<c||h>o-c||u<l||u>a-d){let x=o/2,f=(l+a-d)/2,m=h-x,y=u-f;n&&Math.abs(m)<60&&(m=m<0?-200:200);let _=Math.min((o/2-c)/Math.abs(m||1),(a-d-l)/2/Math.abs(y||1));h=x+m*_,u=f+y*_,this.arI.style.transform=`rotate(${Math.atan2(y,m)}rad)`}else u-=34,this.arI.style.transform="rotate(1.5708rad)";this.arE.style.transform=`translate(${h}px,${u}px)`;let g=En(X.m,{n:Math.round(i)});this.ak!==g&&(this.arT.textContent=this.ak=g)}bag(t,e){this.bgE.textContent=`${X.bag} ${t}/${e}`,this.bgE.classList.toggle("full",t>=e)}canEnd(t){this.ce=t}say(t){this.rk!==t&&(this.rk=t,this.sayE.classList.toggle("hide",!t),t&&(this.sayE.textContent=t))}pop(t,e,...n){t.replaceChildren(...n),t.className=e,t.offsetWidth,t.className=e+" on"}toast(t,e=""){this.pop(this.toE,"toast",it("b","",t),it("small","",e))}gain(t,e){this.pop(this.gaE,"gain",it("b","","+"+oi(t)),it("small","",e))}badge(t){this.pop(this.baE,"badge",it("b","",t),it("small","",X.newDex))}flash(t){this.root.classList.remove(t),this.root.offsetWidth,this.root.classList.add(t)}choice(t){let e=t==null;e!==this.chH&&(this.chH=e,this.chE.classList.toggle("hide",e)),e||this.chF.style.setProperty("--k",Math.max(0,t))}modal(t,e="modal"){if(this.layer.replaceChildren(),this.root.classList.toggle("modal-on",!!t),this.open=!!t,t){let n=it("div",e);n.append(t),this.layer.append(n)}}loading(t){document.querySelector("#boot .note")?.replaceChildren(t)}title(t){document.getElementById("boot")?.remove();let e=it("div","titlebox"),n=it("div","tt"),i=it("div","tl"),r=t.save,o=r.day>0||r.part;if(n.append(it("h1","",X.title),it("p","",X.tagline)),o){let c=it("p","meta");c.append(it("b","",X.ranks[t.rank]),it("span","",oi(r.money)),it("span","",`${X.tabs.keep} ${r.keep.filter(Boolean).length}/${Ae}`)),i.append(c)}let a=fe("big",r.part?X.cont:o?r.day>=Ae?X.bulteok:En(X.next,{n:r.day+1}):X.start,"start",t.start);if(a.dataset.poglCard="start",i.append(a),o){let c=it("div","two");c.append(fe("big sub",X.bulteok,"camp",()=>t.camp("day")),fe("big sub",X.restart,"restart",()=>this.ask(X.restartAsk,X.yes,X.no,t.restart,()=>this.title(t)))),i.append(c)}else i.append(it("p","note keys",X.keys),it("p","note tch",X.touch));e.append(n,i),this.modal(e,"tw")}ask(t,e,n,i,r){let o=it("div","sheet");o.append(it("p","body",t),fe("big",n,"no",r),fe("big sub",e,"yes",i)),this.modal(o,"modal mid")}paused(t){let e=it("div","sheet");e.append(it("h2","",X.pause),...X.help.map(i=>it("p","",i)),it("p","keys",X.keys),fe("big",X.resume,"resume",t.resume)),t.end&&e.append(fe("big sub",X.endDay,"pend",t.end));let n=it("div","two");n.append(fe("big sub",X.again,"again",t.again),fe("big sub",X.quit,"quit",t.quit)),e.append(n),this.modal(e,"modal mid")}camp(t){let e=t.save,n=it("div","sheet camp"),i=it("div","ch"),r=it("div","cb"),o=it("div","tabs"),a={};i.append(it("b","",X.ranks[t.rank]),it("span","",oi(e.money)),fe("chip",X.quit,"home",t.home));let c=t.tab,l=e.day<Ae?e.day:"daily",d=()=>{i.children[1].textContent=oi(e.money);for(let h in a)a[h].setAttribute("aria-selected",h===c);r.replaceChildren(),r.scrollTop=0,this[c+"Tab"](r,e,t,l,h=>{l=h,d()},d)};for(let h in X.tabs)a[h]=fe("tab",X.tabs[h],"tab-"+h,()=>{c=h,d()}),a[h].setAttribute("role","tab"),o.append(a[h]);n.append(i,o,r),this.modal(n,"modal low"),d()}dayTab(t,e,n,i,r){let o=i==="daily"?n.daily():xr[i],a=i==="daily"?X.daily:X.days[i],c=it("div","card"),l=it("div","goals2");for(let h in o.goal){let u=it("span");u.append(Go(h),it("b","",X.names[h]+(o.goal[h]>1&&h!=="along"?" "+o.goal[h]:""))),l.append(u)}c.append(it("small","",X.places[o.p]),it("h2","",a[0]),it("p","body",a[3]),it("p","by",X.who[a[1]]),l,fe("big",X.go,"go",()=>n.go(i)));let d=it("div","days");xr.forEach((h,u)=>{let p=fe("dn"+(u===i?" cur":""),String(u+1),"d"+u,()=>r(u));p.disabled=u>e.day,p.setAttribute("aria-label",u>e.day?X.locked:X.days[u][0]),e.stars[u]&&p.append(ad(e.stars[u])),d.append(p)}),t.append(c),e.day>=Ae&&t.append(fe("big sub"+(i==="daily"?" cur":""),e.daily===Ei()?X.dailyDone:X.dailyBtn,"daily",()=>r("daily"))),t.append(d)}gearTab(t,e,n,i,r,o){for(let a of["lung","fin","lead","suit","hook","bag","glass","cover"]){let c=a==="cover",l=c?e.cover:e.up[a],d=c?1:3,h=l>=d?0:c?Bo:Fs[a][l],u=it("div","row"),p=it("div"),g=it("span","pips");for(let m=0;m<d;m++)g.append(it("i",m<l?"on":""));let x=it("b","",X.ups[a][0]);x.append(g),p.append(x,it("small","",X.ups[a][1]));let f=fe("buy",h?oi(h):X.max,"buy-"+a,()=>{n.buy(a)&&o()});f.disabled=!h||e.money<h,u.append(p,f),t.append(u)}}dexTab(t,e){let n=it("div","dex");Os.forEach((i,r)=>{let o=e.dex[r],a=it("div",o?"on":"");a.append(Go(i),it("b","",o?X.names[i]:"?"),it("small","",o?X.dexNote[r]:X.locked)),n.append(a)}),t.append(it("p","by",En(X.virtueN,{n:e.virtue})+" · "+En(X.best,{n:oi(e.best)})),n)}keepTab(t,e){X.keeps.forEach((n,i)=>{let r=e.keep[i],o=it("div","memo"+(r?" on":""));o.append(it("b","",r?n[0]:`${i+1}. ${X.days[i][0]}`),it("p","",r?n[1]:X.locked)),t.append(o)})}result(t){let e=it("div","sheet res"),n=t.k==="daily"?X.daily:X.days[t.k];e.append(it("small","",n[0]),it("h2","",t.ok?X.res.ok:X.res.no)),t.ok?e.append(ad(t.st)):e.append(it("p","",X.res.noSub));let i=it("div","goals2");for(let a in t.got){let c=it("span");c.append(Go(a),it("b","",X.names[a]+" "+t.got[a])),i.append(c)}e.append(i,it("p","sum",oi(t.earn)));let r=[];if(t.long&&r.push(En(X.res.long,{n:t.long})),t.lost&&r.push(En(X.res.lost,{n:t.lost})),t.newD.length&&r.push(En(X.res.dex,{n:t.newD.length})),r.length&&e.append(it("p","by",r.join(" · "))),t.up>=0&&e.append(it("p","rk",En(X.res.rank,{r:X.ranks[t.up]}))),t.ok&&t.st<3&&e.append(it("p","by",En(X.res.star,{n:oi(t.gold[t.st-1])}))),t.keep>=0){let a=it("div","memo on");a.append(it("small","",X.res.keep),it("b","",X.keeps[t.keep][0]),it("p","",X.keeps[t.keep][1])),e.append(a)}let o=it("div","two");o.append(fe("big"+(t.ok?"":" sub"),X.res.next,"next",t.next),fe("big"+(t.ok?" sub":""),X.res.again,"again",t.again)),e.append(o),this.modal(e,"modal low")}ending(t){let e=it("div","titlebox end"),n=it("div","tt"),i=it("div","tl");n.append(it("h1","",X.end[0]),it("p","",X.end[1])),i.append(it("p","note",X.end[2]),fe("big",X.endBtn,"endok",t)),e.append(n,i),this.modal(e,"tw")}};var Rn=globalThis.pogl,Tn=Rn?.performance,zs=Rn?.kit,on=document.getElementById("game"),Ko=document.getElementById("shade"),xn=new Wo(document.getElementById("ui"));document.title=X.title;on.setAttribute("aria-label",X.title);xn.loading(X.loading);Ko.style.opacity=.35;var Xo=new Map,ey={play(s,t=1){if(Rn?.audio)Rn.audio.play(s,{volume:t,loop:!1});else{let e=new Audio(`assets/${s}.wav`);e.volume=Math.min(1,t),e.play().catch(()=>{})}},loop(s,t=1){if(this.stop(s),Rn?.audio)Rn.audio.play(s,{volume:t,loop:!0}),Xo.set(s,null);else{let e=new Audio(`assets/${s}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),Xo.set(s,e)}},stop(s){Rn?.audio&&Rn.audio.stop(s);let t=Xo.get(s);t&&t.pause(),Xo.delete(s)}},Yl=()=>({v:1,day:0,money:0,best:0,daily:0,stars:Array(Ae).fill(0),keep:Array(Ae).fill(0),dex:Array(Os.length).fill(0),virtue:0,cover:0,fail:0,up:Object.fromEntries(Object.keys(Fs).map(s=>[s,0])),part:null}),Un=(s,t=1e12)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,ny=s=>{let t=Yl();t.day=Un(s.day,Ae),t.cover=Un(s.cover,1),t.fail=Un(s.fail,3);for(let i of["money","best","daily","virtue"])t[i]=Un(s[i]);for(let[i,r]of[["stars",3],["keep",1],["dex",1]])t[i]=t[i].map((o,a)=>Un(s[i]?.[a],r));for(let i in t.up)t.up[i]=Un(s.up?.[i],3);let e=s.part;return e&&(Number.isInteger(e.k)&&e.k>=0&&e.k<=t.day&&e.k<Ae||e.k==="daily"&&e.d===Ei()&&t.day>=Ae)&&Array.isArray(e.c)&&Array.isArray(e.g)&&(t.part={k:e.k,d:Un(e.d),t:Un(e.t),e:Un(e.e),c:e.c.slice(0,4).map(i=>Un(i,99)),g:e.g.filter(i=>Number.isInteger(i)||typeof i=="string").slice(0,200)}),t},ql=!1,Kl=!1,qo=!1,Yo={data:Yl(),async load(){if(!Rn?.load)return!0;try{let s=await Rn.load();if(Kl)return s==null&&(ql=!0,this.write()),!1;ql=!0,s&&s.v===1&&(this.data=ny(s))}catch(s){console.warn("load",s)}return!0},write(){ql&&Promise.resolve(Rn.save(this.data)).catch(s=>console.warn("save",s))},reset(){let s=this.data.best;this.data=Yl(),this.data.best=s,this.write()},start(){this.submit(),zs?.score?.start(),qo=!0},add(s){qo&&zs?.score?.add(s,"haul")},submit(){qo&&zs?.score?.end(),qo=!1},stage(s){Tn?.reportStage?.(s)},shade(s){Ko.style.opacity=s?1:0}};async function iy(){let s=matchMedia("(pointer:coarse)").matches,t=new po({canvas:on,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Zc;let e=new Te(60,1,.08,420),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(Tn)try{i=Tn.fitRenderer(t,e),Tn.registerSurface(on,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(E){console.warn(E),i=null}i||(n(),addEventListener("resize",n));let r=Yo.load(),o=await ed(t,s),a=new Vo({W:o,renderer:t,camera:e,ui:xn,audio:ey,store:Yo});a.touch=s;let c=await Promise.race([r.then(()=>!0),new Promise(E=>setTimeout(E,4e3,!1))]),l=()=>{let E=Yo.data;a.stage(E.part?E.part.k:E.day<Ae?E.day:"daily")};l(),zs?.bind?.(on);let d=()=>{t.toneMappingExposure=zs?.value?.("light","exposure",.8)??.8};d(),zs?.onValue?.(d);let h=new Map,u=a.in,p=!1;Object.defineProperties(u,{x:{get:()=>xn.inp.x,set:E=>{xn.inp.x=E}},y:{get:()=>xn.inp.y,set:E=>{xn.inp.y=E}}});let g=()=>{try{on.requestPointerLock?.()?.catch?.(()=>{})}catch{}},x=()=>document.pointerLockElement===on;on.addEventListener("pointerdown",E=>{if(!(a.state!=="play"||a.paused)){if(on.focus({preventScroll:!0}),E.pointerType==="mouse"){if(a.touch=!1,x()){E.button===0&&(u.act=!0,a.act());return}p!==!1&&g(),p=!0}else a.touch=!0;h.set(E.pointerId,{x:E.clientX,y:E.clientY});try{on.setPointerCapture(E.pointerId)}catch{}E.preventDefault()}}),on.addEventListener("pointermove",E=>{if(x()){a.look(E.movementX,E.movementY);return}let q=h.get(E.pointerId);if(!q)return;let v=E.pointerType==="mouse"?1:1.35;a.look((E.clientX-q.x)*v,(E.clientY-q.y)*v),q.x=E.clientX,q.y=E.clientY});for(let E of["pointerup","pointercancel","lostpointercapture"])on.addEventListener(E,q=>{h.delete(q.pointerId),q.pointerType==="mouse"&&(u.act=!1)});xn.ondive=E=>{u.dive=E},xn.ontake=E=>{u.act=E,E&&a.act()},xn.onchoose=E=>a.choose(E),xn.onpause=()=>a.pause(),xn.onend=()=>{a.met&&a.mode==="float"&&a.finish()};for(let E of["pointerdown","pointermove"])addEventListener(E,q=>{q.pointerType==="touch"&&(a.touch=!0)},!0);addEventListener("keydown",E=>{!E.repeat&&!E.metaKey&&!E.ctrlKey?(/^Key[WASD]|^Shift/.test(E.code)&&(a.touch=!1),a.press(E.code,!0)&&E.preventDefault()):E.repeat&&(E.code.startsWith("Arrow")||E.code==="Space")&&E.preventDefault()}),addEventListener("keyup",E=>a.press(E.code,!1)),addEventListener("blur",()=>{a.drop(),h.clear()}),document.addEventListener("contextmenu",E=>E.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&a.pause()}),a.title();let f=a.begin.bind(a);a.begin=(...E)=>(Kl=!0,f(...E)),c||r.then(E=>{!E||Kl||a.state!=="title"||(l(),a.title())});let m=[];a.update(.02),o.scene.traverse(E=>{E.visible||(m.push(E),E.visible=!0)}),Tn&&Tn.warm(t,o.scene,e),t.render(o.scene,e);for(let E of m)E.visible=!1;a.render(),Ko.style.opacity=0,Tn?.reportPlayable();let y=1,_=!1,b=!1;Tn?.onLifecycle?.(({active:E})=>{b=!E}),on.addEventListener("webglcontextlost",E=>{E.preventDefault(),_=!0}),on.addEventListener("webglcontextrestored",()=>{_=!1});let P=E=>{if(!_&&!b)for(let q=0;q<y;q++)R.bot?.(a,E),a.update(Math.min(E>0?E:0,.05))},A=()=>{_||a.render()},R={game:a,W:o,renderer:t,camera:e,store:Yo,bot:null,set speed(E){y=E}};if(Tn)Tn.createLoop({adaptiveRender:!0,update:P,render:A});else{let E=performance.now(),q=v=>{P((v-E)/1e3),E=v,A(),requestAnimationFrame(q)};requestAnimationFrame(q)}globalThis.__show?.(R),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=R)}iy().catch(s=>{console.error(s),xn.loading(X.failed),Ko.style.opacity=0,Tn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var hd=document.getElementById("ui"),sy=document.getElementById("boot"),ld=()=>hd.querySelector('[data-id="start"]')?(sy?.remove(),setTimeout(ah,300),!0):!1;if(!ld()){let s=new MutationObserver(()=>{ld()&&s.disconnect()});s.observe(hd,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
