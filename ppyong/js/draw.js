// 싸움터 그리기
import { X0, Y0, C, COLS, ROWS, FX, MON, cx, cy, END } from './battle.js'; import { LANDS } from './words.js';
const IM = {}; export function pic(p) { if (IM[p]) return IM[p]; const i = new Image(); i.src = `assets/${p}.webp`; return IM[p] = i; }
export const preload = l => Promise.all(l.map(p => { const i = pic(p); return i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }); }));
export const PALS = ['dog', 'pig', 'hedgehog', 'rabbit', 'tiger', 'penguin'];
const SHOT = { flower: 'blossom', daisy: 'blossom', kid: 'ball', fish: 'drop', leaf: 'leaf', hen: 'egg', noodle: 'noodle', brush: 'drop', letter: 'letter', spoon: 'peach', pan: 'pan', kettle: 'steam', stew: 'fire', kite: 'feather', bag: 'books', berries: 'berry', eight: 'candy', comb: 'spark', lie: 'spark', pair: 'heart', corn: 'corn' };
const cv = document.getElementById('field'), g = cv.getContext('2d'); let W = 0, H = 0, D = 1; export const V = { s: 1, x: 0, y: 0, h: 0, th: 0, land: 0, night: false, shake: 0 };
export function size() { D = Math.min(1.75, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
export const field = h => { V.th = Math.min(h, W * .82); }; export const jump = () => { V.h = V.th; };
function view() { const h = V.h, w = W; let s = Math.min(w / 1570, h / 640); s = Math.max(s, w / 2400, h / 1200); V.s = s; const vw = w / s, vh = h / s; V.x = Math.max(0, Math.min(2400 - vw, 1150 - vw / 2)); V.y = Math.max(0, Math.min(1200 - vh, 628 - vh / 2)); }
export const toWorld = (px, py) => [px / V.s + V.x, py / V.s + V.y], toScreen = (x, y) => [(x - V.x) * V.s, (y - V.y) * V.s];
export const cellAt = (px, py) => { if (py > V.h) return null; const [x, y] = toWorld(px, py), c = Math.floor((x - X0) / C), r = Math.floor((y - Y0) / C); return c >= 0 && c < COLS && r >= 0 && r < ROWS ? [c, r] : null; };
let P = [], T = 0; export const parts = { clear() { P = []; } };
const add = o => { if (P.length < 260) P.push({ t: 0, l: .6, vx: 0, vy: 0, g: 0, r: 0, vr: 0, s: 20, ...o }); };
export function burst(x, y, n, imgs, sp = 260, s = 34, l = .8) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = sp * (.4 + Math.random() * .7); add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, g: 620, i: imgs[i % imgs.length], s: s * (.6 + Math.random() * .7), l: l * (.7 + Math.random() * .6), vr: (Math.random() - .5) * 9 }); } }
const CR = ['#ff8fb0', '#5b8def', '#fff3e2', '#ffd23f']; export function crumbs(x, y, n, cs = CR) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 240; add({ x, y: y - 20, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6 - 150, g: 700, c: cs[i % cs.length], s: 7 + Math.random() * 12, l: .5 + Math.random() * .5, vr: 6 }); } }
export const ring = (x, y, r, c, l = .45) => add({ k: 'ring', x, y, s: r, c, l }), word = (t, x, y, c = '#fff', s = 44) => add({ k: 'txt', w: t, x, y, vy: -46, s, c, l: 1.5 }), lane = (y, c) => add({ k: 'lane', x: 0, y, c, l: .38 }), beam = (x, y) => add({ k: 'beam', x, y, l: .32 }), flash = c => add({ k: 'flash', c, l: .4 });
// 쓴 글자가 날아가 물건이 되는 순간
export function appear(o) { ring(o.x, o.y, 120, '#fff6b0', .5); burst(o.x, o.y - 20, o.g === 3 ? 14 : 7, ['star', 'spark'], 300, 34); if (o.g === 3) word(o.w?.w || '', o.x, o.y - 95, '#ffef8a'); else if (o.w) word(o.w.w, o.x, o.y - 80, '#fff', 38); }
const sh = (x, y, w, a = .2) => { g.fillStyle = `rgba(40,30,60,${a})`; g.beginPath(); g.ellipse(x, y, w, w * .3, 0, 0, 7); g.fill(); };
function spr(im, x, y, s, { r = 0, sx = 1, sy = 1, a = 1, w } = {}) { if (!im?.naturalWidth) return; const k = w ? s / im.naturalWidth : s / Math.max(im.naturalWidth, im.naturalHeight), W2 = im.naturalWidth * k, H2 = im.naturalHeight * k; g.save(); g.translate(x, y); g.rotate(r); g.scale(sx, sy); if (a < 1) g.globalAlpha = a; g.drawImage(im, -W2 / 2, -H2, W2, H2); g.restore(); }
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function bar(x, y, w, k, c) { g.fillStyle = 'rgba(43,34,64,.65)'; rr(x - w / 2 - 3, y - 3, w + 6, 15, 8); g.fill(); g.fillStyle = c; rr(x - w / 2, y, Math.max(6, w * k), 9, 5); g.fill(); }
// b 싸움, ui {sel 고른 낱말, hov 가리키는 칸, pal 친구 표정, aim 쓰고 있는 칸}
export function render(b, dt, ui) {
  T += dt; V.h += (V.th - V.h) * Math.min(1, dt * 11); if (Math.abs(V.th - V.h) < .5) V.h = V.th; view(); const S = V.s * D; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2b2a4a'; g.fillRect(0, 0, cv.width, cv.height); V.shake = Math.max(0, V.shake - dt); const q = V.shake * 26;
  g.save(); g.beginPath(); g.rect(0, 0, cv.width, V.h * D); g.clip(); g.setTransform(S, 0, 0, S, (-V.x + Math.sin(T * 60) * q) * S, (-V.y + Math.cos(T * 53) * q) * S); const bg = pic('bg/' + LANDS[V.land].id); if (bg.naturalWidth) g.drawImage(bg, 0, 0, 2400, 1200); if (V.night) { g.fillStyle = 'rgba(28,30,92,.5)'; g.fillRect(0, 0, 2400, 1200); }
  if (!b) { g.restore(); return; }
  if (ui.sel) for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { if (!b.free(c, r)) continue; const hot = ui.hov && ui.hov[0] === c && ui.hov[1] === r; g.fillStyle = hot ? 'rgba(255,255,255,.75)' : `rgba(255,255,255,${.24 + Math.sin(T * 5) * .08})`; rr(X0 + c * C + 8, Y0 + r * C + 8, C - 16, C - 16, 24); g.fill(); if (hot) spr(pic('i/' + ui.sel.i), cx(c), cy(r) + 42, 96, { a: .55 }); }
  if (ui.aim) { const [c, r] = ui.aim; g.strokeStyle = '#ff5a6e'; g.lineWidth = 8; g.setLineDash([22, 14]); g.lineDashOffset = -T * 40; rr(X0 + c * C + 10, Y0 + r * C + 10, C - 20, C - 20, 24); g.stroke(); g.setLineDash([]); }
  // 친구
  const mood = b.over < 0 || ui.sad > 0 ? 'sad' : ui.joy > 0 || b.over > 0 ? 'joy' : 'idle', hop = mood === 'joy' ? Math.abs(Math.sin(T * 9)) * 26 : Math.sin(T * 2.4) * 2; sh(478, 792, 62); spr(pic('c/' + PALS[V.land] + '_' + mood), 478, 796 - hop, 205);
  const L = [...b.a.map(o => ({ y: o.y, o })), ...b.m.map(m => ({ y: m.y + (m.boss ? 40 : .5), m }))].sort((p, r) => p.y - r.y);
  for (const { o, m } of L) o ? ally(b, o) : mon(b, m);
  for (const s of b.b) shot(b, s); fxs(dt);
  g.restore();
}
function ally(b, o) {
  const age = b.t - o.born, real = o.t0 ??= T, a = T - real, p = a < .45 ? 1 + Math.sin(a / .45 * Math.PI) * .35 * (1 - a) : 1, act = o.act != null ? Math.max(0, 1 - (b.t - o.act) * 4) : 0, sz = [0, 84, 104, 126][o.g] * (o.e === 'decoy' ? 1.05 : 1), id = Math.sin(T * 3 + o.id) * .025, y = o.y + 52;
  sh(o.x, y - 2, sz * .42); if (o.g === 3) { g.strokeStyle = 'rgba(255,214,64,.95)'; g.lineWidth = 6; g.beginPath(); g.ellipse(o.x, y - 2, sz * .5, sz * .17, 0, 0, 7); g.stroke(); }
  if (o.e === 'poison') { g.fillStyle = `rgba(176,107,224,${.13 + Math.sin(T * 4) * .04})`; g.beginPath(); g.arc(o.x, o.y, 200, 0, 7); g.fill(); }
  const jx = o.hit > 0 ? Math.sin(T * 70) * 5 : 0, lean = ['bite', 'push'].includes(o.e) ? act * 34 : -act * 7; spr(pic('i/' + o.i), o.x + jx + lean, y, sz, { r: ['bite', 'push'].includes(o.e) ? act * .35 : act * -.08, sx: p * (1 - id), sy: (2 - p) * (1 + id) * (1 + act * .08) });
  if (o.fast) spr(pic('i/note'), o.x + 46, o.y - 40 + Math.sin(T * 6 + o.id) * 6, 28); if (o.hp < o.mh * .98 && o.e !== 'decoy') bar(o.x, y + 8, 82, o.hp / o.mh, o.hp < o.mh * .35 ? '#ff5a4a' : '#5fd068'); if (o.e === 'decoy') { g.globalAlpha = .9; spr(pic('i/dizzy'), o.x + 44, o.y - 24, 36); g.globalAlpha = 1; }
}
function mon(b, m) {
  const s = m.s, still = m.stun > 0, k = Math.sin(m.ph * 2), hop = still || m.eat ? 0 : Math.abs(k) * (m.boss ? 10 : m.fly ? 8 : 20), sq = still ? 0 : (Math.abs(k) - .5) * .1, fly = m.fly ? 44 + Math.sin(T * 3 + m.id) * 8 : 0, y = m.y + (m.boss ? 150 : 56), n = m.k === 'mini' ? 'crumb' : m.boss ? 'boss' + V.land : m.k, im = pic(`m/${n}_${m.hit > 0 || still ? 'hurt' : 'mad'}`);
  sh(m.x, y - 3, s * .36, m.fly ? .13 : .2); const lean = m.eat ? Math.sin(T * 14) * .1 : 0; g.globalAlpha = 1; spr(im, m.x + (m.hit > 0 ? 5 : 0), y - hop - fly, s, { sx: 1 - sq, sy: 1 + sq, r: lean, w: 1 });
  if (m.slow > 0) { g.globalAlpha = .8; spr(pic('i/drop'), m.x + s * .3, y - s * .7, 30); g.globalAlpha = 1; } if (m.ice > 0) { g.globalAlpha = .62; spr(pic('i/ice'), m.x, y + 8 - fly, s * 1.12); g.globalAlpha = 1; } else if (still) for (let i = 0; i < 3; i++) spr(pic('i/star'), m.x + Math.cos(T * 4 + i * 2.1) * s * .3, y - s * (m.boss ? 1.05 : .95) + Math.sin(T * 4 + i * 2.1) * 9, 26);
  if (m.boss) { if (m.shield) { const p = 1 + Math.sin(T * 4) * .02 + m.ping * .2; g.strokeStyle = 'rgba(120,205,255,.95)'; g.fillStyle = 'rgba(140,215,255,.25)'; g.lineWidth = 9; g.beginPath(); g.ellipse(m.x, y - s * .52, s * .66 * p, s * .68 * p, 0, 0, 7); g.fill(); g.stroke(); const t = `[${m.shield.p}]`; g.font = '700 64px Body'; const w = g.measureText(t).width + 56, ty = Math.max(y - s * 1.42, V.y + 44 / V.s); g.fillStyle = '#fff'; rr(m.x - w / 2, ty, w, 92, 30); g.fill(); g.strokeStyle = '#4aa8f0'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#2b2a4a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, m.x, ty + 49); } }
  else if (m.hp < m.mh) bar(m.x, y + 8, Math.max(50, s * .5), m.hp / m.mh, '#ff6b8b');
}
function shot(b, s) { if (s.k === 'dash') { sh(s.x, s.y + 50, 60); spr(pic('i/' + s.i), s.x, s.y + 56 - Math.abs(Math.sin(T * 14)) * 14, s.s, { r: .08 }); if (Math.random() < .6) add({ x: s.x - 60, y: s.y + 40, c: 'rgba(255,255,255,.8)', s: 16 + Math.random() * 14, l: .4, vx: -60, vy: -30 }); return; } const im = SHOT[s.i]; g.save(); g.translate(s.x, s.y - 12); if (s.k === 'lob') g.rotate(T * 8); else if (im && s.k === 'shot') g.rotate(s.pierce ? 0 : T * 7); if (im) { const p = pic('i/' + im); if (p.naturalWidth) g.drawImage(p, -21, -21, 42, 42); } else { g.fillStyle = s.slow ? '#5bb8ff' : '#ffd23f'; g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); g.stroke(); } g.restore(); }
function fxs(dt) {
  for (const p of P) { p.t += dt; const k = p.t / p.l; if (k >= 1) continue; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; const a = 1 - k; g.globalAlpha = Math.min(1, a * 2);
    if (p.k === 'ring') { g.strokeStyle = p.c; g.lineWidth = 16 * a + 2; g.beginPath(); g.arc(p.x, p.y, p.s * (.25 + .75 * Math.sqrt(k)), 0, 7); g.stroke(); } else if (p.k === 'txt') { g.font = `700 ${p.s}px Body`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 11; g.lineJoin = 'round'; g.strokeStyle = '#2b2a4a'; g.strokeText(p.w, p.x, p.y); g.fillStyle = p.c; g.fillText(p.w, p.x, p.y); } else if (p.k === 'lane') { g.globalAlpha = a * .7; g.fillStyle = p.c; g.fillRect(X0, p.y - C / 2 + 6, C * COLS + 400, C - 12); } else if (p.k === 'beam') { g.fillStyle = '#fff7b8'; g.globalAlpha = a * .9; g.fillRect(p.x + 30, p.y - 26 * a, 2400, 52 * a); g.fillStyle = '#fff'; g.fillRect(p.x + 30, p.y - 11 * a, 2400, 22 * a); } else if (p.k === 'flash') { g.globalAlpha = a * .55; g.fillStyle = p.c; g.fillRect(0, 0, 2400, 1200); }
    else if (p.i) { const im = pic('i/' + p.i); if (im.naturalWidth) { g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.drawImage(im, -p.s / 2, -p.s / 2, p.s, p.s); g.restore(); } } else { g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.r); rr(-p.s / 2, -p.s / 2, p.s, p.s * .7, 4); g.fill(); g.restore(); } } g.globalAlpha = 1; P = P.filter(p => p.t < p.l);
}
