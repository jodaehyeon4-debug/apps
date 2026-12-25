// 동물 친구 16종과 모자 11가지. 뼈마디로 움직인다.
import { T, merge, mat, outline, sph, cyl, cone, box, tor, textSprite } from './gfx.js';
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
const geoC = {};
function charGeo(ai, hi) {
  const key = ai + '_' + hi; if (geoC[key]) return geoC[key];
  const a = ANIMALS[ai], c = a.c, L = a.l, lc = a.lc || c, ec = a.ec || c, H = { b: 2 }, D = '#2b1d2e', P = [];
  const add = (g, k, m) => P.push([g, k, m]);
  add(sph(.36, 20, 14), c, { p: [0, .42, 0], s: [.95, 1, .85], b: 1 }); add(sph(.27, 18, 12), L, { p: [0, .41, .12], s: [.95, 1.02, .8], b: 1 });
  add(sph(.45, 26, 18), c, { p: [0, .98, 0], s: [1.08, .94, .98], ...H });
  for (const s of [1, -1]) {
    add(sph(.13, 12, 10), lc, { p: [s * .39, .5, .02], s: [.85, 1.35, .85], r: [0, 0, s * .5], b: s > 0 ? 3 : 4 });
    add(sph(.16, 14, 10), a.bk || lc, { p: [s * .17, .1, .05], s: [.95, .68, 1.25], b: s > 0 ? 5 : 6 });
    add(sph(.075, 12, 10), D, { p: [s * .185, 1.02, .395], s: [.85, 1.28, .5], b: 7 }); add(sph(.027, 8, 6), '#fff', { p: [s * .185 + .022, 1.068, .432], b: 7 });
    add(tor(.075, .02, PI), D, { p: [s * .185, .99, .43], b: 8 });
    add(box(.17, .035, .03, .012), D, { p: [s * .185, 1.02, .435], r: [0, 0, .78], b: 9 }); add(box(.17, .035, .03, .012), D, { p: [s * .185, 1.02, .435], r: [0, 0, -.78], b: 9 });
    add(sph(.075, 10, 8), '#ff8f9f', { p: [s * .31, .89, .33], s: [1, .62, .4], ...H });
  }
  // 입과 코
  if (a.bk) { add(sph(.11, 12, 8), a.bk, { p: [0, .92, .46], s: [1.25, .62, 1.1], ...H }); }
  else if (a.d == 'trunk') { [[.86, .46, .12], [.77, .55, .105], [.69, .64, .09], [.66, .74, .085]].forEach(q => add(sph(q[2], 12, 8), c, { p: [0, q[0], q[1]], ...H })); }
  else if (a.d == 'pig') { add(cyl(.13, .14, .1), '#ff7f9e', { p: [0, .92, .46], r: [PI / 2, 0, 0], s: [1.15, 1, .85], ...H }); for (const s of [1, -1]) add(sph(.026, 8, 6), '#a63c5a', { p: [s * .05, .92, .515], ...H }); }
  else { if (a.sn) add(sph(.17, 14, 10), L, { p: [0, .89, .37], s: [1.15, .82, .8], ...H }); add(sph(.05, 10, 8), a.id == 'rabbit' || a.id == 'mouse' ? '#ff7f9e' : D, { p: [0, a.sn ? .94 : .93, a.sn ? .5 : .455], s: [1.3, .9, .8], ...H }); add(tor(.045, .012, PI), D, { p: [.043, a.sn ? .885 : .885, a.sn ? .495 : .447], r: [0, 0, PI], ...H }); add(tor(.045, .012, PI), D, { p: [-.043, .885, a.sn ? .495 : .447], r: [0, 0, PI], ...H }); }
  if (a.d == 'mask') { add(sph(.3, 18, 12), '#fff', { p: [.13, .95, .15], s: [.9, 1, 1.02], ...H }); add(sph(.3, 18, 12), '#fff', { p: [-.13, .95, .15], s: [.9, 1, 1.02], ...H }); }
  if (a.d == 'mask2') for (const s of [1, -1]) add(sph(.22, 14, 10), '#fff', { p: [s * .2, .84, .2], s: [1, .8, 1], ...H });
  if (a.d == 'panda') for (const s of [1, -1]) add(sph(.13, 12, 10), '#33303f', { p: [s * .2, 1.01, .325], s: [.95, 1.25, .6], r: [0, 0, -s * .4], ...H });
  if (a.d == 'stripe') { const k = a.id == 'tiger' ? '#4a3140' : '#e0701a'; for (const [x, w] of [[0, .16], [.13, .1], [-.13, .1]]) add(box(.055, w, .04, .02), k, { p: [x, 1.33 - Math.abs(x) * .3, .27], r: [-.75, 0, 0], ...H }); for (const s of [1, -1]) for (const y of [1, .88]) add(box(.12, .045, .045, .02), k, { p: [s * .47, y, .1], r: [0, s * 1.2, 0], ...H }); }
  // 귀
  const E = (g, k, m) => { add(g, k, { ...m, ...H }); };
  for (const s of [1, -1]) switch (a.e) {
    case 'cat': case 'fox': { const q = a.e == 'fox' ? 1.25 : 1; E(cone(.17, .32 * q, 12), c, { p: [s * .27, 1.42, 0], r: [0, 0, -s * .32], s: [1, 1, .6] }); E(cone(.1, .2 * q, 10), a.e == 'fox' ? '#3b2430' : '#ffb3c0', { p: [s * .27, 1.41, .06], r: [0, 0, -s * .32], s: [1, 1, .5] }); break; }
    case 'dog': E(sph(.17), ec, { p: [s * .44, 1.08, 0], s: [.55, 1.45, .85], r: [0, 0, s * .25] }); break;
    case 'rabbit': E(sph(.13), c, { p: [s * .17, 1.62, -.03], s: [.8, 2.5, .55], r: [0, 0, -s * .14] }); E(sph(.08), '#ffb3c6', { p: [s * .17, 1.62, .035], s: [.75, 2.6, .4], r: [0, 0, -s * .14] }); break;
    case 'round': E(sph(.16), ec, { p: [s * .33, 1.34, -.02], s: [1, 1, .6] }); if (!a.ec) E(sph(.095), L, { p: [s * .33, 1.34, .06], s: [1, 1, .5] }); break;
    case 'frog': E(sph(.17), c, { p: [s * .23, 1.36, .12] }); E(sph(.1), '#fff', { p: [s * .23, 1.38, .235] }); E(sph(.055), D, { p: [s * .23, 1.38, .32] }); break;
    case 'pig': E(cone(.15, .24, 10), '#ff86a3', { p: [s * .3, 1.36, .08], r: [.6, 0, -s * .5], s: [1, 1, .55] }); break;
    case 'elephant': E(sph(.32), c, { p: [s * .56, 1.03, -.06], s: [.95, 1.1, .3], r: [0, s * -.3, 0] }); E(sph(.22), '#f3b9c8', { p: [s * .57, 1.03, .015], s: [.95, 1.1, .25], r: [0, s * -.3, 0] }); break;
    case 'mouse': E(sph(.24), c, { p: [s * .37, 1.4, -.04], s: [1, 1, .4] }); E(sph(.17), '#ffb8cb', { p: [s * .37, 1.4, .03], s: [1, 1, .35] }); break;
    case 'unicorn': E(cone(.09, .24, 8), c, { p: [s * .26, 1.42, 0], r: [0, 0, -s * .25] }); break;
  }
  if (a.e == 'tuft') for (const x of [-.09, 0, .09]) E(sph(.07), '#ffb300', { p: [x, 1.45 + (x ? 0 : .05), 0], s: [.7, 1.7, .7], r: [0, 0, -x * 4] });
  if (a.e == 'mane') { for (let i = 0; i < 12; i++) { const t = i * PI / 6; E(sph(.17), '#b5622a', { p: [Math.cos(t) * .47, 1 + Math.sin(t) * .44, -.08] }); } for (const s of [1, -1]) E(sph(.12), c, { p: [s * .35, 1.36, .05] }); }
  if (a.e == 'dino') { for (const [y, z, r] of [[1.46, -.02, .14], [1.36, -.26, .13], [1.14, -.42, .12]]) E(cone(r, .24, 4), '#ff8a4c', { p: [0, y, z], r: [-Math.atan2(-z, y - .98), 0, 0] }); add(cone(.17, .5, 10), c, { p: [0, .3, -.42], r: [-1.9, 0, 0], b: 10 }); add(cone(.1, .18, 4), '#ff8a4c', { p: [0, .62, -.33], r: [-1.2, 0, 0], b: 1 }); }
  if (a.e == 'unicorn') { E(cone(.075, .42, 10), '#ffd34d', { p: [0, 1.58, .14], r: [.2, 0, 0], c2: '#fff3b8' }); ['#ff8fc7', '#ffcf5a', '#7fd8ff', '#b48dff'].forEach((k, i) => E(sph(.16), k, { p: [0, 1.38 - i * .16, -.26 - Math.sin(i * .9) * .16], s: [.8, 1, 1] })); }
  // 꼬리
  const tl = { cat: 1, tiger: 1, lion: 1, fox: 2, rabbit: 3, bear: 3, panda: 3, dog: 4, mouse: 1, unicorn: 5, pig: 6, elephant: 1 }[a.id], Z = { b: 10 };
  if (tl == 1) { for (let i = 0; i < 5; i++) add(sph(.055, 8, 6), i == 4 ? (a.id == 'mouse' ? '#ffb8cb' : a.id == 'lion' ? '#b5622a' : c) : c, { p: [0, .34 + i * i * .022, -.33 - i * .075], s: i == 4 ? 1.35 : 1.1, ...Z }); }
  if (tl == 2) { add(sph(.17), c, { p: [0, .42, -.46], s: [.9, .9, 1.6], r: [.6, 0, 0], ...Z }); add(sph(.12), '#fff', { p: [0, .55, -.68], ...Z }); }
  if (tl == 3) add(sph(.11), a.id == 'panda' ? '#33303f' : L, { p: [0, .34, -.34], ...Z });
  if (tl == 4) add(sph(.08), ec, { p: [0, .46, -.4], s: [.8, 2, .8], r: [-.7, 0, 0], ...Z });
  if (tl == 5) ['#ff8fc7', '#ffcf5a', '#7fd8ff'].forEach((k, i) => add(sph(.1), k, { p: [(i - 1) * .06, .32 - i * .03, -.42 - i * .07], s: [1, 1, 1.5], ...Z }));
  if (tl == 6) add(tor(.07, .025), '#ff86a3', { p: [0, .4, -.38], ...Z });
  P.push(...hat(hi, H));
  return geoC[key] = merge(P);
}
const blobG = new T.CircleGeometry(.42, 20), blobM = new T.MeshBasicMaterial({ color: 0x1a1030, transparent: true, opacity: .28, depthWrite: false });
export class Char {
  constructor(ai, hi, { color = '#fff', name = '', me = false } = {}) {
    const g = this.g = new T.Group(), geo = charGeo(ai % ANIMALS.length, hi || 0), bones = B.map(b => { const o = new T.Bone(); o.position.set(b[1], b[2], b[3]); return o; });
    B.forEach((b, i) => { if (b[0] >= 0) bones[b[0]].add(bones[i]); });
    this.in = new T.Group(); g.add(this.in); this.in.add(bones[0]); this.in.updateMatrixWorld(true);
    this.b = bones; const sk = new T.Skeleton(bones); this.m = new T.SkinnedMesh(geo, mat); this.o = new T.SkinnedMesh(geo, outline);
    for (const m of [this.m, this.o]) { m.bind(sk, new T.Matrix4()); m.frustumCulled = false; this.in.add(m); } this.m.castShadow = true;
    this.blob = new T.Mesh(blobG, blobM); this.blob.rotation.x = -PI / 2; this.blob.renderOrder = 2; g.add(this.blob);
    this.ring = new T.Mesh(new T.RingGeometry(.46, me ? .62 : .54, 28), new T.MeshBasicMaterial({ color, transparent: true, opacity: .9, depthWrite: false })); this.ring.rotation.x = -PI / 2; this.ring.renderOrder = 3; g.add(this.ring);
    if (name) { this.tag = textSprite(name, { bg: color, c: ['#ffc21f', '#e9e9f2', '#9bd11f'].includes(color) ? '#2b1d2e' : '#fff', h: me ? .5 : .4 }); this.tag.position.y = 2.05; g.add(this.tag); }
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
