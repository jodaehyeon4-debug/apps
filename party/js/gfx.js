// 그림 바탕: 모형 빚기, 재질, 하늘과 무대, 알갱이 효과
import * as T from '../vendor/three.module.min.js';
export {T};
const C = c => new T.Color(c);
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
    const nm = new T.Matrix3().getNormalMatrix(M4), c1 = C(c), c2 = m.c2 ? C(m.c2) : null;
    g.computeBoundingBox(); const y0 = g.boundingBox.min.y, yh = g.boundingBox.max.y - y0 || 1, v = new T.Vector3(), cc = new T.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const t = (v.y - y0) / yh; v.applyMatrix4(M4); P.set([v.x, v.y, v.z], (o + i) * 3);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], (o + i) * 3);
      cc.copy(c1); if (c2) cc.lerp(c2, t); K.set([cc.r, cc.g, cc.b], (o + i) * 3);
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
function rim(m, k = .32) {
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
    float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);
    outgoingLight+=diffuseColor.rgb*rm*${k.toFixed(2)}+vec3(.9,.95,1.)*rm*${(k * .22).toFixed(3)};
    #include <opaque_fragment>`); };
  return m;
}
export const mat = rim(new T.MeshLambertMaterial({ vertexColors: true }));
// 별과 동전: 밤에도 제 빛깔로 보인다
export const matLit = (() => { const m = new T.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float lr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.4);outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.82+.3*clamp(normal.y*.5+.5,0.,1.)),.72)+diffuseColor.rgb*lr*.3;
    #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'lit'; return m; })();
