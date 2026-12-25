// 싸움 규칙. 화면과 소리를 모르고, 일어난 일을 events에 쌓기만 한다(시험에서 그대로 돌림).
import { WORDS, BASES, MONS, STAGES, CHAPTERS, SOUND, compose, atOf, homophones } from './data.js';

export const X_STONE = 268, X_LEAK = 330, X_SPAWN = 1340, X_MAX = 1210;
const TRAY = 7;

export function endless(chOpen) {
  const pool = STAGES.filter((s) => s.ch <= chOpen);
  const words = [...new Set(pool.flatMap((s) => s.words))];
  return { i: -1, ch: chOpen, no: 0, endless: true, words, mons: { m1: 3, m2: 1, m3: 1, m4: 1, m5: 1, m6: 1 }, count: Infinity, gap: 6.6, want: { L: 1, P: 4 }, tray: [...new Set(pool.flatMap((s) => [...s.tray]))].join(''), lanes: 3 };
}

export class Battle {
  constructor(stage, opt = {}) {
    this.s = stage;
    this.rnd = opt.rnd || Math.random;
    this.up = { heart: 0, club: 0, slow: 0, pillow: 0, ...opt.up };
    this.speed = opt.speed || 1; // 거북이 .7, 토끼 1, 치타 1.4
    this.assist = opt.assist || 0; // 지고 다시 할 때마다 1씩 오른다
    this.weak = opt.weak || {}; // 받침마다 최근에 틀린 정도
    this.t = 0; this.heartMax = 5 + this.up.heart; this.hearts = this.heartMax; this.pillow = this.up.pillow;
    this.gauge = 0; this.combo = 0; this.best = 0; this.coins = 0; this.happy = 0; this.lost = 0;
    this.mons = []; this.id = 0; this.ev = []; this.log = []; this.over = null; this.stun = 0;
    this.lanes = [0, 1, 2].map((i) => ({ i, on: stage.lanes === 3 || (stage.lanes === 1 ? i === 1 : i !== 0), base: null, at: 0, lock: 0, wall: null, target: null, slow: 0, flip: 0 }));
    const all = [...stage.tray];
    this.tray = this.shuffle(all).slice(0, TRAY).sort((a, b) => a < b ? -1 : 1).map((j) => ({ j, cd: 0, slime: 0 }));
    this.spawned = 0; this.next = 1.2; this.count = stage.endless || stage.boss ? Infinity : Math.round(stage.count * (stage.i === 0 ? 1.25 : 1.6)); this.rush = this.plan(); this.last = []; this.slimeT = 14;
    if (stage.boss) this.spawnBoss();
    this.retarget();
  }
  shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(this.rnd() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; }
  pick(o) { let s = 0; for (const k in o) s += o[k]; let r = this.rnd() * s; for (const k in o) if ((r -= o[k]) < 0) return k; return Object.keys(o)[0]; }
  // 한꺼번에 몰려오는 때. [몇 번째부터, 몇 마리]
  plan() {
    if (this.s.boss) return [];
    const n = 3 + Math.min(2, Math.floor(this.s.ch / 2));
    if (this.s.endless) return Array.from({ length: 60 }, (_, i) => [10 + i * 13, Math.min(6, 3 + Math.floor(i / 2))]);
    if (this.s.i === 0) return [[this.count - 2, 2]];
    return [[Math.round(this.count * 0.42), n], [this.count - n - 1, n + 1]];
  }
  emit(type, d = {}) { this.ev.push({ type, ...d }); }
  v0() {
    const T = (this.s.i === 0 ? 40 : 34) - this.s.ch * 1.9 + (this.s.boss ? 2 : 0) - (this.s.endless ? Math.min(12, this.t / 30) : 0);
    return ((X_SPAWN - X_LEAK) / T) * this.speed * (1 - 0.07 * this.up.slow) * Math.pow(0.86, Math.min(4, this.assist));
  }
  word() {
    // 최근에 나온 것은 피하고, 자주 틀린 받침이 든 낱말을 더 자주 낸다.
    const o = {};
    for (const w of this.s.words) if (!this.last.includes(w)) o[w] = 1 + Math.min(2, this.weak[WORDS[w].jong] || 0);
    const w = this.pick(o); this.last.push(w); if (this.last.length > Math.min(5, this.s.words.length - 3)) this.last.shift();
    return w;
  }
  want(kind) {
    const w = this.word(); let mode = MONS[kind].ear ? 'S' : this.pick(this.s.want);
    if (mode === 'S' && homophones(w).length) mode = 'P';
    return { w, mode, tries: 0, hint: false };
  }
  spawn(kind, lane) {
    const m = MONS[kind];
    if (lane == null) {
      const load = this.lanes.filter((l) => l.on).map((l) => [this.mons.filter((k) => k.lane === l.i && !k.out).length + this.rnd() * 0.8, l.i]).sort((a, b) => a[0] - b[0]);
      lane = load[0][1];
    }
    const n = m.boss ? Math.max(5, this.s.boss - 2 * this.assist) : m.n;
    const o = { id: ++this.id, kind, lane, x: X_SPAWN, wants: Array.from({ length: n }, () => this.want(kind)), n, stop: 0, push: 0, eff: 1, out: null, age: 0, tt: 0 };
    this.mons.push(o); this.emit('spawn', { m: o }); return o;
  }
  spawnBoss() { this.boss = this.spawn('boss', 1); this.boss.x = 1180; }
  front(l) {
    let f = null;
    for (const m of this.mons) if (m.lane === l && !m.out && (!f || m.x < f.x)) f = m;
    return f;
  }
  retarget() {
    for (const l of this.lanes) {
      if (!l.on) continue;
      const f = this.front(l.i);
      let t = this.mons.find((m) => m.id === l.target && !m.out && m.lane === l.i);
      if (!t || (f && f !== t && f.x < t.x - 70)) t = f;
      if ((t && t.id) !== l.target) { l.target = t ? t.id : null; if (t) { t.tt = 0; this.emit('target', { m: t }); } }
      if (l.lock > 0) continue;
      const w = t ? WORDS[t.wants[0].w] : l.base ? null : WORDS[this.s.words[Math.floor(this.rnd() * this.s.words.length)]];
      if (w && w.base !== l.base) { l.base = w.base; l.at = w.at; l.flip = 0.3; this.emit('base', { lane: l.i }); }
    }
    this.needs();
  }
  need() { return this.lanes.filter((l) => l.on && l.target).map((l) => { const m = this.mons.find((k) => k.id === l.target); return m && m.wants[0] ? WORDS[m.wants[0].w].jong : null; }).filter(Boolean); }
  needs() {
    const need = this.need();
    for (const j of need) {
      if (this.tray.some((t) => t.j === j)) continue;
      const free = this.tray.filter((t) => !need.includes(t.j));
      if (!free.length) continue;
      const k = free[Math.floor(this.rnd() * free.length)]; k.j = j; k.slime = 0; k.cd = 0.3; this.emit('tile', { k: this.tray.indexOf(k) });
    }
  }
  wipe(k) { const t = this.tray[k]; if (t && t.slime > 0) { t.slime--; this.emit('wipe', { k, left: t.slime }); return true; } return false; }

