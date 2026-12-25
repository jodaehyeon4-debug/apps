// 배, 등대, 괴물, 각도기 그림
export const D = Math.PI / 180, TAU = Math.PI * 2;
export const pt = (a, r, x = 0, y = 0) => [x + Math.cos(a * D) * r, y - Math.sin(a * D) * r];
const poly = (c, p, fill, stroke, lw) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); } };
const lin = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
export const rad = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };

export const SHIPS = ['고깃배', '우편선', '돛단배', '연락선', '통통배', '귤배', '예인선', '병원선'];
const HULL = [['#2f6f83', '#1b4354'], ['#b8412f', '#742519'], ['#8a5a34', '#543318'], ['#e9e4d4', '#a9a894'], ['#3c8061', '#21503b'], ['#d8842c', '#94531a'], ['#39434d', '#20272f'], ['#f2f0e8', '#b4b9b8']];
const cache = {};
function shipSprite(k) {
  if (cache[k]) return cache[k];
  const v = document.createElement('canvas'); v.width = 360; v.height = 330; const c = v.getContext('2d'); c.scale(3, 3); c.translate(60, 82);
  const [A, B] = HULL[k];
  const cabin = (x, y, w, h, col = '#efe6d2', n = 2) => {
    c.fillStyle = lin(c, x, y, x + w, y, col, '#b9ac93'); c.fillRect(x, y, w, h); c.fillStyle = '#5a3a2c'; c.fillRect(x - 2, y - 2.6, w + 4, 3.2); c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x, y + .6, w, 1.6);
    for (let i = 0; i < n; i++) { const wx = x + (i + .5) * w / n - 2.7; c.fillStyle = '#3a2b22'; c.fillRect(wx - .8, y + h * .3 - .8, 7, 6.6); c.fillStyle = '#ffd271'; c.fillRect(wx, y + h * .3, 5.4, 5); c.fillStyle = 'rgba(58,43,34,.8)'; c.fillRect(wx + 2.3, y + h * .3, .7, 5); }
  };
  const mast = (x, h, y = -12) => { c.strokeStyle = '#3c2a20'; c.lineWidth = 1.9; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke(); };
  const rope = (...p) => { c.strokeStyle = 'rgba(235,222,190,.65)'; c.lineWidth = .6; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
  if (k === 0) { mast(12, 34); rope([12, -46], [40, -15]); rope([12, -46], [-34, -13]); cabin(-22, -29, 22, 17); c.fillStyle = '#d9593b'; c.fillRect(-14, -39, 7, 9); c.fillStyle = '#e8dcc0'; c.fillRect(-14, -36, 7, 2.4); }
  if (k === 1) { cabin(-26, -28, 38, 16, '#f3ead6', 4); cabin(-10, -41, 17, 12, '#f3ead6', 1); mast(20, 26); poly(c, [[20, -38], [36, -33], [20, -28]], '#ffcf57'); c.fillStyle = '#f7f0dd'; c.fillRect(24, -21, 14, 9); c.strokeStyle = '#b8412f'; c.lineWidth = 1; c.strokeRect(24, -21, 14, 9); c.beginPath(); c.moveTo(24, -21); c.lineTo(31, -15.5); c.lineTo(38, -21); c.stroke(); }
  if (k === 2) { mast(2, 60); poly(c, [[4, -70], [38, -20], [4, -17]], lin(c, 4, 0, 38, 0, '#f8efd8', '#cdbd99')); poly(c, [[0, -64], [-28, -20], [0, -17]], lin(c, -28, 0, 0, 0, '#bfae8a', '#f1e4c6')); c.strokeStyle = 'rgba(120,90,60,.35)'; c.lineWidth = .7; for (const y of [-52, -38, -27]) { c.beginPath(); c.moveTo(4, y); c.lineTo(4 + (70 + y) * .62, y + 1); c.stroke(); } }
  if (k === 3) { cabin(-34, -27, 62, 15, '#f7f3e8', 6); cabin(-26, -40, 44, 13, '#f7f3e8', 4); c.fillStyle = '#2f6f83'; c.fillRect(-14, -52, 9, 11); c.fillStyle = '#f7f3e8'; c.fillRect(-14, -49, 9, 2.4); }
  if (k === 4) { cabin(-14, -31, 20, 19, '#dfe9d6'); c.fillStyle = '#4b3b31'; c.fillRect(-26, -34, 6, 22); c.fillStyle = 'rgba(220,226,222,.5)'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-24 - i * 6, -41 - i * 8, 4 + i * 2.2, 0, TAU); c.fill(); } mast(24, 20); }
  if (k === 5) { cabin(-34, -30, 18, 18); for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) { c.fillStyle = rad(c, -6 + i * 8 + r * 4 - 1.5, -16 - r * 6.4 - 1.5, 6, '#ffc55c', '#f0932b', '#c56a17'); c.beginPath(); c.arc(-6 + i * 8 + r * 4, -16 - r * 6.4, 4.2, 0, TAU); c.fill(); } }
  if (k === 6) { cabin(-8, -36, 24, 24, '#e6c14f', 2); c.fillStyle = '#c94734'; c.fillRect(-28, -40, 11, 28); c.fillStyle = '#20272f'; c.fillRect(-28, -40, 11, 5); for (const x of [-32, -18, -4, 10, 24]) { c.strokeStyle = '#11161a'; c.lineWidth = 3; c.beginPath(); c.arc(x, -5, 3.6, 0, TAU); c.stroke(); } }
  if (k === 7) { cabin(-30, -29, 52, 17, '#ffffff', 4); mast(12, 24, -29); c.fillStyle = '#2f9d8f'; c.fillRect(-21, -45, 18, 15); c.fillStyle = '#fff'; c.fillRect(-14, -43, 4, 11); c.fillRect(-17.5, -39.5, 11, 4); }
  c.beginPath(); c.moveTo(-45, -13); c.quadraticCurveTo(0, -8, 47, -18); c.quadraticCurveTo(42, 2, 32, 6); c.lineTo(-34, 6); c.quadraticCurveTo(-43, 0, -45, -13); c.closePath(); c.fillStyle = lin(c, 0, -16, 0, 6, A, B); c.fill();
  c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-50, -13, 100, 2); c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = .8; for (const y of [-6, -1]) { c.beginPath(); c.moveTo(-46, y); c.quadraticCurveTo(0, y + 4, 46, y - 5); c.stroke(); } c.fillStyle = '#d7e8df'; c.fillRect(-50, 2.5, 100, 1.4); c.restore();
  c.strokeStyle = '#f0e4c8'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-45, -13); c.quadraticCurveTo(0, -8, 47, -18); c.stroke();
  const n = document.createElement('canvas'); n.width = v.width; n.height = v.height; const m = n.getContext('2d'); m.drawImage(v, 0, 0); m.globalCompositeOperation = 'source-atop'; m.fillStyle = 'rgba(8,30,40,.8)'; m.fillRect(0, 0, 360, 330);
  return cache[k] = [v, n];
}
export function ship(c, k, x, y, o = {}) {
  const { s = 1, lit = 1, a = 1, t = 0, flip = false } = o; const [d, n] = shipSprite(k), bob = Math.sin(t * 1.7 + x * .02) * 2.4;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(flip ? -s : s, s);
  c.fillStyle = 'rgba(2,14,20,.45)'; c.beginPath(); c.ellipse(0, 5, 47, 8, 0, 0, TAU); c.fill();
  c.save(); c.globalAlpha = a * .22; c.scale(1, -.45); c.drawImage(lit > .5 ? d : n, -60, -94, 120, 110); c.restore();
  c.translate(0, bob); c.rotate(Math.sin(t * 1.3 + y * .03) * .045);
  if (lit < 1) c.drawImage(n, -60, -82, 120, 110); if (lit > 0) { c.globalAlpha = a * lit; c.drawImage(d, -60, -82, 120, 110); }
  c.restore();
}