export const matGlow = new T.MeshBasicMaterial({ vertexColors: true });
export const matFlat = rim(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), .15);
export const solid = (c, o = {}) => rim(new T.MeshLambertMaterial({ color: c, ...o }), .25);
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
  const key = kind + (dc || '') + JSON.stringify(o); if (GM[key]) return GM[key]; const k = GK[kind], m = new T.MeshLambertMaterial({ vertexColors: true, ...o }), dot = C(dc || k[3]);
  m.onBeforeCompile = s => { s.uniforms.gt = { value: groundTex(kind) }; s.uniforms.gc = { value: dot }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gP,gN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nmat4 gm=modelMatrix;\n#ifdef USE_INSTANCING\ngm=modelMatrix*instanceMatrix;\n#endif\ngP=(gm*vec4(position,1.)).xyz;gN=mat3(gm)*normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gP,gN;uniform sampler2D gt;uniform vec3 gc;').replace('#include <color_fragment>', `#include <color_fragment>
    float gu=smoothstep(.55,.85,normalize(gN).y);vec3 ga=texture2D(gt,gP.xz/${k[0].toFixed(1)}).rgb;float gb=texture2D(gt,gP.xz/${(k[0] * 4.3).toFixed(1)}+.37).g;
    float gs=.5+.5*sin(gP.y*5.+sin(gP.x*1.3+gP.z*1.7)*1.2);
    diffuseColor.rgb*=mix(1.-.14*gs,(1.+(ga.r*2.-1.)*${k[1].toFixed(2)})*(1.+(gb*2.-1.)*${k[2].toFixed(2)}),gu);
    ${k[4] ? `diffuseColor.rgb=mix(diffuseColor.rgb,gc,ga.b*gu*${k[4].toFixed(2)});` : ''}`).replace('#include <opaque_fragment>', `
    ${k[5] ? `outgoingLight+=gc*ga.b*gu*.55;` : ''}float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*rm*.2*(1.-gu);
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
export function mesh(parts, m = mat, sh = 1) { const o = new T.Mesh(parts.isBufferGeometry ? parts : merge(parts), m); o.castShadow = !!sh; o.receiveShadow = true; return o; }

// ── 하늘과 빛
export const SKY = {
  day: { top: '#3fa9f5', mid: '#a6e3ff', low: '#fff3cf', sun: '#fff1d0', si: 2.5, amb: '#cfe9ff', gnd: '#a8c987', ai: 1.55 },
  snow: { top: '#6fb7ee', mid: '#cfeeff', low: '#ffffff', sun: '#fff6e6', si: 2.1, amb: '#dff1ff', gnd: '#b9cfe8', ai: 1.7 },
  lava: { top: '#33133b', mid: '#a33a3f', low: '#ffb25c', sun: '#ffd0a0', si: 2.3, amb: '#ffb9a5', gnd: '#7a2c2c', ai: 1.35 },
  night: { top: '#0f1440', mid: '#3a3f96', low: '#b06fc4', sun: '#cdd6ff', si: 1.7, amb: '#8f9bff', gnd: '#46387a', ai: 1.5 },
  sunset: { top: '#4b62c9', mid: '#ff9e8a', low: '#ffe2a0', sun: '#ffdca8', si: 2.4, amb: '#ffd5d0', gnd: '#b98a7a', ai: 1.4 },
  candy: { top: '#ff8fc7', mid: '#ffd0e6', low: '#fff6d8', sun: '#fff0e0', si: 2.2, amb: '#ffe3f2', gnd: '#d9a7d2', ai: 1.6 },
  sea: { top: '#1c8fd8', mid: '#7fdcf0', low: '#fffbd9', sun: '#fff4d2', si: 2.5, amb: '#c8f2ff', gnd: '#7cc6b8', ai: 1.5 },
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
const LIQ = { water: ['#0f93cf', '#46d3e6', '#d9fbff', 0], lava: ['#5c1420', '#ff5a1c', '#ffd75a', 2], ice: ['#7cc4ea', '#b7e6f7', '#ffffff', 0], cloud: ['#a9d0f0', '#eef8ff', '#ffffff', 1], jelly: ['#e35ba8', '#ff9ed0', '#fff0f8', 0], honey: ['#7a3606', '#b85f0c', '#ffbe48', 1], dark: ['#161a4a', '#2f3787', '#8f9dff', 0] };
export function liquid(kind, y = -3, size = 260) {
  const L = LIQ[kind], c = L.slice(0, 3).map(C), m = new T.ShaderMaterial({
    uniforms: { t: { value: 0 }, a: { value: c[0] }, b: { value: c[1] }, w: { value: c[2] }, fc: { value: new T.Color('#fff') }, fn: { value: 60 }, ff: { value: 150 } },
    vertexShader: 'varying vec3 p;varying float dz;void main(){p=(modelMatrix*vec4(position,1.)).xyz;vec4 q=viewMatrix*vec4(p,1.);dz=-q.z;gl_Position=projectionMatrix*q;}',
    fragmentShader: `varying vec3 p;varying float dz;uniform float t,fn,ff;uniform vec3 a,b,w,fc;
    vec2 h(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);}
    vec2 cell(vec2 q){vec2 i=floor(q),f=fract(q);float d=9.,e=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o=vec2(x,y),r=o+.5+.4*sin(t*.8+6.28*h(i+o))-f;float g=dot(r,r);if(g<d){e=d;d=g;}else if(g<e)e=g;}return sqrt(vec2(d,e));}
    void main(){vec2 q=p.xz+vec2(sin(p.z*.31+t*.6),cos(p.x*.27+t*.5))*.5;float s=.5+.5*sin(p.x*.13+t*.45+sin(p.z*.17+t*.35)*1.7),fd=1.-smoothstep(38.,95.,dz);vec3 c;
    ${L[3] == 1 ? `vec2 k=cell(q*.17+vec2(t*.03,0.));float u=1.-smoothstep(.0,.85,k.x);c=mix(a,b,smoothstep(.05,.6,u));c=mix(c,w,smoothstep(.45,.85,u+s*.15));`
      : L[3] == 2 ? `vec2 k=cell(q*.24+vec2(t*.04,t*.02));float e=k.y-k.x;c=mix(b,a,smoothstep(.06,.34,e+s*.08));c=mix(w,c,smoothstep(.0,.13,e));c+=b*.18*(1.-k.x);`
      : `vec2 k=cell(q*.34+vec2(t*.05,0.));float e=k.y-k.x;c=mix(a,b,clamp(s*.6+k.x*.45,0.,1.));float n=(1.-smoothstep(.0,.07+.05*s,e))*(.18+.82*smoothstep(.3,.9,s));c=mix(c,w,n*.5*fd);c+=w*.05*(1.-k.x)*fd;`}
    c=mix(c,fc,smoothstep(fn,ff,dz));gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` });
  const o = new T.Mesh(new T.PlaneGeometry(size, size), m); o.rotation.x = -Math.PI / 2; o.position.y = y; o.userData.tick = (t, scene) => { m.uniforms.t.value = t; if (scene.fog) m.uniforms.fc.value.copy(scene.fog.color); }; return o;
}
// 수평선 위에 떠 있는 뭉게구름 띠
export function skyClouds(n = 13, seed = 3) { const m = scatter(['cloud'], n, (r, i) => { const a = (i + r() * .6) / n * 6.283; return [Math.sin(a) * 105, 6 + r() * 26, Math.cos(a) * 105, 5 + r() * 5]; }, seed); m.material = new T.MeshBasicMaterial({ vertexColors: true, fog: false }); m.castShadow = m.receiveShadow = false; return m; }
// ── 풍경 소품
const rnd = s => { let a = s | 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export { rnd };
export const DECO = {
  tree: r => { const g = r() < .5 ? '#4fae4a' : '#69bf4b'; return [[cyl(.13, .2, 1.1), '#8a5a3b', { p: [0, .5, 0] }], [sph(.8), '#3f9a45', { p: [0, 1.5, 0], s: [1, .9, 1], c2: g }], [sph(.55), g, { p: [.42, 2.05, .1], c2: '#a5db5e' }], [sph(.5), g, { p: [-.4, 1.95, .15], c2: '#9bd65a' }]]; },
  pine: () => [[cyl(.12, .17, .7), '#7a5038', { p: [0, .3, 0] }], [cone(.95, 1.3), '#2f8069', { p: [0, 1.1, 0], c2: '#58b08a' }], [cone(.72, 1.1), '#2f8069', { p: [0, 1.75, 0], c2: '#7accab' }], [cone(.46, .9), '#3b9278', { p: [0, 2.35, 0], c2: '#ffffff' }]],
  rock: r => [[sph(.6, 8, 6), '#8f93a6', { p: [0, .25, 0], s: [1.1, .7 + r() * .4, .9], r: [r(), r(), 0], c2: '#c4c8d6' }]],
  mush: r => { const c = ['#ff5a5f', '#ff9f1c', '#8d6bff'][r() * 3 | 0]; return [[cyl(.22, .3, .8), '#fff1d8', { p: [0, .4, 0] }], [sph(.75, 18, 9), c, { p: [0, .85, 0], s: [1, .72, 1] }], [sph(.15), '#fff', { p: [.35, 1.25, .35] }], [sph(.18), '#fff', { p: [-.4, 1.2, .2] }], [sph(.13), '#fff', { p: [0, 1.36, -.2] }]]; },
  flower: r => { const c = ['#ff7eb6', '#ffd23f', '#ffffff', '#b28dff'][r() * 4 | 0], a = [[cyl(.03, .04, .5, 6), '#4c9a3f', { p: [0, .25, 0] }], [sph(.1, 8, 6), '#ffb300', { p: [0, .55, 0] }]]; for (let i = 0; i < 5; i++) { const t = i * 1.257; a.push([sph(.1, 8, 6), c, { p: [Math.cos(t) * .15, .54, Math.sin(t) * .15], s: [1, .5, 1] }]); } return a; },
  cane: () => { const a = []; for (let i = 0; i < 6; i++) a.push([cyl(.16, .16, .36), i % 2 ? '#fff' : '#ff4f79', { p: [0, .18 + i * .35, 0] }]); a.push([tor(.36, .16, Math.PI), '#ff4f79', { p: [.36, 2.2, 0] }]); return a; },
  lolly: r => [[cyl(.06, .06, 1.5), '#fff', { p: [0, .75, 0] }], [cyl(.62, .62, .2, 24), ['#ff7ac0', '#7ad7ff', '#ffd23f'][r() * 3 | 0], { p: [0, 1.9, 0], r: [Math.PI / 2, 0, 0] }], [tor(.38, .07), '#fff', { p: [0, 1.9, .1] }], [tor(.38, .07), '#fff', { p: [0, 1.9, -.1] }]],
  palm: () => { const a = []; for (let i = 0; i < 6; i++) a.push([cyl(.13, .17, .5, 10), i % 2 ? '#b98652' : '#a5733f', { p: [Math.sin(i * .16) * .7, .2 + i * .43, 0], r: [0, 0, -i * .07] }]); for (let i = 0; i < 7; i++) { const t = i * .9; a.push([sph(.5, 10, 6), '#3fa552', { p: [.6 + Math.cos(t) * .62, 2.72 - .12, Math.sin(t) * .62], r: [0, -t, -.35], s: [1.3, .12, .42], c2: '#8bd84f' }]); } a.push([sph(.15), '#6b4226', { p: [.7, 2.5, .15] }], [sph(.15), '#6b4226', { p: [.5, 2.5, -.12] }]); return a; },
  spike: r => [[cone(.7, 2.2 + r(), 7), '#4a2c3f', { p: [0, 1, 0], r: [r() * .2, r() * 3, 0], c2: '#ff7b3a' }], [cone(.4, 1.3, 6), '#3e2436', { p: [.55, .55, .2], c2: '#e2603a' }]],
  crystal: r => { const c = ['#8be9ff', '#c7a3ff', '#ff9ed8'][r() * 3 | 0]; return [[cone(.3, 1.6, 5), c, { p: [0, .7, 0], c2: '#ffffff' }], [cone(.2, 1, 5), c, { p: [.32, .4, .1], r: [0, 0, -.35], c2: '#fff' }], [cone(.18, .8, 5), c, { p: [-.28, .3, .1], r: [0, 0, .4], c2: '#fff' }]]; },
  cloud: r => { const l = []; for (const [x, y, z, k] of [[0, .1, 0, 1], [.95, -.1, .1, .78], [-1, -.12, .1, .74], [.42, .62, -.05, .66], [-.42, .5, 0, .6], [1.72, -.28, 0, .5], [-1.7, -.3, 0, .46], [.3, -.2, .55, .7], [-.5, -.22, .5, .6]]) l.push([sph(1, 18, 12), '#cfe3f7', { p: [x, y, z], s: [k * 1.08, k * .92, k], c2: '#ffffff' }]); return l; },
  flag: r => [[cyl(.05, .05, 2.6), '#fff', { p: [0, 1.3, 0] }], [box(.9, .55, .06, .03), ['#ff4d5e', '#ffc72c', '#2fa8ff', '#5fd068'][r() * 4 | 0], { p: [.47, 2.25, 0] }], [sph(.1), '#ffd23f', { p: [0, 2.65, 0] }]],
  snowman: () => [[sph(.6), '#e8f4ff', { p: [0, .5, 0], c2: '#fff' }], [sph(.42), '#e8f4ff', { p: [0, 1.25, 0], c2: '#fff' }], [cone(.08, .4, 8), '#ff8a2b', { p: [0, 1.25, .55], r: [Math.PI / 2, 0, 0] }], [sph(.05), '#222', { p: [.15, 1.38, .37] }], [sph(.05), '#222', { p: [-.15, 1.38, .37] }], [cyl(.3, .3, .32), '#3d3a5c', { p: [0, 1.75, 0] }], [cyl(.45, .45, .06), '#3d3a5c', { p: [0, 1.6, 0] }]],
  lamp: () => [[cyl(.06, .1, 2.2), '#4a4670', { p: [0, 1.1, 0] }], [sph(.32), '#fff2a8', { p: [0, 2.4, 0] }]],
  tent: r => { const c = ['#ff5a5f', '#2fa8ff', '#ffb300'][r() * 3 | 0]; return [[cyl(1.1, 1.2, 1.3, 12), '#fff4e0', { p: [0, .65, 0] }], [cone(1.6, 1.3, 12), c, { p: [0, 1.9, 0] }], [sph(.14), '#ffd23f', { p: [0, 2.6, 0] }], [box(.7, .9, .1), '#6b3f5b', { p: [0, .45, 1.13] }]]; },
};
// cell을 주면 땅을 네모로 나누어 묶는다. 화면 밖 묶음은 그리지 않게 된다
export function scatter(kinds, n, place, seed = 7, cell = 0) { const r = rnd(seed), parts = []; for (let i = 0; i < n; i++) { const q = place(r, i); if (!q) continue; const [x, y, z, s = 1] = q, k = kinds[r() * kinds.length | 0], ry = r() * 6.28, m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(s, s, s)); const g = merge(DECO[k](r)); g.applyMatrix4(m); g.userData.c = cell ? Math.floor(x / cell) + '_' + Math.floor(z / cell) : ''; parts.push(g); } const G = {}; parts.forEach(g => (G[g.userData.c] ||= []).push(g)); const cl = kinds.length && kinds.every(k => k == 'cloud'), l = Object.values(G).map(p => mesh(joinRaw(p), cl ? matCloud : mat, !cl)); if (l.length == 1) return l[0]; const out = new T.Group(); l.forEach(m => out.add(m)); return out; }
export function joinRaw(gs) { let nv = 0, ni = 0; gs.forEach(g => { nv += g.attributes.position.count; ni += g.index.count; }); const G = new T.BufferGeometry(), I = new Uint32Array(ni); for (const k of ['position', 'normal', 'color']) { const a = new Float32Array(nv * 3); let o = 0; gs.forEach(g => { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }); G.setAttribute(k, new T.BufferAttribute(a, 3)); } let o = 0, q = 0; gs.forEach(g => { const a = g.index.array; for (let i = 0; i < a.length; i++) I[q + i] = a[i] + o; q += a.length; o += g.attributes.position.count; }); G.setIndex(new T.BufferAttribute(I, 1)); G.computeBoundingSphere(); return G; }

// 떠 있는 섬: 윗면 높이 0. 가장자리에는 풀(얼음, 모래)이 들쭉날쭉 늘어진다
function skirt(r, rr, dep, n = Math.max(36, Math.round(r * 15))) { const P = [], N = [], I = [], q = rnd(n * 7 + 3); let v = .5; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, x = Math.sin(a), z = Math.cos(a); v = i % 2 ? .75 + q() * .5 : .12 + q() * .22; if (i == n) v = .2; for (const [R, y] of [[r + .13, -rr * .8], [r + .15, -rr - dep * .45 * v], [r + .02, -rr - dep * v]]) { P.push(x * R, y, z * R); N.push(x, .25, z); } if (i < n) { const o = i * 3; for (const k of [0, 1]) I.push(o + k, o + k + 1, o + k + 3, o + k + 1, o + k + 4, o + k + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }
export function island(r, { top = '#8ed35b', top2 = '#b7e86b', side = '#b97a4d', deep = '#7c4a3a', h = 3, rim: rr = .25, n = 40, k = 'grass', dot } = {}) {
  const l = [[lathe([[0, -h * 1.7], [r * .22, -h * 1.5], [r * .3, -h * 1.22], [r * .56, -h * .98], [r * .62, -h * .74], [r * .86, -h * .42], [r * .9, -h * .3], [r * .98, -.42]]), deep, { c2: side }], [lathe([[r * .98, -.44], [r + .12, -.38], [r + .14, -rr], [r + .02, -.05], [r - .15, 0], [0, 0]]), top, {}], [cyl(r * .82, r * .82, .012, n), top2, { p: [0, .004, 0] }]]; if (r > 1.2) l.push([skirt(r, rr, Math.min(.75, h * .3)), top, {}]); return mesh(l, ground(k, dot ? { dot } : {}));
}
// ── 알갱이 효과
export class Puffs {
  constructor(scene, n = 260) { this.m = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), rim(new T.MeshLambertMaterial({}), .2), n); this.m.frustumCulled = false; this.m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); this.p = []; for (let i = 0; i < n; i++) { this.p.push({ l: 0 }); this.m.setMatrixAt(i, M4.makeScale(0, 0, 0)); } this.i = 0; scene.add(this.m); }
  add(x, y, z, o = {}) { const { n = 10, c = ['#fff'], v = 3, up = 2.5, s = .16, l = .7, g = 9, sp = .2 } = o; for (let k = 0; k < n; k++) { const j = this.i = (this.i + 1) % this.p.length, a = Math.random() * 6.283, q = Math.random() * v; Object.assign(this.p[j], { x: x + (Math.random() - .5) * sp, y: y + (Math.random() - .5) * sp, z: z + (Math.random() - .5) * sp, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: up * (.4 + Math.random() * .9), l: l * (.6 + Math.random() * .6), L: l, s: s * (.6 + Math.random() * .8), g }); this.m.setColorAt(j, C(c[Math.random() * c.length | 0])); } this.m.instanceColor.needsUpdate = true; }
  tick(dt) { let any = 0; this.p.forEach((p, i) => { if (p.l <= 0) return; any = 1; p.l -= dt; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const s = p.l > 0 ? p.s * Math.min(1, p.l / p.L * 2) : 0; M4.makeScale(s, s, s); M4.setPosition(p.x, p.y, p.z); this.m.setMatrixAt(i, M4); }); if (any) this.m.instanceMatrix.needsUpdate = true; this.m.visible = !!any; }
}
// 글씨 그림
export function textSprite(t, { c = '#fff', bg = null, size = 44, h = .42, stroke = '#2b1d2e', depth = false } = {}) {
  const k = document.createElement('canvas'), x = k.getContext('2d'), f = `${size}px Jua, sans-serif`; x.font = f; const w = Math.ceil(x.measureText(t).width) + 28; k.width = w; k.height = size + 20;
  x.font = f; x.textBaseline = 'middle'; x.textAlign = 'center'; x.lineJoin = 'round'; if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(2, 2, w - 4, k.height - 4, 22); x.fill(); } else { x.lineWidth = 9; x.strokeStyle = stroke; x.strokeText(t, w / 2, k.height / 2 + 2); } x.fillStyle = c; x.fillText(t, w / 2, k.height / 2 + 2);
  const tx = new T.CanvasTexture(k); tx.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: depth, depthWrite: false, fog: false })); s.scale.set(h * w / k.height, h, 1); s.renderOrder = 20; return s;
}
export function dispose(root) { root.traverse(o => { if (o.isSprite) { o.material.map?.dispose(); o.material.dispose(); } else if (o.isMesh && o.userData.own) o.geometry.dispose(); if (o.skeleton) o.skeleton.dispose(); if (o.isLight && o.shadow?.map) o.shadow.dispose?.(); }); }

// 굵기가 변하는 부드러운 관: 문어 다리, 밧줄, 대나무
export function tube(pts, rf, n = 28, m = 10) { const cv = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), F = cv.computeFrenetFrames(n), P = [], N = [], I = [], v = new T.Vector3(), u = new T.Vector3(); for (let i = 0; i <= n; i++) { const t = i / n, c = cv.getPointAt(t), r = rf(t); for (let j = 0; j < m; j++) { const a = j / m * 6.2832; u.copy(F.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); v.copy(c).addScaledVector(u, r); P.push(v.x, v.y, v.z); N.push(u.x, u.y, u.z); if (i < n) { const o = i * m, k = (j + 1) % m; I.push(o + j, o + k, o + j + m, o + k, o + k + m, o + j + m); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }
