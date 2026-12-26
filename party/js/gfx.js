// 그림 바탕: 모형 빚기, 재질, 하늘과 무대, 알갱이 효과
import * as T from '../vendor/three.module.min.js';
export {T};
const C = c => new T.Color(c);
// 색 맞추기: 점토 친구들과 한 세상에 있도록 비닐 같은 원색을 가라앉히고 풀빛은 올리브 쪽으로 옮긴다
const HS = {}; export function tone(c) { const k = C(c); k.getHSL(HS, T.SRGBColorSpace); let { h, s, l } = HS; const g = Math.max(0, 1 - Math.abs(h - .33) / .15), b = Math.max(0, 1 - Math.abs(h - .6) / .12); s *= .92 - .3 * s; h += -.07 * g - .035 * b; s *= (1 - .12 * g) * (1 - (s > .5 ? .32 : .08) * b); l *= 1 - .07 * g - .04 * b; if (l > .93) l = .93; if (s < .05 && l > .85) { h = .11; s = .3; } return k.setHSL(h, s, l, T.SRGBColorSpace); }
const M4 = new T.Matrix4(), Q = new T.Quaternion(), Eu = new T.Euler(), V1 = new T.Vector3(), V2 = new T.Vector3();

// ── 모서리가 둥근 상자
export function rbox(w, h, d, r = .1, s = 3) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new T.BoxGeometry(w, h, d, s, s, s), p = g.attributes.position, n = g.attributes.normal;
  const a = [w / 2 - r, h / 2 - r, d / 2 - r];
  for (let i = 0; i < p.count; i++) {
    const v = [p.getX(i), p.getY(i), p.getZ(i)], q = v.map((x, k) => Math.max(-a[k], Math.min(a[k], x)));
    // 칸 나눈 점을 모서리 쪽으로 몰아서 평평한 면은 평평하게 남긴다
    V1.set(v[0] - q[0], v[1] - q[1], v[2] - q[2]);
    if (V1.lengthSq() < 1e-9) V1.set(n.getX(i), n.getY(i), n.getZ(i));
    V1.normalize();
    p.setXYZ(i, q[0] + V1.x * r, q[1] + V1.y * r, q[2] + V1.z * r); n.setXYZ(i, V1.x, V1.y, V1.z);
  }
  return g;
}
const cache = {};
const once = (k, f) => cache[k] || (cache[k] = f());
export const sph = (r = 1, a = 16, b = 12) => once(`s${r},${a},${b}`, () => new T.SphereGeometry(r, a, b));
export const cyl = (a = 1, b = 1, h = 1, n = 18) => once(`c${a},${b},${h},${n}`, () => new T.CylinderGeometry(a, b, h, n));
export const cone = (r = 1, h = 1, n = 16) => once(`k${r},${h},${n}`, () => new T.ConeGeometry(r, h, n));
export const tor = (r = 1, t = .2, a = Math.PI * 2) => once(`t${r},${t},${a}`, () => new T.TorusGeometry(r, t, 8, 24, a));
export const box = (w = 1, h = 1, d = 1, r = .08) => once(`b${w},${h},${d},${r}`, () => rbox(w, h, d, r));
export const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 28);
export function starGeo(R = 1, r = .5, d = .3, n = 5) {
  return once(`st${R},${r},${d},${n}`, () => {
    const s = new T.Shape();
    for (let i = 0; i < n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
    s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: R * .1, bevelThickness: R * .1, bevelSegments: 3 }); g.translate(0, 0, -d / 2); return g;
  });
}
// ── 조각들을 한 덩어리로 합치기. [모양, 색, {p 자리, r 돌림, s 크기, c2 위쪽 색, b 뼈}]
export function merge(parts) {
  let nv = 0, ni = 0; const skin = parts.some(p => p[2] && p[2].b != null);
  for (const [g] of parts) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), K = new Float32Array(nv * 3), I = new Uint32Array(ni);
  const SI = skin && new Uint16Array(nv * 4), SW = skin && new Float32Array(nv * 4);
  let o = 0, q = 0;
  for (const [g, c, m = {}] of parts) {
    const p = g.attributes.position, n = g.attributes.normal, s = m.s == null ? [1, 1, 1] : m.s.length ? m.s : [m.s, m.s, m.s];
    Eu.set(...(m.r || [0, 0, 0])); Q.setFromEuler(Eu); M4.compose(V1.set(...(m.p || [0, 0, 0])), Q, V2.set(...s));
    const nm = new T.Matrix3().getNormalMatrix(M4), c1 = tone(c), c2 = m.c2 ? tone(m.c2) : null;
    g.computeBoundingBox(); const y0 = g.boundingBox.min.y, yh = g.boundingBox.max.y - y0 || 1, ao = yh > .12 ? .3 : 0, v = new T.Vector3(), cc = new T.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const t = (v.y - y0) / yh; v.applyMatrix4(M4); P.set([v.x, v.y, v.z], (o + i) * 3);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], (o + i) * 3);
      cc.copy(c1); if (c2) cc.lerp(c2, t); if (ao) cc.multiplyScalar(1 - ao * (1 - Math.min(1, t * 1.7)) ** 1.5); K.set([cc.r, cc.g, cc.b], (o + i) * 3);
      if (skin) { SI[(o + i) * 4] = m.b || 0; SW[(o + i) * 4] = 1; }
    }
    const flip = s[0] * s[1] * s[2] < 0, cnt = g.index ? g.index.count : p.count;
    for (let i = 0; i < cnt; i++) { let j = i; if (flip) j = i - i % 3 + (2 - i % 3); I[q + i] = o + (g.index ? g.index.getX(j) : j); }
    o += p.count; q += cnt;
  }
  const G = new T.BufferGeometry();
  G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('normal', new T.BufferAttribute(N, 3)); G.setAttribute('color', new T.BufferAttribute(K, 3));
  if (skin) { G.setAttribute('skinIndex', new T.BufferAttribute(SI, 4)); G.setAttribute('skinWeight', new T.BufferAttribute(SW, 4)); }
  G.setIndex(new T.BufferAttribute(I, 1)); G.computeBoundingSphere(); return G;
}
// ── 재질: 부드러운 고무 장난감처럼 가장자리에 빛이 돈다
const GR = (() => { const S = 128, a = new Uint8Array(S * S * 4), q = rnd0(11), P = Array.from({ length: 1024 }, () => q()), at = (x, y, n) => P[((y % n + n) % n) * n + (x % n + n) % n], w = t => t * t * (3 - 2 * t); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let v = 0, h = .5, m = 0; for (const n of [8, 16, 32]) { const X = x * n / S, Y = y * n / S, i = X | 0, j = Y | 0, u = w(X - i), t = w(Y - j); v += h * ((at(i, j, n) * (1 - u) + at(i + 1, j, n) * u) * (1 - t) + (at(i, j + 1, n) * (1 - u) + at(i + 1, j + 1, n) * u) * t); m += h; h *= .55; } a.fill(v / m * 255, (y * S + x) * 4, (y * S + x) * 4 + 4); } const t = new T.DataTexture(a, S, S); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })();
function rnd0(s) { let a = s; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rim(m, k = .32) {
  m.onBeforeCompile = s => { s.uniforms.uGr = { value: GR }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 cP,cN;').replace('#include <begin_vertex>', '#include <begin_vertex>\ncP=position;cN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 cP,cN;uniform sampler2D uGr;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    {vec3 an=abs(cN);vec2 uv=(an.z>an.x&&an.z>an.y?cP.xy:an.x>an.y?cP.zy:cP.xz)*.42;float g0=texture2D(uGr,uv).r,gx=texture2D(uGr,uv+vec2(.01,0.)).r,gy=texture2D(uGr,uv+vec2(0.,.01)).r,fd=clamp(1.3-fwidth(uv.x)*36.,0.,1.);
    vec3 t=normalize(cross(normal,vec3(.13,.31,.94))),b=cross(normal,t);normal=normalize(normal+(t*(gx-g0)+b*(gy-g0))*1.5*fd);diffuseColor.rgb*=1.+(g0-.5)*.2*fd;}`);
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
    float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);
    outgoingLight+=diffuseColor.rgb*vec3(1.,.93,.84)*rm*${(k * .6).toFixed(2)};
    #include <opaque_fragment>`); };
  return m;
}
export const mat = rim(new T.MeshLambertMaterial({ vertexColors: true }));
// 별과 동전: 밤에도 제 빛깔로 보인다
export const matLit = (() => { const m = new T.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float lr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.4);outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.82+.3*clamp(normal.y*.5+.5,0.,1.)),.72)+diffuseColor.rgb*lr*.3;
    #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'lit'; return m; })();
