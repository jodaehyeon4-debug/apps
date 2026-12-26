/* 움직임, 부딪힘, 말씨의 힘, 적과 대장 */
'use strict';
const Game = (() => {
  const A = Art, C = A.C, VW = 1280, VH = 720, GR = 1800;
  const timers = [], COL = { nut: '#8a4a2a', jar: '#7a4f3a', snow: '#f4f8ff' };
  const S = { on: false }; let L, P, cam, t = 0, parts = [], drops = [], fx = [], shake = 0, stats, cp, hold = 0, H = {}, mtn = null, chaser = null, boss = null, freeze = 0, tigerRun = null, cd = 0, K = 1, dc, dg;
  const has = f => P.form === f;
  const sfx = n => H.sfx && H.sfx(n);

  function start(ch, hooks, k = 1, opt = {}) {
    H = hooks; K = k; L = Levels.make(ch); S.L = L; L.ents.forEach((e, i) => Object.assign(e, { i, x0: e.x, y0: e.y, s: 0, a: 0 }));
    P = S.P = { x: L.start[0], y: L.start[1], vx: 0, vy: 0, w: 36, h: 84, dir: 1, gnd: 0, walk: 0, form: null, f: {}, hp: 4, inv: 0, coy: 0, buf: 0, sq: 0, slap: 0, mood: 'calm' };
    for (const f of ['feet', 'hand', 'mouth', 'ear', 'light', 'gourd', 'kimchi']) P.f[f] = 0;
    S.bag = ch === 6 ? [...CH[6].bag] : CH[ch].bag.filter(i => !CH[ch].learn.includes(i));
    stats = S.stats = { coin: 0, coins: L.ents.filter(e => e.t === 'coin').length, bok: 0, boks: L.ents.filter(e => e.t === 'bok').length, hurt: 0, miss: 0, time: 0 };
    cp = { x: L.start[0], y: L.start[1] }; cam = { x: 0, y: L.start[1] - 500 }; parts = []; drops = []; fx = []; mtn = null; boss = S.boss = null; timers.length = 0; tigerRun = null; hold = 0; cd = 0; t = 0; freeze = 0; S.done = false;
    chaser = L.chase ? { x: -620, wait: 3 } : null; S.on = true; if (!opt.dry) Scene.setLevel(L, K); H.hud && H.hud();
    return S;
  }
  /* ── 부딪히는 것들 ── */
  function solids(who) {
    const o = L.solids.slice();
    for (const e of L.ents) {
      if (e.dead) continue;
      switch (e.t) {
        case 'mud': if (who === P && has('feet')) o.push({ x: e.x, y: e.y - 10, w: e.w, h: 60 }); break;
        case 'boulder': if (e !== who) o.push({ x: e.x - 44, y: e.y - 88, w: 88, h: 88, b: e }); break;
        case 'weak': o.push({ x: e.x, y: e.y, w: e.w, h: 40, weak: e }); break;
        case 'gate': if (e.a < .85) { const h = e.h || 420; o.push({ x: e.x - 16, y: e.y - h, w: 32, h: h - e.a * h }); } break;
        case 'frog': o.push({ x: e.x - 75, y: e.y - 400, w: 150, h: 400 }); break;
        case 'goblin': if (!e.s) o.push({ x: e.x - 80, y: e.y - 500, w: 170, h: 500 }); break;
        case 'jang': if (!e.s) o.push({ x: e.x - 30, y: e.y - 700, w: 60, h: 700 }); break;
        case 'shadow': o.push({ x: e.x, y: e.y, w: e.w, h: e.h }); break;
        case 'glow': if (has('light')) o.push({ x: e.x, y: e.y, w: e.w, h: 16, plank: 1 }); break;
        case 'thin': o.push({ x: e.x, y: e.y, w: e.w, h: e.h, thin: e }); break;
        case 'fire': if (who === P) o.push({ x: e.x - 26, y: e.y - e.h, w: 52, h: e.h, fire: e }); break;
        case 'rice': if (e.a > .95) for (let i = 0; i < 18; i++) { const u = (i + .5) / 18; o.push({ x: e.x + (e.x2 - e.x) * i / 18, y: e.y - Math.sin(u * Math.PI) * 34, w: (e.x2 - e.x) / 18 + 1, h: 16, plank: 1 }); } break;
        case 'basin': o.push({ x: e.x + 18, y: raftY(e), w: e.w - 36, h: 18, plank: 1, raft: e }); break;
      }
    }
    if (mtn && mtn.a > .2) for (const c of mtn.c) o.push({ x: c.x, y: mtn.y - c.h * mtn.a, w: c.w, h: c.h * mtn.a });
    if (boss && boss.on) { o.push({ x: boss.x0 - 40, y: -2000, w: 40, h: 4000 }, { x: boss.x1, y: -2000, w: 40, h: 4000 }); }
    return o;
  }
  const raftY = e => (e.y - 26) + (e.top - (e.y - 26)) * e.a;
  const hit = (b, s) => b.x + b.w / 2 > s.x && b.x - b.w / 2 < s.x + s.w && b.y > s.y && b.y - b.h < s.y + s.h;
  function move(b, dx, dy, list) {
    let r = { gnd: 0, wall: null };
    b.x += dx;
    for (const s of list) { if (s.plank || !hit(b, s)) continue;
      if (b.y - s.y <= 14 && b.vy >= 0) { const y = b.y; b.y = s.y; if (!list.some(q => !q.plank && q !== s && hit(b, q))) continue; b.y = y; }
      b.x = dx > 0 ? s.x - b.w / 2 : dx < 0 ? s.x + s.w + b.w / 2 : b.x; r.wall = s; }
    const y0 = b.y; b.y += dy;
    for (const s of list) {
      if (s.plank) { if (dy >= 0 && b.x + b.w / 2 > s.x && b.x - b.w / 2 < s.x + s.w && y0 <= s.y + 15 && b.y >= s.y - (b.wasG ? 9 : 0)) { b.y = s.y; r.gnd = 1; r.on = s; } continue; }
      if (!hit(b, s)) continue;
      if (dy >= 0 && y0 - s.y < 30) { b.y = s.y; r.gnd = 1; r.on = s; } else if (dy < 0) { b.y = s.y + s.h + b.h; r.head = 1; } }
    return r;
  }
  const near = (e, d, dy = 130) => Math.abs(e.x - P.x) < d && Math.abs(e.y - P.y) < dy;
  function puffs(x, y, n, c, sp = 160, r = 5) { for (let i = 0; i < n && parts.length < 160; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, l: .5 + Math.random() * .5, m: 1, c: Array.isArray(c) ? c[i % c.length] : c, r: r * (.5 + Math.random()), rot: Math.random() * 6 }); } }
  const say = (m, k) => H.toast && H.toast(m, k);

  function hurt(m, from) {
    if (P.inv > 0 || S.done) return; P.hp--; stats.hurt++; P.inv = 1.7; P.vy = -380; P.kb = .25; P.vx = (from ?? P.dir) > 0 ? -260 : 260; if (P.fly) P.fly = null; shake = .3; if (boss && boss.st === 'atk') { boss.need = Math.min(6, boss.need + 1); boss.clean = 0; if (L.ch === 2) boss.c = Math.min(9, boss.c + 1.6); } sfx('hurt'); puffs(P.x, P.y - 45, 8, ['#c8433b', '#f0dfb4']); if (P.hp <= 0) { if (boss && boss.on && boss.hp > 0) { if (boss.hp < boss.max) boss.hp++; say('말문이 막혔어요! 그사이 헛소문이 다시 커졌어요.'); } else say('말문이 막혔어요! 솟대에서 다시 시작해요.'); respawn(true); } else if (m) say(m); H.hud();
  }
  function respawn(full) { P.x = cp.x; P.y = cp.y; if (boss && boss.on) { P.x = boss.x0 + 90; P.y = boss.e.y; if (boss.st === 'atk') { boss.w = 1.6; boss.run = 0; if (L.ch === 6) { boss.x = boss.x1 - 100; boss.dir = -1; } } } P.vx = P.vy = 0; P.fly = P.rise = null; P.inv = 2; if (full) P.hp = 4; if (P.form === 'kimchi' || P.form === 'mouth') P.form = null; drops = []; if (chaser) { chaser.x = Math.min(chaser.x, cp.x - 760); chaser.wait = 2.2; } freeze = .25; sfx('back'); H.hud(); }
  function retry() { if (!S.on || S.done) return; for (const e of L.ents) if (e.t === 'boulder') { e.x = e.x0; e.y = e.y0; e.vy = 0; e.lock = 0; } mtn = null; respawn(true); say('솟대로 돌아왔어요. 바위도 제자리에 있어요.'); }

  /* ── 말씨 쓰기 ── */
  function room() { const b = { x: P.x, y: P.y - 1, w: P.w, h: 84 }; return !solids(P).some(s => !s.plank && !s.fire && hit(b, s)); }
  function use(id) {
    if (!S.on || S.done || P.fly || P.rise || !S.bag.includes(id)) return false; if (boss && boss.st === 'ask') return false; const w = W[id];
    if (w.kind === 'form') { if (P.form === 'kimchi' && !room()) { say('여기서는 천장이 낮아서 일어날 수 없어요.'); sfx('no'); return false; }
      P.form = P.form === id ? null : id; if (P.form) { sfx('form'); H.shout && H.shout(w.t); puffs(P.x, P.y - 50, 10, ['#f1c04b', '#7db04e', '#fff']); } else sfx('off'); P.sq = 1; H.hud(); return true; }
    if (cd > 0) return false; cd = .9; H.shout && H.shout(w.t); S.cast = { id, t: 1 }; const r = CAST_[id](); H.hud(); return r !== false;
  }
  const CAST_ = {
    plane() { if (P.form === 'mouth') { say('입이 무거우면 비행기가 뜨지 않아요.'); sfx('no'); return false; } P.form = null; P.fly = { t: 2.25, y: P.y - 78, d: P.dir }; sfx('plane'); },
    water() { const d = P.dir; sfx('water'); fx.push({ k: 'water', x: P.x + d * 30, y: P.y - 80, d, t: 0, T: .8 }); for (let i = 0; i < 24; i++) parts.push({ x: P.x + d * (40 + Math.random() * 60), y: P.y - 90, vx: d * (40 + Math.random() * 160), vy: -80 + Math.random() * 120, l: .8, c: ['#7cc4dc', '#a5dcea', '#fff'][i % 3], r: 6, rot: 0 }); let ok = false;
      for (const e of L.ents) { if (e.dead) continue; const dx = (e.x - P.x) * d; if (e.t === 'fire' && dx > -40 && dx < 220 && Math.abs(e.y - P.y) < 160) { e.dead = 1; ok = true; puffs(e.x, e.y - 50, 22, ['#fff', '#cfd8dc'], 200, 9); sfx('hiss'); } if (e.t === 'basin' && P.x > e.x - 170 && P.x < e.x + e.w + 40 && !e.s) { e.s = 1; ok = true; say('웅덩이에 물이 차올라요!'); } if ((e.t === 'puff' || e.t === 'spit') && dx > 0 && dx < 200 && Math.abs(e.y - P.y + 40) < 110) e.stun = 3; }
      if (!ok) say('앞에 불이나 마른 웅덩이가 있을 때 쓰면 좋아요.'); return ok; },
    cart() { sfx('cart'); shake = .7; fx.push({ k: 'cart', x: P.x, y: P.y, d: P.dir, t: 0, T: 1.2 }); let ok = false; for (const e of L.ents) { if (e.dead || Math.abs(e.x - P.x) > 440) continue; if (e.t === 'guard' && !e.s) { e.s = 1; ok = true; openGate(e.id); setTimeoutS(.5, () => say('문지기: “아이코, 깜빡 졸았네! 어서 지나가거라.”')); } if (e.t === 'puff' || e.t === 'spit') { e.stun = 4.5; ok = true; } } if (!ok) say('자는 사람이나 헛소문 가까이에서 쓰면 좋아요.'); return ok; },
    taesan() { if (!P.gnd) { say('땅을 밟고 써야 산이 솟아요.'); sfx('no'); cd = .2; return false; } const x = P.x + P.dir * 150; mtn = { y: P.y, a: 0, x, c: [] }; for (let i = 0; i < 5; i++) mtn.c.push({ x: x - 175 + i * 70, w: 70, h: [80, 160, 240, 160, 80][i] }); sfx('quake'); shake = .8; return true; },
    rice() { const e = L.ents.find(e => e.t === 'rice' && !e.s && Math.abs(e.x - P.x) < 260); if (!e) { say('커다란 벼 가까이에서 써야 해요.'); return false; } e.s = 1; sfx('rice'); return true; },
    monkey() { const e = L.ents.find(e => e.t === 'tree' && !e.s && Math.abs(e.x - P.x) < 320); if (!e) { say('원숭이가 있는 나무 가까이에서 써야 해요.'); return false; } e.s = 1; e.fy = -250; e.fv = 0; sfx('monkey'); return true; },
    frog() { const e = L.ents.find(e => e.t === 'frog' && !e.dead && Math.abs(e.x - P.x) < 300); if (!e) { say('큰 개구리 앞에서 써야 해요.'); return false; } e.dead = 1; e.tad = 1; puffs(e.x, e.y - 70, 26, ['#6a9f3f', '#fff', '#e8e6a8'], 240, 9); sfx('pop'); say('개구리가 올챙이가 되었어요!'); return true; },
    hole() { const c = solids(P).filter(s => s.thin && P.x > s.x + 20 && P.x < s.x + s.w - 20 && s.y < P.y - 60 && P.y - s.y < 700).sort((a, b) => b.y - a.y)[0]; sfx('quake'); shake = .9; if (!c) { say('천장이 얇은 곳에서 써야 구멍이 나요.'); puffs(P.x, P.y - 300, 14, '#5b5f78', 80, 7); return false; } c.thin.hx = P.x; c.thin.hp = 0; P.form = null; P.rise = { y: c.y - 6 }; puffs(P.x, c.y + c.h, 24, ['#5b5f78', '#8b90b0'], 180, 9); return true; },
    tiger() { sfx('roar'); shake = .6; tigerRun = { x: P.x - 760, y: P.y, d: 1, end: P.x + 1000 }; return true; },
  };
  function setTimeoutS(s, f) { timers.push({ s, f }); }
  function openGate(id) { for (const e of L.ents) if (e.t === 'gate' && e.id === id) { e.s = 1; sfx('gate'); } }
  function act() { // 이야기하기, 손바닥
    if (!S.on || S.done) return; const n = L.ents.find(e => e.t === 'npc' && near(e, 90)); if (n) return H.talk(n);
    const j = L.ents.find(e => e.t === 'jang' && !e.s && near(e, 150)); if (j) return H.jang(j);
    if (has('hand') && P.slap <= 0) { P.slap = .35; sfx('slap'); for (const e of L.ents.slice()) if ((e.t === 'puff' || e.t === 'spit') && !e.dead && (e.x - P.x) * P.dir > -30 && (e.x - P.x) * P.dir < 130 && Math.abs(e.y - P.y + (e.t === 'spit' ? 0 : 45)) < 90) killPuff(e); }
  }
  function killPuff(e) { e.dead = 1; if (e.big) { for (const d of [-1, 1]) L.ents.push({ t: 'puff', x: e.x, y: e.y, x0: e.x + d * 62, y0: e.y0 + 6, r: 46, small: 1, born: t, s: 0, a: 0, i: e.i + 900 + d, from: e.x }); if (!S.toldBig) { S.toldBig = 1; say('커다란 헛소문은 터지면 둘로 갈라져요!'); } } puffs(e.x, e.y, 16, ['#4a3f63', '#8a7bb0', '#fff'], 220, 8); sfx('pop'); for (let i = 0; i < 2; i++) parts.push({ x: e.x, y: e.y, vx: -60 + i * 120, vy: -220, l: .7, c: '#d9a13a', r: 9, rot: 0 }); }

  /* ── 대장 ── */
  function bossStart(e) { boss = S.boss = { e, x0: e.x0_, x1: e.x1, on: 1, x: e.x, y: e.y - (L.ch === 6 ? 0 : 230), hp: 5, max: 5, st: 'intro', c: 1.6, q: shuffle(BOSS[L.ch]).slice(0, 5), t: 0, n: 0, dir: -1, need: 3, clean: 1 }; if (L.ch === 6) { const d = BOSS[6].find(b => b[1] === 'debt'); boss.q = shuffle(BOSS[6].filter(b => b !== d)).slice(0, 4).concat([d]); } P.form = null; H.hud(); H.bossOn && H.bossOn(boss); sfx('boss'); drops = []; chaser = null; }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function bossUp(dt) {
    const b = boss; b.t += dt; b.c -= dt; const gy = b.e.y, mid = (b.x0 + b.x1) / 2, horse = L.ch === 6;
    if (b.st === 'intro' && b.c <= 0) { b.st = 'atk'; b.k = 0; b.c = 5; b.need = 3; b.clean = 1; }
    else if (b.st === 'atk') {
      if (horse) { // 가로질러 달리기: 뛰어넘기
        if (b.run) { b.x += b.dir * (430 + (b.max - b.hp) * 22) * dt; if (Math.random() < .4) puffs(b.x - b.dir * 70, gy - 14, 1, '#6d5f90', 60, 8); if ((b.dir > 0 && b.x > b.x1 - 90) || (b.dir < 0 && b.x < b.x0 + 90)) { b.run = 0; b.dir *= -1; b.w = .95; b.k++; if (b.k >= b.need - b.clean) b.c = 0; } else b.c = Math.max(b.c, .1); }
        else { b.w = (b.w ?? .9) - dt; if (b.w <= 0) { b.run = 1; b.low = 1; sfx('neigh'); } }
        if (b.run && Math.abs(P.x - b.x) < 62 && P.y > gy - 74) hurt('말이 달려와요. 뛰어넘어요!', b.dir > 0 ? -1 : 1);
      } else if (L.ch === 4) { b.w = (b.w ?? .5) - dt; b.ph = b.ph || 'aim';
        if (b.ph === 'aim') { b.x += Math.max(-430, Math.min(430, (P.x - b.x) * 5)) * dt; b.y += ((gy - 330) - b.y) * dt * 6; if (b.w <= 0) { b.ph = 'hang'; b.w = .42; } }
        else if (b.ph === 'hang') { b.y += ((gy - 370) - b.y) * dt * 8; if (b.w <= 0) { b.ph = 'drop'; b.vy = 300; } }
        else if (b.ph === 'drop') { b.vy += 3600 * dt; b.y += b.vy * dt; if (Math.abs(P.x - b.x) < 92 && P.y - P.h < b.y + 70) hurt('내리찍기예요. 그림자를 피해요!', b.x > P.x ? 1 : -1); if (b.y >= gy - 92) { b.y = gy - 92; b.ph = 'sit'; b.w = .75; shake = .9; sfx('quake'); puffs(b.x, gy, 20, '#c9b48a', 300, 9); for (const d of [-1, 1]) drops.push({ x: b.x + d * 80, y: gy, vx: d * (300 + (b.max - b.hp) * 22), it: 'roll', wave: 1, r: 18, gy, life: 3, warn: 0 }); } }
        else if (b.w <= 0) { b.ph = 'aim'; b.w = Math.max(.65, 1.15 - (b.max - b.hp) * .1); b.k++; if (b.k >= b.need - b.clean) b.c = 0; } if (b.k < b.need - b.clean) b.c = Math.max(b.c, .1);
      } else {
        b.x += (mid + Math.sin(b.t * .9) * (b.x1 - b.x0) * .34 - b.x) * dt * 2.4; b.w = (b.w ?? .4) - dt;
        if (b.w <= 0) { b.w = Math.max(.34, .62 - (b.max - b.hp) * .06); const x = b.k % 3 === 2 ? P.x : b.x0 + 50 + Math.random() * (b.x1 - b.x0 - 100); drops.push({ x, y: gy - 560, vy: 0, warn: .65, it: 'ink', r: 20, gy }); b.k++;
          if (b.k % 5 === 0) { const d = P.x > b.x ? 1 : -1; drops.push({ x: b.x, y: gy - 26, vx: d * 270, vy: 0, warn: .5, it: 'roll', r: 24, gy, life: 3 }); } }
      }
      if (b.c <= 0 && !b.run) { b.st = 'ask'; b.lim = b.c = 25; b.run = 0; b.ph = 'aim'; drops = []; if (!b.q.length) b.q = shuffle(BOSS[L.ch]); const q = b.q[0]; b.cur = q; b.op = shuffle([q[1], ...q[2]]); H.ask && H.ask(b); sfx('ask'); }
    } else if (b.st === 'ask') { if (!horse) b.y += ((gy - 105) - b.y) * dt * 3; if (H.askTick) H.askTick(b.c / b.lim); if (b.c <= 0) answer(null); }
    else if (b.st === 'down') { // 알맞은 말에 맞아 떨어짐. 이때 밟아야 줄어듦
      if (!horse) b.y += ((gy - (L.ch === 4 ? 84 : 62)) - b.y) * Math.min(1, dt * 9); const top = gy - (horse ? 104 : L.ch === 4 ? 116 : 100); b.dn += dt;
      if (b.dn > .45 && P.vy > 60 && Math.abs(P.x - b.x) < (horse ? 112 : 104) && P.y > top - 8 && P.y < top + 46) { b.hp--; b.st = 'hit'; b.ok = 1; b.c = 1.5; P.vy = -640; P.bounce = 1; P.y = top - 9; shake = .9; sfx('pop'); sfx('thud'); puffs(b.x, top, 34, ['#8a7bb0', '#fff', '#f1c04b'], 360, 10); H.hud(); H.bossHit && H.bossHit(b); }
      else if (b.c <= 0) { b.q.push(b.cur); b.st = 'hit'; b.ok = 0; b.c = .8; sfx('no'); say('헛소문이 정신을 차렸어요. 다음에는 떨어졌을 때 꼭 밟아요!'); H.bossHit && H.bossHit(b); } }
    else if (b.st === 'hit') { if (b.c <= 0) { if (b.hp <= 0) { b.st = 'die'; b.c = 1.6; sfx('win'); } else { b.st = 'atk'; b.c = 4.4; b.k = 0; b.w = .7; b.need = 3; b.clean = 1; } } }
    else if (b.st === 'die') { if (Math.random() < .5) puffs(b.x + (Math.random() - .5) * 160, b.y - 60 + (Math.random() - .5) * 120, 5, ['#8a7bb0', '#fff', '#f1c04b'], 260, 10); if (b.c <= 0) { b.on = 0; b.st = 'gone'; H.bossOff && H.bossOff(b); if (horse) finish(); } }
    if (!horse && b.st !== 'ask' && b.st !== 'down' && !(L.ch === 4 && b.st === 'atk')) b.y += ((gy - 250 + Math.sin(b.t * 2) * 18) - b.y) * dt * 3;
  }
  function answer(id) { const b = boss; if (!b || b.st !== 'ask' || id && b.lim - b.c < .7) return; const q = b.cur, ok = id === q[1]; b.st = ok ? 'down' : 'hit'; b.dn = 0; b.c = ok ? 6.5 : 4; b.shot = ok ? { id, t: 0 } : null; b.ok = ok; b.q.shift(); if (ok) { sfx('shot'); shake = .5; } else { b.q.push(q); stats.miss++; sfx('no'); P.inv = 0; hurt(null, b.x > P.x ? 1 : -1); } H.askEnd && H.askEnd(b, id, ok); H.hud(); }

  function finish() { if (S.done) return; S.done = true; sfx('clear'); setTimeoutS(.8, () => { S.on = false; H.clear(stats); }); }

  /* ── 한 걸음 (1/60초) ── */
  function step(dt, I) {
    t += dt; S.t = t; for (const q of timers.slice()) { q.s -= dt; if (q.s <= 0) { timers.splice(timers.indexOf(q), 1); q.f(); } }
    if (!S.on) return; if (freeze > 0) { freeze -= dt; return; }
    if (!S.done) stats.time += dt; cd -= dt; if (S.cast) { S.cast.t -= dt; if (S.cast.t < 0) S.cast = null; } shake = Math.max(0, shake - dt * 1.6);
    for (const f in P.f) P.f[f] += ((P.form === f ? 1 : 0) - P.f[f]) * Math.min(1, dt * 11);
    P.inv -= dt; P.sq = Math.max(0, P.sq - dt * 5); P.slap -= dt; P.kb = (P.kb || 0) - dt; if (P.kb < 0) P.kb = 0; P.h = has('kimchi') ? 30 : 84; const list = solids(P);
    /* 걷기 */
    const ax = S.done ? 0 : (I.r ? 1 : 0) - (I.l ? 1 : 0), top = has('mouth') ? 165 : has('kimchi') ? 185 : 275; if (ax) P.dir = ax;
    let mud = L.ents.find(e => e.t === 'mud' && P.x > e.x && P.x < e.x + e.w && P.y > e.y - 8 && !has('feet')), wind = 0;
    if (P.kb <= 0) { const want = ax * top * (mud ? .3 : 1); P.vx += (want - P.vx) * Math.min(1, dt * (P.gnd ? 14 : 8)); }
    for (const e of L.ents) if (e.t === 'gust' && P.x > e.x && P.x < e.x + e.w && P.y > e.y && P.y < e.y + e.h + 5) { wind = has('mouth') ? 0 : has('ear') ? -430 : -320; if (Math.random() < .3) parts.push({ x: e.x + e.w, y: e.y + Math.random() * e.h, vx: -700, vy: 0, l: .5, c: '#fff', r: 3, rot: 0, ln: 1 }); if (!has('mouth') && !e.told) { e.told = 1; say('바람이 너무 세서 앞으로 갈 수 없어요. 무거워지면 어떨까요?'); } }
    /* 비행기와 솟아오르기 */
    if (P.fly) { const f = P.fly; f.t -= dt; f.age = (f.age || 0) + dt; P.vy = 0; P.x0 = P.x; const r = move(P, f.d * 450 * dt, (f.y - P.y) * Math.min(1, dt * 5), list); P.gnd = 0; if (f.t <= 0 || (r.wall && f.age > .15) || (I.jp && f.age > .4)) { P.fly = null; P.vy = I.jp ? -420 : -60; P.vx = f.d * 260; sfx('off'); } }
    else if (P.rise) { P.y -= 430 * dt; if (Math.random() < .6) parts.push({ x: P.x + (Math.random() - .5) * 60, y: P.y, vx: 0, vy: -120, l: .6, c: '#fff0b0', r: 5, rot: 0 }); if (P.y <= P.rise.y) { P.y = P.rise.y; P.rise = null; P.vy = -120; sfx('land'); } }
    else {
      /* 뛰기 */
      P.coy = P.gnd ? .1 : P.coy - dt; P.buf = I.jp ? .13 : P.buf - dt; if (P.buf > 0 && (P.coy > 0 || mud) && !S.done) { if (P.form === 'kimchi') { say('파김치는 뛸 힘이 없어요.'); P.buf = 0; } else { P.vy = has('mouth') ? -430 : mud ? -420 : -705; P.buf = P.coy = 0; sfx('jump'); P.sq = -.6; } }
      if (!I.j && P.vy < -260 && !P.bounce) P.vy += 2600 * dt; if (P.vy > -100) P.bounce = 0;
      P.vy += GR * dt; const V = has('mouth') ? 1000 : 820;
      if (has('ear')) { const u = L.ents.find(e => e.t === 'up' && P.x > e.x - 12 && P.x < e.x + e.w + 12 && P.y > e.y - e.h && P.y < e.y); if (u) { P.vy += (-300 - P.vy) * Math.min(1, dt * 6) - GR * dt; } else if (P.vy > 85) P.vy = 85; }
      P.vy = Math.min(P.vy, V); if (mud) P.vy = Math.min(P.vy, 62);
      /* 바위 밀기 */
      const fall = P.vy; P.wasG = P.gnd; const r = move(P, (P.vx + wind) * dt, P.vy * dt, list);
      if (r.wall && r.wall.fire) { hurt('앗, 뜨거워! 불을 먼저 꺼야 해요.', r.wall.fire.x > P.x ? 1 : -1); }
      if (r.wall && r.wall.b && P.gnd && ax) { const b = r.wall.b, ok = Math.sign(b.x - P.x) === ax; if (ok && has('hand') && !b.lock) { b.push = ax; } else if (ok && !b.told && !b.lock) { b.told = 1; say('바위가 꿈쩍도 안 해요. 손이 더 커야겠어요.'); } }
      if (r.gnd) { if (!P.gnd && fall > 420) { P.sq = .8; sfx(has('mouth') ? 'thud' : 'land'); if (has('mouth')) { shake = .5; puffs(P.x, P.y, 10, '#c9b48a', 140, 6); } } P.vy = 0; const w = r.on && r.on.weak; if (w && has('mouth')) { w.a += dt; shake = Math.max(shake, .2); if (w.a > .3) { w.dead = 1; puffs(w.x + w.w / 2, w.y + 20, 26, ['#8b8f93', '#6f6a60'], 220, 11); sfx('break'); } } }
      const pool = L.ents.find(e => e.t === 'basin' && e.s && P.x > e.x && P.x < e.x + e.w && P.y > raftY(e) + 2); if (pool) { P.y = Math.max(raftY(pool), P.y - 560 * dt); P.vy = 0; if (P.y <= raftY(pool) + 1) { P.y = raftY(pool); r.gnd = 1; r.on = { raft: pool }; } else if (Math.random() < .3) puffs(P.x, P.y - 40, 1, '#cfeaf2', 60, 5); } // 뗏목 밑으로 빠지면 물에 떠오름
      if (r.head) P.vy = 40; P.gnd = r.gnd; if (r.on && r.on.raft) P.raft = r.on.raft; else P.raft = null;
      if (mud && P.y > mud.y + 72) { say(L.ch === 1 ? '진흙에 푹 빠졌어요. 발이 넓으면 안 빠질 텐데!' : '진흙에 푹 빠졌어요!'); if (chaser) hurt(); respawn(); }
    }
    if (P.gnd && Math.abs(P.vx) > 20) { P.walk += Math.abs(P.vx) * dt * .055; } P.moving = P.gnd && Math.abs(P.vx) > 25;
    P.x = Math.max(24, Math.min(L.w - 24, P.x)); if (P.y > L.maxY + 60) { P.inv = 0; P.hp > 1 ? (P.hp--, stats.hurt++, respawn(), say('떨어졌어요. 솟대에서 다시!')) : hurt(); }
    if (mtn) mtn.a = Math.min(1, mtn.a + dt * 3); if (mtn && mtn.a < 1) for (const c of mtn.c) if (P.x + 18 > c.x && P.x - 18 < c.x + c.w && P.y > mtn.y - c.h * mtn.a) { P.y = Math.min(P.y, mtn.y - c.h * mtn.a); P.vy = 0; }
    /* 장치 */
    for (const e of L.ents.slice()) { if (e.dead) continue; switch (e.t) {
      case 'coin': if (Math.abs(e.x - P.x) < 34 && Math.abs(e.y - (P.y - P.h / 2)) < 56) { e.dead = 1; stats.coin++; sfx('coin'); puffs(e.x, e.y, 5, '#ffe08a', 90, 4); H.hud(); } break;
      case 'bok': if (Math.abs(e.x - P.x) < 42 && Math.abs(e.y - (P.y - P.h / 2)) < 64) { e.dead = 1; stats.bok++; sfx('bok'); puffs(e.x, e.y, 18, ['#b8382f', '#e8a93a', '#fff'], 200, 7); say(`복주머니를 찾았어요! (${stats.bok}/${stats.boks})`); H.hud(); } break;
      case 'cp': if (!e.s && Math.abs(e.x - P.x) < 40 && Math.abs(e.y - P.y) < 150) { for (const q of L.ents) if (q.t === 'cp') q.on = 0; e.s = e.on = 1; cp = { x: e.x, y: e.y }; if (P.hp < 4) P.hp++; sfx('cp'); if (L.ch === 1 && !L.toldCp) { L.toldCp = 1; say('솟대에 닿았어요. 다치거나 빠지면 여기서 다시 시작해요.'); } H.hud(); } break;
      case 'npc': if (!e.s && P.gnd && near(e, 62)) { e.s = 1; P.vx = 0; H.talk(e); } break;
      case 'jang': if (!e.s && !e.busy && P.gnd && near(e, 105)) { e.busy = 1; P.vx = 0; H.jang(e); } break;
      case 'boulder': { e.vy = (e.vy || 0) + GR * dt; const b = { x: e.x, y: e.y, w: 86, h: 86, vy: e.vy }, r = move(b, (e.push || 0) * 150 * dt, e.vy * dt, solids(e)); if (e.push && Math.abs(b.x - e.x) > .3) { e.rot = (e.rot || 0) + e.push * dt * 3; if (Math.random() < .2) puffs(e.x, e.y, 1, '#c9b48a', 50, 5); } const pl = e.push && L.ents.find(q => q.t === 'plate' && !q.latch && Math.abs(q.y - b.y) < 14 && (q.x - e.x) * (q.x - b.x) <= 0); if (pl) { b.x = pl.x; e.lock = 1; shake = .4; say('바위가 발판에 딱 들어갔어요!'); } e.x = b.x; e.y = b.y; if (r.gnd) e.vy = 0; e.push = 0; if (e.y > L.maxY + 130 || L.ents.some(m => m.t === 'mud' && e.x > m.x && e.x < m.x + m.w && e.y > m.y + 90)) { e.x = e.x0; e.y = e.y0; e.vy = 0; e.lock = 0; say('바위가 빠져서 제자리로 돌아왔어요.'); } } break;
      case 'plate': { const on = (has('mouth') && P.gnd && Math.abs(P.x - e.x) < 58 && Math.abs(P.y - e.y) < 12) || L.ents.some(b => b.t === 'boulder' && Math.abs(b.x - e.x) < 62 && Math.abs(b.y - e.y) < 14); if (on && !e.s) { e.s = 1; sfx('thud'); shake = .4; } if (!on && !e.latch) e.s = 0; if (!on && !e.s && !e.told && P.gnd && Math.abs(P.x - e.x) < 30 && Math.abs(P.y - e.y) < 12) { e.told = 1; say('너무 가벼워서 발판이 눌리지 않아요.'); } for (const g of L.ents) if (g.t === 'gate' && g.id === e.id) { if (!!g.s !== !!e.s) sfx('gate'); g.s = e.s; } } break;
      case 'gate': e.a += ((e.s ? 1 : 0) - e.a) * Math.min(1, dt * 4); break;
      case 'rice': if (e.s) e.a = Math.min(1, e.a + dt * .9); break;
      case 'basin': if (e.s && e.a < 1) { const y0 = raftY(e); e.a = Math.min(1, e.a + dt * .45); if (P.raft === e) P.y += raftY(e) - y0; } break;
      case 'shadow': if (has('light') && Math.abs(e.x + e.w / 2 - P.x) < 190 && Math.abs(e.y + e.h / 2 - P.y) < 420) { e.a += dt * 1.6; if (e.a > 1) { e.dead = 1; puffs(e.x + e.w / 2, e.y + e.h * .6, 26, ['#ffe584', '#fff', '#5a4d78'], 240, 9); sfx('pop'); } } else if (!e.told && Math.abs(e.x - P.x) < 70 && Math.abs(e.y + e.h - P.y) < 40) { e.told = 1; say('그림자가 길을 막았어요. 빛이 있으면 사라질 거예요.'); } break;
      case 'tree': if (e.s === 1) { e.fv += 1500 * dt; e.fy += e.fv * dt; if (e.fy >= 0) { e.fy = 0; e.s = 2; e.key = 1; sfx('thud'); shake = .3; puffs(e.x + 60, e.y, 12, '#c9b48a'); say('원숭이가 열쇠를 떨어뜨렸어요!'); } } if (e.key === 1 && Math.abs(e.x + 60 - P.x) < 70 && Math.abs(e.y - P.y) < 90) { e.key = 2; sfx('bok'); openGate(e.id); say('열쇠로 문을 열었어요.'); } break;
      case 'goblin': if (e.s) { e.x += 520 * dt; if (e.x > e.x0 + 1400) e.dead = 1; } else if (!e.told && Math.abs(e.x - P.x) < 160 && Math.abs(e.y - P.y) < 60) { e.told = 1; say('도깨비: “여기는 못 지나간다! 우리는 호랑이 말고는 무서운 게 없지.”'); } break;
      case 'rain': if (P.x > e.x - 500 && P.x < e.x + e.w + 500) { e.a -= dt; if (e.a <= 0) { e.a = .17; drops.push({ x: e.x + Math.random() * e.w, y: e.y - 620, vy: 120, it: e.it, r: e.it === 'jar' ? 19 : 16, gy: e.y }); } if (!e.told && P.x > e.x - 60) { e.told = 1; if (!has('gourd')) say(e.it === 'jar' ? '위에서 그릇이 떨어져요! 머리를 지켜요.' : e.it === 'nut' ? '밤송이가 쏟아져요! 머리에 쓸 것이 있으면….' : '눈덩이가 쏟아져요! 머리를 지켜요.'); } } break;
      case 'spit': { e.stun = Math.max(0, (e.stun || 0) - dt); const dx = P.x - e.x; e.a = Math.max(0, e.a - dt); if (!e.stun && Math.abs(dx) < 560 && Math.abs(P.y - e.y) < 230 && !P.fly) { e.w = (e.w ?? 1) - dt; if (e.w <= 0) { e.w = 2.3; e.a = .35; const T = .95; drops.push({ x: e.x, y: e.y - 78, vx: Math.max(-430, Math.min(430, dx / T)), vy: -430 * T - 20, it: 'spit', r: 15, gy: e.y, fly: 1 }); sfx('spit'); } }
        if (Math.abs(dx) < 42 && P.y > e.y - 84 && P.y - P.h < e.y) { if (P.fly || e.stun > .5) killPuff(e); else if (P.vy > 60 && P.y < e.y - 40) { killPuff(e); P.vy = I.j ? -640 : -440; P.bounce = 1; } else if (!has('kimchi') && !(has('mouth') && P.gnd)) hurt(null, dx < 0 ? 1 : -1); } } break;
      case 'puff': { if (e.small && t - e.born < .5) { const u = (t - e.born) / .5; e.x = e.from + (e.x0 - e.from) * u; e.y = e.y0 - Math.sin(u * Math.PI) * 60; e.w0 = null; break; } e.stun = Math.max(0, (e.stun || 0) - dt); if (!e.stun) { const w = t * (e.fly ? 1 : .9) + e.i; if (e.small && e.w0 == null) e.w0 = w; e.x = e.x0 + Math.sin(e.small ? w - e.w0 : w) * e.r; e.dir = Math.cos(w) > 0 ? 1 : -1; e.y = e.y0 + (e.fly ? Math.sin(w * 1.7) * e.fly : Math.sin(t * 3 + e.i) * 5); if (has('light') && near({ x: e.x, y: e.y + 40 }, 200)) e.stun = .4; } else e.y += (e.y0 + 10 - e.y) * dt * 3;
        const rr = e.big ? 36 : e.small ? 18 : 26, dx = Math.abs(e.x - P.x), top = e.y - rr, bot = e.y + rr; if (dx < rr - 2 + 18 && P.y > top && P.y - P.h < bot) { if (P.fly || tigerRun && Math.abs(tigerRun.x - e.x) < 200) killPuff(e); else if (P.vy > 60 && P.y < e.y + 16) { killPuff(e); P.vy = I.j ? -640 : -440; P.bounce = 1; P.y = top; } else if (e.stun > .5) killPuff(e); else if (!has('kimchi') && !(has('mouth') && P.gnd)) hurt(null, e.x > P.x ? 1 : -1); } } break;
      case 'boss': if (!boss && P.x > e.x0b() + 130 && Math.abs(P.y - e.y) < 200) { e.x0_ = e.x0b(); bossStart(e); } break;
      case 'goal': if (Math.abs(e.x - P.x) < 50 && Math.abs(e.y - P.y) < 150 && (!L.ents.some(b => b.t === 'boss') || (boss && !boss.on))) finish(); break;
    } }
    /* 떨어지는 것 */
    for (const d of drops) { if (d.warn > 0) { d.warn -= dt; continue; } if (d.it === 'roll') { d.x += d.vx * dt; d.life -= dt; if (d.life < 0 || (boss && (d.x < boss.x0 || d.x > boss.x1))) d.dead = 1; if (Math.abs(d.x - P.x) < 38 && P.y > d.gy - 42) { hurt(null, d.vx > 0 ? -1 : 1); } continue; }
      if (d.off || d.fly) { d.x += d.vx * dt; } d.vy += (d.it === 'snow' ? 500 : 900) * dt; d.y += d.vy * dt; if (!d.off && Math.abs(d.x - P.x) < (has('gourd') ? 44 : 30) && d.y > P.y - P.h - 24 && d.y < P.y) { if (has('gourd')) { d.off = 1; d.vy = -330; d.vx = (d.x > P.x ? 1 : -1) * 150; sfx('tok'); } else { hurt(null, d.x > P.x ? 1 : -1); d.dead = 1; puffs(d.x, d.y, 6, COL[d.it] || '#4a3f63'); } }
      if (d.y > d.gy && !(d.off && d.vy < 0)) { d.dead = 1; puffs(d.x, d.gy - 4, 4, COL[d.it] || '#4a3f63', 90, 4); } }
    drops = drops.filter(d => !d.dead);
    if (tigerRun) { const T = tigerRun; T.x += 780 * dt; for (const e of L.ents.slice()) { if (e.dead || Math.abs(e.x - T.x) > 190) continue; if (e.t === 'goblin' && !e.s && Math.abs(e.y - T.y) < 200) { e.s = 1; sfx('scream'); say('도깨비: “으악, 진짜 왔다!”'); } if ((e.t === 'puff' || e.t === 'spit') && Math.abs(e.y - T.y) < 160) killPuff(e); } if (T.x > T.end) tigerRun = null; }
    if (chaser && !S.done) { const c = chaser; if (c.wait > 0) c.wait -= dt; else { c.x += (c.x < P.x - 820 ? 330 : 128) * dt; } if (P.x < c.x + 70) { P.inv = 0; hurt('헛소문 구름에 붙잡혔어요!', -1); if (P.hp < 4) respawn(); } }
    if (boss && boss.on) bossUp(dt);
    for (const p of parts) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (!p.ln) p.vy += 420 * dt; p.rot += dt * 5; } parts = parts.filter(p => p.l > 0);
    for (const f of fx) f.t += dt; fx = fx.filter(f => f.t < f.T);
    /* 카메라 */
    let tx = P.x - VW * .42 + P.dir * 60, ty = P.y - 470; if (boss && boss.on) tx = (boss.x0 + boss.x1) / 2 - VW / 2, ty = boss.e.y - 540; tx = Math.max(0, Math.min(L.w - VW, tx)); ty = Math.max(L.minY, Math.min(L.maxY - VH + 40, ty)); cam.x += (tx - cam.x) * Math.min(1, dt * (P.fly ? 7 : 4.5)); cam.y += (ty - cam.y) * Math.min(1, dt * 4); if (Math.abs(P.x - cam.x - 640) > 640) cam.x = tx; if (Math.abs(P.y - cam.y - 400) > 460) cam.y = ty;
  }

  /* ── 그리기 ── */
  function ent(g, e) {
    const x = e.x, y = e.y; switch (e.t) {
      case 'coin': A.coin(g, x, y, t); break;
      case 'bok': A.pouch(g, x, y, t); break;
      case 'sign': { const lay = tx => { g.font = '21px MTitle'; return g.measureText(tx).width; }, w = Math.max(lay(e.l1), lay(e.l2)) + 34; A.sheet(g, A.rr(x - 5, y - 70, 10, 74, 2), '#7a5336'); A.sheet(g, A.poly([[x - w / 2 - 4, y - 130], [x + w / 2 + 2, y - 134], [x + w / 2 + 5, y - 64], [x - w / 2, y - 60]]), '#b07a45', { sy: 6, a: .32 }); A.line(g, 'rgba(70,40,15,.35)', 2, h => { for (const q of [-117, -97, -76]) { h.moveTo(x - w / 2 + 6, y + q); h.quadraticCurveTo(x, y + q + 5, x + w / 2 - 6, y + q - 2); } }); for (const q of [-1, 1]) A.sheet(g, A.ell(x + q * (w / 2 - 9), y - 97, 3.5), '#4a3a28', { a: 0 }); g.fillStyle = '#fff6e0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e.l1, x, y - 110); g.fillText(e.l2, x, y - 84); } break;
      case 'cp': { A.sheet(g, A.rr(x - 4, y - 150, 8, 154, 3), '#6d4526'); g.save(); g.translate(x, y - 152 - (e.on ? Math.abs(Math.sin(t * 4)) * 5 : 0)); const c = e.on ? C.gold : '#a9a294'; A.sheet(g, A.blob([[-26, -4], [-6, -8], [6, -26], [20, -26], [18, -10], [12, 6], [-14, 8]]), c); A.sheet(g, A.poly([[19, -24], [34, -20], [19, -15]]), C.red, { a: .1 }); g.fillStyle = C.ink; g.beginPath(); g.arc(13, -20, 2.2, 0, 7); g.fill(); g.restore(); if (e.on) A.sheet(g, A.poly([[x + 4, y - 132], [x + 44, y - 124 + Math.sin(t * 5) * 4], [x + 4, y - 106]]), C.red); } break;
      case 'npc': { const l = LEARN[e.learn], o = A.CAST[l.npc]; A.person(g, x, y, o, { t: t + e.i, dir: P.x < x ? -1 : 1, blink: (t + e.i) % 3.4 < .12 ? 1 : 0, mood: e.s ? 'happy' : 'calm', fx: e.fx }); if (!e.s) { const q = Math.sin(t * 4) * 5; A.sheet(g, h => { A.ell(x, y - 150 + q, 21, 19)(h); h.moveTo(x - 6, y - 134 + q); h.lineTo(x, y - 120 + q); h.lineTo(x + 8, y - 134 + q); }, '#fff'); g.fillStyle = C.red; g.font = '28px MTitle'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', x, y - 149 + q); } } break;
      case 'mud': g.save(); g.beginPath(); g.rect(x, y - 24, e.w, 400); g.clip(); { const c = L.th === 'snow' ? '#8fa6cf' : L.th === 'rice' ? '#8a7440' : '#6f5a42'; const top = (dy, a, f) => h => { h.moveTo(x - 10, y + 400); for (let X = x - 10; X <= x + e.w + 20; X += 14) h.lineTo(X, y + dy + Math.sin(X * f + t * .7) * a + Math.sin(X * f * 2.3 - t * .4) * a * .5); h.lineTo(x + e.w + 20, y + 400); h.closePath(); };
        A.sheet(g, top(-8, 4, .021), A.lt(c, .16), { a: 0 }); A.sheet(g, top(8, 5, .017), c, { a: .16, sy: -3 }); A.sheet(g, top(40, 8, .013), A.dk(c, .14), { a: .16, sy: -4, ec: 'rgba(255,255,255,.16)' }); A.sheet(g, top(92, 9, .01), A.dk(c, .27), { a: .16, sy: -4, ec: 'rgba(255,255,255,.1)' });
        for (let i = 0; i < e.w / 95; i++) { const u = (t * .28 + i * .37) % 1, X = x + 40 + (i * 97 + (e.w - 80) * .31) % (e.w - 80), r = 5 + (i % 3) * 3; if (u < .82) { const Y = y + 34 - u * 44; A.sheet(g, A.ell(X, Y, r * (.5 + u * .7)), A.lt(c, .24), { a: .12, edge: 1 }); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(X - r * .3, Y - r * .3, r * .22, 0, 7); g.fill(); } else A.line(g, 'rgba(255,255,255,.45)', 2, h => h.ellipse(X, y - 3, r + (u - .82) * 70, 3.4, 0, Math.PI, Math.PI * 2)); }
        for (let i = 0; i < 2; i++) { const X = x + 26 + i * (e.w - 60); for (let q = 0; q < 4; q++) A.line(g, q % 2 ? '#7f9a4a' : '#5f7f3a', 4, h => { h.moveTo(X + q * 6, y + 14); h.quadraticCurveTo(X + q * 6 + Math.sin(t + q) * 3, y - 14, X + q * 9 - 8, y - 22 - q % 2 * 1.5); }); } } g.restore(); break;
      case 'boulder': g.save(); g.translate(x, y - 44); g.rotate(e.rot || 0); A.boulder(g, 0, 0, 84); g.restore(); break;
      case 'weak': { const w = e.w, s = e.a > 0 ? Math.sin(t * 60) * 3 : 0; A.sheet(g, A.rr(x + s, y, w, 38, 3), '#9a948a', { sy: 5 }); A.line(g, '#4a4640', 3, h => { h.moveTo(x + w * .2 + s, y); h.lineTo(x + w * .32 + s, y + 18); h.lineTo(x + w * .26 + s, y + 38); h.moveTo(x + w * .6 + s, y); h.lineTo(x + w * .52 + s, y + 14); h.lineTo(x + w * .7 + s, y + 38); h.moveTo(x + w * .32 + s, y + 18); h.lineTo(x + w * .52 + s, y + 14); }); } break;
      case 'plate': { const d = e.s ? 9 : 0; A.sheet(g, A.rr(x - 56, y - 14 + d, 112, 16, 5), e.s ? '#d8a03c' : '#a9adb0'); A.line(g, C.ink, 2.4, h => { for (const q of [-16, 0, 16]) { h.moveTo(x + q - 6, y - 10 + d); h.lineTo(x + q, y - 5 + d); h.lineTo(x + q + 6, y - 10 + d); } }); } break;
      case 'gate': { const h = e.h || 420, vis = Math.min(h, 300), up = e.a * vis; g.save(); g.beginPath(); g.rect(x - 60, y - vis - 40, 120, vis + 46); g.clip(); for (let i = -1; i < 2; i++) A.sheet(g, A.rr(x + i * 14 - 6, y - vis - up, 11, vis, 3), '#8a4a34'); for (let k = 30; k < vis; k += 66) A.sheet(g, A.rr(x - 24, y - k - up, 48, 11, 3), '#6d3626'); g.restore(); A.sheet(g, A.rr(x - 34, y - vis - 22, 68, 24, 5), '#46525e'); if (e.id === 'k' && !e.s) { A.sheet(g, A.rr(x - 17, y - 92, 34, 28, 5), C.gold); g.fillStyle = C.ink; g.beginPath(); g.arc(x, y - 80, 4.5, 0, 7); g.fill(); } } break;
      case 'up': for (let i = 0; i < 9; i++) { const u = ((t * .55 + i / 9) % 1), Y = y - u * e.h, X = x + e.w / 2 + Math.sin(u * 9 + i * 2) * e.w * .3; g.globalAlpha = Math.sin(u * Math.PI) * .75; A.line(g, '#fff', 4, h => { h.moveTo(X, Y); h.bezierCurveTo(X - 22, Y - 26, X + 24, Y - 48, X, Y - 74); h.arc(X + 9, Y - 74, 9, Math.PI, Math.PI * 2.4); }); } g.globalAlpha = 1; break;
      case 'fire': A.fire(g, x, y, e.h, t); break;
      case 'basin': { const T = Scene.TH[L.th], wy = raftY(e) + 10; if (e.a > 0) { g.save(); g.beginPath(); g.rect(x, wy, e.w, L.maxY - wy); g.clip(); g.fillStyle = '#4d93ae'; g.fillRect(x, wy, e.w, 600); A.waves(g, x - 20 + Math.sin(t) * 10, x + e.w + 20, wy - 4, 70, '#62a9c0', 22); g.restore(); } const Y = raftY(e); for (let i = 0; i < 5; i++) A.sheet(g, A.ell(x + 40 + i * (e.w - 80) / 4, Y + 10, 24, 11), i % 2 ? '#a87446' : '#96643a'); A.sheet(g, A.rr(x + 18, Y, e.w - 36, 7, 3), '#c08a55', { a: .15 }); } break;
      case 'guard': A.person(g, x, y, A.CAST.guard, { t, mood: e.s ? 'happy' : 'sleep', dir: -1, tilt: e.s ? 0 : .28 + Math.sin(t * 1.6) * .06, wave: e.s }); if (!e.s) { g.fillStyle = '#fff'; g.textAlign = 'center'; for (let i = 0; i < 3; i++) { const u = (t * .5 + i / 3) % 1; g.globalAlpha = 1 - u; g.font = `${20 + u * 22}px MTitle`; g.fillText('쿨', x - 30 - u * 46, y - 110 - u * 70); } g.globalAlpha = 1; } break;
      case 'frog': A.frog(g, x, y, 1.35, { t, dir: -1 }); break;
      case 'goblin': for (const q of [[-52, '#4b7fa0'], [52, '#a0564b'], [0, '#5f8f55']]) A.goblin(g, x + q[0], y, 1.05, { t: t + q[0], c: q[1], scare: e.s }); break;
      case 'jang': A.jangseung(g, x - 46, y, C.red, '천하대장군', { t, talk: e.talk ? Math.abs(Math.sin(t * 12)) : 0 }); A.jangseung(g, x + 46, y, C.blue, '지하여장군', { t }); if (!e.s) { A.line(g, '#d9c48a', 7, h => { h.moveTo(x - 46, y - 60); h.quadraticCurveTo(x, y - 40, x + 46, y - 60); }); for (const q of [-20, 4, 26]) A.sheet(g, A.poly([[x + q - 5, y - 50], [x + q + 5, y - 50], [x + q + 3, y - 24], [x + q - 4, y - 26]]), '#fff'); } break;
      case 'shadow': { g.globalAlpha = 1 - e.a * .85; const p = []; for (let i = 0; i <= 8; i++) p.push([x - 8 + Math.sin(t * 2 + i) * 9, y + e.h * i / 8]); for (let i = 8; i >= 0; i--) p.push([x + e.w + 8 + Math.cos(t * 2.3 + i) * 9, y + e.h * i / 8]); A.sheet(g, A.poly(p), '#171a33', { ec: '#6a5c9a', edge: 2 }); for (let i = 0; i < 4; i++) { const Y = y + e.h * (i + .5) / 4; g.fillStyle = '#c8b6ff'; for (const q of [-9, 9]) { g.beginPath(); g.ellipse(x + e.w / 2 + q, Y, 4, 6, 0, 0, 7); g.fill(); } } g.globalAlpha = 1; } break;
      case 'glow': { const k = P.f.light; g.globalAlpha = .1 + .9 * k; A.sheet(g, A.rr(x, y, e.w, 16, 8), A.mix('#4a5088', '#ffe584', k)); if (k > .3) { const q = g.createRadialGradient(x + e.w / 2, y + 8, 4, x + e.w / 2, y + 8, e.w); q.addColorStop(0, `rgba(255,229,132,${.4 * k})`); q.addColorStop(1, 'rgba(255,229,132,0)'); g.fillStyle = q; g.fillRect(x - e.w, y - e.w, e.w * 3, e.w * 2); } g.globalAlpha = 1; } break;
      case 'thin': { const T = Scene.TH[L.th]; A.sheet(g, A.rr(x, y, e.w, e.h, 4), '#5d6296', { sy: 6 }); A.line(g, '#2c3058', 3, h => { for (let i = 30; i < e.w - 20; i += 74) { h.moveTo(x + i, y); h.lineTo(x + i + 14, y + 20); h.lineTo(x + i + 2, y + e.h); } }); g.strokeStyle = 'rgba(255,240,170,.8)'; g.lineWidth = 2; g.beginPath(); for (let i = 50; i < e.w - 20; i += 148) { g.moveTo(x + i, y + e.h); g.lineTo(x + i + 8, y + e.h - 20); } g.stroke(); if (e.hx) { A.sheet(g, A.ell(e.hx, y + e.h / 2, 46, e.h * .62), '#fff0b0', { a: 0 }); if (P.rise) { const q = g.createLinearGradient(0, y, 0, y + 420); q.addColorStop(0, 'rgba(255,240,170,.85)'); q.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(e.hx - 40, y); g.lineTo(e.hx + 40, y); g.lineTo(e.hx + 76, y + 420); g.lineTo(e.hx - 76, y + 420); g.fill(); } } } break;
      case 'lamp': { A.line(g, '#c9b48a', 2, h => { h.moveTo(x, y - 60); h.lineTo(x, y - 24); }); A.sheet(g, A.rr(x - 18, y - 24, 36, 22, 8), C.red); A.sheet(g, A.rr(x - 18, y - 4, 36, 22, 8), C.blue); g.fillStyle = 'rgba(255,220,120,.35)'; g.beginPath(); g.arc(x, y, 50, 0, 7); g.fill(); } break;
      case 'tree': { A.pine(g, x, y + 4, 1.7, A.rnd(5)); const mx = e.s ? x + 60 : x + 74, my = e.s ? y + e.fy : y - 250; A.monkey(g, mx, my + (e.s ? 0 : Math.sin(t * 2) * 3), 1.05, { t, fall: e.s, rot: e.s === 1 ? t * 9 : 0 }); if (e.key !== 2) { const kx = e.key ? x + 100 : mx + 28, ky = e.key ? y - 24 : my - 16; A.sheet(g, h => { A.ell(kx, ky - 8, 9)(h); }, C.gold); A.sheet(g, A.rr(kx - 3, ky, 6, 22, 1), C.gold); A.sheet(g, A.rr(kx, ky + 11, 10, 5, 1), C.gold); } } break;
      case 'rice': { const u = 1 - Math.pow(1 - e.a, 2); if (u < .02) for (let i = 0; i < 3; i++) Pic.stalk(g, x - 34 + i * 30, y + 4, 290 + i * 22, 0, t); else for (let i = 0; i < 3; i++) { const W2 = e.x2 - x, ang = (1 - u) * 1.35, off = i * 5; g.save(); g.translate(x - 8, y + 6 + off); g.rotate(-ang); const f = k => -Math.sin(k * Math.PI) * 34; A.line(g, ['#7f8c34', '#98a544', '#b3b950'][i], 13 - i * 2, h => { h.moveTo(-30, 26); for (let q = 0; q <= 12; q++) h.lineTo(W2 * q / 12 + 8, f(q / 12)); }); for (let q = 0; q < 26; q++) { const v = .12 + q / 30; A.sheet(g, A.ell(W2 * v, f(v) + (q % 2 ? 9 : 2) + 2, 12, 7, .4), q % 3 ? '#e2b03c' : '#f0cc66', { a: .15 }); } g.restore(); } } break;
      case 'puff': A.puff(g, x, y, e.big ? 36 : e.small ? 18 : 26, { t: t + e.i, dir: e.dir || 1, stun: e.stun > .1, c: e.big ? '#7a3f63' : e.small ? '#9a5a80' : 0 }); break;
      case 'spit': A.spitter(g, x, y, { t: t + e.i, dir: P.x > x ? 1 : -1, stun: e.stun > .1, open: e.a > 0 ? 1 : (e.w ?? 1) < .4 ? .5 : .12 }); break;
      case 'goal': { for (const q of [-58, 58]) A.sheet(g, A.rr(x + q - 8, y - 250, 16, 254, 4), '#b8382f', { sy: 5 }); A.sheet(g, A.rr(x - 84, y - 236, 168, 13, 5), '#c94a3c'); A.sheet(g, A.rr(x - 74, y - 196, 148, 11, 5), '#c94a3c'); for (let i = -5; i < 6; i++) A.sheet(g, A.poly([[x + i * 12 - 4, y - 196], [x + i * 12, y - 272], [x + i * 12 + 4, y - 196]]), '#a83028', { a: .15 }); A.sheet(g, A.ell(x, y - 224, 21), C.gold); g.fillStyle = C.ink; g.font = '24px MTitle'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('문', x, y - 222); } break;
    }
  }
  function drawBoss(g) { const b = boss, k = b.st === 'die' ? Math.max(.05, b.c / 1.6) : 1; g.save(); g.translate(b.x, b.st === 'hit' && b.ok ? Math.sin(t * 50) * 4 : 0);
    if (L.ch === 6) { A.horse(g, 0, b.e.y, 1.12 * k + .0, { t, dir: b.dir, run: b.run, stun: b.st === 'down', talk: b.st === 'ask' ? Math.abs(Math.sin(t * 11)) : 0, pretty: b.st === 'die' }); if (b.st === 'atk' && !b.run) { g.fillStyle = '#c8433b'; g.font = '56px MTitle'; g.textAlign = 'center'; g.fillText('!', 0, b.e.y - 230); } }
    else { const dz = b.st === 'down' || b.st === 'hit' && b.ok, face = P.x > b.x ? 1 : -1; g.translate(0, b.y); if (b.st === 'down') g.scale(1.16, .8);
      if (L.ch === 4) { // 여러 사람의 헛소문이 한 덩어리로 뭉침
        const M = [[-92, 18, 40, '#4a3f63'], [88, 26, 44, '#8a4a5e'], [-58, -62, 36, '#8a4a5e'], [60, -58, 40, '#54407a'], [4, 66, 42, '#54407a']]; for (const [i, m] of M.entries()) A.puff(g, (m[0] + Math.sin(t * 2.4 + i * 2) * 7) * k, (m[1] + Math.cos(t * 2 + i) * 6) * k, m[2] * k, { t: t + i * 1.7, dir: m[0] < 0 ? -1 : 1, stun: dz, c: m[3] });
        A.puff(g, 0, 0, 72 * k, { t, dir: face, stun: dz, c: '#6b3f5c' }); if (k > .5) { g.save(); g.rotate(-.12 + Math.sin(t * 2) * .05); A.sheet(g, A.ell(0, -62, 78, 13), '#23262b'); A.sheet(g, A.poly([[-32, -64], [-26, -116], [26, -116], [32, -64]]), '#363a43'); A.line(g, '#b8382f', 5, h => { h.moveTo(-31, -72); h.lineTo(31, -72); }); g.restore(); } }
      else A.puff(g, 0, 0, 88 * k, { t, dir: face, stun: dz, c: '#4a3f63' });
      if (b.st === 'down') { for (let i = 0; i < 4; i++) { const a = t * 3 + i * 1.57; A.sheet(g, A.poly([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(q => { const r = q % 2 ? 5 : 11, v = q * .628 - 1.57; return [Math.cos(a) * 84 + Math.cos(v) * r, -118 + Math.sin(a) * 15 + Math.sin(v) * r]; })), C.gold, { a: .15 }); } } } g.restore();
    if (b.st === 'down' && b.dn > .4) { const y = b.e.y - (L.ch === 6 ? 250 : 236) + Math.sin(t * 9) * 9; A.sheet(g, A.poly([[b.x - 26, y], [b.x + 26, y], [b.x, y + 34]]), '#c8433b', { ec: '#fff', edge: 3 }); g.fillStyle = 'rgba(16,22,34,.3)'; g.fillRect(b.x - 60, y - 24, 120, 9); g.fillStyle = C.gold; g.fillRect(b.x - 60, y - 24, 120 * Math.max(0, b.c / 6.5), 9); }
    if (b.shot && b.st !== 'atk') { const u = Math.min(1, (b.shot.t += 1 / 60) * 2.4), sx = P.x, sy = P.y - 70, ty = L.ch === 6 ? b.e.y - 110 : b.y, X = sx + (b.x - sx) * u, Y = sy + (ty - sy) * u - Math.sin(u * Math.PI) * 120; if (u < 1) { A.sheet(g, A.ell(X, Y, 42), '#fff'); g.save(); g.beginPath(); g.arc(X, Y, 38, 0, 7); g.clip(); Pic.draw(g, b.shot.id, X - 52, Y - 38, 104, t); g.restore(); } else if (!b.shot.d) { b.shot.d = 1; puffs(b.x, ty, 40, ['#f1c04b', '#fff', '#7db04e', '#b8382f'], 380, 11); shake = .8; sfx('pop'); } } }
  function draw(g) {
    g.setTransform(K, 0, 0, K, 0, 0); const sx = shake > 0 && !S.calm ? Math.sin(t * 70) * shake * 9 : 0, cx = cam.x + sx, cy = cam.y + (shake > 0 && !S.calm ? Math.cos(t * 83) * shake * 6 : 0); Scene.bg(g, cx, cy, L); g.save(); g.translate(-cx, -cy);
    const vis = e => e.x + (e.w || 0) > cx - 520 && e.x < cx + VW + 320 && !(e.t === 'coin' && (e.x < cx - 20 || e.x > cx + VW + 20));
    for (const e of L.ents) if (!e.dead && vis(e) && 'up lamp tree goal'.includes(e.t)) ent(g, e);
    for (const e of L.ents) if (!e.dead && vis(e) && 'mud basin'.includes(e.t) ) ent(g, e);
    Scene.terrain(g, cx, cy);
    if (mtn) { const T = Scene.TH[L.th]; g.save(); g.beginPath(); g.rect(mtn.x - 260, mtn.y - 400, 520, 404); g.clip(); for (let i = 0; i < 5; i++) { const c = mtn.c[[0, 4, 1, 3, 2][i]], h = c.h * mtn.a; A.sheet(g, A.blob([[c.x - 7, mtn.y + 14], [c.x - 4, mtn.y - h + 6], [c.x + 10, mtn.y - h - 2], [c.x + 60, mtn.y - h - 2], [c.x + 74, mtn.y - h + 6], [c.x + 77, mtn.y + 14]]), A.mix('#9a855c', '#6d7f52', i / 5)); A.sheet(g, A.rr(c.x - 2, mtn.y - h - 3, 74, 13, 6), '#8cbd62', { a: .15 }); } g.restore(); }
    for (const e of L.ents) if (vis(e) && (e.tad || !e.dead) && !'up lamp tree goal mud basin'.includes(e.t)) e.tad ? A.tadpole(g, e.x + Math.sin(t * 2) * 30, e.y, { t }) : ent(g, e);
    for (const e of L.ents) if (!e.dead && vis(e) && e.t === 'basin') ent(g, e);
    for (const d of drops) { if (d.warn > 0) { g.fillStyle = `rgba(200,50,40,${.25 + .25 * Math.sin(t * 30)})`; g.beginPath(); g.ellipse(d.x, d.gy, 34, 8, 0, 0, 7); g.fill(); if (d.it !== 'roll') continue; }
      if (d.it === 'nut') { g.save(); g.translate(d.x, d.y); g.rotate(t * 5 + d.x); A.line(g, '#b98a3c', 2.5, h => { for (let i = 0; i < 14; i++) { const a = i * .449; h.moveTo(Math.cos(a) * 9, Math.sin(a) * 9); h.lineTo(Math.cos(a) * 20, Math.sin(a) * 20); } }); A.sheet(g, A.ell(0, 0, 13), '#8a4a2a'); A.sheet(g, A.ell(-2, -4, 6, 4), '#b06a3c', { a: 0, edge: 0 }); g.restore(); }
      else if (d.it === 'jar') { g.save(); g.translate(d.x, d.y); g.rotate(Math.sin(t * 6 + d.x) * .5); A.sheet(g, A.blob([[-10, -18], [10, -18], [21, 0], [12, 19], [-12, 19], [-21, 0]]), '#7a4f3a'); A.sheet(g, A.rr(-12, -22, 24, 7, 3), '#9a6a4c'); g.restore(); }
      else if (d.it === 'spit') { A.sheet(g, h => { A.ell(d.x, d.y, 17, 14)(h); }, '#fff'); g.fillStyle = '#c8433b'; g.font = '20px MTitle'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('쯧', d.x, d.y + 1); }
      else if (d.it === 'snow') A.sheet(g, A.ell(d.x, d.y, 17), '#f8fbff'); else if (d.wave) { for (let i = 0; i < 3; i++) A.sheet(g, A.ell(d.x - Math.sign(d.vx) * i * 18, d.gy - 14 + i * 4, 18 - i * 4, 20 - i * 5), ['#e9d8ae', '#d6bd86', '#bf9f63'][i]); } else A.puff(g, d.x, d.y, d.r, { t: t + d.x, dir: d.vx < 0 ? -1 : 1 }); }
    if (boss && boss.on) { if (L.ch === 4 && boss.st === 'atk' && boss.ph !== 'sit') { g.fillStyle = `rgba(150,30,30,${boss.ph === 'aim' ? .22 : .42})`; g.beginPath(); g.ellipse(boss.x, boss.e.y, 96, 13, 0, 0, 7); g.fill(); } drawBoss(g); }
    /* 마디 */
    if (P.inv <= 0 || Math.floor(t * 14) % 2 || S.done) { const o = { t, dir: P.dir, walk: P.walk, moving: P.moving, air: !P.gnd && !P.fly, vy: P.vy, squash: P.sq * .8, slap: P.slap > 0, blink: t % 3.1 < .12 ? 1 : 0, mood: P.inv > 1 ? 'dizzy' : P.fly || S.done ? 'laugh' : boss && boss.st === 'atk' ? 'angry' : 'calm', fx: { ...P.f }, wave: S.done, tilt: P.f.ear * (P.vx * .0002) };
      const m = L.ents.find(e => e.t === 'mud' && P.x > e.x && P.x < e.x + e.w && P.y > e.y - 8); if (m && !has('feet')) { g.save(); g.beginPath(); g.rect(P.x - 120, P.y - 260, 240, 260 - Math.max(0, P.y - m.y) - 6); g.clip(); }
      if (P.fly) { A.person(g, P.x, P.y + 4, A.CAST.madi, { ...o, air: 0, moving: 0 }); A.plane(g, P.x, P.y + 14, 1.05, t, P.fly.d); } else A.person(g, P.x, P.y, A.CAST.madi, o); if (m && !has('feet')) g.restore(); }
    if (tigerRun) A.tiger(g, tigerRun.x, tigerRun.y + 4, 1.45, { t, run: 1, roar: 1 });
    for (const f of fx) { const u = f.t / f.T; if (f.k === 'water') { A.bucket(g, f.x + f.d * 26, f.y - 26, f.d * (1.1 + u)); g.globalAlpha = 1 - u; A.sheet(g, A.blob([[f.x + f.d * 40, f.y - 10], [f.x + f.d * 80, f.y - 14], [f.x + f.d * 130, f.y + 30 + u * 40], [f.x + f.d * 120, f.y + 78], [f.x + f.d * 80, f.y + 60]]), '#7cc4dc'); g.globalAlpha = 1; } if (f.k === 'cart') { g.globalAlpha = u > .8 ? (1 - u) * 5 : 1; A.cart(g, f.x + f.d * (60 + u * 90), f.y, .95, t); g.globalAlpha = (1 - u) * .7; for (let i = 0; i < 3; i++) { g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(f.x + f.d * 90, f.y - 40, ((u + i / 3) % 1) * 420, 0, 7); g.stroke(); } g.globalAlpha = 1; } }
    for (const p of parts) { g.globalAlpha = Math.min(1, p.l * 2.2); g.fillStyle = p.c; if (p.ln) g.fillRect(p.x, p.y, 60, 2.5); else { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.beginPath(); g.moveTo(-p.r, -p.r * .6); g.lineTo(p.r * .8, -p.r); g.lineTo(p.r, p.r * .7); g.lineTo(-p.r * .7, p.r); g.fill(); g.restore(); } } g.globalAlpha = 1;
    if (chaser) { const X = chaser.x; g.fillStyle = '#3a3152'; g.fillRect(X - 1400, cy - 50, 1360, 900); for (let i = 0; i < 9; i++) A.sheet(g, A.ell(X - 40 + Math.sin(t * 2 + i * 1.7) * 22, cy + 20 + i * 88, 92, 74), A.mix('#4a3f63', '#2f2845', (i % 3) / 3)); if (X > cx - 200) for (const q of [140, 370, 580]) A.puff(g, X + 6 + Math.sin(t * 3 + q) * 14, cy + q, 46, { t: t + q }); }
    if (L.th === 'snow') { g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 46; i++) { const X = cx + ((i * 137 + t * 30 * (1 + i % 3) - cx * .4) % VW + VW) % VW, Y = cy + ((i * 91 + t * (50 + i % 5 * 16)) % VH); g.beginPath(); g.arc(X, Y, 1.6 + i % 3, 0, 7); g.fill(); } }
    if (L.th === 'autumn') for (let i = 0; i < 16; i++) { const X = cx + ((i * 197 - t * 60 * (1 + i % 3) - cx * .6) % VW + VW) % VW, Y = cy + ((i * 131 + t * 46) % VH); g.save(); g.translate(X, Y); g.rotate(t * 2 + i); A.sheet(g, A.ell(0, 0, 9, 5), ['#d9762d', '#b8382f', '#e2a13b'][i % 3], { a: .15 }); g.restore(); }
    g.restore();
    /* 어둠 */
    if (L.dark && P.x < L.darkX + 300) { const q = 4; if (!dc) { dc = document.createElement('canvas'); dc.width = VW / q; dc.height = VH / q; dg = dc.getContext('2d'); } dg.globalCompositeOperation = 'source-over'; dg.clearRect(0, 0, VW, VH); dg.fillStyle = 'rgba(10,11,30,.93)'; dg.fillRect(0, 0, Math.max(0, (L.darkX - cx) / q), VH); dg.globalCompositeOperation = 'destination-out'; const hole = (x, y, r, a = 1) => { x = (x - cx) / q; y = (y - cy) / q; r /= q; const k = dg.createRadialGradient(x, y, r * .25, x, y, r); k.addColorStop(0, `rgba(0,0,0,${a})`); k.addColorStop(1, 'rgba(0,0,0,0)'); dg.fillStyle = k; dg.fillRect(x - r, y - r, r * 2, r * 2); };
      hole(P.x, P.y - 45, 190 + 330 * P.f.light); for (const e of L.ents) { if (e.dead || !vis(e)) continue; if (e.t === 'lamp') hole(e.x, e.y, 300, .95); if (e.t === 'cp') hole(e.x, e.y - 100, e.on ? 190 : 90, .8); if (e.t === 'npc') hole(e.x, e.y - 50, 170, .85); if (e.t === 'thin') hole(e.x + e.w / 2, e.y + 40, 260, .55); if (e.t === 'fire') hole(e.x, e.y - 50, 260); } if (tigerRun) hole(tigerRun.x, tigerRun.y - 90, 420); for (const e of L.ents) if (e.t === 'coin' && !e.dead && vis(e)) hole(e.x, e.y, 40, .5); g.drawImage(dc, 0, 0, VW, VH); }
  }
  Object.defineProperty(S, 'cam', { get: () => cam });
  return { S, start, step, draw, get drops() { return drops; }, use, act, answer, retry, openGate, get P() { return P; }, get L() { return L; }, get K() { return K; }, set K(v) { K = v; }, get cd() { return cd; }, get cp() { return cp; }, get chaser() { return chaser; }, shuffle };
})();
