// node test/sim.mjs : 가상 아이가 스테이지마다 40번씩 놀아 보고 이긴 비율, 별, 걸린 시간을 적는다.
import { STAGES } from '../js/data.js';
import { Battle, Bot, endless } from '../js/battle.js';
const kids = { 느림: { think: 6.5, acc: 0.65 }, 보통: { think: 4.6, acc: 0.8 }, 빠름: { think: 2.8, acc: 0.93 } };
const run = (s, o, up) => { const b = new Battle(s, { up }); const k = new Bot(b, o); while (!b.over && b.t < 900) { b.step(0.05); k.step(0.05); b.ev.length = 0; } return b; };
for (const s of STAGES) {
  let line = `${s.ch + 1}-${s.no}`.padEnd(5);
  for (const k in kids) { let w = 0, st = 0, t = 0; const N = 40; for (let i = 0; i < N; i++) { const b = run(s, kids[k]); if (b.over === 'win') { w++; st += b.stars; t += b.t; } if (!b.over) console.log('안 끝남', s.i); } line += ` | ${k} 이김 ${String(Math.round(w / N * 100)).padStart(3)}% 별 ${(st / (w || 1)).toFixed(1)} ${Math.round(t / (w || 1))}초`; }
  console.log(line);
}
for (const k in kids) { const a = Array.from({ length: 20 }, () => run(endless(4), kids[k])); console.log('끝없는 밤', k, '달랜 수', Math.round(a.reduce((x, b) => x + b.happy, 0) / 20), '초', Math.round(a.reduce((x, b) => x + b.t, 0) / 20)); }
// 지면 도움이 커지는 것까지: 느린 아이가 한 판을 이길 때까지 몇 번 하는지
let line = '느린 아이가 이길 때까지 (판수 평균):'; for (const s of STAGES) { let sum = 0; for (let i = 0; i < 20; i++) { let a = 0; for (; a < 9; a++) { const b = new Battle(s, { assist: Math.min(4, a) }), k = new Bot(b, kids.느림); while (!b.over && b.t < 900) { b.step(0.05); k.step(0.05); b.ev.length = 0; } if (b.over === 'win') break; } sum += a + 1; } line += ` ${s.ch + 1}-${s.no}:${(sum / 20).toFixed(1)}`; } console.log(line);
