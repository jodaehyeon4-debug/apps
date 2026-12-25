// 동물 친구 16종과 모자 11가지. 뼈마디로 움직인다.
import { T, merge, matChar, charMat, sph as sph0, cyl as cyl0, cone as cone0, box, tor, lathe, starGeo, textSprite } from './gfx.js';
// 여럿이 나올 때는 면 수를 줄인 모형을 쓴다
let Q = 1; export const crowd = n => { Q = n > 9 ? .5 : n > 5 ? .66 : 1; }; const q0 = (v, m) => Math.max(m, Math.round(v * Q));
const sph = (r, a = 16, b = 12) => sph0(r, q0(a, 7), q0(b, 5)), cyl = (a, b, h, n = 18) => cyl0(a, b, h, q0(n, 8)), cone = (r, h, n = 16) => cone0(r, h, n < 8 ? n : q0(n, 7));
export const ANIMALS = [
  { id: 'cat', n: '고양이', c: '#ff9d3c', l: '#ffe9c9', e: 'cat', d: 'stripe' }, { id: 'dog', n: '강아지', c: '#e9c39a', l: '#fff4e2', e: 'dog', ec: '#8a5a3b', sn: 1 },
  { id: 'rabbit', n: '토끼', c: '#fff3f5', l: '#ffffff', e: 'rabbit' }, { id: 'bear', n: '곰', c: '#9a6440', l: '#e6bd8d', e: 'round', sn: 1 },
  { id: 'penguin', n: '펭귄', c: '#31477f', l: '#ffffff', e: 'none', d: 'mask', bk: '#ffa726' }, { id: 'frog', n: '개구리', c: '#62c24a', l: '#e4f7a8', e: 'frog' },
  { id: 'fox', n: '여우', c: '#f2652b', l: '#ffffff', e: 'fox', d: 'mask2' }, { id: 'pig', n: '돼지', c: '#ff9fb6', l: '#ffd3dc', e: 'pig', d: 'pig' },
  { id: 'chick', n: '병아리', c: '#ffd93b', l: '#fff2a6', e: 'tuft', bk: '#ff8f1f' }, { id: 'panda', n: '판다', c: '#fbfbff', l: '#ffffff', e: 'round', ec: '#33303f', lc: '#33303f', d: 'panda', sn: 1 },
  { id: 'tiger', n: '호랑이', c: '#ffb52e', l: '#fff6dd', e: 'round', d: 'stripe', sn: 1 }, { id: 'elephant', n: '코끼리', c: '#93a7c4', l: '#c9d6ea', e: 'elephant', d: 'trunk' },
  { id: 'dino', n: '공룡', c: '#3fc1a5', l: '#f6f0b2', e: 'dino' }, { id: 'mouse', n: '생쥐', c: '#a9a5b8', l: '#e9e6f2', e: 'mouse' },
  { id: 'lion', n: '사자', c: '#f5c04a', l: '#fff0c4', e: 'mane', sn: 1 }, { id: 'unicorn', n: '유니콘', c: '#f6efff', l: '#ffffff', e: 'unicorn' },
];
export const HATS = [['없음'], ['야구 모자'], ['왕 리본'], ['꽃'], ['안전모'], ['마법사 모자'], ['요리사 모자'], ['산타 모자'], ['선글라스'], ['갓'], ['프로펠러']].map(x => x[0]);
export const COLORS = ['#ff4d5e', '#2f8bff', '#ffc21f', '#35c25b', '#a45cff', '#ff8a1e', '#19c3d6', '#ff6fb5', '#8a5a3b', '#9bd11f', '#3b4fb8', '#e9e9f2', '#ff9c8a', '#4a4a5e'];
// 뼈: 0 밑 1 몸 2 머리 3 왼팔 4 오른팔 5 왼발 6 오른발 7 뜬눈 8 웃는눈 9 X눈 10 꼬리
const B = [[-1, 0, 0, 0], [0, 0, .3, 0], [1, 0, .42, 0], [1, .33, .32, 0], [1, -.33, .32, 0], [0, .16, .12, 0], [0, -.16, .12, 0], [2, 0, .3, .4], [2, 0, .3, .4], [2, 0, .3, .4], [1, 0, .08, -.28]];
const PI = Math.PI;
const dome = (r, l = .5) => new T.SphereGeometry(r, q0(24, 12), q0(12, 6), 0, PI * 2, 0, PI * l), hoop = (r, t, a = PI * 2) => new T.TorusGeometry(r, t, 8, q0(26, 12), a);
function hat(i, H) {
  const y = 1.3; switch (i) {
    case 1: return [[dome(.43), '#2f6bff', { p: [0, y - .17, -.01], s: [1, .86, 1.02], c2: '#5a8cff', ...H }], [hoop(.425, .022), '#1d4bd1', { p: [0, y - .17, -.01], r: [PI / 2, 0, 0], s: [1, 1.02, 1], ...H }], [sph(.3, 22, 10), '#1d4bd1', { p: [0, y - .165, .38], s: [1, .1, .85], r: [.12, 0, 0], ...H }], [sph(.045), '#fff', { p: [0, y + .2, 0], ...H }], [cyl(.1, .1, .02, 20), '#fff', { p: [0, y + .02, .385], r: [1.15, 0, 0], ...H }]];
    case 2: return [[sph(.18, 18, 12), '#ff3d6e', { p: [.19, y + .08, .1], s: [1.15, .85, .55], r: [0, 0, .25], c2: '#ff7a9c', ...H }], [sph(.18, 18, 12), '#ff3d6e', { p: [-.19, y + .08, .1], s: [1.15, .85, .55], r: [0, 0, -.25], c2: '#ff7a9c', ...H }], [sph(.085), '#ffd1dd', { p: [0, y + .07, .14], ...H }]];
    case 3: { const a = [[sph(.075), '#ffb300', { p: [.26, y - .01, .25], s: [1, 1, .7], ...H }]]; for (let k = 0; k < 6; k++) a.push([sph(.08, 14, 10), '#ff86c8', { p: [.26 + Math.cos(k * PI / 3) * .115, y - .01 + Math.sin(k * PI / 3) * .115, .21], s: [1, 1, .6], c2: '#ffb3dc', ...H }]); return a; }
    case 4: return [[dome(.45), '#ffc21f', { p: [0, y - .17, 0], s: [1, .84, 1.05], c2: '#ffd95a', ...H }], [sph(.5, 28, 10), '#ffb300', { p: [0, y - .17, .03], s: [1, .07, 1.08], ...H }], ...[0, 1, -1].map(k => [hoop(.45, .028, PI), '#ffe27a', { p: [k * .13, y - .16, 0], r: [0, PI / 2, 0], s: [1.05, k ? .82 : .88, 1], ...H }]), [cyl(.085, .085, .025, 20), '#35c25b', { p: [0, y - .02, .455], r: [1.25, 0, 0], ...H }]];
    case 5: return [[sph(.56, 28, 10), '#5b3cc4', { p: [0, y - .08, 0], s: [1, .07, 1], ...H }], [cone(.33, .82, 22), '#5b3cc4', { p: [0, y + .32, -.04], r: [-.15, 0, 0], c2: '#9f7bff', ...H }], [hoop(.32, .035), '#ffd93b', { p: [0, y - .02, 0], r: [PI / 2, 0, 0], ...H }], [starGeo(.08, .04, .02), '#ffe45c', { p: [.02, y + .2, .2], r: [-.5, 0, 0], ...H }], [sph(.06), '#ffe45c', { p: [0, y + .73, -.1], ...H }]];
    case 6: return [[cyl(.3, .29, .3, 24), '#fff', { p: [0, y + .02, 0], ...H }], [sph(.23, 18, 12), '#fff', { p: [.17, y + .27, 0], ...H }], [sph(.23, 18, 12), '#fff', { p: [-.17, y + .27, 0], ...H }], [sph(.25, 18, 12), '#fff', { p: [0, y + .31, .08], ...H }], [sph(.23, 18, 12), '#fff', { p: [0, y + .28, -.14], ...H }]];
    case 7: return [[hoop(.35, .085), '#fff', { p: [0, y - .07, 0], r: [PI / 2, 0, 0], ...H }], [tube([[0, y - .06, 0], [0, y + .18, 0], [.1, y + .38, 0], [.3, y + .4, .02]], [.36, .27, .15, .05]), '#e5283f', { ...H }], [sph(.1), '#fff', { p: [.35, y + .38, .02], ...H }]];
    case 8: return [[box(.31, .2, .06, .03), '#20202c', { p: [.18, 1.02, .43], r: [0, .25, 0], c2: '#4a4a66', ...H }], [box(.31, .2, .06, .03), '#20202c', { p: [-.18, 1.02, .43], r: [0, -.25, 0], c2: '#4a4a66', ...H }], [box(.14, .035, .05, .015), '#20202c', { p: [0, 1.07, .47], ...H }]];
    case 9: return [[sph(.66, 30, 10), '#23232b', { p: [0, y - .06, 0], s: [1, .045, 1], ...H }], [cyl(.23, .28, .36, 24), '#2d2d38', { p: [0, y + .13, 0], ...H }], [hoop(.275, .02), '#e5c37a', { p: [0, y - .01, 0], r: [PI / 2, 0, 0], ...H }]];
    case 10: return [[dome(.43), '#ff4d5e', { p: [0, y - .17, 0], s: [1, .84, 1.02], c2: '#ff8a7a', ...H }], [hoop(.425, .025), '#ffd23f', { p: [0, y - .17, 0], r: [PI / 2, 0, 0], ...H }], [cyl(.025, .025, .2), '#555', { p: [0, y + .25, 0], ...H }], [sph(.32, 16, 8), '#ffd93b', { p: [.17, y + .35, 0], s: [.6, .07, .22], ...H }], [sph(.32, 16, 8), '#2fa8ff', { p: [-.17, y + .35, 0], s: [.6, .07, .22], ...H }], [sph(.045), '#fff', { p: [0, y + .36, 0], ...H }]];
  } return [];
}
// 종마다 다른 몸집과 얼굴. w 몸 너비, h 몸 높이, hx·hy 머리 너비와 높이, i 눈동자 색, m 입, br 눈썹 기울기, cl 옷
const LOOK = {
  cat: { w: .95, h: 1, hx: 1.06, hy: .95, i: '#38b36a', m: 'w', br: .2, cl: 'explorer' }, dog: { w: 1, h: 1, hx: 1, hy: 1, i: '#8a5326', m: 'open', br: -.15, cl: 'hoodie' }, rabbit: { w: .9, h: .98, hx: .98, hy: 1, i: '#e0457a', m: 'teeth', br: -.2, cl: 'overall' }, bear: { w: 1.16, h: 1.04, hx: 1.1, hy: .98, i: '#6b4226', m: 'w', br: 0, cl: 'vest' },
  penguin: { w: 1.1, h: 1.06, hx: 1, hy: .97, i: '#2f8bff', m: 'beak', br: .1, cl: 'muffler' }, frog: { w: 1.02, h: .94, hx: 1.14, hy: .84, i: '#ff8a1e', m: 'wide', br: null, cl: 'rain', ey: 1.4 }, fox: { w: .9, h: 1.04, hx: 1.06, hy: .94, i: '#e39a10', m: 'smirk', br: .3, cl: 'ranger' }, pig: { w: 1.12, h: .96, hx: 1.08, hy: .97, i: '#8d5bff', m: 'snout', br: -.2, cl: 'tutu' },
  chick: { w: 1.06, h: .92, hx: 1.02, hy: 1.02, i: '#3b6fe0', m: 'beak', br: -.25, cl: 'egg' }, panda: { w: 1.12, h: 1, hx: 1.1, hy: .98, i: '#4a90c2', m: 'w', br: .1, cl: 'dobok' }, tiger: { w: 1.08, h: 1.06, hx: 1.1, hy: .98, i: '#e8a200', m: 'fang', br: .28, cl: 'hanbok' }, elephant: { w: 1.18, h: 1.04, hx: 1.06, hy: 1, i: '#3aa6c9', m: 'trunk', br: -.1, cl: 'circus' },
  dino: { w: 1.02, h: 1.06, hx: 1.02, hy: .98, i: '#d9336c', m: 'jaw', br: .2, cl: 'space' }, mouse: { w: .86, h: .92, hx: 1, hy: .96, i: '#5a3fb0', m: 'teeth', br: -.2, cl: 'painter' }, lion: { w: 1.08, h: 1.04, hx: 1.02, hy: .98, i: '#b8621b', m: 'open', br: .22, cl: 'king' }, unicorn: { w: .92, h: 1.02, hx: .98, hy: 1, i: '#b04be0', m: 'smile', br: -.15, cl: 'star' },
};
// 몸통 옆모습. 옷도 같은 선에서 떠서 살이 뚫고 나오지 않게 한다
const BODY = [[0, .1], [.2, .12], [.32, .22], [.345, .36], [.3, .52], [.22, .65], [.12, .74], [0, .76]], ARM = [[0, -.23], [.05, -.22], [.074, -.17], [.082, -.05], [.09, .05], [.07, .125], [0, .155]];
const curve = (P, n = 26) => new T.SplineCurve(P.map(q => new T.Vector2(...q))).getPoints(n).map(v => [Math.max(0, v.x), v.y]), BC = curve(BODY), AC = curve(ARM, 18);
const cut = (C, y0, y1, o) => { const a = [], at = y => { for (let i = 1; i < C.length; i++) if (C[i][1] >= y && C[i - 1][1] <= y) { const t = (y - C[i - 1][1]) / (C[i][1] - C[i - 1][1] || 1); return C[i - 1][0] + (C[i][0] - C[i - 1][0]) * t; } return C.at(-1)[0]; }; a.push([Math.max(0, at(y0) - .01), y0]); a.push([at(y0) + o, y0]); C.forEach(q => { if (q[1] > y0 + .008 && q[1] < y1 - .008) a.push([q[0] + o, q[1]]); }); a.push([at(y1) + o, y1], [Math.max(0, at(y1) - .01), y1]); return a; };
const lat = (pts, f = 0, l = PI * 2, n = 24) => new T.LatheGeometry(pts.filter((q, i) => Q == 1 || i % 2 == 0 || i == pts.length - 1).map(q => new T.Vector2(q[0], q[1])), q0(n, 9), f, l);
const half = (r, d) => new T.CylinderGeometry(r, r, d, 16, 1, false, -PI / 2, PI).rotateX(PI / 2), arc = (r, t, a) => new T.TorusGeometry(r, t, 6, 14, a);
const geoC = {}, dark = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString(), HC = 1.03;
// 굵기가 변하는 매끈한 관 (코끼리 코, 꼬리, 산타 모자)
function tube(P, R, n = 18, m = 12) {
  n = q0(n, 8); m = q0(m, 7); const c = new T.CatmullRomCurve3(P.map(q => new T.Vector3(...q))), f = c.computeFrenetFrames(n), v = [], ix = [], rr = t => { const x = t * (R.length - 1), i = Math.min(R.length - 2, x | 0), k = x - i, e = k * k * (3 - 2 * k); return R[i] + (R[i + 1] - R[i]) * e; }, ring = (p, a, b, r) => { for (let j = 0; j <= m; j++) { const t = j / m * PI * 2, x = Math.cos(t) * r, y = Math.sin(t) * r; v.push(p.x + a.x * x + b.x * y, p.y + a.y * x + b.y * y, p.z + a.z * x + b.z * y); } };
  const E = (t, i, d) => { const p = c.getPointAt(t), T0 = f.tangents[i]; for (const a of d) { const g = p.clone().addScaledVector(T0, Math.sin(a) * rr(t)); ring(g, f.normals[i], f.binormals[i], rr(t) * Math.cos(a)); } };
  E(0, 0, [-1.5, -1, -.5]); for (let i = 0; i <= n; i++) E(i / n, i, [0]); E(1, n, [.5, 1, 1.5]);
  const L = v.length / 3 / (m + 1); for (let i = 0; i < L - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
// 머리는 한 덩어리로 빚는다. 볼은 통통하게, 주둥이와 개구리 눈두덩은 겉면을 밀어내서 이음매가 없다. [깊이, 너비, 높이]
const MUZ = { cat: [.055, .36, .2], dog: [.13, .36, .24], rabbit: [.05, .32, .2], bear: [.12, .36, .24], fox: [.15, .3, .22], panda: [.09, .36, .23], tiger: [.1, .4, .23], lion: [.12, .38, .23], mouse: [.1, .32, .22], dino: [.17, .52, .3], unicorn: [.1, .42, .28], frog: [.05, .6, .3] }, MY = -.36;
const dims = K => [.5 * K.hx, .455 * K.hy, .46];
function hd(id, K, x, y, z) {
  const [Rx, Ry, Rz] = dims(K), f = 1 + .055 * Math.exp(-(((y + .3) / .5) ** 2)), M = MUZ[id]; let X = x * Rx * f, Y = y * Ry, Z = z * Rz * (1 + .04 * Math.exp(-(((y + .3) / .5) ** 2)));
  if (M && z > 0) Z += M[0] * Math.exp(-((x / M[1]) ** 2) - ((y - MY) / M[2]) ** 2) * Math.min(1, z * 3);
  if (id == 'frog') for (const s of [1, -1]) { const q = Math.exp(-((x - s * .52) ** 2 + (y - .72) ** 2 + (z - .46) ** 2) / .075); X += s * .03 * q; Y += .25 * q; Z += .09 * q; }
  return [X, HC + Y, Z];
}
const UV = 1.4; // 얼굴 그림 한 장이 덮는 폭(머리 반지름의 배수)
function headGeo(id) {
  const key = 'h' + id + Q; if (geoC[key]) return geoC[key]; const K = LOOK[id], [Rx, Ry] = dims(K), g = new T.SphereGeometry(1, Q == 1 ? 44 : Q > .6 ? 30 : 24, Q == 1 ? 32 : Q > .6 ? 22 : 18), p = g.attributes.position, u = g.attributes.uv, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = hd(id, K, x, y, z); p.setXYZ(i, ...q); let U = q[0] / Rx, V = (q[1] - HC) / Ry; if (z < .02) { const l = Math.hypot(x, y) || 1, m = 1.12 + .2 * Math.min(1, -z * 3); U = x / l * m; V = y / l * m; } u.setXY(i, .5 + U / UV / 2, .5 + V / UV / 2); c.fill(.93 + .07 * Math.max(0, Math.min(1, y * .8 + .7)), i * 3, i * 3 + 3); }
  g.setAttribute('color', new T.BufferAttribute(c, 3)); const n0 = g.attributes.normal; g.computeVertexNormals(); { const n = g.attributes.normal, W = g.parameters.widthSegments, Hh = g.parameters.heightSegments; for (let r = 0; r <= Hh; r++) { const a = r * (W + 1), b = a + W, v = [n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)], l = Math.hypot(...v) || 1; for (const k of [a, b]) n.setXYZ(k, v[0] / l, v[1] / l, v[2] / l); if (r == 0 || r == Hh) for (let k = a; k <= b; k++) n.setXYZ(k, 0, r ? -1 : 1, 0); } }
  return geoC[key] = g;
}
// 얼굴 그림. 좌표는 머리 가운데가 (0,0), 가장자리가 1. f: 0 보통, 1 웃음, 2 어질, 3 깜빡
const INK = '#3a2430';
function paint(a, f, S) {
  const K = LOOK[a.id], id = a.id, k = document.createElement('canvas'); k.width = k.height = S; const x = k.getContext('2d'), u = S / 2 / UV; x.fillStyle = a.c; x.fillRect(0, 0, S, S); x.translate(S / 2, S / 2); x.scale(u, -u); x.lineCap = x.lineJoin = 'round';
  const el = (X, Y, w, h, c, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, w, h, r, 0, 7); x.fill(); }, ln = (c, w, ...P) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(P[0], P[1]); if (P.length == 6) x.quadraticCurveTo(P[2], P[3], P[4], P[5]); else x.lineTo(P[2], P[3]); x.stroke(); }, two = q => { q(1); q(-1); };
  const soft = (X, Y, w, h, c) => { x.save(); x.translate(X, Y); x.scale(w, h); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, c); g.addColorStop(.55, c); g.addColorStop(1, c + '00'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); };
  // 털 무늬
  if (id == 'penguin') { two(s => el(s * .36, .0, .42, .5, '#fff', -s * .12)); el(0, -.4, .66, .42, '#fff'); }
  if (id == 'fox') { two(s => { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, -.16); x.quadraticCurveTo(s * .3, -.24, s * .5, -.02); x.quadraticCurveTo(s * .8, .1, s * 1.05, .0); x.lineTo(s * 1.05, -1.1); x.lineTo(0, -1.1); x.fill(); }); }
  if (id == 'panda') two(s => el(s * .41, -.02, .25, .33, '#3a3644', s * .5));
  if (id == 'dog') el(.42, .06, .33, .42, a.ec, -.15);
  if (id == 'frog') el(0, -.62, .86, .5, '#cdeb8a'); if (id == 'dino') el(0, -.62, .72, .42, '#d9f3c4');
  if (id == 'cat' || id == 'tiger') { const c = id == 'tiger' ? '#4a3140' : '#d9651a', w = id == 'tiger' ? .085 : .075; ln(c, w, 0, .86, 0, .58); two(s => { ln(c, w, s * .2, .84, s * .17, .64); ln(c, w, s * .98, .0, s * .84, -.02); ln(c, w, s * .96, -.2, s * .82, -.19); if (id == 'tiger') ln(c, w, s * .92, .24, s * .82, .2); }); }
  if (id == 'dino') two(s => { el(s * .74, .42, .075, .075, '#2a9c86'); el(s * .58, .6, .055, .055, '#2a9c86'); el(s * .86, .24, .05, .05, '#2a9c86'); });
  const mz = { cat: [.3, .2], dog: [.36, .25], bear: [.36, .25], panda: [.0, 0], tiger: [.38, .25], lion: [.38, .25], mouse: [.34, .24], rabbit: [.3, .2] }[id]; if (mz && mz[0]) { el(0, MY - .03, mz[0], mz[1], a.l == '#ffffff' && id != 'cat' ? '#fff' : a.l); }
  if (id == 'unicorn') el(0, MY - .1, .46, .3, '#ffe6f3'); if (id == 'chick') el(0, -.35, .7, .45, '#ffe873'); if (id == 'elephant') two(s => el(s * .2, -.72, .3, .16, '#a9bbd6'));
  // 볼
  two(s => soft(s * .7, -.29, .19, .135, '#ff7f96'));
  // 눈
  const fr = id == 'frog', ex = fr ? .53 : id == 'elephant' ? .44 : .4, ey = fr ? 1.0 : .02, W = fr ? .15 : .15, H = fr ? .2 : .225;
  two(s => {
    x.save(); x.translate(s * ex, ey); const lt = id == 'panda';
    if (fr && f != 1) el(0, 0, .235, .27, '#fff');
    if (f == 0) {
      el(0, 0, W, H, INK); x.save(); x.beginPath(); x.ellipse(0, 0, W * .86, H * .88, 0, 0, 7); x.clip(); const g = x.createLinearGradient(0, H, 0, -H); g.addColorStop(.3, INK); g.addColorStop(.72, K.i); g.addColorStop(1, '#fff'); x.fillStyle = g; x.fillRect(-W, -H, W * 2, H * 2); el(0, .02, W * .46, H * .5, INK); x.restore();
      el(.045, .095, .058, .072, '#fff', -.2); el(-.055, -.1, .028, .032, '#ffffffdd'); if (lt) { x.strokeStyle = '#ffffff55'; x.lineWidth = .02; x.beginPath(); x.ellipse(0, 0, W, H, 0, 0, 7); x.stroke(); }
      if (['cat', 'rabbit', 'pig', 'unicorn', 'fox', 'mouse', 'chick'].includes(id)) { ln(INK, .035, s * W * .8, H * .55, s * W * 1.1, H * .72, s * W * 1.45, H * .72); }
    } else { const c = lt ? '#fff' : INK, w = .055; if (f == 1) ln(c, w, -.14, -.06, 0, .2, .14, -.06); if (f == 3) ln(c, w, -.14, .02, 0, -.13, .14, .02); if (f == 2) { ln(c, w, s * -.12, .13, s * .11, 0); ln(c, w, s * .11, 0, s * -.12, -.13); } }
    x.restore();
    if (K.br != null) { const c = lt ? '#8a8796' : dark(id == 'penguin' ? '#fff' : a.c, id == 'penguin' ? .55 : .5), b = f == 2 ? -.35 : K.br * .45, by = .41 + (f == 1 ? .05 : 0), o = id == 'penguin' ? .0 : 0; ln(c, .042, s * (ex - .1), by - b * .1 + o, s * ex, by + .035 + o, s * (ex + .09), by + b * .1 + o); }
  });
  // 입
  const m = K.m, L = .034, y = m == 'open' || m == 'w' || m == 'fang' || m == 'smirk' || m == 'teeth' ? MY - .05 : MY; const cup = (Y, w, h, th) => { x.save(); x.beginPath(); x.moveTo(-w, Y); x.quadraticCurveTo(0, Y - .05, w, Y); x.bezierCurveTo(w * .95, Y - h * 1.35, -w * .95, Y - h * 1.35, -w, Y); x.closePath(); x.fillStyle = '#8c2a44'; x.fill(); x.clip(); el(0, Y - h * 1.02, w * .62, h * .48, '#ff8a9c'); if (th) two(s => { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(s * w * .72, Y + .01); x.lineTo(s * w * .4, Y - .02); x.lineTo(s * w * .54, Y - .1); x.fill(); }); x.restore(); };
  const ww = (w = .13, h = .1) => two(s => ln(INK, L, 0, y + .02, s * w * .5, y - h, s * w * 1.12, y - .005)), stem = () => ln(INK, L, 0, y + .1, 0, y + .02);
  if (f == 2 && !['beak', 'trunk'].includes(m)) { const Y = m == 'snout' ? -.68 : m == 'wide' ? -.42 : y - .04; x.strokeStyle = INK; x.lineWidth = L * 1.1; x.beginPath(); x.moveTo(-.16, Y); x.quadraticCurveTo(-.1, Y + .08, -.04, Y); x.quadraticCurveTo(.02, Y - .08, .07, Y); x.quadraticCurveTo(.12, Y + .07, .16, Y); x.stroke(); }
  else if (['w', 'fang', 'smirk', 'teeth', 'open'].includes(m)) { const op = m == 'open' || f == 1; if (op) cup(y - .035, .115, .13, 0); if (m == 'teeth' && !op) { x.fillStyle = '#fff'; x.strokeStyle = '#d9c9d2'; x.lineWidth = .012; x.beginPath(); x.roundRect(-.055, y - .12, .11, .1, .025); x.fill(); x.stroke(); ln('#d9c9d2', .012, 0, y - .04, 0, y - .115); } if (m == 'fang' && !op) two(s => { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(s * .1, y - .03); x.lineTo(s * .165, y - .03); x.lineTo(s * .13, y - .11); x.fill(); }); stem(); ww(); }
  else if (m == 'wide') { if (f == 1) cup(-.3, .34, .28, 0); ln(INK, L * 1.1, -.46, -.2, 0, -.56, .46, -.2); two(s => el(s * .07, -.02, .022, .03, '#3d7a2c')); }
  else if (m == 'jaw') { cup(-.42, .27, .2, 1); ln(INK, L, -.3, -.39, 0, -.5, .3, -.39); two(s => el(s * .12, -.17, .03, .024, '#227a69')); }
  else if (m == 'smile') { cup(-.42, .12, .13, 0); two(s => el(s * .13, -.27, .02, .026, '#e58ab5')); }
  else if (m == 'snout') { cup(-.67, .13, .11, 0); }
  const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const matC = {}, faceMat = (ai, f) => { const S = Q == 1 ? 640 : 384, key = ai + '_' + f + '_' + S; return matC[key] ||= charMat({ map: paint(ANIMALS[ai], f, S) }); };