export function lighthouse(c, x, y, s = 1, t = 0, on = 1) { // (x,y)가 등불, 곧 각의 꼭짓점
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(1,10,14,.5)'; c.beginPath(); c.ellipse(10, 116, 52, 15, 0, 0, TAU); c.fill();
  for (const [a, b, r, g] of [[-34, 114, 17, '#4a5355'], [30, 116, 19, '#3d4648'], [-6, 122, 21, '#586163'], [14, 124, 14, '#434d4f']]) { c.fillStyle = g; c.beginPath(); c.ellipse(a, b, r, r * .62, 0, 0, TAU); c.fill(); }
  const w = y => 14 + (y - 18) * .105, seg = (a, b, l, r) => poly(c, [[-w(a), a], [w(a), a], [w(b), b], [-w(b), b]], lin(c, -w(b), 0, w(b), 0, l, l, r));
  [[18, 38], [38, 58], [58, 78], [78, 98], [98, 116]].forEach(([a, b], i) => i % 2 ? seg(a, b, '#f3ead7', '#a89f8e') : seg(a, b, '#cf4a35', '#7d2519'));
  c.fillStyle = '#3a2a22'; c.beginPath(); c.moveTo(-6, 116); c.lineTo(-6, 101); c.arc(0, 101, 6, Math.PI, 0); c.lineTo(6, 116); c.fill(); c.fillStyle = '#ffd070'; c.fillRect(-2.6, 64, 5.2, 7); c.fillRect(-2.4, 43, 4.8, 6);
  c.fillStyle = lin(c, -21, 0, 21, 0, '#3b4a50', '#1c262b'); c.fillRect(-21, 13, 42, 6); c.strokeStyle = '#53656b'; c.lineWidth = 1.3; for (let i = -20; i <= 20; i += 5) { c.beginPath(); c.moveTo(i, 13); c.lineTo(i, 5); c.stroke(); } c.beginPath(); c.moveTo(-21, 5); c.lineTo(21, 5); c.stroke();
  c.fillStyle = on ? rad(c, 0, 0, 17, '#fffbe6', '#ffd36b', '#e08a2a') : '#24363c'; c.fillRect(-12, -12, 24, 25); c.strokeStyle = '#26343a'; c.lineWidth = 1.6; c.strokeRect(-12, -12, 24, 25); c.beginPath(); c.moveTo(-4, -12); c.lineTo(-4, 13); c.moveTo(4, -12); c.lineTo(4, 13); c.stroke();
  c.beginPath(); c.moveTo(-15, -12); c.quadraticCurveTo(-11, -26, 0, -29); c.quadraticCurveTo(11, -26, 15, -12); c.closePath(); c.fillStyle = lin(c, -15, 0, 15, 0, '#d9553d', '#74241a'); c.fill(); c.fillStyle = '#efc55c'; c.beginPath(); c.arc(0, -31, 3, 0, TAU); c.fill();
  if (on) { c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, 0, 62 + Math.sin(t * 5) * 3, 'rgba(255,225,150,.75)', 'rgba(255,180,80,.18)', 'rgba(255,160,60,0)'); c.beginPath(); c.arc(0, 0, 66, 0, TAU); c.fill(); }
  c.restore();
}

