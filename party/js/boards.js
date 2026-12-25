// 보드판 세 곳: 길, 땅 모양, 칸 종류
import { rnd } from './gfx.js';
const cat = (p, n, closed) => { const f = []; const m = p.length, at = i => closed ? p[(i + m) % m] : p[Math.max(0, Math.min(m - 1, i))]; const S = closed ? m : m - 1; for (let i = 0; i < S; i++) for (let k = 0; k < 24; k++) { const t = k / 24, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), q = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); f.push([q(0), q(1)]); } if (!closed) f.push(p[m - 1]); else f.push(f[0]); const L = [0]; for (let i = 1; i < f.length; i++) L.push(L[i - 1] + Math.hypot(f[i][0] - f[i - 1][0], f[i][1] - f[i - 1][1])); const T = L.at(-1), o = []; for (let i = 0; i < n; i++) { const w = T * i / (closed ? n : n - 1); let j = 1; while (j < L.length - 1 && L[j] < w) j++; const t = (w - L[j - 1]) / (L[j] - L[j - 1] || 1); o.push([f[j - 1][0] + (f[j][0] - f[j - 1][0]) * t, f[j - 1][1] + (f[j][1] - f[j - 1][1]) * t]); } return o; };
// 큰길 하나와 샛길들. 샛길 = [나가는 칸, 들어오는 칸, 지나는 점들, 칸 수]
function make({ main, n, cuts, kinds, shops, crowns, warp = [] }) {
  const N = cat(main, n, true).map((p, i) => ({ x: p[0], z: p[1], k: 'b', nx: [(i + 1) % n] }));
  cuts.forEach(([a, b, pts, m]) => { const q = cat([[N[a].x, N[a].z], ...pts, [N[b].x, N[b].z]], m + 2, false).slice(1, -1); const s = N.length; q.forEach((p, i) => N.push({ x: p[0], z: p[1], k: 'b', nx: [i == q.length - 1 ? b : s + i + 1] })); N[a].nx.push(s); });
  N.forEach((o, i) => o.k = kinds[i % kinds.length]); N[0].k = 's'; shops.forEach(i => { N[i].shop = 1; N[i].k = 'b'; }); crowns.forEach(i => { N[i].cs = 1; if (N[i].k != 's') N[i].k = 'b'; }); warp.forEach(([a, b]) => { N[a].k = N[b].k = 'w'; N[a].to = b; N[b].to = a; }); return N;
}
const g = (x, z, a, b, s) => Math.exp(-((x - a) ** 2 + (z - b) ** 2) / s);
export const BOARDS = {
  forest: { n: '도토리 숲섬', d: '길이 넓고 샛길이 하나 있는 첫 번째 섬. 다람쥐가 선물을 줘요.', th: 'day', sea: 'water', song: 'board1', R: 19, col: ['#6fbf4a', '#a9df6a', '#d8f08f'], side: ['#8a5a3b', '#c98f5c'], path: '#f3dba4', deco: ['tree', 'tree', 'pine', 'mush', 'flower', 'flower', 'rock'],
    h: (x, z) => g(x, z, -7, -9, 30) * 2.2 + g(x, z, 9, -3, 26) * 1.5, out: t => 1 + .07 * Math.sin(t * 3 + 1) + .04 * Math.sin(t * 7),
    N: make({ main: [[0, 12.5], [8, 11], [13.5, 5.5], [13, -2], [9.5, -8.5], [2, -11.5], [-6, -11], [-12.5, -6.5], [-13.5, .5], [-10, 5], [-8.5, 9.8]], n: 32, cuts: [[6, 20, [[8, 2.2], [2.5, .2], [-3, -2], [-7.5, -4.5]], 8]], kinds: 'bbrbebibbvbrbblbebrbibbc'.split(''), shops: [4, 17, 35], crowns: [8, 13, 19, 25, 29, 37], warp: [] }),
    ev: ['gift', 'wind', 'party'] },
  snow: { n: '눈꽃 산', d: '꼭대기까지 빙글빙글. 눈사태가 나면 산에 있던 모두가 아래로!', th: 'snow', sea: 'ice', song: 'board2', R: 19, col: ['#cfe6f6', '#f1f9ff', '#ffffff'], side: ['#6f8fb5', '#a9c8e6'], path: '#ffe3a8', deco: ['pine', 'pine', 'pine', 'snowman', 'rock', 'crystal'],
    h: (x, z) => g(x, z, 0, -3.5, 46) * 7.5, out: t => 1 + .06 * Math.sin(t * 5) + .03 * Math.sin(t * 9 + 2),
    N: make({ main: [[0, 13], [8, 12], [13.8, 6], [14.2, -2], [10, -10], [2, -13.4], [-7, -12.4], [-13.5, -6.5], [-14, 2], [-8.5, 10.5]], n: 34, cuts: [[4, 28, [[8.8, 3.6], [8.4, -6], [1, -9.6], [-6.6, -7.4], [-6.4, -2], [-1, -3.8], [3.4, -1.6], [2.2, 3], [-3, 4.4], [-7, 5.6]], 15]], kinds: 'bbrbeibbvbrbblbebcbibrb'.split(''), shops: [8, 22, 41], crowns: [11, 16, 26, 31, 43, 46], warp: [[13, 38]] }),
    ev: ['slide', 'gift', 'wind'] },
  lava: { n: '용암 놀이공원', d: '대포가 나를 어디로 쏠지 몰라요. 까마귀도 많고 대박도 많아요!', th: 'lava', sea: 'lava', song: 'board3', R: 19, col: ['#5d4a66', '#7d6688', '#a08bb0'], side: ['#33202f', '#5b3548'], path: '#ffc27a', deco: ['spike', 'spike', 'tent', 'flag', 'lamp', 'rock', 'cane'],
    h: (x, z) => g(x, z, -8, 2, 20) * 2 + g(x, z, 7, -6, 22) * 2.4, out: t => 1 + .09 * Math.sin(t * 4 + .5) + .04 * Math.sin(t * 11),
    N: make({ main: [[0, 13], [7, 12.4], [13.6, 7.4], [11, 1.8], [13.8, -4.6], [9.4, -11.4], [1, -10], [-6, -13], [-13, -8], [-10.4, -1.4], [-14, 4.6], [-8, 11.6]], n: 36, cuts: [[5, 14, [[9, 6], [5.6, 3], [6, -3]], 6], [20, 31, [[-5, -7], [-4.4, -1], [-6.2, 5]], 6]], kinds: 'brbecblbvbribebcbrblbeib'.split(''), shops: [9, 25, 38], crowns: [7, 12, 18, 23, 29, 34], warp: [[16, 33]] }),
    ev: ['cannon', 'volcano', 'party'] },
};
for (const k in BOARDS) { const b = BOARDS[k]; b.id = k; b.y = (x, z) => { const r = Math.hypot(x, z) / b.R; return b.h(x, z) * Math.max(0, Math.min(1, (1.05 - r) * 5)); }; b.N.forEach(o => o.y = b.y(o.x, o.z)); }
export const SP = { s: ['출발', '#ffffff'], b: ['파랑 칸', '#2f8bff'], r: ['빨강 칸', '#ff4d5e'], e: ['사건 칸', '#2fb65d'], i: ['물건 칸', '#ff8a1e'], l: ['대박 칸', '#ffc21f'], v: ['결투 칸', '#8d5bff'], c: ['까마귀 칸', '#3a3150'], w: ['두더지 굴', '#a5673f'] };
export const ITEMS = {
  dbl: ['주사위 두 개', '주사위를 두 개 굴려요.', 4], tri: ['주사위 세 개', '주사위를 세 개 굴려요!', 9], pick: ['골라 주사위', '1부터 8 가운데 원하는 수만큼 가요.', 6], swap: ['자리 바꿔!', '아무 친구와 자리를 바꿔요.', 5], steal: ['도둑 장갑', '도토리가 가장 많은 친구한테서 몰래 가져와요.', 7], trap: ['도토리 덫', '지금 칸에 덫을 놓아요. 밟은 친구가 8개를 줘요.', 4], comp: ['왕관 나침반', '가장 가까운 왕관 바로 앞으로 날아가요.', 14], cloud: ['먹구름', '지금 1등은 이번에 3칸까지만 갈 수 있어요.', 5],
};
export { rnd };
// from에서 to까지 몇 칸인지
export function dist(N, a, b) { const q = [[a, 0]], s = new Set([a]); while (q.length) { const [i, d] = q.shift(); if (i == b) return d; for (const j of N[i].nx) if (!s.has(j)) { s.add(j); q.push([j, d + 1]); } } return 99; }
