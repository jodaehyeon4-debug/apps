// 다섯 마당의 스테이지와, 악어·보석을 놓고 길이 있는지 확인하는 일
import { rng, lcm, factors, and, J } from './num.js';

const S = (n, N, hand, friends, crocs, tip, o = {}) => ({ n, N, hand, friends, crocs, tip, ...o });
const B = (n, hand, hp, zap, tip, o = {}) => ({ n, N: 300, hand, friends: [], crocs: 0, tip, boss: { hp, zap }, ...o });
// S(이름, 도착 돌, 신발, 친구가 있는 돌, 악어 수, 한마디) · B(이름, 신발, 대장 체력, 번개를 부르는 수, 한마디) · offer: 출발 전에 고를 신발
export const WORLDS = [
  { id: 'spring', n: '봄 시내', sub: '약수와 배수', learn: '4×3=12예요. 그래서 12는 4의 <b>배수</b>이고, 4는 12의 <b>약수</b>예요. 4 신발은 4의 배수인 돌에서만 뛸 수 있어요.', L: [
    S('첫 배달', 15, [3], [9], 0, '신발에 적힌 숫자만큼 뛰어요!'),
    S('두 켤레', 24, [2, 3], [9, 16], 1, '돌 번호가 신발 숫자로 딱 나누어떨어져야 뛸 수 있어요.'),
    S('다섯 칸 신발', 30, [2, 5], [15, 22], 2, '10번 돌과 20번 돌에서는 두 신발을 모두 쓸 수 있어요.'),
    S('악어 조심', 36, [3, 4], [9, 20, 28], 3, '악어가 있는 돌은 뛰어넘어요. 맨발은 어느 돌에서나 한 칸을 뛰어요.'),
    B('도깨비 감투', [2, 3], 4, [5, 3, 4], '종이 놓인 돌에서 다른 신발로 갈아 신고 뛰면 종이 울려요!') ] },
  { id: 'summer', n: '여름 연못', sub: '배수 찾기', learn: '한 수의 <b>배수</b>는 1배, 2배, 3배…로 끝없이 이어져요. 나누어 보아서 나머지가 없으면 배수예요.', L: [
    S('연꽃 사이로', 40, [4, 5], [8, 16, 35], 2, '초록 연잎은 오래 서 있으면 가라앉아요. 얼른 뛰어요!', { odd: ['lily', 4] }),
    S('일곱 칸 신발', 42, [2, 7], [10, 21, 36], 3, '7의 배수에 닿아야 7 신발을 쓸 수 있어요. 연잎에서는 미리 생각해 두고 뛰어요.', { odd: ['lily', 5] }),
    S('여덟 칸 신발', 48, [3, 8], [15, 40], 3, '3 신발로 가다가 8의 배수에서 크게 뛰어요.', { odd: ['lily', 6] }),
    S('세 켤레', 60, [4, 5, 6], [15, 28, 54], 4, '신발이 세 켤레예요. 약수가 많은 돌일수록 고를 길이 많아요.', { odd: ['lily', 9] }),
    B('대왕 악어', [3, 4, 5], 4, [4, 3, 5], '악어 떼가 무는 돌은 피하고, 종이 있는 돌에서 갈아 신어요!', { who: 12, name: '대왕 악어', hat: 2 }) ] },
  { id: 'autumn', n: '가을 강', sub: '공약수', learn: '두 수의 약수에 모두 들어 있는 수가 <b>공약수</b>예요. 그 가운데 가장 큰 <b>최대공약수</b> 신발이 가장 빨라요.', L: [
    S('신발 고르기', 84, [2], [12, 36, 60], 3, '회오리 돌을 밟으면 같은 칸 수만큼 한 번 더 날아가요!', { offer: [8, 12, 18], odd: ['gust', 1] }),
    S('낙엽 배달', 99, [2], [18, 27, 63], 4, '회오리를 타면 어디에 내릴지 미리 생각해요.', { offer: [18, 6, 9], odd: ['gust', 2] }),
    S('해 지기 전에', 96, [3], [24, 60, 84], 5, '신발 하나로 여러 친구를 만나려면 공약수를 찾아요.', { offer: [12, 18, 8], odd: ['gust', 2] }),
    S('큰 걸음', 150, [2], [30, 75, 105], 6, '회오리 돌에서는 같은 신발로 두 번 뛴 만큼 날아가요.', { offer: [10, 20, 15], odd: ['gust', 3] }),
    B('회오리 여우', [2, 3], 4, [{ o: 3 }, { o: 2 }, 5], '바람이 불 때에는 여우가 말한 수의 배수 돌만 안전해요!', { offer: [7, 8, 9], who: 6, name: '회오리 여우', hat: 3 }) ] },
  { id: 'night', n: '달밤 호수', sub: '공배수', learn: '두 수의 배수에 모두 들어 있는 수가 <b>공배수</b>예요. 가장 작은 <b>최소공배수</b>를 알면 갈아 신을 돌을 미리 알 수 있어요.', L: [
    S('갈아 신는 돌', 48, [4, 6], [8, 18, 40], 3, '깜깜해서 먼 돌의 번호가 안 보여요. 지금 번호에 신발 숫자를 더해 보세요.', { dark: 1 }),
    S('달빛 배달', 72, [6, 8], [16, 42, 64], 4, '6 신발과 8 신발을 모두 쓸 수 있는 돌은 몇 번일까요?', { dark: 1 }),
    S('반딧불 길', 80, [4, 10], [30, 52, 70], 4, '갈아 신을 돌을 놓치면 한참을 더 가야 해요.', { dark: 1 }),
    S('부엉이의 시험', 90, [6, 9, 10], [27, 48, 80], 5, '6과 9는 18에서, 6과 10은 30에서 만나요.', { dark: 1 }),
    B('번개 용', [4, 6], 4, [[4, 9], 6, [6, 5], 4], '번개가 두 수의 배수에 한꺼번에 떨어져요!', { who: 15, name: '번개 용', hat: 0 }) ] },
  { id: 'winter', n: '겨울 호수', sub: '섞어 달리기', learn: '한 신발로 여러 곳에 설 때에는 <b>최대공약수</b>를, 서로 다른 걸음이 만나는 곳을 찾을 때에는 <b>최소공배수</b>를 써요.', L: [
    S('얼음 위의 발자국', 72, [5, 8, 9], [16, 45, 63], 4, '얼음 돌을 밟으면 한 칸 더 미끄러져요. 번호가 바뀌니까 조심해요!', { odd: ['ice', 3] }),
    S('눈보라', 84, [4, 6, 7], [28, 54], 6, '28에서는 4와 7, 42에서는 6과 7이 만나요.', { odd: ['ice', 4] }),
    S('한 켤레만 더', 144, [3], [32, 80, 112], 6, '큰 신발로 달리다가 얼음을 만나면 번호가 하나 바뀌어요.', { offer: [20, 16, 8], odd: ['ice', 3] }),
    S('백 번째 돌', 100, [4, 6, 10, 15], [18, 45, 76], 6, '신발이 네 켤레예요. 30과 60에서 길이 크게 갈라져요.', { keep: [30, 60], odd: ['ice', 6] }),
    B('돌아온 감투', [4, 6, 9], 5, [6, { o: 4 }, [4, 9], 5, { o: 6 }], '지금까지 만난 공격이 모두 나와요. 마지막 승부!', { who: 23, name: '돌아온 감투', hat: 8 }) ] },
];

