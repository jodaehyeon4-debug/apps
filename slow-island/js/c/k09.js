import{A as ie,D as B,E as ce,F as c,I as x,L as D,N as s,O as ve,T as _,X as se,aa as O,b as te,c as oe,ka as m,la as he,ma as C,n as V,p as re,q as L,v as ne,w as W,x as le}from"./k02.js";var i={mode:"soft",shadeSteps:1,timeTint:.9,shadeTint:.7,shadeMaxK:.85,shadeCut:.15,deepCut:-.35,aoCut:.68,edgePx:1,light:{keep:.6,up:.95,front:.5,side:-.38},warmMax:.22,vol:{wrap:.42,shade:.3,hue:.45,cool:[.97,.95,1.1],gain:.98,nightGain:1.25,nightKeep:.55,nightWarm:[1.16,1,.98],sky:.1,bounce:.2,bounceCol:"sand",bounceGround:.3,sss:.085,rim:.55,aoPow:1.7,creaseCol:"lampPost",dent:.05,face:.55},line:"none",lineScale:1,lineWidth:.012,lineMinPx:1.25,lineMaxPx:3,lineDark:.58,lineInk:.25,grain:0,face:{eyeW:.12,eyeH:.15,eyeGap:.34,eyeY:.47,glint:.3,blushW:.13,blushH:.085,blushMix:.75,blushU:.29,blushDV:.105,mouthDV:.115,mouthDVNose:.135,noseDV:.065,stroke:.018,noseW:.055,noseH:.04,mouthW:.12,blinkMin:3.5,blinkMax:6.5,blinkPoses:2,doubleBlink:.15},faceR1:{eyeW:.1,eyeH:.125,eyeGap:.36,eyeY:.45,blushU:.27,blushDV:.085,mouthDV:.1,mouthDVNose:.125,noseDV:.06},idleLift:12,wobble:.012,tris:{player:1e4,proxy:3500,clay0:8e3,clay1:2e3}},U={r1:{shade:1,line:"color",lineW:1,grain:0,face:"r1",lift:0},r2:{shade:3,line:"none",lineW:1,grain:0,face:"r2",lift:1}};i.cute={share:.52,leg:.115,torsoY:1,torsoMax:.38,wide:1.14,arm:.84,height:.96,sink:.06,hx:1,hy:1,hz:1,square:.1,pear:.08,flat:.03,player:{leg:.155,torsoMax:.35},eye:{types:[[1,.07,.09,0],[1,.09,.116,0],[1,.078,.078,0],[3,.105,.115,0],[1,.072,.092,0]],gap:1.08,dv:-.045,blush:1.1,blushDv:-.012,fix:{neuru:{gap:.9,dv:-.02,k:1.05},daon:{gap:.92,dv:-.01},goguma:{gap:1,dv:0}}}};typeof window<"u"&&window.__cute!==void 0&&(i.cute=window.__cute);var v={z0:0,R:34,on:1},pe=`
uniform vec3 uBend; // (원점 z, 반지름, 켜짐)
vec3 islandBend(vec3 p){
  float th = (p.z - uBend.x) / uBend.y * uBend.z;
  float r = uBend.y + p.y;
  vec3 b = vec3(p.x, r * cos(th) - uBend.y, uBend.x + r * sin(th));
  return mix(p, b, step(0.5, uBend.z));
}`;function De(e,a={}){let u=(e.z-v.z0)/v.R*v.on,r=v.R+e.y;return v.on?(a.x=e.x,a.y=r*Math.cos(u)-v.R,a.z=v.z0+r*Math.sin(u),a):(a.x=e.x,a.y=e.y,a.z=e.z,a)}function Oe(e,a,u=0){if(!v.on){if(Math.abs(a.y)<1e-6)return null;let g=(u-e.y)/a.y;return g>0?{x:e.x+a.x*g,y:u,z:e.z+a.z*g}:null}let r=v.R+u,l=e.y+v.R,t=e.z-v.z0,o=a.y*a.y+a.z*a.z,n=2*(l*a.y+t*a.z),d=l*l+t*t-r*r;if(o<1e-9)return null;let h=n*n-4*o*d;if(h<0)return null;let f=Math.sqrt(h),E=(-n-f)/(2*o);if(E<=0&&(E=(-n+f)/(2*o)),E<=0)return null;let H=l+a.y*E,N=t+a.z*E,F=Math.atan2(N,H);return{x:e.x+a.x*E,y:u,z:v.z0+v.R*F}}var G=1e4,S=new se(1,1);S.compareFunction=ie;S.minFilter=S.magFilter=re;S.needsUpdate=!0;var Fe=(()=>{let a=new Uint16Array(262144),u=ve.toHalfFloat,r=20261222,l=()=>{r=r+1831565813>>>0;let o=r;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296};for(let o=0;o<256*256;o++){let n=u(l());a[o*4]=a[o*4+1]=a[o*4+2]=a[o*4+3]=n}let t=new O(a,256,256,W,ne);return t.wrapS=t.wrapT=V,t.magFilter=t.minFilter=L,t.colorSpace=le,t.needsUpdate=!0,t.name="noise",t})(),b={uNoise:{value:Fe},uBend:{value:new x(0,34,1)},uFocus:{value:new x},uLit:{value:new s(1,1,1)},uShade:{value:new s(.5,.5,.6)},uHaze:{value:new s(.8,.9,.95)},uHazeRange:{value:new B(8,20)},uSkyTop:{value:new s(.2,.55,.87)},uSkyBot:{value:new s(.7,.87,.95)},uSunDir:{value:new x(0,.85,.53)},uShadowK:{value:1},uGround:{value:m("grass.spring").clone()},uNight:{value:0},uLampOn:{value:0},uLampPos:{value:[0,1,2,3].map(()=>new x(G,-100,G))},uSnow:{value:0},uTime:{value:0},uAmbT:{value:0},uWet:{value:0},uArtA:{value:new c(C.wrap,C.rampLo,C.rampHi,C.detail)},uArtB:{value:new c(C.skyFill,C.bounce,C.rim,C.hazeMax)},uLampCol:{value:m("lampGlow").clone()},uSnowCol:{value:m("snow").clone()},uQuality:{value:new c(0,0,0,0)},uShadowMap:{value:S},uShadowMat:{value:new D},uShadowTexel:{value:1/2048}};function qe(...e){let a={},u=e.length?e:Object.keys(b);for(let r of u){if(!b[r])throw new Error("FU에 없는 유니폼: "+r);a[r]=b[r]}return a}function Te(){b.uBend.value.set(v.z0,v.R,v.on)}var A=[];function Ie(e){A=(e||[]).map(a=>({x:a.x,y:a.y,z:a.z})),me(b.uFocus.value)}var P=[-1,-1,-1,-1],M=[0,0,0,0];function me(e){for(let u=0;u<4;u++)P[u]=-1,M[u]=1/0;for(let u=0;u<A.length;u++){let r=A[u].x-e.x,l=A[u].z-e.z,t=r*r+l*l;for(let o=0;o<4;o++)if(t<M[o]){for(let n=3;n>o;n--)M[n]=M[n-1],P[n]=P[n-1];M[o]=t,P[o]=u;break}}let a=b.uLampPos.value;for(let u=0;u<4;u++){let r=A[P[u]];r?a[u].set(r.x,r.y,r.z):a[u].set(G,-100,G)}}var ke=new s("#E4EDFF"),ye=NaN,xe="",y=null,q=0;function je({hour:e=12,weather:a="sunny",season:u="spring",focus:r=null,dt:l=0}={}){(!y||Math.abs(e-ye)>1e-4||a!==xe)&&(y=he(e,a),ye=e,xe=a);let t=b;Te(),r&&t.uFocus.value.set(r.x,r.y||0,r.z),t.uLit.value.copy(y.lit),u==="winter"&&t.uLit.value.multiply(ke),t.uShade.value.copy(y.shade),t.uHaze.value.copy(y.haze),t.uHazeRange.value.set(y.hazeNear,y.hazeFar),t.uSkyTop.value.copy(y.top),t.uSkyBot.value.copy(y.bot),t.uSunDir.value.copy(y.dir);{let o=Math.max(0,Math.min(1,(y.dir.y-.2)/.4));t.uShadowK.value=y.shadowK*(C.lowSunShadow+(1-C.lowSunShadow)*o*o*(3-2*o))}if(t.uGround.value.copy(m("grass."+u)),t.uNight.value=y.night,t.uQuality.value.z=a==="sunny"?.4*(1-y.night):0,t.uSnow.value=u==="winter"?a==="snow"?1:.94:a==="snow"?.9:0,q=y.lamps?1:0,l<=0)t.uLampOn.value=q;else{let o=l/.5;t.uLampOn.value+=Math.max(-o,Math.min(o,q-t.uLampOn.value))}t.uTime.value+=l;{let o=a==="rain"?1:0;t.uWet.value=l<=0?o:t.uWet.value+Math.max(-l/6,Math.min(l/2,o-t.uWet.value))}return t.uAmbT.value=Math.floor(t.uTime.value*C.ambientHz)/C.ambientHz,me(t.uFocus.value),y}var Ee={none:0,color:1,ink:2},K=3,we=i.mode==="soft"?K:i.shadeSteps,Re={value:new c(we,Ee[i.line]??0,i.lineScale??1,i.grain)},p={shade:we,line:i.line,lineW:i.lineScale??1,grain:i.grain>0?1:0,face:"r2",lift:1},Q=new Set,j=new Set;function Le(e){return e?e>=1?.04:e:0}function Je(e={}){e.preset&&U[e.preset]&&(e={...U[e.preset],...e,preset:void 0}),e.mode!=null&&(p.shade=e.mode==="soft"?K:p.shade===K?i.shadeSteps:p.shade),e.shade!=null&&(p.shade=Math.max(0,Math.min(K,e.shade|0))),e.line!=null&&(p.line=e.line),e.lineW!=null&&(p.lineW=e.lineW),e.grain!=null&&(p.grain=e.grain);let a=!1;e.face!=null&&e.face!==p.face&&(p.face=e.face==="r1"?"r1":"r2",a=!0),e.lift!=null&&+e.lift!==p.lift&&(p.lift=+e.lift?1:0,a=!0),Re.value.set(p.shade,Ee[p.line]??0,p.lineW,Le(p.grain));let u=p.line!=="none";for(let r of Q)r.visible=u;if(a)for(let r of j)r(Be())}function Be(){return{...p}}function ea(e){return j.add(e),()=>j.delete(e)}function aa(e){Q.add(e),e.visible=p.line!=="none"}function ua(e){Q.delete(e)}var I=null;function Pe(){let a=new Uint8Array(16384),u=12345,r=()=>(u=u*1103515245+12345&2147483647)/2147483647,l=8,t=[];for(let h=0;h<l*l;h++)t.push(r());let o=(h,f)=>t[(f%l+l)%l*l+(h%l+l)%l],n=h=>h*h*(3-2*h);for(let h=0;h<64;h++)for(let f=0;f<64;f++){let E=0,H=.6,N=0;for(let g=0;g<2;g++){let Z=(g+1)*l/64,$=f*Z,X=h*Z,T=Math.floor($),k=Math.floor(X),J=n($-T),ee=n(X-k),ae=o(T,k),Se=o(T+1,k),ue=o(T,k+1),ze=o(T+1,k+1);E+=H*((ae+(Se-ae)*J)*(1-ee)+(ue+(ze-ue)*J)*ee),N+=H,H*=.5}let F=Math.round(E/N*255);a.set([F,F,F,255],(h*64+f)*4)}let d=new O(a,64,64,W);return d.wrapS=d.wrapT=V,d.magFilter=L,d.minFilter=L,d.needsUpdate=!0,d}var fe={value:null},z=new s(1,1,1),w=new s,R=new s,Ce=new s,de=new s;function Y(e){return e.uCharLit||(I||(I=Pe(),fe.value=I),e.uCharLit={value:new s(1,1,1)},e.uCharShadeK={value:new s(1,1,1)},e.uCharLight={value:new x(0,1,.45).normalize()},e.uCharStyle=Re,e.uCharBounce={value:new s(0,0,0)},e.uShadowMap||(e.uShadowMap={value:S},e.uShadowMat={value:new D},e.uShadowTexel={value:1/2048}),e.uShadowK||(e.uShadowK={value:1}),e.uQuality||(e.uQuality={value:new c}),e.uCharRim={value:new s(0,0,0)},e.uCharSky={value:new s(1,1,1)},e.uCharVol={value:new c},e.uCharAO={value:new c},e.uCharLineCss={value:new c(720,i.lineMinPx,i.lineMaxPx,i.lineWidth)},e.uCharCut={value:new c(i.shadeCut,i.deepCut,i.aoCut,i.edgePx)},e.uCharLineK={value:new B(i.lineDark,i.lineInk)},e.uCharGlow={value:m("lampGlow").clone()},e.uCharInk={value:m("ink").clone()},e.uCharEyeW={value:m("eyeWhite").clone()},e.uCharBlush={value:m("blush").clone()},e.uCharMouth={value:m("mouthInner").clone()},e.uCharGrain=fe),e}function ta(e,a,u){Y(e);let r=e.uCharLit.value.copy(z).lerp(a.lit,i.timeTint),l=i.shadeMaxK??1;if(R.setRGB(Math.min(l,a.shade.r/Math.max(a.lit.r,.001)),Math.min(l,a.shade.g/Math.max(a.lit.g,.001)),Math.min(l,a.shade.b/Math.max(a.lit.b,.001))),p.shade===K){let n=i.vol,d=Math.max(.001,.2126*R.r+.7152*R.g+.0722*R.b),h=a.night||0;Ce.setRGB(R.r/d,R.g/d,R.b/d).lerp(z,1-n.hue).multiply(w.setRGB(n.cool[0],n.cool[1],n.cool[2])).multiplyScalar(n.shade),e.uCharShadeK.value.copy(Ce);{let f=.2126*r.r+.7152*r.g+.0722*r.b;r.lerp(w.setRGB(f*n.nightWarm[0],f*n.nightWarm[1],f*n.nightWarm[2]),n.nightKeep*h)}r.multiplyScalar(n.gain+(n.nightGain-n.gain)*h),de.copy(e.uGround?e.uGround.value:m("grass.spring")),e.uCharBounce.value.copy(m(n.bounceCol)).lerp(de,n.bounceGround).multiply(r).multiplyScalar(n.bounce),w.copy(a.top||z).lerp(a.bot||z,.5),e.uCharRim.value.copy(w).lerp(z,.25).multiplyScalar(n.rim*(1-.35*h)),e.uCharSky.value.copy(w).lerp(z,.35).multiplyScalar(n.sky*(1-.3*h)),e.uCharVol.value.set(n.wrap,n.sss*(1-.5*h),n.dent,n.face),w.copy(m(n.creaseCol)),e.uCharAO.value.set(n.aoPow,w.r,w.g,w.b)}else e.uCharShadeK.value.copy(z).lerp(R,i.shadeTint),e.uCharBounce.value.setRGB(0,0,0),e.uCharRim.value.setRGB(0,0,0),e.uCharSky.value.setRGB(0,0,0),e.uCharVol.value.set(.4,0,0,0),e.uCharAO.value.set(1,1,1,1);let t=i.light,o=a.dir;e.uCharLight.value.set(o.x*t.keep+(t.side||0),t.up,o.z*t.keep+t.front).normalize(),u&&(e.uCharLineCss.value.x=u)}function oa(){let e={uBend:{value:new x(v.z0,v.R,v.on)},uFocus:{value:new x},uLit:{value:new s(1,1,1)},uShade:{value:new s(1,1,1)},uHaze:{value:new s(1,1,1)},uHazeRange:{value:new B(8,20)},uSunDir:{value:new x(0,1,0)},uNight:{value:0},uTime:{value:0}};return Y(e)}function ra(e,a,u,r=0){e.uBend.value.set(v.z0,v.R,v.on),u&&e.uFocus.value.set(u.x,u.y||0,u.z),e.uLit.value.copy(a.lit),e.uShade.value.copy(a.shade),e.uHaze.value.copy(a.haze),e.uHazeRange.value.set(a.hazeNear,a.hazeFar),e.uSunDir.value.copy(a.dir),e.uNight.value=a.night,e.uTime.value=r}var ge=`
${pe}
attribute vec4 aLabA; attribute vec4 aLabB; attribute vec4 aPart; attribute float aAO;
uniform vec3 uPivN, uPivS, uPivH, uPivT, uPivE;
uniform mat3 uRHead, uRArmL, uRArmR, uRLegL, uRLegR, uRTail, uREarL, uREarR, uRBody, uRBodyN;
uniform vec3 uBodyT;
uniform vec3 uFaceR, uFaceU, uFaceF;
uniform vec4 uEyeC;      // 눈 구슬의 가운데(|x|, y, z), w = 구슬 눈이 있음(0이면 눈을 데칼로 그린다)
uniform vec4 uEyeR;      // 구운 구슬의 반지름(가로, 세로), 위·아래 벌어짐(턱), 비워 둠
uniform vec4 uEyeS;      // 구슬 늘림(가로, 세로), 휘기(+ 위로 볼록), 반달 자르기
uniform vec3 uPartOff;   // 이 메시를 몸 좌표의 제자리로 옮기는 값(따로 그리는 머리 = 목 축 위). 몸은 0
varying vec4 vLabA; varying vec4 vLabB; varying float vFlatZ; varying vec3 vEye;
// 2등신(ent/cute.js 가 채운다). uCuA: 다리 끝(옛 엉덩이 높이), 옛 턱, 발 높이, 켜짐 / uCuB: 발·정강이·몸통 세로 곱, 몸 가로 곱 / uCuC: 머리 곱(가로, 세로, 앞뒤), 새 턱 높이
// uCuD: 네모 정도, 아래볼 정도, 정수리 누르기, 팔 길이 / uCuK: 머리 가운데 y, 반폭, 반높이, 눈 납작하게
uniform vec4 uCuA, uCuB, uCuC, uCuD, uCuK; uniform vec3 uCuS;
vec3 cuteP(vec3 p, float h, float arm){
  // 팔: 어깨를 축으로 짧게
  if (arm > 0.001){ vec3 s = vec3(p.x < 0.0 ? -uCuS.x : uCuS.x, uCuS.yz); p = mix(p, s + (p - s) * uCuD.w, arm); }
  float y = p.y, y1 = min(y, uCuA.z) * uCuB.x + clamp(y - uCuA.z, 0.0, uCuA.x - uCuA.z) * uCuB.y + max(y - uCuA.x, 0.0) * uCuB.z;
  vec3 b = vec3(p.x * uCuB.w, y1, p.z * uCuB.w);
  if (h < 0.001) return b;
  vec3 q = p - vec3(0.0, uCuK.x, 0.0), u = q / vec3(uCuK.y, uCuK.z, uCuK.y);
  float r = length(u) + 1e-5; vec3 a = abs(u) / r;
  float sq = 1.0 / pow(pow(a.x, 3.4) + pow(a.y, 3.4) + pow(a.z, 3.4), 0.29412);           // 방향마다 네모로 부풀리는 곱(축 방향 1)
  q *= 1.0 + (sq - 1.0) * uCuD.x * (1.0 - smoothstep(1.25, 1.7, r));
  float t = clamp(u.y, -1.0, 1.3); q.xz *= 1.0 - uCuD.y * t * (t > 0.0 ? 0.75 : 1.0);
  q.y -= uCuD.z * uCuK.z * max(0.0, u.y) * max(0.0, u.y) * (1.0 - smoothstep(1.0, 1.35, u.y));
  vec3 c = vec3(q.x * uCuC.x, (q.y + uCuK.z) * uCuC.y + uCuC.w, q.z * uCuC.z);
  return mix(b, c, h);
}
void cute(inout vec3 p, inout vec3 n){
  if (uCuA.w < 0.5) return;
  vec3 k = abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), t1 = normalize(cross(k, n)), t2 = cross(n, t1); const float e = 0.006;
  vec3 o = cuteP(p, aPart.x, aPart.y), d1 = cuteP(p + t1 * e, aPart.x, aPart.y) - o, d2 = cuteP(p + t2 * e, aPart.x, aPart.y) - o;
  vec3 m = cross(d1, d2); float l = length(m); if (l > 1e-9) n = m / l; p = o;
}
// 눈 구슬(색 번호 7)을 표정에 맞게 누르고 휜다. 부리 아래쪽(머리이면서 셋째 무게)은 말할 때 벌어진다
void faceShape(inout vec3 p, inout vec3 n){
  vEye = vec3(0.0);
  if (uCuK.w > 0.5 && aLabB.w > 0.5){                       // 구슬 눈을 얼굴에 납작하게 눕힌다(눈은 그림으로 그린다)
    vec3 c = vec3(p.x < 0.0 ? -uEyeC.x : uEyeC.x, uEyeC.yz), e = p - c; float d = dot(e, uFaceF);
    p = c + (e - uFaceF * d) + uFaceF * clamp(d, -0.03, 0.0); n = normalize((p - vec3(0.0, uCuK.x, 0.0)) / vec3(uCuK.y * uCuK.y, uCuK.z * uCuK.z, uCuK.y * uCuK.y)); return;
  }
  if (uCuK.w > 0.5 && aPart.x > 0.5){                        // 구슬이 박혔던 자리 둘레의 홈: 법선을 머리 둥근 면으로 편다
    vec3 c = vec3(p.x < 0.0 ? -uEyeC.x : uEyeC.x, uEyeC.yz), e = p - c; float d = dot(e, uFaceF), r = length(vec2(dot(e, uFaceR) / uEyeR.x, dot(e, uFaceU) / uEyeR.y));
    float k = (1.0 - smoothstep(1.3, 2.1, r)) * (1.0 - smoothstep(0.02, 0.05, abs(d)));
    n = normalize(mix(n, normalize((p - vec3(0.0, uCuK.x, 0.0)) / vec3(uCuK.y * uCuK.y, uCuK.z * uCuK.z, uCuK.y * uCuK.y)), k));
  }
  if (uEyeC.w > 0.5 && aLabB.w > 0.5){
    vec3 c = vec3(p.x < 0.0 ? -uEyeC.x : uEyeC.x, uEyeC.yz), e = p - c;
    float u = dot(e, uFaceR) / uEyeR.x, v = dot(e, uFaceU) / uEyeR.y, d = dot(e, uFaceF);
    float v2 = max(v, uEyeS.w), y = v2 * uEyeS.y + uEyeS.z * (0.45 - u * u);
    p = c + uFaceR * (u * uEyeR.x * uEyeS.x) + uFaceU * (y * uEyeR.y) + uFaceF * d;
    n = normalize(uFaceR * dot(n, uFaceR) / uEyeS.x + uFaceU * dot(n, uFaceU) / max(uEyeS.y, 0.2) + uFaceF * dot(n, uFaceF));
    vEye = vec3(u, v2, 1.0);
  } else if (aPart.x > 0.5 && aPart.z > 0.0) p -= uFaceU * (uEyeR.z * aPart.z);
}
vec3 sideP(vec3 piv, float L){ return vec3(mix(-abs(piv.x), abs(piv.x), L), piv.yz); }
// 퍼펫 변형: 꼬리·귀 → 팔 → 다리 → 머리 → 몸 전체. 왼쪽(+x)·오른쪽은 움직이기 전 x의 부호
void puppet(inout vec3 p, inout vec3 n){
  vec3 p0 = p; float L = step(0.0, p0.x); float w; vec3 piv; mat3 R;
  w = aPart.w;
  if (w > 0.001){
    if (aPart.x > 0.5){ piv = sideP(uPivE, L); R = L > 0.5 ? uREarL : uREarR; } else { piv = uPivT; R = uRTail; }
    p = mix(p, R * (p - piv) + piv, w); n = mix(n, R * n, w);
  }
  w = aPart.y;
  if (w > 0.001){ piv = sideP(uPivS, L); R = L > 0.5 ? uRArmL : uRArmR; p = mix(p, R * (p - piv) + piv, w); n = mix(n, R * n, w); }
  w = aPart.x > 0.5 ? 0.0 : aPart.z;
  if (w > 0.001){ piv = sideP(uPivH, L); R = L > 0.5 ? uRLegL : uRLegR; p = mix(p, R * (p - piv) + piv, w); n = mix(n, R * n, w); }
  w = aPart.x;
  if (w > 0.001){ p = mix(p, uRHead * (p - uPivN) + uPivN, w); n = mix(n, uRHead * n, w); }
  p = uRBody * p + uBodyT; n = normalize(uRBodyN * n);
}`,be=`
uniform vec3 uPal[8];
varying vec4 vLabA; varying vec4 vLabB; varying float vFlatZ;
uniform vec3 uFocus; uniform vec3 uHaze; uniform vec2 uHazeRange;
uniform vec3 uCharLit; uniform vec4 uCharStyle; uniform vec4 uCharCut; uniform vec3 uCharGlow; uniform vec3 uCharInk;
uniform float uWarm;
// 가중치가 가장 큰 색 번호의 색. 1·2위 차이로 경계를 화면 1픽셀만 다듬는다
vec3 pickColor(){
  float w[8];
  w[0] = vLabA.x; w[1] = vLabA.y; w[2] = vLabA.z; w[3] = vLabA.w; w[4] = vLabB.x; w[5] = vLabB.y; w[6] = vLabB.z; w[7] = vLabB.w;
  int i1 = 0, i2 = 1; float m1 = -1.0, m2 = -1.0;
  for (int i = 0; i < 8; i++){ float v = w[i]; if (v > m1){ m2 = m1; i2 = i1; m1 = v; i1 = i; } else if (v > m2){ m2 = v; i2 = i; } }
  float d = m1 - m2; float fw = max(fwidth(d) * uCharCut.w, 1e-5);
  float t = clamp(0.5 + 0.5 * d / fw, 0.5, 1.0);
  return mix(uPal[i2], uPal[i1], t);
}
vec3 applyHaze(vec3 c){
  float d = max(0.0, uFocus.z - vFlatZ);
  return mix(c, uHaze, smoothstep(uHazeRange.x, uHazeRange.y, d) * 0.35);
}`,Me=`
${ge}
varying vec3 vRest; varying vec3 vRestN; varying vec3 vN; varying vec4 vPart; varying float vAO; varying vec3 vView; varying float vSun;
uniform highp sampler2DShadow uShadowMap; uniform mat4 uShadowMat; uniform float uShadowTexel; uniform float uShadowK; uniform vec4 uQuality;
// 나무·집이 드리운 그림자(고정 물체의 그림자 지도)를 정점마다 읽는다. 점토 몸 위로 부드럽게 흐른다
float sunAt(vec3 p){
  if (uQuality.y < 0.5) return 1.0;
  vec4 sc = uShadowMat * vec4(p, 1.0);
  if (sc.x < 0.02 || sc.x > 0.98 || sc.y < 0.02 || sc.y > 0.98 || sc.z > 1.0) return 1.0;
  float z = sc.z - 0.003, o = uShadowTexel * 5.0;
  float s = texture(uShadowMap, vec3(sc.xy + vec2(o, o * 0.4), z)) + texture(uShadowMap, vec3(sc.xy + vec2(-o * 0.4, o), z)) + texture(uShadowMap, vec3(sc.xy + vec2(-o, -o * 0.4), z)) + texture(uShadowMap, vec3(sc.xy + vec2(o * 0.4, -o), z));
  return mix(1.0, s * 0.25, uShadowK);
}
void main(){
  vec3 p = position + uPartOff, n = normal;
  vRest = p; vRestN = n;
  faceShape(p, n); if (uCuK.w > 0.5 && aLabB.w > 0.5){ vRest = p; vRestN = uFaceF; }
  cute(p, n); puppet(p, n);
  vec4 flatWorld = modelMatrix * vec4(p, 1.0);
  vN = normalize(mat3(modelMatrix) * n);
  vPart = aPart; vAO = aAO;
  if (uCuK.w > 0.5 && aPart.x > 0.5){ vec3 e = vRest - vec3(vRest.x < 0.0 ? -uEyeC.x : uEyeC.x, uEyeC.yz); float r = length(vec2(dot(e, uFaceR) / uEyeR.x, dot(e, uFaceU) / uEyeR.y)); vAO = mix(aAO, max(aAO, 0.93), max(clamp(aLabB.w * 1.5, 0.0, 1.0), (1.0 - smoothstep(1.4, 2.4, r)) * (1.0 - smoothstep(0.02, 0.06, abs(dot(e, uFaceF)))))); } vLabA = aLabA; vLabB = aLabB; vFlatZ = flatWorld.z;
  vSun = sunAt(flatWorld.xyz + vN * 0.08);
  vec3 bw = islandBend(flatWorld.xyz);
  vView = projectionMatrix[2][3] < -0.5 ? cameraPosition - bw : vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  gl_Position = projectionMatrix * viewMatrix * vec4(bw, 1.0);
}`,Ae=`
${be}
varying vec3 vRest; varying vec3 vRestN; varying vec3 vN; varying vec4 vPart; varying float vAO; varying vec3 vView; varying vec3 vEye; varying float vSun;
uniform vec3 uCharShadeK; uniform vec3 uCharLight; uniform sampler2D uCharGrain;
uniform vec3 uCharBounce; uniform vec3 uCharRim; uniform vec3 uCharSky; uniform vec4 uCharVol; uniform vec4 uCharAO;
uniform vec3 uCharEyeW; uniform vec3 uCharBlush; uniform vec3 uCharMouth;
// 얼굴(움직이기 전 좌표의 얼굴 평면). 길이는 머리 폭에 대한 비율
uniform vec3 uFaceC, uFaceR, uFaceU, uFaceF;
uniform vec4 uFaceDim;   // 머리 폭(u), 최소 깊이(u), 코 있음, 얼굴 쪽 법선 문턱
uniform vec4 uFaceOkA, uFaceOkB;
uniform vec4 uEyeC, uEyeS;
uniform vec4 uCuK;
uniform vec4 uCuE;       // 새 눈: 모양(1 콩, 2 초롱, 3 반달, 4 동글), 하이라이트, 눈꺼풀, 안 씀
uniform vec3 uCuEye;     // 새 눈의 아래쪽 빛깔
uniform vec4 uEyeP;      // 눈 u(가운데에서), 눈 v, 볼 u, 볼 v
uniform vec4 uMouthP;    // 코 v, 입 v, 볼 섞음, 눈 높이 보정(걱정)
uniform vec4 uExpr;      // 눈 모양, 입 모양, 눈 종류, 깜빡임
uniform vec4 uFaceK;     // 눈 가로, 눈 세로, 선 굵기, 흰 점
uniform vec4 uFaceK2;    // 볼 가로, 볼 세로, 입 폭, (안 씀)
uniform vec4 uFaceK3;    // 코 가로, 코 세로, 입 없음(부리), 입 모양(1 = 토끼·고양이의 두 골 입)
uniform vec4 uBlushC;    // 볼 가운데(|x|, y, z)와 반지름. 반지름 0이면 얼굴 평면의 타원
uniform vec3 uNoseCol;
uniform float uCharH;

float sdEll(vec2 p, vec2 r){ return (length(p / r) - 1.0) * min(r.x, r.y); }
float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
// 위쪽(+y)을 가운데로 하는 호. sc = (sin, cos) 반 벌림, ra 반지름
float sdArc(vec2 p, vec2 sc, float ra){ p.x = abs(p.x); return (sc.y * p.x > sc.x * p.y) ? length(p - sc * ra) : abs(length(p) - ra); }
float cov(float sd, float px){ return clamp(0.5 - sd / px, 0.0, 1.0); }

// 볼(부드러운 원)·입(새긴 선)·코. 구슬 눈이 없는 캐릭터(임시 모형)는 눈도 그린다
vec3 drawFace(vec3 base){
  vec3 d = vRest - uFaceC;
  float W = uFaceDim.x;
  vec2 q = vec2(dot(d, uFaceR), dot(d, uFaceU)) / W;
  float px = max(length(dFdx(q)), length(dFdy(q))) * uCharCut.w + 1e-5;
  float depth = dot(d, uFaceF);
  float facing = dot(normalize(vRestN), uFaceF);
  float okc = dot(vLabA, uFaceOkA) + dot(vLabB, uFaceOkB);
  float ok = step(0.5, vPart.x) * step(vPart.y, 0.5) * step(vPart.w, 0.5) * step(uFaceDim.y, depth) * step(uFaceDim.w, facing) * step(0.5, okc);
  if (ok < 0.5) return base;
  float stroke = max(uFaceK.z * 0.5, px * 0.6);
  // 볼: 가운데가 진하고 가장자리가 녹는 동그라미
  vec2 bq = vec2(abs(q.x) - uEyeP.z, q.y - uEyeP.w);
  float br = length(bq / (vec2(uFaceK2.x, uFaceK2.y) * 0.5));
  if (uBlushC.w > 0.0) br = length(vec3(abs(vRest.x), vRest.yz) - uBlushC.xyz) / uBlushC.w;   // 겉면을 따라 둥근 볼(옆에서도 찌그러지지 않는다)
  float bl = (1.0 - smoothstep(0.55, 1.15, br)) * uMouthP.z;
  base = mix(base, mix(uCharBlush, base * uCharBlush, 0.15), bl);
  float sgn = q.x < 0.0 ? -1.0 : 1.0;
  vec2 e = vec2(q.x - sgn * uEyeP.x, q.y - uEyeP.y - uMouthP.w);
  vec2 er = vec2(uFaceK.x, uFaceK.y) * 0.5;
  float mode = uExpr.x, type = uExpr.z;
  if (type > 3.5 && uExpr.w < 0.5 && (mode < 0.5 || mode > 2.5)){
    float lash = min(sdSeg(vec2(e.x * sgn, e.y), vec2(er.x * 0.7, er.y * 0.62), vec2(er.x * 1.62, er.y * 1.12)), sdSeg(vec2(e.x * sgn, e.y), vec2(er.x * 0.85, er.y * 0.25), vec2(er.x * 1.75, er.y * 0.55))) - stroke * 0.85;
    base = mix(base, uCharInk, cov(lash, px));
  }
  if (uEyeC.w < 0.5){
    float eye;
    if (uExpr.w > 0.5) eye = sdSeg(e, vec2(-er.x * 1.1, -er.y * 0.1), vec2(er.x * 1.1, -er.y * 0.1)) - stroke;
    else if (mode > 0.5 && mode < 1.5) eye = sdArc(e + vec2(0.0, er.y * 0.55), vec2(0.82, 0.57), er.x * 1.25) - stroke;
    else if (mode > 1.5 && mode < 2.5) eye = sdArc(vec2(e.x, -e.y) + vec2(0.0, er.y * 0.55), vec2(0.82, 0.57), er.x * 1.25) - stroke;
    else {
      eye = sdEll(e, er);
      if (uCuE.x > 0.5){
        vec2 k = vec2(e.x * sgn, e.y); vec3 ec = uCharInk;
        if (uCuE.w > 0.5) base = mix(base, uCharEyeW, cov(sdEll(e, er * uCuE.w), px));                                 // 어두운 털: 밝은 테
        if (uCuE.x > 2.5 && uCuE.x < 3.5) eye = max(eye, e.y - er.y * 0.12);                                         // 반달: 윗부분을 자른다
        if (uCuE.x > 1.5 && uCuE.x < 2.5) ec = mix(uCharInk, uCuEye, smoothstep(-0.05, -0.95, e.y / er.y) * 0.9);   // 초롱: 아래로 갈수록 밝은 눈동자
        base = mix(base, ec, cov(eye, px));
        if (uCuE.y > 0.0){ float g1 = length((e - vec2(-er.x * 0.30, er.y * 0.42)) / vec2(1.0, 1.12)) - er.x * 0.40 * uCuE.y, g2 = length(e - vec2(er.x * 0.34, -er.y * 0.46)) - er.x * 0.17 * uCuE.y; base = mix(base, uCharEyeW, max(cov(g1, px), cov(g2, px) * 0.8) * cov(eye, px)); }
        if (uCuE.z > 0.0){ float lid = uCuE.x > 2.5 ? sdSeg(k, vec2(-er.x * 1.12, er.y * 0.12), vec2(er.x * 1.18, er.y * 0.12)) - stroke * uCuE.z : max(abs(sdEll(e, er * 1.04)) - stroke * uCuE.z, er.y * 0.35 - e.y); base = mix(base, uCharInk, cov(lid, px)); }
      } else {
      float gl = cov(length(e - vec2(-er.x * 0.32, er.y * 0.38)) - uFaceK.w * uFaceK.x * 0.5, px);
      base = mix(base, mix(uCharInk, uCharEyeW, gl), cov(eye, px)); }
      eye = 1e3;
    }
    base = mix(base, uCharInk, cov(eye, px));
  }
  // 코(데칼. 조각으로 붙인 코가 있으면 꺼 둔다)
  float ns = sdEll(q - vec2(0.0, uMouthP.x), vec2(uFaceK3.x, uFaceK3.y) * 0.5);
  base = mix(base, uNoseCol, cov(ns, px) * uFaceDim.z);
  if (uFaceK3.z > 0.5) return base;
  // 입: 도구로 새긴 듯한 선(아래 가장자리에 밝은 턱)
  vec2 m = q - vec2(0.0, uMouthP.y);
  float rw = uFaceK2.z * 0.5; float mm = uExpr.y;
  float line = 1e3, fill = 1e3;
  if (mm < 0.5 && uFaceK3.w > 0.5) line = sdArc(vec2(abs(m.x) - rw * 0.56, -m.y) + vec2(0.0, rw * 0.10), vec2(0.94, 0.34), rw * 0.56) - stroke;
  else if (mm < 0.5) line = sdArc(vec2(m.x, -m.y) + vec2(0.0, rw * 0.95), vec2(0.74, 0.67), rw * 1.3) - stroke;
  else if (mm < 1.5){ float r = rw * 1.1; vec2 t = m - vec2(0.0, r * 0.3); fill = max(length(t * vec2(1.0, 1.08)) - r, t.y) - stroke * 0.8; }
  else if (mm < 2.5) fill = sdEll(m, vec2(rw * 0.4, rw * 0.48));
  else if (mm < 3.5) line = sdArc(vec2(m.x, -m.y) + vec2(0.0, rw * 0.5), vec2(0.7, 0.71), rw * 0.75) - stroke;
  else if (mm < 4.5) line = sdArc(m + vec2(0.0, rw * 0.9), vec2(0.6, 0.8), rw * 1.15) - stroke;
  else fill = sdEll(m, vec2(rw * 0.62, rw * 0.5));
  vec3 inkc = mix(uCharInk, base * uCharInk, 0.35);
  if (fill < 1e2){
    vec3 mouth = mix(uCharMouth * 0.55, uCharBlush, cov(sdEll(m - vec2(0.0, -rw * 0.62), vec2(rw * 0.62, rw * 0.5)), px * 1.5));
    base = mix(base, inkc, cov(fill - stroke * 0.7, px)); base = mix(base, mouth, cov(fill, px));
  } else {
    float lip = cov(line - stroke * 0.9, px + stroke) * step(m.y, 0.0);
    base = mix(base, min(base * 1.12, vec3(1.0)), lip * 0.5);
    base = mix(base, inkc, cov(line, px));
  }
  return base;
}

void main(){
  vec3 base = pickColor(); if (uCuK.w > 0.5 && vLabB.w > 0.01) base = uPal[7];       // 눕힌 구슬의 가장자리까지 둘레 색으로
  bool isEye = vEye.z > 0.5;
  if (!isEye) base = drawFace(base);
  vec3 N = normalize(vN), V = normalize(vView);
  vec3 rn = normalize(vRestN), an = abs(rn);
  // 손빚은 잔결: 가장 많이 보는 축의 평면에서 옅은 결을 읽어 밝기와 법선을 아주 조금 흔든다
  float dent = uCharVol.z;
  if (dent > 0.0 && !isEye){
    vec2 uv = (an.z > an.x && an.z > an.y ? vRest.xy : an.x > an.y ? vRest.zy : vRest.xz) / uCharH * 2.6;
    float g0 = texture2D(uCharGrain, uv).r, gx = texture2D(uCharGrain, uv + vec2(0.012, 0.0)).r, gy = texture2D(uCharGrain, uv + vec2(0.0, 0.012)).r;
    float fade = clamp(1.4 - fwidth(uv.x) * 40.0, 0.0, 1.0);
    vec3 T = normalize(cross(N, vec3(0.13, 0.31, 0.94))), B = cross(N, T);
    N = normalize(N + (T * (gx - g0) + B * (gy - g0)) * dent * 6.0 * fade);
    base *= 1.0 + (g0 - 0.5) * dent * 0.55 * fade;
  }
  float nl = dot(N, uCharLight), nv = clamp(dot(N, V), 0.0, 1.0);
  vec3 c;
  if (uCharStyle.x > 2.5){
    float head = smoothstep(0.35, 0.75, vPart.x), facing = head * clamp(dot(rn, uFaceF), 0.0, 1.0);
    float wrap = uCharVol.x, t = clamp((nl + wrap) / (1.0 + wrap), 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t); t = mix(t, 1.0 - (1.0 - t) * (1.0 - t), 0.35);
    t = mix(t, max(t, 0.62 + 0.38 * t), uCharVol.w * facing);                       // 얼굴은 그늘을 조금 던다(마스크 띠 없이 매끈하게)
    t *= mix(0.42, 1.0, vSun);                                                        // 나무 그늘 안
    float ao = pow(clamp(vAO, 0.0, 1.0), uCharAO.x);
    vec3 occ = mix(uCharAO.yzw * (0.35 + 0.65 * base), vec3(1.0), ao);              // 틈은 검정이 아니라 자기 색이 묻은 따뜻한 어둠
    vec3 light = mix(uCharShadeK, vec3(1.0), t);
    // 명암 경계의 투과: 붉은 쪽이 조금 더 멀리 번진다
    float band = exp(-pow((nl + 0.08) / 0.34, 2.0));
    light += vec3(1.0, 0.36, 0.16) * band * uCharVol.y;
    float up = N.y * 0.5 + 0.5;
    light += uCharSky * up * up;
    c = base * uCharLit * light * occ;
    float dn = clamp(0.35 - N.y * 0.75, 0.0, 1.0);
    c += base * uCharBounce * dn * dn * (0.35 + 0.65 * ao);
    float fr = pow(1.0 - nv, 3.0);
    c += (0.35 * base + 0.18) * uCharRim * fr * smoothstep(-0.5, 0.7, N.y) * ao;
  } else {
    float fw = max(fwidth(nl), 1e-4) * uCharCut.w;
    c = base * uCharLit * mix(uCharShadeK, vec3(1.0), uCharStyle.x > 0.5 ? smoothstep(uCharCut.x - fw * 0.5, uCharCut.x + fw * 0.5, nl) : 1.0);
  }
  if (isEye){
    // 까만 구슬 눈: 또렷한 큰 하이라이트 + 아래쪽 작은 하이라이트 + 둥근 하늘 비침(늘 보는 사람의 왼쪽 위)
    float open = smoothstep(0.35, 0.8, uEyeS.y);
    vec2 e = vEye.xy; float px = max(length(dFdx(e)), length(dFdy(e))) + 1e-5;
    c = uCharInk * uCharLit * (0.42 + 0.5 * smoothstep(-0.2, 1.0, N.y) + 0.5 * pow(1.0 - nv, 2.0));
    float g1 = cov(length((e - vec2(-0.30, 0.36)) * vec2(1.0, 1.0)) - 0.27, px), g2 = cov(length(e - vec2(0.30, -0.36)) - 0.12, px);
    c = mix(c, uCharEyeW * max(uCharLit, vec3(0.62)), (g1 + g2 * 0.6) * open);
  }
  c += base * uCharGlow * uWarm;
  gl_FragColor = vec4(applyHaze(c), 1.0);
  #include <colorspace_fragment>
}`,Ke=`
${ge}
uniform vec4 uCharStyle; uniform vec4 uCharLineCss; uniform float uCharH;
void main(){
  vec3 p = position + uPartOff, n = normal;
  faceShape(p, n); cute(p, n);
  puppet(p, n);
  vec4 flatWorld = modelMatrix * vec4(p, 1.0);
  vec3 wn = normalize(mat3(modelMatrix) * n);
  vec4 c0 = projectionMatrix * viewMatrix * vec4(islandBend(flatWorld.xyz), 1.0);
  float wpp = 2.0 * c0.w / (projectionMatrix[1][1] * uCharLineCss.x);   // CSS 1픽셀의 세계 길이
  float width = clamp(uCharH * uCharLineCss.w, uCharLineCss.y * wpp, uCharLineCss.z * wpp) * uCharStyle.z;
  vec3 fw = flatWorld.xyz + wn * width;
  vLabA = aLabA; vLabB = aLabB; vFlatZ = flatWorld.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(islandBend(fw), 1.0);
  if (uCharStyle.y < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,Ne=`
