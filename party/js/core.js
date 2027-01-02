// 미니게임 엔진(방장 쪽 계산). 화면과 무관해서 node로도 돌려 볼 수 있다.
export const rr = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rr(a, b + 1)), pick = a => a[Math.random() * a.length | 0];
export const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
export const hyp = Math.hypot, cl = (v, a, b) => v < a ? a : v > b ? b : v, dst = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const near = (a, l) => { let b = null, d = 1e9; for (const o of l) if (o !== a) { const q = dst(a, o); if (q < d) { d = q; b = o; } } return [b, d]; };
export const toward = (p, x, z, s = .25) => { const dx = x - p.x, dz = z - p.z, d = hyp(dx, dz); return d < s ? { x: 0, z: 0 } : { x: dx / d, z: dz / d }; };
export const CFG = { spd: 6.2, acc: 48, fric: 14, jump: 8.6, grav: 23, r: .42, kb: 9, pp: 1, dash: 13, cd: .75, b: 'shove', wall: 0 };
const NOI = { x: 0, z: 0, a: 0, b: 0, ap: 0, bp: 0, cx: 0, cy: 0 };

// 몸 하나를 한 걸음 옮긴다. 방장과 손님(내 캐릭터 미리 움직이기)이 같이 쓴다.
export function moveBody(p, i, dt, c, gnd) {
  const s = p.s || 1, free = p.st <= 0;
  if (p.da > 0) { p.da -= dt; p.vx = Math.sin(p.f) * c.dash; p.vz = Math.cos(p.f) * c.dash; }
  else {
    const sp = c.spd * (p.sm == null ? 1 : p.sm), tx = free ? i.x * sp : 0, tz = free ? i.z * sp : 0, mv = free && (i.x || i.z), a = (free ? (mv ? c.acc : c.fric * 3) : c.fric * .55) * (p.on ? 1 : .5) * dt;
    let dx = tx - p.vx, dz = tz - p.vz; const d = hyp(dx, dz); if (d > a) { dx *= a / d; dz *= a / d; } p.vx += dx; p.vz += dz;
    if (mv) { let q = Math.atan2(i.x, i.z) - p.f; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; p.f += q * Math.min(1, dt * 16); }
  }
  const ox = p.x, oz = p.z; p.x += p.vx * dt; p.z += p.vz * dt; let h = gnd(p.x, p.z, p);
  if (h > p.y + .55) { const hx = gnd(p.x, oz, p), hz = gnd(ox, p.z, p); if (hx <= p.y + .55) { p.z = oz; p.vz = 0; h = hx; } else if (hz <= p.y + .55) { p.x = ox; p.vx = 0; h = hz; } else { p.x = ox; p.z = oz; p.vx = p.vz = 0; h = gnd(ox, oz, p); } }
  p.co = p.on ? .1 : Math.max(0, (p.co || 0) - dt); p.jb = Math.max(0, (p.jb || 0) - dt); if (i.ja) p.jb = .13;
  if (p.jb > 0 && p.co > 0 && free && c.jump) { p.vy = c.jump; p.on = 0; p.co = p.jb = 0; p.jd = 1; }
  p.vy -= c.grav * dt; const y0 = p.y; p.y += p.vy * dt;
  if (p.vy <= 0 && p.y <= h && y0 >= h - .6) { if (!p.on) p.ld = 1; p.y = h; p.vy = 0; p.on = 1; } else if (p.on && p.vy <= 0 && h > -50 && p.y - h < .32) { p.y = h; p.vy = 0; } else p.on = 0;
  if (c.wall) { const d = hyp(p.x, p.z), w = c.wall - c.r * s; if (d > w) { p.x *= w / d; p.z *= w / d; } }
  if (c.rect) { p.x = cl(p.x, c.rect[0] + .4, c.rect[1] - .4); p.z = cl(p.z, c.rect[2] + .4, c.rect[3] - .4); }
}

