/* Village Excavator, (c) just1game.com. Includes three.js r169, (c) 2010-2024 three.js authors, MIT License: village-excavator/three-LICENSE.txt */
(()=>{var Bf=Object.defineProperty;var zf=(s,t,e)=>t in s?Bf(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var vh=(s,t,e)=>zf(s,typeof t!="symbol"?t+"":t,e);var Hf="village-excavator/",bh="village-excavator-save",Sh="village-excavator-mute",wh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),wa={},Vf=s=>{let t=globalThis.EXO_ASSETS?.[s];return t?(wa[s]||(wa[s]=URL.createObjectURL(new Blob([wh(t[1])],{type:t[0]})),t[1]=null),wa[s]):null},Ah=s=>{try{return localStorage.getItem(s)}catch{return null}},Eh=(s,t)=>{try{localStorage.setItem(s,t)}catch{}},Th=s=>new Promise((t,e)=>{let n=document.createElement("script");n.src=Hf+s+".js",n.onload=()=>t(),n.onerror=()=>{n.remove(),e(new Error("load "+s))},document.head.append(n)}),Ur={},Gf=s=>globalThis.EXO_ASSETS?.[s]?Promise.resolve():Ur[s]||(Ur[s]=Th(s).catch(t=>{throw delete Ur[s],t})),Rh,Oi=Ah(Sh)==="1",kr=null,ki=null,Wf=new Promise(s=>{Rh=s}),Xf=()=>{try{return JSON.parse(Ah(bh)||"null")}catch{return null}};globalThis.pogl={asset:Vf,need:Gf,load:async()=>Xf(),save:async s=>Eh(bh,JSON.stringify(s)),sound:async s=>{await Wf;let t=globalThis.EXO_SOUNDS?.[s];if(!t)throw new Error(s);return EXO_SOUNDS[s]=null,wh(t).buffer},out:s=>(ki||(kr=s,ki=s.createGain(),ki.gain.value=Oi?0:1,ki.connect(s.destination)),ki)};var Or=document.getElementById("mute"),Ch=()=>{Or.textContent=Oi?"Sound off":"Sound on",Or.setAttribute("aria-pressed",String(!Oi))};Or.onclick=()=>{Oi=!Oi,Eh(Sh,Oi?"1":"0"),ki&&(ki.gain.value=Oi?0:1),Ch(),Or.blur()};Ch();document.addEventListener("visibilitychange",()=>{kr&&(document.hidden?kr.suspend():kr.resume()).catch(()=>{})});var Mh=!1;function Ih(){Mh||(Mh=!0,Th("sounds").then(Rh,()=>{}))}var Aa=s=>Math.atan2(Math.sin(s),Math.cos(s));function Ph(s,t={}){s.bot=!0;let e=null,n=0,i="",r=0,o=new Map,a=0,l=t.trace||(()=>{}),c=(_,x)=>{let y=s.d;return Math.hypot(y.aimX-_,y.aimZ-x)},h=(_,x)=>{s.aim.x=_,s.aim.z=x},u=()=>{s.inp.press=!0,n=.22+(t.slow||0)},f=(_,x)=>{let y=s.d,A=y.polar(_,x),S=y.D,E=Math.abs(Aa(A.a-y.th))*.5*S.s,R=A.r-(y.rmax-.15*S.s),L=y.rmin+.3*S.s-A.r;return R>0&&(E+=R*2.5),L>0&&(E+=L*3),E},p=_=>{let x=s.L,y=s.d,A=y.D,S=s.rig.w,E=x.cells,R=null,L=1e9,M=Math.max(1,E.length/700|0);for(let b=Math.random()*M|0;b<E.length;b+=M){let U=E[b],C=x.h[U]-x.g[U];if(C<_)continue;let P=x.X(U%x.n),Y=x.X(U/x.n|0),z=0,$=0,G=y.polar(P,Y),at=G.a+y.phi;for(let vt=0;vt<4;vt++)for(let Yt of[-.3,.3]){let tt=-vt*.3*A.s,ot=P+Math.cos(at)*tt+Math.sin(at)*Yt*S,bt=Y-Math.sin(at)*tt+Math.cos(at)*Yt*S,xt=x.goalAt(ot,bt);$++,xt===xt&&(z+=Math.max(-.05,Math.min(A.bite,x.at(ot,bt)-xt)))}let ft=(P*2|0)+","+(Y*2|0),j=f(P,Y)-z/$*9/A.bite*A.s+(o.get(ft)||0)*1.5;j<L&&(L=j,R={x:P,z:Y,ex:C,kb:ft,avg:z/$})}return R},g=(_,x,y,A)=>{for(let S=0;S<8;S++)if(_.sd[_.idx(x+Math.cos(S*.785)*A,y+Math.sin(S*.785)*A)]<.4)return!0;return!1},v=()=>{let _=s.L,x=s.d,y=x.D,A=y.s,S=s.truck,E=s.st,R={x:0,z:0};if(E.k==="load"){let b={x:S.tx+.35,z:S.z};return s.bedMid?.()||b}let L=null,M=1e9;for(let b=0;b<40;b++)for(let U of[.55,.8,.97]){let C=x.rmin+(x.rmax-x.rmin)*U,P=b/40*Math.PI*2,Y=x.x+Math.cos(P)*C,z=x.z-Math.sin(P)*C;if(!_.inside(Y,z,.8*A))continue;let $=_.idx(Y,z);if(_.sd[$]<5||g(_,Y,z,.55*A)||S&&Math.hypot(Y-S.x,z-S.z)<2.6||s.objs.some(j=>Math.hypot(j.x-Y,j.z-z)<j.w+.6*A))continue;let G=!1;for(let j of s.J.steps)for(let vt of j.at?.[0]?.length?j.at:[])Math.hypot(vt[0]-Y,vt[1]-z)<1*A**.7&&(G=!0);if(s.J.flood&&z>3&&Y<-4&&(G=!0),G)continue;let at=x.polar(Y,z),ft=Math.abs(Aa(at.a-x.th))*.9+Math.max(0,_.at(Y,z)-_.h0[$])*1.6+(Math.abs(Aa(at.a))<.5?.2:0)+(s.J.place==="pass"&&!s.J.flood?z>5?-1.5:.8:0);ft<M&&(M=ft,L={x:Y,z})}return L},m=()=>{let _=s.L,x=s.d,y=x.D,A=null,S=1e9;for(let E=0;E<1400;E++){let R=Math.random()*_.N|0,L=_.X(R%_.n),M=_.X(R/_.n|0);if(!_.inside(L,M,.6)||_.sd[R]<5)continue;let b=_.l[R];if(b<.12)continue;let U=f(L,M)-Math.min(b,y.bite*1.6)*4/y.bite*y.s;U<S&&(S=U,A={x:L,z:M,ex:b})}return A},d=_=>{let x=s.L,y=x.cells,A=s.d,S=null,E=1e9;for(let R=0;R<500;R++){let L=y[Math.random()*y.length|0],M=x.g[L]-x.h[L];if(M<_*.5)continue;let b=x.X(L%x.n),U=x.X(L/x.n|0),C=f(b,U)-M*3;C<E&&(E=C,S={x:b,z:U})}return S};return(_,x)=>{let y=_.d,A=_.st,S=_.inp,E=_.L;if(_.state!=="play"||_.cine||_.pause||_.over||!A||_.wait>0){S.hold=!1;return}let R=_.n+":"+_.si;if(R!==i&&(i=R,e=null,o.clear()),n-=x,n>0)return;let L=y.D.s,M=y.phase;if(M==="down"||M==="drag"){if(S.hold=!0,M==="drag"){let b=E.goalAt(y.aimX,y.aimZ);A.k==="dig"&&b!==b&&y.r0-y.r>.5*L&&(S.hold=!1)}return}if(S.hold=M==="hammer",M==="carry"){if(!e||e.k!=="dump"){let b=A.k==="fill"&&d(A.tol)||v();if(!b){_.soft=_.J.soft||!1;return}e={k:"dump",...b,t:0}}e.t+=x,h(e.x,e.z),(c(e.x,e.z)<.22*L||e.t>7)&&(u(),e=null,a++);return}if(M==="lift"){let b=y.obj,U=_.objs.indexOf(b);if(!e||e.k!=="slot"){let C=null,P=1e9;A.at.forEach(([Y,z],$)=>{if(_.objs.some(at=>at.set===$&&at.sk===_.si))return;let G=f(Y,z);G<P&&(P=G,C={x:Y,z})}),e={k:"slot",...C,t:0}}e.t+=x,h(e.x,e.z),Math.hypot(b.x-e.x,b.z-e.z)<(e.t>6?A.r*.8:.16*L**.5)&&Math.hypot(b.vx,b.vz)<.25?(u(),e=null):e.t>14&&(u(),e=null,r++);return}if(M==="hammer"){_.chunk(y.aimX,y.aimZ)<0&&(S.hold=!1,e=null);return}if(M==="free"){if(A.k==="break"){if(!e){let b=null,U=1e9;if(_.patch.forEach(C=>{if(C.hp<=0||C.c.length<6)return;let P=0,Y=C.c.reduce((G,at)=>G+E.X(at%E.n),0)/C.c.length,z=C.c.reduce((G,at)=>G+E.X(at/E.n|0),0)/C.c.length,$=f(Y,z);$<U&&(U=$,b={x:Y,z})}),!b)return;e={k:"br",...b,t:0}}e.t+=x,h(e.x,e.z),c(e.x,e.z)<.15*L&&_.chunk(y.aimX,y.aimZ)>=0?(S.hold=!0,u()):e.t>9&&(e=null,r++);return}if(A.k==="place"){if(!e){let b=null,U=1e9;for(let C of A.o){let P=_.objs[C];if(P.set>=0)continue;let Y=f(P.x,P.z);Y<U&&(U=Y,b=P)}if(!b)return;e={k:"ob",x:b.x,z:b.z,t:0}}e.t+=x,h(e.x,e.z),c(e.x,e.z)<.25*L?(u(),e=null):e.t>14&&(e=null,r++);return}if(!(A.k==="load"&&(_.truck.go||_.truck.off<-.5||_.truck.v>=A.v))){if(!e){let b,U=A.tol||.1;if(A.k==="relic"){let z=1e9;for(let $ of _.gems)if($.rel&&$.st===0){let G=f($.x,$.z);G<z&&(z=G,b={x:$.x,z:$.z,ex:.05})}}else A.k==="dig"?b=p(U*.85):(A.k==="load"||A.k==="fill")&&(b=m());if(!b)return;let C=y.polar(b.x,b.z),P=C.r<y.rmin+.2*L?0:A.k==="dig"?.25*L:.45*L,Y=C.a+y.phi;e={k:"dig",x:b.x+Math.cos(Y)*P,z:b.z-Math.sin(Y)*P,ex:b.avg??b.ex,kb:b.kb,t:0},_.soft=!!_.J.soft||A.k==="dig"&&!_.J.assist&&!y.gear.sensor&&e.ex<y.D.bite*.6}e.t+=x,h(e.x,e.z),(c(e.x,e.z)<.22*L&&!y.push||e.t>1.2&&!y.push&&Math.abs(y.vr)<.05&&Math.abs(y.vth)<.05||e.t>9)&&(e.t>9&&r++,e.kb&&o.set(e.kb,(o.get(e.kb)||0)+1),S.hold=!0,u(),e=null)}}}}var Lh=new URLSearchParams(location.search);if(Lh.has("show")){let s=Math.min(11,+Lh.get("show")||8);pogl.load=async()=>({v:1,job:s,money:3150,best:0,daily:0,stars:Array(12).fill(0).map((i,r)=>r<s?3:0),gems:Array(16).fill(0),up:{big:1,hyd:1,lamp:1,track:1},use:"big",color:0,pro:0,mute:0,part:null}),pogl.save=async()=>{};for(let i of["pointerdown","pointerup","pointermove","click","keydown","keyup","wheel"])addEventListener(i,r=>{r.isTrusted&&(r.stopImmediatePropagation(),r.preventDefault())},{capture:!0,passive:!1});let t=document.getElementById("ui"),e=!1;new MutationObserver(()=>{let i=t.querySelector('[data-id="start"]');i&&!e&&(e=!0,setTimeout(()=>i.click(),1200))}).observe(t,{childList:!0,subtree:!0});let n=null;globalThis.__show=i=>{i.bot=(r,o)=>{if(r.state==="play"){if(!n){n=Ph(r),r.quiet=!0;for(let a=0;a<60*45&&r.state==="play";a++)n(r,1/60),r.stepAll();r.quiet=!1}n(r,o)}}}}var yc="169";var qf=0,Dh=1,Yf=2;var Zu=1,vc=2,Zn=3,Hn=0,Ze=1,dn=2,Mi=0,ys=1,Nh=2,Uh=3,kh=4,jf=5,Xi=100,Kf=101,Zf=102,Jf=103,$f=104,Qf=200,td=201,ed=202,nd=203,rl=204,ol=205,id=206,sd=207,rd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,al=0,ll=1,cl=2,Ss=3,hl=4,ul=5,fl=6,dl=7,Ju=0,fd=1,dd=2,bi=0,pd=1,md=2,gd=3,Mc=4,xd=5,_d=6,yd=7,Oh="attached",vd="detached",$u=300,ws=301,As=302,pl=303,ml=304,Yo=306,ti=1e3,$n=1001,cr=1002,Ke=1003,bc=1004;var xs=1005;var je=1006,rr=1007;var Mn=1008;var ei=1009,Qu=1010,tf=1011,hr=1012,Sc=1013,ji=1014,Un=1015,Sr=1016,wc=1017,Ac=1018,Es=1020,ef=35902,nf=1021,sf=1022,bn=1023,rf=1024,of=1025,vs=1026,Ts=1027,Ec=1028,Tc=1029,af=1030,Rc=1031;var Cc=1033,uo=33776,fo=33777,po=33778,mo=33779,gl=35840,xl=35841,_l=35842,yl=35843,vl=36196,Ml=37492,bl=37496,Sl=37808,wl=37809,Al=37810,El=37811,Tl=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,kl=37821,go=36492,Ol=36494,Fl=36495,lf=36283,Bl=36284,zl=36285,Hl=36286;var Rs=2300,Cs=2301,Ea=2302,Fh=2400,Bh=2401,zh=2402,Md=2500;var cf=0,jo=1,wr=2,bd=3200,Sd=3201;var hf=0,wd=1,yi="",qe="srgb",Oe="srgb-linear",Ic="display-p3",Ko="display-p3-linear",_o="linear",be="srgb",yo="rec709",vo="p3";var ns=7680;var Hh=519,Ad=512,Ed=513,Td=514,uf=515,Rd=516,Cd=517,Id=518,Pd=519,Vl=35044,ff=35048;var Vh="300 es",Qn=2e3,Mo=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,or=Math.PI/180,Is=180/Math.PI;function kn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Ye(s,t,e){return Math.max(t,Math.min(e,s))}function Pc(s,t){return(s%t+t)%t}function Ld(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Dd(s,t,e){return s!==t?(e-s)/(t-s):0}function ar(s,t,e){return(1-e)*s+e*t}function Nd(s,t,e,n){return ar(s,t,1-Math.exp(-e*n))}function Ud(s,t=1){return t-Math.abs(Pc(s,t*2)-t)}function kd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Od(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Fd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Bd(s,t){return s+Math.random()*(t-s)}function zd(s){return s*(.5-Math.random())}function Hd(s){s!==void 0&&(Gh=s);let t=Gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vd(s){return s*or}function Gd(s){return s*Is}function Wd(s){return(s&s-1)===0&&s!==0}function Xd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yd(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var df={DEG2RAD:or,RAD2DEG:Is,generateUUID:kn,clamp:Ye,euclideanModulo:Pc,mapLinear:Ld,inverseLerp:Dd,lerp:ar,damp:Nd,pingpong:Ud,smoothstep:kd,smootherstep:Od,randInt:Fd,randFloat:Bd,randFloatSpread:zd,seededRandom:Hd,degToRad:Vd,radToDeg:Gd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:ge,denormalize:Nn},Kt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=i[0],m=i[3],d=i[6],_=i[1],x=i[4],y=i[7],A=i[2],S=i[5],E=i[8];return r[0]=o*v+a*_+l*A,r[3]=o*m+a*x+l*S,r[6]=o*d+a*y+l*E,r[1]=c*v+h*_+u*A,r[4]=c*m+h*x+u*S,r[7]=c*d+h*y+u*E,r[2]=f*v+p*_+g*A,r[5]=f*m+p*x+g*S,r[8]=f*d+p*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new jt;function pf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jd(){let s=ur("canvas");return s.style.display="block",s}var Wh={};function xo(s){s in Wh||(Wh[s]=!0,console.warn(s))}function Kd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xh=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qh=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ks={[Oe]:{transfer:_o,primaries:yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[qe]:{transfer:be,primaries:yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ko]:{transfer:_o,primaries:vo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(qh),fromReference:s=>s.applyMatrix3(Xh)},[Ic]:{transfer:be,primaries:vo,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(qh),fromReference:s=>s.applyMatrix3(Xh).convertLinearToSRGB()}},$d=new Set([Oe,Ko]),le={enabled:!0,_workingColorSpace:Oe,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!$d.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Ks[t].toReference,i=Ks[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Ks[s].primaries},getTransfer:function(s){return s===yi?_o:Ks[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Ks[t].luminanceCoefficients)}};function Ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ra(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var is,Gl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=ur("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ca(i[o].image)):r.push(Ca(i[o]))}else r=Ca(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ca(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,Be=class s extends Si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=je,o=Mn,a=bn,l=ei,c=s.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=kn(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=$u;Be.DEFAULT_ANISOTROPY=1;var oe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(p+1)/2,A=(d+1)/2,S=(h+f)/4,E=(u+v)/4,R=(g+m)/4;return x>y&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=E/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=R/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=R/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},So=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*v,_=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let A=Math.sqrt(x),S=Math.atan2(A,d*_);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let y=a*_;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new O,Yh=new sn,Sn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Br.subVectors(this.max,Zs),ss.subVectors(t.a,Zs),rs.subVectors(t.b,Zs),os.subVectors(t.c,Zs),di.subVectors(rs,ss),pi.subVectors(os,rs),Fi.subVectors(ss,os);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Fi.z,Fi.y,di.z,0,-di.x,pi.z,0,-pi.x,Fi.z,0,-Fi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Fi.y,Fi.x,0];return!Pa(e,ss,rs,os,Br)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,ss,rs,os,Br))?!1:(zr.crossVectors(di,pi),e=[zr.x,zr.y,zr.z],Pa(e,ss,rs,os,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new O,new O,new O,new O,new O,new O,new O,new O],Pn=new O,Fr=new Sn,ss=new O,rs=new O,os=new O,di=new O,pi=new O,Fi=new O,Zs=new O,Br=new O,zr=new O,Bi=new O;function Pa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Bi.fromArray(s,r);let a=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ep=new Sn,Js=new O,La=new O,pn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(La)),this.expandByPoint(Js.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new O,Da=new O,Hr=new O,mi=new O,Na=new O,Vr=new O,Ua=new O,Ki=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Da.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Da);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=mi.dot(this.direction),l=-mi.dot(Hr),c=mi.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Da).addScaledVector(Hr,f),p}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,r){Na.subVectors(e,t),Vr.subVectors(n,t),Ua.crossVectors(Na,Vr);let o=this.direction.dot(Ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let l=a*this.direction.dot(Vr.crossVectors(mi,Vr));if(l<0)return null;let c=a*this.direction.dot(Na.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,p,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,p,g,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),gi.crossVectors(n,un),gi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),gi.crossVectors(n,un)),gi.normalize(),Gr.crossVectors(un,gi),i[0]=gi.x,i[4]=Gr.x,i[8]=un.x,i[1]=gi.y,i[5]=Gr.y,i[9]=un.y,i[2]=gi.z,i[6]=Gr.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],x=n[7],y=n[11],A=n[15],S=i[0],E=i[4],R=i[8],L=i[12],M=i[1],b=i[5],U=i[9],C=i[13],P=i[2],Y=i[6],z=i[10],$=i[14],G=i[3],at=i[7],ft=i[11],j=i[15];return r[0]=o*S+a*M+l*P+c*G,r[4]=o*E+a*b+l*Y+c*at,r[8]=o*R+a*U+l*z+c*ft,r[12]=o*L+a*C+l*$+c*j,r[1]=h*S+u*M+f*P+p*G,r[5]=h*E+u*b+f*Y+p*at,r[9]=h*R+u*U+f*z+p*ft,r[13]=h*L+u*C+f*$+p*j,r[2]=g*S+v*M+m*P+d*G,r[6]=g*E+v*b+m*Y+d*at,r[10]=g*R+v*U+m*z+d*ft,r[14]=g*L+v*C+m*$+d*j,r[3]=_*S+x*M+y*P+A*G,r[7]=_*E+x*b+y*Y+A*at,r[11]=_*R+x*U+y*z+A*ft,r[15]=_*L+x*C+y*$+A*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*p-n*l*p)+v*(+e*l*p-e*c*f+r*o*f-i*o*p+i*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,x=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,y=h*v*c-g*u*c+g*a*p-o*v*p-h*a*d+o*u*d,A=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,S=e*_+n*x+i*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=_*E,t[1]=(v*f*r-u*m*r-v*i*p+n*m*p+u*i*d-n*f*d)*E,t[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*d+n*l*d)*E,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*p-n*l*p)*E,t[4]=x*E,t[5]=(h*m*r-g*f*r+g*i*p-e*m*p-h*i*d+e*f*d)*E,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*d-e*l*d)*E,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*p+e*l*p)*E,t[8]=y*E,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*d-e*u*d)*E,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*E,t[12]=A*E,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,v=o*h,m=o*u,d=a*u,_=l*c,x=l*h,y=l*u,A=n.x,S=n.y,E=n.z;return i[0]=(1-(v+d))*A,i[1]=(p+y)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(p-y)*S,i[5]=(1-(f+d))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(g+x)*E,i[9]=(m-_)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=as.set(i[0],i[1],i[2]).length(),o=as.set(i[4],i[5],i[6]).length(),a=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Qn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(a===Qn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Qn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,p=(n+i)*h,g,v;if(a===Qn)g=(o+r)*u,v=-2*u;else if(a===Mo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new O,Ln=new Ft,np=new O(0,0,0),ip=new O(1,1,1),gi=new O,Gr=new O,un=new O,jh=new Ft,Kh=new sn,an=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,Zh=new O,ls=new sn,qn=new Ft,Wr=new O,$s=new O,rp=new O,op=new sn,Jh=new O(1,0,0),$h=new O(0,1,0),Qh=new O(0,0,1),tu={type:"added"},ap={type:"removed"},cs={type:"childadded",child:null},ka={type:"childremoved",child:null},we=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new an,n=new sn,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new jt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt($s,Wr,this.up):qn.lookAt(Wr,$s,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(qn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};we.DEFAULT_UP=new O(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new O,Yn=new O,Oa=new O,jn=new O,hs=new O,us=new O,eu=new O,Fa=new O,Ba=new O,za=new O,Ha=new oe,Va=new oe,Ga=new oe,qi=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),Yn.subVectors(n,e),Oa.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(Yn),l=Dn.dot(Oa),c=Yn.dot(Yn),h=Yn.dot(Oa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ha.setScalar(0),Va.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ha,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),Yn.subVectors(t,e),Dn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Dn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;hs.subVectors(i,n),us.subVectors(r,n),Fa.subVectors(t,n);let l=hs.dot(Fa),c=us.dot(Fa);if(l<=0&&c<=0)return e.copy(n);Ba.subVectors(t,i);let h=hs.dot(Ba),u=us.dot(Ba);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(hs,o);za.subVectors(t,r);let p=hs.dot(za),g=us.dot(za);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(us,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return eu.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(eu,a);let d=1/(m+v+f);return o=v*d,a=f*d,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Wa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Pc(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wa(o,r,t+1/3),this.g=Wa(o,r,t),this.b=Wa(o,r,t-1/3)}return le.toWorkingColorSpace(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return le.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ye(Xe.r*255,0,255))*65536+Math.round(Ye(Xe.g*255,0,255))*256+Math.round(Ye(Xe.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,i=Xe.g,r=Xe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=qe){le.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,i=Xe.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Xr);let n=ar(xi.h,Xr.h,e),i=ar(xi.s,Xr.s,e),r=ar(xi.l,Xr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Lt;Lt.NAMES=mf;var lp=0,mn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=ys,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new O,qr=new Kt,Wt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}};var wo=class extends Wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ao=class extends Wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},cp=0,vn=new Ft,Xa=new we,fs=new O,fn=new Sn,Qs=new Sn,ke=new O,_e=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pf(t)?Ao:wo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(fn.min,Qs.min),fn.expandByPoint(ke),ke.addVectors(fn.max,Qs.max),fn.expandByPoint(ke)):(fn.expandByPoint(Qs.min),fn.expandByPoint(Qs.max))}fn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(t,c),ke.add(fs)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new O,l[R]=new O;let c=new O,h=new O,u=new O,f=new Kt,p=new Kt,g=new Kt,v=new O,m=new O;function d(R,L,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(b),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(b),a[R].add(v),a[L].add(v),a[M].add(v),l[R].add(m),l[L].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,L=_.length;R<L;++R){let M=_[R],b=M.start,U=M.count;for(let C=b,P=b+U;C<P;C+=3)d(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new O,y=new O,A=new O,S=new O;function E(R){A.fromBufferAttribute(i,R),S.copy(A);let L=a[R];x.copy(L),x.sub(A.multiplyScalar(A.dot(L))).normalize(),y.crossVectors(S,L);let b=y.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,b)}for(let R=0,L=_.length;R<L;++R){let M=_[R],b=M.start,U=M.count;for(let C=b,P=b+U;C<P;C+=3)E(t.getX(C+0)),E(t.getX(C+1)),E(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new Ft,zi=new Ki,Yr=new pn,iu=new O,jr=new O,Kr=new O,Zr=new O,qa=new O,Jr=new O,su=new O,$r=new O,fe=class extends we{constructor(t=new _e,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(qa.fromBufferAttribute(u,t),o?Jr.addScaledVector(qa,h):Jr.addScaledVector(qa.sub(e),h))}e.add(Jr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Yr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Yr,iu)===null||zi.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),zi.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,A=x;y<A;y+=3){let S=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);i=Qr(this,d,t,n,c,h,u,S,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=Qr(this,o,t,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,A=x;y<A;y+=3){let S=y,E=y+1,R=y+2;i=Qr(this,d,t,n,c,h,u,S,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=m,x=m+1,y=m+2;i=Qr(this,o,t,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function hp(s,t,e,n,i,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Hn,a),l===null)return null;$r.copy(a),$r.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:s}}function Qr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,jr),s.getVertexPosition(l,Kr),s.getVertexPosition(c,Zr);let h=hp(s,t,e,n,jr,Kr,Zr,su);if(h){let u=new O;qi.getBarycoord(su,jr,Kr,Zr,u),i&&(h.uv=qi.getInterpolatedAttribute(i,a,l,c,u,new Kt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,l,c,u,new Kt)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};qi.getNormal(jr,Kr,Zr,f.normal),h.face=f,h.barycoord=u}return h}var dr=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(v,m,d,_,x,y,A,S,E,R,L){let M=y/E,b=A/R,U=y/2,C=A/2,P=S/2,Y=E+1,z=R+1,$=0,G=0,at=new O;for(let ft=0;ft<z;ft++){let j=ft*b-C;for(let vt=0;vt<Y;vt++){let Yt=vt*M-U;at[v]=Yt*_,at[m]=j*x,at[d]=P,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[d]=S>0?1:-1,h.push(at.x,at.y,at.z),u.push(vt/E),u.push(1-ft/R),$+=1}}for(let ft=0;ft<R;ft++)for(let j=0;j<E;j++){let vt=f+j+Y*ft,Yt=f+j+Y*(ft+1),tt=f+(j+1)+Y*(ft+1),ot=f+(j+1)+Y*ft;l.push(vt,Yt,ot),l.push(Yt,tt,ot),G+=6}a.addGroup(p,G,L),p+=G,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ps(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=Ps(s[e]);for(let i in n)t[i]=n[i]}return t}function up(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var fp={clone:Ps,merge:nn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Eo=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new O,ru=new Kt,ou=new Kt,De=class extends Eo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,ru,ou),e.subVectors(ou,ru)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,ps=1,ql=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(ds,ps,t,e);i.layers=this.layers,this.add(i);let r=new De(ds,ps,t,e);r.layers=this.layers,this.add(r);let o=new De(ds,ps,t,e);o.layers=this.layers,this.add(o);let a=new De(ds,ps,t,e);a.layers=this.layers,this.add(a);let l=new De(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new De(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},To=class extends Be{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yl=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new To(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dr(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Mi});r.uniforms.tEquirect.value=e;let o=new fe(i,r),a=e.minFilter;return e.minFilter===Mn&&(e.minFilter=je),new ql(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ya=new O,mp=new O,gp=new jt,Jn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ya.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),i=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new pn,to=new O,pr=class{constructor(t=new Jn,e=new Jn,n=new Jn,i=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],p=i[8],g=i[9],v=i[10],m=i[11],d=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-r,f-c,m-p,y-d).normalize(),n[1].setComponents(l+r,f+c,m+p,y+d).normalize(),n[2].setComponents(l+o,f+h,m+g,y+_).normalize(),n[3].setComponents(l-o,f-h,m-g,y-_).normalize(),n[4].setComponents(l-a,f-u,m-v,y-x).normalize(),e===Qn)n[5].setComponents(l+a,f+u,m+v,y+x).normalize();else if(e===Mo)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(to.x=i.normal.x>0?t.max.x:t.min.x,to.y=i.normal.y>0?t.max.y:t.min.y,to.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function xp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ls=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let _=d*f-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let x=_+c*d,y=_+c*(d+1),A=_+1+c*(d+1),S=_+1+c*d;p.push(x,y,S),p.push(y,A,S)}this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},_p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`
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
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,A0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:vp,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Ap,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Ip,iridescence_fragment:Pp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:kp,color_fragment:Op,color_pars_fragment:Fp,color_pars_vertex:Bp,color_vertex:zp,common:Hp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:jp,colorspace_pars_fragment:Kp,envmap_fragment:Zp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:$p,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:_m,lights_fragment_end:ym,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Am,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:km,normal_pars_fragment:Om,normal_pars_vertex:Fm,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:jm,dithering_fragment:Km,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:f0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:v0,cube_vert:M0,cube_frag:b0,depth_vert:S0,depth_frag:w0,distanceRGBA_vert:A0,distanceRGBA_frag:E0,equirect_vert:T0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:I0,meshbasic_vert:P0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:N0,meshmatcap_vert:U0,meshmatcap_frag:k0,meshnormal_vert:O0,meshnormal_frag:F0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:Y0,shadow_frag:j0,sprite_vert:K0,sprite_frag:Z0},mt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},zn={basic:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:nn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:nn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:nn([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:nn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:nn([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:nn([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:nn([mt.common,mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:nn([mt.lights,mt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};zn.physical={uniforms:nn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var eo={r:0,b:0,g:0},Vi=new an,J0=new Ft;function $0(s,t,e,n,i,r,o){let a=new Lt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1,y=g(_);y===null?d(a,l):y&&y.isColor&&(d(y,1),x=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===Yo)?(h===void 0&&(h=new fe(new dr(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ps(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Vi.copy(x.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(Vi)),h.material.toneMapped=le.getTransfer(y.colorSpace)!==be,(u!==y||f!==y.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new fe(new Ls(2,2),new ln({name:"BackgroundMaterial",uniforms:Ps(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=le.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,x){_.getRGB(eo,gf(s)),n.buffers.color.setClear(eo.r,eo.g,eo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:v,addToRenderList:m}}function Q0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,b,U,C,P){let Y=!1,z=u(C,U,b);r!==z&&(r=z,c(r.object)),Y=p(M,C,U,P),Y&&g(M,C,U,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,b,U,C),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,b,U){let C=U.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let Y=P[b.id];Y===void 0&&(Y={},P[b.id]=Y);let z=Y[C];return z===void 0&&(z=f(l()),Y[C]=z),z}function f(M){let b=[],U=[],C=[];for(let P=0;P<e;P++)b[P]=0,U[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:U,attributeDivisors:C,object:M,attributes:{},index:null}}function p(M,b,U,C){let P=r.attributes,Y=b.attributes,z=0,$=U.getAttributes();for(let G in $)if($[G].location>=0){let ft=P[G],j=Y[G];if(j===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),ft===void 0||ft.attribute!==j||j&&ft.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(M,b,U,C){let P={},Y=b.attributes,z=0,$=U.getAttributes();for(let G in $)if($[G].location>=0){let ft=Y[G];ft===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));let j={};j.attribute=ft,ft&&ft.data&&(j.data=ft.data),P[G]=j,z++}r.attributes=P,r.attributesNum=z,r.index=C}function v(){let M=r.newAttributes;for(let b=0,U=M.length;b<U;b++)M[b]=0}function m(M){d(M,0)}function d(M,b){let U=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;U[M]=1,C[M]===0&&(s.enableVertexAttribArray(M),C[M]=1),P[M]!==b&&(s.vertexAttribDivisor(M,b),P[M]=b)}function _(){let M=r.newAttributes,b=r.enabledAttributes;for(let U=0,C=b.length;U<C;U++)b[U]!==M[U]&&(s.disableVertexAttribArray(U),b[U]=0)}function x(M,b,U,C,P,Y,z){z===!0?s.vertexAttribIPointer(M,b,U,P,Y):s.vertexAttribPointer(M,b,U,C,P,Y)}function y(M,b,U,C){v();let P=C.attributes,Y=U.getAttributes(),z=b.defaultAttributeValues;for(let $ in Y){let G=Y[$];if(G.location>=0){let at=P[$];if(at===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let ft=at.normalized,j=at.itemSize,vt=t.get(at);if(vt===void 0)continue;let Yt=vt.buffer,tt=vt.type,ot=vt.bytesPerElement,bt=tt===s.INT||tt===s.UNSIGNED_INT||at.gpuType===Sc;if(at.isInterleavedBufferAttribute){let xt=at.data,Gt=xt.stride,Bt=at.offset;if(xt.isInstancedInterleavedBuffer){for(let ne=0;ne<G.locationSize;ne++)d(G.location+ne,xt.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ne=0;ne<G.locationSize;ne++)m(G.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let ne=0;ne<G.locationSize;ne++)x(G.location+ne,j/G.locationSize,tt,ft,Gt*ot,(Bt+j/G.locationSize*ne)*ot,bt)}else{if(at.isInstancedBufferAttribute){for(let xt=0;xt<G.locationSize;xt++)d(G.location+xt,at.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let xt=0;xt<G.locationSize;xt++)m(G.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let xt=0;xt<G.locationSize;xt++)x(G.location+xt,j/G.locationSize,tt,ft,j*ot,j/G.locationSize*xt*ot,bt)}}else if(z!==void 0){let ft=z[$];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(G.location,ft);break;case 3:s.vertexAttrib3fv(G.location,ft);break;case 4:s.vertexAttrib4fv(G.location,ft);break;default:s.vertexAttrib1fv(G.location,ft)}}}}_()}function A(){R();for(let M in n){let b=n[M];for(let U in b){let C=b[U];for(let P in C)h(C[P].object),delete C[P];delete b[U]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let b=n[M.id];for(let U in b){let C=b[U];for(let P in C)h(C[P].object),delete C[P];delete b[U]}delete n[M.id]}function E(M){for(let b in n){let U=n[b];if(U[M.id]===void 0)continue;let C=U[M.id];for(let P in C)h(C[P].object),delete C[P];delete U[M.id]}}function R(){L(),o=!0,r!==i&&(r=i,c(r.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function tg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<f.length;v++)e.update(g,n,f[v])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==bn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ei&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Un&&!R)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function ng(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Jn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,x=_*4,y=d.clippingState||null;l.value=y,y=h(g,f,x,p);for(let A=0;A!==x;++A)y[A]=e[A];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,y=p;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ig(s){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=ws:a===ml&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yl(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ds=class extends Eo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_s=4,au=[.125,.215,.35,.446,.526,.582],Yi=20,ja=new Ds,lu=new Lt,Ka=null,Za=0,Ja=0,$a=!1,Wi=(1+Math.sqrt(5))/2,ms=1/Wi,cu=[new O(-Wi,ms,0),new O(Wi,ms,0),new O(-ms,0,Wi),new O(ms,0,Wi),new O(0,Wi,-ms),new O(0,Wi,ms),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ka=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,Za,Ja),this._renderer.xr.enabled=$a,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Sr,format:bn,colorSpace:Oe,depthBuffer:!1},i=hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return i}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,i){let a=new De(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lu),h.toneMapping=bi,h.autoClear=!1;let p=new wn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new fe(new dr,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(lu),v=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let x=this._cubeSize;no(i,_*x,d>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ws||t.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;no(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(i-r-1)%cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let d=[],_=0;for(let E=0;E<Yi;++E){let R=E/v,L=Math.exp(-R*R/2);d.push(L),E===0?_+=L:E<m&&(_+=2*L)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[i],A=3*y*(i>x-_s?i-x+_s:0),S=4*(this._cubeSize-y);no(e,A,S,3*y,2*y),l.setRenderTarget(e),l.render(u,ja)}};function sg(s){let t=[],e=[],n=[],i=s,r=s-_s+1+au.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-_s?l=au[o-s+_s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*p),x=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,R=S>2?0:-1,L=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(L,v*g*S),x.set(f,m*g*S);let M=[S,S,S,S,S,S];y.set(M,d*g*S)}let A=new _e;A.setAttribute("position",new Wt(_,v)),A.setAttribute("uv",new Wt(x,m)),A.setAttribute("faceIndex",new Wt(y,d)),t.push(A),i>_s&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hu(s,t,e){let n=new ni(s,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function rg(s,t,e){let n=new Float32Array(Yi),i=new O(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function uu(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function fu(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function og(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===pl||l===ml,h=l===ws||l===As;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ns(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Ns(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ag(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function lg(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let x=0,y=_.length;x<y;x+=3){let A=_[x+0],S=_[x+1],E=_[x+2];f.push(A,S,S,E,E,A)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let A=x+0,S=x+1,E=x+2;f.push(A,S,S,E,E,A)}}else return;let m=new(pf(f)?Ao:wo)(f,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cg(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_];for(let _=0;_<v.length;_++)e.update(d,n,v[_])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ug(s,t,e){let n=new WeakMap,i=new oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*u),E=new So(S,y,A,u);E.type=Un,E.needsUpdate=!0;let R=x*4;for(let M=0;M<u;M++){let b=m[M],U=d[M],C=_[M],P=y*A*4*M;for(let Y=0;Y<b.count;Y++){let z=Y*R;p===!0&&(i.fromBufferAttribute(b,Y),S[P+z+0]=i.x,S[P+z+1]=i.y,S[P+z+2]=i.z,S[P+z+3]=0),g===!0&&(i.fromBufferAttribute(U,Y),S[P+z+4]=i.x,S[P+z+5]=i.y,S[P+z+6]=i.z,S[P+z+7]=0),v===!0&&(i.fromBufferAttribute(C,Y),S[P+z+8]=i.x,S[P+z+9]=i.y,S[P+z+10]=i.z,S[P+z+11]=C.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new Kt(y,A)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function fg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ro=class extends Be{constructor(t,e,n,i,r,o,a,l,c,h=vs){if(h!==vs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=ji),n===void 0&&h===Ts&&(n=Es),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_f=new Be,du=new Ro(1,1),yf=new So,vf=new Xl,Mf=new To,pu=[],mu=[],gu=new Float32Array(16),xu=new Float32Array(9),_u=new Float32Array(4);function Hs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=pu[i];if(r===void 0&&(r=new Float32Array(i),pu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zo(s,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function xg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;_u.set(n),s.uniformMatrix2fv(this.addr,!1,_u),Ue(e,n)}}function _g(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;xu.set(n),s.uniformMatrix3fv(this.addr,!1,xu),Ue(e,n)}}function yg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;gu.set(n),s.uniformMatrix4fv(this.addr,!1,gu),Ue(e,n)}}function vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function Rg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(du.compareFunction=uf,r=du):r=_f,e.setTexture2D(t||r,i)}function Cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vf,i)}function Ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mf,i)}function Pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yf,i)}function Lg(s){switch(s){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Ag;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(s,t){s.uniform1fv(this.addr,t)}function Ng(s,t){let e=Hs(t,this.size,2);s.uniform2fv(this.addr,e)}function Ug(s,t){let e=Hs(t,this.size,3);s.uniform3fv(this.addr,e)}function kg(s,t){let e=Hs(t,this.size,4);s.uniform4fv(this.addr,e)}function Og(s,t){let e=Hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Fg(s,t){let e=Hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Bg(s,t){let e=Hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zg(s,t){s.uniform1iv(this.addr,t)}function Hg(s,t){s.uniform2iv(this.addr,t)}function Vg(s,t){s.uniform3iv(this.addr,t)}function Gg(s,t){s.uniform4iv(this.addr,t)}function Wg(s,t){s.uniform1uiv(this.addr,t)}function Xg(s,t){s.uniform2uiv(this.addr,t)}function qg(s,t){s.uniform3uiv(this.addr,t)}function Yg(s,t){s.uniform4uiv(this.addr,t)}function jg(s,t,e){let n=this.cache,i=t.length,r=Zo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||_f,r[o])}function Kg(s,t,e){let n=this.cache,i=t.length,r=Zo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vf,r[o])}function Zg(s,t,e){let n=this.cache,i=t.length,r=Zo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Mf,r[o])}function Jg(s,t,e){let n=this.cache,i=t.length,r=Zo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yf,r[o])}function $g(s){switch(s){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return kg;case 35674:return Og;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}},Zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function yu(s,t){s.seq.push(t),s.map[t.id]=t}function Qg(s,t,e){let n=s.name,i=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),o=Qa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){yu(e,c===void 0?new jl(a,s,t):new Kl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Zl(a),yu(e,u)),e=u}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function vu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var tx=37297,ex=0;function nx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function ix(s){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(s),n;switch(t===e?n="":t===vo&&e===yo?n="LinearDisplayP3ToLinearSRGB":t===yo&&e===vo&&(n="LinearSRGBToLinearDisplayP3"),s){case Oe:case Ko:return[n,"LinearTransferOETF"];case qe:case Ic:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Mu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+nx(s.getShaderSource(t),o)}else return i}function sx(s,t){let e=ix(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function rx(s,t){let e;switch(t){case pd:e="Linear";break;case md:e="Reinhard";break;case gd:e="Cineon";break;case Mc:e="ACESFilmic";break;case _d:e="AgX";break;case yd:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var io=new O;function ox(){le.getLuminanceCoefficients(io);let s=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function lx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function sr(s){return s!==""}function bu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Su(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(s){return s.replace(hx,fx)}var ux=new Map;function fx(s,t){let e=Zt[t];if(e===void 0){let n=ux.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(s){return s.replace(dx,px)}function px(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Au(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function mx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function gx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ws:case As:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function _x(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function yx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mx(e),c=gx(e),h=xx(e),u=_x(e),f=yx(e),p=ax(e),g=lx(r),v=i.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),d.length>0&&(d+=`
`)):(m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),d=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bi?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Jl(o),o=bu(o,e),o=Su(o,e),a=Jl(a),a=bu(a,e),a=Su(a,e),o=wu(o),a=wu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=_+m+o,y=_+d+a,A=vu(i,i.VERTEX_SHADER,x),S=vu(i,i.FRAGMENT_SHADER,y);i.attachShader(v,A),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(b){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(v).trim(),C=i.getShaderInfoLog(A).trim(),P=i.getShaderInfoLog(S).trim(),Y=!0,z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,S);else{let $=Mu(i,A,"vertex"),G=Mu(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+$+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(C===""||P==="")&&(z=!1);z&&(b.diagnostics={runnable:Y,programLog:U,vertexShader:{log:C,prefix:m},fragmentShader:{log:P,prefix:d}})}i.deleteShader(A),i.deleteShader(S),R=new bs(i,v),L=cx(i,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let L;this.getAttributes=function(){return L===void 0&&E(this),L};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,tx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}var Mx=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ql(t),e.set(t,n)),n}},Ql=class{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}};function bx(s,t,e,n,i,r,o){let a=new fr,l=new $l,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,p=i.vertexTextures,g=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,b,U,C,P){let Y=C.fog,z=P.geometry,$=M.isMeshStandardMaterial?C.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),at=G&&G.mapping===Yo?G.image.height:null,ft=v[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=j!==void 0?j.length:0,Yt=0;z.morphAttributes.position!==void 0&&(Yt=1),z.morphAttributes.normal!==void 0&&(Yt=2),z.morphAttributes.color!==void 0&&(Yt=3);let tt,ot,bt,xt;if(ft){let Xt=zn[ft];tt=Xt.vertexShader,ot=Xt.fragmentShader}else tt=M.vertexShader,ot=M.fragmentShader,l.update(M),bt=l.getVertexShaderID(M),xt=l.getFragmentShaderID(M);let Gt=s.getRenderTarget(),Bt=P.isInstancedMesh===!0,ne=P.isBatchedMesh===!0,ce=!!M.map,ie=!!M.matcap,N=!!G,$e=!!M.aoMap,Jt=!!M.lightMap,se=!!M.bumpMap,kt=!!M.normalMap,de=!!M.displacementMap,Ht=!!M.emissiveMap,I=!!M.metalnessMap,w=!!M.roughnessMap,W=M.anisotropy>0,it=M.clearcoat>0,J=M.dispersion>0,nt=M.iridescence>0,wt=M.sheen>0,pt=M.transmission>0,_t=W&&!!M.anisotropyMap,Dt=it&&!!M.clearcoatMap,k=it&&!!M.clearcoatNormalMap,V=it&&!!M.clearcoatRoughnessMap,Z=nt&&!!M.iridescenceMap,H=nt&&!!M.iridescenceThicknessMap,et=wt&&!!M.sheenColorMap,lt=wt&&!!M.sheenRoughnessMap,yt=!!M.specularMap,At=!!M.specularColorMap,D=!!M.specularIntensityMap,rt=pt&&!!M.transmissionMap,K=pt&&!!M.thicknessMap,Q=!!M.gradientMap,ut=!!M.alphaMap,ht=M.alphaTest>0,Rt=!!M.alphaHash,$t=!!M.extensions,re=bi;M.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(re=s.toneMapping);let Vt={shaderID:ft,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:ot,defines:M.defines,customVertexShaderID:bt,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:ne,batchingColor:ne&&P._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&P.instanceColor!==null,instancingMorph:Bt&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Gt===null?s.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Oe,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:ie,envMap:N,envMapMode:N&&G.mapping,envMapCubeUVHeight:at,aoMap:$e,lightMap:Jt,bumpMap:se,normalMap:kt,displacementMap:p&&de,emissiveMap:Ht,normalMapObjectSpace:kt&&M.normalMapType===wd,normalMapTangentSpace:kt&&M.normalMapType===hf,metalnessMap:I,roughnessMap:w,anisotropy:W,anisotropyMap:_t,clearcoat:it,clearcoatMap:Dt,clearcoatNormalMap:k,clearcoatRoughnessMap:V,dispersion:J,iridescence:nt,iridescenceMap:Z,iridescenceThicknessMap:H,sheen:wt,sheenColorMap:et,sheenRoughnessMap:lt,specularMap:yt,specularColorMap:At,specularIntensityMap:D,transmission:pt,transmissionMap:rt,thicknessMap:K,gradientMap:Q,opaque:M.transparent===!1&&M.blending===ys&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:ht,alphaHash:Rt,combine:M.combine,mapUv:ce&&m(M.map.channel),aoMapUv:$e&&m(M.aoMap.channel),lightMapUv:Jt&&m(M.lightMap.channel),bumpMapUv:se&&m(M.bumpMap.channel),normalMapUv:kt&&m(M.normalMap.channel),displacementMapUv:de&&m(M.displacementMap.channel),emissiveMapUv:Ht&&m(M.emissiveMap.channel),metalnessMapUv:I&&m(M.metalnessMap.channel),roughnessMapUv:w&&m(M.roughnessMap.channel),anisotropyMapUv:_t&&m(M.anisotropyMap.channel),clearcoatMapUv:Dt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:k&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:H&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:et&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:lt&&m(M.sheenRoughnessMap.channel),specularMapUv:yt&&m(M.specularMap.channel),specularColorMapUv:At&&m(M.specularColorMap.channel),specularIntensityMapUv:D&&m(M.specularIntensityMap.channel),transmissionMapUv:rt&&m(M.transmissionMap.channel),thicknessMapUv:K&&m(M.thicknessMap.channel),alphaMapUv:ut&&m(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(kt||W),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(ce||ut),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===Ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)b.push(U),b.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),M.push(a.mask)}function A(M){let b=v[M.type],U;if(b){let C=zn[b];U=fp.clone(C.uniforms)}else U=M.uniforms;return U}function S(M,b){let U;for(let C=0,P=h.length;C<P;C++){let Y=h[C];if(Y.cacheKey===b){U=Y,++U.usedTimes;break}}return U===void 0&&(U=new vx(s,b,M,r),h.push(U)),U}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:A,acquireProgram:S,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:L}}function Sx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function wx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,p,g,v,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,f,p,g,v,m){let d=o(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):e.push(d)}function l(u,f,p,g,v,m){let d=o(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||wx),n.length>1&&n.sort(f||Eu),i.length>1&&i.sort(f||Eu)}function h(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Ax(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Tu,s.set(n,[o])):i>=r.length?(o=new Tu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function Tx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Rx=0;function Cx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ix(s){let t=new Ex,e=Tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,r=new Ft,o=new Ft;function a(c){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,x=0,y=0,A=0,S=0,E=0;c.sort(Cx);for(let L=0,M=c.length;L<M;L++){let b=c[L],U=b.color,C=b.intensity,P=b.distance,Y=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=U.r*C,u+=U.g*C,f+=U.b*C;else if(b.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(b.sh.coefficients[z],C);E++}else if(b.isDirectionalLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let $=b.shadow,G=e.get(b);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=b.shadow.matrix,_++}n.directional[p]=z,p++}else if(b.isSpotLight){let z=t.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(U).multiplyScalar(C),z.distance=P,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,n.spot[v]=z;let $=b.shadow;if(b.map&&(n.spotLightMap[A]=b.map,A++,$.updateMatrices(b),b.castShadow&&S++),n.spotLightMatrix[v]=$.matrix,b.castShadow){let G=e.get(b);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=Y,y++}v++}else if(b.isRectAreaLight){let z=t.get(b);z.color.copy(U).multiplyScalar(C),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=z,m++}else if(b.isPointLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let $=b.shadow,G=e.get(b);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=b.shadow.matrix,x++}n.point[g]=z,g++}else if(b.isHemisphereLight){let z=t.get(b);z.skyColor.copy(b.color).multiplyScalar(C),z.groundColor.copy(b.groundColor).multiplyScalar(C),n.hemi[d]=z,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==_||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=_,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=E,n.version=Rx++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let x=c[d];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ru(s){let t=new Ix(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Px(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ru(s),t.set(i,[a])):r>=o.length?(a=new Ru(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tc=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Nx(s,t,e){let n=new pr,i=new Kt,r=new Kt,o=new oe,a=new tc({depthPacking:Sd}),l=new ec,c={},h=e.maxTextureSize,u={[Hn]:Ze,[Ze]:Hn,[dn]:dn},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let d=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let L=s.getRenderTarget(),M=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Mi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let C=d!==Zn&&this.type===Zn,P=d===Zn&&this.type!==Zn;for(let Y=0,z=S.length;Y<z;Y++){let $=S[Y],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let at=G.getFrameExtents();if(i.multiply(at),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||C===!0||P===!0){let j=this.type!==Zn?{minFilter:Ke,magFilter:Ke}:{};G.map!==null&&G.map.dispose(),G.map=new ni(i.x,i.y,j),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let ft=G.getViewportCount();for(let j=0;j<ft;j++){let vt=G.getViewport(j);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),U.viewport(o),G.updateMatrices($,j),n=G.getFrustum(),y(E,R,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Zn&&_(G,R),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(L,M,b)};function _(S,E){let R=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ni(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(E,null,R,f,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(E,null,R,p,v,null)}function x(S,E,R,L){let M=null,b=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)M=b;else if(M=R.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=M.uuid,C=E.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let Y=P[C];Y===void 0&&(Y=M.clone(),P[C]=Y,E.addEventListener("dispose",A)),M=Y}if(M.visible=E.visible,M.wireframe=E.wireframe,L===Zn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=s.properties.get(M);U.light=R}return M}function y(S,E,R,L,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Zn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let C=t.update(S),P=S.material;if(Array.isArray(P)){let Y=C.groups;for(let z=0,$=Y.length;z<$;z++){let G=Y[z],at=P[G.materialIndex];if(at&&at.visible){let ft=x(S,at,L,M);S.onBeforeShadow(s,S,E,R,C,ft,G),s.renderBufferDirect(R,null,C,ft,S,G),S.onAfterShadow(s,S,E,R,C,ft,G)}}}else if(P.visible){let Y=x(S,P,L,M);S.onBeforeShadow(s,S,E,R,C,Y,null),s.renderBufferDirect(R,null,C,Y,S,null),S.onAfterShadow(s,S,E,R,C,Y,null)}}let U=S.children;for(let C=0,P=U.length;C<P;C++)y(U[C],E,R,L,M)}function A(S){S.target.removeEventListener("dispose",A);for(let R in c){let L=c[R],M=S.target.uuid;M in L&&(L[M].dispose(),delete L[M])}}}var Ux={[al]:ll,[cl]:fl,[hl]:dl,[Ss]:ul,[ll]:al,[fl]:cl,[dl]:hl,[ul]:Ss};function kx(s){function t(){let D=!1,rt=new oe,K=null,Q=new oe(0,0,0,0);return{setMask:function(ut){K!==ut&&!D&&(s.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){D=ut},setClear:function(ut,ht,Rt,$t,re){re===!0&&(ut*=$t,ht*=$t,Rt*=$t),rt.set(ut,ht,Rt,$t),Q.equals(rt)===!1&&(s.clearColor(ut,ht,Rt,$t),Q.copy(rt))},reset:function(){D=!1,K=null,Q.set(-1,0,0,0)}}}function e(){let D=!1,rt=!1,K=null,Q=null,ut=null;return{setReversed:function(ht){rt=ht},setTest:function(ht){ht?bt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(ht){K!==ht&&!D&&(s.depthMask(ht),K=ht)},setFunc:function(ht){if(rt&&(ht=Ux[ht]),Q!==ht){switch(ht){case al:s.depthFunc(s.NEVER);break;case ll:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case Ss:s.depthFunc(s.LEQUAL);break;case hl:s.depthFunc(s.EQUAL);break;case ul:s.depthFunc(s.GEQUAL);break;case fl:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ht}},setLocked:function(ht){D=ht},setClear:function(ht){ut!==ht&&(s.clearDepth(ht),ut=ht)},reset:function(){D=!1,K=null,Q=null,ut=null}}}function n(){let D=!1,rt=null,K=null,Q=null,ut=null,ht=null,Rt=null,$t=null,re=null;return{setTest:function(Vt){D||(Vt?bt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!D&&(s.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,Xt,Te){(K!==Vt||Q!==Xt||ut!==Te)&&(s.stencilFunc(Vt,Xt,Te),K=Vt,Q=Xt,ut=Te)},setOp:function(Vt,Xt,Te){(ht!==Vt||Rt!==Xt||$t!==Te)&&(s.stencilOp(Vt,Xt,Te),ht=Vt,Rt=Xt,$t=Te)},setLocked:function(Vt){D=Vt},setClear:function(Vt){re!==Vt&&(s.clearStencil(Vt),re=Vt)},reset:function(){D=!1,rt=null,K=null,Q=null,ut=null,ht=null,Rt=null,$t=null,re=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],p=null,g=!1,v=null,m=null,d=null,_=null,x=null,y=null,A=null,S=new Lt(0,0,0),E=0,R=!1,L=null,M=null,b=null,U=null,C=null,P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,z=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=z>=1):$.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=z>=2);let G=null,at={},ft=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),vt=new oe().fromArray(ft),Yt=new oe().fromArray(j);function tt(D,rt,K,Q){let ut=new Uint8Array(4),ht=s.createTexture();s.bindTexture(D,ht),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<K;Rt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(rt+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ht}let ot={};ot[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),bt(s.DEPTH_TEST),r.setFunc(Ss),Jt(!1),se(Dh),bt(s.CULL_FACE),N(Mi);function bt(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function xt(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function Gt(D,rt){return h[D]!==rt?(s.bindFramebuffer(D,rt),h[D]=rt,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=rt),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Bt(D,rt){let K=f,Q=!1;if(D){K=u.get(rt),K===void 0&&(K=[],u.set(rt,K));let ut=D.textures;if(K.length!==ut.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Rt=ut.length;ht<Rt;ht++)K[ht]=s.COLOR_ATTACHMENT0+ht;K.length=ut.length,Q=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,Q=!0);Q&&s.drawBuffers(K)}function ne(D){return p!==D?(s.useProgram(D),p=D,!0):!1}let ce={[Xi]:s.FUNC_ADD,[Kf]:s.FUNC_SUBTRACT,[Zf]:s.FUNC_REVERSE_SUBTRACT};ce[Jf]=s.MIN,ce[$f]=s.MAX;let ie={[Qf]:s.ZERO,[td]:s.ONE,[ed]:s.SRC_COLOR,[rl]:s.SRC_ALPHA,[ad]:s.SRC_ALPHA_SATURATE,[rd]:s.DST_COLOR,[id]:s.DST_ALPHA,[nd]:s.ONE_MINUS_SRC_COLOR,[ol]:s.ONE_MINUS_SRC_ALPHA,[od]:s.ONE_MINUS_DST_COLOR,[sd]:s.ONE_MINUS_DST_ALPHA,[ld]:s.CONSTANT_COLOR,[cd]:s.ONE_MINUS_CONSTANT_COLOR,[hd]:s.CONSTANT_ALPHA,[ud]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,rt,K,Q,ut,ht,Rt,$t,re,Vt){if(D===Mi){g===!0&&(xt(s.BLEND),g=!1);return}if(g===!1&&(bt(s.BLEND),g=!0),D!==jf){if(D!==v||Vt!==R){if((m!==Xi||x!==Xi)&&(s.blendEquation(s.FUNC_ADD),m=Xi,x=Xi),Vt)switch(D){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nh:s.blendFunc(s.ONE,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}d=null,_=null,y=null,A=null,S.set(0,0,0),E=0,v=D,R=Vt}return}ut=ut||rt,ht=ht||K,Rt=Rt||Q,(rt!==m||ut!==x)&&(s.blendEquationSeparate(ce[rt],ce[ut]),m=rt,x=ut),(K!==d||Q!==_||ht!==y||Rt!==A)&&(s.blendFuncSeparate(ie[K],ie[Q],ie[ht],ie[Rt]),d=K,_=Q,y=ht,A=Rt),($t.equals(S)===!1||re!==E)&&(s.blendColor($t.r,$t.g,$t.b,re),S.copy($t),E=re),v=D,R=!1}function $e(D,rt){D.side===dn?xt(s.CULL_FACE):bt(s.CULL_FACE);let K=D.side===Ze;rt&&(K=!K),Jt(K),D.blending===ys&&D.transparent===!1?N(Mi):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);let Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function se(D){D!==qf?(bt(s.CULL_FACE),D!==M&&(D===Dh?s.cullFace(s.BACK):D===Yf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),M=D}function kt(D){D!==b&&(Y&&s.lineWidth(D),b=D)}function de(D,rt,K){D?(bt(s.POLYGON_OFFSET_FILL),(U!==rt||C!==K)&&(s.polygonOffset(rt,K),U=rt,C=K)):xt(s.POLYGON_OFFSET_FILL)}function Ht(D){D?bt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function I(D){D===void 0&&(D=s.TEXTURE0+P-1),G!==D&&(s.activeTexture(D),G=D)}function w(D,rt,K){K===void 0&&(G===null?K=s.TEXTURE0+P-1:K=G);let Q=at[K];Q===void 0&&(Q={type:void 0,texture:void 0},at[K]=Q),(Q.type!==D||Q.texture!==rt)&&(G!==K&&(s.activeTexture(K),G=K),s.bindTexture(D,rt||ot[D]),Q.type=D,Q.texture=rt)}function W(){let D=at[G];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(D){vt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),vt.copy(D))}function et(D){Yt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Yt.copy(D))}function lt(D,rt){let K=l.get(rt);K===void 0&&(K=new WeakMap,l.set(rt,K));let Q=K.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(rt,D.name),K.set(D,Q))}function yt(D,rt){let Q=l.get(rt).get(D);a.get(rt)!==Q&&(s.uniformBlockBinding(rt,Q,D.__bindingPointIndex),a.set(rt,Q))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},G=null,at={},h={},u=new WeakMap,f=[],p=null,g=!1,v=null,m=null,d=null,_=null,x=null,y=null,A=null,S=new Lt(0,0,0),E=0,R=!1,L=null,M=null,b=null,U=null,C=null,vt.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:bt,disable:xt,bindFramebuffer:Gt,drawBuffers:Bt,useProgram:ne,setBlending:N,setMaterial:$e,setFlipSided:Jt,setCullFace:se,setLineWidth:kt,setPolygonOffset:de,setScissorTest:Ht,activeTexture:I,bindTexture:w,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:J,texImage2D:V,texImage3D:Z,updateUBOMapping:lt,uniformBlockBinding:yt,texStorage2D:Dt,texStorage3D:k,texSubImage2D:nt,texSubImage3D:wt,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:H,viewport:et,reset:At}}function Cu(s,t,e,n){let i=Ox(n);switch(e){case nf:return s*t;case rf:return s*t;case of:return s*t*2;case Ec:return s*t/i.components*i.byteLength;case Tc:return s*t/i.components*i.byteLength;case af:return s*t*2/i.components*i.byteLength;case Rc:return s*t*2/i.components*i.byteLength;case sf:return s*t*3/i.components*i.byteLength;case bn:return s*t*4/i.components*i.byteLength;case Cc:return s*t*4/i.components*i.byteLength;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(s,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(s,8)*Math.max(t,8)/2;case vl:case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case go:case Ol:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lf:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zl:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ox(s){switch(s){case ei:case Qu:return{byteLength:1,components:1};case hr:case tf:case Sr:return{byteLength:2,components:1};case wc:case Ac:return{byteLength:2,components:4};case ji:case Sc:case Un:return{byteLength:4,components:1};case ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Fx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):ur("canvas")}function v(I,w,W){let it=1,J=Ht(I);if((J.width>W||J.height>W)&&(it=W/Math.max(J.width,J.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(it*J.width),wt=Math.floor(it*J.height);u===void 0&&(u=g(nt,wt));let pt=w?g(nt,wt):u;return pt.width=nt,pt.height=wt,pt.getContext("2d").drawImage(I,0,0,nt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+nt+"x"+wt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function m(I){return I.generateMipmaps&&I.minFilter!==Ke&&I.minFilter!==je}function d(I){s.generateMipmap(I)}function _(I,w,W,it,J=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=w;if(w===s.RED&&(W===s.FLOAT&&(nt=s.R32F),W===s.HALF_FLOAT&&(nt=s.R16F),W===s.UNSIGNED_BYTE&&(nt=s.R8)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.R8UI),W===s.UNSIGNED_SHORT&&(nt=s.R16UI),W===s.UNSIGNED_INT&&(nt=s.R32UI),W===s.BYTE&&(nt=s.R8I),W===s.SHORT&&(nt=s.R16I),W===s.INT&&(nt=s.R32I)),w===s.RG&&(W===s.FLOAT&&(nt=s.RG32F),W===s.HALF_FLOAT&&(nt=s.RG16F),W===s.UNSIGNED_BYTE&&(nt=s.RG8)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RG8UI),W===s.UNSIGNED_SHORT&&(nt=s.RG16UI),W===s.UNSIGNED_INT&&(nt=s.RG32UI),W===s.BYTE&&(nt=s.RG8I),W===s.SHORT&&(nt=s.RG16I),W===s.INT&&(nt=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),W===s.UNSIGNED_INT&&(nt=s.RGB32UI),W===s.BYTE&&(nt=s.RGB8I),W===s.SHORT&&(nt=s.RGB16I),W===s.INT&&(nt=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),W===s.UNSIGNED_INT&&(nt=s.RGBA32UI),W===s.BYTE&&(nt=s.RGBA8I),W===s.SHORT&&(nt=s.RGBA16I),W===s.INT&&(nt=s.RGBA32I)),w===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),w===s.RGBA){let wt=J?_o:le.getTransfer(it);W===s.FLOAT&&(nt=s.RGBA32F),W===s.HALF_FLOAT&&(nt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(nt=wt===be?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(I,w){let W;return I?w===null||w===ji||w===Es?W=s.DEPTH24_STENCIL8:w===Un?W=s.DEPTH32F_STENCIL8:w===hr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===Es?W=s.DEPTH_COMPONENT24:w===Un?W=s.DEPTH_COMPONENT32F:w===hr&&(W=s.DEPTH_COMPONENT16),W}function y(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ke&&I.minFilter!==je?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w)}function S(I){let w=I.target;w.removeEventListener("dispose",S),L(w)}function E(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,it=f.get(W);if(it){let J=it[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(I),Object.keys(it).length===0&&f.delete(W)}n.remove(I)}function R(I){let w=n.get(I);s.deleteTexture(w.__webglTexture);let W=I.source,it=f.get(W);delete it[w.__cacheKey],o.memory.textures--}function L(I){let w=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let J=0;J<w.__webglFramebuffer[it].length;J++)s.deleteFramebuffer(w.__webglFramebuffer[it][J]);else s.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)s.deleteFramebuffer(w.__webglFramebuffer[it]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let it=0,J=W.length;it<J;it++){let nt=n.get(W[it]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(I)}let M=0;function b(){M=0}function U(){let I=M;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),M+=1,I}function C(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function P(I,w){let W=n.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(W,I,w);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function Y(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Yt(W,I,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function z(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Yt(W,I,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function $(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){tt(W,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let G={[ti]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[cr]:s.MIRRORED_REPEAT},at={[Ke]:s.NEAREST,[bc]:s.NEAREST_MIPMAP_NEAREST,[xs]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[rr]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},ft={[Ad]:s.NEVER,[Pd]:s.ALWAYS,[Ed]:s.LESS,[uf]:s.LEQUAL,[Td]:s.EQUAL,[Id]:s.GEQUAL,[Rd]:s.GREATER,[Cd]:s.NOTEQUAL};function j(I,w){if(w.type===Un&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===je||w.magFilter===rr||w.magFilter===xs||w.magFilter===Mn||w.minFilter===je||w.minFilter===rr||w.minFilter===xs||w.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,G[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,G[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,G[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,at[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ke||w.minFilter!==xs&&w.minFilter!==Mn||w.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function vt(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let it=w.source,J=f.get(it);J===void 0&&(J={},f.set(it,J));let nt=C(w);if(nt!==I.__cacheKey){J[nt]===void 0&&(J[nt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),J[nt].usedTimes++;let wt=J[I.__cacheKey];wt!==void 0&&(J[I.__cacheKey].usedTimes--,wt.usedTimes===0&&R(w)),I.__cacheKey=nt,I.__webglTexture=J[nt].texture}return W}function Yt(I,w,W){let it=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=s.TEXTURE_3D);let J=vt(I,w),nt=w.source;e.bindTexture(it,I.__webglTexture,s.TEXTURE0+W);let wt=n.get(nt);if(nt.version!==wt.__version||J===!0){e.activeTexture(s.TEXTURE0+W);let pt=le.getPrimaries(le.workingColorSpace),_t=w.colorSpace===yi?null:le.getPrimaries(w.colorSpace),Dt=w.colorSpace===yi||pt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let k=v(w.image,!1,i.maxTextureSize);k=de(w,k);let V=r.convert(w.format,w.colorSpace),Z=r.convert(w.type),H=_(w.internalFormat,V,Z,w.colorSpace,w.isVideoTexture);j(it,w);let et,lt=w.mipmaps,yt=w.isVideoTexture!==!0,At=wt.__version===void 0||J===!0,D=nt.dataReady,rt=y(w,k);if(w.isDepthTexture)H=x(w.format===Ts,w.type),At&&(yt?e.texStorage2D(s.TEXTURE_2D,1,H,k.width,k.height):e.texImage2D(s.TEXTURE_2D,0,H,k.width,k.height,0,V,Z,null));else if(w.isDataTexture)if(lt.length>0){yt&&At&&e.texStorage2D(s.TEXTURE_2D,rt,H,lt[0].width,lt[0].height);for(let K=0,Q=lt.length;K<Q;K++)et=lt[K],yt?D&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,et.width,et.height,V,Z,et.data):e.texImage2D(s.TEXTURE_2D,K,H,et.width,et.height,0,V,Z,et.data);w.generateMipmaps=!1}else yt?(At&&e.texStorage2D(s.TEXTURE_2D,rt,H,k.width,k.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,k.width,k.height,V,Z,k.data)):e.texImage2D(s.TEXTURE_2D,0,H,k.width,k.height,0,V,Z,k.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){yt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,H,lt[0].width,lt[0].height,k.depth);for(let K=0,Q=lt.length;K<Q;K++)if(et=lt[K],w.format!==bn)if(V!==null)if(yt){if(D)if(w.layerUpdates.size>0){let ut=Cu(et.width,et.height,w.format,w.type);for(let ht of w.layerUpdates){let Rt=et.data.subarray(ht*ut/et.data.BYTES_PER_ELEMENT,(ht+1)*ut/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,ht,et.width,et.height,1,V,Rt,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,et.width,et.height,k.depth,V,et.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,H,et.width,et.height,k.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,et.width,et.height,k.depth,V,Z,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,H,et.width,et.height,k.depth,0,V,Z,et.data)}else{yt&&At&&e.texStorage2D(s.TEXTURE_2D,rt,H,lt[0].width,lt[0].height);for(let K=0,Q=lt.length;K<Q;K++)et=lt[K],w.format!==bn?V!==null?yt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,et.width,et.height,V,et.data):e.compressedTexImage2D(s.TEXTURE_2D,K,H,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?D&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,et.width,et.height,V,Z,et.data):e.texImage2D(s.TEXTURE_2D,K,H,et.width,et.height,0,V,Z,et.data)}else if(w.isDataArrayTexture)if(yt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,H,k.width,k.height,k.depth),D)if(w.layerUpdates.size>0){let K=Cu(k.width,k.height,w.format,w.type);for(let Q of w.layerUpdates){let ut=k.data.subarray(Q*K/k.data.BYTES_PER_ELEMENT,(Q+1)*K/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,k.width,k.height,1,V,Z,ut)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,V,Z,k.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,k.width,k.height,k.depth,0,V,Z,k.data);else if(w.isData3DTexture)yt?(At&&e.texStorage3D(s.TEXTURE_3D,rt,H,k.width,k.height,k.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,V,Z,k.data)):e.texImage3D(s.TEXTURE_3D,0,H,k.width,k.height,k.depth,0,V,Z,k.data);else if(w.isFramebufferTexture){if(At)if(yt)e.texStorage2D(s.TEXTURE_2D,rt,H,k.width,k.height);else{let K=k.width,Q=k.height;for(let ut=0;ut<rt;ut++)e.texImage2D(s.TEXTURE_2D,ut,H,K,Q,0,V,Z,null),K>>=1,Q>>=1}}else if(lt.length>0){if(yt&&At){let K=Ht(lt[0]);e.texStorage2D(s.TEXTURE_2D,rt,H,K.width,K.height)}for(let K=0,Q=lt.length;K<Q;K++)et=lt[K],yt?D&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,V,Z,et):e.texImage2D(s.TEXTURE_2D,K,H,V,Z,et);w.generateMipmaps=!1}else if(yt){if(At){let K=Ht(k);e.texStorage2D(s.TEXTURE_2D,rt,H,K.width,K.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,V,Z,k)}else e.texImage2D(s.TEXTURE_2D,0,H,V,Z,k);m(w)&&d(it),wt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function tt(I,w,W){if(w.image.length!==6)return;let it=vt(I,w),J=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let nt=n.get(J);if(J.version!==nt.__version||it===!0){e.activeTexture(s.TEXTURE0+W);let wt=le.getPrimaries(le.workingColorSpace),pt=w.colorSpace===yi?null:le.getPrimaries(w.colorSpace),_t=w.colorSpace===yi||wt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,V=[];for(let Q=0;Q<6;Q++)!Dt&&!k?V[Q]=v(w.image[Q],!0,i.maxCubemapSize):V[Q]=k?w.image[Q].image:w.image[Q],V[Q]=de(w,V[Q]);let Z=V[0],H=r.convert(w.format,w.colorSpace),et=r.convert(w.type),lt=_(w.internalFormat,H,et,w.colorSpace),yt=w.isVideoTexture!==!0,At=nt.__version===void 0||it===!0,D=J.dataReady,rt=y(w,Z);j(s.TEXTURE_CUBE_MAP,w);let K;if(Dt){yt&&At&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,lt,Z.width,Z.height);for(let Q=0;Q<6;Q++){K=V[Q].mipmaps;for(let ut=0;ut<K.length;ut++){let ht=K[ut];w.format!==bn?H!==null?yt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ht.width,ht.height,H,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,lt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ht.width,ht.height,H,et,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,lt,ht.width,ht.height,0,H,et,ht.data)}}}else{if(K=w.mipmaps,yt&&At){K.length>0&&rt++;let Q=Ht(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,lt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(k){yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,V[Q].width,V[Q].height,H,et,V[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,lt,V[Q].width,V[Q].height,0,H,et,V[Q].data);for(let ut=0;ut<K.length;ut++){let Rt=K[ut].image[Q].image;yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Rt.width,Rt.height,H,et,Rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,lt,Rt.width,Rt.height,0,H,et,Rt.data)}}else{yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,H,et,V[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,lt,H,et,V[Q]);for(let ut=0;ut<K.length;ut++){let ht=K[ut];yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,H,et,ht.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,lt,H,et,ht.image[Q])}}}m(w)&&d(s.TEXTURE_CUBE_MAP),nt.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ot(I,w,W,it,J,nt){let wt=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),_t=_(W.internalFormat,wt,pt,W.colorSpace);if(!n.get(w).__hasExternalTextures){let k=Math.max(1,w.width>>nt),V=Math.max(1,w.height>>nt);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,nt,_t,k,V,w.depth,0,wt,pt,null):e.texImage2D(J,nt,_t,k,V,0,wt,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,J,n.get(W).__webglTexture,0,Jt(w)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,J,n.get(W).__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(I,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let it=w.depthTexture,J=it&&it.isDepthTexture?it.type:null,nt=x(w.stencilBuffer,J),wt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=Jt(w);se(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,nt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,nt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,nt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,I)}else{let it=w.textures;for(let J=0;J<it.length;J++){let nt=it[J],wt=r.convert(nt.format,nt.colorSpace),pt=r.convert(nt.type),_t=_(nt.internalFormat,wt,pt,nt.colorSpace),Dt=Jt(w);W&&se(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,_t,w.width,w.height):se(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt,_t,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,_t,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),P(w.depthTexture,0);let it=n.get(w.depthTexture).__webglTexture,J=Jt(w);if(w.depthTexture.format===vs)se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(w.depthTexture.format===Ts)se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",J)};it.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=it}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");xt(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=s.createRenderbuffer(),bt(w.__webglDepthbuffer[it],I,!1);else{let J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),bt(w.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(I,w,W){let it=n.get(I);w!==void 0&&ot(it.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Gt(I)}function ne(I){let w=I.texture,W=n.get(I),it=n.get(w);I.addEventListener("dispose",S);let J=I.textures,nt=I.isWebGLCubeRenderTarget===!0,wt=J.length>1;if(wt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=w.version,o.memory.textures++),nt){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let _t=0;_t<w.mipmaps.length;_t++)W.__webglFramebuffer[pt][_t]=s.createFramebuffer()}else W.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)W.__webglFramebuffer[pt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(wt)for(let pt=0,_t=J.length;pt<_t;pt++){let Dt=n.get(J[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&se(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<J.length;pt++){let _t=J[pt];W.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let Dt=r.convert(_t.format,_t.colorSpace),k=r.convert(_t.type),V=_(_t.internalFormat,Dt,k,_t.colorSpace,I.isXRRenderTarget===!0),Z=Jt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,V,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),j(s.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ot(W.__webglFramebuffer[pt][_t],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else ot(W.__webglFramebuffer[pt],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(w)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let pt=0,_t=J.length;pt<_t;pt++){let Dt=J[pt],k=n.get(Dt);e.bindTexture(s.TEXTURE_2D,k.__webglTexture),j(s.TEXTURE_2D,Dt),ot(W.__webglFramebuffer,I,Dt,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),m(Dt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),j(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ot(W.__webglFramebuffer[_t],I,w,s.COLOR_ATTACHMENT0,pt,_t);else ot(W.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,pt,0);m(w)&&d(pt),e.unbindTexture()}I.depthBuffer&&Gt(I)}function ce(I){let w=I.textures;for(let W=0,it=w.length;W<it;W++){let J=w[W];if(m(J)){let nt=I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(J).__webglTexture;e.bindTexture(nt,wt),d(nt),e.unbindTexture()}}}let ie=[],N=[];function $e(I){if(I.samples>0){if(se(I)===!1){let w=I.textures,W=I.width,it=I.height,J=s.COLOR_BUFFER_BIT,nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(I),pt=w.length>1;if(pt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let Dt=n.get(w[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dt,0)}s.blitFramebuffer(0,0,W,it,0,0,W,it,J,s.NEAREST),l===!0&&(ie.length=0,N.length=0,ie.push(s.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ie.push(nt),N.push(nt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let Dt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Jt(I){return Math.min(i.maxSamples,I.samples)}function se(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function de(I,w){let W=I.colorSpace,it=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Oe&&W!==yi&&(le.getTransfer(W)===be?(it!==bn||J!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=b,this.setTexture2D=P,this.setTexture2DArray=Y,this.setTexture3D=z,this.setTextureCube=$,this.rebindTextures=Bt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=se}function Bx(s,t){function e(n,i=yi){let r,o=le.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return s.BYTE;if(n===tf)return s.SHORT;if(n===hr)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===ji)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===Sr)return s.HALF_FLOAT;if(n===nf)return s.ALPHA;if(n===sf)return s.RGB;if(n===bn)return s.RGBA;if(n===rf)return s.LUMINANCE;if(n===of)return s.LUMINANCE_ALPHA;if(n===vs)return s.DEPTH_COMPONENT;if(n===Ts)return s.DEPTH_STENCIL;if(n===Ec)return s.RED;if(n===Tc)return s.RED_INTEGER;if(n===af)return s.RG;if(n===Rc)return s.RG_INTEGER;if(n===Cc)return s.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===Ml||n===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===Ml)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===wl||n===Al||n===El||n===Tl||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===Ol||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lf||n===Bl||n===zl||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var nc=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends Si{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new ic,m=e.getContextAttributes(),d=null,_=null,x=[],y=[],A=new Kt,S=null,E=new De;E.layers.enable(1),E.viewport=new oe;let R=new De;R.layers.enable(2),R.viewport=new oe;let L=[E,R],M=new nc;M.layers.enable(1),M.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=x[tt];return ot===void 0&&(ot=new lr,x[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=x[tt];return ot===void 0&&(ot=new lr,x[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=x[tt];return ot===void 0&&(ot=new lr,x[tt]=ot),ot.getHandSpace()};function C(tt){let ot=y.indexOf(tt.inputSource);if(ot===-1)return;let bt=x[ot];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,c||o),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function P(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",Y);for(let tt=0;tt<x.length;tt++){let ot=y[tt];ot!==null&&(y[tt]=null,x[tt].disconnect(ot))}b=null,U=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,i=null,_=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",P),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ni(p.framebufferWidth,p.framebufferHeight,{format:bn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,bt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Ts:vs,bt=m.stencil?Es:ji);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ni(f.textureWidth,f.textureHeight,{format:bn,type:ei,depthTexture:new Ro(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(tt){for(let ot=0;ot<tt.removed.length;ot++){let bt=tt.removed[ot],xt=y.indexOf(bt);xt>=0&&(y[xt]=null,x[xt].disconnect(bt))}for(let ot=0;ot<tt.added.length;ot++){let bt=tt.added[ot],xt=y.indexOf(bt);if(xt===-1){for(let Bt=0;Bt<x.length;Bt++)if(Bt>=y.length){y.push(bt),xt=Bt;break}else if(y[Bt]===null){y[Bt]=bt,xt=Bt;break}if(xt===-1)break}let Gt=x[xt];Gt&&Gt.connect(bt)}}let z=new O,$=new O;function G(tt,ot,bt){z.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);let xt=z.distanceTo($),Gt=ot.projectionMatrix.elements,Bt=bt.projectionMatrix.elements,ne=Gt[14]/(Gt[10]-1),ce=Gt[14]/(Gt[10]+1),ie=(Gt[9]+1)/Gt[5],N=(Gt[9]-1)/Gt[5],$e=(Gt[8]-1)/Gt[0],Jt=(Bt[8]+1)/Bt[0],se=ne*$e,kt=ne*Jt,de=xt/(-$e+Jt),Ht=de*-$e;if(ot.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ht),tt.translateZ(de),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Gt[10]===-1)tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let I=ne+de,w=ce+de,W=se-Ht,it=kt+(xt-Ht),J=ie*ce/w*I,nt=N*ce/w*I;tt.projectionMatrix.makePerspective(W,it,J,nt,I,w),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function at(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let ot=tt.near,bt=tt.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),M.near=R.near=E.near=ot,M.far=R.far=E.far=bt,(b!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,U=M.far);let xt=tt.parent,Gt=M.cameras;at(M,xt);for(let Bt=0;Bt<Gt.length;Bt++)at(Gt[Bt],xt);Gt.length===2?G(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),ft(tt,M,xt)};function ft(tt,ot,bt){bt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Is*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let j=null;function vt(tt,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let xt=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let Bt=0;Bt<bt.length;Bt++){let ne=bt[Bt],ce=null;if(p!==null)ce=p.getViewport(ne);else{let N=u.getViewSubImage(f,ne);ce=N.viewport,Bt===0&&(t.setRenderTargetTextures(_,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(_))}let ie=L[Bt];ie===void 0&&(ie=new De,ie.layers.enable(Bt),ie.viewport=new oe,L[Bt]=ie),ie.matrix.fromArray(ne.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ne.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ce.x,ce.y,ce.width,ce.height),Bt===0&&(M.matrix.copy(ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(ie)}let Gt=i.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let Bt=u.getDepthInformation(bt[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(t,Bt,i.renderState)}}for(let bt=0;bt<x.length;bt++){let xt=y[bt],Gt=x[bt];xt!==null&&Gt!==void 0&&Gt.update(xt,ot,c||o)}j&&j(tt,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Yt=new xf;Yt.setAnimationLoop(vt),this.setAnimationLoop=function(tt){j=tt},this.dispose=function(){}}},Gi=new an,Gx=new Ft;function Wx(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,gf(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,x,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ze&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ze&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,Gi.copy(y),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(Gi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(g(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(_,A);let S=t.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let x=u();_.__bindingPointIndex=x;let y=s.createBuffer(),A=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],y=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let L=0,M=R.length;L<M;L++){let b=R[L];if(p(b,S,L,A)===!0){let U=b.__offset,C=Array.isArray(b.value)?b.value:[b.value],P=0;for(let Y=0;Y<C.length;Y++){let z=C[Y],$=v(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,U+P,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,P),P+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,x,y,A){let S=_.value,E=x+"_"+y;if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:A[E]=S.clone(),!0;{let R=A[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(_){let x=_.uniforms,y=0,A=16;for(let E=0,R=x.length;E<R;E++){let L=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,b=L.length;M<b;M++){let U=L[M],C=Array.isArray(U.value)?U.value:[U.value];for(let P=0,Y=C.length;P<Y;P++){let z=C[P],$=v(z),G=y%A,at=G%$.boundary,ft=G+at;y+=at,ft!==0&&A-ft<$.storage&&(y+=A-ft),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=$.storage}}}let S=y%A;return S>0&&(y+=A-S),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Co=class{constructor(t={}){let{canvas:e=jd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,d=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=bi,this.toneMappingExposure=1;let x=this,y=!1,A=0,S=0,E=null,R=-1,L=null,M=new oe,b=new oe,U=null,C=new Lt(0),P=0,Y=e.width,z=e.height,$=1,G=null,at=null,ft=new oe(0,0,Y,z),j=new oe(0,0,Y,z),vt=!1,Yt=new pr,tt=!1,ot=!1,bt=new Ft,xt=new Ft,Gt=new O,Bt=new oe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ie(){return E===null?$:1}let N=n;function $e(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){let F="webgl2";if(N=$e(F,T),N===null)throw $e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Jt,se,kt,de,Ht,I,w,W,it,J,nt,wt,pt,_t,Dt,k,V,Z,H,et,lt,yt,At,D;function rt(){Jt=new ag(N),Jt.init(),yt=new Bx(N,Jt),se=new eg(N,Jt,t,yt),kt=new kx(N),se.reverseDepthBuffer&&kt.buffers.depth.setReversed(!0),de=new hg(N),Ht=new Sx,I=new Fx(N,Jt,kt,Ht,se,yt,de),w=new ig(x),W=new og(x),it=new xp(N),At=new Q0(N,it),J=new lg(N,it,de,At),nt=new fg(N,J,it,de),H=new ug(N,se,I),k=new ng(Ht),wt=new bx(x,w,W,Jt,se,At,k),pt=new Wx(x,Ht),_t=new Ax,Dt=new Px(Jt),Z=new $0(x,w,W,kt,nt,f,l),V=new Nx(x,nt,se),D=new Xx(N,de,se,kt),et=new tg(N,Jt,de),lt=new cg(N,Jt,de),de.programs=wt.programs,x.capabilities=se,x.extensions=Jt,x.properties=Ht,x.renderLists=_t,x.shadowMap=V,x.state=kt,x.info=de}rt();let K=new sc(x,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(Y,z,!1))},this.getSize=function(T){return T.set(Y,z)},this.setSize=function(T,F,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,z=F,e.width=Math.floor(T*$),e.height=Math.floor(F*$),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Y*$,z*$).floor()},this.setDrawingBufferSize=function(T,F,q){Y=T,z=F,$=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,F,q,X){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,F,q,X),kt.viewport(M.copy(ft).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(j)},this.setScissor=function(T,F,q,X){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,F,q,X),kt.scissor(b.copy(j).multiplyScalar($).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){kt.setScissorTest(vt=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor.apply(Z,arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha.apply(Z,arguments)},this.clear=function(T=!0,F=!0,q=!0){let X=0;if(T){let B=!1;if(E!==null){let ct=E.texture.format;B=ct===Cc||ct===Rc||ct===Tc}if(B){let ct=E.texture.type,gt=ct===ei||ct===ji||ct===hr||ct===Es||ct===wc||ct===Ac,St=Z.getClearColor(),Et=Z.getClearAlpha(),Nt=St.r,Ot=St.g,Tt=St.b;gt?(p[0]=Nt,p[1]=Ot,p[2]=Tt,p[3]=Et,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=Nt,g[1]=Ot,g[2]=Tt,g[3]=Et,N.clearBufferiv(N.COLOR,0,g))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT,N.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),q&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),_t.dispose(),Dt.dispose(),Ht.dispose(),w.dispose(),W.dispose(),nt.dispose(),At.dispose(),D.dispose(),wt.dispose(),K.dispose(),K.removeEventListener("sessionstart",xn),K.removeEventListener("sessionend",Qe),pe.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=de.autoReset,F=V.enabled,q=V.autoUpdate,X=V.needsUpdate,B=V.type;rt(),de.autoReset=T,V.enabled=F,V.autoUpdate=q,V.needsUpdate=X,V.type=B}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){let F=T.target;F.removeEventListener("dispose",Rt),$t(F)}function $t(T){re(T),Ht.remove(T)}function re(T){let F=Ht.get(T).programs;F!==void 0&&(F.forEach(function(q){wt.releaseProgram(q)}),T.isShaderMaterial&&wt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,X,B,ct){F===null&&(F=ne);let gt=B.isMesh&&B.matrixWorld.determinant()<0,St=_n(T,F,q,X,B);kt.setMaterial(X,gt);let Et=q.index,Nt=1;if(X.wireframe===!0){if(Et=J.getWireframeAttribute(q),Et===void 0)return;Nt=2}let Ot=q.drawRange,Tt=q.attributes.position,ae=Ot.start*Nt,me=(Ot.start+Ot.count)*Nt;ct!==null&&(ae=Math.max(ae,ct.start*Nt),me=Math.min(me,(ct.start+ct.count)*Nt)),Et!==null?(ae=Math.max(ae,0),me=Math.min(me,Et.count)):Tt!=null&&(ae=Math.max(ae,0),me=Math.min(me,Tt.count));let ye=me-ae;if(ye<0||ye===1/0)return;At.setup(B,X,St,q,Et);let Fe,te=et;if(Et!==null&&(Fe=it.get(Et),te=lt,te.setIndex(Fe)),B.isMesh)X.wireframe===!0?(kt.setLineWidth(X.wireframeLinewidth*ie()),te.setMode(N.LINES)):te.setMode(N.TRIANGLES);else if(B.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),kt.setLineWidth(Ct*ie()),B.isLineSegments?te.setMode(N.LINES):B.isLineLoop?te.setMode(N.LINE_LOOP):te.setMode(N.LINE_STRIP)}else B.isPoints?te.setMode(N.POINTS):B.isSprite&&te.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ct=B._multiDrawStarts,Ce=B._multiDrawCounts,ue=B._multiDrawCount,In=Et?it.get(Et).bytesPerElement:1,es=Ht.get(X).currentProgram.getUniforms();for(let hn=0;hn<ue;hn++)es.setValue(N,"_gl_DrawID",hn),te.render(Ct[hn]/In,Ce[hn])}else if(B.isInstancedMesh)te.renderInstances(ae,ye,B.count);else if(q.isInstancedBufferGeometry){let Ct=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,Ct);te.renderInstances(ae,ye,Ce)}else te.render(ae,ye)};function Vt(T,F,q){T.transparent===!0&&T.side===dn&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,Qt(T,F,q),T.side=Hn,T.needsUpdate=!0,Qt(T,F,q),T.side=dn):Qt(T,F,q)}this.compile=function(T,F,q=null){q===null&&(q=T),m=Dt.get(q),m.init(F),_.push(m),q.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==q&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let X=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let gt=0;gt<ct.length;gt++){let St=ct[gt];Vt(St,q,B),X.add(St)}else Vt(ct,q,B),X.add(ct)}),_.pop(),m=null,X},this.compileAsync=function(T,F,q=null){let X=this.compile(T,F,q);return new Promise(B=>{function ct(){if(X.forEach(function(gt){Ht.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){B(T);return}setTimeout(ct,10)}Jt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Xt=null;function Te(T){Xt&&Xt(T)}function xn(){pe.stop()}function Qe(){pe.start()}let pe=new xf;pe.setAnimationLoop(Te),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(T){Xt=T,K.setAnimationLoop(T),T===null?pe.stop():pe.start()},K.addEventListener("sessionstart",xn),K.addEventListener("sessionend",Qe),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,E),m=Dt.get(T,_.length),m.init(F),_.push(m),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Yt.setFromProjectionMatrix(xt),ot=this.localClippingEnabled,tt=k.init(this.clippingPlanes,ot),v=_t.get(T,d.length),v.init(),d.push(v),K.enabled===!0&&K.isPresenting===!0){let ct=x.xr.getDepthSensingMesh();ct!==null&&Pt(ct,F,-1/0,x.sortObjects)}Pt(T,F,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(G,at),ce=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ce&&Z.addToRenderList(v,T),this.info.render.frame++,tt===!0&&k.beginShadows();let q=m.state.shadowsArray;V.render(q,T,F),tt===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=v.opaque,B=v.transmissive;if(m.setupLights(),F.isArrayCamera){let ct=F.cameras;if(B.length>0)for(let gt=0,St=ct.length;gt<St;gt++){let Et=ct[gt];Mt(X,B,T,Et)}ce&&Z.render(T);for(let gt=0,St=ct.length;gt<St;gt++){let Et=ct[gt];Cn(v,T,Et,Et.viewport)}}else B.length>0&&Mt(X,B,T,F),ce&&Z.render(T),Cn(v,T,F);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(x,T,F),At.resetDefaultState(),R=-1,L=null,_.pop(),_.length>0?(m=_[_.length-1],tt===!0&&k.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Pt(T,F,q,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Yt.intersectsSprite(T)){X&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let gt=nt.update(T),St=T.material;St.visible&&v.push(T,gt,St,q,Bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Yt.intersectsObject(T))){let gt=nt.update(T),St=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Bt.copy(gt.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(St)){let Et=gt.groups;for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++){let Tt=Et[Nt],ae=St[Tt.materialIndex];ae&&ae.visible&&v.push(T,gt,ae,q,Bt.z,Tt)}}else St.visible&&v.push(T,gt,St,q,Bt.z,null)}}let ct=T.children;for(let gt=0,St=ct.length;gt<St;gt++)Pt(ct[gt],F,q,X)}function Cn(T,F,q,X){let B=T.opaque,ct=T.transmissive,gt=T.transparent;m.setupLightsView(q),tt===!0&&k.setGlobalState(x.clippingPlanes,q),X&&kt.viewport(M.copy(X)),B.length>0&&qt(B,F,q),ct.length>0&&qt(ct,F,q),gt.length>0&&qt(gt,F,q),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Mt(T,F,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ni(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Sr:ei,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ct=m.state.transmissionRenderTarget[X.id],gt=X.viewport||M;ct.setSize(gt.z,gt.w);let St=x.getRenderTarget();x.setRenderTarget(ct),x.getClearColor(C),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),ce&&Z.render(q);let Et=x.toneMapping;x.toneMapping=bi;let Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),tt===!0&&k.setGlobalState(x.clippingPlanes,X),qt(T,q,X),I.updateMultisampleRenderTarget(ct),I.updateRenderTargetMipmap(ct),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Tt=0,ae=F.length;Tt<ae;Tt++){let me=F[Tt],ye=me.object,Fe=me.geometry,te=me.material,Ct=me.group;if(te.side===dn&&ye.layers.test(X.layers)){let Ce=te.side;te.side=Ze,te.needsUpdate=!0,Re(ye,q,X,Fe,te,Ct),te.side=Ce,te.needsUpdate=!0,Ot=!0}}Ot===!0&&(I.updateMultisampleRenderTarget(ct),I.updateRenderTargetMipmap(ct))}x.setRenderTarget(St),x.setClearColor(C,P),Nt!==void 0&&(X.viewport=Nt),x.toneMapping=Et}function qt(T,F,q){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ct=T.length;B<ct;B++){let gt=T[B],St=gt.object,Et=gt.geometry,Nt=X===null?gt.material:X,Ot=gt.group;St.layers.test(q.layers)&&Re(St,F,q,Et,Nt,Ot)}}function Re(T,F,q,X,B,ct){T.onBeforeRender(x,F,q,X,B,ct),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(x,F,q,X,T,ct),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=Ze,B.needsUpdate=!0,x.renderBufferDirect(q,F,X,B,T,ct),B.side=Hn,B.needsUpdate=!0,x.renderBufferDirect(q,F,X,B,T,ct),B.side=dn):x.renderBufferDirect(q,F,X,B,T,ct),T.onAfterRender(x,F,q,X,B,ct)}function Qt(T,F,q){F.isScene!==!0&&(F=ne);let X=Ht.get(T),B=m.state.lights,ct=m.state.shadowsArray,gt=B.state.version,St=wt.getParameters(T,B.state,ct,F,q),Et=wt.getProgramCacheKey(St),Nt=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?W:w).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Rt),Nt=new Map,X.programs=Nt);let Ot=Nt.get(Et);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===gt)return on(T,St),Ot}else St.uniforms=wt.getUniforms(T),T.onBeforeCompile(St,x),Ot=wt.acquireProgram(St,Et),Nt.set(Et,Ot),X.uniforms=St.uniforms;let Tt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=k.uniform),on(T,St),X.needsLights=tn(T),X.lightsStateVersion=gt,X.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Ge(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=bs.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function on(T,F){let q=Ht.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function _n(T,F,q,X,B){F.isScene!==!0&&(F=ne),I.resetTextureUnits();let ct=F.fog,gt=X.isMeshStandardMaterial?F.environment:null,St=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Oe,Et=(X.isMeshStandardMaterial?W:w).get(X.envMap||gt),Nt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ot=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,me=!!q.morphAttributes.color,ye=bi;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ye=x.toneMapping);let Fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,te=Fe!==void 0?Fe.length:0,Ct=Ht.get(X),Ce=m.state.lights;if(tt===!0&&(ot===!0||T!==L)){let yn=T===L&&X.id===R;k.setState(X,T,yn)}let ue=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ce.state.version||Ct.outputColorSpace!==St||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==Et||X.fog===!0&&Ct.fog!==ct||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==k.numPlanes||Ct.numIntersection!==k.numIntersection)||Ct.vertexAlphas!==Nt||Ct.vertexTangents!==Ot||Ct.morphTargets!==Tt||Ct.morphNormals!==ae||Ct.morphColors!==me||Ct.toneMapping!==ye||Ct.morphTargetsCount!==te)&&(ue=!0):(ue=!0,Ct.__version=X.version);let In=Ct.currentProgram;ue===!0&&(In=Qt(X,F,B));let es=!1,hn=!1,Ma=!1,Ie=In.getUniforms(),fi=Ct.uniforms;if(kt.useProgram(In.program)&&(es=!0,hn=!0,Ma=!0),X.id!==R&&(R=X.id,hn=!0),es||L!==T){se.reverseDepthBuffer?(bt.copy(T.projectionMatrix),Zd(bt),Jd(bt),Ie.setValue(N,"projectionMatrix",bt)):Ie.setValue(N,"projectionMatrix",T.projectionMatrix),Ie.setValue(N,"viewMatrix",T.matrixWorldInverse);let yn=Ie.map.cameraPosition;yn!==void 0&&yn.setValue(N,Gt.setFromMatrixPosition(T.matrixWorld)),se.logarithmicDepthBuffer&&Ie.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ie.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,hn=!0,Ma=!0)}if(B.isSkinnedMesh){Ie.setOptional(N,B,"bindMatrix"),Ie.setOptional(N,B,"bindMatrixInverse");let yn=B.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ie.setValue(N,"boneTexture",yn.boneTexture,I))}B.isBatchedMesh&&(Ie.setOptional(N,B,"batchingTexture"),Ie.setValue(N,"batchingTexture",B._matricesTexture,I),Ie.setOptional(N,B,"batchingIdTexture"),Ie.setValue(N,"batchingIdTexture",B._indirectTexture,I),Ie.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&Ie.setValue(N,"batchingColorTexture",B._colorsTexture,I));let ba=q.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&H.update(B,q,In),(hn||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,Ie.setValue(N,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fi.envMap.value=Et,fi.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(fi.envMapIntensity.value=F.environmentIntensity),hn&&(Ie.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&Bn(fi,Ma),ct&&X.fog===!0&&pt.refreshFogUniforms(fi,ct),pt.refreshMaterialUniforms(fi,X,$,z,m.state.transmissionRenderTarget[T.id]),bs.upload(N,Ge(Ct),fi,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(bs.upload(N,Ge(Ct),fi,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ie.setValue(N,"center",B.center),Ie.setValue(N,"modelViewMatrix",B.modelViewMatrix),Ie.setValue(N,"normalMatrix",B.normalMatrix),Ie.setValue(N,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let yn=X.uniformsGroups;for(let Sa=0,Ff=yn.length;Sa<Ff;Sa++){let yh=yn[Sa];D.update(yh,In),D.bind(yh,In)}}return In}function Bn(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function tn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,F,q){Ht.get(T.texture).__webglTexture=F,Ht.get(T.depthTexture).__webglTexture=q;let X=Ht.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let q=Ht.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){E=T,A=F,S=q;let X=!0,B=null,ct=!1,gt=!1;if(T){let Et=Ht.get(T);if(Et.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Et.__hasExternalTextures)I.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Tt=T.depthTexture;if(Et.__boundDepthTexture!==Tt){if(Tt!==null&&Ht.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(gt=!0);let Ot=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?B=Ot[F][q]:B=Ot[F],ct=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?B=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[q]:B=Ot,M.copy(T.viewport),b.copy(T.scissor),U=T.scissorTest}else M.copy(ft).multiplyScalar($).floor(),b.copy(j).multiplyScalar($).floor(),U=vt;if(kt.bindFramebuffer(N.FRAMEBUFFER,B)&&X&&kt.drawBuffers(T,B),kt.viewport(M),kt.scissor(b),kt.setScissorTest(U),ct){let Et=Ht.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,q)}else if(gt){let Et=Ht.get(T.texture),Nt=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.__webglTexture,q||0,Nt)}R=-1},this.readRenderTargetPixels=function(T,F,q,X,B,ct,gt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){kt.bindFramebuffer(N.FRAMEBUFFER,St);try{let Et=T.texture,Nt=Et.format,Ot=Et.type;if(!se.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&q>=0&&q<=T.height-B&&N.readPixels(F,q,X,B,yt.convert(Nt),yt.convert(Ot),ct)}finally{let Et=E!==null?Ht.get(E).__webglFramebuffer:null;kt.bindFramebuffer(N.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,X,B,ct,gt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){let Et=T.texture,Nt=Et.format,Ot=Et.type;if(!se.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&q>=0&&q<=T.height-B){kt.bindFramebuffer(N.FRAMEBUFFER,St);let Tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),N.readPixels(F,q,X,B,yt.convert(Nt),yt.convert(Ot),0);let ae=E!==null?Ht.get(E).__webglFramebuffer:null;kt.bindFramebuffer(N.FRAMEBUFFER,ae);let me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kd(N,me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(Tt),N.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,q=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-q),B=Math.floor(T.image.width*X),ct=Math.floor(T.image.height*X),gt=F!==null?F.x:0,St=F!==null?F.y:0;I.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,gt,St,B,ct),kt.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,X=null,B=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],B=arguments[3]||0,q=null);let ct,gt,St,Et,Nt,Ot;q!==null?(ct=q.max.x-q.min.x,gt=q.max.y-q.min.y,St=q.min.x,Et=q.min.y):(ct=T.image.width,gt=T.image.height,St=0,Et=0),X!==null?(Nt=X.x,Ot=X.y):(Nt=0,Ot=0);let Tt=yt.convert(F.format),ae=yt.convert(F.type);I.setTexture2D(F,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let me=N.getParameter(N.UNPACK_ROW_LENGTH),ye=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Fe=N.getParameter(N.UNPACK_SKIP_PIXELS),te=N.getParameter(N.UNPACK_SKIP_ROWS),Ct=N.getParameter(N.UNPACK_SKIP_IMAGES),Ce=T.isCompressedTexture?T.mipmaps[B]:T.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Ce.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ce.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,St),N.pixelStorei(N.UNPACK_SKIP_ROWS,Et),T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,Nt,Ot,ct,gt,Tt,ae,Ce.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,Nt,Ot,Ce.width,Ce.height,Tt,Ce.data):N.texSubImage2D(N.TEXTURE_2D,B,Nt,Ot,ct,gt,Tt,ae,Ce),N.pixelStorei(N.UNPACK_ROW_LENGTH,me),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ct),B===0&&F.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,q=null,X=null,B=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],B=arguments[4]||0);let ct,gt,St,Et,Nt,Ot,Tt,ae,me,ye=T.isCompressedTexture?T.mipmaps[B]:T.image;q!==null?(ct=q.max.x-q.min.x,gt=q.max.y-q.min.y,St=q.max.z-q.min.z,Et=q.min.x,Nt=q.min.y,Ot=q.min.z):(ct=ye.width,gt=ye.height,St=ye.depth,Et=0,Nt=0,Ot=0),X!==null?(Tt=X.x,ae=X.y,me=X.z):(Tt=0,ae=0,me=0);let Fe=yt.convert(F.format),te=yt.convert(F.type),Ct;if(F.isData3DTexture)I.setTexture3D(F,0),Ct=N.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)I.setTexture2DArray(F,0),Ct=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Ce=N.getParameter(N.UNPACK_ROW_LENGTH),ue=N.getParameter(N.UNPACK_IMAGE_HEIGHT),In=N.getParameter(N.UNPACK_SKIP_PIXELS),es=N.getParameter(N.UNPACK_SKIP_ROWS),hn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Et),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ot),T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ct,B,Tt,ae,me,ct,gt,St,Fe,te,ye.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,B,Tt,ae,me,ct,gt,St,Fe,ye.data):N.texSubImage3D(Ct,B,Tt,ae,me,ct,gt,St,Fe,te,ye),N.pixelStorei(N.UNPACK_ROW_LENGTH,Ce),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue),N.pixelStorei(N.UNPACK_SKIP_PIXELS,In),N.pixelStorei(N.UNPACK_SKIP_ROWS,es),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hn),B===0&&F.generateMipmaps&&N.generateMipmap(Ct),kt.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),kt.unbindTexture()},this.resetState=function(){A=0,S=0,E=null,kt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ic?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===Ko?"display-p3":"srgb"}};var Io=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new O,xr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Wt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Iu=new O,Pu=new oe,Lu=new oe,qx=new O,Du=new Ft,so=new O,tl=new pn,Nu=new Ft,el=new Ki,Po=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,so),this.boundingSphere.expandByPoint(so)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(i),t.ray.intersectsSphere(tl)!==!1&&(Nu.copy(i).invert(),el.copy(t.ray).applyMatrix4(Nu),!(this.boundingBox!==null&&el.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,el)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Pu.fromBufferAttribute(i.attributes.skinIndex,t),Lu.fromBufferAttribute(i.attributes.skinWeight,t),Iu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Lu.getComponent(r);if(o!==0){let a=Pu.getComponent(r);Du.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qx.copy(Iu).applyMatrix4(Du),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},_r=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},Us=class extends Be{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ke,h=Ke,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uu=new Ft,Yx=new Ft,Lo=class s{constructor(t=[],e=[]){this.uuid=kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Yx;Uu.multiplyMatrices(a,e[r]),Uu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Us(e,t,t,bn,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Zi=class extends Wt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Ft,ku=new Ft,ro=[],Ou=new Sn,jx=new Ft,tr=new fe,er=new pn,ii=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Ou.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),er.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),ku.multiplyMatrices(n,gs),tr.matrixWorld=ku,tr.raycast(t,ro);for(let o=0,a=ro.length;o<a;o++){let l=ro[o];l.instanceId=r,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(i*this.count),i,this.count,Ec,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var yr=class extends mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Do=new O,No=new O,Fu=new Ft,nr=new Ki,oo=new pn,nl=new O,Bu=new O,ks=class extends we{constructor(t=new _e,e=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Do.fromBufferAttribute(e,i-1),No.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Do.distanceTo(No);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Fu.copy(i).invert(),nr.copy(t.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let d=h.getX(v),_=h.getX(v+1),x=ao(this,t,nr,l,d,_);x&&e.push(x)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=ao(this,t,nr,l,v,m);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let d=ao(this,t,nr,l,v,v+1);d&&e.push(d)}if(this.isLineLoop){let v=ao(this,t,nr,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ao(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Do.fromBufferAttribute(o,i),No.fromBufferAttribute(o,r),e.distanceSqToSegment(Do,No,nl,Bu)>n)return;nl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(nl);if(!(l<t.near||l>t.far))return{distance:l,point:Bu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var zu=new O,Hu=new O,Os=class extends ks{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)zu.fromBufferAttribute(e,i),Hu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zu.distanceTo(Hu);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uo=class extends ks{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},vr=class extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new Ft,rc=new Ki,lo=new pn,co=new O,Fs=class extends we{constructor(t=new _e,e=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Vu.copy(i).invert(),rc.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let m=c.getX(g);co.fromBufferAttribute(u,m),Gu(co,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,v=p;g<v;g++)co.fromBufferAttribute(u,g),Gu(co,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gu(s,t,e,n,i,r,o){let a=rc.distanceSqToPoint(s);if(a<e){let l=new O;rc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var oc=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new O,y=new O,A=new O;for(let S=0;S<e.length;S+=3)p(e[S+0],x),p(e[S+1],y),p(e[S+2],A),l(x,y,A,_)}function l(_,x,y,A){let S=A+1,E=[];for(let R=0;R<=S;R++){E[R]=[];let L=_.clone().lerp(y,R/S),M=x.clone().lerp(y,R/S),b=S-R;for(let U=0;U<=b;U++)U===0&&R===S?E[R][U]=L:E[R][U]=L.clone().lerp(M,U/b)}for(let R=0;R<S;R++)for(let L=0;L<2*(S-R)-1;L++){let M=Math.floor(L/2);L%2===0?(f(E[R][M+1]),f(E[R+1][M]),f(E[R][M])):(f(E[R][M+1]),f(E[R+1][M+1]),f(E[R+1][M]))}}function c(_){let x=new O;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let _=new O;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=m(_)/2/Math.PI+.5,A=d(_)/Math.PI+.5;o.push(y,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],y=o[_+2],A=o[_+4],S=Math.max(x,y,A),E=Math.min(x,y,A);S>.9&&E<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,x){let y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){let _=new O,x=new O,y=new O,A=new O,S=new Kt,E=new Kt,R=new Kt;for(let L=0,M=0;L<r.length;L+=9,M+=6){_.set(r[L+0],r[L+1],r[L+2]),x.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),S.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),A.copy(_).add(x).add(y).divideScalar(3);let b=m(A);v(S,M+0,_,b),v(E,M+2,x,b),v(R,M+4,y,b)}}function v(_,x,y,A){A<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Oo=class s extends oc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Fo=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],x=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let S=A/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-x),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let x=h[d][_+1],y=h[d][_],A=h[d+1][_],S=h[d+1][_+1];(d!==0||o>0)&&p.push(x,y,S),(d!==n-1||l<Math.PI)&&p.push(y,A,S)}this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gn=class extends On{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ho(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Kx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Wu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function bf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case zh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,l=2*n-e;break;case zh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+_*o[c+A]+x*o[l+A]+y*o[u+A];return r}},lc=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},cc=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rs:e=this.InterpolantFactoryMethodDiscrete;break;case Cs:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Kx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Cs;var Ai=class extends An{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Rs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends An{};Bo.prototype.ValueTypeName="color";var si=class extends An{};si.prototype.ValueTypeName="number";var hc=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ri=class extends An{InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends An{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Rs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends An{};oi.prototype.ValueTypeName="vector";var zo=class{constructor(t="",e=-1,n=[],i=Md){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push($x(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(An.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zx(l);l=Wu(l,1,h),c=Wu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new si(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,v){if(p.length!==0){let m=[],d=[];bf(p,m,d,g),m.length!==0&&v.push(new u(f,m,d))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)p[f[g].morphTargets[v]]=-1;for(let v in p){let m=[],d=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];m.push(x.time),d.push(x.morphTarget===v?1:0)}i.push(new si(".morphTargetInfluence["+v+"]",m,d))}l=p.length*o}else{let p=".bones["+e[u].name+"]";n(oi,p+".position",f,"pos",i),n(ri,p+".quaternion",f,"rot",i),n(oi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Jx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return si;case"vector":case"vector2":case"vector3":case"vector4":return oi;case"color":return Bo;case"quaternion":return ri;case"bool":case"boolean":return Ai;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function $x(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Jx(s.type);if(s.times===void 0){let e=[],n=[];bf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var vi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},uc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Qx=new uc,ai=class{constructor(t){this.manager=t!==void 0?t:Qx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn={},fc=class extends Error{constructor(t,e){super(t),this.response=e}},Mr=class extends ai{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=vi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Kn[t]!==void 0){Kn[t].push({onLoad:e,onProgress:n,onError:i});return}Kn[t]=[],Kn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Kn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,v=0,m=new ReadableStream({start(d){_();function _(){u.read().then(({done:x,value:y})=>{if(x)d.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let S=0,E=h.length;S<E;S++){let R=h[S];R.onProgress&&R.onProgress(A)}d.enqueue(y),_()}},x=>{d.error(x)})}}});return new Response(m)}else throw new fc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{vi.add(t,c);let h=Kn[t];delete Kn[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Kn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Kn[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var dc=class extends ai{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ur("img");function l(){h(),vi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ho=class extends ai{constructor(t){super(t)}load(t,e,n,i){let r=new Be,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Bs=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vo=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},il=new Ft,Xu=new O,qu=new O,br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pc=class extends br{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Go=class extends Bs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Yu=new Ft,ir=new O,sl=new O,mc=class extends br{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),sl.copy(n.position),sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sl),n.updateMatrixWorld(),i.makeTranslation(-ir.x,-ir.y,-ir.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}},Wo=class extends Bs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gc=class extends br{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ti=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Xo=class extends ai{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),vi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});vi.add(t,l),r.manager.itemStart(t)}};var Dc="\\[\\]\\.:\\/",t_=new RegExp("["+Dc+"]","g"),Nc="[^"+Dc+"]",e_="[^"+Dc.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",Nc),i_=/(WCOD+)?/.source.replace("WCOD",e_),s_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),o_=new RegExp("^"+n_+i_+s_+r_+"$"),a_=["material","materials","bones","map"],xc=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(t){let e=o_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);a_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=xc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var ju=new Ft,qo=class{constructor(t,e,n=0,i=1/0){this.ray=new Ki(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(Ku),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)_c(t[i],this,n,e);return n.sort(Ku),n}};function Ku(s,t){return s.distance-t.distance}function _c(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_c(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);var st={title:"Village Excavator",tagline:"One used digger. A whole valley to dig.",loading:"Starting the engine",failed:"The 3D view could not start. Please refresh the page.",won:"${n}",m3:"{n} m³",cm:"{n} cm",par:"Under {t}",step:"{i}/{n}",job:"Job {n}",daily:"Today’s job",ranks:["Trainee","New operator","Local operator","Trusted operator","Master operator"],menu:{start:"Start the engine",go:"Continue",next:"Next job",daily:"Today’s job",jobs:"Jobs",shop:"Shop",book:"Finds",set:"Settings",close:"Close",back:"Back"},act:{dig:"Dig",dump:"Dump",hook:"Hook",set:"Set down",break:"Break",grab:"Grab",wait:"…"},chip:{soft:"Gentle",travel:"Drive",view:"View",tool:"Bucket",pause:"Pause"},tools:{bucket:"Basic bucket",big:"Big bucket",flat:"Flat bucket",breaker:"Breaker",grab:"Grapple"},left:"To dig",leftUp:"To fill",ok:"Just right",over:"Too deep",water:"Water level",gemGot:"New find",keys:"Aim with the mouse, click to dig · WASD drive · Shift gentle · C view · Esc pause",who:"Grandpa",tip:{move:"Push the left stick to move the bucket over the pink area",moveM:"Move the mouse to put the bucket over the pink area",dig:"Press here to scoop",digM:"Click to scoop",side:"Swing out past the pink line",dump:"Press again to dump",obj:"Move over the item with the arrow and press",slot:"Set it on the chalk mark"},say:{pipe:"That’s the pipe! Easy now, use Gentle.",relic:"Careful, you touched it. Scrape gently.",slot:"That spot is taken.",noRock:"Too hard here. Try next to it.",sink:"The soil slid all the way here.",full:"This truck is full. Off you go!",flood:"The water is over the road!",resume:"Right where you left off."},jobs:{ditch:{n:"Backyard Ditch",where:"The persimmon house",steps:["Dig the ditch along the pink line","Watch the water drain"],says:["Water keeps pooling around my jars. Dig me a way to the stream, will you?","Look at that, there it goes!"],done:"The yard is dry. Grandpa took his boots off."},truck:{n:"Load the Trucks",where:"The persimmon house",steps:["Scoop soil into the truck bed"],says:["That pile came down in the last rains. Two trucks should do it."],done:"Two trucks left, full to the top."},jars:{n:"Bury the Jars",where:"The persimmon house",steps:["Dig a hole for the jars","Lift the jars in one by one","Fill the gaps with soil"],says:["Three kimchi jars. With a shovel this took me all day.","They’re on a wire, so lower them slowly.","Only up to the neck. I still need the lids."],done:"Three jars sit side by side in the ground."},pond:{n:"Garden Pond",where:"The persimmon house",steps:["Dig the pond, deeper in the middle","Fill it with water"],says:["My granddaughter is bringing ducks. Keep the edge shallow.","Here comes the water. And look who’s here!"],done:"The ducks moved in before the pond was full."},pipe:{n:"The Leaking Pipe",where:"The building site",steps:["Dig the wet ground to find the pipe","Fit the new piece of pipe","Cover it up again"],says:["You get the 6-ton now. Go gently near the pipe!","The water’s off. Hook the new piece.","Now cover it, like nothing happened."],done:"The whole street has water again."},road:{n:"The Sinking Road",where:"The building site",steps:["Break the asphalt with the breaker","Dig down where it sank","Lift the find to the roadside"],says:["This road keeps sinking. Must be hollow under there.","Huh? I see something red.","It’s a mailbox! Lift it out carefully."],done:"A fifty-year-old mailbox came out from under the road."},tree:{n:"Moving the Cherry Tree",where:"The building site",steps:["Dig a hole for the roots","Lift the cherry tree into place","Cover the roots with soil"],says:["They were going to cut this tree down for the road. Let’s move it.","It swings, so turn slowly.","Pack it well and it’ll bloom again."],done:"Petals fell from the tree in its new home."},rocks:{n:"Stone Wall",where:"The mountain pass",steps:["Dig a long bed for the stones","Line up the boulders with the grapple"],says:["Every rain brings soil down the hill. Let’s build a wall.","That’s a grapple. Grab a boulder, set it down."],done:"Five boulders are holding back the hill."},slide:{n:"Landslide Road",where:"The mountain pass",steps:["Clear the soil off the road","Let the bus through"],says:["The last bus is stuck behind this. Take the 21-ton!","Here it comes. Make way!"],done:"The bus honked twice as it went by."},flood:{n:"Turn the Flood",where:"The mountain pass",steps:["Dig a channel before the road floods","The water takes the new way"],says:["The stream is rising! Turn it before it crosses the road.","That’s it, it’s going down the gully!"],done:"The flood turned away from the village."},tomb:{n:"The Old Mound",where:"The burial hill",steps:["Peel off the topsoil in thin layers","Scrape the dark patches to find relics"],says:["This is a proper dig. One hand deep at a time.","Gentle from here on. Watch for darker soil."],done:"Something shone for the first time in 1,500 years."},dam:{n:"Water for the Fields",where:"The home reservoir",steps:["Fill the broken bank with soil","Dig a channel to the rice fields","Set the gate at the channel","Let the water go"],says:["This is the reservoir from the letter. Bank first.","Now a channel to the fields.","Hook the gate and stand it at the top.","Open it!"],done:"After fifty years, the water reached the fields."},daily_ditch:{n:"Today’s Ditch",where:"Today’s call",steps:["Dig along the pink line"],says:["Just one ditch today, please."],done:"One ditch, quickly done."},daily_pond:{n:"Today’s Pond",where:"Today’s call",steps:["Dig the shape of the pond"],says:["A small pond, if you don’t mind."],done:"A nice round bed for a pond."},daily_truck:{n:"Today’s Load",where:"Today’s call",steps:["Scoop soil into the truck"],says:["Could you load this soil for me?"],done:"The yard has room again."},daily_hole:{n:"Today’s Hole",where:"Today’s call",steps:["Dig the square hole"],says:["One neat hole, please."],done:"You could check it with a ruler."}},ups:{big:["Big bucket","Holds a third more soil"],hyd:["New hydraulic pump","A faster arm, and a beacon on the roof"],lamp:["Work lights","Light up the ground by the bucket, even in deep holes"],paint:["Paint job","Pick a color for your digger"],track:["New tracks","Drive almost half as fast again"],detect:["Metal detector","Beeps faster near buried things. Right above one, the ground sparkles"],sensor:["Depth sensor","Stops by itself at the right depth"],hyd2:["Twin pump","The fastest arm, and a flag on the back"]},shop:{t:"Shop",have:"Money",buy:"Buy",got:"Fitted",lock:"Opens after {n} jobs",color:"Color",colors:["Factory yellow","Rose red","Sea teal","Milk white"],bucket:"Bucket"},gems:{coin:["Old coin","It was at the end of the ditch."],marble:["Glass marble","Mixed in with the soil pile."],spoon:["Brass spoon","Lying under the jars."],shoe:["One rubber shoe","Where did the other one go?"],bottle:["Green bottle","Asleep beside the water pipe."],mailbox:["Red mailbox","It kept a letter safe under the road."],acorn:["Iron acorn","No squirrel buried this one."],fossil:["Shell fossil","Proof that this hill was once a sea."],whistle:["Conductor’s whistle","From the days when buses had conductors."],bowl:["Celadon bowl","You met it while turning the flood."],pot:["Comb-pattern pot","Its lines were drawn with a comb."],jade:["Curved jade","It once hung on a necklace."],mirror:["Bronze mirror","A ring of dots runs around the back."],bell:["Bronze bell","It still rings."],crown:["Gold crown","It shone as soon as the soil came off."],capsule:["Promise capsule","The very one from the letter."]},book:{t:"Finds",none:"Not found yet",hint:{0:"Somewhere at the persimmon house",1:"Somewhere on the building site",2:"Somewhere on the mountain pass",3:"Somewhere on the burial hill",4:"Somewhere by the reservoir"}},jobsT:"Jobs",locked:"Not open yet",tons:"{n} t",dailyDone:"Done for today. You can still practice.",set:{t:"Settings",lever:"Controls",easy:"Easy",pro:"Real levers",easyD:"Move the bucket with your left thumb. One button digs and dumps.",proD:"Left is swing and boom, right is arm and bucket, all four at once like a real excavator. Hooking and breaking switch to Easy, and so does a mouse.",sound:"Sound",on:"On",off:"Off",reset:"Start over",sure:"Erase everything? Press again",keys:"Keyboard"},pro:{l:"Swing · Boom",r:"Bucket · Arm"},paused:{t:"Paused",go:"Keep digging",again:"Restart this job",home:"Main menu"},report:{t:"Job report",s1:"Job done",s2:"Tidy work",s2n:"A star for not spilling or digging too deep",s3:"On time",time:"Time",vol:"Soil dug",pay:"Pay",next:"Next job",end:"See the story",again:"Again",shop:"Shop",home:"Menu"},fail:{t:"The road flooded",d:"Start at the lowest end and dig back in one line. The water drains sooner.",again:"Try again",home:"Main menu"},letter:{t:"The letter in the mailbox",d:"Autumn 1974",b:["Dear Yeongsik,","They say our village will become a reservoir. Before the water came, I buried our treasure by the rice field below the bank. You wrote that you’d drive an excavator one day, remember?","Let’s dig it up together when we’re grown. Promise.","Sunja"],go:"Give it to Grandpa",after:"“…I’m Yeongsik. It took this letter fifty years to reach me.”"},ending:{t:"The promise capsule",b:["Inside the capsule by the rice field were two drawings.","One was Sunja, grown up and delivering mail. The other was Yeongsik, driving a yellow excavator.","Grandpa looked at the driver’s seat for a long while.","“That digger used to be mine. It’s yours now.”"],go:"Take the keys",after:"A new job comes in every day."}};function Uc(s,t){if(t===cf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===wr||t===jo){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===wr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var $o=class extends ai{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Vc(e)}),this.register(function(e){return new Gc(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new Xc(e)}),this.register(function(e){return new qc(e)}),this.register(function(e){return new Yc(e)}),this.register(function(e){return new jc(e)}),this.register(function(e){return new Hc(e)}),this.register(function(e){return new Kc(e)}),this.register(function(e){return new Wc(e)}),this.register(function(e){return new Jc(e)}),this.register(function(e){return new Zc(e)}),this.register(function(e){return new Bc(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new nh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ti.extractUrlBase(t);o=Ti.resolveURL(c,this.path)}else o=Ti.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Mr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Tf){try{o[ee.KHR_BINARY_GLTF]=new ih(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ee.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ee.KHR_MATERIALS_UNLIT:o[u]=new zc;break;case ee.KHR_DRACO_MESH_COMPRESSION:o[u]=new sh(r,this.dracoLoader);break;case ee.KHR_TEXTURE_TRANSFORM:o[u]=new rh;break;case ee.KHR_MESH_QUANTIZATION:o[u]=new oh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function l_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var ee={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bc=class{constructor(t){this.parser=t,this.name=ee.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Lt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Oe);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wo(h),c.distance=u;break;case"spot":c=new Go(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},zc=class{constructor(){this.name=ee.KHR_MATERIALS_UNLIT}getMaterialType(){return wn}extendParams(t,e,n){let i=[];t.color=new Lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Oe),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,qe))}return Promise.all(i)}},Hc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Vc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Kt(a,a)}return Promise.all(r)}},Gc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Oe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,qe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(a[0],a[1],a[2],Oe),Promise.all(r)}},jc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Kc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(a[0],a[1],a[2],Oe),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,qe)),Promise.all(r)}},Zc=class{constructor(t){this.parser=t,this.name=ee.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jc=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$c=class{constructor(t){this.parser=t,this.name=ee.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Qc=class{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},th=class{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},eh=class{constructor(t){this.name=ee.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},nh=class{constructor(t){this.name=ee.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let v=new Ft,m=new O,d=new sn,_=new O(1,1,1),x=new ii(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,d,_));for(let y in l)if(y==="_COLOR_0"){let A=l[y];x.instanceColor=new Zi(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);we.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Tf="glTF",Ar=12,Sf={JSON:1313821514,BIN:5130562},ih=class{constructor(t){this.name=ee.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Ar),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Tf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ar,r=new DataView(t,Ar),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Sf.JSON){let c=new Uint8Array(t,Ar+o,a);this.content=n.decode(c)}else if(l===Sf.BIN){let c=Ar+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ee.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=lh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=lh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],p=Vs[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let v=p.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(p)},a,c,Oe,f)})})}},rh=class{constructor(){this.name=ee.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},oh=class{constructor(){this.name=ee.KHR_MESH_QUANTIZATION}},Qo=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,p=f*u,g=t*c,v=g-c,m=-2*p+3*f,d=p-f,_=1-m,x=d-f+u;for(let y=0;y!==a;y++){let A=o[v+y+a],S=o[v+y+l]*h,E=o[g+y+a],R=o[g+y]*h;r[y]=_*A+x*S+m*E+d*R}return r}},c_=new sn,ah=class extends Qo{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return c_.fromArray(r).normalize().toArray(r),r}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wf={9728:Ke,9729:je,9984:bc,9985:rr,9986:xs,9987:Mn},Af={33071:$n,33648:cr,10497:ti},kc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h_={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},Oc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new On({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Ji(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function li(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function f_(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function d_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p_(s){let t,e=s.extensions&&s.extensions[ee.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Fc(e.attributes):t=s.indices+":"+Fc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Fc(s.targets[n]);return t}function Fc(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function ch(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var g_=new Ft,hh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new l_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ho(this.options.manager):this.textureLoader=new Xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ji(r,a,i),li(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ee.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ti.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=kc[i.type],a=Vs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Wt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=kc[i.type],c=Vs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(p&&p!==u){let d=Math.floor(f/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,x=e.cache.get(_);x||(v=new c(a,d*p,i.count*p/h),x=new gr(v,p/h),e.cache.add(_,x)),m=new xr(x,l,f%p/h,g)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),m=new Wt(v,l,g);if(i.sparse!==void 0){let d=kc.SCALAR,_=Vs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new _(o[1],x,i.sparse.count*d),S=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=A.length;E<R;E++){let L=A[E];if(m.setX(L,S[E*l]),l>=2&&m.setY(L,S[E*l+1]),l>=3&&m.setZ(L,S[E*l+2]),l>=4&&m.setW(L,S[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=wf[f.magFilter]||je,h.minFilter=wf[f.minFilter]||Mn,h.wrapS=Af[f.wrapS]||ti,h.wrapT=Af[f.wrapT]||ti,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;e.isImageBitmapLoader===!0&&(g=function(v){let m=new Be(v);m.needsUpdate=!0,f(m)}),e.load(Ti.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),li(u,o),u.userData.mimeType=o.mimeType||m_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ee.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ee.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ee.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vr,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new yr,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return On}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[ee.KHR_MATERIALS_UNLIT]){let u=i[ee.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Lt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Oe),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,qe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=dn);let h=r.alphaMode||Oc.OPAQUE;if(h===Oc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Oc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==wn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Kt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==wn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==wn){let u=r.emissiveFactor;a.emissive=new Lt().setRGB(u[0],u[1],u[2],Oe)}return r.emissiveTexture!==void 0&&o!==wn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,qe)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),li(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ji(i,u,r),u})}createUniqueName(t){let e=ve.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ee.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Ef(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=p_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ee.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ef(new _e,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?u_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let v=h[p],m=o[p],d,_=c[p];if(m.mode===En.TRIANGLES||m.mode===En.TRIANGLE_STRIP||m.mode===En.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Po(v,_):new fe(v,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===En.TRIANGLE_STRIP?d.geometry=Uc(d.geometry,jo):m.mode===En.TRIANGLE_FAN&&(d.geometry=Uc(d.geometry,wr));else if(m.mode===En.LINES)d=new Os(v,_);else if(m.mode===En.LINE_STRIP)d=new ks(v,_);else if(m.mode===En.LINE_LOOP)d=new Uo(v,_);else if(m.mode===En.POINTS)d=new Fs(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&d_(d,r),d.name=e.createUniqueName(r.name||"mesh_"+t),li(d,r),m.extensions&&Ji(i,d,m),e.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)e.associations.set(u[p],{meshes:t,primitives:p});if(u.length===1)return r.extensions&&Ji(i,u[0],r),u[0];let f=new Ae;r.extensions&&Ji(i,f,r),e.associations.set(f,{meshes:t});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new De(df.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),li(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ft;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Lo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],g=i.samplers[p.sampler],v=p.target,m=v.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],v=u[3],m=u[4],d=[];for(let _=0,x=f.length;_<x;_++){let y=f[_],A=p[_],S=g[_],E=v[_],R=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let L=n._createAnimationTracks(y,A,S,E,R);if(L)for(let M=0;M<L.length;M++)d.push(L[M])}return new zo(r,void 0,d)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,g_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _r:c.length>1?h=new Ae:c.length===1?h=c[0]:h=new we,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),li(h,r),r.extensions&&Ji(n,h,r),r.matrix!==void 0){let u=new Ft;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new Ae;n.name&&(r.name=i.createUniqueName(n.name)),li(r,n),n.extensions&&Ji(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof mn||f instanceof Be)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];Ri[r.path]===Ri.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ri[r.path]){case Ri.weights:c=si;break;case Ri.rotation:c=ri;break;case Ri.position:case Ri.scale:c=oi;break;default:switch(n.itemSize){case 1:c=si;break;case 2:case 3:default:c=oi;break}break}let h=i.interpolation!==void 0?h_[i.interpolation]:Cs,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Ri[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=ch(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ri?ah:Qo;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function x_(s,t,e){let n=t.attributes,i=new Sn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=ch(Vs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let v=ch(Vs[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ef(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=lh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return le.workingColorSpace!==Oe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${le.workingColorSpace}" not supported.`),li(s,t),x_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?f_(s,t.targets,e):s})}var uh=(s,t,e)=>Math.min(e,Math.max(t,s)),ta=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ut=(s,t)=>{let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n;return i*=i*(3-2*i),r*=r*(3-2*r),(ta(e,n)*(1-i)+ta(e+1,n)*i)*(1-r)+(ta(e,n+1)*(1-i)+ta(e+1,n+1)*i)*r},ea=()=>({x0:1e9,x1:-1,z0:1e9,z1:-1}),Ci=(s,t,e,n,i)=>{t<s.x0&&(s.x0=t),e>s.x1&&(s.x1=e),n<s.z0&&(s.z0=n),i>s.z1&&(s.z1=i)},__=s=>{s.x0=s.z0=1e9,s.x1=s.z1=-1},na=class{constructor(t,e,n){vh(this,"floor",-6);let i=t*t,r=()=>new Float32Array(i);this.n=t,this.c=e,this.half=(t-1)*e/2,this.N=i,this.h0=r(),this.s=r(),this.l=r(),this.h=r(),this.tone=r(),this.wet=r(),this.w=r(),this.fx=r(),this.fz=r(),this.vel=r(),this.foam=r(),this.g=r().fill(NaN),this.sd=r().fill(9),this.dug=r(),this.rk=null,this.tanL=.72,this.wall=3.4,this.dirty=ea(),this.hot=ea(),this.calm=0,this.sources=[],this.waterOn=!1,this.wbox=ea(),this.flip=0,this.moved=0;for(let o=0,a=0;o<t;o++)for(let l=0;l<t;l++,a++){let c=n(l*e-this.half,o*e-this.half);this.h0[a]=this.s[a]=this.h[a]=c}this.all()}all(){Ci(this.dirty,0,this.n-1,0,this.n-1)}X(t){return t*this.c-this.half}K(t){return uh(Math.round((t+this.half)/this.c),0,this.n-1)}idx(t,e){return this.K(e)*this.n+this.K(t)}inside(t,e,n=0){let i=this.half-n;return t>-i&&t<i&&e>-i&&e<i}sample(t,e,n){let i=this.n,r=uh((e+this.half)/this.c,0,i-1.001),o=uh((n+this.half)/this.c,0,i-1.001),a=r|0,l=o|0,c=r-a,h=o-l,u=l*i+a;return(t[u]*(1-c)+t[u+1]*c)*(1-h)+(t[u+i]*(1-c)+t[u+i+1]*c)*h}at(t,e){return this.sample(this.h,t,e)}goalAt(t,e){return this.g[this.idx(t,e)]}touch(t,e,n=1){let i=this.n-1;Ci(this.dirty,Math.max(0,t-n),Math.min(i,t+n),Math.max(0,e-n),Math.min(i,e+n)),Ci(this.hot,Math.max(1,t-3),Math.min(i-1,t+3),Math.max(1,e-3),Math.min(i-1,e+3)),this.calm=0}layer(t){let e=this.h0[t]-this.s[t];return e<.3?0:e<.95?1:2}cut(t,e,n,i,r,o,a,l,c){let h=this.n,u=this.c,f=u*u,p=Math.ceil((r+u)/u)+1,g=Math.round((t+this.half)/u),v=Math.round((e+this.half)/u),m=0,d=0,_=0;for(let x=Math.max(1,v-p);x<=Math.min(h-2,v+p);x++)for(let y=Math.max(1,g-p);y<=Math.min(h-2,g+p);y++){let A=y*u-this.half-t,S=x*u-this.half-e,E=Math.abs(A*n+S*i),R=Math.abs(S*n-A*i);if(E>r+u*.35||R>a)continue;let L=x*h+y,M=o+(E>r-u*.2?.02:0),b=this.h[L]-M;if(b<=.001)continue;if(this.rk&&this.rk[L]>0){if(c.rock=1,this.l[L]<=0)continue;b=Math.min(b,this.l[L])}let U=(l-m)/f;if(U<=0)continue;b>U&&(b=U);let C=Math.min(this.l[L],b),P=b-C;C>0&&(this.l[L]-=C,d+=C*this.tone[L]),P>0&&(this.s[L]-P<this.floor&&(P=Math.max(0,this.s[L]-this.floor)),d+=P*this.layer(L),this.s[L]-=P,_+=P),(P>0||C>0)&&(this.dug[L]=1,this.h[L]=this.s[L]+this.l[L],m+=(C+P)*f,this.touch(y,x))}return c.v=m,c.t=m>0?d*f/m:0,c.hard=_*f,m}drop(t,e,n,i,r,o=0){let a=this.n,l=this.c,c=Math.ceil(n/l)+1,h=Math.round((t+this.half)/l),u=Math.round((e+this.half)/l),f=0;if(i<=0)return 0;for(let p=0;p<2;p++)for(let g=Math.max(1,u-c);g<=Math.min(a-2,u+c);g++)for(let v=Math.max(1,h-c);v<=Math.min(a-2,h+c);v++){let m=v*l-this.half-t,d=g*l-this.half-e,_=1-(m*m+d*d)/(n*n+l*l*.5);if(_<=0)continue;if(!p){f+=_;continue}let x=g*a+v,y=i*_/f/(l*l);this.tone[x]=(this.tone[x]*this.l[x]+r*y)/(this.l[x]+y),this.l[x]+=y,this.dug[x]=1,this.h[x]=this.s[x]+this.l[x],o>this.wet[x]&&(this.wet[x]=o),this.touch(v,g)}return f?i:0}press(t,e,n,i){let r=this.n,o=this.c,a=Math.ceil(n/o),l=this.K(t),c=this.K(e);for(let h=Math.max(1,c-a);h<=Math.min(r-2,c+a);h++)for(let u=Math.max(1,l-a);u<=Math.min(r-2,l+a);u++){let f=h*r+u;if(this.l[f]>.02){let p=(this.h[f-1]+this.h[f+1]+this.h[f-r]+this.h[f+r])/4,g=this.h[f]-p;if(g>.01){let v=Math.min(this.l[f],g*i),m=this.h[f-1]<this.h[f+1]?f-1:f+1,d=this.h[f-r]<this.h[f+r]?f-r:f+r,_=this.h[m]<this.h[d]?m:d;this.move(f,_,v),this.touch(u,h)}}this.dug[f]<.6&&(this.dug[f]=Math.min(.6,this.dug[f]+.05),Ci(this.dirty,u,u,h,h))}}smooth(t,e,n,i){let r=this.n,o=this.c,a=Math.ceil(n/o),l=this.K(t),c=this.K(e);for(let h=Math.max(1,c-a);h<=Math.min(r-2,c+a);h++)for(let u=Math.max(1,l-a);u<=Math.min(r-2,l+a);u++){let f=h*r+u;for(let p of[f+1,f+r]){let g=this.h[f]-this.h[p];g>0&&this.l[f]>0?this.move(f,p,Math.min(this.l[f],g*i)):g<0&&this.l[p]>0&&this.move(p,f,Math.min(this.l[p],-g*i))}this.touch(u,h)}}move(t,e,n){n>0&&(this.l[t]-=n,this.tone[e]=(this.tone[e]*this.l[e]+this.tone[t]*n)/(this.l[e]+n),this.l[e]+=n,n>.004&&(this.dug[e]=Math.max(this.dug[e],1),this.wet[t]>this.wet[e]&&(this.wet[e]+=(this.wet[t]-this.wet[e])*.3)),this.h[t]=this.s[t]+this.l[t],this.h[e]=this.s[e]+this.l[e])}relax(){let t=this.hot;if(t.x1<0)return 0;let e=this.n,n=this.c,{h:i,l:r,s:o}=this,a=this.tanL*n,l=this.wall*n,c=Math.max(1,t.x0),h=Math.min(e-2,t.x1),u=Math.max(1,t.z0),f=Math.min(e-2,t.z1),p=this.flip++,g=0,v=[1,-1,e,-e,e+1,e-1,-e+1,-e-1],m=1e9,d=-1,_=1e9,x=-1;for(let y=u;y<=f;y++){let A=p&1?u+f-y:y;for(let S=c;S<=h;S++){let E=p&2?c+h-S:S,R=A*e+E,L=i[R],M=0,b=-1,U=0;for(let Y=0;Y<8;Y++){let z=R+v[Y+p&7],$=L-i[z],G=(Y+p&7)>3?$*.7071:$;G>U&&(U=G,b=z,M=$)}if(b<0)continue;let C=0,P=U-a*(1-.35*this.wet[R]);if(P>.002&&r[R]>5e-4)C=Math.min(r[R],P*.42);else if(U>l&&o[R]>i[b]&&!(this.rk&&this.rk[R]>0)){let Y=Math.min((U-l)*.5+.02,.12);r[R]<=0?this.tone[R]=this.layer(R):this.tone[R]=(this.tone[R]*r[R]+this.layer(R)*Y)/(r[R]+Y),o[R]-=Y,r[R]+=Y,C=Y*.9}C>0&&(this.move(R,b,C),g+=C,E<m&&(m=E),E>d&&(d=E),A<_&&(_=A),A>x&&(x=A))}}return __(t),d>=0&&(Ci(t,Math.max(1,m-2),Math.min(e-2,d+2),Math.max(1,_-2),Math.min(e-2,x+2)),Ci(this.dirty,Math.max(0,m-2),Math.min(e-1,d+2),Math.max(0,_-2),Math.min(e-1,x+2))),this.moved=g*n*n,this.moved}flow(t){if(!this.waterOn)return;let e=this.n,n=this.c,i=n*n,{h:r,w:o,fx:a,fz:l}=this,c=9.8*n*t,h=this.wbox;for(let _ of this.sources){if(!(_.q>0))continue;let x=Math.ceil(_.r/n),y=this.K(_.x),A=this.K(_.z),S=0;for(let E=0;E<2;E++)for(let R=Math.max(1,A-x);R<=Math.min(e-2,A+x);R++)for(let L=Math.max(1,y-x);L<=Math.min(e-2,y+x);L++){let M=(L-y)*n,b=(R-A)*n;M*M+b*b>_.r*_.r+1e-6||(E?o[R*e+L]+=_.q*t/i/S:S++)}Ci(h,Math.max(1,y-x-2),Math.min(e-2,y+x+2),Math.max(1,A-x-2),Math.min(e-2,A+x+2))}if(h.x1<0)return;let u=Math.max(1,h.x0-1),f=Math.min(e-2,h.x1+1),p=Math.max(1,h.z0-1),g=Math.min(e-2,h.z1+1),v=Math.exp(-t*1.1),m=this.drain,d=ea();for(let _=p-1;_<=g;_++)for(let x=u-1;x<=f;x++){let y=_*e+x,A=r[y]+o[y];if(x<e-1){let S=y+1,E=0;if(o[y]>4e-4||o[S]>4e-4){let R=Math.min(o[y],o[S])<.02?.9:1;E=a[y]*v*R+c*(A-r[S]-o[S]),E>0&&o[y]<=0&&(E=0),E<0&&o[S]<=0&&(E=0)}a[y]=E}if(_<e-1){let S=y+e,E=0;if(o[y]>4e-4||o[S]>4e-4){let R=Math.min(o[y],o[S])<.02?.9:1;E=l[y]*v*R+c*(A-r[S]-o[S]),E>0&&o[y]<=0&&(E=0),E<0&&o[S]<=0&&(E=0)}l[y]=E}}for(let _=p;_<=g;_++)for(let x=u;x<=f;x++){let y=_*e+x,A=Math.max(0,a[y])+Math.max(0,-a[y-1])+Math.max(0,l[y])+Math.max(0,-l[y-e]);if(A<=0)continue;let S=o[y]*i/(A*t);S<1&&(a[y]>0&&(a[y]*=S),a[y-1]<0&&(a[y-1]*=S),l[y]>0&&(l[y]*=S),l[y-e]<0&&(l[y-e]*=S))}for(let _=p;_<=g;_++)for(let x=u;x<=f;x++){let y=_*e+x,A=a[y-1]-a[y]+l[y-e]-l[y],S=o[y]+A*t/i;if(S<.006&&(S-=9e-4*t*60*.1),m&&m[y]&&(S*=.82),S<0&&(S=0),o[y]=S,S>4e-4){x<d.x0&&(d.x0=x),x>d.x1&&(d.x1=x),_<d.z0&&(d.z0=_),_>d.z1&&(d.z1=_),this.wet[y]<1&&S>.004&&(this.wet[y]=Math.min(1,this.wet[y]+t*1.5),Ci(this.dirty,x,x,_,_));let E=S>.01?Math.hypot(a[y]+a[y-1],l[y]+l[y-e])/(2*n*S):0;this.vel[y]+=(Math.min(3,E)-this.vel[y])*.1}else this.vel[y]=0}this.wbox=d}depth(t,e){return this.w[this.idx(t,e)]}plan(t){this.g.fill(NaN),this.sd.fill(9),this.cells=[];let e=this.n;for(let n=0,i=0;n<e;n++)for(let r=0;r<e;r++,i++){let o=t(this.X(r),this.X(n));o&&(this.sd[i]=o.sd,o.sd<0&&o.g===o.g&&(this.g[i]=o.g,o.sd<-this.c*.45&&this.cells.push(i)))}return this.all(),this.judge(.1),this.start=this.done,this.cells.length}judge(t,e=!1){let n=0,i=0,r=0,o=0,a=this.cells||[];for(let c of a){let h=this.h[c]-this.g[c],u=Math.abs(this.h0[c]-this.g[c])||1;Math.abs(h)<=t?(n++,r++):(e?h>t:h<-t)?(Math.abs(h)>t*1.8&&i++,n++,r++):(o++,r+=Math.max(0,1-(Math.abs(h)-t)/u)*.95)}let l=a.length||1;return this.ok=n/l,this.over=i/l,this.todo=o/l,this.done=r/l,this.ok}pack(){let t=this.N,e=new Int16Array(t),n=new Int16Array(t),i=!1;for(let o=0;o<t;o++)e[o]=Math.round((this.s[o]-this.h0[o])*100),n[o]=Math.round(this.l[o]*100),(e[o]||n[o])&&(i=!0);if(!i)return"";let r=[];for(let o of[e,n]){let a=o[0],l=1;for(let c=1;c<t;c++)o[c]===a&&l<9999?l++:(r.push(a.toString(36)+(l>1?"*"+l.toString(36):"")),a=o[c],l=1);r.push(a.toString(36)+"*"+l.toString(36)),r.push("|")}return r.join(",")}unpack(t){try{let[e,n]=t.split(",|,"),i=(a,l)=>{let c=0;for(let h of a.replace(/,\|$/,"").split(",")){let[u,f]=h.split("*"),p=parseInt(u,36),g=f?parseInt(f,36):1;if(!Number.isFinite(p)||Math.abs(p)>800||!(g>0)||c+g>this.N)return!1;for(let v=0;v<g;v++)l(c++,p/100)}return c===this.N},r=new Float32Array(this.N),o=new Float32Array(this.N);if(!i(e,(a,l)=>{r[a]=l})||!i(n,(a,l)=>{o[a]=Math.max(0,l)}))return!1;for(let a=0;a<this.N;a++)this.s[a]=this.h0[a]+r[a],this.l[a]=o[a],this.h[a]=this.s[a]+o[a],(r[a]||o[a])&&(this.dug[a]=1,this.tone[a]=.7);return this.all(),!0}catch{return!1}}volume(){let t=0;for(let e=0;e<this.N;e++)t+=this.h[e];return t*this.c*this.c}};var y_=globalThis.pogl,v_=(s,t)=>y_?.asset?.(s)||`assets/${s}.${t}`,ci=s=>new Lt(s),ia=(s=0,t=0,e=0)=>new O(s,t,e),Gs=(s,t,e)=>Math.min(e,Math.max(t,s)),fh=(s,t,e)=>(e=Gs((e-s)/(t-s),0,1),e*e*(3-2*e)),M_={dawn:{d:[15,11,9],sc:"#ffd9a6",si:3.3,top:"#5d95c9",hor:"#f3dfc0",cl:"#fff6e8",hs:"#cfe0f7",hg:"#8c7558",hi:1.25,fog:[40,210]},noon:{d:[10,20,12],sc:"#fff2da",si:3.4,top:"#3b86c6",hor:"#cbe2ea",cl:"#ffffff",hs:"#d2e6fb",hg:"#8f8264",hi:1.35,fog:[46,230]},gold:{d:[16,9,11],sc:"#ffbf7c",si:3.8,top:"#5c88b4",hor:"#ffdda9",cl:"#fff0d6",hs:"#cbd4e8",hg:"#94704c",hi:1.2,fog:[40,200]},rain:{d:[9,18,8],sc:"#c9d6de",si:1.25,top:"#6d7f8a",hor:"#a9b6b8",cl:"#8d9aa0",hs:"#c4d2d8",hg:"#6f6a58",hi:1.75,fog:[22,120]},dusk:{d:[16,6.5,10],sc:"#ff9d64",si:3.2,top:"#46568c",hor:"#ffb98e",cl:"#ffd0b4",hs:"#b9bfe2",hg:"#7d6156",hi:1.25,fog:[36,190]}},Rf=["#5a3f2b","#a9713c","#8b7f6d","#4a4a4c"].map(ci),sa=["#6b4c34","#bb8249","#978a76","#5a5a5c"].map(ci);function b_(s=256){let t=new Uint8Array(s*s*4),e=11,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let o=new Float32Array(s*s),a=9,l=-9,c=[4,8,16,32][r];for(let h=0;h<5;h++){let u=c<<h;if(u>s)break;let f=new Float32Array(u*u).map(n),p=.55**h;for(let g=0;g<s;g++)for(let v=0;v<s;v++){let m=v/s*u,d=g/s*u,_=m|0,x=d|0,y=m-_,A=d-x,S=y*y*(3-2*y),E=A*A*(3-2*A),R=(L,M)=>f[M%u*u+L%u];o[g*s+v]+=p*((R(_,x)*(1-S)+R(_+1,x)*S)*(1-E)+(R(_,x+1)*(1-S)+R(_+1,x+1)*S)*E)}}for(let h of o)a=Math.min(a,h),l=Math.max(l,h);o.forEach((h,u)=>{t[u*4+r]=(h-a)/(l-a)*255})}let i=new Us(t,s,s);return i.wrapS=i.wrapT=ti,i.magFilter=je,i.minFilter=Mn,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}async function Cf(s,t){let e=new $o,n=new mr,i=new Map,r=k=>(i.has(k)||i.set(k,pogl.need(k).then(()=>e.loadAsync(v_(k,"glb"))).then(V=>(V.scene.updateMatrixWorld(!0),Dt.models[k]=V.scene)).catch(V=>{throw i.delete(k),V})),i.get(k));s.shadowMap.enabled=!0,s.shadowMap.type=vc;let o=new zs("#fff",3),a=new Vo("#fff","#888",1);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1536:2048),o.shadow.bias=-5e-4,o.shadow.normalBias=.03,n.add(o,o.target,a),n.fog=new Io("#fff",30,140);let l={value:b_()},c={value:0},u=(k=>(k.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <roughnessmap_fragment>","float sf=vColor.a;float roughnessFactor=sf>.87?.9:sf>.62?.36:sf>.37?.32:sf>.12?.08:.4;").replace("#include <metalnessmap_fragment>","float metalnessFactor=(sf>.37&&sf<.62)?.85:0.;").replace("#include <emissivemap_fragment>","if(sf<.12)totalEmissiveRadiance+=vColor.rgb*.8;").replace("#include <opaque_fragment>",`diffuseColor.a=1.;
#include <opaque_fragment>`)},k.customProgramCacheKey=()=>"surf",k))(new On({vertexColors:!0,envMapIntensity:.7})),f=new fe(new Fo(300,32,20),new ln({side:Ze,depthWrite:!1,fog:!1,uniforms:{top:{value:ci("#fff")},hor:{value:ci("#fff")},cc:{value:ci("#fff")},sd:{value:ia(0,1,0)},sc:{value:ci("#fff")},cv:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,cc,sd,sc;uniform float cv;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.6));vec2 q=v.xz/(y+.22)*1.5;float f=n(q)*.5+n(q*2.1+3.)*.28+n(q*4.3+9.)*.15+n(q*9.)*.07;float k=smoothstep(.5-cv*.3,.72-cv*.2,f)*smoothstep(.02,.2,y);c=mix(c,cc,k*.8);float s=max(dot(v,sd),0.);c+=sc*(pow(s,350.)*2.+pow(s,9.)*.13)*(1.-cv);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));f.renderOrder=-1,f.frustumCulled=!1,n.add(f);let p={value:new oe(0,0,0,0)},g={value:new oe(1,0,1,0)},v={value:1},m={value:new oe(0,0,1,0)},d=k=>{let V=new On({vertexColors:!0,roughness:.95,envMapIntensity:.5});return V.onBeforeCompile=Z=>{Object.assign(Z.uniforms,{nz:l,aim:p,aimD:g,glow:v,lamp:m});let H=k?"attribute vec4 ex;":"";Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
${H}varying vec4 vex;varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vex=${k?"ex":"vec4(9.,0.,0.,1.)"};wp=${k?"position":"position*1.7+3."};`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vex;varying vec3 wp;uniform sampler2D nz;uniform vec4 aim,aimD,lamp;uniform float glow;float gnd,wetk;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec4 a=texture2D(nz,wp.xz*.043),b=texture2D(nz,wp.xz*.31+.3),c=texture2D(nz,wp.xz*1.13+wp.y*.5);gnd=vex.w;wetk=vex.z;
      float cl=mix(b.g*.45+c.b*.55,c.b*.4+c.a*.6,.4);diffuseColor.rgb*=mix(.8+.4*a.r*b.r*1.6+.14*(c.a-.5),.62+.75*cl,gnd);diffuseColor.rgb*=1.-.42*wetk;
      float st=smoothstep(.60,.70,c.a*.55+c.b*.45)*gnd*(1.-wetk*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.30,.25),st*.4);
      ${k?`if(vex.y>.5){float inn=smoothstep(.02,-.04,vex.x),hat=smoothstep(.40,.5,abs(fract((wp.x+wp.z)*1.15)-.5));
        if(vex.y<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.22,.42),inn*(hat*.42+.10)*glow);else if(vex.y<2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.66,.52),inn*.27*glow);else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.16,.09),inn*.38*glow);}
      float ch=smoothstep(.075,.035,abs(vex.x))*(.55+.6*smoothstep(.3,.6,c.b));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.13,.36),min(1.,ch)*.95*glow);
      if(aimD.w>0.){vec2 q=wp.xz-aim.xy;float u=dot(q,aimD.xy),v=dot(q,vec2(-aimD.y,aimD.x));float hw=aim.z,L=aim.w;
        float e=max(abs(v)-hw,max(u-.06*L,-u-.10*L)),bar=smoothstep(.03,.0,e);float tail=step(abs(v),hw)*step(u,0.)*step(-L,u);float edge=smoothstep(.045,.015,abs(abs(v)-hw))*step(u,0.)*step(-L,u);float chv=smoothstep(.55,.7,fract((u+abs(v)*.6)/L*3.))*tail*(1.+u/L);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.95,.75),aimD.w*max(bar*.85,max(edge*.6,chv*.28)));}`:""}
      `).replace("#include <emissivemap_fragment>","{float k=smoothstep(1.25,.2,length(wp.xz-lamp.xy)/lamp.z)*lamp.w;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.86,.62)*k;}").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.96,.42,wetk*(.5+.5*gnd));").replace("#include <normal_fragment_maps>","{float H=(texture2D(nz,wp.xz*1.13+wp.y*.5).b*.55+texture2D(nz,wp.xz*.42).b*.9)*mix(.02,.075,gnd);vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition);float hx=dFdx(H),hy=dFdy(H);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 g=sign(dt)*(hx*r1+hy*r2);vec3 nn=normalize(abs(dt)*normal+g);float fd=smoothstep(34.,8.,length(vViewPosition));normal=normalize(mix(normal,nn,fd));}")},V.customProgramCacheKey=()=>"earth"+k,V},_=d(!0),x=d(!1),y=ci(),A=(k,V,Z=y)=>{let H=Gs(k,0,3),et=H>=2?2:H>=1?1:0;return Z.copy(sa[et]).lerp(sa[et+1],H-et),V&&Z.multiplyScalar(1-.35*V),Z},S=new On({color:"#5a7f7c",roughness:.1,metalness:0,envMapIntensity:1.35,transparent:!0,depthWrite:!1});S.onBeforeCompile=k=>{Object.assign(k.uniforms,{wt:c,nz:l}),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wa;varying vec4 va;varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
va=wa;wp=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 va;varying vec3 wp;uniform float wt;uniform sampler2D nz;float foam;`).replace("#include <color_fragment>",`float dp=va.x,sp=length(va.yz);if(dp<.004)discard;vec2 dir=va.yz;float p1=fract(wt*.5),p2=fract(wt*.5+.5);vec2 q=wp.xz*.55;float n1=texture2D(nz,q-dir*p1*.7).b,n2=texture2D(nz,q+.37-dir*p2*.7).b;foam=mix(n1,n2,abs(p1*2.-1.));foam=smoothstep(.62,.8,foam+min(sp,1.6)*.2)*smoothstep(.12,.8,sp);foam=max(foam,smoothstep(.022,.006,dp)*.35);
      diffuseColor.rgb=mix(mix(vec3(.36,.30,.20),vec3(.13,.30,.29),smoothstep(.03,.5,dp)),vec3(.05,.17,.2),smoothstep(.5,2.,dp));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.86),foam*.8);diffuseColor.a=max(smoothstep(.004,.03,dp)*mix(.5,.9,smoothstep(.02,.55,dp)),foam*.7);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.08,.7,foam);").replace("#include <normal_fragment_maps>","vec2 q2=wp.xz*2.;vec3 wn=vec3(sin(q2.x*1.7+wt*1.6+sin(q2.y*.9))+sin(q2.x*.6-q2.y*1.1+wt),0.,sin(q2.y*1.9-wt*1.3+sin(q2.x*.7))+sin(q2.y*.5+q2.x*.8+wt))*(.018+.05*min(1.,length(va.yz)));normal=normalize(normal+(viewMatrix*vec4(wn,0.)).xyz);")};let E=new Ae;n.add(E);let R=(k,V,Z,H,et,lt=.4,yt=0)=>{let At=new Ls(k,V,1,1).rotateX(-Math.PI/2).rotateY(yt).translate(Z,H,et),D=4,rt=new Float32Array(D*4);for(let Q=0;Q<D;Q++)rt[Q*4]=lt;At.setAttribute("wa",new Wt(rt,4));let K=new fe(At,S);return K.renderOrder=1,E.add(K),K},L=t?90:130,M=new Oo(1,0);{let k=M.attributes.position;for(let V=0;V<k.count;V++){let Z=.75+.5*Ut(k.getX(V)*3+5,k.getY(V)*3+k.getZ(V)*2+9);k.setXYZ(V,k.getX(V)*Z,k.getY(V)*Z*.8,k.getZ(V)*Z)}M.computeVertexNormals(),M.setAttribute("color",new Wt(new Float32Array(k.count*4).fill(1),4))}let b=new ii(M,x,L);b.setColorAt(0,ci("#fff")),b.frustumCulled=!1,b.castShadow=!0,n.add(b);let U=Array.from({length:L},()=>({l:0,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:0,r:0,w:0,land:!1})),C=0,P=new Ft,Y=new sn,z=new an,$=ia(),G=ia(),at=(k,V,Z,H,et,lt,yt,At,D=0)=>{let rt=C=(C+1)%L,K=U[rt];Object.assign(K,{l:2.2,x:k,y:V,z:Z,vx:H,vy:et,vz:lt,s:yt,r:k*9+Z*5,w:H*3,land:!1}),b.setColorAt(rt,A(At,D)),b.instanceColor.needsUpdate=!0};for(let k=0;k<L;k++)P.makeScale(0,0,0),b.setMatrixAt(k,P);let ft=t?420:640,j=new Float32Array(ft*3),vt=new Float32Array(ft*4),Yt=new Float32Array(ft),tt=Array.from({length:ft},()=>({l:0,m:1,v:ia(),g:9,s:0,a:1,k:0})),ot=new _e;ot.setAttribute("position",new Wt(j,3)),ot.setAttribute("col",new Wt(vt,4)),ot.setAttribute("size",new Wt(Yt,1));let bt=new ln({transparent:!0,depthWrite:!1,uniforms:{h:{value:700},lum:{value:1}},vertexShader:"attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);c.a*=smoothstep(.6,2.2,-p.z);gl_PointSize=min(size*h/max(.2,-p.z),220.);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 c;uniform float lum;void main(){float d=length(gl_PointCoord-.5)*2.;float a=c.a*smoothstep(1.,c.a>.6?.55:0.,d);if(a<.01)discard;gl_FragColor=vec4(c.rgb*lum,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),xt=new Fs(ot,bt);xt.frustumCulled=!1,xt.renderOrder=5,n.add(xt);let Gt=0,Bt=(k,V,Z,H,et,lt,yt,At,D,rt,K,Q,ut=9,ht=0)=>{let Rt=tt[Gt=(Gt+1)%ft];Rt.l=Rt.m=yt,Rt.v.set(H,et,lt),Rt.g=ut,Rt.s=At,Rt.k=ht,Rt.a=Q;let $t=Gt;j[$t*3]=k,j[$t*3+1]=V,j[$t*3+2]=Z,vt[$t*4]=D,vt[$t*4+1]=rt,vt[$t*4+2]=K},ne=t?500:900,ce=new Float32Array(ne*6),ie=new _e;{for(let k=0;k<ne;k++){let V=Math.sin(k*12.98)*43758.5%1*14,Z=Math.sin(k*78.2)*12543.7%1*14,H=(Math.sin(k*3.7)*9871.3%1+1)*6;ce.set([V,H,Z,V+.05,H+.42,Z],k*6)}ie.setAttribute("position",new Wt(ce,3))}let N=new Os(ie,new ln({transparent:!0,depthWrite:!1,uniforms:{t:c},vertexShader:"uniform float t;varying float a;void main(){vec3 p=position;float b=floor((p.y-0.42*step(.05,fract(p.x*20.)))*0.)+0.;p.y=mod(p.y-t*13.,12.)-2.;a=smoothstep(12.,3.,length(p.xz));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.8,.87,.92,.28*a);}"}));N.visible=!1,N.frustumCulled=!1,N.renderOrder=6,n.add(N);let $e=new Ns(s),Jt=new fe(new ko(290,24).rotateX(-Math.PI/2),new wn({color:"#777"}));Jt.position.y=-2;let se=null,kt=new _e;{let k=[],V=[],Z=[];for(let H=0;H<6;H++){let et=H*1.05+.3,lt=.05+.02*(H%3),yt=.075+.05*(H*7%4)/3,At=Math.cos(et)*lt,D=Math.sin(et)*lt,rt=.012,K=Math.cos(et)*.055,Q=Math.sin(et)*.055;k.push(At-Math.sin(et)*rt,-.02,D+Math.cos(et)*rt,At+Math.sin(et)*rt,-.02,D-Math.cos(et)*rt,At+K,yt,D+Q);for(let ut=0;ut<3;ut++){V.push(0,1,0);let ht=ut===2?1.5:1;Z.push(ht,ht,ht*.9,1)}}kt.setAttribute("position",new xe(k,3)),kt.setAttribute("normal",new xe(V,3)),kt.setAttribute("color",new xe(Z,4))}let de=t?3200:5200,Ht=new On({vertexColors:!0,side:dn,roughness:1}),I=new ii(kt,Ht,de);I.setColorAt(0,ci("#fff")),I.frustumCulled=!1,I.receiveShadow=!0,n.add(I),Ht.onBeforeCompile=k=>{k.uniforms.t=c,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float t;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.x+=max(0.,position.y)*.35*sin(t*1.8+instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.5);`)};let w=null,W=null,it=null,J=null,nt=null,wt=null,pt=null,_t=null,Dt={scene:n,sky:f,sun:o,hemi:a,M:u,lamp:m,soilM:x,groundM:_,soilColor:A,models:{},glb:r,puff:Bt,clod:at,clods:b,time:c,aim:p,aimD:g,glow:v,pool:E,flatWater:R,pm:bt,rain:N,tufts:I,envs:null,bake(k){let V=null;return k.updateMatrixWorld(!0),k.traverse(Z=>{if(Z.isMesh&&!V){V=Z.geometry.clone();for(let et in V.attributes){let lt=V.attributes[et];if(lt.array instanceof Float32Array&&!lt.isInterleavedBufferAttribute)continue;let yt=lt.count,At=lt.itemSize,D=new Float32Array(yt*At);for(let rt=0;rt<yt;rt++)for(let K=0;K<At;K++)D[rt*At+K]=lt.getComponent(rt,K);V.setAttribute(et,new Wt(D,At))}Z.updateMatrix();let H=Z.matrix.clone();for(let et=Z;et!==k;et=et.parent)H.premultiply(et.parent.matrix);V.applyMatrix4(H)}}),V},node(k){return Dt.models[k.split("__")[0]].getObjectByName(k)||Dt.models.more?.getObjectByName(k)},prop(k,V){let Z=V?Dt.node(V.includes("__")?V:`${k}__${V}`):Dt.models[k],H=new Ae,et=Z.clone();return H.add(et),H.traverse(lt=>{lt.isMesh&&(lt.material=u,lt.castShadow=lt.receiveShadow=!0)}),H},light(k){let V=M_[k],Z=f.material.uniforms;Dt.sk=V,Z.top.value.set(V.top),Z.hor.value.set(V.hor),Z.cc.value.set(V.cl),Z.sd.value.set(...V.d).normalize(),Z.sc.value.set(V.sc),Z.cv.value=k==="rain"?1:0,o.color.set(V.sc),o.intensity=V.si,a.color.set(V.hs),a.groundColor.set(V.hg),a.intensity=V.hi,n.fog.color.set(V.hor),n.fog.near=V.fog[0],n.fog.far=V.fog[1],bt.uniforms.lum.value=k==="rain"?.65:k==="dusk"?.85:1,N.visible=k==="rain",Jt.material.color.set(V.hg);let H=new mr,et=f.parent;H.add(f,Jt);let lt=se;se=$e.fromScene(H,.02,.1,500),et.add(f),n.environment=se.texture,n.environmentIntensity=.55,lt?.dispose()},shadow(k,V,Z,H){let et=Dt.sk,lt=o.shadow.camera;Dt.sr!==H&&(Dt.sr=H,Object.assign(lt,{left:-H,right:H,top:H,bottom:-H,near:1,far:110}),lt.updateProjectionMatrix(),o.shadow.normalBias=.0022*H);let yt=H*2/o.shadow.mapSize.x*8;k=Math.round(k/yt)*yt,Z=Math.round(Z/yt)*yt;let At=Math.hypot(...et.d);o.target.position.set(k,V,Z),o.position.set(k+et.d[0]/At*55,V+et.d[1]/At*55,Z+et.d[2]/At*55)},ground(k,V,Z){J=k,nt=Z;for(let Mt of[w,W,it])Mt&&(n.remove(Mt),Mt.geometry.dispose());let H=J.n,et=J.N,lt=new Uint32Array((H-1)*(H-1)*6);for(let Mt=0,qt=0;Mt<H-1;Mt++)for(let Re=0;Re<H-1;Re++){let Qt=Mt*H+Re;Re+Mt&1?(lt[qt++]=Qt,lt[qt++]=Qt+H,lt[qt++]=Qt+1,lt[qt++]=Qt+1,lt[qt++]=Qt+H,lt[qt++]=Qt+H+1):(lt[qt++]=Qt,lt[qt++]=Qt+H,lt[qt++]=Qt+H+1,lt[qt++]=Qt,lt[qt++]=Qt+H+1,lt[qt++]=Qt+1)}let yt=Mt=>{let qt=new _e;qt.setIndex(new Wt(lt,1));for(let[Re,Qt]of Mt){let Ge=new Wt(new Float32Array(et*Qt),Qt);Ge.setUsage(ff),qt.setAttribute(Re,Ge)}return qt},At=yt([["position",3],["normal",3],["color",4],["ex",4]]);_t=new Float32Array(et*3);let D=At.attributes.position.array,rt={r:0,g:0,b:0,grass:0},K=new Float32Array(et);for(let Mt=0;Mt<et;Mt++){let qt=J.X(Mt%H),Re=J.X(Mt/H|0);D[Mt*3]=qt,D[Mt*3+2]=Re,nt(qt,Re,J.h0[Mt],rt),_t[Mt*3]=rt.r,_t[Mt*3+1]=rt.g,_t[Mt*3+2]=rt.b,K[Mt]=rt.grass}Dt.gr=K,w=new fe(At,_),w.frustumCulled=!1,w.receiveShadow=w.castShadow=!0,n.add(w);let Q=yt([["position",3],["wa",4]]);Q.setAttribute("normal",new Wt(new Float32Array(et*3).map((Mt,qt)=>qt%3===1?1:0),3));let ut=Q.attributes.position.array;for(let Mt=0;Mt<et;Mt++)ut[Mt*3]=D[Mt*3],ut[Mt*3+2]=D[Mt*3+2],ut[Mt*3+1]=J.h[Mt]-.3;W=new fe(Q,S),W.frustumCulled=!1,W.renderOrder=2,W.visible=!1,n.add(W);let ht=[],Rt=J.half;for(let Mt=0;Mt<H-1;Mt++)ht.push([J.X(Mt),-Rt]);for(let Mt=0;Mt<H-1;Mt++)ht.push([Rt,J.X(Mt)]);for(let Mt=H-1;Mt>0;Mt--)ht.push([J.X(Mt),Rt]);for(let Mt=H-1;Mt>0;Mt--)ht.push([-Rt,J.X(Mt)]);let $t=[1,1.04,1.1,1.18,1.28,1.4,1.56,1.76,2,2.3,2.7,3.2,3.9,4.8,6,7.6,9.6,12.5,16,21],re=ht.length,Vt=new Float32Array($t.length*re*3),Xt=new Float32Array($t.length*re*4),Te=new Float32Array($t.length*re*4),xn=[],Qe=9.6/Rt;$t.forEach((Mt,qt)=>ht.forEach(([Re,Qt],Ge)=>{let on=fh(3,9,Mt),_n=Math.hypot(Re,Qt)/Rt,Bn=qt*re+Ge,tn=1+(Mt-1)*Qe,T=Re*(tn*(1-on)+tn/_n*on),F=Qt*(tn*(1-on)+tn/_n*on),q=V(T,F);if(Vt.set([T,q,F],Bn*3),nt(T,F,q,rt),Xt.set([rt.r,rt.g,rt.b,1],Bn*4),Te[Bn*4]=9,qt&&Ge<re){let X=Bn-re,B=qt*re+(Ge+1)%re;xn.push(X,B-re,Bn,Bn,B-re,B)}}));let pe=new _e;pe.setIndex(xn),pe.setAttribute("position",new Wt(Vt,3)),pe.setAttribute("color",new Wt(Xt,4)),pe.setAttribute("ex",new Wt(Te,4)),pe.computeVertexNormals(),it=new fe(pe,_),it.receiveShadow=!0,n.add(it),wt=new Map,pt=[];let Pt=0,Cn=Rt*1.35;for(let Mt=0;Mt<de*6&&Pt<de;Mt++){let qt=(Ut(Mt*7.31,3.7+Mt*.13)*1.3-.15-.5)*2*Cn,Re=Math.sin(Mt*91.7)*43758.5453,Qt=(Re-Math.floor(Re)-.5)*2*Cn,Ge=V(qt,Qt);if(nt(qt,Qt,Ge,rt),rt.grass<.3+.5*Ut(qt*.7,Qt*.7))continue;let on=(.75+.9*rt.grass*Ut(qt*2,Qt*2+7))*(J.c/.15)**.6;if(pt.push([qt,Qt,on]),J.inside(qt,Qt)){let _n=J.idx(qt,Qt);wt.has(_n)||wt.set(_n,[]),wt.get(_n).push(Pt)}P.compose(G.set(qt,J.inside(qt,Qt)?J.at(qt,Qt):Ge,Qt),Y.setFromEuler(z.set(0,Mt,0)),$.setScalar(on)),I.setMatrixAt(Pt,P),y.setRGB(rt.r,rt.g,rt.b).multiplyScalar(1.15+.3*Ut(Mt,1)),I.setColorAt(Pt,y),Pt++}I.count=Pt,I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0);for(let Mt of U)Mt.l=0;J.all(),Dt.sync()},state(k){if(!(J.sd[k]<1))return 0;let V=J.g[k];if(V!==V)return 0;let Z=J.h[k]-V,H=Dt.tol||.1;return Math.abs(Z)<=H?2:(Dt.filling?Z>H:Z<-H)?3:1},sync(){let k=J.dirty;if(k.x1>=0){let V=J.n,Z=w.geometry.attributes,H=Z.position.array,et=Z.normal.array,lt=Z.color.array,yt=Z.ex.array,{h:At,s:D,l:rt,h0:K,tone:Q,dug:ut,wet:ht,c:Rt,sd:$t}=J,re=Math.max(0,k.z0-1),Vt=Math.min(V-1,k.z1+1),Xt=Math.max(0,k.x0-1),Te=Math.min(V-1,k.x1+1),xn=!1;for(let Qe=re;Qe<=Vt;Qe++)for(let pe=Xt;pe<=Te;pe++){let Pt=Qe*V+pe,Cn=pe?At[Pt-1]:At[Pt],Mt=pe<V-1?At[Pt+1]:At[Pt],qt=Qe?At[Pt-V]:At[Pt],Re=Qe<V-1?At[Pt+V]:At[Pt],Qt=At[Pt];H[Pt*3+1]=Qt;let Ge=Cn-Mt,on=qt-Re,_n=1/Math.sqrt(Ge*Ge+on*on+4*Rt*Rt);et[Pt*3]=Ge*_n,et[Pt*3+1]=2*Rt*_n,et[Pt*3+2]=on*_n;let Bn=ht[Pt],tn=ut[Pt],T=_t[Pt*3],F=_t[Pt*3+1],q=_t[Pt*3+2];if(tn>0){let X=K[Pt]-D[Pt],B=rt[Pt]>.03?1:rt[Pt]/.03,ct=X<.3?X/.3*.25:X<.95?.25+fh(.3,.42,X)*.75:1+fh(.95,1.15,X),gt=ct>=1?1:0,St=Rf[gt],Et=Rf[gt+1],Nt=ct-gt,Ot=St.r+(Et.r-St.r)*Nt,Tt=St.g+(Et.g-St.g)*Nt,ae=St.b+(Et.b-St.b)*Nt;if(B>0){let ye=Gs(Q[Pt],0,3),Fe=ye>=2?2:ye>=1?1:0,te=sa[Fe],Ct=sa[Fe+1],Ce=ye-Fe;Ot+=(te.r+(Ct.r-te.r)*Ce-Ot)*B,Tt+=(te.g+(Ct.g-te.g)*Ce-Tt)*B,ae+=(te.b+(Ct.b-te.b)*Ce-ae)*B}tn<1&&(tn*=.75),T+=(Ot-T)*tn,F+=(Tt-F)*tn,q+=(ae-q)*tn;let me=Gs(1-((Cn+Mt+qt+Re)/4-Qt)/Rt*.55,.62,1.16);T*=me,F*=me,q*=me}if(J.rk&&J.rk[Pt]>0){let X=J.crack[Pt];T*=1-X*.55,F*=1-X*.55,q*=1-X*.5}if(lt[Pt*4]=T,lt[Pt*4+1]=F,lt[Pt*4+2]=q,lt[Pt*4+3]=1,yt[Pt*4]=$t[Pt],yt[Pt*4+1]=Dt.state(Pt),yt[Pt*4+2]=Bn,yt[Pt*4+3]=Math.max(tn,1-Dt.gr[Pt]-.45),tn>.45&&wt.has(Pt)){for(let X of wt.get(Pt))P.makeScale(0,0,0),I.setMatrixAt(X,P);wt.delete(Pt),xn=!0}}for(let Qe of["position","normal","color","ex"]){let pe=Z[Qe];pe.clearUpdateRanges(),pe.addUpdateRange(re*V*pe.itemSize,(Vt-re+1)*V*pe.itemSize),pe.needsUpdate=!0}xn&&(I.instanceMatrix.needsUpdate=!0),k.x0=k.z0=1e9,k.x1=k.z1=-1}if(W.visible=J.waterOn,J.waterOn){let V=J.n,Z=J.wbox,H=W.geometry.attributes,et=H.position.array,lt=H.wa.array,{h:yt,w:At,fx:D,fz:rt,c:K}=J,Q=Dt.wo||(Dt.wo={x0:0,x1:-1,z0:0,z1:-1}),ut=Math.max(1,Math.min(Z.x0,Q.x0)-2),ht=Math.min(V-2,Math.max(Z.x1,Q.x1)+2),Rt=Math.max(1,Math.min(Z.z0,Q.z0)-2),$t=Math.min(V-2,Math.max(Z.z1,Q.z1)+2);Object.assign(Q,Z.x1<0?{x0:1e9,x1:-1,z0:1e9,z1:-1}:{x0:Z.x0,x1:Z.x1,z0:Z.z0,z1:Z.z1});for(let re=Rt;re<=$t;re++)for(let Vt=ut;Vt<=ht;Vt++){let Xt=re*V+Vt,Te=At[Xt],xn=yt[Xt]+Te,Qe=0,pe=0;if(Te<.004){let Pt=0,Cn=0;for(let Mt of[Xt-1,Xt+1,Xt-V,Xt+V,Xt-V-1,Xt-V+1,Xt+V-1,Xt+V+1])At[Mt]>=.004&&(Cn+=yt[Mt]+At[Mt],Pt++);xn=Pt?Math.min(yt[Xt]-.004,Cn/Pt):yt[Xt]-.1}else if(Te>.008){let Pt=1/(2*K*Te);Qe=Gs((D[Xt]+D[Xt-1])*Pt,-2,2),pe=Gs((rt[Xt]+rt[Xt-V])*Pt,-2,2)}et[Xt*3+1]=xn,lt[Xt*4]+=((Te<.004?xn-yt[Xt]:Te)-lt[Xt*4])*.5,lt[Xt*4+1]+=(Qe-lt[Xt*4+1])*.15,lt[Xt*4+2]+=(pe-lt[Xt*4+2])*.15}if($t>=Rt)for(let re of["position","wa"]){let Vt=H[re];Vt.clearUpdateRanges(),Vt.addUpdateRange(Rt*V*Vt.itemSize,($t-Rt+1)*V*Vt.itemSize),Vt.needsUpdate=!0}}},tick(k){c.value+=k;let V=!1;for(let Z=0;Z<L;Z++){let H=U[Z];if(H.l<=0){H.s&&(H.s=0,P.makeScale(0,0,0),b.setMatrixAt(Z,P),V=!0);continue}if(V=!0,H.l-=k,H.land)H.y=Math.min(H.y,J.at(H.x,H.z)+H.s*.3);else{H.vy-=9.8*k,H.x+=H.vx*k,H.y+=H.vy*k,H.z+=H.vz*k,H.r+=H.w*k;let lt=J.at(H.x,H.z)+H.s*.3;H.y<lt&&(H.y=lt,H.vy<-1.6?(H.vy*=-.22,H.vx*=.5,H.vz*=.5):H.land=!0)}let et=H.s*Math.min(1,H.l*2.5);P.compose(G.set(H.x,H.y,H.z),Y.setFromEuler(z.set(H.r,H.r*.7,H.r*.3)),$.setScalar(et)),b.setMatrixAt(Z,P)}V&&(b.instanceMatrix.needsUpdate=!0);for(let Z=0;Z<ft;Z++){let H=tt[Z];if(H.l<=0){Yt[Z]&&(Yt[Z]=0);continue}H.l-=k,H.v.y-=H.g*k,H.g<3&&H.v.multiplyScalar(1-1.8*k),j[Z*3]+=H.v.x*k,j[Z*3+1]+=H.v.y*k,j[Z*3+2]+=H.v.z*k;let et=Math.max(0,H.l/H.m);Yt[Z]=H.l>0?H.s+(1-et)*H.k:0,vt[Z*4+3]=H.a*Math.min(1,et*2,(1-et)*8+(H.g>3?1:0))}ot.attributes.position.needsUpdate=ot.attributes.col.needsUpdate=ot.attributes.size.needsUpdate=!0}};return Dt}var oa=(s,t,e)=>Math.min(e,Math.max(t,s)),Je=Math.PI,zt=(s,t,e)=>(e=oa((e-s)/(t-s),0,1),e*e*(3-2*e)),S_=s=>{let t=parseInt(s.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return[e(t>>16),e(t>>8&255),e(t&255)]},Ee=(s,t,e)=>{s.r+=(t[0]-s.r)*e,s.g+=(t[1]-s.g)*e,s.b+=(t[2]-s.b)*e},Ws=(s,t)=>{s.r=t[0],s.g=t[1],s.b=t[2]},he=Object.fromEntries(Object.entries({g1:"#6d8a38",g2:"#93a64a",g3:"#4f6d33",dry:"#a89a5a",dirt:"#a68a63",dirt2:"#8d7350",asp:"#54555a",asp2:"#6b6b6c",line:"#e6e2d6",rock:"#8a8478",forest:"#456238",forest2:"#5f7d3e",far:"#7f98a0",paddy:"#7fa045",sand:"#b79f78",mud:"#7a6146"}).map(([s,t])=>[s,S_(t)])),w_=s=>{let t=[],e=0;for(let n=1;n<s.length;n++){let[i,r]=s[n-1],[o,a]=s[n],l=Math.hypot(o-i,a-r);t.push([i,r,(o-i)/l,(a-r)/l,l,e]),e+=l}return(n,i)=>{let r=1e9,o=0;for(let[a,l,c,h,u,f]of t){let p=oa((n-a)*c+(i-l)*h,0,u),g=Math.hypot(n-a-c*p,i-l-h*p);g<r&&(r=g,o=(f+p)/e)}return[r,o]}},Er=(s,t,e,n)=>{let i=w_(s);return(r,o)=>{let[a,l]=i(r,o),c=a-t/2;return c>1?null:{sd:c,g:e+(n-e)*l}}},Vn=(s,t,e,n,i,r=0)=>{let o=Math.cos(r),a=Math.sin(r);return(l,c)=>{let h=Math.abs((l-s)*o-(c-t)*a)-e/2,u=Math.abs((l-s)*a+(c-t)*o)-n/2,f=h>0&&u>0?Math.hypot(h,u):Math.max(h,u);return f>1?null:{sd:f,g:typeof i=="function"?i(l,c):i}}},Tr=(s,t,e,n,i=.16)=>(r,o)=>{let a=Math.atan2(o-t,r-s),l=Math.hypot(r-s,o-t),c=e*(1+i*Math.sin(a*2+.6)+i*.6*Math.sin(a*3+2)),h=l-c;return h>1?null:{sd:h,g:typeof n=="function"?n(h):n}};var Rr=(s,t,e,n,i,r)=>{let o=Math.hypot(s,t);return zt(e,n,o)*i*(.35+1.1*Ut(s*.013+r,t*.013+r*2))+zt(e,e+40,o)*2.5*Ut(s*.05,t*.05+r)},Xs=(s,t,e,n,i,r)=>{let o=Math.hypot(t,e),a=zt(i,r,o);if(a>0){let l=Ut(t*.21,e*.21),c=Ut(t*.06+4,e*.06);Ee(s,he.forest,a*.9),Ee(s,l>.5?he.forest2:he.g3,a*Math.abs(l-.5)*1.4),Ee(s,he.forest2,a*c*.4),s.grass*=1-a}},Cr=(s,t,e,n=.3)=>{Ws(s,he.g1),Ee(s,he.g2,Ut(t*.35,e*.35)),Ee(s,he.dry,n*Ut(t*.9+3,e*.9)),s.grass=.55+.45*Ut(t*.5+9,e*.5)},If=s=>8.3+.35*Math.sin(s*.2),A_={yard:{sky:"dawn",amb:"birds",base:(s,t)=>{let e=Math.abs(s-If(t)),n=.07*(Ut(s*.35,t*.35)-.5)-1.05*(1-zt(.45,1.25,e));if(s>10.5){let i=zt(10.8,12.5,s)*(1-zt(40,60,s)),r=Math.min(Math.abs((s+200)%11-5.5),Math.abs((t+200)%9-4.5));n+=i*(-.55+.42*(1-zt(.25,.6,r)))}return n+Rr(s,t,42,150,34,3)},look:(s,t,e,n)=>{Cr(n,s,t);let i=Ut(s*.5,t*.5)*2.4,r=1-zt(4.2,6.6,Math.hypot(s*.82+1.5,(t+3.4)*1)+i*.8),o=1-zt(.8,1.7,Math.abs(t-12.4-Math.sin(s*.08)*1.5)+i*.15),a=Math.max(r,o);Ee(n,Ut(s*1.3,t*1.3)>.5?he.dirt:he.dirt2,a*.9),n.grass*=1-a*1.25;let l=Math.abs(s-If(t));if(l<1.1&&(Ee(n,he.mud,1-zt(.5,1.1,l)),n.grass*=zt(.6,1.2,l)),s>11&&s<60){let c=zt(11,12.5,s);Ee(n,he.paddy,c*.7),n.grass*=1-c*.6}Xs(n,s,t,e,40,62)},set:[["house",-4.2,-13.2,0,1],["jars",3.6,-11.6,.3,1],["green",-15.5,7,Je/2,1],["pole",-11.4,11.2,.05,1],["pole",11.6,11.2,.05,1],["pole",34,11.2,.05,1],["pole",-34,11.2,.05,1],["oak",-11.5,-6.8,0,1.15],["persim",6.4,-10.8,1,.95],["oak",-16,-16,2,1.4],["pine",9.8,-17,0,1.2],["pine",-21,-13,1,1.4],["pine",14,-21,3,1.5],["oak",2,-21,4,1.5],["bench",-10.6,-2.8,.5,1],["house2",30,-20,-.6,1],["house2",-32,22,2.2,1],["oak",24,20,1,1.3],["pine",-26,26,2,1.5]],fence:[[-10.4,-9.2,-9.4,-9.2],[-.2,-9.6,5,-9.6]],woods:[42,80,3],stand:[-9.6,-1.2,.3]},site:{sky:"noon",amb:"city",base:(s,t)=>{let e=t>13?zt(13,14,t)*.12:0;return .1*(Ut(s*.25,t*.25)-.5)*(1-zt(12,14,t))+e+zt(18,26,-s)*2.2*(.5+.7*Ut(s*.1,t*.1))+Rr(s,t,90,190,30,8)},look:(s,t,e,n)=>{Ws(n,he.dirt),Ee(n,he.dirt2,Ut(s*.4,t*.4)),Ee(n,he.sand,Ut(s*.13+7,t*.13)*.7),n.grass=0;let i=Ut(s*.12+2,t*.12+5);i>.6&&(Ee(n,he.g2,(i-.6)*1.6),n.grass=(i-.6)*2),t>13.2&&t<21&&(Ws(n,he.asp),n.grass=0),Xs(n,s,t,e,80,110)},set:[["apt",-4,-30,0,1],["apt",26,-36,.1,1],["aptframe",-34,-26,.2,1],["cont",-15,-8.5,.25,1],["cont2",-15.6,-4.9,.18,1],["barr",8,12.6,0,1],["barr",4.5,12.6,0,1],["barr",1,12.6,0,1],["barr",-2.5,12.6,0,1],["barr",-6,12.6,0,1],["cone",11,12.4,0,1],["pipes",14.6,-3,1.3,1],["pole",18,22.4,0,1],["pole",-8,22.4,0,1],["pole",44,22.4,0,1],["apt",50,44,3,1],["apt",8,52,3.14,1]],fence:[],woods:[90,120,2],stand:[-12.6,-2.4,.2]},pass:{sky:"gold",amb:"birds",base:(s,t)=>{let e=Math.sin(s*.045)*4*zt(14,40,Math.abs(s)),n=t-e,i=.05*(Ut(s*.4,t*.4)-.5);return n<-5&&(i+=Math.min(60,(-5-n)*.72+1.3*zt(-5,-8,n))*(.8+.45*Ut(s*.07,t*.07))),n>6.5&&(i-=Math.min(22,(n-6.5)*.62)*(.85+.3*Ut(s*.09+3,t*.09))),i+zt(60,130,n)*55*(.5+.9*Ut(s*.015+4,t*.015))},look:(s,t,e,n)=>{Cr(n,s,t,.5);let i=Math.sin(s*.045)*4*zt(14,40,Math.abs(s)),r=t-i;if(r>-3.2&&r<4?(Ws(n,he.asp),Ee(n,he.asp2,Ut(s*.6,t*.6)),n.grass=0,Math.abs(r-.4)<.1&&(s+300)%4<2.4&&Ws(n,he.line),(Math.abs(r+2.9)<.08||Math.abs(r-3.7)<.08)&&Ws(n,he.line)):r>-5.4&&r<6.8&&(Ee(n,he.dirt,.75),n.grass*=.25),r<-5||r>7){let o=Ut(s*.3,t*.3);o>.68&&(Ee(n,he.rock,(o-.68)*3),n.grass*=.3)}Xs(n,s,t,e,24,44)},set:[["rail",-20,5,0,1],["rail",-16,5,0,1],["rail",16,5,0,1],["rail",20,5,0,1],["rail",24,5.2,0,1],["rail",-24,4.8,0,1],["pine",-14,-11,0,1.1],["pine",15,-12,1,1.3],["pine",6,-19,2,1.4],["pine",-8,-21,3,1.5],["oak",20,-10.5,1,1.1],["pine",-21,-14,4,1.2],["pine",-14,14,1,1.2],["oak",14,13.5,0,1.2],["pine",24,16,2,1.4],["pine",-24,18,2,1.4],["sign",-13,-4.4,0,1]],fence:[],woods:[24,70,7],stand:[-13.2,5.4,1.2]},tomb:{sky:"gold",amb:"birds",base:(s,t)=>{let e=.08*(Ut(s*.3,t*.3)-.5);for(let[n,i,r,o]of[[-24,-20,11,6.5],[4,-27,13,8],[27,-14,9,5],[-30,12,8,4.4],[32,20,10,5.5]]){let a=Math.hypot(s-n,t-i)/r;a<1&&(e+=o*(1-a*a)**1.4*1.05)}return e+Rr(s,t,60,160,36,12)},look:(s,t,e,n)=>{Cr(n,s,t,.15),Ee(n,he.g2,.35);let i=1-zt(4.6,6.2,Math.max(Math.abs(s),Math.abs(t+.5))+Ut(s,t)*.8);Ee(n,Ut(s*.9,t*.9)>.5?he.dirt:he.dirt2,i),n.grass*=1-i*1.2,Xs(n,s,t,e,58,85)},set:[["tent",-6.4,-6.6,.3,1],["table",-6.4,-6.4,.3,1],["tent",7.6,-7.4,-.2,1],["pine",-13,-9,0,1.3],["pine",14,-11,1,1.4],["pine",17,6,2,1.2],["pine",-16,4,2,1.5],["oak",12,15,0,1.3],["pine",-11,16,5,1.2],["cherry",10.4,2.6,0,1],["cherry",-11,-1.4,3,.9]],fence:[],woods:[60,95,3],stand:[-7.2,-3.4,.5]},dam:{sky:"dusk",amb:"birds",base:(s,t)=>{let e=Math.abs(t+5.2),n=1-zt(20,30,Math.abs(s)),i=.06*(Ut(s*.4,t*.4)-.5);t<-5.2&&(i=-1.2*zt(-6,-10,t)*n+i);let r=2.3*(1-zt(1.3,4.2,e));if(i=Math.max(i,i*.2+r),t>4&&(i-=.5*zt(4,7,t)),t>9){let o=Math.min(Math.abs((s+200)%12-6),Math.abs((t+200)%9-4.5));i+=.35*(1-zt(.3,.7,o))*zt(9,10,t)*(1-zt(50,60,t))}return i+=zt(18,40,Math.abs(s))*9*(.5+Ut(s*.03,t*.03))*(1-zt(0,30,t)*.75),i+Rr(s,t,60,160,40,21)},look:(s,t,e,n)=>{Cr(n,s,t),t<-8&&Math.abs(s)<24&&(Ee(n,he.mud,.8),n.grass*=.1),t>7.5&&t<60&&(Ee(n,he.paddy,zt(7.5,9.5,t)*.75),n.grass*=.5);let i=1-zt(.9,1.6,Math.abs(t+5.2));Ee(n,he.dirt,i*.8),n.grass*=1-i,Xs(n,s,t,e,32,60)},set:[["house2",-22,26,2.6,1],["house2",20,32,-2.5,1],["house",0,46,Je,1],["green",25,17,.2,1],["oak",-19.5,4,0,1.4],["pine",21,-2,0,1.4],["pine",-24,-5,2,1.6],["pine",26,7,1,1.3],["pole",-14,21,0,1],["pole",9,21,0,1],["pole",32,21,0,1],["oak",14.5,9.6,2,1]],fence:[],woods:[36,80,5],stand:[-9,.8,.9]}},ra=(s,t,e,n,i=.6,r=0)=>o=>{for(let a=0;a<o.N;a++){let l=o.X(a%o.n),c=o.X(a/o.n|0),h=Math.hypot(l-s,c-t)/(e*(.85+.3*Ut(l*.8,c*.8)));if(h<1){let u=n*(1-h)*1.1;o.l[a]+=u,o.h[a]+=u,o.tone[a]=i,o.wet[a]=r,o.dug[a]=1}}},E_=(s,t,e)=>n=>{for(let i=0;i<n.N;i++){let r=n.X(i%n.n),o=n.X(i/n.n|0),a=s(r,o);a>0&&(n.l[i]+=a,n.h[i]+=a,n.tone[i]=t+.5*Ut(r,o),n.wet[i]=e,n.dug[i]=1)}},cn=12,qs=[{id:"ditch",place:"yard",tier:1,c:.15,at:[4.1,-3.1,-Je/2],pay:180,par:150,assist:!0,water:{fill:[2.7,0,1.5,-.1],out:!0},base:(s,t)=>-.36*(1-zt(.9,1.7,Math.hypot(s-2.6,(t-.1)*1.1))),gem:[["coin",5.3,.58,.26]],steps:[{k:"dig",plan:Er([[3.8,.2],[5.4,.6],[7.35,.5]],.78,-.42,-.62),tol:.1,need:.86},{k:"drain",at:[2.6,.1],d:.1,cam:[3.2,.3]}]},{id:"truck",place:"yard",tier:1,c:.15,at:[.6,-1.4,.4],pay:240,par:170,pre:[ra(3.5,-.9,2.3,1.45,.4)],base:()=>0,gem:[["marble",3.5,-.9,-.3]],truck:{id:"pickup",x:.4,z:2.3,yaw:Je},steps:[{k:"load",v:1.15,n:2}]},{id:"jars",place:"yard",tier:1,c:.15,at:[1.2,-3,-Je/2],pay:320,par:260,assist:!0,gem:[["spoon",1.9,.6,.45]],obj:[["jar",-1.9,-2.2],["jar",-1.9,-1.1],["jar",-1.9,0]],steps:[{k:"dig",plan:Vn(1.3,.3,2.5,1.15,-.62),tol:.12,need:.85},{k:"place",o:[0,1,2],at:[[.55,.3],[1.3,.3],[2.05,.3]],r:.36},{k:"fill",plan:Vn(1.3,.3,2.5,1.15,-.02),tol:.17,need:.72}]},{id:"pond",place:"yard",tier:1,c:.15,at:[2,-3.6,-Je/2],pay:420,par:270,assist:!0,gem:[["shoe",2.6,.9,.5]],steps:[{k:"dig",plan:Tr(2,.6,1.5,s=>-.3-.35*zt(-.45,-.75,s),.14),tol:.12,need:.85},{k:"pour",src:[2,.6,.35,.16],at:[2,.6],d:.5,cam:[2,.6],who:"duck"}]},{id:"pipe",place:"site",tier:2,c:.2,at:[.5,-4.8,-Je/2],pay:700,par:320,pipe:{a:[-8,1],b:[10,1],y:-1.1,r:.13,leak:1.2},gem:[["bottle",-.3,1,.65]],obj:[["pipeseg",-4.4,-2.6]],steps:[{k:"dig",plan:Vn(1.2,1,3.6,1.4,-.95),tol:.16,need:.84},{k:"place",o:[0],at:[[1.2,1]],r:.5,fix:!0},{k:"fill",plan:Vn(1.2,1,3.6,1.4,-.05),tol:.24,need:.7}]},{id:"road",place:"site",tier:2,c:.2,at:[.2,-5.4,-Je/2],pay:850,par:300,tool:"breaker",slab:[.3,.2,6.6,4.2],gem:[],hollow:[.3,.3,1.2],obj:[["mailbox",.3,.3,-1.25]],steps:[{k:"break",plan:Vn(.3,.2,6.6,4.2,NaN),need:.92},{k:"dig",tool:"bucket",plan:Tr(.3,.3,1.5,-.85,.08),tol:.22,need:.78},{k:"place",o:[0],at:[[-4.6,-3.6]],r:.8,story:!0}]},{id:"tree",place:"site",tier:2,c:.2,at:[.4,-4.6,-Je/2],pay:950,par:260,gem:[["acorn",2.6,1.6,.8]],obj:[["treeball",-4.8,-1.4]],sky:"gold",steps:[{k:"dig",plan:Tr(2,1.2,1.45,-.95,.03),tol:.18,need:.84},{k:"place",o:[0],at:[[2,1.2]],r:.55},{k:"fill",plan:Tr(2,1.2,1.45,-.02,.03),tol:.26,need:.72,who:"petal"}]},{id:"rocks",place:"pass",tier:2,c:.2,at:[-.5,.2,Je/2],base:(s,t)=>-(1-zt(5,8,Math.abs(s)))*Math.max(0,-5-t)*.3,pay:1150,par:300,gem:[["fossil",1.8,-3.9,.3]],obj:[["rock1",-5.2,1.8],["rock2",-3.4,3.1],["rock3",-1.2,3.7],["rock1",1.4,3.4],["rock2",3.6,2.4]],steps:[{k:"dig",plan:Er([[-3.9,-3.9],[4,-3.9]],1.2,-.42,-.42),tol:.16,need:.84},{k:"place",tool:"grab",o:[0,1,2,3,4],at:[[-3.1,-3.9],[-1.55,-3.9],[0,-3.9],[1.55,-3.9],[3.1,-3.9]],r:.75}]},{id:"slide",place:"pass",tier:3,c:.26,at:[-8.6,.4,0],pay:1700,par:330,sky:"rain",gem:[["whistle",1.2,.2,-.6]],pre:[E_((s,t)=>2.5*(1-zt(1.2,5.2,Math.hypot(s-.6,(t+2.2)*.72)))*(.75+.5*Ut(s*.7,t*.7)),.8,.5)],steps:[{k:"dig",plan:Vn(.8,.4,9.4,6.6,(s,t)=>.05),tol:.26,need:.86,clear:!0},{k:"pass",who:"bus"}]},{id:"flood",place:"pass",tier:3,c:.26,at:[1.6,-1.6,-.6],pay:2100,par:200,sky:"rain",flat:!0,gem:[["bowl",7.2,1.6,.8]],base:"flood",flood:{src:[-9,-9,1.1,.36],danger:[-9.5,9.5],max:.12},steps:[{k:"dig",plan:Er([[-5,.4],[2,2],[9.2,2.2]],1.8,-.4,-.9),tol:.3,need:.74,flood:!0},{k:"safe",cam:[2,2.2]}]},{id:"tomb",place:"tomb",tier:1,c:.12,at:[.2,-3.4,-Je/2],pay:2600,par:330,tool:"flat",soft:!0,rel:[["pot",-1.2,.3,.33],["jade",.2,1.1,.36],["mirror",1.4,.2,.36],["bell",.8,-.5,.33],["crown",.1,.35,.47]],steps:[{k:"dig",plan:Vn(.1,.35,3.8,2.6,-.24),tol:.09,need:.84},{k:"relic",plan:Vn(.1,.35,3.8,2.6,-.4)}]},{id:"dam",place:"dam",tier:3,c:.27,at:[1.2,.8,Je/2],pay:4200,par:420,gem:[["capsule",2.4,4.4,.7]],base:"gap",pre:[ra(-7.4,-.6,3.4,2.3,.7),ra(8.6,-.4,3.4,2.3,.9)],obj:[["gate",-5.2,5.4]],steps:[{k:"fill",plan:Vn(0,-5.2,5.4,2.5,1.75),tol:.4,need:.74,raise:!0},{k:"dig",plan:Er([[1.2,-1.2],[1.8,3.4],[2.6,8.4]],1.7,-.75,-1.05),tol:.26,need:.82},{k:"place",o:[0],at:[[1.2,-1.4]],r:.8,face:0},{k:"open",src:[1.2,-1,.5,1.4],at:[2.6,9.2],d:.14,cam:[1.9,4.6]}]}],T_={flood:(s,t)=>{let e=.55+.1*Ut(s*.4,t*.4),n=Math.max(0,1-Math.hypot((s+9)/5.2,(t+5)/9.2));return e-=2.3*zt(0,.75,n),e-=.75*(1-zt(1,3.4,Math.hypot(s+9.3,Math.max(0,1.5-t))))*zt(0,6,t),s>8.4&&(e-=1.6*zt(8.4,11,s)),e+=5*zt(-10,-17,t)*(1-Math.max(0,1-Math.hypot((s+9)/3,0))),e}},R_={flood:{base:(s,t)=>{let e=Math.max(Math.abs(s),Math.abs(t));return T_.flood(oa(s,-19,19),oa(t,-19,19))-(t>14?.5*zt(14,20,t):0)+zt(17,50,-t)*18*(.6+.6*Ut(s*.04,t*.04))+zt(26,70,Math.abs(s))*16*Ut(s*.03,t*.03+5)+Rr(s,t,60,160,36,30)},look:(s,t,e,n)=>{Cr(n,s,t,.4);let i=1-zt(.9,1.7,Math.abs(t+1.6-s*.05)+Ut(s,t)*.5);s>-4&&s<8&&(Ee(n,he.dirt2,i*.8),n.grass*=1-i),Math.hypot((s+9)/5.2,(t+5)/9.2)<.75&&(Ee(n,he.mud,.7),n.grass*=.2),s>10.5&&(Ee(n,he.mud,.5),n.grass*=.5),Xs(n,s,t,e,26,50)},set:[["house",-8,22.5,Je,1],["house2",-20,24,2.8,1],["house2",4.6,25,3.3,1],["green",-22,11,.2,1],["oak",1,19.5,0,1.2],["persim",-13.6,19,0,1],["pole",-26,18,0,1],["pole",-3,18,0,1],["pole",20,18,0,1],["pine",4,-14,1,1.3],["pine",14,-15,2,1.5],["pine",-17.5,-12,2,1.3],["pine",24,2,2,1.4],["oak",20,12,0,1.2],["jars",-3,19.6,Je,1]],fence:[[-14.5,18.2,-4.5,18.2]],woods:[30,80,6],stand:[4.4,13.8,2.2],sky:"rain",amb:"rain"}},C_=(s,t)=>1.95*(1-zt(1.7,3,Math.abs(s+.2*Math.sin(t))))*(1-zt(3.6,4.6,Math.abs(t+5.2))),Pf=s=>{let t=R_[s.base]||A_[s.place],e=typeof s.base=="function"?s.base:s.base==="gap"?(r,o)=>{let a=t.base(r,o);return-Math.min(C_(r,o),Math.max(0,a-.15))}:null,n=s.at,i=(r,o)=>t.base(r,o);return{P:t,base:e?(r,o)=>i(r,o)+e(r,o):i,look:t.look,at:n}},Ii=(s=new Date)=>s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate(),Lf=s=>{let t=s%2147483647,e=()=>(t=t*48271%2147483647)/2147483647;for(let u=0;u<6;u++)e();let n=["ditch","pond","truck","hole"][Math.floor(e()*4)],i=1+Math.floor(e()*3),r=[0,1,1.6,2.6][i],o=n==="truck"?"yard":["yard","site","tomb"][Math.floor(e()*3)],a=["dawn","noon","gold","dusk","rain"][Math.floor(e()*5)],l=[0,.15,.2,.26][i],c=(.4+.25*e())*r**.8,h={id:"daily",kind:n,place:o,tier:i,c:l,sky:a,at:[1.6,-3.4*r**.9,-Je/2],pay:300*i,par:240,assist:!1,steps:[],gem:[]};return n==="ditch"&&h.steps.push({k:"dig",plan:Er([[1.4-2.6*r**.8,.4+e()],[1.4,.2+e()],[1.4+2.4*r**.8,.4+e()]],.85*r**.85,-c*.8,-c),tol:.11*r**.6,need:.85}),n==="pond"&&h.steps.push({k:"dig",plan:Tr(1.6,.6*r,1.35*r**.85,-c,.1+.1*e()),tol:.12*r**.6,need:.85},{k:"pour",src:[1.6,.6*r,.4,.16*r*r],at:[1.6,.6*r],d:c*.7,cam:[1.6,.6*r],who:"duck"}),n==="hole"&&h.steps.push({k:"dig",plan:Vn(1.6,.6*r,2.4*r**.8,1.5*r**.8,-c*1.15,e()-.5),tol:.12*r**.6,need:.85}),n==="truck"&&(h.tier=1,h.c=.15,h.at=[.6,-1.4,.4],h.pre=[ra(3.5,-.9,2.3,1.45,.4+e())],h.truck={id:"pickup",x:.4,z:2.3,yaw:Je},h.steps.push({k:"load",v:1.15,n:2})),h.drain=o==="yard",h},$i={big:[380,1],hyd:[650,2],track:[1300,4],sensor:[1800,5],detect:[1400,4],lamp:[1100,3],hyd2:[4200,8],paint:[900,2]},Pi=["coin","marble","spoon","shoe","bottle","mailbox","acorn","fossil","whistle","bowl","pot","jade","mirror","bell","crown","capsule"];var Li=Math.PI,Ys=(s,t,e)=>Math.min(e,Math.max(t,s)),I_=[null,{ax:.5,ay:.78,L1:1.85,L2:1.1,L3:.52,bw:.52,tl:1.62,tw:.24,th:.4,g:.74,ns:34,s:1,cap:.17,bite:.21,eye:[.02,1.62,0],bz:0},{ax:.72,ay:1.2,L1:3,L2:1.65,L3:.85,bw:.82,tl:2.35,tw:.4,th:.62,g:1.5,ns:36,s:1.6,cap:.5,bite:.32,eye:[.2,2.2,-.56],bz:0},{ax:.55,ay:1.95,L1:5.4,L2:2.85,L3:1.4,bw:1.3,tl:4.2,tw:.6,th:.95,g:2.35,ns:44,s:2.6,cap:1.5,bite:.5,eye:[1.05,3.05,-.87],bz:.34}],aa=[[.1,.02],[.2,.55],[.31,.61],[.48,.62],[.64,.54],[.77,.4],[.88,.22],[.97,.05]],P_=s=>{for(let t=1;t<aa.length;t++)if(s<=aa[t][0]){let[e,n]=aa[t-1],[i,r]=aa[t];return n+(r-n)*(s-e)/(i-e)}return 0},la=9,hi=7,ca=class{constructor(t,e){this.W=t,this.tier=e;let n=this.D=I_[e],i=t.models["exc"+e],r=()=>new Ae,o=f=>i.getObjectByName(`exc${e}__${f}`),a=f=>{let p=o(f);if(!p)return null;let g=r(),v=p.clone();return g.add(v),g.name=f,g};this.root=r(),this.top=r(),this.root.add(this.top),this.parts={};for(let f of["under"])this.root.add(this.parts[f]=a(f));for(let f of["body","roof","man","boom","arm","cbb","cbr","cab","car","ckb","ckr","l1","l2"])this.top.add(this.parts[f]=a(f));if(n.bz)for(let f of["cbb","cbr"]){let p=this.parts[f],g=p.children[0].clone();p.children[0].position.z-=n.bz,g.position.z+=n.bz,p.add(g)}this.tip=r(),this.top.add(this.tip),this.tools={};for(let f of["bucket","big","flat","breaker","grab","jaw1","jaw2"]){let p=a(f);p&&(p.visible=!1,this.tools[f]=p,this.tip.add(p))}this.wheels=[];for(let f of[-1,1])for(let p of[-1,1]){let g=a("wheel");g.position.set(p*(n.tl/2-n.th*.42-.02),n.th*.5,f*n.g/2),this.root.add(g),this.wheels.push(g),g.q=f}let l=t.bake(o("shoe"));this.shoes=new ii(l,t.M,n.ns*2),this.shoes.frustumCulled=!1,this.shoes.castShadow=this.shoes.receiveShadow=!0,this.root.add(this.shoes),this.roll=[0,.3],this.m4=new Ft,this.tracks();let c=new _e,h=la*hi,u=[];this.sp=new Float32Array(h*3),this.sc=new Float32Array(h*4).fill(1);for(let f=0;f<la-1;f++)for(let p=0;p<hi-1;p++){let g=f*hi+p;u.push(g,g+hi,g+1,g+1,g+hi,g+hi+1)}c.setIndex(u),c.setAttribute("position",new Wt(this.sp,3)),c.setAttribute("color",new Wt(this.sc,4)),c.setAttribute("normal",new Wt(new Float32Array(h*3),3)),this.soil=new fe(c,t.soilM),this.soil.frustumCulled=!1,this.soil.castShadow=this.soil.receiveShadow=!0,this.tip.add(this.soil),this.fill=-1,this.setFill(0,.5),this.root.traverse(f=>{f.isMesh&&f!==this.soil&&(f.material=t.M,f.castShadow=f.receiveShadow=!0)}),this.use("bucket"),this.paint=null,this.jaw=0,this.w=n.bw,this.al=0,this.ga=0,this.be=0,this.lean=0}use(t){this.tool=t;for(let e in this.tools)this.tools[e].visible=e===t||t==="grab"&&e.startsWith("jaw");this.soil.visible=t==="bucket"||t==="big"||t==="flat",this.w=this.D.bw*(t==="big"?1.28:t==="flat"?1.6:1),this.fill=-1,this.setFill(0,.5)}tracks(){let t=this.D,e=t.th*.5-.012,n=t.tl/2-t.th*.42-.02,i=4*n+2*Li*e,r=this.m4,o=r.elements;for(let a=0;a<2;a++)for(let l=0;l<t.ns;l++){let c=((l/t.ns*i+this.roll[a])%i+i)%i,h,u,f;c<2*n?(h=-n+c,u=t.th*.5-e,f=0):c<2*n+Li*e?(f=(c-2*n)/e,h=n+e*Math.sin(f),u=t.th*.5-e*Math.cos(f)):c<4*n+Li*e?(h=n-(c-2*n-Li*e),u=t.th*.5+e,f=Li):(f=Li+(c-4*n-Li*e)/e,h=-n+e*Math.sin(f),u=t.th*.5-e*Math.cos(f));let p=Math.cos(f),g=Math.sin(f);o[0]=p,o[1]=g,o[2]=0,o[4]=-g,o[5]=p,o[6]=0,o[8]=0,o[9]=0,o[10]=1,o[12]=h,o[13]=u,o[14]=(a?1:-1)*t.g/2,o[15]=1,this.shoes.setMatrixAt(a*t.ns+l,r)}this.shoes.instanceMatrix.needsUpdate=!0}creep(t,e){this.roll[0]-=t,this.roll[1]-=e;let n=this.D.th*.42;for(let i of this.wheels)i.rotation.z-=(i.q<0?t:e)/n;this.tracks()}setFill(t,e,n=0){if(Math.abs(t-this.fill)<.004&&Math.abs(e-this.tn)<.05)return;this.fill=t,this.tn=e;let i=this.D.L3*(this.tool==="flat"?.96:1),r=this.tool==="flat"?.78:1,o=this.w*.485,a=this.sp,l=this.sc,c=this.W.soilColor(e,n),h=Math.min(1,Math.pow(t,.7)*1.12),u=Ys((t-.3)/.7,0,1);for(let p=0;p<la;p++)for(let g=0;g<hi;g++){let v=p*hi+g,m=.1+.86*p/(la-1),d=-1+2*g/(hi-1),_=P_(m)*r,x=Math.sin(p*12.9+g*78.2)*43.7%1,y=Math.sin(Li*Ys((m-.06)/.92,0,1))*(1-.55*d*d),A=_*(1-h)+.04*h-u*.3*y+x*.028*h;a[v*3]=m*i,a[v*3+1]=A*i,a[v*3+2]=d*o;let S=.82+.25*Math.abs(x);l[v*4]=c.r*S,l[v*4+1]=c.g*S,l[v*4+2]=c.b*S}let f=this.soil.geometry;f.attributes.position.needsUpdate=f.attributes.color.needsUpdate=!0,f.computeVertexNormals(),this.soil.visible=t>.015&&this.tool!=="breaker"&&this.tool!=="grab"}solve(t,e,n){let i=this.D,r=t-i.ax,o=e-i.ay,a=Math.hypot(r,o),l=Math.abs(i.L1-i.L2)+.25*i.L2,c=(i.L1+i.L2)*.985,h=Ys(a,l,c);h!==a&&(r*=h/a,o*=h/a,a=h);let u=Math.atan2(o,r)+Math.acos(Ys((i.L1*i.L1+a*a-i.L2*i.L2)/(2*i.L1*a),-1,1)),f=Ys(u,-.75,1.15),p=i.ax+i.L1*Math.cos(f),g=i.ay+i.L1*Math.sin(f),v=Math.atan2(i.ay+o-g,i.ax+r-p);this.al=f,this.ga=v,this.be=n,this.qx=p+i.L2*Math.cos(v),this.qy=g+i.L2*Math.sin(v),this.ex=p,this.ey=g}link(t,e,n,i,r,o){let a=Math.atan2(o-i,r-n);t.position.set(n,i,0),t.rotation.z=a,e.position.set(r,o,0),e.rotation.z=a}pose(){let t=this.D,e=this.parts,{al:n,ga:i,be:r}=this,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=t.L1,u=t.L2,f=t.L3,p=(G,at)=>t.ax+o*G-a*at,g=(G,at)=>t.ay+a*G+o*at,v=(G,at)=>this.ex+l*G-c*at,m=(G,at)=>this.ey+c*G+l*at;e.boom.position.set(t.ax,t.ay,0),e.boom.rotation.z=n,e.arm.position.set(this.ex,this.ey,0),e.arm.rotation.z=i,this.tip.position.set(this.qx,this.qy,0),this.tip.rotation.z=r,this.link(e.cbb,e.cbr,t.ax+.09*h,t.ay-.17*h,p(.42*h,.115*h),g(.42*h,.115*h)),this.link(e.cab,e.car,p(.495*h,.3*h),g(.495*h,.3*h),v(-.215*u,.125*u),m(-.215*u,.125*u));let d=v(.82*u,0),_=m(.82*u,0),x=Math.cos(r),y=Math.sin(r),A=this.qx-y*.34*f,S=this.qy+x*.34*f,E=.52*f,R=.5*f,L=A-d,M=S-_,b=Ys(Math.hypot(L,M),.05,(E+R)*.995),U=(E*E-R*R+b*b)/(2*b),C=Math.sqrt(Math.max(0,E*E-U*U)),P=L/b,Y=M/b,z=d+P*U-Y*C,$=_+Y*U+P*C;if(e.l1.position.set(d,_,0),e.l1.rotation.z=Math.atan2($-_,z-d),e.l2.position.set(A,S,0),e.l2.rotation.z=Math.atan2($-S,z-A),this.link(e.ckb,e.ckr,v(.07*u,.165*u),m(.07*u,.165*u),z,$),this.tools.jaw1){let G=this.jaw*.62;this.tools.jaw1.position.set(.5*f,.16*f,0),this.tools.jaw2.position.set(.5*f,.16*f,0),this.tools.jaw1.rotation.z=-G,this.tools.jaw2.rotation.z=G}e.man.rotation.z=this.lean*.6}};var Tn=Math.PI,ze=(s,t,e)=>Math.min(e,Math.max(t,s)),Di=s=>{for(;s>Tn;)s-=2*Tn;for(;s<-Tn;)s+=2*Tn;return s},Ni=(s,t,e)=>s+ze(t-s,-e,e),Qi=-1.8,Ir=-3.3,Df=-.95,ha=class{constructor(t){this.ev=t,this.out={},this.gear={cap:1,hyd:1,run:1,sensor:!1},this.box={x:0,y:0,z:0}}reset(t,e,n,i,r){this.rig=t,this.D=t.D,this.land=e,this.x=n,this.z=i,this.phi=r,this.yaw=r,this.th=0,this.vth=0;let o=this.D;this.rmin=o.tl/2+o.L3*.75+(t.tier<3?.34:.2)*o.s,this.rmax=o.ax+.93*Math.sqrt((o.L1+o.L2)**2-o.ay*o.ay),this.r=(this.rmin+this.rmax)*.55,this.vr=0,this.y=e.at(n,i),this.pitch=0,this.roll=0,this.lp=0,this.vlp=0,this.phase="free",this.t=0,this.fill=0,this.tone=0,this.wet=0,this.load=0,this.be=Qi,this.hy=.5*o.s,this.obj=null,this.busy=0,this.speed=0,this.push=0,this.poured=0,this.R=[1,0,0,0,1,0,0,0,1],this.fit(1),this.qx=this.r,this.qy=this.y+1,this.step(1/60,{});for(let a=0;a<90;a++)this.step(1/60,{})}get cap(){return this.D.cap*this.gear.cap*(this.rig.tool==="flat"?.8:1)}fit(t){let e=this.D,n=this.land,i=Math.cos(this.phi),r=Math.sin(this.phi),o=e.tl*.42,a=e.g/2,l=(j,vt)=>n.at(this.x+i*j+r*vt,this.z-r*j+i*vt),c=l(o,-a),h=l(o,a),u=l(-o,-a),f=l(-o,a),p=l(0,-a),g=l(0,a),v=Math.max((c+h+u+f)/4,(p+g)/2-.08*e.s),m=Math.atan2((c+h-u-f)/2,2*o),d=Math.atan2((c+u-h-f)/2,2*a);this.y+=(v-this.y)*t,this.pitch+=(ze(m,-.5,.5)-this.pitch)*t,this.roll+=(ze(d,-.4,.4)-this.roll)*t;let _=this.pitch+this.lp,x=this.roll,y=Math.cos(_),A=Math.sin(_),S=Math.cos(x),E=Math.sin(x),R=this.R,L=[i*y,A,-r*y],M=r,b=i,U=-i*A,C=y,P=r*A,Y=M*S-U*E,z=-C*E,$=b*S-P*E,G=U*S+M*E,at=C*S,ft=P*S+b*E;R[0]=L[0],R[1]=G,R[2]=Y,R[3]=L[1],R[4]=at,R[5]=z,R[6]=L[2],R[7]=ft,R[8]=$}world(t,e,n={}){let i=Math.cos(this.th),r=Math.sin(this.th),o=t*i,a=-t*r,l=this.R;return n.x=this.x+l[0]*o+l[1]*e+l[2]*a,n.y=this.y+l[3]*o+l[4]*e+l[5]*a,n.z=this.z+l[6]*o+l[7]*e+l[8]*a,n}localY(t,e){let n=Math.cos(this.th),i=Math.sin(this.th),r=this.R;return(e-this.y-r[3]*t*n+r[5]*t*i)/r[4]}polar(t,e){let n=t-this.x,i=e-this.z;return{r:Math.hypot(n,i),a:Di(Math.atan2(-i,n)-this.phi)}}drive(t,e,n,i){let r=this.D,o=Math.atan2(-e,t),a=Di(o-this.phi),l=1;Math.abs(a)>Tn*(this.dir===-1?.42:.58)&&(l=-1,a=Di(a+Tn)),this.dir=l;let c=ze(a*3,-1,1)*1.15*Math.min(1,1.2/Math.sqrt(r.s))*n*this.gear.run,h=l*n*1.35*Math.sqrt(r.s)*this.gear.run*Math.max(0,Math.cos(a))**3;this.turn(c*i);let u=h*i,f=this.x+Math.cos(this.phi)*u,p=this.z-Math.sin(this.phi)*u;(this.free?this.free(f,p,this):!0)?(this.x=f,this.z=p,this.blk=Math.max(0,(this.blk||0)-i*.6)):(u=0,this.blk=Math.min(4,(this.blk||0)+i),this.bump||this.ev("bump"),this.bump=.4),this.speed=Math.abs(h)+Math.abs(c)*.4;let v=c*i*r.g/2;this.rig.creep(u-v,u+v),this.odo=(this.odo||0)+Math.abs(u)+Math.abs(v);let m=Math.cos(this.phi),d=Math.sin(this.phi),_=r.tl*.4*l;for(let x of[-r.g/2,r.g/2])this.land.press(this.x+m*_+d*x,this.z-d*_+m*x,r.tw*.55,.3)}turn(t){this.phi=Di(this.phi+t),this.th=Di(this.th-t)}phaseTo(t){this.phase=t,this.t=0}step(t,e){let n=this.D,i=this.gear,r=n.s,o=this.land,a=this.rig;this.t+=t,this.speed*=.85,this.bump>0&&(this.bump=Math.max(0,this.bump-t));let l=(a.tier===1?1.45:a.tier===2?1.2:1)*(.75+.25*i.hyd)*(e.slow?.5:1),c=1.75*r**.85*i.hyd*(e.slow?.6:1),h=this.phase,u=h==="down"||h==="drag"||h==="curl"||h==="hammer",f=0,p=0,g=this.rmax;if(e.aim){let j=this.polar(e.aim.x,e.aim.z),vt=Di(j.a-this.th);f=ze(vt*4.5,-l,l),p=ze((j.r-this.r)*5,-c,c),this.push=e.creep!==!1&&h!=="drag"&&h!=="curl"?j.r>g+.04*r||this.r>g-.03&&Math.abs(vt)<.2&&j.r-Math.hypot(this.aimX-this.x,this.aimZ-this.z)>.12*r?1:j.r<this.rmin+(h==="free"?.22:-.08)*r||h==="lift"&&j.r<g*.9&&a.qx-this.qx>.1*r?-1:0:0}else f=-(e.sx||0)*l,p=(e.sy||0)*c,this.push=h!=="drag"?e.sy>.55&&this.r>=g-.02?1:e.sy<-.55&&this.r<=this.rmin+.02?-1:0:0;if(e.lx!==void 0&&(f=-e.lx*l,p=0),(h==="down"||h==="dump"||h==="set"||h==="grab")&&(f*=.12,p*=.12),h==="curl"&&(f*=.5,p*=.2),h==="hammer"&&(f*=.4,p*=.4),h==="drag"&&(f*=.22),this.vth+=(f-this.vth)*Math.min(1,t*(Math.abs(f)>Math.abs(this.vth)?5:8)),this.th=Di(this.th+this.vth*t),this.yaw=this.phi+this.th,h!=="drag"&&(this.vr+=(p-this.vr)*Math.min(1,t*9),this.r=ze(this.r+this.vr*t,this.rmin,g)),this.pt=this.push?(this.pt||0)+t:0,this.push||(this.es=0),e.dx||e.dz){let j=Math.min(1,Math.hypot(e.dx,e.dz));u||this.drive(e.dx,e.dz,j,t)}else if(this.pt>.3&&!u){this.bump>.35&&(this.esT=(this.esT||0)+t)>.5&&(this.esT=0,this.es=((this.es||0)+1)%5);let j=this.yaw+[0,.9,-.9,1.7,-1.7][this.es||0];this.drive(Math.cos(j)*this.push,-Math.sin(j)*this.push,.75,t)}let v=-.05*this.load+(this.obj?-.02*(this.obj.kg||1):0)-.012*this.fill;if(this.vlp+=((v-this.lp)*90-this.vlp*9)*t,this.lp+=this.vlp*t,this.fit(Math.min(1,t*7)),this.load*=Math.exp(-t*6),e.pro)return this.pro(t,e,r);let m=this.world(this.r,0,this.box),d=m.x,_=m.z,x=o.at(d,_),y=this.top?Math.max(x,this.top(d,_)):x,A,S=Qi,E=1,R=this.r,L=j=>Math.cos(j)*n.L3,M=j=>Math.sin(j)*n.L3,b=a.tool==="breaker",U=a.tool==="grab";if(h==="free")S=b?-Tn/2-.02:U?-Tn/2:Qi,this.hov=Ni(this.hov??y,y+(b?.62:U?.55:.3)*r,t*3.5*r),A=this.hov,e.press&&this.begin(e,d,_,x);else if(h==="grab"){S=U?-Tn/2:Qi-.4;let j=this.obj;A=Ni(this.hov,j.y+j.h-(U?.3*r:-.1*r),t*2.4*r),this.hov=A,(Math.abs(A-(j.y+j.h-(U?.3*r:-.1*r)))<.02||this.t>2)&&(j.held=!0,j.ox=j.x,j.oz=j.z,this.ev("hook",j),this.phaseTo("lift"))}else if(h==="lift"){S=U?-Tn/2:Qi-.4;let j=this.obj,vt=Math.max(y,this.rimTop?this.rimTop(d,_):y);this.hov=Ni(this.hov,vt+(j.h+.42*r),t*1.7*r*i.hyd),A=this.hov,e.press&&this.t>.35&&(this.phaseTo("set"),this.ev("lower",j))}else if(h==="set"){S=U?-Tn/2:Qi-.4;let j=this.obj,vt=this.floorAt?this.floorAt(j):o.at(j.x,j.z);this.hov=Ni(this.hov,vt+j.h-.05*r,t*1.5*r),A=this.hov,(j.y<=vt+.02||this.t>4)&&(j.held=!1,j.y=vt,this.obj=null,this.hov=A+.2*r,this.phaseTo("free"),this.ev("set",j))}else if(h==="down")S=-1.95,this.hov=Math.max(this.dy,this.hov-t*(e.soft?1.5:3)*r*i.hyd*(x>this.hov?.55:1)),A=this.hov,this.bite(d,_,A,t,.5),(A<=this.dy+.004||this.t>1)&&(this.phaseTo("drag"),this.r0=this.r,this.in_=!1);else if(h==="drag"){let j=this.r0-this.r,vt=this.fill;e.dep&&(this.dy+=e.dep*t*.28*r);let Yt=this.goalY(d,_);Yt!==null&&(this.in_=!0);let tt=this.in_&&Yt===null&&j>.35*r;Yt!==null&&(i.sensor||this.assist)&&(this.dy=Math.max(this.dy,Yt)),this.hov=Ni(this.hov,this.dy,t*1.2*r);let ot=(e.soft?.95:1.55)*r**.8*i.hyd*(1-.45*this.load);this.r=Math.max(this.rmin,this.r-ot*t),S=-1.95-.62*ze(j/(1.6*r),0,1),A=this.hov,this.bite(d,_,A,t,1);let bt=e.dig&&j<2.6*r;(vt>=.995||tt||this.r<=this.rmin+.001||!bt&&j>.75*r||j>3.2*r)&&(this.phaseTo("curl"),this.ev("curl",vt))}else if(h==="curl")S=Ir,this.hov+=t*1*r*i.hyd*ze(this.t*4,.1,1),A=this.hov,this.t<.18&&!e.soft&&this.bite(d,_,A,t,.4),E=1,this.t>.5/i.hyd&&(this.phaseTo(this.fill>.03?"carry":"free"),this.fill<=.03&&this.empty());else if(h==="carry")S=Ir,this.hov=Ni(this.hov,y+.72*r,t*2.1*r*i.hyd),A=this.hov,e.press&&(this.phaseTo("dump"),this.pv=0,this.ev("open"));else if(h==="dump"){if(S=Df,A=this.hov,this.be>-2.35&&this.fill>0){let j=Math.min(this.fill,t*2.6*i.hyd);this.fill-=j;let vt=this.tipAt||(this.tipAt={});this.world(this.rig.qx+L(this.be)*.7,this.rig.qy+M(this.be)*.7,vt),this.ev("pour",{x:vt.x,y:vt.y,z:vt.z,v:j*this.cap,tone:this.tone,wet:this.wet}),this.fill<=.002&&(this.fill=0)}this.fill<=0&&this.t>.42/i.hyd&&(this.phaseTo("free"),this.ev("empty"))}else if(h==="hammer"){S=-Tn/2-.02;let j=this.hardTop?this.hardTop(d,_):x;this.hov=Ni(this.hov,j-.02,t*2.6*r),A=this.hov,A<=j+.03&&(this.load=Math.min(1,this.load+t*5),this.ham=(this.ham||0)-t,this.ham<=0&&(this.ham=.085,this.vlp+=.12,this.ev("hit",{x:d,y:j,z:_}))),e.dig||this.phaseTo("free")}let C=(h==="dump"?7.5:h==="curl"?5.6:6)*i.hyd;this.be=Ni(this.be,S,t*C*(.4+Math.min(1,Math.abs(S-this.be))));let P=this.be,Y=ze((P-Ir)/(Qi-Ir),0,1),z=b||U?1.55:1,$=R-L(P)*(b?0:Y),G=this.localY(R,A),at=G-M(P)*Y*z+(1-Y)*.1*n.L3;b&&($=R-.16*n.L3),U&&($=R-.16*n.L3),this.obj&&!U&&($=R),h==="hammer"&&this.load>.2&&(at+=.02*r*Math.sin(this.t*74));let ft=Math.min(1,t*(u?26:14));if(this.qx+=($-this.qx)*ft,this.qy+=(at-this.qy)*ft,a.solve(this.qx,this.qy,P),this.aimX=d,this.aimZ=_,this.ground=x,this.obj){let j=this.obj;if(j.held){let vt=this.world(this.rig.qx+(U?.16*n.L3:0),this.rig.qy,this.hk||(this.hk={}));vt.x+=(d-vt.x)*.8,vt.z+=(_-vt.z)*.8,j.vx=(j.vx||0)+((vt.x-j.x)*38-(j.vx||0)*5)*t,j.vz=(j.vz||0)+((vt.z-j.z)*38-(j.vz||0)*5)*t,j.x+=j.vx*t,j.z+=j.vz*t,j.y=A-j.h+(U?.3*r:-.02*r),j.yaw=(j.yaw0??0)+Di(this.yaw-(j.y0w??this.yaw))}}a.lean+=(ze(-this.load*.12+this.vlp*.1,-.2,.2)-a.lean)*Math.min(1,t*8)}pro(t,e,n){let i=this.D,r=this.land,o=this.rig,a=this.gear,l=.62*a.hyd*t/Math.sqrt(n);this.phase="free";let c=ze(o.al+(e.boom||0)*l,-.75,1.1),h=ze(o.ga+(e.arm||0)*l*1.5,c-2.75,c-.5),u=ze(this.be+(e.curl||0)*l*2.9,Ir-.2,Df+.5),f=()=>(this.qx=i.ax+i.L1*Math.cos(c)+i.L2*Math.cos(h),this.qy=i.ay+i.L1*Math.sin(c)+i.L2*Math.sin(h),this.world(this.qx+i.L3*Math.cos(u),this.qy+i.L3*Math.sin(u),this.box)),p=f(),g=r.at(p.x,p.z),v=g-p.y;if(v>0){let m=this.fill<.99?i.bite*1.1:.03;v>m&&(c=Math.min(1.1,c+(v-m)/(i.L1+i.L2)*.9),p=f());let d=this.r;this.r=this.qx+i.L3*Math.cos(u),(this.r<d-1e-4||e.curl<0)&&this.bite(p.x,p.z,p.y,t,1)}if(this.r=ze(this.qx+i.L3*Math.cos(u),this.rmin*.7,this.rmax),this.hov=p.y,o.al=c,o.ga=h,o.be=this.be=u,o.solve(this.qx,this.qy,u),this.aimX=p.x,this.aimZ=p.z,this.ground=g,u>-2.2&&this.fill>0){let m=Math.min(this.fill,t*1.8);this.fill-=m,this.ev("pour",{x:p.x,y:p.y,z:p.z,v:m*this.cap,tone:this.tone,wet:this.wet}),this.fill<.004&&(this.fill=0,this.ev("empty"))}o.lean+=(ze(-this.load*.12,-.2,.2)-o.lean)*Math.min(1,t*8)}goalY(t,e){let n=this.land.goalAt(t,e);return n===n?n:null}begin(t,e,n,i){let r=this.D;if(this.rig.tool==="breaker"){this.phaseTo("hammer"),this.ham=0;return}let o=this.near&&this.near(e,n);if(o){this.obj=o,o.y0w=this.yaw,o.yaw0=o.yaw||0,this.phaseTo("grab"),this.ev("reach",o);return}if(this.rig.tool==="grab"){this.ev("miss");return}let a=i-r.bite*(t.soft?this.rig.tool==="flat"?.5:.34:1)*(this.rig.tool==="flat"&&!t.soft?.45:1),l=this.goalY(e,n);l!==null&&(this.gear.sensor||this.assist)&&(a=Math.max(a,Math.min(i,l))),this.hardAt&&(a=this.hardAt(e,n,a,i,t.soft)),this.dy=a,this.tone=0,this.wet=0,this.phaseTo("down"),this.ev("plunge",{soft:t.soft})}bite(t,e,n,i,r){let o=Math.cos(this.yaw),a=-Math.sin(this.yaw),l=this.land,c=this.D,h=(1-this.fill)*this.cap;if(this.guard&&(n=this.guard(t,e,n)),h<=0)return;let u=l.cut(t,e,-a,o,this.rig.w/2,n,c.L3*.24+l.c*.3,h,this.out);if(u>0){let f=this.fill*this.cap;this.tone=(this.tone*f+this.out.t*u)/(f+u),this.wet=(this.wet*f+l.wet[l.idx(t,e)]*u)/(f+u),this.fill=(f+u)/this.cap;let p=u/i/(c.cap*.95);this.load+=(ze(p,0,1)-this.load)*Math.min(1,i*12),this.ev("dig",{x:t,y:n,z:e,v:u,tone:this.out.t})}}empty(){this.fill=0}};var Lr=(s,t={})=>s.replace(/\{(\w+)\}/g,(e,n)=>t[n]),Pr=s=>Lr(st.won,{n:Math.abs(s).toLocaleString("en-US")}),dh=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,dt=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Se=(s,t,e,n)=>{let i=dt("button",s,t);return i.type="button",i.dataset.id=e,i.onclick=n,i},ph=(s,t=24)=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox",`0 0 ${t} ${t}`),e.setAttribute("aria-hidden","true");let n=document.createElementNS(e.namespaceURI,"path");return n.setAttribute("d",s),e.append(n),e},Nf="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.2L12 18l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z",L_="M6 4h4.2v16H6zM13.8 4H18v16h-4.2z",D_=s=>{let t=dt("span","stars");t.setAttribute("aria-label",s+" / 3");for(let e=0;e<3;e++){let n=ph(Nf);e<s&&n.classList.add("on"),t.append(n)}return t},N_=[0,1,2,3,4,5,6,7,8,9,10,10,10,10,10,11],U_={yard:0,site:1,pass:2,tomb:3,dam:4},k_=(s,t)=>{let e=Math.hypot(s,t),n=e<.14?0:(Math.min(1,e)-.14)/.86/e;return[s*n,t*n]},ua=class{constructor(t,e,n){this.z=dt("div","zone "+e),this.b=dt("div","stk"),this.n=dt("i"),this.b.append(this.n),this.z.append(this.b),t.append(this.z),this.on=n;let i=null,r=0,o=0;this.drop=()=>{i=null,this.b.classList.remove("live"),this.b.style.left=this.b.style.top="",this.n.style.transform="",n(0,0)},this.z.addEventListener("pointerdown",a=>{if(i!==null)return;i=a.pointerId;try{this.z.setPointerCapture(i)}catch{}let l=this.z.getBoundingClientRect();r=a.clientX,o=a.clientY,this.b.style.left=r-l.left+"px",this.b.style.top=o-l.top+"px",this.b.classList.add("live"),a.preventDefault()}),this.z.addEventListener("pointermove",a=>{if(a.pointerId!==i)return;let l=46,c=(a.clientX-r)/l,h=(a.clientY-o)/l,u=Math.hypot(c,h);u>1&&(c/=u,h/=u),this.n.style.transform=`translate(${c*l}px,${h*l}px)`,n(...k_(c,-h))});for(let a of["pointerup","pointercancel","lostpointercapture"])this.z.addEventListener(a,l=>{l.pointerId===i&&this.drop()})}},fa=class{constructor(t){this.root=t;let e=(h,u="div",f=t)=>{let p=dt(u,h);return f.append(p),p};this.inp=null,this.pad=e("pad hide"),this.s1=new ua(this.pad,"l",(h,u)=>{this.inp&&(this.inp.sx=h,this.inp.sy=u)}),this.s2=new ua(this.pad,"r",(h,u)=>{this.inp&&(this.inp.rx=h,this.inp.ry=u)}),this.s1.b.append(dt("small","pl",st.pro.l)),this.s2.b.append(dt("small","pl",st.pro.r)),this.dig=Se("dig",null,"dig"),this.digR=e("","i",this.dig),this.digT=e("","b",this.dig),this.pad.append(this.dig);let n=()=>{this.inp&&(this.inp.hold=!1),this.dig.classList.remove("dn")};this.dig.addEventListener("pointerdown",h=>{if(this.inp){try{this.dig.setPointerCapture(h.pointerId)}catch{}this.inp.press=this.inp.hold=!0,this.dig.classList.add("dn"),h.preventDefault()}});for(let h of["pointerup","pointercancel","lostpointercapture"])this.dig.addEventListener(h,n);this.chips=e("chips","div",this.pad);let i=(h,u)=>{let f=Se("chip",st.chip[h],u,()=>this.onchip?.(u));return this.chips.append(f),f};this.cTool=i("tool","tool"),this.cView=i("view","view"),this.cTrav=i("travel","travel"),this.cSoft=i("soft","soft"),this.hud=e("hud hide");let r=e("tag","div",this.hud);this.jobE=e("","small",r),this.stepE=e("","b",r);let o=e("bar","div",r);this.barF=e("","i",o);let a=e("rt","div",this.hud);this.pauseB=Se("ib",null,"pause",()=>this.onpause?.()),this.pauseB.append(ph(L_)),this.pauseB.setAttribute("aria-label",st.chip.pause),a.append(this.pauseB),this.timeE=e("","span",a),this.staff=e("staff hide"),this.stL=e("","small",this.staff);let l=e("rod","div",this.staff);this.stB=e("ok","i",l),this.stM=e("mk","i",l),this.stN=e("","b",this.staff),this.radE=e("radio hide"),this.radE.setAttribute("role","status"),this.radW=e("","small",this.radE),this.radT=e("","span",this.radE),this.radW.textContent=st.who,this.tipE=e("tip hide"),this.keyE=e("keys hide"),this.keyE.textContent=st.keys,this.danE=e("danger hide"),e("","small",this.danE).textContent=st.water;let c=e("","div",this.danE);this.danF=e("","i",c),this.gemE=e("gemc hide"),this.flashE=e("flash"),this.lb=e("lb"),this.modal=e("modal hide"),this.k={}}set(t,e,n){this.k[t]!==e&&(this.k[t]=e,n(e))}play(t){this.hud.classList.toggle("hide",!t),this.pad.classList.toggle("hide",!t),t?this.close():(this.radio(""),this.tip(""),this.gauge(null),this.s1.drop(),this.s2.drop(),this.gemE.classList.add("hide"),this.keyE.classList.add("hide"))}touch(t){this.root.classList.toggle("mouse",!t)}pro(t){this.root.classList.toggle("pro",t)}keys(t){this.keyE.classList.toggle("hide",!t)}job(t){this.jobN=t}step(t,e,n){this.stepE.textContent=t,this.jobE.textContent=e>1?`${this.jobN}  ${Math.min(e,Math.max(0,n)+1)}/${e}`:this.jobN}pct(t){this.set("pct",Math.round(t*200),e=>{this.barF.style.transform=`scaleX(${e/200})`})}money(){}time(t,e){this.set("t",Math.floor(t),()=>{this.timeE.textContent=dh(t),this.timeE.classList.toggle("late",t>e)})}gauge(t,e,n){if(this.staff.classList.toggle("hide",t==null),t==null)return;let i=1.2,r=Math.max(-.22,Math.min(i-.22,t)),o=t<-e*1.6?2:Math.abs(t)<=e?1:0;this.set("gl",n,()=>{this.stL.textContent=n?st.leftUp:st.left,this.staff.classList.toggle("up",!!n)}),this.set("gm",Math.round(r*100),()=>{this.stM.style.top=(n?(r+.22)/i:1-(r+.22)/i)*100+"%"}),this.set("gb",Math.round(e*100)+(n?1e3:0),()=>{let a=n?.22/i:1-.22/i;this.stB.style.top=(a-e/i)*100+"%",this.stB.style.height=2*e/i*100+"%"}),this.set("gn",o===0?Math.round(t*100):-o,()=>{this.stN.textContent=o===1?st.ok:o===2?st.over:Lr(st.cm,{n:Math.round(t*100)}),this.staff.dataset.s=o})}act(t,e,n){let i=n!=="free"&&n!=="carry"&&n!=="lift"&&t!=="break";this.set("act",i&&t==="dig"?"digging":t,()=>{this.digT.textContent=st.act[t],this.dig.dataset.a=t}),this.set("w",i,r=>this.dig.classList.toggle("busy",r)),this.set("fill",Math.round(e*40),r=>{this.digR.style.setProperty("--f",r/40)})}tool(t){this.cTool.textContent=st.tools[t],this.cTool.classList.toggle("hide",!(this.canTool?.()&&(t==="bucket"||t==="big")))}softly(t){this.cSoft.classList.toggle("on",t),this.cSoft.setAttribute("aria-pressed",t)}travel(t){this.cTrav.classList.toggle("on",t),this.cTrav.setAttribute("aria-pressed",t)}view(t){this.cView.classList.toggle("on",t)}tip(t,e=""){this.set("tip",t+e,()=>{this.tipE.textContent=t,this.tipE.className="tip"+(t?"":" hide"),this.dig.classList.toggle("hint",!!t&&e==="dig"),this.s1.b.classList.toggle("hint",!!t&&e==="stick")})}radio(t){this.set("rad",t,()=>{this.radT.textContent=t,this.radE.classList.toggle("hide",!t),t&&(this.radE.style.animation="none",this.radE.offsetWidth,this.radE.style.animation="")})}flash(){this.flashE.classList.remove("on"),this.flashE.offsetWidth,this.flashE.classList.add("on")}gem(t){let e=this.gemE;e.replaceChildren(this.gemI(t),dt("small","",st.gemGot),dt("b","",st.gems[t][0])),e.classList.add("hide"),e.offsetWidth,e.classList.remove("hide"),clearTimeout(this.gt),this.gt=setTimeout(()=>e.classList.add("hide"),3600)}gemI(t){let e=new Image;return e.src=globalThis.pogl?.asset?.("gem_"+t)||`./assets/gem_${t}.webp`,e.alt="",e.draggable=!1,e}cine(t){this.root.classList.toggle("cine",t),t&&(this.s1.drop(),this.s2.drop(),this.tip(""))}danger(t){this.danE.classList.toggle("hide",t==null),t!=null&&this.set("dan",Math.round(t*50),e=>{this.danF.style.transform=`scaleX(${e/50})`,this.danE.classList.toggle("hot",e>33)})}loading(t){this.open("load",dt("p","",t))}open(t,...e){this.modal.className="modal "+t,this.modal.replaceChildren(...e),this.modal.scrollTop=0}close(){this.modal.className="modal hide",this.modal.replaceChildren()}sheet(t,e,n,...i){let r=dt("div","sheet "+t),o=dt("header");o.append(dt("h2","",e),Se("x",st.menu.close,"close",n));let a=dt("div","body");return a.append(...i),r.append(o,a),this.open("dim",r),a}title(t){let e=t.store.data,n=dt("div","home"),i=dt("div","plate"),r=!!e.part,o=e.job>=cn;i.append(dt("h1","",st.title),dt("p","",st.tagline));let a=Se("go",r?st.menu.go:o?st.menu.daily:e.job?st.menu.next:st.menu.start,"start",()=>t.begin(e.part?e.part.k==="daily"?"daily":+e.part.k:o?"daily":e.job)),l=r?st.jobs[t.n==="daily"?"daily_"+t.J.kind:t.J.id].n:o?st.jobs["daily_"+t.J.kind].n:st.jobs[qs[e.job].id].n;a.append(dt("small","",l));let c=dt("div","row");for(let[u,f]of[["jobs",()=>this.jobs(t)],["shop",()=>this.shop(t,()=>this.title(t))],["book",()=>this.book(t)],["set",()=>this.settings(t,()=>this.title(t))]])c.append(Se("sb",st.menu[u],u,f));let h=dt("p","rank");h.append(dt("b","",t.store.rank()),dt("span","",Pr(e.money))),n.append(i,dt("div","gap"),...e.job?[h]:[],a,c),this.open("titlem",n)}jobs(t){let e=t.store.data,n=[],i="";if(qs.forEach((r,o)=>{let a=o<=e.job,l=st.jobs[r.id];l.where!==i&&(i=l.where,n.push(dt("h3","",i)));let c=Se("jr",null,"job-"+o,()=>t.begin(o,!0));c.disabled=!a;let h=dt("span","nm");h.append(dt("b","",a?l.n:st.locked),dt("small","",Lr(st.tons,{n:[0,1.7,6,21][r.tier]})+" · "+Pr(r.pay))),c.append(dt("i","no",o+1),h,D_(e.stars[o])),n.push(c)}),e.job>=cn){let r=Se("jr day",null,"job-daily",()=>t.begin("daily",!0)),o=dt("span","nm");o.append(dt("b","",st.daily)),e.daily===Ii()&&o.append(dt("small","",st.dailyDone)),r.append(o),n.unshift(r)}this.sheet("jobs",st.jobsT,()=>this.title(t),...n)}shop(t,e){let n=t.store.data,i=[dt("p","have",`${st.shop.have}  ${Pr(n.money)}`)],r=()=>{t.kit();let o=this.modal.querySelector(".body")?.scrollTop;this.shop(t,e),this.modal.querySelector(".body").scrollTop=o};for(let o of Object.keys($i).sort((a,l)=>$i[a][1]-$i[l][1])){let[a,l]=$i[o],c=dt("div","ur"),h=dt("span","nm");if(h.append(dt("b","",st.ups[o][0]),dt("small","",st.ups[o][1])),c.append(h),n.up[o])c.classList.add("own"),c.append(dt("em","",st.shop.got));else if(n.job<l)c.classList.add("lk"),c.append(dt("em","",Lr(st.shop.lock,{n:l})));else{let u=Se("buy",Pr(a),"buy-"+o,()=>{n.money<a||(n.money-=a,n.up[o]=1,o==="big"&&(n.use="big"),t.store.write(),t.au("coin",.7),r())});u.disabled=n.money<a,c.append(u)}if(i.push(c),o==="paint"&&n.up.paint){let u=dt("div","cols");u.append(dt("small","",st.shop.color)),st.shop.colors.forEach((f,p)=>{let g=Se("col c"+p+(n.color===p?" on":""),null,"col-"+p,()=>{n.color=p,t.store.write(),t.au("click",.5),r()});g.setAttribute("aria-label",f),u.append(g)}),i.push(u)}}this.sheet("shop",st.shop.t,e,...i)}book(t){let e=t.store.data,n=dt("div","grid");Pi.forEach((i,r)=>{let o=e.gems[r],a=dt("div","gc"+(o?"":" no"));o?a.append(this.gemI(i)):a.append(dt("i","q","?")),a.append(dt("b","",o?st.gems[i][0]:st.book.none),dt("small","",o?st.gems[i][1]:st.book.hint[U_[qs[N_[r]].place]])),n.append(a)}),this.sheet("book",`${st.book.t} ${e.gems.filter(Boolean).length}/${Pi.length}`,()=>this.title(t),n)}settings(t,e){let n=t.store.data,i=()=>this.settings(t,e),r=(l,c,h,u)=>{let f=dt("div","seg");return c.forEach(([p,g])=>{let v=Se(p===h?"on":"",g,l+"-"+p,()=>{u(p),t.store.write(),i()});v.setAttribute("aria-pressed",p===h),f.append(v)}),f},o=0,a=Se("danger-b",st.set.reset,"reset",()=>{if(!o){o=1,a.textContent=st.set.sure;return}t.store.reset(),t.home()});this.sheet("sett",st.set.t,e,dt("h3","",st.set.lever),r("lever",[[0,st.set.easy],[1,st.set.pro]],n.pro,l=>{n.pro=l,this.pro(!!l)}),dt("p","",n.pro?st.set.proD:st.set.easyD),...globalThis.pogl?.out?[]:[dt("h3","",st.set.sound),r("snd",[[0,st.set.on],[1,st.set.off]],n.mute,l=>{n.mute=l,t.hush()})],dt("h3","",st.set.keys),dt("p","",st.keys),...t.state==="title"?[a]:[])}paused(t,e){let n=dt("div","sheet small");n.append(dt("h2","",st.paused.t),Se("go",st.paused.go,"resume",e),Se("sb",st.menu.set,"set",()=>this.settings(t,()=>this.paused(t,e))),Se("sb",st.paused.again,"again",()=>t.begin(t.n,!0)),Se("sb",st.paused.home,"home",()=>t.home())),this.open("dim",n)}result(t,e){let n=dt("div","sheet report"),i=dt("header");i.append(dt("h2","",st.report.t),dt("small","",st.jobs[t.J.id==="daily"?"daily_"+t.J.kind:t.J.id].n));let r=dt("div","st3");[[1,st.report.s1],[t.a,st.report.s2],[t.b,`${st.report.s3} ${dh(t.J.par)}`]].forEach(([l,c],h)=>{let u=dt("div",l?"on":"");u.style.setProperty("--d",.35+h*.3+"s"),u.append(ph(Nf),dt("small","",c)),r.append(u)});let o=dt("dl");for(let[l,c]of[[st.report.time,dh(t.time)],[st.report.vol,Lr(st.m3,{n:t.vol.toFixed(1)})],[st.report.pay,Pr(t.pay)]])o.append(dt("dt","",l),dt("dd","",c));let a=dt("div","row");a.append(Se("sb",st.report.again,"again",e.again),Se("sb",st.report.shop,"shop",e.shop),Se("sb",st.report.home,"home",e.home)),n.append(i,dt("p","say",t.done),r,o,Se("go",t.last?st.report.end:t.n==="daily"||t.n>=cn-1?st.report.home:st.report.next,"next",e.next),a),this.open("low",n)}failed(t,e){let n=dt("div","sheet small");n.append(dt("h2","",st.fail.t),dt("p","",st.fail.d),Se("go",st.fail.again,"again",t),Se("sb",st.fail.home,"home",e)),this.open("dim",n)}letter(t){let e=st.letter,n=dt("div","sheet letter");n.append(dt("small","",e.d),dt("h2","",e.b[0]),dt("p","",e.b[1]),dt("p","",e.b[2]),dt("p","sign",e.b[3]));let i=Se("go",e.go,"letter",()=>{n.append(dt("p","aft",e.after)),i.remove(),n.append(Se("go",st.menu.close,"letter2",()=>{this.close(),t()}))});n.append(i),this.open("dim",n)}ending(t){let e=st.ending,n=dt("div","sheet letter end");n.append(this.gemI("capsule"),dt("h2","",e.t),...e.b.map(i=>dt("p","",i)),dt("p","aft",e.after),Se("go",e.go,"end",()=>{this.close(),t()})),this.open("dim",n)}};var Ui=Math.PI,Le=(s,t,e)=>Math.min(e,Math.max(t,s)),da=s=>{for(;s>Ui;)s-=2*Ui;for(;s<-Ui;)s+=2*Ui;return s},It=Math.random,mh=1/60,gh=(s=0,t=0,e=0)=>new O(s,t,e),Uf={jar:{h:.72,w:.3,kg:1},pipeseg:{h:.26,w:.5,kg:1},mailbox:{h:1.15,w:.3,kg:1},treeball:{h:1.35,w:.55,kg:2,ball:.62},gate:{h:1.5,w:.9,kg:2},rock1:{h:1,w:.66,kg:3,grab:1},rock2:{h:.92,w:.7,kg:3,grab:1},rock3:{h:1.12,w:.62,kg:3,grab:1}},Me={x0:-1.42,x1:.42,z:.72,y:.66,rim:.32},ui=14,He=8;var pa=class{constructor(t){Object.assign(this,t),this.keys={},this.inp={sx:0,sy:0,rx:0,ry:0,hold:!1,press:!1},this.acc=0,this.state="title",this.touch=!1,this.mouse=null,this.cam={az:0,el:0,off:.5,up:.62,zoom:1,x:0,y:0,z:0,tx:0,ty:0,tz:0,first:!0},this.aim={x:0,z:0},this.ray=new qo,this.v2=new Kt,this.t=0,this.lp={},this.shake=0,this.d=new ha((e,n)=>this.ev(e,n)),this.rigs=[],this.objs=[],this.gems=[],this.npc=[],this.soft=!1,this.travel=!1,this.cab=!1,this.root=new Ae,this.W.scene.add(this.root),this.fixed=new Ae,this.W.scene.add(this.fixed),this.tipV=gh(),this.a3=gh(),this.b3=gh(),this.sling=this.mkSling(),this.W.scene.add(this.sling),this.extra={}}mkSling(){let t=new _e,e=[],n=[],i=[],r=.022;for(let[a,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])for(let[c,h]of[[1,0],[0,1]]){let u=[[-c*r,0,-h*r],[c*r,0,h*r],[a+c*r,-1,l+h*r],[a-c*r,-1,l-h*r]];for(let f of[0,1,2,0,2,3,2,1,0,3,2,0])e.push(...u[f]),n.push(0,.5,.8),i.push(.85,.32,.05,1)}t.setAttribute("position",new xe(e,3)),t.setAttribute("normal",new xe(n,3)),t.setAttribute("color",new xe(i,4));let o=new fe(t,this.W.M);return o.visible=!1,o.frustumCulled=!1,o}async stage(t,e=!1){var p,g,v;let n=this.W,i=this.store.data,r=t==="daily"?Lf(Ii()):qs[t],o=Pf(r),a=o.P;await Promise.all([n.glb("exc"+r.tier),n.glb("props"),n.glb("things"),n.glb("folk"),t==="daily"||r.place!=="yard"?n.glb("more"):0]),this.n=t,this.J=r,this.P=a,this.base=o.base;let l=this.L=new na(128,r.c,o.base);if(this.root.clear(),this.fixed.clear(),n.pool.clear(),this.objs=[],this.gems=[],this.npc=[],this.truck=null,this.bus=null,this.pipe=null,this.fount=0,n.wo=null,r.slab){l.rk=new Float32Array(l.N),l.crack=new Float32Array(l.N),l.pid=new Int16Array(l.N).fill(-1);let[m,d,_,x]=r.slab;this.patch=[];for(let y=0;y<l.N;y++){let A=l.X(y%l.n)-m,S=l.X(y/l.n|0)-d;if(Math.abs(A)>_/2+.7||Math.abs(S)>x/2+.7)continue;let E=Math.abs(A)<_/2&&Math.abs(S)<x/2;if(l.rk[y]=1,!E){l.rk[y]=9;continue}let R=9,L=0,M=Math.floor(A/1.05),b=Math.floor(S/1.05);for(let U=-1;U<2;U++)for(let C=-1;C<2;C++){let P=M+U,Y=b+C,z=(P+.2+.6*Ut(P*3.3+50,Y*5.1+50))*1.05,$=(Y+.2+.6*Ut(P*7.7+9,Y*2.9+80))*1.05,G=Math.hypot(A-z,S-$);G<R&&(R=G,L=(P+20)*40+Y+20)}l.pid[y]=L,((p=this.patch)[L]||(p[L]={hp:1,c:[]})).c.push(y)}}for(let m of r.pre||[])m(l);l.waterOn=!1,l.sources=[];let c=r.slab?(m,d,_,x)=>{a.look(m,d,_,x);let[y,A,S,E]=r.slab;if(Math.max(Math.abs(m-y)-S/2,Math.abs(d-A)-E/2)<.7){let L=.8+.3*Ut(m*2,d*2);x.r=.085*L,x.g=.087*L,x.b=.093*L,x.grass=0,Math.abs(d-A)<.07&&(m+60)%2<1.2&&(x.r=x.g=.7,x.b=.6)}}:a.look;if(r.water){l.waterOn=!0;let[m,d,_,x]=r.water.fill;for(let y=0;y<l.N;y++){let A=l.X(y%l.n),S=l.X(y/l.n|0);Math.hypot(A-m,S-d)<_+.4&&l.h[y]<x&&(l.w[y]=x-l.h[y],l.wet[y]=1)}l.wbox={x0:l.K(m-_-.6),x1:l.K(m+_+.6),z0:l.K(d-_-.6),z1:l.K(d+_+.6)}}if(r.place==="yard"&&r.id!=="daily"){l.waterOn=!0,l.drain=new Uint8Array(l.N);for(let m=0;m<l.N;m++)Math.abs(l.X(m%l.n)-8.3)<.9&&(l.drain[m]=1);n.flatWater(1.3,60,8.3,-.86,0,.14);for(let m=0;m<4;m++)for(let d=-3;d<4;d++)n.flatWater(10.4,8.4,21.5-5.5+m*11+.05,-.44,d*9-200%9+4.6,.16)}if(r.place==="dam"){for(let m=-3;m<3;m++)for(let d=1;d<5;d++)n.flatWater(11,8,m*12+6+4,-.42,d*9+2.5,this.n==="daily"?.14:.03);this.lake=n.flatWater(90,60,0,r.id==="dam"?-.75:1.5,-40,1.2)}if(r.flood){l.waterOn=!0;let[m,d,_,x]=r.flood.src;l.sources=[{x:m,z:d,r:_,q:x}]}this.dress(a,r),n.ground(l,o.base,c),n.light(r.sky||a.sky);let h=(g=this.rigs)[v=r.tier]||(g[v]=new ca(n,r.tier));for(let m of this.rigs)m&&m!==h&&m.root.removeFromParent();n.scene.add(h.root),this.rig=h,this.kit(),h.use(r.tool||this.stdTool()),this.d.reset(h,l,...r.at),this.d.free=(m,d,_)=>this.canGo(m,d,_),this.d.near=(m,d)=>this.nearObj(m,d),this.d.top=(m,d)=>this.topAt(m,d),this.d.rimTop=(m,d)=>this.topAt(m,d),this.d.floorAt=m=>this.floorAt(m),this.d.assist=!!r.assist,this.d.guard=r.pipe||r.steps.some(m=>m.clear)?(m,d,_)=>this.guard(m,d,_):r.rel?(m,d,_)=>this.relGuard(m,d,_):null,this.aim.x=this.d.aimX,this.aim.z=this.d.aimZ;for(let[m,d,_,x]of r.obj||[])this.addObj(m,d,_,x);for(let[m,d,_,x]of[...r.gem||[],...r.rel||[]])this.addGem(m,d,_,x,(r.rel||[]).some(y=>y[0]===m));r.pipe&&this.mkPipe(r.pipe),r.truck&&this.mkTruck(r.truck),this.time=0,this.miss=0,this.spill=0,this.si=-1,this.vol=0,this.fail=0,this.cine=null,this.wait=0,this.hint="",this.seen={},this.trucks=0,this.soft=!!r.soft,this.travel=!1,this.near0=0,this.brk=0;let u=i.part,f=!1;!e&&u&&u.k===String(t)&&(t!=="daily"||u.day===Ii())&&(f=this.restore(u)),this.step0(f?u.st:0,f),f?this.resumed=!0:this.resumed=!1,this.cam.first=!0,n.sync()}stdTool(){let t=this.store.data;return t.up.big&&t.use!=="bucket"?"big":"bucket"}kit(){let t=this.store.data,e=this.d.gear,n=this.rig;e.cap=1,e.hyd=1+.18*t.up.hyd+.16*t.up.hyd2,e.run=t.up.track?1.45:1,e.sensor=!!t.up.sensor,this.capOf(),this.acc_||(this.acc_={});let i=this.rig.tier;if(!this.acc_[i]){let a={},l=(f,p,g,v,m,d,_=0)=>{let x=this.W.prop("things","up_"+f);x.position.set(g,v,m),x.scale.setScalar(d),x.rotation.y=_,p.add(x),(a[f]||(a[f]=[])).push(x)},c=n.D,h=c.s,u=n.parts;l("lamp",u.boom,c.L1*.45,c.L1*.33,0,.9*h**.8),l("sensor",u.arm,c.L2*.3,c.L2*.14,0,.95*h**.75),l("detect",u.arm,c.L2*.62,-c.L2*.07,c.bw*.2,.9*h**.8),l("beacon",n.top,c.eye[0]-.12*h,i===1?2.16:i===2?2.72:3.32,c.eye[2],.9*h**.6),l("flag",n.top,-c.tl*.42,c.ay*1.15,-c.g*.36,h**.7),this.acc_[i]=a}let r=this.acc_[i],o={lamp:t.up.lamp,sensor:t.up.sensor,detect:t.up.detect,beacon:t.up.hyd,flag:t.up.hyd2};for(let a in r)for(let l of r[a])l.visible=!!o[a];n.parts.body.children[0].traverse(a=>{a.isMesh&&(a.material=this.paintM(t.up.paint?t.color:0))});for(let a of["boom","arm","roof"])n.parts[a].traverse(l=>{l.isMesh&&!r.lamp.some(c=>c.getObjectById(l.id))&&!r.sensor.some(c=>c.getObjectById(l.id))&&!r.detect.some(c=>c.getObjectById(l.id))&&(l.material=this.paintM(t.up.paint?t.color:0))})}paintM(t){if(this.pm||(this.pm=[]),!t)return this.W.M;if(!this.pm[t]){let e=new Lt(["","#d8452e","#1f9c8c","#f1ede0"][t]),n=this.W.M.clone(),i="paint";n.onBeforeCompile=r=>{this.W.M.onBeforeCompile(r),r.uniforms.pc={value:e},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 pc;`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 q=diffuseColor.rgb;float mx=max(q.r,q.g),sat=(mx-q.b)/max(mx,.001);float yk=smoothstep(.55,.8,sat)*smoothstep(.3,.5,q.g/max(q.r,.001));diffuseColor.rgb=mix(q,pc*mx*1.15,yk);}`)},n.customProgramCacheKey=()=>i,this.pm[t]=n}return this.pm[t]}capOf(){this.d.gear.cap=this.rig.tool==="big"?1.35:1}setTool(t){this.rig.tool===t||this.d.phase!=="free"||this.d.fill>0||(this.rig.use(t),this.capOf(),this.au("clank",.5),this.ui.tool(t))}dress(t,e){let n=this.W,i=t.set,r=[];if(this.envKey!==i){this.envKey=i,this.env&&(this.env.removeFromParent(),this.env.geometry.dispose(),this.far?.removeFromParent(),this.far?.geometry.dispose());let l=this.bk||(this.bk={}),c=A=>l[A]||(l[A]=n.bake(n.node("props__"+A))),h=new Ft,u=new sn,f=new an,p=this.base,g=(A,S)=>t.base(A,S),v=(A,S,E,R,L,M=g(S,E))=>{h.compose(this.a3.set(S,M,E),u.setFromEuler(f.set(0,R,0)),this.b3.setScalar(L)),r.push([c(A),h.clone()])};for(let[A,S,E,R,L]of t.set)v(A,S,E,R,L);for(let[A,S,E,R]of t.fence){let L=Math.hypot(E-A,R-S),M=Math.max(1,Math.round(L/2));for(let b=0;b<M;b++){let U=(b+.5)/M;v("wall",A+(E-A)*U,S+(R-S)*U,-Math.atan2(R-S,E-A),1)}}this.env=new fe(this.merge(r),n.M),this.env.castShadow=this.env.receiveShadow=!0,n.scene.add(this.env);let m=[],[d,_,x]=t.woods,y=c("far");for(let A=0;A<260;A++){let S=A*2.39996,E=d+(_-d)*Math.sqrt(A%65/65+.01*(A%7)),R=Math.cos(S)*E,L=Math.sin(S)*E;if(Ut(R*.05+x,L*.05)<.4)continue;let M=t.base(R,L),b=2.2+2.6*Ut(A*3.3,x);h.compose(this.a3.set(R,M-.3,L),u.setFromEuler(f.set(0,A,0)),this.b3.set(b,b*(.9+.4*Ut(A,3)),b)),m.push([y,h.clone()])}this.far=new fe(this.merge(m),n.M),n.scene.add(this.far)}let o=t.stand,a=this.mkMan("old",o[0],o[1],o[2]);this.gp=a,this.dog=this.mkDog(o[0]+.9,o[1]+.5,o[2]+.4),(e.id==="dam"||e.id==="daily")&&this.mkMan("girl",o[0]+.2,o[1]-1.1,o[2]),e.place==="tomb"&&this.mkMan("doc",o[0]-.6,o[1]+.9,o[2]+.2)}merge(t){let e=0,n=0;for(let[p]of t)e+=p.attributes.position.count,n+=p.index?p.index.count:p.attributes.position.count;let i=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e*4),a=new Uint32Array(n),l=0,c=0,h=this.a3,u=new jt;for(let[p,g]of t){let v=p.attributes.position,m=p.attributes.normal,d=p.attributes.color,_=p.index;u.getNormalMatrix(g);for(let x=0;x<v.count;x++)h.fromBufferAttribute(v,x).applyMatrix4(g),i.set([h.x,h.y,h.z],(l+x)*3),h.fromBufferAttribute(m,x).applyMatrix3(u).normalize(),r.set([h.x,h.y,h.z],(l+x)*3),o[(l+x)*4]=d.getX(x),o[(l+x)*4+1]=d.getY(x),o[(l+x)*4+2]=d.getZ(x),o[(l+x)*4+3]=d.itemSize>3?d.getW(x):1;for(let x=0;x<(_?_.count:v.count);x++)a[c++]=l+(_?_.getX(x):x);l+=v.count}let f=new _e;return f.setAttribute("position",new Wt(i,3)),f.setAttribute("normal",new Wt(r,3)),f.setAttribute("color",new Wt(o,4)),f.setIndex(new Wt(a,1)),f.computeBoundingSphere(),f}mkMan(t,e,n,i){let r=this.W,o=new Ae,a={},l={body:[0,0,0],head:[0,1.36,0],armL:[0,1.24,.2],armR:[0,1.24,-.2]};for(let h in l){let u=r.prop("folk",`${t}_${h}`);u.position.set(...l[h]),o.add(u),a[h]=u}o.position.set(e,this.L.at(e,n),n),o.rotation.y=i,this.root.add(o);let c={id:t,g:o,P:a,t:It()*5,cheer:0,yaw:i,s:t==="girl"?.8:1};return o.scale.setScalar(c.s),this.npc.push(c),c}mkDog(t,e,n){let i=new Ae,r={};for(let[a,l]of[["body",[0,0,0]],["head",[.24,.42,0]],["tail",[-.26,.4,0]]]){let c=this.W.prop("folk","dog_"+a);c.position.set(...l),i.add(c),r[a]=c}i.position.set(t,this.L.at(t,e),e),i.rotation.y=n,this.root.add(i);let o={id:"dog",g:i,P:r,t:0,cheer:0,yaw:n,s:1};return this.npc.push(o),o}addObj(t,e,n,i){let r={id:t,x:e,z:n,...Uf[t],yaw:0,held:!1,set:-1,vx:0,vz:0};return r.g=this.W.prop("things",t),this.root.add(r.g),r.y=i??this.L.at(e,n)-(Uf[t].grab?.12:0),r.bury=i!==void 0,this.objs.push(r),r.g.visible=!r.bury,r}addGem(t,e,n,i,r){if(!r&&this.store.data.gems[Pi.indexOf(t)]&&this.n!=="daily")return;let o={id:t,x:e,z:n,y:this.base(e,n)-i,rel:r,st:0,t:0};o.o=this.W.prop("things","gem_"+t),o.o.position.set(e,o.y,n),o.o.rotation.set(.3,e*7,.2);let a=r?1.25:1;o.k=a,o.o.scale.setScalar(a),o.o.visible=!1,this.root.add(o.o),this.gems.push(o)}mkPipe(t){let e=this.W,n=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]),i=Math.round(n/2),r=new Ae;for(let o=0;o<i;o++){let a=(o+.5)/i,l=e.prop("things","pipe");l.position.set(t.a[0]+(t.b[0]-t.a[0])*a,t.y,t.a[1]),Math.abs(l.position.x-t.leak)<1.01&&(l.leak=this.leakO=l),r.add(l)}this.root.add(r),this.pipe={...t,broke:0}}mkTruck(t){let e=this.W,n=new Ae,i=e.prop("things","pickup");n.add(i),this.root.add(n);let r=(ui+1)*(He+1),o=new _e,a=[];for(let c=0;c<ui;c++)for(let h=0;h<He;h++){let u=c*(He+1)+h;a.push(u,u+1,u+He+1,u+1,u+He+2,u+He+1)}o.setIndex(a),o.setAttribute("position",new Wt(new Float32Array(r*3),3)),o.setAttribute("normal",new Wt(new Float32Array(r*3),3)),o.setAttribute("color",new Wt(new Float32Array(r*4).fill(1),4));let l=new fe(o,e.soilM);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,n.add(l),this.truck={...t,g:n,m:l,h:new Float32Array(r),tone:new Float32Array(r),v:0,bob:0,vb:0,go:0,off:-16,tx:t.x},this.bedMesh(),this.truckPose()}bedMesh(){let t=this.truck,e=t.m.geometry.attributes.position.array,n=t.m.geometry.attributes.color.array,i=0;for(let r=0;r<=ui;r++)for(let o=0;o<=He;o++){let a=r*(He+1)+o;e[a*3]=Me.x0+(Me.x1-Me.x0)*r/ui,e[a*3+1]=Me.y+t.h[a]-.02,e[a*3+2]=-Me.z+2*Me.z*o/He;let l=this.W.soilColor(t.tone[a],0),c=.85+.25*Ut(r*2.3,o*2.1);n[a*4]=l.r*c,n[a*4+1]=l.g*c,n[a*4+2]=l.b*c,i+=t.h[a]}t.m.visible=t.v>.002;for(let r of["position","color"])t.m.geometry.attributes[r].needsUpdate=!0;t.m.geometry.computeVertexNormals()}truckPose(){let t=this.truck;t.x=t.tx+t.off,t.g.position.set(t.x,this.L.at(Le(t.x,-9,9),t.z)*.5+t.bob,t.z),t.g.rotation.set(0,t.yaw,0),t.g.rotation.z=t.bob*.4}bedAt(t,e){let n=this.truck;if(!n||Math.abs(n.off)>.05)return null;let i=Math.cos(n.yaw),r=Math.sin(n.yaw),o=t-n.x,a=e-n.z,l=o*i-a*r,c=o*r+a*i;return{u:l,v:c,in:l>Me.x0&&l<Me.x1&&Math.abs(c)<Me.z}}bedPour(t,e,n){let i=this.truck,r=this.bedAt(e,n),o=(Me.x1-Me.x0)/ui*2*Me.z/He,a=.3,l=[],c=0;for(let h=0;h<=ui;h++)for(let u=0;u<=He;u++){let f=Me.x0+(Me.x1-Me.x0)*h/ui,p=-Me.z+2*Me.z*u/He,g=1-((f-r.u)**2+(p-r.v)**2)/(a*a);g>0&&(l.push([h*(He+1)+u,g]),c+=g)}for(let[h,u]of l){let f=t.v*u/c/o;i.tone[h]=(i.tone[h]*i.h[h]+t.tone*f)/(i.h[h]+f),i.h[h]+=f}i.v+=t.v;for(let h=0;h<5;h++)for(let u=0;u<=ui;u++)for(let f=0;f<=He;f++){let p=u*(He+1)+f;for(let[g,v,m]of[[u+1,f,p+He+1],[u,f+1,p+1]]){if(g>ui||v>He)continue;let d=i.h[p]-i.h[m],_=(Math.abs(d)-.085)*.3;if(_>0){let[x,y]=d>0?[p,m]:[m,p];i.h[x]-=_,i.tone[y]=(i.tone[y]*i.h[y]+i.tone[x]*_)/(i.h[y]+_),i.h[y]+=_}}}i.vb-=t.v*2.2,this.bedMesh()}canGo(t,e,n){let i=this.L,r=n.D,o=r.tl*.55;if(!i.inside(t,e,o+.4)||this.J.place==="yard"&&t>7.1-o)return!1;let a=i.at(t,e),l=Math.cos(n.phi),c=Math.sin(n.phi),h=t-n.x,u=e-n.z,f=h*l-u*c>=0?1:-1,p=n.blk>1.4,g=p&&Math.abs(i.at(n.x,n.z)-i.h0[i.idx(n.x,n.z)])>.12,v=0;for(let d of[-.5,0,.5]){let _=t+l*o*1.05*f+c*d*r.g,x=e-c*o*1.05*f+l*d*r.g,y=i.at(_,x)-a,A=p&&(g||Math.abs(i.at(_,x)-i.h0[i.idx(_,x)])>.12)?3.2:1;(y>.42*r.s**.8*A||y<-.5*r.s**.7*A)&&v++,i.w[i.idx(_,x)]>.35*r.s&&v++}if(v>1)return!1;for(let d of this.objs)if(!d.held&&!d.bury&&Math.hypot(d.x-t,d.z-e)<d.w+o*.8&&Math.hypot(d.x-t,d.z-e)<Math.hypot(d.x-n.x,d.z-n.z))return!1;let m=this.truck;return!(m&&Math.abs(t-m.tx)<1.9+o*.7&&Math.abs(e-m.z)<.8+o*.75)}topAt(t,e){let n=this.L.at(t,e),i=this.truck;if(i&&Math.abs(i.off)<3){let r=this.bedAt(t,e);r&&r.u>Me.x0-.35&&r.u<2&&Math.abs(r.v)<Me.z+.3&&(n=Math.max(n,i.g.position.y+(r.u>Me.x1?1.75:Me.y+Me.rim+(i.v>.8?.15:0))))}for(let r of this.objs)!r.held&&r!==this.d.obj&&!r.bury&&Math.hypot(r.x-t,r.z-e)<r.w+.25&&(n=Math.max(n,r.y+r.h));return n}floorAt(t){let e=this.slotNear(t),n=this.L.at(t.x,t.z);return t.id==="pipeseg"&&(n=this.J.pipe.y-.13),t.grab&&(n-=.14),n}nearObj(t,e){let n=this.rig.tool,i=null,r=.55+.3*this.d.D.s;for(let o of this.objs){if(o.held||o.set>=0||!!o.grab!=(n==="grab")||o.bury)continue;let a=this.st;if(!a||a.k!=="place"||!a.o.includes(this.objs.indexOf(o)))continue;let l=Math.hypot(o.x-t,o.z-e);l<r&&(r=l,i=o)}return i}slotNear(t){let e=this.st;if(!e||e.k!=="place")return-1;let n=-1,i=e.r*1.15;return e.at.forEach(([r,o],a)=>{if(this.objs.some(c=>c.set===a&&c.sk===this.si))return;let l=Math.hypot(t.x-r,t.z-o);l<i&&(i=l,n=a)}),n}guard(t,e,n){if(this.st?.clear)return Math.max(n,this.base(t,e)+.01);let i=this.pipe;if(!i||Math.abs(e-i.a[1])>.3||this.J.steps[this.si]?.k!=="dig")return n;let r=i.y+i.r+.02;return n>=r?n:(!i.broke&&!this.soft&&this.d.load>.3&&this.L.at(t,e)<r+.12?(i.broke=1,this.fount=5,this.fx=t,this.miss++,this.shake=.5,this.au("clang",.9),this.au("burst",.8),this.say(st.say.pipe,4)):(!this.tk||this.t-this.tk>.4)&&(this.tk=this.t,this.au("tick",.5)),r)}relGuard(t,e,n){for(let i of this.gems)if(i.rel&&i.st===0&&Math.hypot(i.x-t,i.z-e)<.42){let r=i.y+.05;n<r-.05&&(!this.soft&&!i.hurt&&(i.hurt=1,this.miss++,this.au("tick",.9),this.say(st.say.relic,3.5),this.shake=.2),n=r-.04)}return n}get st(){return this.J?.steps[this.si]}step0(t,e){this.si=t;let n=this.st,i=this.L,r=this.W;if(this.wait=0,this.sayT=0,i.g.fill(NaN),i.sd.fill(9),i.cells=[],r.filling=!1,!n)return this.finish();if(r.tol=n.tol||.1,i.all(),(n.k==="dig"||n.k==="fill")&&(r.filling=n.k==="fill",i.plan(n.plan),i.judge(n.tol,r.filling),this.p0=e?0:i.ok),n.k==="break"&&(i.plan(n.plan),this.brk0=this.patch.reduce((a,l)=>a+(l?l.c.length:0),0)),n.k==="relic"&&i.plan((a,l)=>{let c=n.plan(a,l);return c&&{sd:c.sd,g:NaN}}),n.k==="place"){i.plan((a,l)=>{let c=9;return n.at.forEach(([h,u],f)=>{c=Math.min(c,Math.hypot(a-h,l-u)-n.r*.95)}),c>1?null:{sd:c,g:NaN}});for(let a of n.o){let l=this.objs[a];l.bury&&(l.bury=!1,l.g.visible=!0)}}if(n.k==="pour"||n.k==="open"){i.waterOn=!0;let[a,l,c,h]=n.src;i.sources=[{x:a,z:l,r:c,q:h}],this.au("valve",.7)}n.k==="pass"&&this.mkBus(),["drain","pour","open","safe","pass"].includes(n.k)&&(this.cineOn(n),n.who==="duck"&&this.mkDuck(n.at));let o=n.tool||(n.k==="dig"&&this.J.tool==="flat"?"flat":n.k==="break"?"breaker":n.k==="relic"?"flat":null);o?(this.rig.use(o==="bucket"?this.stdTool():o),this.capOf()):["breaker","grab"].includes(this.rig.tool)&&(this.rig.use(this.stdTool()),this.capOf()),this.d.empty(),this.d.phase!=="free"&&!e&&this.d.phaseTo("free"),this.d.assist=!!this.J.assist,this.drop0=0,this.ui.step(this.line(),this.J.steps.length,t),this.prog(),!e&&t>0&&(this.save(),this.say(this.stepSay(t),5))}txt(){return st.jobs[this.n==="daily"?"daily_"+this.J.kind:this.J.id]}line(){let t=this.txt().steps;return t[Math.min(this.si,t.length-1)]}stepSay(t){return this.txt().says?.[t]||""}say(t,e=4){t&&(this.sayT=e,this.ui.radio(t))}prog(){let t=this.st,e=this.L;if(!t)return;let n=0;if(t.k==="dig"||t.k==="fill"){let i=Le((this.time-(this.st0||0)-this.J.par*.75)/110,0,1),r=t.need*(1-.14*i);e.judge(t.tol*(1+1.1*i),t.k==="fill"),n=Le((e.ok-this.p0*.98)/Math.max(.05,r-this.p0*.98),0,1);let o=(e.done-e.start)/Math.max(.05,.97-e.start);n=Math.max(n*.999,Math.min(.97,o*.9)),this.bestOver=e.over,e.ok>=r&&(n=1)}else t.k==="break"?n=this.patch.reduce((r,o)=>r+(o&&o.hp<=0?o.c.length:0),0)/this.brk0/t.need:t.k==="place"?n=this.objs.filter(i=>i.sk===this.si&&i.set>=0).length/t.o.length:t.k==="load"?n=(this.trucks+Math.min(1,this.truck.v/t.v))/t.n:t.k==="relic"&&(n=this.gems.filter(i=>i.rel&&i.st>1).length/this.gems.filter(i=>i.rel).length);return this.pv=Math.min(1,n),this.ui.pct(this.pv),n}next(){let t=this.st;if(!(!t||this.over)){if(t.k==="dig"&&this.L.over>.1&&this.miss++,this.au("ding",.8),this.ui.flash(),this.npc.forEach(e=>{e.cheer=2.2}),t.story&&!this.seen.letter){this.seen.letter=1,this.pause=!0,this.hush(),this.store.gem(5),this.ui.letter(()=>{this.pause=!1,this.au("spark",.7),this.ui.gem("mailbox"),this.step0(this.si+1)});return}this.step0(this.si+1)}}cineOn(t){let e=t.cam||t.at||[this.d.x+4,this.d.z];this.cine={x:e[0],z:e[1],t:0,k:t.k},this.ui.cine(!0)}mkBus(){let t=this.W.prop("things","bus");this.root.add(t),this.bus={g:t,x:-24,v:0},this.au("horn",.6)}mkDuck([t,e]){this.ducks=[0,1,2].map(n=>{let i=this.W.prop("things","duck");return i.scale.setScalar(n?.62:1),i.visible=!1,this.root.add(i),{g:i,x:t,z:e,i:n,t:-n*.35}})}save(){let t=this.store.data;if(this.state!=="play"||this.over||!this.st)return;let e=this.si;t.part={k:String(this.n),day:Ii(),st:e,t:Math.floor(this.time),m:this.miss,land:this.L.pack(),at:[this.d.x,this.d.z,this.d.phi].map(n=>Math.round(n*100)/100),o:this.objs.map(n=>[n.x,n.y,n.z,n.held?this.L.at(n.x,n.z):n.y].map((i,r)=>Math.round((r===1&&n.held?this.L.at(n.x,n.z):i)*100)/100).slice(0,3).concat(n.set,n.sk??-1)),v:this.truck?[Math.round(this.truck.v*100)/100,this.trucks]:null,b:this.patch&&this.J.slab?this.patch.map((n,i)=>n&&n.hp<=0?i:-1).filter(n=>n>=0):null,g:this.gems.filter(n=>n.st>1).map(n=>n.id)},this.store.write()}restore(t){try{let e=this.L;if(!(t.st>=0&&t.st<this.J.steps.length)||t.land&&!e.unpack(t.land))return!1;this.time=t.t||0,this.miss=t.m||0;let[n,i,r]=t.at||[];if([n,i,r].every(Number.isFinite)&&e.inside(n,i,1)&&(this.d.reset(this.rig,e,n,i,r),this.aim.x=this.d.aimX,this.aim.z=this.d.aimZ),(t.o||[]).forEach((o,a)=>{let l=this.objs[a];l&&Array.isArray(o)&&o.slice(0,3).every(Number.isFinite)&&([l.x,l.y,l.z]=o,l.set=o[3]>=0?o[3]:-1,l.sk=o[4])}),t.v&&this.truck){this.trucks=Le(t.v[1]|0,0,1);let o=Le(+t.v[0]||0,0,1.6);for(;o>.02;){let a=Math.min(.05,o);this.truck.off=0,this.bedPour({v:a,tone:.5},this.truck.tx+.5+(It()-.5)*.8,this.truck.z+(It()-.5)*.6),o-=a}this.truck.vb=this.truck.bob=0}for(let o of t.b||[]){let a=this.patch?.[o];if(a){a.hp=0;for(let l of a.c)e.rk[l]=0}}for(let o of this.gems)(t.g||[]).includes(o.id)&&(o.st=3,o.o.visible=!!o.rel);return!0}catch{return!1}}au(t,e=1){this.quiet||this.audio.play(t,e*(this.store.data.mute?0:1))}loop(t,e){let n=this.lp[t]||0;e=this.store.data.mute?0:Math.round(e*12)/12,t==="engine"&&(this.audio.bend=Math.min(1,this.d.load)),!(e===n&&!(t==="engine"&&this.audio.level&&e))&&(this.lp[t]=e,e<=0?this.audio.stop(t):this.audio.level?this.audio.level(t,e,!n):!n&&this.audio.loop(t,e))}ev(t,e){let n=this.W,i=this.d,r=i.D?.s||1,o=this.L;if(t==="dig"){this.vol+=e.v,this.store.scoop(e.v);let a=e.v*60/i.D.cap;if(It()<.55*Math.min(1,a)){let l=Math.cos(i.yaw),c=-Math.sin(i.yaw),h=(It()-.5)*this.rig.w*1.2;n.clod(e.x-c*h,e.y+.12*r,e.z+l*h,l*(.6+It())+(It()-.5)*1.4,1+It()*1.5,c*(.6+It())+(It()-.5)*1.4,(.03+.05*It())*r**.75,e.tone)}if(It()<.35&&!n.rain.visible){let l=n.soilColor(e.tone,0);n.puff(e.x,e.y+.1,e.z,(It()-.5)*.6,.4+It()*.5,(It()-.5)*.6,1.1,.25*r,l.r*1.3,l.g*1.3,l.b*1.3,.17,-.1,.9*r)}this.shake=Math.max(this.shake,.05*Math.min(1,a))}else t==="plunge"?(this.au("bite",e.soft?.35:.7),this.shake=Math.max(this.shake,e.soft?.04:.16)):t==="curl"?e>.9&&this.au("thud",.4):t==="open"?this.au("dump",.75):t==="pour"?this.pour(e):t==="empty"?(this.save_=!0,this.prog()):t==="reach"?this.au("servo",.5):t==="hook"?(this.au("clank",.6),this.ui.tip("")):t==="lower"?this.au("servo",.5):t==="set"?this.setDown(e):t==="miss"?(this.au("buzz",.3),this.say(st.say.noRock,2.5)):t==="hit"?this.hammer(e):t==="bump"&&this.au("thud",.35)}pour(t){let e=this.W,n=this.L,i=this.d,r=i.D.s,o=this.bedAt(t.x,t.z),a=this.truck,l=o?.in?a.g.position.y+Me.y+.2:n.at(t.x,t.z);o?.in&&a.v<1.5?this.bedPour(t,t.x,t.z):(n.drop(t.x+(It()-.5)*.15*r,t.z+(It()-.5)*.15*r,this.rig.w*.62,t.v,t.tone,t.wet),a&&o&&Math.abs(o.v)<Me.z+.7&&o.u>Me.x0-.7&&o.u<Me.x1+.7&&(this.spill+=t.v));for(let c=0;c<2;c++)It()<.8&&e.clod(t.x+(It()-.5)*this.rig.w,t.y-It()*.2*r,t.z+(It()-.5)*this.rig.w,(It()-.5)*.7,-.5-It(),(It()-.5)*.7,(.035+.06*It())*r**.75,t.tone,t.wet);if(It()<.4&&t.wet<.4){let c=e.soilColor(t.tone,0);e.puff(t.x+(It()-.5)*.5*r,l+.15,t.z+(It()-.5)*.5*r,(It()-.5)*1.3,.35+It()*.5,(It()-.5)*1.3,1.5,.4*r,c.r*1.35,c.g*1.35,c.b*1.35,.2,-.05,1.3*r)}}setDown(t){let e=this.st,n=this.slotNear(t);this.au(t.grab?"boulder":"thud",.7),this.shake=t.grab?.3:.12;for(let i=0;i<8;i++)this.W.puff(t.x+(It()-.5)*t.w*2,t.y+.1,t.z+(It()-.5)*t.w*2,(It()-.5)*1.5,.3,(It()-.5)*1.5,.9,.3,.6,.48,.35,.22,0,.8);if(n>=0&&e.o.includes(this.objs.indexOf(t)))t.set=n,t.sk=this.si,t.tx=e.at[n][0],t.tz=e.at[n][1],this.au("ding",.5),this.prog(),e.fix&&(this.fixed_=!0,this.leakO&&(this.leakO.visible=!1)),this.pv>=1&&(this.wait=.9);else{this.say(st.say.slot,3);let i=this.L;i.inside(t.x,t.z,1)||(t.x=Le(t.x,-i.half+1.5,i.half-1.5),t.z=Le(t.z,-i.half+1.5,i.half-1.5))}}chunk(t,e){let n=this.L;if(!n.rk)return-1;let i=-1,r=.75;for(let o=-4;o<=4;o++)for(let a=-4;a<=4;a++){let l=Math.hypot(o,a)*n.c;if(l>=r)continue;let c=n.pid[n.idx(t+a*n.c,e+o*n.c)];c>=0&&this.patch[c].hp>0&&(r=l,i=c)}return i}hammer(t){let e=this.L,n=this.W;this.au("ham"+(1+Math.floor(this.t*40)%2),.5),this.shake=Math.max(this.shake,.13);let i=this.chunk(t.x,t.z),r=i>=0?this.patch[i]:null;for(let o=0;o<2;o++)n.clod(t.x,t.y+.05,t.z,(It()-.5)*3,1.2+It()*1.6,(It()-.5)*3,.03+.03*It(),3);if(n.puff(t.x,t.y+.05,t.z,It()-.5,.5,It()-.5,.8,.2,.5,.48,.45,.25,0,.8),!(!r||r.hp<=0)){r.hp-=.105*this.d.gear.hyd;for(let o of r.c){let a=e.X(o%e.n)-t.x,l=e.X(o/e.n|0)-t.z,c=Math.atan2(l,a),h=Math.hypot(a,l);e.crack[o]=Math.max(e.crack[o],(Ut(c*2.2+20,i)>.56||Ut(a*6+40,l*6+40)>.75?1:.12)*(1-r.hp)*(h<1?1:.6)),e.touch(o%e.n,o/e.n|0,0)}if(r.hp<=0){this.au("crack",.9),this.shake=.35;let o=0,a=0,l=this.J.hollow,c=0;for(let u of r.c){e.rk[u]=0,e.crack[u]=0;let f=e.X(u%e.n),p=e.X(u/e.n|0);if(o+=f,a+=p,e.s[u]-=.14,e.l[u]+=.12+.12*Ut(f*4,p*4),e.tone[u]=3,e.dug[u]=1,l){let g=Math.hypot(f-l[0],p-l[1]);g<l[2]&&(e.s[u]-=.5*(1-g/l[2])+.12,c=1)}e.h[u]=e.s[u]+e.l[u],e.touch(u%e.n,u/e.n|0,1)}let h=r.c.length;o/=h,a/=h;for(let u=0;u<14;u++)n.clod(o+(It()-.5)*.8,.1,a+(It()-.5)*.8,(It()-.5)*3,1.5+It()*2,(It()-.5)*3,.06+.08*It(),3);c&&!this.seen.sink&&(this.seen.sink=1,this.say(st.say.sink,4),this.au("thud",.9)),this.prog()}}}gemFound(t){t.st=1,t.t=0,t.o.visible=!0,t.o.position.y=this.L.at(t.x,t.z)+.03,this.au(t.id==="crown"?"fanfare":"spark",.8),this.store.gem(Pi.indexOf(t.id)),this.ui.gem(t.id),t.id==="crown"&&(this.cine={x:t.x,z:t.z,t:0,k:"crown",d:2.6},this.ui.cine(!0),this.npc.forEach(e=>{e.cheer=5}))}update(t){if(this.pause||this.state==="result"){this.idle(t);return}for(this.acc=Math.min(.2,this.acc+t);this.acc>=mh-1e-6;)this.acc-=mh,this.stepAll()}idle(t){this.t+=t;for(let e of this.npc)this.live(e,t);this.camera_(t)}stepAll(){let t=mh,e=this.inp,n=this.d,i=this.L,r=this.W,o=this.store.data,a=this.state==="play";this.t+=t;let l=this.cine,c=this.i||(this.i={});for(let h in c)delete c[h];if(a&&!l){this.time+=t;let h=this.keys,u=(h.KeyD||h.ArrowRight?1:0)-(h.KeyA||h.ArrowLeft?1:0),f=(h.KeyW||h.ArrowUp?1:0)-(h.KeyS||h.ArrowDown?1:0),p=e.sx,g=e.sy,v=u,m=f;this.travel&&(v=v||p,m=m||g,p=g=0);let d=Math.cos(this.cam.a),_=Math.sin(this.cam.a),x=-d,y=_,A=_,S=d;c.press=e.press,c.dig=e.hold,c.soft=this.soft,e.press=!1;let E=!!o.pro&&!this.mouse&&!this.bot&&["bucket","big","flat"].includes(this.rig.tool)&&this.st?.k!=="place"&&(n.phase==="free"||n.phase==="carry");if(E!==this.pro_&&(this.pro_=E,this.ui.pro(E),E||(n.phaseTo(n.fill>.03?"carry":"free"),n.hov=Math.max(n.hov,i.at(n.aimX,n.aimZ)+.1))),E)c.pro=!0,c.lx=e.sx,c.boom=e.sy,c.arm=e.ry,c.curl=e.rx,c.press=!1,this.aim.x=n.aimX,this.aim.z=n.aimZ;else{let R=3.4*n.D.s**.8*n.gear.hyd*t*(this.soft?.7:1);n.phase==="drag"?(c.dep=e.sy,this.aim.x=this.aim.x+A*p*R*.25,this.aim.z=this.aim.z+S*p*R*.25):(this.aim.x+=(x*g+A*p)*R,this.aim.z+=(y*g+S*p)*R),this.mouse&&!this.travel&&this.mouseAim();let L=n.polar(this.aim.x,this.aim.z),M=n.rmax+.3*n.D.s,b=Math.max(.2,n.rmin-.45*n.D.s);if((L.r>M||L.r<b)&&!this.bot){let U=Le(L.r,b,M),C=L.a+n.phi;this.aim.x=n.x+Math.cos(C)*U,this.aim.z=n.z-Math.sin(C)*U}c.aim=this.aim,c.creep=(Math.hypot(p,g)>.6||this.bot)&&!this.mouse}if(v||m){let R=Math.hypot(v,m);if(c.dx=(x*m+A*v)/Math.max(1,R),c.dz=(y*m+S*v)/Math.max(1,R),n.phase==="free"||n.phase==="carry"||n.phase==="lift"){let L=n.x,M=n.z,b=n.phi;n.step(t,c);let U=0;this.aim.x+=n.x-L,this.aim.z+=n.z-M}else n.step(t,c)}else{let R=n.x,L=n.z;n.step(t,c),n.push&&!this.bot&&(this.aim.x+=n.x-R,this.aim.z+=n.z-L)}this.teach(t),this.rules(t),this.detect(t)}else n.step(t,{aim:this.aim,creep:!1});i.relax(),i.waterOn&&i.flow(t),l&&this.cineStep(t),this.over&&this.overStep(t);for(let h of this.objs)if(h.set>=0&&h.tx!==void 0&&(h.x+=(h.tx-h.x)*.12,h.z+=(h.tz-h.z)*.12),!h.held&&h!==n.obj&&h.set<0&&!h.bury){let u=i.at(h.x,h.z)-(h.grab?.12:0);h.y>u?(h.vy=(h.vy||0)-9.8*t,h.y=Math.max(u,h.y+h.vy*t)):(h.vy=0,h.y=u)}for(let h of this.gems)h.st===0?i.at(h.x,h.z)<h.y+.045&&a&&!l&&this.gemFound(h):h.st===1&&(h.t+=t,It()<.3&&r.puff(h.x+(It()-.5)*.4,i.at(h.x,h.z)+.1+It()*.5,h.z+(It()-.5)*.4,0,.3,0,.7,.07,1,.9,.5,.95,0,-.05),h.t>2.6&&(h.st=2,h.rel||(h.o.visible=!1),this.prog()));if(this.truck&&this.truckStep(t),this.fount>0){this.fount-=t;let h=this.fx,u=this.pipe.a[1];for(let f=0;f<3;f++)r.puff(h,i.at(h,u)+.1,u,(It()-.5)*1.6,6.5+It()*2,(It()-.5)*1.6,1.5,.12+It()*.1,.78,.88,.95,.7,9,.12);i.waterOn=!0,this.fount<4.6&&(i.sources=this.fount>.1?[{x:h,z:u,r:.4,q:.12}]:[])}for(let h of this.npc)this.live(h,t);this.ducks&&this.duckStep(t),this.shake*=Math.exp(-t*7),r.tick(t),this.sound(t),this.sayT>0&&(this.sayT-=t)<=0&&this.ui.radio(""),this.beat=(this.beat||0)+t,this.beat>.3&&(this.beat=0,a&&!l&&!this.over&&(this.prog(),this.pv>=1&&!this.wait&&(this.wait=.5))),a&&this.save_&&this.t-(this.sv||0)>12&&(this.sv=this.t,this.save_=!1,this.save()),this.camera_(t)}rules(t){let e=this.st,n=this.L,i=this.J;if(!(!e||this.over)){if(this.wait>0&&(this.wait-=t,this.wait<=0)){if(this.wait=0,e.k==="load")return;this.next();return}if(i.flood&&e.flood){let[r,o]=i.flood.danger,a=n.depth(r,o);this.flw=Math.max(this.flw||0,0);let l=n.w[n.idx(i.flood.src[0],i.flood.src[1]+5)]+n.h[n.idx(i.flood.src[0],i.flood.src[1]+5)];this.ui.danger(Le((l+1.6)/1.75,0,1)),a>i.flood.max&&this.time>5&&this.lose()}e.k==="break"&&this.d.phase==="free"&&!this.seen.br&&(this.seen.br=1)}}lose(){this.over="lose",this.ot=0,this.say(st.say.flood,5),this.au("buzz",.6),this.cine={x:this.J.flood.danger[0],z:this.J.flood.danger[1],t:0,k:"lose"},this.ui.cine(!0),this.ui.danger(null)}overStep(t){this.ot+=t,this.over==="lose"&&this.ot>3.2&&(this.over=null,this.cine=null,this.ui.cine(!1),this.state="result",this.hush(),this.ui.failed(()=>this.begin(this.n,!0),()=>this.home()))}cineStep(t){let e=this.cine,n=this.st,i=this.L;if(e.t+=t,e.k==="crown"){e.t>4.2&&(this.cine=null,this.ui.cine(!1));return}if(e.k==="lose")return;let r=!1;if(e.k==="drain"&&(r=i.depth(...n.at)<n.d&&e.t>3),(e.k==="pour"||e.k==="open")&&(r=i.depth(...n.at)>n.d&&e.t>5,e.k==="open")){let o=zt(1,7,e.t);e.x=n.cam[0]+.6*o,e.z=n.cam[1]+5*o}if(e.k==="safe"&&(r=e.t>6),e.k==="pass"){let o=this.bus;o.v+=(4.6-o.v)*t,o.x+=o.v*t;let a=(i.at(Le(o.x+2,-15,15),.4)+i.at(Le(o.x-2,-15,15),.4))/2;o.y=o.y===void 0?a:o.y+(a-o.y)*Math.min(1,t*9),o.g.position.set(o.x,o.y,.9),o.g.rotation.z=(i.at(Le(o.x+2,-15,15),.4)-i.at(Le(o.x-2,-15,15),.4))/4*.6,e.x=Le(o.x,-5,8),e.z=.4,!e.h&&o.x>-3&&(e.h=1,this.au("horn",.8)),r=o.x>14}e.t>26&&(r=!0),r&&!e.end&&(e.end=e.t,this.au("ding",.7),this.npc.forEach(o=>{o.cheer=3})),e.end&&e.t>e.end+1.6&&(this.cine=null,this.ui.cine(!1),this.step0(this.si+1))}truckStep(t){let e=this.truck,n=this.st;e.vb+=(-e.bob*160-e.vb*9)*t,e.bob=Le(e.bob+e.vb*t,-.09,.09),e.go?(e.ov=Math.min(8,e.ov+t*3.5),e.off+=e.ov*t*-1,It()<.3&&this.W.puff(e.x+1.6,.2,e.z,.4,.4,0,1.4,.4,.6,.55,.48,.2,0,1.2),e.off<-17&&(e.go=0,this.trucks++,e.v=0,e.h.fill(0),this.bedMesh(),this.trucks>=n.n?(e.off=-40,e.go=2,e.ov=0,this.next()):e.off=-17)):(e.off<0&&(e.off=Math.min(0,e.off+t*Math.max(.4,Math.min(7,-e.off*1.6))),e.off===0&&this.au("horn",.35)),n?.k==="load"&&e.v>=n.v&&this.d.phase==="free"&&!this.over&&(e.go=1,e.ov=0,this.au("horn",.7),this.say(st.say.full,3),this.npc.forEach(i=>{i.cheer=2}))),e.go!==2?this.truckPose():e.g.visible=!1}duckStep(t){for(let e of this.ducks){if(e.t+=t,this.L.depth(e.x,e.z)<.12)continue;e.g.visible=e.t>0;let i=e.t*.5+e.i*.8,r=.62-e.i*.06,o=e.x+Math.cos(i)*r,a=e.z+Math.sin(i)*r;e.g.position.set(o,this.L.at(o,a)+this.L.depth(o,a)+.01*Math.sin(e.t*4+e.i)-.03,a),e.g.rotation.y=-i-Ui/2}}live(t,e){t.t+=e;let n=this.d,i=t.P,r=t.cheer>0?Math.min(1,t.cheer):0;t.cheer-=e;let o=Math.atan2(-(n.aimZ-t.g.position.z),n.aimX-t.g.position.x),a=Le(da(o-t.g.rotation.y),-1,1);if(t.id==="dog"){i.head.rotation.y+=(a-i.head.rotation.y)*e*4,i.tail.rotation.y=Math.sin(t.t*(r?26:9))*(r?.7:.35),t.g.position.y=this.L.at(t.g.position.x,t.g.position.z)+(r?Math.abs(Math.sin(t.t*9))*.12:0),r&&!t.w&&!this.quiet&&(t.w=1,this.au("woof",.5)),r||(t.w=0);return}i.head.rotation.y+=(a-i.head.rotation.y)*e*3,i.head.rotation.z=Math.sin(t.t*.9)*.04-.06;let l=Math.sin(t.t*7);i.armL.rotation.z=.1+r*(2.6+.25*l),i.armR.rotation.z=.1+r*(2.6-.25*l),i.armL.rotation.x=-r*.35,i.armR.rotation.x=r*.35,i.body.scale.y=1+.006*Math.sin(t.t*2)}teach(t){let e=this.d,n=this.store.data,i=this.inp;if(this.n!==0||n.job>0){this.ui.tip(this.tipFor());return}let r=this.seen;if(r.mv)if(!r.dg)this.ui.tip(this.touch?st.tip.dig:st.tip.digM,"dig"),e.phase==="carry"&&(r.dg=1);else if(r.du)this.ui.tip("");else{let o=this.L.goalAt(e.aimX,e.aimZ),a=o===o;this.ui.tip(a?st.tip.side:st.tip.dump,a?"stick":"dig"),(e.phase==="dump"||r.du0&&e.phase==="free")&&(r.du=1)}else{this.ui.tip(this.touch?st.tip.move:st.tip.moveM,"stick");let o=this.L.goalAt(e.aimX,e.aimZ);o===o&&this.L.at(e.aimX,e.aimZ)>o+.1&&(r.mt=(r.mt||0)+t,r.mt>.15&&(r.mv=1)),e.phase!=="free"&&(r.mv=1)}}tipFor(){let t=this.d,e=this.st;return e?.k==="place"&&t.phase==="free"&&!this.travel?this.nearObj(t.aimX,t.aimZ)?"":this.time<400&&!this.seen["p"+this.si]?st.tip.obj:"":e?.k==="place"&&t.phase==="lift"?(this.seen["p"+this.si]=1,this.slotNear(t.obj)>=0?"":st.tip.slot):""}btn(){let t=this.d;return t.phase==="carry"?"dump":t.phase==="lift"?"set":t.phase==="free"&&this.nearObj(t.aimX,t.aimZ)?"hook":this.rig.tool==="breaker"?"break":this.rig.tool==="grab"?"grab":"dig"}detect(t){if(!this.store.data.up.detect||this.quiet)return;let e=this.d,n=3.2*e.D.s**.5,i=null;for(let r of this.gems)if(r.st===0){let o=Math.hypot(r.x-e.aimX,r.z-e.aimZ);o<n&&(n=o,i=r)}if(!i){this.dt_=.2;return}if(this.dt_=(this.dt_??.2)-t,this.dt_<0&&(this.dt_=.16+n*.32,this.au("beep",n<.9?.5:.28),n<.9))for(let r=0;r<7;r++){let o=r*.9+this.t;this.W.puff(i.x+Math.cos(o)*.28,this.L.at(i.x,i.z)+.08,i.z+Math.sin(o)*.28,0,.5,0,.6,.09,1,.86,.3,.95,0,-.06)}}sound(t){let e=this.d,n=this.state==="play"&&!this.pause,i=this.L;this.loop("engine",n?.34+.3*Math.min(1,e.load+(e.phase!=="free"&&e.phase!=="carry"?.2:0)):this.state==="title"?.15:0),this.loop("hydro",n?Math.min(.42,Math.abs(e.vth)*.22+(e.phase==="curl"||e.phase==="dump"||e.phase==="lift"?.25:0)):0),this.loop("scrape",n?Math.min(.75,e.load*.8):0),this.loop("tracks",n&&e.speed>.15?.4:0);let r=0;if(i.waterOn&&(r=this.fw||0,this.beat<.017)){r=0;let o=i.wbox;for(let a=o.z0;a<=o.z1;a+=4)for(let l=o.x0;l<=o.x1;l+=4){let c=a*i.n+l;i.w[c]>.02&&(r+=i.vel[c])}this.fw=r}this.loop("water",n?Math.min(.6,r*.03):0),this.loop("rain",this.W.rain.visible?.4:0),this.loop("birds",this.W.rain.visible||this.P?.amb!=="birds"?0:.3),this.loop("city",this.P?.amb==="city"?.3:0),n&&e.speed>.4&&e.dir<0&&(this.i?.dx||this.i?.dz)&&(this.bp=(this.bp||0)-t,this.bp<=0&&(this.bp=.9,this.au("beep",.25)))}hush(){for(let t in this.lp)this.lp[t]&&this.audio.stop(t),this.lp[t]=0}mouseAim(){this.v2.set(this.mouse.x,this.mouse.y),this.ray.setFromCamera(this.v2,this.camera);let t=this.ray.ray.origin,e=this.ray.ray.direction;if(e.y>-.02)return;let n=0,i=this.d.y;for(let a=0;a<5;a++)n=(i-t.y)/e.y,i=this.L.at(t.x+e.x*n,t.z+e.z*n);let r=t.x+e.x*n,o=t.z+e.z*n;this.aim.x+=(r-this.aim.x)*.25,this.aim.z+=(o-this.aim.z)*.25}look(t,e){let n=this.cam;n.off=da(n.off-t*.0055),n.up=Le(n.up+e*.004,.12,1.35),n.hold=3}camera_(t){let e=this.cam,n=this.d,i=this.L,r=n.D.s,o=this.camera,a=o.aspect,l=Le((1.25-a)/.75,0,1),c=e.first?1:1-Math.exp(-t*4.2),h,u,f,p,g,v;if(e.fly=Math.max(0,(e.fly||0)-t),this.cine){let A=this.cine;h=n.yaw+Ui+e.off+.25+A.t*.05,u=A.d?.62:.6,f=(A.d||(this.J.tier===3?13:5.6*r**.5))*(1+.35*l)+(A.k==="pass"?2:0),p=A.x,v=A.z,g=i.at(A.x,A.z)+.2}else if(this.state==="title")h=-1.15+Math.sin(this.t*.09)*.45,this.J.place==="pass"&&(h=-1.9+Math.sin(this.t*.09)*.3),u=.3,f=5.2*r**.82*(1+.45*l),p=n.x+Math.cos(n.yaw)*1.1*r,v=n.z-Math.sin(n.yaw)*1.1*r,g=n.y+.95*r*(1-.1*l);else{h=n.yaw+Ui+e.off,u=e.up,f=5.3*r**.84*e.zoom*(1+.62*l);let A=n.r*(.62-.1*l);p=n.x+Math.cos(n.yaw)*A,v=n.z-Math.sin(n.yaw)*A,g=i.at(n.x,n.z)+.35*r}(e.first||e.a===void 0)&&(e.a=h,e.e=u,e.d=f,e.tx=p,e.ty=g,e.tz=v,e.first=!1),e.a+=da(h-e.a)*(this.state==="play"&&!this.cine?1-Math.exp(-t*2.6):c*.5),e.a=da(e.a),e.e+=(u-e.e)*c,e.d+=(f-e.d)*c*.7,e.tx+=(p-e.tx)*c,e.ty+=(g-e.ty)*c,e.tz+=(v-e.tz)*c;let m=Math.cos(e.e),d=this.shake*.12*r**.6,_=(It()-.5)*d,x=(It()-.5)*d;if(this.quiet)return;if(this.cab&&this.state==="play"&&!this.cine){let A=n.D,S=n.R,E=n.th,R=A.eye,L=Math.cos(E),M=Math.sin(E),b=R[0]*L+R[2]*M,U=-R[0]*M+R[2]*L,C=R[1];o.position.set(n.x+S[0]*b+S[1]*C+S[2]*U+_,n.y+S[3]*b+S[4]*C+S[5]*U+x,n.z+S[6]*b+S[7]*C+S[8]*U);let P=n.world(n.rig.qx,Math.max(-.4,n.rig.qy*.6),this.lk||(this.lk={}));e.lx=e.lx===void 0?P.x:e.lx+(P.x-e.lx)*c*2,e.ly=e.ly===void 0?P.y:e.ly+(P.y-e.ly)*c,e.lz=e.lz===void 0?P.z:e.lz+(P.z-e.lz)*c*2,o.lookAt(e.lx,e.ly,e.lz)}else{let A=e.tx+Math.cos(e.a)*m*e.d,S=e.tz-Math.sin(e.a)*m*e.d,E=e.ty+Math.sin(e.e)*e.d,R=(i.inside(A,S)?i.at(A,S):this.base(A,S))+.5;E<R&&(E=R),o.position.set(A+_,E+x,S),o.lookAt(e.tx,e.ty,e.tz)}let y=this.cab&&this.state==="play"?68:46+6*l;Math.abs(o.fov-y)>.1&&(o.fov=y,o.updateProjectionMatrix())}render(){let t=this.W,e=this.d,n=this.rig,i=e.D.s,r=this.state==="play"&&!this.cine;n.root.position.set(e.x,e.y,e.z);let o=this.rm||(this.rm=new Ft),a=e.R;o.set(a[0],a[1],a[2],0,a[3],a[4],a[5],0,a[6],a[7],a[8],0,0,0,0,1),n.root.quaternion.setFromRotationMatrix(o),n.top.rotation.y=e.th,n.setFill(e.fill,e.tone,e.wet),n.tool==="grab"&&(n.jaw+=((e.phase==="lift"||e.phase==="set"?.35:.95)-n.jaw)*.15),n.pose();let l=e.phase==="free"||e.phase==="carry"?.0018:.004;n.top.position.y=Math.sin(this.t*60)*l*i;let c=this.cab&&this.state==="play"&&!this.cine;n.parts.man.visible=!c,n.parts.roof.visible=!(c&&n.tier===1),n.parts.body.visible=!(c&&n.tier>1);for(let d of this.objs)d.g.position.set(d.x,d.y,d.z),d.g.rotation.y=d.yaw||0,d.held?(d.g.rotation.x=Le(-(d.vz||0)*.06,-.3,.3),d.g.rotation.z=Le((d.vx||0)*.06,-.3,.3)):(d.g.rotation.x*=.8,d.g.rotation.z*=.8);let h=e.obj;if(this.sling.visible=!!(h&&h.held&&!h.grab),this.sling.visible){let d=h.ball?h.y+h.ball*.8:h.y+h.h*.86;this.sling.position.set(h.x,e.hov+.12*i,h.z),this.sling.scale.set(h.w*.75,Math.max(.1,e.hov+.12*i-d),h.w*.75),this.sling.rotation.y=h.yaw}let u=t.aim.value,f=t.aimD.value,p=r&&(e.phase==="free"||e.phase==="carry"||e.phase==="lift")&&!this.travel&&!c;u.set(e.aimX,e.aimZ,n.w/2,n.tool==="breaker"||n.tool==="grab"||e.phase!=="free"?.3*i:1.5*i),f.set(Math.cos(e.yaw),-Math.sin(e.yaw),0,p?e.phase==="free"?.9:.6:0),t.glow.value=this.state==="title"?.35:this.cine?.3:.86+.14*Math.sin(this.t*3),t.lamp.value.set(e.aimX,e.aimZ,1.5*i**.8,this.store.data.up.lamp&&this.state==="play"?this.J.sky==="rain"?1.1:.62:0),t.sync();let g=this.cam,v=this.cine?this.cine.x:e.x+Math.cos(e.yaw)*e.r*.5,m=this.cine?this.cine.z:e.z-Math.sin(e.yaw)*e.r*.5;if(t.shadow(v,this.L.at(v,m),m,this.J.tier===3?19:this.J.tier===2?14:10.5),t.sky.position.copy(this.camera.position),t.rain.visible&&t.rain.position.copy(this.camera.position),t.pm.uniforms.h.value=this.renderer.domElement.height/(2*Math.tan(this.camera.fov*Ui/360)),r){let d=this.L.goalAt(e.aimX,e.aimZ),_=this.L.at(e.aimX,e.aimZ),x=d===d?this.W.filling?d-_:_-d:null;this.ui.gauge(x,this.st?.tol||.1,this.W.filling),this.ui.act(this.btn(),e.fill,e.phase),this.ui.money(this.store.data.money),this.ui.time(this.time,this.J.par)}this.renderer.render(t.scene,this.camera)}async begin(t,e=!1){let n=this.store.data;this.store.shade(!0),this.hush(),this.over=null,this.cine=null,this.ui.cine(!1),this.ui.danger(null),this.ducks=null,(this.n!==t||e||this.done_)&&(e&&(n.part=null),await new Promise(i=>setTimeout(i,180)),await this.stage(t,e)),this.done_=!1,this.pause=!1,this.state="play",this.ui.play(!0),this.ui.job(this.txt().n,this.J.steps.length),this.ui.step(this.line(),this.J.steps.length,this.si),this.ui.tool(this.rig.tool),this.ui.softly(this.soft),this.ui.travel(!1),this.cam.first=!1,this.cam.off=.62,this.cam.up=.56,this.store.shade(!1),this.store.stage("playing"),this.say(this.resumed?st.say.resume:this.stepSay(this.si),6),this.au("start",.6),this.prog()}finish(){if(this.over==="win")return;this.over="win",this.hush();let t=this.J,e=this.store.data,n=this.miss===0&&this.spill<.45,i=this.time<=t.par,r=1+(n?1:0)+(i?1:0),o=this.n==="daily",a=o?e.daily!==Ii():!(e.stars[this.n]>0),l=Math.round(t.pay*(a?1:.35)*(1+.15*(r-1))/10)*10;e.money+=l,o?e.daily=Ii():(e.stars[this.n]=Math.max(e.stars[this.n],r),e.job=Math.max(e.job,this.n+1)),e.part=null,this.store.write(),this.done_=!0,this.state="result",this.npc.forEach(h=>{h.cheer=6}),this.au("fanfare",.7),this.over=null;let c=this.n===cn-1&&a;this.ui.result({J:t,n:this.n,st:r,a:n,b:i,pay:l,time:this.time,vol:this.vol,done:this.txt().done,last:c},{next:()=>this.after(c),again:()=>this.begin(this.n,!0),shop:()=>this.ui.shop(this,()=>this.after(c)),home:()=>this.home()})}after(t){if(t&&!this.seen.end){this.seen.end=1,this.ui.ending(()=>this.home());return}let e=this.store.data.job;e>=cn?this.home():this.begin(e,!0)}async home(){this.save(),this.hush(),this.store.submit(),this.store.shade(!0),await new Promise(n=>setTimeout(n,200)),this.cine=null,this.over=null,this.ui.cine(!1),this.ui.danger(null),this.ducks=null;let t=this.store.data.job,e=this.store.data.part;await this.stage(e&&e.k==="daily"?"daily":t<cn?t:"daily"),this.done_=!1,this.title(),this.store.shade(!1)}title(){this.state="title",this.ui.play(!1),this.cam.first=!0,this.ui.title(this)}quitTo(){this.home()}};var rn=globalThis.pogl,Fn=rn?.performance,js=rn?.kit,Rn=document.getElementById("game"),va=document.getElementById("shade"),Ve=new fa(document.getElementById("ui"));document.title=st.title;Rn.setAttribute("aria-label",st.title);Ve.loading(st.loading);va.style.opacity=.35;var Dr=new Map,O_={engine:.42,hydro:.3,scrape:.55,tracks:.4,water:.4,rain:.35,birds:.3,city:.3},Nr={play(s,t=1){Gn.data.mute||(rn?.audio?rn.audio.play(s,{volume:t,loop:!1}):ya.play(s,t))},loop(s,t=1){this.stop(s),!Gn.data.mute&&(rn?.audio?(rn.audio.play(s,{volume:O_[s]??t,loop:!0}),Dr.set(s,null)):Dr.set(s,ya.play(s,t,!0)))},stop(s){rn?.audio&&rn.audio.stop(s),Dr.get(s)?.stop(),Dr.delete(s)}},ya={ctx:null,buf:new Map,on(){if(!this.ctx){let s=globalThis.AudioContext||globalThis.webkitAudioContext;if(!s)return null;this.ctx=new s}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx},get(s){let t=this.buf.get(s);return t||(t=(rn?.sound?rn.sound(s):fetch(`./assets/${s}.wav`).then(e=>e.ok?e.arrayBuffer():Promise.reject(new Error(s)))).then(e=>this.ctx.decodeAudioData(e)).catch(()=>null),this.buf.set(s,t)),t},play(s,t,e=!1){if(!this.ctx&&!navigator.userActivation?.hasBeenActive)return{stop(){this.dead=1},set(){}};let n=this.on(),i={v:t,r:1,dead:0,stop(){this.dead=1,this.g&&(this.g.gain.setTargetAtTime(0,n.currentTime,.05),this.s.stop(n.currentTime+.3))},set(o,a){this.v=o,this.r=a,this.g&&(this.g.gain.setTargetAtTime(o,n.currentTime,.06),this.s.playbackRate.setTargetAtTime(a,n.currentTime,.08))}};if(!n)return i;let r=n.currentTime;return this.get(s).then(o=>{!o||i.dead||!e&&n.currentTime-r>.6||(i.s=n.createBufferSource(),i.g=n.createGain(),i.s.buffer=o,i.s.loop=e,i.g.gain.value=Math.min(1,i.v),i.s.playbackRate.value=i.r,i.s.connect(i.g).connect(rn?.out?.(n)||n.destination),i.s.start())}),i}};if(!rn?.audio){Nr.level=(s,t,e)=>{let n=Dr.get(s);e||!n||!n.g&&!ya.ctx?Nr.loop(s,t):n.set(Math.min(1,Math.max(0,t)),s==="engine"?1.06-.24*(Nr.bend||0):s==="hydro"?1.04-.2*(Nr.bend||0):1)};for(let s of["pointerup","touchend","keydown"])addEventListener(s,()=>ya.on(),{passive:!0})}var F_=s=>Object.fromEntries(Object.keys(s).map(t=>[t,0])),_h=()=>({v:1,job:0,money:0,best:0,daily:0,stars:Array(cn).fill(0),gems:Array(Pi.length).fill(0),up:F_($i),use:"bucket",color:0,pro:0,mute:0,part:null}),ts=(s,t=1e12)=>Number.isInteger(s)&&s>=0?Math.min(t,s):0,B_=s=>{let t=_h();t.job=ts(s.job,cn);for(let n of["money","best","daily"])t[n]=ts(s[n]);t.stars=t.stars.map((n,i)=>ts(s.stars?.[i],3)),t.gems=t.gems.map((n,i)=>ts(s.gems?.[i],1));for(let n in t.up)t.up[n]=s.up?.[n]?1:0;t.use=s.use==="big"&&t.up.big?"big":"bucket",t.color=t.up.paint?ts(s.color,3):0,t.pro=ts(s.pro,1),t.mute=ts(s.mute,1);let e=s.part;return e&&typeof e.k=="string"&&typeof e=="object"&&(e.k==="daily"?t.job>=cn:/^\d+$/.test(e.k)&&+e.k<=t.job&&+e.k<cn)&&(t.part=e),t},xh=!1,_a=!1,ma=0,ga=0,xa=!1,Gn={data:_h(),async load(){if(!rn?.load)return!0;try{let s=await rn.load();if(_a)return s==null&&(xh=!0,this.write()),!1;xh=!0,s&&s.v===1&&(this.data=B_(s))}catch(s){console.warn("load",s)}return!0},write(){xh&&Promise.resolve(rn.save(this.data)).catch(s=>console.warn("save",s))},reset(){let{best:s,pro:t,mute:e}=this.data;this.data={..._h(),best:s,pro:t,mute:e},this.write()},rank(){let s=this.data.job;return st.ranks[s>=12?4:s>=8?3:s>=5?2:s>=2?1:0]},scoop(s){if(!(s>0))return;xa||(js?.score?.start(),xa=!0,ma=0,ga=0),ga+=s*1e3;let t=Math.floor(ga);t&&(ga-=t,ma+=t,js?.score?.add(t,"soil"),ma>this.data.best&&(this.data.best=ma))},gem(s){let t=!this.data.gems[s];return this.data.gems[s]=1,this.write(),t},submit(){xa&&js?.score?.end(),xa=!1},stage(s){Fn?.reportStage?.(s)},shade(s){va.style.opacity=s?1:0}};async function z_(){let s=matchMedia("(pointer:coarse)").matches,t=new Co({canvas:Rn,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Mc;let e=new De(50,1,.1,400),n=()=>{t.setPixelRatio(Math.min(devicePixelRatio,s?1.5:2)),t.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()},i=null;if(Fn)try{i=Fn.fitRenderer(t,e),Fn.registerSurface(Rn,{kind:"webgl2",resize:i,dispose:()=>t.dispose()})}catch(C){console.warn(C),i=null}i||(n(),addEventListener("resize",n));let r=Gn.load(),o=await Cf(t,s),a=new pa({W:o,renderer:t,camera:e,ui:Ve,audio:Nr,store:Gn});a.touch=s,Ve.inp=a.inp,Ve.touch(s);let l=()=>{let C=Gn.data,P=C.part;return Ve.pro(!!C.pro),a.stage(P?P.k==="daily"?"daily":+P.k:C.job<cn?C.job:"daily")},c=await Promise.race([r.then(()=>!0),new Promise(C=>setTimeout(C,4e3,!1))]);await l(),js?.bind?.(Rn);let h=()=>{t.toneMappingExposure=js?.value?.("light","exposure",1)??1};h(),js?.onValue?.(h);let u=new Map,f=0,p=()=>{let[C,P]=[...u.values()];return Math.hypot(C.x-P.x,C.y-P.y)},g=C=>{(a.mouse||(a.mouse={x:0,y:0})).x=C.clientX/innerWidth*2-1,a.mouse.y=1-C.clientY/innerHeight*2},v=()=>a.state==="play"&&!a.pause,m=C=>{a.touch!==C&&(a.touch=C,Ve.touch(C),C&&(a.mouse=null))},d=C=>{a.cam.zoom=Math.min(1.7,Math.max(.6,a.cam.zoom+C))};addEventListener("pointerdown",C=>{C.pointerType==="touch"&&m(!0)},!0),Rn.addEventListener("pointerdown",C=>{if(v()){Rn.focus({preventScroll:!0});try{Rn.setPointerCapture(C.pointerId)}catch{}C.pointerType==="mouse"?(m(!1),g(C),C.button===0?a.inp.press=a.inp.hold=!0:u.set(C.pointerId,{x:C.clientX,y:C.clientY})):(u.set(C.pointerId,{x:C.clientX,y:C.clientY}),u.size>1&&(f=p())),C.preventDefault()}}),Rn.addEventListener("pointermove",C=>{let P=u.get(C.pointerId);if(P){let Y=C.clientX-P.x,z=C.clientY-P.y;if(P.x=C.clientX,P.y=C.clientY,u.size>1){let $=p();d((f-$)*.004),f=$}else a.look(Y,z)}else C.pointerType==="mouse"&&(m(!1),g(C))});for(let C of["pointerup","pointercancel","lostpointercapture"])Rn.addEventListener(C,P=>{u.delete(P.pointerId),P.pointerType==="mouse"&&(a.inp.hold=!1)});Rn.addEventListener("wheel",C=>{d(Math.sign(C.deltaY)*.08),C.preventDefault()},{passive:!1});let _=()=>{if(!(a.state!=="play"||a.over||a.cine)){if(a.pause){a.pause=!1,Ve.close();return}a.pause=!0,a.save(),a.hush(),Ve.paused(a,()=>{a.pause=!1,Ve.close()})}},x=C=>{if(v()){if(C==="soft")a.soft=!a.soft,Ve.softly(a.soft);else if(C==="travel")a.travel=!a.travel,Ve.travel(a.travel);else if(C==="view")a.cab=!a.cab,a.cam.first=!0,Ve.view(a.cab);else if(C==="tool"){let P=a.rig.tool==="big"?"bucket":"big";a.setTool(P),a.rig.tool===P&&(Gn.data.use=P,Gn.write())}a.au("click",.5)}};Ve.onpause=_,Ve.onchip=x,Ve.canTool=()=>!!Gn.data.up.big,document.getElementById("ui").addEventListener("click",C=>{C.target.closest(".modal button")&&a.au("click",.5)},!0),addEventListener("keydown",C=>{if(C.metaKey||C.ctrlKey||C.altKey)return;let P=C.code,Y=/^(Arrow|Key[WASD])/.test(P);P==="Escape"&&!C.repeat&&_(),!(!v()||document.activeElement?.closest?.(".modal"))&&((Y||P==="Space")&&C.preventDefault(),a.keys[P]=!0,!C.repeat&&(P==="Space"&&(a.inp.press=a.inp.hold=!0),P.startsWith("Shift")&&x("soft"),P==="KeyC"&&x("view"),P==="KeyB"&&x("tool")))}),addEventListener("keyup",C=>{a.keys[C.code]=!1,C.code==="Space"&&(a.inp.hold=!1)});let y=()=>{for(let C in a.keys)a.keys[C]=!1;a.inp.hold=!1,u.clear()};addEventListener("blur",y),document.addEventListener("contextmenu",C=>C.preventDefault()),document.addEventListener("visibilitychange",()=>{document.hidden&&(y(),a.state==="play"&&a.save())});let A=a.begin.bind(a);a.begin=(...C)=>(_a=!0,A(...C)),a.title(),c||r.then(async C=>{if(!C||_a||a.state!=="title")return;let P=Gn.data;(P.job||P.part)&&await l(),_a||a.title()}),a.update(.016);let S=[];o.scene.traverse(C=>{C.visible||(S.push(C),C.visible=!0)}),Fn&&Fn.warm(t,o.scene,e),t.render(o.scene,e),S.forEach(C=>{C.visible=!1}),a.render(),va.style.opacity=0,Fn?.reportPlayable();let E=1,R=!1,L=!1;Fn?.onLifecycle?.(({active:C})=>{L=!C}),Rn.addEventListener("webglcontextlost",C=>{C.preventDefault(),R=!0}),Rn.addEventListener("webglcontextrestored",()=>{R=!1});let M=C=>{if(!R&&!L)for(let P=0;P<E;P++)U.bot?.(a,C),a.update(Math.min(C>0?C:0,.05))},b=()=>{R||a.render()},U={game:a,W:o,renderer:t,camera:e,store:Gn,ui:Ve,bot:null,set speed(C){E=C}};if(Fn)Fn.createLoop({adaptiveRender:!0,update:M,render:b});else{let C=performance.now(),P=Y=>{M((Y-C)/1e3),C=Y,b(),requestAnimationFrame(P)};requestAnimationFrame(P)}globalThis.__show?.(U),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(globalThis.__game=U)}z_().catch(s=>{console.error(s),Ve.loading(st.failed),va.style.opacity=0,Fn?.reportFailure?.("graphics","BOOT_FAILED",{fatal:!0})});var Of=document.getElementById("ui"),H_=document.getElementById("boot"),kf=()=>Of.querySelector('[data-id="start"]')?(H_?.remove(),setTimeout(Ih,300),!0):!1;if(!kf()){let s=new MutationObserver(()=>{kf()&&s.disconnect()});s.observe(Of,{childList:!0,subtree:!0})}self!==top&&document.documentElement.classList.add("framed");})();
