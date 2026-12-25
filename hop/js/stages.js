// 다섯 마당의 스테이지와, 악어·보석을 놓고 길이 있는지 확인하는 일
import { rng, lcm, factors, and, J } from './num.js';

const S = (n, N, hand, friends, crocs, tip, o = {}) => ({ n, N, hand, friends, crocs, tip, ...o });
const B = (n, hand, hp, zap, tip, o = {}) => ({ n, N: 300, hand, friends: [], crocs: 0, tip, boss: { hp, zap }, ...o });
// S(이름, 도착 돌, 신발, 친구가 있는 돌, 악어 수, 한마디) · B(이름, 신발, 대장 체력, 번개를 부르는 수, 한마디) · offer: 출발 전에 고를 신발
export const WORLDS = [
  { id: 'spring', n: '봄 시내', sub: '약수와 배수', learn: '4×3=12예요. 그래서 12는 4의 <b>배수</b>이고, 4는 12의 <b>약수</b>예요. 신발은 자기 배수인 돌에서만 힘이 나요.', L: [
    S('첫 배달', 15, [3], [9], 0, '신발에 적힌 수만큼 앞으로 뛰어요. 파도가 오기 전에 깃발까지 가요!'),
    S('두 켤레', 24, [2, 3], [9, 16], 1, '신발은 자기 배수인 돌에서만 힘이 나요. 9번 돌에서 2칸 신발을 신으면 미끄러져요.'),
    S('다섯 칸 신발', 30, [2, 5], [15, 22], 2, '10번, 20번 돌에서는 두 신발이 모두 힘이 나요.'),
    S('악어 조심', 36, [3, 4], [9, 20, 28], 3, '악어가 있는 돌은 뛰어넘어요. 맨발은 어느 돌에서나 한 칸을 가요.'),
    B('도깨비 감투', [2, 3], 5, [5, 3, 4], '종이 놓인 돌에 서면 도깨비가 물러나요. 번개가 칠 돌은 피해요!') ] },
  { id: 'summer', n: '여름 연못', sub: '배수 찾기', learn: '한 수의 <b>배수</b>는 1배, 2배, 3배…로 끝없이 이어져요. 나누어 보아서 나머지가 없으면 배수예요.', L: [
    S('연꽃 사이로', 40, [4, 5], [8, 16, 35], 2, '4칸 신발과 5칸 신발이 함께 힘이 나는 돌은 어디일까요?'),
    S('일곱 칸 신발', 42, [2, 7], [10, 21, 36], 3, '7의 배수에 닿아야 7칸 신발을 신을 수 있어요.'),
    S('여덟 칸 신발', 48, [3, 8], [15, 40], 3, '3칸 신발로 가다가 8의 배수에서 크게 뛰어요.'),
    S('세 켤레', 60, [4, 5, 6], [15, 28, 54], 4, '신발이 세 켤레예요. 약수가 많은 돌일수록 고를 길이 많아요.'),
    B('성난 감투', [3, 4, 5], 6, [4, 3, 5], '종은 두 신발이 모두 밟는 돌에 놓여요.') ] },
  { id: 'autumn', n: '가을 강', sub: '공약수', learn: '두 수의 약수에 모두 들어 있는 수가 <b>공약수</b>예요. 그 가운데 가장 큰 <b>최대공약수</b> 신발이 가장 빨라요.', L: [
    S('신발 고르기', 36, [2], [12, 24], 1, '친구들의 번호를 보고 모두 만날 수 있는 가장 큰 신발을 골라 와요.', { offer: [12, 9, 5] }),
    S('낙엽 배달', 54, [2], [18, 27, 45], 2, '27번 돌에 2칸 신발만으로는 설 수 없어요.', { offer: [6, 9, 4] }),
    S('해 지기 전에', 60, [3], [24, 36], 3, '24와 36의 공약수 가운데 가장 큰 수는 무엇일까요?', { offer: [8, 10, 12] }),
    S('큰 걸음', 90, [2], [30, 45, 75], 3, '30, 45, 75를 모두 나누어떨어지게 하는 수를 찾아요.', { offer: [9, 15, 10] }),
    B('낙엽 회오리', [2, 3], 7, [4, 6, 5], '종이 놓일 돌을 떠올리며 신발을 골라요.', { offer: [7, 8, 9] }) ] },
  { id: 'night', n: '달밤 호수', sub: '공배수', learn: '두 수의 배수에 모두 들어 있는 수가 <b>공배수</b>예요. 가장 작은 <b>최소공배수</b>를 알면 갈아 신을 돌을 미리 알 수 있어요.', L: [
    S('갈아 신는 돌', 48, [4, 6], [8, 18, 40], 3, '4와 6의 공배수 돌에서만 두 신발을 갈아 신을 수 있어요.'),
    S('달빛 배달', 72, [6, 8], [16, 42, 64], 4, '6과 8의 최소공배수는 얼마일까요?'),
    S('반딧불 길', 80, [4, 10], [30, 52, 70], 4, '갈아 신을 돌을 놓치면 한참을 더 가야 해요.'),
    S('부엉이의 시험', 90, [6, 9, 10], [27, 48, 80], 5, '6과 9는 18에서, 6과 10은 30에서 만나요.'),
    B('달밤의 감투', [4, 6], 7, [3, 4, 6, 8], '번개가 4의 배수에 치면 어디로 피할까요?') ] },
  { id: 'winter', n: '겨울 호수', sub: '섞어 달리기', learn: '한 신발로 여러 곳에 설 때에는 <b>최대공약수</b>를, 서로 다른 걸음이 만나는 곳을 찾을 때에는 <b>최소공배수</b>를 써요.', L: [
    S('얼음 위의 발자국', 72, [5, 8, 9], [16, 45, 63], 4, '40과 45와 72. 갈아 신을 돌을 기억해요.'),
    S('눈보라', 84, [4, 6, 7], [28, 54], 6, '28에서는 4와 7, 42에서는 6과 7이 만나요.'),
    S('한 켤레만 더', 96, [3], [32, 48, 80], 4, '32, 48, 80의 최대공약수를 찾아요.', { offer: [12, 16, 10] }),
    S('백 번째 돌', 100, [4, 6, 10, 15], [18, 45, 76], 6, '신발이 네 켤레예요. 30과 60에서 길이 크게 갈라져요.'),
    B('마지막 승부', [4, 6, 9], 8, [6, 4, 5, 9], '도깨비가 숨겨 둔 등불을 되찾아요!') ] },
];

