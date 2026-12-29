/* Dinosaur Fossil Dig, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: dinosaur-fossil-dig/three-LICENSE.txt */
(()=>{var _h="dinosaur-fossil-dig/",gh="dinosaur-fossil-dig-save",vh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),sa={},Zf=s=>{let t=globalThis.DFD_ASSETS?.[s];return t?(sa[s]||(sa[s]=URL.createObjectURL(new Blob([vh(t)],{type:"model/gltf-binary"})),globalThis.DFD_ASSETS[s]="-"),sa[s]):null},yh="dinosaur-fossil-dig-mute",Mh=s=>{try{return localStorage.getItem(s)}catch{return null}},bh=(s,t)=>{try{return localStorage.setItem(s,t),!0}catch{return!1}},Je=null,Wi=null,wi=Mh(yh)==="1",xh=!1,oa={},si=new Map;function aa(){if(!Je){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;Je=new s,Wi=Je.createGain(),Wi.gain.value=wi?0:1,Wi.connect(Je.destination)}if(Je.state!=="running"&&!document.hidden&&Je.resume().catch(()=>{}),globalThis.DFD_SOUNDS)for(let s in DFD_SOUNDS){let t=DFD_SOUNDS[s];t&&(DFD_SOUNDS[s]=null,Je.decodeAudioData(vh(t).buffer,e=>{oa[s]=e;let n=si.get(s);n&&!n.src&&wh(s,n)},()=>{}))}return Je}function wh(s,t){let e=Je.createBufferSource(),n=Je.createGain();e.buffer=oa[s],e.loop=t.loop,n.gain.value=t.volume,e.connect(n),n.connect(Wi),e.start(),t.src=e,t.loop||(e.onended=()=>{si.get(s)===t&&si.delete(s)})}var Sh={play(s,{volume:t=1,loop:e=!1}={}){if(!aa())return;e&&Sh.stop(s);let n={volume:t,loop:e,src:null};(e||!si.get(s)?.loop)&&si.set(s,n),oa[s]?wh(s,n):e||si.delete(s)},stop(s){let t=si.get(s);if(t){si.delete(s);try{t.src?.stop()}catch{}}}},wr={},jf=s=>globalThis.DFD_ASSETS?.[s]?Promise.resolve():wr[s]||(wr[s]=new Promise((t,e)=>{let n=document.createElement("script");n.src=_h+s+".js",n.onload=()=>t(),n.onerror=()=>{delete wr[s],n.remove(),e(new Error("load "+s))},document.head.append(n)}));globalThis.pogl={asset:Zf,need:jf,audio:Sh,load:async()=>JSON.parse(Mh(gh)||"null"),save:async s=>{bh(gh,JSON.stringify(s))}};var ra=document.getElementById("mute"),Ah=()=>{ra.textContent=wi?"Sound off":"Sound on",ra.setAttribute("aria-pressed",String(!wi))};ra.onclick=()=>{wi=!wi,bh(yh,wi?"1":"0"),Wi&&(Wi.gain.value=wi?0:1),Ah()};Ah();document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend():Je.resume()).catch(()=>{})});for(let s of["pointerup","keydown"])addEventListener(s,()=>aa(),!0);function Eh(){if(xh)return;xh=!0;let s=document.createElement("script");s.src=_h+"sounds.js",s.onload=()=>{Je&&aa()},document.head.append(s)}function Th(s=1,t=Math.random){let r=.0549618320610687,o={t:0,job:null},a={tick:0,tx:0,ty:0,tool:"pick",wait:0},l=u=>[u%132*r-3.6,(u/132|0)*r-3.6];function c(u,d){let p=u.g,x=u.G;if(u.out||x.lifting)return;let m=u.storm.t<1e8&&(u.storm.warn||u.storm.on)||u.tide.t<1e8&&(u.tide.warn||u.tide.on>0);if(u.needCover()&&(m!==u.coverOn?(a.wait+=d,a.wait>.5&&(u.toggle(),a.wait=0)):a.wait=0),u.coverOn){u.down=!1;return}if(a.tick-=d,a.tick<=0){a.tick=.28;let _=u.tools(),w=u.has("plaster"),O=-1,B=1e9,z="pick",J=u.q.x,G=u.q.y;for(let et=0;et<900;et++){let W=t()*132*132|0,rt=p.id[W],ot="";if(w&&p.D[W]<=3&&p.PL[W]<.6){let X=u.near(W);X>=0&&u.bones[X].found&&!u.bones[X].done&&!u.bones[X].small&&(ot="plast")}if(!ot){if(rt===255||p.shown[W])continue;let X=u.bones[rt];if(X.found||X.small&&(s<.7||u.t<14)||X.next&&!u.bones[rt-1]?.found)continue;let F=p.layer(W);if(ot=F>=3?_.includes("air")&&t()<.3?"air":"brush":F===0&&p.H[W]-p.B[W]<.1?"brush":"pick",ot==="pick"&&_.includes("chisel")){let Y=0;for(let Z of[4,-4,4*132,-4*132,8,-8])p.layer(W+Z)>=3&&Y++;Y>=2&&(ot="chisel")}}let[_t,Ht]=l(W);if(Math.abs(_t)>3.6-.2||Math.abs(Ht)>3.6-.2)continue;let Jt=Math.hypot(_t-J,Ht-G)+(ot===a.tool?0:1.3)+(ot==="plast"?-2:0)-(s>1&&rt!==255&&u.bones[rt].small?4:0);Jt<B&&(B=Jt,O=W,z=ot)}O>=0&&([a.tx,a.ty]=l(O),(z!==a.tool||u.tool!==z)&&(a.tool=z,u.down=!1,u.sel(z),a.wait2=.25))}if(a.wait2>0){a.wait2-=d;return}let g=a.tool==="brush"||a.tool==="plast"||a.tool==="air"?.3:0,y=a.tx+Math.sin(o.t*9)*g,v=a.ty+Math.cos(o.t*7)*g*.6,M=y-u.q.x,R=v-u.q.y,A=Math.hypot(M,R),E=Math.min(A,d*7);A>1e-4&&(u.q.x+=M/A*E,u.q.y+=R/A*E);let C=p.cell(u.p.x,u.p.y),L=p.layer(C)<3||s<.7&&t()<.02;u.down=a.tool==="pick"?L&&Math.hypot(u.p.x-a.tx,u.p.y-a.ty)<.4:a.tool==="chisel"?!p.shown[C]:!0}function h(u,d){if(u.st!=="hang")return;let x=2.5-u.tx;u.tx+=Math.sign(x)*Math.min(Math.abs(x),d*(s>.7?2:3)),u.held=!0,Math.abs(u.x-2.5)<.12&&(Math.abs(u.th)<.07&&Math.abs(u.w)<.12||s<.7)&&(u.held=!1,u.drop())}function f(u,d){if(u.st8!=="hang"||u.out||(a.pw=(a.pw||0)+d,a.pw<.7))return;let p=u.top.x-u.goal.x,x=u.top.y-u.goal.y,m=Math.hypot(p,x),g=Math.max(2,u.half*2.2)*d,y=Math.min(m,g);m>1e-4&&(u.goal.x+=p/m*y,u.goal.y+=x/m*y),m<.02&&(Math.abs(u.th)<.05&&Math.abs(u.om)<.1||s<.7)&&(u.try(),a.pw=0)}return(u,d)=>{o.t+=d;let p=u.cur;u.state!=="play"||u.paused||!p||(p.name==="dig"?c(p,d):p.name==="crane"?h(p,d):f(p,d))}}var Sr=new URLSearchParams(location.search);if(Sr.has("show")){let s=+(Sr.get("job")||0),t=+(Sr.get("from")||14),e=+(Sr.get("near")||.6);pogl.load=async()=>({v:1,job:s,money:0,stars:Array(s).fill(3),up:{}}),pogl.save=async()=>{},pogl.audio.play=pogl.audio.stop=()=>{};for(let r of["pointerdown","pointerup","pointermove","click","keydown","keyup"])addEventListener(r,o=>{o.isTrusted&&(o.stopImmediatePropagation(),o.preventDefault())},!0);document.head.append(Object.assign(document.createElement("style"),{textContent:"#ui,#mute{visibility:hidden!important}"}));let n=document.getElementById("ui"),i=0;globalThis.__show=r=>{let o=r.game,a=o.solve;o.solve=function(){a.call(this);let f=this.cur?.bones?.[0];if(this.state!=="play"||!f)return;let u=this.goPos.clone().sub(this.goAt);this.ground.root.localToWorld(this.goAt.set(f.x+.3,f.y-.15,0)),this.goPos.copy(this.goAt).addScaledVector(u,e)};let l=7,c=()=>(l=l*16807%2147483647)/2147483647,h=async()=>{i=1,n.querySelector('[data-id="start"]').click();for(let d=0;d<100&&!n.querySelector('[data-id="begin"]')&&o.state!=="play";d++)await new Promise(p=>setTimeout(p,50));n.querySelector('[data-id="begin"]')?.click();let f=Th(1.2,c),u=0;r.bot=(d,p)=>{d.state==="play"&&(u+=p,f(d,p),r.speed=u<t?10:1),d.state==="result"&&(r.speed=1,d.title(),i=0,r.bot=null)}};setInterval(()=>{!i&&o.state==="title"&&h()},200)}}var tc="169";var Jf=0,Rh=1,$f=2;var Wu=0,Xu=1,ec=2,kn=3,Cn=0,Ge=1,_n=2,di=0,ls=1,so=2,Ch=3,Ph=4,Qf=5,Ii=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,Ha=204,Va=205,ld=206,cd=207,hd=208,ud=209,fd=210,dd=211,pd=212,md=213,gd=214,Ga=0,Wa=1,Xa=2,fs=3,qa=4,Ya=5,Ka=6,Za=7,qu=0,xd=1,_d=2,pi=0,vd=1,yd=2,Md=3,nc=4,bd=5,wd=6,Sd=7,Ih="attached",Ad="detached",Yu=300,ds=301,ps=302,ja=303,Ja=304,No=306,Gn=1e3,Hn=1001,Qs=1002,Ve=1003,ic=1004;var os=1005;var He=1006,Zs=1007;var hn=1008;var Wn=1009,Ku=1010,Zu=1011,tr=1012,sc=1013,Ni=1014,yn=1015,fr=1016,rc=1017,oc=1018,ms=1020,ju=35902,Ju=1021,$u=1022,un=1023,Qu=1024,tf=1025,cs=1026,gs=1027,ac=1028,lc=1029,ef=1030,cc=1031;var hc=1033,$r=33776,Qr=33777,to=33778,eo=33779,$a=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,no=36492,vl=36494,yl=36495,nf=36283,Ml=36284,bl=36285,wl=36286;var xs=2300,_s=2301,la=2302,Lh=2400,Dh=2401,Nh=2402,Ed=2500;var sf=0,Uo=1,dr=2,Td=3200,Rd=3201;var rf=0,Cd=1,ui="",ke="srgb",Le="srgb-linear",uc="display-p3",Oo="display-p3-linear",ro="linear",me="srgb",oo="rec709",ao="p3";var Xi=7680;var Uh=519,Pd=512,Id=513,Ld=514,of=515,Dd=516,Nd=517,Ud=518,Od=519,Sl=35044,af=35048;var Oh="300 es",Vn=2e3,lo=2001,mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,js=Math.PI/180,vs=180/Math.PI;function Mn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ze(s,t,e){return Math.max(t,Math.min(e,s))}function fc(s,t){return(s%t+t)%t}function Fd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Bd(s,t,e){return s!==t?(e-s)/(t-s):0}function Js(s,t,e){return(1-e)*s+e*t}function kd(s,t,e,n){return Js(s,t,1-Math.exp(-e*n))}function zd(s,t=1){return t-Math.abs(fc(s,t*2)-t)}function Hd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Vd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Gd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Wd(s,t){return s+Math.random()*(t-s)}function Xd(s){return s*(.5-Math.random())}function qd(s){s!==void 0&&(Fh=s);let t=Fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yd(s){return s*js}function Kd(s){return s*vs}function Zd(s){return(s&s-1)===0&&s!==0}function jd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $d(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*f,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function he(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var lf={DEG2RAD:js,RAD2DEG:vs,generateUUID:Mn,clamp:ze,euclideanModulo:fc,mapLinear:Fd,inverseLerp:Bd,lerp:Js,damp:kd,pingpong:zd,smoothstep:Hd,smootherstep:Vd,randInt:Gd,randFloat:Wd,randFloatSpread:Xd,seededRandom:qd,degToRad:Yd,radToDeg:Kd,isPowerOfTwo:Zd,ceilPowerOfTwo:jd,floorPowerOfTwo:Jd,setQuaternionFromProperEuler:$d,normalize:he,denormalize:vn},qt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],v=i[4],M=i[7],R=i[2],A=i[5],E=i[8];return r[0]=o*x+a*y+l*R,r[3]=o*m+a*v+l*A,r[6]=o*g+a*M+l*E,r[1]=c*x+h*y+f*R,r[4]=c*m+h*v+f*A,r[7]=c*g+h*M+f*E,r[2]=u*x+d*y+p*R,r[5]=u*m+d*v+p*A,r[8]=u*g+d*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ca=new zt;function cf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qd(){let s=er("canvas");return s.style.display="block",s}var Bh={};function io(s){s in Bh||(Bh[s]=!0,console.warn(s))}function tp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ep(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function np(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var kh=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zh=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ks={[Le]:{transfer:ro,primaries:oo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[ke]:{transfer:me,primaries:oo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Oo]:{transfer:ro,primaries:ao,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(zh),fromReference:s=>s.applyMatrix3(kh)},[uc]:{transfer:me,primaries:ao,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(zh),fromReference:s=>s.applyMatrix3(kh).convertLinearToSRGB()}},ip=new Set([Le,Oo]),ee={enabled:!0,_workingColorSpace:Le,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!ip.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=ks[t].toReference,i=ks[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ks[s].primaries},getTransfer:function(s){return s===ui?ro:ks[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(ks[t].luminanceCoefficients)}};function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ha(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qi,Al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=er("canvas")),qi.width=t.width,qi.height=t.height;let n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ua(i[o].image)):r.push(ua(i[o]))}else r=ua(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ua(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Al.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rp=0,Ue=class s extends mi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Hn,i=Hn,r=He,o=hn,a=un,l=Wn,c=s.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Mn(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Qs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Qs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Yu;Ue.DEFAULT_ANISOTROPY=1;var jt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(d+1)/2,R=(g+1)/2,A=(h+u)/4,E=(f+x)/4,C=(p+m)/4;return v>M&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=E/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=C/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==p){let m=1-a,g=l*u+c*d+h*p+f*x,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let R=Math.sqrt(v),A=Math.atan2(R,g*y);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let M=a*y;if(l=l*m+u*M,c=c*m+d*M,h=h*m+p*M,f=f*m+x*M,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fa=new P,Hh=new Ie,We=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Er.subVectors(this.max,zs),Yi.subVectors(t.a,zs),Ki.subVectors(t.b,zs),Zi.subVectors(t.c,zs),ri.subVectors(Ki,Yi),oi.subVectors(Zi,Ki),Si.subVectors(Yi,Zi);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Si.z,Si.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!da(e,Yi,Ki,Zi,Er)||(e=[1,0,0,0,1,0,0,0,1],!da(e,Yi,Ki,Zi,Er))?!1:(Tr.crossVectors(ri,oi),e=[Tr.x,Tr.y,Tr.z],da(e,Yi,Ki,Zi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new P,new P,new P,new P,new P,new P,new P,new P],mn=new P,Ar=new We,Yi=new P,Ki=new P,Zi=new P,ri=new P,oi=new P,Si=new P,zs=new P,Er=new P,Tr=new P,Ai=new P;function da(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ai.fromArray(s,r);let a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var op=new We,Hs=new P,pa=new P,rn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(pa)),this.expandByPoint(Hs.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new P,ma=new P,Rr=new P,ai=new P,ga=new P,Cr=new P,xa=new P,Ui=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ma.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=ai.dot(this.direction),l=-ai.dot(Rr),c=ai.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ma).addScaledVector(Rr,u),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,i,r){ga.subVectors(e,t),Cr.subVectors(n,t),xa.crossVectors(ga,Cr);let o=this.direction.dot(xa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);let l=a*this.direction.dot(Cr.crossVectors(ai,Cr));if(l<0)return null;let c=a*this.direction.dot(ga.cross(ai));if(c<0||l+c>o)return null;let h=-a*ai.dot(xa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class s{constructor(t,e,n,i,r,o,a,l,c,h,f,u,d,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,u,d,p,x,m)}set(t,e,n,i,r,o,a,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,lp)}lookAt(t,e,n){let i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),li.crossVectors(n,nn),li.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),li.crossVectors(n,nn)),li.normalize(),Pr.crossVectors(nn,li),i[0]=li.x,i[4]=Pr.x,i[8]=nn.x,i[1]=li.y,i[5]=Pr.y,i[9]=nn.y,i[2]=li.z,i[6]=Pr.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],R=n[15],A=i[0],E=i[4],C=i[8],L=i[12],_=i[1],w=i[5],O=i[9],B=i[13],z=i[2],J=i[6],G=i[10],et=i[14],W=i[3],rt=i[7],ot=i[11],_t=i[15];return r[0]=o*A+a*_+l*z+c*W,r[4]=o*E+a*w+l*J+c*rt,r[8]=o*C+a*O+l*G+c*ot,r[12]=o*L+a*B+l*et+c*_t,r[1]=h*A+f*_+u*z+d*W,r[5]=h*E+f*w+u*J+d*rt,r[9]=h*C+f*O+u*G+d*ot,r[13]=h*L+f*B+u*et+d*_t,r[2]=p*A+x*_+m*z+g*W,r[6]=p*E+x*w+m*J+g*rt,r[10]=p*C+x*O+m*G+g*ot,r[14]=p*L+x*B+m*et+g*_t,r[3]=y*A+v*_+M*z+R*W,r[7]=y*E+v*w+M*J+R*rt,r[11]=y*C+v*O+M*G+R*ot,r[15]=y*L+v*B+M*et+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*f-i*c*f-r*a*u+n*c*u+i*a*d-n*l*d)+x*(+e*l*d-e*c*u+r*o*u-i*o*d+i*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+g*(-i*a*h-e*l*f+e*a*u+i*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=f*m*c-x*u*c+x*l*d-a*m*d-f*l*g+a*u*g,v=p*u*c-h*m*c-p*l*d+o*m*d+h*l*g-o*u*g,M=h*x*c-p*f*c+p*a*d-o*x*d-h*a*g+o*f*g,R=p*f*l-h*x*l-p*a*u+o*x*u+h*a*m-o*f*m,A=e*y+n*v+i*M+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=y*E,t[1]=(x*u*r-f*m*r-x*i*d+n*m*d+f*i*g-n*u*g)*E,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*g+n*l*g)*E,t[3]=(f*l*r-a*u*r-f*i*c+n*u*c+a*i*d-n*l*d)*E,t[4]=v*E,t[5]=(h*m*r-p*u*r+p*i*d-e*m*d-h*i*g+e*u*g)*E,t[6]=(p*l*r-o*m*r-p*i*c+e*m*c+o*i*g-e*l*g)*E,t[7]=(o*u*r-h*l*r+h*i*c-e*u*c-o*i*d+e*l*d)*E,t[8]=M*E,t[9]=(p*f*r-h*x*r-p*n*d+e*x*d+h*n*g-e*f*g)*E,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*g+e*a*g)*E,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*E,t[12]=R*E,t[13]=(h*x*i-p*f*i+p*n*u-e*x*u-h*n*m+e*f*m)*E,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*f*i-h*a*i+h*n*l-e*f*l-o*n*u+e*a*u)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,x=o*h,m=o*f,g=a*f,y=l*c,v=l*h,M=l*f,R=n.x,A=n.y,E=n.z;return i[0]=(1-(x+g))*R,i[1]=(d+M)*R,i[2]=(p-v)*R,i[3]=0,i[4]=(d-M)*A,i[5]=(1-(u+g))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(p+v)*E,i[9]=(m-y)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ji.set(i[0],i[1],i[2]).length(),o=ji.set(i[4],i[5],i[6]).length(),a=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);let c=1/r,h=1/o,f=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,e.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Vn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),d,p;if(a===Vn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===lo)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Vn){let l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(o-r),u=(e+t)*c,d=(n+i)*h,p,x;if(a===Vn)p=(o+r)*f,x=-2*f;else if(a===lo)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new P,gn=new Rt,ap=new P(0,0,0),lp=new P(1,1,1),li=new P,Pr=new P,nn=new P,Vh=new Rt,Gh=new Ie,Ke=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,Wh=new P,Ji=new Ie,Un=new Rt,Ir=new P,Vs=new P,hp=new P,up=new Ie,Xh=new P(1,0,0),qh=new P(0,1,0),Yh=new P(0,0,1),Kh={type:"added"},fp={type:"removed"},$i={type:"childadded",child:null},_a={type:"childremoved",child:null},_e=class s extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Ke,n=new Ie,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new zt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Vs,Ir,this.up):Un.lookAt(Ir,Vs,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(Un),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};_e.DEFAULT_UP=new P(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new P,On=new P,va=new P,Fn=new P,Qi=new P,ts=new P,Zh=new P,ya=new P,Ma=new P,ba=new P,wa=new jt,Sa=new jt,Aa=new jt,Li=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xn.subVectors(i,e),On.subVectors(n,e),va.subVectors(t,e);let o=xn.dot(xn),a=xn.dot(On),l=xn.dot(va),c=On.dot(On),h=On.dot(va),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return wa.setScalar(0),Sa.setScalar(0),Aa.setScalar(0),wa.fromBufferAttribute(t,e),Sa.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(wa,r.x),o.addScaledVector(Sa,r.y),o.addScaledVector(Aa,r.z),o}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),On.subVectors(t,e),xn.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),xn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Qi.subVectors(i,n),ts.subVectors(r,n),ya.subVectors(t,n);let l=Qi.dot(ya),c=ts.dot(ya);if(l<=0&&c<=0)return e.copy(n);Ma.subVectors(t,i);let h=Qi.dot(Ma),f=ts.dot(Ma);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Qi,o);ba.subVectors(t,r);let d=Qi.dot(ba),p=ts.dot(ba);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ts,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Zh.subVectors(r,i),a=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Zh,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Ea(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=fc(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ea(o,r,t+1/3),this.g=Ea(o,r,t),this.b=Ea(o,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ee.fromWorkingColorSpace(Be.copy(this),t),Math.round(ze(Be.r*255,0,255))*65536+Math.round(ze(Be.g*255,0,255))*256+Math.round(ze(Be.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,i=Be.g,r=Be.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=ke){ee.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,i=Be.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Lr);let n=Js(ci.h,Lr.h,e),i=Js(ci.s,Lr.s,e),r=Js(ci.l,Lr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new wt;wt.NAMES=hf;var dp=0,on=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=ls,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Va,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$e=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new P,Dr=new qt,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}};var uo=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=0,cn=new Rt,Ta=new _e,es=new P,sn=new We,Gs=new We,Pe=new P,xe=class s extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?fo:uo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ne(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new We);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(sn.min,Gs.min),sn.expandByPoint(Pe),Pe.addVectors(sn.max,Gs.max),sn.expandByPoint(Pe)):(sn.expandByPoint(Gs.min),sn.expandByPoint(Gs.max))}sn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(t,c),Pe.add(es)),i=Math.max(i,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,f=new P,u=new qt,d=new qt,p=new qt,x=new P,m=new P;function g(C,L,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let w=1/(d.x*p.y-p.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(w),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(w),a[C].add(x),a[L].add(x),a[_].add(x),l[C].add(m),l[L].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,L=y.length;C<L;++C){let _=y[C],w=_.start,O=_.count;for(let B=w,z=w+O;B<z;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new P,M=new P,R=new P,A=new P;function E(C){R.fromBufferAttribute(i,C),A.copy(R);let L=a[C];v.copy(L),v.sub(R.multiplyScalar(R.dot(L))).normalize(),M.crossVectors(A,L);let w=M.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,w)}for(let C=0,L=y.length;C<L;++C){let _=y[C],w=_.start,O=_.count;for(let B=w,z=w+O;B<z;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new re(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Rt,Ei=new Ui,Nr=new rn,Jh=new P,Ur=new P,Or=new P,Fr=new P,Ra=new P,Br=new P,$h=new P,kr=new P,Ot=class extends _e{constructor(t=new xe,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ra.fromBufferAttribute(f,t),o?Br.addScaledVector(Ra,h):Br.addScaledVector(Ra.sub(e),h))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Nr,Jh)===null||Ei.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,R=v;M<R;M+=3){let A=a.getX(M),E=a.getX(M+1),C=a.getX(M+2);i=zr(this,g,t,n,c,h,f,A,E,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);i=zr(this,o,t,n,c,h,f,y,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,R=v;M<R;M+=3){let A=M,E=M+1,C=M+2;i=zr(this,g,t,n,c,h,f,A,E,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,M=m+2;i=zr(this,o,t,n,c,h,f,y,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function mp(s,t,e,n,i,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Cn,a),l===null)return null;kr.copy(a),kr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:s}}function zr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ur),s.getVertexPosition(l,Or),s.getVertexPosition(c,Fr);let h=mp(s,t,e,n,Ur,Or,Fr,$h);if(h){let f=new P;Li.getBarycoord($h,Ur,Or,Fr,f),i&&(h.uv=Li.getInterpolatedAttribute(i,a,l,c,f,new qt)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,f,new qt)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Li.getNormal(Ur,Or,Fr,u.normal),h.face=u,h.barycoord=f}return h}var Oi=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function p(x,m,g,y,v,M,R,A,E,C,L){let _=M/E,w=R/C,O=M/2,B=R/2,z=A/2,J=E+1,G=C+1,et=0,W=0,rt=new P;for(let ot=0;ot<G;ot++){let _t=ot*w-B;for(let Ht=0;Ht<J;Ht++){let Jt=Ht*_-O;rt[x]=Jt*y,rt[m]=_t*v,rt[g]=z,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[g]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),f.push(Ht/E),f.push(1-ot/C),et+=1}}for(let ot=0;ot<C;ot++)for(let _t=0;_t<E;_t++){let Ht=u+_t+J*ot,Jt=u+_t+J*(ot+1),X=u+(_t+1)+J*(ot+1),F=u+(_t+1)+J*ot;l.push(Ht,Jt,F),l.push(Jt,X,F),W+=6}a.addGroup(d,W,L),d+=W,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){let t={};for(let e=0;e<s.length;e++){let n=ys(s[e]);for(let i in n)t[i]=n[i]}return t}function gp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function uf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var xp={clone:ys,merge:Ye},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},po=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new P,Qh=new qt,tu=new qt,Ae=class extends po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,Rl=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ae(ns,is,t,e);i.layers=this.layers,this.add(i);let r=new Ae(ns,is,t,e);r.layers=this.layers,this.add(r);let o=new Ae(ns,is,t,e);o.layers=this.layers,this.add(o);let a=new Ae(ns,is,t,e);a.layers=this.layers,this.add(a);let l=new Ae(ns,is,t,e);l.layers=this.layers,this.add(l);let c=new Ae(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mo=class extends Ue{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cl=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oi(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:di});r.uniforms.tEquirect.value=e;let o=new Ot(i,r),a=e.minFilter;return e.minFilter===hn&&(e.minFilter=He),new Rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ca=new P,yp=new P,Mp=new zt,zn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ca.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ca),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mp.getNormalMatrix(t),i=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new rn,Hr=new P,ir=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],u=i[7],d=i[8],p=i[9],x=i[10],m=i[11],g=i[12],y=i[13],v=i[14],M=i[15];if(n[0].setComponents(l-r,u-c,m-d,M-g).normalize(),n[1].setComponents(l+r,u+c,m+d,M+g).normalize(),n[2].setComponents(l+o,u+h,m+p,M+y).normalize(),n[3].setComponents(l-o,u-h,m-p,M-y).normalize(),n[4].setComponents(l-a,u-f,m-x,M-v).normalize(),e===Vn)n[5].setComponents(l+a,u+f,m+x,M+v).normalize();else if(e===lo)n[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ff(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var qn=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let v=0;v<c;v++){let M=v*f-r;p.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),R=y+1+c*(g+1),A=y+1+c*g;d.push(v,M,A),d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`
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
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:wp,alphahash_pars_fragment:Sp,alphamap_fragment:Ap,alphamap_pars_fragment:Ep,alphatest_fragment:Tp,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Op,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Hp,color_fragment:Vp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Zp,displacementmap_vertex:jp,emissivemap_fragment:Jp,emissivemap_pars_fragment:$p,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Sm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Om,morphnormal_vertex:Fm,morphtarget_pars_vertex:Bm,morphtarget_vertex:km,normal_fragment_begin:zm,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Zm,opaque_fragment:jm,packing:Jm,premultiplied_alpha_fragment:$m,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:bg,background_frag:wg,backgroundCube_vert:Sg,backgroundCube_frag:Ag,cube_vert:Eg,cube_frag:Tg,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Og,meshbasic_frag:Fg,meshlambert_vert:Bg,meshlambert_frag:kg,meshmatcap_vert:zg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Kg,meshtoon_frag:Zg,points_vert:jg,points_frag:Jg,shadow_vert:$g,shadow_frag:Qg,sprite_vert:t0,sprite_frag:e0},at={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Rn={basic:{uniforms:Ye([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ye([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new wt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ye([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ye([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ye([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new wt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ye([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ye([at.points,at.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ye([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ye([at.common,at.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ye([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ye([at.sprite,at.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ye([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ye([at.lights,at.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Rn.physical={uniforms:Ye([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Vr={r:0,b:0,g:0},Ri=new Ke,n0=new Rt;function i0(s,t,e,n,i,r,o){let a=new wt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=p(y);M===null?g(a,l):M&&M.isColor&&(g(M,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let M=p(v);M&&(M.isCubeTexture||M.mapping===No)?(h===void 0&&(h=new Ot(new Oi(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:ys(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(Ri)),h.material.toneMapped=ee.getTransfer(M.colorSpace)!==me,(f!==M||u!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ot(new qn(2,2),new Ee({name:"BackgroundMaterial",uniforms:ys(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,v){y.getRGB(Vr,uf(s)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:x,addToRenderList:m}}function s0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(_,w,O,B,z){let J=!1,G=f(B,O,w);r!==G&&(r=G,c(r.object)),J=d(_,B,O,z),J&&p(_,B,O,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(_,w,O,B),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function f(_,w,O){let B=O.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let J=z[w.id];J===void 0&&(J={},z[w.id]=J);let G=J[B];return G===void 0&&(G=u(l()),J[B]=G),G}function u(_){let w=[],O=[],B=[];for(let z=0;z<e;z++)w[z]=0,O[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:O,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,w,O,B){let z=r.attributes,J=w.attributes,G=0,et=O.getAttributes();for(let W in et)if(et[W].location>=0){let ot=z[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function p(_,w,O,B){let z={},J=w.attributes,G=0,et=O.getAttributes();for(let W in et)if(et[W].location>=0){let ot=J[W];ot===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));let _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),z[W]=_t,G++}r.attributes=z,r.attributesNum=G,r.index=B}function x(){let _=r.newAttributes;for(let w=0,O=_.length;w<O;w++)_[w]=0}function m(_){g(_,0)}function g(_,w){let O=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;O[_]=1,B[_]===0&&(s.enableVertexAttribArray(_),B[_]=1),z[_]!==w&&(s.vertexAttribDivisor(_,w),z[_]=w)}function y(){let _=r.newAttributes,w=r.enabledAttributes;for(let O=0,B=w.length;O<B;O++)w[O]!==_[O]&&(s.disableVertexAttribArray(O),w[O]=0)}function v(_,w,O,B,z,J,G){G===!0?s.vertexAttribIPointer(_,w,O,z,J):s.vertexAttribPointer(_,w,O,B,z,J)}function M(_,w,O,B){x();let z=B.attributes,J=O.getAttributes(),G=w.defaultAttributeValues;for(let et in J){let W=J[et];if(W.location>=0){let rt=z[et];if(rt===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),rt!==void 0){let ot=rt.normalized,_t=rt.itemSize,Ht=t.get(rt);if(Ht===void 0)continue;let Jt=Ht.buffer,X=Ht.type,F=Ht.bytesPerElement,Y=X===s.INT||X===s.UNSIGNED_INT||rt.gpuType===sc;if(rt.isInterleavedBufferAttribute){let Z=rt.data,lt=Z.stride,ut=rt.offset;if(Z.isInstancedInterleavedBuffer){for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt,Z.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Pt=0;Pt<W.locationSize;Pt++)v(W.location+Pt,_t/W.locationSize,X,ot,lt*F,(ut+_t/W.locationSize*Pt)*F,Y)}else{if(rt.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)g(W.location+Z,rt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Z=0;Z<W.locationSize;Z++)m(W.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Z=0;Z<W.locationSize;Z++)v(W.location+Z,_t/W.locationSize,X,ot,_t*F,_t/W.locationSize*Z*F,Y)}}else if(G!==void 0){let ot=G[et];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(W.location,ot);break;case 3:s.vertexAttrib3fv(W.location,ot);break;case 4:s.vertexAttrib4fv(W.location,ot);break;default:s.vertexAttrib1fv(W.location,ot)}}}}y()}function R(){C();for(let _ in n){let w=n[_];for(let O in w){let B=w[O];for(let z in B)h(B[z].object),delete B[z];delete w[O]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let O in w){let B=w[O];for(let z in B)h(B[z].object),delete B[z];delete w[O]}delete n[_.id]}function E(_){for(let w in n){let O=n[w];if(O[_.id]===void 0)continue;let B=O[_.id];for(let z in B)h(B[z].object),delete B[z];delete O[_.id]}}function C(){L(),o=!0,r!==i&&(r=i,c(r.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function r0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];for(let x=0;x<u.length;x++)e.update(p,n,u[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function o0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==un&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Wn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==yn&&!C)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:R,maxSamples:A}}function a0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new zn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=h(p,u,v,d);for(let R=0;R!==v;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function l0(s){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=ds:a===Ja&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===Ja)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Cl(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ms=class extends po{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},as=4,eu=[.125,.215,.35,.446,.526,.582],Di=20,Pa=new Ms,nu=new wt,Ia=null,La=0,Da=0,Na=!1,Pi=(1+Math.sqrt(5))/2,ss=1/Pi,iu=[new P(-Pi,ss,0),new P(Pi,ss,0),new P(-ss,0,Pi),new P(ss,0,Pi),new P(0,Pi,-ss),new P(0,Pi,ss),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ia=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,La,Da),this._renderer.xr.enabled=Na,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:fr,format:un,colorSpace:Le,depthBuffer:!1},i=su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(r)),this._blurMaterial=h0(r,t,e)}return i}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,i){let a=new Ae(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(nu),h.toneMapping=pi,h.autoClear=!1;let d=new $e({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),p=new Ot(new Oi,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(nu),x=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let v=this._cubeSize;Gr(i,y*v,g>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ds||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=iu[(i-r-1)%iu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ot(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Di-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let g=[],y=0;for(let E=0;E<Di;++E){let C=E/x,L=Math.exp(-C*C/2);g.push(L),E===0?y+=L:E<m&&(y+=2*L)}for(let E=0;E<g.length;E++)g[E]=g[E]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let M=this._sizeLods[i],R=3*M*(i>v-as?i-v+as:0),A=4*(this._cubeSize-M);Gr(e,R,A,3*M,2*M),l.setRenderTarget(e),l.render(f,Pa)}};function c0(s){let t=[],e=[],n=[],i=s,r=s-as+1+eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-as?l=eu[o-s+as-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*d),v=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,C=A>2?0:-1,L=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(L,x*p*A),v.set(u,m*p*A);let _=[A,A,A,A,A,A];M.set(_,g*p*A)}let R=new xe;R.setAttribute("position",new re(y,x)),R.setAttribute("uv",new re(v,m)),R.setAttribute("faceIndex",new re(M,g)),t.push(R),i>as&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function su(s,t,e){let n=new Xn(s,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function h0(s,t,e){let n=new Float32Array(Di),i=new P(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ru(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ou(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function u0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ja||l===Ja,h=l===ds||l===ps;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new bs(s)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new bs(s)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function d0(s,t,e,n){let i={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete i[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,M=y.length;v<M;v+=3){let R=y[v+0],A=y[v+1],E=y[v+2];u.push(R,A,A,E,E,R)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let R=v+0,A=v+1,E=v+2;u.push(R,A,A,E,E,R)}}else return;let m=new(cf(u)?fo:uo)(u,1);m.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function p0(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function f(u,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y];for(let y=0;y<x.length;y++)e.update(g,n,x[y])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function m0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function g0(s,t,e){let n=new WeakMap,i=new jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*f),E=new ho(A,M,R,f);E.type=yn,E.needsUpdate=!0;let C=v*4;for(let _=0;_<f;_++){let w=m[_],O=g[_],B=y[_],z=M*R*4*_;for(let J=0;J<w.count;J++){let G=J*C;d===!0&&(i.fromBufferAttribute(w,J),A[z+G+0]=i.x,A[z+G+1]=i.y,A[z+G+2]=i.z,A[z+G+3]=0),p===!0&&(i.fromBufferAttribute(O,J),A[z+G+4]=i.x,A[z+G+5]=i.y,A[z+G+6]=i.z,A[z+G+7]=0),x===!0&&(i.fromBufferAttribute(B,J),A[z+G+8]=i.x,A[z+G+9]=i.y,A[z+G+10]=i.z,A[z+G+11]=B.itemSize===4?i.w:1)}}u={count:f,texture:E,size:new qt(M,R)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function x0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var go=class extends Ue{constructor(t,e,n,i,r,o,a,l,c,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ni),n===void 0&&h===gs&&(n=ms),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},df=new Ue,au=new go(1,1),pf=new ho,mf=new Tl,gf=new mo,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function Cs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=lu[i];if(r===void 0&&(r=new Float32Array(i),lu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fo(s,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function _0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function b0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;fu.set(n),s.uniformMatrix2fv(this.addr,!1,fu),Re(e,n)}}function w0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;uu.set(n),s.uniformMatrix3fv(this.addr,!1,uu),Re(e,n)}}function S0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;hu.set(n),s.uniformMatrix4fv(this.addr,!1,hu),Re(e,n)}}function A0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function E0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function T0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function R0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function C0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function P0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function I0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function L0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function D0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(au.compareFunction=of,r=au):r=df,e.setTexture2D(t||r,i)}function N0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mf,i)}function U0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gf,i)}function O0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pf,i)}function F0(s){switch(s){case 5126:return _0;case 35664:return v0;case 35665:return y0;case 35666:return M0;case 35674:return b0;case 35675:return w0;case 35676:return S0;case 5124:case 35670:return A0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return I0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return O0}}function B0(s,t){s.uniform1fv(this.addr,t)}function k0(s,t){let e=Cs(t,this.size,2);s.uniform2fv(this.addr,e)}function z0(s,t){let e=Cs(t,this.size,3);s.uniform3fv(this.addr,e)}function H0(s,t){let e=Cs(t,this.size,4);s.uniform4fv(this.addr,e)}function V0(s,t){let e=Cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function G0(s,t){let e=Cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function W0(s,t){let e=Cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function X0(s,t){s.uniform1iv(this.addr,t)}function q0(s,t){s.uniform2iv(this.addr,t)}function Y0(s,t){s.uniform3iv(this.addr,t)}function K0(s,t){s.uniform4iv(this.addr,t)}function Z0(s,t){s.uniform1uiv(this.addr,t)}function j0(s,t){s.uniform2uiv(this.addr,t)}function J0(s,t){s.uniform3uiv(this.addr,t)}function $0(s,t){s.uniform4uiv(this.addr,t)}function Q0(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||df,r[o])}function tx(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||mf,r[o])}function ex(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||gf,r[o])}function nx(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||pf,r[o])}function ix(s){switch(s){case 5126:return B0;case 35664:return k0;case 35665:return z0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return j0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}var Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}},Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}},Ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function du(s,t){s.seq.push(t),s.map[t.id]=t}function sx(s,t,e){let n=s.name,i=n.length;for(Ua.lastIndex=0;;){let r=Ua.exec(n),o=Ua.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){du(e,c===void 0?new Pl(a,s,t):new Il(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Ll(a),du(e,f)),e=f}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);sx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function pu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rx=37297,ox=0;function ax(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function lx(s){let t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(s),n;switch(t===e?n="":t===ao&&e===oo?n="LinearDisplayP3ToLinearSRGB":t===oo&&e===ao&&(n="LinearSRGBToLinearDisplayP3"),s){case Le:case Oo:return[n,"LinearTransferOETF"];case ke:case uc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function mu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ax(s.getShaderSource(t),o)}else return i}function cx(s,t){let e=lx(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function hx(s,t){let e;switch(t){case vd:e="Linear";break;case yd:e="Reinhard";break;case Md:e="Cineon";break;case nc:e="ACESFilmic";break;case wd:e="AgX";break;case Sd:e="Neutral";break;case bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wr=new P;function ux(){ee.getLuminanceCoefficients(Wr);let s=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function dx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ks(s){return s!==""}function gu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(s){return s.replace(mx,xx)}var gx=new Map;function xx(s,t){let e=kt[t];if(e===void 0){let n=gx.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dl(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(s){return s.replace(_x,vx)}function vx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function yx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function wx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case xd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function Sx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ax(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yx(e),c=Mx(e),h=bx(e),f=wx(e),u=Sx(e),d=fx(e),p=dx(r),x=i.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ks).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ks).join(`
`),g.length>0&&(g+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),g=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?kt.tonemapping_pars_fragment:"",e.toneMapping!==pi?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Dl(o),o=gu(o,e),o=xu(o,e),a=Dl(a),a=gu(a,e),a=xu(a,e),o=_u(o),a=_u(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+m+o,M=y+g+a,R=pu(i,i.VERTEX_SHADER,v),A=pu(i,i.FRAGMENT_SHADER,M);i.attachShader(x,R),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(w){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(x).trim(),B=i.getShaderInfoLog(R).trim(),z=i.getShaderInfoLog(A).trim(),J=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,A);else{let et=mu(i,R,"vertex"),W=mu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+et+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||z==="")&&(G=!1);G&&(w.diagnostics={runnable:J,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:g}})}i.deleteShader(R),i.deleteShader(A),C=new us(i,x),L=px(i,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let L;this.getAttributes=function(){return L===void 0&&E(this),L};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,rx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var Ex=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ul(t),e.set(t,n)),n}},Ul=class{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}};function Tx(s,t,e,n,i,r,o){let a=new nr,l=new Nl,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,d=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,w,O,B,z){let J=B.fog,G=z.geometry,et=_.isMeshStandardMaterial?B.environment:null,W=(_.isMeshStandardMaterial?e:t).get(_.envMap||et),rt=W&&W.mapping===No?W.image.height:null,ot=x[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=_t!==void 0?_t.length:0,Jt=0;G.morphAttributes.position!==void 0&&(Jt=1),G.morphAttributes.normal!==void 0&&(Jt=2),G.morphAttributes.color!==void 0&&(Jt=3);let X,F,Y,Z;if(ot){let je=Rn[ot];X=je.vertexShader,F=je.fragmentShader}else X=_.vertexShader,F=_.fragmentShader,l.update(_),Y=l.getVertexShaderID(_),Z=l.getFragmentShaderID(_);let lt=s.getRenderTarget(),ut=z.isInstancedMesh===!0,Pt=z.isBatchedMesh===!0,Zt=!!_.map,Xt=!!_.matcap,I=!!W,De=!!_.aoMap,Vt=!!_.lightMap,Gt=!!_.bumpMap,Ct=!!_.normalMap,Qt=!!_.displacementMap,Ut=!!_.emissiveMap,T=!!_.metalnessMap,b=!!_.roughnessMap,k=_.anisotropy>0,$=_.clearcoat>0,tt=_.dispersion>0,j=_.iridescence>0,At=_.sheen>0,ct=_.transmission>0,xt=k&&!!_.anisotropyMap,se=$&&!!_.clearcoatMap,it=$&&!!_.clearcoatNormalMap,vt=$&&!!_.clearcoatRoughnessMap,Dt=j&&!!_.iridescenceMap,Nt=j&&!!_.iridescenceThicknessMap,yt=At&&!!_.sheenColorMap,$t=At&&!!_.sheenRoughnessMap,Ft=!!_.specularMap,ue=!!_.specularColorMap,D=!!_.specularIntensityMap,pt=ct&&!!_.transmissionMap,K=ct&&!!_.thicknessMap,Q=!!_.gradientMap,ft=!!_.alphaMap,mt=_.alphaTest>0,te=!!_.alphaHash,we=!!_.extensions,Ze=pi;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let oe={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:X,fragmentShader:F,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&z._colorsTexture!==null,instancing:ut,instancingColor:ut&&z.instanceColor!==null,instancingMorph:ut&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Le,alphaToCoverage:!!_.alphaToCoverage,map:Zt,matcap:Xt,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:rt,aoMap:De,lightMap:Vt,bumpMap:Gt,normalMap:Ct,displacementMap:d&&Qt,emissiveMap:Ut,normalMapObjectSpace:Ct&&_.normalMapType===Cd,normalMapTangentSpace:Ct&&_.normalMapType===rf,metalnessMap:T,roughnessMap:b,anisotropy:k,anisotropyMap:xt,clearcoat:$,clearcoatMap:se,clearcoatNormalMap:it,clearcoatRoughnessMap:vt,dispersion:tt,iridescence:j,iridescenceMap:Dt,iridescenceThicknessMap:Nt,sheen:At,sheenColorMap:yt,sheenRoughnessMap:$t,specularMap:Ft,specularColorMap:ue,specularIntensityMap:D,transmission:ct,transmissionMap:pt,thicknessMap:K,gradientMap:Q,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:te,combine:_.combine,mapUv:Zt&&m(_.map.channel),aoMapUv:De&&m(_.aoMap.channel),lightMapUv:Vt&&m(_.lightMap.channel),bumpMapUv:Gt&&m(_.bumpMap.channel),normalMapUv:Ct&&m(_.normalMap.channel),displacementMapUv:Qt&&m(_.displacementMap.channel),emissiveMapUv:Ut&&m(_.emissiveMap.channel),metalnessMapUv:T&&m(_.metalnessMap.channel),roughnessMapUv:b&&m(_.roughnessMap.channel),anisotropyMapUv:xt&&m(_.anisotropyMap.channel),clearcoatMapUv:se&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:it&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:$t&&m(_.sheenRoughnessMap.channel),specularMapUv:Ft&&m(_.specularMap.channel),specularColorMapUv:ue&&m(_.specularColorMap.channel),specularIntensityMapUv:D&&m(_.specularIntensityMap.channel),transmissionMapUv:pt&&m(_.transmissionMap.channel),thicknessMapUv:K&&m(_.thicknessMap.channel),alphaMapUv:ft&&m(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ct||k),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Zt||ft),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:Jt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Zt&&_.map.isVideoTexture===!0&&ee.getTransfer(_.map.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_n,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)w.push(O),w.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(v(w,_),M(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function v(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function M(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),_.push(a.mask)}function R(_){let w=x[_.type],O;if(w){let B=Rn[w];O=xp.clone(B.uniforms)}else O=_.uniforms;return O}function A(_,w){let O;for(let B=0,z=h.length;B<z;B++){let J=h[B];if(J.cacheKey===w){O=J,++O.usedTimes;break}}return O===void 0&&(O=new Ax(s,w,_,r),h.push(O)),O}function E(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),_.destroy()}}function C(_){l.remove(_)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:R,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function Rx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Cx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,u,d,p,x,m){let g=s[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:m},s[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=x,g.group=m),t++,g}function a(f,u,d,p,x,m){let g=o(f,u,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(f,u,d,p,x,m){let g=o(f,u,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function c(f,u){e.length>1&&e.sort(f||Cx),n.length>1&&n.sort(u||yu),i.length>1&&i.sort(u||yu)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Px(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Mu,s.set(n,[o])):i>=r.length?(o=new Mu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ix(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new wt};break;case"SpotLight":e={position:new P,direction:new P,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Lx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Dx=0;function Nx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ux(s){let t=new Ix,e=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Rt,o=new Rt;function a(c){let h=0,f=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,M=0,R=0,A=0,E=0;c.sort(Nx);for(let L=0,_=c.length;L<_;L++){let w=c[L],O=w.color,B=w.intensity,z=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=O.r*B,f+=O.g*B,u+=O.b*B;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],B);E++}else if(w.isDirectionalLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let et=w.shadow,W=e.get(w);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=G,d++}else if(w.isSpotLight){let G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(O).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[x]=G;let et=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,et.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[x]=et.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=J,M++}x++}else if(w.isRectAreaLight){let G=t.get(w);G.color.copy(O).multiplyScalar(B),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=G,m++}else if(w.isPointLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let et=w.shadow,W=e.get(w);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=w.shadow.matrix,v++}n.point[p]=G,p++}else if(w.isHemisphereLight){let G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(B),G.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[g]=G,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==M||C.numSpotMaps!==R||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=M,C.numSpotMaps=R,C.numLightProbes=E,n.version=Dx++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let v=c[g];if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function bu(s){let t=new Ux(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ox(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new bu(s),t.set(i,[a])):r>=o.length?(a=new bu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ol=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;function kx(s,t,e){let n=new ir,i=new qt,r=new qt,o=new jt,a=new Ol({depthPacking:Rd}),l=new Fl,c={},h=e.maxTextureSize,f={[Cn]:Ge,[Ge]:Cn,[_n]:_n},u=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Fx,fragmentShader:Bx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let g=this.type;this.render=function(A,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let L=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),O=s.state;O.setBlending(di),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=g!==kn&&this.type===kn,z=g===kn&&this.type!==kn;for(let J=0,G=A.length;J<G;J++){let et=A[J],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let rt=W.getFrameExtents();if(i.multiply(rt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||B===!0||z===!0){let _t=this.type!==kn?{minFilter:Ve,magFilter:Ve}:{};W.map!==null&&W.map.dispose(),W.map=new Xn(i.x,i.y,_t),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let ot=W.getViewportCount();for(let _t=0;_t<ot;_t++){let Ht=W.getViewport(_t);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),O.viewport(o),W.updateMatrices(et,_t),n=W.getFrustum(),M(E,C,W.camera,et,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&y(W,C),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,_,w)};function y(A,E){let C=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,C,u,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,C,d,x,null)}function v(A,E,C,L){let _=null,w=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)_=w;else if(_=C.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let O=_.uuid,B=E.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let J=z[B];J===void 0&&(J=_.clone(),z[B]=J,E.addEventListener("dispose",R)),_=J}if(_.visible=E.visible,_.wireframe=E.wireframe,L===kn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:f[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=s.properties.get(_);O.light=C}return _}function M(A,E,C,L,_){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let B=t.update(A),z=A.material;if(Array.isArray(z)){let J=B.groups;for(let G=0,et=J.length;G<et;G++){let W=J[G],rt=z[W.materialIndex];if(rt&&rt.visible){let ot=v(A,rt,L,_);A.onBeforeShadow(s,A,E,C,B,ot,W),s.renderBufferDirect(C,null,B,ot,A,W),A.onAfterShadow(s,A,E,C,B,ot,W)}}}else if(z.visible){let J=v(A,z,L,_);A.onBeforeShadow(s,A,E,C,B,J,null),s.renderBufferDirect(C,null,B,J,A,null),A.onAfterShadow(s,A,E,C,B,J,null)}}let O=A.children;for(let B=0,z=O.length;B<z;B++)M(O[B],E,C,L,_)}function R(A){A.target.removeEventListener("dispose",R);for(let C in c){let L=c[C],_=A.target.uuid;_ in L&&(L[_].dispose(),delete L[_])}}}var zx={[Ga]:Wa,[Xa]:Ka,[qa]:Za,[fs]:Ya,[Wa]:Ga,[Ka]:Xa,[Za]:qa,[Ya]:fs};function Hx(s){function t(){let D=!1,pt=new jt,K=null,Q=new jt(0,0,0,0);return{setMask:function(ft){K!==ft&&!D&&(s.colorMask(ft,ft,ft,ft),K=ft)},setLocked:function(ft){D=ft},setClear:function(ft,mt,te,we,Ze){Ze===!0&&(ft*=we,mt*=we,te*=we),pt.set(ft,mt,te,we),Q.equals(pt)===!1&&(s.clearColor(ft,mt,te,we),Q.copy(pt))},reset:function(){D=!1,K=null,Q.set(-1,0,0,0)}}}function e(){let D=!1,pt=!1,K=null,Q=null,ft=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?Y(s.DEPTH_TEST):Z(s.DEPTH_TEST)},setMask:function(mt){K!==mt&&!D&&(s.depthMask(mt),K=mt)},setFunc:function(mt){if(pt&&(mt=zx[mt]),Q!==mt){switch(mt){case Ga:s.depthFunc(s.NEVER);break;case Wa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case fs:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Ya:s.depthFunc(s.GEQUAL);break;case Ka:s.depthFunc(s.GREATER);break;case Za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=mt}},setLocked:function(mt){D=mt},setClear:function(mt){ft!==mt&&(s.clearDepth(mt),ft=mt)},reset:function(){D=!1,K=null,Q=null,ft=null}}}function n(){let D=!1,pt=null,K=null,Q=null,ft=null,mt=null,te=null,we=null,Ze=null;return{setTest:function(oe){D||(oe?Y(s.STENCIL_TEST):Z(s.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!D&&(s.stencilMask(oe),pt=oe)},setFunc:function(oe,je,Ln){(K!==oe||Q!==je||ft!==Ln)&&(s.stencilFunc(oe,je,Ln),K=oe,Q=je,ft=Ln)},setOp:function(oe,je,Ln){(mt!==oe||te!==je||we!==Ln)&&(s.stencilOp(oe,je,Ln),mt=oe,te=je,we=Ln)},setLocked:function(oe){D=oe},setClear:function(oe){Ze!==oe&&(s.clearStencil(oe),Ze=oe)},reset:function(){D=!1,pt=null,K=null,Q=null,ft=null,mt=null,te=null,we=null,Ze=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},f=new WeakMap,u=[],d=null,p=!1,x=null,m=null,g=null,y=null,v=null,M=null,R=null,A=new wt(0,0,0),E=0,C=!1,L=null,_=null,w=null,O=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,G=0,et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(et)[1]),J=G>=1):et.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),J=G>=2);let W=null,rt={},ot=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),Ht=new jt().fromArray(ot),Jt=new jt().fromArray(_t);function X(D,pt,K,Q){let ft=new Uint8Array(4),mt=s.createTexture();s.bindTexture(D,mt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<K;te++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(pt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return mt}let F={};F[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Y(s.DEPTH_TEST),r.setFunc(fs),Vt(!1),Gt(Rh),Y(s.CULL_FACE),I(di);function Y(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function Z(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function lt(D,pt){return h[D]!==pt?(s.bindFramebuffer(D,pt),h[D]=pt,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=pt),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function ut(D,pt){let K=u,Q=!1;if(D){K=f.get(pt),K===void 0&&(K=[],f.set(pt,K));let ft=D.textures;if(K.length!==ft.length||K[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,te=ft.length;mt<te;mt++)K[mt]=s.COLOR_ATTACHMENT0+mt;K.length=ft.length,Q=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,Q=!0);Q&&s.drawBuffers(K)}function Pt(D){return d!==D?(s.useProgram(D),d=D,!0):!1}let Zt={[Ii]:s.FUNC_ADD,[td]:s.FUNC_SUBTRACT,[ed]:s.FUNC_REVERSE_SUBTRACT};Zt[nd]=s.MIN,Zt[id]=s.MAX;let Xt={[sd]:s.ZERO,[rd]:s.ONE,[od]:s.SRC_COLOR,[Ha]:s.SRC_ALPHA,[fd]:s.SRC_ALPHA_SATURATE,[hd]:s.DST_COLOR,[ld]:s.DST_ALPHA,[ad]:s.ONE_MINUS_SRC_COLOR,[Va]:s.ONE_MINUS_SRC_ALPHA,[ud]:s.ONE_MINUS_DST_COLOR,[cd]:s.ONE_MINUS_DST_ALPHA,[dd]:s.CONSTANT_COLOR,[pd]:s.ONE_MINUS_CONSTANT_COLOR,[md]:s.CONSTANT_ALPHA,[gd]:s.ONE_MINUS_CONSTANT_ALPHA};function I(D,pt,K,Q,ft,mt,te,we,Ze,oe){if(D===di){p===!0&&(Z(s.BLEND),p=!1);return}if(p===!1&&(Y(s.BLEND),p=!0),D!==Qf){if(D!==x||oe!==C){if((m!==Ii||v!==Ii)&&(s.blendEquation(s.FUNC_ADD),m=Ii,v=Ii),oe)switch(D){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case so:s.blendFunc(s.ONE,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ph:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case so:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ph:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,y=null,M=null,R=null,A.set(0,0,0),E=0,x=D,C=oe}return}ft=ft||pt,mt=mt||K,te=te||Q,(pt!==m||ft!==v)&&(s.blendEquationSeparate(Zt[pt],Zt[ft]),m=pt,v=ft),(K!==g||Q!==y||mt!==M||te!==R)&&(s.blendFuncSeparate(Xt[K],Xt[Q],Xt[mt],Xt[te]),g=K,y=Q,M=mt,R=te),(we.equals(A)===!1||Ze!==E)&&(s.blendColor(we.r,we.g,we.b,Ze),A.copy(we),E=Ze),x=D,C=!1}function De(D,pt){D.side===_n?Z(s.CULL_FACE):Y(s.CULL_FACE);let K=D.side===Ge;pt&&(K=!K),Vt(K),D.blending===ls&&D.transparent===!1?I(di):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);let Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Qt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):Z(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function Gt(D){D!==Jf?(Y(s.CULL_FACE),D!==_&&(D===Rh?s.cullFace(s.BACK):D===$f?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Z(s.CULL_FACE),_=D}function Ct(D){D!==w&&(J&&s.lineWidth(D),w=D)}function Qt(D,pt,K){D?(Y(s.POLYGON_OFFSET_FILL),(O!==pt||B!==K)&&(s.polygonOffset(pt,K),O=pt,B=K)):Z(s.POLYGON_OFFSET_FILL)}function Ut(D){D?Y(s.SCISSOR_TEST):Z(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+z-1),W!==D&&(s.activeTexture(D),W=D)}function b(D,pt,K){K===void 0&&(W===null?K=s.TEXTURE0+z-1:K=W);let Q=rt[K];Q===void 0&&(Q={type:void 0,texture:void 0},rt[K]=Q),(Q.type!==D||Q.texture!==pt)&&(W!==K&&(s.activeTexture(K),W=K),s.bindTexture(D,pt||F[D]),Q.type=D,Q.texture=pt)}function k(){let D=rt[W];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(D){Ht.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ht.copy(D))}function yt(D){Jt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Jt.copy(D))}function $t(D,pt){let K=l.get(pt);K===void 0&&(K=new WeakMap,l.set(pt,K));let Q=K.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(pt,D.name),K.set(D,Q))}function Ft(D,pt){let Q=l.get(pt).get(D);a.get(pt)!==Q&&(s.uniformBlockBinding(pt,Q,D.__bindingPointIndex),a.set(pt,Q))}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},W=null,rt={},h={},f=new WeakMap,u=[],d=null,p=!1,x=null,m=null,g=null,y=null,v=null,M=null,R=null,A=new wt(0,0,0),E=0,C=!1,L=null,_=null,w=null,O=null,B=null,Ht.set(0,0,s.canvas.width,s.canvas.height),Jt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:Y,disable:Z,bindFramebuffer:lt,drawBuffers:ut,useProgram:Pt,setBlending:I,setMaterial:De,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Ct,setPolygonOffset:Qt,setScissorTest:Ut,activeTexture:T,bindTexture:b,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:vt,texImage3D:Dt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:se,texStorage3D:it,texSubImage2D:j,texSubImage3D:At,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:Nt,viewport:yt,reset:ue}}function wu(s,t,e,n){let i=Vx(n);switch(e){case Ju:return s*t;case Qu:return s*t;case tf:return s*t*2;case ac:return s*t/i.components*i.byteLength;case lc:return s*t/i.components*i.byteLength;case ef:return s*t*2/i.components*i.byteLength;case cc:return s*t*2/i.components*i.byteLength;case $u:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case hc:return s*t*4/i.components*i.byteLength;case $r:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:case el:return Math.max(s,16)*Math.max(t,8)/4;case $a:case tl:return Math.max(s,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case no:case vl:case yl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nf:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bl:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vx(s){switch(s){case Wn:case Ku:return{byteLength:1,components:1};case tr:case Zu:case fr:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Ni:case sc:case yn:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Gx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,b){return d?new OffscreenCanvas(T,b):er("canvas")}function x(T,b,k){let $=1,tt=Ut(T);if((tt.width>k||tt.height>k)&&($=k/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let j=Math.floor($*tt.width),At=Math.floor($*tt.height);f===void 0&&(f=p(j,At));let ct=b?p(j,At):f;return ct.width=j,ct.height=At,ct.getContext("2d").drawImage(T,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+At+")."),ct}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps&&T.minFilter!==Ve&&T.minFilter!==He}function g(T){s.generateMipmap(T)}function y(T,b,k,$,tt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=b;if(b===s.RED&&(k===s.FLOAT&&(j=s.R32F),k===s.HALF_FLOAT&&(j=s.R16F),k===s.UNSIGNED_BYTE&&(j=s.R8)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.R8UI),k===s.UNSIGNED_SHORT&&(j=s.R16UI),k===s.UNSIGNED_INT&&(j=s.R32UI),k===s.BYTE&&(j=s.R8I),k===s.SHORT&&(j=s.R16I),k===s.INT&&(j=s.R32I)),b===s.RG&&(k===s.FLOAT&&(j=s.RG32F),k===s.HALF_FLOAT&&(j=s.RG16F),k===s.UNSIGNED_BYTE&&(j=s.RG8)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RG8UI),k===s.UNSIGNED_SHORT&&(j=s.RG16UI),k===s.UNSIGNED_INT&&(j=s.RG32UI),k===s.BYTE&&(j=s.RG8I),k===s.SHORT&&(j=s.RG16I),k===s.INT&&(j=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RGB8UI),k===s.UNSIGNED_SHORT&&(j=s.RGB16UI),k===s.UNSIGNED_INT&&(j=s.RGB32UI),k===s.BYTE&&(j=s.RGB8I),k===s.SHORT&&(j=s.RGB16I),k===s.INT&&(j=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),k===s.UNSIGNED_INT&&(j=s.RGBA32UI),k===s.BYTE&&(j=s.RGBA8I),k===s.SHORT&&(j=s.RGBA16I),k===s.INT&&(j=s.RGBA32I)),b===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),b===s.RGBA){let At=tt?ro:ee.getTransfer($);k===s.FLOAT&&(j=s.RGBA32F),k===s.HALF_FLOAT&&(j=s.RGBA16F),k===s.UNSIGNED_BYTE&&(j=At===me?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(T,b){let k;return T?b===null||b===Ni||b===ms?k=s.DEPTH24_STENCIL8:b===yn?k=s.DEPTH32F_STENCIL8:b===tr&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===ms?k=s.DEPTH_COMPONENT24:b===yn?k=s.DEPTH_COMPONENT32F:b===tr&&(k=s.DEPTH_COMPONENT16),k}function M(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ve&&T.minFilter!==He?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function R(T){let b=T.target;b.removeEventListener("dispose",R),E(b),b.isVideoTexture&&h.delete(b)}function A(T){let b=T.target;b.removeEventListener("dispose",A),L(b)}function E(T){let b=n.get(T);if(b.__webglInit===void 0)return;let k=T.source,$=u.get(k);if($){let tt=$[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&C(T),Object.keys($).length===0&&u.delete(k)}n.remove(T)}function C(T){let b=n.get(T);s.deleteTexture(b.__webglTexture);let k=T.source,$=u.get(k);delete $[b.__cacheKey],o.memory.textures--}function L(T){let b=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let tt=0;tt<b.__webglFramebuffer[$].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[$][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)s.deleteFramebuffer(b.__webglFramebuffer[$]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=T.textures;for(let $=0,tt=k.length;$<tt;$++){let j=n.get(k[$]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(T)}let _=0;function w(){_=0}function O(){let T=_;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),_+=1,T}function B(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function z(T,b){let k=n.get(T);if(T.isVideoTexture&&Ct(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(k,T,b);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function J(T,b){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Jt(k,T,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function G(T,b){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Jt(k,T,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function et(T,b){let k=n.get(T);if(T.version>0&&k.__version!==T.version){X(k,T,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let W={[Gn]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[Qs]:s.MIRRORED_REPEAT},rt={[Ve]:s.NEAREST,[ic]:s.NEAREST_MIPMAP_NEAREST,[os]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[Zs]:s.LINEAR_MIPMAP_NEAREST,[hn]:s.LINEAR_MIPMAP_LINEAR},ot={[Pd]:s.NEVER,[Od]:s.ALWAYS,[Id]:s.LESS,[of]:s.LEQUAL,[Ld]:s.EQUAL,[Ud]:s.GEQUAL,[Dd]:s.GREATER,[Nd]:s.NOTEQUAL};function _t(T,b){if(b.type===yn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===He||b.magFilter===Zs||b.magFilter===os||b.magFilter===hn||b.minFilter===He||b.minFilter===Zs||b.minFilter===os||b.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,W[b.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,W[b.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,W[b.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,rt[b.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ve||b.minFilter!==os&&b.minFilter!==hn||b.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ht(T,b){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",R));let $=b.source,tt=u.get($);tt===void 0&&(tt={},u.set($,tt));let j=B(b);if(j!==T.__cacheKey){tt[j]===void 0&&(tt[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[j].usedTimes++;let At=tt[T.__cacheKey];At!==void 0&&(tt[T.__cacheKey].usedTimes--,At.usedTimes===0&&C(b)),T.__cacheKey=j,T.__webglTexture=tt[j].texture}return k}function Jt(T,b,k){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);let tt=Ht(T,b),j=b.source;e.bindTexture($,T.__webglTexture,s.TEXTURE0+k);let At=n.get(j);if(j.version!==At.__version||tt===!0){e.activeTexture(s.TEXTURE0+k);let ct=ee.getPrimaries(ee.workingColorSpace),xt=b.colorSpace===ui?null:ee.getPrimaries(b.colorSpace),se=b.colorSpace===ui||ct===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let it=x(b.image,!1,i.maxTextureSize);it=Qt(b,it);let vt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),Nt=y(b.internalFormat,vt,Dt,b.colorSpace,b.isVideoTexture);_t($,b);let yt,$t=b.mipmaps,Ft=b.isVideoTexture!==!0,ue=At.__version===void 0||tt===!0,D=j.dataReady,pt=M(b,it);if(b.isDepthTexture)Nt=v(b.format===gs,b.type),ue&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Nt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Nt,it.width,it.height,0,vt,Dt,null));else if(b.isDataTexture)if($t.length>0){Ft&&ue&&e.texStorage2D(s.TEXTURE_2D,pt,Nt,$t[0].width,$t[0].height);for(let K=0,Q=$t.length;K<Q;K++)yt=$t[K],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,yt.width,yt.height,vt,Dt,yt.data):e.texImage2D(s.TEXTURE_2D,K,Nt,yt.width,yt.height,0,vt,Dt,yt.data);b.generateMipmaps=!1}else Ft?(ue&&e.texStorage2D(s.TEXTURE_2D,pt,Nt,it.width,it.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,vt,Dt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,it.width,it.height,0,vt,Dt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ft&&ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Nt,$t[0].width,$t[0].height,it.depth);for(let K=0,Q=$t.length;K<Q;K++)if(yt=$t[K],b.format!==un)if(vt!==null)if(Ft){if(D)if(b.layerUpdates.size>0){let ft=wu(yt.width,yt.height,b.format,b.type);for(let mt of b.layerUpdates){let te=yt.data.subarray(mt*ft/yt.data.BYTES_PER_ELEMENT,(mt+1)*ft/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,mt,yt.width,yt.height,1,vt,te,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,it.depth,vt,yt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Nt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,it.depth,vt,Dt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Nt,yt.width,yt.height,it.depth,0,vt,Dt,yt.data)}else{Ft&&ue&&e.texStorage2D(s.TEXTURE_2D,pt,Nt,$t[0].width,$t[0].height);for(let K=0,Q=$t.length;K<Q;K++)yt=$t[K],b.format!==un?vt!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,yt.width,yt.height,vt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,yt.width,yt.height,vt,Dt,yt.data):e.texImage2D(s.TEXTURE_2D,K,Nt,yt.width,yt.height,0,vt,Dt,yt.data)}else if(b.isDataArrayTexture)if(Ft){if(ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Nt,it.width,it.height,it.depth),D)if(b.layerUpdates.size>0){let K=wu(it.width,it.height,b.format,b.type);for(let Q of b.layerUpdates){let ft=it.data.subarray(Q*K/it.data.BYTES_PER_ELEMENT,(Q+1)*K/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,vt,Dt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Dt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,it.width,it.height,it.depth,0,vt,Dt,it.data);else if(b.isData3DTexture)Ft?(ue&&e.texStorage3D(s.TEXTURE_3D,pt,Nt,it.width,it.height,it.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Dt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,it.width,it.height,it.depth,0,vt,Dt,it.data);else if(b.isFramebufferTexture){if(ue)if(Ft)e.texStorage2D(s.TEXTURE_2D,pt,Nt,it.width,it.height);else{let K=it.width,Q=it.height;for(let ft=0;ft<pt;ft++)e.texImage2D(s.TEXTURE_2D,ft,Nt,K,Q,0,vt,Dt,null),K>>=1,Q>>=1}}else if($t.length>0){if(Ft&&ue){let K=Ut($t[0]);e.texStorage2D(s.TEXTURE_2D,pt,Nt,K.width,K.height)}for(let K=0,Q=$t.length;K<Q;K++)yt=$t[K],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,vt,Dt,yt):e.texImage2D(s.TEXTURE_2D,K,Nt,vt,Dt,yt);b.generateMipmaps=!1}else if(Ft){if(ue){let K=Ut(it);e.texStorage2D(s.TEXTURE_2D,pt,Nt,K.width,K.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Dt,it)}else e.texImage2D(s.TEXTURE_2D,0,Nt,vt,Dt,it);m(b)&&g($),At.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function X(T,b,k){if(b.image.length!==6)return;let $=Ht(T,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+k);let j=n.get(tt);if(tt.version!==j.__version||$===!0){e.activeTexture(s.TEXTURE0+k);let At=ee.getPrimaries(ee.workingColorSpace),ct=b.colorSpace===ui?null:ee.getPrimaries(b.colorSpace),xt=b.colorSpace===ui||At===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let se=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let Q=0;Q<6;Q++)!se&&!it?vt[Q]=x(b.image[Q],!0,i.maxCubemapSize):vt[Q]=it?b.image[Q].image:b.image[Q],vt[Q]=Qt(b,vt[Q]);let Dt=vt[0],Nt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),$t=y(b.internalFormat,Nt,yt,b.colorSpace),Ft=b.isVideoTexture!==!0,ue=j.__version===void 0||$===!0,D=tt.dataReady,pt=M(b,Dt);_t(s.TEXTURE_CUBE_MAP,b);let K;if(se){Ft&&ue&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,$t,Dt.width,Dt.height);for(let Q=0;Q<6;Q++){K=vt[Q].mipmaps;for(let ft=0;ft<K.length;ft++){let mt=K[ft];b.format!==un?Nt!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,$t,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,mt.width,mt.height,Nt,yt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,$t,mt.width,mt.height,0,Nt,yt,mt.data)}}}else{if(K=b.mipmaps,Ft&&ue){K.length>0&&pt++;let Q=Ut(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,$t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,vt[Q].width,vt[Q].height,Nt,yt,vt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,vt[Q].width,vt[Q].height,0,Nt,yt,vt[Q].data);for(let ft=0;ft<K.length;ft++){let te=K[ft].image[Q].image;Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,te.width,te.height,Nt,yt,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,$t,te.width,te.height,0,Nt,yt,te.data)}}else{Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,yt,vt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,Nt,yt,vt[Q]);for(let ft=0;ft<K.length;ft++){let mt=K[ft];Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Nt,yt,mt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,$t,Nt,yt,mt.image[Q])}}}m(b)&&g(s.TEXTURE_CUBE_MAP),j.__version=tt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function F(T,b,k,$,tt,j){let At=r.convert(k.format,k.colorSpace),ct=r.convert(k.type),xt=y(k.internalFormat,At,ct,k.colorSpace);if(!n.get(b).__hasExternalTextures){let it=Math.max(1,b.width>>j),vt=Math.max(1,b.height>>j);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,xt,it,vt,b.depth,0,At,ct,null):e.texImage2D(tt,j,xt,it,vt,0,At,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Gt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,tt,n.get(k).__webglTexture,0,Vt(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,tt,n.get(k).__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Y(T,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,T),b.depthBuffer){let $=b.depthTexture,tt=$&&$.isDepthTexture?$.type:null,j=v(b.stencilBuffer,tt),At=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Vt(b);Gt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,j,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,j,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,j,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,T)}else{let $=b.textures;for(let tt=0;tt<$.length;tt++){let j=$[tt],At=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),xt=y(j.internalFormat,At,ct,j.colorSpace),se=Vt(b);k&&Gt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,xt,b.width,b.height):Gt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,xt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,xt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Z(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let $=n.get(b.depthTexture).__webglTexture,tt=Vt(b);if(b.depthTexture.format===cs)Gt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(b.depthTexture.format===gs)Gt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function lt(T){let b=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=$}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Z(b.__webglFramebuffer,T)}else if(k){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),Y(b.__webglDepthbuffer[$],T,!1);else{let tt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Y(b.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(T,b,k){let $=n.get(T);b!==void 0&&F($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&lt(T)}function Pt(T){let b=T.texture,k=n.get(T),$=n.get(b);T.addEventListener("dispose",A);let tt=T.textures,j=T.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let xt=0;xt<b.mipmaps.length;xt++)k.__webglFramebuffer[ct][xt]=s.createFramebuffer()}else k.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)k.__webglFramebuffer[ct]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(At)for(let ct=0,xt=tt.length;ct<xt;ct++){let se=n.get(tt[ct]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&Gt(T)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){let xt=tt[ct];k.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);let se=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),vt=y(xt.internalFormat,se,it,xt.colorSpace,T.isXRRenderTarget===!0),Dt=Vt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,vt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Y(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),_t(s.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)F(k.__webglFramebuffer[ct][xt],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else F(k.__webglFramebuffer[ct],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(b)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ct=0,xt=tt.length;ct<xt;ct++){let se=tt[ct],it=n.get(se);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),_t(s.TEXTURE_2D,se),F(k.__webglFramebuffer,T,se,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(se)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),_t(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)F(k.__webglFramebuffer[xt],T,b,s.COLOR_ATTACHMENT0,ct,xt);else F(k.__webglFramebuffer,T,b,s.COLOR_ATTACHMENT0,ct,0);m(b)&&g(ct),e.unbindTexture()}T.depthBuffer&&lt(T)}function Zt(T){let b=T.textures;for(let k=0,$=b.length;k<$;k++){let tt=b[k];if(m(tt)){let j=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,At=n.get(tt).__webglTexture;e.bindTexture(j,At),g(j),e.unbindTexture()}}}let Xt=[],I=[];function De(T){if(T.samples>0){if(Gt(T)===!1){let b=T.textures,k=T.width,$=T.height,tt=s.COLOR_BUFFER_BIT,j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(T),ct=b.length>1;if(ct)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let se=n.get(b[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,k,$,0,0,k,$,tt,s.NEAREST),l===!0&&(Xt.length=0,I.length=0,Xt.push(s.COLOR_ATTACHMENT0+xt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Xt.push(j),I.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let se=n.get(b[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,se,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Vt(T){return Math.min(i.maxSamples,T.samples)}function Gt(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Qt(T,b){let k=T.colorSpace,$=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Le&&k!==ui&&(ee.getTransfer(k)===me?($!==un||tt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ut(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=w,this.setTexture2D=z,this.setTexture2DArray=J,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=ut,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=F,this.useMultisampledRTT=Gt}function Wx(s,t){function e(n,i=ui){let r,o=ee.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===rc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return s.BYTE;if(n===Zu)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===sc)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===fr)return s.HALF_FLOAT;if(n===Ju)return s.ALPHA;if(n===$u)return s.RGB;if(n===un)return s.RGBA;if(n===Qu)return s.LUMINANCE;if(n===tf)return s.LUMINANCE_ALPHA;if(n===cs)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===ac)return s.RED;if(n===lc)return s.RED_INTEGER;if(n===ef)return s.RG;if(n===cc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===$r||n===Qr||n===to||n===eo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Qa||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===vl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nf||n===Ml||n===bl||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Bl=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ge=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends mi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=new kl,m=e.getContextAttributes(),g=null,y=null,v=[],M=[],R=new qt,A=null,E=new Ae;E.layers.enable(1),E.viewport=new jt;let C=new Ae;C.layers.enable(2),C.viewport=new jt;let L=[E,C],_=new Bl;_.layers.enable(1),_.layers.enable(2);let w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let F=v[X];return F===void 0&&(F=new $s,v[X]=F),F.getTargetRaySpace()},this.getControllerGrip=function(X){let F=v[X];return F===void 0&&(F=new $s,v[X]=F),F.getGripSpace()},this.getHand=function(X){let F=v[X];return F===void 0&&(F=new $s,v[X]=F),F.getHandSpace()};function B(X){let F=M.indexOf(X.inputSource);if(F===-1)return;let Y=v[F];Y!==void 0&&(Y.update(X.inputSource,X.frame,c||o),Y.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",J);for(let X=0;X<v.length;X++){let F=M[X];F!==null&&(M[X]=null,v[X].disconnect(F))}w=null,O=null,x.reset(),t.setRenderTarget(g),d=null,u=null,f=null,i=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",z),i.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let F={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,F),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xn(d.framebufferWidth,d.framebufferHeight,{format:un,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let F=null,Y=null,Z=null;m.depth&&(Z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=m.stencil?gs:cs,Y=m.stencil?ms:Ni);let lt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(lt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Xn(u.textureWidth,u.textureHeight,{format:un,type:Wn,depthTexture:new go(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(X){for(let F=0;F<X.removed.length;F++){let Y=X.removed[F],Z=M.indexOf(Y);Z>=0&&(M[Z]=null,v[Z].disconnect(Y))}for(let F=0;F<X.added.length;F++){let Y=X.added[F],Z=M.indexOf(Y);if(Z===-1){for(let ut=0;ut<v.length;ut++)if(ut>=M.length){M.push(Y),Z=ut;break}else if(M[ut]===null){M[ut]=Y,Z=ut;break}if(Z===-1)break}let lt=v[Z];lt&&lt.connect(Y)}}let G=new P,et=new P;function W(X,F,Y){G.setFromMatrixPosition(F.matrixWorld),et.setFromMatrixPosition(Y.matrixWorld);let Z=G.distanceTo(et),lt=F.projectionMatrix.elements,ut=Y.projectionMatrix.elements,Pt=lt[14]/(lt[10]-1),Zt=lt[14]/(lt[10]+1),Xt=(lt[9]+1)/lt[5],I=(lt[9]-1)/lt[5],De=(lt[8]-1)/lt[0],Vt=(ut[8]+1)/ut[0],Gt=Pt*De,Ct=Pt*Vt,Qt=Z/(-De+Vt),Ut=Qt*-De;if(F.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ut),X.translateZ(Qt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),lt[10]===-1)X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let T=Pt+Qt,b=Zt+Qt,k=Gt-Ut,$=Ct+(Z-Ut),tt=Xt*Zt/b*T,j=I*Zt/b*T;X.projectionMatrix.makePerspective(k,$,tt,j,T,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function rt(X,F){F===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(F.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let F=X.near,Y=X.far;x.texture!==null&&(x.depthNear>0&&(F=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),_.near=C.near=E.near=F,_.far=C.far=E.far=Y,(w!==_.near||O!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,O=_.far);let Z=X.parent,lt=_.cameras;rt(_,Z);for(let ut=0;ut<lt.length;ut++)rt(lt[ut],Z);lt.length===2?W(_,E,C):_.projectionMatrix.copy(E.projectionMatrix),ot(X,_,Z)};function ot(X,F,Y){Y===null?X.matrix.copy(F.matrixWorld):(X.matrix.copy(Y.matrixWorld),X.matrix.invert(),X.matrix.multiply(F.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(F.projectionMatrix),X.projectionMatrixInverse.copy(F.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let _t=null;function Ht(X,F){if(h=F.getViewerPose(c||o),p=F,h!==null){let Y=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Z=!1;Y.length!==_.cameras.length&&(_.cameras.length=0,Z=!0);for(let ut=0;ut<Y.length;ut++){let Pt=Y[ut],Zt=null;if(d!==null)Zt=d.getViewport(Pt);else{let I=f.getViewSubImage(u,Pt);Zt=I.viewport,ut===0&&(t.setRenderTargetTextures(y,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(y))}let Xt=L[ut];Xt===void 0&&(Xt=new Ae,Xt.layers.enable(ut),Xt.viewport=new jt,L[ut]=Xt),Xt.matrix.fromArray(Pt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Pt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),ut===0&&(_.matrix.copy(Xt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Z===!0&&_.cameras.push(Xt)}let lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let ut=f.getDepthInformation(Y[0]);ut&&ut.isValid&&ut.texture&&x.init(t,ut,i.renderState)}}for(let Y=0;Y<v.length;Y++){let Z=M[Y],lt=v[Y];Z!==null&&lt!==void 0&&lt.update(Z,F,c||o)}_t&&_t(X,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),p=null}let Jt=new ff;Jt.setAnimationLoop(Ht),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}},Ci=new Ke,Kx=new Rt;function Zx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,uf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,v,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,Ci.copy(M),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(Ci)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function c(y,v){let M=i[y.id];M===void 0&&(p(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(y,R);let A=t.render.frame;r[y.id]!==A&&(u(y),r[y.id]=A)}function h(y){let v=f();y.__bindingPointIndex=v;let M=s.createBuffer(),R=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=i[y.id],M=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,E=M.length;A<E;A++){let C=Array.isArray(M[A])?M[A]:[M[A]];for(let L=0,_=C.length;L<_;L++){let w=C[L];if(d(w,A,L,R)===!0){let O=w.__offset,B=Array.isArray(w.value)?w.value:[w.value],z=0;for(let J=0;J<B.length;J++){let G=B[J],et=x(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,O+z,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,M,R){let A=y.value,E=v+"_"+M;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let C=R[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return R[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function p(y){let v=y.uniforms,M=0,R=16;for(let E=0,C=v.length;E<C;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,w=L.length;_<w;_++){let O=L[_],B=Array.isArray(O.value)?O.value:[O.value];for(let z=0,J=B.length;z<J;z++){let G=B[z],et=x(G),W=M%R,rt=W%et.boundary,ot=W+rt;M+=rt,ot!==0&&R-ot<et.storage&&(M+=R-ot),O.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=et.storage}}}let A=M%R;return A>0&&(M+=R-A),y.__size=M,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}var xo=class{constructor(t={}){let{canvas:e=Qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let d=new Uint32Array(4),p=new Int32Array(4),x=null,m=null,g=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=pi,this.toneMappingExposure=1;let v=this,M=!1,R=0,A=0,E=null,C=-1,L=null,_=new jt,w=new jt,O=null,B=new wt(0),z=0,J=e.width,G=e.height,et=1,W=null,rt=null,ot=new jt(0,0,J,G),_t=new jt(0,0,J,G),Ht=!1,Jt=new ir,X=!1,F=!1,Y=new Rt,Z=new Rt,lt=new P,ut=new jt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Xt(){return E===null?et:1}let I=n;function De(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){let N="webgl2";if(I=De(N,S),I===null)throw De(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Vt,Gt,Ct,Qt,Ut,T,b,k,$,tt,j,At,ct,xt,se,it,vt,Dt,Nt,yt,$t,Ft,ue,D;function pt(){Vt=new f0(I),Vt.init(),Ft=new Wx(I,Vt),Gt=new o0(I,Vt,t,Ft),Ct=new Hx(I),Gt.reverseDepthBuffer&&Ct.buffers.depth.setReversed(!0),Qt=new m0(I),Ut=new Rx,T=new Gx(I,Vt,Ct,Ut,Gt,Ft,Qt),b=new l0(v),k=new u0(v),$=new bp(I),ue=new s0(I,$),tt=new d0(I,$,Qt,ue),j=new x0(I,tt,$,Qt),Nt=new g0(I,Gt,T),it=new a0(Ut),At=new Tx(v,b,k,Vt,Gt,ue,it),ct=new Zx(v,Ut),xt=new Px,se=new Ox(Vt),Dt=new i0(v,b,k,Ct,j,u,l),vt=new kx(v,j,Gt),D=new jx(I,Qt,Gt,Ct),yt=new r0(I,Vt,Qt),$t=new p0(I,Vt,Qt),Qt.programs=At.programs,v.capabilities=Gt,v.extensions=Vt,v.properties=Ut,v.renderLists=xt,v.shadowMap=vt,v.state=Ct,v.info=Qt}pt();let K=new zl(v,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(S){S!==void 0&&(et=S,this.setSize(J,G,!1))},this.getSize=function(S){return S.set(J,G)},this.setSize=function(S,N,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,G=N,e.width=Math.floor(S*et),e.height=Math.floor(N*et),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(J*et,G*et).floor()},this.setDrawingBufferSize=function(S,N,H){J=S,G=N,et=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(_)},this.getViewport=function(S){return S.copy(ot)},this.setViewport=function(S,N,H,V){S.isVector4?ot.set(S.x,S.y,S.z,S.w):ot.set(S,N,H,V),Ct.viewport(_.copy(ot).multiplyScalar(et).round())},this.getScissor=function(S){return S.copy(_t)},this.setScissor=function(S,N,H,V){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,N,H,V),Ct.scissor(w.copy(_t).multiplyScalar(et).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(S){Ct.setScissorTest(Ht=S)},this.setOpaqueSort=function(S){W=S},this.setTransparentSort=function(S){rt=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(S=!0,N=!0,H=!0){let V=0;if(S){let U=!1;if(E!==null){let st=E.texture.format;U=st===hc||st===cc||st===lc}if(U){let st=E.texture.type,dt=st===Wn||st===Ni||st===tr||st===ms||st===rc||st===oc,bt=Dt.getClearColor(),St=Dt.getClearAlpha(),It=bt.r,Lt=bt.g,Et=bt.b;dt?(d[0]=It,d[1]=Lt,d[2]=Et,d[3]=St,I.clearBufferuiv(I.COLOR,0,d)):(p[0]=It,p[1]=Lt,p[2]=Et,p[3]=St,I.clearBufferiv(I.COLOR,0,p))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),se.dispose(),Ut.dispose(),b.dispose(),k.dispose(),j.dispose(),ue.dispose(),D.dispose(),At.dispose(),K.dispose(),K.removeEventListener("sessionstart",lh),K.removeEventListener("sessionend",ch),bi.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=Qt.autoReset,N=vt.enabled,H=vt.autoUpdate,V=vt.needsUpdate,U=vt.type;pt(),Qt.autoReset=S,vt.enabled=N,vt.autoUpdate=H,vt.needsUpdate=V,vt.type=U}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let N=S.target;N.removeEventListener("dispose",te),we(N)}function we(S){Ze(S),Ut.remove(S)}function Ze(S){let N=Ut.get(S).programs;N!==void 0&&(N.forEach(function(H){At.releaseProgram(H)}),S.isShaderMaterial&&At.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,V,U,st){N===null&&(N=Pt);let dt=U.isMesh&&U.matrixWorld.determinant()<0,bt=Xf(S,N,H,V,U);Ct.setMaterial(V,dt);let St=H.index,It=1;if(V.wireframe===!0){if(St=tt.getWireframeAttribute(H),St===void 0)return;It=2}let Lt=H.drawRange,Et=H.attributes.position,ce=Lt.start*It,pe=(Lt.start+Lt.count)*It;st!==null&&(ce=Math.max(ce,st.start*It),pe=Math.min(pe,(st.start+st.count)*It)),St!==null?(ce=Math.max(ce,0),pe=Math.min(pe,St.count)):Et!=null&&(ce=Math.max(ce,0),pe=Math.min(pe,Et.count));let ve=pe-ce;if(ve<0||ve===1/0)return;ue.setup(U,V,bt,H,St);let tn,ae=yt;if(St!==null&&(tn=$.get(St),ae=$t,ae.setIndex(tn)),U.isMesh)V.wireframe===!0?(Ct.setLineWidth(V.wireframeLinewidth*Xt()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(U.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*Xt()),U.isLineSegments?ae.setMode(I.LINES):U.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else U.isPoints?ae.setMode(I.POINTS):U.isSprite&&ae.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ae.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ae.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Tt=U._multiDrawStarts,Ne=U._multiDrawCounts,le=U._multiDrawCount,pn=St?$.get(St).bytesPerElement:1,Gi=Ut.get(V).currentProgram.getUniforms();for(let en=0;en<le;en++)Gi.setValue(I,"_gl_DrawID",en),ae.render(Tt[en]/pn,Ne[en])}else if(U.isInstancedMesh)ae.renderInstances(ce,ve,U.count);else if(H.isInstancedBufferGeometry){let Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ne=Math.min(H.instanceCount,Tt);ae.renderInstances(ce,ve,Ne)}else ae.render(ce,ve)};function oe(S,N,H){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Ge,S.needsUpdate=!0,br(S,N,H),S.side=Cn,S.needsUpdate=!0,br(S,N,H),S.side=_n):br(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),m=se.get(H),m.init(N),y.push(m),H.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),S!==H&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let V=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let st=U.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let bt=st[dt];oe(bt,H,U),V.add(bt)}else oe(st,H,U),V.add(st)}),y.pop(),m=null,V},this.compileAsync=function(S,N,H=null){let V=this.compile(S,N,H);return new Promise(U=>{function st(){if(V.forEach(function(dt){Ut.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){U(S);return}setTimeout(st,10)}Vt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let je=null;function Ln(S){je&&je(S)}function lh(){bi.stop()}function ch(){bi.start()}let bi=new ff;bi.setAnimationLoop(Ln),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(S){je=S,K.setAnimationLoop(S),S===null?bi.stop():bi.start()},K.addEventListener("sessionstart",lh),K.addEventListener("sessionend",ch),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,E),m=se.get(S,y.length),m.init(N),y.push(m),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Jt.setFromProjectionMatrix(Z),F=this.localClippingEnabled,X=it.init(this.clippingPlanes,F),x=xt.get(S,g.length),x.init(),g.push(x),K.enabled===!0&&K.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&ta(st,N,-1/0,v.sortObjects)}ta(S,N,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(W,rt),Zt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Zt&&Dt.addToRenderList(x,S),this.info.render.frame++,X===!0&&it.beginShadows();let H=m.state.shadowsArray;vt.render(H,S,N),X===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=x.opaque,U=x.transmissive;if(m.setupLights(),N.isArrayCamera){let st=N.cameras;if(U.length>0)for(let dt=0,bt=st.length;dt<bt;dt++){let St=st[dt];uh(V,U,S,St)}Zt&&Dt.render(S);for(let dt=0,bt=st.length;dt<bt;dt++){let St=st[dt];hh(x,S,St,St.viewport)}}else U.length>0&&uh(V,U,S,N),Zt&&Dt.render(S),hh(x,S,N);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(v,S,N),ue.resetDefaultState(),C=-1,L=null,y.pop(),y.length>0?(m=y[y.length-1],X===!0&&it.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function ta(S,N,H,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Jt.intersectsSprite(S)){V&&ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Z);let dt=j.update(S),bt=S.material;bt.visible&&x.push(S,dt,bt,H,ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Jt.intersectsObject(S))){let dt=j.update(S),bt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ut.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ut.copy(dt.boundingSphere.center)),ut.applyMatrix4(S.matrixWorld).applyMatrix4(Z)),Array.isArray(bt)){let St=dt.groups;for(let It=0,Lt=St.length;It<Lt;It++){let Et=St[It],ce=bt[Et.materialIndex];ce&&ce.visible&&x.push(S,dt,ce,H,ut.z,Et)}}else bt.visible&&x.push(S,dt,bt,H,ut.z,null)}}let st=S.children;for(let dt=0,bt=st.length;dt<bt;dt++)ta(st[dt],N,H,V)}function hh(S,N,H,V){let U=S.opaque,st=S.transmissive,dt=S.transparent;m.setupLightsView(H),X===!0&&it.setGlobalState(v.clippingPlanes,H),V&&Ct.viewport(_.copy(V)),U.length>0&&Mr(U,N,H),st.length>0&&Mr(st,N,H),dt.length>0&&Mr(dt,N,H),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function uh(S,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Xn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?fr:Wn,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let st=m.state.transmissionRenderTarget[V.id],dt=V.viewport||_;st.setSize(dt.z,dt.w);let bt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(B),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&Dt.render(H);let St=v.toneMapping;v.toneMapping=pi;let It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),X===!0&&it.setGlobalState(v.clippingPlanes,V),Mr(S,H,V),T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Et=0,ce=N.length;Et<ce;Et++){let pe=N[Et],ve=pe.object,tn=pe.geometry,ae=pe.material,Tt=pe.group;if(ae.side===_n&&ve.layers.test(V.layers)){let Ne=ae.side;ae.side=Ge,ae.needsUpdate=!0,fh(ve,H,V,tn,ae,Tt),ae.side=Ne,ae.needsUpdate=!0,Lt=!0}}Lt===!0&&(T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st))}v.setRenderTarget(bt),v.setClearColor(B,z),It!==void 0&&(V.viewport=It),v.toneMapping=St}function Mr(S,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,st=S.length;U<st;U++){let dt=S[U],bt=dt.object,St=dt.geometry,It=V===null?dt.material:V,Lt=dt.group;bt.layers.test(H.layers)&&fh(bt,N,H,St,It,Lt)}}function fh(S,N,H,V,U,st){S.onBeforeRender(v,N,H,V,U,st),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(v,N,H,V,S,st),U.transparent===!0&&U.side===_n&&U.forceSinglePass===!1?(U.side=Ge,U.needsUpdate=!0,v.renderBufferDirect(H,N,V,U,S,st),U.side=Cn,U.needsUpdate=!0,v.renderBufferDirect(H,N,V,U,S,st),U.side=_n):v.renderBufferDirect(H,N,V,U,S,st),S.onAfterRender(v,N,H,V,U,st)}function br(S,N,H){N.isScene!==!0&&(N=Pt);let V=Ut.get(S),U=m.state.lights,st=m.state.shadowsArray,dt=U.state.version,bt=At.getParameters(S,U.state,st,N,H),St=At.getProgramCacheKey(bt),It=V.programs;V.environment=S.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(S.isMeshStandardMaterial?k:b).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",te),It=new Map,V.programs=It);let Lt=It.get(St);if(Lt!==void 0){if(V.currentProgram===Lt&&V.lightsStateVersion===dt)return ph(S,bt),Lt}else bt.uniforms=At.getUniforms(S),S.onBeforeCompile(bt,v),Lt=At.acquireProgram(bt,St),It.set(St,Lt),V.uniforms=bt.uniforms;let Et=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=it.uniform),ph(S,bt),V.needsLights=Yf(S),V.lightsStateVersion=dt,V.needsLights&&(Et.ambientLightColor.value=U.state.ambient,Et.lightProbe.value=U.state.probe,Et.directionalLights.value=U.state.directional,Et.directionalLightShadows.value=U.state.directionalShadow,Et.spotLights.value=U.state.spot,Et.spotLightShadows.value=U.state.spotShadow,Et.rectAreaLights.value=U.state.rectArea,Et.ltc_1.value=U.state.rectAreaLTC1,Et.ltc_2.value=U.state.rectAreaLTC2,Et.pointLights.value=U.state.point,Et.pointLightShadows.value=U.state.pointShadow,Et.hemisphereLights.value=U.state.hemi,Et.directionalShadowMap.value=U.state.directionalShadowMap,Et.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Et.spotShadowMap.value=U.state.spotShadowMap,Et.spotLightMatrix.value=U.state.spotLightMatrix,Et.spotLightMap.value=U.state.spotLightMap,Et.pointShadowMap.value=U.state.pointShadowMap,Et.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Lt,V.uniformsList=null,Lt}function dh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=us.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function ph(S,N){let H=Ut.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Xf(S,N,H,V,U){N.isScene!==!0&&(N=Pt),T.resetTextureUnits();let st=N.fog,dt=V.isMeshStandardMaterial?N.environment:null,bt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Le,St=(V.isMeshStandardMaterial?k:b).get(V.envMap||dt),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Lt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,pe=!!H.morphAttributes.color,ve=pi;V.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ve=v.toneMapping);let tn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=tn!==void 0?tn.length:0,Tt=Ut.get(V),Ne=m.state.lights;if(X===!0&&(F===!0||S!==L)){let ln=S===L&&V.id===C;it.setState(V,S,ln)}let le=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Ne.state.version||Tt.outputColorSpace!==bt||U.isBatchedMesh&&Tt.batching===!1||!U.isBatchedMesh&&Tt.batching===!0||U.isBatchedMesh&&Tt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Tt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Tt.instancing===!1||!U.isInstancedMesh&&Tt.instancing===!0||U.isSkinnedMesh&&Tt.skinning===!1||!U.isSkinnedMesh&&Tt.skinning===!0||U.isInstancedMesh&&Tt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Tt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Tt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Tt.instancingMorph===!1&&U.morphTexture!==null||Tt.envMap!==St||V.fog===!0&&Tt.fog!==st||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==It||Tt.vertexTangents!==Lt||Tt.morphTargets!==Et||Tt.morphNormals!==ce||Tt.morphColors!==pe||Tt.toneMapping!==ve||Tt.morphTargetsCount!==ae)&&(le=!0):(le=!0,Tt.__version=V.version);let pn=Tt.currentProgram;le===!0&&(pn=br(V,N,U));let Gi=!1,en=!1,ea=!1,Me=pn.getUniforms(),ii=Tt.uniforms;if(Ct.useProgram(pn.program)&&(Gi=!0,en=!0,ea=!0),V.id!==C&&(C=V.id,en=!0),Gi||L!==S){Gt.reverseDepthBuffer?(Y.copy(S.projectionMatrix),ep(Y),np(Y),Me.setValue(I,"projectionMatrix",Y)):Me.setValue(I,"projectionMatrix",S.projectionMatrix),Me.setValue(I,"viewMatrix",S.matrixWorldInverse);let ln=Me.map.cameraPosition;ln!==void 0&&ln.setValue(I,lt.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),L!==S&&(L=S,en=!0,ea=!0)}if(U.isSkinnedMesh){Me.setOptional(I,U,"bindMatrix"),Me.setOptional(I,U,"bindMatrixInverse");let ln=U.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Me.setValue(I,"boneTexture",ln.boneTexture,T))}U.isBatchedMesh&&(Me.setOptional(I,U,"batchingTexture"),Me.setValue(I,"batchingTexture",U._matricesTexture,T),Me.setOptional(I,U,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",U._indirectTexture,T),Me.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",U._colorsTexture,T));let na=H.morphAttributes;if((na.position!==void 0||na.normal!==void 0||na.color!==void 0)&&Nt.update(U,H,pn),(en||Tt.receiveShadow!==U.receiveShadow)&&(Tt.receiveShadow=U.receiveShadow,Me.setValue(I,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ii.envMap.value=St,ii.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(ii.envMapIntensity.value=N.environmentIntensity),en&&(Me.setValue(I,"toneMappingExposure",v.toneMappingExposure),Tt.needsLights&&qf(ii,ea),st&&V.fog===!0&&ct.refreshFogUniforms(ii,st),ct.refreshMaterialUniforms(ii,V,et,G,m.state.transmissionRenderTarget[S.id]),us.upload(I,dh(Tt),ii,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(us.upload(I,dh(Tt),ii,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(I,"center",U.center),Me.setValue(I,"modelViewMatrix",U.modelViewMatrix),Me.setValue(I,"normalMatrix",U.normalMatrix),Me.setValue(I,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let ln=V.uniformsGroups;for(let ia=0,Kf=ln.length;ia<Kf;ia++){let mh=ln[ia];D.update(mh,pn),D.bind(mh,pn)}}return pn}function qf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Yf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,N,H){Ut.get(S.texture).__webglTexture=N,Ut.get(S.depthTexture).__webglTexture=H;let V=Ut.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let H=Ut.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){E=S,R=N,A=H;let V=!0,U=null,st=!1,dt=!1;if(S){let St=Ut.get(S);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(St.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(St.__hasExternalTextures)T.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Et=S.depthTexture;if(St.__boundDepthTexture!==Et){if(Et!==null&&Ut.has(Et)&&(S.width!==Et.image.width||S.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let It=S.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(dt=!0);let Lt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?U=Lt[N][H]:U=Lt[N],st=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?U=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?U=Lt[H]:U=Lt,_.copy(S.viewport),w.copy(S.scissor),O=S.scissorTest}else _.copy(ot).multiplyScalar(et).floor(),w.copy(_t).multiplyScalar(et).floor(),O=Ht;if(Ct.bindFramebuffer(I.FRAMEBUFFER,U)&&V&&Ct.drawBuffers(S,U),Ct.viewport(_),Ct.scissor(w),Ct.setScissorTest(O),st){let St=Ut.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,H)}else if(dt){let St=Ut.get(S.texture),It=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.__webglTexture,H||0,It)}C=-1},this.readRenderTargetPixels=function(S,N,H,V,U,st,dt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){Ct.bindFramebuffer(I.FRAMEBUFFER,bt);try{let St=S.texture,It=St.format,Lt=St.type;if(!Gt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&H>=0&&H<=S.height-U&&I.readPixels(N,H,V,U,Ft.convert(It),Ft.convert(Lt),st)}finally{let St=E!==null?Ut.get(E).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,V,U,st,dt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let St=S.texture,It=St.format,Lt=St.type;if(!Gt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-V&&H>=0&&H<=S.height-U){Ct.bindFramebuffer(I.FRAMEBUFFER,bt);let Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),I.readPixels(N,H,V,U,Ft.convert(It),Ft.convert(Lt),0);let ce=E!==null?Ut.get(E).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,ce);let pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tp(I,pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Et),I.deleteSync(pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,H=0){S.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-H),U=Math.floor(S.image.width*V),st=Math.floor(S.image.height*V),dt=N!==null?N.x:0,bt=N!==null?N.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,dt,bt,U,st),Ct.unbindTexture()},this.copyTextureToTexture=function(S,N,H=null,V=null,U=0){S.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,H=null);let st,dt,bt,St,It,Lt;H!==null?(st=H.max.x-H.min.x,dt=H.max.y-H.min.y,bt=H.min.x,St=H.min.y):(st=S.image.width,dt=S.image.height,bt=0,St=0),V!==null?(It=V.x,Lt=V.y):(It=0,Lt=0);let Et=Ft.convert(N.format),ce=Ft.convert(N.type);T.setTexture2D(N,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let pe=I.getParameter(I.UNPACK_ROW_LENGTH),ve=I.getParameter(I.UNPACK_IMAGE_HEIGHT),tn=I.getParameter(I.UNPACK_SKIP_PIXELS),ae=I.getParameter(I.UNPACK_SKIP_ROWS),Tt=I.getParameter(I.UNPACK_SKIP_IMAGES),Ne=S.isCompressedTexture?S.mipmaps[U]:S.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ne.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,St),S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,U,It,Lt,st,dt,Et,ce,Ne.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,U,It,Lt,Ne.width,Ne.height,Et,Ne.data):I.texSubImage2D(I.TEXTURE_2D,U,It,Lt,st,dt,Et,ce,Ne),I.pixelStorei(I.UNPACK_ROW_LENGTH,pe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve),I.pixelStorei(I.UNPACK_SKIP_PIXELS,tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt),U===0&&N.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(S,N,H=null,V=null,U=0){S.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0);let st,dt,bt,St,It,Lt,Et,ce,pe,ve=S.isCompressedTexture?S.mipmaps[U]:S.image;H!==null?(st=H.max.x-H.min.x,dt=H.max.y-H.min.y,bt=H.max.z-H.min.z,St=H.min.x,It=H.min.y,Lt=H.min.z):(st=ve.width,dt=ve.height,bt=ve.depth,St=0,It=0,Lt=0),V!==null?(Et=V.x,ce=V.y,pe=V.z):(Et=0,ce=0,pe=0);let tn=Ft.convert(N.format),ae=Ft.convert(N.type),Tt;if(N.isData3DTexture)T.setTexture3D(N,0),Tt=I.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)T.setTexture2DArray(N,0),Tt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let Ne=I.getParameter(I.UNPACK_ROW_LENGTH),le=I.getParameter(I.UNPACK_IMAGE_HEIGHT),pn=I.getParameter(I.UNPACK_SKIP_PIXELS),Gi=I.getParameter(I.UNPACK_SKIP_ROWS),en=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,St),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt),S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Tt,U,Et,ce,pe,st,dt,bt,tn,ae,ve.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Tt,U,Et,ce,pe,st,dt,bt,tn,ve.data):I.texSubImage3D(Tt,U,Et,ce,pe,st,dt,bt,tn,ae,ve),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,le),I.pixelStorei(I.UNPACK_SKIP_PIXELS,pn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,en),U===0&&N.generateMipmaps&&I.generateMipmap(Tt),Ct.unbindTexture()},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ct.unbindTexture()},this.resetState=function(){R=0,A=0,E=null,Ct.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===uc?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===Oo?"display-p3":"srgb"}};var _o=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new P,or=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Su=new P,Au=new jt,Eu=new jt,Jx=new P,Tu=new Rt,Xr=new P,Oa=new rn,Ru=new Rt,Fa=new Ui,vo=class extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new Rt,this.bindMatrixInverse=new Rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new We),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xr),this.boundingSphere.expandByPoint(Xr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),t.ray.intersectsSphere(Oa)!==!1&&(Ru.copy(i).invert(),Fa.copy(t.ray).applyMatrix4(Ru),!(this.boundingBox!==null&&Fa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Au.fromBufferAttribute(i.attributes.skinIndex,t),Eu.fromBufferAttribute(i.attributes.skinWeight,t),Su.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Eu.getComponent(r);if(o!==0){let a=Au.getComponent(r);Tu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Jx.copy(Su).applyMatrix4(Tu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ar=class extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}},ws=class extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ve,h=Ve,f,u){super(null,o,a,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cu=new Rt,$x=new Rt,yo=class s{constructor(t=[],e=[]){this.uuid=Mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Rt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Rt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:$x;Cu.multiplyMatrices(a,e[r]),Cu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ws(e,t,t,un,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ar),this.bones.push(o),this.boneInverses.push(new Rt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},bn=class extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new Rt,Pu=new Rt,qr=[],Iu=new We,Qx=new Rt,Ws=new Ot,Xs=new rn,Qe=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new We),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Iu.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Xs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rs),Pu.multiplyMatrices(n,rs),Ws.matrixWorld=Pu,Ws.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){let l=qr[o];l.instanceId=r,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(i*this.count),i,this.count,ac,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lr=class extends on{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mo=new P,bo=new P,Lu=new Rt,qs=new Ui,Yr=new rn,Ba=new P,Du=new P,Ss=class extends _e{constructor(t=new xe,e=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Mo.fromBufferAttribute(e,i-1),bo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Mo.distanceTo(bo);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Lu.copy(i).invert(),qs.copy(t.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),v=Kr(this,t,qs,l,g,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Kr(this,t,qs,l,x,m);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Kr(this,t,qs,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=Kr(this,t,qs,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kr(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Mo.fromBufferAttribute(o,i),bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Mo,bo,Ba,Du)>n)return;Ba.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ba);if(!(l<t.near||l>t.far))return{distance:l,point:Du.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Nu=new P,Uu=new P,As=class extends Ss{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Nu.fromBufferAttribute(e,i),Uu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nu.distanceTo(Uu);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wo=class extends Ss{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},cr=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new Rt,Hl=new Ui,Zr=new rn,jr=new P,Es=class extends _e{constructor(t=new xe,e=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Ou.copy(i).invert(),Hl.copy(t.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);jr.fromBufferAttribute(f,m),Fu(jr,m,l,i,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)jr.fromBufferAttribute(f,p),Fu(jr,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fu(s,t,e,n,i,r,o){let a=Hl.distanceSqToPoint(s);if(a<e){let l=new P;Hl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function y(){let M=new P,R=new P,A=0,E=(e-t)/n;for(let C=0;C<=r;C++){let L=[],_=C/r,w=_*(e-t)+t;for(let O=0;O<=i;O++){let B=O/i,z=B*l+a,J=Math.sin(z),G=Math.cos(z);R.x=w*J,R.y=-_*n+m,R.z=w*G,f.push(R.x,R.y,R.z),M.set(J,E,G).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-_),L.push(p++)}x.push(L)}for(let C=0;C<i;C++)for(let L=0;L<r;L++){let _=x[L][C],w=x[L+1][C],O=x[L+1][C+1],B=x[L][C+1];t>0&&(h.push(_,w,B),A+=3),e>0&&(h.push(w,O,B),A+=3)}c.addGroup(g,A,0),g+=A}function v(M){let R=p,A=new qt,E=new P,C=0,L=M===!0?t:e,_=M===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,m*_,0),u.push(0,_,0),d.push(.5,.5),p++;let w=p;for(let O=0;O<=i;O++){let z=O/i*l+a,J=Math.cos(z),G=Math.sin(z);E.x=L*G,E.y=m*_,E.z=L*J,f.push(E.x,E.y,E.z),u.push(0,_,0),A.x=J*.5+.5,A.y=G*.5*_+.5,d.push(A.x,A.y),p++}for(let O=0;O<i;O++){let B=R+O,z=w+O;M===!0?h.push(z,z+1,B):h.push(z+1,z,B),C+=3}c.addGroup(g,C,M===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var So=class s extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/i,d=new P,p=new qt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,M=y+n+1,R=y+n+2,A=y+1;a.push(v,M,A),a.push(M,R,A)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ao=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let A=R/e;f.x=-t*Math.cos(i+A*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(i+A*r)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(A+M,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=h[g][y+1],M=h[g][y],R=h[g+1][y],A=h[g+1][y+1];(g!==0||o>0)&&d.push(v,M,A),(g!==n-1||l<Math.PI)&&d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},an=class extends Pn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Jr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function t_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function e_(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Bu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function xf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-n;break;case Nh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*n-e;break;case Nh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+y*o[c+R]+v*o[l+R]+M*o[f+R];return r}},Gl=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Wl=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xs:e=this.InterpolantFactoryMethodDiscrete;break;case _s:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&t_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=_s;var xi=class extends fn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=xs;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends fn{};Eo.prototype.ValueTypeName="color";var Yn=class extends fn{};Yn.prototype.ValueTypeName="number";var Xl=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},Kn=class extends fn{InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends fn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=xs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends fn{};Zn.prototype.ValueTypeName="vector";var To=class{constructor(t="",e=-1,n=[],i=Ed){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(i_(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=e_(l);l=Bu(l,1,h),c=Bu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Yn(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,p,x){if(d.length!==0){let m=[],g=[];xf(d,m,g,p),m.length!==0&&x.push(new f(u,m,g))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let f=0;f<c.length;f++){let u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let x=0;x<u[p].morphTargets.length;x++)d[u[p].morphTargets[x]]=-1;for(let x in d){let m=[],g=[];for(let y=0;y!==u[p].morphTargets.length;++y){let v=u[p];m.push(v.time),g.push(v.morphTarget===x?1:0)}i.push(new Yn(".morphTargetInfluence["+x+"]",m,g))}l=d.length*o}else{let d=".bones["+e[f].name+"]";n(Zn,d+".position",u,"pos",i),n(Kn,d+".quaternion",u,"rot",i),n(Zn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function n_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yn;case"vector":case"vector2":case"vector3":case"vector4":return Zn;case"color":return Eo;case"quaternion":return Kn;case"bool":case"boolean":return xi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function i_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=n_(s.type);if(s.times===void 0){let e=[],n=[];xf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var fi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ql=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},s_=new ql,jn=class{constructor(t){this.manager=t!==void 0?t:s_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bn={},Yl=class extends Error{constructor(t,e){super(t),this.response=e}},hr=class extends jn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=fi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Bn[t]!==void 0){Bn[t].push({onLoad:e,onProgress:n,onError:i});return}Bn[t]=[],Bn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Bn[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){y();function y(){f.read().then(({done:v,value:M})=>{if(v)g.close();else{x+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let A=0,E=h.length;A<E;A++){let C=h[A];C.onProgress&&C.onProgress(R)}g.enqueue(M),y()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Yl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{fi.add(t,c);let h=Bn[t];delete Bn[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Bn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Bn[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Kl=class extends jn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=er("img");function l(){h(),fi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ro=class extends jn{constructor(t){super(t)}load(t,e,n,i){let r=new Ue,o=new Kl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ts=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Co=class extends Ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ka=new Rt,ku=new P,zu=new P,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zl=class extends ur{constructor(){super(new Ae(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=vs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Po=class extends Ts{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Hu=new Rt,Ys=new P,za=new P,jl=class extends ur{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),za.copy(n.position),za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu)}},Io=class extends Ts{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Jl=class extends ur{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Lo=class extends jn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),fi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});fi.add(t,l),r.manager.itemStart(t)}};var pc="\\[\\]\\.:\\/",r_=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",o_="[^"+pc.replace("\\.","")+"]",a_=/((?:WC+[\/:])*)/.source.replace("WC",mc),l_=/(WCOD+)?/.source.replace("WCOD",o_),c_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),h_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),u_=new RegExp("^"+a_+l_+c_+h_+"$"),f_=["material","materials","bones","map"],$l=class{constructor(t,e,n){let i=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r_,"")}static parseTrackName(t){let e=u_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);f_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=$l;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ev=new Float32Array(1);var Vu=new Rt,Do=class{constructor(t,e,n=0,i=1/0){this.ray=new Ui(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(t,e=!0,n=[]){return Ql(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ql(t[i],this,n,e);return n.sort(Gu),n}};function Gu(s,t){return s.distance-t.distance}function Ql(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ql(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);var nt={title:"Dinosaur Fossil Dig",sub:"Free the bones, fill the museum",loading:"Shaking the sand out of the brushes",failed:"The game could not load. Please refresh the page",start:"Start digging",go:"Keep going",today:"Today’s dig",dexB:"Fossils",shopB:"Gear",listB:"Dig log",hallB:"Visit museum",begin:"Go dig",back:"Back",next:"Next dig",home:"Home",retry:"Try again",close:"Close",pause:"Break time",resume:"Keep digging",quit:"Leave the dig",saved:"Your dig is saved up to here",pauseL:"Pause",coin:"{n} tickets",stars:"{n} of 3 stars",whole:"Intact",cover:["Tent","Pack up"],coverKey:"T",tool:{pick:"Pick",chisel:"Chisel",brush:"Brush",air:"Blower",plast:"Plaster",scan:"Scan"},crack:["Oh no, a crack","Go gently","You hit the bone"],covered:"Safe and dry",tight:"A perfect fit",bump:"Bump",notHere:"Not that one",landed:"Soft landing",part:{"skull,jaw":"Skull","skull,jaw,neck":"Skull and neck",neck:"Neck",torso:"Ribs",armR:"Front leg",armL:"Front leg","armL,armR":"Front legs",legL:"Back leg",legR:"Back leg","legL,legR":"Back legs",hip:"Hips","hip,tail":"Hips and tail",tail:"Tail",plates:"Back plates",nest:"Nest of eggs",egg:"Dinosaur egg",baby:"Baby dinosaur",feather:"Feather print",print:"Footprint"},fin:{torso:"Ribs",armL:"Front flipper",armR:"Front flipper",legL:"Back flipper",legR:"Back flipper"},hint:{dig:["Press and rub the rock to dig","Hold the mouse button and move to dig"],white:["When the soil changes color, use the brush","When the soil changes color, use the brush (key 2)"],brush:["Rub the bone to sweep off the last soil","Rub the bone to sweep off the last soil"],chisel:["The chisel shaves a little, even near bone","The chisel shaves a little, even near bone (key 2)"],storm:["Sandstorm coming. Put up the tent","Sandstorm coming. Press T for the tent"],rain:["Rain is coming. Plaster the bones first","Rain is coming. Plaster the bones first"],tide:["The tide is coming in. Put up the tent","The tide is coming in. Press T for the tent"],plaster:["Cover the bare bone with plaster","Cover the bare bone with plaster"],plfirst:["Uncover the whole bone before you plaster","Uncover the whole bone before you plaster"],prints:["The next footprint is over there","The next footprint is over there"],fragile:["Eggs are fragile. Use the brush a lot","Eggs are fragile. Use the brush a lot"],air:["The blower clears loose dust in one go","The blower clears loose dust in one go"],scan:["Use Scan to see bones under the ground","Use Scan to see bones under the ground"],snow:["Break frozen ground with the chisel","Break frozen ground with the chisel"],sort:["Two animals are tangled together here","Two animals are tangled together here"],crane:["Drag sideways and let go over the truck","Drag sideways, let go over the truck (arrows, Space)"],swing:["Let go when it stops swinging","Let go when it stops swinging"],put:["Drag the bone to the glowing spot","Drag the bone to the glowing spot"],sortput:["Which dinosaur does this bone belong to?","Which dinosaur does this bone belong to?"]},sk:{raptor:"Swift hunter",stego:"Plated dinosaur",brachio:"Long-necked giant",trice:"Three-horned dinosaur",tyran:"Great hunter",elasmo:"Long-necked sea reptile"},up:(s,t)=>t==="elasmo"?"The "+s.toLowerCase()+" hangs from the ceiling":"The "+s.toLowerCase()+" is standing",eggsUp:"The nest is safe in its glass case",partsUp:"{b} of {a} parts are up",dayUp:"Sent to the lab",night:"Opening night",nightEnd:"All six places are filled",places:{desert:"Red desert",river:"River cliffs",snow:"Snowy plateau",coast:"Seashore"},director:"Director Bae",driver:"Guman, truck driver",jobs:{j1:["The first bone","All six stands in our museum are empty. Someone saw the tip of a bone in the desert, so let’s go and look.","A small skull. The teeth are still sharp."],j2:["Sandstorm","The rest of the same dinosaur is close by. It is windy out there, so bring the tent.","Our first dinosaur is up. One child came back to look at it three times."],j3:["A nest of eggs","Round things are turning up in a row, deep in the desert. If they are eggs, use the brush and take your time.","There was a baby curled up inside the nest."],j4:["Before the rain","It rains a lot at the river cliffs. Wrap any bare bone in plaster before you bring it home.","Guman put blankets over the plaster blocks for the drive."],j5:["Plates and feathers","The back plates are buried in layers. There is a feather print beside them, so take the blower.","The plated dinosaur is up. Counting its plates took half a day."],j6:["Deep down","Nothing shows on the surface. Use Scan to choose where to dig.","One leg bone is taller than a grown-up."],j7:["Crane day","Ribs and a very long neck. Nobody can lift those by hand, so I called a crane.","The neck almost touches the ceiling. We had to move the front desk."],j8:["Three horns","A horn turned up while they were clearing snow on the plateau. Break the frozen ground with the chisel.","All three horns arrived in one piece."],j9:["Tangled pair","Another dinosaur’s bones are mixed in with the three-horned one. Bring them back and we will sort them out.","The three-horned dinosaur is up. The spare bones belong to a great hunter."],j10:["The big head","The owner of those spare bones is just up the slope. Its skull is the biggest thing we will ever dig up.","One tooth is longer than my hand. The line started before we opened."],j11:["Trail of footprints","Footprints show when the tide goes out. Follow them to the flippers of a sea reptile.","The footprints stop at the water. It must have started swimming there."],j12:["The last place","The last place is on the ceiling. It is for a sea reptile, not a dinosaur. Once it is up, we open the doors.","Tonight the museum doors are wide open."],day:["Today’s dig","A brand new spot. Dig for one day, then send it all to the lab.","The lab says thank you."]},note:{1:"When Director Bae built this place, she made the stands first.",2:"One stand is filled. Guman took a photo in front of it.",4:"Guman drives with six blankets in the back of the truck.",7:"The director had the stand cut to the right size. That was thirty years ago.",9:"Children line up to count the horns.",11:"One place left. The director is polishing the ceiling hook.",12:"After closing, the director moved a chair to the middle of the hall and sat down."},pay:"Earned today",findY:"You found the small fossil too",findN:"One small fossil is still hiding there",newDex:"New in your fossil book: {n}",rank:"New rank: {r}",ranks:["Trainee digger","Digger","Careful digger","Senior digger","Dig leader","Pillar of the museum"],shopT:"Gear shed",have:"Owned",money:"Not enough tickets",dexT:"Fossil book",dexS:"{n} / 16",unknown:"Not found yet",ups:{pick:["Steel pick","Breaks off bigger chunks"],brush:["Wide horsehair brush","Sweeps a wider path"],tent:["Double tent","Keeps snow off and has a lamp"],chisel:["Brass hammer and chisel","Cuts deeper"],plast:["Big plaster bucket","Spreads and sets faster"],scan:["Deep detector","Bones stay visible longer"],air:["Foot-pump blower","Blows a wider patch"],truck:["Padded truck bed","Makes crane drops easier"],light:["Museum lights","A beam of light for every skeleton"],base:["Brass stands","A golden rim for every stand"]},dex:{raptor:["Swift hunter","Lived in the Late Cretaceous. It had a curved, sickle-shaped claw on each back foot."],eggs:["Nest of eggs","The eggs were laid in a ring."],stego:["Plated dinosaur","Lived in the Late Jurassic. Two rows of plates stood along its back."],brachio:["Long-necked giant","Lived in the Late Jurassic. Its front legs were longer than its back legs."],trice:["Three-horned dinosaur","Lived in the Late Cretaceous. It ate plants."],tyran:["Great hunter","Lived in the Late Cretaceous. It had two fingers on each hand."],elasmo:["Long-necked sea reptile","Not a dinosaur. It swam with four flippers."],print:["Footprint","Pressed into wet ground that later hardened."],feather:["Feather print","The feather is gone. Only its print is left."],leaf:["Leaf","Even the veins are pressed into the stone."],tooth:["Tooth","Meat-eating dinosaurs grew new teeth when old ones fell out."],cone:["Pine cone","Turned to stone all the way through."],fish:["Fish","Buried in the mud of a riverbed."],copro:["Fossil dung","It shows what the animal ate."],amber:["Insect in amber","An insect trapped in tree resin."],ammon:["Ammonite","A sea animal with a coiled shell."]}};function vf(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new xe,c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=_f(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let p=_f(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function _f(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new re(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function gc(s,t){if(t===sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===dr||t===Uo){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===dr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Bo=class extends jn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new wc(e)}),this.register(function(e){return new Sc(e)}),this.register(function(e){return new Dc(e)}),this.register(function(e){return new Nc(e)}),this.register(function(e){return new Uc(e)}),this.register(function(e){return new Ec(e)}),this.register(function(e){return new Tc(e)}),this.register(function(e){return new Rc(e)}),this.register(function(e){return new Cc(e)}),this.register(function(e){return new bc(e)}),this.register(function(e){return new Pc(e)}),this.register(function(e){return new Ac(e)}),this.register(function(e){return new Lc(e)}),this.register(function(e){return new Ic(e)}),this.register(function(e){return new yc(e)}),this.register(function(e){return new Oc(e)}),this.register(function(e){return new Fc(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=vi.extractUrlBase(t);o=vi.resolveURL(c,this.path)}else o=vi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new hr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Sf){try{o[Yt.KHR_BINARY_GLTF]=new Bc(t)}catch(f){i&&i(f);return}r=JSON.parse(o[Yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xc(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case Yt.KHR_MATERIALS_UNLIT:o[f]=new Mc;break;case Yt.KHR_DRACO_MESH_COMPRESSION:o[f]=new kc(r,this.dracoLoader);break;case Yt.KHR_TEXTURE_TRANSFORM:o[f]=new zc;break;case Yt.KHR_MESH_QUANTIZATION:o[f]=new Hc;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function d_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var Yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yc=class{constructor(t){this.parser=t,this.name=Yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new wt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Le);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Rs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Io(h),c.distance=f;break;case"spot":c=new Po(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,$n(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Mc=class{constructor(){this.name=Yt.KHR_MATERIALS_UNLIT}getMaterialType(){return $e}extendParams(t,e,n){let i=[];t.color=new wt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Le),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,ke))}return Promise.all(i)}},bc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},wc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new qt(a,a)}return Promise.all(r)}},Sc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ac=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ec=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new wt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Le)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ke)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Tc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Rc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new wt().setRGB(a[0],a[1],a[2],Le),Promise.all(r)}},Cc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Pc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new wt().setRGB(a[0],a[1],a[2],Le),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ke)),Promise.all(r)}},Ic=class{constructor(t){this.parser=t,this.name=Yt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Lc=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Dc=class{constructor(t){this.parser=t,this.name=Yt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Nc=class{constructor(t){this.parser=t,this.name=Yt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Uc=class{constructor(t){this.parser=t,this.name=Yt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Oc=class{constructor(t){this.name=Yt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}},Fc=class{constructor(t){this.name=Yt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==dn.TRIANGLES&&c.mode!==dn.TRIANGLE_STRIP&&c.mode!==dn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let x=new Rt,m=new P,g=new Ie,y=new P(1,1,1),v=new Qe(p.geometry,p.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,x.compose(m,g,y));for(let M in l)if(M==="_COLOR_0"){let R=l[M];v.instanceColor=new bn(R.array,R.itemSize,R.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&p.geometry.setAttribute(M,l[M]);_e.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Sf="glTF",pr=12,yf={JSON:1313821514,BIN:5130562},Bc=class{constructor(t){this.name=Yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Sf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-pr,r=new DataView(t,pr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===yf.JSON){let c=new Uint8Array(t,pr+o,a);this.content=n.decode(c)}else if(l===yf.BIN){let c=pr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kc=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Yt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=Gc[h]||h.toLowerCase();a[f]=o[h]}for(let h in t.attributes){let f=Gc[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[t.attributes[h]],d=Ps[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}f(d)},a,c,Le,u)})})}},zc=class{constructor(){this.name=Yt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Hc=class{constructor(){this.name=Yt.KHR_MESH_QUANTIZATION}},ko=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,f=(n-e)/h,u=f*f,d=u*f,p=t*c,x=p-c,m=-2*d+3*u,g=d-u,y=1-m,v=g-u+f;for(let M=0;M!==a;M++){let R=o[x+M+a],A=o[x+M+l]*h,E=o[p+M+a],C=o[p+M]*h;r[M]=y*R+v*A+m*E+g*C}return r}},p_=new Ie,Vc=class extends ko{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return p_.fromArray(r).normalize().toArray(r),r}},dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mf={9728:Ve,9729:He,9984:ic,9985:Zs,9986:os,9987:hn},bf={33071:Hn,33648:Qs,10497:Gn},xc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:_s,STEP:xs},_c={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),s.DefaultMaterial}function Bi(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function $n(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function x_(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let f=t[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let f=t[c];if(n){let u=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){let u=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function __(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v_(s){let t,e=s.extensions&&s.extensions[Yt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+vc(e.attributes):t=s.indices+":"+vc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+vc(s.targets[n]);return t}function vc(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Wc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function y_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var M_=new Rt,Xc=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new d_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ro(this.options.manager):this.textureLoader=new Lo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Bi(r,a,i),$n(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Yt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(vi.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=xc[i.type],a=Ps[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new re(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xc[i.type],c=Ps[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(d&&d!==f){let g=Math.floor(u/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,v=e.cache.get(y);v||(x=new c(a,g*d,i.count*d/h),v=new rr(x,d/h),e.cache.add(y,v)),m=new or(v,l,u%d/h,p)}else a===null?x=new c(i.count*l):x=new c(a,u,i.count*l),m=new re(x,l,p);if(i.sparse!==void 0){let g=xc.SCALAR,y=Ps[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,R=new y(o[1],v,i.sparse.count*g),A=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new re(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=R.length;E<C;E++){let L=R[E];if(m.setX(L,A[E*l]),l>=2&&m.setY(L,A[E*l+1]),l>=3&&m.setZ(L,A[E*l+2]),l>=4&&m.setW(L,A[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Mf[u.magFilter]||He,h.minFilter=Mf[u.minFilter]||hn,h.wrapS=bf[u.wrapS]||Gn,h.wrapT=bf[u.wrapT]||Gn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let p=u;e.isImageBitmapLoader===!0&&(p=function(x){let m=new Ue(x);m.needsUpdate=!0,u(m)}),e.load(vi.resolveURL(f,r.path),p,void 0,d)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),$n(f,o),f.userData.mimeType=o.mimeType||y_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Yt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new cr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new lr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Pn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[Yt.KHR_MATERIALS_UNLIT]){let f=i[Yt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,e))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new wt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Le),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",f.baseColorTexture,ke)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=_n);let h=r.alphaMode||_c.OPAQUE;if(h===_c.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===_c.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==$e&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==$e&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==$e){let f=r.emissiveFactor;a.emissive=new wt().setRGB(f[0],f[1],f[2],Le)}return r.emissiveTexture!==void 0&&o!==$e&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,ke)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),$n(f,r),e.associations.set(f,{materials:t}),r.extensions&&Bi(i,f,r),f})}createUniqueName(t){let e=fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return wf(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=v_(c),f=i[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[Yt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=wf(new xe,c,e),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?g_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],m=o[d],g,y=c[d];if(m.mode===dn.TRIANGLES||m.mode===dn.TRIANGLE_STRIP||m.mode===dn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new vo(x,y):new Ot(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===dn.TRIANGLE_STRIP?g.geometry=gc(g.geometry,Uo):m.mode===dn.TRIANGLE_FAN&&(g.geometry=gc(g.geometry,dr));else if(m.mode===dn.LINES)g=new As(x,y);else if(m.mode===dn.LINE_STRIP)g=new Ss(x,y);else if(m.mode===dn.LINE_LOOP)g=new wo(x,y);else if(m.mode===dn.POINTS)g=new Es(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&__(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),$n(g,r),m.extensions&&Bi(i,g,m),e.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)e.associations.set(f[d],{meshes:t,primitives:d});if(f.length===1)return r.extensions&&Bi(i,f[0],r),f[0];let u=new ge;r.extensions&&Bi(i,u,r),e.associations.set(u,{meshes:t});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ae(lf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),$n(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new Rt;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new yo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],x=f[3],m=f[4],g=[];for(let y=0,v=u.length;y<v;y++){let M=u[y],R=d[y],A=p[y],E=x[y],C=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let L=n._createAnimationTracks(M,R,A,E,C);if(L)for(let _=0;_<L.length;_++)g.push(L[_])}return new To(r,void 0,g)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,M_)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ar:c.length>1?h=new ge:c.length===1?h=c[0]:h=new _e,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),$n(h,r),r.extensions&&Bi(n,h,r),r.matrix!==void 0){let f=new Rt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new ge;n.name&&(r.name=i.createUniqueName(n.name)),$n(r,n),n.extensions&&Bi(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);let c=h=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof on||u instanceof Ue)&&f.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];yi[r.path]===yi.weights?t.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(yi[r.path]){case yi.weights:c=Yn;break;case yi.rotation:c=Kn;break;case yi.position:case yi.scale:c=Zn;break;default:switch(n.itemSize){case 1:c=Yn;break;case 2:case 3:default:c=Zn;break}break}let h=i.interpolation!==void 0?m_[i.interpolation]:_s,f=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){let p=new c(l[u]+"."+yi[r.path],e.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Wc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Kn?Vc:ko;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b_(s,t,e){let n=t.attributes,i=new We;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=Wc(Ps[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=e.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let x=Wc(Ps[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wf(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Gc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ee.workingColorSpace!==Le&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ee.workingColorSpace}" not supported.`),$n(s,t),b_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?x_(s,t.targets,e):s})}var w_=globalThis.pogl,S_=(s,t)=>w_?.asset?.(s)||`assets/${s}.${t}`,Qn=s=>new wt(s),mr=(s=0,t=0,e=0)=>new P(s,t,e),ti={desert:{d:[-9,6.2,5],sc:"#ffc98a",si:4,top:"#5f8fbf",hor:"#ffd9a4",cl:"#fff0d8",hs:"#cfdcf0",hg:"#a5623c",hi:.8,fog:["#f0c290",40,190],tilt:46,c:["#d98f54","#b45a30","#7c3a26","#8f6d5c"],band:["#c4683a","#8f4129","#e3b27c"],air:1},river:{d:[-7,8,7],sc:"#fff0cc",si:3.3,top:"#5a8fb4",hor:"#d9e6dc",cl:"#ffffff",hs:"#d8e8f0",hg:"#6b6a48",hi:.9,fog:["#c9d8cc",34,150],tilt:60,c:["#8d7a55","#75603e","#5a5648","#716a6c"],band:["#8a7f62","#5f5b4a","#aca07c"],air:2},snow:{d:[-8,5.4,6],sc:"#ffe6cc",si:3,top:"#4d79b0",hor:"#e4e2ea",cl:"#ffffff",hs:"#cfe0f8",hg:"#8c94a8",hi:1,fog:["#d5dcea",30,140],tilt:38,c:["#f2f5fa","#7d8390","#4f525e","#8a7766"],band:["#6d7280","#4c505c","#eef2f8"],air:3},coast:{d:[8,6,6],sc:"#ffe2b0",si:3.4,top:"#3f88b8",hor:"#f4dfc4",cl:"#ffffff",hs:"#cfe6f2",hg:"#7c7a62",hi:.9,fog:["#dfe0d0",40,190],tilt:26,c:["#d9c69a","#7d8a80","#56636a","#84735f"],band:["#8a8f80","#5e6a6c","#cfc6a0"],air:1},hall:{d:[-7,11,6],sc:"#ffe9c6",si:2.3,top:"#4f7391",hor:"#c9b48c",cl:"#d9c9a8",hs:"#e9d8bc",hg:"#55402c",hi:.36,fog:["#c9b796",60,220],tilt:0,c:["#fff","#fff","#fff","#fff"],band:["#fff","#fff","#fff"]},night:{d:[-5,12,8],sc:"#ffcf8e",si:2.7,top:"#0a1024",hor:"#27304e",cl:"#2a3658",hs:"#55679c",hg:"#4a3222",hi:.7,fog:["#141a30",40,170],tilt:0,c:["#fff","#fff","#fff","#fff"],band:["#fff","#fff","#fff"]}};function A_(){let t=new Float32Array(65536),e=new Float32Array(256*256),n=(l,c,h,f)=>{let u=Math.sin((l+f)%f*127.1+(c+f)%f*311.7+h*74.7)*43758.5;return u-Math.floor(u)},i=(l,c,h,f)=>{let u=Math.floor(l),d=Math.floor(c),p=l-u,x=c-d;return p=p*p*(3-2*p),x=x*x*(3-2*x),(n(u,d,h,f)*(1-p)+n(u+1,d,h,f)*p)*(1-x)+(n(u,d+1,h,f)*(1-p)+n(u+1,d+1,h,f)*p)*x};for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=0,f=.5;for(let u=4,d=0;u<=64;u*=2,d++)h+=i(c/256*u,l/256*u,d,u)*f,f*=.55;e[l*256+c]=h,t[l*256+c]=i(c/256*16,l/256*16,9,16)*.4+i(c/256*40,l/256*40,10,40)*.35+i(c/256*96,l/256*96,11,96)*.25}let r=new Uint8Array(256*256*4),o=(l,c)=>t[(c+256)%256*256+(l+256)%256];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=(l*256+c)*4;r[h]=128+(o(c-1,l)-o(c+1,l))*300,r[h+1]=128+(o(c,l-1)-o(c,l+1))*300,r[h+2]=o(c,l)*255,r[h+3]=Math.min(255,e[l*256+c]*230)}let a=new ws(r,256,256);return a.wrapS=a.wrapT=Gn,a.magFilter=He,a.minFilter=hn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}async function Af(s,t,e){let n=new Bo,i=new sr,r=new Map,o=F=>(r.has(F)||r.set(F,pogl.need(F).then(()=>n.loadAsync(S_(F,"glb"))).then(Y=>(Y.scene.updateMatrixWorld(!0),Y.scene)).catch(Y=>{throw r.delete(F),Y})),r.get(F));s.shadowMap.enabled=!0,s.shadowMap.type=e?Wu:ec,s.shadowMap.autoUpdate=!1;let a=new Rs("#fff",3),l=new Co("#fff","#888",1);a.castShadow=!0,a.shadow.mapSize.setScalar(e?512:t?1024:2048),a.shadow.bias=-4e-4,a.shadow.normalBias=.022,i.add(a,a.target,l),i.fog=new _o("#fff",50,220);let c={value:0},h=A_(),f={value:mr(1,1,1)},u={value:new jt(0,0,5,0)},d=(F={})=>{let Y=new Pn({vertexColors:!0,envMapIntensity:.75,...F});return Y.u={gleam:{value:0},al:{value:0},old:{value:0},time:c,spot:u,lampc:f,tint:{value:new jt(1,1,1,0)}},Y.onBeforeCompile=Z=>{Object.assign(Z.uniforms,Y.u),Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
uniform float al,time;varying vec3 op;varying vec2 wx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
op=position;if(al>0.){float q=position.x*.7;transformed.z+=al*sin(q-time*1.7)*(.05+.018*abs(position.x))*1.6;transformed.y+=al*sin(time*2.3+q*.6)*.05;}vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wx=(modelMatrix*wq).xz;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
uniform float gleam,time,old;uniform vec4 tint,spot;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}uniform vec3 lampc;varying vec3 op;varying vec2 wx;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,tint.rgb,tint.a);if(vColor.a<.12)diffuseColor.rgb*=lampc;if(old>0.){vec3 q=op*1.6;float a=n3(q),b=n3(q*vec3(3.,5.,4.)),c=abs(n3(q*1.7+7.)-.5);float hi=n3(q*2.2+vec3(.0,.16,.16))-n3(q*2.2);diffuseColor.rgb*=(.72+.42*a+.22*b+hi*1.5)*mix(1.-.42*smoothstep(.42,.72,n3(q*1.3+3.)),1.,smoothstep(.0,.026,c));}`).replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.82:sf>.62?.42:sf>.37?.36:sf>.12?.08:.4;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.8:0.;").replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*1.1*lampc;if(gleam>0.)totalEmissiveRadiance+=vec3(1.,.8,.45)*(gleam*.12+smoothstep(.16,.0,abs(fract((op.x+op.y)*.16+.5-gleam*1.4)-.5))*sin(gleam*3.14)*.9);").replace("#include <opaque_fragment>",`diffuseColor.a=opacity;if(spot.w>0.){float q=smoothstep(1.3,.45,length((wx-spot.xy)*vec2(1.,1.5))/spot.z);outgoingLight*=mix(vec3(1.),mix(vec3(.07,.085,.12),vec3(1.5,1.3,1.02),q),spot.w);float rf=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.2);outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.52)*(rf*1.5+.12)*q*spot.w;}
#include <opaque_fragment>`)},Y.customProgramCacheKey=()=>"bone",Y},p=d(),x=(F,Y=!0,Z=!0)=>(F.traverse(lt=>{lt.isMesh&&(lt.material=p,lt.castShadow=Y,lt.receiveShadow=Z)}),F),m=new Ee({transparent:!0,depthWrite:!1,uniforms:{time:c,a:{value:1},col:{value:Qn("#ffd98a")}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=1.-abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying float f;uniform float time,a;uniform vec3 col;void main(){gl_FragColor=vec4(col,(.1+.75*f*f)*a*(.8+.2*sin(time*4.)));
#include <colorspace_fragment>
}`}),g={top:{value:Qn("#fff")},hor:{value:Qn("#fff")},cc:{value:Qn("#fff")},sd:{value:mr(0,1,0)},sc:{value:Qn("#fff")},lum:{value:1},time:c},y=new Ot(new Ao(230,32,20),new Ee({side:Ge,depthWrite:!1,fog:!1,uniforms:g,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,cc,sd,sc;uniform float lum,time;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.7));vec2 q=vec2(v.x*2.2,y*9.)+vec2(time*.004,0.);float f=n(q)*.5+n(q*vec2(2.3,2.)+3.)*.3+n(q*vec2(5.,4.)+9.)*.2;float k=smoothstep(.5,.78,f)*smoothstep(.02,.12,y)*smoothstep(.75,.3,y);float s=max(dot(v,sd),0.);c=mix(c,cc,k*.65);c+=sc*(pow(s,7.)*.22+pow(s,900.)*3.);gl_FragColor=vec4(c*lum,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));y.renderOrder=-1,y.frustumCulled=!1,i.add(y);let v=e?160:t?320:460,M=new Float32Array(v*3),R=new Float32Array(v*4),A=new Float32Array(v),E=Array.from({length:v},()=>({l:0,m:1,v:mr(),g:9,s:0,k:0,a:1})),C=new xe;C.setAttribute("position",new re(M,3)),C.setAttribute("col",new re(R,4)),C.setAttribute("size",new re(A,1));let L=new Ee({transparent:!0,depthWrite:!1,uniforms:{h:{value:700},nz:{value:h}},vertexShader:"attribute vec4 col;attribute float size;varying vec4 c;varying float r;uniform float h;void main(){c=col;r=size*9.+position.x;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*h/max(.2,-p.z),260.);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;varying float r;uniform sampler2D nz;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float n=texture2D(nz,gl_PointCoord*.35+vec2(floor(r*7.)*.13,floor(r*3.)*.37)).a;float a=c.a>.75?c.a*smoothstep(1.,.7,d):c.a*smoothstep(1.,0.,d)*smoothstep(.25,.75,n+.25*(1.-d));if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),_=new Es(C,L);_.frustumCulled=!1,_.renderOrder=6,i.add(_);let w=0,O=0,B=(F,Y,Z,lt,ut,Pt,Zt,Xt,I,De,Vt=9,Gt=0)=>{let Ct=w=(w+1)%v,Qt=E[Ct];Qt.l=Qt.m=Zt,Qt.v.set(lt,ut,Pt),Qt.g=Vt,Qt.s=Xt,Qt.k=Gt,Qt.a=De,M[Ct*3]=F,M[Ct*3+1]=Y,M[Ct*3+2]=Z,R[Ct*4]=I.r,R[Ct*4+1]=I.g,R[Ct*4+2]=I.b,O=1},z=F=>{if(O){O=0;for(let Y=0;Y<v;Y++){let Z=E[Y];if(Z.l<=0){A[Y]=0;continue}O=1,Z.l-=F;let lt=Math.max(0,Z.l/Z.m),ut=Math.exp(-F*(Z.g<2?2.4:.4));Z.v.x*=ut,Z.v.z*=ut,Z.v.y=Z.v.y*ut-Z.g*F,M[Y*3]+=Z.v.x*F,M[Y*3+1]+=Z.v.y*F,M[Y*3+2]+=Z.v.z*F,A[Y]=Z.s+Z.k*(1-lt),R[Y*4+3]=Z.a>.75?Z.a:Z.a*Math.min(1,lt*1.6)*Math.min(1,(1-lt)*9+.3)}C.attributes.position.needsUpdate=C.attributes.col.needsUpdate=C.attributes.size.needsUpdate=!0}},J=e?120:t?260:420,G=new Float32Array(J*6),et=new Float32Array(J*2);for(let F=0;F<J;F++){let Y=Math.sin(F*12.9898)*43758.5%1,Z=Math.sin(F*78.233)*43758.5%1,lt=Math.sin(F*39.425)*43758.5%1;for(let ut=0;ut<2;ut++)G.set([Y,Z,lt],F*6+ut*3),et[F*2+ut]=ut}let W=new xe;W.setAttribute("position",new re(G,3)),W.setAttribute("e",new re(et,1));let rt=new Ee({transparent:!0,depthWrite:!1,uniforms:{time:c,c:{value:mr()},vel:{value:mr(0,-1,0)},ln:{value:.05},col:{value:Qn("#fff")},a:{value:0}},vertexShader:"attribute float e;uniform float time,ln;uniform vec3 c,vel;varying float k;void main(){vec3 b=vec3(13.,12.,12.);vec3 p=position*b+vel*time;p=mod(p+b,2.*b)-b+c;p-=vel*ln*e;k=1.-e*.8;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform vec3 col;uniform float a;varying float k;void main(){gl_FragColor=vec4(col,a*k);
#include <colorspace_fragment>
}`}),ot=new As(W,rt);ot.frustumCulled=!1,ot.renderOrder=7,ot.visible=!1,i.add(ot);let _t=new bs(s),Ht={},Jt=F=>{if(Ht[F])return Ht[F];let Y=ti[F],Z=new sr;Z.background=Qn(Y.hor).lerp(Qn(Y.top),.4);let lt=(ut,Pt,Zt,Xt,I,De,Vt)=>{let Gt=new Ot(new qn(ut,Pt),new $e({color:Qn(De).multiplyScalar(Vt),side:2}));Gt.position.set(Zt,Xt,I),Gt.lookAt(0,1,0),Z.add(Gt)};return lt(60,60,0,-5,0,Y.hg,.8),lt(7,6,Y.d[0]*1.2,Y.d[1],Y.d[2]*1.2,Y.sc,F==="night"?2:7),lt(16,6,8,5,-10,Y.hor,1.2),Ht[F]=_t.fromScene(Z,.02).texture},X={spot:u,scene:i,renderer:s,sun:a,hemi:l,sky:y,M:p,mk:d,ghostM:m,U:g,nz:h,time:c,puff:B,tickP:z,pm:L,glb:o,dress:x,air:ot,am:rt,look:null,slow:e,low:t,mergeGeometries:vf,part(F,Y){let Z=F.getObjectByName(Y);if(!Z)throw new Error("no "+Y);return Z},geo(F){let Y=(F.geometry.index,F.geometry.clone());for(let Z of["position","normal"]){let lt=Y.attributes[Z],ut=new Float32Array(lt.count*3);for(let Pt=0;Pt<lt.count;Pt++)ut[Pt*3]=lt.getX(Pt),ut[Pt*3+1]=lt.getY(Pt),ut[Pt*3+2]=lt.getZ(Pt);Y.setAttribute(Z,new re(ut,3))}return Y.applyMatrix4(F.matrixWorld),Y},light(F){if(X.look===F)return;X.look=F,u.value.w=0,F==="night"?f.value.set(.05,.09,.2):F==="hall"?f.value.set(.6,.6,.62):f.value.set(1,1,1);let Y=ti[F];g.top.value.set(Y.top),g.hor.value.set(Y.hor),g.cc.value.set(Y.cl),g.sd.value.set(...Y.d).normalize(),g.sc.value.set(Y.sc),a.color.set(Y.sc),l.color.set(Y.hs),l.groundColor.set(Y.hg),i.fog.near=Y.fog[1],i.fog.far=Y.fog[2],i.environment=Jt(F),X.bright(1)},bright(F,Y=0){let Z=ti[X.look];X.dim=F,a.intensity=Z.si*F,l.intensity=Z.hi*(.25+.75*F),i.environmentIntensity=.6*(.2+.8*F),g.lum.value=(.25+.75*F)*(1-.82*u.value.w),i.fog.color.set(Z.fog[0]).multiplyScalar(.25+.75*F),i.fog.near=Z.fog[1]*(1-Y*.9),i.fog.far=Z.fog[2]*(1-Y*.75)},focus(F,Y,Z,lt=5.6,ut=1){let Pt=ti[X.look].d,Zt=a.shadow.camera;a.target.position.set(F,Y,Z),a.position.set(F+Pt[0]*2*ut,Y+Pt[1]*2*ut,Z+Pt[2]*2*ut),Zt.right!==lt&&(Object.assign(Zt,{left:-lt,right:lt,top:lt,bottom:-lt,near:1,far:26*ut+lt*2+14}),Zt.updateProjectionMatrix()),a.target.updateMatrixWorld(),a.updateMatrixWorld()},weather(F,Y=.5){ot.visible=F>0&&Y>.02,rt.uniforms.a.value=Y,F===1?(rt.uniforms.vel.value.set(9,-.4,1.5),rt.uniforms.ln.value=.04,rt.uniforms.col.value.set("#ffe2b6")):F===2?(rt.uniforms.vel.value.set(1.4,-15,0),rt.uniforms.ln.value=.035,rt.uniforms.col.value.set("#cfe0ea")):F===3&&(rt.uniforms.vel.value.set(.9,-1.5,.3),rt.uniforms.ln.value=.035,rt.uniforms.col.value.set("#ffffff"))},drop(F){r.delete(F)}};return X.light("desert"),X}var E_=["desert","river","snow","coast"],ei=["raptor","stego","brachio","trice","tyran","elasmo"],ht=(s,t,e,n,i=0,r=.24,o={})=>({p:s,w:t,x:e,y:n,r:i,d:r,...o}),Oe=[{id:"j1",k:"desert",sk:"raptor",th:[.14,.44],rules:[],patches:[{bones:[ht("raptor/skull,jaw",3.5,-.75,1.35,12,.2),ht("raptor/neck",2.7,1.25,-1.35,-58,.26)],find:["leaf",2.4,2.2]}],put:["skull,jaw","neck"],pay:60},{id:"j2",k:"desert",sk:"raptor",th:[.18,.46],rules:["storm"],patches:[{bones:[ht("raptor/torso",4.2,-.6,1.1,8,.24),ht("raptor/armR",2.5,1.5,-1.6,-20,.2)],find:["tooth",-2.6,-1.9]},{bones:[ht("raptor/legL",3.7,-1.5,.35,4,.24),ht("raptor/legR",3.1,1.75,1,30,.26),ht("raptor/hip,tail",4.6,.6,-2.1,14,.24)]}],put:["hip,tail","torso","legL","legR","armL,armR"],pay:80},{id:"j3",k:"desert",sk:null,th:[.16,.36],rules:["fragile"],patches:[{bones:[ht("finds/nest",4.3,0,.5,0,.26,{frag:1})],find:["cone",2.5,-2.4]},{bones:[ht("finds/egg",1.35,-1.7,1.5,20,.24,{frag:1}),ht("finds/egg",1.3,.2,-.3,80,.3,{frag:1}),ht("finds/egg",1.4,1.9,1.3,-30,.26,{frag:1}),ht("finds/baby",2.2,-1.1,-1.9,0,.3,{frag:1})]},{bones:[ht("finds/baby",2.3,-1.5,1.4,40,.3,{frag:1}),ht("finds/egg",1.4,1.6,1.7,10,.26,{frag:1}),ht("finds/baby",2,1.1,-1.4,-50,.32,{frag:1})]}],put:["nest"],show:"eggs",pay:90},{id:"j4",k:"river",sk:"stego",th:[.14,.4],rules:["plaster","rain"],patches:[{bones:[ht("stego/torso",4.4,-.55,.9,6,.24),ht("stego/legL",3,1.9,-1.4,40,.24)],find:["fish",-2.5,-2.3]},{bones:[ht("stego/hip",3.1,-1.4,1.75,-10,.22),ht("stego/legR",3.3,1.7,.6,-14,.26),ht("stego/armL,armR",2.7,-1.3,-1.5,30,.24)]}],put:["hip","torso","legL","legR","armL,armR"],pay:110},{id:"j5",k:"river",sk:"stego",th:[.23,.46],rules:["plaster","feather"],patches:[{bones:[ht("stego/plates",5.2,-.1,1.2,4,.2),ht("stego/skull,jaw,neck",3.4,.9,-1.9,8,.24)],find:["copro",-2.6,-2.2]},{bones:[ht("stego/tail",4.6,.2,1.7,8,.22),ht("finds/feather",3.1,-.2,-1.5,0,.2,{frag:1,soft:1})]},{bones:[ht("finds/baby",2.5,1.2,1.3,-20,.26,{frag:1}),ht("finds/feather",2.9,-1.5,1.6,66,.22,{frag:1,soft:1}),ht("finds/feather",3.2,-.3,-1.7,-14,.24,{frag:1,soft:1})]}],put:["tail","plates","skull,jaw,neck"],pay:130},{id:"j6",k:"river",sk:"brachio",th:[.27,.46],rules:["plaster","scan"],patches:[{bones:[ht("brachio/legL",3.6,1.5,.9,10,.34),ht("brachio/tail",4.2,-.9,-2,-6,.32)],find:["leaf",-2.6,2.3]},{bones:[ht("brachio/hip",3.1,-1.5,1.5,12,.34),ht("brachio/legR",3.5,1.7,-.7,-28,.34)]},{bones:[ht("finds/egg",1.5,-2.2,1.9,20,.34,{frag:1}),ht("finds/baby",2.3,1.7,1.6,40,.34,{frag:1}),ht("finds/egg",1.5,-.6,-2,70,.36,{frag:1})]}],put:["hip","tail","legL","legR"],pay:150},{id:"j7",k:"river",sk:"brachio",th:[.2,.4],rules:["plaster","crane"],patches:[{bones:[ht("brachio/torso",4.6,-.4,1.1,0,.26),ht("brachio/skull,jaw",2,1.9,-1.9,10,.22)],find:["tooth",-2.7,-1.6]},{bones:[ht("brachio/neck",5.1,.3,.7,-22,.24),ht("brachio/armL,armR",3.4,-1.7,-1.4,60,.26)]}],crane:1,put:["torso","armL,armR","neck","skull,jaw"],pay:170},{id:"j8",k:"snow",sk:"trice",th:[.2,.42],rules:["plaster","snow","crane"],patches:[{bones:[ht("trice/skull,jaw",5.6,0,.45,-8,.24)],find:["cone",-2.6,-2.5]},{bones:[ht("finds/nest",4,.7,-.6,30,.24,{frag:1}),ht("finds/egg",1.4,-2.2,1.8,0,.26,{frag:1})]},{bones:[ht("trice/neck",1.7,-2.1,1.9,0,.24),ht("trice/armL",3.1,.2,.2,12,.24),ht("trice/armR",2.9,2,-1,-20,.26)]}],crane:1,put:["neck","armL,armR","skull,jaw"],pay:190},{id:"j9",k:"snow",sk:"trice",th:[.18,.4],rules:["plaster","snow","sort"],patches:[{bones:[ht("trice/torso",4.1,-.9,.9,-6,.24),ht("tyran/legL",3.7,1.5,-.1,24,.28,{alt:1}),ht("trice/tail",3,-1.3,-2.2,4,.26)],find:["tooth",2.6,2.5]},{bones:[ht("trice/legL,legR",3.3,-1.3,1.2,0,.26),ht("tyran/tail",4.4,.4,-1.8,12,.24,{alt:1}),ht("trice/hip",2.7,1.9,1.7,70,.26)]}],put:["hip","torso","tail","legL,legR"],alt:["tyran",["legL","tail"]],pay:210},{id:"j10",k:"snow",sk:"tyran",th:[.18,.4],rules:["plaster","snow","crane"],patches:[{bones:[ht("tyran/torso",4.4,-.5,1.1,4,.26),ht("tyran/legR",3.1,1.6,-1.5,58,.26)],find:["copro",-2.7,-2.4]},{bones:[ht("tyran/hip",2.8,-1.7,1.8,-8,.24),ht("tyran/neck",2.1,1.6,1.7,10,.24),ht("tyran/armL,armR",2.3,.6,-1.7,-10,.24)]},{bones:[ht("tyran/skull,jaw",5.4,0,.2,-6,.24)]}],crane:1,put:["hip","torso","legR","armL,armR","neck","skull,jaw"],pay:240},{id:"j11",k:"coast",sk:"elasmo",th:[.16,.38],rules:["tide","prints"],patches:[{bones:[ht("finds/print",1.6,-2.1,-2,-30,.2),ht("finds/print",1.6,-.6,-.5,-46,.24,{next:1}),ht("finds/print",1.6,.6,1,-30,.26,{next:1}),ht("finds/print",1.6,2.2,2,-52,.28,{next:1})],find:["amber",2.3,-1.6]},{bones:[ht("finds/print",1.7,2.3,-2.1,40,.22),ht("finds/print",1.7,.9,-.7,52,.26,{next:1}),ht("finds/print",1.7,-.7,.6,38,.28,{next:1}),ht("finds/print",1.7,-2.2,2,50,.3,{next:1})]},{bones:[ht("elasmo/tail",4.3,-.6,1.7,6,.24),ht("elasmo/legL",2.9,1.7,-.8,-20,.22),ht("elasmo/legR",2.8,-1.8,-1.5,24,.24)]}],put:["tail","legL","legR"],pay:250},{id:"j12",k:"coast",sk:"elasmo",th:[.16,.38],rules:["tide","plaster","crane"],patches:[{bones:[ht("elasmo/torso",4.5,-.4,1,-4,.24),ht("elasmo/armL",3,1.6,-1.9,10,.24)],find:["ammon",-2.5,-2.2]},{bones:[ht("elasmo/neck",5.7,0,.9,20,.22),ht("elasmo/skull,jaw",2.1,1.9,-1.3,0,.2),ht("elasmo/armR",2.8,-1.7,-1.9,8,.24)]}],crane:1,put:["torso","armL","armR","neck","skull,jaw"],last:1,pay:300}],ki=Oe.length,ni={pick:90,brush:100,tent:120,chisel:140,plast:160,scan:180,air:200,truck:220,light:260,base:300},gr=["raptor","eggs","stego","brachio","trice","tyran","elasmo","print","feather","leaf","tooth","cone","fish","copro","amber","ammon"];function qc(s){let t=s*2654435761>>>0||1,e=()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296),n=c=>c[Math.floor(e()*c.length)],i=Oe[Math.floor(e()*ki)],r=Oe[Math.floor(e()*ki)],o=n(E_),a=[n(i.patches),n(r.patches)].map((c,h)=>({bones:c.bones.map(f=>({...f,x:-f.x,r:-f.r,next:0,d:f.d+e()*.05})),find:h?null:[n(["leaf","tooth","cone","fish","copro","amber","ammon"]),(e()-.5)*5,-2.4]})),l={desert:["storm"],river:["rain"],snow:["snow"],coast:["tide"]}[o];return{id:"day",day:s,k:o,sk:null,th:[.16,.4],rules:[...l,"plaster","scan"],patches:a,put:[],pay:160}}var q=132,zo=7.2,ie=zo/(q-1),Mt=zo/2,be=q*q,Wt=(s,t,e)=>s<t?t:s>e?e:s,de=(s,t,e)=>(e=Wt((e-s)/(t-s),0,1),e*e*(3-2*e)),Kt=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5;return e-Math.floor(e)},Yc=(s,t)=>{let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;return i=i*i*(3-2*i),r=r*r*(3-2*r),(Kt(e,n)*(1-i)+Kt(e+1,n)*i)*(1-r)+(Kt(e,n+1)*(1-i)+Kt(e+1,n+1)*i)*r},zi=(s,t)=>Yc(s,t)*.55+Yc(s*2.1+7,t*2.1)*.28+Yc(s*4.3,t*4.3+3)*.17;var Is=class{constructor(t){this.W=t,this.H=new Float32Array(be),this.H0=new Float32Array(be),this.B=new Float32Array(be),this.F=new Float32Array(be),this.PH=new Float32Array(be),this.SA=new Float32Array(be),this.PL=new Float32Array(be),this.WE=new Float32Array(be),this.id=new Uint8Array(be),this.edge=new Float32Array(be),this.soft=new Float32Array(be);for(let l=0;l<q;l++)for(let c=0;c<q;c++){let h=Math.min(c,l,q-1-c,q-1-l);this.edge[l*q+c]=de(1,6,h),this.soft[l*q+c]=de(1,24,h)}let e=this.geo=new xe,n=new Uint32Array((q-1)*(q-1)*6),i=0;for(let l=0;l<q-1;l++)for(let c=0;c<q-1;c++){let h=l*q+c;c+l&1?(n[i++]=h,n[i++]=h+1,n[i++]=h+q,n[i++]=h+1,n[i++]=h+q+1,n[i++]=h+q):(n[i++]=h,n[i++]=h+1,n[i++]=h+q+1,n[i++]=h,n[i++]=h+q+1,n[i++]=h+q)}this.pos=new Float32Array(be*3),this.nor=new Float32Array(be*3),this.gm=new Uint8Array(be*4),this.gd=new Float32Array(be*2);for(let l=0;l<q;l++)for(let c=0;c<q;c++){let h=l*q+c;this.pos[h*3]=c*ie-Mt,this.pos[h*3+1]=l*ie-Mt}e.setIndex(new re(n,1));for(let[l,c,h,f]of[["position",this.pos,3],["normal",this.nor,3],["gm",this.gm,4,!0],["gd",this.gd,2]]){let u=new re(c,h,f);u.setUsage(af),e.setAttribute(l,u)}let r=l=>({value:new wt(l)}),o=this.u={nz:{value:t.nz},c0:r("#fff"),c1:r("#fff"),c2:r("#fff"),c3:r("#fff"),b0:r("#fff"),b1:r("#fff"),b2:r("#fff"),th:{value:new P(.12,.34,0)},wet:{value:0},scan:{value:new jt(0,0,-1,0)},time:t.time,up:{value:new P(0,1,0)},snow:{value:0}},a=this.mat=new Pn({roughness:.95,envMapIntensity:.55});a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 gm;attribute vec2 gd;varying vec3 gp,gn,tx,ty;varying vec4 vm;varying vec2 vd;varying float wy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gp=position;gn=normal;vm=gm;vd=gd;tx=normalMatrix*vec3(1.,0.,0.);ty=normalMatrix*vec3(0.,1.,0.);wy=(modelMatrix*vec4(position,1.)).y;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gp,gn,tx,ty;varying vec4 vm;varying vec2 vd;varying float wy;uniform sampler2D nz;uniform vec3 c0,c1,c2,c3,b0,b1,b2,th,up;uniform float wet,time,snow;uniform vec4 scan;vec4 n1,n2;float rk,wl;`).replace("#include <color_fragment>",`
        vec2 q=gp.xy+gp.z*vec2(.83,1.31);n1=texture2D(nz,q*.17);n2=texture2D(nz,q*.71+n1.a*.05);float flat_=dot(gn,up);wl=1.-abs(gn.z);
        float d=vd.x+(n1.a-.5)*.1;float s1=smoothstep(-.012,.012,d-th.x),s2=smoothstep(-.015,.015,d-th.y);rk=s2;
        vec3 g=mix(c0*(.86+.3*n1.a),c1*(.72+.55*n2.b),s1);g=mix(g,c2*(.7+.6*n1.a)*(.86+.3*n2.b),s2);
        float st=sin(d*74.+n1.a*9.)*.5+.5;g*=1.-.28*st*smoothstep(.18,.7,wl)*step(.03,vd.x);
        float cl=smoothstep(.72,.45,flat_)*(1.-step(.001,vd.x))*step(.5,vd.y+1.);vec3 bd=mix(b0,b1,smoothstep(.35,.65,sin(wy*2.1+n1.a*2.5)*.5+.5));bd=mix(bd,b2,smoothstep(.8,.95,sin(wy*.9+n1.a*1.8+1.)*.5+.5));g=mix(g,bd*(.7+.5*n2.b),cl);
        g=mix(g,c3*(.8+.32*n2.b),vm.y*.88);g=mix(g,mix(c0,vec3(1.),snow*.6)*(.88+.2*n2.b),smoothstep(.1,.7,vm.w+(n2.b-.5)*.5*step(.02,vm.w)));
        g*=1.-.72*vm.x;g*=1.-.42*max(wet,0.)*(1.-vm.z);
        g=mix(g,vec3(.93,.91,.86)*(.93+.1*n2.b),smoothstep(.25,.6,vm.z+(n2.b-.5)*.3));
        diffuseColor.rgb=g;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.96-.45*wet,.7,vm.z);").replace("#include <normal_fragment_maps>","vec2 bn=(n1.rg-.502)*.55+(n2.rg-.502)*mix(.5,1.15,rk);bn*=1.-.75*vm.z;normal=normalize(normal-tx*bn.x-ty*bn.y);").replace("#include <emissivemap_fragment>",`
        if(scan.w>0.){float r=distance(gp.xy,scan.xy),e=scan.z-r;float w=smoothstep(-.02,.0,e)*smoothstep(.5,.0,e);float in_=smoothstep(0.,.05,e)*scan.w;totalEmissiveRadiance+=vec3(.25,.95,.75)*w*.35*scan.w+vec3(.2,.85,.7)*clamp(vd.y,0.,1.)*in_*(.35+.25*sin(gp.y*26.-time*7.));}`)},a.customProgramCacheKey=()=>"ground",this.mesh=new Ot(e,a),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.root=new ge,this.root.add(this.mesh),this.lo=[q,q,-1,-1],this.rings={}}terrain(t){if(this.rings[t])return this.rings[t];let e=ti[t],n=e.tilt*Math.PI/180,i=[],r=[],o=[.45,1,1.7,2.6,3.7,5,6.6,8.6,11,14,18,23,30,40,54,70];for(let A of o.slice().reverse())i.push(-Mt-A),r.push(-Mt-A);for(let A=0;A<=8;A++)i.push(-Mt+A*zo/8),r.push(-Mt+A*zo/8);for(let A of o)i.push(Mt+A),r.push(Mt+A);let a={desert:{up:7.5,top:.12,am:1.5},river:{up:9.5,top:.15,am:1.4},snow:{up:6,top:.3,am:1.2},coast:{up:4.6,top:.5,am:.8}}[t],l=A=>{let E=de(-Mt-1.2,-Mt-.1,A),C=de(a.up,a.up+3,A);return(.02+(n-.02)*E)*(1-C)+a.top*C},c=A=>{let E=0,C=0,L=Math.ceil(Math.abs(A)/.15)||1,_=A/L;for(let w=0;w<L;w++){let O=l((w+.5)*_);E+=Math.sin(O)*_,C-=Math.cos(O)*_}return[E,C,l(A)]},h=r.map(c),f=Math.cos(n),u=Math.sin(n),d=i.length,p=[],x=[],m=(A,E)=>E*d+A;this.camp=this.camp||{},this.camp[t]=c(-Mt-1.2),r.forEach((A,E)=>i.forEach((C,L)=>{let _=Math.max(Math.abs(C)-Mt,Math.abs(A)-Mt,0),w=de(0,5,_),O=de(-Mt-1.4,-Mt+1,A),B=(zi(C*.21+5,A*.21)-.45)*a.am*2.2*w*(.12+O)+(zi(C*.7,A*.7+9)-.45)*.5*w*(.25+O)+(t==="coast"?0:Math.max(0,Math.abs(C)-9)*.13*(.35+O)*de(-30,-6,A)),z=h[E][2],J=h[E][0]+Math.cos(z)*B,G=h[E][1]+Math.sin(z)*B;p.push(C,J*u-G*f,J*f+G*u)}));for(let A=0;A<p.length;A+=3){let E=r[A/3/d|0],C=p[A];Math.abs(C)<=Mt+1e-4&&Math.abs(E)<=Mt+1e-4&&(p[A+1]=E,p[A+2]=0)}let g=16,y=24;for(let A=0;A<r.length-1;A++)for(let E=0;E<d-1;E++)E>=g&&E<y&&A>=g&&A<y||x.push(m(E,A),m(E+1,A),m(E+1,A+1),m(E,A),m(E+1,A+1),m(E,A+1));let v=new xe;v.setAttribute("position",new ne(p,3)),v.setIndex(x),v.computeVertexNormals();let M=v.attributes.normal;for(let A=g;A<=y;A++)for(let E=g;E<=y;E++)M.setXYZ(m(E,A),0,0,1);v.setAttribute("gm",new re(new Uint8Array(d*r.length*4),4,!0)),v.setAttribute("gd",new re(new Float32Array(d*r.length*2),2));let R=new Ot(v,this.mat);return R.receiveShadow=!0,R.castShadow=!1,R.frustumCulled=!1,this.rings[t]=R}place(t){let e=ti[t],n=e.tilt*Math.PI/180,i=this.u;this.k=t;for(let[r,o]of[["c0",e.c[0]],["c1",e.c[1]],["c2",e.c[2]],["c3",e.c[3]],["b0",e.band[0]],["b1",e.band[1]],["b2",e.band[2]]])i[r].value.set(o);i.up.value.set(0,Math.sin(n),Math.cos(n)),i.snow.value=t==="snow"?1:0,this.root.rotation.x=n-Math.PI/2,this.root.updateMatrixWorld(!0),this.g=new P(0,-9.8*Math.sin(n),-9.8*Math.cos(n)),this.ring&&this.root.remove(this.ring),this.ring=this.terrain(t),this.root.add(this.ring),this.root.updateMatrixWorld(!0)}fresh(t,e=[.12,.34],n=1,i=-.62){this.u.th.value.set(e[0],e[1],0),this.th=e,this.B.fill(-9),this.id.fill(255),this.SA.fill(0),this.PL.fill(0),this.WE.fill(0),this.cells=t.map(()=>0);let r=2,o=(q-1)*r+1,a=new Float32Array(o*o),l=ie/r;t.forEach((c,h)=>{a.fill(-9);let f=c.tri;for(let u=0;u<f.length;u+=9){let d=(f[u]+Mt)/l,p=(f[u+1]+Mt)/l,x=f[u+2],m=(f[u+3]+Mt)/l,g=(f[u+4]+Mt)/l,y=f[u+5],v=(f[u+6]+Mt)/l,M=(f[u+7]+Mt)/l,R=f[u+8],A=(g-M)*(d-v)+(v-m)*(p-M);if(Math.abs(A)<1e-9)continue;let E=Math.max(0,Math.ceil(Math.min(d,m,v))),C=Math.min(o-1,Math.floor(Math.max(d,m,v))),L=Math.max(0,Math.ceil(Math.min(p,g,M))),_=Math.min(o-1,Math.floor(Math.max(p,g,M)));for(let w=L;w<=_;w++)for(let O=E;O<=C;O++){let B=((g-M)*(O-v)+(v-m)*(w-M))/A,z=((M-p)*(O-v)+(d-v)*(w-M))/A;if(B<0||z<0||B+z>1)continue;let J=B*x+z*y+(1-B-z)*R;J>a[w*o+O]&&(a[w*o+O]=J)}}for(let u=6;u<q-6;u++)for(let d=6;d<q-6;d++){let p=-9,x=0;for(let g=-1;g<=1;g++)for(let y=-1;y<=1;y++){let v=a[(u*r+g)*o+d*r+y];v>-5&&(x++,v>p&&(p=v))}if(x<2)continue;let m=u*q+d;p>this.B[m]&&(this.id[m]!==255&&this.cells[this.id[m]]--,this.B[m]=p,this.id[m]=h,this.cells[h]++)}}),this.bones=t,this.mids=t.map(c=>c.mid);for(let c=0;c<q;c++)for(let h=0;h<q;h++){let f=c*q+h,u=h*ie,d=c*ie,p=this.edge[f];this.H0[f]=this.H[f]=((zi(u*.9+n*3.1,d*.9+n)-.5)*.24+(zi(u*3+n,d*3)-.5)*.07)*p*de(0,26,Math.min(h,c,q-1-h,q-1-c)),this.id[f]!==255&&this.H[f]<this.B[f]+.1&&(this.H0[f]=this.H[f]=this.B[f]+.1),this.F[f]=(i+(zi(u*1.4+9,d*1.4+n)-.5)*.14)*p}this.near(),this.count=t.map(()=>0),this.shown=new Uint8Array(be),this.touch(0,0,q-1,q-1);for(let c=0;c<be;c++)this.gd[c*2+1]=this.id[c]===255?0:1;this.full=!0,this.flush()}near(){let t=this.D=new Float32Array(be).fill(99),e=this.top=new Float32Array(be).fill(-9);for(let n=0;n<be;n++)this.id[n]!==255&&(t[n]=0,e[n]=this.B[n]);for(let n=0;n<7;n++){let i=t.slice(),r=e.slice();for(let o=1;o<q-1;o++)for(let a=1;a<q-1;a++){let l=o*q+a;for(let c of[l-1,l+1,l-q,l+q])i[c]+1<t[l]&&(t[l]=i[c]+1,e[l]=r[c])}}}touch(t,e,n,i){let r=this.lo;r[0]=Math.min(r[0],t),r[1]=Math.min(r[1],e),r[2]=Math.max(r[2],n),r[3]=Math.max(r[3],i)}at(t,e){let n=Wt((t+Mt)/ie,0,q-1.001),i=Wt((e+Mt)/ie,0,q-1.001),r=n|0,o=i|0,a=n-r,l=i-o,c=o*q+r,h=this.H;return(h[c]*(1-a)+h[c+1]*a)*(1-l)+(h[c+q]*(1-a)+h[c+q+1]*a)*l}cell(t,e){return Wt(Math.round((e+Mt)/ie),0,q-1)*q+Wt(Math.round((t+Mt)/ie),0,q-1)}min(t){return this.id[t]!==255?this.B[t]-.03:this.F[t]}layer(t){if(this.id[t]!==255){let n=this.H[t]-this.B[t];if(n<.005)return 4;if(n<.1)return 3}if(this.SA[t]>.012)return 0;let e=this.H0[t]-this.H[t];return e<this.th[0]?0:e<this.th[1]?1:2}region(t,e,n,i){let r=Math.max(1,Math.ceil((t-n+Mt)/ie)),o=Math.min(q-2,Math.floor((t+n+Mt)/ie)),a=Math.max(1,Math.ceil((e-n+Mt)/ie)),l=Math.min(q-2,Math.floor((e+n+Mt)/ie));for(let c=a;c<=l;c++)for(let h=r;h<=o;h++){let f=h*ie-Mt-t,u=c*ie-Mt-e,d=f*f+u*u;d<n*n&&i(c*q+h,f,u,Math.sqrt(d))}o>=r&&l>=a&&this.touch(r,a,o,l)}set(t,e){let n=this.H[t];if(e>=n)return 0;let i=this.min(t);if(e<i&&(e=i),e>=n)return 0;let r=(n-e)*this.edge[t];return this.H[t]=n-r,this.SA[t]>0&&(this.SA[t]=Math.max(0,this.SA[t]-r)),r}tally(){this.count.fill(0);for(let t=0;t<be;t++){let e=this.id[t];if(e===255)continue;let n=this.H[t]<this.B[t]+.006?1:0;this.shown[t]=n,this.count[e]+=n}return this.count}flush(){let t=this.lo;if(t[2]<0)return!1;let e=Math.max(0,t[0]-6),n=Math.max(0,t[1]-6),i=Math.min(q-1,t[2]+6),r=Math.min(q-1,t[3]+6),o=this.H,a=this.pos,l=this.nor,c=this.gm,h=this.B;for(let u=n;u<=r;u++)for(let d=e;d<=i;d++){let p=u*q+d,x=o[p],m=d?p-1:p,g=d<q-1?p+1:p,y=u?p-q:p,v=u<q-1?p+q:p;a[p*3+2]=x;let M=(o[m]-o[g])/(2*ie),R=(o[y]-o[v])/(2*ie);(d<2||u<2||d>q-3||u>q-3)&&(M=R=0);let A=1/Math.sqrt(M*M+R*R+1);l[p*3]=M*A,l[p*3+1]=R*A,l[p*3+2]=A;let E=4,C=d>E?p-E:p,L=d<q-1-E?p+E:p,_=u>E?p-E*q:p,w=u<q-1-E?p+E*q:p,O=(o[C]+o[L]+o[_]+o[w])*.25-x,B=(o[m]+o[g]+o[y]+o[v])*.25-x;c[p*4]=Wt(O*1.5+B*3,0,.85)*255;let z=this.D[p],J=x-this.top[p];c[p*4+1]=z<5?Wt((.13-J)*14,0,1)*Wt((5-z)*.5,0,1)*(this.H0[p]-x>.02?255:0):0,c[p*4+2]=this.PL[p]*255,c[p*4+3]=Wt(this.SA[p]*14,0,1)*255,this.gd[p*2]=Math.max(0,this.H0[p]-x)}let f=this.geo.attributes;f.gd.onUploadCallback=this.sent=this.sent||(()=>{this.full=!1}),f.gd.updateRanges.length>40&&(this.full=!0);for(let u of["position","normal","gm","gd"]){let d=f[u];this.full?d.clearUpdateRanges():i-e>q*.6?d.addUpdateRange(n*q*d.itemSize,(r-n+1)*q*d.itemSize):d.addUpdateRange((n*q+e)*d.itemSize,((r-n)*q+i-e+1)*d.itemSize),d.needsUpdate=!0}return this.lo=[q,q,-1,-1],!0}save(){let t="";for(let e=0;e<q;e+=3)for(let n=0;n<q;n+=3){let i=Wt(Math.round((this.H0[e*q+n]-this.H[e*q+n])*60),0,63);t+=String.fromCharCode(i+48)}return t}};Is.prototype.restore=function(s,t,e){let n=Math.ceil(q/3),i=(r,o)=>(s.charCodeAt(Math.min(n-1,o)*n+Math.min(n-1,r))-48)/60;for(let r=0;r<q;r++)for(let o=0;o<q;o++){let a=r*q+o,l=o/3,c=r/3,h=l|0,f=c|0,u=l-h,d=c-f,p=(i(h,f)*(1-u)+i(h+1,f)*u)*(1-d)+(i(h,f+1)*(1-u)+i(h+1,f+1)*u)*d;p>.012&&(this.H[a]=Math.min(this.H[a],Math.max(this.min(a),this.H0[a]-p)));let x=this.id[a];x!==255&&t[x]&&(this.H[a]=this.min(a))}this.touch(0,0,q-1,q-1),this.full=!0};Is.prototype.expose=function(s){for(let t=0;t<q;t++)for(let e=0;e<q;e++){let n=t*q+e,i=e*ie-Mt,r=t*ie-Mt,o=s(i,r)+(zi(i*1.6+3,r*1.6)-.5)*.9;if(this.D[n]<9&&o>0){let a=de(0,.35,o),l=this.id[n]!==255?this.B[n]-.02:Math.max(this.F[n],this.top[n]-.07*this.D[n]-.04);this.H[n]>l&&(this.H[n]+=(l-this.H[n])*a)}else{let a=(.1+.16*zi(i*2.2,r*2.2+4))*de(-.5,.4,o)*this.edge[n];this.H[n]=Math.max(this.min(n),this.H[n]-a)}}this.touch(0,0,q-1,q-1)};var In=(s=0,t=0,e=0)=>new P(s,t,e),xr=In(),_r=In(),Hi=new Rt,T_=new Ie,Ef=new Ke,R_=In(),C_=["sfx-soil","sfx-soil2","sfx-soil3"],Tf=["sfx-rock","sfx-rock2"],Rf=["sfx-tap","sfx-tap2"];var Ho=class{constructor(t,e){this.n=t.slow?50:110,this.m=new Qe(e,t.M,this.n),this.m.frustumCulled=!1,this.m.castShadow=!0,this.m.receiveShadow=!0,this.i=0,this.live=0,this.d=Array.from({length:this.n},()=>({p:In(),v:In(),r:In(),w:In(),s:0,l:0})),this.m.instanceColor=new bn(new Float32Array(this.n*3).fill(1),3);for(let n=0;n<this.n;n++)this.m.setMatrixAt(n,Hi.makeScale(0,0,0))}add(t,e,n,i,r,o,a,l){let c=this.i=(this.i+1)%this.n,h=this.d[c],f=Math.random;h.p.set(t,e,n),h.v.set(i,r,o),h.r.set(f()*6,f()*6,f()*6),h.w.set(f()*20-10,f()*20-10,f()*20-10),h.s=a,h.l=1.7+f()*.8,this.m.instanceColor.setXYZ(c,l.r,l.g,l.b),this.m.instanceColor.needsUpdate=!0,this.live=1}tick(t,e,n){if(this.live){this.live=0;for(let i=0;i<this.n;i++){let r=this.d[i];if(r.l<=0){r.s&&(r.s=0,this.m.setMatrixAt(i,Hi.makeScale(0,0,0)));continue}this.live=1,r.l-=t,r.v.addScaledVector(e,t*1.15),r.p.addScaledVector(r.v,t);let o=Math.abs(r.p.x)<Mt&&Math.abs(r.p.y)<Mt?n.at(r.p.x,r.p.y):-.1;r.p.z<o+r.s*.4&&(r.p.z=o+r.s*.4,r.v.z<0&&(r.v.z*=-.34),r.v.x*=.86,r.v.y*=.9,r.w.multiplyScalar(.8)),r.r.addScaledVector(r.w,t),Ef.set(r.r.x,r.r.y,r.r.z),Hi.compose(r.p,T_.setFromEuler(Ef),R_.setScalar(r.s*Math.min(1,r.l*3))),this.m.setMatrixAt(i,Hi)}this.m.instanceMatrix.needsUpdate=!0}}},vr=class{constructor(t,e,n){this.G=t,this.W=t.W,this.g=t.ground,this.job=e,this.n=n,this.name="dig",this.t=0,this.tool="pick",this.sw=0,this.down=!1,this.p=In(0,-1,0),this.q=In(0,-1,0),this.vel=In(),this.hitCool=0,this.idle=0,this.done=0,this.loose=0,this.sound=0,this.scanT=9,this.storm={t:e.rules.includes("storm")?13:1e9,on:0,w:0},this.tide={t:e.rules.includes("tide")?20:1e9,on:0},this.cover=0,this.coverOn=!1,this.wet=0,this.rainT=0,this.snowA=0,this.hinted={},this.last=0,this.frz=0}has(t){return this.job.rules.includes(t)}async load(){let{W:t,G:e,g:n,job:i}=this,r=this.P=i.patches[this.n],o=r.bones.map(a=>({...a}));r.find&&o.push({p:"finds/"+r.find[0],w:r.find[0]==="leaf"?.95:.72,x:r.find[1],y:r.find[2],r:20,d:.2,small:1}),this.bones=await Promise.all(o.map(a=>e.boneGeo(a))),e.setPlace(i.k),this.bones.forEach((a,l)=>{let c=e.boneMesh[l];c.geometry=a.geo,c.visible=!0,c.material.u.gleam.value=0,a.mesh=c,a.found=0,a.gl=0,a.pl=0,a.plCells=0});for(let a=this.bones.length;a<e.boneMesh.length;a++)e.boneMesh[a].visible=!1;n.fresh(this.bones,i.th,this.n*7+i.k.length+(i.day||0)%50,-.66),this.plN=this.bones.map(()=>0);for(let a=0;a<q*q;a++)if(n.D[a]<=3){let l=this.near(a);l>=0&&this.plN[l]++}this.bones.forEach((a,l)=>{if(a.small||a.next||this.has("scan")||this.n&&l)return;let c=-1,h=-9;for(let d=0;d<q*q;d++)if(n.id[d]===l){let p=n.B[d]+Kt(d,3)*.02+.03*(d%q/q);p>h&&(h=p,c=d)}let f=c%q*ie-Mt,u=(c/q|0)*ie-Mt;n.region(f,u,.62,(d,p,x,m)=>n.set(d,Math.max(n.B[d]-.03,n.H[d]-.42*(1-(m/.62)**2)-.03*Kt(d,1))))}),n.u.wet.value=0,n.u.scan.value.set(0,0,-1,0),n.flush(),n.tally(),e.chips.m.visible=!0,this.sel(this.tools()[0]),this.weather()}near(t){let e=this.g;if(e.id[t]!==255)return e.id[t];for(let n=1;n<=3;n++)for(let i of[n,-n,n*q,-n*q,n*q+n,n*q-n,-n*q+n,-n*q-n]){let r=e.id[t+i];if(r!==void 0&&r!==255)return r}return-1}weather(){let t=this.W,e=this.job.k;this.has("rain")?t.weather(2,Math.min(.42,this.rainT*.06)):e==="snow"?t.weather(3,.75):t.weather(1,.12+this.storm.w*.5)}tools(){let t=this.G.store.data.job,e=this.job.id==="day"?99:this.G.jobNo,n=["pick"];return e>=2&&n.push("chisel"),n.push("brush"),e>=4&&n.push("air"),this.has("plaster")&&n.push("plast"),(this.has("scan")||e>=6)&&n.push("scan"),n}sel(t){this.tools().includes(t)&&(this.tool=t,this.sw=0,this.G.showTool(t),this.G.ui.tools(this),t!=="brush"&&this.G.audio.stop("sfx-brush"),t==="scan"&&this.scan(this.p.x,this.p.y))}lv(t){return this.G.store.data.up[t]?1:0}point(t,e){let n=xr.copy(t.origin),i=_r.copy(t.direction);if(Hi.copy(this.g.root.matrixWorld).invert(),n.applyMatrix4(Hi),i.transformDirection(Hi),i.z>-.02)return;let r=0,o=0,a=0;for(let l=0;l<5;l++){let c=(r-n.z)/i.z;o=n.x+i.x*c,a=n.y+i.y*c,r=Math.abs(o)<Mt&&Math.abs(a)<Mt?this.g.at(o,a):0}this.q.set(Wt(o,-Mt,Mt),Wt(a,-Mt,Mt),0),e==="down"&&(this.p.copy(this.q),this.down=!0,this.sw=this.tool==="pick"?.12:.2,this.tool==="scan"&&this.scan(this.q.x,this.q.y),this.G.started=!0),e==="up"&&(this.down=!1)}scan(t,e){this.scanT<1.2||(this.scanT=0,this.g.u.scan.value.set(t,e,0,1),this.G.audio.play("sfx-scan",.6))}col(t){let e=ti[this.job.k].c;return(this._c=this._c||e.map(n=>new wt(n)))[Math.min(3,t)]}dust(t,e,n,i,r,o,a,l,c,h,f,u){xr.set(t,e,n).applyMatrix4(this.g.root.matrixWorld),_r.set(i,r,o).transformDirection(this.g.root.matrixWorld).multiplyScalar(Math.hypot(i,r,o)),this.W.puff(xr.x,xr.y,xr.z,_r.x,_r.y,_r.z,a,l,c,h,f,u)}spray(t,e,n,i,r,o=1){let a=this.col(r),l=Math.random,c=Math.min(r===0?7:13,4+i*70*o),h=(this.pale=this.pale||a.clone()).copy(a);h.r+=(1-h.r)*.45,h.g+=(.9-h.g)*.5,h.b+=(.74-h.b)*.5;for(let f=0;f<c;f++){let u=l()*6.28,d=.8+l()*2.2;this.G.chips.add(t+Math.cos(u)*.15,e+Math.sin(u)*.15,n+.12,Math.cos(u)*d,Math.sin(u)*d*.8-.4,1.8+l()*2.6,(.045+l()*l()*.15)*(r===2?1.25:1)*o,a)}for(let f=0;f<9;f++)this.dust(t,e,n+.1,l()*2.4-1.2,l()*2-.4,.6+l()*1.4,.7+l()*.8,.22,h,.5,.2,.9+l()*.8);for(let f=0;f<9;f++)this.dust(t,e,n+.08,l()*3-1.5,l()*3-1.2,1.4+l()*2.4,.5+l()*.4,.028+l()*.03,a,1,9,0)}crack(t,e,n,i){if(this.hitCool>0)return;this.hitCool=.55;let r=this.bones[n],o=r?.frag?2:1;this.G.hurt(i*o*([.4,.6,.8][this.G.jobNo]||1)),this.G.audio.play("sfx-crack",.8),this.G.shake=.5,this.G.buzz(40),this.G.crackAt(t,e,this.g.at(t,e)+.03);for(let a=0;a<8;a++)this.dust(t,e,this.g.at(t,e)+.05,Math.random()*3-1.5,Math.random()*3-1,2+Math.random()*2,.5,.04,this.col(3),1,9,0);this.G.ui.flash("brush"),this.G.ui.pop(nt.crack[Math.random()*3|0],"bad"),this.cracks=(this.cracks||0)+1}strike(){let t=this.g,e=this.p.x,n=this.p.y,i=t.cell(e,n),r=t.layer(i),o=this.lv("pick"),a=t.H[i];if(Math.abs(e)>Mt-.12||Math.abs(n)>Mt-.12)return;if(r>=3){this.crack(e,n,t.id[i],r===4?7:5),t.region(e,n,.16,y=>t.set(y,t.H[y]-.03)),this.G.audio.play(Tf[0],.5);return}let l=this.job.k==="snow"&&r===1,c=r===2||l,h=(c?.44:.58)*(1+.16*o),f=[.24,.2,.135][r]*(l?.75:1)*(1+.15*o),u=5,d=Kt(i,this.t)*6.28,p=Array.from({length:u},(y,v)=>d+v*6.283/u+(Kt(i,v+this.t)-.5)*.7),x=f/(h*.8),m=0,g=0;if(t.region(e,n,h,(y,v,M,R)=>{let A=0;for(let C=0;C<u;C++){let L=v*Math.cos(p[C])+M*Math.sin(p[C]);L>A&&(A=L)}let E=a-f+A*x;if(R>h*.8&&(E+=(R-h*.8)*.8),t.id[y]!==255){let C=t.B[y]+.05+Kt(y,5)*.02;E<C&&(E=C,g++)}m+=t.set(y,E)}),this.spray(e,n,a,m*ie*ie*.5,r),this.G.audio.play(c?Tf[Math.random()*2|0]:C_[Math.random()*3|0],c?.62:.55),c)for(let y=0;y<5;y++)this.dust(e,n,a+.05,Math.random()*4-2,Math.random()*4-2,1+Math.random()*3,.22,.03,this._sp=this._sp||new wt(3,2,.9),1,6,0);this.G.shake=Math.max(this.G.shake,c?.24:.15),this.G.buzz(8),g>6&&!this.hinted.white&&(this.hinted.white=1,this.G.ui.flash("brush"),this.G.hint("white"))}tap(){let t=this.g,e=this.p.x,n=this.p.y,i=t.cell(e,n),r=t.layer(i),o=this.lv("chisel"),a=t.H[i];if(r===4&&t.shown[i]){this.crack(e,n,t.id[i],3),this.G.audio.play(Rf[0],.4);return}let l=this.vel.x,c=this.vel.y,h=Math.hypot(l,c),f=h>.3?l/h:0,u=h>.3?c/h:1,d=.36*(1+.2*o),p=[.13,.12,.13,.07,.03][r]*(1+.25*o),x=0;t.region(e,n,d,(m,g,y)=>{let v=g*f+y*u,M=-g*u+y*f,R=(v/d)**2+(M/(d*.62))**2;if(R>1)return;let A=a-p*(1-R*R)+Math.abs(M)*.12;t.id[m]!==255&&(A=Math.max(A,t.B[m]+.018)),x+=t.set(m,A)}),this.spray(e,n,a,x*ie*ie*.4,r,.55),this.G.audio.play(Rf[Math.random()*2|0],.5),this.G.shake=Math.max(this.G.shake,.07)}sweep(t){let e=this.g,n=this.p.x,i=this.p.y,r=Math.hypot(this.vel.x,this.vel.y),o=.5*(1+.24*this.lv("brush")),a=(.55+Math.min(1.2,r*.22))*(1+.25*this.lv("brush"))*t,l=-this.vel.y/(r||1),c=this.vel.x/(r||1),h=0,f=0,u=0;if(e.region(n,i,o,(d,p,x,m)=>{let g=e.layer(d);if(g===2||g===1&&this.job.k==="snow")return;let y=1-(m/o)**3,v=.55+.9*Kt(Math.round((p*l+x*c)*26+40),2),M=g===0?.85:g===1?.16:.62;if(g===4&&e.H[d]<=e.min(d)+1e-4)return;let R=e.set(d,e.H[d]-M*a*y*v);h+=R,g>f&&(f=g),R>0&&u++}),this.dustT=(this.dustT||0)-t,u>5&&this.dustT<0){this.dustT=.035;let d=this.col(f>=3?3:f),p=Math.random,x=e.at(n,i);for(let m=0;m<2;m++)this.dust(n+p()*.6-.3,i+p()*.5-.25,x+.05,this.vel.x*.35+p()-.5,this.vel.y*.35+p()-.5,.5+p()*.8,.5+p()*.5,.12,d,.3,.3,.6);for(let m=0;m<3;m++)this.dust(n+p()*.6-.3,i+p()*.5-.25,x+.04,this.vel.x*.5+p()*2-1,this.vel.y*.5+p()*2-1.4,.8+p(),.45,.022+p()*.02,d,1,8,0)}}blow(t){let e=this.g,n=this.p.x,i=this.p.y,r=.95*(1+.25*this.lv("air")),o=t*(1.15+.5*this.lv("air")),a=0;if(e.region(n,i,r,(l,c,h,f)=>{let u=e.layer(l);if(u===1||u===2||u===4&&e.H[l]<=e.min(l)+1e-4)return;e.set(l,e.H[l]-o*(u===0?.9:.36)*(1-f/r)*(.6+.8*Kt(l,7)))>0&&a++}),this.dustT=(this.dustT||0)-t,this.dustT<0){this.dustT=.05;let l=Math.random,c=e.at(n,i);for(let h=0;h<(a>5?4:1);h++){let f=l()*6.28;this.dust(n+Math.cos(f)*.3,i+Math.sin(f)*.3,c+.08,Math.cos(f)*3.4,Math.sin(f)*3.4,.6+l(),.6+l()*.4,.16,this.col(a>5?0:3),a>5?.36:.12,.2,1)}}}paint(t){let e=this.g,n=.52*(1+.3*this.lv("plast")),i=t*(2.6+this.lv("plast")),r=0,o=0;if(e.region(this.p.x,this.p.y,n,(a,l,c,h)=>{if(e.D[a]>3)return;let f=this.near(a);if(f<0)return;if(!this.bones[f].found){o++;return}let u=Math.min(1,e.PL[a]+i*(1-h/n)*1.6),d=e.PL[a];if(u<=d)return;e.PL[a]=u;let p=e.top[a]-e.D[a]*.05+.09+.025*Kt(a,8);e.H[a]+=(Math.max(p,e.H[a])-e.H[a])*Math.min(1,i*3),d<.6&&u>=.6&&(this.bones[f].plCells++,r++)}),this.any=Math.max((this.any||0)-t*6,r?1:0),r&&Math.random()<.4){let a=e.at(this.p.x,this.p.y);this.dust(this.p.x+Math.random()*.4-.2,this.p.y,a+.1,Math.random()*2-1,-.6,.8,.5,.035,this._w=this._w||new wt("#f4efe2"),1,8,0)}o>20&&!r&&!this.hinted.pl2&&(this.hinted.pl2=1,this.G.hint("plfirst"))}finish(t,e){t.found=1,t.gl=.01,this.fall={i:e,t:0};let n=this.G;n.audio.play("sfx-found",.75),n.buzz(25),this.idle=0,t.small?(n.ui.pop(nt.dex[t.kind][0],"gold"),n.gotFind(t.kind)):(n.ui.found(t),n.score(30));let i=this.col(0);for(let o=0;o<26;o++){let a=Math.random()*6.28,l=t.r*(.4+Math.random()*.7);this.dust(t.x+Math.cos(a)*l,t.y+Math.sin(a)*l*.7,0,Math.cos(a)*1.4,Math.sin(a)*1.4,.8+Math.random(),1,.2,i,.28,.2,1)}if(t.next===void 0||!this.has("prints"))return;let r=this.bones[e+1];r?.next&&(this.g.u.scan.value.set(r.x,r.y,0,1),this.scanT=0,n.hint("prints"))}crumble(t){let e=this.fall;if(!e)return;e.t+=t;let n=this.g,i=this.bones[e.i],r=Math.min(1,t*7);for(let a=0;a<q*q;a++)if(!(n.D[a]>5||n.PL[a]>0)){if(n.id[a]===e.i)n.H[a]>n.min(a)&&(n.H[a]+=(n.min(a)-n.H[a])*r);else if(n.id[a]===255&&this.near(a)===e.i){let l=Math.max(n.F[a],n.top[a]-.07*n.D[a]-.03);n.H[a]>l&&(n.H[a]+=(l-n.H[a])*r)}}let o=i.r+.5;if(n.touch(Math.max(0,Math.floor((i.x-o+Mt)/ie)),Math.max(0,Math.floor((i.y-o+Mt)/ie)),Math.min(q-1,Math.ceil((i.x+o+Mt)/ie)),Math.min(q-1,Math.ceil((i.y+o+Mt)/ie))),Math.random()<.7){let a=Math.random()*6.28;this.G.chips.add(i.x+Math.cos(a)*i.r*.8,i.y+Math.sin(a)*i.r*.5,0,Math.cos(a),Math.sin(a)-.6,1.2,.03+Math.random()*.05,this.col(1))}e.t>.65&&(this.fall=null)}rules(t){let e=this.g,n=this.storm,i=this.G,r=this.W,o=this.tide;if(this.cover=Wt(this.cover+(this.coverOn?t*3.4:-t*3.4),0,1),i.canopy(this.cover,this),n.t<1e8){n.t-=t;let a=n.w;if(!n.on&&n.t<3.2&&!n.warn&&(n.warn=1,i.audio.play("sfx-wind",.8),i.hint("storm"),i.ui.tools(this)),n.t<0&&!n.on&&(n.on=1,n.dur=4.2,n.safe=0,n.tot=0),n.on){if(n.dur-=t,n.tot+=t,this.cover>.6)n.safe+=t;else{let l=t*.034;for(let c=0;c<q*q;c++){let h=l*(1+.55*Math.sin(c%q*.19+(c/q|0)*.07)*Math.sin((c/q|0)*.23+1)+.12*Kt(c,9))*e.soft[c];e.H[c]+=h,e.SA[c]=Math.min(.3,e.SA[c]+h)}e.touch(0,0,q-1,q-1)}n.dur<0&&(n.on=0,n.warn=0,n.t=24,this.coverOn=!1,n.safe>n.tot*.7&&(i.score(20),i.ui.pop(nt.covered,"gold")),i.ui.tools(this))}n.w=Wt(n.w+t*(n.on?1.6:n.warn?.35:-.8),0,1),n.w!==a&&(r.bright(1-n.w*.3,n.w),this.weather())}if(this.has("rain")&&(this.rainT>0||this.bones.some(a=>a.found&&!a.small))&&(this.rainT+=t,this.rainT<t*1.5&&(i.audio.play("sfx-thunder",.7),i.hint("rain")),this.rainT>6&&!this.rainOn&&(this.rainOn=1,i.audio.loop("sfx-rain",.35)),this.wet=Wt(this.wet+t*(this.rainT>6?.05:0),0,1),e.u.wet.value=this.wet*(1-this.cover*.5),r.bright(1-Math.min(.32,this.rainT*.05),Math.min(.4,this.rainT*.06)),(this.t*60|0)%6===0&&this.weather(),this.rainT>9&&this.cover<.5))for(let a of this.bones)a.found&&!a.done&&!a.small&&i.hurt(t*.36*(a.frag?1.6:1),!0);if(this.has("snow")){let a=t*.003*(1-this.cover)*(this.lv("tent")?.4:1);if(this.snowA+=t,this.snowA>.5){let l=a*.5/t;this.snowA=0;for(let c=0;c<q*q;c++){if(e.SA[c]>.1)continue;let h=l*(.6+.8*Kt(c,4))*e.soft[c];e.PL[c]>.5||(e.H[c]+=h,e.SA[c]+=h)}e.touch(0,0,q-1,q-1)}}if(o.t<1e8&&(o.t-=t,o.t<2.6&&!o.warn&&(o.warn=1,i.audio.play("sfx-wave",.8),i.hint("tide")),o.t<0)){o.on+=t;let a=o.on/3.6,l=Math.sin(Math.min(1,a)*Math.PI)*(this.cover>.6?2.4:5.6);i.water(l,a);let c=-Mt+l-.4;if(l>0)for(let h=0;h<q&&!(h*ie-Mt>c);h++)for(let u=0;u<q;u++){let d=h*q+u;if(e.PL[d]>.5||e.SA[d]>.09)continue;let p=t*.03*(1+.4*Math.sin(u*.2+h*.05)+.1*Kt(u,h))*e.soft[d];e.H[d]+=p,e.SA[d]+=p}e.touch(0,0,q-1,q-1),a>=1&&(o.on=0,o.t=30,o.warn=0,i.water(-1,0),this.coverOn=!1,i.ui.tools(this))}}needCover(){return this.storm.t<1e8||this.tide.t<1e8||this.has("rain")||this.has("snow")}update(t){let e=this.G,n=this.g;this.t+=t,this.hitCool-=t,this.scanT+=t;let i=n.u.scan.value;i.w>0&&(i.z+=t*3.4,this.scanT>2.4&&(i.w=Math.max(0,i.w-t*(this.lv("scan")?.16:.4))));let r=this.p.x,o=this.p.y,a=1-Math.exp(-t*26);if(this.p.lerp(this.q,a),this.vel.x+=((this.p.x-r)/t-this.vel.x)*.3,this.vel.y+=((this.p.y-o)/t-this.vel.y)*.3,this.out){this.out+=t,this.pose(t),this.gleam(t),e.chips.tick(t,n.g,n),this.crumble(t),n.flush();return}let l=this.down&&!this.cover,c=0;if(this.tool==="pick"||this.tool==="chisel"){let h=this.tool==="pick",f=h?.27-.03*this.lv("pick"):.15;if(l||this.sw>0){let u=this.sw;this.sw+=t/f,u<.42&&this.sw>=.42&&l&&(h?this.strike():this.tap(),this.frz=h?.03:0),this.sw>=1&&(this.sw=l?this.sw-1:0)}}else l&&this.tool==="brush"?(this.sweep(t),c=1):l&&this.tool==="air"?(this.blow(t),this.airT=(this.airT||0)-t,this.airT<0&&(this.airT=.3,e.audio.play("sfx-air",.5))):l&&this.tool==="plast"&&(this.paint(t),this.airT=(this.airT||0)-t,this.airT<0&&this.any>0&&(this.airT=.28,e.audio.play("sfx-plaster",.5)));c!==this.sound&&(this.sound=c,c?e.audio.loop("sfx-brush",.5):e.audio.stop("sfx-brush")),this.rules(t),this.crumble(t),this.gleam(t),e.chips.tick(t,n.g,n),this.pose(t),n.flush(),(this.t*60|0)%8===0&&this.check(),this.help(t)}gleam(t){for(let e of this.bones)e.gl>0&&(e.gl+=t*.9,e.mesh.material.u.gleam.value=e.gl>=1?0:e.gl,e.gl>=1&&(e.gl=0))}check(){let t=this.g,e=t.tally(),n=this.has("plaster"),i=0,r=0,o=!0;this.bones.forEach((a,l)=>{let c=a.v=e[l]/Math.max(1,t.cells[l]);!a.found&&c>(a.small?.7:.86)&&!this.fall&&this.finish(a,l),!a.small&&(n&&a.found&&!a.done&&(a.pl=a.plCells/Math.max(1,this.plN[l]),a.pl>.84&&(a.done=1,this.wrap(l),this.G.audio.play("sfx-set",.7),this.G.score(15))),!n&&a.found&&(a.done=1),r++,i+=(n?.72:1)*Math.min(1,c/.86)+(n?.28*(a.done?1:Math.min(1,a.pl/.84)):0),a.done||(o=!1))}),i/=r||1,i>this.last+.004&&(this.last=i,this.idle=0),this.prog=i,this.G.ui.progress(i,this),n&&!this.hinted.pl&&this.bones.some(a=>a.found&&!a.done&&!a.small)&&(this.hinted.pl=1,this.G.hint("plaster"),this.G.ui.flash("plast")),o&&!this.fall&&!this.out&&(this.out=.01,this.down=!1,this.G.audio.stop("sfx-brush"),this.G.audio.stop("sfx-rain"),this.G.water(-1,0),this.has("storm")&&this.W.bright(1,0),this.G.patchDone(this))}wrap(t){let e=this.g;for(let n=0;n<q*q;n++)e.D[n]<=3&&this.near(n)===t&&(e.PL[n]=1,e.H[n]=Math.max(e.H[n],e.top[n]-e.D[n]*.05+.09+.025*Kt(n,8)));e.touch(0,0,q-1,q-1)}help(t){if(this.idle+=t,this.idle>11){this.idle=5;let e=this.g,n=this.bones.findIndex(a=>!a.small&&!a.found&&(!a.next||this.bones[this.bones.indexOf(a)-1]?.found));if(n<0){this.bones.findIndex(l=>l.found&&!l.done&&!l.small)>=0&&this.G.ui.flash("plast");return}let i=0,r=0,o=0;for(let a=0;a<q*q;a++)e.id[a]===n&&!e.shown[a]&&(i+=a%q,r+=a/q|0,o++);o&&(e.u.scan.value.set(i/o*ie-Mt,r/o*ie-Mt,0,.8),this.scanT=.6)}}pose(t){let e=this.G,n=this.g,i=e.tools[this.tool+this.lvm()]||e.tools[this.tool+"0"],r=e.toolRoot,o=this.down&&!this.cover,a=this.p.x,l=this.p.y,c=n.at(a,l),h=this.tool;if(!i)return;r.visible=!this.out||this.out<.3;let f=o?0:.34;this.hov=(this.hov??.3)+(f-(this.hov??.3))*Math.min(1,t*18);let u=c+this.hov,d=0,p=0,x=0,m=0,g=Wt(this.vel.x*.07,-.35,.35);if(h==="pick"){let v=this.sw,M=!o&&v===0?.35:v<.42?.95*(1-(v/.42)**2.2):.95*de(.5,1,v);p=M,u+=M*.55-(v>.4&&v<.52&&o?.05:0),m=-M*.2}else if(h==="chisel"){let v=e.tools["mallet"+this.lvm()],M=this.sw,R=M<.42?1-(M/.42)**2:de(.5,1,M);p=.32,d=.12,v.position.set(0,.7+(o?R*.42:.35),0),u-=o&&M>.4&&M<.6?.03:0}else if(h==="brush"||h==="plast"){let v=Math.sin(this.t*24)*(o?.1:0);x=v,d=-g+v*1.4,p=.1-Wt(this.vel.y*.05,-.3,.3),u+=.02}else if(h==="air"){let v=o?Math.max(0,Math.sin(this.t*21)):0;u+=.3,i.scale.set(1-v*.05,1,1-v*.05),p=.15}else h==="scan"&&(u+=.16+Math.sin(this.t*2.4)*.03,d=g);r.position.set(a+x,l+m,u),r.rotation.set(Math.PI/2+p*.9,0,0),r.rotateZ(d+(e.touch?-.12:-.3)),e.ring.position.set(a,l,c+.03),e.ring.visible=!this.out&&!this.cover;let y={pick:.5,chisel:.26,brush:.5,air:.9,plast:.52,scan:.3}[h]||.4;e.ring.scale.setScalar(y)}lvm(){return{pick:1,chisel:1,brush:1,air:1}[this.tool]?this.lv(this.tool):0}key(t){let e=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6"].indexOf(t);return e>=0&&this.tools()[e]?(this.sel(this.tools()[e]),!0):t==="KeyT"&&this.needCover()?(this.toggle(),!0):!1}toggle(){this.coverOn=!this.coverOn,this.G.audio.play("sfx-tent",.7),this.G.ui.tools(this)}lift(){this.down=!1}dispose(){this.G.audio.stop("sfx-brush"),this.G.audio.stop("sfx-rain"),this.G.audio.stop("sfx-wind"),this.G.water(-1,0),this.G.canopy(0,this),this.g.u.wet.value=0,this.G.toolRoot.visible=this.G.ring.visible=!1}};var Cf=new Rt,Pf=new Ie,Kc=new P,Zc=new P,If=new P(0,1,0),P_={desert:{butte:[[-34,-46,1.7,.3],[30,-58,2.1,2],[2,-66,1.5,4]],spire:[[17,-25,1.1,0],[-15,-19,.8,2]],dead:[[-8.5,-7,.8,1],[9.5,-11,1,3]],boulder:16,shrub:5},river:{tree:[[-7,-9,1,0],[7.5,-10,1.15,2],[-13,-11,1.2,1],[14,-13,1.1,4],[1.5,-13,.95,5],[-20,-15,1.3,2],[22,-16,1.3,1]],reeds:[[-7.4,1,.9,0],[-9.3,2.6,1,2],[8.4,.6,.9,1],[10.5,2.3,1.1,3],[-5.4,.2,.6,4]],boulder:14,shrub:4},snow:{peak:[[-24,-48,1.5,.4],[22,-56,1.9,2],[0,-68,1.6,4]],pine:[[-7.5,-8,.9,0],[8,-8.5,1.1,1],[-11,-11,1.2,2],[12.5,-13,1.3,3],[-16,-8,1,4],[18,-10,1.2,5],[4,-14,1,6],[-3.5,-15,1.1,7],[-9.5,1,.8,3],[10.8,0,.9,5]],drift:[[-6.2,.6,.8,0],[6.8,.9,.9,2],[-9,4,1.1,1],[10,4.4,1.2,3],[-6,-7,1,0]],boulder:10},coast:{stack:[[-26,-28,1.2,.5],[21,-34,1.5,2]],drift:[],reeds:[[-6.5,-8,.6,0],[7,-9,.7,1],[-9,-10,.7,2]],boulder:18,shrub:4}},I_=s=>s*1.1,Vo=class{constructor(t){this.G=t,this.W=t.W,this.g=new ge,this.W.scene.add(this.g),this.sets={},this.ray=new Do}y(t,e){return this.ray.set(Kc.set(t,90,e),Zc.set(0,-1,0)),this.ray.intersectObject(this.G.ground.ring,!1)[0]?.point.y??-6}async load(){let t=["camp","land","lift"];this.files=Object.fromEntries(await Promise.all(t.map(async e=>[e,await this.W.glb(e)])))}async show(t){let e=this.G,n=this.W,i=e.store.data.up,r=t+(i.tent?1:0)+(i.truck?1:0);await this.load(t),e.ground.place(t),n.light(t);let o=e.ground.camp[t];this.base={y:o[0],z:o[1]};for(let a in this.sets)this.sets[a].visible=!1;return this.k=t,this.g.visible=!0,this.sets[r]||(this.sets[r]=this.build(t,i)),this.sets[r].visible=!0,this.cur=this.sets[r],n.am.uniforms.c.value.set(0,1,2),n.focus(0,.4,1.2,e.camera.aspect<.8?6.4:8,1),this}build(t,e){let n=this.W,i=this.G,r=new ge,{z:o}=this.base,a=this.lib("camp"),l=this.lib("land"),c=this.lib("lift"),h=[];this.g.add(r);let f=(x,m,g,y,v,M,R=0)=>{let A=x(m).clone(),E=o+y;A.applyMatrix4(Cf.compose(Kc.set(g,this.y(g,E)+R,E),Pf.setFromAxisAngle(If,M),Zc.setScalar(v))),h.push(A)},u=t==="coast"?-1:1;f(a,"camp__tent",-7.7*u,1.9,.95,.55*u),f(a,"camp__crates",5.1*u,.75,.8,-.4),f(a,"camp__table",-4.5*u,1.5,.85,.5),f(a,"camp__barrow",2.9*u,1.5,.75,2.6),f(a,"camp__flag",6.4*u,-.2,.85,.2),e.tent&&(f(a,"camp__tent",-12*u,4,1.05,.9*u),f(a,"camp__lamp",-5.4*u,.3,.9,.3),f(a,"camp__lamp",4.2*u,2.6,.9,2)),f(c,"lift__truck",9.6*u,3.1,1,2.5*u),e.truck&&f(c,"lift__jacket",7.2*u,1.6,.55,.6,.2);let d=new Ot(n.mergeGeometries(h),n.M);d.castShadow=d.receiveShadow=!0,r.add(d),r.userData.camp=d;let p={...P_[t]};p.boulder=Array.from({length:p.boulder},(x,m)=>{let g=Kt(m,3),y=Kt(m,7);return[(m%2?1:-1)*(4.9+g*9),-9+y*12,.25+Kt(m,5)*(m%4?.5:1.2),m*2.1]}),p.shrub&&(p.shrub=Array.from({length:p.shrub},(x,m)=>[(m%2?1:-1)*(5.4+Kt(m,2)*6),-8+m*2.4,.7+Kt(m,4)*.6,m]));for(let x in p){let m=p[x];if(!m.length)continue;let g=new Qe(l("land__"+x),n.M,m.length);m.forEach(([y,v,M,R],A)=>{let E=o+v,C=Math.abs(v)>24;g.setMatrixAt(A,Cf.compose(Kc.set(y,(C?Math.min(this.y(y,E),9):this.y(y,E))-.08*M,E),Pf.setFromAxisAngle(If,I_(R)),Zc.setScalar(M)))}),g.castShadow=!n.slow,g.receiveShadow=!0,g.computeBoundingSphere(),r.add(g)}return r}lib(t){let e=this.W.cacheLib=this.W.cacheLib||{};return n=>e[n]=e[n]||this.W.geo(this.W.part(this.files[t],n))}hide(){this.g.visible=!1}};var jc=["coat","dress","head","short","long","hat","leg","arm"],Ls=new Rt,wn=new Rt,L_=new Ie,D_=new Ke,N_=new P,U_=new P,Lf=["#8c4a32","#3f5a6b","#c9a25a","#5f6b46","#a8766a","#44506e","#d8cbb0","#7a5a7c","#b5653a","#4d6e66"],Df=["#241812","#3a261a","#1b1716","#5b4030","#c9c2b8","#6b3f22"],O_=["#33312f","#4a4238","#2c3448","#5d5044"],Go=class{constructor(t,e,n){this.W=t,this.n=n,this.g=new ge,this.m={},t.scene.add(this.g);for(let i of jc){let r=i==="leg"||i==="arm"?n*2:n,o=new Qe(t.geo(t.part(e,"folk__"+i)),t.M,r);o.instanceColor=new bn(new Float32Array(r*3).fill(1),3),o.castShadow=!t.slow,o.receiveShadow=!0,o.frustumCulled=!1,this.m[i]=o,this.g.add(o)}this.p=Array.from({length:n},()=>({on:!1})),this.c=new wt,this.g.visible=!1}clear(){for(let t of this.p)t.on=!1;this.g.visible=!1,this.dirty=!0}set(t,e){let n=this.p[t];Object.assign(n,{on:!0,x:0,y:0,z:0,ry:0,kid:0,hat:0,up:0,wave:0,clap:0,ph:t*1.7,w:0,tx:null,tz:0,sp:1.1,wait:0,dress:t%3===1,long:t%2===1,face:null},e);let i=(o,a,l)=>{this.c.set(l),this.m[o].instanceColor.setXYZ(a,this.c.r,this.c.g,this.c.b),this.m[o].instanceColor.needsUpdate=!0},r=e.coat||Lf[(t*3+1)%Lf.length];for(let o of["coat","dress"])i(o,t,r);for(let o of["short","long"])i(o,t,e.hair||Df[(t*5+2)%Df.length]);i("hat",t,e.hatc||"#c8ad78");for(let o=0;o<2;o++)i("leg",t*2+o,O_[t%4]),i("arm",t*2+o,r);return this.g.visible=!0,n}go(t,e,n,i=1.1){t.tx=e,t.tz=n,t.sp=i}update(t){if(!this.g.visible)return;let e=this.m,n=(i,r,o)=>{o||wn.makeScale(0,0,0),e[i].setMatrixAt(r,wn)};for(let i=0;i<this.n;i++){let r=this.p[i];if(!r.on){wn.makeScale(0,0,0);for(let p of jc)p==="leg"||p==="arm"?(e[p].setMatrixAt(i*2,wn),e[p].setMatrixAt(i*2+1,wn)):e[p].setMatrixAt(i,wn);continue}r.ph+=t;let o=r.face;if(r.tx!==null){let p=r.tx-r.x,x=r.tz-r.z,m=Math.hypot(p,x);if(m<.12)r.tx=null;else{let g=Math.min(m,r.sp*t);r.x+=p/m*g,r.z+=x/m*g,o=Math.atan2(p,x)}}if(r.w+=((r.tx!==null?1:0)-r.w)*Math.min(1,t*8),o!=null){let p=o-r.ry;p=Math.atan2(Math.sin(p),Math.cos(p)),r.ry+=p*Math.min(1,t*6)}let a=r.kid?.62+i%3*.05:.96+i%4*.025,l=r.ph*(r.kid?11:8.4)*(r.sp/1.1),c=Math.sin(l)*.55*r.w,h=Math.abs(Math.cos(l))*.035*r.w+Math.sin(r.ph*1.6)*.004;Ls.compose(N_.set(r.x,r.y+h*a,r.z),L_.setFromEuler(D_.set(0,r.ry,0)),U_.setScalar(a)),wn.copy(Ls),n("coat",i,!r.dress),wn.copy(Ls),n("dress",i,r.dress);let f=-r.up*.55+Math.sin(r.ph*.7)*.05,u=Math.sin(r.ph*.43+i)*.25*(1-r.w),d=$c(0,1.45,0,f,u,0);for(let[p,x]of[["head",1],["short",!r.long],["long",r.long],["hat",r.hat]])wn.copy(Ls).multiply(d),n(p,i,x);for(let p=0;p<2;p++){let x=p?1:-1;wn.copy(Ls).multiply($c(x*.1,.78,0,c*x,0,0)),n("leg",i*2+p,1);let m=-c*x*.8-.05,g=x*.1;r.wave&&p&&(m=-2.75,g=.35+Math.sin(r.ph*9)*.3),r.clap&&(m=-1.35,g=-x*(.22+Math.abs(Math.sin(r.ph*9))*.22)),r.point&&p&&(m=-1.9,g=.1),wn.copy(Ls).multiply($c(x*.235,1.36,0,m,0,g)),n("arm",i*2+p,1)}}for(let i of jc)e[i].instanceMatrix.needsUpdate=!0}},Jc=new Rt,F_=new Ke,B_=new Ie,k_=new P,z_=new P(1,1,1),H_=new Rt;function $c(s,t,e,n,i,r){return Jc.compose(k_.set(s,t,e),B_.setFromEuler(F_.set(n,i,r)),z_),t===1.45&&Jc.multiply(H_.makeTranslation(-s,-t,-e)),Jc}var V_=(s,t,e)=>new P(s,t,e),Ds=2.5,G_=.8,Wo=class{constructor(t){this.G=t,this.W=t.W,this.name="crane",this.g=new ge,this.g.visible=!1,t.W.scene.add(this.g)}build(){if(this.truck)return;let t=this.W,e=this.G.yard,n=e.lib("lift"),i=o=>{let a=new Ot(n("lift__"+o),t.M);return a.castShadow=a.receiveShadow=!0,this.g.add(a),a};this.gantry=i("gantry"),this.trolley=i("trolley"),this.hook=i("hook"),this.truck=i("truck"),this.load=[0,1,2].map(()=>{let o=i("jacket");return o.scale.setScalar(G_),o});let r=new Fi(.022,.022,1,6);r.translate(0,-.5,0),r.setAttribute("color",new ne(new Array(r.attributes.position.count).fill([.06,.055,.05,.5]).flat(),4)),r.deleteAttribute("uv"),this.rope=new Ot(r,t.M),this.g.add(this.rope)}start(t){this.build();let e=this.G.yard,n=e.base.z+2.7;this.g.position.set(0,e.y(0,n),n),this.g.visible=!0,this.job=t,this.n=0,this.t=0,this.out=0,this.wind=t.k==="river"?0:.5,this.truck.position.set(Ds+1.75,0,0),this.load.forEach((i,r)=>{i.position.set(-4-r*.2,.42,r*2.5+(r?1.2:0)),i.visible=!0,i.rotation.set(0,0,0)}),this.pick()}pick(){this.st="up",this.tx=this.x=-3.1,this.vx=0,this.th=0,this.w=0,this.L=3.9,this.G.ui.count(this.n,3),this.held=!1}pts(t,e){let n=this.g.position;for(let i of[-4.9,e?5.4:5])for(let r of[0,4.9])t.pts.push(V_(n.x+i,n.y+r,n.z));t.dir.set(-.16,.13,1)}toX(t){let e=(this.g.position.z-t.origin.z)/t.direction.z;return t.origin.x+t.direction.x*e}point(t,e){let n=this.toX(t);e==="down"&&(this.held=!0,this.off=this.tx-n,Math.abs(this.off)>1.6&&(this.off=0)),this.held&&this.st==="hang"?this.tx=Wt(n+this.off,-3.9,4):this.held&&(this.off=this.tx-n),e==="up"&&this.lift()}lift(){this.held&&(this.held=!1,this.drop())}key(t){return t==="ArrowLeft"||t==="ArrowRight"?(this.kx=t==="ArrowLeft"?-1:1,!0):t==="Space"?(this.drop(),!0):!1}keyUp(t){return/^Arrow/.test(t)?(this.kx=0,!0):!1}loadX(){return this.x+Math.sin(this.th)*this.L}drop(){if(this.st!=="hang")return;Math.abs(this.x-Ds)<.75?(this.st="down",this.G.audio.play("sfx-winch",.5)):this.x>.6&&this.G.ui.pop(nt.notHere,"")}update(t){this.t+=t;let e=this.G,n=this.n,i=this.load[n];if(this.kx&&this.st==="hang"&&(this.tx=Wt(this.tx+this.kx*t*2.6,-3.9,4)),this.out){if(this.out+=t,this.out>1){let p=this.out-1,x=p*p*1.6;this.truck.position.x=Ds+1.75+x;for(let m of this.load)m.position.x=m.userData.x+x;Math.random()<.4&&this.W.puff(this.truck.position.x-2.6,this.g.position.y+.2,this.g.position.z,-1.5,.5,0,1.2,.5,e.boneDust(),.25,.1,1)}this.out>3.1&&!this.end&&(this.end=1,e.next());return}if(this.st==="gap"){this.gap-=t,this.gap<0&&(this.n>=2?(this.out=.01,this.end=0,e.audio.play("sfx-truck",.7)):(this.n++,this.pick()));return}let r=this.vx,o=Wt((this.tx-this.x)*16-this.vx*6.5,-13,13);this.vx=Wt(this.vx+o*t,-4.6,4.6),this.x+=this.vx*t;let a=(this.vx-r)/t,l=this.wind*Math.max(0,Math.sin(this.t*.7))*Math.sin(this.t*2.1)*.9;this.w+=(-(9.8/this.L)*Math.sin(this.th)-this.w*.62-a/this.L*.55*Math.cos(this.th)+l)*t,this.th=Wt(this.th+this.w*t,-.9,.9);let c=4.55,h=1.42+this.n*.72,f=c-(h+.38);if(this.st==="up"&&(this.L=Math.max(1.75,this.L-t*1.5),this.L<=1.76&&(this.st="hang")),this.st==="down"){this.L+=t*1.25;let p=this.loadX(),x=Math.abs(p-Ds);if(this.L>f-.42&&x>.62)this.st="back",this.w-=Math.sign(p-Ds)*.5,e.hurt(e.store.data.up.truck?1:2),e.audio.play("sfx-bump",.8),e.shake=.5,e.buzz(35),e.ui.pop(nt.bump,"bad");else if(this.L>=f){this.land(i,p,h,x);return}}this.st==="back"&&(this.L-=t*2,this.L<=1.8&&(this.st="hang")),this.st==="hang"&&!this.held&&!this.kx&&Math.abs(this.x-Ds)<.3&&Math.abs(this.w)>.7&&!this.sw&&(this.sw=1,e.hint("swing"));let u=this.loadX(),d=c-Math.cos(this.th)*this.L;i.position.set(u,d,i.position.z*(1-Math.min(1,t*3))),i.rotation.z=this.th*.9,this.trolley.position.set(this.x,c+.2,0),this.rope.visible=this.hook.visible=!0,this.rope.position.set(this.x,c+.1,0),this.rope.rotation.z=this.th,this.rope.scale.y=Math.max(.1,this.L-.35),this.hook.position.set(this.x+Math.sin(this.th)*(this.L-.45),c+.1-Math.cos(this.th)*(this.L-.45),0)}land(t,e,n,i){let r=this.G;t.position.set(e,n+.02,0),t.userData.x=e,t.rotation.z=0,this.st="gap",this.gap=.7,this.rope.visible=this.hook.visible=!1,r.audio.play("sfx-thud",.7),r.shake=.25,r.buzz(20);let o=i<.22;r.score(o?30:15),r.ui.pop(o?nt.tight:nt.landed,o?"gold":"");for(let a=0;a<14;a++)this.W.puff(e+(Math.random()-.5)*2,this.g.position.y+n-.3,this.g.position.z+.6,(Math.random()-.5)*2,.6,.7,.9,.3,r.boneDust(),.3,.3,1);r.ui.count(this.n+1,3)}hide(){this.g.visible=!1}dispose(){this.kx=0,this.held=!1,this.hide()}};var Sn=(s,t,e)=>new P(s,t,e),W_=Sn(),Nf=new We,Qc=.52,Ce={brachio:[0,-7,0],tyran:[-20,-4,.12],trice:[-10.5,6.5,.3],stego:[18.5,-3,-.12],raptor:[9.5,7,-.35],elasmo:[4.5,5.5,-.2]},Xo=6.2,Mi={raptor:[-1.6,1.1,0,1.6],stego:[-3.9,3.1,0,4],brachio:[-9.4,7.9,0,11.8],trice:[-3.5,4.3,0,3.1],tyran:[-6.3,5.4,0,4.7],elasmo:[-3.9,7.4,3.5,7]},Uf=(s,t)=>{let e=new Set;return Oe.forEach((n,i)=>{i>=t||(n.sk===s&&n.put.forEach(r=>r.split(",").forEach(o=>e.add(o))),n.alt&&n.alt[0]===s&&n.alt[1].forEach(r=>e.add(r)))}),e},th=s=>Oe.reduce((t,e,n)=>e.sk===s?n+1:t,0),qo=class{constructor(t){this.G=t,this.W=t.W,this.name="put",this.g=new ge,this.g.visible=!1,t.W.scene.add(this.g),this.st={}}load(){return this.ready=this.ready||Promise.all([this.W.glb("hall"),this.W.glb("lo"),this.W.glb("finds")]).then(([t,e,n])=>this.build(t,e,n)).catch(t=>{throw this.ready=null,t})}build(t,e,n){let i=this.W,r=(p,x,m,g,y=0,v=0)=>{let M=new Ot(i.geo(i.part(p,x)),i.M);return M.castShadow=M.receiveShadow=!0,M.position.set(m,v,g),M.rotation.y=y,this.g.add(M),M},o=r(t,"hall__shell",0,0);o.castShadow=!1,this.shell=o;for(let p in Ce){let[x,m,g]=Ce[p],y=new ge;y.position.set(x,p==="elasmo"?Xo:Qc,m),y.rotation.y=g,this.g.add(y),p!=="elasmo"&&r(t,"hall__b_"+p,x,m,g);let v=new Ot(i.geo(i.part(e,"lo__"+p)),i.mk());v.castShadow=!0,v.receiveShadow=!0,v.visible=!1,y.add(v),this.st[p]={g:y,lo:v,parts:{},full:!1}}r(t,"hall__case",1.8,11.5);let a=this.nest=new Ot(i.geo(i.part(n,"finds__nest")),i.M);a.geometry.computeBoundingBox();let l=a.geometry.boundingBox,c=1.7/(l.max.x-l.min.x);a.scale.setScalar(c),a.rotation.x=-Math.PI/2+.25,a.position.set(1.8,1.12,11.5),this.g.add(a);for(let[p,x,m]of[[-3.5,13,0],[7,14.5,.2],[-15,11,.4],[14.5,9.5,-.5]])r(t,"hall__bench",p,x,m).castShadow=!1;let h=this.beamM=new Ee({transparent:!0,depthWrite:!1,blending:so,side:2,uniforms:{a:{value:0}},vertexShader:"varying vec2 v;varying float f;void main(){v=uv;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);f=abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying float f;uniform float a;void main(){gl_FragColor=vec4(vec3(1.,.82,.52)*a*.34*f*f*pow(v.y,1.6),1.);}"});this.beam=new Qe(new Fi(.12,1,1,28,1,!0),h,6),this.beam.frustumCulled=!1,this.g.add(this.beam);let f=new Rt;ei.forEach((p,x)=>{let[m,g]=Ce[p],y=(Mi[p][1]-Mi[p][0])*.52;f.makeScale(y,19,y*.62).setPosition(m,9.9,g),this.beam.setMatrixAt(x,f)});let u=[];for(let p in Ce){if(p==="elasmo")continue;let[x,m]={brachio:[14,5],tyran:[11.4,4.2],trice:[9.4,4],stego:[8.4,3.6],raptor:[4.2,2.2]}[p],[g,y,v]=Ce[p];for(let[M,R,A,E]of[[x+.16,.07,0,m/2+.05],[x+.16,.07,0,-m/2-.05],[.07,m+.16,x/2+.05,0],[.07,m+.16,-x/2-.05,0]]){let C=new Oi(M,.09,R);C.translate(A,.47,E),C.rotateY(v),C.translate(g,0,y),C.deleteAttribute("uv"),C.setAttribute("color",new ne(new Array(C.attributes.position.count).fill([.78,.5,.16,.5]).flat(),4)),u.push(C)}}this.rim=new Ot(i.mergeGeometries(u),i.M),this.g.add(this.rim),this.ghost=Array.from({length:7},()=>{let p=new Ot(this.nest.geometry,i.ghostM);return p.visible=!1,this.g.add(p),p}),this.hot=new Ot(this.nest.geometry,i.ghostM.clone()),this.hot.material.uniforms.time=i.time,this.hot.visible=!1,this.g.add(this.hot);let d=new Fi(.025,.025,1,6);d.translate(0,.5,0),d.setAttribute("color",new ne(new Array(d.attributes.position.count).fill([.05,.05,.05,.5]).flat(),4)),d.deleteAttribute("uv"),this.whole=new Ot(this.nest.geometry,i.ghostM.clone()),this.whole.material.uniforms.time=i.time,this.whole.material.uniforms.a.value=.42,this.whole.visible=!1,this.g.add(this.whole),this.rope=new Ot(d,i.M),this.rope.visible=!1,this.g.add(this.rope),this.hang=new ge,this.hang.visible=!1,this.g.add(this.hang)}async show(t){await this.load();let e=this.G,n=e.store.data,i=this.W,r=e.job,o=n.job;this.g.visible=!0,this.upto=o,i.light(t?"night":"hall"),i.weather(0,0),this.nest.visible=o>2,this.beamM.uniforms.a.value=n.up.light?1:0,this.beam.visible=!!n.up.light,this.rim.visible=!!n.up.base;let a=[];for(let l of ei){let c=this.st[l],h=th(l),f=Uf(l,o);c.full=o>=h,c.lo.visible=c.full,c.lo.material.u.al.value=0;for(let u in c.parts)c.parts[u].visible=!c.full&&(u==="frame"?f.size>0:f.has(u));!c.full&&(f.size||r&&e.state==="load"&&r.sk===l)&&a.push(l)}r?.alt&&e.state==="load"&&!a.includes(r.alt[0])&&!this.st[r.alt[0]].full&&a.push(r.alt[0]);for(let l of a)await this.parts(l,Uf(l,o));this.look("all")}settle(){let t=this.G.store.data.job;this.nest.visible=t>2;for(let e of ei){let n=this.st[e];if(t>=th(e)&&!n.full){n.full=!0,n.lo.visible=!0;for(let i in n.parts)n.parts[i].visible=!1}}}async parts(t,e){let n=this.st[t],i=await this.W.glb("sk_"+t),r="sk_"+t+"__";Object.keys(n.parts).length||i.traverse(o=>{if(!o.isMesh||!o.name.startsWith(r))return;let a=o.name.slice(r.length),l=new Ot(this.W.geo(o),this.W.M);l.castShadow=l.receiveShadow=!0,l.visible=!1,n.g.add(l),n.parts[a]=l});for(let o in n.parts)n.parts[o].visible=o==="frame"?!0:e.has(o)}look(t){let e=this.W;if(t==="all"){e.focus(0,2,0,27,2.4);return}let[n,i]=Ce[t],r=Mi[t];e.focus(n,(r[3]+r[2])/2+(t==="elasmo"?Xo:0),i,Math.max(3.2,(r[1]-r[0])*.62),t==="raptor"?1.2:1.8)}lamp(t,e){let n=t==="eggs"?[1.8,11.5]:Ce[t],i=Mi[t],r=i?Math.max(3,(i[1]-i[0])*.72):3.2;this.W.spot.value.set(n[0]+(i?(i[0]+i[1])/2:0),n[1],r,e),this.W.bright(this.W.dim??1)}hide(){this.g.visible=!1,this.W.spot.value.w=0}start(t,e){this.job=t,this.n=e,this.t=0,this.out=0,this.grand=0,this.held=!1;let n=this.list=[],i=t.show?null:t.sk;if(i)for(let h of t.put)n.push([i,h]);else n.push(["nest","nest"]);t.alt&&(n.splice(1,0,[t.alt[0],t.alt[1][0]]),n.push([t.alt[0],t.alt[1][1]])),this.look(i||"raptor"),this.lamp(i||"eggs",t.alt?0:.55),t.alt&&this.W.focus(-14,3,1,12,2),e=this.n=Math.min(e,n.length-1);for(let h=0;h<e;h++)this.fix(n[h]);t.show&&(this.nest.visible=e>0);let r=this.G.folk;r.clear();let o=this.ctr();r.set(0,{x:o.x+(i?3.2:2),z:o.z+4.6,ry:2.7,face:2.9,hat:1,coat:"#4d5f57",dress:!1,long:!1,up:.7}),r.set(1,{x:o.x-3.6,z:o.z+4.8,ry:2.6,face:2.7,coat:"#a5432b",hair:"#d3ccc2",dress:!0,long:!0,up:.7});let a=this.bx=new We,l=this.bxs={},c=(h,f)=>{h.boundingBox||h.computeBoundingBox(),this.pose(this.ghost[6],f),a.union(Nf.copy(h.boundingBox).applyMatrix4(this.ghost[6].matrixWorld)),(l[f]=l[f]||new We).union(Nf)};for(let h of n)c(this.geoOf(h),h[0]);if(i){let h=this.st[i];for(let f in h.parts)f!=="frame"&&h.parts[f].visible&&c(h.parts[f].geometry,i);this.whole.geometry=h.lo.geometry,this.pose(this.whole,i)}this.whole.visible=!!i,this.whole.material.uniforms.a.value=.42,this.pick()}ctr(){let t=this.job;if(t?.show)return Sn(1.8,0,11.5);let[e,n]=Ce[t?.sk||"brachio"];return Sn(e,0,n)}fix([t,e]){if(t==="nest"){this.nest.visible=!0;return}for(let n of e.split(","))this.st[t].parts[n].visible=!0}geoOf([t,e]){if(t==="nest")return this.nest.geometry;let n=this.geos=this.geos||{},i=t+e;if(n[i])return n[i];let r=e.split(",").map(o=>this.st[t].parts[o].geometry);return n[i]=r.length>1?this.W.mergeGeometries(r):r[0]}pose(t,e){e==="nest"?(t.position.copy(this.nest.position),t.rotation.copy(this.nest.rotation),t.scale.copy(this.nest.scale)):(t.position.copy(this.st[e].g.position),t.rotation.copy(this.st[e].g.rotation),t.scale.setScalar(1)),t.updateMatrixWorld(!0)}pick(){let t=this.list[this.n],e=this.G;for(e.ui.count(this.n,this.list.length);this.hang.children.length;)this.hang.remove(this.hang.children[0]);this.ghost.forEach((c,h)=>{let f=this.list[this.n+h];c.visible=!!f,f&&(c.geometry=this.geoOf(f),this.pose(c,f[0]))});let n=this.geoOf(t);this.hot.geometry=n,this.pose(this.hot,t[0]),this.hot.visible=!1;let i=new Ot(n,this.W.M);i.castShadow=!0,i.receiveShadow=!0,this.pose(i,t[0]),n.boundingBox||n.computeBoundingBox();let r=n.boundingBox.clone().applyMatrix4(i.matrixWorld);this.top=Sn((r.min.x+r.max.x)/2,r.max.y,(r.min.z+r.max.z)/2),this.half=Math.max(r.max.x-r.min.x,r.max.y-r.min.y)/2,i.position.sub(this.top),this.hang.add(i),this.hang.visible=this.rope.visible=!0;let o=this.box(),a=o[1]-o[0],l=o[3]-o[2];this.reach=Math.max(.35,this.half*.34,a*.045),this.home=Sn(this.tall()?this.along(this.top.z):this.job.alt?(o[0]+o[1])/2:o[1]-a*.08,o[2]+l*1.12,this.top.z),this.p=this.home.clone(),this.p.y+=l*.8,this.v=Sn(),this.goal=this.home.clone(),this.th=.12,this.om=0,this.fit=0,this.st8="hang",this.wait=0,e.audio.play("sfx-winch",.4),e.ui.part(t)}box(){let t=this.job;if(t.show)return[0,3.6,.6,2.6];if(!this.out&&this.bx){let{min:r,max:o}=this.bx,a=Math.max(0,1.7-o.x+r.x)/2,l=Math.max(0,1.1-o.y+r.y)/2;return[r.x-a,o.x+a,Math.max(.3,r.y-l),o.y+l]}let e=r=>{let[o]=Ce[r],a=Mi[r],l=r==="elasmo"?Xo:Qc;return[o+a[0],o+a[1],l+a[2],l+a[3]]},n=e(t.sk);if(!t.alt||this.out)return n;let i=e(t.alt[0]);return[Math.min(n[0],i[0]),Math.max(n[1],i[1]),Math.min(n[2],i[2]),Math.max(n[3],i[3])]}tall(){return!!this.job?.alt&&!this.out&&this.G.camera.aspect<1}along(t){let e=Ce[this.job.sk],n=Ce[this.job.alt[0]];return e[0]+(n[0]-e[0])*(t-e[1])/(n[1]-e[1])}pts(t,e){if(this.G.state!=="play"&&this.G.state!=="load"){let l=this.at,c=l==="eggs",h=c?[-2,2,.3,2.4]:Mi[l],[f,u]=c?[1.8,11.5]:Ce[l],d=l==="elasmo"?Xo:c?0:Qc,p=1.05;for(let x of[h[0],h[1]])for(let m of[0,d+h[3]*1.02])t.pts.push(Sn(f+x*p,m,u));t.dir.set(.15,.13,1);return}if(this.out&&this.done1){this.sweep(t,e);return}if(this.tall()&&this.bxs){for(let h in this.bxs){let{min:f,max:u}=this.bxs[h],d=Ce[h][1];for(let p of[f.x-.7,u.x+.7])for(let x of[f.y-.3,u.y+.9])t.pts.push(Sn(p,x,d))}let l=Ce[this.job.sk],c=Ce[this.job.alt[0]];t.dir.set(l[0]-c[0],5.2,l[1]-c[1]).normalize();return}let n=this.box(),i=n[3]-n[2],r=this.ctr(),o=n[1]-n[0],a=Math.max(.3,o*.06);for(let l of[n[0]-a,n[1]+a])for(let c of[n[2]-.2,n[3]+i*.34+.2])t.pts.push(Sn(l,c,r.z));t.dir.set(.06,this.job.sk==="elasmo"?-.1:.1,1)}plane(t){let e=this.p?this.p.z:0,n=(e-t.origin.z)/t.direction.z;return W_.copy(t.origin).addScaledVector(t.direction,n)}point(t,e){if(this.out||this.st8!=="hang")return;let n=this.plane(t);if(e==="down"&&(this.held=!0,this.off=Sn(this.p.x-n.x,this.p.y-n.y,0),this.off.length()>this.half*2.4+1&&this.off.set(0,this.half*.5,0)),this.held){let i=this.box(),r=i[3]-i[2];this.goal.set(Wt(n.x+this.off.x,i[0]-1,i[1]+1),Wt(n.y+this.off.y,i[2],i[3]+r*.5),this.p.z)}e==="up"&&this.lift()}lift(){this.held&&(this.held=!1,this.try())}try(){if(this.st8!=="hang")return;let t=Math.hypot(this.p.x-this.top.x,this.p.y-this.top.y),e=this.G;if(t<this.reach){this.st8="set",this.wait=0,this.swing=Math.abs(this.th)+Math.abs(this.om)*.25,this.from=this.p.clone();return}for(let n=this.n+1;n<this.list.length;n++){let i=this.geoOf(this.list[n]);i.boundingBox||i.computeBoundingBox(),this.pose(this.ghost[6],this.list[n][0]);let r=i.boundingBox.clone().applyMatrix4(this.ghost[6].matrixWorld),o=e.camera.position,a=(r.min.z+r.max.z)/2,l=(this.p.z-o.z)/(a-o.z),c=o.x+((r.min.x+r.max.x)/2-o.x)*l,h=o.y+(r.max.y-o.y)*l;if(Math.hypot(c-this.p.x,h-this.p.y)<this.reach){e.ui.pop(nt.notHere,""),e.audio.play("sfx-tap2",.5),this.om+=1.2,this.wait=Math.max(this.wait,5);break}}}key(t){return/^Arrow/.test(t)?(this.ks=this.ks||{},this.ks[t]=1,!0):t==="Space"?(this.try(),!0):!1}keyUp(t){return this.ks&&this.ks[t]?(this.ks[t]=0,!0):!1}update(t){this.t+=t;let e=this.G;if(this.night&&this.dream(t),this.walk&&this.crowd(t),e.state!=="play")return;if(this.out){this.finale(t);return}let n=this.ks,i=this.half;if(n&&this.st8==="hang"){let r=this.box(),o=t*Math.max(1.6,(r[1]-r[0])*.36);this.goal.x=Wt(this.goal.x+((n.ArrowRight||0)-(n.ArrowLeft||0))*o,r[0]-1,r[1]+1),this.goal.y=Wt(this.goal.y+((n.ArrowUp||0)-(n.ArrowDown||0))*o,r[2],r[3]*1.4)}if(this.st8==="hang"){this.wait+=t;let r=this.v.x,o=60,a=13;this.v.x+=((this.goal.x-this.p.x)*o-this.v.x*a)*t,this.v.y+=((this.goal.y-this.p.y)*o-this.v.y*a)*t,this.p.addScaledVector(this.v,t);let l=1.6+i;this.om+=(-(9.8/l)*Math.sin(this.th)*1.3-this.om*1.5-(this.v.x-r)/t/l*.16)*t,this.th=Wt(this.th+this.om*t,-.5,.5);let c=Math.hypot(this.p.x-this.top.x,this.p.y-this.top.y),h=c<this.reach;h&&!this.near&&(e.audio.play("sfx-tap",.3),e.buzz(8)),this.near=h,this.hot.visible=h||this.wait>(this.n<2&&e.jobNo<2?.6:4.5),this.hot.material.uniforms.a.value=h?2.2:1.2}else{let r=this.wait+=t,o=de(0,.32,r);if(this.p.lerpVectors(this.from,this.top,o),this.th*=Math.exp(-t*14),r>.34){let a=this.swing<.16;this.fix(this.list[this.n]),this.hang.visible=this.rope.visible=this.hot.visible=!1,e.audio.play(i>1.8?"sfx-thud":"sfx-clunk",.85),e.shake=.3+Math.min(.5,i*.1),e.buzz(22),e.score(a?40:25),a&&e.ui.pop(nt.tight,"gold");let l=e.boneDust();for(let c=0;c<22;c++)this.W.puff(this.top.x+(Math.random()-.5)*i*1.6,this.top.y-Math.random()*i,this.top.z+.4,(Math.random()-.5)*1.6,.3+Math.random()*.8,Math.random(),1.2,.16+i*.05,l,.3,.5,1);if(this.n++,e.save(),this.n>=this.list.length){this.ghost.forEach(h=>{h.visible=!1}),this.out=.01;let c=this.job;this.done1=c.show||c.sk&&th(c.sk)===Oe.indexOf(c)+1,e.ui.count(this.n,this.list.length)}else this.pick()}}this.hang.position.copy(this.p),this.hang.rotation.z=this.th,this.rope.position.copy(this.p),this.rope.scale.y=Math.max(.5,19-this.p.y),this.rope.rotation.z=this.th*.12}finale(t){let e=this.G,n=this.job,i=this.out+=t,r=this.W;if(!this.done1){this.f0||(this.f0=1,e.ease=2.4),e.frame(),this.whole.material.uniforms.a.value=.42+.5*de(.3,1,i)*de(2.9,2.1,i),i>2.9&&(this.f0=0,this.out=0,e.ease=3,e.next());return}if(this.f0||(this.f0=1,this.fl=0,e.folk.p[0].wave=0,e.ui.quiet(!0),e.ease=1.1,e.frame()),this.lamp(n.sk||"eggs",.55+.42*de(.2,1,i)),i<1.1)r.bright(1-.86*de(.2,1,i));else{let o=[1.3,1.75,2.2];for(;this.fl<3&&i>o[this.fl];)this.fl++,e.audio.play("sfx-lamp",.8),this.fl===1&&e.audio.play("mus-grand",.8),e.shake=.12;r.bright(.16+.28*this.fl),this.beam.visible=this.fl>0,this.beamM.uniforms.a.value=Math.min(1,this.fl*.34)}if(i>2.6&&!this.f1){this.f1=1,e.ui.banner(n.show?nt.eggsUp:nt.up(nt.sk[n.sk],n.sk));for(let o of[0,1])e.folk.p[o].clap=1}e.frame(),i>(n.last?7:8.2)&&(this.f0=this.f1=0,this.out=0,e.ui.quiet(!1),e.ease=3,r.bright(1),n.last?this.opening():e.next())}sweep(t,e){let n=this.job,i=this.ctr(),r=this.out,o=de(0,8,r),a=-.95+o*.95,l=this.box(),c=l[1]-l[0],h=l[3]-l[2],f=1.04-.1*o;for(let u of[-1,1])for(let d of[n.sk==="elasmo"?l[2]-1:-.1,l[3]+h*.08])t.pts.push(Sn((l[0]+l[1])/2+u*c*.5*f,d,i.z));t.dir.set(Math.sin(a),n.sk==="elasmo"?-.16:.035+.05*o,Math.cos(a))}stroll(t){let e=this.G,n=e.folk,i=e.store.data.job;this.settle(),this.job=t||this.job,this.walk=1,this.out=0,this.hang&&(this.hang.visible=this.rope.visible=this.hot.visible=!1),this.ghost?.forEach(l=>{l.visible=!1}),this.whole&&(this.whole.visible=!1),n.clear();let r=ei.filter(l=>this.st[l].full),o=Math.min(20,3+i+r.length);this.at=t?.sk||(t?.show?"eggs":r[r.length-1]||"raptor"),this.lamp(this.at,.5),e.orbit.x=-.35,e.orbit.y=0,this.look("all");let a=ei.filter(l=>this.st[l].full||l===this.at);for(let l=0;l<o;l++){let c=l<5&&this.at!=="eggs"?this.at:a[l%Math.max(1,a.length)]||"raptor",h=this.spot(c,l),f=n.set(l,{...h,kid:l%5===3?1:0,up:.75,hat:l===2?1:0});f.face=this.toward(c,h),f.ry=f.face,f.k=c,f.next=3+l*1.7%7}}spot(t,e){let n=e%2?1:-1;if(t==="eggs")return{x:1.8+n*(1.9+Kt(e,1)*1.6),z:12.2+Kt(e,2)*1.6};if(t==="raptor")return{x:Ce[t][0]+n*(2.7+Kt(e,1)*1.8),z:Ce[t][1]+.4+Kt(e,2)*2};let[i,r]=Ce[t],o=t==="elasmo"?6:(Mi[t][1]-Mi[t][0])*.9,a={brachio:3.6,tyran:3.2,trice:3.1,stego:2.9,raptor:2.2,elasmo:1}[t];return{x:i+n*(.24+.34*Kt(e,1))*o,z:r+a+Kt(e,2)*1.8,y:0}}toward(t,e){let[n,i]=t==="eggs"?[1.8,11.5]:Ce[t];return Math.atan2((n-e.x)*.5,i-e.z)}crowd(t){if(this.G.state==="play"&&!this.night)return;let e=this.G.folk;e.p.forEach((n,i)=>{if(!(!n.on||!n.k)){if(n.tx!==null){n.up=0;return}if(n.up+=(.75-n.up)*Math.min(1,t*3),n.next-=t,n.next<0){n.next=5+Kt(i,this.t*3|0)*7;let r=this.spot(n.k,i+(this.t*10|0));e.go(n,r.x,r.z,n.kid?1.7:1),n.face=this.toward(n.k,r)}}})}opening(){let t=this.G,e=t.camera;this.fov=e.fov,e.aspect<1&&(e.fov=66,e.updateProjectionMatrix()),this.night=.01,this.walk=0,t.folk.clear(),this.W.light("night"),this.beam.visible=!0,this.beamM.uniforms.a.value=1;for(let n of ei){let i=this.st[n];i.full=!0,i.lo.visible=!0;for(let r in i.parts)i.parts[r].visible=!1}this.look("all"),t.ui.quiet(!0),t.ui.banner(nt.night),t.audio.play("mus-night",.9);for(let n=0;n<20;n++){let i=t.folk.set(n,{x:(Kt(n,1)-.5)*9,z:21+Kt(n,2)*5,ry:Math.PI,kid:n%5===3?1:0,up:0}),r=ei[n%6],o=this.spot(r,n);t.folk.go(i,o.x,o.z,1.7+Kt(n,4)*.5),i.face=this.toward(r,o)}this.G.state="night"}lens(){let t=this.G.camera;this.fov&&(t.fov=this.fov,this.fov=0,t.updateProjectionMatrix())}dream(t){let e=this.G,n=this.night+=t,i=this.W,r=[[0,-2,2.2,23.5,0,5,0],[6,0,2.6,19.5,0,6.5,-5],[11.5,-12,2.4,16,-14.5,3.6,0],[16.5,-1,1.8,17,3,7.4,0],[21.5,13,2.2,17,14,3.4,0],[27,0,6.5,23.5,0,5.2,-3],[40,0,6.8,23.5,0,5.2,-3]],o=0;for(;o<r.length-2&&n>r[o+1][0];)o++;let a=r[o],l=r[o+1],c=de(0,1,Wt((n-a[0])/(l[0]-a[0]),0,1)),h=u=>a[u]+(l[u]-a[u])*c;e.goPos.set(h(1),h(2),h(3)),e.goAt.set(h(4),h(5),h(6)),e.camPos.copy(e.goPos),e.camAt.copy(e.goAt),i.spot.value.set(h(4),h(6)+1,12+14*de(23,27,n),.72);let f=de(7,11,n)*(1-de(23,26,n));for(let u of ei)this.st[u].lo.material.u.al.value=f;i.bright(1.1+.5*f),this.beamM.uniforms.a.value=.6+.9*f;for(let u of e.folk.p)u.tx===null&&(u.up=Math.min(1,u.up+t),u.clap=n>24?1:0);n>23.5&&!this.nb&&(this.nb=1,e.ui.banner(nt.nightEnd),e.audio.play("mus-win",.8)),Math.random()<.3&&i.puff((Math.random()-.5)*40,3+Math.random()*9,(Math.random()-.5)*18,.1,.1,0,4,.06,e.boneDust(),.6,-.02,0),n>30&&(this.lens(),this.night=0,this.nb=0,e.ui.quiet(!1),i.light("hall"),e.next())}dispose(){this.lens(),this.held=!1,this.ks=null,this.walk=0,this.f0=this.f1=0,this.hang&&(this.hang.visible=this.rope.visible=this.hot.visible=!1),this.ghost?.forEach(t=>{t.visible=!1}),this.whole&&(this.whole.visible=!1),this.night=0,this.G.ease=3,this.G.ui.quiet(!1),this.W.dim!==1&&this.W.bright(1)}};var Xe=(s,t,e)=>new P(s,t,e),Ns=Xe(),X_=Xe(),Of=new Rt,Yo=Xe(),eh=Xe(),nh=Xe(0,1,0);function q_(s,t,e,n){let i=n.p.split("/")[1].split(","),r=e==="sk_elasmo"&&/^(leg|arm)/.test(i[0]),o=i.map(y=>{let v=s.geo(s.part(t,e+"__"+y));return r&&v.rotateX(Math.PI/2),v.computeBoundingBox(),v});if(i.length>1&&/^(leg|arm)/.test(i[0])){let y=o[0].boundingBox.max.x-o[0].boundingBox.min.x;o[1].translate(y*1.12,0,0)}let a=o.length>1?s.mergeGeometries(o):o[0];a.computeBoundingBox();let l=a.boundingBox.getSize(Xe()),c=a.boundingBox.getCenter(Xe()),h=n.w/Math.max(l.x,l.y),f=Math.min(h*.62,.5/Math.max(.01,l.z));a.translate(-c.x,-c.y,-a.boundingBox.max.z),a.scale(h,h,f),a.rotateZ((n.r||0)*Math.PI/180),a.computeBoundingBox();let u=a.boundingBox,d=Math.min(.5,l.z*f);a.translate(n.x-(u.min.x+u.max.x)/2,n.y-(u.min.y+u.max.y)/2,-n.d);let p=a.attributes.color,x=[0,0,0];for(let y=0;y<p.count;y++)x[0]+=p.getX(y),x[1]+=p.getY(y),x[2]+=p.getZ(y);let m=[.8,.66,.46].map((y,v)=>y/(x[v]/p.count));for(let y=0;y<p.count;y++)p.setXYZ(y,...m.map((v,M)=>{let R=[p.getX(y),p.getY(y),p.getZ(y)][M]*v;return Math.min(1,R*.75+v*x[M]/p.count*.25)}));let g=a.index?a.toNonIndexed():a;return{...n,geo:a,tri:g.attributes.position.array,mid:-n.d-d*.5,r:n.w/2,kind:n.p.startsWith("finds")?i[0]:n.p.split("/")[1],small:n.small||0,frag:n.frag||0}}var Ko=class{constructor({W:t,renderer:e,camera:n,ui:i,audio:r,store:o}){Object.assign(this,{W:t,renderer:e,camera:n,ui:i,audio:r,store:o,state:"boot",touch:!1,started:!0,shake:0,paused:!1,whole:100,find:0,ph:0,flow:[],cur:null,jobNo:0,t:0,orbit:{x:0,y:0,vx:0},cut:0,lifting:null}),this.ground=new Is(t),t.scene.add(this.ground.root),this.yard=new Vo(this);let a=this.ground.root,l=new xe;for(let[c,h]of[["position",3],["normal",3],["color",4]])l.setAttribute(c,new ne(new Array(3*h).fill(0),h));this.boneMesh=Array.from({length:5},()=>{let c=new Ot(l,t.mk());return c.material.u.old.value=1,c.visible=!1,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,a.add(c),c}),this.toolRoot=new ge,this.toolRoot.visible=!1,a.add(this.toolRoot),this.tools={},this.ring=new Ot(new So(.94,1.02,40),new $e({color:"#fff3d6",transparent:!0,opacity:.55,depthTest:!1,toneMapped:!1})),this.ring.visible=!1,this.ring.renderOrder=5,a.add(this.ring),this.cloth(),this.sea(),this.cracks(),this.camPos=Xe(0,6,14),this.camAt=Xe(),this.goPos=Xe(0,6,14),this.goAt=Xe(),this.up=Xe(0,1,0),this.ease=3,this.view={pts:[],dir:Xe(0,.4,1)}}async first(){await this.yard.show("desert");let t=await this.W.glb("folk");this.folk=new Go(this.W,t,20),this.museum=new qo(this),this.crane=new Wo(this)}async gear(){return this.toolsReady?this.toolsReady:this.toolsReady=this.W.glb("gear").then(t=>{let e=this.W;for(let n of["air0","air1","brush0","brush1","chisel0","chisel1","mallet0","mallet1","pick0","pick1","plast0","scan0"]){let i=new Ot(e.geo(e.part(t,"gear__"+n)),e.M);i.castShadow=!0,i.receiveShadow=!0,i.visible=!1,this.tools[n]=i,this.toolRoot.add(i)}this.chips=new Ho(e,e.geo(e.part(t,"gear__chip"))),this.ground.root.add(this.chips.m)})}showTool(t){let e=this.store.data.up[t]&&this.tools[t+1]?1:0;for(let n in this.tools)this.tools[n].visible=n===t+e||t==="chisel"&&n==="mallet"+e;this.toolRoot.visible=!0}async boneGeo(t){let e=t.p.split("/")[0],n=e==="finds"?"finds":"sk_"+e;return q_(this.W,await this.W.glb(n),n,t)}setPlace(t){this.yard.k!==t&&console.info("place",t,this.yard.k)}cloth(){let t=new qn(8.4,8.6,14,14),e=t.attributes.position,n=[];t.translate(0,-4.3,0);for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),l=Math.floor((o+4.2)/1.2)%2;e.setZ(r,.16*Math.cos(o*.9)-.12*Math.abs(Math.sin(a*1.8)));let c=l?[.82,.72,.52]:[.55,.2,.12];n.push(...c,1)}t.computeVertexNormals(),t.setAttribute("color",new ne(n,4)),t.deleteAttribute("uv"),this.canvasM=this.W.mk(),this.canvasM.side=2;let i=this.awn=new Ot(t,this.canvasM);i.position.set(0,4.2,1.1),i.castShadow=!0,i.receiveShadow=!0,i.visible=!1,this.ground.root.add(i)}canopy(t){let e=this.awn;e.visible=t>.01,e.scale.y=Math.max(.02,t),e.position.z=1.1+Math.sin(this.t*5)*.04}sea(){let t=this.waveM=new Ee({transparent:!0,depthWrite:!1,uniforms:{time:this.W.time,a:{value:1}},vertexShader:"varying vec2 v;uniform float time;void main(){v=position.xy;vec3 p=position;p.z+=.1*sin(p.x*1.1+time*2.)+.06*sin(p.y*2.3-time*3.)+smoothstep(-1.6,-.2,p.y)*.12;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;uniform float time,a;void main(){float e=-v.y+.35*sin(v.x*1.3+time)+.2*sin(v.x*3.1-time*1.7);float f=smoothstep(.0,.12,e)*(1.-smoothstep(.25,1.1,e))+.35*smoothstep(.75,1.,sin(v.x*3.+sin(v.y*4.+time*2.)*1.6+v.y*5.))*smoothstep(4.,.5,e);vec3 c=mix(vec3(.16,.5,.55),vec3(.05,.27,.38),smoothstep(0.,6.,e));c=mix(c,vec3(.95,.97,.94),clamp(f,0.,1.));gl_FragColor=vec4(c,smoothstep(0.,.1,e)*mix(.62,.95,clamp(f+e*.05,0.,1.))*a);
#include <colorspace_fragment>
}`}),e=new qn(46,16,60,26);e.translate(0,-8,0),this.wave=new Ot(e,t),this.wave.visible=!1,this.wave.frustumCulled=!1,this.wave.renderOrder=3,this.ground.root.add(this.wave)}water(t){this.wave.visible=t>0,t>0&&this.wave.position.set(0,-Mt+t-.2,.16)}cracks(){let t=[],e=[],n=[];for(let r=0;r<4;r++){let o=r*1.62+.4,a=0,l=0,c=.028;for(let h=0;h<5;h++){let f=.09+Kt(r,h)*.06,u=a+Math.cos(o)*f,d=l+Math.sin(o)*f,p=c*.72,x=-Math.sin(o),m=Math.cos(o),g=t.length/3;t.push(a+x*c,l+m*c,0,a-x*c,l-m*c,0,u+x*p,d+m*p,0,u-x*p,d-m*p,0);for(let y=0;y<4;y++)n.push(.035,.018,.012,1);e.push(g,g+1,g+2,g+2,g+1,g+3),a=u,l=d,c=p,o+=(Kt(h,r+4)-.5)*1.7}}let i=new xe;i.setAttribute("position",new ne(t,3)),i.setAttribute("color",new ne(n,4)),i.setIndex(e),i.computeVertexNormals(),this.ck=new Qe(i,this.W.M,24),this.ck.frustumCulled=!1,this.ck.count=0,this.ground.root.add(this.ck)}crackAt(t,e,n){let i=this.ck.count%24;Of.makeRotationZ(t*7+e*3).setPosition(t,e,n+.012),this.ck.setMatrixAt(i,Of),this.ck.instanceMatrix.needsUpdate=!0,this.ck.count=Math.min(24,this.ck.count+1)}boneDust(){return this._bd=this._bd||new wt("#e6d3ad")}hurt(t,e){this.whole=Math.max(20,this.whole-t),this.ui.whole(this.whole,e)}score(t){this.store.score(t)}buzz(t){if(this.touch&&!this.fast)try{navigator.vibrate?.(t)}catch{}}hint(t){this.ui.hint(t)}gotFind(t){this.find=1,this.learn(t),this.score(25)}learn(t){let e=this.store.data;e.dex[t]===0&&(e.dex[t]=1,(this.newDex=this.newDex||[]).push(t))}setJob(t){this.job=t,this.jobNo=Math.max(0,Oe.findIndex(e=>e.id===t.id))}async begin(t){let e=this.job;this.store.touch(),this.state="load",this.whole=t?t.whole:100,this.find=t?t.find:0,this.newDex=[],this.flow=e.patches.map((n,i)=>["dig",i]),e.crane&&this.flow.push(["crane"]),e.put.length&&this.flow.push(["put"]),this.ph=t?Math.min(t.ph,this.flow.length-1):0,await this.phase(t)}async phase(t){let e=this.flow[this.ph],n=this.ui;this.state="load",this.store.shade(!0),n.clear(),await this.wait(.3),this.cur?.dispose(),this.cur=null,this.lifting=null,this.orbit.x=this.orbit.y=0,this.folk.clear(),this.ease=3;try{if(await this.gear(),e[0]==="dig"){this.museum.hide(),await this.yard.show(this.job.k),this.ground.root.visible=!0,this.crane.hide(),this.ck.count=0;let i=new vr(this,this.job,e[1]);this.camp(),this.cur=i,n.dig(this,i),await i.load(),t?.s&&(i.bones.forEach((r,o)=>{t.f[o]&&(r.found=1,r.mesh.visible=!0,(!i.has("plaster")||t.d[o])&&(r.done=1))}),this.ground.restore(t.s,t.f),i.bones.forEach((r,o)=>{t.d[o]&&i.has("plaster")&&i.wrap(o)}),this.ground.flush(),i.check()),e[1]+1<this.job.patches.length?this.pre(this.job.patches[e[1]+1]):this.job.put.length&&this.museum.load().catch(r=>console.info(r)),i.t=0,this.firstHint(i)}else if(e[0]==="crane"){if(this.museum.hide(),await this.yard.show(this.job.k),this.ground.root.visible=!0,t){let i=new vr(this,this.job,this.job.patches.length-1);await i.load(),i.dispose(),this.boneMesh.forEach(r=>r.visible=!1)}this.camp(),this.cur=this.crane,n.lift(this,this.crane),this.crane.start(this.job),this.hint("crane")}else this.ground.root.visible=!1,this.yard.hide(),this.crane.hide(),await this.museum.show(),this.cur=this.museum,n.lift(this,this.museum),this.museum.start(this.job,t?.put||0),this.hint(this.job.alt?"sortput":"put")}catch(i){console.info(i),this.store.shade(!1),this.ui.toast("failed"),await this.wait(1.4),this.title();return}this.tune(e[0]!=="put"),this.state="play",this.frame(!0),this.save(),this.store.shade(!1)}wait(t){return this.fast?Promise.resolve():new Promise(e=>setTimeout(e,t*1e3))}pre(t){for(let e of t.bones){let n=e.p.split("/")[0];this.W.glb(n==="finds"?"finds":"sk_"+n).catch(()=>{})}this.W.glb("finds").catch(()=>{})}firstHint(t){let e=this.jobNo;if(this.job.id==="day")return this.hint("dig");let n=["dig",t.n?null:"chisel",t.n?null:"fragile",null,t.n?"air":null,t.n?null:"scan",null,t.n?null:"snow",t.n?null:"sort",null,null,null][e];n&&!(e===0&&t.n)&&(this.hint(n),n==="chisel"&&this.ui.flash("chisel"),n==="air"&&this.ui.flash("air"),n==="scan"&&this.ui.flash("scan"))}camp(){let t=this.yard,e=this.folk,n=t.base.z,i=this.job?.k==="coast"||t.k==="coast"?-1:1,r=(o,a,l,c)=>e.set(o,{x:a,z:n+l,y:t.y(a,n+l),...c});r(0,4.2*i,2,{hat:1,coat:"#4d5f57",dress:!1,long:!1,ry:-2.2*i,face:-2.6*i}),r(1,-5.4*i,2.4,{coat:"#a5432b",hair:"#d3ccc2",dress:!0,long:!0,face:2.5*i,ry:2.5*i})}patchDone(t){this.lifting={t:0,d:t},this.ui.done(this),this.ui.clearHint(),this.score(40);for(let e of[0,1])this.folk.p[e].wave=1;for(let e of t.bones)e.small||(e.kind==="feather"||e.kind==="print")&&this.learn(e.kind)}liftUp(t){let e=this.lifting;e.t+=t;let n=e.d;if(e.t>.9&&!e.on&&(e.on=1,this.audio.play("sfx-lift",.7),this.shake=.2),e.t>.9){let i=e.t-.9;n.bones.forEach((r,o)=>{let a=r.mesh,l=de(0,1.4,i-o*.16);if(a.position.set(-r.x*l*.25,l*.9,l*2.1+Math.sin(i*3+o)*.06*l),a.visible&&i>0&&i<1.2&&Math.random()<.5){let c=Math.random()*6.28;n.dust(r.x+Math.cos(c)*r.r*.7,r.y+Math.sin(c)*r.r*.4,a.position.z,0,0,-.5,.9,.12,n.col(1),.3,1.5,.6)}})}if(e.t>3.2){this.lifting=null;for(let i of this.boneMesh)i.position.set(0,0,0);this.next()}}next(){this.ph++,this.ph<this.flow.length?this.phase():this.finish()}save(t){let e=this.store.data,n=this.cur;if(this.state!=="play"||this.lifting||!n)return;let i={id:this.job.id,day:this.job.day||0,ph:this.ph,whole:Math.round(this.whole),find:this.find,put:t||0};n.name==="dig"?(i.s=this.ground.save(),i.f=n.bones.map(r=>r.found?1:0),i.d=n.bones.map(r=>r.done?1:0)):n.name==="put"&&(i.put=n.n),e.part=i,this.store.write(),this.saveT=0}async finish(){let t=this.store,e=t.data,n=this.job,i=n.id==="day",r=this.jobNo;this.state="result",this.cur?.dispose?.();let o=this.whole>=90&&this.find?3:this.whole>=75?2:1,a=!i&&e.job<=r,l=t.rank(),c=Math.round((n.pay*(.5+this.whole/200)+this.find*20)*(i||a?1:.4));i&&e.daily===n.day&&(c=Math.round(c*.3)),i?(e.daily!==n.day&&e.days++,e.daily=n.day):(e.stars[r]=Math.max(e.stars[r],o),a&&(e.job=r+1),n.sk&&!Oe.some((u,d)=>u.sk===n.sk&&d>r)&&this.learn(n.sk),n.show&&this.learn("eggs")),e.money+=c,e.part=null,t.score(Math.round(this.whole)+o*50),t.write();let h={stars:o,pay:c,whole:Math.round(this.whole),find:this.find,fresh:this.newDex,up:t.rank()!==l?t.rank():"",first:a};this.newDex=[],n.put.length||(t.shade(!0),await this.wait(.3),this.ground.root.visible=!1,this.yard.hide(),this.crane.hide(),await this.museum.show(),this.folk.clear()),this.museum.stroll(n),this.frame(!0),t.shade(!1),this.ui.result(this,h),this.audio.play(o>2?"mus-win":"mus-end",.75)}tune(t){t!==!!this.song&&(this.song=t,t?this.audio.loop("mus-dig",.3):this.audio.stop("mus-dig"))}quit(){this.tune(!1),this.save(),this.cur?.dispose?.(),this.cur=null,this.lifting=null,this.paused=!1;for(let t of this.boneMesh)t.position.set(0,0,0)}async leave(){this.quit(),this.state="load",this.store.submit(),this.store.shade(!0),this.ui.clear(),await this.wait(.3),this.title()}nextJob(){let t=this.store.data.job;return t<Oe.length?Oe[t]:null}today(){let t=new Date;return qc(t.getFullYear()*1e4+(t.getMonth()+1)*100+t.getDate())}resumeJob(){let t=this.store.data.part;return t?t.id==="day"?qc(t.day):Oe.find(e=>e.id===t.id)||null:null}async title(){this.state="title",this.orbit.x=this.orbit.y=0;let t=this.store;this.crane?.hide(),this.museum?.hide(),this.toolRoot.visible=this.ring.visible=!1,this.canopy(0),this.water(-1),this.chips&&(this.chips.m.visible=!1),(this.yard.k!=="desert"||!this.yard.g.visible)&&await this.yard.show("desert"),this.W.weather(1,.2),this.ground.root.visible=!0,this.ck.count=0;let e=this.titleBone=this.titleBone||await this.boneGeo({p:"tyran/skull,jaw",w:6.1,x:-.1,y:.35,r:-7,d:.02});this.boneMesh.forEach((n,i)=>{n.visible=!i,n.position.set(0,0,0)}),this.boneMesh[0].geometry=e.geo,this.boneMesh[0].material.u.gleam.value=0,this.ground.u.wet.value=0,this.ground.u.scan.value.set(0,0,-1,0),this.ground.fresh([e],[.12,.36],5,-.7),this.ground.expose((n,i)=>1.5-n*.1-Math.max(0,-i-1.2)*.9),this.ground.flush(),this.folk.clear(),this.camp(),this.folk.p[0].point=1,this.ui.title(this),this.frame(!0),t.shade(!1)}async visit(){this.state="visit",this.store.touch(),this.store.shade(!0),this.ui.clear(),await this.wait(.3),this.ground.root.visible=!1,this.yard.hide(),this.folk.clear(),await this.museum.show(),this.museum.stroll(null),this.frame(!0),this.store.shade(!1),this.ui.visit(this)}fit(){this.frame(!0)}frame(t){if(this.state==="boot"||this.state==="night")return;let e=this.view,n=this.camera;e.pts.length=0;let i=this.ground.root.matrixWorld,r=(f,u,d)=>e.pts.push(Xe(f,u,d).applyMatrix4(i)),o=this.ground.root.rotation.x+Math.PI/2,a=Math.PI/2-o,l=this.ui.insets(this),c=n.aspect>1,h=0;if(this.state==="title"){let f=c?3.5:3.3;r(-f,-2.2,0),r(f,-2.2,0),r(-f,2.6,.2),r(f,2.6,.2),e.dir.set(c?-.34:-.2,.2,1)}else if(this.cur?.pts)this.cur.pts(e,c);else if(this.state==="result"||this.state==="visit")this.museum.pts(e,c);else{let f=c?3.35:3.45;for(let u of[-f,f])for(let d of[-f,f])r(u,d,0);h=Wt(a-(c?.44:.36),.18,.8),e.dir.set(c?-.2:-.12,Math.tan(h),1)}e.dir.normalize(),e.ins=l,this.solve(),t&&(this.camPos.copy(this.goPos),this.camAt.copy(this.goAt),this.place())}solve(){let t=this.view,e=this.camera,n=t.pts,i=innerWidth,r=innerHeight,o=t.ins,a=o.l/i*2-1,l=1-o.r/i*2,c=1-o.t/r*2,h=o.b/r*2-1,f=Math.tan(e.fov*Math.PI/360),u=f*e.aspect,d=this.goAt.set(0,0,0);for(let m of n)d.add(m);d.multiplyScalar(1/n.length);let p=X_.copy(t.dir).applyAxisAngle(nh,this.orbit.x);p.y=Wt(p.y+this.orbit.y,.03,.96),p.normalize(),Yo.crossVectors(nh,p).normalize(),eh.crossVectors(p,Yo);let x=14;for(let m=0;m<9;m++){let g=9,y=-9,v=9,M=-9;for(let A of n){Ns.copy(A).sub(d);let E=Math.max(.5,x-Ns.dot(p)),C=Ns.dot(Yo)/E/u,L=Ns.dot(eh)/E/f;g=Math.min(g,C),y=Math.max(y,C),v=Math.min(v,L),M=Math.max(M,L)}let R=Math.max((y-g)/(l-a),(M-v)/(c-h));d.addScaledVector(Yo,((g+y)/2-(a+l)/2*R)*u*x).addScaledVector(eh,((v+M)/2-(h+c)/2*R)*f*x),x*=R}this.goPos.copy(d).addScaledVector(p,x)}place(){let t=this.camera;if(t.position.copy(this.camPos),this.shake>.004&&!this.fast){let e=this.shake*.09,n=this.t*60;t.position.x+=Math.sin(n*1.3)*e,t.position.y+=Math.cos(n*1.7)*e}t.up.copy(nh),t.lookAt(this.camAt),t.updateMatrixWorld()}turn(t,e){this.orbit.x=this.state==="play"?Wt(this.orbit.x-t*.004,-.5,.5):this.orbit.x-t*.005,this.orbit.y=Wt(this.orbit.y+e*.002,-.14,.22),this.solve()}ray(t,e){let n=this.camera;return Ns.set(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(n),this._r=this._r||{origin:Xe(),direction:Xe()},this._r.origin.copy(n.position),this._r.direction.copy(Ns).sub(n.position).normalize(),this._r}point(t,e,n,i){if(this.state==="visit"||i||this.state==="result"){n!=="down"&&this.turn(t-this.lx,e-this.ly),this.lx=t,this.ly=e;return}if(this.state!=="play"||this.paused||this.lifting||!this.cur)return;let r=this.touch?this.cur.name==="dig"?44:26:0;this.cur.point(this.ray(t,e-r),n),n==="down"&&this.ui.pressed(this)}lift_(){this.cur?.lift?.()}key(t,e){return!this.cur||this.lifting?!1:this.cur.keyUp&&!e?this.cur.keyUp(t):e?(this.keys=this.keys||{},this.cur.name==="dig"&&/^(Arrow|Space)/.test(t)?(t==="Space"?(this.keyDig=1,this.cur.down=!0):this.keys[t]=1,!0):this.cur.key(t)):this.cur.name==="dig"&&this.keyDig&&t==="Space"?(this.keyDig=0,this.cur.lift(),!0):(delete this.keys?.[t],!1)}update(t){if(this.paused)return;this.t+=t;let e=this.W;if(e.time.value+=t,this.shake*=Math.exp(-t*7),this.state==="play"&&this.cur){if(this.cur.name==="dig"){let i=this.keys,r=this.cur;if(i){let o=t*(1.3+3.2*Math.min(1,(this.keyT||0)*2.2)),a=(i.ArrowRight?1:0)-(i.ArrowLeft?1:0),l=(i.ArrowUp?1:0)-(i.ArrowDown?1:0);this.keyT=a||l?(this.keyT||0)+t:0,(a||l)&&(r.q.x=Wt(r.q.x+a*o,-Mt,Mt),r.q.y=Wt(r.q.y+l*o,-Mt,Mt))}this.cur.frz>0&&!this.fast&&(this.cur.frz-=t,t*=.15)}this.cur.update(t),this.lifting&&this.liftUp(t),this.saveT=(this.saveT||0)+t,this.saveT>6&&this.save(),this.playT=(this.playT||0)+t}else this.state==="result"||this.state==="visit"?(this.fast||(this.orbit.x+=t*.035,this.solve()),this.museum.update(t)):this.state==="night"?this.museum.update(t):this.state==="title"&&(this.ground.flush(),this.titleT=(this.titleT||0)+t);this.folk?.update(t),e.tickP(t);let n=1-Math.exp(-t*this.ease);this.camPos.lerp(this.goPos,n),this.camAt.lerp(this.goAt,n),this.place(),this.ui.tick(t,this)}render(){let t=this.W.slow;this.fr=(this.fr||0)+1,(!t||this.fr%3===1)&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.W.scene,this.camera)}};var Vi=(s,t)=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),gt=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},ye=(s,t,e,n)=>{let i=gt("button",s,t);return i.type="button",i.dataset.id=e,i.addEventListener("click",n),i},Ff="http://www.w3.org/2000/svg",Zo=(s,t=2.4)=>{let e=document.createElementNS(Ff,"svg");e.setAttribute("viewBox","0 0 32 32"),e.setAttribute("aria-hidden","true");for(let n of s){let i=document.createElementNS(Ff,"path");i.setAttribute("d",n[0]),i.setAttribute("fill",n[1]?"currentColor":"none"),n[1]||(i.setAttribute("stroke","currentColor"),i.setAttribute("stroke-width",t),i.setAttribute("stroke-linecap","round"),i.setAttribute("stroke-linejoin","round")),e.append(i)}return e},jo={pick:[["M4 13C9 6 20 4 28 9 20 9 13 11 8 16Z",1],["M15 10 24 28"]],chisel:[["M20 3 26 9 17 18 11 12Z",1],["M13 15 5 27 17 19"]],brush:[["M13 3h6v11h-6z",1],["M9 14h14v4H9z",1],["M10 19v8M14 19v9M18 19v9M22 19v8"]],air:[["M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0",1],["M18 14l5 3M25 13h4M25 18h4M24 23h3"]],plast:[["M5 13h22l-3 14H8Z",1],["M8 9c3-5 13-5 16 0"]],scan:[["M16 16 26 6M7 25a13 13 0 0 1 0-18M11 21a7 7 0 0 1 0-10"],["M14 16a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",1]],tent:[["M3 26 16 6 29 26Z",1],["M16 6V3"]],pause:[["M11 7v18M21 7v18"]],star:[["M16 3l3.8 8.3 9 1-6.700 6.200 1.900 9L16 23l-8 4.500 1.900-9L3.200 12.300l9-1Z",1]]},Bf=s=>{let t=gt("div","stars");t.setAttribute("role","img"),t.setAttribute("aria-label",Vi(nt.stars,{n:s}));for(let e=0;e<3;e++){let n=Zo(jo.star);e<s&&n.classList.add("on"),n.style.setProperty("--i",e),t.append(n)}return t},Jo=class{constructor(t){this.root=t,this.hud=gt("div","hud"),this.box=gt("div","box"),this.tw=gt("div","toasts"),this.tw.setAttribute("role","status"),this.wT=0,this.hintT=0,this.queue=[],this.first=t.querySelector(".box")}mount(){this.on||(this.on=1,this.root.replaceChildren(this.hud,this.box,this.tw))}loading(t){let e=this.first?.querySelector(".wait");if(e&&!this.on){e.textContent=t;return}this.mount(),this.open([gt("p","wait",t)],"titled")}insets(t){let e=innerWidth,n=innerHeight,i=e>n,r=t.state;return r==="title"?i?{l:e*.36,r:e*.02,t:n*.06,b:n*.06}:{l:10,r:10,t:n*.2,b:n*.36}:r==="result"?i?{l:e*.03,r:Math.min(e*.5,410),t:n*.08,b:n*.1}:{l:8,r:8,t:n*.07,b:n*.5}:r==="visit"?{l:14,r:14,t:60,b:90}:t.cur&&t.cur.name!=="dig"?{l:12,r:12,t:n<520?56:92,b:n<520?14:40}:i?n<520?{l:96,r:96,t:8,b:6}:{l:120,r:120,t:74,b:104}:{l:6,r:6,t:104,b:128}}open(t,e){this.mount(),this.root.className="modal "+e,this.box.replaceChildren(...t),delete this.box.dataset.poglCard,requestAnimationFrame(()=>(this.box.querySelector("[data-focus]")||this.box.querySelector("button"))?.focus({preventScroll:!0}))}shut(){this.root.className="",this.box.replaceChildren()}clear(){this.mount(),this.shut(),this.hud.replaceChildren(),this.tw.replaceChildren(),this.hintE=null,this.bars=null,this.mode=""}quiet(t){this.root.classList.toggle("quiet",!!t)}title(t){this.clear();let e=t.store,n=e.data,i=t.resumeJob(),r=t.nextJob(),o=gt("div","titlebox");o.append(gt("h1","",nt.title),gt("p","sub",nt.sub));let a=gt("div","acts"),l=()=>{let h=i||r||t.today();if(e.touch(),t.setJob(h),i){t.begin(n.part);return}n.job===0?t.begin():this.brief(t,h)},c=ye("big",i||n.job?r||i?nt.go:nt.today:nt.start,"start",l);if(c.dataset.focus="",a.append(c),n.job>0){a.append(gt("p","line",`${e.rank()} · ${Vi(nt.coin,{n:n.money})}`));let h=gt("div","row");h.append(ye("sm",nt.shopB,"shop",()=>this.shop(t)),ye("sm",nt.listB,"list",()=>this.list(t)),ye("sm",nt.dexB,"dex",()=>this.dex(t)),ye("sm",nt.hallB,"visit",()=>t.visit())),n.job>=2&&h.append(ye("sm",nt.today,"today",()=>{e.touch();let f=t.today();t.setJob(f),this.brief(t,f)})),a.append(h)}o.append(a),this.open([o],"titled"),this.box.dataset.poglCard="start"}brief(t,e){let n=nt.jobs[e.id],i=gt("div","card tag");i.append(gt("p","who",`${nt.places[e.k]} · ${nt.director}`),gt("h2","",n[0]),gt("p","say",n[1]));let r=gt("div","row"),o=ye("big",nt.begin,"begin",()=>t.begin());o.dataset.focus="",r.append(o,ye("txt",nt.back,"back",()=>t.title())),i.append(r),this.open([i],"side")}top(t){let e=gt("div","top"),n=ye("ic","","pause",()=>this.pause(t));n.setAttribute("aria-label",nt.pauseL),n.append(Zo(jo.pause));let i=this.wh=gt("div","whole");i.append(gt("span","",nt.whole),this.whN=gt("b","",`${Math.round(t.whole)}%`)),e.append(i,n),this.hud.append(e)}whole(t,e){if(!this.whN)return;let n=`${Math.round(t)}%`;n!==this.whN.textContent&&(this.whN.textContent=n,this.wh.classList.toggle("low",t<75),e||(this.wh.classList.remove("hit"),this.wh.offsetWidth,this.wh.classList.add("hit")))}dig(t){this.clear(),this.mode="dig",this.G=t,this.top(t);let e=this.core=gt("div","core");e.setAttribute("role","progressbar"),this.fill=gt("i"),e.append(this.fill),this.hud.append(e),this.bar=gt("div","tools"),this.hud.append(this.bar),this.list_=""}tools(t){if(this.mode!=="dig")return;let e=t.tools(),n=t.needCover(),i=e.join()+n;if(i!==this.list_)if(this.list_=i,this.bar.replaceChildren(),this.tb={},this.bar.style.setProperty("--n",e.length+(n?1:0)),e.forEach((r,o)=>{let a=ye("tool","",r,()=>{t.sel(r)});a.append(Zo(jo[r]),gt("span","",nt.tool[r]),gt("kbd","",String(o+1))),this.tb[r]=a,this.bar.append(a)}),n){let r=this.cv=ye("tool cover","","cover",()=>t.toggle());r.append(Zo(jo.tent),gt("span","",nt.cover[0]),gt("kbd","",nt.coverKey)),this.bar.append(r)}else this.cv=null;for(let r in this.tb)this.tb[r].classList.toggle("on",r===t.tool),this.tb[r].setAttribute("aria-pressed",r===t.tool),r===t.tool&&this.tb[r].classList.remove("call");if(this.cv){this.cv.classList.toggle("on",t.coverOn),this.cv.querySelector("span").textContent=nt.cover[t.coverOn?1:0];let r=!t.coverOn&&(t.storm.warn||t.tide.warn);this.cv.classList.toggle("call",!!r)}}flash(t){let e=this.tb?.[t];e&&!e.classList.contains("on")&&e.classList.add("call")}progress(t){this.fill&&this.fill.style.setProperty("--p",Math.min(1,t).toFixed(3))}done(){this.progress(1),this.bar?.classList.add("gone")}lift(t){this.clear(),this.mode="lift",this.G=t,this.top(t),this.cn=gt("div","count"),this.hud.append(this.cn)}count(t,e){this.cn&&(this.cn.replaceChildren(...Array.from({length:e},(n,i)=>gt("i",i<t?"on":""))),this.nm=null)}part([t,e]){let n=t==="elasmo"&&nt.fin[e]||nt.part[e]||e;this.nm=gt("span","",n),this.cn.append(this.nm)}hint(t){let e=nt.hint[t];if(!e||this.hk===t&&this.hintE)return;this.clearHint(),this.hk=t;let n=this.G||{};this.hintE=gt("div","hint",e[n.touch?0:1]),this.hud.append(this.hintE),this.hintT=t==="dig"||t==="crane"||t==="put"?12:6}clearHint(){this.hintE?.remove(),this.hintE=null,this.hintT=0}pressed(){this.hintE&&this.hintT>4&&(this.hintT=Math.min(this.hintT,4))}tick(t){this.hintT>0&&(this.hintT-=t,this.hintT<=0&&this.clearHint())}pop(t,e){let n=gt("div","pop "+(e||""),t);this.tw.replaceChildren(n),clearTimeout(this.pt),this.pt=setTimeout(()=>n.remove(),1700)}found(t){this.pop(nt.part[t.kind]||t.kind,"find")}banner(t){let e=gt("div","banner",t);this.tw.replaceChildren(e),clearTimeout(this.pt),this.pt=setTimeout(()=>e.remove(),4600)}toast(t){this.pop(nt[t]||t,"")}result(t,e){this.clear();let n=t.job,i=nt.jobs[n.id],r=gt("div","card tag end");r.append(gt("p","who",i[0]),Bf(e.stars),gt("p","say",i[2]));let o=gt("ul","sums"),a=(u,d,p)=>{let x=gt("li",p);x.append(gt("span","",u)),d&&x.append(gt("b","",d)),o.append(x)};a(nt.whole,`${e.whole}%`),a(e.find?nt.findY:nt.findN,"",e.find?"ok":"no"),a(nt.pay,Vi(nt.coin,{n:e.pay})),r.append(o);for(let u of e.fresh.slice(0,3))r.append(gt("p","new",Vi(nt.newDex,{n:nt.dex[u][0]})));e.up&&r.append(gt("p","new",Vi(nt.rank,{r:e.up})));let l=e.first&&nt.note[t.store.data.job];l&&r.append(gt("p","memo",l));let c=gt("div","row"),h=t.nextJob(),f=ye("big",h&&n.id!=="day"?nt.next:nt.home,"next",()=>{h&&n.id!=="day"?(t.setJob(h),this.brief(t,h)):t.leave()});f.dataset.focus="",c.append(f,ye("sm",nt.shopB,"shop",()=>this.shop(t,()=>this.result(t,e)))),e.stars<3&&n.id!=="day"&&c.append(ye("sm",nt.retry,"retry",()=>{t.setJob(n),t.begin()})),h&&n.id!=="day"&&c.append(ye("sm",nt.home,"home",()=>t.leave())),r.append(c),this.open([r],"side")}pause(t){if(t.state!=="play"||t.paused)return;t.paused=!0,t.save(),this.tw.replaceChildren(),t.lift_(),t.save();let e=gt("div","card tag");e.append(gt("h2","",nt.pause),gt("p","say",nt.saved));let n=gt("div","row"),i=ye("big",nt.resume,"resume",()=>{t.paused=!1,this.shut()});i.dataset.focus="",n.append(i,ye("sm",nt.retry,"retry",()=>{t.paused=!1,t.begin()}),ye("sm",nt.quit,"quit",()=>t.leave())),e.append(n),this.open([e],"mid")}visit(t){this.clear();let e=gt("div","foot");e.append(ye("big",nt.home,"home",()=>t.leave())),this.hud.append(e)}sheet(t,e,n,i){let r=gt("div","sheet"),o=gt("div","head");o.append(gt("h2","",e),gt("p","sub2",n),ye("sm",nt.close,"close",i||(()=>t.title())));let a=gt("div","list");return r.append(o,a),this.open([r],"mid"),a}shop(t,e,n=0){let i=t.store,r=i.data,o=this.sheet(t,nt.shopT,Vi(nt.coin,{n:r.money}),e);o.classList.add("goods");for(let a in ni){let l=nt.ups[a],c=r.up[a],h=gt("div","good"+(c?" have":"")),f=gt("div");if(f.append(gt("b","",l[0]),gt("p","",l[1])),h.append(f),c)h.append(gt("span","own",nt.have));else{let u=ye("buy",String(ni[a]),"buy-"+a,()=>{if(r.money<ni[a]){this.pop(nt.money,"");return}r.money-=ni[a],r.up[a]=1,i.touch(),i.write(),t.audio.play("sfx-coin",.7),this.shop(t,e,o.scrollTop)});u.classList.toggle("poor",r.money<ni[a]),u.setAttribute("aria-label",`${l[0]} ${ni[a]}`),h.append(u)}o.append(h)}o.scrollTop=n}dex(t){let e=t.store.data,n=gr.filter(r=>e.dex[r]).length,i=this.sheet(t,nt.dexT,Vi(nt.dexS,{n}));i.classList.add("dex");for(let r of gr){let o=gt("div",e.dex[r]?"got":"not");o.append(gt("b","",e.dex[r]?nt.dex[r][0]:"?"),gt("p","",e.dex[r]?nt.dex[r][1]:nt.unknown)),i.append(o)}}list(t){let e=t.store,n=e.data,i=this.sheet(t,nt.listB,e.rank());i.classList.add("jobs"),Oe.forEach((r,o)=>{let a=o<=n.job&&o<ki,l=ye("jobrow","","job-"+o,()=>{a&&(e.touch(),t.setJob(r),this.brief(t,r))});l.disabled=!a,l.append(gt("span","no",String(o+1)),gt("b","",a?nt.jobs[r.id][0]:"?"),gt("span","pl",nt.places[r.k])),n.stars[o]&&l.append(Bf(n.stars[o])),i.append(l)})}};var Tn=globalThis.pogl,En=Tn?.performance,Fs=Tn?.kit,An=document.getElementById("game"),ah=document.getElementById("shade"),Os=new Jo(document.getElementById("ui"));document.title=nt.title;An.setAttribute("aria-label",nt.title);Os.loading(nt.loading);var ih={},Us=new Map,rh=!0,Y_={play(s,t=1){if(!(Bt?.quiet||rh))if(Tn?.audio)Tn.audio.play(s,{volume:t,loop:!1});else{let e=ih[s]||(ih[s]=[]),n=e.find(i=>i.ended||i.paused);if(!n){if(e.length>2)return;e.push(n=new Audio(`assets/${s}.wav`))}n.volume=Math.min(1,t),n.play().catch(()=>{})}},loop(s,t=1){if(!(Bt?.quiet||rh))if(this.stop(s),Tn?.audio)Tn.audio.play(s,{volume:t,loop:!0}),Us.set(s,null);else{let e=new Audio(`assets/${s}.wav`);e.loop=!0,e.volume=t,e.play().catch(()=>{}),Us.set(s,e)}},stop(s){Us.has(s)&&(Tn?.audio&&Tn.audio.stop(s),Us.get(s)?.pause(),Us.delete(s))}};addEventListener("visibilitychange",()=>{document.hidden&&Bt?.state==="play"&&Bt.save();for(let s of Us.values())s&&(document.hidden?s.pause():s.play().catch(()=>{}))});var Bt=null,kf=s=>Object.fromEntries(s.map(t=>[t,0])),Vf=()=>({v:1,job:0,money:0,best:0,daily:0,days:0,stars:Array(ki).fill(0),up:kf(Object.keys(ni)),dex:kf(gr),part:null}),Bs=(s,t=1e9)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,K_=(s,t,e)=>typeof s=="number"&&s>=t&&s<=e,zf=s=>Array.isArray(s)&&s.length<=40&&s.every(t=>t===0||t===1||t===!0||t===!1),Z_=s=>{if(!s||typeof s!="object"||!(s.id==="day"||Oe.some(e=>e.id===s.id))||!K_(s.whole,0,100))return null;let t=typeof s.s=="string"&&s.s.length===1936&&/^[0-o]*$/.test(s.s)?s.s:null;return{id:s.id,day:Bs(s.day),ph:Bs(s.ph,9),whole:s.whole,find:s.find?1:0,put:Bs(s.put,9),s:t,f:zf(s.f)?s.f:[],d:zf(s.d)?s.d:[]}},Hf=s=>{let t=Vf();t.job=Bs(s.job,ki);for(let e of["money","best","daily","days"])t[e]=Bs(s[e]);t.stars=t.stars.map((e,n)=>Bs(s.stars?.[n],3));for(let e of["up","dex"])for(let n in t[e])t[e][n]=s[e]?.[n]?1:0;return t.part=Z_(s.part),t},sh=!1,oh=!1,$o=0,Qo=!1,yr={data:Vf(),async load(){if(!Tn?.load)return!0;try{let s=await Tn.load();if(oh)return s==null&&(sh=!0,this.write()),!1;sh=!0,s&&s.v===1&&(this.data=Hf(s))}catch(s){console.info("load",s)}return!0},write(){sh&&Promise.resolve(Tn.save(this.data)).catch(s=>console.info("save",s))},touch(){oh=!0,rh=!1},rankAt(s){return nt.ranks[s>=12?5:s>=9?4:s>=7?3:s>=4?2:s>=2?1:0]},rank(){return this.rankAt(this.data.job)},score(s){s&&(Qo||(Fs?.score?.start(),Qo=!0,$o=0),$o+=s,Fs?.score?.add(s,"digs"),$o>this.data.best&&(this.data.best=$o))},submit(){Qo&&Fs?.score?.end(),Qo=!1},stage(s){En?.reportStage?.(s)},shade(s){ah.style.opacity=s?1:0},read:Hf},j_=()=>{try{let s=document.createElement("canvas").getContext("webgl2"),t=s.getExtension("WEBGL_debug_renderer_info"),e=String(s.getParameter(t?t.UNMASKED_RENDERER_WEBGL:s.RENDERER));return s.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(e)}catch{return!1}};async function J_(){let s=matchMedia("(pointer:coarse)").matches,t=j_(),e=new xo({canvas:An,antialias:!t,powerPreference:"high-performance"});yr.stage("assets"),e.toneMapping=nc;let n=new Ae(40,1,.3,700),i=t?.45:1,r=1,o=()=>{r=Math.min(devicePixelRatio,s?1.6:2),i<1&&e.setPixelRatio(Math.max(.3,Math.min(r,1.5)*i))},a=()=>{e.setPixelRatio(Math.min(devicePixelRatio,s?1.6:2)),o(),e.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),Bt?.fit()},l=null;if(En)try{l=En.fitRenderer(e,n),En.registerSurface(An,{kind:"webgl2",resize:(...L)=>{l(...L),o(),Bt?.fit()},dispose:()=>e.dispose()}),o()}catch(L){console.info(L),l=null}l?addEventListener("resize",()=>Bt?.fit()):(a(),addEventListener("resize",a));let c=yr.load(),h=await Af(e,s,t);Bt=new Ko({W:h,renderer:e,camera:n,ui:Os,audio:Y_,store:yr}),Bt.touch=s,Bt.slow=t;let f=await Promise.race([c.then(()=>!0),new Promise(L=>setTimeout(L,4e3,!1))]);await Bt.first(),Fs?.bind?.(An);let u=()=>{e.toneMappingExposure=Fs?.value?.("light","exposure",1)??1};u(),Fs?.onValue?.(u);let d=null;An.addEventListener("pointerdown",L=>{if(d!==null)return;An.focus({preventScroll:!0});let _=L.pointerType!=="mouse";_!==Bt.touch&&(Bt.touch=_,Bt.fit()),d=L.pointerId;try{An.setPointerCapture(d)}catch{}Bt.point(L.clientX,L.clientY,"down",L.button===2),L.preventDefault()}),An.addEventListener("pointermove",L=>{L.pointerId===d&&Bt.point(L.clientX,L.clientY,"move")});for(let L of["pointerup","pointercancel","lostpointercapture"])An.addEventListener(L,_=>{_.pointerId===d&&(d=null,Bt.lift_())});let p={KeyW:"ArrowUp",KeyA:"ArrowLeft",KeyS:"ArrowDown",KeyD:"ArrowRight"},x=L=>p[L.code]||L.code;if(addEventListener("keydown",L=>{if(!(L.metaKey||L.ctrlKey||L.altKey)){if(L.code==="Escape"&&!L.repeat){Bt.state==="play"&&(Bt.paused?(Bt.paused=!1,Os.shut()):Os.pause(Bt));return}if(!(Bt.state!=="play"||Bt.paused)){if(L.repeat){/^(Arrow|Space)/.test(L.code)&&L.preventDefault();return}Bt.touch&&(Bt.touch=!1,Bt.fit()),Bt.key(x(L),!0)&&L.preventDefault()}}}),addEventListener("keyup",L=>{Bt.key(x(L),!1)&&L.preventDefault()}),addEventListener("blur",()=>{Bt.lift_(),d=null}),document.addEventListener("contextmenu",L=>L.preventDefault()),yr.stage("graphics"),await Bt.title(),f||c.then(L=>{L&&!oh&&Bt.state==="title"&&Bt.title()}),Bt.update(.017),!t){let L=[];h.scene.traverse(_=>{!_.visible&&(_.isMesh||_.isGroup||_.isPoints)&&L.push(_)}),L.forEach(_=>{_.visible=!0}),e.shadowMap.needsUpdate=!0,En&&En.warm(e,h.scene,n),e.render(h.scene,n),L.forEach(_=>{_.visible=!1})}Bt.render(),ah.style.opacity=0,En?.reportPlayable(),setTimeout(()=>Bt.gear().catch(()=>{}),t?4e3:300);let m=1,g=!1,y=!1,v=0,M=0;En?.onLifecycle?.(({active:L})=>{y=!L}),An.addEventListener("webglcontextlost",L=>{L.preventDefault(),g=!0}),An.addEventListener("webglcontextrestored",()=>{g=!1});let R=()=>{let L=performance.now(),_=L-v;v=L,!(document.hidden||m>1||_>4e3)&&(M=_>110?M+1:_<60?0:M,M>8&&i>.3&&(M=0,i*=.72,o(),l||e.setSize(innerWidth,innerHeight,!1),Bt.fit()))},A={game:Bt,W:h,renderer:e,camera:n,store:yr,ui:Os,bot:null,get cut(){return i},set speed(L){m=L,Bt.fast=L>1}},E=L=>{if(!g&&!y)for(let _=0;_<m;_++)A.bot?.(Bt,L),Bt.update(m>1?1/60:Math.min(L>0?L:0,.05))},C=()=>{g||Bt.render(),R()};if(En)En.createLoop({adaptiveRender:!0,update:E,render:C});else{let L=performance.now(),_=w=>{E((w-L)/1e3),L=w,C(),requestAnimationFrame(_)};requestAnimationFrame(_)}globalThis.__show?.(A),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=A)}J_().catch(s=>{console.error(s),Os.loading(nt.failed),ah.style.opacity=0,En?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var Wf=document.getElementById("ui"),Gf=()=>Wf.querySelector('[data-id="start"]')?(setTimeout(Eh,300),!0):!1;if(!Gf()){let s=new MutationObserver(()=>{Gf()&&s.disconnect()});s.observe(Wf,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