${be}
uniform vec2 uCharLineK;
void main(){
  vec3 base = pickColor();
  vec3 lc = uCharStyle.y > 1.5 ? uCharInk : mix(base * uCharLineK.x, uCharInk, uCharLineK.y);
  vec3 c = lc * uCharLit + lc * uCharGlow * uWarm;
  gl_FragColor = vec4(applyHaze(c), 1.0);
  #include <colorspace_fragment>
}`,Ve=["uBend","uFocus","uHaze","uHazeRange","uTime","uCharLit","uCharShadeK","uCharLight","uCharStyle","uCharBounce","uCharRim","uCharSky","uCharVol","uCharAO","uCharLineCss","uCharCut","uCharLineK","uCharGlow","uCharInk","uCharEyeW","uCharBlush","uCharMouth","uCharGrain","uShadowMap","uShadowMat","uShadowTexel","uShadowK","uQuality"];function na(e){let a=()=>({value:new ce}),u=()=>({value:new x}),r=[];for(let l=0;l<8;l++)r.push(new s(1,1,1));return{uCuA:{value:new c(0,0,0,0)},uCuB:{value:new c(1,1,1,1)},uCuC:{value:new c(1,1,1,0)},uCuD:{value:new c(0,0,0,1)},uCuK:{value:new c(0,1,1,0)},uCuS:u(),uCuE:{value:new c},uCuEye:{value:new s(.5,.3,.2)},uPal:{value:r},uCharH:{value:e},uWarm:{value:0},uPivN:u(),uPivS:u(),uPivH:u(),uPivT:u(),uPivE:u(),uRHead:a(),uRArmL:a(),uRArmR:a(),uRLegL:a(),uRLegR:a(),uRTail:a(),uREarL:a(),uREarR:a(),uRBody:a(),uRBodyN:a(),uBodyT:u(),uPartOff:u(),uFaceC:u(),uFaceR:{value:new x(1,0,0)},uFaceU:{value:new x(0,1,0)},uFaceF:{value:new x(0,0,1)},uFaceDim:{value:new c(1,0,0,.2)},uFaceOkA:{value:new c(1,0,0,0)},uFaceOkB:{value:new c},uEyeC:{value:new c},uEyeR:{value:new c(1,1,0,0)},uEyeS:{value:new c(1,1,0,-2)},uEyeP:{value:new c},uMouthP:{value:new c},uExpr:{value:new c},uFaceK:{value:new c(i.face.eyeW,i.face.eyeH,i.face.stroke,i.face.glint)},uFaceK2:{value:new c(i.face.blushW,i.face.blushH,i.face.mouthW,0)},uFaceK3:{value:new c(i.face.noseW,i.face.noseH,0,0)},uNoseCol:{value:m("ink").clone()},uBlushC:{value:new c}}}function la(e,a=[0,0,0]){return{...e,uPartOff:{value:new x(a[0]||0,a[1]||0,a[2]||0)}}}function ia(e,a){Y(e);let u={...a};for(let t of Ve)u[t]=e[t];let r=new _({name:"CharBody",uniforms:u,vertexShader:Me,fragmentShader:Ae,side:te}),l=new _({name:"CharHull",uniforms:u,vertexShader:Ke,fragmentShader:Ne,side:oe});return{body:r,hull:l}}export{v as a,pe as b,De as c,Oe as d,S as e,b as f,qe as g,Te as h,Ie as i,je as j,i as k,Je as l,Be as m,ea as n,aa as o,ua as p,Y as q,ta as r,oa as s,ra as t,na as u,la as v,ia as w};