  // 받침 k를 lane의 글자에 끼운다.
  cast(lane, k) {
    const l = this.lanes[lane], t = this.tray[k];
    if (this.over || !l || !l.on || !t || t.cd > 0 || t.slime > 0 || l.lock > 0 || !l.base) return null;
    const j = t.j, word = compose(l.base, j, l.at), W = WORDS[word];
    const m = this.mons.find((x) => x.id === l.target), want = m && !m.out ? m.wants[0] : null;
    const exact = !!want && want.w === word;
    if (want) {
      this.log.push({ w: want.w, j: WORDS[want.w].jong, got: j, ok: exact, first: want.tries === 0 && !want.hint, mode: want.mode });
      if (!exact) want.tries++;
    }
    t.cd = 0.45; l.word = word; l.lock = W ? 0.95 : 0.9;
    const r = { lane, word, valid: !!W, exact, jong: j, base: l.base, at: l.at, m };
    if (!W) { this.combo = 0; this.emit('miss', r); return r; }
    if (exact) {
      this.combo++; this.best = Math.max(this.best, this.combo);
      const quick = m.x > 760;
      this.gauge = Math.min(100, this.gauge + (9 + Math.min(6, this.combo) * 1.5 + (quick ? 4 : 0)) * (1 + 0.25 * this.up.club));
      r.combo = this.combo; r.quick = quick;
    }
    this.emit('cast', r);
    if (exact) this.sate(m, word);
    this.effect(lane, W.kind, exact ? m : null, word);
    return r;
  }
  sate(m, word) {
    m.wants.shift();
    if (!m.wants.length) {
      m.out = 'happy'; m.outT = 0; this.happy++; this.emit('happy', { m, word });
      if (m.kind === 'boss') for (const k of this.mons) if (!k.out) { k.out = 'happy'; k.outT = 0; }
    } else {
      m.push = m.kind === 'boss' ? 210 : 150; m.stop = 0.7; m.tt = 0; this.emit('bite', { m, word });
      if (m.kind === 'boss') {
        const o = this.lanes.filter((l) => l.on && l.i !== m.lane); m.lane = o[Math.floor(this.rnd() * o.length)].i; m.hop = 0.6;
      }
    }
  }
  effect(lane, kind, done, word) {
    const here = this.mons.filter((m) => m.lane === lane && !m.out && m !== done).sort((a, b) => a.x - b.x);
    const f = here.slice(0, 1);
    const go = (list, fn) => { for (const m of list) { if (MONS[m.kind].armor) { this.emit('clang', { m }); continue; } const p = m.kind === 'boss' ? 0.3 : m.eff; fn(m, p); m.eff *= 0.65; } };
    if (kind === 'feed') go(f, (m, p) => { m.stop = Math.max(m.stop, 2.6 * p); m.chew = 2.6 * p; });
    else if (kind === 'roll') go(here, (m, p) => { m.push += 130 * p; });
    else if (kind === 'wall') { const x = f[0] ? Math.max(X_LEAK + 60, f[0].x - 70) : 700; this.lanes[lane].wall = { x, t: 5, word }; }
    else if (kind === 'wave') go(here, (m, p) => { m.push += 190 * p; });
    else if (kind === 'burn') go(here, (m, p) => { m.stop = Math.max(m.stop, 2 * p); });
    else if (kind === 'freeze') this.lanes[lane].slow = 5;
    else if (kind === 'stun') go(this.mons.filter((m) => !m.out && m !== done), (m, p) => { m.stop = Math.max(m.stop, 1.8 * p); });
    else if (kind === 'hit') go(f, (m, p) => { m.push += 250 * p; });
    else if (kind === 'tool') go(here.slice(0, 3), (m, p) => { m.push += 110 * p; });
    else if (kind === 'heal') { if (this.hearts < this.heartMax && done) { this.hearts++; this.emit('heal', { lane }); } else this.gauge = Math.min(100, this.gauge + 6); }
  }
  smash() {
    if (this.gauge < 100 || this.over) return false;
    this.gauge = 0; this.emit('smash');
    for (const m of [...this.mons]) if (!m.out) { const w = m.wants[0].w; this.sate(m, w); if (!m.out) m.push += 90; }
    this.retarget(); return true;
  }
  leak(m) {
    const boss = m.kind === 'boss';
    if (this.pillow > 0) { this.pillow--; this.emit('pillow', { m }); m.push = 260; return; }
    this.hearts = Math.max(0, this.hearts - (boss ? 2 : 1)); this.combo = 0; this.lost++;
    this.emit('leak', { m });
    if (boss) { m.push = 600; m.stop = 1.2; } else { m.out = 'leak'; m.outT = 0; }
    if (this.hearts <= 0) this.end('lose');
  }
  end(r) {
    if (this.over) return;
    this.over = r; const lost = this.heartMax - this.hearts;
    this.stars = r === 'win' ? (lost <= 0 ? 3 : lost <= 2 ? 2 : 1) : 0;
    this.emit('end', { r });
  }
  hintAfter() { return this.assist ? 8 : 13; }
  step(dt) {
    if (this.over) { for (const m of this.mons) if (m.out) m.outT += dt; return; }
    this.t += dt;
    const v0 = this.hold ? 0 : this.v0(); // 처음 배울 때는 기다려 준다
    for (const t of this.tray) if (t.cd > 0) t.cd = Math.max(0, t.cd - dt);
    for (const l of this.lanes) {
      if (l.lock > 0) { l.lock = Math.max(0, l.lock - dt); if (!l.lock) l.word = null; }
      if (l.flip > 0) l.flip = Math.max(0, l.flip - dt);
      if (l.slow > 0) l.slow -= dt;
      if (l.wall && (l.wall.t -= dt) <= 0) l.wall = null;
    }
    // 새 먹깨비
    const s = this.s, live = this.mons.filter((m) => !m.out).length;
    if (!this.hold) this.next -= dt * (live <= 1 ? 1.7 : live === 2 ? 1.25 : live >= 6 ? 0.4 : 1);
    if (s.boss) {
      if (this.next <= 0 && live < 5 && !this.boss.out) { this.spawnMinion(); this.next = 7.4 - s.ch * 0.45 + this.assist; }
      if (s.ch >= 1 && (this.slimeT -= dt) <= 0) {
        this.slimeT = 15 - s.ch; const c = this.tray.map((t, k) => k).filter((k) => !this.tray[k].slime);
        if (c.length > 3) { const k = c[Math.floor(this.rnd() * c.length)]; this.tray[k].slime = 2; this.emit('slime', { k, m: this.boss }); }
      }
    } else if (this.spawned < this.count && this.next <= 0) {
      this.spawnMinion(); this.spawned++;
      const g = s.gap * (s.endless ? Math.max(0.55, 1 - this.t / 500) : 1) * (1 + 0.12 * this.assist) / this.speed;
      this.next = g * (0.85 + this.rnd() * 0.3);
      const r = this.rush.find((q) => this.spawned >= q[0] && this.spawned <= q[0] + q[1]);
      if (r) { if (this.spawned === r[0]) { this.next = 4.5; this.emit('rush', { last: r[0] + r[1] >= this.count }); } else if (this.spawned < r[0] + r[1]) this.next = 1.1 + 0.5 * this.assist; }
    }
    for (const m of this.mons) {
      if (m.out) { m.outT += dt; continue; }
      m.age += dt; m.tt += dt; if (m.hop > 0) m.hop -= dt; if (m.chew > 0) m.chew -= dt;
      const l = this.lanes[m.lane];
      if (m.push > 0) { const d = Math.min(m.push, 620 * dt); m.push -= d; m.x = Math.min(m.x + d, Math.max(m.x, X_MAX)); continue; }
      if (m.stop > 0) { m.stop -= dt; continue; }
      // 들어올 때는 빨리 걸어 화면 안으로 온다.
      let v = v0 * MONS[m.kind].sp * (l.slow > 0 ? 0.45 : 1); if (m.x > 1180) v = Math.max(v, 170);
      let nx = m.x - v * dt;
      if (l.wall && !MONS[m.kind].fly && m.x >= l.wall.x + 40 && nx < l.wall.x + 55) { nx = m.x; m.blocked = true; } else m.blocked = false;
      m.x = nx;
      const w = m.wants[0];
      if (l.target === m.id && !w.hint && (m.tt * this.speed > this.hintAfter() || w.tries >= 2)) { w.hint = true; this.emit('hint', { m }); }
      if (m.x <= X_LEAK) this.leak(m);
      if (this.over) return;
    }
    this.mons = this.mons.filter((m) => !m.out || m.outT < 1.6);
    this.retarget();
    if (s.boss ? this.boss.out && this.boss.outT > 1.2 : this.spawned >= this.count && !this.mons.some((m) => !m.out)) this.end('win');
  }
  spawnMinion() { this.spawn(this.pick(this.s.mons)); }
}

// 손이 느린 아이를 흉내 내는 놀이꾼. think초마다 하나를 풀고 acc 확률로 맞힌다.
export class Bot {
  constructor(b, { think = 4.5, acc = 0.8, rnd = Math.random } = {}) { Object.assign(this, { b, think, acc, rnd }); this.w = 2; }
  step(dt) {
    const b = this.b; if ((this.w -= dt) > 0 || b.over) return;
    this.w = this.think * (0.6 + this.rnd() * 0.8) * 0.5;
    const slimy = b.tray.findIndex((t) => t.slime > 0); if (slimy >= 0) { b.wipe(slimy); this.w = 0.6; return; }
    if (b.gauge >= 100) { b.smash(); this.w = 1; return; }
    const c = b.lanes.filter((l) => l.target && l.lock <= 0).map((l) => [b.mons.find((m) => m.id === l.target), l]).filter((x) => x[0] && x[0].x < 1250).sort((x, y) => x[0].x - y[0].x)[0];
    if (!c) { this.w = 0.4; return; }
    const need = WORDS[c[0].wants[0].w].jong, hint = c[0].wants[0].hint;
    let k = b.tray.findIndex((t) => t.j === need);
    if (this.rnd() > (hint ? 0.97 : this.acc)) k = Math.floor(this.rnd() * b.tray.length);
    b.cast(c[1].i, k); this.w = this.think * (0.6 + this.rnd() * 0.8);
  }
}