export const matGlow = new T.MeshBasicMaterial({ vertexColors: true });
export const matFlat = rim(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), .15);
export const solid = (c, o = {}) => rim(new T.MeshLambertMaterial({ color: tone(c), ...o }), .25);
// 친구들 재질: 보송한 가장자리 빛과 부드러운 윤기
// ── 땅 무늬: 이어 붙는 그림 한 장에 세 겹(R 잔무늬, G 큰 얼룩, B 반짝이는 점과 금)을 담아 위를 보는 면에만 입힌다
const TX = {};
function groundTex(kind) {
  if (TX[kind]) return TX[kind]; const S = 512, r = rnd(kind.length * 97 + kind.charCodeAt(1)), c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true });
  const lay = f => { x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(0, 0, S, S); f(); const d = x.getImageData(0, 0, S, S).data, o = new Uint8Array(S * S); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; return o; };
  const wrap = (X, Y, m, f) => { for (const a of [0, -S, S]) for (const b of [0, -S, S]) if (X + a > -m && X + a < S + m && Y + b > -m && Y + b < S + m) { x.save(); x.translate(X + a, Y + b); f(); x.restore(); } }, g = v => `rgb(${v | 0},${v | 0},${v | 0})`, base = v => { x.fillStyle = g(v); x.fillRect(0, 0, S, S); };
  const blobs = (n, a, b, lo, hi, al) => { for (let i = 0; i < n; i++) { const R = a + r() * (b - a), v = lo + r() * (hi - lo); wrap(r() * S, r() * S, R, () => { const q = x.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, `rgba(${v | 0},${v | 0},${v | 0},${al})`); q.addColorStop(1, `rgba(${v | 0},${v | 0},${v | 0},0)`); x.fillStyle = q; x.fillRect(-R, -R, R * 2, R * 2); }); } };
  // 가까운 두 점 사이의 거리로 금과 돌 조각을 그린다
  const vor = (n, f) => { const P = []; for (let i = 0; i < n * n; i++) P.push([(i % n + .1 + r() * .8) * S / n, ((i / n | 0) + .1 + r() * .8) * S / n, r()]); const im = x.getImageData(0, 0, S, S), d = im.data, c0 = S / n; for (let y = 0; y < S; y++) for (let X = 0; X < S; X++) { let a = 1e9, b = 1e9, k = 0; const ci = X / c0 | 0, cj = y / c0 | 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const ii = (ci + i + n) % n, jj = (cj + j + n) % n, p = P[jj * n + ii], dx = p[0] + (ci + i - ii) * c0 - X, dy = p[1] + (cj + j - jj) * c0 - y, e = Math.sqrt(dx * dx + dy * dy); if (e < a) { b = a; a = e; k = p[2]; } else if (e < b) b = e; } const q = (y * S + X) * 4; d[q] = d[q + 1] = d[q + 2] = Math.max(0, Math.min(255, f(b - a, k, d[q]))); } x.putImageData(im, 0, 0); };
  let A, B, D; x.lineCap = 'round';
  if (kind == 'grass') {
    A = lay(() => { base(126); for (let i = 0; i < 5200; i++) { const h = 7 + r() * 11, l = (r() - .5) * 8, v = i < 2000 ? 78 + r() * 34 : 118 + r() * 62; wrap(r() * S, r() * S, 20, () => { x.strokeStyle = g(v); x.globalAlpha = .75; x.lineWidth = 1.6 + r() * 1.8; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * .2, -h * .6, l, -h); x.stroke(); }); } });
    D = lay(() => { for (let i = 0; i < 26; i++) { const R = 2.6 + r() * 1.6, n = 5; wrap(r() * S, r() * S, 12, () => { x.fillStyle = g(235); for (let k = 0; k < n; k++) { const a = k * 1.257; x.beginPath(); x.arc(Math.cos(a) * R, Math.sin(a) * R, R * .8, 0, 7); x.fill(); } x.fillStyle = g(90); x.beginPath(); x.arc(0, 0, R * .7, 0, 7); x.fill(); }); } });
  } else if (kind == 'ice') {
    A = lay(() => { base(128); for (let i = 0; i < 900; i++) { const a = r() * .5 - .25 + (i % 3) * 1.1, L = 10 + r() * 60, v = 112 + r() * 42; wrap(r() * S, r() * S, 40, () => { x.strokeStyle = g(v); x.globalAlpha = .35; x.lineWidth = .8 + r() * 1.4; x.rotate(a); x.beginPath(); x.moveTo(-L / 2, 0); x.lineTo(L / 2, 0); x.stroke(); }); } });
    D = lay(() => vor(5, (e, k) => (e < 1.6 + k * 1.6 ? 210 : e < 7 ? (7 - e) * 11 : 0) * (k > .3 ? 1 : .35)));
  } else if (kind == 'snow') {
    A = lay(() => { base(128); blobs(260, 8, 34, 108, 146, .5); for (let i = 0; i < 2400; i++) wrap(r() * S, r() * S, 4, () => { x.fillStyle = g(112 + r() * 36); x.globalAlpha = .6; x.beginPath(); x.arc(0, 0, .7 + r() * 1.3, 0, 7); x.fill(); }); });
    D = lay(() => { for (let i = 0; i < 150; i++) wrap(r() * S, r() * S, 4, () => { x.fillStyle = g(120 + r() * 135); x.beginPath(); x.arc(0, 0, .8 + r() * 1.2, 0, 7); x.fill(); }); });
  } else if (kind == 'sand') {
    A = lay(() => { base(128); for (let k = 0; k < 32; k++) { x.strokeStyle = g(k % 2 ? 110 : 143); x.globalAlpha = .5; x.lineWidth = 5; x.beginPath(); for (let X = -8; X <= S + 8; X += 8) { const y = (k + .5) * S / 32 + Math.sin(X / S * 12.566 + k * .9) * 7 + Math.sin(X / S * 37.7 + k * 2.1) * 2.4; X < 0 ? x.moveTo(X, y) : x.lineTo(X, y); } x.stroke(); } for (let i = 0; i < 5200; i++) wrap(r() * S, r() * S, 3, () => { x.fillStyle = g(92 + r() * 78); x.globalAlpha = .6; x.fillRect(0, 0, 1 + r() * 1.6, 1 + r() * 1.6); }); });
    D = lay(() => { for (let i = 0; i < 34; i++) wrap(r() * S, r() * S, 8, () => { x.fillStyle = g(150 + r() * 80); x.rotate(r() * 6); x.beginPath(); x.ellipse(0, 0, 2.4 + r() * 2.6, 1.8 + r() * 1.6, 0, 0, 7); x.fill(); }); });
  } else if (kind == 'rock') {
    A = lay(() => { base(128); vor(7, (e, k) => 104 + k * 44 - (e < 5 ? (5 - e) * 13 : 0) + (e > 5 && e < 9 ? 9 : 0)); blobs(200, 3, 12, 90, 165, .32); });
    D = lay(() => vor(4, (e, k) => k < .38 ? 0 : e < 3 + k * 2 ? 235 : e < 15 ? (15 - e) * 6 : 0));
  } else if (kind == 'wood') {
    A = lay(() => { for (let k = 0; k < 8; k++) { const y = k * S / 8, v = 116 + r() * 26; x.globalAlpha = 1; x.fillStyle = g(v); x.fillRect(0, y, S, S / 8); for (let i = 0; i < 26; i++) { const Y = y + 3 + r() * (S / 8 - 6); x.strokeStyle = g(v - 18 + r() * 34); x.globalAlpha = .4; x.lineWidth = .8 + r() * 1.6; x.beginPath(); for (let X = 0; X <= S; X += 16) { const q = Y + Math.sin(X / S * 6.283 * (1 + i % 2) + i) * 1.8; X ? x.lineTo(X, q) : x.moveTo(X, q); } x.stroke(); } x.globalAlpha = 1; x.fillStyle = g(66); x.fillRect(0, y, S, 2.4); const e = r() * S; x.fillRect(e, y, 2.4, S / 8); for (const o of [-7, 9]) for (const h of [12, S / 8 - 11]) { x.beginPath(); x.arc((e + o + S) % S, y + h, 1.9, 0, 7); x.fill(); } } }); D = new Uint8Array(S * S);
  } else if (kind == 'candy') {
    A = lay(() => { base(126); for (let i = 0; i < 2600; i++) wrap(r() * S, r() * S, 3, () => { x.fillStyle = g(112 + r() * 36); x.globalAlpha = .55; x.fillRect(0, 0, 1.5 + r() * 2, 1.5 + r() * 2); }); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) wrap((i + .5 + (j % 2 ? .5 : 0)) * S / 8, (j + .5) * S / 8, 20, () => { x.globalAlpha = .9; x.fillStyle = g(149); x.beginPath(); x.arc(0, 0, 12, 0, 7); x.fill(); }); });
    D = lay(() => { for (let i = 0; i < 70; i++) { const a = r() * 6.28; wrap(r() * S, r() * S, 9, () => { x.rotate(a); x.fillStyle = g(130 + r() * 90); x.beginPath(); x.roundRect(-6, -1.9, 12, 3.8, 1.9); x.fill(); }); } });
  } else { // 매트: 부드러운 천
    A = lay(() => { base(128); for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) { x.fillStyle = g((i + j) % 2 ? 121 : 136); x.fillRect(i * 8, j * 8, 8, 8); } for (let i = 0; i < 3000; i++) wrap(r() * S, r() * S, 3, () => { x.fillStyle = g(108 + r() * 44); x.globalAlpha = .4; x.fillRect(0, 0, 2, 2); }); }); D = new Uint8Array(S * S);
  }
  B = lay(() => { base(128); blobs(90, 40, 130, 60, 200, .3); });
  const o = new Uint8Array(S * S * 4); for (let i = 0; i < S * S; i++) { o[i * 4] = A[i]; o[i * 4 + 1] = B[i]; o[i * 4 + 2] = D[i]; o[i * 4 + 3] = 255; }
  const t = new T.DataTexture(o, S, S); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return TX[kind] = t;
}
// [그림 한 장이 덮는 길이, 잔무늬 세기, 얼룩 세기, 점의 색, 점의 세기, 스스로 빛나기]
const GK = { grass: [6.5, .75, .42, '#ffffff', .85, 0], ice: [11, .5, .26, '#ffffff', .6, 0], snow: [7, .42, .2, '#ffffff', .8, 0], sand: [8, .55, .3, '#fff6e0', .6, 0], rock: [9, .95, .45, '#ff7a24', .9, 1], wood: [7, .85, .22, '#ffffff', 0, 0], candy: [8, .6, .18, '#ffffff', .7, 0], mat: [5, .6, .2, '#ffffff', 0, 0] }, GM = {};
export function ground(kind = 'grass', { dot: dc, ...o } = {}) {
  const key = kind + (dc || '') + JSON.stringify(o); if (GM[key]) return GM[key]; const k = GK[kind], m = new T.MeshLambertMaterial({ vertexColors: true, ...o }), dot = tone(dc || k[3]);
  m.onBeforeCompile = s => { s.uniforms.gt = { value: groundTex(kind) }; s.uniforms.gc = { value: dot }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gP,gN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nmat4 gm=modelMatrix;\n#ifdef USE_INSTANCING\ngm=modelMatrix*instanceMatrix;\n#endif\ngP=(gm*vec4(position,1.)).xyz;gN=mat3(gm)*normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gP,gN;uniform sampler2D gt;uniform vec3 gc;').replace('#include <color_fragment>', `#include <color_fragment>
    float gu=smoothstep(.55,.85,normalize(gN).y);vec3 ga=texture2D(gt,gP.xz/${k[0].toFixed(1)}).rgb;float gb=texture2D(gt,gP.xz/${(k[0] * 4.3).toFixed(1)}+.37).g;
    float gs=.5+.5*sin(gP.y*5.+sin(gP.x*1.3+gP.z*1.7)*1.2);
    diffuseColor.rgb*=mix(1.-.14*gs,(1.+(ga.r*2.-1.)*${k[1].toFixed(2)})*(1.+(gb*2.-1.)*${k[2].toFixed(2)}),gu);
    ${k[4] ? `diffuseColor.rgb=mix(diffuseColor.rgb,gc,ga.b*gu*${k[4].toFixed(2)});` : ''}`).replace('#include <opaque_fragment>', `
    ${k[5] ? `outgoingLight+=gc*ga.b*gu*.55;` : ''}float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*rm*.1*(1.-gu);
    #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'gr' + kind; return GM[key] = m;
}
// 하늘에 뜬 구름은 그늘이 탁하지 않게 스스로 밝다
export const matCloud = (() => { const m = new T.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float cu=.5+.5*normalize((vec4(normal,0.)*viewMatrix).xyz).y,rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.);outgoingLight=mix(outgoingLight,mix(vec3(.72,.82,.95),vec3(1.),smoothstep(.1,.75,cu)),.78)+rm*.12;
    #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'cloud'; return m; })();
export const charMat = o => { const m = new T.MeshLambertMaterial({ vertexColors: true, ...o }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
    vec3 vn=normalize(vViewPosition);float rm=pow(1.-clamp(dot(vn,normal),0.,1.),2.6),sp=pow(clamp(dot(normal,normalize(vn+vec3(-.45,.75,.35))),0.,1.),22.);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.04,.3)+diffuseColor.rgb*rm*.34+vec3(1.,.97,.9)*(rm*.07+sp*.05);
    #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'char'; return m; };
export const matChar = charMat({});
export function mesh(parts, m = mat, sh = 1) { const o = new T.Mesh(parts.isBufferGeometry ? parts : merge(parts), m); if (!parts.isBufferGeometry) { o.userData.own = 1; const P = parts.filter(([g, , q = {}]) => g.type == 'BoxGeometry' && !q.r && !q.s && g.parameters.width > 1.6 && g.parameters.depth > 1.6).map(([g, , q = {}]) => { const p = q.p || [0, 0, 0], a = g.parameters; return [p[0], p[2], a.width / 2, a.depth / 2, p[1] - a.height / 2, p[1] + a.height / 2]; }); if (P.length) o.userData.pads = P; } o.castShadow = !!sh; o.receiveShadow = true; return o; }

// ── 하늘과 빛
export const SKY = {
  day: { top: '#6fa6b8', mid: '#c3dcd6', low: '#f6ecd2', sun: '#ffe0ae', si: 2.75, amb: '#cfdfe2', gnd: '#94886a', ai: 1.3 },
  snow: { top: '#8badc0', mid: '#d5e3e6', low: '#f7efe4', sun: '#ffe6c4', si: 2.35, amb: '#d3e2ee', gnd: '#9aa9bd', ai: 1.4 },
  lava: { top: '#2b1b2c', mid: '#8a4038', low: '#e0955a', sun: '#ffc48c', si: 2.4, amb: '#e0a08a', gnd: '#5d2b2a', ai: 1.3 },
  night: { top: '#171c38', mid: '#3d446f', low: '#a07a94', sun: '#cfd6f2', si: 1.75, amb: '#8791c9', gnd: '#3d3558', ai: 1.45 },
  sunset: { top: '#6b7598', mid: '#e0a588', low: '#f7ddab', sun: '#ffcf94', si: 2.6, amb: '#e8cbc2', gnd: '#8d6b5b', ai: 1.25 },
  candy: { top: '#c08a9c', mid: '#edcdc8', low: '#f8ecd4', sun: '#ffe4c6', si: 2.4, amb: '#f0dada', gnd: '#a5838a', ai: 1.35 },
  sea: { top: '#4f93a3', mid: '#b4d8d2', low: '#f8edd0', sun: '#ffe3b4', si: 2.75, amb: '#c8e0de', gnd: '#7f9a8c', ai: 1.3 },
};
export function sky(scene, name) {
  const k = SKY[name] || SKY.day, g = new T.SphereGeometry(180, 24, 16), p = g.attributes.position, c = new Float32Array(p.count * 3), a = C(k.top), b = C(k.mid), d = C(k.low), x = new T.Color();
  for (let i = 0; i < p.count; i++) { const t = p.getY(i) / 180; if (t > .12) x.copy(b).lerp(a, Math.min(1, (t - .12) / .6)); else x.copy(d).lerp(b, Math.max(0, Math.min(1, (t + .12) / .24))); c.set([x.r, x.g, x.b], i * 3); }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  const dome = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, fog: false, depthWrite: false })); dome.renderOrder = -9; scene.add(dome);
  scene.fog = new T.Fog(C(k.mid), 45, 150);
  const h = new T.HemisphereLight(k.amb, k.gnd, k.ai); scene.add(h);
  const s = new T.DirectionalLight(k.sun, k.si); s.position.set(-14, 26, 13); s.castShadow = true;
  s.shadow.mapSize.set(1536, 1536); s.shadow.bias = -.0006; s.shadow.normalBias = .035;
  const cam = s.shadow.camera; cam.near = 1; cam.far = 70; cam.left = cam.bottom = -17; cam.right = cam.top = 17; scene.add(s, s.target);
  return { sun: s, dome, k };
}
export function sunSize(s, r, x = 0, z = 0) { const c = s.shadow.camera; if (c.right != r) { c.left = c.bottom = -r; c.right = c.top = r; c.updateProjectionMatrix(); } s.position.set(x - 14, 26, z + 13); s.target.position.set(x, 0, z); }

