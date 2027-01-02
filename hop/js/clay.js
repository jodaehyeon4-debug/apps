// 점토 이웃 빚기: 묶어 둔 모형을 풀어 2등신으로 다듬고, 뼈마디와 살결, 얼굴 그림을 입힌다.
import { T } from './gfx.js'; import { FR } from './friends.js';
const lo = [], hi = [], geos = {}, waits = {}; let job = null;
const url = f => new URL('../assets/friends/' + f, import.meta.url);
const get = async f => { for (let k = 0; ; k++) try { const r = await fetch(url(f)); if (!r.ok) throw r.status; return await r.arrayBuffer(); } catch (e) { if (k > 2) throw e; await new Promise(r => setTimeout(r, 500 * 2 ** k)); } };
// 묶음에서 한 모형을 꺼낸다: 점 수, 삼각형 점 수, 자리, 법선, 차례, 색 번호 둘과 섞임, 틈 그늘, 마디 무게
function unpack(b, o) { const [n, m] = new Uint32Array(b, o, 2), r = { n, m }; let q = o + 8; const t = (A, k) => { const a = new A(b, q, k); q += a.byteLength; return a; }; r.p = t(Int16Array, n * 3); r.o = t(Int16Array, n * 2); r.i = t(Uint16Array, m); r.l = t(Uint8Array, n * 3); r.a = t(Uint8Array, n); r.w = t(Uint8Array, n * 4); r.end = q + (-(q - o) & 3); return r; }
export const loadFriends = () => job ||= get('lo.bin').then(b => { let o = 0; FR.forEach((_, i) => { lo[i] = unpack(b, o); o = lo[i].end; }); });
export const loadFine = i => waits[i] ||= get(FR[i].id + '.bin').then(b => { hi[i] = unpack(b, 0); }).catch(() => { waits[i] = null; throw 0; });

