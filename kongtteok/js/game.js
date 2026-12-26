// 놀이 한 판: 떡을 잡고 붙이고 자르는 손놀림(공통)과 네 가지 판(떡집, 호랑이, 도깨비, 상자)
import { T, mesh, sph, cyl, box, tor } from './gfx.js';
import { Piece, Beans, halfW, offX, R, COLORS } from './dough.js';
import { SEAT, SEATZ, FLOOR, land } from './scene.js';
import { Char } from './chars.js';
import { el, dots, IC, $ } from './ui.js';
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.random() * a.length | 0], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), KEEP = R * 1.24;
const GUEST = [0, 1, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
const tree = (n, l, r) => `<div class="tree"><svg viewBox="0 0 120 84"><path d="M60 20L28 62M60 20L92 62" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg><b class="n">${n}</b><b class="l ${l > 0 ? 'on' : ''}">${l}</b><b class="r ${r > 0 ? 'on' : ''}">${r}</b></div>`;
export class Game {
  constructor(w, ui, snd, save) { Object.assign(this, { w, ui, snd, save }); this.P = []; this.beans = new Beans(w.s); this.ptr = new Map(); this.L = null; this.jobs = []; this.time = 0; this.minZ = -1.5; this.maxZ = 1.7; this.combo = 0; this.fev = 0; this.guests = []; this.speed = 1; }
  get bx() { return this.w.bx; }
  // ── 떡
  add(n, x, z, col, o) { const p = new Piece(n, x, z, col, o); this.P.push(p); this.w.s.add(p.m, p.sm); return p; }
  del(p) { if (p.dead) return; p.dead = true; p.free(); this.ui.tag(p, 0); this.P = this.P.filter(q => q != p); for (const q of this.P) if (q.mate == p) q.mate = null; }
  after(t, f) { this.jobs.push({ t, f }); }
  // 빈자리 찾기
  spot(n, skip) { const hw = halfW(n); let best = null, bs = 1e9; for (const z of this.minZ > 0 ? [.45, 1.65] : this.maxZ < 1 ? [-.1, -1.35] : [.1, -1.3, 1.5]) for (let x = -this.bx + hw; x <= this.bx + .01 - hw; x += .3) { let s = Math.abs(x) * .05 + Math.abs(z - .1) * .05 + Math.random() * .1; for (const q of this.P) { if (q == skip || q.gone) continue; const X = q.fly ? q.fly.x1 : q.x, Z = q.fly ? q.fly.z1 : q.z, ox = hw + q.hw + .15 - Math.abs(X - x), oz = KEEP * 2 - Math.abs(Z - z); if (ox > 0 && oz > 0) s += Math.min(ox, 3) * oz * 4; else { const near = hw + q.hw + .5 - Math.abs(X - x); if (near > 0 && oz > -.6) s += Math.min(near, 2) * .22; } } if (s < bs) { bs = s; best = [x, z]; } } return best || [0, .1]; }
  flyTo(p, x, z, { y = 0, t = .55, arc = 1.6, s = 1, done } = {}) { p.fly = { x0: p.x, z0: p.z, y0: p.y, s0: p.s, x1: x, z1: z, y1: y, s1: s, t: 0, T: t, arc, done }; }
  steam(n, o = {}) { const [x, z] = this.spot(n), p = this.add(n, -7.7, -.4, this.col = ((this.col ?? rnd(0, 5)) + rnd(1, 4)) % COLORS.length, { y: 1.4, s: .4, ...o }); this.flyTo(p, x, z, { t: .7, arc: 1.8, done: () => { this.snd.fx('plop'); p.kick(5); } }); this.w.puffs.add(-7.7, 1.5, -.4, { n: 8, c: ['#fff'], v: 1.5, up: 2, s: .25, g: 0 }); return p; }
  join(a, b) {  // b를 a에 붙인다
    if (a.c + b.c > 19) { this.snd.fx('no'); a.kick(4); b.kick(4); return null; }
    const l = a.x <= b.x ? a : b, r = l == a ? b : a, A = l.c, B = r.c, x = (a.x * a.c + b.x * b.c) / (A + B), z = (a.z * a.c + b.z * b.c) / (A + B), nodes = l.n.concat(r.n); if (a.hard || b.hard) nodes.forEach(q => { if (q.c == -2) q.c = 0; }); a.n = nodes; a.x = clamp(x, -this.bx + a.hw, this.bx - a.hw); a.z = clamp(z, -1.4, 1.6); a.y = Math.max(a.y, 0); a.gold ||= b.gold; a.u.uGold.value = a.gold ? 1 : 0; a.hard = false; a.stick = 0; a.mate = null; a.tag = this.show; a.from = { op: 'join', a: A, b: B }; a.tw = null; a.glow = 0; this.del(b); a.kick(7); a.u.uGlow.value = 0;
    this.snd.fx('join'); this.w.puffs.add(a.x, .5, a.z, { n: 9, c: ['#fff', '#ffe9b0'], v: 2.4, up: 2, s: .1 }); const [X, Y] = this.w.project(a.x, .3, a.z); if (this.show) { this.ui.bond(A, B, 'join', X, Y - 20); this.snd.say(`fj${A}_${B}`, 2); this.fact(A, B, 'fj'); } this.md?.onJoin?.(a, A, B); return a;
  }
  cut(p, k) {  // 왼쪽에 k개를 남긴다
    if (p.hard) { this.snd.fx('bonk'); p.kick(3); const [x, y] = this.w.project(p.x, .5, p.z); this.ui.float('딱딱!', x, y, 'bad'); this.snd.say('hard', 2); return null; }
    if (this.md?.canCut && !this.md.canCut(p, k)) return null;
    const A = k, B = p.c - k, rn = p.n.slice(k); let xl = p.n.slice(0, k).reduce((s, q) => s + q.x, 0) / A - .28, xr = rn.reduce((s, q) => s + q.x, 0) / B + .28; const over = Math.max(0, xr + halfW(B) - this.bx) - Math.max(0, -this.bx - (xl - halfW(A))); xl -= over; xr -= over;
    p.n = p.n.slice(0, k); const q = this.add(1, xr, p.z, 0); q.n = rn; q.gold = p.gold; q.u.uGold.value = p.gold ? 1 : 0; p.x = xl; q.x = xr; p.tag = q.tag = this.show; p.stick = q.stick = .22; p.mate = q; p.mt = .3; p.from = { op: 'cut', a: A, b: B }; q.from = { op: 'cut', a: A, b: B }; p.tw = q.tw = { n: 0, id: Math.random() }; p.kick(3); q.kick(3); p.sk = q.sk = this.stroke; p.age = q.age = 0;
    this.snd.fx('cut'); this.w.puffs.add((xl + xr) / 2, .5, p.z, { n: 7, c: ['#fff', '#fff3dc'], v: 1.6, up: 2.4, s: .08 }); const [X, Y] = this.w.project((xl + xr) / 2, .3, p.z); if (this.show) { this.ui.bond(A, B, 'cut', X, Y - 20); this.snd.say(`fs${A}_${B}`, 2); this.fact(A, B, 'fs'); } this.md?.onCut?.(p, q, A, B); return q;
  }
  // 나흘째부터는 붙이거나 잘라도 수를 알려 주지 않는다. 손님이 맞다고 한 뒤에 어떻게 만들었는지 보여 준다
  told(p, x, y) { const f = p.from; if (!f || this.show) return false; const cut = f.op == 'cut'; this.ui.bond(f.a, f.b, f.op, x, y); this.snd.say(`f${cut ? 's' : 'j'}${f.a}_${f.b}`, 3); this.fact(f.a, f.b, cut ? 'fs' : 'fj'); return true; }
  fact(a, b, op) { const k = op + a + '_' + b; this.facts = [[a, b, op], ...(this.facts || []).filter(f => f[2] + f[0] + '_' + f[1] != k)].slice(0, 12); }
  count(p, fast) { if (p.counting) return; p.counting = true; const d = fast ? .13 : p.c > 9 ? .3 : .42; p.n.forEach((q, i) => this.after(i * d, () => { if (p.dead) return; q.lit = d + .1; q.hop = 1; this.snd.fx('count', i); if (!fast) this.snd.say('c' + (i + 1), 2); })); this.after(p.c * d + .05, () => { p.counting = false; if (p.dead) return; p.tag = true; const k = p.seen = Math.random(); if (!this.show) this.after(2.6, () => { if (p.seen == k) p.tag = false; }); }); }
  // ── 손
  hit(px, py) { const [x, z] = this.w.ray(px, py, .3); let b = null, bd = .56; for (const p of this.P) { if (p.held || p.fly || p.lock) continue; const d = p.dist(x, z); if (d < bd) { bd = d; b = p; } } return b; }
  down(id, px, py, cutOnly) {
    if (!this.md || this.over || this.paused) return; const p = cutOnly ? null : this.hit(px, py);
    if (p && !this.md.noGrab) { const [x, z] = this.w.ray(px, py, .3); p.held = true; p.glow = 0; p.mate = null; this.ptr.set(id, { p, ox: p.x - x, oz: p.z - z, px, py, sx: px, sy: py, t: this.time, x: p.x, z: p.z, x0: p.x, z0: p.z }); this.snd.fx('grab'); p.kick(2); }
    else { this.stroke = Math.random(); this.ptr.set(id, { blade: 1, px, py, k: this.stroke, sx: px, sy: py, tp: p }); this.ui.trail.push({ x: px, y: py, t: performance.now(), k: this.stroke }); }
  }
  move(id, px, py) {
    const h = this.ptr.get(id); if (!h) return;
    if (h.blade) {
      const [x0, z0] = this.w.ray(h.px, h.py, .25), [x1, z1] = this.w.ray(px, py, .25); this.ui.trail.push({ x: px, y: py, t: performance.now(), k: h.k });
      for (const p of [...this.P]) { if (p.held || p.fly || p.lock || p.c < 2 || (p.sk == h.k && p.age < 9)) continue; if ((z0 - p.z) * (z1 - p.z) > 0 || z0 == z1) continue; const x = x0 + (x1 - x0) * (p.z - z0) / (z1 - z0), k = p.n.filter(q => q.x < x).length; if (k > 0 && k < p.c) this.cut(p, k); }
    } else if (h.p.dead) this.ptr.delete(id); else {
      const [x, z] = this.w.ray(px, py, .75); h.x = clamp(x + h.ox, -7, 7); h.z = clamp(z + h.oz * .6, -5, 2.1); h.far ||= Math.hypot(px - h.sx, py - h.sy) > 9; }
    h.px = px; h.py = py;
  }
  near(p, h) { const ax = h ? p.n.map((_, i) => [h.x + offX(i, p.c), h.z]) : p.n.map(a => [a.x, a.z]); let b = null, bd = .74; for (const q of this.P) { if (q == p || q.held || q.fly || q.lock) continue; let d = 9; for (const [x, z] of ax) d = Math.min(d, q.dist(x, z)); if (d < bd) { bd = d; b = q; } } return b; }
  up(id) {
    const h = this.ptr.get(id); if (!h) return; this.ptr.delete(id); if (h.blade) { if (h.tp && !h.tp.dead && Math.hypot(h.px - h.sx, h.py - h.sy) < 9) this.count(h.tp); return; } const p = h.p; if (p.dead) return; p.held = false;
    if (!h.far) { if (this.time - h.t < .5) this.count(p); return; }
    // 떡 위에서 시작해 재빨리 아래로 긋고 뗐는데 그 자리에 붙일 떡이 없으면 자르기로 본다
    const T = this.time - h.t, dy = h.py - h.sy, u = this.unit ||= this.w.project(0, .3, 1)[1] - this.w.project(0, .3, 0)[1];
    if (T < .4 && p.c > 1 && dy > u * .62 && Math.abs(h.px - h.sx) < dy * .55 && !this.near(p, h)) { const [x] = this.w.ray(h.sx, h.sy, .3), q = p.x; p.x = h.x0; p.z = h.z0; p.y = 0; for (const n of p.n) n.x += h.x0 - q; this.stroke = Math.random(); this.cut(p, clamp(p.n.filter((n, i) => h.x0 + offX(i, p.c) < x).length, 1, p.c - 1)); return; }
    p.x = h.x; p.z = h.z; if (p.z < -2.15) { if (this.md.give?.(p, h)) return; const [x, z] = this.spot(p.c, p); this.flyTo(p, x, z, { t: .3, arc: .4 }); return; }
    const q = this.near(p, h); if (q) { this.join(q, p); return; } p.x = clamp(p.x, -this.bx + p.hw, this.bx - p.hw); p.z = clamp(p.z, this.minZ, this.maxZ); this.snd.fx('drop'); p.kick(3);
  }
  // ── 한 판의 시작과 끝
  start(L, day) { this.stop(); this.L = L; this.day = day; this.over = false; this.paused = false; this.hearts = this.maxH = 3 + (this.save.tools.heart ? 1 : 0); this.got = 0; this.combo = 0; this.fev = 0; this.miss = 0; this.fed = 0; this.slip = 0; this.pend = 0; this.facts = []; this.unit = 0; this.show = L.t == 'free' || L.t == 'chest' || day > 0 && day < 4; this.easy = this.save.set.easy; this.goal = 1; this.done = 0; this.md = new ({ shop: Shop, tiger: Tiger, goblin: Goblin, chest: Chest, free: Free }[L.t])(this, L); this.ui.hud({ hearts: this.hearts, max: L.t == 'free' ? 0 : this.maxH, coins: this.save.coins, prog: [0, this.L.endless ? 0 : this.goal] }); this.snd.play({ tiger: 'tiger', goblin: 'goblin' }[L.t] || 'shop'); }
  stop() { this.md?.end?.(); this.md = null; for (const p of [...this.P]) this.del(p); this.guests.forEach(g => this.rid(g)); this.guests = []; this.jobs = []; this.ptr.clear(); this.ui.clear(); this.ui.guide(null); this.ui.combo(0); $('#pad').hidden = true; $('#side').innerHTML = ''; $('#warn').style.opacity = 0; this.w.fever = 0; this.w.plates.forEach(p => p.visible = false); }
  rid(g) { g.ch.g.removeFromParent(); g.ch.mt.dispose(); g.bub?.remove(); }
  prog(n) { this.done = n; if (this.L.endless) return; this.ui.hud({ prog: [n, this.goal] }); if (this.day) this.moonTo = (this.day - 1 + n / this.goal) / 15; }
  earn(n, x, y) { if (this.save.tools.bag) n++; if (this.fev > 0) n *= 2; this.got += n; this.save.coins += n; this.ui.coins(n, x, y); this.snd.fx('coin'); this.after(.65, () => this.ui.hud({ coins: this.save.coins })); return n; }
  hurt() { if (this.over) return; this.combo = 0; this.ui.combo(0); this.hearts--; this.miss++; this.snd.fx('heart'); this.w.shake = 1; this.ui.hud({ hearts: Math.max(0, this.hearts), max: this.maxH }); if (this.hearts <= 0) this.finish(false); }
  hot() { this.combo++; this.ui.combo(this.combo, this.fev > 0); if (this.combo == 6 || (this.combo > 6 && this.combo % 8 == 6)) { this.fev = 9; this.snd.fx('magic'); this.snd.say('fever', 3); this.ui.combo(this.combo, 1); this.w.fever = 1; } }
  cold() { this.combo = 0; this.ui.combo(0); }
  rec(N, ok) { const s = this.save.st[N] ||= [0, 0]; s[ok ? 0 : 1]++; }
  finish(win) { if (this.over) return; this.over = true; this.ptr.clear(); this.P.forEach(p => p.held = false); this.ui.guide(null); const st = win ? this.miss == 0 && this.slip < (this.L.t == 'chest' ? 3 : 2) ? 3 : this.miss <= 1 && this.slip < 6 ? 2 : 1 : 0; this.w.fever = 0; this.fev = 0; this.guests.forEach(g => { if (g.bub) g.bub.hidden = true; g.party = win; }); this.after(win ? 1.5 : .9, () => this.onEnd?.({ facts: this.facts, fed: this.L.endless ? this.fed : null, win, stars: st, coins: this.got, day: this.day })); }
  // 떡판에 남은 콩. 손님 입으로 날아가는 떡은 빼고, 곧 나올 떡은 넣는다
  beansLeft() { return this.P.reduce((s, p) => s + (p.eaten ? 0 : p.c), 0) + this.pend; }
  // 콩이 주문보다 모자라거나 굳은 떡 하나만 남아 막히면 떡을 더 쪄 낸다
  supply() { const o = this.md?.open; if (!o?.length || this.over || this.pend) return; const lack = o.reduce((a, b) => a + b, 0) - this.beansLeft(), L = this.P.filter(p => !p.eaten); if (lack > 0) this.steam(Math.min(10, lack)); else if (L.length == 1 && L[0].hard && !o.includes(L[0].c)) this.steam(1); }
  // 떡과 주문을 함께 짠다. 떡판에는 늘 주문을 채울 만큼의 콩이 있다
  order(open) {
    const L = this.L, M = L.M, sum = this.beansLeft(), free = sum - open.reduce((s, v) => s + v, 0), many = this.P.length > 6; let kind = L.k; if (kind == 'mix') kind = Math.random() < .5 ? 'join' : 'cut';
    if (this.next?.length) { const n = this.next.shift(); if (n <= free) return n; }
    const weight = n => 1 + Math.min(4, (this.save.st[n]?.[1] || 0) * .5), sizes = (a, b) => { const l = []; for (let i = a; i <= b; i++) l.push([i, weight(i)]); let r = Math.random() * l.reduce((s, x) => s + x[1], 0); for (const [i, w] of l) if ((r -= w) <= 0) return i; return b; }, has = n => this.P.some(p => p.c == n) || n == this.lastWant, opt = () => ({ hard: L.hard && Math.random() < L.hard && kind != 'cut', gold: Math.random() < .12 });
    let n = 0;
    if (free > 0 && (kind != 'cut' || many || free >= M)) {  // 남은 떡을 쓰게 한다
      if (free < M - 1 && !many) { for (let i = 0; i < 12; i++) { const t = kind == 'ten' ? 10 : sizes(free + 1, M); if (t <= free || t - free > 10) continue; n = t; if (!has(n)) break; } if (n) { this.steam(n - free, opt()); return this.lastWant = n; } }
      for (let i = 0; i < 12; i++) { n = rnd(1, Math.min(M, free)); if (!has(n)) break; } return this.lastWant = n;
    }
    for (let i = 0; i < 12; i++) {
      if (kind == 'join' || kind == 'ten' && Math.random() < .6 || kind == 'teen') { const N = kind == 'ten' ? 10 : kind == 'teen' ? sizes(11, M) : sizes(3, M), a = kind == 'teen' && Math.random() < .5 ? 10 : rnd(Math.max(1, N - 10), Math.min(10, N - 1)); if (has(N) && i < 11) continue; this.steam(a, opt()); this.pend += N - a; this.after(.25, () => { this.pend -= N - a; this.steam(N - a); }); return this.lastWant = N; }
      const N = kind == 'ten' ? 10 : sizes(Math.min(M, Math.max(3, M - 4)), M), a = rnd(1, N - 1); if (has(a) && i < 11) continue; this.steam(N, { gold: Math.random() < .12 }); if ((L.s || L.w) > 1 && Math.random() < .6) this.next = [N - a]; return this.lastWant = a;
    }
  }
  tick(dt) {
    this.time += dt; const run = [...this.jobs]; this.jobs = []; for (const j of run) if ((j.t -= dt) <= 0) j.f(); else this.jobs.push(j);
    if (this.fev > 0 && !this.over) { this.fev -= dt; this.w.fever = this.fev > 0 ? 1 : 0; if (Math.random() < dt * 14) this.w.puffs.add((Math.random() - .5) * 11, 3.5 + Math.random() * 2, -5.5, { n: 1, c: ['#ffe27a', '#fff', '#ffb3d0'], v: .6, up: .4, s: .1, l: 1.3, g: 2.5 }); if (this.fev <= 0) this.ui.combo(this.combo, 0); }
    for (const h of this.ptr.values()) if (h.p) { const p = h.p, k = Math.min(1, dt * 24); p.x += (h.x - p.x) * k; p.z += (h.z - p.z) * k; p.y += (.55 + (p.z < -2.3 ? .5 : 0) - p.y) * Math.min(1, dt * 16); }
    for (const p of [...this.P]) {
      if (p.fly) { const f = p.fly; f.t += dt; const k = Math.min(1, f.t / f.T), e = k * k * (3 - 2 * k), ox = p.x, oz = p.z; p.x = f.x0 + (f.x1 - f.x0) * e; p.z = f.z0 + (f.z1 - f.z0) * e; p.y = f.y0 + (f.y1 - f.y0) * e + Math.sin(k * Math.PI) * f.arc; p.s = f.s0 + (f.s1 - f.s0) * e; for (const q of p.n) { q.x += (p.x - ox) * .92; q.z += (p.z - oz) * .92; } if (k >= 1) { p.fly = null; f.done?.(); } }
      else if (!p.held && !p.lock) p.y += (0 - p.y) * Math.min(1, dt * 18);
      if (p.dead) continue; if (p.mate && (p.mt -= dt) <= 0) p.mate = null;
    }
    // 놓인 떡끼리 겹치지 않게 서로 민다
    const S = this.P.filter(p => !p.held && !p.fly && !p.lock); for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const a = S[i], b = S[j]; if (a.mate == b || b.mate == a) continue; const dx = b.x - a.x, dz = b.z - a.z, ox = a.hw + b.hw + .1 - Math.abs(dx), oz = KEEP * 2 - Math.abs(dz); if (ox > 0 && oz > 0) { const v = Math.min(1, dt * 9); if (ox < oz * 1.6) { const s = (dx < 0 ? -1 : 1) * ox * .5 * v; a.x -= s; b.x += s; } else { const s = (dz < 0 ? -1 : dz > 0 ? 1 : i % 2 ? 1 : -1) * oz * .5 * v; a.z -= s; b.z += s; } } }
    for (const p of S) { p.x = clamp(p.x, -this.bx + p.hw, this.bx - p.hw); p.z = clamp(p.z, this.minZ, this.maxZ); }
    let gl = null; for (const h of this.ptr.values()) if (h.p && h.far && h.z > -2.15) { const q = this.near(h.p); if (q) { q.glow = 1; h.p.glow = 1; gl = q; } else h.p.glow = 0; } for (const p of this.P) { if (p != gl && !p.held) p.glow = Math.max(0, p.glow - dt * 6); p.step(dt); }
    const hid = new Set(); for (const p of this.P) if (p.mate && !p.mate.dead && !p.mate.held) hid.add(p.mate); for (const p of this.P) { p.m.visible = !hid.has(p) && !p.veil; p.draw(this.time, p.mate && hid.has(p.mate) ? p.mate : null); if (p.veil) p.sm.visible = false; this.ui.tag(p, p.tag && !p.fly && !p.veil && !p.counting && !hid.has(p) && !(p.mate) && !this.over); } this.beans.draw(this.P.filter(p => !p.veil));
    if (!this.over && this.md) { this.supply(); this.md.tick(dt); } for (const g of this.guests) this.guest(g, dt);
    if (this.moonTo != null) { const u = this.w.moon.u.ph; u.value += (this.moonTo - u.value) * Math.min(1, dt * 1.6); this.w.moon.u.hap.value = Math.abs(this.moonTo - u.value) > .006 || this.day == 15 && this.over || this.moonTo > .99 ? 1 : 0; }
  }
  // ── 손님
  newGuest(ai, x, z0 = -13, sc = 2.35) { const ch = new Char(ai, 0, {}); ch.ring.visible = false; ch.g.scale.setScalar(sc); ch.g.position.set(x * .4, FLOOR, z0); this.w.s.add(ch.g); const g = { ch, ai, x, z: SEATZ, st: 'in', an: 0, at: 0, sc, jump: 0 }; this.guests.push(g); return g; }
  guest(g, dt) {
    const p = g.ch.g.position, L = (v, t, s) => v + clamp(t - v, -s * dt, s * dt); let sp = 0, an = g.at > 0 ? g.an : g.mood || 0; if (g.at > 0) g.at -= dt;
    if (g.st == 'in') { const dx = g.x - p.x, dz = g.z - p.z, d = Math.hypot(dx, dz), v = 9 * dt; if (d < v) { p.x = g.x; p.z = g.z; g.st = 'wait'; g.arrive?.(); } else { p.x += dx / d * v; p.z += dz / d * v; g.ch.g.rotation.y = Math.atan2(dx, dz); sp = 6; } }
    else if (g.st == 'out') { p.z -= 8 * dt; p.x = L(p.x, g.x * .4 + 2.5, 2); g.ch.g.rotation.y = Math.PI - .2; sp = 6; if (p.z < -17) { this.rid(g); this.guests = this.guests.filter(q => q != g); return; } }
    else if (g.st == 'wait') { g.ch.g.rotation.y *= Math.max(0, 1 - dt * 8); if (g.party) an = 2; }
    if (g.jump > 0) { g.jump = Math.max(0, g.jump - dt * 1.7); p.y = FLOOR + Math.abs(Math.sin(g.jump * Math.PI * 2)) * .55; } else if (!g.big) p.y = FLOOR + land(p.z); g.ch.pose(dt, { sp, an }); g.ch.blob.visible = true;
    if (g.bub) { const h = g.ch.r.top * g.sc, [x, y] = this.w.project(p.x, p.y + h * (g.side ? .62 : 1) + .25, p.z), hw = g.bub.firstChild.offsetWidth / 2; let X = x; if (g.side) X = this.w.project(p.x + g.sc * .52, p.y, p.z)[0] + hw + 14; this.ui.at(g.bub, clamp(X, hw + 8, innerWidth - hw - 8), Math.max(g.side ? 170 : 135, y)); }
  }
  bubble(g, want, tail = '') { g.bub?.remove(); const e = g.bub = el('div', 'bub' + (g.side ? ' side' : '')); e.innerHTML = `<div class="in">${want.map(v => `<span class="w" data-v="${v}"><b>${v}</b>${this.L.dots ? dots(v) : ''}</span>`).join('')}${tail}</div><div class="bar"><i></i></div>`; this.ui.lay.append(e); e.addEventListener('pointerdown', () => { if (this.md?.call) this.md.call(); else if (g.voice) this.snd.say(g.voice, 3); }); }
  eat(p, g, then) { const c = g.ch.g.position; p.lock = p.eaten = true; p.tag = false; this.flyTo(p, c.x, c.z + .9, { y: FLOOR + g.ch.r.eye[1] * g.sc * .8, t: .38, arc: .7, s: .55, done: () => { this.del(p); this.snd.fx('yum'); this.w.puffs.add(c.x, FLOOR + 1.6 * g.sc / 2, c.z + 1.2, { n: 12, c: ['#fff', '#ffe08a', '#ffb3c6'], v: 2.4, up: 2.5, s: .1 }); then?.(); } }); }
  // 틀린 떡은 하나씩 세어 보이고 돌려준다
  back(p, g, want) { const c = p.c; this.cold(); this.rec(want, 0); this.snd.fx('no'); p.lock = true; p.tag = true; this.slip++; const [x, y] = this.w.project(p.x, .8, p.z); this.flyTo(p, clamp(p.x, -this.bx + p.hw, this.bx - p.hw), -1.9, { t: .22, arc: .3, y: .35 }); this.after(.25, () => { p.counting = false; this.count(p, 1); }); this.ui.float(c < want ? '모자라요!' : '많아요!', x, y - 40, 'bad'); this.after(.35 + c * .13, () => { if (p.dead) return; p.lock = false; this.after(1.2, () => { if (!this.show) p.tag = false; }); const [X, Z] = this.spot(c, p); this.flyTo(p, X, Z, { t: .35, arc: .8 }); }); }
  // 처음 배울 때 손으로 보여 준다
  p2(x, y, z) { return this.w.project(x, y, z); }
  hintJoin(t, a, b) { this.ui.guide(this.p2(a.x, .3, a.z), this.p2(b.x, .3, b.z), t); }
  hintCut(t, p, k) { const x = (p.n[k - 1].x + p.n[k].x) / 2; this.ui.guide(this.p2(x, .3, p.z - 1.0), this.p2(x, .3, p.z + .9), t); }
  // 혼자 해 볼 틈을 준다: 시범은 두 번 되풀이하고 쉬었다 다시 나온다
  tired(t) { if (t < 3.9) return false; this.slip += .5; return true; }
  hintGive(t, p, g) { this.ui.guide(this.p2(p.x, .3, p.z), this.p2(g.ch.g.position.x, 1.2, SEATZ + 1), t); }
  // want를 만드는 다음 한 수를 찾아 손으로 보여 준다
  hint(t, want, g) { const S = this.P.filter(p => !p.fly && !p.lock); if ([...this.ptr.values()].some(h => h.p && h.far)) { this.ui.guide(null); return; } const e = S.find(p => p.c == want); if (e) return this.hintGive(t, e, g); for (const a of S) for (const b of S) if (a.id < b.id && a.c + b.c == want) return this.hintJoin(t, a, b); const c = S.find(p => p.c > want && !p.hard); if (c) return this.hintCut(t, c, want); const [a, b] = S; if (b) return this.hintJoin(t, a, b); this.ui.guide(null); }
}
const L_tut = (L, g) => L.tut && g.i < 2;
// ── 떡집: 손님이 자리마다 와서 수를 말한다
class Shop {
  constructor(G, L) { this.G = G; this.L = L; G.goal = L.n; this.cnt = 0; this.served = 0; this.seat = [null, null, null]; this.wait = .4; this.idle = 0; G.next = []; G.lastWant = 0; this.pool = []; G.w.plates.forEach((p, i) => p.visible = this.seats(L.s).includes(i)); G.snd.say('r_shop', 3); }
  seats(n) { return n == 1 ? [1] : n == 2 ? [0, 2] : [0, 1, 2]; }
  get open() { return this.seat.filter(g => g && g.want).map(g => g.want); }
  tick(dt) {
    const G = this.G, L = this.L; this.wait -= dt; const n = this.cnt < 2 ? 1 : L.s, free = this.seats(n == 1 && L.s == 3 ? 1 : L.s).filter(i => !this.seat[i]);
    if (this.wait <= 0 && this.cnt < L.n && free.length && this.seat.filter(Boolean).length < n) this.come(pick(free));
    let w = null; for (const g of this.seat) { if (!g || g.st != 'wait' || !g.want) continue; if (!w || g.t < w.t) w = g; if (!(G.easy || G.fev > 0 || (L.tut && g.i < 2))) g.t -= dt; const k = clamp(g.t / g.T, 0, 1), b = g.bub?.querySelector('.bar i'); if (b) { b.style.width = k * 100 + '%'; g.bub.classList.toggle('hurry', k < .3); } g.mood = k < .3 ? 4 : 0; if (k < .3 && !g.warn) { g.warn = 1; G.snd.fx('tick'); } if (g.t <= 0) this.leave(g); }
    // 처음 두 손님이거나 오래 멈춰 있으면 손이 나타난다
    this.idle += dt; if (G.ptr.size) this.idle = 0; if (w && !w.want) w = null; if (w && (L.tut && w.i < 2 ? this.idle > .8 : this.idle > 9)) { if (!this.hs) { this.hs = G.time; if (L.tut && w.i < 2) { const e = G.P.find(p => p.c == w.want); G.snd.say(e ? 't_plate' : L.tut == 'join' ? 't_join' : 't_cut', 1); } } if (w.br && !w.br[1]) { const S = G.P.filter(p => !p.fly && !p.lock), e = S.find(p => p.c < w.want), c = S.find(p => p.c > 1 && !p.hard); if (e) G.hintGive(G.time - this.hs, e, w); else if (c) G.hintCut(G.time - this.hs, c, Math.min(c.c, w.want) >> 1); } else G.hint(G.time - this.hs, w.want, w); if (!(L.tut && w.i < 2) && G.tired(G.time - this.hs)) { this.idle = 0; G.ui.guide(null); } } else { this.hs = 0; G.ui.guide(null); }
  }
  come(i) { const G = this.G, L = this.L; if (L.endless) { const k = this.served; L.br = k > 9 ? .22 : 0; L.rush = k > 15 ? .18 : 0; L.M = [5, 7, 9, 10, 12, 15][Math.min(5, k / 8 | 0)]; L.s = k < 4 ? 1 : k < 14 ? 2 : 3; L.p = Math.max(26, 52 - k * .6); G.w.plates.forEach((p, i) => p.visible = this.seats(L.s).includes(i)); L.hard = k > 20 ? .15 : 0; } const want = G.order(this.open); if (!this.pool.length) this.pool = [...GUEST].sort(() => Math.random() - .5); const g = G.newGuest(this.pool.pop(), SEAT[i]); g.seat = i; g.i = this.cnt++; g.want = want; const L1 = this.L, brOk = want >= 3 && want <= 15 && !L1.dots; if (brOk && (L1.br && (this.nbr == null && this.cnt > 2 || Math.random() < L1.br))) { g.br = [want, 0]; this.nbr = 1; } else if (L1.rush && this.cnt > 3 && this.seat.filter(q => q && q.rush).length == 0 && Math.random() < L1.rush) g.rush = 1; g.T = g.t = (g.rush ? .55 : g.br ? 1.25 : 1) * this.L.p * (G.save.tools.fan ? 1.3 : 1) * (1 - .22 * Math.min(1, g.i / this.L.n)); this.seat[i] = g; this.wait = 1.1; g.vc = pick(['F1', 'F4']); g.voice = g.br ? `br${want}_${g.vc}` : `sp${want}_${g.vc}`; G.snd.warm([g.voice, `p${1 + g.i % 6}_${g.vc}`]); g.arrive = () => { this.sign(g); if (g.br && !G.save.brSeen) { G.save.brSeen = 1; G.snd.say('t_br', 3); } else if (g.rush) { G.snd.say('rush_' + g.vc, 2, () => g.want && G.snd.say(g.voice, 1)); g.an = 4; g.at = .8; } else G.snd.say(g.voice, 2); G.snd.fx('ui'); }; }
  // 가지 손님의 말풍선은 교과서의 가지 그림: 위에 모두, 아래에 빈칸 둘
  sign(g) { const G = this.G; if (!g.br) { G.bubble(g, [g.want]); if (g.rush) g.bub.classList.add('rush'); return; } const w = g.bub?.querySelector('.bar i')?.style.width; G.bubble(g, [g.br[0]]); const [N, a] = g.br; g.bub.classList.add('br'); g.bub.querySelector('.in').innerHTML = tree(N, a || '', a ? '?' : ''); if (w) g.bub.querySelector('.bar i').style.width = w; }
  half(p, g) { const G = this.G, a = p.c; g.br[1] = a; g.want -= a; g.tw = p.tw; if (g.tw) g.tw.n++; g.t = Math.min(g.T, g.t + 6); G.snd.fx('ok', G.combo); G.eat(p, g, () => { g.jump = .5; if (g.want && g.bub) { this.sign(g); G.snd.say('rest_' + g.vc, 2); } }); }
  give(p, h) { const G = this.G; let g = null, bd = 150; for (const q of this.seat) if (q && q.want && q.st == 'wait') { const [x, y] = G.w.project(q.x, 1, SEATZ + .8), d = Math.abs(x - h.px) + Math.max(0, Math.abs(y - h.py) - 130) * .5, lim = Math.max(110, innerWidth * .12); if (d < lim && d < bd + lim) { if (!g || d < bd) { g = q; bd = d; } } } if (!g) return false; if (g.br && !g.br[1]) { if (p.c < g.want) { this.half(p, g); return true; } if (p.c == g.want) { G.snd.say('br_no_' + g.vc, 2); g.at = .7; g.an = 4; const [X, Z] = G.spot(p.c, p); G.flyTo(p, X, Z, { t: .4, arc: 1 }); return true; } } if (p.c != g.want) { g.at = .7; g.an = 4; G.snd.say((p.c < g.want ? 'under_' : 'over_') + g.vc, 2); if (!G.easy && !(L_tut(this.L, g))) g.t -= g.T * .06; G.back(p, g, g.want); return true; } this.serve(p, g); return true; }
  serve(p, g) {
    const G = this.G, k = g.t / g.T; G.rec(g.br ? g.br[0] : g.want, 1); if (g.br) { const [N, a] = g.br, [bx, by] = G.w.project(g.x, 1.4, SEATZ); G.ui.bond(a, N - a, 'cut', bx, by + 70); G.fact(a, N - a, 'fs'); G.snd.say(`fs${a}_${N - a}`, 2); } g.want = 0; const [x, y] = G.w.project(g.x, 2.2, SEATZ), tw = p.tw, gold = p.gold; g.bub.classList.add('ok'); G.hot(); G.snd.fx('ok', G.combo); this.idle = 0; this.hs = 0; const told = !g.br && G.told(p, ...G.w.project(g.x, .6, SEATZ + 1.6));
    G.eat(p, g, () => { g.jump = 1; g.an = 2; g.at = 1; let n = 2 + (k > .6 ? 1 : 0) + (G.combo >= 3 ? 1 : 0) + (G.combo >= 6 ? 1 : 0); if (g.br) n += 3; if (g.rush) { n *= 2; G.ui.float('번개 배달!', x, y - 60, 'gold'); } if (gold) { n *= 2; G.ui.float('황금 떡!', x, y - 60, 'gold'); } if (tw && ++tw.n == 2) { n += 5; G.ui.float('쌍둥이 떡!', x, y - 100, 'gold'); G.snd.say('twin', 2); G.snd.fx('magic'); } else if (!told) G.snd.say(`p${1 + g.i % 6}_${g.vc}`, 1); G.earn(n, x, y); G.after(.9, () => { g.bub?.remove(); g.bub = null; g.st = 'out'; if (this.seat[g.seat] == g) this.seat[g.seat] = null; this.wait = Math.max(this.wait, .3); }); this.end1(1); });
  }
  leave(g) { const G = this.G; G.rec(g.want, 0); g.want = 0; G.snd.say('bye_' + g.vc, 3); g.mood = 4; g.bub?.remove(); g.bub = null; G.hurt(); G.after(.8, () => { g.st = 'out'; if (this.seat[g.seat] == g) this.seat[g.seat] = null; this.end1(0); }); }
  end1(ok) { this.served++; const G = this.G; G.prog(this.served); if (this.L.endless) $('#prog').innerHTML = `<b>${G.fed = (G.fed || 0) + (ok ? 1 : 0)}</b>`; if (this.served >= this.L.n && !G.over) { if (!G.P.length) { const [x, y] = G.w.project(0, .5, 0); G.ui.float('싹싹 다 썼다!', x, y, 'gold'); G.earn(6, x, y); } G.finish(true); } }
  end() { }
}
// ── 호랑이 고개: 다가오는 호랑이에게 수를 맞춘 떡을 던져 물러나게 한다
class Tiger {
  constructor(G, L) { this.G = G; this.L = L; G.goal = L.n; this.ate = 0; this.want = []; this.z = -17; G.next = []; G.lastWant = 0; const g = this.g = G.newGuest(10, 0, -17, 4.1); g.st = 'big'; g.big = g.side = 1; this.kn = 0; this.stp = 0; this.idle = 0; G.snd.say('r_tiger', 3, () => { if (!G.over && G.md == this) G.snd.say('tg1', 3, () => this.call()); }); G.after(.6, () => { G.snd.fx('roar'); G.w.shake = 1; this.ask(); }); }
  ask() { const G = this.G; while (this.want.length < Math.min(this.L.w, this.L.n - this.ate - 0) && this.ate + this.want.length < this.L.n) this.want.push(G.order(this.want)); G.bubble(this.g, this.want); G.snd.warm(this.want.map(v => 'tw' + v)); this.call(); }
  get open() { return this.want; }
  // 바라는 수를 차례로 말한다
  call(i = 0) { const v = this.want[i]; if (v && !this.G.over && this.G.md == this) this.G.snd.say('tw' + v, 2, () => this.call(i + 1)); }
  tick(dt) {
    const G = this.G, g = this.g, p = g.ch.g.position, near = -6.1, far = -17; this.idle += dt; if (G.ptr.size) this.idle = 0;
    if (this.kn > 0) { this.kn -= dt; this.z = Math.max(far, this.z - dt * 9); } else if (!this.full) { if (!G.easy && G.fev <= 0) this.z += (near - far) / this.L.v * dt * (1 + .35 * this.ate / this.L.n); if ((this.stp -= dt) < 0) { this.stp = .62; const c = (this.z - far) / (near - far); if (c > .45) { G.snd.fx('step'); G.w.shake = Math.max(G.w.shake, (c - .4) * .55); } } }
    p.z = this.z; p.x = Math.sin(this.z * .3) * .5 * clamp((-this.z - 7) / 8, 0, 1); const w = Math.sin(G.time * 5.1), wk = this.kn <= 0 && !this.full; p.y = FLOOR + land(this.z) + (this.kn > 0 ? Math.abs(Math.sin(this.kn * 9)) * .5 : wk ? Math.abs(w) * .1 : 0); g.ch.g.rotation.z = wk ? w * .045 : 0; g.ch.g.rotation.y = 0;
    const k = clamp((this.z - far) / (near - far), 0, 1), b = g.bub?.querySelector('.bar i'); if (b) { b.style.width = (1 - k) * 100 + '%'; g.bub.classList.toggle('hurry', k > .72); } $('#warn').style.opacity = this.full ? 0 : clamp((k - .55) * 2, 0, .9); g.mood = this.full ? 6 : k > .6 && this.kn <= 0 ? 3 : 0;
    if (this.z >= near) { this.z = near - .1; this.kn = .75; g.at = .6; g.an = 3; G.snd.fx('roar'); G.snd.say('tg2', 3); G.hurt(); }
    if (this.want.length && this.idle > (this.L.dots && !this.ate ? 1.2 : 9)) { this.hs ||= G.time; G.hint(G.time - this.hs, this.want[0], g); } else { this.hs = 0; G.ui.guide(null); }
  }
  give(p) {
    const G = this.G, g = this.g; if (this.full || G.over) return false; const i = this.want.indexOf(p.c); if (i < 0) { const w = this.want.reduce((a, b) => Math.abs(b - p.c) < Math.abs(a - p.c) ? b : a, this.want[0] || 1); this.z += .5; G.snd.say('tg4', 2); G.back(p, g, w); return true; }
    const v = this.want.splice(i, 1)[0], tw = p.tw, gold = p.gold; G.rec(v, 1); G.hot(); G.snd.fx('throw'); G.snd.fx('ok', G.combo); g.bub?.querySelector(`[data-v="${v}"]:not(.ok)`)?.classList.add('ok'); G.told(p, ...G.w.project(1.5, 1, -3.4));
    G.eat(p, g, () => { this.ate++; this.kn = .42; g.jump = 0; g.at = .9; g.an = 1; G.w.shake = .8; const [x, y] = G.w.project(g.ch.g.position.x, 3, this.z); let n = 2 + (G.combo >= 3 ? 1 : 0) + (gold ? 3 : 0); if (tw && ++tw.n == 2) { n += 5; this.kn = .8; G.ui.float('쌍둥이 떡!', x, y - 40, 'gold'); G.snd.fx('magic'); } G.earn(n, x, y); G.prog(this.ate); if (this.ate >= this.L.n) { this.full = 1; g.bub?.remove(); g.bub = null; g.mood = 6; G.snd.fx('win'); G.snd.say('tg3', 3); G.finish(true); g.party = 0; } else { this.ask(); } }); return true;
  }
  end() { }
}
// ── 도깨비 감투: 감투를 쓴 콩은 보이지 않는다. 숨은 콩의 수만큼 떡을 만들어 도깨비에게 던진다
const L9 = L => L.n > 8;
class Goblin {
  constructor(G, L) {
    this.G = G; this.L = L; G.goal = L.n; this.hp = 0; G.minZ = .25; const g = this.g = G.newGuest(23, 0, -13, 3.1); g.side = 1; G.snd.say('r_goblin', 3); g.arrive = () => { G.snd.say('gb1', 2); G.after(.7, () => this.round()); };
    const c = this.cap = new T.Group(); c.add(mesh([[sph(1, 30, 18), '#3d2f63', { s: [1, .82, .8], p: [0, .05, 0], c2: '#6d56a5' }], [tor(.98, .09), '#ffd34d', { r: [Math.PI / 2, 0, 0], s: [1, .82, 1], p: [0, .14, 0] }], [sph(.17), '#ffd34d', { p: [0, .92, 0] }]])); c.visible = false; G.w.s.add(c); this.up = 0; this.idle = 0;
  }
  ammo() {  // 던질 떡: 딱 맞는 떡이 있거나, 붙이거나 잘라야 한다
    const G = this.G, b = this.ans, M = Math.min(10, this.L.M), q = this.hp < 2 && this.L.n < 9 ? 0 : Math.random(); let l; if (q < .3) l = [b]; else if (q < .65 && b > 1) { const x = rnd(1, b - 1); l = [x, b - x]; } else l = b < M ? [Math.min(M, b + rnd(1, 3))] : [b - 2, 2];
    while (l.length < (l.length == 1 && q < .3 ? 3 : 2)) { const x = rnd(1, Math.min(6, M)); if (x != b && !l.includes(x)) l.push(x); } l.sort(() => Math.random() - .5).forEach((n, i) => G.after(.25 + i * .2, () => G.steam(n)));
  }
  round(again) {
    const G = this.G, L = this.L; if (G.over) return; for (const p of [...G.P]) { if (!p.lock) G.w.puffs.add(p.x, .4, p.z, { n: 6, c: ['#fff'], v: 2 }); G.del(p); } G.ptr.clear(); let N, a; if (again) [N, a] = again; else for (let i = 0; i < 20; i++) { N = L.teen ? rnd(11, L.M) : rnd(Math.max(3, L.M - 5), L.M); a = L.teen ? (Math.random() < .5 ? 10 : rnd(Math.max(1, N - 10), Math.min(10, N - 1))) : rnd(1, N - 1); if (N + '_' + a != this.last) break; } this.last = N + '_' + a; const b = N - a, f = this.f = Math.random() < .5 ? -1 : 1; this.N = N; this.a = a; this.ans = b; this.tries = 0;
    const cw = halfW(Math.min(10, L.M - 1)) + .1, W = halfW(a) + cw + .08, col = rnd(0, 5), z = -1.15; this.pa = G.add(a, f * (-W + halfW(a)), z, col); this.pb = G.add(b, f * (W - cw), z, col); for (const p of [this.pa, this.pb]) { p.lock = true; p.kick(8); } G.snd.fx('plop');
    const c = this.cap; c.visible = true; c.scale.set(cw, 1, 1.05); this.ct = 0; this.cx = this.pb.x; this.cz = z; c.position.set(this.cx, 5, z); c.rotation.set(0, 0, 0); this.up = 0; this.T = this.t = L.p * (G.save.tools.fan ? 1.3 : 1); this.on = 0; this.g.voice = 'gw' + N; G.bubble(this.g, [N]); this.g.bub.classList.add('br'); this.g.bub.querySelector('.in').innerHTML = tree(N, f > 0 ? a : '?', f > 0 ? '?' : a); G.snd.say('gw' + N, 2); this.strip(G.easy || this.hp < 2 && L.n < 9); this.ammo();
    G.after(.55, () => { this.pb.veil = true; G.snd.fx('poof'); G.w.puffs.add(this.cx, .5, z, { n: 14, c: ['#b79cff', '#fff'], v: 3, up: 2, s: .14 }); this.pa.tag = true; this.on = 1; });
  }
  strip(on) { $('#side').innerHTML = on ? `<div class="strip">${dots(this.N, this.a, 'big')}</div>` : ''; }
  // 정답을 보여 주며 감투를 벗긴다
  reveal() { this.on = 0; this.up = .01; this.pb.veil = false; this.pb.tag = true; const G = this.G, l = this.f > 0 ? [this.a, this.ans] : [this.ans, this.a], [x, y] = G.w.project(0, .6, -1); G.ui.bond(l[0], l[1], 'cut', x, y + 60); G.snd.say(`fs${l[0]}_${l[1]}`, 3); }
  give(p) {
    const G = this.G, g = this.g; if (!this.on || G.over) return false;
    if (p.c != this.ans) { G.snd.say('gb3', 3); g.at = .9; g.an = 2; this.strip(1); G.back(p, g, this.N); this.t = Math.min(this.T, this.t + 5); if (this.tries++ && (this.hp > 1 || L9(this.L))) G.hurt(); return true; }
    if (!this.tries) G.rec(this.N, 1); const tw = p.tw, gold = p.gold, k = this.t / this.T; G.hot(); G.snd.fx('ok', G.combo); G.snd.fx('throw'); this.reveal();
    G.eat(p, g, () => { this.hp++; g.at = 1.3; g.an = 1; G.w.shake = 1; G.snd.fx('bonk'); const [X, Y] = G.w.project(0, 2.6, SEATZ); G.ui.float('명중!', X, Y, 'gold'); G.earn(3 + (G.combo >= 3 ? 2 : 0) + (k > .5 ? 1 : 0) + (gold ? 3 : 0), X, Y); G.prog(this.hp); this.strip(0); if (this.hp >= this.L.n) { g.bub?.remove(); g.bub = null; g.mood = 4; G.snd.fx('win'); G.after(.6, () => G.snd.say('gb4', 3)); G.finish(true); g.party = 0; } else G.after(1.5, () => { if (this.hp % 2) G.snd.say('gb2', 2); this.round(); }); }); return true;
  }
  tick(dt) {
    const G = this.G, c = this.cap; if (this.up) { this.up += dt; c.position.y += dt * 9; c.position.z -= dt * 7; c.rotation.x -= dt * 7; if (this.up > 1.4) { c.visible = false; this.up = 0; } } else if (c.visible) { this.ct += dt; const k = Math.min(1, this.ct / .5); c.position.set(this.cx, 5 * (1 - k * k) + (k == 1 ? Math.abs(Math.sin(G.time * 3)) * .04 : 0), this.cz); c.rotation.set(0, 0, Math.sin(G.time * 3) * .025); }
    this.idle += dt; if (G.ptr.size || !this.on) this.idle = 0; if (this.on && this.idle > (this.hp || this.L.n > 8 ? 12 : 5)) { this.hs ||= G.time; if (!this.sd) { this.sd = 1; this.strip(1); } G.hint(G.time - this.hs, this.ans, this.g); } else { this.hs = this.sd = 0; G.ui.guide(null); }
    if (this.on && !G.easy && G.fev <= 0) { this.t -= dt; const k = clamp(this.t / this.T, 0, 1), b = this.g.bub?.querySelector('.bar i'); if (b) { b.style.width = k * 100 + '%'; this.g.bub.classList.toggle('hurry', k < .3); } if (this.t <= 0) { G.rec(this.N, 0); this.reveal(); G.snd.say('gb3', 3); this.g.at = 1; this.g.an = 2; const q = [this.N, this.a]; G.hurt(); G.after(2.6, () => this.round(q)); } }
  }
  end() { this.cap.removeFromParent(); this.G.minZ = -1.5; }
}
// ── 보물 상자: 같은 떡을 서로 다르게 잘라 자물쇠 줄을 모두 채운다
class Chest {
  constructor(G, L) { this.G = G; this.L = L; G.goal = L.L.reduce((s, n) => s + n - 1, 0); this.i = 0; this.tot = 0; const o = this.o = new T.Group(); o.add(mesh([[box(2.6, 1.1, 1.5, .12), '#a8643c', { p: [0, .55, 0], c2: '#c98550' }], ...[-1, 0, 1].map(k => [box(.2, 1.14, 1.54, .04), '#ffd34d', { p: [k * 1.05, .56, 0] }])])); const lid = this.lid = new T.Group(); lid.add(mesh([[cyl(.76, .76, 2.6, 28), '#b87044', { p: [0, 0, .75], r: [0, 0, Math.PI / 2], s: [.85, 1, 1], c2: '#d99058' }], ...[-1, 0, 1].map(k => [cyl(.785, .785, .2, 28), '#ffd34d', { p: [k * 1.05, 0, .75], r: [0, 0, Math.PI / 2], s: [.85, 1, 1] }]), [box(.42, .46, .16, .07), '#ffd34d', { p: [0, -.06, 1.53] }], [sph(.07), '#6b3f2b', { p: [0, -.05, 1.63] }]])); lid.position.set(0, 1.1, -.75); o.add(lid); o.position.set(0, .4, -3.5); o.scale.setScalar(.95); G.w.s.add(o); this.op = 0; const c = this.g = G.newGuest(2, -3.3, -9); c.arrive = () => { }; G.snd.say('r_chest', 3); G.after(.1, () => this.box()); this.N = 0; this.found = new Set(); this.T = this.t = 60; }
  box() { const G = this.G, n = this.N = this.L.L[this.i]; this.found = new Set(); this.T = this.t = this.L.p * (G.save.tools.fan ? 1.3 : 1); this.op = 0; $('#side').innerHTML = `<div class="stair n${n}"><div class="bar"><i></i></div><div class="cols">${Array.from({ length: n - 1 }, (_, i) => `<div class="col" data-k="${i + 1}"><b>${i + 1}</b>${Array.from({ length: n }, (_, j) => `<i class="${j <= i ? 'a' : 'b'}"></i>`).join('')}<b>${n - 1 - i}</b></div>`).join('')}</div></div>`; if (this.i) G.snd.say('al' + n, 2); else G.after(4.2, () => { if (G.md == this && !this.found.size) G.snd.say('al' + n, 1); }); this.fresh(); }
  fresh() { const G = this.G; if (G.over || G.md != this) return; const p = this.p = G.steam(this.N); p.tag = false; p.fly.x1 = 0; p.fly.z1 = .3; this.mv = 0; }
  canCut(p, k) { return p == this.p; }
  onCut(p, q, A, B) {
    const G = this.G; this.p = null; p.lock = q.lock = true; p.z = q.z = p.z; this.idle = 0; const col = $(`#side .col[data-k="${A}"]`);
    if (this.found.has(A)) { G.slip++; G.cold(); G.rec(this.N, 0); col.classList.remove('dup'); void col.offsetWidth; col.classList.add('dup'); this.t -= 4; G.after(.35, () => { G.snd.fx('no'); G.snd.say('dup', 3); }); G.after(1.15, () => { if (!q.dead) G.del(q); if (!p.dead) G.del(p); G.w.puffs.add(p.x, .4, p.z, { n: 14, c: ['#fff'], v: 3 }); G.snd.fx('poof'); this.fresh(); }); return; }
    this.found.add(A); G.rec(this.N, 1); G.hot(); G.snd.fx('ok', G.combo); G.after(.6, () => { col.classList.add('on'); G.snd.fx('magic'); const r = col.getBoundingClientRect(); G.earn(1 + (G.combo >= 4 ? 1 : 0), r.left + r.width / 2, r.top + 40); for (const e of [p, q]) if (!e.dead) { e.tag = false; G.flyTo(e, 0, -3.5, { y: 1.2, s: .2, t: .4, arc: 1.4, done: () => G.del(e) }); } });
    this.tot++; if (this.found.size < this.N - 1) G.after(.95, () => { G.prog(this.tot); this.fresh(); }); else G.after(1.1, () => { G.prog(this.tot); this.op = 1; G.snd.fx('chest'); G.snd.say('open', 3); this.g.jump = 1; this.g.at = 2; this.g.an = 2; G.w.puffs.add(0, 2, -3.4, { n: 50, c: ['#ffd34d', '#ff9fc4', '#fff', '#8fd9c0'], v: 5, up: 7, s: .15, l: 1.4 }); const [x, y] = G.w.project(0, 2, -3.4); G.earn(4 + this.N, x, y); this.i++; if (this.i >= this.L.L.length) G.finish(true); else G.after(2.2, () => this.box()); });
  }
  tick(dt) {
    const G = this.G; this.lid.rotation.x += ((this.op ? -1.5 : 0) - this.lid.rotation.x) * Math.min(1, dt * 7); if (this.op || !this.N) return; if (!G.easy && G.fev <= 0) this.t -= dt; const k = clamp(this.t / this.T, 0, 1), b = $('#side .bar i'); if (b) { b.style.width = k * 100 + '%'; b.parentNode.classList.toggle('hurry', k < .25); } if (this.t <= 0) { this.t = this.T * .5; G.hurt(); return; }
    const p = this.p; if (p && !p.fly && !p.held && this.L.mv && this.i) { this.mv += dt; p.x = Math.sin(this.mv * 1.05) * Math.min(1.7, G.bx - p.hw); }
    this.idle = (this.idle || 0) + dt; if (G.ptr.size) this.idle = 0; const f = Array.from({ length: this.N - 1 }, (_, i) => i + 1).find(i => !this.found.has(i)); if (p && !p.fly && f && this.idle > (this.i || this.found.size ? 8 : 2.5)) { this.hs ||= G.time; G.hintCut(G.time - this.hs, p, f); } else { this.hs = 0; G.ui.guide(null); }
  }
  end() { this.o.removeFromParent(); }
}
// ── 말랑 놀이터: 큰 화면으로 보여 주며 이야기할 때
class Free {
  constructor(G, L) { this.G = G; G.goal = 0; G.maxZ = 0; const e = $('#pad'); e.hidden = false; e.classList.add('live'); e.innerHTML = Array.from({ length: 10 }, (_, i) => `<button data-n="${i + 1}">${i + 1}</button>`).join('') + `<button data-n="0" class="bin" aria-label="모두 치우기">${IC.bin}</button>`; e.onpointerdown = v => { const b = v.target.closest('button'); if (!b) return; const n = +b.dataset.n; if (!n) { G.snd.fx('poof'); for (const p of [...G.P]) if (!p.held) G.del(p); } else if (G.P.reduce((s, p) => s + p.c, 0) + n <= 60 && G.P.length < 10) { G.steam(n).tag = true; G.snd.say('n' + n, 1); } }; this.g = G.newGuest(2, -3.5, -9); this.g2 = G.newGuest(13, 3.5, -9); G.snd.say('r_free', 2); G.steam(5).tag = true; }
  give(p) { const g = p.x < 0 ? this.g : this.g2; if (g.st != 'wait') return false; this.G.eat(p, g, () => { g.jump = 1; g.at = 1; g.an = 2; }); return true; }
  tick() { } end() { this.G.maxZ = 1.7; $('#pad').onpointerdown = null; $('#pad').classList.remove('live'); }
}
