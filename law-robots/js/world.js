// 게임의 셈: 법 문장, 로봇, 이웃, 수레, 대왕. 그리기와 떨어져 있어서 node로도 돌아간다.
export const HOW = {
  no: { t: '들어갈 수 없다', p: '에', neg: 1 }, ok: { t: '들어갈 수 있다', p: '에' }, runno: { t: '달릴 수 없다', p: '에서', neg: 1 },
  talkno: { t: '말할 수 없다', p: '에서', neg: 1 }, talkok: { t: '말할 수 있다', p: '에서' }, work: { t: '일해야 한다', p: '에서' }, rest: { t: '쉬어야 한다', p: '에서' },
  exempt: { t: '지키지 않아도 된다', p: '을' }, obey: { t: '지켜야 한다', p: '을' },
};
const WHO = ['어린이', '어른', '노인', '토끼', '곰', '로봇', '수레', '대왕', '누구나'];
export const kindOf = w => WHO.includes(w) ? 0 : HOW[w] ? 2 : 1;               // 0 누가 1 어디 2 어쩐다
export const label = w => HOW[w] ? HOW[w].t : w;
const bat = s => (s.charCodeAt(s.length - 1) - 0xac00) % 28 > 0;
// 칸에 끼운 낱말을 문장에 맞게 읽는다: [낱말, 토씨]
export function parts(s) {
  const [a, b, c] = s, h = HOW[c]; return [a ? a == '누구나' ? [h?.neg ? '누구도' : '누구나', ''] : [a, bat(a) ? '은' : '는'] : null, b ? [b, b == '법' ? '을' : h ? h.p : '에'] : null, h ? [h.t, ''] : null];
}
export const sentence = s => parts(s).map(p => p ? p.join('') : '□□').join(' ');

export class Grid {
  constructor(w, h) { this.w = w; this.h = h; this.c = new Array(w * h).fill('.'); }
  get(x, z) { return x < 0 || z < 0 || x >= this.w || z >= this.h ? '#' : this.c[z * this.w + x]; }
  set(x, z, v) { if (x >= 0 && z >= 0 && x < this.w && z < this.h) this.c[z * this.w + x] = v; }
  fill(x, z, w, h, v) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, z + j, v); }
  // 울타리로 두른 방. 문은 [x, z] 칸
  room(k, x, z, w, h, doors) { this.fill(x, z, w, h, '#'); this.fill(x + 1, z + 1, w - 2, h - 2, k); doors.forEach(d => this.set(d[0], d[1], k)); }
  solid(x, z) { const c = this.get(x, z); return c == '#' || c == 'X'; }
  zone(x, z) { const c = this.get(x, z); return c >= 'a' && c <= 'h' ? c : ''; }
}
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
export const SLOT = 1.75, VIEW = 5.2, FOV = 1.0;

