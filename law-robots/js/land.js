// 마을 모습: 땅 그림, 담, 나무, 바깥 풍경. 마을마다 색과 재료가 다르다
// 1 가을 마을(기와 돌담, 은행나무, 마사토) 2 벽돌 일터(콘크리트, 골함석) 3 화강암 성(박석, 깃발)
import { T, merge, sph, cyl, cone, box, rnd } from './gfx.js';
import { SIZE } from './world.js';
const PI = Math.PI, bx = (() => { const m = {}; return (w, h, d) => m[[w, h, d]] ||= new T.BoxGeometry(w, h, d); })();
export const LAND = {
  1: { path: '#cdb58c', grit: ['#a8895a', '#e3d2ae', '#8c7350'], grass: '#8c8648', blade: ['#6d7136', '#9c974e', '#b3a05a'], leaf: ['#d19a22', '#e8bd48', '#b87a1c'] },
  2: { path: '#a59a89', grit: ['#8a7f70', '#bdb3a1', '#756a5d'], grass: '#7c7548', blade: ['#6a653c', '#948a55', '#a5925a'], leaf: ['#a4552a', '#c47a36', '#8a4424'] },
  3: { path: '#85878a', grit: ['#6e7074', '#9c9d9e', '#5d5f64'], grass: '#5d6654', blade: ['#4d5748', '#727a62', '#666f5c'], leaf: ['#8a3a2a', '#a5533a', '#6b2f26'] },
};
// ── 잎 뭉치: 작은 잎 조각을 둥글게 붙인다. 법선이 바깥을 봐서 부드럽게 빛난다
const TF = {};
function tuft(n, seed, q = .2) {
  return TF[[n, seed, q]] ||= (() => {
    const r = rnd(seed), P = [], N = [], I = [], a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), up = new T.Vector3();
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, t = r() * 2 * PI, s = Math.sqrt(1 - u * u), R = .8 + r() * .28; d.set(Math.cos(t) * s, u, Math.sin(t) * s); up.set(r() - .5, r() - .5, r() - .5).normalize(); a.crossVectors(d, up).normalize(); b.crossVectors(d, a).addScaledVector(d, (r() - .3) * .9).normalize(); const w = q * (.7 + r() * .6), o = P.length / 3;
      for (const [x, y] of [[-w, 0], [0, -w * 1.25], [w, 0], [0, w * 1.25]]) P.push(d.x * R + a.x * x + b.x * y, d.y * R + a.y * x + b.y * y, d.z * R + a.z * x + b.z * y), N.push(d.x, d.y * .8 + .35, d.z);
      I.push(o, o + 1, o + 2, o, o + 2, o + 3, o + 2, o + 1, o, o + 3, o + 2, o);
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  })();
}
const dk = c => '#' + new T.Color(c).multiplyScalar(.62).getHexString();
const blob = (x, y, z, s, c, c2, k, n = 170, q = .085, lo = 0) => [[sph(.8, 8, 6), dk(c), { p: [x, y, z], s }], [lo ? tuft(n * .42 | 0, k, q * 1.5) : tuft(n, k, q), c, { p: [x, y, z], s, c2 }]];
export const TREE = {
  // 은행나무
  ginkgo: (r, lo) => { const k = 1 + (r() * 4 | 0), a = [[cyl(.09, .17, 1.3, 7), '#6d6152', { p: [0, .6, 0], r: [0, 0, .04] }], [cyl(.05, .08, .8, 5), '#6d6152', { p: [.22, 1.3, 0], r: [0, 0, -.6] }], [cyl(.05, .08, .7, 5), '#6d6152', { p: [-.2, 1.25, .05], r: [0, 0, .6] }]]; [[0, 1.55, 0, .82, .62], [.5, 1.95, .12, .56, .5], [-.46, 2, -.05, .56, .5], [.05, 2.5, 0, .58, .56], [.02, 3.02, .02, .34, .42]].forEach((q, i) => a.push(...blob(q[0] * (.8 + r() * .4), q[1], q[2], [q[3], q[4], q[3]], i % 2 ? '#c98d1d' : '#bd7f1a', i % 2 ? '#f0cb58' : '#e6b63c', k + i, 170, .085, lo))); return a; },
  // 굽은 소나무: 구름 같은 솔잎 판
  sol: (r, lo) => { const m = r() < .5 ? -1 : 1, b = '#7a4a34', a = [[cyl(.12, .18, 1, 7), b, { p: [0, .45, 0], r: [0, 0, m * -.18] }], [cyl(.09, .13, 1, 7), b, { p: [m * .28, 1.3, 0], r: [0, 0, m * -.45] }], [cyl(.06, .09, .95, 6), b, { p: [m * .32, 2.05, 0], r: [0, 0, m * .4] }], [cyl(.045, .06, .9, 5), b, { p: [m * -.2, 1.5, .05], r: [0, 0, m * 1.1] }]]; [[m * .1, 2.62, 0, .85, .26], [m * .85, 1.95, .1, .62, .2], [m * -.6, 1.75, .1, .66, .21], [m * -.1, 2.95, -.05, .45, .18]].forEach((q, i) => a.push(...blob(q[0], q[1], q[2], [q[3], q[4], q[3] * .85], '#2f4a35', '#6b8450', 11 + i, 130, .09, lo))); return a; },
  // 붉은 잎이 듬성한 나무 (벽돌 일터)
  maple: (r, lo) => { const a = [[cyl(.08, .15, 1.5, 7), '#4e4640', { p: [0, .7, 0] }], [cyl(.04, .07, .9, 5), '#4e4640', { p: [.26, 1.5, 0], r: [0, 0, -.7] }], [cyl(.04, .07, .9, 5), '#4e4640', { p: [-.25, 1.45, 0], r: [0, 0, .7] }]]; [[0, 1.75, 0, .72], [.55, 2.05, .1, .48], [-.52, 2.1, 0, .5], [.05, 2.5, 0, .5]].forEach((q, i) => a.push(...blob(q[0], q[1], q[2], [q[3], q[3] * .82, q[3]], '#8a4322', i % 2 ? '#c9793a' : '#b5602d', 21 + i, 170, .085, lo))); return a; },
  // 전나무 (성)
  fir: r => { const a = [[cyl(.1, .15, .7, 6), '#4b413c', { p: [0, .3, 0] }]]; for (let i = 0; i < 5; i++) { const w = .95 - i * .18; a.push([cone(w * .82, .85, 9), '#2b3a35', { p: [0, .85 + i * .52, 0], r: [0, i, 0] }], [tuft(80, 31 + i, .13), '#2d3d37', { p: [0, .72 + i * .52, 0], s: [w, .22, w], c2: '#5f7a68' }]); } return a; },
};
export const treeOf = (ST, r) => TREE[ST == 3 ? 'fir' : ST == 2 ? 'maple' : 'ginkgo'](r);
// 숨는 덤불: 억새
export function reed(ST, r) { const a = [], c = [['#7d7a3c', '#c2b06a', '#f1e4c6'], ['#76703f', '#ab9a5e', '#e2cfae'], ['#47544a', '#7a8870', '#b9bfae']][ST - 1]; for (let i = 0; i < 15; i++) { const x = (r() - .5) * .95, z = (r() - .5) * .95, h = .75 + r() * .5, tx = (r() - .5) * .5, tz = (r() - .5) * .5; a.push([cone(.075, h, 4), c[0], { p: [x, h / 2, z], r: [tz, r() * 3, -tx], c2: c[1] }]); if (i % 2) a.push([sph(.09, 5, 4), c[1], { p: [x + tx * h * .5, h + .12, z + tz * h * .5], s: [.7, 2.3, .7], r: [tz, 0, -tx], c2: c[2] }]); } return a; }
// ── 담. e w n s: 옆 칸도 담인지
const roof = (len, wd, ns) => { const a = [], D = '#333d3d', L = '#55615f', f = (g, c, m) => { if (ns) m = { ...m, p: [m.p[2], m.p[1], -m.p[0]], r: [(m.r || [0])[0], PI / 2, 0], o: 1 }; a.push([g, c, m]); }; for (const s of [1, -1]) f(bx(len, .07, wd), D, { p: [0, .84, s * wd * .42], r: [s * .5, 0, 0], c2: L }); if (!ns) { for (let i = 0; i < 4; i++) for (const s of [1, -1]) a.push([cyl(.05, .05, wd, 5), '#46514f', { p: [(i - 1.5) * .25 * len, .89, s * wd * .42], r: [PI / 2 + s * .5, 0, 0], c2: '#6b7774' }]); a.push([cyl(.085, .085, len, 6), '#2a3333', { p: [0, 1.02, 0], r: [0, 0, PI / 2] }]); } else { for (let i = 0; i < 4; i++) for (const s of [1, -1]) a.push([cyl(.05, .05, wd, 5), '#46514f', { p: [s * wd * .42, .89, (i - 1.5) * .25 * len], r: [0, 0, PI / 2 - s * .5] }]); a.push([cyl(.085, .085, len, 6), '#2a3333', { p: [0, 1.02, 0], r: [PI / 2, 0, 0] }]); } return ns ? a.map(q => q[2].o ? [q[0], q[1], { p: q[2].p, r: [0, PI / 2, 0], rr: q[2].r[0], c2: L }] : q) : a; };
const slope = (len, wd, ns) => roof(len, wd, ns).map(q => { if (q[2].rr == null) return q; const s = Math.sign(q[2].p[0]) || 1; return [bx(wd, .07, len), q[1], { p: q[2].p, r: [0, 0, -s * .5], c2: q[2].c2 }]; });
export function wall(ST, k, r) {
  const { e, w, n, s, edge, front, odd } = k, a = [], ns = (n || s) && !(e && w), both = (e || w) && (n || s);
  if (ST == 1) {
    const low = front ? .62 : 1; if (edge) { a.push([bx(1, .66 * low, .9), '#7f7462', { p: [0, .33 * low, 0], c2: '#a09480' }]); for (let i = 0; i < 6; i++) a.push([sph(.2, 7, 5), ['#8f8674', '#a79d88', '#756c5d', '#b3a893'][r() * 4 | 0], { p: [-.4 + (i % 3) * .39 + (i > 2 ? .12 : 0), (i > 2 ? .47 : .17) * low, .42], s: [1.05, .72 * low, .5] }]); }
    else a.push([bx(both || !ns ? 1 : .86, .5, both || ns ? 1 : .86), '#eadfc8', { p: [0, .5, 0], c2: '#f4ecda' }], [bx(both || !ns ? 1.02 : .92, .26, both || ns ? 1.02 : .92), '#8b7f6c', { p: [0, .13, 0], c2: '#a19580' }], [bx(.12, .76, .12), '#6b4630', { p: [ns ? .4 : -.44, .38, ns ? .44 : .4] }]);
    const R = both && !(e && w && n && s) || both ? [...slope(1.02, .58, false), ...slope(1.02, .58, true)] : slope(1.02, .6, ns); R.forEach(q => q[2].p[1] -= front ? .3 : edge ? .08 : 0); a.push(...R);
  } else if (ST == 2) {
    if (edge) { const h = front ? .55 : 1.05; for (let i = 0; i < 5; i++) a.push([cyl(.11, .11, h, 6), i % 2 ? '#54696a' : '#5f7575', { p: ns ? [0, h / 2, -.4 + i * .2] : [-.4 + i * .2, h / 2, 0], c2: '#7d9190' }]); a.push([bx(ns ? .3 : 1.02, .07, ns ? 1.02 : .3), '#8a5a3c', { p: [0, h, 0] }], [bx(ns ? .3 : 1.02, .1, ns ? 1.02 : .3), '#5f3f2c', { p: [0, .05, 0] }]); }
    else { a.push([bx(.95, .74, .95), '#6e4a3c', { p: [0, .37, 0] }]); for (let c = 0; c < 3; c++) for (let i = 0; i < 2; i++) a.push([bx(.47, .19, 1), ['#8c4a38', '#985844', '#7c4133', '#a06650'][r() * 4 | 0], { p: [(i ? .25 : -.25) + (c % 2 ? .06 : -.06), .12 + c * .235, 0] }], [bx(1, .19, .47), ['#874736', '#925340', '#7a3f31'][r() * 3 | 0], { p: [0, .121 + c * .235, i ? .25 : -.25] }]); for (let i = 0; i < 4; i++) a.push([bx(ns ? 1.06 : .235, .13, ns ? .235 : 1.06), ['#83503f', '#8f5e4b', '#76463a', '#98695a'][r() * 4 | 0], { p: ns ? [0, .79, -.375 + i * .25] : [-.375 + i * .25, .79, 0] }]); a.push([bx(1, .1, 1), '#5f4236', { p: [0, .775, 0] }]); }
  } else {
    const h = front ? .5 : .86; a.push([bx(1, h, 1), '#6d6f73', { p: [0, h / 2, 0] }]); for (let c = 0; c < (front ? 2 : 3); c++) { const o = c % 2 ? .18 : -.12, g = ['#8d8e90', '#9b9b9a', '#7f8184', '#a5a4a0']; a.push([bx(.58, .25, 1.03), g[r() * 4 | 0], { p: [-.21 + o, .14 + c * .285, 0] }], [bx(.36, .25, 1.03), g[r() * 4 | 0], { p: [.3 + o * .9, .14 + c * .285, 0] }], [bx(1.03, .25, .5), g[r() * 4 | 0], { p: [0, .139 + c * .285, .24] }]); }
    a.push([bx(1.08, .09, 1.08), '#a9a8a2', { p: [0, h + .03, 0] }]); if (odd) a.push([bx(.72, .36, .72), '#92938f', { p: [0, h + .25, 0], c2: '#b1b0a9' }], [bx(.8, .08, .8), '#b8b7af', { p: [0, h + .46, 0] }]);
  }
  return a;
}
// ── 바깥 풍경에 세우는 집과 건물
export const HOUSE = {
  1: r => { const a = [[box(3.4, 1.3, 2.2, .04), '#e8dcc3', { p: [0, .85, 0] }], [box(3.7, .3, 2.5, .04), '#8a7e6b', { p: [0, .15, 0] }], ...[-1.65, -.55, .55, 1.65].map(x => [bx(.16, 1.4, .16), '#5e3d2a', { p: [x, .85, 1.08] }]), [bx(.85, .85, .06), '#d9c7a0', { p: [0, .8, 1.13] }], [bx(.05, .85, .08), '#5e3d2a', { p: [0, .8, 1.15] }], [bx(.6, .45, .06), '#d9c7a0', { p: [1.1, .95, 1.13] }]]; for (const s of [1, -1]) { a.push([bx(4.5, .12, 1.9), '#343e3e', { p: [0, 1.98, s * .82], r: [s * .55, 0, 0], c2: '#566260' }]); for (let i = 0; i < 12; i++) a.push([cyl(.07, .07, 1.9, 5), '#465150', { p: [-2.05 + i * .373, 2.05, s * .82], r: [PI / 2 + s * .55, 0, 0] }]); } a.push([box(4.6, .22, .26, .08), '#2a3333', { p: [0, 2.5, 0] }], [box(.3, .3, .3, .08), '#2a3333', { p: [-2.25, 2.62, 0] }], [box(.3, .3, .3, .08), '#2a3333', { p: [2.25, 2.62, 0] }]); return a; },
  2: r => { const a = [[box(4.2, 2.4, 2.6, .03), '#8f4a34', { p: [0, 1.2, 0], c2: '#a55c42' }], [bx(4.3, .16, 2.7), '#9d9384', { p: [0, 2.42, 0] }], [cyl(.24, .34, 4.4, 10), '#7d4030', { p: [1.5, 2.2, -.6] }], [cyl(.28, .28, .2, 10), '#c9bda8', { p: [1.5, 4.3, -.6] }]]; for (let i = 0; i < 4; i++) a.push([bx(.55, .95, .06), '#2d3b40', { p: [-1.5 + i, 1.35, 1.31] }], [bx(.65, .08, .12), '#b3a996', { p: [-1.5 + i, .84, 1.32] }]); for (let i = 0; i < 3; i++) a.push([bx(1.3, .7, 2.6), '#6b7a78', { p: [-1.4 + i * 1.4, 2.7, 0], r: [0, 0, .45] }]); return a; },
  3: r => { const h = 3.6 + r() * 1.4, a = [[cyl(1.05, 1.2, h, 12), '#777a7e', { p: [0, h / 2, 0], c2: '#97989a' }], [cyl(1.3, 1.1, .4, 12), '#8d8e8f', { p: [0, h + .1, 0] }], [cone(1.4, 1.9, 12), '#7a2a22', { p: [0, h + 1.5, 0], c2: '#a5432f' }], [bx(.28, .7, .1), '#23292e', { p: [0, h * .62, 1.1] }]]; for (let i = 0; i < 8; i++) { const t = i / 8 * 2 * PI; a.push([bx(.34, .34, .34), '#9b9c9b', { p: [Math.cos(t) * 1.18, h + .42, Math.sin(t) * 1.18], r: [0, -t, 0] }]); } return a; },
};
// ── 바깥 땅 무늬
export function field(x, S, K, r) { x.fillStyle = K.grass; x.fillRect(0, 0, S, S); for (let i = 0; i < 120; i++) { x.fillStyle = i % 3 ? K.blade[0] : K.path; x.globalAlpha = .1; x.beginPath(); x.ellipse(r() * S, r() * S, 40 + r() * 60, 20 + r() * 30, r() * 3, 0, 7); x.fill(); } x.lineCap = 'round'; for (let i = 0; i < 2600; i++) { const a = r() * S, b = r() * S; x.globalAlpha = .6; x.strokeStyle = K.blade[r() * 3 | 0]; x.lineWidth = 2 + r() * 1.5; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - .5) * 9, b - 5 - r() * 9); x.stroke(); } x.globalAlpha = 1; }
// ── 방바닥 재료
const FLOOR = { 놀이터: 'sand', 도서관: 'wood', 학교: 'wood', 복도: 'wood', 집: 'wood', 쉼터: 'mat', 급식소: 'tile', 방송실: 'tile', 경비실: 'tile', 공장: 'slab', 창고: 'slab', 공사장: 'slab', 밭: 'soil', 냇가: 'none', 광장: 'stone', 성: 'stone' };
const BASE = { sand: '#dcc594', wood: '#a9794a', mat: '#b9aa6c', tile: '#c6c2b1', slab: '#8d8a83', soil: '#6d4a31', stone: '#aca797' };
function floor(x, n, i, z, U, r) {
  const k = FLOOR[n] || 'tile', X = i * U, Z = z * U, sh = (a, c = '40,28,18') => `rgba(${c},${a})`; if (k == 'none') return; x.fillStyle = BASE[k]; x.fillRect(X, Z, U + 1, U + 1);
  if (k == 'wood') { for (let j = 0; j < 4; j++) { const h = U / 4, y = Z + j * h; x.fillStyle = r() < .5 ? sh(r() * .14) : sh(r() * .12, '255,226,180'); x.fillRect(X, y, U, h); x.fillStyle = sh(.34); x.fillRect(X, y, U, 1.6); if ((i * 7 + j * 3 + z) % 3 == 0) x.fillRect(X + (j * 23 % U), y, 1.8, h); x.strokeStyle = sh(.1); x.lineWidth = 1; x.beginPath(); x.moveTo(X, y + h * .5); x.bezierCurveTo(X + U * .3, y + h * .3, X + U * .6, y + h * .7, X + U, y + h * .5); x.stroke(); } }
  else if (k == 'tile') { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { x.fillStyle = (a + b + i * 0) % 2 ? sh(.13, '31,72,76') : sh(.05); x.fillRect(X + a * U / 2 + 1, Z + b * U / 2 + 1, U / 2 - 2, U / 2 - 2); } }
  else if (k == 'mat') { for (let j = 0; j < 16; j++) { x.fillStyle = sh(j % 2 ? .1 : .02); x.fillRect(X, Z + j * U / 16, U, U / 16); } if (i % 2 == 0) { x.fillStyle = '#3d5a4c'; x.fillRect(X, Z, 5, U); } }
  else if (k == 'slab') { x.fillStyle = sh(r() * .1); x.fillRect(X, Z, U, U); x.fillStyle = sh(.3); if (i % 2 == 0) x.fillRect(X, Z, 2, U); if (z % 2 == 0) x.fillRect(X, Z, U, 2); if (r() < .3) { x.fillStyle = sh(.1); x.beginPath(); x.ellipse(X + r() * U, Z + r() * U, 8 + r() * 16, 6 + r() * 9, 0, 0, 7); x.fill(); } }
  else if (k == 'soil') { for (let j = 0; j < 2; j++) { const y = Z + j * U / 2; x.fillStyle = sh(.4); x.fillRect(X, y, U + 1, U * .16); x.fillStyle = sh(.2, '255,214,160'); x.fillRect(X, y + U * .2, U + 1, U * .1); } for (let j = 0; j < 7; j++) { x.fillStyle = sh(.3); x.fillRect(X + r() * U, Z + r() * U, 3, 2); } }
  else if (k == 'stone') { const o = z % 2 * U * .5; x.fillStyle = sh(r() * .16); x.fillRect(X - o + 1, Z + 1, U - 2, U - 2); x.fillStyle = sh(.32); x.fillRect(X, Z, U, 2); x.fillRect(X + (o || 0), Z, 2, U); }
  else if (k == 'sand') { for (let j = 0; j < 16; j++) { x.fillStyle = r() < .5 ? sh(.13) : sh(.35, '255,246,220'); x.fillRect(X + r() * U, Z + r() * U, 2, 2); } x.strokeStyle = sh(.07); x.lineWidth = 2; for (let j = 0; j < 3; j++) { x.beginPath(); x.moveTo(X, Z + j * U / 3 + 6); x.quadraticCurveTo(X + U / 2, Z + j * U / 3 + 11, X + U, Z + j * U / 3 + 6); x.stroke(); } }
}
// ── 놀이판 땅 한 장
export function ground(x, U, w, L, ST, K, r, near, split) {
  const g = w.g, W = g.w, H = g.h, C = (i, z) => g.get(i, z), solidAt = (i, z) => i < 0 || z < 0 || i >= W || z >= H || C(i, z) == '#';
  x.fillStyle = K.path; x.fillRect(0, 0, W * U, H * U);
  // 넓은 얼룩, 결, 잔돌
  for (let i = 0; i < W * H * .5; i++) { x.fillStyle = K.grit[r() * 2 | 0]; x.globalAlpha = .1; x.beginPath(); x.ellipse(r() * W * U, r() * H * U, 30 + r() * 80, 14 + r() * 34, r() * .6 - .3, 0, 7); x.fill(); } x.globalAlpha = 1;
  if (ST == 3) for (let z = 0; z < H * 1.25; z++) for (let i = -1; i < W; i++) { const h = U * .8, o = z % 2 * U * .5 + (z * 13 % 7) * 2, v = r(); x.fillStyle = v < .5 ? `rgba(38,42,50,${.06 + v * .3})` : `rgba(226,224,214,${(v - .5) * .34})`; x.fillRect(i * U + o + 2, z * h + 2, U - 4, h - 4); x.fillStyle = 'rgba(30,34,42,.36)'; x.fillRect(i * U + o - 1, z * h, 3, h); x.fillRect(i * U + o, z * h - 1, U, 3); }
  if (ST == 2) { x.fillStyle = 'rgba(50,40,32,.3)'; for (let i = 0; i < W; i += 4) x.fillRect(i * U, 0, 3, H * U); for (let z = 0; z < H; z += 4) x.fillRect(0, z * U, W * U, 3); x.strokeStyle = 'rgba(50,40,32,.28)'; x.lineWidth = 1.6; for (let i = 0; i < 16; i++) { let a = r() * W * U, b = r() * H * U; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 7; k++) x.lineTo(a += (r() - .5) * 50, b += r() * 26); x.stroke(); } }
  for (let i = 0; i < W * H * (ST == 1 ? 26 : 12); i++) { x.fillStyle = K.grit[r() * 3 | 0]; x.globalAlpha = .28 + r() * .4; const q = 1.2 + r() * (r() < .08 ? 5 : 2); x.fillRect(r() * W * U, r() * H * U, q, q * .8); } x.globalAlpha = 1;
  // 담 밑 풀
  const blade = (a, b, k) => { x.strokeStyle = K.blade[r() * 3 | 0]; x.lineWidth = 2 + r() * 1.6; x.globalAlpha = .85; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - .5) * 10 * k, b - (6 + r() * 9) * k); x.stroke(); x.globalAlpha = 1; };
  for (let z = 0; z < H; z++) for (let i = 0; i < W; i++) { if (C(i, z) != '.') continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (solidAt(i + a, z + b)) for (let k = 0; k < (ST == 1 ? 9 : 4); k++) { const d = .5 - r() * r() * .32; blade((i + .5 + a * d + (b ? r() - .5 : 0)) * U, (z + .5 + b * d + (a ? r() - .5 : 0)) * U + 5, 1); } if (ST == 1 && r() < .1) { const a = (i + r()) * U, b = (z + r()) * U; for (let k = 0; k < 7; k++) blade(a + (r() - .5) * 22, b + (r() - .5) * 10, 1); } }
  for (let z = 0; z < H; z++) for (let i = 0; i < W; i++) { const k = g.zone(i, z) || near(g, i, z); if (k) floor(x, w.Z[k].n, i, z, U, r); }
  // 수레 바퀴 자국
  (L.carts || []).concat(...(L.acts || []).map(a => a.carts || [])).forEach(c => { x.lineCap = 'round'; for (const d of [-.34, .34]) { const v = Math.abs(c.p[0][0] - c.p[1][0]) < .1; x.beginPath(); c.p.forEach((q, i) => x[i ? 'lineTo' : 'moveTo']((q[0] + .5 + (v ? d : 0)) * U, (q[1] + .5 + (v ? 0 : d)) * U)); x.strokeStyle = 'rgba(52,38,26,.24)'; x.lineWidth = 13; x.stroke(); x.strokeStyle = 'rgba(40,28,20,.3)'; x.lineWidth = 4; x.setLineDash([5, 7]); x.stroke(); x.setLineDash([]); } });
  // 구역 금과 이름: 바닥에 칠한 페인트
  for (const k in w.Z) {
    const c = []; for (let z = 0; z < H; z++) for (let i = 0; i < W; i++) if (g.zone(i, z) == k) c.push([i, z]);
    split(c).forEach(q => {
      const slab = FLOOR[w.Z[k].n] == 'slab', S = new Set(q.map(a => a.join()));
      q.forEach(([a, b]) => [[0, -1, 0, 0, 1, 0], [0, 1, 0, 1, 1, 1], [-1, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 1]].forEach(e => { if (C(a + e[0], b + e[1]) != '.') return; const X = (a + e[2]) * U, Z = (b + e[3]) * U, X2 = (a + e[4]) * U, Z2 = (b + e[5]) * U, ix = -e[0] * 5, iz = -e[1] * 5; x.lineCap = 'butt'; x.lineWidth = 10; x.strokeStyle = slab ? '#d8a62c' : '#f0e7d2'; x.globalAlpha = .92; x.beginPath(); x.moveTo(X + ix, Z + iz); x.lineTo(X2 + ix, Z2 + iz); x.stroke(); if (slab) { x.strokeStyle = '#22292a'; x.setLineDash([U / 8, U / 8]); x.stroke(); x.setLineDash([]); } x.globalAlpha = 1; }));
      if (q.length < 6) return; let best = null; const zs = q.map(a => a[1]), mz = (Math.min(...zs) + Math.max(...zs)) / 2;
      for (let z = Math.min(...zs); z <= Math.max(...zs); z++) { let n = 0; for (let i = 0; i <= W; i++) { if (S.has(i + ',' + z)) { n++; continue; } if (n) { const s = Math.min(n, 7) - Math.abs(z - mz) * .55 - (C(i - 1, z + 1) == '#' ? 1.2 : 0); if (!best || s > best.s) best = { s, x: i - n / 2, z: z + .5, n }; } n = 0; } }
      const t = w.Z[k].n; x.textAlign = 'center'; x.textBaseline = 'middle'; let sz = U * 1.02; do x.font = `${sz}px BHS`; while (x.measureText(t).width > best.n * U * .86 && --sz > 20); const dark = /wood|soil|slab/.test(FLOOR[t]); x.fillStyle = dark ? 'rgba(244,234,212,.74)' : 'rgba(31,42,42,.56)'; x.fillText(t, best.x * U, best.z * U + 3);
      // 칠이 벗겨진 자국
      x.globalAlpha = .5; for (let i = 0; i < 40; i++) { x.fillStyle = BASE[FLOOR[t]] || K.path; x.fillRect((best.x + (r() - .5) * t.length * 1.05) * U, (best.z + (r() - .5) * .9) * U, 2 + r() * 5, 1.5); } x.globalAlpha = 1;
    });
  }
  // 떨어진 잎
  (L.props || []).filter(p => p[0] == 'tree').forEach(p => { for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = r() * r() * 3 * U; x.fillStyle = K.leaf[r() * 3 | 0]; x.globalAlpha = .8; x.beginPath(); x.ellipse((p[1] + .5) * U + Math.cos(a) * d, (p[2] + .5) * U + Math.sin(a) * d, 4, 2.6, r() * 3, 0, 7); x.fill(); } x.globalAlpha = 1; });
  const dark = new Set(); (L.props || []).forEach(p => { const [a, b] = SIZE[p[0]] || [1, 1]; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) dark.add(p[1] + i + ',' + (p[2] + j)); }); w.boards.forEach(b => { if (b.off) return; const G = x.createLinearGradient(0, (b.z - .7) * U, 0, (b.z + .6) * U); G.addColorStop(0, 'rgba(28,30,40,0)'); G.addColorStop(.5, 'rgba(28,30,40,.42)'); G.addColorStop(1, 'rgba(28,30,40,0)'); x.fillStyle = G; x.fillRect((b.x - 2.8) * U, (b.z - .7) * U, 5.6 * U, 1.3 * U); });
  // 닿은 자리 그늘: 담과 물건 둘레를 어둡게
  for (let z = 0; z < H; z++) for (let i = 0; i < W; i++) { const c = C(i, z); if (c == '#') continue; const D = U * .5, sh = (x0, y0, x1, y1, a, b, w1, h1, k) => { const G = x.createLinearGradient(x0, y0, x1, y1); G.addColorStop(0, `rgba(28,30,40,${k})`); G.addColorStop(.35, `rgba(28,30,40,${k * .38})`); G.addColorStop(1, 'rgba(28,30,40,0)'); x.fillStyle = G; x.fillRect(a, b, w1, h1); }, X = i * U, Z = z * U; if (solidAt(i, z - 1)) sh(0, Z, 0, Z + D, X, Z, U, D, .55); if (solidAt(i, z + 1)) sh(0, Z + U, 0, Z + U - D * .6, X, Z + U - D * .6, U, D * .6, .4); if (solidAt(i - 1, z)) sh(X, 0, X + D, 0, X, Z, D, U, .5); if (solidAt(i + 1, z)) sh(X + U, 0, X + U - D, 0, X + U - D, Z, D, U, .5); if (c == ',' || dark.has(i + ',' + z)) { const G = x.createRadialGradient(X + U / 2, Z + U / 2, U * .2, X + U / 2, Z + U / 2, U * .85); G.addColorStop(0, 'rgba(28,30,40,.5)'); G.addColorStop(1, 'rgba(28,30,40,0)'); x.fillStyle = G; x.fillRect(X - U * .4, Z - U * .4, U * 1.8, U * 1.8); } }
}
