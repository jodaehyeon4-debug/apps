/* 표현을 글자 그대로 그린 그림. 300x220 칸 기준 */
'use strict';
const Pic = (() => {
  const A = Art, C = A.C, P = A.CAST, S = 1.45;
  const me = (g, x, fx, o = {}) => A.person(g, x, 205, o.who || P.madi, { t: o.t || 1, scale: o.s || S, dir: o.dir, mood: o.mood, talk: o.talk, wave: o.wave, fx });
  const drops = (g, x, y, n, c, r) => { const q = A.rnd(9); for (let i = 0; i < n; i++) A.sheet(g, A.ell(x + (q() - .5) * 90, y + q() * 120, r, r * 1.3), c, { a: .15 }); };
  const D = {
    feet: (g, t) => me(g, 150, { feet: 1 }, { t, mood: 'wow' }),
    hand: (g, t) => me(g, 150, { hand: 1 }, { t, mood: 'happy', s: 1.35 }),
    mouth: (g, t) => me(g, 150, { mouth: 1 }, { t, mood: 'sad' }),
    ear: (g, t) => me(g, 150, { ear: 1 }, { t, mood: 'wow' }),
    light: (g, t) => me(g, 150, { light: 1 }, { t, mood: 'happy' }),
    gourd: (g, t) => me(g, 150, { gourd: 1 }, { t, mood: 'sad' }),
    kimchi: (g, t) => A.person(g, 142, 180, P.madi, { t, scale: 2.1, fx: { kimchi: 1 } }),
    neck: (g, t) => me(g, 150, { neck: .68 }, { t, mood: 'wow', s: 1.15 }),
    nose: (g, t) => me(g, 140, { nose: 1 }, { t, mood: 'happy' }),
    face: (g, t) => me(g, 165, { face: 1 }, { t, mood: 'happy' }),
    plane: (g, t) => { A.person(g, 150, 118, P.madi, { t, scale: 1.05, mood: 'laugh', wave: 1 }); A.plane(g, 150, 132, 1.35, t); },
    water: (g, t) => { A.person(g, 180, 208, P.madi, { t, scale: 1.3, mood: 'wow' }); A.sheet(g, A.blob([[108, 44], [140, 40], [172, 66], [214, 78], [222, 130], [186, 104], [160, 118], [140, 92], [118, 88]]), '#7cc4dc'); drops(g, 180, 76, 9, '#a5dcea', 5); A.bucket(g, 96, 42, 1.2); },
    cart: (g, t) => { A.cart(g, 138, 190, 1.45, t); A.line(g, C.red, 5, h => { for (const i of [[60, 60, 46, 42], [120, 52, 118, 28], [180, 60, 192, 40]]) { h.moveTo(i[0], i[1]); h.lineTo(i[2], i[3]); } }); },
    taesan: (g, t) => { A.peak(g, 165, 200, 130, 165, '#8a7a5a', 5); const r = A.rnd(4); for (let i = 0; i < 26; i++) A.sheet(g, A.ell(30 + r() * 240, 188 + r() * 14, 3 + r() * 3), ['#b59a6a', '#d5c08c', '#8a7a5a'][i % 3], { a: .1, edge: 0 }); A.person(g, 165, 44, P.madi, { t, scale: .4, mood: 'laugh', wave: 1 }); },
    rice: (g, t) => { for (const [x, d, h] of [[60, 1, 150], [110, 1, 170], [165, 1, 145]]) stalk(g, x, 205, h, 1, t); A.person(g, 250, 206, P.farmer, { t, scale: .95, dir: -1, mood: 'happy' }); },
    monkey: (g, t) => { A.pine(g, 90, 210, .95, A.rnd(5)); A.monkey(g, 200, 160, 1.35, { t, fall: 1, rot: .35 }); A.line(g, '#fff', 3, h => { for (const x of [175, 200, 225]) { h.moveTo(x, 30); h.lineTo(x, 58); } }); },
    frog: (g, t) => { A.frog(g, 190, 205, 1.05, { t, dir: -1 }); A.tadpole(g, 60, 200, { t }); A.tadpole(g, 88, 180, { t: t + 1 }); },
    hole: (g, t) => { A.sheet(g, h => { h.rect(0, 0, 300, 74); }, '#5b5f78'); A.line(g, '#33374c', 3, h => { h.moveTo(30, 0); h.lineTo(60, 40); h.lineTo(44, 74); h.moveTo(250, 0); h.lineTo(230, 34); h.lineTo(262, 74); }); A.sheet(g, A.ell(150, 40, 44, 30), '#fff0b0', { a: 0 }); const q = g.createLinearGradient(0, 40, 0, 210); q.addColorStop(0, 'rgba(255,240,170,.9)'); q.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(108, 42); g.lineTo(192, 42); g.lineTo(222, 210); g.lineTo(78, 210); g.fill(); A.person(g, 150, 190, P.madi, { t, scale: 1.1, air: 1, mood: 'laugh' }); },
    tiger: (g, t) => { A.tiger(g, 120, 205, 1.02, { t, roar: 1 }); A.person(g, 262, 206, P.madi, { t, scale: .85, dir: -1, mood: 'wow' }); },
    horse: (g, t) => A.horse(g, 135, 200, .95, { t, run: 1 }),
    birds: (g, t) => { A.sheet(g, h => h.rect(150, 0, 150, 220), '#26304e', { a: 0, edge: 0 }); A.sheet(g, A.ell(60, 45, 20), '#ffe08a', { a: 0 }); A.sheet(g, A.ell(245, 45, 18), '#f3efdc', { a: 0 }); A.magpie(g, 75, 160, 2, { t }); A.mouse(g, 222, 175, 2, { t }); },
    nice: (g, t) => { A.horse(g, 82, 200, .62, { t, pretty: 1, run: 1 }); A.horse(g, 218, 130, .55, { t: t + 1, pretty: 1, run: 1, dir: -1 }); },
    debt: (g, t) => { A.person(g, 78, 206, P.madi, { t, scale: 1.2, talk: .8 }); const r = A.rnd(3); for (let i = 0; i < 26; i++) A.coin(g, 175 + (r() - .5) * 90 + 30, 196 - r() * 80 * (1 - Math.abs(r() - .5)), i % 3 * .3); A.sheet(g, A.poly([[196, 40], [268, 40], [268, 98], [196, 98]]), '#f6f0dc'); g.fillStyle = C.ink; g.font = '30px MTitle'; g.textAlign = 'center'; g.fillText('빚', 232, 80); A.line(g, C.red, 6, h => { h.moveTo(200, 94); h.lineTo(264, 44); }); },
    sesame: (g, t) => { A.person(g, 105, 206, P.dani, { t, scale: 1.25, mood: 'laugh' }); A.person(g, 195, 206, P.boy, { t, scale: 1.25, mood: 'laugh', dir: -1 }); const r = A.rnd(8); for (let i = 0; i < 90; i++) A.sheet(g, A.ell(r() * 300, r() * 214, 3.4, 2, r() * 3), ['#e6cf95', '#c9a45a', '#4a3a2a'][i % 3], { a: .12, edge: 0 }); },
    bean: (g, t) => { me(g, 95, {}, { t, mood: 'wow', s: 1.3 }); A.line(g, '#fff', 3, h => { h.moveTo(150, 150); h.lineTo(196, 100); h.moveTo(150, 165); h.lineTo(200, 172); }); A.sheet(g, A.ell(226, 134, 46), '#f6f4ec'); A.sheet(g, A.blob([[204, 128], [218, 114], [240, 118], [250, 136], [236, 154], [212, 150]]), '#8c3a34'); g.fillStyle = '#fff'; for (const x of [220, 236]) { g.beginPath(); g.arc(x, 131, 4, 0, 7); g.fill(); } g.fillStyle = C.ink; for (const x of [220, 236]) { g.beginPath(); g.arc(x, 132, 2, 0, 7); g.fill(); } A.sheet(g, A.ell(268, 180, 12, 9, .5), '#a9b85a'); },
  };
  /* 벼 한 포기. b=고개 숙인 정도 */
  function stalk(g, x, y, h, b, t = 0) {
    const s = Math.sin(t * 1.6 + x) * 3, tx = x + 6 + b * h * .34 + s, ty = y - h + b * h * .08;
    A.line(g, '#8f9a3c', 5, k => { k.moveTo(x, y); k.quadraticCurveTo(x - 4, y - h * .8, tx, ty); });
    for (const q of [-1, 1]) A.sheet(g, k => { k.moveTo(x, y - h * .25); k.quadraticCurveTo(x + q * h * .14, y - h * .62, x + q * h * .34, y - h * .5); k.quadraticCurveTo(x + q * h * .12, y - h * .5, x, y - h * .25); }, q < 0 ? '#7f9a3a' : '#9cb04a', { a: .14 });
    for (let i = 0; i < 13; i++) { const u = i / 12, ex = tx + b * (Math.sin(u * 1.5) * h * .24) + (1 - b) * u * 10, ey = ty + (b * 2 - 1) * u * h * .36; A.sheet(g, A.ell(ex + (i % 2 ? 6 : -6), ey, h * .045, h * .026, b * 1.1), i % 3 ? '#e2b03c' : '#f0cc66', { a: .16, edge: .8 }); }
  }
  const BG = { 관용어: ['#8cc3b8', '#a9d6c8'], 속담: ['#e0ac5a', '#efc986'] };
  function draw(g, id, x, y, w, t = 1, bg = true) {
    g.save(); g.translate(x, y); g.scale(w / 300, w / 300); g.beginPath(); g.rect(0, 0, 300, 220); g.clip();
    if (bg) { const b = BG[W[id].k]; g.fillStyle = b[0]; g.fillRect(0, 0, 300, 220); A.sheet(g, A.blob([[-20, 230], [-10, 172], [80, 160], [180, 176], [320, 160], [330, 240]]), b[1], { a: .1 }); }
    D[id](g, t); g.restore();
  }
  function canvas(id, w, bg) { const c = document.createElement('canvas'), k = Math.min(2, devicePixelRatio || 1); c.width = w * k; c.height = w * k * 220 / 300; draw(c.getContext('2d'), id, 0, 0, w * k, 1, bg); return c; }
  return { draw, canvas, stalk };
})();
