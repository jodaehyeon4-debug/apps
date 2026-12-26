// 판마다 정해진 풀이대로 따라가 풀리는지 본다. node test/solve.mjs [판 번호] [-v]
import { World, label, sentence } from '../js/world.js'; import { LEVELS } from '../js/levels.js';
const G = w => ['w', w], S = (b, i) => ['s', b, i];
export const SOL = {
  '1-1': [G('ok'), S(0, 2)], '1-2': [G('로봇'), S(0, 0)], '1-3': [G('ok'), S(0, 2)], '1-4': [G('수레'), S(0, 0), G('no'), S(0, 2)], '2-1': [G('로봇'), S(0, 0)],
  '2-2': [G('로봇'), S(1, 0), ['drop'], G('ok'), S(0, 2)], '2-3': [G('누구나'), S(0, 0), S(1, 0), S(0, 0)], '2-4': [G('runno'), S(1, 2), S(0, 2), S(1, 2)], '3-1': [G('talkok'), S(0, 2)], '3-1b': [G('로봇'), S(0, 0)],
  '3-2': [G('talkno'), S(1, 2), S(0, 2)], '3-3': [G('obey'), S(1, 2), ['drop'], ['wait', 5], G('ok'), S(0, 2)],
  '3-4': [G('대왕'), S(0, 0), ['phase', 1], G('obey'), S(1, 2), ['drop'], G('대왕'), S(0, 0), ['phase', 2], G('no'), S(0, 2), ['drop'], G('누구나'), S(1, 0), S(0, 0), ['drop'], G('obey'), S(1, 2)],
};
// 사람 흉내: 로봇이 쫓아오면 달리기, 도장과 고리도 피함. god이면 맞아도 계속(맞은 횟수만 셈)
export const SOL2 = { '1-1': [G('로봇'), S(0, 0)], '1-2': [G('runno'), S(0, 2)], '1-3': [G('로봇'), S(0, 0)], '1-4': [G('runno'), S(0, 2)], '2-1': [G('로봇'), S(0, 0)], '2-2': [G('runno'), S(0, 2)], '2-3': [G('no'), S(0, 2), S(1, 2), S(0, 2)], '2-4': [G('로봇'), S(1, 0)], '3-1': [G('로봇'), S(0, 0)], '3-2': [G('창고'), S(0, 1)], '3-3': [G('대왕'), S(1, 0), ['drop'], ['wait', 5], G('ok'), S(0, 2)] };
export function run(L, sol, { god = true, max = 150, seed = 7, act = -1 } = {}) {
  const w = new World(L, { seed, act }); w.god = god; const dt = 1 / 30; let i = 0, wait = 0, log = [];
  while (w.t < max && !w.over) {
    const s = sol[i], m = w.me; let inp = {}, to = null; if (s) {
      if (s[0] == 'w') { const q = w.words.filter(q => q.w == s[1])[0]; if (!q) { if (m.hold?.w == s[1]) { i++; continue; } } else to = q; } else if (s[0] == 's') to = { x: w.boards[s[1]].x + (s[2] - 1) * 1.75, z: w.boards[s[1]].z + 1.1 };
      else if (s[0] == 'wait') { if ((wait += dt) > s[1]) i++; } else if (s[0] == 'drop') { if (m.hold) { w.near = null; w.act(); } i++; continue; } else if (s[0] == 'phase') { if (w.king.ph >= s[1] && w.king.stun <= 0) i++; }
      if (to) { const p = w.path(m, to); if (!p) { log.push('길 없음 ' + s); break; } while (p.length > 1 && Math.hypot(p[0].x - m.x, p[0].z - m.z) < .3) p.shift(); const d = Math.hypot(to.x - m.x, to.z - m.z), q = p[0]; if (d < .45) { inp.act = 1; } else { const a = Math.atan2(q.x - m.x, q.z - m.z); inp = { x: Math.sin(a), z: Math.cos(a), dash: w.bots.some(b => b.st == 'chase' && Math.hypot(b.x - m.x, b.z - m.z) < 2) && d > 3 }; } }
    }
    const h0 = w.me.hold, b0 = JSON.stringify(w.boards.map(b => b.s)); w.step(dt, inp); if (inp.act && (w.me.hold != h0 || JSON.stringify(w.boards.map(b => b.s)) != b0)) { i++; log.push(w.t.toFixed(1) + ' ' + s.join(' ') + ' → ' + w.boards.filter(b => !b.off).map(b => sentence(b.s)).join(' / ')); }
    if (w.ev.some(e => e.t == 'twist')) w.end('win'); w.ev.length = 0;
  }
  return { w, log, i };
}
if (typeof process != 'undefined' && process.argv[1].endsWith('solve.mjs')) {
  const only = process.argv[2]?.[0] != '-' && process.argv[2], v = process.argv.includes('-v'); let bad = 0;
  for (const k in SOL) { if (only && !k.startsWith(only)) continue; const L = LEVELS.find(l => k.startsWith(l.id)); const { w, log } = run(L, SOL[k]); const ok = w.over == 'win'; if (!ok) bad++; console.log(k, L.name, ok ? '풀림' : '안 풀림 ' + w.over, w.time.toFixed(1) + '초', '맞음', w.hits); if (v || !ok) console.log('  ' + log.join('\n  '), w.folks.map(f => f.st + (f.done ? '*' : '')).join(' '), w.bots.map(b => b.st).join(' '));
    // 아무것도 안 하면 풀리지 않아야 한다
    const n = run(L, [], { max: 25 }); if (n.w.over == 'win') { bad++; console.log('  !! 가만히 있어도 풀림'); } }
  for (const k in SOL2) { if (only && !k.startsWith(only)) continue; const L = LEVELS.find(l => k == l.id), { w, log } = run(L, SOL2[k], { act: 0 }), ok = w.over == 'win'; if (!ok) bad++; console.log(k, '2막', ok ? '풀림' : '안 풀림', w.time.toFixed(1) + '초', '맞음', w.hits); if (v || !ok) console.log('  ' + log.join('\n  '), w.folks.map(f => f.st + (f.done ? '*' : '')).join(' '), w.bots.map(b => b.st).join(' ')); if (run(L, [], { max: 25, act: 0 }).w.over == 'win') { bad++; console.log('  !! 가만히 있어도 풀림'); } }
  process.exit(bad ? 1 : 0);
}
