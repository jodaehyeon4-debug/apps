// 피할 줄 아는 가상 어린이로 하트가 모자라지 않은지 잰다. node test/play.mjs 판수 반응시간(초)
import { World, SLOT, kindOf } from '../js/world.js'; import { LEVELS, ARCADE } from '../js/levels.js'; import { SOL, SOL2 } from './solve.mjs';
const ar = typeof process != 'undefined' ? process.argv : [], N = +ar[2] || 20, R = +ar[3] || .35;
// 한 걸음마다 무엇을 누를지 정하는 머리. 브라우저 시험(film.mjs)에서도 쓴다
export function brain(L, sol, w, R = .35) {
  let i = 0, cool = 0, react = 0, wt = 0, cht = 0, hold = 0, pend = null; const dt = 1 / 30, D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  return () => { if (pend) { if (!L.arcade && (w.me.hold != pend[0] || JSON.stringify(w.boards.map(q => q.s)) != pend[1])) i++; pend = null; }
    const m = w.me, inp = {}; let to = null, act = 0; cool -= dt; 
    if (L.arcade) { const J = Object.values(w.arc.jobs).filter(j => !j.end).sort((a, b) => a.t - b.t)[0]; if (J) { const h = m.hold?.w; if (h && w.fixes(J, h)) to = { x: J.b.x + (kindOf(h) - 1) * SLOT, z: J.b.z + 1.1 }; else to = w.words.filter(q => w.fixes(J, q.w)).sort((a, b) => D(a, m) - D(b, m))[0]; act = 1; } }
    else { const s = sol[i]; if (s) { if (s[0] == 'w') { if (m.hold?.w == s[1]) { i++; return {}; } to = w.words.find(q => q.w == s[1]); act = 1; if (!to && sol[i - 1]) { i--; return {}; } } else if (s[0] == 's') { if (!m.hold) { i--; return {}; } to = { x: w.boards[s[1]].x + (s[2] - 1) * SLOT, z: w.boards[s[1]].z + 1.1 }; act = 1; } else if (s[0] == 'wait') { if ((wt += dt) > s[1]) i++; } else if (s[0] == 'drop') { if (m.hold) { w.near = null; w.act(); } i++; return {}; } else if (w.king.ph >= s[1] && w.king.stun <= 0) i++; } }
    // 피하기: 반응 시간만큼 늦게 본다
    let ax = 0, az = 0, dash = 0; const see = (o, r, k = 1) => { const d = D(o, m); if (d < r) { ax += (m.x - o.x) / (d || 1) * k * (r - d); az += (m.z - o.z) / (d || 1) * k * (r - d); return 1; } return 0; };
    let th = 0; w.stamps.forEach(s => th |= see(s, s.r + .5, 3)); w.carts.forEach(c => { const f = { x: c.x + Math.sin(c.a) * 1.3, z: c.z + Math.cos(c.a) * 1.3 }; th |= see(f, 1.7, 2); }); if (w.king && w.king.stun <= 0) th |= see(w.king, 2.4, 2); w.bots.forEach(b => { if (b.st == 'chase' && b.tgt == m && D(b, m) < 2) { th = 1; dash = 1; } }); react = th ? react + dt : 0; if (w.waves.some(q => { const g = D(q, m) - q.r; return g > 0 && g < .9; })) { if (w.rnd() > .15) dash = 1; }
    if (to) { const p = w.king ? w.path(m, to, w.banned(m)) || w.path(m, to) : w.path(m, to); if (p) { while (p.length > 1 && Math.hypot(p[0].x - m.x, p[0].z - m.z) < .3) p.shift(); const d = D(to, m); if (d < .45 && act) { pend = [m.hold, JSON.stringify(w.boards.map(q => q.s))]; return { act: 1 }; } const a = Math.atan2(p[0].x - m.x, p[0].z - m.z); inp.x = Math.sin(a); inp.z = Math.cos(a); } }
    // 살금살금: 앞이 로봇 눈에 들면 멈추거나 물러난다. 쫓기면 멀어지는 쪽으로 뛴다
    const seen = p => w.bots.filter(b => !b.duty && b.st != 'leave' && !b.calm).some(b => { const q = { ...m, x: p.x, z: p.z }; const k = w.me; w.me = q; const r = w.breaks(q) && w.sees({ ...b, a: b.a }, q) && D(b, q) < 5; w.me = k; return r; });
    const ch = w.bots.filter(b => b.st == 'chase' && b.tgt == m).sort((a, b) => D(a, m) - D(b, m))[0]; hold = Math.max(0, hold - dt * .3);
    if (ch && !w.king) { cht += dt; if (cht > R) { let best = null, bs = -9; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, q = { x: m.x + Math.sin(a) * 1.6, z: m.z + Math.cos(a) * 1.6 }; if (w.g.solid(Math.floor(q.x), Math.floor(q.z)) || !w.sight(m, q)) continue; const s = Math.min(...w.bots.map(b => D(b, q))) + (w.bush(q) ? 2 : 0) + ((inp.x || 0) * Math.sin(a) + (inp.z || 0) * Math.cos(a)) * .9; if (s > bs) { bs = s; best = a; } } if (best != null) { inp.x = Math.sin(best); inp.z = Math.cos(best); } dash = D(ch, m) < 2.2; react = 9; } } else { cht = 0; if (to && !w.king && inp.x != null && hold < 6) { const q = { x: m.x + inp.x * 1.3, z: m.z + inp.z * 1.3 }; if (seen(q)) { hold += dt * 1.3; if (seen(m)) { inp.x *= -1; inp.z *= -1; } else inp.x = inp.z = 0; } } }
    if (react > R && (ax || az)) { const l = Math.hypot(ax, az); inp.x = ax / l; inp.z = az / l; } inp.dash = dash && (react > R || w.waves.length); return inp;
  };
}

const WHY = {}; function one(L, sol, seed, act) { const w = new World(L, { seed: seed * 7919 + 1, act }), f = brain(L, sol, w, R); while (w.t < 150 && !w.over) { w.step(1 / 30, f()); w.ev.forEach(e => { if (e.t == 'hurt') WHY[L.id + e.why] = (WHY[L.id + e.why] || 0) + 1; }); if (w.ev.some(e => e.t == 'twist')) w.end('win'); w.ev.length = 0; } return w; }
if (typeof process != 'undefined' && process.argv[1].endsWith('play.mjs')) {
for (const [k, act] of [...Object.keys(SOL).map(k => [k, -1]), ...Object.keys(SOL2).map(k => [k, 0]), ['arcade', -1]]) { const L = k == 'arcade' ? ARCADE : LEVELS.find(l => k.startsWith(l.id)); let win = 0, hit = 0, t = 0, sc = 0; for (let s = 1; s <= N; s++) { const w = one(L, (act ? SOL : SOL2)[k], s, act); win += w.over == 'win'; hit += w.hits; t += w.time; sc += w.fixed; } console.log(k, act ? '' : '2막', '이김', win + '/' + N, '평균 맞음', (hit / N).toFixed(1), '시간', (t / N).toFixed(0), k == 'arcade' ? '고친 법 ' + sc / N : ''); }
console.log(JSON.stringify(WHY));
}
