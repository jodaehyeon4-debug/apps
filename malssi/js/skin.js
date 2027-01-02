/* 창, 단추, 팻말의 재료: 손으로 뜯은 한지, 누빈 천 조각, 나무판. 켤 때 한 번 그려서 CSS 변수로 넘김 */
'use strict';
const Skin = (() => {
  const A = Art, SVG = {};
  /* 가장자리가 울퉁불퉁한 네모. 9조각으로 나눠 되풀이해도 이어지도록 모서리 칸의 끝에서는 흔들림이 0 */
  function outline(N, S, m, amp, r, q) {
    const p = [], n = 26, side = (f) => { for (let i = 0; i <= n; i++) { const u = m + r + (N - 2 * m - 2 * r) * i / n, e = Math.min(1, Math.abs(u - S) / 22, Math.abs(N - S - u) / 22), c = u < S || u > N - S ? 1 : .8; p.push(f(u, (q() - .5) * 2 * amp * e * c)); } };
    side((u, j) => [u, m + j]); side((u, j) => [N - m + j, u]); side((u, j) => [N - u, N - m + j]); side((u, j) => [m + j, N - u]); return p;
  }
  const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
  function make(name, N, S, o) {
    const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), q = A.rnd(name.length * 911 + 7), m = o.m ?? 14, pts = outline(N, S, m, o.amp ?? 2.4, o.r ?? 9, q), P = A.poly(pts);
    if (o.sh !== 0) { g.save(); g.translate(4, 7); g.beginPath(); P(g); g.fillStyle = 'rgba(16,20,32,.34)'; g.fill(); g.restore(); }
    g.save(); g.beginPath(); P(g); g.clip(); g.fillStyle = o.fill; g.fillRect(0, 0, N, N);
    if (o.wood) { // 나뭇결
      for (let k = 0; k < 46; k++) { const y = q() * N, w = .8 + q() * 2.6; g.strokeStyle = q() > .45 ? rgba(A.dk(o.fill, .5), .1 + q() * .2) : 'rgba(255,235,200,.1)'; g.lineWidth = w; g.beginPath(); for (let x = -10; x <= N + 10; x += 20) g.lineTo(x, y + Math.sin(x / N * Math.PI * 2 + k) * 3); g.stroke(); }
      for (const [x, y] of o.nail ? [[S * .55, S * .55], [N - S * .55, S * .55], [S * .55, N - S * .55], [N - S * .55, N - S * .55]] : []) { A.sheet(g, A.ell(x, y, 6.5), '#4a4238', { a: .4, edge: 0 }); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(x - 2, y - 2, 1.8, 0, 7); g.fill(); }
    } else { // 닥나무 섬유
      for (let k = 0; k < N * N / 1500; k++) { const x = q() * N, y = q() * N, l = 8 + q() * 30, a = q() * 6.28; g.strokeStyle = q() > .5 ? 'rgba(255,255,255,.22)' : rgba(A.dk(o.fill, .5), .1); g.lineWidth = .6 + q() * .7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + q() * 8 - 4, y + Math.sin(a) * l * .5 + q() * 8 - 4, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      const d = g.getImageData(0, 0, N, N), D = d.data; for (let i = 0; i < D.length; i += 4) { const v = (q() - .5) * 7; D[i] += v; D[i + 1] += v; D[i + 2] += v; } g.putImageData(d, 0, 0);
    }
    /* 종이 두께: 위는 밝고 아래는 어둡게 */
    g.lineWidth = o.lip ?? 5; g.strokeStyle = rgba(A.dk(o.fill, .45), .3); g.beginPath(); P(g); g.stroke(); g.save(); g.translate(1.6, 2.4); g.lineWidth = 2.2; g.strokeStyle = 'rgba(255,255,255,.5)'; g.beginPath(); P(g); g.stroke(); g.restore();
    if (o.stitch) { const d = o.in ?? S * .5, u = (N - 2 * S) / Math.round((N - 2 * S) / 17); g.lineCap = 'round'; for (const [c2, off] of [['rgba(10,14,24,.28)', 1.6], [o.stitch, 0]]) { g.strokeStyle = c2; g.lineWidth = 3; g.beginPath(); for (let x = S - 2 * u; x < N - S + 2 * u - 2; x += u) for (const [a, b] of [[d, 0], [N - d, 0]]) { if (x < d - 2 || x + u * .55 > N - d + 2) continue; g.moveTo(x + u * .22, a + off); g.lineTo(x + u * .78, a + off); g.moveTo(a, x + u * .22 + off); g.lineTo(a, x + u * .78 + off); } g.stroke(); } }
    if (o.frame) { const d = S * .52, k = 17; for (const [w, i, al] of [[3.4, 0, .85], [1.3, 7, .6]]) { g.lineWidth = w; g.strokeStyle = rgba(o.frame, al); const a = d + i, b = N - d - i; g.beginPath(); for (const [x, y, sx, sy, dx, dy] of [[a, a + k, a + k, a, 1, 1]]) { g.moveTo(a, a + k); g.lineTo(a + k, a + k); g.lineTo(a + k, a); g.lineTo(b - k, a); g.lineTo(b - k, a + k); g.lineTo(b, a + k); g.lineTo(b, b - k); g.lineTo(b - k, b - k); g.lineTo(b - k, b); g.lineTo(a + k, b); g.lineTo(a + k, b - k); g.lineTo(a, b - k); } g.closePath(); g.stroke(); } }
    g.restore(); return c;
  }
  const set = (name, c) => new Promise(ok => c.toBlob(b => { document.documentElement.style.setProperty('--' + name, `url(${URL.createObjectURL(b)})`); ok(); }));
  function init() {
    const J = [];
    const add = (n, N, S, o) => J.push(set(n, make(n, N, S, o)));
    add('sk-paper', 560, 60, { fill: '#f1e8d2', amp: 3.2 });
    add('sk-frame', 640, 80, { fill: '#f1e8d2', amp: 3.4, frame: '#2b4a6b' });
    add('sk-wood', 560, 60, { fill: '#a5713f', wood: 1, nail: 1, amp: 2, r: 7 });
    for (const [n, f, s] of [['red', '#b23a2e', '#f2cf8e'], ['blue', '#234c70', '#cfe0e6'], ['jade', '#2f7466', '#d9ecd2'], ['plain', '#e3d5b4', '#8a6f48'], ['idiom', '#d3e4d6', '#5d8b7c'], ['prov', '#efd093', '#a8742c'], ['good', '#c5dfa8', '#5c8a3c'], ['bad', '#eec0ad', '#a8483a']]) add('sk-' + n, 420, 50, { fill: f, stitch: s, amp: 2.6, m: 10, r: 8, in: 25 });
    return Promise.all(J);
  }
  /* 제목 글자: 색종이를 한 글자씩 오려 겹쳐 붙이고, ‘씨’에서는 싹이 남 */
  function logo(w, h, t = 1) {
    const c = document.createElement('canvas'), k = Math.min(2, (devicePixelRatio || 1) * 1.2); c.width = w * k; c.height = h * k; const g = c.getContext('2d'); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const col = ['#b23a2e', '#234c70', '#d9902a', '#2f7466', '#8c3f5e', '#234c70', '#b23a2e'];
    const L = [['말', 78, 92, 116, -5], ['이', 176, 100, 100, 4], ['씨', 292, 92, 150, -3], ['가', 408, 104, 104, 5], ['되', 84, 236, 108, 3], ['는', 188, 240, 100, -4], ['마', 310, 238, 118, 4], ['을', 420, 236, 114, -3]], ci = [0, 1, 2, 3, 4, 1, 3, 0];
    L.forEach(([s, x, y, z, a], i) => { g.save(); g.translate(x, y); g.rotate(a * Math.PI / 180); g.font = z + 'px MTitle'; const f = col[ci[i]];
      g.strokeStyle = 'rgba(16,22,34,.34)'; g.lineWidth = z * .2; g.strokeText(s, 5, 8); g.strokeStyle = '#f5ecd6'; g.lineWidth = z * .2; g.strokeText(s, 0, 0); g.strokeStyle = 'rgba(120,96,60,.28)'; g.lineWidth = 1.4; 
      g.fillStyle = 'rgba(40,30,20,.3)'; g.fillText(s, 2, 3.4); g.fillStyle = f; g.fillText(s, 0, 0); g.restore(); });
    /* 싹 */ const sx = 268, sy = 26; A.line(g, '#4c7d3a', 7, q => { q.moveTo(sx, sy + 22); q.quadraticCurveTo(sx - 3, sy + 4, sx + 2, sy - 6); }); for (const s of [-1, 1]) A.sheet(g, q => { q.moveTo(sx + 1, sy - 4); q.bezierCurveTo(sx + s * 6, sy - 26, sx + s * 30, sy - 26, sx + s * 40, sy - 18); q.bezierCurveTo(sx + s * 34, sy, sx + s * 14, sy + 4, sx + 1, sy - 4); }, s < 0 ? '#86b957' : '#6fa644', { sx: 2, sy: 4 });
    return c;
  }
  return { init, logo };
})();
