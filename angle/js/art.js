// 배, 등대, 섬, 괴물, 각도기 그림
export const D = Math.PI / 180, TAU = Math.PI * 2;
export const pt = (a, r, x = 0, y = 0) => [x + Math.cos(a * D) * r, y - Math.sin(a * D) * r];
export const rad = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };

export const SHIPS = ['고깃배', '우편선', '돛단배', '연락선', '통통배', '귤배', '예인선', '병원선'];
/* 그림판: img/*.webp 한 장에 여러 칸. [칸 너비, 칸 높이, 가로 칸 수] */
const SH = { blob: [240, 240, 7], hop: [240, 240, 7], twin: [240, 240, 7], turtle: [280, 230, 6], arm: [200, 270, 6], whale: [540, 360, 6], octo: [460, 420, 6], fish: [230, 230, 8], ship: [300, 270, 4], light: [400, 600, 1], gem: [110, 110, 1], island: [1460, 390, 1], reef: [340, 200, 3], cannon: [300, 120, 1], stone: [512, 512, 1] };
export const IMG = {}; export const ready = Promise.all(Object.keys(SH).map(n => new Promise(ok => { const i = IMG[n] = new Image(); i.onload = i.onerror = ok; i.src = `img/${n}.webp`; })));
function cell(c, n, f, x, y, w) { const [W, H, C] = SH[n], i = IMG[n]; if (!i.naturalWidth) return; const h = w * H / W; c.drawImage(i, f % C * W, Math.floor(f / C) * H, W, H, x - w / 2, y - h / 2, w, h); }
const fr6 = (t, sp = 7, s = 0) => Math.floor(t * sp + s) % 6;
const wake = (c, x, y, rx, ry, t, col = '190,230,235') => { for (let i = 0; i < 2; i++) { const k = (t * .45 + i * .5) % 1; c.strokeStyle = `rgba(${col},${.34 * (1 - k)})`; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, y, rx * (.8 + k * .5), ry * (.8 + k * .5), 0, 0, TAU); c.stroke(); } c.fillStyle = 'rgba(2,10,18,.42)'; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); };
const dark = {};
function night(k) { // 불빛이 닿지 않은 배
  if (dark[k]) return dark[k]; const [W, H, C] = SH.ship, v = document.createElement('canvas'); v.width = W; v.height = H; const m = v.getContext('2d'); if (!IMG.ship.naturalWidth) return v; m.drawImage(IMG.ship, k % C * W, Math.floor(k / C) * H, W, H, 0, 0, W, H); m.globalCompositeOperation = 'source-atop'; m.fillStyle = 'rgba(8,30,40,.78)'; m.fillRect(0, 0, W, H); return dark[k] = v;
}
export function ship(c, k, x, y, o = {}) {
  const { s = 1, lit = 1, a = 1, t = 0, flip = false } = o, bob = Math.sin(t * 1.7 + x * .02) * 2.4, w = 122, h = w * .9, cy = -34;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(flip ? -s : s, s); wake(c, 0, 3, 54, 11, t);
  c.translate(0, bob); c.rotate(Math.sin(t * 1.3 + y * .03) * .045);
  if (lit < 1) c.drawImage(night(k), -w / 2, cy - h / 2, w, h); if (lit > 0) { c.globalAlpha = a * lit; cell(c, 'ship', k, 0, cy, w); }
  c.restore();
}
/* 섬: 등대 그림(u = 29 * s)과 같은 배율로 찍은 것 */
export function island(c, s = 1, t = 0) { const u = 29 * s; for (const [x, y, k, f] of [[-15.5, 5.6, .9, 0], [16.6, 4.6, 1, 1], [-18.6, 7.4, 1.1, 2]]) { wake(c, x * u, y * u + .9 * u, 2.6 * u * k, .5 * u, t + f * .7); cell(c, 'reef', f, x * u, y * u, 8 * u * k); } cell(c, 'island', 0, 0, 4.37 * u, 25.55 * u); }
export function cannon(c, a, back = 0) { c.save(); c.rotate(-a * D); if (Math.cos(a * D) < 0) c.scale(1, -1); cell(c, 'cannon', 0, 33 - back * 12, 0, 62); c.restore(); }
let stone; export function rock(c, k = 1) { if (!IMG.stone.naturalWidth) return '#5f7a7b'; stone ||= c.createPattern(IMG.stone, 'repeat'); stone.setTransform?.(new DOMMatrix().scale(k)); return stone; }
export function lighthouse(c, x, y, s = 1, t = 0, on = 1) { // (x,y)가 등불, 곧 각의 꼭짓점
  const u = 29 * s, h = 6.4 * u, w = h * 2 / 3; c.save(); c.translate(x, y); if (!on) c.filter = 'brightness(.45) saturate(.6)'; cell(c, 'light', 0, 0, 1.67 * u, w); c.filter = 'none';
  if (on) { c.globalCompositeOperation = 'lighter'; const r = (62 + Math.sin(t * 5) * 3) * s; c.fillStyle = rad(c, 0, 0, r, 'rgba(255,225,150,.7)', 'rgba(255,180,80,.17)', 'rgba(255,160,60,0)'); c.beginPath(); c.arc(0, 0, r * 1.05, 0, TAU); c.fill(); }
  c.restore();
}
export function blob(c, x, y, r, t, s, kind = 'blob') { // 먹물이, 폴짝이, 쌍둥이
  wake(c, x, y + r * .72, r * 1.3, r * .4, t + s, '205,185,255'); cell(c, kind, (t * .37 + s) % 1 > .955 ? 6 : fr6(t, 7, s), x, y + Math.sin(t * 2.4 + s) * r * .05, r * 3.58);
}
export function turtle(c, x, y, r, t, s) { // 갑옷거북: 맞는 곳은 등의 붉은 보석
  const u = r * 1.9; wake(c, x, y + u * .75, u * 1.3, u * .6, t + s); cell(c, 'turtle', fr6(t, 5, s), x, y + .4 * u, 3.5 * u);
  const p = 1 + Math.sin(t * 4) * .07; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, x, y, r * 1.7, 'rgba(255,80,60,.65)', 'rgba(255,60,50,0)'); c.beginPath(); c.arc(x, y, r * 1.7, 0, TAU); c.fill(); c.restore(); cell(c, 'gem', 0, x, y, r * 1.75 * p);
}
export const JAWS = [25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 90, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155];
export function fish(c, x, y, o) { // 입쩍이: 벌린 입이 각
  const { jaw, rot, r = 60, t, front, dim } = o, mid = rot + jaw / 2, left = Math.cos(mid * D) < 0; c.save(); c.translate(x, y);
  c.fillStyle = 'rgba(2,10,18,.4)'; c.beginPath(); c.ellipse(0, r * .9, r * .95, r * .2, 0, 0, TAU); c.fill();
  c.save(); c.rotate(-mid * D); if (left) c.scale(1, -1); if (dim) c.globalAlpha *= .62; cell(c, 'fish', JAWS.indexOf(jaw), 0, 0, r * 2.9 / .9 * (1 + Math.sin(t * 6) * .012)); c.restore();
  c.strokeStyle = front ? '#ffe08a' : 'rgba(214,239,230,.85)'; c.lineWidth = front ? 6 : 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(...pt(rot, r)); c.lineTo(0, 0); c.lineTo(...pt(rot + jaw, r)); c.stroke(); c.restore();
}
export function octo(c, x, y, r, t, open, hurt) { const X = x + (hurt > 0 ? Math.sin(t * 60) * 8 * hurt : 0); wake(c, x, y + r * .95, r * 1.7, r * .5, t, '255,190,200'); cell(c, 'octo', fr6(t, 5) + (open ? 6 : 0), X, y + Math.sin(t * 1.3) * 3, r * 5 / 1.1); }
export function arm(c, x, y, a, t, p, s) { const u = 62 * (1 + p * .16), w = 3.3 * u * 200 / 270; wake(c, x, y + u * .75, 42, 12, t + s, '255,190,200'); cell(c, 'arm', fr6(t, 4 + p * 6, s), x + .1 * u, y - .46 * u, w); }
export function whale(c, x, y, r, t, angry) { const u = r * .8; wake(c, x, y + u * .8, u * 1.9, u * .4, t, '205,185,255'); cell(c, 'whale', fr6(t, angry ? 9 : 5) + (angry ? 6 : 0), x + .1 * u, y, 4.95 * u); }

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

let ui = 1; export const setUI = k => { const o = ui; ui = k; return o; };
export function pill(c, x, y, txt, o = {}) { let { size = 24, bg = 'rgba(6,28,36,.86)', fg = '#fff3d6', bd = 'rgba(255,214,128,.7)' } = o; size *= ui; c.font = `700 ${size}px Plex, sans-serif`; const w = Math.max(size * 1.5, c.measureText(txt).width + size * .8), h = size * 1.5; c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - h / 2, w, h, h / 2) : c.rect(x - w / 2, y - h / 2, w, h); c.fillStyle = bg; c.fill(); if (bd) { c.strokeStyle = bd; c.lineWidth = 2; c.stroke(); } c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + size * .04); }
export function wedge(c, x, y, r, a0, a1, fill, stroke, lw = 3) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -a0 * D, -a1 * D, a1 > a0); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.beginPath(); c.arc(x, y, r, -a0 * D, -a1 * D, a1 > a0); c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } }

