// 이야기 장면: 카메라, 대사, 대왕의 등장. 놀이가 멈춘 동안 차례대로 보여 준다.
import { OPEN, ENDING, LAUGH } from './lines.js'; import { sentence } from './world.js'; import { LEVELS } from './levels.js';
const WHO = { r: '로봇', k: '내맘대로 대왕', h: '나', n: '' }, box = document.querySelector('#cut');
// 한 단계: { line: [누구, 글], d: 최소 시간, on(), tick(0~1, dt), end(), sim: 그동안 마을이 움직이는가 }
export class Cut {
  constructor(steps, done, say) { this.q = steps; this.done = done; this.say = say; this.i = -1; box.hidden = false; box.innerHTML = '<i></i><i></i><div class="cap" hidden><b></b><span></span></div><button type="button" data-do="cutskip">건너뛰기</button>'; this.cap = box.querySelector('.cap'); this.next(); }
  next() { const p = this.q[this.i]; p?.end?.(); const s = this.s = this.q[++this.i]; if (!s) return this.close(); this.t = 0; this.d = s.d || .1; s.on?.(); const l = s.line; this.cap.hidden = !l; if (l) { this.cap.className = 'cap ' + l[0]; this.cap.firstChild.textContent = WHO[l[0]]; this.cap.firstChild.hidden = !WHO[l[0]]; this.cap.lastChild.textContent = l[1]; const n = this.say(l[1]) || 0; this.d = Math.max(this.d, n ? n + .45 : 1.1 + l[1].length * .085); } }
  tick(dt) { if (!this.s) return; this.t += dt; this.s.tick?.(Math.min(1, this.t / this.d), dt); if (this.t >= this.d) this.next(); }
  // 건너뛰어도 끝난 뒤의 모습은 같다
  skip() { if (!this.s) return; this.s.end?.(); while (++this.i < this.q.length) { const s = this.q[this.i]; s.on?.(1); s.end?.(); } this.close(); }
  close() { this.s = null; box.hidden = true; box.innerHTML = ''; this.done(); }
}
const mean = l => l.length ? { x: l.reduce((a, q) => a + q.x, 0) / l.length, z: l.reduce((a, q) => a + q.z, 0) / l.length } : null;
export function zoneMid(w, n) { const k = w.zk(n), l = []; if (!k) return null; for (let z = 0; z < w.g.h; z++) for (let x = 0; x < w.g.w; x++) if (w.g.get(x, z) == k) l.push({ x: x + .5, z: z + .5 }); return mean(l); }
const near = (w, b) => { const s = b.x > w.g.w / 2 ? -1 : 1; return { x: b.x + s * 3.7, z: b.z + .9 }; };
// 대왕이 하늘에서 뛰어내린다
const drop = (E, at, foc) => [{ d: .85, on() { const { w, view } = E; w.guest = { x: at.x, z: at.z, y: 14, a: .15, st: 'fly' }; view.focus = foc; E.fx('whoosh'); }, tick(u) { E.w.guest.y = 14 * (1 - u * u); }, end() { const g = E.w.guest; if (!g) return; g.y = 0; g.sq = .4; g.st = ''; E.fx('boom'); E.view.sh = 1; E.puff(at.x, .2, at.z, 26, ['#fff', '#e8d8c0'], 6); } }, { d: .35 }];
const leave = E => ({ d: .5, on() { const g = E.w.guest; if (g) { g.st = 'fly'; g.sq = -.3; } E.fx('jump'); }, tick(u) { const g = E.w.guest; if (g) g.y = 15 * u * u; }, end() { E.w.guest = null; } });
const stampAll = (E, l) => l.forEach(b => { b.mt = b.flash = E.w.t; E.puff(b.x, 1.3, b.z + .5, 26, ['#c8321f', '#e0a92e', '#fff'], 5); });
// 2막: 대왕이 법판을 다시 쓴다
export function twist(E, n) {
  const { w, L, view } = E, A = L.acts[n], ch = Object.keys(A.set).filter(i => A.set[i]).map(i => w.boards[i]), b = ch.find(q => JSON.stringify(q.s) != JSON.stringify(A.set[q.i])) || ch[0], at = near(w, b), f = { x: (b.x + at.x) / 2, z: b.z - .6, zoom: .62, low: .75 }, vb = ch.find(q => w.folks.some(f => A.set[q.i][0] == '누구나' || f.tags.includes(A.set[q.i][0]))) || b, z = zoneMid(w, A.set[vb.i][1]);
  return [...drop(E, at, f), { line: ['k', A.say], on() { w.guest.st = 'talk'; } },
    { d: .3, on() { w.guest.st = 'aim'; } }, { d: 1.25, on() { w.applyAct(n); w.me.vx = w.me.vz = 0; w.guest.st = ''; w.guest.slam = 1; stampAll(E, ch); E.fx('thud'); view.sh = .9; E.law(b); }, end() { if (w.guest) w.guest.slam = 0; } },
    ...(z ? [{ d: 1.9, sim: 1, on() { view.focus = { x: (z.x * 2 + vb.x) / 3, z: (z.z * 2 + vb.z) / 3, zoom: .98 }; E.fx('call'); if (w.bots[0]) E.bark('new', w.bots[0]); } }] : []), { ...leave(E), sim: 1 }];
}
// 대왕전에서 새 법을 내릴 때
export const decree = (E, text) => { const { w, view } = E, k = w.king; return [{ d: .3, on() { view.focus = { x: k.x, z: k.z - .4, zoom: .6, low: .8 }; k.st = 'talk'; k.sq = .2; } }, { line: ['k', text], on() { k.st = 'talk'; } }, { d: .9, on() { const l = w.boards.filter(b => !b.off); view.focus = { ...mean(l), zoom: .9 }; stampAll(E, l); E.fx('thud'); view.sh = .6; }, end() { k.st = 'walk'; } }]; };
// 첫 이야기: 1-1의 놀이터에서 벌어진 일
export function opening(E) {
  const { w, view } = E, b = w.boards[0], F = w.folks, R = w.bots[0], hold = () => { w.win = -99; }, at = { x: b.x - 4, z: b.z + 1 };
  const set = s => { b.s = s; w.replan(); };
  return [{ d: .2, on() { w.noHero = 1; w.words.length = 0; set(['누구나', '놀이터', 'ok']); F.forEach(f => { f.x = f.spot.x; f.z = f.spot.z; }); R.x = R.p[0].x; R.z = R.p[0].z; view.focus = { x: 12, z: 4.6, zoom: .72, low: .6 }; hold(); } },
    { line: OPEN[0], sim: 1, tick: hold, on() { view.focus = { x: 13.4, z: 6.6, zoom: .74, low: .6 }; } }, { line: OPEN[1], sim: 1, tick: hold, on() { view.focus = { x: 11.6, z: 5, zoom: .62, low: .8 }; } },
    ...drop(E, at, { x: b.x - 1.8, z: b.z - .6, zoom: .66, low: .75 }), { line: OPEN[2], tick: hold, on() { if (w.guest) w.guest.st = 'talk'; } },
    { d: 1.1, on() { set(['토끼', '놀이터', 'no']); if (w.guest) { w.guest.st = ''; w.guest.slam = 1; } stampAll(E, [b]); E.fx('thud'); view.sh = .9; } }, leave(E), { line: OPEN[3], sim: 1, tick: hold, on() { view.focus = { x: 12.6, z: 6, zoom: .72, low: .5 }; E.bub('삐빅!', R); } },
    { line: OPEN[4], sim: 1, tick: hold, on() { view.focus = { ...mean(F.map(f => f.home)), zoom: .62, low: .8 }; } }, { line: OPEN[5], d: 1.6, on() { w.noHero = 0; w.me.x = 7.5; w.me.z = 9.6; w.addWord('ok', 9.4, 9.2); w.me.a = .5; view.focus = { x: 8.4, z: 9, zoom: .55, low: .8 }; } }];
}
// 끝 이야기: 대왕도 법을 지키고, 이웃이 모두 광장에 모인다
export function ending(E) {
  const { w, view } = E, k = w.king, m = w.me, c = { x: 14, z: 7.6 };
  const crowd = () => { if (w.party) return; w.party = 1; const G = [[2, '토끼', 2], [3, '곰', 0], [11, '노인', 9], [13, '어린이', 0], [22, '어른', 0], [16, '어린이', 0], [17, '노인', 0], [9, '어른', 4], [1, '어린이', 0], [23, '어른', 0], [19, '어린이', 0]]; G.forEach(([q, t, h], i) => { const a = Math.PI * (.95 + i / (G.length - 1) * 1.1), f = w.mkFolk({ k: q, tags: [t], hat: h, at: [c.x + Math.cos(a) * 5.4 - .5, c.z + Math.sin(a) * 3.1 + .6], spot: [0, 0], goal: 'a', act: i % 3 == 1 ? 'talk' : 'play', say: '' }, 50 + i); f.done = 1; f.st = f.act; w.folks.push(f); }); };
  return [{ d: .3, on() { w.over = 'win'; w.waves = []; w.stamps = []; k.stun = 0; k.st = ''; k.x = c.x; k.z = c.z; k.a = 0; k.face = 'sad'; m.x = c.x - 2.6; m.z = c.z + .7; m.a = 1.2; m.inv = 0; m.stun = 0; m.hold = null; w.bots.forEach((b, i) => { const p = [[17, 8.4], [11.4, 6], [17.4, 6.2]][i]; b.x = p[0]; b.z = p[1]; b.a = b.a0 = Math.atan2(c.x - p[0], c.z - p[1]); b.st = 'walk'; b.sp = 0; }); w.boards[0].s = ['대왕', '광장', 'no']; w.boards[1].s = ['누구나', '법', 'obey']; view.focus = { x: c.x, z: c.z, zoom: .66, low: .8 }; view.guard = 1; } },
    { line: ENDING[0] }, { line: ENDING[1], on() { view.focus = { x: k.x, z: k.z - .3, zoom: .5, low: .9 }; } }, { line: ENDING[2], on() { view.focus = { x: m.x + 1.2, z: m.z - .4, zoom: .52, low: .9 }; } }, { line: ENDING[3], on() { view.focus = { x: k.x, z: k.z - .3, zoom: .5, low: .9 }; k.sq = -.15; } },
    { line: ENDING[4], on() { crowd(); w.boards[0].s = ['누구나', '광장', 'ok']; stampAll(E, w.boards); k.face = 'happy'; E.fx('win'); view.focus = { x: c.x, z: c.z + .6, zoom: .92, low: .55 }; for (let i = 0; i < 6; i++) E.puff(c.x - 6 + i * 2.4, 2.6, c.z - 1, 18, ['#e0a92e', '#c8321f', '#2c8791', '#2c8791'], 6); } }, { line: ENDING[5], on() { view.focus = { x: c.x, z: c.z + .2, zoom: .8, low: .65 }; } }];
}