const eye = (c, x, y, r, bl, col = '#ffe58a') => { c.fillStyle = rad(c, x, y, r * 2.6, 'rgba(255,220,110,.5)', 'rgba(255,200,90,0)'); c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r, r * bl, 0, 0, TAU); c.fill(); c.fillStyle = '#1a0f22'; c.beginPath(); c.ellipse(x, y + r * .1, r * .36, r * .62 * bl, 0, 0, TAU); c.fill(); };
const blink = (t, s) => (Math.sin(t * .9 + s * 5) > .97 ? .15 : 1);
function mass(c, r, t, s, col, rim, n = 26, wob = .1) { c.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, q = r * (1 + wob * Math.sin(a * 3 + t * 2 + s) + wob * .7 * Math.sin(a * 5 - t * 3 + s * 2)); const X = Math.cos(a) * q, Y = Math.sin(a) * q * .92; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.closePath(); c.fillStyle = rad(c, -r * .3, -r * .4, r * 1.6, ...col); c.fill(); c.strokeStyle = rim; c.lineWidth = 2.4; c.stroke(); }
function tent(c, x, y, a, len, w, t, col) { const n = 9; const L = [], R = []; let px = x, py = y; for (let i = 0; i <= n; i++) { const k = i / n, an = a + Math.sin(t * 2.2 - k * 4) * .55 * k, q = w * (1 - k * .86); L.push([px - Math.sin(an) * q, py + Math.cos(an) * q]); R.unshift([px + Math.sin(an) * q, py - Math.cos(an) * q]); px += Math.cos(an) * len / n; py += Math.sin(an) * len / n; } c.beginPath(); [...L, ...R].forEach(([X, Y], i) => i ? c.lineTo(X, Y) : c.moveTo(X, Y)); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(190,150,230,.5)'; c.lineWidth = 1.2; c.stroke(); }

export function blob(c, x, y, r, t, s, to) { // 먹물이
  c.save(); c.translate(x, y); c.fillStyle = 'rgba(8,4,20,.4)'; c.beginPath(); c.ellipse(0, r * .85, r * 1.2, r * .34, 0, 0, TAU); c.fill();
  for (let i = 0; i < 6; i++) tent(c, Math.cos(i / 5 * Math.PI) * r * .7, r * .5, Math.PI / 2 + (2.5 - i) * -.36, r * .85, r * .19, t * 1.3 + i, '#35215a');
  mass(c, r, t, s, ['#8a64c4', '#4a2f7d', '#22133f'], 'rgba(204,170,255,.75)'); c.fillStyle = 'rgba(230,210,255,.28)'; c.beginPath(); c.ellipse(-r * .34, -r * .5, r * .3, r * .15, -.6, 0, TAU); c.fill();
  const lx = to ? to[0] * r * .12 : 0, ly = to ? to[1] * r * .12 : 0, b = blink(t, s); eye(c, -r * .3 + lx, -r * .04 + ly, r * .21, b); eye(c, r * .3 + lx, -r * .04 + ly, r * .21, b);
  c.strokeStyle = '#150a26'; c.lineWidth = r * .07; c.lineCap = 'round'; c.beginPath(); c.arc(lx, r * .46, r * .19, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.restore();
}
export function turtle(c, x, y, r, t, s, to) { // 갑옷거북: 맞는 곳은 이마의 붉은 보석
  c.save(); c.translate(x, y); const q = r * 1.9; c.fillStyle = 'rgba(4,10,18,.45)'; c.beginPath(); c.ellipse(0, q * .5, q * 1.25, q * .42, 0, 0, TAU); c.fill();
  for (const [a, b, f] of [[-1, -.35, 1], [1, -.35, -1], [-.85, .5, 1], [.85, .5, -1]]) { c.save(); c.translate(a * q, b * q); c.rotate(Math.sin(t * 2 + a + b) * .35 * f); c.fillStyle = '#2e5360'; c.strokeStyle = 'rgba(150,210,215,.6)'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, q * .46, q * .22, f * .5, 0, TAU); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle = rad(c, -q * .3, -q * .5, q * 1.7, '#7fa6a4', '#3e6670', '#17303c'); c.beginPath(); c.ellipse(0, 0, q, q * .84, 0, 0, TAU); c.fill(); c.strokeStyle = '#a9cfca'; c.lineWidth = 3; c.stroke();
  c.strokeStyle = 'rgba(12,32,42,.75)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .52; c.beginPath(); c.moveTo(Math.cos(a) * r * .98, Math.sin(a) * r * .9); c.lineTo(Math.cos(a) * q * .98, Math.sin(a) * q * .82); c.stroke(); }
  c.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .52; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * .98, Math.sin(a) * r * .9); } c.closePath(); c.stroke();
  const p = 1 + Math.sin(t * 4) * .06; c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, 0, r * 1.5, 'rgba(255,90,70,.7)', 'rgba(255,60,50,0)'); c.beginPath(); c.arc(0, 0, r * 1.5, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over';
  poly(c, [[0, -r * .72 * p], [r * .6 * p, 0], [0, r * .72 * p], [-r * .6 * p, 0]], lin(c, -r, -r, r, r, '#ffc2a5', '#f0513c', '#8d1a1c'), '#ffe0cc', 2);
  c.restore();
}
export function fish(c, x, y, o) { // 입쩍이: 벌린 입이 각
  const { jaw, rot, r = 60, t, s, front } = o; c.save(); c.translate(x, y);
  const a0 = rot, a1 = rot + jaw, back = rot + jaw / 2 + 180;
  c.fillStyle = 'rgba(4,8,20,.35)'; c.beginPath(); c.ellipse(0, r * .75, r * .95, r * .22, 0, 0, TAU); c.fill();
  const [tx, ty] = pt(back, r * .78); c.save(); c.translate(tx, ty); c.rotate(-back * D + Math.sin(t * 5 + s) * .3); poly(c, [[0, 0], [r * .55, -r * .4], [r * .38, 0], [r * .55, r * .4]], '#1f5563', '#7fd0d2', 2); c.restore();
  c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * .86, -a1 * D, -(a0 + 360) * D, true); c.closePath(); const [bx, by] = pt(back, r * .3); c.fillStyle = rad(c, bx, by, r * 1.1, '#4fa3a8', '#266b7a', '#123a4a'); c.fill(); c.strokeStyle = 'rgba(150,235,230,.75)'; c.lineWidth = 2; c.stroke();
  for (const [A, f] of [[a0, 1], [a1, -1]]) for (let i = 1; i < 5; i++) { const [p, q] = pt(A, r * (.12 + i * .17)), [u, v] = pt(A, r * (.24 + i * .17)), m = pt(A + f * 17 / (i * .32 + .4), r * (.18 + i * .17)); poly(c, [[p, q], [u, v], m], '#f7f0dc'); }
  c.strokeStyle = front ? '#ffe08a' : '#d6efe6'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(...pt(a0, r)); c.lineTo(0, 0); c.lineTo(...pt(a1, r)); c.stroke();
  const [ex, ey] = pt(a1 + Math.min(42, (360 - jaw) * .2), r * .5); eye(c, ex, ey, r * .13, blink(t, s)); c.restore();
}
export function octo(c, x, y, r, t, open, hurt) {
  c.save(); c.translate(x, y); if (hurt > 0) c.translate(Math.sin(t * 60) * 8 * hurt, 0);
  for (let i = 0; i < 8; i++) { const a = Math.PI * (.05 + i / 7 * .9); tent(c, Math.cos(a) * r * .75, Math.sin(a) * r * .45, a, r * 1.15, r * .19, t * .9 + i * 1.3, i % 2 ? '#4d1a35' : '#5d2140'); }
  mass(c, r, t * .5, 2, ['#c9566b', '#7d2745', '#37102a'], 'rgba(255,170,170,.8)', 34, .035); for (const [a, b, q] of [[-.5, -.55, .1], [-.2, -.75, .07], [.45, -.6, .12], [.62, -.25, .07], [-.72, -.2, .06]]) { c.fillStyle = 'rgba(255,190,170,.25)'; c.beginPath(); c.arc(a * r, b * r, q * r, 0, TAU); c.fill(); }
  if (open) { c.fillStyle = '#fff2c4'; c.beginPath(); c.ellipse(0, 0, r * .4, r * .4, 0, 0, TAU); c.fill(); c.strokeStyle = '#37102a'; c.lineWidth = 5; c.stroke(); c.fillStyle = rad(c, 0, 0, r * .28, '#ff7a4a', '#c22a2a'); c.beginPath(); c.arc(0, 0, r * .25, 0, TAU); c.fill(); c.fillStyle = '#1a0710'; c.beginPath(); c.ellipse(0, 0, r * .07, r * .2, 0, 0, TAU); c.fill(); }
  else { c.strokeStyle = '#22091b'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, -r * .12, r * .34, .35, Math.PI - .35); c.stroke(); }
  c.restore();
}
export function arm(c, x, y, a, t, p, s) { // 문어 다리: 빨판이 과녁
  c.save(); c.translate(x, y); tent(c, 0, 40, -Math.PI / 2 + Math.sin(t + s) * .16, 118 + p * 26, 22, t * .8 + s, '#6b2647'); c.fillStyle = 'rgba(210,240,240,.25)'; c.beginPath(); c.ellipse(0, 42, 40, 11, 0, 0, TAU); c.fill();
  c.fillStyle = rad(c, -5, -6, 34, '#ffd9c2', '#ef8a78', '#a83a4d'); c.beginPath(); c.arc(0, 0, 25, 0, TAU); c.fill(); c.strokeStyle = '#ffe9da'; c.lineWidth = 2.5; c.stroke(); c.strokeStyle = 'rgba(110,26,50,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.stroke(); c.restore();
}