// 각 돌까지 가는 가장 좋은 길: 맨발을 적게, 그다음 뛰는 횟수를 적게. 친구를 건너뛰거나 악어를 밟는 길은 뺀다
export function route(s, hand = s.hand, start = 0) {
  const best = Array(s.N + 1).fill(null); best[start] = { c: 0, prev: -1, k: 0 };
  for (let p = start; p < s.N; p++) { const b = best[p]; if (!b) continue;
    for (const k of [1, ...hand]) { const q = p + k; if (p % k || q > s.N || s.crocs.has(q) || s.friends.some(f => f > p && f < q)) continue; const c = b.c + (k == 1 ? 100 : 1); if (!best[q] || c < best[q].c) best[q] = { c, prev: p, k }; } }
  if (!best[s.N]) return null; const path = []; for (let p = s.N; p != start; p = best[p].prev) path.unshift({ p: best[p].prev, k: best[p].k }); return { path, bare: path.filter(x => x.k == 1 && !hand.includes(1)).length };
}
const kmax = (d, hand) => [...hand, ...(d.offer || []).filter(k => d.friends.concat(d.N).every(f => f % k == 0)).slice(-1)];
export function build(d, seed = d.N * 7 + d.hand[0]) {
  if (d.boss) { const h = d.hand; return { ...d, crocs: new Set(), gems: new Map(), hand: [...h], pace: h.reduce((a, b) => a + b) / h.length }; }
  const r = rng(seed), hand = kmax(d, d.hand), s = { ...d, hand, crocs: new Set(), gems: new Map() }; let way = route(s);
  if (!way) return null; const lim = Math.max(way.bare, 1);
  for (let i = 0; i < 400 && s.crocs.size < d.crocs; i++) { const q = 3 + (r() * (d.N - 4) | 0); if (d.friends.includes(q) || s.crocs.has(q) || !hand.some(k => k > 1 && q % k == 0) || s.crocs.has(q - 1) || s.crocs.has(q + 1)) continue; s.crocs.add(q); const w = route(s); if (!w || w.bare > lim) s.crocs.delete(q); else way = w; }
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
    const d = { n: `${level + 1}번째 호수`, N, hand: [...hand], friends: [...fr].sort((a, b) => a - b), crocs: Math.min(9, 2 + level / 1.5 | 0) }; const w = route({ ...d, crocs: new Set() }); if (!w || w.bare > 2) continue; const s = build(d, seed + t); if (s) return { ...s, th: WORLDS[level % 5].id, tip: `${hand.map(k => k + '칸').join(', ')} 신발이에요. ${hand.length > 1 ? '어디에서 갈아 신을까요?' : '깃발까지 달려요!'}` };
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
  const all = [...d.friends, d.N], bad = all.filter(x => x % k); const top = d.offer.filter(x => all.every(f => f % x == 0)).at(-1); if (!top) return '';
  return k == top ? `${J(k, '은')} ${and(all)}의 공약수예요. 이 신발 하나로 모두 만나요!` : bad.length ? `${bad[0]}÷${J(k, '은')} 나누어떨어지지 않아요. ${k}칸 신발만으로는 ${bad[0]}번 돌에 설 수 없어요.` : `${k}칸 신발도 모두 만날 수 있어요. 더 큰 공약수 신발도 있어요.`;
}
export { factors, lcm };
