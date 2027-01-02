/* 말이 씨가 되는 마을 — 색종이를 오려 붙인 그림. 모두 코드로 그림 */
'use strict';
const Art = (() => {
  const TAU = Math.PI * 2;
  const C = { ink:'#23262b', red:'#b8382f', blue:'#1f4e79', gold:'#e8a93a', jade:'#5fa59a', pine:'#2f5d4a',
    white:'#f6f4ec', skin:'#f6cfae', cheek:'#ec8f7c', wood:'#8a5a3a', stone:'#8b8f93' };
  const rnd = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
  const mix = (a, b, t) => {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const lt = (c, t = .25) => mix(c, '#ffffff', t), dk = (c, t = .25) => mix(c, '#101820', t);

  /* 종이 한 장: 그림자, 면, 밝은 오린 가장자리 */
  function sheet(g, path, fill, o = {}) {
    const sx = o.sx ?? 2, sy = o.sy ?? 3.5, a = o.a ?? .24;
    if (a) { g.save(); g.translate(sx, sy); g.beginPath(); path(g); g.fillStyle = `rgba(16,22,34,${a})`; g.fill(); g.restore(); }
    g.beginPath(); path(g); g.fillStyle = fill; g.fill();
    if (o.edge !== 0) { g.lineWidth = o.edge ?? 1.3; g.lineJoin = 'round'; g.strokeStyle = o.ec || 'rgba(255,255,255,.42)'; g.stroke(); }
  }
  const ell = (x, y, rx, ry = rx, r = 0) => g => { g.moveTo(x + rx * Math.cos(r), y + rx * Math.sin(r)); g.ellipse(x, y, rx, Math.max(.1, ry), r, 0, TAU); g.closePath(); };
  const rr = (x, y, w, h, r) => g => { r = Math.min(r, w / 2, h / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const poly = pts => g => { pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
  /* 점들을 부드럽게 잇는 닫힌 곡선 */
  const blob = pts => g => {
    const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let s = m(pts[n - 1], pts[0]); g.moveTo(...s);
    for (let i = 0; i < n; i++) { const e = m(pts[i], pts[(i + 1) % n]); g.quadraticCurveTo(...pts[i], ...e); }
    g.closePath();
  };
  function line(g, c, w, f) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); f(g); g.stroke(); }
  function capsule(g, x1, y1, x2, y2, w, c) {
    const a = Math.atan2(y2 - y1, x2 - x1), r = w / 2;
    sheet(g, h => { h.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2); h.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2); h.closePath(); }, c, { sx: 1, sy: 2, a: .18, edge: 1 });
  }

  /* ───────── 사람 ───────── */
  function eyes(g, p, y) {
    const m = p.mood || 'calm', b = p.blink || 0, sp = 11.5, cx = 3;
    for (const s of [-1, 1]) {
      const x = cx + s * sp;
      if (m === 'happy' || m === 'laugh') line(g, C.ink, 2.6, h => { h.arc(x, y + 2, 4.6, Math.PI * 1.1, Math.PI * 1.9); });
      else if (m === 'dizzy') line(g, C.ink, 2.2, h => { h.moveTo(x - 4, y - 4); h.lineTo(x + 4, y + 4); h.moveTo(x + 4, y - 4); h.lineTo(x - 4, y + 4); });
      else if (m === 'sleep') line(g, C.ink, 2.4, h => { h.arc(x, y - 1, 4.8, .15 * Math.PI, .85 * Math.PI); });
      else {
        const k = m === 'wow' ? 1.25 : 1, hh = 6.2 * k * (1 - b * .92);
        g.fillStyle = C.ink; g.beginPath(); g.ellipse(x, y, 4.1 * k, hh, 0, 0, TAU); g.fill();
        if (b < .5) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 1.4, y - 2.3 * k, 1.7, 0, TAU); g.arc(x - 1.3, y + 2.3, .8, 0, TAU); g.fill(); }
      }
      const by = y - (m === 'wow' ? 14 : 11.5), sl = m === 'sad' ? 2.4 : m === 'angry' ? -2.8 : .3;
      line(g, p.brow || dk('#5a3b2a', .2), 2.1, h => { h.moveTo(x - 4.5, by - s * sl * .9); h.quadraticCurveTo(x, by - 2, x + 4.5, by + s * sl * .9); });
      if (!p.nocheek) { g.fillStyle = 'rgba(232,120,100,.42)'; g.beginPath(); g.ellipse(cx + s * 17.5, y + 9, 4.6, 3.1, 0, 0, TAU); g.fill(); }
    }
  }
  function mouth(g, p, y) {
    const m = p.mood || 'calm', x = 3, t = p.talk || 0;
    if (t > .05 || m === 'laugh' || m === 'wow') {
      const h = m === 'laugh' ? 7 : m === 'wow' ? 6 : 1.5 + t * 5, w = m === 'wow' ? 3.6 : 5.6;
      g.fillStyle = '#7d2a28'; g.beginPath();
      if (m === 'laugh') { g.moveTo(x - 8, y - 1); g.quadraticCurveTo(x, y + 1, x + 8, y - 1); g.quadraticCurveTo(x + 5, y + 9, x, y + 9); g.quadraticCurveTo(x - 5, y + 9, x - 8, y - 1); }
      else g.ellipse(x, y + 2, w, h, 0, 0, TAU);
      g.fill(); g.fillStyle = '#e88b7c'; g.beginPath(); g.ellipse(x, y + 2 + h * .55, w * .6, h * .35, 0, 0, TAU); g.fill();
    } else line(g, '#8a3b34', 2.3, h => {
      if (m === 'sad' || m === 'dizzy') { h.moveTo(x - 5, y + 4); h.quadraticCurveTo(x, y - 1, x + 5, y + 4); }
      else if (m === 'angry') { h.moveTo(x - 5, y + 2); h.lineTo(x + 5, y + 1); }
      else { h.moveTo(x - 5, y); h.quadraticCurveTo(x, y + (m === 'happy' ? 6 : 4), x + 5, y); }
    });
  }
  const HEAD = [[-27, -24], [-29, 0], [-24, 20], [0, 27], [25, 20], [29, 0], [27, -24], [0, -32]];

  function hairBack(g, o) {
    const c = o.hair, k = o.style;
    if (k === 'bob') sheet(g, blob([[-33, -26], [-36, 6], [-31, 22], [-12, 20], [12, 20], [31, 22], [36, 6], [33, -26], [0, -44]]), dk(c, .2));
    if (k === 'braid') { sheet(g, blob([[-32, -26], [-32, 8], [0, 18], [32, 8], [32, -26], [0, -42]]), dk(c, .2));
      for (let i = 0; i < 4; i++) sheet(g, ell(-31 - i * 3.4, 18 + i * 11, 8 - i * .9, 7.6), i % 2 ? c : lt(c, .08), { a: .15 });
      sheet(g, poly([[-46, 57], [-36, 58], [-34, 76], [-42, 70], [-50, 76]]), C.red, { a: .15 }); }
    if (k === 'bun') { sheet(g, ell(-26, 8, 13, 12), dk(c, .1)); capsule(g, -44, 3, -14, 14, 4, C.gold); }
    if (k === 'topknot') { sheet(g, blob([[-6, -46], [-8, -56], [0, -62], [8, -56], [6, -44]]), c); capsule(g, -7, -45, 7, -45, 4, C.red); }
  }
  function hairFront(g, o) {
    const c = o.hair, k = o.style;
    if (k === 'bald') return;
    const top = k === 'bob' || k === 'boy'
      ? [[-32, -8], [-34, -34], [0, -46], [34, -34], [32, -8], [26, -17], [17, -11], [8, -19], [-3, -11], [-14, -19], [-24, -10]]
      : [[-31, -2], [-33, -34], [0, -44], [33, -34], [31, -2], [27, -16], [14, -26], [3, -30], [-9, -26], [-25, -16]];
    sheet(g, blob(top), c, { a: .2 });
    line(g, lt(c, .22), 2, h => { h.moveTo(-18, -34); h.quadraticCurveTo(0, -42, 17, -35); });
  }
  function hat(g, o) {
    if (o.hat === 'gat') { sheet(g, ell(0, -24, 46, 9), '#2c2f36'); sheet(g, poly([[-20, -26], [-16, -56], [16, -56], [20, -26]]), '#363a43'); g.fillStyle = C.red; g.fillRect(-19, -33, 38, 4);
      line(g, '#2c2f36', 1.6, h => { h.moveTo(-26, -18); h.quadraticCurveTo(-22, 22, 2, 30); h.moveTo(28, -18); h.quadraticCurveTo(26, 20, 2, 30); }); }
    if (o.hat === 'scarf') { sheet(g, blob([[-34, -8], [-34, -36], [0, -50], [34, -36], [34, -8], [18, -24], [0, -27], [-18, -24]]), o.hatc || C.white); for (let i = -1; i < 2; i++) sheet(g, ell(i * 14, -34 - (i ? 0 : 4), 3.2), o.hatd || C.red, { a: 0, edge: 0 }); }
    if (o.hat === 'band') { sheet(g, rr(-32, -26, 64, 9, 4), o.hatc || C.white); sheet(g, poly([[-32, -24], [-46, -30], [-44, -16]]), o.hatc || C.white); }
    if (o.hat === 'straw') { sheet(g, blob([[-50, -14], [-26, -34], [0, -60], [26, -34], [50, -14], [0, -8]]), '#d9b46a'); line(g, '#b48c44', 1.5, h => { for (const i of [-32, -16, 0, 16, 32]) { h.moveTo(i * .2, -48); h.lineTo(i, -15); } }); }
    if (o.sprout) { const w = Math.sin((o._t || 0) * 3) * 2; line(g, '#4c7d3a', 3.4, h => { h.moveTo(0, -42); h.quadraticCurveTo(w, -50, w, -56); });
      sheet(g, h => { h.moveTo(w, -55); h.quadraticCurveTo(w + 7, -72, w + 23, -66); h.quadraticCurveTo(w + 17, -52, w, -55); }, '#7db04e'); sheet(g, h => { h.moveTo(w, -55); h.quadraticCurveTo(w - 5, -69, w - 18, -66); h.quadraticCurveTo(w - 15, -52, w, -55); }, '#96c663'); }
  }
  function ear(g, s, o, f, t) {
    const x = s * 28, y = 2;
    if (f.ear > .02) {
      const k = f.ear, w = Math.sin(t * 14 + s) * 7 * k, W = 10 + 46 * k, H = 9 + 30 * k;
      g.save(); g.globalAlpha = .93;
      sheet(g, h => { h.moveTo(x - s * 4, y - 7); h.bezierCurveTo(x + s * W * .4, y - H * 1.4 + w, x + s * W, y - H + w, x + s * (W + 5), y - 2 + w * 1.4); h.bezierCurveTo(x + s * W * .9, y + H * .7 + w, x + s * W * .3, y + H * .5, x - s * 4, y + 8); h.closePath(); }, lt(o.skin, .5));
      line(g, 'rgba(210,130,110,.6)', 1.4, h => { for (const q of [-.6, -.1, .35]) { h.moveTo(x + s * 3, y + q * 6); h.quadraticCurveTo(x + s * W * .5, y + q * H * .9 + w * .6, x + s * W * .85, y + q * H * .7 + w * 1.2); } });
      g.restore(); return;
    }
    if (f.light > .02) { const k = f.light, R = 20 + 34 * k; const q = g.createRadialGradient(x + s * 3, y, 2, x + s * 3, y, R); q.addColorStop(0, `rgba(255,236,150,${.95 * k})`); q.addColorStop(1, 'rgba(255,214,90,0)'); g.fillStyle = q; g.beginPath(); g.arc(x + s * 3, y, R, 0, TAU); g.fill();
      sheet(g, ell(x + s * 3, y, 8 + 4 * k, 9 + 5 * k), '#ffe584'); return; }
    sheet(g, ell(x + s * 1, y, 6.5, 8), o.skin, { a: .15 }); g.fillStyle = 'rgba(214,120,96,.5)'; g.beginPath(); g.ellipse(x + s * 1.5, y, 3, 4.4, 0, 0, TAU); g.fill();
  }
  function bigHand(g, x, y, r, skin) {
    for (let i = 0; i < 4; i++) capsule(g, x + (i - 1.5) * r * .45, y - r * .3, x + (i - 1.5) * r * .56, y - r * (1.45 + (i === 1 || i === 2 ? .22 : 0)), r * .44, skin);
    capsule(g, x - r * .5, y + r * .15, x - r * 1.25, y - r * .4, r * .46, skin);
    sheet(g, ell(x, y, r, r * .95), skin); line(g, 'rgba(190,110,80,.55)', Math.max(1, r * .07), h => { h.arc(x - r * .2, y + r * .15, r * .5, -1.1, .9); h.moveTo(x - r * .6, y - r * .3); h.quadraticCurveTo(x, y - r * .05, x + r * .6, y - r * .4); });
  }
  function foot(g, x, y, k, o, back) {
    if (k > .02) {
      const W = 12 + 38 * k, c = back ? dk(o.skin, .1) : o.skin;
      sheet(g, blob([[x - 9, y - 8 - 5 * k], [x + 8, y - 10 - 6 * k], [x + W * .8, y - 9], [x + W, y - 2], [x + W * .6, y + 1], [x - 12 - 10 * k, y + 1]]), c);
      for (let i = 0; i < 5; i++) sheet(g, ell(x + W * (.42 + i * .13) + 3, y - 3.5 - i * .5, 3 + 2.2 * k, 3.6 + 1.2 * k), lt(c, .1), { a: .12, edge: .8 });
    } else { sheet(g, blob([[x - 8, y - 9], [x + 5, y - 9], [x + 13, y - 7], [x + 11, y], [x - 9, y]]), o.shoe || '#e9e2d2', { a: .16 }); g.fillStyle = o.shoe2 || C.red; g.beginPath(); g.ellipse(x + 8, y - 5, 3, 2.2, 0, 0, TAU); g.fill(); }
  }
  function kimchi(g, p, o) {
    const t = p.t || 0, w = Math.sin((p.walk || 0) * 1.3) * 3;
    for (let i = 0; i < 6; i++) { const y = -4 - i * 3.6, a = i % 2 ? 1 : -1;
      line(g, ['#d8e2b4', '#4d8b43', '#6ba84f', '#e4ead0', '#3f7a3c', '#7fb858'][i], 8, h => { h.moveTo(-40 - i * 2 * a, y + w * .4 * a); h.bezierCurveTo(-16, y - 6 * a + w, 14, y + 6 * a - w, 46 + i * 3 * a, y + w * .5); }); }
    g.fillStyle = 'rgba(200,52,32,.85)'; const r = rnd(7); for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(-36 + r() * 74, -3 - r() * 22, 1.6 + r() * 3, 1.2 + r() * 1.6, r() * 3, 0, TAU); g.fill(); }
    g.save(); g.translate(26, -15); g.scale(.62, .5); g.rotate(.06); sheet(g, blob(HEAD), mix(o.skin, '#d98a62', .35), { a: .2 }); hairFront(g, o); eyes(g, { ...p, mood: 'sad', blink: .55 }, 1); mouth(g, { mood: 'sad' }, 12); hat(g, { ...o, hat: 0, _t: t }); g.restore();
  }
  function person(g, x, y, o, p = {}) {
    const f = Object.assign({ feet: 0, hand: 0, mouth: 0, ear: 0, light: 0, neck: 0, nose: 0, face: 0, gourd: 0, kimchi: 0 }, p.fx), t = p.t || 0, s = (o.scale || 1) * (p.scale || 1);
    g.save(); g.translate(x, y); g.scale((p.dir || 1) * s, s);
    if (f.kimchi > .5) { const k = f.kimchi; g.scale(1.15, .4 + .6 * k); kimchi(g, p, o); g.restore(); return; }
    if (f.kimchi > 0) g.scale(1 + f.kimchi * .5, 1 - f.kimchi);
    const w = p.walk || 0, sw = p.moving ? Math.sin(w) : 0, bob = p.moving ? Math.abs(Math.cos(w)) * 2.4 : Math.sin(t * 2.2) * .9, air = p.air;
    const sq = p.squash || 0; g.scale(1 + sq * .18, 1 - sq * .18);
    const L = air ? 7 : 0, by = -14 - bob, skirt = o.skirt;
    // 뒤쪽 팔
    const aS = air ? -1.1 : sw * .8;
    const arm = (sx, a, back) => { if (f.hand > .02) a = a * (1 - f.hand) + (back ? -1.75 : p.slap ? 1.5 : 1.75) * f.hand; const ax = sx, ay = by - 27, ex = ax + Math.sin(a) * 18, ey = ay + Math.cos(a) * 18; capsule(g, ax, ay, ex, ey, 12, back ? dk(o.top, .16) : o.top); sheet(g, ell(ex + Math.sin(a) * 1.5, ey + Math.cos(a) * 1.5, 6.6, 5.2, -a), o.cuff || C.white, { a: 0 });
      const hx = ex + Math.sin(a) * 6, hy = ey + Math.cos(a) * 6; if (f.hand > .02) { g.save(); g.translate(hx, hy); g.rotate((back ? -1 : 1) * (p.slap && !back ? 1.35 : .32)); bigHand(g, 0, -4 * f.hand, 5 + 20 * f.hand * (back ? .55 : 1), o.skin); g.restore(); } else sheet(g, ell(hx, hy, 5.2), o.skin, { a: .15 }); };
    arm(-11, -.35 - aS * .9, true);
    // 다리와 발
    const lx = [-7 - sw * 9, 8 + sw * 9], ly = [air ? -4 : Math.max(0, -Math.cos(w)) * (p.moving ? 6 : 0), air ? -L : Math.max(0, Math.cos(w)) * (p.moving ? 6 : 0)];
    for (const i of [0, 1]) { capsule(g, [-7, 7][i], by - 6, lx[i], -9 - ly[i], skirt ? 8 : 13, i ? o.bottom : dk(o.bottom, .14)); if (f.feet > .02 && !i && !p.moving) { g.save(); g.translate(lx[i], -ly[i]); g.scale(-1, 1); foot(g, 0, 0, f.feet, o, true); g.restore(); } else foot(g, lx[i], -ly[i], f.feet, o, !i); }
    // 몸
    if (skirt) { sheet(g, blob([[-14, by - 20], [14, by - 20], [25, by + 5], [23, by + 9], [0, by + 11], [-23, by + 9], [-25, by + 5]]), o.bottom); line(g, dk(o.bottom, .16), 1.6, h => { for (const i of [-12, -3, 6, 14]) { h.moveTo(i * .5, by - 14); h.lineTo(i, by + 7); } }); }
    sheet(g, blob([[-15, by - 33], [15, by - 33], [18, by - 14], [16, by + (skirt ? -14 : 1)], [-16, by + (skirt ? -14 : 1)], [-18, by - 14]]), o.top);
    if (o.vest) sheet(g, blob([[-15, by - 32], [-5, by - 32], [-2, by - 16], [-3, by + 1], [-17, by + 1], [-18, by - 14]]), o.vest, { a: .12 }), sheet(g, blob([[15, by - 32], [8, by - 32], [6, by - 16], [7, by + 1], [17, by + 1], [18, by - 14]]), o.vest, { a: .12 });
    line(g, C.white, 4, h => { h.moveTo(-8, by - 35); h.lineTo(4, by - 20); h.moveTo(12, by - 35); h.lineTo(3, by - 21); });
    sheet(g, poly([[2, by - 21], [8, by - 23], [15, by - 5], [9, by - 6]]), o.tie || C.red, { a: .12, edge: .8 }); sheet(g, poly([[1, by - 21], [5, by - 20], [2, by - 3], [-3, by - 6]]), dk(o.tie || C.red, .1), { a: .12, edge: .8 });
    if (o.pouch) { line(g, C.gold, 2, h => { h.moveTo(-13, by - 31); h.lineTo(13, by - 4); }); sheet(g, blob([[10, by - 8], [19, by - 8], [23, by + 5], [14, by + 10], [6, by + 4]]), C.gold); }
    // 머리
    const nk = f.neck * 92; let hy = by - 56 - nk; const droop = f.mouth * 7;
    if (nk > 1) { const nw = Math.sin(t * 3) * 4 * f.neck; sheet(g, h => { h.moveTo(-6, by - 32); h.bezierCurveTo(-6 + nw, by - 50 - nk * .3, -6 - nw, by - 40 - nk * .7, -6, hy + 14); h.lineTo(8, hy + 14); h.bezierCurveTo(8 - nw, by - 40 - nk * .7, 8 + nw, by - 50 - nk * .3, 8, by - 32); h.closePath(); }, o.skin); }
    const headF = () => { g.save(); g.translate(1, hy + droop); g.rotate((p.tilt || 0) + f.mouth * .06 + (air && !p.fly ? (p.vy || 0) * .00012 : 0));
    hairBack(g, o); ear(g, -1, o, f, t); ear(g, 1, o, f, t);
    if (f.face > .02) for (let i = 7; i > 0; i--) { g.save(); g.translate(-i * 5 * f.face, 0); sheet(g, blob(HEAD), i % 2 ? dk(o.skin, .16) : lt(o.skin, .12), { a: .1 }); g.restore(); }
    sheet(g, blob(HEAD), o.skin);
    if (o.age) line(g, 'rgba(160,90,60,.45)', 1.4, h => { h.moveTo(-20, 12); h.quadraticCurveTo(-17, 15, -18, 19); h.moveTo(25, 12); h.quadraticCurveTo(22, 15, 23, 19); h.moveTo(-5, -20); h.quadraticCurveTo(3, -22, 11, -20); });
    hairFront(g, o); eyes(g, { ...p, brow: o.brow }, 1);
    if (f.nose > .02) { const k = f.nose, H = 14 + 88 * k, c = lt(o.skin, .08); // 콧대가 말 그대로 산처럼 솟음
      sheet(g, h => { h.moveTo(-11, 10); h.bezierCurveTo(-9, -8, -3, -H * .55, -2, -H + 8); h.quadraticCurveTo(3, -H - 8, 8, -H + 8); h.bezierCurveTo(9, -H * .55, 15, -8, 17, 10); h.quadraticCurveTo(12, 17, 3, 14); h.quadraticCurveTo(-6, 17, -11, 10); }, c, { sx: 3, sy: 4, a: .3 });
      sheet(g, h => { h.moveTo(4, -H + 2); h.bezierCurveTo(9, -H * .5, 15, -8, 16, 10); h.quadraticCurveTo(10, 13, 6, 10); h.closePath(); }, dk(o.skin, .12), { a: 0, edge: 0 }); g.fillStyle = '#a8674a'; for (const q of [-2.5, 8.5]) { g.beginPath(); g.ellipse(q, 9.5, 2.6, 1.8, 0, 0, TAU); g.fill(); } }
    else { g.fillStyle = 'rgba(206,120,92,.75)'; g.beginPath(); g.ellipse(4, 7.5, 2.6, 1.8, 0, 0, TAU); g.fill(); }
    if (o.beard) sheet(g, blob([[-20, 12], [-10, 10], [3, 13], [16, 10], [25, 12], [20, 30], [3, 48], [-14, 30]]), o.beard, { a: .16 });
    if (f.mouth > .02) { const k = f.mouth; sheet(g, blob([[-19 * k + 3, 13], [3, 10], [19 * k + 3, 13], [27 * k + 3, 14 + 26 * k], [3, 16 + 29 * k], [-27 * k + 3, 14 + 26 * k]]), '#4c5258'); g.fillStyle = '#6d757c'; g.beginPath(); g.ellipse(3, 16 + 3 * k, 10 * k, 2.4 * k, 0, 0, TAU); g.fill(); line(g, '#2e3338', 2.4, h => { h.moveTo(3 - 11 * k, 13 + 12 * k); h.quadraticCurveTo(3, 10 + 12 * k, 3 + 11 * k, 13 + 12 * k); }); }
    else mouth(g, p, o.beard ? 17 : 15);
    if (f.gourd > .02) { const k = f.gourd; g.save(); g.translate(0, -16 - (1 - k) * 90); sheet(g, h => { h.moveTo(-42, 8); h.bezierCurveTo(-46, -46, 46, -46, 42, 8); h.quadraticCurveTo(0, 18, -42, 8); }, '#d6a044'); line(g, '#b57f2c', 2, h => { h.moveTo(-20, 8); h.quadraticCurveTo(-24, -22, -6, -30); h.moveTo(20, 8); h.quadraticCurveTo(24, -22, 6, -30); }); sheet(g, ell(0, 9, 42, 5), '#f0d08a', { a: 0 }); g.restore(); }
    hat(g, { ...o, sprout: o.sprout && !(f.gourd > .5), _t: t }); g.restore(); };
    const front = () => arm(11, .35 + aS * .9 + (p.wave ? 2.2 + Math.sin(t * 9) * .3 : 0), false);
    if (f.mouth > .1) { front(); headF(); } else { headF(); front(); }
    g.restore();
  }

  /* 나오는 사람들 */
  const K = '#2b2622';
  const CAST = {
    madi:   { name: '마디', hair: K, style: 'bob', skin: C.skin, top: '#f1c04b', vest: '#23588a', bottom: '#eee6d3', tie: C.red, pouch: 1, sprout: 1 },
    dani:   { name: '단이', hair: '#3a2a20', style: 'braid', skin: '#f3c6a2', top: '#f0a3a0', bottom: '#4d8f86', skirt: 1, tie: '#f6f4ec' },
    seller: { name: '보부상 아저씨', hair: K, style: 'topknot', skin: '#e9b78f', top: '#7ba79b', bottom: '#d9cfb8', hat: 'band', beard: 0, tie: '#355', scale: 1.12 },
    cook:   { name: '국밥집 아주머니', hair: K, style: 'bun', skin: '#f1c29c', top: '#f4ead2', bottom: '#b8382f', skirt: 1, hat: 'scarf', scale: 1.14 },
    scholar:{ name: '훈장님', hair: '#4a4a4c', style: 'topknot', skin: '#eec39f', top: '#eef0ec', bottom: '#dfe2dc', hat: 'gat', beard: '#d9dadb', age: 1, brow: '#8a8a8a', tie: '#7a8a94', scale: 1.14 },
    farmer: { name: '농부 아저씨', hair: K, style: 'topknot', skin: '#d99c70', top: '#e7dfc7', bottom: '#5c6f86', hat: 'straw', tie: '#5c6f86', scale: 1.12 },
    guard:  { name: '문지기', hair: K, style: 'topknot', skin: '#e4af86', top: '#274a72', vest: '#b8382f', bottom: '#e7dfc7', hat: 'gat', scale: 1.16 },
    sis:    { name: '줄타기 언니', hair: '#2a2024', style: 'braid', skin: '#f2c5a0', top: '#4a6fa8', bottom: '#f0d27a', tie: C.red, scale: 1.08 },
    boy:    { name: '돌이', hair: '#33261d', style: 'boy', skin: '#edb98f', top: '#8fb86a', bottom: '#e7dfc7', tie: '#355', scale: .94 },
    miner:  { name: '굴 파는 아저씨', hair: K, style: 'topknot', skin: '#cf9468', top: '#6d5a4c', bottom: '#4a4440', hat: 'band', hatc: '#c9b48a', scale: 1.12 },
    granny: { name: '방앗간 할머니', hair: '#dcdcd8', style: 'bun', skin: '#f0c8a6', top: '#8d6aa0', bottom: '#5b5f86', skirt: 1, age: 1, brow: '#b9b9b5', tie: C.gold, scale: 1.02 },
    tellF:  { name: '이야기꾼', hair: '#8c8c8c', style: 'topknot', skin: '#ecbf97', top: '#c47a3a', bottom: '#e7dfc7', beard: '#c9c9c7', age: 1, brow: '#8a8a8a', scale: 1.08 },
  };

  /* ───────── 짐승과 도깨비 ───────── */
  function puff(g, x, y, r, p = {}) { // 헛소문
    const t = p.t || 0, c = p.c || '#4a3f63', n = 9, pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .3, k = r * (1.12 + .1 * Math.sin(t * 4 + i * 2)); pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k * .9]); }
    for (let i = 0; i < 3; i++) sheet(g, ell(x + r * (.8 + i * .42) * -(p.dir || 1), y + r * (.5 + i * .22) + Math.sin(t * 4 + i) * 2, r * (.32 - i * .08)), lt(c, .1 + i * .1), { a: .15 });
    sheet(g, blob(pts), c); sheet(g, blob(pts.map(q => [x + (q[0] - x) * .7 - r * .06, y + (q[1] - y) * .66 - r * .1])), lt(c, .1), { a: 0, edge: 0 });
    const d = (p.dir || 1) * r * .12;
    if (p.stun) line(g, '#fff', r * .1, h => { for (const s of [-1, 1]) { const ex = x + d + s * r * .34, ey = y - r * .15; h.moveTo(ex - r * .12, ey - r * .12); h.lineTo(ex + r * .12, ey + r * .12); h.moveTo(ex + r * .12, ey - r * .12); h.lineTo(ex - r * .12, ey + r * .12); } });
    else for (const s of [-1, 1]) { g.fillStyle = '#fbf6e6'; g.beginPath(); g.ellipse(x + d + s * r * .34, y - r * .16, r * .2, r * .24, 0, 0, TAU); g.fill(); g.fillStyle = C.ink; g.beginPath(); g.arc(x + d * 1.7 + s * r * .34, y - r * .12, r * .1, 0, TAU); g.fill();
      line(g, dk(c, .5), r * .09, h => { h.moveTo(x + d + s * r * .56, y - r * .54); h.lineTo(x + d + s * r * .16, y - r * .38); }); }
    const m = p.stun ? .1 : .18 + .12 * Math.abs(Math.sin(t * 7)); g.fillStyle = '#c8433b'; g.beginPath(); g.ellipse(x + d, y + r * .36, r * .36, r * m, 0, 0, TAU); g.fill(); g.fillStyle = '#fbf6e6'; g.fillRect(x + d - r * .2, y + r * (.36 - m), r * .16, r * .1); g.fillRect(x + d + r * .06, y + r * (.36 - m), r * .16, r * .1);
  }
  function spitter(g, x, y, p = {}) { // 입방정: 땅에서 솟은 입
    const t = p.t || 0, w = Math.sin(t * 2.4) * 5, o = p.stun ? .1 : p.open || 0, d = p.dir || 1, c = '#c94f5a';
    line(g, '#3f6a4a', 13, h => { h.moveTo(x, y + 4); h.quadraticCurveTo(x - w * 2, y - 30, x + w, y - 48); });
    for (const q of [-1, 1]) sheet(g, h => { h.moveTo(x, y - 4); h.quadraticCurveTo(x + q * 24, y - 34, x + q * 46, y - 12); h.quadraticCurveTo(x + q * 24, y - 2, x, y - 4); }, q < 0 ? '#4d8558' : '#6aa06a');
    g.save(); g.translate(x + w, y - 66); g.scale(d, 1); g.rotate(-.12 - o * .18);
    sheet(g, blob([[-30, -14], [-12, -30], [12, -28], [34, -12 - o * 12], [30, 8], [12, 24 + o * 8], [-14, 24], [-31, 10]]), dk(c, .12));
    sheet(g, blob([[-18, 0], [0, -8 - o * 10], [34, -6 - o * 14], [36, 6 + o * 12], [2, 8 + o * 12]]), '#5a1f2c', { a: 0 });
    if (o > .3) { g.fillStyle = '#fbf6e6'; for (const q of [2, 12, 22]) g.fillRect(q, -7 - o * 11, 7, 7); sheet(g, ell(14, 6 + o * 6, 14, 6), '#ef8d8d', { a: 0, edge: 0 }); }
    sheet(g, blob([[-20, -4], [-2, -20 - o * 8], [16, -14 - o * 13], [38, -16 - o * 14], [40, -5 - o * 13], [4, -5 - o * 10]]), lt(c, .12), { a: .1 });
    sheet(g, blob([[-18, 4], [4, 6 + o * 10], [40, 5 + o * 12], [34, 17 + o * 13], [2, 19 + o * 13]]), lt(c, .12), { a: .1 });
    for (const q of [[-14, -27], [4, -31]]) { if (p.stun) line(g, C.ink, 2.4, h => { h.moveTo(q[0] - 4, q[1] - 4); h.lineTo(q[0] + 4, q[1] + 4); h.moveTo(q[0] + 4, q[1] - 4); h.lineTo(q[0] - 4, q[1] + 4); }); else { sheet(g, ell(q[0], q[1], 8), '#fff7dd', { a: .1 }); g.fillStyle = C.ink; g.beginPath(); g.arc(q[0] + 2.5, q[1] + 1, 3.6, 0, TAU); g.fill(); } }
    g.restore();
  }
  function tiger(g, x, y, s, p = {}) { // 민화 호랑이
    const t = p.t || 0, w = p.run ? Math.sin(t * 16) : 0; g.save(); g.translate(x, y); g.scale(s * (p.dir || 1), s);
    const O = '#e59a35', L = '#fbeed2', S = '#33291f';
    line(g, dk(O, .1), 17, h => { h.moveTo(-88, -66); h.bezierCurveTo(-130, -70, -118, -130 + w * 8, -92, -124); }); line(g, S, 5, h => { for (const i of [[-112, -84], [-116, -102], [-106, -120]]) { h.moveTo(i[0] - 8, i[1]); h.lineTo(i[0] + 8, i[1] - 3); } });
    for (const [lx, q, b] of [[-66, w, 1], [44, -w, 1], [-46, -w, 0], [62, w, 0]]) { const c = b ? dk(O, .16) : O; capsule(g, lx, -44, lx + q * 24, -12, 27, c); sheet(g, ell(lx + q * 24 + 6, -8, 18, 10), L); }
    sheet(g, blob([[-94, -60], [-76, -100], [-10, -98], [54, -106], [78, -70], [60, -36], [-60, -34]]), O);
    sheet(g, blob([[-60, -46], [0, -52], [54, -46], [40, -33], [-44, -32]]), L, { a: 0, edge: 0 });
    line(g, S, 7, h => { for (let i = 0; i < 6; i++) { const q = -74 + i * 21; h.moveTo(q, -95 + (i ? 0 : 8)); h.quadraticCurveTo(q + 9, -80, q + 2, -64); } });
    g.translate(72, -104); g.rotate(p.roar ? -.12 : Math.sin(t * 2) * .03);
    for (const q of [-1, 1]) { sheet(g, ell(q * 34, -36, 14), O); sheet(g, ell(q * 34, -34, 7), S, { a: 0, edge: 0 }); }
    sheet(g, blob([[-48, -30], [-54, 8], [-32, 34], [0, 42], [32, 34], [54, 8], [48, -30], [0, -46]]), O);
    sheet(g, blob([[-34, 12], [-14, 6], [0, 10], [14, 6], [34, 12], [26, 34], [0, 41], [-26, 34]]), L, { a: 0 });
    line(g, S, 5, h => { h.moveTo(0, -41); h.lineTo(0, -24); h.moveTo(-14, -40); h.quadraticCurveTo(-11, -30, -13, -24); h.moveTo(14, -40); h.quadraticCurveTo(11, -30, 13, -24); for (const q of [-1, 1]) { h.moveTo(q * 52, -4); h.lineTo(q * 39, 0); h.moveTo(q * 50, 9); h.lineTo(q * 38, 9); } });
    for (const q of [-1, 1]) { sheet(g, ell(q * 19, -9, 13, 12), '#fff7c9', { a: .1 }); g.fillStyle = S; g.beginPath(); g.arc(q * 17 + 2, -8, 5.5, 0, TAU); g.fill(); line(g, S, 4, h => { h.moveTo(q * 31, -25); h.quadraticCurveTo(q * 19, -29, q * 9, -21); }); }
    sheet(g, blob([[-10, 6], [10, 6], [5, 15], [-5, 15]]), '#c65a4a', { a: 0 });
    if (p.roar) { sheet(g, blob([[-20, 19], [20, 19], [16, 42], [0, 48], [-16, 42]]), '#8d2b28', { a: 0 }); g.fillStyle = '#fff'; for (const q of [-13, 9]) { g.beginPath(); g.moveTo(q, 21); g.lineTo(q + 6, 21); g.lineTo(q + 3, 31); g.fill(); } }
    else line(g, S, 3, h => { h.moveTo(-14, 24); h.quadraticCurveTo(-7, 30, 0, 18); h.quadraticCurveTo(7, 30, 14, 24); });
    line(g, '#fff', 1.6, h => { for (const q of [-1, 1]) for (const i of [0, 1]) { h.moveTo(q * 24, 20 + i * 5); h.lineTo(q * 62, 14 + i * 12); } });
    g.restore();
  }
  function horse(g, x, y, s, p = {}) { // 발 없는 말. pretty면 고운 말
    const t = p.t || 0, P = p.pretty, B = P ? '#f3e8da' : '#5a4d78', M = P ? '#c4574b' : '#2f2845', w = Math.sin(t * (p.run ? 13 : 3)) * (p.run ? 1 : .25);
    g.save(); g.translate(x, y + (P ? 0 : p.stun ? 26 : -14 + Math.sin(t * 3) * 6)); g.scale(s * (p.dir || 1), s); if (p.stun) g.rotate(Math.sin(t * 5) * .03 + .05);
    line(g, M, 13, h => { h.moveTo(-74, -90); h.bezierCurveTo(-112, -98, -104, -52 + w * 14, -134, -48 + w * 20); }); line(g, lt(M, .15), 6, h => { h.moveTo(-76, -88); h.bezierCurveTo(-106, -84, -96, -42 + w * 14, -118, -34 + w * 18); });
    for (const [lx, q, b] of [[-52, w, 1], [40, -w, 1], [-36, -w, 0], [56, w, 0]]) { const c = b ? dk(B, .15) : B; capsule(g, lx, -58, lx + q * 20, -32, 19, c);
      if (P) { capsule(g, lx + q * 20, -32, lx + q * 28, -8, 13, c); sheet(g, rr(lx + q * 28 - 9, -9, 20, 10, 4), '#4a3a30'); }
      else for (let i = 0; i < 3; i++) sheet(g, ell(lx + q * (22 + i * 7) - i * 7, -20 + i * 9, 9 - i * 2.4), lt(B, .15 + i * .15), { a: .1, edge: .6 }); }
    sheet(g, blob([[-84, -78], [-60, -112], [0, -104], [56, -114], [76, -84], [52, -52], [-56, -50]]), B);
    sheet(g, blob([[40, -106], [58, -150], [70, -172], [98, -164], [88, -122], [74, -78], [52, -72]]), B);
    for (let i = 0; i < 6; i++) sheet(g, ell(48 + i * 4.5 - w * 4, -92 - i * 15, 14, 9, -.9), i % 2 ? M : lt(M, .12), { a: .15 });
    sheet(g, blob([[64, -176], [92, -184], [124, -160], [148, -138], [138, -122], [112, -126], [84, -138]]), B);
    sheet(g, poly([[72, -176], [74, -202], [88, -180]]), B); sheet(g, blob([[126, -146], [148, -140], [140, -122], [122, -128]]), lt(B, .25), { a: 0 });
    g.fillStyle = '#fbf6e6'; g.beginPath(); g.ellipse(100, -161, 8.5, 8, 0, 0, TAU); g.fill(); if (p.stun) line(g, C.ink, 3, h => { h.moveTo(96, -165); h.lineTo(104, -157); h.moveTo(104, -165); h.lineTo(96, -157); }); else { g.fillStyle = P ? C.ink : '#c8433b'; g.beginPath(); g.arc(102, -160, 4.6, 0, TAU); g.fill(); } if (!P) line(g, M, 5, h => { h.moveTo(88, -174); h.lineTo(110, -166); });
    line(g, P ? '#a04a3f' : '#c8433b', 3, h => { h.moveTo(140, -127); h.quadraticCurveTo(128, -122 + (p.talk || 0) * 8, 118, -131); });
    if (P) { sheet(g, blob([[-30, -110], [24, -108], [30, -78], [-30, -76]]), C.red); sheet(g, rr(-24, -86, 46, 7, 3), C.gold); sheet(g, ell(-1, -97, 6), C.gold); for (let i = 0; i < 4; i++) sheet(g, ell(60 + i * 5, -88 - i * 18, 5), [C.gold, '#f4a6a0'][i % 2]); }
    g.restore();
  }
  function frog(g, x, y, s, p = {}) {
    const t = p.t || 0, c = '#6a9f3f', b = Math.sin(t * 2.4) * 2; g.save(); g.translate(x, y); g.scale(s * (p.dir || 1), s);
    for (const q of [-1, 1]) { sheet(g, ell(q * 50, -22, 30, 23), dk(c, .12)); sheet(g, blob([[q * 34, -8], [q * 82, -9], [q * 88, 0], [q * 30, 0]]), c); }
    sheet(g, blob([[-58, -30], [-52, -82], [0, -100 - b], [52, -82], [58, -30], [30, -4], [-30, -4]]), c); sheet(g, blob([[-40, -28], [-34, -54], [0, -60 - b], [34, -54], [40, -28], [0, -4]]), '#e8e6a8', { a: 0 });
    for (const q of [-1, 1]) { sheet(g, ell(q * 30, -96 - b, 18), c); g.fillStyle = '#fdf8d8'; g.beginPath(); g.arc(q * 30, -97 - b, 12, 0, TAU); g.fill(); g.fillStyle = C.ink; g.beginPath(); g.ellipse(q * 30 + 2, -96 - b, 8, 4.4, 0, 0, TAU); g.fill(); }
    line(g, '#3f6a28', 4, h => { h.moveTo(-32, -68 - b); h.quadraticCurveTo(0, -54 - b, 32, -68 - b); });
    sheet(g, ell(0, -114 - b, 44, 7), '#2c2f36'); sheet(g, poly([[-17, -116 - b], [-14, -142 - b], [14, -142 - b], [17, -116 - b]]), '#363a43'); g.restore();
  }
  function tadpole(g, x, y, p = {}) { const w = Math.sin((p.t || 0) * 12) * 6; line(g, '#3a4a3a', 7, h => { h.moveTo(x - 6, y - 12); h.quadraticCurveTo(x - 20, y - 12 + w, x - 32, y - 12 - w); }); sheet(g, ell(x + 2, y - 12, 14, 11), '#3a4a3a'); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 8, y - 15, 3.6, 0, TAU); g.fill(); g.fillStyle = C.ink; g.beginPath(); g.arc(x + 9, y - 15, 1.8, 0, TAU); g.fill(); }
  function monkey(g, x, y, s, p = {}) {
    const t = p.t || 0; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(p.rot || 0); const c = '#9a6a42';
    line(g, dk(c, .1), 7, h => { h.moveTo(-14, -14); h.bezierCurveTo(-44, -8, -48, -44, -30, -46 + Math.sin(t * 3) * 4); });
    for (const q of [-1, 1]) { capsule(g, q * 10, -12, q * 16, -2, 12, c); capsule(g, q * 14, -34, q * (p.fall ? 32 : 22), p.fall ? -56 : -16, 9, c); }
    sheet(g, ell(0, -24, 18, 20), c); sheet(g, ell(0, -21, 11, 13), '#e9c79c', { a: 0 }); for (const q of [-1, 1]) sheet(g, ell(q * 21, -56, 8), '#e9c79c');
    sheet(g, ell(0, -56, 21, 19), c); sheet(g, blob([[-15, -62], [-6, -66], [0, -62], [6, -66], [15, -62], [14, -46], [0, -40], [-14, -46]]), '#f0cfa6', { a: 0 });
    if (p.fall) line(g, C.ink, 2.4, h => { for (const q of [-1, 1]) { h.moveTo(q * 7 - 3, -60); h.lineTo(q * 7 + 3, -54); h.moveTo(q * 7 + 3, -60); h.lineTo(q * 7 - 3, -54); } }); else { g.fillStyle = C.ink; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * 7, -57, 2.6, 3.6, 0, 0, TAU); g.fill(); } }
    line(g, '#8a3b34', 2.2, h => { h.moveTo(-5, -48); h.quadraticCurveTo(0, p.fall ? -52 : -44, 5, -48); }); g.restore();
  }
  function magpie(g, x, y, s, p = {}) { const t = p.t || 0, w = p.fly ? Math.sin(t * 22) * .8 : .15; g.save(); g.translate(x, y); g.scale(s * (p.dir || 1), s);
    sheet(g, poly([[-10, -8], [-40, -2], [-38, 5], [-6, 2]]), '#24304a'); sheet(g, blob([[-16, -10], [0, -18], [16, -12], [12, 4], [-8, 6]]), '#f7f4ec'); sheet(g, ell(12, -16, 10), '#24262e');
    sheet(g, poly([[20, -18], [31, -14], [20, -12]]), '#e8a93a', { a: .1 }); g.fillStyle = '#fff'; g.beginPath(); g.arc(14, -18, 2.6, 0, TAU); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(15, -18, 1.3, 0, TAU); g.fill();
    g.translate(-2, -10); g.rotate(-w); sheet(g, blob([[4, 0], [-8, -6], [-30, -2], [-20, 9], [0, 8]]), '#2c4a78'); g.restore(); }
  function mouse(g, x, y, s, p = {}) { const t = p.t || 0; g.save(); g.translate(x, y); g.scale(s * (p.dir || 1), s); line(g, '#c98f86', 3, h => { h.moveTo(-14, -5); h.quadraticCurveTo(-30, -2 + Math.sin(t * 4) * 3, -36, -14); });
    sheet(g, blob([[-18, -2], [-14, -20], [6, -22], [18, -12], [14, 0]]), '#8f8a92'); sheet(g, ell(8, -25, 8), '#8f8a92'); sheet(g, ell(8, -25, 5), '#e4aaa0', { a: 0 }); sheet(g, blob([[2, -22], [16, -22], [30, -10], [16, -4], [2, -6]]), '#9d98a0', { a: .1 }); g.fillStyle = C.ink; g.beginPath(); g.arc(16, -15, 2.4, 0, TAU); g.fill(); g.fillStyle = '#d2766c'; g.beginPath(); g.arc(29, -11, 2.6, 0, TAU); g.fill(); g.restore(); }
  function goblin(g, x, y, s, p = {}) { const t = p.t || 0, c = p.c || '#4b7fa0'; g.save(); g.translate(x, y + Math.abs(Math.sin(t * 4 + x)) * -5); g.scale(s, s);
    capsule(g, 24, -34, 44, -66, 10, c); sheet(g, blob([[34, -62], [40, -100], [58, -104], [62, -92], [52, -60]]), '#8a5a3a'); for (const q of [[45, -90], [54, -82], [46, -74]]) sheet(g, ell(q[0], q[1], 3), '#d9b46a', { a: 0 });
    for (const q of [-1, 1]) { capsule(g, q * 11, -16, q * 12, -5, 14, c); sheet(g, ell(q * 14, -3, 11, 5), dk(c, .2)); }
    capsule(g, -24, -36, -34, -18, 10, c); sheet(g, blob([[-26, -46], [26, -46], [30, -14], [0, -8], [-30, -14]]), c); sheet(g, blob([[-29, -22], [29, -22], [27, -8], [0, -5], [-27, -8]]), '#d8a03c'); line(g, '#7a4a20', 3, h => { for (const i of [-18, -4, 10, 20]) { h.moveTo(i, -20); h.lineTo(i + 3, -11); } });
    sheet(g, blob([[-32, -60], [-30, -92], [0, -102], [30, -92], [32, -60], [0, -46]]), lt(c, .08)); sheet(g, poly([[-6, -98], [0, -122], [7, -98]]), '#f0dfb4');
    for (const q of [-1, 1]) { g.fillStyle = '#fff7c9'; g.beginPath(); g.arc(q * 12, -78, 8, 0, TAU); g.fill(); g.fillStyle = C.ink; g.beginPath(); g.arc(q * 12 + (p.scare ? Math.sin(t * 30) * 2 : -2), -77, 3.4, 0, TAU); g.fill(); line(g, dk(c, .5), 4, h => { h.moveTo(q * 22, p.scare ? -86 : -92); h.lineTo(q * 5, p.scare ? -92 : -86); }); }
    g.fillStyle = '#7d2a28'; g.beginPath(); g.ellipse(0, -60, 13, p.scare ? 9 : 5, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-9, -63); g.lineTo(-3, -63); g.lineTo(-6, -54); g.moveTo(9, -63); g.lineTo(3, -63); g.lineTo(6, -54); g.fill(); g.restore(); }
  function jangseung(g, x, y, c, txt, p = {}) { g.save(); g.translate(x, y); const t = p.t || 0, w = p.shake ? Math.sin(t * 40) * 2 : 0; g.translate(w, 0);
    sheet(g, rr(-32, -210, 64, 214, 12), '#a5713f', { sx: 5, sy: 5 }); line(g, 'rgba(90,50,20,.35)', 2, h => { for (const i of [-20, -6, 11, 22]) { h.moveTo(i, -88); h.quadraticCurveTo(i + 5, -50, i - 2, 0); } });
    sheet(g, blob([[-36, -196], [-30, -226], [0, -240], [30, -226], [36, -196]]), c); sheet(g, ell(0, -240, 9), C.gold); for (const q of [-1, 1]) { sheet(g, ell(q * 14, -172, 13, 14), '#fff8e0'); g.fillStyle = C.ink; g.beginPath(); g.arc(q * 13, -170, 6, 0, TAU); g.fill(); line(g, C.ink, 7, h => { h.moveTo(q * 29, -194); h.quadraticCurveTo(q * 14, -200, q * 4, -187); }); }
    sheet(g, blob([[-9, -168], [9, -168], [15, -146], [0, -140], [-15, -146]]), '#c4854c'); const o = (p.talk || 0) * 9; sheet(g, rr(-23, -133, 46, 16 + o, 7), '#8d2b28', { a: 0 }); g.fillStyle = '#fff'; for (let i = 0; i < 6; i++) g.fillRect(-19 + i * 6.6, -132, 5, 7);
    sheet(g, rr(-15, -104, 30, 96, 5), '#f6f4ec', { a: .15 }); g.fillStyle = C.ink; g.font = '18px MTitle'; g.textAlign = 'center'; g.textBaseline = 'middle'; [...txt].forEach((ch, i) => g.fillText(ch, 0, -92 + i * (84 / txt.length) + 4)); g.restore(); }

  /* ───────── 물건 ───────── */
  function plane(g, x, y, s, t = 0, dir = 1) { g.save(); g.translate(x, y + Math.sin(t * 5) * 3); g.scale(s * dir, s); g.rotate(-.05);
    sheet(g, poly([[-70, -8], [-92, -46], [-68, -44], [-44, -12]]), C.red); sheet(g, blob([[-84, -14], [-20, -26], [50, -24], [82, -6], [60, 18], [-30, 18]]), '#e9e2d2'); sheet(g, rr(-52, -6, 100, 7, 3), C.blue, { a: 0, edge: 0 });
    for (let i = 0; i < 4; i++) sheet(g, ell(-26 + i * 20, -10, 5), '#8fc4d8', { a: 0 }); sheet(g, poly([[-26, 4], [30, 4], [-2, 40], [-28, 40]]), C.gold); const k = Math.abs(Math.cos(t * 40)); sheet(g, ell(88, -4, 4, 6 + 28 * k), '#8a5a3a', { a: .1 }); sheet(g, ell(86, -4, 7), C.red); g.restore(); }
  function bucket(g, x, y, a) { g.save(); g.translate(x, y); g.rotate(a); sheet(g, poly([[-22, -24], [22, -24], [17, 20], [-17, 20]]), '#a87446'); g.fillStyle = '#6d4526'; g.fillRect(-21, -14, 42, 4); g.fillRect(-18, 8, 36, 4); sheet(g, ell(0, -24, 22, 5), '#8fd0e0', { a: 0 }); g.restore(); }
  function cart(g, x, y, s, t = 0) { const j = Math.sin(t * 34) * 3; g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.translate(0, j - 4); g.rotate(j * .012); sheet(g, poly([[-60, -58], [58, -58], [48, -26], [-52, -26]]), '#a87446'); line(g, '#7a4f2c', 3, h => { for (const i of [-34, -10, 14, 36]) { h.moveTo(i, -57); h.lineTo(i - 2, -27); } }); capsule(g, 48, -34, 104, -22, 7, '#8a5a3a'); g.restore();
    g.save(); g.translate(-6, -20); g.rotate(t * 7); sheet(g, ell(0, 0, 22), '#6d4526'); sheet(g, ell(0, 0, 15), '#d9b98a', { a: 0 }); line(g, '#6d4526', 4, h => { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; h.moveTo(Math.cos(a) * 18, Math.sin(a) * 18); h.lineTo(-Math.cos(a) * 18, -Math.sin(a) * 18); } }); g.restore(); g.restore(); }
  function boulder(g, x, y, w) { const r = rnd(5), n = 9, pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + .3, k = w * (.555 + r() * .045); pts.push([x + Math.cos(a) * k * 1.02, y + Math.sin(a) * k]); } sheet(g, blob(pts), '#8d9095', { sx: 4, sy: 5 }); sheet(g, blob(pts.map(q => [x + (q[0] - x) * .7 - w * .06, y + (q[1] - y) * .62 - w * .1])), '#a3a7aa', { a: 0, edge: 0 }); line(g, '#6d7176', 2.4, h => { h.moveTo(x + w * .1, y - w * .2); h.lineTo(x + w * .2, y); h.lineTo(x + w * .08, y + w * .14); }); sheet(g, ell(x - w * .2, y + w * .3, w * .1, w * .05), '#7d9a5a', { a: 0, edge: 0 }); }
  function fire(g, x, y, h, t) { const F = (k, c, o) => { const p = []; for (let i = 0; i < 7; i++) { const u = i / 6; p.push([x + (u - .5) * h * .8 * k, y - Math.sin(u * Math.PI) * h * k * (.8 + .2 * Math.sin(t * 9 + i * 1.7 + o)) * (i % 2 ? .72 : 1.12)]); } p.push([x, y + 4]); sheet(g, blob(p), c, { a: .1, edge: 1 }); };
    const q = g.createRadialGradient(x, y - h * .4, 5, x, y - h * .4, h * 1.2); q.addColorStop(0, 'rgba(255,170,60,.42)'); q.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = q; g.fillRect(x - h * 1.3, y - h * 1.7, h * 2.6, h * 2);
    for (const i of [-1, 1]) capsule(g, x - i * h * .3, y - 2, x + i * h * .3, y - 12, 10, '#6d4526'); F(1.1, '#cf3f2c', 0); F(.8, '#ee8a2f', 2); F(.48, '#ffd968', 4); }
  function coin(g, x, y, t) { const k = Math.max(.15, Math.abs(Math.cos(t * 2.6 + x * .01))); sheet(g, ell(x, y, 11 * k, 11), '#d9a13a', { a: .2 }); if (k > .4) { g.fillStyle = '#8a5c1c'; g.fillRect(x - 3 * k, y - 3, 6 * k, 6); } }
  function pouch(g, x, y, t, c = C.red) { y += Math.sin(t * 2.5) * 4; sheet(g, blob([[x - 15, y - 2], [x - 18, y + 15], [x, y + 21], [x + 18, y + 15], [x + 15, y - 2], [x, y - 8]]), c); sheet(g, blob([[x - 12, y - 4], [x - 14, y - 15], [x - 4, y - 12], [x + 4, y - 16], [x + 13, y - 14], [x + 12, y - 4]]), lt(c, .15)); capsule(g, x - 11, y - 4, x + 11, y - 4, 4, C.gold); sheet(g, ell(x, y + 9, 6), C.gold, { a: 0 }); }
  function pine(g, x, y, s, r = Math.random) { line(g, '#8b4a34', 13 * s, h => { h.moveTo(x, y + 6); h.bezierCurveTo(x - 24 * s, y - 60 * s, x + 32 * s, y - 95 * s, x + 4 * s, y - 165 * s); }); line(g, '#a9614a', 4 * s, h => { h.moveTo(x - 2 * s, y); h.bezierCurveTo(x - 26 * s, y - 60 * s, x + 28 * s, y - 95 * s, x + 2 * s, y - 160 * s); }); line(g, '#8b4a34', 6 * s, h => { h.moveTo(x + 8 * s, y - 90 * s); h.quadraticCurveTo(x + 40 * s, y - 100 * s, x + 58 * s, y - 120 * s); h.moveTo(x - 2 * s, y - 62 * s); h.quadraticCurveTo(x - 34 * s, y - 80 * s, x - 48 * s, y - 104 * s); });
    for (const [dx, dy, w] of [[-52, -106, 46], [60, -122, 44], [-18, -146, 50], [26, -168, 52], [2, -192, 36]]) { const c = mix('#2c6350', '#5f9468', r() * .5); sheet(g, k => { const X = x + dx * s, Y = y + dy * s, W = w * s; k.moveTo(X - W, Y + 8 * s); for (let i = 0; i < 4; i++) { const u = X - W + W * 2 * (i + .5) / 4; k.quadraticCurveTo(u - W * .16, Y - (i % 3 ? 26 : 17) * s, X - W + W * 2 * (i + 1) / 4, Y + (i < 3 ? -3 : 8) * s); } k.quadraticCurveTo(X, Y + 17 * s, X - W, Y + 8 * s); }, c); line(g, lt(c, .2), 1.4, k => { for (let i = -2; i < 3; i++) { k.moveTo(x + (dx + i * w * .28) * s, y + (dy + 5) * s); k.lineTo(x + (dx + i * w * .36) * s, y + (dy - 9) * s); } }); } }
  function persimmon(g, x, y, s, r) { line(g, '#5b4334', 13 * s, h => { h.moveTo(x, y + 5); h.quadraticCurveTo(x + 6 * s, y - 60 * s, x - 2 * s, y - 120 * s); h.moveTo(x + 2 * s, y - 70 * s); h.quadraticCurveTo(x + 30 * s, y - 90 * s, x + 44 * s, y - 130 * s); h.moveTo(x, y - 90 * s); h.quadraticCurveTo(x - 30 * s, y - 110 * s, x - 44 * s, y - 140 * s); });
    for (let i = 0; i < 11; i++) sheet(g, ell(x + (r() - .5) * 130 * s, y - (105 + r() * 90) * s, (20 + r() * 15) * s, (14 + r() * 9) * s, r() * 3), mix('#c9622d', '#e2a13b', r())); for (let i = 0; i < 9; i++) sheet(g, ell(x + (r() - .5) * 130 * s, y - (95 + r() * 90) * s, 7 * s), '#e8612c', { a: .2 }); }
  function hut(g, x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); sheet(g, rr(-78, -76, 156, 80, 3), o.wall || '#dcc59c'); g.fillStyle = '#7a5336'; for (const i of [-78, -26, 26, 70]) g.fillRect(i, -76, 8, 78); sheet(g, rr(-14, -56, 38, 58, 2), o.lit ? '#ffdf8e' : '#f3ead6', { a: 0 }); line(g, '#7a5336', 2, h => { for (const i of [-4, 6, 16]) { h.moveTo(i, -56); h.lineTo(i, 0); } for (const i of [-40, -22]) { h.moveTo(-14, i); h.lineTo(24, i); } });
    if (o.tile) { sheet(g, h => { h.moveTo(-112, -72); h.quadraticCurveTo(-70, -84, -56, -124); h.lineTo(56, -124); h.quadraticCurveTo(70, -84, 112, -72); h.quadraticCurveTo(0, -60, -112, -72); }, o.roof || '#46525e'); line(g, lt(o.roof || '#46525e', .15), 2.4, h => { for (let i = -6; i <= 6; i++) { h.moveTo(i * 8.6, -122); h.quadraticCurveTo(i * 11, -90, i * 16.4, -68); } }); sheet(g, rr(-62, -131, 124, 11, 5), dk(o.roof || '#46525e', .2)); }
    else { sheet(g, blob([[-110, -62], [-88, -112], [-30, -140], [30, -140], [88, -112], [110, -62], [40, -72], [-40, -72]]), o.roof || '#c99b52'); line(g, dk(o.roof || '#c99b52', .2), 1.8, h => { for (let i = -5; i <= 5; i++) { h.moveTo(i * 7, -128); h.quadraticCurveTo(i * 14, -100, i * 18, -74); } }); } g.restore(); }
  function cloud(g, x, y, s, c) { const e = 'rgba(255,255,255,.5)'; sheet(g, h => { h.moveTo(x - 90 * s, y); h.bezierCurveTo(x - 110 * s, y - 34 * s, x - 62 * s, y - 42 * s, x - 48 * s, y - 24 * s); h.bezierCurveTo(x - 44 * s, y - 64 * s, x + 14 * s, y - 66 * s, x + 18 * s, y - 30 * s); h.bezierCurveTo(x + 38 * s, y - 52 * s, x + 80 * s, y - 34 * s, x + 62 * s, y - 10 * s); h.quadraticCurveTo(x + 120 * s, y - 14 * s, x + 140 * s, y); h.closePath(); }, c, { ec: e, sy: 6 * s + 2, a: .12 }); line(g, 'rgba(255,255,255,.45)', 2.4 * s, h => { h.arc(x - 22 * s, y - 24 * s, 13 * s, 2.6, 6.8); h.moveTo(x + 36 * s, y - 14 * s); h.arc(x + 36 * s, y - 20 * s, 9 * s, 1.8, 6.2); }); }
  function peak(g, x, y, w, h, c, n = 4, snow) { const P = k => q => { q.moveTo(x - w * k, y + 6); q.bezierCurveTo(x - w * .62 * k, y - h * .5 * k, x - w * .42 * k, y - h * k, x, y - h * k); q.bezierCurveTo(x + w * .42 * k, y - h * k, x + w * .62 * k, y - h * .5 * k, x + w * k, y + 6); q.closePath(); }; sheet(g, P(1), c, { sx: 5, sy: 4, a: .16 }); for (let i = 1; i < n; i++) sheet(g, P(1 - i * .16), mix(c, i % 2 ? '#ffffff' : '#0c2030', .06 + .012 * i), { a: 0, ec: 'rgba(255,255,255,.2)' }); if (snow) sheet(g, q => { q.moveTo(x - w * .4, y - h * .74); q.bezierCurveTo(x - w * .3, y - h * .98, x - w * .15, y - h * 1.005, x, y - h * 1.005); q.bezierCurveTo(x + w * .15, y - h * 1.005, x + w * .3, y - h * .98, x + w * .4, y - h * .74); q.quadraticCurveTo(x + w * .28, y - h * .84, x + w * .16, y - h * .72); q.quadraticCurveTo(x + w * .02, y - h * .86, x - w * .13, y - h * .7); q.quadraticCurveTo(x - w * .26, y - h * .84, x - w * .4, y - h * .74); }, '#f8fbff', { a: .1 }); }
  function waves(g, x0, x1, y, h, c, s = 26) { for (let j = 0, yy = y; yy < y + h; j++, yy += s * .5) for (let x = x0 + (j % 2 ? s : 0); x < x1 + s; x += s * 2) { for (let k = 0; k < 3; k++) { g.fillStyle = k % 2 ? lt(c, .28) : mix(c, j % 3 ? '#ffffff' : '#0c2030', .07); g.beginPath(); g.arc(x, yy + s * .55, s * (1 - k * .3), Math.PI, 0); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.arc(x, yy + s * .55, s, Math.PI, 0); g.stroke(); } }
  function stall(g, x, y, s, a, b) { g.save(); g.translate(x, y); g.scale(s, s); for (const i of [-66, 60]) { g.fillStyle = '#7a5336'; g.fillRect(i, -120, 7, 122); } sheet(g, rr(-72, -44, 146, 46, 3), '#a87446'); for (let i = 0; i < 7; i++) sheet(g, h => { const X = -84 + i * 24; h.moveTo(X + 4, -138); h.lineTo(X + 22, -138); h.lineTo(X + 24, -104); h.arc(X + 12, -104, 12, 0, Math.PI); h.closePath(); }, i % 2 ? a : b, { a: .16 }); const r = rnd(x | 0 || 3); for (let i = 0; i < 6; i++) sheet(g, ell(-54 + i * 21, -50, 10, 9), ['#d9482e', '#e8a93a', '#7db04e', '#f0dfb4'][r() * 4 | 0], { a: .2 }); g.restore(); }

  return { C, rnd, mix, lt, dk, sheet, ell, rr, poly, blob, line, capsule, person, CAST, puff, spitter, tiger, horse, frog, tadpole, monkey, magpie, mouse, goblin, jangseung, plane, bucket, cart, boulder, fire, coin, pouch, pine, persimmon, hut, cloud, peak, waves, stall, bigHand, TAU };
})();
