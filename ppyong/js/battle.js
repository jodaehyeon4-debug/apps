// 싸움 계산. 화면과 떨어져 있어 node로도 돌릴 수 있다(test/bot.mjs).
export const X0 = 600, Y0 = 430, C = 150, COLS = 8, ROWS = 3, END = X0 - 40, OUT = 1980;
// 쓰는 동안 괴물이 다가오는 빠르기(느긋하게, 보통, 어렵게)
export const SLOW = [0, .2, .3];
export const cx = c => X0 + C * c + C / 2, cy = r => Y0 + C * r + C / 2;
// 능력: c 잉크값, hp 버티는 힘, t 짧은 이름, d 설명, once 한 번 쓰고 사라짐
export const FX = {
  shoot: { c: 1, hp: 75, t: '쏘기', d: '앞으로 하나씩 쏘아요.', dmg: 11, cd: 1.25 }, rapid: { c: 2, hp: 80, t: '연달아 쏘기', d: '아주 빠르게 쏘아요.', dmg: 9, cd: .5 }, double: { c: 2, hp: 150, t: '둘이 쏘기', d: '두 개씩 쏘아요.', dmg: 11, cd: 1.15 },
  pierce: { c: 2, hp: 85, t: '꿰뚫기', d: '한 줄에 있는 괴물을 모두 꿰뚫어요.', dmg: 16, cd: 1.6 }, spread: { c: 2, hp: 80, t: '세 줄 쏘기', d: '위아래 줄까지 함께 쏘아요.', dmg: 10, cd: 1.35 }, slow: { c: 1, hp: 80, t: '느리게', d: '맞은 괴물이 느려져요.', dmg: 8, cd: 1.35 },
  lob: { c: 2, hp: 80, t: '던지기', d: '던져서 둘레까지 맞혀요.', dmg: 26, cd: 2.1 }, beam: { c: 2, hp: 85, t: '빛줄기', d: '한 줄 전체에 빛을 쏘아요.', dmg: 26, cd: 2.6 },
  poison: { c: 1, hp: 90, t: '독가루', d: '가까이 온 괴물을 계속 아프게 해요.', dmg: 13, cd: .5 }, bite: { c: 1, hp: 190, t: '꽉 물기', d: '바로 앞 괴물을 세게 물어요.', dmg: 48, cd: 1.3 }, push: { c: 1, hp: 170, t: '밀어내기', d: '다가온 괴물을 뒤로 밀어요.', dmg: 14, cd: 3.6 },
  wall: { c: 1, hp: 340, t: '막기', d: '길을 단단히 막아요.' }, wall2: { c: 2, hp: 820, t: '큰 벽', d: '아주 오래 버텨요.' },
  boost: { c: 1, hp: 110, t: '응원', d: '둘레 친구들이 더 빨라져요.' }, heal: { c: 1, hp: 110, t: '돌보기', d: '하트를 하나 채우고(한 판에 두 번) 둘레 친구를 고쳐요.' },
  freeze: { c: 1, once: 1, t: '얼리기', d: '둘레 괴물을 꽁꽁 얼려요.' }, stun: { c: 1, once: 1, t: '멈추기', d: '한 줄의 괴물을 모두 멈춰요.' }, bomb: { c: 2, once: 1, t: '펑!', d: '둘레 괴물을 크게 맞혀요.' }, burst: { c: 3, once: 1, t: '모두 맞히기', d: '모든 괴물을 맞혀요.' }, dash: { c: 2, once: 1, t: '돌진', d: '한 줄을 쭉 밀고 지나가요.' }, quick: { c: 1, once: 1, t: '잉크 채우기', d: '잉크 두 칸을 얻어요.' }, decoy: { c: 0, hp: 40, t: '', d: '' },
};
export const MON = {
  basic: { hp: 62, v: 22, d: 14, s: 150, pt: 1 }, fast: { hp: 46, v: 40, d: 12, s: 135, pt: 1.1 }, crumb: { hp: 54, v: 25, d: 12, s: 125, pt: 1.5 }, mini: { hp: 24, v: 32, d: 8, s: 84, pt: .4 }, bal: { hp: 52, v: 25, d: 14, s: 175, pt: 1.5, fly: 1 }, cap: { hp: 165, v: 20, d: 16, s: 170, pt: 2.4 }, tank: { hp: 380, v: 13, d: 34, s: 215, pt: 5 }, boss: { hp: 1050, v: 8, d: 60, s: 350, pt: 0 },
};
// 곳마다 다른 특별한 칸. i 그림, t 이름, d 설명
export const TILE = {
  star: { i: 'star', t: '별 칸', d: '여기에 놓은 친구는 더 세져요.' }, shop: { i: 'tag', t: '잉크 아끼는 칸', d: '여기에 놓으면 잉크를 한 칸 돌려받아요.' }, bush: { i: 'bush', t: '덤불 칸', d: '여기 있는 친구는 덜 다쳐요.' },
  music: { i: 'notes', t: '음악 칸', d: '여기 있는 친구는 더 빨리 움직여요.' }, mud: { i: 'soil', t: '진흙 칸', d: '괴물이 여기를 지날 때 느려져요.' }, pool: { i: 'wave', t: '물웅덩이', d: '친구를 놓을 수 없어요. 괴물이 몰려올 때마다 자리가 바뀌어요.' },
};
const LTILE = ['star', 'shop', 'bush', 'music', 'mud', 'pool'];
export const tileOf = st => st < 2 ? null : LTILE[st / 4 | 0] || 'star';
// 대장마다 하나씩 가진 기술. 기술을 모으는 동안 멈추게 하면 막을 수 있다. t 이름, d 설명
export const SKILL = [{ t: '부하 부르기', d: '부하 둘을 불러요.' }, { t: '잉크 마시기', d: '잉크를 두 칸 마셔요.' }, { t: '카드 숨기기', d: '카드 한 장을 잠깐 숨겨요.' }, { t: '풍선 부대', d: '풍선을 탄 괴물 셋을 불러요.' }, { t: '흙 던지기', d: '친구 셋을 흙으로 덮어 멈추게 해요.' }, { t: '큰 파도', d: '친구들을 한 칸씩 뒤로 밀어요.' }];
// 정해진 씨앗으로 뽑기(같은 판은 늘 같게)
export const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) ^ s >>> 13) >>> 0 & 0xfffffff;
const KIND = [['basic'], ['basic', 'fast'], ['basic', 'fast', 'crumb'], ['basic', 'fast', 'crumb'], ['basic', 'fast', 'bal'], ['basic', 'cap', 'fast'], ['cap', 'crumb', 'bal', 'fast'], ['basic', 'cap', 'fast', 'bal']];
// 판 번호(0~23)에 따라 괴물이 나오는 때를 짠다
export function waves(st, hard = 1) {
  const r = rng(st * 7919 + 11), f = () => r() / 0xfffffff, boss = st % 4 === 3, kinds = st < 8 ? KIND[st] : [...KIND[4 + st % 4], ...(st > 9 ? ['tank'] : []), 'crumb'], out = [], N = st === 0 ? 2 : 3, bud = (4.6 + Math.min(st, 7) * 1.35 + Math.max(0, st - 7) * .5) * hard * [st < 2 ? 1.1 : 1.3, 1.45, 1.42, 1.3, 1.17, .92][Math.min(5, st / 4 | 0)] * (boss ? .84 : [0, .97, 1][st % 4] || (st > 19 ? .66 : .9)) * (st === 22 ? .53 : st === 21 ? 1.08 : st === 17 ? .92 : st === 23 ? 1.04 : 1); let t = st === 0 ? 1 : 5, lane = r() % 3;
  for (let w = 0; w < N; w++) { let b = bud * [.55, .9, 1.4][N === 2 ? w : w], big = w === N - 1; let tk = 0; if (w) { t += 7; out.push({ t, flag: w }); t += 1.5; }
    while (b > .2) { let k = kinds[r() % kinds.length]; if (k === 'tank' && tk++) k = 'basic'; if (MON[k].pt > b + .8) k = 'basic'; b -= MON[k].pt; lane = (lane + 1 + r() % 2) % 3; out.push({ t, k, lane }); t += (big ? 1.35 : 2.3) * (.6 + f() * .8) * Math.max(.62, 1 - st * .016) * Math.sqrt(MON[k].pt); } }
  if (boss) { out.push({ t: t + 5, flag: 9 }); out.push({ t: t + 7, k: 'boss', lane: 1 }); }
  return out;
}
export class Battle {
  constructor({ stage = 0, waves: w, hearts = 5, ink = 3, inkMax = 6, inkCd = 6.4, hpUp = 1, bossWords = [], endless = 0, seed = 1, tile = tileOf(stage), skill = stage / 4 | 0 }) {
    Object.assign(this, { stage, w: w.slice(), hearts, max: hearts, ink, inkMax, inkCd, hpUp, bossWords, endless }); this.r = rng(seed * 31 + 7); this.t = 0; this.a = []; this.m = []; this.b = []; this.ev = []; this.wave = 0; this.over = 0; this.id = 0; this.kill = 0; this.hold = false; this.healed = 0; this.tile = tile; this.skill = skill; this.tiles = []; if (tile) this.lay();
  }
  emit(k, o = {}) { this.ev.push({ k, ...o }); }
  // 특별한 칸 깔기. 친구가 있는 칸은 피한다
  lay() { const n = this.tile === 'pool' ? 4 : 3, T = []; let k = 0; while (T.length < n && k++ < 60) { const r = T.length % ROWS, c = this.tile === 'mud' ? 3 + this.r() % 4 : this.r() % 5 + (this.tile === 'pool' ? 0 : 1); if (!T.some(q => q[0] === c && q[1] === r) && !(this.tile === 'pool' && this.at(c, r))) T.push([c, r]); } this.tiles = T; }
  on(c, r, k) { return this.tile === k && this.tiles.some(q => q[0] === c && q[1] === r); }
  at(c, r) { return this.a.find(o => o.c === c && o.r === r && o.hp > 0); }
  free(c, r) { if (this.on(c, r, 'pool')) return false; const o = this.at(c, r); return !o || o.e === 'decoy'; }
  // 낱말이 물건이 되어 나온다. g 3 한 번에 맞음, 2 두 번째, 1 세 번째부터. lv 낱말 레벨
  put(word, c, r, g = 3, lv = 1) {
    const e = word.e, f = FX[e], k = [0, .72, 1, 1.32][g] * (1 + .1 * (lv - 1)) * (this.on(c, r, 'star') ? 1.3 : 1), old = this.at(c, r); if (old) old.hp = 0; const o = { id: ++this.id, w: word, i: word.i, e, c, r, x: cx(c), y: cy(r), k, g, hp: (f.hp || 1) * k * (g === 3 ? this.hpUp : 1), born: this.t, cd: .35, hit: 0 }; o.mh = o.hp;
    if (this.on(c, r, 'shop')) { this.ink = Math.min(this.inkMax, this.ink + 1); this.emit('shop', { x: o.x, y: o.y }); }
    this.emit('put', { o }); if (!f.once) { this.a.push(o); if (e === 'heal') { if (this.hearts < this.max && this.healed < 2) { this.healed++; this.hearts++; this.emit('heart', { x: o.x, y: o.y }); } } return o; }
    const near = (m, d) => Math.hypot(m.x - o.x, (m.y - o.y)) < d, hitAll = (f2, d) => this.m.filter(f2).forEach(m => this.hurt(m, d));
    if (e === 'freeze') this.m.forEach(m => { if (near(m, 255)) { this.stop(m, 5 * k); this.hurt(m, 12 * k); m.ice = m.stun; } });
    if (e === 'stun') this.m.forEach(m => { if (m.r === r || m.boss) this.stop(m, 4.4 * k); });
    if (e === 'bomb') hitAll(m => near(m, 250), 85 * k); if (e === 'burst') hitAll(() => true, 62 * k);
    if (e === 'dash') this.b.push({ x: X0 - 60, y: o.y, r, v: 620, d: 75 * k, k: 'dash', i: o.i, hit: new Set(), s: 130 * Math.sqrt(k) });
    if (e === 'quick') { this.ink = Math.min(this.inkMax, this.ink + 2); }
    this.emit('fx', { e, o }); return o;
  }
  decoy(img, c, r) { if (!this.free(c, r)) return; const old = this.at(c, r); if (old) old.hp = 0; this.a.push({ id: ++this.id, i: img, e: 'decoy', c, r, x: cx(c), y: cy(r), k: .8, g: 1, hp: 45, mh: 45, born: this.t, die: this.t + 7, cd: 9, hit: 0 }); }
  stop(m, s) { if (m.cast) { m.cast = 0; this.emit('miss', { m }); } m.stun = Math.max(m.stun, m.boss ? s * .5 : s); }
  hurt(m, d) { if (m.hp <= 0) return; if (m.shield) { m.ping = .2; this.emit('ting', { x: m.x, y: m.y }); return; } m.hp -= d; m.hit = .14; this.emit('hit', { x: m.x, y: m.y, m }); if (m.hp <= 0) this.dead(m); }
  dead(m) { this.kill++; this.emit('die', { m }); if (m.k === 'crumb') for (const s of [-1, 1]) this.spawn('mini', m.r, m.x + s * 26); if (m.boss) { this.m.forEach(o => { if (o !== m && o.hp > 0) { o.hp = 0; this.emit('die', { m: o }); } }); } }
  spawn(k, r, x = OUT) { const q = MON[k], h = this.endless ? 1.2 + this.wave * .24 : 1.12 + Math.min(this.stage, 10) * .055 + this.stage * .012, m = { id: ++this.id, k, r, x, y: cy(r), hp: q.hp * h, mh: q.hp * h, v: q.v * (1.3 + Math.min(this.stage, 23) * .012) * (1 + (this.r() % 100 - 50) / 700), d: q.d * 1.35, s: q.s, fly: q.fly, stun: 0, slow: 0, hit: 0, ph: this.r() % 100 / 16, boss: k === 'boss' }; if (m.boss) { m.hp = m.mh = q.hp * (1 + this.stage * .075); m.y = cy(1); m.sh = 7; m.sk = 12; } this.m.push(m); if (m.boss) { this.boss = m; this.emit('boss', { m }); } return m; }
  // 대장의 소리 방패를 깬다
  crack(g = 3) { const m = this.boss; if (!m || !m.shield) return; m.shield = null; m.sh = 13; this.stop(m, 9); this.hurt(m, [0, 90, 130, 190][g] * (1 + this.stage * .06)); this.emit('crack', { m }); }
  // 대장 기술
  cast(m) {
    const s = this.skill; this.emit('skill', { m, s });
    if (s === 0) for (const r of [0, 2]) this.spawn('basic', r, m.x + 60);
    if (s === 1) this.ink = Math.max(0, this.ink - 2);
    if (s === 2) this.lock = { i: this.r() % (this.cards || 5), t: 9 };
    if (s === 3) for (const r of [0, 1, 2]) this.spawn('bal', r, m.x + 90 + r * 40);
    if (s === 4) this.a.filter(o => o.e !== 'decoy').sort((a, b) => b.x - a.x).slice(0, 3).forEach(o => { o.mud = 6; this.emit('mud', { o }); });
    if (s === 5) this.a.slice().sort((a, b) => a.c - b.c).forEach(o => { if (o.c > 0 && !this.at(o.c - 1, o.r) && !this.on(o.c - 1, o.r, 'pool')) o.c--; });
  }
  magic(g = 3) { this.m.slice().forEach(m => { if (m.shield) m.shield = null, m.sh = 12; this.hurt(m, [0, 90, 130, 180][g]); this.stop(m, 3); }); this.ink = this.inkMax; this.emit('magic'); }
  step(dt) {
    if (this.over) return; if (this.hold) { for (const o of this.a) o.hit = Math.max(0, o.hit - dt); return; }
    this.t += dt; this.ink = Math.min(this.inkMax, this.ink + dt / this.inkCd); if (this.lock && (this.lock.t -= dt) <= 0) this.lock = null;
    while (this.w.length && this.w[0].t <= this.t) { const q = this.w.shift(); if (q.flag) { this.wave++; if (this.tile === 'pool') this.lay(); this.emit('flag', { n: q.flag }); } else this.spawn(q.k, q.lane); }
    if (this.endless && !this.w.length) this.more();
    // 일찍 다 물리치면 다음 괴물을 앞당긴다
    if (this.w.length && !this.m.length && this.w[0].t - this.t > 2.2) { const d = this.w[0].t - this.t - 2.2; this.w.forEach(q => q.t -= d); }
    for (const o of this.a) this.ally(o, dt);
    for (const m of this.m) if (m.hp > 0) this.mon(m, dt);
    for (const b of this.b) this.bullet(b, dt);
    this.a = this.a.filter(o => o.hp > 0); this.m = this.m.filter(m => m.hp > 0); this.b = this.b.filter(b => !b.end);
    if (this.hearts <= 0) { this.over = -1; this.emit('lose'); } else if (!this.endless && !this.w.length && !this.m.length) { this.over = 1; this.emit('win'); }
  }
  more() { this.wv = (this.wv || 0) + 1; const n = this.wv, ks = ['basic', 'fast', ...(n > 1 ? ['crumb'] : []), ...(n > 2 ? ['bal', 'cap'] : []), ...(n > 5 ? ['tank', 'cap'] : [])]; let b = 3 + n * 1.25, t = this.t + 4; this.w.push({ t, flag: n }); t += 1.5; while (b > .2) { const k = ks[this.r() % ks.length]; b -= MON[k].pt; this.w.push({ t, k, lane: this.r() % 3 }); t += Math.max(1, 3.6 - n * .12) * (.6 + this.r() % 100 / 125); } if (n % 5 === 0) this.w.push({ t, k: 'tank', lane: this.r() % 3 }, { t: t + 1, k: 'tank', lane: this.r() % 3 }); }
  ally(o, dt) {
    const f = FX[o.e]; o.hit = Math.max(0, o.hit - dt); if (o.die && this.t > o.die) { o.hp = 0; this.emit('puff', { x: o.x, y: o.y }); return; }
    if (o.e === 'heal') for (const q of this.a) if (Math.abs(q.c - o.c) < 2 && Math.abs(q.r - o.r) < 2) q.hp = Math.min(q.mh, q.hp + 7 * o.k * dt);
    const tx = cx(o.c); if (o.x !== tx) o.x = Math.abs(tx - o.x) < 1 ? tx : o.x + (tx - o.x) * Math.min(1, dt * 6); if (o.mud > 0) { o.mud -= dt; return; }
    if (!f.cd) return; let v = this.on(o.c, o.r, 'music') ? 1.4 : 1; for (const q of this.a) if (q.e === 'boost' && Math.abs(q.c - o.c) < 2 && Math.abs(q.r - o.r) < 2) v = Math.max(v, 1 + .55 * q.k); o.fast = v > 1;
    if ((o.cd -= dt * v) > 0) return; const d = f.dmg * o.k, ahead = r => this.m.filter(m => m.hp > 0 && (m.r === r || m.boss) && m.x > o.x - 30 && m.x < OUT - 60).sort((a, b) => a.x - b.x), fire = (r, y, extra) => this.b.push({ x: o.x + 40, y, ty: cy(r), r, v: 520, d, k: 'shot', i: o.i, ...extra });
    let did = false; const A = ahead(o.r);
    switch (o.e) {
      case 'shoot': case 'rapid': case 'slow': if (A.length) { fire(o.r, o.y, o.e === 'slow' ? { slow: 1 } : {}); did = true; } break;
      case 'double': if (A.length) { fire(o.r, o.y - 14); fire(o.r, o.y + 14, { x: o.x + 5 }); did = true; } break;
      case 'pierce': if (A.length) { fire(o.r, o.y, { pierce: 1, hit: new Set(), v: 640 }); did = true; } break;
      case 'spread': if ([o.r - 1, o.r, o.r + 1].some(r => r >= 0 && r < ROWS && ahead(r).length)) { for (const r of [o.r - 1, o.r, o.r + 1]) if (r >= 0 && r < ROWS) fire(r, o.y); did = true; } break;
      case 'lob': if (A.length) { const m = A[0]; this.b.push({ k: 'lob', i: o.i, x: o.x, y: o.y, sx: o.x, sy: o.y, m, tx: m.x, tyy: m.y, u: 0, d, r: o.r }); did = true; } break;
      case 'beam': if (A.length) { A.forEach(m => this.hurt(m, d)); this.emit('beam', { x: o.x, y: o.y }); did = true; } break;
      case 'poison': { const N = this.m.filter(m => m.hp > 0 && Math.hypot(m.x - o.x, m.y - o.y) < 215); if (N.length) { N.forEach(m => this.hurt(m, d * f.cd)); did = true; } break; }
      case 'bite': { const m = A.find(m => m.x - o.x < 150 + m.s * .2 && !m.fly); if (m) { this.hurt(m, d); this.emit('bite', { x: m.x, y: m.y }); did = true; } break; }
      case 'push': { const N = this.m.filter(m => m.hp > 0 && (m.r === o.r || m.boss) && m.x > o.x - 30 && m.x - o.x < 185); if (N.length) { N.forEach(m => { if (!m.shield) m.kb = m.boss ? 50 : 230; this.hurt(m, d); }); this.emit('push', { x: o.x, y: o.y }); did = true; } break; }
    }
    if (did) { o.cd = f.cd; o.act = this.t; } else o.cd = .1;
  }
  mon(m, dt) {
    m.hit = Math.max(0, m.hit - dt); m.ping = Math.max(0, (m.ping || 0) - dt); m.eat = false; if (m.kb > 0) { const d = Math.min(m.kb, 700 * dt); m.kb -= d; m.x = Math.min(OUT, m.x + d); return; }
    if (m.stun > 0) { m.stun -= dt; if (m.ice) m.ice = Math.max(0, m.stun); return; } m.slow = Math.max(0, m.slow - dt); const sp = (m.slow > 0 ? .5 : 1) * (this.tile === 'mud' && !m.fly && this.on((m.x - X0) / C | 0, m.r, 'mud') ? .5 : 1); m.ph += dt * sp * (m.k === 'fast' ? 9 : m.k === 'tank' || m.boss ? 4 : 6.4);
    if (m.boss) { if (m.shield) { m.shT -= dt; if (m.shT < 0) { m.shT = 13; for (const r of [0, 2]) this.spawn('basic', r, m.x + 60); this.emit('call', { m }); } } else if (m.cast) { if ((m.cast -= dt) <= 0) { m.cast = 0; this.cast(m); } return; } else if ((m.sk -= dt) < 0 && m.x < 1820) { m.sk = 20; m.cast = 3.2; this.emit('cast', { m, s: this.skill }); return; } else if ((m.sh -= dt) < 0 && this.bossWords.length && m.x < 1820) { m.shield = this.bossWords[this.r() % this.bossWords.length]; m.shT = 13; this.emit('shield', { m }); } }
    if (!m.fly) { const o = this.a.find(o => o.hp > 0 && (o.r === m.r || m.boss) && m.x - o.x < 62 + m.s * .22 && m.x - o.x > -40); if (o) { m.eat = true; const d = m.d * dt * sp; o.hp -= this.on(o.c, o.r, 'bush') ? d * .5 : d; o.hit = .1; if (o.hp <= 0) this.emit('gone', { o }); return; } }
    m.x -= m.v * dt * sp; if (m.x < END) { m.hp = 0; this.hearts -= m.boss ? 5 : 1; this.emit('leak', { m }); }
  }
  bullet(b, dt) {
    if (b.k === 'lob') { b.u += dt * 1.5; if (b.m.hp > 0) { b.tx = b.m.x; b.tyy = b.m.y; } b.x = b.sx + (b.tx - b.sx) * b.u; b.y = b.sy + (b.tyy - b.sy) * b.u - Math.sin(Math.min(1, b.u) * Math.PI) * 170; if (b.u >= 1) { b.end = 1; this.emit('splash', { x: b.tx, y: b.tyy }); this.m.filter(m => m.hp > 0 && Math.hypot(m.x - b.tx, m.y - b.tyy) < 125).forEach(m => this.hurt(m, b.d)); } return; }
    b.x += b.v * dt; if (b.ty != null) b.y += (b.ty - b.y) * Math.min(1, dt * 7); if (b.x > OUT + 60) b.end = 1;
    for (const m of this.m) { if (m.hp <= 0 || !(m.r === b.r || m.boss) || Math.abs(m.x - b.x) > 28 + m.s * .17) continue; if (b.hit) { if (b.hit.has(m.id)) continue; b.hit.add(m.id); if (b.k === 'dash' && !m.boss) m.kb = 160; this.hurt(m, b.d); continue; } this.hurt(m, b.d); if (b.slow) m.slow = 2.6; b.end = 1; break; }
  }
}