// 물결·용암·구름바다
const LIQ = { water: ['#2c7587', '#5fa9ab', '#f3f1e2', 0], lava: ['#48191c', '#d9582a', '#f6c067', 2], ice: ['#7fa9bd', '#a9ccd3', '#fbf7ee', 0], cloud: ['#8fb0bd', '#e3ddd0', '#fff6e6', 1], jelly: ['#b5677f', '#d99aa4', '#fbeee2', 0], honey: ['#6e4420', '#9c6a30', '#d9ae68', 1], dark: ['#1b2143', '#343f70', '#a3abd6', 0] };
// 물 위에 솟은 것들: 둘레에 얕은 물빛과 거품이 생긴다. [x, z, 반너비, 반깊이, 둥근 반지름]
export const SHN = 20;
export function liquid(kind, y = -3, size = 260) {
  const L = LIQ[kind], c = L.slice(0, 3).map(C), sh = Array.from({ length: SHN }, () => new T.Vector4()), sr = new Float32Array(SHN), m = new T.ShaderMaterial({
    uniforms: { t: { value: 0 }, a: { value: c[0] }, b: { value: c[1] }, w: { value: c[2] }, fc: { value: new T.Color('#fff') }, fn: { value: 50 }, ff: { value: 150 }, sh: { value: sh }, sr: { value: sr }, sn: { value: 0 }, uGr: { value: GR } },
    vertexShader: 'varying vec3 p;varying float dz;void main(){p=(modelMatrix*vec4(position,1.)).xyz;vec4 q=viewMatrix*vec4(p,1.);dz=-q.z;gl_Position=projectionMatrix*q;}',
    fragmentShader: `varying vec3 p;varying float dz;uniform float t,fn,ff,sr[${SHN}];uniform vec4 sh[${SHN}];uniform int sn;uniform vec3 a,b,w,fc;uniform sampler2D uGr;
    vec2 h(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);}
    vec2 cell(vec2 q){vec2 i=floor(q),f=fract(q);float d=9.,e=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o=vec2(x,y),r=o+.5+.4*sin(t*.8+6.28*h(i+o))-f;float g=dot(r,r);if(g<d){e=d;d=g;}else if(g<e)e=g;}return sqrt(vec2(d,e));}
    float N(vec2 q){return texture2D(uGr,q).r;}
    void main(){vec2 q=p.xz+vec2(sin(p.z*.31+t*.6),cos(p.x*.27+t*.5))*.5;float s=.5+.5*sin(p.x*.13+t*.45+sin(p.z*.17+t*.35)*1.7),fd=1.-smoothstep(30.,85.,dz);vec3 c;
    ${L[3] == 1 ? `float u=N(q*.012+vec2(t*.0012,0.))*.62+N(q*.031-vec2(t*.002,0.))*.38;c=mix(a,b,smoothstep(.36,.56,u));c=mix(c,w,smoothstep(.5,.68,u));`
      : L[3] == 2 ? `vec2 k=cell(q*.3+vec2(t*.04,t*.02));float e=k.y-k.x;c=mix(b,a,smoothstep(.04,.24,e+s*.05));c=mix(w,c,smoothstep(.0,.08,e));c*=.86+.3*N(p.xz*.05);`
      : `float d=1e3;for(int i=0;i<${SHN};i++){if(i>=sn)break;vec2 r=abs(p.xz-sh[i].xy)-sh[i].zw;d=min(d,length(max(r,0.))+min(max(r.x,r.y),0.)-sr[i]);}
      float n1=N(q*.045+vec2(t*.006,t*.003)),n2=N(q*vec2(.11,.17)-vec2(t*.009,t*.004)),sl=1.-smoothstep(0.,5.5,d);c=mix(a,b,clamp(n1*.75+.1+sl*.55,0.,1.));
      float st=smoothstep(.6,.66,n2+n1*.22-.1)*(1.-smoothstep(.72,.8,n2+n1*.22-.1));c=mix(c,mix(c,w,.4),st*fd);
      float j=(N(p.xz*.13+t*.004)-.5)*1.1,f1=(1.-smoothstep(.16,.3,d+j*.34))*smoothstep(-1.5,-.7,d),r2=.85+.28*sin(t*.9),f2=(1.-smoothstep(.05,.13,abs(d+j-r2)))*(1.-smoothstep(.7,1.35,d))*step(.42,N(p.xz*.2-t*.003));c=mix(c,w,max(f1*.92,f2*.62));`}
    c=mix(c,fc,smoothstep(fn,ff,dz));gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` });
  const o = new T.Mesh(new T.PlaneGeometry(size, size), m); o.rotation.x = -Math.PI / 2; o.position.y = y; o.userData.own = 1; o.userData.wet = !L[3]; o.userData.tick = (t, scene) => { m.uniforms.t.value = t; if (scene.fog) m.uniforms.fc.value.copy(scene.fog.color); };
  // 무대가 다 놓인 뒤 물에 잠긴 덩어리를 찾아 둔다
  o.userData.shore = scene => { const l = []; scene.updateMatrixWorld(true); scene.traverse(q => { const Y = q.getWorldPosition(new T.Vector3()), y = o.position.y; if (q.userData.isl) { if (Y.y > y && Y.y < y + 3) l.push([Y.x, Y.z, 0, 0, q.userData.isl * (1 - Math.max(0, Y.y - y - .5) * .06)]); } else if (q.userData.pads) for (const b of q.userData.pads) if (Y.y + b[4] < y && Y.y + b[5] > y) l.push([Y.x + b[0], Y.z + b[1], b[2] - .1, b[3] - .1, .1]); }); l.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1])).slice(0, SHN).forEach((v, i) => { sh[i].set(v[0], v[1], v[2], v[3]); sr[i] = v[4]; }); m.uniforms.sn.value = Math.min(SHN, l.length); };
  return o;
}
// 수평선 위에 떠 있는 뭉게구름 띠
export function skyClouds(n = 13, seed = 3) { const m = scatter(['cloud'], n, (r, i) => { const a = (i + r() * .6) / n * 6.283; return [Math.sin(a) * 105, 6 + r() * 26, Math.cos(a) * 105, 5 + r() * 5]; }, seed); m.material = new T.MeshBasicMaterial({ vertexColors: true, fog: false }); m.castShadow = m.receiveShadow = false; return m; }
// ── 풍경 소품
const rnd = s => { let a = s | 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export { rnd };
// 손으로 주무른 덩어리: 공을 잔잔한 물결로 눌러 비뚤게 만든다
export const lump = (r = 1, v = 0, k = .16, a = 16, b = 12) => once(`l${r},${v},${k},${a}`, () => { const g = new T.SphereGeometry(r, a, b), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, d = 1 + k * (Math.sin(x * 2.7 + v * 1.7) * Math.cos(y * 2.3 + v) + .7 * Math.sin(z * 3.1 + v * 2.3 + y * 1.6) + .35 * Math.sin(x * 6.1 - z * 5.3 + v)); p.setXYZ(i, p.getX(i) * d, p.getY(i) * d, p.getZ(i) * d); } g.computeVertexNormals(); const n = g.attributes.normal, w = a + 1; for (let j = 0; j <= b; j++) for (let c = 0; c < 3; c++) { const s = (n.array[j * w * 3 + c] + n.array[(j * w + a) * 3 + c]) / 2; n.array[j * w * 3 + c] = n.array[(j * w + a) * 3 + c] = s; } return g; });
// 물결치는 치마 모양(소나무 켜, 버섯 갓)
const frill = (r, h, n = 9, d = .16, v = 0) => once(`f${r},${h},${n},${d},${v}`, () => { const P = [], K = 26, R = [[0, 1], [.3, .74], [.62, .4], [.92, .08], [1, 0], [.84, -.06], [0, .1]], I = []; R.forEach(([a, b], i) => { for (let j = 0; j <= K; j++) { const t = j / K * 6.28318, w = 1 + d * Math.sin(t * n + v) * a * a, y = b * h - d * .5 * h * (1 + Math.sin(t * n + v)) * a * a * (i < 5 ? 1 : .6); P.push(Math.sin(t) * a * r * w, y, Math.cos(t) * a * r * w); } }); for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < K; j++) { const o = i * (K + 1) + j; I.push(o, o + K + 1, o + 1, o + 1, o + K + 1, o + K + 2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; });
const trunk = (h, r, bx = 0, bz = 0) => [tube([[0, -.1, 0], [bx * .3, h * .35, bz * .2], [bx * .8, h * .7, bz * .7], [bx, h, bz]], t => r * (1.45 - .75 * t + .5 * Math.max(0, .2 - t) * 4), 10, 9), '#7d5a42', { c2: '#a1795a' }];
export const DECO = {
  tree: r => { const k = r(), v = (r() * 6 | 0), x = (r() - .5) * .5; if (k < .34) return [trunk(1.3, .13, x, .1), [lump(.62, v, .13), '#6d8b45', { p: [x + .3, 1.35, .15], s: [1.25, .62, 1.1], c2: '#93a95a' }], [lump(.58, v + 1, .13), '#64823f', { p: [x - .36, 1.7, -.05], s: [1.2, .62, 1.1], c2: '#a2b566' }], [lump(.5, v + 2, .13), '#6d8b45', { p: [x + .12, 2.12, 0], s: [1.2, .66, 1.1], c2: '#b9c777' }]]; if (k < .66) return [trunk(.9, .12, x * .4), [lump(.62, v, .1, 18, 14), '#58783f', { p: [x * .4, 1.75, 0], s: [.92, 1.75, .92], c2: '#a7b962' }]]; if (k < .85) return [trunk(1.1, .15, x, -.05), [lump(.85, v, .2, 20, 14), '#62823f', { p: [x, 1.7, 0], s: [1.1, .92, 1], c2: '#a9ba63' }], ...[0, 1, 2, 3, 4].map(i => [sph(.075, 7, 5), '#c8553a', { p: [x + Math.sin(i * 2.4) * .8, 1.5 + (i % 3) * .32, Math.cos(i * 2.4) * .72] }])]; return [trunk(1.1, .13, x), [lump(.75, v, .2, 20, 14), '#b4752f', { p: [x, 1.65, 0], s: [1.08, 1, 1], c2: '#e2b45a' }]]; },
  pine: r => { const v = (r() * 5 | 0), l = [trunk(.7, .12)]; for (let i = 0; i < 4; i++) l.push([frill(.95 - i * .2, .85 - i * .06, 7 - i, .17, v + i), i % 2 ? '#4f7560' : '#456a57', { p: [(i % 2 - .5) * .06, .5 + i * .5, 0], r: [0, i, (i % 2 - .5) * .1], c2: '#a9bf9c' }]); return l; },
  rock: r => { const v = r() * 7 | 0; return [[lump(.58, v, .3, 11, 8), '#8d887c', { p: [0, .2, 0], s: [1.2, .75 + r() * .3, .95], c2: '#bdb5a3' }], [lump(.3, v + 3, .25, 9, 7), '#7f7a70', { p: [.6, .06, .25], s: [1.1, .8, 1], c2: '#aca493' }], [lump(.34, v + 1, .2, 12, 7), '#7b8b4c', { p: [-.05, .52, 0], s: [1.35, .3, 1.05], c2: '#9aa75c' }]]; },
  mush: r => { const c = [['#b9503a', '#d98260'], ['#c78a3c', '#e8bd72'], ['#8d6a7e', '#bd9aa6']][r() * 3 | 0], one = (x, z, s, t) => [[tube([[x, -.05, z], [x + t * .1, .4 * s, z], [x + t * .16, .85 * s, z]], q => s * (.2 - .06 * q), 6, 9), '#e6d6bb', { c2: '#f3e8d2' }], [frill(.66 * s, .55 * s, 7, .05, t), c[0], { p: [x + t * .16, .78 * s, z], r: [0, 0, -t * .14], c2: c[1] }]]; return [...one(0, 0, 1.05, .5), ...one(.5, .2, .55, -.6), ...(r() < .5 ? one(-.42, .28, .42, .3) : [])]; },
  flower: r => { const c = ['#d98a86', '#e3b350', '#efe3cd', '#a58fb0'][r() * 4 | 0], l = []; for (let k = 0; k < 3; k++) { const a = k * 2.2 + r(), x = Math.sin(a) * .2, z = Math.cos(a) * .2, h = .26 + r() * .2; l.push([tube([[x * .4, 0, z * .4], [x * .8, h * .6, z * .8], [x, h, z]], () => .02, 4, 5), '#6f8748', {}], [lump(.11, k, .1, 9, 7), c, { p: [x, h + .05, z], s: [1, .8, 1], c2: '#f6ead3' }]); } l.push([lump(.14, 2, .2, 8, 6), '#7f9650', { p: [0, .04, 0], s: [1.6, .5, 1.6] }]); return l; },
  cane: () => { const a = []; for (let i = 0; i < 6; i++) a.push([cyl(.16, .16, .36), i % 2 ? '#f4e9d8' : '#bf4f52', { p: [0, .18 + i * .35, 0] }]); a.push([tor(.36, .16, Math.PI), '#bf4f52', { p: [.36, 2.2, 0] }]); return a; },
  lolly: r => { const c = ['#c97f8c', '#7fa6a8', '#d9a953'][r() * 3 | 0], P = []; for (let i = 0; i < 26; i++) { const t = i / 25, q = .08 + t * .52, a = t * 15; P.push([Math.cos(a) * q, Math.sin(a) * q, 0]); } return [[cyl(.05, .06, 1.6, 8), '#efe3cd', { p: [0, .75, 0] }], [tube(P, t => .1 + .03 * t, 60, 7), c, { p: [0, 1.95, 0], c2: '#f3dfd0' }]]; },
  palm: r => { const b = .5 + r() * .5, l = [[tube([[0, -.1, 0], [b * .25, .9, 0], [b * .75, 1.9, 0], [b * 1.25, 2.6, 0]], t => .19 - .09 * t + .025 * (Math.floor(t * 9) % 2), 18, 9), '#9a7650', { c2: '#b8946a' }]]; for (let i = 0; i < 7; i++) { const a = i * .9 + .2, c = Math.cos(a), s = Math.sin(a), X = b * 1.25; l.push([tube([[X, 2.58, 0], [X + c * .55, 2.86, s * .55], [X + c * 1.05, 2.68, s * 1.05], [X + c * 1.4, 2.2, s * 1.4]], t => .03 + .17 * Math.sin(Math.min(1, t * 1.05) * 3.05) ** .8, 10, 6), i % 2 ? '#6d8b45' : '#7f9a4d', { c2: '#a7b863' }]); } for (const [x, z] of [[.12, .12], [-.12, .05]]) l.push([lump(.14, 1, .08, 9, 7), '#7a5138', { p: [b * 1.25 + x, 2.42, z] }]); return l; },
  spike: r => { const a = r() * 6.28, l = []; [[0, 0, 1.75], [.4, .1, 1.15], [-.2, .37, .8], [-.3, -.26, 1.35], [.14, -.4, .95]].forEach(([x, z, h], i) => { const H = h * (.85 + r() * .4), c = Math.cos(a), d = Math.sin(a); l.push([cyl(.23, .245, H, 6), i % 2 ? '#574a50' : '#4a3f47', { p: [x * c + z * d, H / 2 - .1, z * c - x * d], r: [(r() - .5) * .08, a, (r() - .5) * .08], c2: '#8d7b7a' }]); }); return l; },
  crystal: r => { const c = ['#8fbcc4', '#a99ac4', '#cf9fae'][r() * 3 | 0]; return [[cone(.3, 1.6, 5), c, { p: [0, .7, 0], c2: '#f3eee4' }], [cone(.2, 1, 5), c, { p: [.32, .4, .1], r: [0, 0, -.35], c2: '#f3eee4' }], [cone(.18, .8, 5), c, { p: [-.28, .3, .1], r: [0, 0, .4], c2: '#f3eee4' }]]; },
  cloud: r => { const l = [], v = r() * 9 | 0; for (const [x, y, z, k] of [[0, .1, 0, 1], [.98, -.12, .1, .74], [-1.02, -.14, .1, .68], [.4, .6, -.05, .6], [-.5, .44, 0, .54], [1.75, -.3, 0, .42], [-1.7, -.32, 0, .4]]) l.push([lump(1, v + (x * 3 | 0), .08), '#c4d0d2', { p: [x, y, z], s: [k * 1.12, k * .86, k], c2: '#fbf3e4' }]); return l; },
  flag: r => { const c = ['#bf4f3c', '#d6a443', '#5d8b93', '#7b9450'][r() * 4 | 0]; return [[cyl(.045, .06, 2.7, 8), '#a1795a', { p: [0, 1.3, 0] }], [sph(.1), '#e0b04c', { p: [0, 2.68, 0] }], [tube([[.04, 2.35, 0], [.4, 2.3, .1], [.75, 2.36, -.06], [1.15, 2.28, .05]], t => .3 * (1 - t) + .02, 12, 8), c, { s: [1, 1, .22] }]]; },
  snowman: r => { const c = ['#bf4f3c', '#5d8b93', '#7b9450'][r() * 3 | 0]; return [[lump(.6, 1, .06), '#dfe6e8', { p: [0, .5, 0], c2: '#fbf6ec' }], [lump(.42, 2, .06), '#e6ebeb', { p: [.02, 1.26, 0], c2: '#fbf6ec' }], [cone(.07, .42, 8), '#cf7a3a', { p: [0, 1.25, .56], r: [Math.PI / 2, 0, 0] }], [sph(.045, 8, 6), '#3a2c28', { p: [.14, 1.38, .38] }], [sph(.045, 8, 6), '#3a2c28', { p: [-.14, 1.38, .38] }], [tor(.33, .1), c, { p: [0, .98, 0], r: [Math.PI / 2, 0, 0] }], [tube([[.2, .98, .3], [.27, .7, .5], [.24, .45, .6]], () => .085, 6, 7), c, {}], ...[1, -1].map(s => [tube([[s * .5, .75, 0], [s * .85, 1, .05], [s * 1.05, 1.25, .1]], t => .045 - .02 * t, 5, 5), '#6e4f3a', {}])]; },
  lamp: () => [[cyl(.05, .09, 2.2, 8), '#5a4a45', { p: [0, 1.1, 0] }], [tube([[0, 2.1, 0], [.05, 2.45, 0], [.35, 2.5, 0], [.45, 2.3, 0]], () => .04, 8, 6), '#5a4a45', {}], [lump(.24, 1, .05), '#f3d48a', { p: [.45, 2.05, 0], c2: '#fff0c2' }]],
  tent: r => { const c = ['#b9503a', '#567f88', '#c9933f'][r() * 3 | 0], l = [[cyl(1.05, 1.15, 1.25, 16), '#eadcc2', { p: [0, .62, 0] }], [box(.7, .95, .14), '#5b4038', { p: [0, .47, 1.06] }], [sph(.12), '#e0b04c', { p: [0, 2.68, 0] }]]; for (let i = 0; i < 12; i++) { const a = i * .5236, s = Math.sin(a), q = Math.cos(a); l.push([tube([[0, 2.6, 0], [s * .55, 1.95, q * .55], [s * 1.05, 1.5, q * 1.05], [s * 1.45, 1.22, q * 1.45]], t => .05 + .33 * t, 6, 6), i % 2 ? '#f0e4cc' : c, {}]); } return l; },
};
// cell을 주면 땅을 네모로 나누어 묶는다. 화면 밖 묶음은 그리지 않게 된다
export function scatter(kinds, n, place, seed = 7, cell = 0) { const r = rnd(seed), parts = []; for (let i = 0; i < n; i++) { const q = place(r, i); if (!q) continue; const [x, y, z, s = 1] = q, k = kinds[r() * kinds.length | 0], ry = r() * 6.28, m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(s, s, s)); const g = merge(DECO[k](r)); g.applyMatrix4(m); g.userData.c = cell ? Math.floor(x / cell) + '_' + Math.floor(z / cell) : ''; parts.push(g); } const G = {}; parts.forEach(g => (G[g.userData.c] ||= []).push(g)); const cl = kinds.length && kinds.every(k => k == 'cloud'), l = Object.values(G).map(p => { const o = mesh(joinRaw(p), cl ? matCloud : mat, !cl); o.userData.own = 1; p.forEach(g => g.dispose()); return o; }); if (l.length == 1) return l[0]; const out = new T.Group(); l.forEach(m => out.add(m)); return out; }
export function joinRaw(gs) { let nv = 0, ni = 0; gs.forEach(g => { nv += g.attributes.position.count; ni += g.index.count; }); const G = new T.BufferGeometry(), I = new Uint32Array(ni); for (const k of ['position', 'normal', 'color']) { const a = new Float32Array(nv * 3); let o = 0; gs.forEach(g => { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }); G.setAttribute(k, new T.BufferAttribute(a, 3)); } let o = 0, q = 0; gs.forEach(g => { const a = g.index.array; for (let i = 0; i < a.length; i++) I[q + i] = a[i] + o; q += a.length; o += g.attributes.position.count; }); G.setIndex(new T.BufferAttribute(I, 1)); G.computeBoundingSphere(); return G; }

