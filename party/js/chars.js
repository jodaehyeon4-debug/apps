// 동물 친구 16종과 모자 11가지. 뼈마디로 움직인다.
import { T, merge, matChar, outline, sph as sph0, cyl as cyl0, cone as cone0, box, tor, lathe, starGeo, textSprite } from './gfx.js';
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
function hat(i, H) {
  const y = 1.3; switch (i) {
    case 1: return [[sph(.36, 18, 9), '#2f6bff', { p: [0, y - .1, -.02], s: [1.02, .72, 1.02], ...H }], [cyl(.3, .3, .05), '#1d4bd1', { p: [0, y - .06, .3], s: [1, 1, .85], ...H }], [sph(.05), '#fff', { p: [0, y + .16, 0], ...H }]];
    case 2: return [[sph(.17), '#ff3d6e', { p: [.2, y + .08, .1], s: [1.2, .85, .5], ...H }], [sph(.17), '#ff3d6e', { p: [-.2, y + .08, .1], s: [1.2, .85, .5], ...H }], [sph(.09), '#ffd1dd', { p: [0, y + .08, .14], ...H }]];
    case 3: { const a = [[sph(.09), '#ffb300', { p: [.24, y, .22], ...H }]]; for (let k = 0; k < 6; k++) a.push([sph(.08), '#ff86c8', { p: [.24 + Math.cos(k * PI / 3) * .13, y + Math.sin(k * PI / 3) * .13, .2], ...H }]); return a; }
    case 4: return [[sph(.42, 18, 9), '#ffc21f', { p: [0, y - .13, 0], s: [1, .72, 1.05], ...H }], [cyl(.47, .49, .05, 22), '#f0a500', { p: [0, y - .12, .03], ...H }], [box(.12, .1, .75, .04), '#fff3c0', { p: [0, y + .14, 0], ...H }]];
    case 5: return [[cyl(.52, .52, .04, 22), '#5b3cc4', { p: [0, y - .05, 0], ...H }], [cone(.32, .8), '#5b3cc4', { p: [0, y + .33, -.04], r: [-.15, 0, 0], c2: '#9f7bff', ...H }], [sph(.07), '#ffd93b', { p: [.12, y + .2, .24], ...H }], [sph(.05), '#ffd93b', { p: [-.12, y + .38, .15], ...H }]];
    case 6: return [[cyl(.29, .27, .3, 18), '#fff', { p: [0, y + .03, 0], ...H }], [sph(.23), '#fff', { p: [.16, y + .27, 0], ...H }], [sph(.23), '#fff', { p: [-.16, y + .27, 0], ...H }], [sph(.24), '#fff', { p: [0, y + .31, .08], ...H }]];
    case 7: return [[tor(.33, .09), '#fff', { p: [0, y - .05, 0], r: [PI / 2, 0, 0], ...H }], [cone(.32, .62), '#e5283f', { p: [.08, y + .22, 0], r: [0, 0, -.3], ...H }], [sph(.11), '#fff', { p: [.24, y + .5, 0], ...H }]];
    case 8: return [[box(.3, .19, .08, .07), '#20202c', { p: [.18, 1.02, .42], ...H }], [box(.3, .19, .08, .07), '#20202c', { p: [-.18, 1.02, .42], ...H }], [box(.2, .04, .05, .02), '#20202c', { p: [0, 1.06, .44], ...H }], [box(.1, .04, .02, .01), '#9fd8ff', { p: [.13, 1.07, .465], r: [0, 0, .5], ...H }]];
    case 9: return [[cyl(.62, .62, .025, 26), '#23232b', { p: [0, y - .04, 0], ...H }], [cyl(.22, .27, .36, 18), '#2d2d38', { p: [0, y + .14, 0], ...H }], [cyl(.275, .275, .05, 18), '#e5c37a', { p: [0, y, 0], ...H }], [sph(.035), '#ffe08a', { p: [.3, y - .2, .22], ...H }], [sph(.035), '#ffe08a', { p: [-.3, y - .2, .22], ...H }]];
    case 10: return [[sph(.36, 18, 9), '#ff4d5e', { p: [0, y - .1, 0], s: [1, .66, 1], ...H }], [cyl(.03, .03, .2), '#444', { p: [0, y + .2, 0], ...H }], [box(.62, .03, .1, .01), '#ffd93b', { p: [0, y + .3, 0], r: [0, .5, 0], ...H }], [box(.62, .03, .1, .01), '#2fa8ff', { p: [0, y + .31, 0], r: [0, 2.07, 0], ...H }]];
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
const BODY = [[0, .1], [.2, .12], [.32, .22], [.345, .36], [.3, .52], [.22, .65], [.12, .74], [0, .76]], ARM = [[0, -.2], [.07, -.19], [.1, -.12], [.09, 0], [.08, .09], [.05, .14], [0, .155]];
const curve = (P, n = 26) => new T.SplineCurve(P.map(q => new T.Vector2(...q))).getPoints(n).map(v => [Math.max(0, v.x), v.y]), BC = curve(BODY), AC = curve(ARM, 18);
const cut = (C, y0, y1, o) => { const a = [], at = y => { for (let i = 1; i < C.length; i++) if (C[i][1] >= y && C[i - 1][1] <= y) { const t = (y - C[i - 1][1]) / (C[i][1] - C[i - 1][1] || 1); return C[i - 1][0] + (C[i][0] - C[i - 1][0]) * t; } return C.at(-1)[0]; }; a.push([Math.max(0, at(y0) - .01), y0]); a.push([at(y0) + o, y0]); C.forEach(q => { if (q[1] > y0 + .008 && q[1] < y1 - .008) a.push([q[0] + o, q[1]]); }); a.push([at(y1) + o, y1], [Math.max(0, at(y1) - .01), y1]); return a; };
const lat = (pts, f = 0, l = PI * 2, n = 24) => new T.LatheGeometry(pts.filter((q, i) => Q == 1 || i % 2 == 0 || i == pts.length - 1).map(q => new T.Vector2(q[0], q[1])), q0(n, 9), f, l);
const half = (r, d) => new T.CylinderGeometry(r, r, d, 16, 1, false, -PI / 2, PI).rotateX(PI / 2), arc = (r, t, a) => new T.TorusGeometry(r, t, 6, 14, a);
const geoC = {}, dark = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString(), HC = 1.03;
function charGeo(ai, hi) {
  const key = ai + '_' + hi + '_' + Q; if (geoC[key]) return geoC[key];
  const a = ANIMALS[ai], K = LOOK[a.id], c = a.c, L = a.l, lc = a.lc || c, ec = a.ec || c, H = { b: 2 }, D = '#2b1d2e', P = [], W = K.w, Rx = .5 * K.hx, Ry = .455 * K.hy, Rz = .46;
  const add = (g, k, m) => P.push([g, k, m]), E = (g, k, m) => add(g, k, { ...m, ...H }), T1 = (g, k, m) => add(g, k, { ...m, b: 1 });
  // 머리 겉면의 z. 얼굴 부품을 여기에 붙인다
  const F = (x, y, o = 0) => Rz * Math.sqrt(Math.max(.05, 1 - (x / Rx) ** 2 - ((y - HC) / Ry) ** 2)) + o;
  // 몸통은 아래가 통통한 물방울, 머리는 위가 밝은 둥근 모양
  T1(lat(BC), dark(c, .86), { s: [W, K.h, .9 * (W + 1) / 2], c2: c }); if (['bear', 'penguin', 'lion', 'chick'].includes(a.id)) T1(sph(.26, 18, 12), L, { p: [0, .36, .125 * W], s: [.9 * W, .95, .82 * W] });
  E(sph(1, 28, 20), dark(c, .93), { p: [0, HC, 0], s: [Rx, Ry, Rz], c2: c }); for (const s of [1, -1]) E(sph(.2, 14, 10), c, { p: [s * .27 * K.hx, HC - .15, .1], s: [1.05, .85, 1.05] });
  const ey = K.ey || HC - .005, ex = K.ey ? .235 : .19 * K.hx, ez = K.ey ? .3 : 0;
  for (const s of [1, -1]) {
    const A = s > 0 ? 3 : 4, G = s > 0 ? 5 : 6, X = s * .3 * W, ar = { p: [X + s * .055, .5, .02], r: [0, 0, s * .42], b: A }; add(lat(AC, 0, PI * 2, 14), lc, ar); add(sph(.1, 12, 10), a.id == 'panda' ? lc : a.bk ? c : L == '#ffffff' ? L : c, { p: [X + s * .125, .345, .035], s: [1, .95, 1.05], b: A }); add(sph(.05, 8, 6), a.id == 'panda' ? lc : a.bk ? c : L == '#ffffff' ? L : c, { p: [X + s * .05, .38, .09], b: A });
    add(sph(.16, 16, 10), a.bk || lc, { p: [s * .17 * Math.sqrt(W), .1, .06], s: [.98, .66, 1.32], b: G }); add(sph(.1, 10, 6), a.bk || L, { p: [s * .17 * Math.sqrt(W), .085, .2], s: [1, .5, .7], b: G });
    // 큰 눈: 까만 테, 눈동자 색, 반짝임 둘
    const x = s * ex, z = K.ey ? ez : F(x, ey); if (K.ey) { E(sph(.175, 16, 12), c, { p: [x, ey - .03, .13] }); E(sph(.135, 16, 12), '#ffffff', { p: [x, ey, .2] }); }
    add(sph(.1, 16, 12), D, { p: [x, ey, z - .012], s: [.88, 1.2, .42], r: [0, s * .3, 0], b: 7 }); add(sph(.078, 14, 10), K.i, { p: [x + s * .004, ey - .026, z + .008], s: [.88, 1.02, .42], r: [0, s * .3, 0], c2: dark(K.i, .25), b: 7 }); add(sph(.036, 10, 8), '#fff', { p: [x + .026, ey + .05, z + .03], s: [1, 1.15, .5], b: 7 }); add(sph(.017, 8, 6), '#fff', { p: [x - .026, ey - .055, z + .034], s: [1, 1, .5], b: 7 });
    add(arc(.085, .02, PI), D, { p: [x, ey - .03, z + .02], b: 8 }); for (const q of [.75, -.75]) add(box(.18, .036, .03, .012), D, { p: [x, ey, z + .02], r: [0, 0, q], b: 9 });
    if (K.br != null) E(box(.1, .028, .03, .012), a.id == 'panda' ? '#fff' : dark(c, .45), { p: [x, HC + .185, F(x, HC + .185, .004)], r: [-.35, s * .35, s * K.br] });
    E(sph(.075, 12, 8), '#ff8fa6', { p: [s * .325 * K.hx, HC - .15, F(s * .3 * K.hx, HC - .12, .0)], s: [.95, .58, .2], r: [0, s * .6, 0] });
  }
  // 입과 코
  const my = HC - .165, nz = F(0, my + .05), nose = (k, y, z, r = .05) => E(sph(r, 12, 8), k, { p: [0, y, z], s: [1.35, .92, .8] }), w = (y, z) => { for (const s of [1, -1]) E(arc(.05, .013, PI), D, { p: [s * .049, y, z], r: [0, 0, PI] }); };
  const muz = a.sn || a.id == 'cat' || a.id == 'fox'; if (muz) for (const s of [1, -1]) E(sph(.115, 14, 10), L, { p: [s * .07, my - .012, nz - .025], s: [1, .82, .75] }); const mz = nz + (muz ? .062 : .012);
  const open = (y, z, r = .085) => { E(half(r, .03), '#8a2140', { p: [0, y, z] }); E(sph(r * .55, 10, 8), '#ff7f95', { p: [0, y - r * .52, z + .012], s: [1, .62, .3] }); };
  if (K.m == 'beak') { E(cone(.12, .2, 14), a.bk, { p: [0, my + .055, nz + .07], r: [PI / 2, 0, 0], s: [1.25, 1, .62], c2: '#ffd07a' }); E(sph(.075, 10, 8), dark(a.bk, .82), { p: [0, my + .005, nz + .03], s: [1.15, .5, 1] }); }
  if (K.m == 'w' || K.m == 'fang' || K.m == 'smirk') { nose(a.id == 'cat' ? '#ff7f9e' : D, my + .06, mz + .02); w(my, mz + .008); if (K.m == 'fang') for (const s of [1, -1]) E(cone(.022, .06, 6), '#fff', { p: [s * .07, my - .062, mz], r: [PI, 0, 0] }); if (a.id == 'cat') for (const s of [1, -1]) for (const q of [0, 1]) E(box(.17, .012, .012, .004), '#fff', { p: [s * .29, my - .005 + q * .055, F(.27, my) + .02], r: [0, s * .6, s * (q ? .12 : -.12)] }); }
  if (K.m == 'open') { open(my - .02, mz - .005); nose(D, my + .06, mz + .02, .055); w(my + .005, mz + .008); } if (K.m == 'smile') { open(my + .015, F(0, my) + .004, .07); }
  if (K.m == 'teeth') { nose('#ff7f9e', my + .06, nz + .008, .042); w(my, nz + .004); E(box(.075, .07, .025, .015), '#fff', { p: [0, my - .055, nz - .008] }); }
  if (K.m == 'wide') { E(new T.TorusGeometry(.17, .016, 6, 20, PI), D, { p: [0, HC - .1, F(0, HC - .17, -.012)], r: [.12, 0, PI], s: [1.15, .72, 1] }); for (const s of [1, -1]) E(sph(.014, 6, 5), D, { p: [s * .035, HC + .01, F(.03, HC, .002)] }); }
  if (K.m == 'jaw') { E(sph(.2, 18, 12), c, { p: [0, my + .02, nz - .06], s: [1.18, .72, .95], c2: c }); open(my - .005, nz + .115, .09); for (const s of [1, -1]) { E(cone(.022, .045, 6), '#fff', { p: [s * .05, my - .02, nz + .135], r: [PI, 0, 0] }); E(sph(.016, 6, 5), D, { p: [s * .05, my + .11, nz + .095] }); } }
  if (K.m == 'snout') { E(cyl(.13, .145, .1), '#ff7f9e', { p: [0, my + .06, nz + .03], r: [PI / 2, 0, 0], s: [1.2, 1, .88] }); for (const s of [1, -1]) E(sph(.027, 8, 6), '#a63c5a', { p: [s * .052, my + .06, nz + .078], s: [.8, 1.2, .5] }); open(my - .045, F(0, my - .06) + .012, .055); }
  if (K.m == 'trunk') { [[my + .05, .47, .125], [my - .04, .55, .112], [my - .12, .63, .1], [my - .16, .73, .092], [my - .12, .82, .086], [my - .04, .86, .08]].forEach(q => E(sph(q[2], 12, 9), c, { p: [0, q[0], q[1]] })); E(cyl(.05, .05, .03, 12), '#f3b9c8', { p: [0, my + .02, .9], r: [.5, 0, 0] }); for (const s of [1, -1]) E(cone(.035, .16, 8), '#fffbe8', { p: [s * .15, my - .06, F(.15, my) + .05], r: [2.2, 0, 0] }); }
  // 얼굴 무늬
  if (a.d == 'mask') for (const s of [1, -1]) E(sph(.29, 18, 12), '#fff', { p: [s * .15, HC - .04, .165], s: [.92, 1.02, 1] }); if (a.d == 'mask2') for (const s of [1, -1]) { E(sph(.22, 14, 10), '#fff', { p: [s * .22, HC - .16, .19], s: [1.02, .72, 1] }); E(cone(.07, .2, 6), '#fff', { p: [s * .5, HC - .14, .06], r: [0, 0, -s * 1.8] }); }
  if (a.d == 'panda') for (const s of [1, -1]) E(sph(.14, 14, 10), '#33303f', { p: [s * .215, HC - .015, F(.21, HC) - .055], s: [1.02, 1.28, .5], r: [0, s * .3, -s * .45] });
  if (a.d == 'stripe') { const k = a.id == 'tiger' ? '#4a3140' : '#e0701a'; for (const [x, w] of [[0, .19], [.13, .12], [-.13, .12]]) E(box(.055, w, .035, .02), k, { p: [x, HC + .34 - Math.abs(x) * .25, F(x, HC + .32)], r: [-.85, 0, 0] }); for (const s of [1, -1]) for (const y of [0, -.13]) E(box(.15, .042, .035, .02), k, { p: [s * .44 * K.hx, HC + y, F(s * .42 * K.hx, HC + y)], r: [0, s * 1.15, s * .1] }); }
  if (['cat', 'dog', 'rabbit', 'tiger'].includes(a.id)) for (const x of [-.07, 0, .07]) E(sph(.055, 10, 8), c, { p: [x, HC + Ry - .005 + (x ? 0 : .03), .1], s: [.8, 1.5, .8], r: [.55, 0, -x * 7] });
  if (a.id == 'dog') E(sph(.15, 14, 10), ec, { p: [.2, HC + .02, F(.2, HC) - .075], s: [1.05, 1.35, .55], r: [0, .4, 0] }); if (a.id == 'dino') for (const s of [1, -1]) for (const q of [0, 1]) E(sph(.03, 8, 6), '#2a9c86', { p: [s * (.36 - q * .06), HC + .16 + q * .09, F(.34 - q * .06, HC + .16 + q * .09)], s: [1, 1, .4] });
  // 귀
  const top = HC + Ry; for (const s of [1, -1]) switch (a.e) {
    case 'cat': case 'fox': { const q = a.e == 'fox' ? 1.3 : 1.05, r = [-.1, 0, -s * .3]; E(cone(.18, .36 * q, 14), c, { p: [s * .3, top + .02, -.02], r, s: [1, 1, .55], c2: a.e == 'fox' ? '#3b2430' : c }); E(cone(.11, .23 * q, 12), a.e == 'fox' ? '#ffe2cc' : '#ffb3c0', { p: [s * .3, top + .01, .055], r, s: [1, 1, .4] }); break; }
    case 'dog': E(sph(.18, 14, 12), ec, { p: [s * .47, HC + .08, 0], s: [.5, 1.55, .9], r: [0, 0, s * .28] }); break;
    case 'rabbit': E(sph(.14, 14, 14), c, { p: [s * .18, top + .27, -.04], s: [.82, 2.7, .5], r: [-.1, 0, -s * .16] }); E(sph(.09, 12, 12), '#ffb3c6', { p: [s * .182, top + .27, .025], s: [.75, 2.8, .32], r: [-.1, 0, -s * .16] }); break;
    case 'round': E(sph(.17, 16, 12), ec, { p: [s * .36, top - .06, -.03], s: [1, 1, .6] }); if (!a.ec) E(sph(.105), L, { p: [s * .36, top - .065, .055], s: [1, 1, .45] }); break;
    case 'pig': E(cone(.17, .28, 12), '#ff86a3', { p: [s * .32, top - .03, .08], r: [.75, 0, -s * .5], s: [1, 1, .5] }); break;
    case 'elephant': E(sph(.36, 18, 12), c, { p: [s * .62, HC + .06, -.07], s: [.95, 1.14, .24], r: [0, s * -.35, 0] }); E(sph(.26, 16, 12), '#f3b9c8', { p: [s * .63, HC + .05, .0], s: [.93, 1.12, .2], r: [0, s * -.35, 0] }); break;
    case 'mouse': E(sph(.27, 18, 14), c, { p: [s * .41, top - .02, -.05], s: [1, 1, .34] }); E(sph(.195, 16, 12), '#ffb8cb', { p: [s * .41, top - .02, .015], s: [1, 1, .3] }); break;
    case 'unicorn': E(cone(.1, .26, 10), c, { p: [s * .29, top + .02, 0], r: [0, 0, -s * .25], c2: '#ffc4e4' }); break;
  }
  if (a.e == 'tuft') for (const x of [-.09, 0, .09]) E(sph(.075), '#ff9f1c', { p: [x, top + (x ? .03 : .1), 0], s: [.65, 1.9, .65], r: [0, 0, -x * 4.5] });
  if (a.e == 'mane') { for (let i = 0; i < 14; i++) { const t = i * PI / 7; E(cone(.2, .36, 7), i % 2 ? '#a9531f' : '#c46c2b', { p: [Math.cos(t) * .53, HC + Math.sin(t) * .5, -.1], r: [0, 0, t - PI / 2], s: [1, 1, .75] }); E(sph(.2, 10, 8), '#b5602a', { p: [Math.cos(t) * .42, HC + Math.sin(t) * .39, -.14] }); } for (const s of [1, -1]) E(sph(.13), c, { p: [s * .37, top - .05, .06], s: [1, 1, .6] }); }
  if (a.e == 'dino') { for (const [y, z, r] of [[top + .06, -.02, .15], [top - .06, -.3, .15], [HC + .1, -.5, .13]]) E(cone(r, .27, 4), '#ff8a4c', { p: [0, y, z], r: [-Math.atan2(-z, y - HC), 0, 0], c2: '#ffd27a' }); add(cone(.2, .56, 12), c, { p: [0, .3, -.45], r: [-1.9, 0, 0], b: 10 }); }
  if (a.e == 'unicorn') { E(cone(.08, .48, 12), '#ffd34d', { p: [0, top + .2, .17], r: [.25, 0, 0], c2: '#fff7cf' }); ['#ff8fc7', '#ffcf5a', '#7fd8ff', '#b48dff'].forEach((k, i) => { E(sph(.18, 14, 10), k, { p: [0, top - .02 - i * .18, -.3 - Math.sin(i * .9) * .17], s: [.8, 1.05, 1] }); }); E(sph(.13, 12, 8), '#ff8fc7', { p: [.12, top - .06, .3], s: [1.3, .7, .7], r: [0, 0, -.5] }); E(sph(.1, 12, 8), '#7fd8ff', { p: [-.06, top - .05, .33], s: [1.1, .8, .6] }); }
  // 옷
  const bs = { s: [W, K.h, .9 * (W + 1) / 2] }, sh = (k, y0 = .14, y1 = .72, m = {}, o = .016) => T1(lat(cut(BC, y0, y1, o)), k, { ...bs, ...m }), vest = (k, g, k2, y0 = .2) => T1(lat(cut(BC, y0, .7, .034), g, PI * 2 - g * 2), k, { ...bs, c2: k2 }), sl = (k, n = 1) => { for (const s of [1, -1]) add(lat(cut(AC, .02 - .1 * n, .15, .02), 0, PI * 2, 14), k, { p: [s * (.3 * W + .055), .5, .02], r: [0, 0, s * .42], b: s > 0 ? 3 : 4 }); }, shoe = (k, so = '#fff') => { for (const s of [1, -1]) { const x = s * .17 * Math.sqrt(W), b = s > 0 ? 5 : 6; add(sph(.17, 16, 10), k, { p: [x, .115, .065], s: [1, .72, 1.34], b }); add(cyl(.165, .17, .05, 18), so, { p: [x, .035, .065], s: [1, 1, 1.35], b }); } }, neck = (k, t = .07) => T1(tor(.22, t), k, { p: [0, .68, .0], r: [PI / 2 + .1, 0, 0], s: [1.05, .98, 1] }), belt = (k, bk = '#ffd23f') => { sh(k, .3, .37, {}, .034); T1(box(.11, .095, .04, .02), bk, { p: [0, .335, .34 * (W + 1) / 2] }); }, bt = (y, k = '#ffd23f') => T1(sph(.028, 8, 6), k, { p: [0, y, .33 * (W + 1) / 2 * Math.sqrt(Math.max(.1, 1 - ((y - .4) / .36) ** 2)) + .012], s: [1, 1, .6] }), cape = (k, k2) => T1(lat([[.36, .3], [.44, .12], [.47, .12], [.42, .3], [.34, .52], [.24, .7], [.2, .71], [.3, .52], [.36, .3]], 1.15, PI * 2 - 2.3), k, { p: [0, 0, -.03], s: [1.02 * W, 1, .95], c2: k2 || k });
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
  if (tl == 1) for (let i = 0; i < 7; i++) add(sph(.055, 10, 8), i == 6 ? (a.id == 'lion' ? '#a9531f' : a.id == 'mouse' ? '#ffb8cb' : a.id == 'tiger' ? '#4a3140' : L) : a.id == 'mouse' ? '#ffb8cb' : a.id == 'tiger' && i % 2 ? '#4a3140' : c, { p: [Math.sin(i * .5) * .08, .22 + i * i * .014, -.33 - bz - i * .06], s: i == 6 ? 1.6 : a.id == 'mouse' ? .7 : 1.15, ...Z });
  if (tl == 2) { add(sph(.2, 16, 12), c, { p: [0, .4, -.52], s: [.95, .95, 1.6], r: [.65, 0, 0], ...Z }); add(sph(.15, 14, 10), '#fff', { p: [0, .58, -.75], s: [.95, .95, 1.2], r: [.65, 0, 0], ...Z }); }
  if (tl == 3) add(sph(.12), a.id == 'panda' ? '#33303f' : L, { p: [0, .28, -.37], ...Z }); if (tl == 4) add(sph(.09), ec, { p: [0, .46, -.42], s: [.8, 2.1, .8], r: [-.7, 0, 0], ...Z }); if (tl == 5) ['#ff8fc7', '#ffcf5a', '#7fd8ff', '#b48dff'].forEach((k, i) => add(sph(.11), k, { p: [(i - 1.5) * .05, .34 - i * .04, -.42 - i * .08], s: [1, 1, 1.5], ...Z })); if (tl == 6) add(tor(.08, .028), '#ff86a3', { p: [0, .36, -.4], ...Z });
  // 모자는 머리 크기에 맞춘다
  const hk = 1.1, dy = HC + Ry - 1.4; P.push(...hat(hi, H).map(([g, k, m]) => { const p = m.p, s = m.s == null ? [1, 1, 1] : m.s.length ? m.s : [m.s, m.s, m.s]; if (hi == 8) return [g, k, { ...m, p: [p[0] * ex / .18, p[1] + ey - 1.02, p[2] + (K.ey ? ez : F(ex, ey)) - .4 + .05], s: s.map(v => v * 1.18) }]; return [g, k, { ...m, p: [p[0] * hk, (p[1] - 1.3) * hk + 1.3 + dy + (K.ey ? .1 : 0), p[2] * hk], s: s.map(v => v * hk) }]; }));
  return geoC[key] = merge(P);
}
const blobG = new T.CircleGeometry(.42, 20), blobM = new T.MeshBasicMaterial({ color: 0x1a1030, transparent: true, opacity: .28, depthWrite: false });
export class Char {
  constructor(ai, hi, { color = '#fff', name = '', me = false } = {}) {
    const g = this.g = new T.Group(), geo = charGeo(ai % ANIMALS.length, hi || 0), bones = B.map(b => { const o = new T.Bone(); o.position.set(b[1], b[2], b[3]); return o; }); { const e = LOOK[ANIMALS[ai % ANIMALS.length].id].ey; if (e) for (const k of [7, 8, 9]) bones[k].position.y += e - 1.02; }
    B.forEach((b, i) => { if (b[0] >= 0) bones[b[0]].add(bones[i]); });
    this.in = new T.Group(); g.add(this.in); this.in.add(bones[0]); this.in.updateMatrixWorld(true);
    this.b = bones; const sk = new T.Skeleton(bones); this.m = new T.SkinnedMesh(geo, matChar); this.o = new T.SkinnedMesh(geo, outline);
    for (const m of [this.m, this.o]) { m.bind(sk, new T.Matrix4()); m.frustumCulled = false; this.in.add(m); } this.m.castShadow = true;
    this.blob = new T.Mesh(blobG, blobM); this.blob.rotation.x = -PI / 2; this.blob.renderOrder = 2; g.add(this.blob);
    this.ring = new T.Mesh(new T.RingGeometry(.46, me ? .62 : .54, 28), new T.MeshBasicMaterial({ color, transparent: true, opacity: .9, depthWrite: false })); this.ring.rotation.x = -PI / 2; this.ring.renderOrder = 3; g.add(this.ring);
    if (name) { this.tag = textSprite(name, { bg: color, c: ['#ffc21f', '#e9e9f2', '#9bd11f'].includes(color) ? '#2b1d2e' : '#fff', h: me ? .5 : .4 }); this.tag.position.y = 2.12; g.add(this.tag); }
    if (me) { const a = this.arrow = new T.Mesh(merge([[cone(.2, .32, 4), '#ffef5a', { r: [PI, 0, 0] }]]), new T.MeshBasicMaterial({ vertexColors: true, depthTest: false, fog: false })); a.renderOrder = 21; a.position.y = 2.6; g.add(a); }
    this.t = Math.random() * 9; this.sp = 0; this.gy = 0; this.face(0); this.bl = 2;
  }
  face(k) { if (this.fc === k) return; this.fc = k; [7, 8, 9].forEach((b, i) => this.b[b].scale.setScalar(i == k ? 1 : .001)); }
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
    if ((this.bl -= dt) < 0) this.bl = 1.5 + Math.random() * 3; this.b[7].scale.y = fc == 0 ? (this.bl < .11 ? .12 : 1) : .001;
    this.face(fc); if (fc == 0) this.b[7].scale.x = this.b[7].scale.z = 1;
    b[1].position.y = .3 + bob + py; b[1].rotation.set(lean, ry, rz); b[2].rotation.set(-lean * .6, 0, -rz * .8); b[3].rotation.set(rx3, 0, L3); b[4].rotation.set(rx4, 0, L4); b[5].rotation.x = f5; b[6].rotation.x = f6; b[10].rotation.y = Math.sin(t * 6) * .35;
    I.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy)); if (this.arrow) { this.arrow.position.y = (this.tag ? 2.62 : 2.1) + Math.sin(t * 5) * .08; this.arrow.rotation.y = t * 2; }
  }
  shadow(gy) { const h = this.g.position.y - gy, s = this.g.scale.x || 1; const on = gy > -50 && h > -.5; this.blob.visible = this.ring.visible = on; if (on) { this.blob.position.y = -h / s + .03; this.ring.position.y = -h / s + .04; this.blob.scale.setScalar(Math.max(.4, 1 - h * .1)); } }
}
