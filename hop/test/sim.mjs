// 모든 스테이지에 길이 있는지, 가상 학생이 얼마나 통과하는지 재기: node test/sim.mjs [판 수]
import { danger, flow, WORLDS, build, route, wild, cards, whyOffer } from '../js/stages.js'; import { Run } from '../js/run.js'; import { fresh, moves, play, think, linked } from '../js/duel.js'; import { lcm, J } from '../js/num.js';
const G = +process.argv[2] || 60; let bad = 0; const ok = (c, ...m) => { if (!c) { bad++; console.log('✗', ...m); } };
// 가상 학생: 한 번 뛸 때 think초쯤 생각하고, err만큼 신발을 잘못 고른다
export function student(s, hand, o, th, err) {
  const g = new Run(s, { hand, ...o }), H = g.hand; let wait = th; const next = () => {
    if (s.boss) { // 종까지의 길. 종 위에서는 온 신발과 다른 신발로 뛴다.
      if (g.p == g.bell) { const k = H.find(k => k != g.last && g.p % k == 0); if (k && !(g.zap && danger(g.zap, g.p + k))) return k; }
      // 번개가 칠 돌에 서 있으면 피한다
      const r = route({ N: g.bell, friends: [], crocs: new Set() }, H, g.p); let k = r?.path[0]?.k ?? 1; if (g.zap) { const ks = [...H, 1].filter(k => g.p % k == 0); if (danger(g.zap, g.p)) k = ks.find(k => !danger(g.zap, g.p + k)) ?? k; else if (danger(g.zap, g.p + k)) return 0; } return k; }
    const at = { ...s, crocs: g.crocs, friends: [...g.friends] }, r = route(at, H, g.p) || route({ ...at, friends: [] }, H, g.p) || route({ ...at, friends: [], crocs: new Set() }, H, g.p); return r?.path[0].k ?? 1; };
  while (!g.over && g.t < 400) { g.tick(1 / 30); g.ev.length = 0; if (g.air || g.stun > 0) continue; if ((wait -= 1 / 30) > 0) continue; let k = next(); if (Math.random() < err) k = H[Math.random() * H.length | 0]; if (!k) { wait = .3; continue; } const same = k == g.last; g.hop(k == 1 ? -1 : H.indexOf(k)); wait = (same ? .55 : 1) * th * (.5 + Math.random()); }
  return g;
}
WORLDS.forEach((w, i) => w.L.forEach((d, j) => {
  const s = build(d), tag = `${i + 1}-${j + 1} ${d.n}`; ok(s, tag, '길 없음'); if (!s) return; if (!d.boss) { const h = d.offer ? [...d.hand, d.offer.filter(k => [...d.friends, d.N].every(f => f % k == 0)).sort((a, b) => a - b).at(-1)] : d.hand; const r = route(s, h); ok(r && r.bare <= 1, tag, '맨발이 많이 필요함', r?.bare); if (s.crocs.size < d.crocs) console.log('  악어', s.crocs.size, '/', d.crocs); if (d.offer) d.offer.forEach(k => ok(whyOffer(d, k), '풀이')); d.h = h; } else d.h = d.offer ? [...d.hand, d.offer[1]] : d.hand;
  if (d.odd) { const on = [...s.odd.keys()]; if (on.length < d.odd[1]) console.log('  장치', on.length, '/', d.odd[1]); }
  const row = [[1, 2.6, .25, '느긋·느린 학생'], [2, 1.7, .12, '보통·보통 학생'], [3, .9, .04, '빠름·잘하는 학생'], [2, 2.6, .25, '보통·느린 학생']].map(([pace, th, er, nm]) => { let win = 0, st = 0, t = 0; for (let g = 0; g < G; g++) { const r = student(s, d.h, { pace }, th, er); win += r.over > 0; st += r.stars; t += r.t; } return `${nm} ${(win / G * 100).toFixed(0)}% 별${(st / G).toFixed(1)} ${(t / G).toFixed(0)}초`; }); console.log(tag.padEnd(16), row.join(' | '), 'v', new Run(s, {}).v.toFixed(2));
}));
for (let g = 0; g < 400; g++) { let hand = [2, 3]; for (let l = 0; l < 12; l++) { const s = wild(l, hand, g * 100 + l), r = route(s, hand); ok(r && r.bare <= 2, '끝없는 호수', hand, s.N); const c = cards(hand, g * 7 + l).find(c => c.t == 'shoe'); if (hand.length < 4) hand.push(c.k); else hand[l % 4] = c.k; } }
for (const [pace, th, er, nm] of [[1, 2.6, .25, '느긋·느린 학생'], [2, 1.7, .12, '보통·보통 학생'], [3, .9, .04, '빠름·잘하는 학생']]) { let L = 0, X = 0, n = 0; for (let g = 0; g < G / 2; g++) { let hand = [2, 3], hp = 3, l = 0; for (; l < 25; l++) { const r = student(wild(l, hand, g * 977 + l * 91), hand, { pace, hp, slow: 1 + l * .035 }, th, er); if (r.over < 0) break; hp = r.hp; const c = cards(hand, g * 7 + l); if (hp < 3 && c[2].t == 'heart') hp++; else if (hand.length < 4) hand.push(c[0].k); } L += l; X = Math.max(X, l); n++; } console.log(`끝없는 호수 ${nm}: 평균 ${(L / n).toFixed(1)}개, 최고 ${X}개`); }
for (const [x, y] of [[1, 0], [2, 0], [2, 1]]) { let w = 0; for (let g = 0; g < 30; g++) { const s = fresh(20 + g % 3 * 20), side = g % 2; for (; ;) { const m = moves(s); if (!m.length) { w += s.turn != side; break; } const i = think(s, s.turn == side ? x : y, Math.random, 40); ok(m.includes(i) && (!s.at || linked(i, s.at)), '돌 잇기 규칙'); play(s, i); } } console.log(`돌 잇기 센 정도 ${x} 대 ${y}: ${w}/30승`); ok(w > 17, '세기'); }
ok(J(10, '은') == '10은' && J(6, '으로') == '6으로' && J(8, '으로') == '8로', '조사'); console.log(bad ? bad + '개 틀림' : '모두 맞음'); process.exit(bad ? 1 : 0);