export class Mini {
  constructor(def, pl, opt = {}) {
    this.def = def; this.n = pl.length; this.d = {}; this.o = []; this.t = 0; this.oid = 1; this.q = []; this.evs = []; this.over = 0; this.opt = opt; this.T = def.time || 45; this.c = { ...CFG, ...(def.cfg || {}) };
    this.R = 5 + this.n * .28;
    this.P = pl.map((q, k) => ({ k, id: q.id, bot: !!q.bot, away: 0, name: q.name, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, f: 0, on: 1, s: 1, st: 0, da: 0, cd: 1.6, an: 0, out: 0, sc: 0, key: null, tm: 0, sk: rr(.35, .95), i: { ...NOI }, la: 0, lb: 0, bi: { x: 0, z: 0 }, bt: rr(0, .3), stat: { fall: 0, shove: 0, hit: 0 } }));
    this.circle(this.R * .6); this.set('R', this.R); def.setup?.(this); def.init?.(this); if (this.c.wallR) this.c.wall = this.d.R;
  }
  set(k, v) { this.d[k] = v; this.q.push([k, v]); }
  seti(k, i, v) { if (this.d[k][i] === v) return; this.d[k][i] = v; this.q.push([k, i, v]); }
  ev(...a) { this.evs.push(a); }
  circle(r, y = 0) { this.P.forEach((p, i) => { const a = i / this.n * 6.283 + .4; p.x = Math.sin(a) * r; p.z = Math.cos(a) * r; p.y = y; p.f = a + Math.PI; }); }
  line(x0, x1, z, f = Math.PI) { const ord = shuf(this.P); ord.forEach((p, i) => { p.x = this.n > 1 ? x0 + (x1 - x0) * i / (this.n - 1) : (x0 + x1) / 2; p.z = z; p.f = f; }); }
  teams() { const o = shuf(this.P).sort((a, b) => (a.bot ? 1 : 0) - (b.bot ? 1 : 0)); o.forEach((p, i) => p.tm = i % 2); this.set('tm', this.P.map(p => p.tm)); }
  alive() { return this.P.filter(p => !p.out); }
  prop(k, x, y, z, o = {}) { const q = { i: this.oid++, k, x, y, z, r: 0, s: 1, c: 0, ...o }; this.o.push(q); return q; }
  del(q) { q.rm = 1; }
  add(p, n) { p.sc += n; if (n) this.ev('pt', p.k, n); }
  hurt(p, dx, dz, kb = this.c.kb, st = .5, up = 4) { const d = hyp(dx, dz) || 1; p.vx = dx / d * kb; p.vz = dz / d * kb; p.vy = up; p.on = 0; p.st = Math.max(p.st, st); p.da = 0; }
  out(p) { if (p.out) return; p.out = 1; p.key = this.t; p.stat.fall++; this.ev('out', p.k); }
  done(p) { if (p.key != null) return; p.key = 1e5 - this.t; p.fin = 1; this.ev('fin', p.k, this.P.filter(q => q.fin).length); }
  back(p, x, z, y = 3) { Object.assign(p, { x, z, y, vx: 0, vy: 0, vz: 0, st: .25, on: 0, da: 0 }); }
  finish(w = 0) { if (this.over) return; this.over = 1; this.wait = w; }
  step(dt) {
    const D = this.def, c = this.c, S = this; if (this.over) return; this.t += dt;
    const gnd = (x, z, p) => D.gnd ? D.gnd(S, x, z, p) : 0;
    for (const p of this.P) {
      if (p.bot || p.away) { if ((p.bt -= dt) <= 0 && !p.out) { p.bt = .09 + (1 - p.sk) * .1; const q = D.bot?.(this, p) || {}; p.bi = { x: q.x || 0, z: q.z || 0, a: q.a ? 1 : 0, b: q.b ? 1 : 0, cx: q.cx, cy: q.cy }; if (q.a) p.i.ap++; if (q.b) p.i.bp++; Object.assign(p.i, p.bi, { ap: p.i.ap, bp: p.i.bp }); } }
      p.ja = p.i.ap > p.la ? 1 : 0; p.jbp = p.i.bp > p.lb ? 1 : 0; p.na = Math.max(0, p.i.ap - p.la); p.nb = Math.max(0, p.i.bp - p.lb); p.la = p.i.ap; p.lb = p.i.bp; p.st = Math.max(0, p.st - dt); p.cd = Math.max(0, p.cd - dt);
      if (p.out || D.still) continue;
      let i = { x: p.i.x, z: p.i.z, ja: p.ja }; const l = hyp(i.x, i.z); if (l > 1) { i.x /= l; i.z /= l; } if (D.map) i = D.map(S, i, p);
      if (D.mv) D.mv(S, p, i, dt); else {
        if (p.jbp && c.b == 'shove' && p.cd <= 0 && p.st <= 0) { p.da = .17; p.cd = c.cd; if (i.x || i.z) p.f = Math.atan2(i.x, i.z); this.ev('dash', p.k); }
        moveBody(p, i, dt, c, gnd); if (p.jd) { p.jd = 0; this.ev('jump', p.k); }
        if (p.y < (D.low == null ? -7 : D.low)) { if (D.fall) D.fall(this, p); else if (D.end == 'last') this.out(p); else { p.stat.fall++; this.ev('fall', p.k); const a = rr(0, 6.28); this.back(p, Math.sin(a) * 2, Math.cos(a) * 2); } }
      }
    }
    if (c.pp && !D.still && !D.mv) for (let a = 0; a < this.n; a++) for (let b = a + 1; b < this.n; b++) {
      const p = this.P[a], q = this.P[b]; if (p.out || q.out || Math.abs(p.y - q.y) > .9 * Math.max(p.s, q.s)) continue; let dx = q.x - p.x, dz = q.z - p.z, d = hyp(dx, dz), R = c.r * (p.s + q.s); if (d > R + .18) continue; if (d < 1e-3) { dx = .01; dz = 0; d = .01; }
      const hit = (u, v, sx, sz) => { if (u.da > 0 && !(v.im > 0) && (Math.sin(u.f) * sx + Math.cos(u.f) * sz) / d > .25) { u.da = 0; u.vx *= .2; u.vz *= .2; v.by = u; v.byt = this.t; u.stat.shove++; this.ev('hit', u.k, v.k); if (D.hit) D.hit(this, u, v, sx, sz); else this.hurt(v, sx, sz); return 1; } };
      if (hit(p, q, dx, dz) || hit(q, p, -dx, -dz)) continue;
      if (D.touch) { D.touch(this, p, q); } if (d < R) { const m = (R - d) / 2 / d, w = p.s / (p.s + q.s) * 2; p.x -= dx * m * (2 - w); p.z -= dz * m * (2 - w); q.x += dx * m * w; q.z += dz * m * w; }
    }
    D.tick?.(this, dt); if (this.o.some(q => q.rm)) this.o = this.o.filter(q => !q.rm);
    if (!this.over) {
      if (this.t >= this.T) this.finish();
      else if (D.end == 'last' && this.n > 1 && this.alive().length <= 1) this.finish();
      else if (D.end == 'race' && this.P.every(p => p.key != null)) this.finish();
      else if (D.end == 'race' && this.P.filter(p => p.key != null).length >= Math.max(1, Math.ceil(this.n * .75)) && this.T - this.t > 8) this.T = this.t + 8;
    }
  }
  // 순위: 값이 클수록 위. 같으면 공동.
  ranks() {
    const D = this.def, k = p => D.key ? D.key(this, p) : D.end == 'last' ? (p.out ? p.key : 1e6) : D.end == 'race' ? (p.key ?? (p.pg || 0)) : D.end == 'team' ? this.d.win === p.tm ? 1 : this.d.win === 2 ? .5 : 0 : p.sc;
    const v = this.P.map(p => [p, Math.round(k(p) * 100) / 100]).sort((a, b) => b[1] - a[1]); const out = []; let r = 0; v.forEach(([p, s], i) => { if (!i || s !== v[i - 1][1]) r = i + 1; out.push({ id: p.id, k: p.k, r, s, tx: D.show ? D.show(this, p) : D.end == 'last' ? (p.out ? p.key.toFixed(1) + '초' : '끝까지!') : D.end == 'race' ? (p.fin ? (1e5 - p.key).toFixed(1) + '초' : '아직') : D.end == 'team' ? (this.d.win === 2 ? '비김' : this.d.win === p.tm ? '이긴 편' : '진 편') : p.sc + '점' }); }); return out;
  }
  snap() { const f = v => Math.round(v * 100) / 100; return { t: f(this.t), p: this.P.map(p => [f(p.x), f(p.y), f(p.z), f(p.f % 6.2832), p.an, (p.on ? 1 : 0) | (p.out ? 2 : 0) | (p.st > 0 ? 4 : 0) | (p.da > 0 ? 8 : 0) | (p.vis ? 16 : 0) | (p.fin ? 32 : 0), f(p.s), f(p.vx), f(p.vy), f(p.vz), f(p.sm ?? 1)]), o: this.o.map(q => [q.i, q.k, f(q.x), f(q.y), f(q.z), f(q.r), f(q.s), q.c]) }; }
  flush() { const r = { q: this.q, e: this.evs, T: this.T }; const sc = this.P.map(p => p.sc).join(); if (sc != this.lsc) { this.lsc = sc; r.sc = this.P.map(p => p.sc); } this.q = []; this.evs = []; return r; }
}
// 컴퓨터 친구가 쓰는 공통 움직임
export function brawl(M, p, R, o = {}) {
  const d = hyp(p.x, p.z), [t, q] = near(p, M.alive()); if (!t) return toward(p, 0, 0);
  if (d > R * (.62 + p.sk * .12)) return { ...toward(p, 0, 0), b: q < 1.3 && Math.random() < .2 };
  const g = toward(p, t.x, t.z, .1); if (q < 1.9) return { ...g, b: Math.random() < p.sk * (o.agg || .45) }; const w = Math.sin(M.t * 1.3 + p.k * 2) * .8; return { x: g.x * .7 - g.z * w, z: g.z * .7 + g.x * w };
}
export function flee(M, p, from, R) { let x = 0, z = 0; for (const q of from) { const dx = p.x - q.x, dz = p.z - q.z, d = hyp(dx, dz) || .1; x += dx / d / d; z += dz / d / d; } const e = hyp(p.x, p.z) / R; if (e > .6) { const k = (e - .6) * 1.6; x -= p.x / R * k; z -= p.z / R * k; x += -p.z / R * .5 * (p.k % 2 ? 1 : -1) * k; z += p.x / R * .5 * (p.k % 2 ? 1 : -1) * k; } { const s = Math.sin(p.k * 2.4 + M.t * .5) * .55, X = x; x = x * Math.cos(s) - z * Math.sin(s); z = z * Math.cos(s) + X * Math.sin(s); } const d = hyp(x, z) || 1; return { x: x / d, z: z / d }; }