// 한 번 뛰면 밟게 되는 돌들. 회오리(gust)는 같은 칸 수만큼 한 번 더, 얼음(ice)은 한 칸 더 보낸다
export function flow(s, p, k) { const a = [p + k]; for (; ;) { const q = a.at(-1), o = s.odd?.get(q), n = o == 'gust' ? k : o == 'ice' ? 1 : 0; if (!n || q + n > s.N) return a; a.push(q + n); } }
// 번개가 칠 돌: 수면 그 배수, [a, b]면 두 수의 배수 모두, {o: 수}면 그 배수만 안전하다
export const danger = (z, p) => p > 0 && (z.o ? p % z.o != 0 : [].concat(z).some(m => p % m == 0));
// 각 돌까지 가는 가장 좋은 길: 맨발을 적게, 그다음 뛰는 횟수를 적게. 친구를 건너뛰거나 악어를 밟는 길은 뺀다
export function route(s, hand = s.hand, start = 0) {
  const best = Array(s.N + 1).fill(null); best[start] = { c: 0, prev: -1, k: 0 };
  for (let p = start; p < s.N; p++) { const b = best[p]; if (!b) continue;
    for (const k of [1, ...hand]) { if (p % k || p + k > s.N) continue; const f = flow(s, p, k), q = f.at(-1); if (f.some(x => s.crocs.has(x)) || s.friends.some(x => x > p && x < q && !f.includes(x))) continue; const c = b.c + (k == 1 ? 100 : 1); if (!best[q] || c < best[q].c) best[q] = { c, prev: p, k }; } }
  if (!best[s.N]) return null; const path = []; for (let p = s.N; p != start; p = best[p].prev) path.unshift({ p: best[p].prev, k: best[p].k }); return { path, bare: path.filter(x => x.k == 1 && !hand.includes(1)).length };
}
const kmax = (d, hand) => [...hand, ...(d.offer || []).filter(k => d.friends.concat(d.N).every(f => f % k == 0)).sort((a, b) => a - b).slice(-1)];
export function build(d, seed = d.N * 7 + d.hand[0]) {
  if (d.boss) { const h = d.hand; return { ...d, crocs: new Set(), gems: new Map(), hand: [...h], pace: h.reduce((a, b) => a + b) / h.length }; }
  const r = rng(seed), hand = kmax(d, d.hand), s = { ...d, hand, crocs: new Set(), gems: new Map(), odd: new Map() }; let way = route(s);
  if (!way) return null; const lim = Math.max(way.bare, 1);
  // 한 신발로만 달리는 길에는 악어를 세워서, 갈아 신어야 지나갈 수 있게 한다
  if (d.crocs > 1 && !d.offer && !d.easy) for (const k of [...hand].reverse()) { const pure = []; for (let q = k * 2; q < d.N - 1; q += k) pure.push(q); let n = 0; for (let i = 0; i < 60 && n < Math.min(3, d.crocs) && pure.length; i++) { const q = pure.splice(r() * pure.length | 0, 1)[0]; if (d.friends.includes(q) || d.keep?.includes(q) || s.crocs.has(q - 1) || s.crocs.has(q + 1)) continue; if (s.crocs.has(q)) { n++; continue; } s.crocs.add(q); const w = route(s); if (!w || w.bare > lim) s.crocs.delete(q); else { way = w; n++; } } }
  for (let i = 0; i < 400 && s.crocs.size < d.crocs; i++) { const q = 3 + (r() * (d.N - 4) | 0); if (d.friends.includes(q) || d.keep?.includes(q) || s.crocs.has(q) || !hand.some(k => k > 1 && q % k == 0) || s.crocs.has(q - 1) || s.crocs.has(q + 1)) continue; s.crocs.add(q); const w = route(s); if (!w || w.bare > lim) s.crocs.delete(q); else way = w; }
  // 새 장치: 회오리와 얼음은 되도록 가장 좋은 길 위에 놓이게 한다
  const [ot, on] = d.odd || []; for (let i = 0; i < 500 && s.odd.size < on; i++) { const on2 = way.path.map(x => x.p).filter(p => p > 2), q = i < 250 ? on2[r() * on2.length | 0] : 3 + (r() * (d.N - 6) | 0); if (!q || q > d.N - 3 || d.friends.includes(q) || s.crocs.has(q) || s.odd.has(q) || !hand.some(k => q % k == 0)) continue; s.odd.set(q, ot); const w = route(s); if (!w || w.bare > lim || ot != 'lily' && i < 250 && !w.path.some(x => flow(s, x.p, x.k).includes(q))) s.odd.delete(q); else way = w; }
  const put = (q, v) => { if (q > 1 && q < d.N && !d.friends.includes(q) && !s.crocs.has(q)) s.gems.set(q, v); };
  way.path.forEach(x => put(x.p, 1)); for (let i = 0; i < d.N / 8; i++) { const q = 2 + (r() * d.N | 0); if (hand.some(k => q % k == 0)) put(q, 1); }
  // 갈아 신는 돌에는 큰 보석
  way.path.forEach((x, i) => { const a = way.path[i - 1]; if (a && a.k != x.k && a.k > 1 && x.k > 1) put(x.p, 3); });
  return { ...s, hand: [...d.hand], way, pace: d.N / way.path.length };
}
// 끝없는 호수: 지금 가진 신발로 갈 수 있는 새 호수를 만든다
export function wild(level, hand, seed) {
  const r = rng(seed); for (let t = 0; t < 300; t++) {
    const N0 = Math.min(100, 30 + level * 7) + (r() * 10 | 0), k = hand[r() * hand.length | 0], N = Math.min(100, N0 - N0 % k); if (N < 20) continue;
    const free = { N, hand, friends: [], crocs: new Set() }, nf = 2 + (level > 3), fr = new Set();
    let p = 0, last = 0; const path = []; while (p < N) { const o = hand.filter(k => p % k == 0 && p + k <= N); let k2 = o[r() * o.length | 0]; if (!k2) k2 = 1; p += k2; path.push(p); if (++last > 90) break; }
    const c = path.filter(q => q > 5 && q < N - 2); for (let i = 0; i < nf && c.length; i++) fr.add(c.splice(r() * c.length | 0, 1)[0]);
    const d = { n: `${level + 1}번째 호수`, N, hand: [...hand], friends: [...fr].sort((a, b) => a - b), crocs: Math.min(9, 2 + level / 1.5 | 0), easy: level < 5 }; const w = route({ ...d, crocs: new Set() }); if (!w || w.bare > 2) continue; const g = [null, ['lily', 3 + level / 2 | 0], ['gust', 1 + level / 6 | 0], null, ['ice', 2 + level / 5 | 0]][level % 5]; if (g) d.odd = g; if (level % 5 == 3) d.dark = 1; const s = build(d, seed + t); if (s) return { ...s, th: WORLDS[level % 5].id, tip: ['어디에서 신발을 바꿀까요?', '연잎은 오래 서 있으면 가라앉아요!', '회오리를 타면 같은 칸 수만큼 한 번 더 날아가요!', '깜깜해요. 지금 번호에 신발 숫자를 더해 보세요.', '얼음 돌에서는 한 칸 더 미끄러져요!'][level % 5] };
  }
  return build({ n: `${level + 1}번째 호수`, N: hand[0] * 6, hand: [...hand], friends: [], crocs: 0, tip: '' });
}
// 끝없는 호수에서 고르는 카드
export function cards(hand, seed) {
  const r = rng(seed), out = [], pool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].filter(k => !hand.includes(k)); while (out.length < 2 && pool.length) out.push({ t: 'shoe', k: pool.splice(r() * pool.length | 0, 1)[0] });
  out.push([{ t: 'heart' }, { t: 'bare' }, { t: 'slow' }, { t: 'shield' }][r() * 4 | 0]); return out;
}
// 신발을 고른 까닭 풀이
export function whyOffer(d, k) {
  const all = [...d.friends, d.N], bad = all.filter(x => x % k); const top = d.offer.filter(x => all.every(f => f % x == 0)).sort((a, b) => a - b).at(-1); if (!top) return '';
  return k == top ? `${J(k, '은')} ${and(all)}의 공약수예요. 이 신발 하나로 모두 만나요!` : bad.length ? `${J(bad[0], '은')} ${k}의 배수가 아니에요. ${k}칸 신발만으로는 ${bad[0]}번 돌에 설 수 없어요.` : `${k}칸 신발도 모두 만날 수 있어요. 더 큰 공약수 신발도 있어요.`;
}
export { factors, lcm };
