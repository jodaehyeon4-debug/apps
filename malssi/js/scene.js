/* 마당마다 배경과 땅 그리기. 한 번 그려 두고 옮겨 찍음 */
'use strict';
const Scene = (() => {
  const A = Art, VW = 1280, VH = 720;
  const TH = {
    river:  { sky: ['#bfe3dc', '#f2ead0'], sun: '#f6f2e2', far: '#8fbfb8', mid: '#5f9f96', near: '#41806f', earth: '#7d6a55', turf: '#6fa352', turf2: '#8cbd62', rock: '#87908c', cl: '#eef7f3', trees: ['pine', 'hut'] },
    autumn: { sky: ['#f3c88a', '#fbe9c4'], sun: '#e8583a', far: '#dba06c', mid: '#c4703f', near: '#95492f', earth: '#6f4c3c', turf: '#cf8a35', turf2: '#e6ab4c', rock: '#8c6f60', cl: '#fdf3dd', trees: ['persimmon', 'pine', 'persimmon'] },
    market: { wall: 1, sky: ['#52365e', '#e98a66'], sun: '#ffd98a', far: '#7a4a6c', mid: '#5f3a5c', near: '#45304c', earth: '#5d4a52', turf: '#a5855f', turf2: '#c2a274', rock: '#6d5a66', cl: '#f3b08c', trees: ['stall', 'hut', 'stall', 'tile'] },
    rice:   { sky: ['#8fcbe0', '#f4eec4'], sun: '#fff6cf', far: '#8fb58a', mid: '#79a05a', near: '#c9a53c', earth: '#6b5a3e', turf: '#b7a23c', turf2: '#d9bf52', rock: '#8c8468', cl: '#ffffff', trees: ['riceb', 'riceb', 'hut', 'pine', 'riceb'] },
    cave:   { sky: ['#1e2140', '#343a63'], sun: null, far: '#3a4070', mid: '#2f3560', near: '#252a4c', earth: '#454a72', turf: '#6a70a4', turf2: '#868cc0', rock: '#3c4168', cl: '#4a5088', trees: ['gem', 'gem', 'stal'] },
    snow:   { sky: ['#a9b8dc', '#f6e3e4'], sun: '#fff', far: '#b9c4e0', mid: '#94a4cc', near: '#7484b0', earth: '#6c7290', turf: '#f3f7fd', turf2: '#ffffff', rock: '#868fb2', cl: '#f7f9ff', trees: ['pines', 'huts', 'pines'] },
  };
  let grain;
  function grainPat(g) {
    if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 220; const q = grain.getContext('2d'), d = q.createImageData(220, 220); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v > 128 ? 255 : 0; d.data[i + 3] = Math.random() * 15; } q.putImageData(d, 0, 0); q.lineWidth = .7; for (let i = 0; i < 90; i++) { q.strokeStyle = `rgba(${i % 2 ? '255,255,255' : '40,30,20'},.09)`; q.beginPath(); const x = Math.random() * 220, y = Math.random() * 220; q.moveTo(x, y); q.quadraticCurveTo(x + 9, y + Math.random() * 16 - 8, x + 24, y + Math.random() * 24 - 12); q.stroke(); } }
    return g.createPattern(grain, 'repeat');
  }
  const mk = (w, h, k) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const g = c.getContext('2d'); g.scale(k, k); return [c, g]; };
  const seal = (g, w, h) => { g.globalCompositeOperation = 'source-atop'; g.fillStyle = grainPat(g); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; };

  let L = {}, cur = '';
  function build(th, K) {
    if (cur === th + K) return; cur = th + K; const T = TH[th], r = A.rnd(77 + th.length * 13); L = {}; L.T = T;
    let [c, g] = mk(VW, VH, Math.min(K, 1)); const q = g.createLinearGradient(0, 0, 0, VH); q.addColorStop(0, T.sky[0]); q.addColorStop(.85, T.sky[1]); g.fillStyle = q; g.fillRect(0, 0, VW, VH);
    if (T.sun) { const sx = 930, sy = 175; for (let i = 3; i > 0; i--) A.sheet(g, A.ell(sx, sy, 62 + i * 34), T.sun + ['', '30', '22', '14'][i], { a: 0, edge: 0 }); A.sheet(g, A.ell(sx, sy, 62), T.sun, { sy: 6, a: .16 }); }
    if (th === 'cave') { for (let i = 0; i < 30; i++) { A.sheet(g, A.poly([[i * 48 - 20, -5], [i * 48 + 40, -5], [i * 48 + 10, 60 + r() * 150]]), A.mix('#2a2f55', '#1c2040', r()), { a: .3 }); } for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(150,220,235,${.2 + r() * .5})`; g.beginPath(); g.arc(r() * VW, 80 + r() * 600, 1 + r() * 2.4, 0, 7); g.fill(); } }
    seal(g, VW, VH); L.sky = c;
    const lay = (W, par, col, f) => { const [c, g] = mk(W, VH, Math.min(K, 1)); const each = (x, fn) => { for (const d of [-W, 0, W]) { g.save(); g.translate(x + d, 0); fn(); g.restore(); } }; f(g, W, each, col); seal(g, W, VH); return { c, W, par }; };
    const hills = (base, h0, h1, n) => (g, W, each, col) => { const list = []; for (let i = 0; i < n; i++) list.push([(i + .5 + (r() - .5) * .6) * W / n, W / n * (.62 + r() * .4), h0 + r() * (h1 - h0), A.mix(col, i % 2 ? '#ffffff' : '#182838', r() * .1)]); list.sort((a, b) => b[2] - a[2]); for (const l of list) each(l[0], () => A.peak(g, 0, VH - base, l[1], l[2], l[3], 4, th === 'snow')); g.fillStyle = col; g.fillRect(0, VH - base, W, base); };
    L.lay = [];
    L.lay.push(lay(1700, .06, T.cl, (g, W, each, col) => { if (th === 'cave') return; for (let i = 0; i < 6; i++) { const x = (i + r() * .6) * W / 6, y = 90 + r() * 170, s = .55 + r() * .6; each(x, () => A.cloud(g, 0, y, s, col)); } }));
    L.lay.push(lay(1500, .14, T.far, hills(150, 190, 330, 4)));
    L.lay.push(lay(1900, .28, T.mid, (g, W, each, col) => { hills(110, 100, 210, 5)(g, W, each, col);
      if (th === 'river') { A.waves(g, 0, W, VH - 120, 130, '#6fb0b0', 25); }
      for (let i = 0; i < 9; i++) { const x = (i + r() * .7) * W / 9, s = .32 + r() * .16, k = r() * 1e4 | 0; each(x, () => { const q = A.rnd(k + 1); if (th === 'cave') gem(g, 0, VH - 96, s * 2, q); else if (th === 'market') A.hut(g, 0, VH - 100, s * 1.4, { tile: 1, wall: '#8a6a78', roof: '#3c2c48', lit: 1 }); else if (i % 3 === 1) A.hut(g, 0, VH - 98, s * 1.2, { roof: th === 'snow' ? '#eef3fb' : undefined }); else if (th === 'autumn') A.persimmon(g, 0, VH - 98, s * 1.5, q); else A.pine(g, 0, VH - 98, s * 1.5, q); }); } }));
    L.lay.push(lay(2300, .5, T.near, (g, W, each, col) => { const n = 9; for (let i = 0; i < n; i++) { const x = (i + r() * .5) * W / n, w = W / n * (.8 + r() * .3), h = 50 + r() * 60; each(x, () => A.sheet(g, A.ell(0, VH + 10, w, h), A.mix(col, i % 2 ? '#ffffff' : '#101828', r() * .1), { a: .18 })); }
      if (th === 'rice') for (let i = 0; i < 120; i++) { const x = r() * W, y = VH - 40 + r() * 50, h = 50 + r() * 30; each(x, () => Pic.stalk(g, 0, y, h, .9)); } }));
  }
  function gem(g, x, y, s, r) { for (let i = 0; i < 4; i++) { const h = (40 + r() * 60) * s, w = 11 * s, X = x + (i - 1.5) * 15 * s, a = (i - 1.5) * .25, c = ['#6fc6d4', '#8a7bd0', '#5a8fd0', '#b58ae0'][i]; g.save(); g.translate(X, y + 4); g.rotate(a); A.sheet(g, A.poly([[-w, 0], [-w, -h * .75], [0, -h], [w, -h * .75], [w, 0]]), c); A.sheet(g, A.poly([[0, 0], [0, -h], [w, -h * .75], [w, 0]]), A.lt(c, .25), { a: 0, edge: 0 }); g.restore(); } }
  function bg(g, cx, cy, lev) {
    g.drawImage(L.sky, 0, 0, VW, VH); const dy = Math.max(-120, Math.min(170, (lev.baseY - cy) * .2));
    const lift = lev.solids ? 1 : 0; for (const [i, l] of L.lay.entries()) { const o = -((cx * l.par) % l.W), y = dy * (.4 + l.par) - lift * [0, 95, 165, 150][i]; for (let x = o; x < VW; x += l.W) g.drawImage(l.c, x, y, l.W, VH); if (y < 0) { g.fillStyle = L.T.near; g.fillRect(0, VH + y - 1, VW, -y + 1); } }
  }

  /* 땅 */
  function earth(g, s, T, r) {
    const { x, y, w, h } = s, col = s.rock ? T.rock : T.earth, top = []; const n = Math.max(2, Math.round(w / 46));
    if (s.rock && T.wall) { // 장터의 높은 담: 돌을 쌓고 나무 문틀을 댐
      A.sheet(g, q => q.rect(x, y, w, h), '#77606a', { sx: 5, sy: 5, a: .32 }); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      for (let Y = y + h - 34, k = 0; Y > y - 40; Y -= 40, k++) for (let X = x - (k % 2 ? 38 : 0) - 6; X < x + w; X += 76) A.sheet(g, A.rr(X + 3, Y - 36 + r() * 3, 68 + r() * 4, 34, 9), A.mix('#8d7480', r() > .5 ? '#c9a58c' : '#4c3a4c', r() * .32), { a: .2, sy: 3, edge: 1 }); g.restore();
      A.sheet(g, A.rr(x - 12, y + h - 40, w + 24, 24, 4), '#7a4a34', { sy: 5 }); for (let X = x + 6; X < x + w; X += 48) A.sheet(g, A.ell(X + 12, y + h - 28, 6), '#e8a93a', { a: .15 }); A.sheet(g, A.rr(x - 4, y + h - 16, w + 8, 16, 3), '#5c3626', { a: .2 });
      for (const Y of [y + h - 250]) { A.sheet(g, h => { h.moveTo(x - 34, Y); h.quadraticCurveTo(x - 6, Y - 12, x + 8, Y - 46); h.lineTo(x + w - 8, Y - 46); h.quadraticCurveTo(x + w + 6, Y - 12, x + w + 34, Y); h.quadraticCurveTo(x + w / 2, Y + 10, x - 34, Y); }, '#3f3550', { sy: 7, a: .3 }); A.line(g, '#5d5074', 3, h => { for (let X = x + 6; X < x + w; X += 22) { h.moveTo(X, Y - 44); h.lineTo(X - 3, Y + 1); } }); for (const X of [x + w * .25, x + w * .75]) { A.line(g, '#2c2438', 2, h => { h.moveTo(X, Y); h.lineTo(X, Y + 20); }); A.sheet(g, A.rr(X - 17, Y + 20, 34, 19, 8), '#d9483a'); A.sheet(g, A.rr(X - 17, Y + 38, 34, 19, 8), '#ffcf6e'); } }
      return; }
    if (s.rock) { // 천장과 담: 아래쪽이 들쭉날쭉
      const p = [[x, y], [x + w, y], [x + w, y + h]]; for (let i = n; i >= 0; i--) p.push([x + w * i / n, y + h + (i % 2 ? 7 : -1) * (s.flat ? 0 : 1)]); A.sheet(g, A.poly(p), col, { sx: 3, sy: 6, a: .3 });
      for (let i = 0; i < w * h / 6500; i++) { const X = x + 14 + r() * (w - 28), Y = y + 14 + r() * (h - 34), W2 = Math.min(34, w * .2) * (.5 + r()); A.sheet(g, A.rr(X - W2 / 2, Y - 9, W2, 16 + r() * 10, 6), A.mix(col, r() > .5 ? '#ffffff' : '#101828', .1), { a: .12, edge: .8 }); }
      if (s.top) turf(g, x, y, w, T, r); return;
    }
    /* 옆면은 드러난 만큼만: 붙어 있는 땅과는 이음매가 보이지 않게 */
    const nb = q => lev.solids.find(o => o !== s && !o.rock && !o.plank && (q > 0 ? Math.abs(o.x - x - w) < 2 : Math.abs(o.x + o.w - x) < 2)), open = o => o ? Math.max(0, Math.min(h, o.y - y)) : h, hr = open(nb(1)), hl = open(nb(-1));
    if (hr > 0) { g.fillStyle = 'rgba(16,22,34,.25)'; g.fillRect(x + w - 1, y + 6, 6, hr); } g.fillStyle = col; g.fillRect(x, y, w + (hr ? 0 : .6), h);
    for (let k = Math.ceil((y + 40) / 74); k * 74 < y + h; k++) { const Y = k * 74, P = [[x, Y + Math.sin(x * .012 + k * 2) * 11]], m = Math.max(2, Math.round(w / 24)); for (let i = 1; i <= m; i++) P.push([x + w * i / m, Y + Math.sin((x + w * i / m) * .012 + k * 2) * 11]); P.push([x + w, y + h], [x, y + h]); const j = (k % 5 + 5) % 5; A.sheet(g, A.poly(P), A.mix(col, ['#101828', '#e8c48a', '#101828', '#7a3f2a', '#101828'][j], [.2, .13, .1, .2, .3][j]), { a: .16, sy: -4, sx: 0, edge: 0 }); }
    for (let i = 0; i < w / 90; i++) { const X = x + 20 + r() * (w - 40), Y = y + 45 + r() * Math.min(240, h - 50); A.sheet(g, A.ell(X, Y, 7 + r() * 13, 5 + r() * 7, r()), A.mix(col, '#ffffff', .16), { a: .15 }); }
    g.fillStyle = 'rgba(255,255,255,.2)'; if (hl > 0) g.fillRect(x, y, 1.6, hl); g.fillStyle = 'rgba(16,22,34,.16)'; if (hr > 0) g.fillRect(x + w - 7, y, 7, hr);
    turf(g, x, y, w, T, r);
  }
  function turf(g, x, y, w, T, r) {
    const m = Math.max(2, Math.round(w / 22)), f = (dy, amp) => k => { k.moveTo(x - 4, y - 2); k.lineTo(x + w + 4, y - 2); k.lineTo(x + w + 4, y + dy); for (let i = m; i > 0; i--) { const a = x + w * i / m, b = x + w * (i - 1) / m; k.quadraticCurveTo((a + b) / 2, y + dy + amp * (i % 2 ? 1 : .55), b, y + dy); } k.lineTo(x - 4, y + dy); k.closePath(); };
    A.sheet(g, f(15, 19), T.turf, { sy: 5, a: .3 }); A.sheet(g, f(5, 11), T.turf2, { a: .16 });
  }
  function plank(g, s, T) { A.sheet(g, A.rr(s.x, s.y, s.w, 16, 5), '#a87446', { sy: 6 }); A.line(g, '#7d532e', 1.5, h => { h.moveTo(s.x + 8, s.y + 9); h.lineTo(s.x + s.w - 8, s.y + 9); }); for (const q of [s.x + 12, s.x + s.w - 18]) A.sheet(g, A.rr(q, s.y - 2, 7, 21, 2), '#6d4526', { a: .1 }); }

  const CW = 900; let chunks = new Map(), lev, KK;
  function setLevel(l, K) { lev = l; KK = Math.min(K, 1.25); chunks.clear(); build(l.th, K); }
  function deco(g, T, x0, x1) {
    const r0 = A.rnd(lev.w | 0); for (const s of lev.solids) { if (s.rock || s.plank || s.w < 200) continue; const n = Math.floor(s.w / 250); for (let i = 0; i < n; i++) { const X = s.x + 100 + (i + r0() * .7) * (s.w - 160) / n, k = T.trees[r0() * T.trees.length | 0], sc = .8 + r0() * .35, sd = r0() * 1e5 | 0; if (X < x0 - 260 || X > x1 + 260 || (lev.nodeco || []).some(q => Math.abs(q - X) < 110)) continue; const r = A.rnd(sd + 1), Y = s.y + 3;
      if (k === 'pine') A.pine(g, X, Y, sc * 1.15, r); if (k === 'persimmon') A.persimmon(g, X, Y, sc * 1.15, r); if (k === 'hut') A.hut(g, X, Y, sc, { lit: lev.th === 'market' }); if (k === 'tile') A.hut(g, X, Y, sc, { tile: 1, lit: 1 }); if (k === 'stall') A.stall(g, X, Y, sc * 1.05, ['#b8382f', '#1f4e79', '#5f8f55'][sd % 3], '#f3ead6'); if (k === 'gem') gem(g, X, Y, .9 * sc, r); if (k === 'riceb') for (let j = 0; j < 7; j++) Pic.stalk(g, X - 75 + j * 24 + r() * 10, Y + 4, 70 + r() * 40, .9);
      if (k === 'pines') { A.pine(g, X, Y, sc * 1.15, r); for (const [dx, dy, w] of [[-52, -112, 30], [60, -128, 30], [4, -196, 26]]) A.sheet(g, A.ell(X + dx * sc * 1.15, Y + dy * sc * 1.15, w, 8), '#f7fbff', { a: .1 }); } if (k === 'huts') A.hut(g, X, Y, sc, { roof: '#eef3fb', lit: 1 });
      if (k === 'stal') A.sheet(g, A.poly([[X - 26, Y], [X, Y - 90 * sc], [X + 24, Y]]), T.rock); } }
  }
  function chunk(i) {
    if (chunks.has(i)) return chunks.get(i); const H = lev.maxY - lev.minY + 120, [c, g] = mk(CW, H, KK), T = L.T; g.translate(-i * CW, -lev.minY + 60); const x0 = i * CW, x1 = x0 + CW;
    deco(g, T, x0, x1); for (const s of lev.solids) { if (s.x > x1 + 20 || s.x + s.w < x0 - 20) continue; const r = A.rnd((s.x * 7 + s.y + 5000) | 0); if (s.plank) plank(g, s, T); else earth(g, s, T, r); }
    if (lev.th === 'snow' || lev.th === 'river' || lev.th === 'rice') { const r = A.rnd(i + 9); for (const s of lev.solids) if (!s.rock && !s.plank) for (let k = 0; k < s.w / 130; k++) { const X = s.x + r() * s.w; if (X < x0 || X > x1) continue; const c = ['#f3c6d0', '#fff2b0', '#f6f4ec'][r() * 3 | 0]; if (lev.th !== 'snow') { A.line(g, '#4f7f42', 2, h => { h.moveTo(X, s.y); h.lineTo(X + 2, s.y - 13); }); for (let q = 0; q < 5; q++) A.sheet(g, A.ell(X + 2 + Math.cos(q * 1.257) * 5, s.y - 15 + Math.sin(q * 1.257) * 5, 3.6), c, { a: .1, edge: 0 }); A.sheet(g, A.ell(X + 2, s.y - 15, 2.6), '#e8a93a', { a: 0, edge: 0 }); } } }
    g.setTransform(KK, 0, 0, KK, 0, 0); seal(g, CW, H); const o = { c, H }; chunks.set(i, o); if (chunks.size > 7) { const far = [...chunks.keys()].sort((a, b) => Math.abs(b - i) - Math.abs(a - i))[0]; chunks.delete(far); } return o;
  }
  function terrain(g, cx, cy) { const a = Math.floor(cx / CW), b = Math.floor((cx + VW) / CW); for (let i = a; i <= b; i++) { const o = chunk(i); g.drawImage(o.c, i * CW, lev.minY - 60, CW, o.H); } }
  return { setLevel, bg, terrain, TH, build, VW, VH, gem, pre: x => chunk(Math.floor(x / CW)) };
})();