export class World {
  constructor(L, { easy = false, seed = 1, ph = 0, act = -1 } = {}) {
    this.L = L; this.easy = easy; this.seed = seed; const g = this.g = new Grid(L.w, L.h); g.fill(0, 0, L.w, 1, '#'); g.fill(0, L.h - 1, L.w, 1, '#'); g.fill(0, 0, 1, L.h, '#'); g.fill(L.w - 1, 0, 1, L.h, '#'); L.map(g);
    this.Z = L.zones; this.ev = []; this.t = 0; this.time = 0; this.over = null;
    this.boards = L.boards.map((b, i) => ({ i, x: b.x + .5, z: b.z + .5, s: [...b.s], lock: b.lock || [0, 0, 0], off: !!b.off, tl: 0 })); L.boards.forEach(b => g.fill(b.x - 2, b.z, 5, 1, 'X'));
    (L.props || []).forEach(p => { if (!p[4]) { const [w, h] = SIZE[p[0]] || [1, 1]; g.fill(p[1], p[2], w, h, 'X'); } });
    this.words = []; L.words.forEach(w => this.addWord(w[0], w[1] + .5, w[2] + .5, { inf: w[3] }));
    this.coins = (L.coins || []).map(c => ({ x: c[0] + .5, z: c[1] + .5, got: 0 }));
    this.bots = (L.bots || []).map((b, i) => this.mkBot(b, i));
    this.carts = this.mkCarts(L.carts || []);
    this.folks = (L.folks || []).map((f, i) => this.mkFolk(f, i));
    this.hp = this.max = easy ? 6 : L.hp || 3; this.hits = 0; this.got = 0; this.combo = 0; this.score = 0; this.fixed = 0; this.win = 0;
    this.me = { tags: ['어린이', '나'], x: L.start[0] + .5, z: L.start[1] + .5, a: 0, r: .34, vx: 0, vz: 0, dash: 0, cd: 0, run: 0, inv: 1, hold: null, sp: 0, stun: 0 };
    this.st = { x: this.me.x, z: this.me.z }; this.waves = []; this.stamps = []; this.king = L.king ? { tags: ['대왕'], x: L.king[0] + .5, z: L.king[1] + .5, a: 0, r: .95, hp: 3 - ph, ph, cd: 3, stun: 0, tx: 0, st: 'walk', home: { x: L.king[0] + .5, z: L.king[1] + .5 } } : null;
    this.actN = -1; if (act >= 0) this.applyAct(act); this.replanCells();
    if (L.arcade) this.arc = { next: 1.5, n: 0, jobs: {} };
  }
  replanCells() { this.sc = null; }
  // 2막: 대왕이 법판을 다시 쓴다
  applyAct(n) {
    const A = this.L.acts?.[n]; if (!A) return; this.actN = n; for (const i in A.set) { const b = this.boards[i]; b.off = !A.set[i]; if (A.set[i]) { b.s = [...A.set[i]]; b.flash = this.t; b.pop = 4; } } for (const i in A.lock || {}) this.boards[i].lock = A.lock[i];
    this.words = []; this.me.hold = null; A.words.forEach(w => this.addWord(w[0], w[1] + .5, w[2] + .5)); if (A.bots) this.bots = A.bots.map((b, i) => this.mkBot(b, i)); if (A.carts) this.carts = this.mkCarts(A.carts); this.win = 0; this.me.inv = 2.5; this.me.stun = 0; if (this.hp < this.max) this.hp++; this.replan();
  }
  mkCarts(l) { return l.map((c, i) => ({ i, tags: ['수레'], x: c.p[0][0] + .5, z: c.p[0][1] + .5, p: c.p.map(q => ({ x: q[0] + .5, z: q[1] + .5 })), k: 1, dir: 1, v: c.v || 5, a: 0, w: c.w || 0, r: .62, col: c.col })); }
  rnd() { this.seed = this.seed * 16807 % 2147483647; return this.seed / 2147483647; }
  mkBot(b, i) { const p = b.p.map(q => ({ x: q[0] + .5, z: q[1] + .5 })); return { i, tags: ['로봇'], x: p[0].x, z: p[0].z, a: b.a ?? 0, a0: b.a ?? 0, p, k: 0, st: 'walk', r: .4, v: b.v || 1.7, cv: b.fast ? 6.2 : b.fly ? 3.1 : 3.75, fly: !!b.fly, fast: !!b.fast, wait: 0, see: 0, look: this.rnd() * 6, path: null, pt: 0, lost: 0, tgt: null, calm: 0 }; }
  mkFolk(f, i) { return { i, k: f.k, hat: f.hat || 0, tags: f.tags, x: f.at[0] + .5, z: f.at[1] + .5, home: { x: f.at[0] + .5, z: f.at[1] + .5 }, goal: f.goal, spot: { x: f.spot[0] + .5, z: f.spot[1] + .5 }, act: f.act, say: f.say, a: 0, r: .34, st: 'wait', done: !!f.done, path: null, pt: 0, sp: 0, stun: 0, job: f.job, gone: 0 }; }
  addWord(w, x, z, o = {}) { const q = { w, x, z, x0: x, z0: z, inf: !!o.inf, born: this.t, tl: o.tl || 0, id: this.wid = (this.wid || 0) + 1 }; this.words.push(q); return q; }
  say(e) { this.ev.push(e); }
  // ── 법 읽기
  laws() { return this.boards.filter(b => !b.off && b.s[0] && b.s[1] && b.s[2]); }
  match(e, b) { return b.s[0] == '누구나' || e.tags.includes(b.s[0]); }
  exempt(e) { let x = false; for (const b of this.laws()) if (b.s[1] == '법' && this.match(e, b)) { if (b.s[2] == 'obey') return false; if (b.s[2] == 'exempt') x = true; } return x; }
  zk(n) { for (const k in this.Z) if (this.Z[k].n == n) return k; }
  // e가 zone에서 how를 지켜야 하는가
  rule(e, how, zone) { if (this.exempt(e)) return null; return this.laws().find(b => b.s[2] == how && this.match(e, b) && (!zone || this.Z[zone]?.n == b.s[1])) || null; }
  banned(e) { if (this.exempt(e)) return ''; let s = ''; for (const b of this.laws()) if (b.s[2] == 'no' && this.match(e, b)) s += this.zk(b.s[1]) || ''; return s; }
  duty(e) { return this.rule(e, 'work') || this.rule(e, 'rest'); }
  zoneOf(e) { return this.g.zone(Math.floor(e.x), Math.floor(e.z)); }
  // 지금 어기고 있는 법. 없으면 null
  breaks(e) {
    const z = this.zoneOf(e); if (this.exempt(e)) return null;
    for (const b of this.laws()) { if (!this.match(e, b)) continue; const h = b.s[2], k = this.zk(b.s[1]); if (h == 'no' && k == z && z) return b; if (h == 'runno' && k == z && z && e.run > 0) return b; if (h == 'talkno' && k == z && z && e.tags.includes('대왕')) return b; if ((h == 'work' || h == 'rest') && k && k != z) return b; }
    return null;
  }
  // ── 길 찾기
  path(e, to, ban = '') {
    const g = this.g, W = g.w, sx = Math.floor(e.x), sz = Math.floor(e.z), tx = Math.floor(to.x), tz = Math.floor(to.z), here = g.zone(sx, sz); if (e.fly) return [to];
    const bad = (x, z) => { if (g.solid(x, z)) return 1; const q = g.zone(x, z); return q && ban.includes(q) && q != here; }; if (bad(tx, tz)) return null;
    const from = new Int32Array(W * g.h).fill(-1), Q = [sz * W + sx]; from[Q[0]] = Q[0]; const goal = tz * W + tx;
    for (let i = 0; i < Q.length && from[goal] < 0; i++) { const c = Q[i], x = c % W, z = c / W | 0; for (const [dx, dz] of NB) { const a = x + dx, b = z + dz, n = b * W + a; if (a < 0 || b < 0 || a >= W || b >= g.h || from[n] >= 0 || bad(a, b)) continue; if (dx && dz && (bad(a, z) || bad(x, b))) continue; from[n] = c; Q.push(n); } }
    if (from[goal] < 0) return null; const out = []; let c = goal; while (c != Q[0]) { out.push({ x: c % W + .5, z: (c / W | 0) + .5 }); c = from[c]; } out.reverse(); if (out.length) out[out.length - 1] = { x: to.x, z: to.z }; else out.push({ x: to.x, z: to.z }); return out;
  }
  go(e, to, v, dt, ban) {
    e.pt -= dt; if (!e.path || e.pt <= 0 || e.to != to && D(e.to || e, to) > .6) { e.path = this.path(e, to, ban); e.pt = .35 + this.rnd() * .2; e.to = to; } if (!e.path) { e.sp = 0; return -1; }
    while (e.path.length > 1 && D(e, e.path[0]) < .3) e.path.shift(); const q = e.path[0], d = D(e, q); if (e.path.length == 1 && d < .1) { e.sp = 0; return 1; }
    const s = Math.min(d, v * dt); e.x += (q.x - e.x) / (d || 1) * s; e.z += (q.z - e.z) / (d || 1) * s; this.turn(e, Math.atan2(q.x - e.x, q.z - e.z), dt); e.sp = v; return 0;
  }
  turn(e, a, dt, k = 10) { const d = wrap(a - e.a); e.a = wrap(e.a + d * Math.min(1, dt * k)); }
  hitWall(e) { const g = this.g; for (let j = Math.floor(e.z - 1); j <= e.z + 1; j++) for (let i = Math.floor(e.x - 1); i <= e.x + 1; i++) { if (!g.solid(i, j)) continue; const x = cl(e.x, i, i + 1), z = cl(e.z, j, j + 1), dx = e.x - x, dz = e.z - z, d = Math.hypot(dx, dz); if (d >= e.r) continue; if (d > 1e-6) { e.x += dx / d * (e.r - d); e.z += dz / d * (e.r - d); } else { const o = [[i - e.r - e.x, 0], [i + 1 + e.r - e.x, 0], [0, j - e.r - e.z], [0, j + 1 + e.r - e.z]].sort((a, b) => Math.abs(a[0] + a[1]) - Math.abs(b[0] + b[1]))[0]; e.x += o[0]; e.z += o[1]; } } }
  sight(a, b) { const d = D(a, b), n = Math.ceil(d / .2); for (let i = 1; i < n; i++) if (this.g.solid(Math.floor(a.x + (b.x - a.x) * i / n), Math.floor(a.z + (b.z - a.z) * i / n))) return false; return true; }
  bush(e) { return this.g.get(Math.floor(e.x), Math.floor(e.z)) == ','; }
  sees(b, e) { const d = D(b, e); if (d > VIEW * (b.fly ? .55 : 1)) return false; if (e == this.me && this.bush(e) && d > .9) return false; if (b.fly) return true; if (d > 1.1 && Math.abs(wrap(Math.atan2(e.x - b.x, e.z - b.z) - b.a)) > FOV * .5 + .02) return false; return this.sight(b, e); }
  // ── 한 걸음. inp: {x, z, dash, act}
  step(dt, inp) {
    this.t += dt; if (this.over) { this.pend(dt); return; } this.time += dt; this.player(dt, inp); this.words.forEach(w => { if (w.fly > 0 && (w.fly -= dt) <= 0) this.noise(w); if (w.tl && (w.tl -= dt) <= 0) w.dead = 1; }); if (this.words.some(w => w.dead)) this.words = this.words.filter(w => !w.dead);
    this.carts.forEach(c => this.cart(c, dt)); this.folks.forEach(f => this.folk(f, dt)); this.bots.forEach(b => this.bot(b, dt)); if (this.king) this.boss(dt); if (this.arc) this.arcade(dt); this.pend(dt);
    if (!this.king && !this.arc) { if (this.folks.length && this.folks.every(f => f.done)) { if ((this.win += dt) > 1.3) { if (this.L.acts?.[this.actN + 1]) { this.win = -9; this.say({ t: 'twist', n: this.actN + 1 }); if (this.auto) this.applyAct(this.actN + 1); } else this.end('win'); } } else this.win = 0; }
  }
  pend() { }
  end(k) { if (this.over) return; this.over = k; this.say({ t: k }); }
  player(dt, inp) {
    const m = this.me; m.inv = Math.max(0, m.inv - dt); m.cd = Math.max(0, m.cd - dt); m.run = Math.max(0, m.run - dt); if (m.stun > 0) { m.stun -= dt; m.sp = 0; if (m.stun <= 0 && m.back) { m.back = 0; m.x = this.st.x; m.z = this.st.z; m.inv = 2; this.say({ t: 'back' }); } return; }
    let x = inp.x || 0, z = inp.z || 0; const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
    if (inp.dash && m.cd <= 0) { m.dash = .2; m.cd = .75; m.run = .45; const a = l > .15 ? Math.atan2(x, z) : m.a; m.dx = Math.sin(a); m.dz = Math.cos(a); m.inv = Math.max(m.inv, .26); this.say({ t: 'dash', x: m.x, z: m.z }); }
    let vx = x * 4.1, vz = z * 4.1; if (m.dash > 0) { m.dash -= dt; vx = m.dx * 12; vz = m.dz * 12; } const s = 1 - Math.exp(-dt * 16); m.vx += (vx - m.vx) * (m.dash > 0 ? 1 : s); m.vz += (vz - m.vz) * (m.dash > 0 ? 1 : s);
    const n = 1 + (Math.hypot(m.vx, m.vz) * dt / .25 | 0); for (let i = 0; i < n; i++) { m.x += m.vx * dt / n; m.z += m.vz * dt / n; this.hitWall(m); }
    m.sp = Math.hypot(m.vx, m.vz); if (l > .15) this.turn(m, Math.atan2(x, z), dt, 14);
    for (const c of this.coins) if (!c.got && D(c, m) < .75) { c.got = 1; this.got++; this.score += this.arc ? 50 : 0; this.say({ t: 'coin', x: c.x, z: c.z }); }
    this.near = this.target(); if (inp.act) this.act();
  }
  // 손이 닿는 것: 법판 칸이나 바닥 낱말
  target() {
    const m = this.me; let best = null, bd = 9; for (const b of this.boards) { if (b.off) continue; for (let i = 0; i < 3; i++) { const p = { x: b.x + (i - 1) * SLOT, z: b.z + .9 }, d = Math.hypot((p.x - m.x), (p.z - m.z) * .8); if (d < 1.25 && m.z > b.z && d < bd) { best = { b, i }; bd = d; } } }
    if (best && m.hold) return best; let w = null, wd = 1.15; for (const q of this.words) { if (q.fly > 0) continue; const d = D(q, m); if (d < wd) { w = q; wd = d; } } return w ? { w } : best;
  }
  act() {
    const m = this.me, n = this.near; if (n?.b) {
      const { b, i } = n; if (!m.hold) { this.say({ t: 'need', b, i }); return; } if (b.lock[i]) { this.say({ t: 'lock', b, i }); return; } if (kindOf(m.hold.w) != i || (b.s[1] == '법') != ['exempt', 'obey'].includes(i == 2 ? m.hold.w : b.s[2] || (b.s[1] == '법' ? 'obey' : 'no'))) { this.say({ t: 'type', b, i, k: kindOf(m.hold.w) }); return; }
      const old = b.s[i]; b.s[i] = m.hold.w; m.hold = old ? { w: old, inf: 0 } : null; b.pop = i + 1; b.flash = this.t; this.say({ t: 'put', b, i }); this.replan(); if (this.arc) this.rack(b.s[i]); return;
    }
    if (n?.w) { const w = n.w; if (!w.inf) this.words = this.words.filter(q => q != w); const h = m.hold; m.hold = { w: w.w }; this.say({ t: 'grab', x: w.x, z: w.z, w: w.w }); if (h && !(w.inf && this.arc)) this.drop(h.w, w.inf ? m.x : w.x, w.inf ? m.z + .5 : w.z); return; }
    if (m.hold) { const h = m.hold; m.hold = null; let q = { x: m.x, z: m.z }; for (let d = 4.6; d > .5; d -= .3) { const p = { x: m.x + Math.sin(m.a) * d, z: m.z + Math.cos(m.a) * d }; if (!this.g.solid(Math.floor(p.x), Math.floor(p.z)) && this.path(m, p)) { q = p; break; } } const w = this.addWord(h.w, q.x, q.z, { tl: this.arc ? 6 : 0 }); w.fly = .4; w.fx = m.x; w.fz = m.z; this.say({ t: 'throw' }); }
  }
  // 낱말이 떨어지는 소리에 가까운 로봇이 가 본다
  noise(w) { this.say({ t: 'land', x: w.x, z: w.z }); for (const b of this.bots) if (!b.duty && b.st != 'chase' && b.st != 'leave' && Math.hypot(b.x - w.x, b.z - w.z) < 7) { b.st = 'check'; b.tx = { x: w.x, z: w.z }; b.lost = 4.5; b.path = null; this.say({ t: 'heard', b }); } }
  drop(w, x, z) { this.addWord(w, x, z, { tl: this.arc ? 6 : 0 }); }
  replan() { [...this.bots, ...this.folks].forEach(e => { e.path = null; e.pt = 0; }); }
  hurt(why, e) {
    const m = this.me; if (m.inv > 0 || m.stun > 0 || this.god) { if (this.god && m.inv <= 0) { this.hits++; m.inv = 1; } return false; } this.hp--; this.hits++; this.combo = 0; this.say({ t: 'hurt', why, x: m.x, z: m.z, e }); if (this.hp <= 0) { this.end('lose'); return true; }
    if (why == 'bot') { if (m.hold) { this.addWord(m.hold.w, m.x, m.z); m.hold = null; } m.stun = .9; m.back = 1; this.bots.forEach(b => { b.st = 'walk'; b.see = 0; b.calm = 2.4; b.path = null; }); } else { m.inv = 1.6; m.stun = .35; } return true;
  }
  // ── 수레
  cart(c, dt) {
    const q = c.p[c.k], ban = this.banned(c), slow = this.rule(c, 'runno', this.zoneOf(c)), v = slow ? 1.1 : c.v; c.slow = !!slow; if (c.w > 0) { c.w -= dt; c.sp = 0; return; } const d = D(c, q), s = Math.min(d, v * dt), nx = c.x + (q.x - c.x) / (d || 1) * s, nz = c.z + (q.z - c.z) / (d || 1) * s, ax = nx + (q.x - c.x) / (d || 1) * .7, az = nz + (q.z - c.z) / (d || 1) * .7, z = this.g.zone(Math.floor(ax), Math.floor(az)), here = this.zoneOf(c);
    if (z && ban.includes(z) && !(here && ban.includes(here))) { c.dir *= -1; c.k = cl(c.k + c.dir, 0, c.p.length - 1); c.w = .5; this.say({ t: 'cartno', x: c.x, z: c.z }); return; }
    c.x = nx; c.z = nz; c.sp = v; if (d > .05) this.turn(c, Math.atan2(q.x - c.x, q.z - c.z), dt, 12); if (d < .1) { if (c.k + c.dir < 0 || c.k + c.dir >= c.p.length) { c.dir *= -1; c.w = .7; } c.k += c.dir; }
    if (slow) return; if (D(c, this.me) < c.r + .3) this.hurt('cart', c); for (const f of this.folks) if (f.stun <= 0 && D(c, f) < c.r + .3) { f.stun = 1.6; f.done = false; f.st = 'hit'; this.say({ t: 'fhit', f }); }
  }
  // ── 이웃
  folk(f, dt) {
    if (f.gone) return; f.sp = 0; if (f.stun > 0) { f.stun -= dt; if (f.stun <= 0) { f.st = 'back'; f.rest = 1.2; } return; } if (f.rest > 0) { f.rest -= dt; this.go(f, f.home, 2.6, dt, this.banned(f)); return; }
    const du = this.duty(f), was = f.done; f.done = false;
    if (du) { const k = this.zk(du.s[1]), want = f.goal == k && f.act == du.s[2]; const to = want ? f.spot : this.seat(f, k); f.st = this.go(f, to, 2.6, dt, '') == 1 ? du.s[2] : 'walk'; f.sad = !want; if (want && f.st == du.s[2]) f.done = true; }
    else {
      const ban = this.banned(f), z = this.zoneOf(f); f.sad = false; if (ban.includes(f.goal)) { f.sad = true; f.st = this.go(f, f.home, 2.2, dt, ban) == 1 ? 'wait' : 'walk'; }
      else { const r = this.go(f, f.spot, 3.6, dt, ban); f.st = r == 1 ? f.act : r < 0 ? 'wait' : 'walk'; if (r < 0) f.sad = true; if (r == 1) { f.done = true; if (this.L.peril == f.goal && !this.rule(this.carts[0], 'no', f.goal) && !this.rule(this.carts[0], 'runno', f.goal)) { f.done = false; f.st = 'mute'; } if (f.act == 'bell' && this.bots.some(b => this.zoneOf(b) == f.goal && this.exempt(b))) { f.done = false; f.sad = true; f.st = 'mute'; } if (this.L.dirty == f.goal && !this.rule(this.carts[0], 'no', f.goal)) { f.done = false; f.sad = true; f.st = 'mute'; } if (f.act == 'talk' && this.rule(f, 'talkno', f.goal)) { f.done = false; f.sad = true; f.st = 'mute'; } if (f.act == 'home' && this.bots.some(b => this.zoneOf(b) == f.goal)) { f.done = false; f.sad = true; f.st = 'mute'; } } }
    } if (f.done && !was) this.say({ t: 'done', f });
  }
  // 일하거나 쉬는 자리: 그 구역 빈칸을 번호대로 나눠 갖는다
  seat(e, k) { const c = this.sc ||= {}; const l = c[k] ||= this.cells(k); const n = e.tags[0] == '로봇' ? e.i * 5 + 2 : e.i * 3; return l[n % l.length]; }
  cells(k) { const o = []; for (let z = 1; z < this.g.h - 1; z++) for (let x = 1; x < this.g.w - 1; x++) if (this.g.get(x, z) == k && this.g.get(x, z + 1) == k && this.g.get(x, z - 1) == k) o.push({ x: x + .5, z: z + .5 }); return o; }
  // ── 로봇: 법을 글자 그대로 지키고, 어기는 이를 붙잡는다
  bot(b, dt) {
    b.sp = 0; b.calm = Math.max(0, b.calm - dt); const du = this.duty(b); if (du) { const k = this.zk(du.s[1]); b.st = this.go(b, this.seat(b, k), 2.4, dt, '') == 1 ? du.s[2] : 'walk'; b.duty = 1; b.see = 0; b.tgt = null; return; } b.duty = 0;
    const ban = this.banned(b), z = this.zoneOf(b), slow = !!this.rule(b, 'runno', z); b.slow = slow;
    if (z && ban.includes(z)) { b.see = 0; b.tgt = null; b.st = 'leave'; if (b.fly) { const o = this.outside(b, ban); this.go(b, o, 3, dt, ban); return; } b.out ||= this.outside(b, ban); this.go(b, b.out, slow ? 1.2 : 2.8, dt, ''); return; } b.out = null; if (b.st == 'leave' || b.st == 'work' || b.st == 'rest') b.st = 'walk';
    // 붙잡을 이 찾기
    const T = this.king && this.king.stun <= 0 && this.breaks(this.king) ? this.king : null, m = this.me, bad = this.breaks(m); let t = null; if (T) t = T; else if (bad && !b.calm && m.stun <= 0 && this.sees(b, m)) t = m;
    if (t) { b.see = Math.min(1, b.see + dt * (t == T ? 9 : D(b, m) < 2 ? 4.5 : 1.9)); if (b.see >= 1) { if (b.st != 'chase') { b.st = 'chase'; this.say({ t: 'spot', b, e: t }); if (!this.rule(b, 'talkno', z)) for (const o of this.bots) if (o != b && !o.duty && D(o, b) < 9 && o.st == 'walk') { o.st = 'check'; o.tx = { x: t.x, z: t.z }; o.lost = 4; o.path = null; } } b.tgt = t; b.lost = 0; } } else b.see = Math.max(0, b.see - dt * .8);
    if (b.st == 'chase') {
      const e = b.tgt; if (e == m && (!bad || m.stun > 0)) { b.st = 'walk'; b.path = null; b.see = 0; this.say({ t: 'huh', b }); return; } if (e != m && !T) { b.st = 'walk'; return; } if (!t) { b.lost += dt; if (b.lost > 1.4) { b.st = 'check'; b.tx = { x: m.x, z: m.z }; b.lost = 2.2; b.path = null; return; } }
      const v = (slow ? 1.1 : b.cv * (e == m ? 1 : 1.35)) * (this.easy ? .82 : 1), zz = this.zoneOf(e); if (zz && ban.includes(zz)) { this.turn(b, Math.atan2(e.x - b.x, e.z - b.z), dt); return; }
      if (D(b, e) < 1.3 && this.sight(b, e)) { const d = D(b, e), s = Math.min(d, v * dt); b.x += (e.x - b.x) / (d || 1) * s; b.z += (e.z - b.z) / (d || 1) * s; this.turn(b, Math.atan2(e.x - b.x, e.z - b.z), dt); b.sp = v; b.path = null; if (!b.fly) this.hitWall(b); } else this.go(b, { x: e.x, z: e.z }, v, dt, ban);
      if (e == m && D(b, m) < .72) { if (this.hurt('bot', b)) this.say({ t: 'catch', b }); } if (e == this.king && D(b, e) < 1.5) this.kingHit(); return;
    }
    if (b.st == 'check') { b.lost -= dt; if (this.go(b, b.tx, (slow ? 1.1 : 2.6), dt, ban) || b.lost < 0) { b.st = 'walk'; b.path = null; b.wait = .8; } return; }
    if (b.wait > 0) { b.wait -= dt; this.turn(b, b.a0 + Math.sin(this.t * 1.4 + b.i) * 1.1, dt, 4); return; }
    const q = b.p[b.k]; if (b.p.length == 1) { const r = this.go(b, q, b.v, dt, ban); if (r) { b.sp = 0; b.look += dt; this.turn(b, b.a0 + Math.sin(b.look * .9) * .9, dt, 4); } return; }
    if (this.go(b, q, slow ? 1 : b.v, dt, ban)) { b.k = (b.k + 1) % b.p.length; b.path = null; b.wait = .55; b.a0 = b.a; }
  }
  outside(b, ban) { let o = null, d = 99; for (let z = 1; z < this.g.h - 1; z++) for (let x = 1; x < this.g.w - 1; x++) { const c = this.g.get(x, z); if (c != '.' && !(c >= 'a' && c <= 'h' && !ban.includes(c))) continue; const q = { x: x + .5, z: z + .5 }; let e = D(q, b) + ((x * 7 + z * 13 + b.i * 5) % 5) * .12; if (e < d) { const p = this.path(b, q, ''); if (!p) continue; e = p.length + .3 * ((x + b.i) % 3); if (e < d) { d = e; o = q; } } } return o || b.p[0]; }
  // ── 대왕
  setPhase() {
    const k = this.king, P = this.L.phases[k.ph]; P.boards.forEach((s, i) => { const b = this.boards[i]; b.off = !s; if (s) { b.s = [...s]; b.flash = this.t; b.pop = 4; } }); this.words = []; this.me.hold = null; P.words.forEach(w => this.addWord(w[0], w[1] + .5, w[2] + .5)); this.replan(); this.say({ t: 'phase', n: k.ph, text: P.say });
  }
  kingHit() { const k = this.king; if (k.stun > 0) return; k.hp--; if (this.hp < this.max) this.hp++; k.stun = 3.2; k.st = 'stun'; this.waves = []; this.stamps = []; this.say({ t: 'kinghit', hp: k.hp }); this.bots.forEach(b => { b.st = 'walk'; b.see = 0; b.path = null; b.calm = 3; }); if (k.hp <= 0) { k.stun = 99; this.win = -2.5; } }
  boss(dt) {
    const k = this.king, m = this.me; if (!k.on) { k.on = 1; this.setPhase(); }
    if (k.hp <= 0) { if ((this.win += dt) > 0) this.end('win'); return; }
    if (k.stun > 0) { k.stun -= dt; k.sp = 0; if (k.stun <= 0) { k.ph++; k.st = 'walk'; k.cd = 2.6; this.setPhase(); this.waves.push({ x: k.x, z: k.z, r: .8, v: 7 }); this.say({ t: 'boom', x: k.x, z: k.z }); } return; }
    for (const w of this.waves) { w.r += w.v * dt; const d = D(w, m); if (Math.abs(d - w.r) < .38 && m.dash <= 0) this.hurt('wave', k); } this.waves = this.waves.filter(w => w.r < 13);
    for (const s of this.stamps) { s.t -= dt; if (s.t <= 0 && !s.d) { s.d = 1; this.say({ t: 'stamp', x: s.x, z: s.z }); if (D(s, m) < s.r) this.hurt('stamp', k); } } this.stamps = this.stamps.filter(s => s.t > -.35);
    k.cd -= dt; k.sp = 0; if (k.st == 'aim') { this.turn(k, Math.atan2(m.x - k.x, m.z - k.z), dt, 6); if (k.cd <= 0) { k.st = 'walk'; k.cd = [3.4, 3, 2.7][k.ph] * (this.easy ? 1.4 : 1); if (k.mv == 'ring') { const n = k.ph > 1 ? 2 : 1; for (let i = 0; i < n; i++) this.waves.push({ x: k.x, z: k.z, r: .8 - i * 4.4, v: 5 }); this.say({ t: 'boom', x: k.x, z: k.z }); } } return; }
    if (k.cd <= 0) { k.st = 'aim'; k.n = (k.n || 0) + 1; k.mv = k.n % 3 == 0 ? 'ring' : 'stamp'; k.cd = .9; this.say({ t: 'aim', mv: k.mv }); if (k.mv == 'stamp') { const n = 1 + k.ph; for (let i = 0; i < n; i++) this.stamps.push({ x: m.x + m.vx * .35 * i + (i ? (this.rnd() - .5) * 3 : 0), z: m.z + m.vz * .35 * i + (i ? (this.rnd() - .5) * 3 : 0), r: 1.3, t: 1.3 + i * .25, T: 1.3 + i * .25 }); } return; }
    if (!k.tg || D(k, k.tg) < .3) k.tg = { x: k.home.x + (this.rnd() - .5) * 9, z: k.home.z + (this.rnd() - .5) * 4 }; const d = D(k, k.tg); k.x += (k.tg.x - k.x) / d * 1.5 * dt; k.z += (k.tg.z - k.z) / d * 1.5 * dt; this.turn(k, Math.atan2(m.x - k.x, Math.max(.6, m.z - k.z)), dt, 4); k.sp = 1.5; this.hitWall(k); if (D(k, m) < 1.3) this.hurt('king', k);
  }
  // ── 끝없이 출동
  // 이 낱말을 끼우면 그 자리 이웃이 모두 풀려나는가
  fixes(J, w) { const i = kindOf(w), b = J.b; if (b.lock[i] || i == 1 || b.s[i] == w) return false; const s = [...b.s]; s[i] = w; if (['수레', '대왕'].includes(s[0]) && ['work', 'rest'].includes(s[2])) return false; return J.F.every(f => { if (s[0] != '누구나' && !f.tags.includes(s[0])) return true; return !(s[2] == 'no' || s[2] == 'work' || s[2] == 'rest' || s[2] == 'talkno' && f.act == 'talk'); }); }
  // 창고의 낱말을 새로 놓는다. 열린 일마다 맞는 낱말이 적어도 하나는 있다
  rack(used) {
    const R = this.words.filter(q => q.inf), J = Object.values(this.arc.jobs).filter(j => !j.end), P = [['ok', 'runno', 'talkok'], ['로봇', '수레', '대왕']], X = [['no', 'talkno', 'work', 'rest'], ['토끼', '곰', '어린이', '어른', '노인', '누구나']], pick = l => l[this.rnd() * l.length | 0], put = (q, v) => { if (q.w != v) { q.w = v; q.born = this.t; this.say({ t: 'rack', x: q.x, z: q.z }); } };
    if (used) for (const q of R) if (q.w == used || !J.some(j => this.fixes(j, q.w))) { const k = kindOf(q.w) == 2 ? 0 : 1, l = X[k].filter(v => !R.some(r => r.w == v)); if (l.length) put(q, pick(l)); }
    for (const j of J) { if (R.some(q => this.fixes(j, q.w)) || this.me.hold && this.fixes(j, this.me.hold.w)) continue; const l = P.flat().filter(v => this.fixes(j, v)); if (!l.length) continue; const v = pick(l), k = kindOf(v), c = R.filter(q => kindOf(q.w) == k).sort((a, b) => J.filter(o => this.fixes(o, a.w)).length - J.filter(o => this.fixes(o, b.w)).length)[0]; if (c) put(c, v); }
  }
  arcade(dt) {
    const A = this.arc; A.next -= dt; const open = this.boards.filter(b => !A.jobs[b.i]), busy = this.boards.length - open.length; if (A.next <= 0 && open.length && busy < Math.min(4, 1 + (A.n / 3 | 0))) {
      const b = open[this.rnd() * open.length | 0], T = this.L.jobs[b.i], j = T[this.rnd() * T.length | 0], lim = Math.max(17, 34 - A.n * .65) * (this.easy ? 1.4 : 1); b.s = [...j.s]; b.off = false; { const q = A.n < 1 ? .4 : this.rnd(); b.lock = q < .42 ? [1, 1, 0] : q < .84 ? [0, 1, 1] : [0, 1, 0]; } b.flash = this.t; b.pop = 4; A.n++; const F = j.f.map((f, i) => { const q = this.mkFolk({ ...f, job: b.i }, this.fid = (this.fid ?? 20) + 1); this.folks.push(q); return q; }); A.jobs[b.i] = { b, F, t: lim, T: lim, w: 0 }; A.next = Math.max(2.5, 8 - A.n * .35); this.say({ t: 'job', b }); this.replan(); this.rack(); }
    if (!busy) A.next = Math.min(A.next, .7);
    for (const i in A.jobs) { const J = A.jobs[i]; if (J.end) { if ((J.end -= dt) <= 0) { J.F.forEach(f => { f.gone = 1; this.say({ t: 'bye', f }); }); this.folks = this.folks.filter(f => !f.gone); J.b.s = [null, null, null]; J.b.off = true; delete A.jobs[i]; } continue; } J.t -= dt; J.b.tl = Math.max(0, J.t / J.T);
      if (J.F.every(f => f.done)) { if ((J.w += dt) > .15) { this.combo++; this.fixed++; const p = 100 + Math.round(J.t * 5) + (Math.min(this.combo, 10) - 1) * 20; this.score += p; J.end = 1.5; J.b.tl = 0; this.say({ t: 'fix', b: J.b, p, c: this.combo }); if (this.fixed % 5 == 0) { this.coins.forEach(c => c.got = 0); if (this.hp < this.max) { this.hp++; this.say({ t: 'heal' }); } } } } else { J.w = 0; if (J.t <= 0) { J.end = .6; J.b.tl = 0; this.combo = 0; this.hp--; this.hits++; this.say({ t: 'miss', b: J.b }); if (this.hp <= 0) this.end('lose'); } } }
  }
}
const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
// 소품이 차지하는 칸
export const SIZE = { slide: [2, 2], swing: [3, 1], shelf: [3, 1], table: [2, 1], desk: [1, 1], tree: [1, 1], machine: [2, 2], bed: [1, 2], crate: [1, 1], stage: [5, 1], bell: [2, 2], fountain: [2, 2], radio: [3, 1], sofa: [2, 1], kitchen: [4, 1], sand: [2, 2], statue: [2, 2], lamp: [1, 1], gym: [2, 1], stove: [2, 1] };