let pro; const PR = 330;
function proSprite() {
  const k = 2.2, v = document.createElement('canvas'); v.width = (PR * 2 + 40) * k; v.height = (PR + 70) * k; const c = v.getContext('2d'); c.scale(k, k); c.translate(PR + 20, PR + 14);
  c.beginPath(); c.arc(0, 0, PR, Math.PI, 0); c.lineTo(PR, 26); c.lineTo(-PR, 26); c.closePath(); c.moveTo(150, 0); c.arc(0, 0, 150, 0, Math.PI, true); c.closePath();
  c.fillStyle = 'rgba(214,240,232,.2)'; c.fill('evenodd'); c.strokeStyle = '#e9c777'; c.lineWidth = 4; c.stroke();
  c.fillStyle = 'rgba(8,34,42,.5)'; c.beginPath(); c.arc(0, 0, PR - 3, Math.PI, 0); c.arc(0, 0, PR - 92, 0, Math.PI, true); c.closePath(); c.fill();
  for (let i = 0; i <= 180; i++) { const l = i % 10 === 0 ? 24 : i % 5 === 0 ? 17 : 10; c.strokeStyle = i % 10 === 0 ? '#fff6dd' : 'rgba(255,246,221,.75)'; c.lineWidth = i % 10 === 0 ? 2 : 1.1; c.beginPath(); c.moveTo(...pt(i, PR - 4)); c.lineTo(...pt(i, PR - 4 - l)); c.stroke(); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i <= 180; i += 10) { const w = (r, n, f, col) => { c.save(); c.translate(...pt(Math.max(1.6, Math.min(178.4, i)), r)); c.rotate((90 - i) * D); c.font = f; c.fillStyle = col; c.fillText(n, 0, 0); c.restore(); }; w(PR - 42, 180 - i, '700 19px Plex', '#ffe08a'); w(PR - 72, i, '700 19px Plex', '#9be8e6'); }
  for (let i = 10; i < 180; i += 10) { c.strokeStyle = 'rgba(255,246,221,.22)'; c.lineWidth = 1; c.beginPath(); c.moveTo(...pt(i, 150)); c.lineTo(...pt(i, PR - 92)); c.stroke(); }
  c.strokeStyle = '#ff8a66'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-PR, 0); c.lineTo(PR, 0); c.moveTo(0, 0); c.lineTo(0, -20); c.stroke(); c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.stroke();
  return v;
}
export function protractor(c, x, y, rot, a = 1, s = 1) { pro ||= proSprite(); c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(-rot * D); c.scale(s, s); c.drawImage(pro, -PR - 20, -PR - 14, PR * 2 + 40, PR + 70); c.restore(); }
export const resetPro = () => { pro = null; };