// 떠 있는 섬: 윗면 높이 0. 가장자리에는 풀(얼음, 모래)이 들쭉날쭉 늘어진다
function skirt(r, rr, dep, n = Math.max(36, Math.round(r * 15))) { const P = [], N = [], I = [], q = rnd(n * 7 + 3); let v = .5; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, x = Math.sin(a), z = Math.cos(a); v = i % 2 ? .75 + q() * .5 : .12 + q() * .22; if (i == n) v = .2; for (const [R, y] of [[r + .13, -rr * .8], [r + .15, -rr - dep * .45 * v], [r + .02, -rr - dep * v]]) { P.push(x * R, y, z * R); N.push(x, .25, z); } if (i < n) { const o = i * 3; for (const k of [0, 1]) I.push(o + k, o + k + 1, o + k + 3, o + k + 1, o + k + 4, o + k + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }
export function island(r, { top = '#8ed35b', top2 = '#b7e86b', side = '#b97a4d', deep = '#7c4a3a', h = 3, rim: rr = .25, n = 40, k = 'grass', dot } = {}) {
  const l = [[lathe([[0, -h * 1.7], [r * .22, -h * 1.5], [r * .3, -h * 1.22], [r * .56, -h * .98], [r * .62, -h * .74], [r * .86, -h * .42], [r * .9, -h * .3], [r * .98, -.42]]), deep, { c2: side }], [lathe([[r * .98, -.44], [r + .12, -.38], [r + .14, -rr], [r + .02, -.05], [r - .15, 0], [0, 0]]), top, {}], [cyl(r * .82, r * .82, .012, n), top2, { p: [0, .004, 0] }]]; if (r > 1.2) l.push([skirt(r, rr, Math.min(.75, h * .3)), top, {}]); const o = mesh(l, ground(k, dot ? { dot } : {})); o.userData.isl = r + .1; return o;
}
// ── 알갱이 효과
export class Puffs {
  constructor(scene, n = 260) { this.m = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), rim(new T.MeshLambertMaterial({}), .2), n); this.m.frustumCulled = false; this.m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); this.p = []; for (let i = 0; i < n; i++) { this.p.push({ l: 0 }); this.m.setMatrixAt(i, M4.makeScale(0, 0, 0)); } this.i = 0; scene.add(this.m); }
  add(x, y, z, o = {}) { const { n = 10, c = ['#fff'], v = 3, up = 2.5, s = .16, l = .7, g = 9, sp = .2 } = o; for (let k = 0; k < n; k++) { const j = this.i = (this.i + 1) % this.p.length, a = Math.random() * 6.283, q = Math.random() * v; Object.assign(this.p[j], { x: x + (Math.random() - .5) * sp, y: y + (Math.random() - .5) * sp, z: z + (Math.random() - .5) * sp, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: up * (.4 + Math.random() * .9), l: l * (.6 + Math.random() * .6), L: l, s: s * (.6 + Math.random() * .8), g }); this.m.setColorAt(j, tone(c[Math.random() * c.length | 0])); } this.m.instanceColor.needsUpdate = true; }
  tick(dt) { let any = 0; this.p.forEach((p, i) => { if (p.l <= 0) return; any = 1; p.l -= dt; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const s = p.l > 0 ? p.s * Math.min(1, p.l / p.L * 2) : 0; M4.makeScale(s, s, s); M4.setPosition(p.x, p.y, p.z); this.m.setMatrixAt(i, M4); }); if (any) this.m.instanceMatrix.needsUpdate = true; this.m.visible = !!any; }
}
// 글씨 그림
export function textSprite(t, { c = '#fff6e4', bg = null, size = 44, h = .42, depth = false, dot = null, font = 'Bagel' } = {}) {
  const k = document.createElement('canvas'), x = k.getContext('2d'), f = `${size}px ${font}, sans-serif`; x.font = f; const w = Math.ceil(x.measureText(t).width) + 28 + (dot ? size * .62 : 0); k.width = w; k.height = size + 20;
  x.font = f; x.textBaseline = 'middle'; x.textAlign = 'center'; x.lineJoin = 'round'; if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(2, 2, w - 4, k.height - 4, 18); x.fill(); } else { x.shadowColor = 'rgba(61,48,42,.75)'; x.shadowBlur = 9; x.shadowOffsetY = 2; } const cx = w / 2 + (dot ? size * .31 : 0); x.fillStyle = c; x.fillText(t, cx, k.height / 2 + 2); if (!bg) x.fillText(t, cx, k.height / 2 + 2); if (dot) { x.fillStyle = dot; x.beginPath(); x.arc(14 + size * .22, k.height / 2, size * .24, 0, 7); x.fill(); }
  const tx = new T.CanvasTexture(k); tx.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: depth, depthWrite: false, fog: false })); s.scale.set(h * w / k.height, h, 1); s.renderOrder = 20; return s;
}
export function dispose(root) { root.traverse(o => { if (o.isSprite) { o.material.map?.dispose(); o.material.dispose(); } else if (o.isMesh && o.userData.own) o.geometry.dispose(); if (o.skeleton) o.skeleton.dispose(); if (o.isLight && o.shadow?.map) o.shadow.dispose?.(); }); }

// 굵기가 변하는 부드러운 관: 문어 다리, 밧줄, 대나무
export function tube(pts, rf, n = 28, m = 10) { const cv = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), F = cv.computeFrenetFrames(n), P = [], N = [], I = [], v = new T.Vector3(), u = new T.Vector3(); for (let i = 0; i <= n; i++) { const t = i / n, c = cv.getPointAt(t), r = rf(t); for (let j = 0; j < m; j++) { const a = j / m * 6.2832; u.copy(F.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); v.copy(c).addScaledVector(u, r); P.push(v.x, v.y, v.z); N.push(u.x, u.y, u.z); if (i < n) { const o = i * m, k = (j + 1) % m; I.push(o + j, o + k, o + j + m, o + k, o + k + m, o + j + m); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }
