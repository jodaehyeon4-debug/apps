// 싸움 규칙. 화면과 소리를 모르고, 일어난 일을 events에 쌓기만 한다(시험에서 그대로 돌림).
import { WORDS, REAL, MONS, STAGES, BOSSES, SOUND, compose } from './data.js';

export const X_STONE = 268, X_LEAK = 330, X_SPAWN = 1340, X_MAX = 1210;
const TRAY = 9;

export function endless(chOpen) {
  const pool = STAGES.filter((s) => s.ch <= chOpen);
  // 받침 아홉 개를 골라 그것으로 만들 수 있는 낱말만 낸다. 그래서 놀 때마다 다르다.
  const js = [...new Set(pool.flatMap((s) => [...s.tray]))]; while (js.length > TRAY) js.splice(Math.floor(Math.random() * js.length), 1);
  const words = [...new Set(pool.flatMap((s) => s.words))].filter((w) => js.includes(WORDS[w].jong));
  return { i: -1, ch: chOpen, no: 0, endless: true, words, mons: { m1: 3, m2: 1, m3: 1, m4: 1, m5: 1, m6: 1 }, count: Infinity, gap: 6.6, want: { L: 1, P: 4 }, tray: js.join(''), lanes: 3 };
}

export class Battle {
  constructor(stage, opt = {}) {
    this.s = stage;
    this.rnd = opt.rnd || Math.random;
    this.up = { heart: 0, club: 0, slow: 0, pillow: 0, ...opt.up };
    this.speed = opt.speed || 1; // 거북이 .7, 토끼 1, 치타 1.4
    this.assist = opt.assist || 0; // 지고 다시 할 때마다 1씩 오른다
    this.mute = opt.mute; // 목소리를 껐으면 소리로 묻지 않는다
    this.weak = opt.weak || {}; // 받침마다 최근에 틀린 정도
    this.t = 0; this.heartMax = 5 + this.up.heart; this.hearts = this.heartMax; this.pillow = this.up.pillow;
    this.gauge = 0; this.combo = 0; this.best = 0; this.coins = 0; this.happy = 0; this.lost = 0;
    this.mons = []; this.id = 0; this.ev = []; this.log = []; this.wrong = 0; this.right = 0; this.heat = 0; this.over = null; this.stun = 0;
    this.lanes = [0, 1, 2].map((i) => ({ i, on: stage.lanes === 3 || (stage.lanes === 1 ? i === 1 : i !== 0), base: null, at: 0, lock: 0, wall: null, target: null, slow: 0, ice: 0, flip: 0 }));
    this.tray = [...new Set(stage.tray)].sort((a, b) => a < b ? -1 : 1).map((j) => ({ j, cd: 0, slime: 0 }));
    this.spawned = 0; this.next = 1.2; this.count = stage.endless || stage.boss ? Infinity : Math.round(stage.count * (stage.i === 0 ? 1.25 : 1.6)); this.rush = this.plan(); this.last = []; this.trickT = 11; this.trickN = 0;
    this.goldAt = stage.boss || (stage.i < 2 && !stage.endless) ? -1 : stage.endless ? 12 : Math.round(this.count * 0.62);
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
    return ((X_SPAWN - X_LEAK) / T) * this.speed * (this.s.endless ? 1 + Math.max(0, this.t - 200) / 500 : 1) * (1 - 0.07 * this.up.slow) * Math.pow(0.86, Math.min(4, this.assist)) * (1 + 0.55 * this.hot());
  }
  // 척척 맞히면 달아올라 먹깨비가 더 빨리, 더 많이 온다. 틀리거나 놓치면 식는다.
  hot() { return this.assist ? this.heat * 0.4 : this.heat; }
  warm(d) { this.heat = Math.max(0, Math.min(1, this.heat + d)); }
  word() {
    // 최근에 나온 것은 피하고, 자주 틀린 받침이 든 낱말을 더 자주 낸다.
    const o = {};
    for (const w of this.s.words) if (!this.last.includes(w)) o[w] = 1 + Math.min(2, this.weak[WORDS[w].jong] || 0);
    const w = this.pick(o); this.last.push(w); if (this.last.length > Math.min(5, this.s.words.length - 3)) this.last.shift();
    return w;
  }
  want(kind) {
    const w = this.word(); let mode = MONS[kind].ear ? 'S' : this.pick(this.s.want);
    // 판에 소리가 같은 받침이 또 있으면 소리만으로는 가릴 수 없으니 그림을 보여 준다.
    if (mode === 'S' && (this.mute || this.tray.some((t) => t.j !== WORDS[w].jong && SOUND[t.j] === SOUND[WORDS[w].jong]))) mode = 'P';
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
      if (this.boss && this.boss.lane === l.i && !this.boss.out && (this.boss.charge > 0 || this.boss.dash > 0)) t = this.boss; // 돌진하려는 대장부터 먹일 수 있게
      if ((t && t.id) !== l.target) { l.target = t ? t.id : null; if (t) { t.tt = 0; this.emit('target', { m: t }); } }
      if (l.lock > 0) continue;
      const w = t ? WORDS[t.wants[0].w] : l.base ? null : WORDS[this.s.words[Math.floor(this.rnd() * this.s.words.length)]];
      if (w && w.base !== l.base) { l.base = w.base; l.at = w.at; l.flip = 0.3; this.emit('base', { lane: l.i }); }
    }
  }
  wipe(k) { const t = this.tray[k]; if (t && t.slime > 0) { t.slime--; this.emit('wipe', { k, left: t.slime }); return true; } return false; }

  // 얼어붙은 돌은 톡톡 눌러 깬다.
  crack(lane) { const l = this.lanes[lane]; if (this.over || !l || !l.ice) return false; l.ice--; l.iceT = 9; this.emit('crack', { lane, left: l.ice }); return true; }
  // 대장의 재주
  trick() {
    const T = BOSSES[this.s.ch].tricks, B = this.boss; if (!T.length || B.out) return;
    const k = T[this.trickN++ % T.length], rage = B.wants.length <= B.n / 2; this.trickT = (rage ? 10 : 13) + 2 * this.assist;
    if (k === 'ink') {
      const c = this.shuffle(this.tray.map((t, i) => i).filter((i) => !this.tray[i].slime)).slice(0, this.assist ? 1 : 2);
      for (const i of c) { this.tray[i].slime = 2; this.emit('slime', { k: i, m: B }); }
    } else if (k === 'ice') {
      const c = this.shuffle(this.lanes.filter((l) => l.on && l.lock <= 0 && !l.ice)); const l = c.find((q) => q.target) || c[0];
      if (l) { l.ice = this.assist ? 2 : 3; l.iceT = 9; this.emit('ice', { lane: l.i, m: B }); }
    } else if (k === 'mix') {
      const old = [...this.tray]; let n = 0; do this.tray = this.shuffle(old); while (n++ < 9 && this.tray.filter((t, i) => t === old[i]).length > 1);
      this.emit('mix', { map: old.map((t) => this.tray.indexOf(t)), m: B });
    } else if (k === 'dash') { B.charge = 3.6 + this.assist; this.emit('charge', { m: B }); }
  }

  // 받침 k를 lane의 글자에 끼운다.
  cast(lane, k) {
    const l = this.lanes[lane], t = this.tray[k];
    if (this.over || !l || !l.on || !t || t.cd > 0 || t.slime > 0 || l.lock > 0 || !l.base) return null;
    if (l.ice) { this.crack(lane); return null; }
    const j = t.j, word = compose(l.base, j, l.at), W = WORDS[word];
    const m = this.mons.find((x) => x.id === l.target), want = m && !m.out ? m.wants[0] : null;
    const exact = !!want && want.w === word;
    if (want) {
      this.log.push({ w: want.w, j: WORDS[want.w].jong, got: j, ok: exact && !want.hint, made: exact, first: want.tries === 0, mode: want.mode });
      if (!exact) { want.tries++; this.wrong++; this.warm(-0.12); if (this.s.i !== 0) { m.x = Math.max(this.leakX(l) + 90, m.x - this.step1()); m.lunge = 0.35; } } else this.right++;
    }
    t.cd = exact || !want ? 0.45 : 1.8; l.word = word; l.lock = W ? 0.95 : 0.9;
    const r = { lane, word, valid: !!W, real: REAL.has(word), exact, want: want && want.w, jong: j, base: l.base, at: l.at, m };
    if (!W) { this.combo = 0; this.emit('miss', r); return r; }
    if (exact) {
      this.combo++; this.best = Math.max(this.best, this.combo);
      const quick = m.x > 760;
      this.gauge = Math.min(100, this.gauge + (9 + Math.min(6, this.combo) * 1.5 + (quick ? 4 : 0)) * (1 + 0.25 * this.up.club));
      if (!want.hint && !want.tries) this.warm(m.x > 960 ? 0.13 : m.x > 820 ? 0.05 : 0);
      r.combo = this.combo; r.quick = quick;
    }
    if (want && !exact) { this.combo = 0; this.emit('other', r); return r; } // 낱말은 맞지만 먹고 싶은 것이 아니다
    this.emit('cast', r);
    if (exact) this.sate(m, word);
    this.effect(lane, W.kind, exact ? m : null, word);
    return r;
  }
  sate(m, word) {
    m.wants.shift();
    if (m.charge > 0) { m.charge = 0; m.foiled = true; this.emit('foil', { m }); }
    m.dash = 0;
    if (!m.wants.length) {
      m.out = 'happy'; m.outT = 0; this.happy++; if (MONS[m.kind].gold) { this.coins += 3; this.emit('gold', { m }); } this.emit('happy', { m, word });
      if (m.kind === 'boss') for (const k of this.mons) if (!k.out) { k.out = 'happy'; k.outT = 0; }
    } else {
      m.push = m.kind === 'boss' ? 210 : 150; m.stop = m.foiled ? 3 : 0.7; m.foiled = false; m.tt = 0; this.emit('bite', { m, word });
      if (m.kind === 'boss') {
        if (!m.rage && m.wants.length <= m.n / 2) { m.rage = true; this.trickT = Math.min(this.trickT, 3); this.emit('rage', { m }); }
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
  // 틀리면 먹깨비가 성큼 다가온다. 도움이 커질수록 덜 다가온다.
  step1() { return 85 / (1 + this.assist); }
  leakX(l) { return X_LEAK + 34 * ((l.base || '무').length - 1); }
  smash() {
    if (this.gauge < 100 || this.over) return false;
    this.gauge = 0; this.emit('smash');
    for (const m of [...this.mons]) if (!m.out) { const w = m.wants[0].w; this.sate(m, w); if (!m.out) m.push += 90; }
    this.retarget(); return true;
  }
  leak(m) {
    const boss = m.kind === 'boss';
    if (MONS[m.kind].gold) { m.out = 'gone'; m.outT = 0; return; } // 황금 꿀꿀이는 놓쳐도 다치지 않는다
    if (this.pillow > 0) { this.pillow--; this.emit('pillow', { m }); m.push = 260; return; }
    this.hearts = Math.max(0, this.hearts - (boss ? 2 : 1)); this.combo = 0; this.lost++; this.warm(-0.4);
    this.emit('leak', { m });
    if (boss) { m.push = 600; m.stop = 1.2; } else { m.out = 'leak'; m.outT = 0; }
    if (this.hearts <= 0) this.end('lose');
  }
  end(r) {
    if (this.over) return;
    this.over = r; const lost = this.heartMax - this.hearts;
    this.acc = this.right / (this.right + this.wrong || 1); // 별은 하트와 맞힌 비율을 함께 본다
    this.stars = r === 'win' ? (lost <= 0 && this.acc >= 0.8 ? 3 : lost <= 2 && this.acc >= 0.55 ? 2 : 1) : 0;
    this.crown = this.stars === 3 && !this.wrong; // 하트도 안 잃고 한 번도 안 틀렸을 때
    this.emit('end', { r });
  }
  hintAfter() { return this.assist ? 8 : 13; }
  step(dt) {
    if (this.over) { for (const m of this.mons) if (m.out) m.outT += dt; return; }
    this.t += dt; this.warm(-0.008 * dt);
    const v0 = this.hold ? 0 : this.v0(); // 처음 배울 때는 기다려 준다
    for (const t of this.tray) if (t.cd > 0) t.cd = Math.max(0, t.cd - dt);
    for (const l of this.lanes) {
      if (l.lock > 0) { l.lock = Math.max(0, l.lock - dt); if (!l.lock) l.word = null; }
      if (l.flip > 0) l.flip = Math.max(0, l.flip - dt);
      if (l.slow > 0) l.slow -= dt;
      if (l.ice && (l.iceT -= dt) <= 0) l.ice = 0;
      if (l.wall && (l.wall.t -= dt) <= 0) l.wall = null;
    }
    // 새 먹깨비
    const s = this.s, live = this.mons.filter((m) => !m.out).length;
    if (!this.hold) this.next -= dt * (live <= 1 ? 1.7 : live === 2 ? 1.25 : live >= 6 ? 0.4 : 1) * (1 + 1.5 * this.hot());
    if (s.boss) {
      if (this.next <= 0 && live < 5 && !this.boss.out) { this.spawnMinion(); this.next = 7.4 - s.ch * 0.45 + this.assist; }
      if ((this.trickT -= dt) <= 0) this.trick();
    } else if (this.spawned < this.count && this.next <= 0) {
      this.spawnMinion(); this.spawned++;
      if (this.spawned === this.goldAt) { this.spawn('m7'); if (s.endless) this.goldAt += 14; }
      const g = s.gap * (s.endless ? Math.max(0.3, 1 - this.t / 500) : 1) * (1 + 0.12 * this.assist) / this.speed;
      this.next = g * (0.85 + this.rnd() * 0.3);
      const r = this.rush.find((q) => this.spawned >= q[0] && this.spawned <= q[0] + q[1]);
      if (r) { if (this.spawned === r[0]) { this.next = 4.5; this.emit('rush', { last: r[0] + r[1] >= this.count }); } else if (this.spawned < r[0] + r[1]) this.next = 1.1 + 0.5 * this.assist; }
    }
    for (const m of this.mons) {
      if (m.out) { m.outT += dt; continue; }
      m.age += dt; m.tt += dt; if (m.hop > 0) m.hop -= dt; if (m.lunge > 0) m.lunge -= dt; if (m.chew > 0) m.chew -= dt;
      const l = this.lanes[m.lane];
      if (m.push > 0) { const d = Math.min(m.push, 620 * dt); m.push -= d; m.x = Math.min(m.x + d, Math.max(m.x, X_MAX)); continue; }
      if (m.stop > 0) { m.stop -= dt; continue; }
      if (m.charge > 0) { if ((m.charge -= dt) <= 0) { m.charge = 0; m.dash = 1.1; this.emit('dash', { m }); } continue; }
      // 들어올 때는 빨리 걸어 화면 안으로 온다.
      let v = v0 * MONS[m.kind].sp * (m.rage ? 1.12 : 1) * (l.slow > 0 ? 0.45 : 1); if (m.x > 1180) v = Math.max(v, 170);
      if (m.dash > 0) { m.dash -= dt; v = this.hold ? 0 : 290 * this.speed; }
      let nx = m.x - v * dt;
      if (l.wall && !MONS[m.kind].fly && m.x >= l.wall.x + 40 && nx < l.wall.x + 55) { nx = m.x; m.blocked = true; } else m.blocked = false;
      m.x = nx;
      const w = m.wants[0];
      if (l.target === m.id && !w.hint && (m.tt * this.speed > this.hintAfter() || w.tries >= 2)) { w.hint = true; this.emit('hint', { m }); }
      if (m.x <= this.leakX(l)) this.leak(m);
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
    if (c[1].ice) { b.crack(c[1].i); this.w = 0.35; return; }
    let k = b.tray.findIndex((t) => t.j === need);
    if (this.rnd() > (hint ? 0.97 : this.acc)) k = Math.floor(this.rnd() * b.tray.length);
    b.cast(c[1].i, k); this.w = this.think * (0.6 + this.rnd() * 0.8);
  }
}