export function pill(c, x, y, txt, o = {}) { const { size = 24, bg = 'rgba(6,28,36,.86)', fg = '#fff3d6', bd = 'rgba(255,214,128,.7)' } = o; c.font = `700 ${size}px Plex, sans-serif`; const w = Math.max(size * 1.5, c.measureText(txt).width + size * .8), h = size * 1.5; c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - h / 2, w, h, h / 2) : c.rect(x - w / 2, y - h / 2, w, h); c.fillStyle = bg; c.fill(); if (bd) { c.strokeStyle = bd; c.lineWidth = 2; c.stroke(); } c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + size * .04); }
export function wedge(c, x, y, r, a0, a1, fill, stroke, lw = 3) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -a0 * D, -a1 * D, a1 > a0); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.beginPath(); c.arc(x, y, r, -a0 * D, -a1 * D, a1 > a0); c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } }

export function whale(c, x, y, r, t, angry) { // 그림자 고래
  c.save(); c.translate(x, y); const q = r * 1.15, w = Math.sin(t * 2) * .16;
  c.fillStyle = 'rgba(4,2,14,.45)'; c.beginPath(); c.ellipse(0, q * .72, q * 1.35, q * .2, 0, 0, TAU); c.fill();
  c.save(); c.translate(q * .98, -q * .1); c.rotate(w); c.beginPath(); c.moveTo(-q * .3, -q * .16); c.quadraticCurveTo(q * .2, -q * .1, q * .42, -q * .62); c.quadraticCurveTo(q * .78, -q * .72, q * .92, -q * .5); c.quadraticCurveTo(q * .62, -q * .42, q * .56, -q * .2); c.quadraticCurveTo(q * .8, -q * .12, q * .84, q * .14); c.quadraticCurveTo(q * .5, q * .16, q * .36, 0); c.quadraticCurveTo(q * .1, q * .34, -q * .3, q * .4); c.closePath(); c.fillStyle = '#33235f'; c.fill(); c.strokeStyle = 'rgba(200,175,255,.7)'; c.lineWidth = 2.4; c.stroke(); c.restore();
  c.beginPath(); c.moveTo(-q * 1.05, q * .1); c.bezierCurveTo(-q * 1.08, -q * .72, -q * .3, -q * .86, q * .2, -q * .6); c.bezierCurveTo(q * .62, -q * .42, q * .85, -q * .3, q * 1.02, -q * .1); c.bezierCurveTo(q * .8, q * .42, q * .2, q * .7, -q * .35, q * .64); c.bezierCurveTo(-q * .8, q * .6, -q * 1.02, q * .4, -q * 1.05, q * .1); c.closePath();
  c.fillStyle = lin(c, 0, -q * .8, 0, q * .7, '#7557b8', '#3b2872', '#1c1140'); c.fill(); c.save(); c.clip();
  c.fillStyle = '#b9a6e6'; c.beginPath(); c.ellipse(-q * .52, q * .66, q * .78, q * .36, .12, 0, TAU); c.fill(); c.strokeStyle = 'rgba(60,38,110,.75)'; c.lineWidth = 2.2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-q * 1.05 + i * q * .17, q * .24); c.quadraticCurveTo(-q * .92 + i * q * .17, q * .5, -q * .7 + i * q * .17, q * .72); c.stroke(); }
  c.fillStyle = 'rgba(225,210,255,.22)'; c.beginPath(); c.ellipse(-q * .35, -q * .58, q * .42, q * .1, -.12, 0, TAU); c.fill(); c.restore();
  c.strokeStyle = 'rgba(210,185,255,.8)'; c.lineWidth = 2.6; c.stroke();
  c.strokeStyle = '#150a30'; c.lineWidth = q * .05; c.lineCap = 'round'; c.beginPath(); c.moveTo(-q * 1.02, q * .22); c.quadraticCurveTo(-q * .7, q * (angry ? .2 : .34), -q * .36, q * .16); c.stroke();
  c.save(); c.translate(-q * .02, q * .36); c.rotate(.5 + w); c.fillStyle = '#4a3387'; c.strokeStyle = 'rgba(200,175,255,.6)'; c.lineWidth = 2; c.beginPath(); c.ellipse(q * .1, q * .16, q * .13, q * .34, -.5, 0, TAU); c.fill(); c.stroke(); c.restore();
  eye(c, -q * .46, -q * .06, q * .11, blink(t, 1), angry ? '#ff8f6b' : '#ffe58a'); c.strokeStyle = '#150a30'; c.lineWidth = q * .045; c.beginPath(); c.moveTo(-q * .62, -q * .18); c.lineTo(-q * .33, -q * .26 + (angry ? q * .1 : 0)); c.stroke();
  c.strokeStyle = 'rgba(190,225,235,.6)'; c.lineWidth = 3; for (const f of [-1, 1]) { c.beginPath(); c.moveTo(-q * .2, -q * .78); c.quadraticCurveTo(-q * .2 + f * 4, -q * (1.05 + Math.sin(t * 3) * .05), -q * .2 + f * q * .2, -q * 1.02); c.stroke(); }
  c.restore();
}
