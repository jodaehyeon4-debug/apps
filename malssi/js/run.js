/* 말씨 달리기: 세 갈래 길을 달리며 상황에 맞는 말로 들어가는 놀이. 25개 표현이 골고루 나오고, 틀린 말은 다시 나옴 */
'use strict';
/* [상황, 상황]과 함께 나오면 헷갈리는 표현(no) */
const RUNQ = {
  feet: { q: ['이모와 시장에 가면 열 걸음마다 아는 사람을 만나 인사하느라 바쁘다.', '선생님이 전화 몇 통으로 운동회를 도와줄 사람을 스무 명이나 모으셨다.'], no: ['light', 'horse'] },
  hand: { q: ['친구 세 명이 온다고 했는데 아빠가 떡볶이를 커다란 솥으로 한가득 만드셨다.', '할아버지는 용돈을 달라고 하면 늘 생각보다 훨씬 많이 주신다.'], no: [] },
  mouth: { q: ['서준이는 깜짝 생일잔치 계획을 끝까지 아무에게도 말하지 않았다.', '누나에게 털어놓은 고민은 절대 밖으로 새어 나가지 않는다.'], no: [] },
  ear: { q: ['광고에서 좋다고 하면 따져 보지도 않고 그대로 믿어 버린다.', '친구가 한마디 할 때마다 점심 메뉴를 바꾼다.'], no: [] },
  light: { q: ['할머니는 옆방에서 사탕 껍질을 살살 까는 소리도 들으신다.', '형이 까치발로 살금살금 들어왔는데 엄마가 발소리를 듣고 바로 알아채셨다.'], no: ['birds'] },
  gourd: { q: ['똑같은 우산을 옆 가게보다 세 배나 비싸게 주고 샀다.', '여행지에서 택시 요금을 두 배나 물었는데, 나중에야 속은 것을 알았다.'], no: [] },
  plane: { q: ['친구들이 “네가 없으면 지구가 멈출 거야!” 하고 나를 자꾸 치켜세웠다.', '동생이 부탁을 하려고 “형은 세상에서 제일 멋져.” 하며 한껏 추어올렸다.'], no: ['nice', 'debt'] },
  kimchi: { q: ['하루 종일 산을 타고 온 아빠가 양말도 못 벗고 쓰러지셨다.', '대청소를 끝낸 우리는 손가락 하나 움직일 힘도 없었다.'], no: [] },
  water: { q: ['합창 연습에 모두 신이 났는데 한 명이 “이런 걸 왜 해?” 해서 조용해졌다.', '생일 선물을 뜯으며 다들 들떴는데 삼촌이 “그거 별로던데.” 하셨다.'], no: ['face', 'nice'] },
  neck: { q: ['삼촌이 오는 날, 할머니는 아침부터 대문만 바라보셨다.', '주문한 책이 언제 오나 하루에도 열 번씩 현관문을 열어 보았다.'], no: [] },
  nose: { q: ['상을 하나 받더니 친구들이 인사해도 잘난 체하며 본체만체한다.', '그 가수는 유명해진 뒤로 다른 사람을 얕보며 뽐낸다.'], no: ['cart', 'frog', 'face'] },
  face: { q: ['내 색연필을 망가뜨리고도 미안한 기색 없이 또 빌려 달라고 한다.', '새치기한 사람이 부끄러운 줄도 모르고 큰소리를 친다.'], no: ['nose', 'cart', 'nice'] },
  sesame: { q: ['결혼한 지 한 달 된 이모와 이모부는 무엇을 해도 둘이 웃느라 바쁘다.', '할머니와 할아버지는 지금도 손을 잡고 다니며 오순도순 재미나게 사신다.'], no: [] },
  bean: { q: ['캄캄한 복도에서 갑자기 문이 쾅 닫혀 온몸이 얼어붙었다.', '놀이기구가 꼭대기에서 멈추자 무서워서 숨도 못 쉬었다.'], no: ['hole'] },
  cart: { q: ['노래를 제일 잘한다고 떠들던 친구가 무대에서는 한 소절도 못 불렀다.', '다 안다고 큰소리치던 사람이 정작 문제를 하나도 못 풀었다.'], no: ['nose', 'frog', 'monkey', 'face'] },
  taesan: { q: ['빈 병을 하나씩 모아 팔았더니 축구공을 살 돈이 되었다.', '종이학을 하루에 세 개씩 접었더니 어느새 천 개가 되었다.'], no: [] },
  rice: { q: ['가장 많이 배운 교수님이 학생들의 말을 제일 공손하게 들으신다.', '전국 대회에서 우승한 언니가 “친구들 덕분입니다.” 하고 말했다.'], no: ['nice', 'mouth'] },
  monkey: { q: ['이십 년 동안 운전한 아빠가 주차하다가 벽을 살짝 긁으셨다.', '우리 반에서 달리기를 가장 잘하는 민아가 오늘은 넘어졌다.'], no: ['cart'] },
  frog: { q: ['작년까지 물을 무서워하던 언니가 이제 막 수영을 배우는 나를 비웃는다.', '처음에는 실수투성이였던 선배가 새로 온 후배의 실수를 놀린다.'], no: ['nose', 'cart', 'face', 'monkey'] },
  hole: { q: ['소풍날 비가 쏟아졌지만 마침 체육관이 비어서 신나게 놀 수 있었다.', '산에서 길을 잃어 막막했는데 저 멀리 마을 불빛이 보였다.'], no: ['bean', 'tiger'] },
  tiger: { q: ['“지호는 왜 안 오지?” 하는 순간 지호가 문을 열고 들어왔다.', '사촌 이야기를 하고 있었는데 마침 사촌에게서 전화가 왔다.'], no: ['birds', 'light', 'horse'] },
  horse: { q: ['우리 반에서 시작된 이야기가 하루 만에 옆 학교까지 퍼졌다.', '교실에서 소곤거린 말이 저녁에는 엄마 귀에까지 들어가 있었다.'], no: ['birds', 'tiger', 'feet'] },
  birds: { q: ['아무도 없는 줄 알고 운동장에서 투덜거렸는데 창문 너머로 누가 듣고 있었다.', '빈 교실이라고 생각해 흉을 봤는데 책상 뒤에 그 친구가 앉아 있었다.'], no: ['horse', 'tiger', 'light'] },
  nice: { q: ['내가 먼저 “고마워.” 하자 퉁명스럽던 동생도 “나도 고마워.” 하고 말했다.', '내가 짜증을 내며 부르니 친구도 짜증 섞인 목소리로 대답했다.'], no: ['debt', 'water', 'plane'] },
  debt: { q: ['약속에 크게 늦었지만 진심을 담아 사과하자 화난 친구가 마음을 풀었다.', '돈이 조금 모자랐지만 공손하게 사정을 말하자 가게 아저씨가 값을 깎아 주셨다.'], no: ['nice', 'hole'] },
};
const Run = (() => {
  const A = Art, C = A.C, LY = [318, 452, 586], PX = 270, FXS = ['feet', 'hand', 'mouth', 'ear', 'light', 'gourd', 'neck', 'nose', 'face']; let R, H = {}, last = [];
  const pick = a => a[Math.random() * a.length | 0];
  function start(h) { H = h; R = { t: 0, hp: 4, score: 0, combo: 0, bestc: 0, n: 0, ok: 0, coin: 0, lane: 1, y: LY[1], v: 300, off: 0, items: [], parts: [], inv: 0, fx: null, fxT: 0, miss: [], over: 0, total: 20, th: 0, wait: 1.2, st: 'gap', order: Game.shuffle(DOGAM), again: [], jump: 0 }; theme(); H.hud(R); return R; }
  const THS = ['river', 'autumn', 'rice', 'market', 'snow'];
  function theme() { R.theme = THS[R.th % THS.length]; if (!H.dry) Scene.build(R.theme, H.K()); }
  function next() { let id = R.again.length && R.again[0].at <= R.n ? R.again.shift().id : R.order.shift(); if (!id) { R.order = Game.shuffle(DOGAM); id = R.order.shift(); } const Q = RUNQ[id], seen = last.filter(x => x.id === id).pop(), k = seen ? 1 - seen.k : Math.random() * 2 | 0; last.push({ id, k });
    const kin = DOGAM.filter(x => x !== id && !Q.no.includes(x) && !RUNQ[x].no.includes(id)), same = kin.filter(x => W[x].k === W[id].k), o = Game.shuffle(same).slice(0, 2); R.cur = { id, q: Q.q[k], op: Game.shuffle([id, ...o]) };
    const T = Math.max(6.6, 9.4 - R.n * .16); R.v = Math.min(470, 300 + R.n * 9); R.gx = PX + R.v * T; R.st = 'ask'; R.T = T; R.askT = R.t; /* 읽는 동안은 엽전, 문 앞은 비워 둠 */ const a = PX + R.v * 2.1, b = PX + R.v * (T - 2.4); let x = a; while (x < b) { const ln = Math.random() * 3 | 0; if (R.n > 1 && Math.random() < .3 + R.n * .015) R.items.push({ k: 'puff', x, ln }); else for (let i = 0; i < 4; i++) R.items.push({ k: 'coin', x: x + i * 44, ln }); x += 250; } H.q(R.cur); }
  function go(d) { if (!R || R.over) return; const l = Math.max(0, Math.min(2, R.lane + d)); if (l !== R.lane) { R.from = R.y; R.lane = l; R.jump = 1; H.sfx('jump'); } }
  const lane = n => R && go(n - R.lane);
  function burst(x, y, n, c) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 80 + Math.random() * 240; R.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, l: .8, c: c[i % c.length], r: 4 + Math.random() * 6, rot: a }); } }
  function hurt() { R.hp--; R.inv = 1.6; R.combo = 0; H.sfx('hurt'); burst(PX, R.y - 50, 14, ['#c8433b', '#f0dfb4']); if (R.hp <= 0) end(); H.hud(R); }
  function end() { if (R.over) return; R.over = 1.6; H.sfx(R.hp > 0 ? 'clear' : 'back'); }
  function step(dt) { if (!R) return; R.t += dt; if (R.over) { R.over -= dt; if (R.over <= 0 && !R.done) { R.done = 1; H.end(R); } }
    const mv = R.over ? 0 : R.v * dt; R.off += mv; R.inv -= dt; R.fxT -= dt; R.jump = Math.max(0, R.jump - dt * 4.4); R.y += (LY[R.lane] - R.y) * Math.min(1, dt * 13);
    for (const i of R.items) i.x -= mv; if (R.gx != null) R.gx -= mv;
    for (const i of R.items) { if (i.dead || Math.abs(i.x - PX) > 34 || Math.abs(LY[i.ln] - R.y) > 46) continue; if (i.k === 'coin') { i.dead = 1; R.coin++; R.score += 10; H.sfx('coin'); H.hud(R); } else if (R.inv <= 0 && !R.over) { i.dead = 1; hurt(); H.sfx('pop'); } }
    R.items = R.items.filter(i => !i.dead && i.x > -80);
    if (R.st === 'gap') { R.wait -= dt; if (R.wait <= 0 && !R.over) { if (R.n >= R.total) end(); else next(); } }
    else if (R.gx <= PX + 40 && !R.over) { const id = R.cur.op[R.lane], ok = id === R.cur.id; R.st = 'gap'; R.n++; R.gate = { x: R.gx, op: R.cur.op, id: R.cur.id, ch: R.lane }; R.gx = null; if (ok) { R.ok++; R.combo++; R.bestc = Math.max(R.bestc, R.combo); R.score += 100 + (R.combo - 1) * 20; if (R.combo % 3 === 0 && R.hp < 4) R.hp++; R.fx = id; R.fxT = 1.9; R.wait = 2.1; H.sfx('ok'); burst(PX + 30, R.y - 60, 24, ['#f1c04b', '#fff', '#7db04e', '#b8382f']); } else { R.wait = 4.6; R.miss.includes(R.cur.id) || R.miss.push(R.cur.id); R.again.push({ id: R.cur.id, at: R.n + 3 }); hurt(); }
      H.res(R.cur.id, id, ok, R); if (R.n % 4 === 0) { R.th++; theme(); } H.hud(R); }
    if (R.gate) { R.gate.x -= mv; if (R.gate.x < -400) R.gate = null; }
    for (const p of R.parts) { p.l -= dt; p.x += p.vx * dt - mv * .5; p.y += p.vy * dt; p.vy += 420 * dt; p.rot += dt * 5; } R.parts = R.parts.filter(p => p.l > 0); }
  function wrap(g, s, w) { const o = []; let l = ''; for (const x of s.split(' ')) { const n = l ? l + ' ' + x : x; if (g.measureText(n).width > w && l) { o.push(l); l = x; } else l = n; } o.push(l); return o; }
  const rough = (x, y, w, h, k) => A.poly([...Array(44)].map((_, i) => { const u = i / 44 * 2 * (w + h), j = Math.sin(i * 7.3 + k * 5) * 2.4; return u < w ? [x + u, y + j] : u < w + h ? [x + w + j, y + u - w] : u < 2 * w + h ? [x + 2 * w + h - u, y + h + j] : [x + j, y + 2 * (w + h) - u]; }));
  function gate(g, x, op, right, ch) { op.forEach((id, i) => { const y = LY[i]; g.font = '29px MTitle'; const ls = wrap(g, W[id].t, 292), h = 34 + ls.length * 33, by = y - 62 - h / 2; A.sheet(g, A.rr(x + 4, y - 104, 10, 108, 3), '#7a4a34'); A.sheet(g, A.rr(x + 316, y - 104, 10, 108, 3), '#7a4a34'); const c = right == null ? (W[id].k === '속담' ? '#efd093' : '#d3e4d6') : id === right ? '#bfe3a6' : i === ch ? '#f3b9ae' : '#dcd9cd'; A.sheet(g, rough(x, by, 330, h, i), c, { sy: 6, a: .3 }); g.setLineDash([10, 7]); g.strokeStyle = A.dk(c, .45); g.globalAlpha = .55; g.lineWidth = 2; g.strokeRect(x + 10, by + 9, 310, h - 18); g.setLineDash([]); g.globalAlpha = 1; A.sheet(g, A.poly([[x - 16, by - 13], [x + 17, by - 16], [x + 19, by + 17], [x - 13, by + 19]]), C.red, { a: .25 }); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '21px MTitle'; g.fillText(i + 1, x + 2, by + 3); g.fillStyle = C.ink; g.font = '29px MTitle'; ls.forEach((s, k) => g.fillText(s, x + 168, by + h / 2 + (k - (ls.length - 1) / 2) * 33 + 1)); }); }
  function draw(g, K) { g.setTransform(K, 0, 0, K, 0, 0); Scene.bg(g, R.off, 100, { baseY: 0, solids: 1 }); const T = Scene.TH[R.theme]; /* 길 뒤 풍경은 흐리게 물려서 길 위의 물건과 헷갈리지 않게 */ const hz = g.createLinearGradient(0, 200, 0, 360); hz.addColorStop(0, Art.mix(T.sky[1], T.far, .5) + '00'); hz.addColorStop(1, Art.mix(T.sky[1], T.far, .5) + 'd0'); g.fillStyle = hz; g.fillRect(0, 200, 1280, 520);
    LY.forEach((y, k) => { const o = -(R.off % 88); const H = k === 2 ? 140 : 40, wob = h => { h.moveTo(-10, y); h.lineTo(1290, y); if (k === 2) { h.lineTo(1290, 740); h.lineTo(-10, 740); } else for (let x = 1290; x >= -20; x -= 30) h.lineTo(x, y + H + Math.sin((x + R.off) * .03) * 5 + Math.sin((x + R.off) * .011) * 6); h.closePath(); }; A.sheet(g, wob, T.earth, { sy: 7, a: .28 }); g.save(); g.beginPath(); wob(g); g.clip(); for (let j = 1; j < (k === 2 ? 4 : 2); j++) A.sheet(g, h => { h.moveTo(-10, 760); for (let x = -10; x <= 1300; x += 30) h.lineTo(x, y + 2 + j * 32 + Math.sin((x + R.off) * .012 + j * 2) * 7); h.lineTo(1300, 760); h.closePath(); }, A.mix(T.earth, j % 2 ? '#101828' : '#e8c48a', j % 2 ? .2 : .12), { a: .14, sy: -3, edge: 0 }); for (let j = 0; j < 11; j++) { const w = 1480, x = ((j * 137 + k * 61 - R.off) % w + w) % w - 90; A.sheet(g, A.ell(x, y + 26 + (j * 53 % (H - 24)), 6 + j % 4 * 3, 4 + j % 3 * 2, j), A.lt(T.earth, .18), { a: .14 }); } g.restore(); A.sheet(g, h => { h.moveTo(-10, y - 3); h.lineTo(1290, y - 3); h.lineTo(1290, y + 7); for (let x = 1290 + ((o % 44) + 44) % 44 + 44; x > -60; x -= 22) h.quadraticCurveTo(x - 11, y + 20, x - 22, y + 8); h.closePath(); }, k === R.lane ? T.turf2 : T.turf, { sy: 4 }); });
    const it = R.items.filter(i => i.x < 1340); for (let k = 0; k < 3; k++) { for (const i of it) if (i.ln === k) i.k === 'coin' ? A.coin(g, i.x, LY[k] - 44, R.t) : A.puff(g, i.x, LY[k] - 40 + Math.sin(R.t * 4 + i.ln) * 5, 25, { t: R.t, dir: -1 }); }
    if (R.gx != null) { const u = Math.min(1, (R.t - R.askT) * 3.2); gate(g, Math.min(R.gx, 925 + (1 - u) * (1 - u) * 420), R.cur.op); } if (R.gate) gate(g, R.gate.x, R.gate.op, R.gate.id, R.gate.ch);
    if (R.inv <= 0 || Math.floor(R.t * 14) % 2) { const f = R.fxT > 0 ? R.fx : null, u = f ? Math.min(1, (1.9 - R.fxT) * 6, R.fxT * 5) : 0, hop = Math.sin(R.jump * Math.PI) * 26; if (f === 'plane') { A.person(g, PX, R.y - 22, A.CAST.madi, { t: R.t, mood: 'laugh', wave: 1 }); A.plane(g, PX, R.y - 14, 1.05, R.t); } else A.person(g, PX, R.y - hop, A.CAST.madi, { t: R.t, walk: R.t * 15, moving: !R.over, air: R.jump > .1, mood: R.over ? (R.hp > 0 ? 'laugh' : 'dizzy') : f ? 'laugh' : R.inv > .8 ? 'dizzy' : 'calm', fx: FXS.includes(f) ? { [f]: u } : f === 'kimchi' && u > .5 ? { kimchi: 1 } : {}, wave: R.over && R.hp > 0 }); }
    for (const p of R.parts) { g.globalAlpha = Math.min(1, p.l * 2); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillRect(-p.r, -p.r * .7, p.r * 2, p.r * 1.4); g.restore(); } g.globalAlpha = 1; }
  return { start, step, draw, go, lane, get R() { return R; } };
})();
