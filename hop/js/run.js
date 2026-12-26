// 달리기 규칙. 화면 없이도 돌아간다: tick(dt)으로 시간이 흐르고 hop(칸)으로 뛴다. 일어난 일은 ev에 쌓인다
import { lcm } from './num.js'; import { danger } from './stages.js';
export const PACE = [0, 4, 2.6, 1.5];   // 파도 빠르기: 한 번 뛸 때 생각할 수 있는 시간(초). 0은 파도 없음
export class Run {
  constructor(s, { hand = s.hand, pace = 2, hp = 3, max = 3, bare = 3, slow = 1, shield = 0 } = {}) {
    Object.assign(this, { s, hand: [...hand], hp, max, bareMax: bare, en: bare, shield, lv: pace }); this.friends = new Set(s.friends); this.crocs = new Set(s.crocs); this.gemsAt = new Map(s.gems);
    this.p = 0; this.air = 0; this.buf = null; this.stun = 0; this.inv = 0; this.combo = 0; this.ct = 0; this.gems = 0; this.slips = 0; this.wob = 0; this.hurts = 0; this.met = 0; this.last = 0; this.t = 0; this.go = 0; this.over = 0; this.ev = []; this.sw = []; this.hops = 0;
    this.v = pace ? s.pace / (PACE[pace] + .45) * slow : 0; this.lead = Math.max(9, this.v * 11); this.w = -9;
    if (s.boss) { this.bh = s.boss.hp; this.zi = 0; this.zt = 3.5; this.zap = 0; this.hotT = 0; this.bell = 0; this.nextBell(); }
  }
  get x() { return this.air ? this.from + (this.to - this.from) * Math.min(1, this.air / this.dur) : this.p; }
  emit(e, o = {}) { this.ev.push({ e, ...o }); }
  // i: 신발 칸 번호, -1은 맨발. 뛰는 중에 누르면 내려서자마자 뛴다
  hop(i) { if (this.over) return; if (i >= this.hand.length) return; if (this.air || this.stun > 0) { this.buf = i; return; }
    const k = i < 0 ? 1 : this.hand[i], p = this.p; this.go = 1;
    if (i < 0) { if (this.en < 1) return this.emit('tired'); this.en--; }
    if (p % k) { this.stun = .9; this.combo = 0; this.slips++; this.wob++; this.emit('slip', { k, p, wob: this.wob }); if (this.wob >= 3) { this.wob = 0; this.hurt('fall'); } return; }
    // 종은 그 돌에 온 신발과 다른 신발로 갈아 신고 뛸 때 울린다
    if (this.s.boss && p == this.bell && i >= 0 && k != this.last) { const of = this.last > 1 ? [this.last, k] : [...this.bellOf]; this.bh--; this.gems += 5; this.emit('bell', { p, of }); if (this.bh <= 0) { this.over = 1; return this.emit('win'); } this.nextBell(); }
    if (i >= 0 && this.last > 1 && this.last != k && p && p % this.last == 0) { const n = 2; this.gems += n; this.en = Math.min(this.bareMax, this.en + 1); this.sw.push([p, this.last, k]); this.emit('switch', { p, a: this.last, b: k, n }); }
    this.last = i < 0 ? 0 : k; this.from = p; this.to = p + k; this.k = k; this.air = 1e-6; this.dur = .3 + Math.min(k, 16) * .02; this.hops++; this.wob = Math.max(0, this.wob - .3); this.emit('hop', { k, i }); }
  hurt(why) { if (this.inv > 0 && why != 'miss' && why != 'croc' || this.over) return; this.combo = 0; this.inv = 1.4; if (this.shield) { this.shield--; return this.emit('shield', { why }); } this.hp--; this.hurts++; this.emit('hurt', { why }); if (this.hp <= 0) { this.over = -1; this.emit('lose', { why }); } }
  land() {
    const q = this.to, f = this.from, s = this.s; this.air = 0; if (q > s.N) { this.emit('past', { q }); this.last = 0; return this.hurt('past'); } this.p = q;
    if (!this.slide) this.combo = this.ct > 0 ? this.combo + 1 : 1; this.ct = 1.7; this.slide = 0; this.emit('land', { p: q, k: this.k }); if (this.hotT > 0 && danger(this.hot, q)) { this.emit('late', { m: this.hot }); this.hurt('zap'); if (this.over) return; }
    for (const x of this.friends) if (x > f && x < q) { this.friends.delete(x); this.emit('miss', { x }); this.hurt('miss'); if (this.over) return; }
    if (this.crocs.has(q)) { this.crocs.delete(q); this.emit('croc', { p: q }); this.hurt('croc'); if (this.over) return; }
    if (this.friends.has(q)) { this.friends.delete(q); this.met++; this.gems += 5; this.emit('meet', { p: q }); }
    const g = this.gemsAt.get(q); if (g) { const n = g * this.mult; this.gemsAt.delete(q); this.gems += n; this.emit('gem', { p: q, n, big: g > 1 }); }
    if (s.boss) { if (q == this.bell) this.emit('atbell', { p: q }); else if (q > this.bell) { this.emit('bellmiss', { p: this.bell }); this.nextBell(); } }
    const o = s.odd?.get(q); this.lily = o == 'lily' && this.lv ? this.lilyT : 0;
    if ((o == 'gust' && q + this.k <= s.N || o == 'ice') && q < s.N) { this.from = q; this.to = q + (o == 'ice' ? 1 : this.k); this.air = 1e-6; this.slide = 1; this.dur = o == 'ice' ? .22 : .34 + Math.min(this.k, 16) * .02; if (o == 'gust') this.gems += 2; this.emit(o, { p: q, to: this.to }); }
    if (q == s.N) { this.over = s.boss ? -1 : 1; this.emit(this.over > 0 ? 'win' : 'lose', { why: 'far' }); }
  }
  get lilyT() { return [0, 4.2, 3, 2.1][this.lv]; }
  get mult() { return Math.min(4, 1 + (this.combo / 5 | 0)); }
  // 종: 신발 두 켤레가 함께 힘이 나는 돌 가운데 조금 앞에 있는 곳
  nextBell() { const c = [], h = this.hand; for (let i = 0; i < h.length; i++) for (let j = i + 1; j < h.length; j++) { const m = lcm(h[i], h[j]); if (m <= 40) for (let q = m; q < this.p + 60; q += m) if (q >= this.p + 8) { c.push([q, h[i], h[j]]); break; } } c.sort((a, b) => a[0] - b[0]); const b = c[Math.min(c.length - 1, this.s.boss.hp - this.bh & 1)] || [this.p + h[0] * 4, h[0], h[0]]; this.bell = b[0]; this.bellOf = [b[1], b[2]]; this.emit('newbell', { p: b[0] }); }
  tick(dt) {
    if (this.over) return; this.t += dt; if (this.inv > 0) this.inv -= dt; if (this.ct > 0 && !this.air && (this.ct -= dt) <= 0) this.combo = 0; this.en = Math.min(this.bareMax, this.en + dt / 5);
    if (this.air) { this.air += dt; if (this.air >= this.dur) this.land(); } else if (this.stun > 0) this.stun -= dt;
    if (!this.air && this.stun <= 0 && this.buf != null && !this.over) { const b = this.buf; this.buf = null; this.hop(b); }
    if (this.lily && !this.air && (this.lily -= dt) <= 0) { this.lily = this.lilyT * 1.6; this.emit('sink', { p: this.p }); this.hurt('sink'); }
    if (this.over || !this.go || this.p < (this.hold || 0)) return;
    if (this.v) { this.w = Math.max(this.w + this.v * dt, this.x - this.lead); if (this.w >= this.x - .4) { this.w = this.x - Math.max(6, this.lead * .6); this.hurt('wave'); if (this.over) return; } }
    if (this.s.boss) { this.zt -= dt; this.hotT -= dt; if (!this.zap && this.zt <= 0) { const z = this.s.boss.zap; this.zap = z[this.zi++ % z.length]; this.zt = this.lv ? [0, 5, 3.2, 2.1][this.lv] : 5; this.emit('warn', { m: this.zap }); } else if (this.zap && this.zt <= 0) { const m = this.zap; this.zap = 0; this.zt = [8, 8, 6, 3.8][this.lv]; const on = !this.air && danger(m, this.p); this.emit('zap', { m, on }); if (on) this.hurt('zap'); else { this.hot = m; this.hotT = .45; } } }
  }
  get stars() { return this.over > 0 ? 1 + (this.s.boss ? +(this.hp >= 2) : +(this.met == this.s.friends.length)) + (this.hurts == 0 && this.slips <= 2) : 0; }
}