function charGeo(ai, hi) {
  const key = ai + '_' + hi + '_' + Q; if (geoC[key]) return geoC[key];
  const a = ANIMALS[ai], K = LOOK[a.id], c = a.c, L = a.l, lc = a.lc || c, ec = a.ec || c, H = { b: 2 }, D = INK, P = [], W = K.w, [Rx, Ry, Rz] = dims(K);
  const add = (g, k, m) => P.push([g, k, m]), E = (g, k, m) => add(g, k, { ...m, ...H }), T1 = (g, k, m) => add(g, k, { ...m, b: 1 });
  // 머리 겉면의 자리(반지름 배수 좌표). 코와 부리를 여기에 붙인다
  const F = (u, v, o = 0) => { const q = hd(a.id, K, u, v, Math.sqrt(Math.max(.02, 1 - u * u - v * v))); q[2] += o; return q; };
  T1(lat(BC), dark(c, .92), { s: [W, K.h, .9 * (W + 1) / 2], c2: c }); if (['bear', 'penguin', 'lion', 'chick'].includes(a.id)) T1(sph(.26, 22, 16), L, { p: [0, .36, .125 * W], s: [.9 * W, .95, .82 * W] });
  const hc = a.id == 'panda' ? lc : a.bk ? c : L == '#ffffff' && a.id != 'cat' ? L : c;
  for (const s of [1, -1]) {
    const A = s > 0 ? 3 : 4, G = s > 0 ? 5 : 6, X = s * (.3 * W + .055);
    add(lat(AC, 0, PI * 2, 16), lc, { p: [X, .5, .02], r: [0, 0, s * .42], b: A }); add(sph(.098, 16, 12), hc, { p: [X + s * .1, .275, .035], s: [.95, 1.02, 1], b: A }); add(sph(.043, 10, 8), hc, { p: [X + s * .045, .31, .105], s: [1, 1.25, 1], r: [.3, 0, s * .5], b: A });
    add(sph(.16, 18, 12), a.bk || lc, { p: [s * .17 * Math.sqrt(W), .1, .06], s: [.98, .66, 1.32], b: G });
  }
  // 코와 부리
  const nose = (k, r, v = -.2) => E(sph(r, 16, 12), k, { p: F(0, v, r * .12), s: [1.35, .9, .7], c2: k == D ? '#6a5060' : '#ffc0cc' });
  if (['dog', 'bear', 'tiger', 'lion', 'panda'].includes(a.id)) nose(D, .055, -.22); if (a.id == 'fox') nose(D, .05, -.22); if (a.id == 'cat') nose('#ff7f9e', .035); if (a.id == 'rabbit') nose('#ff8fae', .034); if (a.id == 'mouse') nose('#ff7f9e', .046, -.24);
  if (K.m == 'beak') { const q = F(0, -.22); E(sph(.115, 20, 14), a.bk, { p: [0, q[1], q[2] + .02], s: [1.2, .55, 1.05], r: [.12, 0, 0], c2: '#ffc24f' }); E(sph(.09, 16, 10), dark(a.bk, .85), { p: [0, q[1] - .05, q[2] - .005], s: [1.05, .5, .9] }); }
  if (K.m == 'snout') { const q = F(0, -.27); E(lat([[0, .06], [.09, .058], [.125, .045], [.14, .015], [.14, -.05]].reverse(), 0, PI * 2, 22), '#ff86a3', { p: [0, q[1], q[2] + .015], r: [PI / 2, 0, 0], s: [1.2, 1, .88] }); for (const s of [1, -1]) E(sph(.027, 10, 8), '#b84a68', { p: [s * .055, q[1], q[2] + .07], s: [.8, 1.25, .35] }); }
  if (K.m == 'trunk') { const q = F(0, -.2); E(tube([[0, q[1] + .06, q[2] - .1], [0, q[1] - .02, q[2] + .07], [0, q[1] - .15, q[2] + .13], [0, q[1] - .24, q[2] + .22], [0, q[1] - .2, q[2] + .34]], [.15, .13, .1, .085, .08], 22, 14), c, {}); for (const s of [1, -1]) E(tube([[s * .17, q[1] - .12, q[2] - .08], [s * .19, q[1] - .2, q[2] + .03], [s * .185, q[1] - .19, q[2] + .13]], [.045, .036, .014], 10, 8), '#fffbe8', {}); }
  if (['cat', 'dog', 'rabbit', 'tiger'].includes(a.id)) for (const x of [-.06, 0, .06]) E(sph(.05, 10, 8), c, { p: [x, HC + Ry - .015 + (x ? 0 : .02), .06], s: [.8, 1.4, .8], r: [.4, 0, -x * 8] });
  // 귀
  const top = HC + Ry; for (const s of [1, -1]) switch (a.e) {
    case 'cat': case 'fox': { const q = a.e == 'fox' ? 1.25 : 1, r = [-.08, 0, -s * .3], g = lat(curve([[0, -.2], [.12, -.2], [.165, -.15], [.125, -.02], [.07, .1], [.032, .19], [0, .215]], 16).map(v => [v[0], v[1] * q]), 0, PI * 2, 20); E(g, c, { p: [s * .3, top + .0, -.02], r, s: [1.12, 1, .55], c2: a.e == 'fox' ? '#5a3338' : c }); E(g, a.e == 'fox' ? '#ffe2cc' : '#ffb3c0', { p: [s * .295, top - .015, .055], r, s: [.68, .72, .3] }); break; }
    case 'dog': E(sph(.18, 18, 14), ec, { p: [s * (Rx + .02), HC + .06, -.02], s: [.42, 1.5, .85], r: [0, 0, s * .2] }); break;
    case 'rabbit': E(sph(.13, 18, 18), c, { p: [s * .17, top + .27, -.04], s: [.85, 2.8, .5], r: [-.1, 0, -s * .14] }); E(sph(.085, 14, 14), '#ffb3c6', { p: [s * .172, top + .27, .022], s: [.72, 2.9, .3], r: [-.1, 0, -s * .14] }); break;
    case 'round': E(sph(.165, 18, 14), ec, { p: [s * .36, top - .06, -.03], s: [1, 1, .55] }); if (!a.ec) E(sph(.1, 14, 10), L, { p: [s * .355, top - .065, .045], s: [1, 1, .4] }); break;
    case 'pig': E(lat([[0, .15], [.03, .14], [.1, .02], [.15, -.1], [0, -.12]].reverse(), 0, PI * 2, 16), '#ff86a3', { p: [s * .3, top - .01, .08], r: [.85, 0, -s * .5], s: [1.1, 1, .5] }); break;
    case 'elephant': E(sph(.36, 22, 16), c, { p: [s * .64, HC + .06, -.09], s: [.95, 1.14, .2], r: [0, s * -.35, 0] }); E(sph(.27, 20, 14), '#f3b9c8', { p: [s * .645, HC + .05, -.035], s: [.93, 1.12, .15], r: [0, s * -.35, 0] }); break;
    case 'mouse': E(sph(.26, 22, 16), c, { p: [s * .4, top - .0, -.06], s: [1, 1, .3] }); E(sph(.19, 20, 14), '#ffb8cb', { p: [s * .4, top - .0, -.005], s: [1, 1, .25] }); break;
    case 'unicorn': E(lat([[0, .15], [.03, .13], [.08, 0], [.1, -.12], [0, -.13]].reverse(), 0, PI * 2, 14), c, { p: [s * .29, top + .02, 0], r: [0, 0, -s * .28], s: [1, 1, .6], c2: '#ffc4e4' }); break;
  }
  if (a.e == 'tuft') for (const x of [-.08, 0, .08]) E(sph(.07, 14, 10), '#ff9f1c', { p: [x, top + (x ? .03 : .08), 0], s: [.65, 1.7, .65], r: [0, 0, -x * 5] });
  if (a.e == 'mane') { for (let i = 0; i < 13; i++) { const t = i * PI * 2 / 13 + PI / 2; E(sph(.19, 14, 10), i % 2 ? '#b5602a' : '#c9732f', { p: [Math.cos(t) * .5, HC - .01 + Math.sin(t) * .465, -.1], r: [0, 0, t], s: [1.05, .95, .8] }); } E(sph(.5, 18, 12), '#b5602a', { p: [0, HC, -.17], s: [1, .95, .75] }); for (const s of [1, -1]) { E(sph(.125, 16, 12), c, { p: [s * .37, top - .02, .08], s: [1, 1, .6] }); E(sph(.075, 12, 8), L, { p: [s * .367, top - .025, .135], s: [1, 1, .4] }); } }
  if (a.e == 'dino') { for (const [y, z, r] of [[top + .04, -.02, .13], [top - .07, -.28, .13], [HC + .1, -.47, .12]]) E(cone(r, .25, 12), '#ff8a4c', { p: [0, y, z], r: [-Math.atan2(-z, y - HC), 0, 0], s: [.55, 1, 1], c2: '#ffd27a' }); add(tube([[0, .3, -.2], [0, .22, -.42], [0, .2, -.6], [0, .27, -.76]], [.2, .15, .09, .03]), c, { b: 10 }); }
  if (a.e == 'unicorn') { E(cone(.07, .42, 16), '#ffd34d', { p: [0, top + .18, .17], r: [.25, 0, 0], c2: '#fff7cf' }); ['#ff8fc7', '#ffcf5a', '#7fd8ff', '#b48dff'].forEach((k, i) => { E(sph(.18, 18, 12), k, { p: [0, top - .02 - i * .18, -.3 - Math.sin(i * .9) * .15], s: [.8, 1.05, 1] }); }); E(sph(.13, 16, 10), '#ff8fc7', { p: [.12, top - .06, .27], s: [1.3, .65, .7], r: [0, 0, -.5] }); E(sph(.1, 14, 10), '#7fd8ff', { p: [-.06, top - .04, .29], s: [1.1, .75, .6] }); }
  // 옷
  const bs = { s: [W, K.h, .9 * (W + 1) / 2] }, sh = (k, y0 = .14, y1 = .72, m = {}, o = .016) => T1(lat(cut(BC, y0, y1, o)), k, { ...bs, ...m }), vest = (k, g, k2, y0 = .2) => T1(lat(cut(BC, y0, .7, .034), g, PI * 2 - g * 2), k, { ...bs, c2: k2 }), sl = (k, n = 1) => { n = 1.2 + (n - 1) * .8; for (const s of [1, -1]) add(lat(cut(AC, .02 - .1 * n, .15, .02), 0, PI * 2, 14), k, { p: [s * (.3 * W + .055), .5, .02], r: [0, 0, s * .42], b: s > 0 ? 3 : 4 }), add(hoop(.09, .024), dark(k, .93), { p: [s * (.3 * W + .055 - Math.sin(.42) * (.02 - .1 * n)), .5 + Math.cos(.42) * (.02 - .1 * n), .02], r: [PI / 2, s * .42, 0], b: s > 0 ? 3 : 4 }); }, shoe = (k, so = '#fff') => { for (const s of [1, -1]) { const x = s * .17 * Math.sqrt(W), b = s > 0 ? 5 : 6; add(sph(.17, 16, 10), k, { p: [x, .115, .065], s: [1, .72, 1.34], b }); add(cyl(.165, .17, .05, 18), so, { p: [x, .035, .065], s: [1, 1, 1.35], b }); } }, neck = (k, t = .07) => T1(tor(.22, t), k, { p: [0, .68, .0], r: [PI / 2 + .1, 0, 0], s: [1.05, .98, 1] }), belt = (k, bk = '#ffd23f') => { sh(k, .3, .37, {}, .034); T1(box(.11, .095, .04, .02), bk, { p: [0, .335, .34 * (W + 1) / 2] }); }, bt = (y, k = '#ffd23f') => T1(sph(.028, 8, 6), k, { p: [0, y, .33 * (W + 1) / 2 * Math.sqrt(Math.max(.1, 1 - ((y - .4) / .36) ** 2)) + .012], s: [1, 1, .6] }), cape = (k, k2) => T1(lat([[.36, .3], [.44, .12], [.47, .12], [.42, .3], [.34, .52], [.24, .7], [.2, .71], [.3, .52], [.36, .3]], 1.5, PI * 2 - 3), k, { p: [0, 0, -.03], s: [1.02 * W, 1, .95], c2: k2 || k });
  const zf = .335 * (W + 1) / 2; switch (K.cl) {
    case 'explorer': sh('#e9d8a6', .3); sh('#8a6a48', .13, .32); sl('#e9d8a6'); belt('#7a4a2b'); neck('#e63946', .075); T1(cone(.13, .26, 8), '#e63946', { p: [.12, .57, zf - .02], r: [.25, 0, 2.8], s: [1, 1, .4] }); T1(box(.42, .4, .2, .08), '#9a6338', { p: [0, .47, -.4] }); T1(box(.3, .16, .08, .04), '#c98a52', { p: [0, .4, -.52] }); T1(cyl(.08, .08, .5, 12), '#4f8f5a', { p: [0, .72, -.4], r: [0, 0, PI / 2] }); shoe('#7a4a2b', '#f3dfb8'); break;
    case 'hoodie': sh('#3f8efc', .22); sh('#ffffff', .13, .23); sl('#3f8efc', 1.25); neck('#2f6fd6', .09); T1(box(.3, .14, .05, .04), '#2f6fd6', { p: [0, .33, zf + .005] }); for (const s of [1, -1]) T1(cyl(.012, .012, .14, 6), '#fff', { p: [s * .06, .57, zf - .02], r: [-.3, 0, 0] }); shoe('#ff5a5f'); break;
    case 'overall': sh('#fff', .4); sl('#ffd1dd'); sh('#5b8def', .12, .46, {}, .026); T1(box(.3, .22, .05, .04), '#5b8def', { p: [0, .5, zf - .02], r: [-.18, 0, 0] }); for (const s of [1, -1]) { T1(box(.055, .26, .035, .015), '#4a78d6', { p: [s * .14, .61, .21], r: [-.75, 0, 0] }); T1(sph(.027, 8, 6), '#ffd23f', { p: [s * .115, .56, zf + .0] }); } T1(cone(.045, .16, 8), '#ff8a2b', { p: [.03, .55, zf + .045], r: [PI - .1, 0, .2] }); for (const x of [-.02, .02]) T1(sph(.03, 6, 5), '#59b84c', { p: [.05 + x, .65, zf + .035], s: [.5, 1.4, .5], r: [0, 0, -x * 9] }); shoe('#ff8fb4'); break;
    case 'vest': vest('#2f9e6e', .55, '#4cc08a'); T1(sph(.075, 10, 8), '#ff5a5f', { p: [.075, .655, zf - .035], s: [1.1, .8, .5] }); T1(sph(.075, 10, 8), '#ff5a5f', { p: [-.075, .655, zf - .035], s: [1.1, .8, .5] }); T1(sph(.04, 8, 6), '#c9303f', { p: [0, .655, zf - .01] }); bt(.42); bt(.32); break;
    case 'muffler': neck('#ff5a7a', .095); T1(box(.13, .34, .06, .03), '#ff5a7a', { p: [.15, .5, zf - .01], r: [-.12, 0, .12] }); for (const y of [.42, .54]) T1(box(.135, .045, .065, .02), '#fff', { p: [.155 - (y - .48) * .15, y, zf - .003 - (y - .48) * .15], r: [-.12, 0, .12] }); break;
    case 'rain': sh('#ffd43b', .15, .72, { c2: '#ffe680' }, .03); sl('#ffd43b', 1.3); neck('#ffdf5e', .085); T1(box(.03, .34, .03, .01), '#e0a800', { p: [0, .44, zf + .012] }); bt(.52, '#fff'); bt(.42, '#fff'); bt(.32, '#fff'); shoe('#ff5a5f', '#b8323c'); break;
    case 'ranger': sh('#3a7d5c', .3); sh('#c9a26a', .13, .31); sl('#2f6a4d'); belt('#5b3a26'); cape('#1f6f78', '#2fa7a0'); neck('#1f6f78', .08); T1(starGeo(.06, .03, .02), '#ffd23f', { p: [0, .655, zf - .02] }); shoe('#5b3a26', '#c9a26a'); break;
    case 'tutu': sh('#ff6fa8', .27); for (let i = 0; i < 12; i++) { const t = i * PI / 6; T1(sph(.16, 10, 8), i % 2 ? '#ffd3e6' : '#ffb5d6', { p: [Math.sin(t) * .33 * W, .3, Math.cos(t) * .32 * W], s: [1, .38, 1], r: [0, t, 0] }); } for (let i = 0; i < 9; i++) { const t = -1.3 + i * .325; T1(sph(.032, 8, 6), '#fffdf6', { p: [Math.sin(t) * .22, .655 - Math.cos(t) * .045, Math.cos(t) * .24] }); } shoe('#ff6fa8', '#ffd3e6'); break;
    case 'egg': { sh('#fffaf0', .11, .42, {}, .035); for (let i = 0; i < 10; i++) { const t = i * PI / 5; T1(cone(.115, .15, 4), '#fffaf0', { p: [Math.sin(t) * .365 * W, .455, Math.cos(t) * .33 * W], r: [0, t, 0], s: [1.05, 1, .25] }); } for (const [t, y, k] of [[.4, .3, '#7fd8ff'], [-.5, .24, '#ff9cc9'], [1.3, .27, '#9be15d'], [-1.5, .33, '#ffc21f']]) T1(sph(.05, 8, 6), k, { p: [Math.sin(t) * .37 * W, y, Math.cos(t) * .36 * W], r: [0, t, 0], s: [1, 1, .4] }); break; }
    case 'dobok': sh('#ffffff', .13, .72, {}, .024); sl('#ffffff', 1.15); for (const s of [1, -1]) T1(box(.07, .36, .035, .015), '#2b2b38', { p: [s * .065, .55, zf - .005], r: [-.3, 0, s * .42] }); belt('#2b2b38', '#2b2b38'); for (const s of [1, -1]) T1(box(.055, .19, .03, .012), '#2b2b38', { p: [s * .05, .25, zf + .02], r: [.1, 0, s * .3] }); break;
    case 'hanbok': sh('#fff6e0', .3); sh('#8a6fc9', .13, .31); sl('#fff6e0', 1.2); vest('#1f8a9c', .42, '#35b8c4', .33); T1(tor(.2, .04), '#ffd23f', { p: [0, .66, .02], r: [PI / 2 + .25, 0, 0] }); T1(box(.05, .24, .03, .012), '#e63946', { p: [.05, .5, zf + .0], r: [-.15, 0, .15] }); T1(sph(.075, 10, 8), '#e63946', { p: [.2, .3, zf - .02], s: [1, 1, .7] }); T1(sph(.03, 8, 6), '#ffd23f', { p: [.2, .3, zf + .035] }); shoe('#35343f', '#fff'); break;
    case 'circus': sh('#7b4fd0', .3, .72, { c2: '#a37bf0' }); sh('#fff', .13, .31); sl('#7b4fd0'); neck('#ffd23f', .05); belt('#ffd23f', '#ff5a5f'); bt(.56); bt(.47); for (const s of [1, -1]) T1(sph(.09, 10, 8), '#ffd23f', { p: [s * .34 * W, .63, .01], s: [1.1, .5, 1] }); shoe('#ff5a5f', '#ffd23f'); break;
    case 'space': sh('#f4f6fb', .11, .73, {}, .028); sl('#f4f6fb', 1.35); neck('#b9c6da', .085); T1(box(.27, .17, .06, .04), '#3b4a6b', { p: [0, .46, zf + .0] }); ['#ff5a5f', '#ffd23f', '#5fd45a'].forEach((k, i) => T1(sph(.027, 8, 6), k, { p: [-.075 + i * .075, .48, zf + .035] })); T1(box(.34, .4, .17, .07), '#cfd8e8', { p: [0, .47, -.38] }); for (const s of [1, -1]) T1(cyl(.065, .065, .36, 12), '#ff8a4c', { p: [s * .11, .47, -.48] }); shoe('#cfd8e8', '#ff8a4c'); break;
    case 'painter': for (let i = 0; i < 5; i++) sh(i % 2 ? '#fff' : '#3b4fb8', .32 + i * .08, .4 + i * .08); sh('#e0574f', .12, .33); sl('#3b4fb8'); T1(box(.36, .34, .05, .05), '#ffe9c9', { p: [0, .36, zf + .0] }); [['#ff5a5f', -.09, .42], ['#ffc21f', .07, .46], ['#35c25b', .09, .3], ['#2f8bff', -.06, .28]].forEach(q => T1(sph(.036, 8, 6), q[0], { p: [q[1], q[2], zf + .026], s: [1, .85, .3] })); shoe('#c65a3a'); break;
    case 'king': cape('#c9273f', '#f0506a'); for (let i = 0; i < 11; i++) { const t = i * PI / 5.5; T1(sph(.085, 10, 8), '#fffaf0', { p: [Math.sin(t) * .24, .67, Math.cos(t) * .22] }); } T1(cyl(.075, .075, .03, 18), '#ffd23f', { p: [0, .48, zf + .02], r: [PI / 2 - .15, 0, 0] }); T1(starGeo(.045, .022, .015), '#ff8a1e', { p: [0, .48, zf + .045] }); belt('#7a4a2b'); shoe('#c9273f', '#ffd23f'); break;
    case 'star': sh('#8d5bff', .36, .72, { c2: '#b795ff' }); T1(lathe([[.3, .4], [.36, .32], [.46, .2], [.44, .18], [.3, .3]]), '#b795ff', { s: [W, 1, W], c2: '#8d5bff' }); for (const [t, y, r] of [[.3, .5, .3], [-.4, .42, .335], [0, .29, .4], [.9, .27, .42], [-.95, .27, .42]]) T1(starGeo(.045, .022, .015), '#ffe45c', { p: [Math.sin(t) * r * W, y, Math.cos(t) * r * W], r: [0, t, 0] }); for (const s of [1, -1]) for (const q of [0, 1, 2]) T1(sph(.13 - q * .025, 10, 8), '#ffffff', { p: [s * (.2 + q * .1), .56 + q * .04 - q * q * .02, -.33 - q * .02], s: [1.1, .75, .4], r: [0, 0, s * (.7 - q * .3)] }); shoe('#ff8fc7', '#ffe45c'); break;
  }
  // 꼬리
  const tl = { cat: 1, tiger: 1, lion: 1, fox: 2, rabbit: 3, bear: 3, panda: 3, dog: 4, mouse: 1, unicorn: 5, pig: 6, elephant: 1 }[a.id], Z = { b: 10 }, bz = K.cl == 'explorer' ? .06 : 0;
  if (tl == 1) { const m = a.id == 'mouse', z = -.28 - bz, k = m ? '#ffb8cb' : c, r = m ? .028 : a.id == 'elephant' ? .032 : .055; add(tube([[0, .24, z], [.03, .24, z - .14], [.08, .36, z - .24], [.04, .56, z - .26], [.07, .7, z - .32]], [r, r, r, r, r * .9], 22, 10), k, Z); if (!m) add(sph(a.id == 'lion' || a.id == 'elephant' ? .085 : .062, 14, 10), { lion: '#a9531f', tiger: '#4a3140', elephant: '#5f7391', cat: L }[a.id], { p: [.07, .73, z - .325], s: [1, 1.25, 1], ...Z }); }
  if (tl == 2) { add(sph(.2, 16, 12), c, { p: [0, .4, -.52], s: [.95, .95, 1.6], r: [.65, 0, 0], ...Z }); add(sph(.15, 14, 10), '#fff', { p: [0, .58, -.75], s: [.95, .95, 1.2], r: [.65, 0, 0], ...Z }); }
  if (tl == 3) add(sph(.12), a.id == 'panda' ? '#33303f' : L, { p: [0, .28, -.37], ...Z }); if (tl == 4) add(sph(.09), ec, { p: [0, .46, -.42], s: [.8, 2.1, .8], r: [-.7, 0, 0], ...Z }); if (tl == 5) ['#ff8fc7', '#ffcf5a', '#7fd8ff', '#b48dff'].forEach((k, i) => add(sph(.11), k, { p: [(i - 1.5) * .05, .34 - i * .04, -.42 - i * .08], s: [1, 1, 1.5], ...Z })); if (tl == 6) add(tor(.08, .028), '#ff86a3', { p: [0, .36, -.4], ...Z });
  // 모자는 머리 크기에 맞춘다
  const hk = 1.1, dy = HC + Ry - 1.4; P.push(...hat(hi, H).map(([g, k, m]) => { const p = m.p || [0, 0, 0], s = m.s == null ? [1, 1, 1] : m.s.length ? m.s : [m.s, m.s, m.s]; if (hi == 8) return [g, k, { ...m, p: (q => [p[0] * q[0] / .18, p[1] + q[1] - 1.02, p[2] + q[2] - .4])(F(a.id == 'frog' ? .52 : .4, a.id == 'frog' ? .72 : .02)), s: s.map(v => v * 1.15) }]; return [g, k, { ...m, p: [p[0] * hk, (p[1] - 1.3) * hk + 1.3 + dy + (K.ey ? .17 : 0), p[2] * hk - (K.ey ? .07 : 0)], s: s.map(v => v * hk) }]; }));
  return geoC[key] = merge(P);
}
const blobG = new T.CircleGeometry(.42, 20), blobM = new T.MeshBasicMaterial({ color: 0x1a1030, transparent: true, opacity: .28, depthWrite: false });
export class Char {
  constructor(ai, hi, { color = '#fff', name = '', me = false } = {}) {
    const g = this.g = new T.Group(), geo = charGeo(ai % ANIMALS.length, hi || 0), bones = B.map(b => { const o = new T.Bone(); o.position.set(b[1], b[2], b[3]); return o; });
    B.forEach((b, i) => { if (b[0] >= 0) bones[b[0]].add(bones[i]); });
    this.in = new T.Group(); g.add(this.in); this.in.add(bones[0]); this.in.updateMatrixWorld(true);
    this.b = bones; const sk = new T.Skeleton(bones); this.m = new T.SkinnedMesh(geo, matChar); this.m.bind(sk, new T.Matrix4()); this.m.frustumCulled = false; this.in.add(this.m); this.m.castShadow = true;
    this.ai = ai % ANIMALS.length; this.q = Q; this.h = new T.Mesh(headGeo(ANIMALS[this.ai].id), faceMat(this.ai, 0)); this.h.position.y = -.72; this.h.castShadow = true; bones[2].add(this.h);
    this.blob = new T.Mesh(blobG, blobM); this.blob.rotation.x = -PI / 2; this.blob.renderOrder = 2; g.add(this.blob);
    this.ring = new T.Mesh(new T.RingGeometry(.46, me ? .62 : .54, 28), new T.MeshBasicMaterial({ color, transparent: true, opacity: .9, depthWrite: false })); this.ring.rotation.x = -PI / 2; this.ring.renderOrder = 3; g.add(this.ring);
    if (name) { this.tag = textSprite(name, { bg: color, c: ['#ffc21f', '#e9e9f2', '#9bd11f'].includes(color) ? '#2b1d2e' : '#fff', h: me ? .5 : .4 }); this.tag.position.y = 2.12; g.add(this.tag); }
    if (me) { const a = this.arrow = new T.Mesh(merge([[cone(.2, .32, 4), '#ffef5a', { r: [PI, 0, 0] }]]), new T.MeshBasicMaterial({ vertexColors: true, depthTest: false, fog: false })); a.renderOrder = 21; a.position.y = 2.6; g.add(a); }
    this.t = Math.random() * 9; this.sp = 0; this.gy = 0; this.face(0); this.bl = 2;
  }
  face(k) { if (this.fc === k) return; this.fc = k; const q = Q; Q = this.q; this.h.material = faceMat(this.ai, k); Q = q; }
  // an: 0 보통 1 빙글(기절) 2 춤 3 밀치기 4 슬픔 5 들기 6 앉기 7 오르기 8 날갯짓
  pose(dt, { sp = 0, air = 0, an = 0, vy = 0 } = {}) {
    const b = this.b, t = this.t += dt * (an == 0 ? 1 + sp * .16 : 1), k = this.sp += (sp - this.sp) * Math.min(1, dt * 12), run = Math.min(1, k / 4), w = Math.sin(t * 13), I = this.in; let bob = Math.sin(t * 2.6) * .012, lean = run * .16, L3 = 0, L4 = 0, rx3 = 0, rx4 = 0, f5 = 0, f6 = 0, sy = 1, rz = 0, ry = 0, py = 0, fc = 0;
    if (run > .05) { f5 = w * .95 * run; f6 = -f5; rx3 = -f5; rx4 = f5; bob = Math.abs(w) * .09 * run; rz = w * .05 * run; }
    if (air) { L3 = 1.7; L4 = -1.7; f5 = .5; f6 = -.4; sy = 1 + Math.max(-.1, Math.min(.14, vy * .015)); }
    if (an == 1) { fc = 2; ry = t * 9; lean = .25 * Math.sin(t * 7); L3 = 1.1 + Math.sin(t * 9) * .3; L4 = -L3; }
    if (an == 2) { fc = 1; const q = Math.sin(t * 8); bob = Math.abs(q) * .2; L3 = 2.3 + q * .4; L4 = -2.3 + q * .4; rz = q * .14; ry = Math.sin(t * 4) * .5; }
    if (an == 3) { rx3 = rx4 = -1.7; lean = .35; }
    if (an == 4) { fc = 2; lean = .3; bob = -.02; sy = .94; }
    if (an == 5) { L3 = 2.7; L4 = -2.7; }
    if (an == 6) { f5 = f6 = -1.4; py = -.08; }
    if (an == 7) { L3 = 2.4 + w * .5; L4 = -2.4 + w * .5; rx3 = rx4 = -.5; f5 = w * .5; f6 = -f5; }
    if (an == 8) { const q = Math.sin(t * 26); L3 = 1.5 + q * .8; L4 = -L3; f5 = f6 = .5; }
    if ((this.bl -= dt) < 0) this.bl = 1.5 + Math.random() * 3; this.face(fc == 0 && this.bl < .11 ? 3 : fc);
    b[1].position.y = .3 + bob + py; b[1].rotation.set(lean, ry, rz); b[2].rotation.set(-lean * .6, 0, -rz * .8); b[3].rotation.set(rx3, 0, L3); b[4].rotation.set(rx4, 0, L4); b[5].rotation.x = f5; b[6].rotation.x = f6; b[10].rotation.y = Math.sin(t * 6) * .35;
    I.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy)); if (this.arrow) { this.arrow.position.y = (this.tag ? 2.62 : 2.1) + Math.sin(t * 5) * .08; this.arrow.rotation.y = t * 2; }
  }
  shadow(gy) { const h = this.g.position.y - gy, s = this.g.scale.x || 1; const on = gy > -50 && h > -.5; this.blob.visible = this.ring.visible = on; if (on) { this.blob.position.y = -h / s + .03; this.ring.position.y = -h / s + .04; this.blob.scale.setScalar(Math.max(.4, 1 - h * .1)); } }
}