// 큰 머리, 짧은 팔다리로 다듬는 규칙
const V = a => new T.Vector3(...a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function shape(f) {
  const n = f.cy, a = f.h, l = f.hip[1], r = n + a, foot = Math.min(.34 * l, .1 * r), p = .115 * r, F = Math.max(.01, n - l), m = Math.min(F, .38 * r), c = clamp(.52 / .48 * (p + m), a * .98, a * 1.5), u = .96 * r / (p + m + .94 * c), d = c / a * u;
  const k = { foot, hip: l, fs: .86 * u, ss: Math.max(.05, (p * u - foot * .86 * u) / (l - foot)), ts: m / F * u, w: 1.14 * u, h: d, chin: (p + m - .06 * c) * u, cy: n + a / 2, a: f.w / 2, b: a / 2, sh: f.sh };
  // v 자리, h 머리 무게, arm 팔 무게
  k.at = (v, h, arm, o = [0, 0, 0]) => {
    let [x, y, z] = v; if (arm > .001) { const s = x < 0 ? -Math.abs(k.sh[0]) : Math.abs(k.sh[0]), g = .84; x += (s + (x - s) * g - x) * arm; y += (k.sh[1] + (y - k.sh[1]) * g - y) * arm; z += (k.sh[2] + (z - k.sh[2]) * g - z) * arm; }
    const bx = x * k.w, by = Math.min(y, foot) * k.fs + clamp(y - foot, 0, l - foot) * k.ss + Math.max(y - l, 0) * k.ts, bz = z * k.w; if (h < .001) { o[0] = bx; o[1] = by; o[2] = bz; return o; }
    let qx = x, qy = y - k.cy, qz = z; const ux = qx / k.a, uy = qy / k.b, uz = qz / k.a, R = Math.hypot(ux, uy, uz) + 1e-5, sq = 1 / Math.pow(Math.pow(Math.abs(ux) / R, 3.4) + Math.pow(Math.abs(uy) / R, 3.4) + Math.pow(Math.abs(uz) / R, 3.4), .29412), s = 1 + (sq - 1) * .1 * (1 - ss(1.25, 1.7, R)); qx *= s; qy *= s; qz *= s;
    const t = clamp(uy, -1, 1.3), g = 1 - .08 * t * (t > 0 ? .75 : 1); qx *= g; qz *= g; qy -= .03 * k.b * Math.max(0, uy) ** 2 * (1 - ss(1, 1.35, uy));
    o[0] = bx + (qx * k.h - bx) * h; o[1] = by + ((qy + k.b) * k.h + k.chin - by) * h; o[2] = bz + (qz * k.h - bz) * h; return o;
  }; return k;
}
// 뼈: 0 밑 1 몸 2 머리 3 왼팔 4 오른팔 5 왼발 6 오른발 7 왼귀 8 오른귀 9 비움 10 꼬리
export const PAR = [-1, 0, 1, 1, 1, 0, 0, 2, 2, 2, 1];
const rigs = {};
export function rig(i) {
  if (rigs[i]) return rigs[i]; const f = FR[i], k = shape(f), topY = (f.cy + f.h - f.cy) * k.h * .985 + k.chin, S = 1.34 / topY * Math.pow(f.H / 1.28, .22), at = (v, h = 0, a = 0) => k.at(v, h, a).map(x => x * S);
  const sx = Math.abs(f.sh[0]), er = f.er || [.17 * f.H, .9 * f.H, 0], hip = f.hip, H = [at([0, 0, 0]), at([0, hip[1], 0]), [0, (k.chin + .04 * k.h * f.h) * S, f.nk[2] * k.w * S], at([sx, f.sh[1], f.sh[2]]), at([-sx, f.sh[1], f.sh[2]]), at([Math.abs(hip[0]), hip[1], hip[2]]), at([-Math.abs(hip[0]), hip[1], hip[2]]), at([Math.abs(er[0]), er[1], er[2]], 1), at([-Math.abs(er[0]), er[1], er[2]], 1), at([0, f.cy, 0], 1), at(f.tl || [0, .25 * f.H, -.15 * f.H])];
  const hd = at(f.hand, 0, 1), sh = H[3], armMax = Math.max(28, 102 - Math.atan2(Math.abs(hd[0]) - sh[0], sh[1] - hd[1]) * 57.3) / 57.3;
  // 모자 자리: 정수리 높이와 그 아래 머리 너비(귀, 뿔은 뺀다)
  const m = lo[i]; let top = -9, W = 0, D = 0, zc = 0, zn = 9, zx = -9; if (m) { const q = f.H * 1.25 / 32767, P = [], e = [m.p[0], 0, 0]; for (let j = 0; j < m.n; j++) { if (m.w[j * 4] < 200 || m.w[j * 4 + 3] > 40) continue; e[0] = m.p[j * 3] * q; e[1] = m.p[j * 3 + 1] * q; e[2] = m.p[j * 3 + 2] * q; const v = at(e, 1); P.push(v); if (Math.hypot(v[0], v[2]) < .16) top = Math.max(top, v[1]); } for (const v of P) if (Math.abs(v[1] - top + .24) < .06 && Math.abs(v[0]) < .75) { W = Math.max(W, Math.abs(v[0])); zn = Math.min(zn, v[2]); zx = Math.max(zx, v[2]); } D = (zx - zn) / 2; zc = (zx + zn) / 2; }
  const eye = at([Math.abs(f.e[0]), f.e[1], f.e[2]], 1); return rigs[i] = { f, k, S, H, armMax, top, W, D, zc, eye, at, geo: {} };
}
const oct = (a, b, o) => { let x = a / 32767, y = b / 32767, z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const r = x; x = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1); y = (1 - Math.abs(r)) * (y >= 0 ? 1 : -1); } const l = Math.hypot(x, y, z) || 1; o[0] = x / l; o[1] = y / l; o[2] = z / l; };
// 얼굴 축
export function axes(f) { const F = V(f.F).normalize(), U = V(f.U); U.addScaledVector(F, -U.dot(F)).normalize(); return { F, U, R: new T.Vector3().crossVectors(U, F).normalize() }; }
export function clayGeo(i, fine) {
  const m = fine && hi[i] || lo[i], key = m == hi[i] ? 'hi' : 'lo', r = rig(i); if (r.geo[key]) return r.geo[key];
  const { f, k, S } = r, n = m.n, q = f.H * 1.25 / 32767, P = new Float32Array(n * 3), N = new Float32Array(n * 3), A = new Uint8Array(n * 4), B = new Uint8Array(n * 4), R0 = new Float32Array(n * 4), FL = new Uint8Array(n * 4), SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4);
  const { F, U, R } = axes(f), ex = Math.abs(f.e[0]), v = [0, 0, 0], nn = [0, 0, 0], a = [0, 0, 0], b = [0, 0, 0], c = [0, 0, 0], t1 = new T.Vector3(), t2 = new T.Vector3(), nv = new T.Vector3(), e = new T.Vector3(), round = () => nv.set(v[0] / (k.a * k.a), (v[1] - k.cy) / (k.b * k.b), v[2] / (k.a * k.a)).normalize(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0);
  for (let j = 0; j < n; j++) {
    for (let d = 0; d < 3; d++) v[d] = m.p[j * 3 + d] * q; oct(m.o[j * 2], m.o[j * 2 + 1], nn); nv.set(...nn);
    const h = m.w[j * 4] / 255, ar = m.w[j * 4 + 1] / 255, z = m.w[j * 4 + 2] / 255, w = m.w[j * 4 + 3] / 255, L = [0, 0, 0, 0, 0, 0, 0, 0], mx = m.l[j * 3 + 2]; L[m.l[j * 3] & 7] += mx; L[m.l[j * 3 + 1] & 7] += 255 - mx; let ao = m.a[j] / 255;
    // 구슬 눈은 얼굴에 눕히고(눈은 그림으로 그린다) 박혔던 자리의 홈을 편다
    e.set(v[0] - (v[0] < 0 ? -ex : ex), v[1] - f.e[1], v[2] - f.e[2]); let d = e.dot(F); const rr = Math.hypot(e.dot(R) / f.er3[0], e.dot(U) / f.er3[1]);
    if (L[7] > 127) { const g = clamp(d, -.03, 0) - d; v[0] += F.x * g; v[1] += F.y * g; v[2] += F.z * g; round(); ao = Math.max(ao, .93); }
    else if (h > .5) { const g = (1 - ss(1.3, 2.1, rr)) * (1 - ss(.02, .05, Math.abs(d))); if (g > 0) { t1.copy(nv); round(); nv.lerpVectors(t1, nv.clone(), g).normalize(); } ao += (Math.max(ao, .93) - ao) * (1 - ss(1.4, 2.4, rr)) * (1 - ss(.02, .06, Math.abs(d))); }
    if (L[7]) { L[f.best] = Math.min(255, L[f.best] + L[7]); L[7] = 0; }
    R0.set([v[0], v[1], v[2], ao], j * 4);
    k.at(v, h, ar, a); t1.crossVectors(Math.abs(nv.y) < .9 ? Y : X, nv).normalize(); t2.crossVectors(nv, t1); const E = .006; k.at([v[0] + t1.x * E, v[1] + t1.y * E, v[2] + t1.z * E], h, ar, b); k.at([v[0] + t2.x * E, v[1] + t2.y * E, v[2] + t2.z * E], h, ar, c);
    t1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); t2.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]); e.crossVectors(t1, t2); if (e.lengthSq() > 1e-18) nv.copy(e).normalize();
    P.set([a[0] * S, a[1] * S, a[2] * S], j * 3); N.set([nv.x, nv.y, nv.z], j * 3); A.set(L.slice(0, 4), j * 4); B.set(L.slice(4), j * 4);
    const left = v[0] >= 0, ear = h > .5 ? w : 0, tl = h > .5 ? 0 : w, leg = h > .5 ? 0 : z; FL[j * 4] = h > .5 && ar < .5 && w < .5 ? 255 : 0; FL[j * 4 + 1] = h * 255;
    const g = [[2, h * (1 - ear)], [left ? 7 : 8, h * ear], [left ? 3 : 4, ar * (1 - h)], [left ? 5 : 6, leg * (1 - h) * (1 - ar)], [10, tl * (1 - h) * (1 - ar) * (1 - leg)]]; let s = 0; g.forEach(y => s += y[1]); g.push([1, Math.max(0, 1 - s)]); g.sort((x, y) => y[1] - x[1]); s = g[0][1] + g[1][1] + g[2][1] + g[3][1] || 1; for (let y = 0; y < 4; y++) { SI[j * 4 + y] = g[y][0]; SW[j * 4 + y] = g[y][1] / s; }
  }
  const G = new T.BufferGeometry(), at = (nm, ar, s, z) => G.setAttribute(nm, new T.BufferAttribute(ar, s, z)); at('position', P, 3); at('normal', N, 3); at('aA', A, 4, true); at('aB', B, 4, true); at('aR', R0, 4); at('aF', FL, 4, true); at('skinIndex', SI, 4); at('skinWeight', SW, 4); G.setIndex(new T.BufferAttribute(m.i.slice(), 1)); G.computeBoundingSphere(); return r.geo[key] = G;
}
// ── 얼굴과 살결
const INK = new T.Color('#3a2a20'), BLUSH = new T.Color('#f4a0a6'), MOUTH = new T.Color('#b8665a'), WHITE = new T.Color('#fff9ec'); let grain = null;
function grainTex() { if (grain) return grain; const S = 64, a = new Uint8Array(S * S * 4), r = []; for (let i = 0; i < 64; i++) r.push(((i * 7919 + 13) * 104729 % 1000003) / 1000003); const at = (x, y) => r[(y & 7) * 8 + (x & 7)], w = t => t * t * (3 - 2 * t); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let v = 0, n = 0, h = .6; for (let o = 1; o < 3; o++) { const X = x * o / 8, Y = y * o / 8, i = Math.floor(X), j = Math.floor(Y), u = w(X - i), t = w(Y - j); v += h * ((at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - t) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * t); n += h; h *= .5; } a.fill(v / n * 255, (y * S + x) * 4, (y * S + x) * 4 + 4); } grain = new T.DataTexture(a, S, S); grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.magFilter = T.LinearFilter; grain.minFilter = T.LinearMipmapLinearFilter; grain.generateMipmaps = true; grain.needsUpdate = true; return grain; }
const FIX = { neuru: { gap: .9, dv: -.02, k: 1.05 }, daon: { gap: .92, dv: -.01 } };
export function clayMat(i) {
  const f = FR[i], { F, U, R } = axes(f), W = f.w, p = v => { const d = V(v).sub(V(f.c)); return [d.dot(R) / W, d.dot(U) / W]; }, x = FIX[f.id] || {}, e = p(f.e), b = p(f.bl), pal = f.pal.map(c => new T.Color(c)); while (pal.length < 8) pal.push(pal[0]);
  const base = pal[f.best], dark = base.r * .3 + base.g * .59 + base.b * .11 < .07, kk = (x.k || 1) * (f.ring ? 1.05 : 1), ok = n => f.ok.includes(n) ? 1 : 0;
  const u = { uPal: { value: pal }, uC: { value: V(f.c) }, uFR: { value: R }, uFU: { value: U }, uFF: { value: F }, uDim: { value: new T.Vector4(W, f.md * W, f.nm, f.cm) }, uOA: { value: new T.Vector4(ok(0), ok(1), ok(2), ok(3)) }, uOB: { value: new T.Vector4(ok(4), ok(5), ok(6), 0) }, uEye: { value: new T.Vector4(Math.abs(e[0]) * (x.gap ?? (f.ring ? 1 : 1.08)), e[1] + (x.dv ?? (f.ring ? 0 : -.045)), .074 * kk, .096 * kk) }, uMo: { value: new T.Vector2(p(f.m)[1], dark ? 1.45 : 0) }, uBl: { value: new T.Vector4(Math.abs(f.bl[0]), f.bl[1] - .012 * W, f.bl[2], f.br * 1.12) }, uX: { value: new T.Vector4(0, 0, 0, 0) }, uInk: { value: INK }, uBlu: { value: BLUSH }, uMou: { value: MOUTH }, uWh: { value: WHITE }, uGr: { value: grainTex() }, uH: { value: f.H } };
  const m = new T.MeshLambertMaterial(); m.userData.u = u; m.customProgramCacheKey = () => 'clay'; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aA,aB,aR,aF;varying vec4 vA,vB,vR,vF;varying vec3 vRN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA=aA;vB=aB;vR=aR;vF=aF;vRN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FACE).replace('#include <color_fragment>', 'vec3 clay=pickC();clay=drawF(clay);diffuseColor.rgb=clay;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {vec3 rn=normalize(vRN),an=abs(rn);vec2 uv=(an.z>an.x&&an.z>an.y?vR.xy:an.x>an.y?vR.zy:vR.xz)/uH*2.6;float g0=texture2D(uGr,uv).r,gx=texture2D(uGr,uv+vec2(.012,0.)).r,gy=texture2D(uGr,uv+vec2(0.,.012)).r,fd=clamp(1.4-fwidth(uv.x)*40.,0.,1.);
      vec3 t=normalize(cross(normal,vec3(.13,.31,.94))),b=cross(normal,t);normal=normalize(normal+(t*(gx-g0)+b*(gy-g0))*.3*fd);diffuseColor.rgb*=1.+(g0-.5)*.03*fd;}`)
      .replace('#include <opaque_fragment>', `
      vec3 vn=normalize(vViewPosition);float face=vF.y*clamp(dot(normalize(vRN),uFF),0.,1.),ao=pow(clamp(vR.w,0.,1.),1.7),up=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
      // 틈은 검정이 아니라 제 색이 묻은 따뜻한 어둠, 얼굴은 그늘을 조금 던다
      outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.02,.34+.14*face);
      outgoingLight*=mix(vec3(.145,.127,.127)*(.35+.65*diffuseColor.rgb)+.12,vec3(1.),ao);
      float fr=pow(1.-clamp(dot(normal,vn),0.,1.),3.);outgoingLight+=(.35*diffuseColor.rgb+.18)*vec3(.95,.98,1.)*.4*fr*smoothstep(-.5,.7,up)*ao+diffuseColor.rgb*vec3(1.,.36,.16)*.07*exp(-pow((up-.1)/.34,2.));
      #include <opaque_fragment>`);
  }; return m;
}
const FACE = `
uniform vec3 uPal[8],uC,uFR,uFU,uFF,uInk,uBlu,uMou,uWh;uniform vec4 uDim,uOA,uOB,uEye,uBl,uX;uniform vec2 uMo;uniform sampler2D uGr;uniform float uH;varying vec4 vA,vB,vR,vF;varying vec3 vRN;
vec3 pickC(){float w[8];w[0]=vA.x;w[1]=vA.y;w[2]=vA.z;w[3]=vA.w;w[4]=vB.x;w[5]=vB.y;w[6]=vB.z;w[7]=vB.w;int a=0,b=1;float m=-1.,n=-1.;for(int i=0;i<8;i++){float v=w[i];if(v>m){n=m;b=a;m=v;a=i;}else if(v>n){n=v;b=i;}}float d=m-n;return mix(uPal[b],uPal[a],clamp(.5+.5*d/max(fwidth(d),1e-5),.5,1.));}
float ell(vec2 p,vec2 r){return(length(p/r)-1.)*min(r.x,r.y);}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,s=b-a;return length(q-s*clamp(dot(q,s)/dot(s,s),0.,1.));}
float arc(vec2 p,vec2 sc,float r){p.x=abs(p.x);return sc.y*p.x>sc.x*p.y?length(p-sc*r):abs(length(p)-r);}
float cv(float d,float px){return clamp(.5-d/px,0.,1.);}
// uX: 눈(0 보통 1 웃음 2 감고 처짐 3 놀람 4 어질 5 반쯤 감음), 입(0 보통 1 활짝 2 동그라미 3 처짐), 깜빡, 눈썹
vec3 drawF(vec3 c){vec3 d=vR.xyz-uC;vec2 q=vec2(dot(d,uFR),dot(d,uFU))/uDim.x;float px=max(length(dFdx(q)),length(dFdy(q)))+1e-5,fc=dot(normalize(vRN),uFF);
 if(vF.x<.5||dot(d,uFF)<uDim.y||fc<.2||dot(vA,uOA)+dot(vB,uOB)<.5)return c;float st=max(.0095,px*.6),sg=q.x<0.?-1.:1.;
 float bl=(1.-smoothstep(.55,1.15,length(vec3(abs(vR.x),vR.yz)-uBl.xyz)/uBl.w))*(uX.y>.5&&uX.y<1.5?.95:.75);c=mix(c,mix(uBlu,c*uBlu,.15),bl);
 vec2 e=vec2(q.x-sg*uEye.x,q.y-uEye.y),r=uEye.zw*.5,k=vec2(e.x*sg,e.y);float o=1e3,m=uX.x;
 if(uX.z>.5&&m<.5)o=seg(e,vec2(-r.x*1.15,-r.y*.1),vec2(r.x*1.15,-r.y*.1))-st;
 else if(m>.5&&m<1.5)o=arc(e+vec2(0.,r.y*.6),vec2(.82,.57),r.x*1.45)-st*1.1;
 else if(m>1.5&&m<2.5)o=arc(vec2(e.x,-e.y)+vec2(0.,r.y*.6),vec2(.82,.57),r.x*1.45)-st*1.1;
 else if(m>3.5&&m<4.5){vec2 a=r*1.05;o=min(seg(k,vec2(a.x,a.y*.8),vec2(-a.x*.5,0.)),seg(k,vec2(a.x,-a.y*.8),vec2(-a.x*.5,0.)))-st*1.1;}
 else{vec2 s=m>2.5&&m<3.5?r*1.22:r;o=ell(e,s);if(uMo.y>.5)c=mix(c,uWh,cv(ell(e,s*uMo.y),px));if(m>4.5)o=max(o,e.y-s.y*.05);c=mix(c,uInk,cv(o,px));
  c=mix(c,uWh,cv(length((e-vec2(-s.x*.3,s.y*.4))/vec2(1.,1.12))-s.x*.3,px)*cv(o,px)*step(m,4.5));if(m>4.5)c=mix(c,uInk,cv(seg(e,vec2(-s.x*1.15,s.y*.05),vec2(s.x*1.15,s.y*.05))-st*.9,px));o=1e3;}
 c=mix(c,uInk,cv(o,px));
 if(abs(uX.w)>.01){vec2 b=k-vec2(0.,uEye.w*1.12);float g=seg(b,vec2(-r.x,-uX.w*.03),vec2(r.x*1.05,uX.w*.03))-st;c=mix(c,mix(uInk,c,.25),cv(g,px));}
 if(uDim.z>.5)return c;
 vec2 n=q-vec2(0.,uMo.x);float w=.062,l=1e3,f=1e3,t=uX.y;
 if(t<.5&&uDim.w>.5)l=arc(vec2(abs(n.x)-w*.56,-n.y)+vec2(0.,w*.1),vec2(.94,.34),w*.56)-st;
 else if(t<.5)l=arc(vec2(n.x,-n.y)+vec2(0.,w*.95),vec2(.74,.67),w*1.3)-st;
 else if(t<1.5){float a=w*1.15;vec2 b=n-vec2(0.,a*.3);f=max(length(b*vec2(1.,1.08))-a,b.y)-st*.8;}
 else if(t<2.5)f=ell(n,vec2(w*.48,w*.6));else l=arc(n+vec2(0.,w*.9),vec2(.6,.8),w*1.15)-st;
 vec3 ik=mix(uInk,c*uInk,.35);
 if(f<1e2){vec3 mo=mix(uMou*.55,uBlu,cv(ell(n-vec2(0.,-w*.62),vec2(w*.62,w*.5)),px*1.5));c=mix(c,ik,cv(f-st*.7,px));c=mix(c,mo,cv(f,px));}
 else c=mix(c,ik,cv(l,px));return c;}
`;
