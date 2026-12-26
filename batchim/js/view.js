// 싸움터 그리기와 손가락 놀이
import { WORDS, MONS, BOSSES, CHAPTERS, COLOR, JNAME, SOUND, atOf, compose } from './data.js';
import { X_STONE } from './battle.js';
import { pic, drawGlyph, jamo, rr, bgs, FONT, ratio } from './art.js';
import { say, fx } from './sound.js';

const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const back = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

export class View {
  constructor(cv) {
    this.cv = cv; this.g = cv.getContext('2d'); this.drags = new Map(); this.sel = -1;
    this.fit(); addEventListener('resize', () => this.fit());
    cv.addEventListener('pointerdown', (e) => this.down(e)); cv.addEventListener('pointermove', (e) => this.move(e));
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => this.up(e, n));
  }
  fit() {
    const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1);
    this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d);
    const s = Math.min(w / 1280, h / 640); this.k = s * d; this.css = s; this.W = w / s; this.H = h / s;
    this.LH = Math.min(this.H, 960); this.oy = (this.H - this.LH) / 2; this.ox = (this.W - 1280) / 2;
    // 폭이 좁고 긴 화면에서는 길 사이를 넓힌다.
    this.top = this.oy + this.LH * 0.235; this.trayY = this.oy + this.LH - 74; const b = this.trayY - 82;
    this.gap = (b - this.top) / 3; this.bg = null;
  }
  laneY(i) { return this.top + this.gap * (i + 1) - this.gap * 0.12; } // 발이 닿는 높이
  start(b) { this.b = b; this.fxs = []; this.t = 0; this.hero = { x: 118, y: this.laneY(1), pose: 'idle', t: 0 }; this.shake = 0; this.banner = null; this.drags.clear(); this.sel = -1; this.bg = null; this.tut = b.s.i === 0 ? 3 : 0; this.bossF = 1; this.mixT = 0; this.iceWig = 0; this.pops = []; this.heartPop = 0; this.gl = 0; }

  // ── 손가락
  pt(e) { return [e.clientX / this.css - this.ox, e.clientY / this.css]; }
  tileAt(x, y) { const n = this.b.tray.length; for (let k = 0; k < n; k++) { const [tx, ty] = this.tilePos(k); if (Math.abs(x - tx) < 54 && Math.abs(y - ty) < 62) return k; } return -1; }
  tilePos(k) { const n = this.b.tray.length; return [600 + (k - (n - 1) / 2) * 112, this.trayY]; }
  laneAt(x, y, wide) { if (y > this.trayY - 66 || y < this.top - 40) return -1; if (!wide && x > 470) return -1; const i = clamp(Math.floor((y - this.top) / this.gap), 0, 2); return this.b.lanes[i].on ? i : -1; }
  monAt(x, y) { let r = null; for (const m of this.b.mons) { if (m.out) continue; const Y = this.laneY(m.lane), s = this.size(m); if (x > m.x - s * 1.3 && x < m.x + s * 0.55 && y > Y - s * 1.2 && y < Y + 10 && (!r || m.x < r.x)) r = m; } return r; }
  down(e) {
    if (!this.b || this.paused || this.b.over) return; e.preventDefault(); const [x, y] = this.pt(e); try { this.cv.setPointerCapture(e.pointerId); } catch { /* 흉내 낸 손가락 */ }
    const k = this.tileAt(x, y);
    if (k >= 0) {
      if (this.b.wipe(k)) return;
      if (this.b.tray[k].cd > 0) return;
      fx('grab'); this.drags.set(e.pointerId, { k, x, y, x0: x, y0: y, moved: false }); return;
    }
    if (Math.hypot(x - 1178, y - this.trayY) < 76) { if (this.b.gauge >= 100) this.onSmash(); else { fx('tap'); this.clubWig = 0.4; } return; }
    { const l = this.laneAt(x, y); if (l >= 0 && this.b.crack(l)) return; }
    if (this.sel >= 0) { const l = this.laneAt(x, y, true); if (l >= 0) { const s = this.sel; this.sel = -1; this.onCast(l, s); return; } }
    const m = this.monAt(x, y); if (m) { this.ask(m, true); return; }
    const l = this.laneAt(x, y); if (l >= 0) { fx('tap'); }
  }
  move(e) { const d = this.drags.get(e.pointerId); if (!d) return; [d.x, d.y] = this.pt(e); if (Math.hypot(d.x - d.x0, d.y - d.y0) > 16) d.moved = true; }
  up(e, n) {
    const d = this.drags.get(e.pointerId); if (!d) return; this.drags.delete(e.pointerId); if (n === 'pointercancel') return;
    if (!d.moved) { this.sel = this.sel === d.k ? -1 : d.k; say(JNAME[this.b.tray[d.k].j], true); return; }
    this.sel = -1; const l = this.laneAt(d.x, d.y - 20, true); if (l >= 0) this.onCast(l, d.k); else fx('tap');
  }
  ask(m, now) { const w = m.wants[0]; if (!w) return; w.said = true; m.say = 0.5; say(w.w, now); }

  // ── 규칙에서 온 일을 그림으로
  event(e) {
    const b = this.b, F = this.fxs;
    switch (e.type) {
      case 'cast': {
        const W = WORDS[e.word], y = this.laneY(e.lane); this.heroTo(e.lane, 'swing'); fx('thump'); if (e.exact) setTimeout(() => fx('good', e.combo), 90);
        this.banner = { w: e.word, at: e.at, j: e.jong, t: 0, exact: e.exact, combo: e.combo || 0 };
        this.burst(X_STONE, y - 50, COLOR[e.jong], 14); this.launch(e, W.kind, y); if (this.tut && e.exact) this.tut--; break;
      }
      case 'miss': this.heroTo(e.lane, 'swing'); fx('miss'); this.banner = { w: e.word, at: e.at, j: e.jong, t: 0, bad: true }; for (let i = 0; i < 9; i++) F.push({ k: 'puff', x: X_STONE + (Math.random() - 0.5) * 60, y: this.laneY(e.lane) - 40, vx: (Math.random() - 0.5) * 120, vy: -Math.random() * 110, t: 0, d: 0.7, r: 16 + Math.random() * 16 }); break;
      case 'happy': { const m = e.m; m.fx = 1; setTimeout(() => fx('munch'), 260); this.pops.push({ j: WORDS[e.word].jong, x: m.x, y: this.laneY(m.lane) - 60, t: -0.35 }); this.hearts(m.x, this.laneY(m.lane) - 70, 6); break; }
      case 'bite': setTimeout(() => fx('munch'), 200); this.pops.push({ j: WORDS[e.word].jong, x: e.m.x, y: this.laneY(e.m.lane) - 60, t: -0.2 }); break;
      case 'leak': fx('leak'); this.shake = 0.5; this.hero.pose = 'sad'; this.hero.t = -0.6; this.heartPop = 0.6; break;
      case 'pillow': fx('whoosh'); this.burst(330, this.laneY(e.m.lane) - 40, '#fff', 16); break;
      case 'heal': fx('heal'); this.heartPop = 0.6; this.hearts(90, this.laneY(e.lane) - 70, 8); break;
      case 'smash': fx('smash'); this.shake = 0.7; F.push({ k: 'slam', t: 0, d: 0.9 }); for (let i = 0; i < 3; i++) this.burst(400 + i * 300, this.laneY(1) - 60, ['#ffd23f', '#ff7b54', '#5fd38d'][i], 26); break;
      case 'clang': fx('clang'); this.burst(e.m.x - 30, this.laneY(e.m.lane) - 90, '#dfe6ee', 8); break;
      case 'ice': fx('ice'); { const y = this.laneY(e.lane) - 50; F.push({ k: 'snow', x: e.m.x - 60, y: this.laneY(e.m.lane) - 90, tx: X_STONE, ty: y, t: 0, d: 0.45 }); } break;
      case 'crack': fx(e.left ? 'crack' : 'shatter'); this.burst(X_STONE, this.laneY(e.lane) - 50, '#d8f3ff', e.left ? 7 : 22); this.iceWig = 0.25; break;
      case 'mix': fx('whoosh'); this.mixT = 0.55; this.mixFrom = e.map; for (const d of this.drags.values()) d.k = e.map[d.k]; if (this.sel >= 0) this.sel = e.map[this.sel]; break;
      case 'charge': fx('charge'); break;
      case 'dash': fx('whoosh'); fx('thump'); this.shake = 0.4; break;
      case 'foil': fx('gong'); this.burst(e.m.x - 40, this.laneY(e.m.lane) - 110, '#ffe14d', 26); break;
      case 'rage': fx('rush'); this.shake = 0.5; for (let i = 0; i < 10; i++) F.push({ k: 'puff', x: e.m.x + (Math.random() - 0.5) * 120, y: this.laneY(e.m.lane) - 150, vx: (Math.random() - 0.5) * 160, vy: -90 - Math.random() * 90, t: 0, d: 0.8, r: 18 }); break;
      case 'gold': fx('coin'); for (let i = 0; i < 10; i++) F.push({ k: 'coin', x: e.m.x, y: this.laneY(e.m.lane) - 60, vx: (Math.random() - 0.5) * 300, vy: -220 - Math.random() * 200, t: 0, d: 1 }); break;
      case 'slime': fx('slime'); F.push({ k: 'spit', x: e.m.x, y: this.laneY(e.m.lane) - 120, to: e.k, t: 0, d: 0.5 }); break;
      case 'wipe': fx('tap'); { const [x, y] = this.tilePos(e.k); this.burst(x, y, '#4b3b78', 9); } break;
      case 'rush': fx('rush'); this.rush = 2.4; say(e.last ? '마지막이야! 힘내!' : '몰려온다!', true); break;
      case 'target': if (e.m.x < 1290) this.ask(e.m); break;
      case 'spawn': if (e.m.kind === 'boss') fx('rush'); if (MONS[e.m.kind].gold) fx('coin'); break;
      default:
    }
  }
  aura(x, y, r, u) { // 돌진하려고 힘을 모으는 빛
    const g = this.g; g.save(); g.translate(x, y); g.shadowColor = '#ff9d00'; g.shadowBlur = 14 * this.k; g.strokeStyle = '#ffe23a'; g.lineWidth = 8; g.lineJoin = 'round'; g.globalAlpha = 0.5 + 0.5 * u;
    for (let i = 0; i < 7; i++) { if (Math.sin(this.t * 23 + i * 9) < -0.2) continue; g.save(); g.rotate(i * 0.9 + Math.floor(this.t * 12) * 0.37); g.beginPath(); g.moveTo(r, 0); g.lineTo(r * 1.15, 14); g.lineTo(r * 1.22, -10); g.lineTo(r * 1.45, 8); g.stroke(); g.restore(); }
    g.restore();
  }
  heroTo(l, pose) { this.hero.ty = this.laneY(l); this.hero.pose = pose; this.hero.t = 0; }
  burst(x, y, c, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 80 + Math.random() * 240; this.fxs.push({ k: 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, c, t: 0, d: 0.5 + Math.random() * 0.4, r: 4 + Math.random() * 7 }); } }
  hearts(x, y, n) { for (let i = 0; i < n; i++) this.fxs.push({ k: 'heart', x: x + (Math.random() - 0.5) * 70, y, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 90, t: -i * 0.06, d: 1.1, r: 22 + Math.random() * 12 }); }
  launch(e, kind, y) {
    const F = this.fxs, w = e.word, m = e.m, tx = m ? m.x - 20 : 900, d = clamp((tx - X_STONE) / 1500, 0.22, 0.5);
    if (kind === 'feed' || (e.exact && ['wall', 'heal', 'wave', 'burn', 'freeze', 'stun'].includes(kind))) F.push({ k: 'throw', w, x: X_STONE, y: y - 60, tx, ty: y - 60, t: 0, d, s: 84 });
    if (kind === 'roll') { F.push({ k: 'run', w, y, t: 0, d: 0.95 }); fx('roll'); }
    if (kind === 'wall') { fx('wall'); }
    if (kind === 'wave') { fx('wave'); F.push({ k: 'wave', w, y, t: 0, d: 0.9 }); }
    if (kind === 'burn') { fx('fire'); F.push({ k: 'glow', w, x: tx, y, t: 0, d: 1.2 }); }
    if (kind === 'freeze') { fx('ice'); for (let i = 0; i < 9; i++) F.push({ k: 'fall', w, x: 380 + i * 95 + Math.random() * 40, y: y - 170, ty: y - 10, t: -Math.random() * 0.5, d: 0.9, s: 34 + Math.random() * 18 }); }
    if (kind === 'stun') { fx('gong'); F.push({ k: 'ring', w, y: y - 60, t: 0, d: 1.1 }); }
    if (kind === 'hit') { fx('whoosh'); F.push({ k: 'throw', w, x: X_STONE, y: y - 60, tx, ty: y - 55, t: 0, d: d * 0.8, s: 130, straight: true }); }
    if (kind === 'tool') { fx('whoosh'); for (let i = 0; i < 3; i++) F.push({ k: 'throw', w, x: X_STONE, y: y - 60, tx: tx + i * 90, ty: y - 55, t: -i * 0.09, d, s: 74, spin: 9 }); }
    if (kind === 'heal') { fx('heal'); for (let i = 0; i < 7; i++) F.push({ k: 'fall', w, x: 40 + i * 34, y: y - 190, ty: y - 10, t: -Math.random() * 0.4, d: 1, s: 34 }); }
  }
  size(m) { return Math.min(this.gap * 1.02, 170) * MONS[m.kind].size * (m.kind === 'boss' ? 0.86 : 1); }

  // ── 그리기
  drawBg() {
    const c = (this.bg = document.createElement('canvas')); c.width = this.cv.width; c.height = this.cv.height; const g = c.getContext('2d'); g.scale(this.k, this.k);
    const ch = CHAPTERS[this.b.s.ch], im = bgs[ch.bg], s = Math.max(this.W / im.width, this.H / im.height), w = im.width * s, h = im.height * s;
    g.drawImage(im, (this.W - w) / 2, (this.H - h) * 0.85, w, h);
    for (let i = 0; i < 3; i++) {
      if (!this.b.lanes[i].on) continue;
      const y = this.laneY(i) - this.gap * 0.3, hh = this.gap * 0.46, r = hh / 2;
      g.save(); g.shadowColor = 'rgba(40,20,0,.28)'; g.shadowBlur = 14 * this.k; g.shadowOffsetY = 6 * this.k;
      const gr = g.createLinearGradient(0, y, 0, y + hh); gr.addColorStop(0, ch.lane[0]); gr.addColorStop(1, ch.lane[1]); g.fillStyle = gr;
      g.beginPath(); g.moveTo(this.ox + 170, y); const X1 = this.W + 60;
      for (let x = this.ox + 170; x <= X1; x += 60) g.quadraticCurveTo(x + 30, y + ((x / 60) % 2 ? 5 : -5), x + 60, y);
      g.lineTo(X1, y + hh); for (let x = X1; x >= this.ox + 170; x -= 60) g.quadraticCurveTo(x - 30, y + hh + ((x / 60) % 2 ? 5 : -5), x - 60, y + hh);
      g.arc(this.ox + 170, y + r, r, Math.PI / 2, -Math.PI / 2); g.fill(); g.restore();
      // 찰흙을 손끝으로 누른 자국
      g.save(); g.globalAlpha = 0.13; for (let q = 0; q < 46; q++) { const x = this.ox + 180 + ((q * 97.3) % (this.W - this.ox - 180)), yy = y + 10 + ((q * 37.7) % (hh - 20)); g.fillStyle = q % 2 ? '#fff' : '#3a1d00'; g.beginPath(); g.ellipse(x, yy, 13 + (q % 5) * 3, 4 + (q % 3), 0.2, 0, 7); g.fill(); } g.restore();
    }
  }
  draw(dt) {
    const { g, b } = this; if (!b) return; this.t += dt; if (!this.bg) this.drawBg();
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.bg, 0, 0);
    this.shake = Math.max(0, this.shake - dt); const q = this.shake * 16;
    g.setTransform(this.k, 0, 0, this.k, (this.ox + Math.sin(this.t * 61) * q) * this.k, Math.cos(this.t * 47) * q * this.k);
    this.drawHome(dt); for (let i = 0; i < 3; i++) if (b.lanes[i].on) this.drawLane(i, dt);
    this.drawHero(dt); this.drawFx(dt); this.drawWants(dt); this.drawHud(dt); this.drawTray(dt); this.drawBanner(dt); if (this.tut) this.drawTut();
    if (this.rush > 0) { this.rush -= dt; g.save(); g.globalAlpha = 0.35 * Math.abs(Math.sin(this.rush * 5)); const gr = g.createLinearGradient(1280 + this.ox, 0, 980, 0); gr.addColorStop(0, '#ff3b2f'); gr.addColorStop(1, 'rgba(255,59,47,0)'); g.fillStyle = gr; g.fillRect(980, 0, 400 + this.ox, this.H); g.restore(); }
  }
  shadow(x, y, w) { const g = this.g; g.fillStyle = 'rgba(40,20,0,.22)'; g.beginPath(); g.ellipse(x, y, w, w * 0.22, 0, 0, 7); g.fill(); }
  drawHome() { const y = this.laneY(2) - this.gap * 0.55, h = Math.min(this.gap * 2.3, 420); const s = 1 + Math.sin(this.t * 1.3) * 0.008; this.shadow(26, y, h * 0.3); pic(this.g, 'tree', 26, y + 6, h, { sy: s }); }
  drawLane(i) {
    const { g, b } = this, l = b.lanes[i], y = this.laneY(i);
    if (l.slow > 0) { g.save(); g.globalAlpha = Math.min(0.5, l.slow); g.fillStyle = '#bfe9ff'; rr(g, 330, y - this.gap * 0.28, 960 + this.ox, this.gap * 0.42, 30); g.fill(); g.restore(); }
    // 떨어뜨릴 수 있는 길을 밝힌다.
    const over = [...this.drags.values()].some((d) => d.moved && this.laneAt(d.x, d.y - 20, true) === i);
    if (over || this.sel >= 0) { g.save(); g.globalAlpha = over ? 0.5 : 0.18 + 0.1 * Math.sin(this.t * 6); g.fillStyle = '#fff6b0'; rr(g, 150, y - this.gap * 0.33, 1130 + this.ox, this.gap * 0.52, 40); g.fill(); g.restore(); }
    // 글자 돌
    const n = (l.base || '무').length, sz = Math.min(this.gap * 0.98, 150), wide = n > 1 ? 1 + (n - 1) * 0.42 : 1, pop = l.lock > 0.75 ? 1 + (l.lock - 0.75) * 0.9 : 1, X = X_STONE;
    const hh = sz * pop, ww = sz * wide * pop, cy = y + 8 - hh / 2;
    this.shadow(X, y + 6, ww * 0.52); pic(g, 'stone', X, y + 10, hh, { sx: (ww / hh) / ratio('stone') });
    if (l.base) {
      const wob = l.word && !WORDS[l.word] ? Math.sin(this.t * 45) * 5 * l.lock : 0, f = l.flip > 0 ? Math.abs(Math.cos((l.flip / 0.3) * Math.PI)) : 1;
      g.save(); g.translate(X + wob, cy); g.scale(1, f);
      const fs = Math.min(hh * 0.62, (ww * 0.86) / n);
      if (l.word) drawGlyph(g, l.word, l.at, l.word === l.base ? '' : jongOf(l.word, l.at), 0, 0, fs * 1.12, { ink: WORDS[l.word] ? '#3d2b1f' : '#9a8f86' });
      else {
        drawGlyph(g, l.base, -1, '', 0, -hh * 0.1, fs);
        const sx = (l.at - (n - 1) / 2) * fs * 0.92, bw = Math.min(fs * 0.72, 50), bh = hh * 0.2, sy = hh * 0.29, pul = 0.5 + 0.5 * Math.sin(this.t * 4);
        g.fillStyle = over ? '#fff3a0' : 'rgba(255,255,255,.75)'; g.strokeStyle = over ? '#ff9f1c' : `rgba(217,119,6,${0.55 + pul * 0.45})`; g.lineWidth = 3.5; g.setLineDash([8, 6]); g.lineDashOffset = -this.t * 14;
        rr(g, sx - bw / 2, sy - bh / 2, bw, bh, 8); g.fill(); g.stroke(); g.setLineDash([]);
      }
      g.restore();
      if (l.ice) ice(g, X + Math.sin(this.t * 60) * 5 * (this.iceWig > 0 ? 1 : 0), cy, ww * 1.14, hh * 1.12, 3 - l.ice);
    }
    if (l.wall) { const s = Math.min(this.gap * 0.95, 140), a = Math.min(1, l.wall.t * 2), age = 5 - l.wall.t, k = age < 0.3 ? back(age / 0.3) : 1; this.shadow(l.wall.x, y + 2, s * 0.45); pic(g, l.wall.word, l.wall.x, y + 6, s * k, { a, w: s * 1.2 }); }
    for (const m of b.mons.filter((m) => m.lane === i).sort((p, q) => q.x - p.x)) this.drawMon(m, y);
  }
  drawMon(m, y) {
    const g = this.g, M = MONS[m.kind], s = this.size(m), k = M.boss ? BOSSES[this.b.s.ch].art : m.kind, fly = M.fly ? 26 + Math.sin(this.t * 4 + m.id) * 8 : 0;
    const walk = this.t * (3 + M.sp * 4) + m.id, moving = !m.stop || m.stop <= 0;
    let pose = 'walk', x = m.x, yy = y - fly, rot = 0, sx = 1, sy = 1, a = 1;
    if (m.out === 'happy') { const t = m.outT; pose = t < 0.3 ? 'open' : 'happy'; if (t > 0.75) { const u = t - 0.75; x += u * 420; yy -= Math.abs(Math.sin(u * 9)) * 46; a = clamp(1 - (u - 0.45) / 0.4, 0, 1); } else { sy = 1 + Math.sin(t * 22) * 0.06; sx = 2 - sy; } }
    else if (m.out === 'leak') { const t = m.outT; pose = 'happy'; x -= t * 90; a = clamp(1.3 - t, 0, 1); }
    else if (m.out === 'gone') { x -= m.outT * 420; yy -= Math.abs(Math.sin(m.outT * 12)) * 30; a = clamp(1.2 - m.outT, 0, 1); }
    else if (m.push > 0) { pose = 'dizzy'; rot = 0.16; }
    else if (m.charge > 0) { pose = 'open'; const u = 1 - Math.min(1, m.charge / 3.6); x += u * 34 + Math.sin(this.t * 70) * (2 + u * 5); sy = 1 - u * 0.1; sx = 1 + u * 0.08; g.save(); g.globalAlpha = (0.18 + 0.32 * u) * (0.6 + 0.4 * Math.sin(this.t * (8 + u * 14))); g.fillStyle = '#ff5a2e'; for (let q = x - s * 0.5; q > 340; q -= 74) { g.beginPath(); g.moveTo(q, y - 34); g.lineTo(q - 40, y - 8); g.lineTo(q, y + 18); g.lineTo(q - 4, y - 2 + 6); g.lineTo(q - 14, y - 8); g.lineTo(q - 4, y - 20); g.fill(); } g.restore(); this.aura(x, y - s * 0.45, s * (0.62 + u * 0.12), u); }
    else if (m.dash > 0) { pose = 'open'; rot = -0.2; if (Math.random() < 0.7) this.fxs.push({ k: 'puff', x: x + s * 0.3, y: y - 8, vx: 90, vy: -40, t: 0, d: 0.45, r: 16 }); }
    else if (m.chew > 0) pose = 'happy';
    else if (!moving) { pose = 'dizzy'; rot = Math.sin(this.t * 7) * 0.07; }
    else { rot = Math.sin(walk) * 0.055; sy = 1 + Math.abs(Math.sin(walk)) * 0.035; yy -= Math.abs(Math.sin(walk)) * 5; if (m.x < 520 && Math.sin(this.t * 6) > 0) pose = 'open'; }
    if (m.hop > 0) yy -= Math.sin((m.hop / 0.6) * Math.PI) * 60;
    this.shadow(x, y + 2, s * 0.36); pic(g, `${k}_${pose}`, x, yy + 6, s, { rot, sx, sy, a });
    if (M.gold && !m.out && Math.random() < 0.15) this.fxs.push({ k: 'dot', x: x + (Math.random() - 0.5) * s, y: yy - Math.random() * s, vx: 0, vy: 0, c: '#fff3a0', t: 0, d: 0.5, r: 6 });
    if (!m.out && !M.boss && m.n > 1) for (let i = 0; i < m.n; i++) { g.beginPath(); g.arc(x + (i - (m.n - 1) / 2) * 20, y + 16, 7, 0, 7); g.fillStyle = i < m.wants.length ? '#ff6b6b' : '#fff'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#5b3a1e'; g.stroke(); }
  }
  // 무엇을 먹고 싶은지 보여 주는 생각 주머니
  drawWants(dt) {
    const { g, b } = this;
    const rank = (m) => (b.lanes[m.lane].target === m.id ? 1 : 0); // 먼저 먹여야 할 것이 위에 보이게
    for (const m of [...b.mons].sort((p, q) => rank(p) - rank(q) || q.x - p.x)) {
      if (m.out || m.x > 1330) continue; const w = m.wants[0], l = b.lanes[m.lane], first = l.target === m.id, s = this.size(m), y = this.laneY(m.lane);
      if (first && !w.said && m.x < 1290) this.ask(m);
      m.say = Math.max(0, (m.say || 0) - dt); w.a = Math.min(1, (w.a || 0) + dt * 4);
      const K = (first ? 1 : 0.58) * back(w.a) * (1 + m.say * 0.25), bw = Math.min(118, this.gap * 0.98) * K, bh = bw;
      const x = m.x - s * (MONS[m.kind].boss ? 0.4 : 0.32) - bw / 2, cy = y - (MONS[m.kind].boss ? Math.min(this.gap * 1.02, 170) : s) * (first ? 0.62 : 0.75) - (MONS[m.kind].fly ? 20 : 0);
      const n = (l.base || '무').length, X = Math.max(X_STONE + (Math.min(this.gap * 0.98, 150) * (1 + (n - 1) * 0.42) + bw) / 2 + 4, x); // 글자 돌과 겹치지 않게
      g.save(); g.shadowColor = 'rgba(50,25,0,.3)'; g.shadowBlur = 8 * this.k; g.shadowOffsetY = 3 * this.k; g.fillStyle = '#fffdf6';
      rr(g, X - bw / 2, cy - bh / 2, bw, bh, bw * 0.24); g.fill(); g.beginPath(); g.moveTo(X + bw / 2 - 3, cy + bh * 0.02); g.lineTo(X + bw / 2 + 14 * K, cy + bh * 0.16); g.lineTo(X + bw / 2 - 3, cy + bh * 0.24); g.fill(); g.restore();
      if (first) { g.lineWidth = 4; g.strokeStyle = w.hint ? COLOR[WORDS[w.w].jong] : '#ffb648'; rr(g, X - bw / 2, cy - bh / 2, bw, bh, bw * 0.24); g.stroke(); }
      const W = WORDS[w.w], showWord = w.mode === 'L' || w.hint;
      if (w.mode === 'S' && !w.tries && !w.hint) { speaker(g, X, cy, bw * 0.5, this.t); }
      else if (showWord) { pic(g, w.w, X, cy - bh * 0.17, bh * 0.52, { ay: 0.5, w: bw * 0.8 }); drawGlyph(g, w.w, W.at, W.jong, X, cy + bh * 0.28, bw * 0.4, { w: bw * 0.86 }); }
      else pic(g, w.w, X, cy, bh * 0.78, { ay: 0.5, w: bw * 0.82 });
    }
  }
  drawHero(dt) {
    const h = this.hero, near = this.b.lanes.reduce((a, l) => (Math.abs(this.laneY(l.i) - h.y) < Math.abs(this.laneY(a.i) - h.y) ? l : a)); h.x = lerp(h.x, 118 - 30 * Math.min(2, (near.base || '무').length - 1), 0.2); if (h.ty != null) h.y = lerp(h.y, h.ty, 1 - Math.exp(-dt * 16)); h.t += dt;
    let pose = h.pose, rot = 0, y = h.y; if (this.b.over === 'win') { pose = 'cheer'; y -= Math.abs(Math.sin(this.t * 7)) * 26; } else if (this.b.over === 'lose') pose = 'sad';
    else if (pose === 'swing') { rot = h.t < 0.12 ? -0.35 + h.t * 6 : 0.3 * Math.exp(-(h.t - 0.12) * 9); if (h.t > 0.42) { h.pose = this.b.combo >= 3 ? 'cheer' : 'idle'; h.t = 0; } }
    else if (pose !== 'idle' && h.t > 0.7) h.pose = 'idle';
    const s = Math.min(this.gap * 1.12, 168), br = 1 + Math.sin(this.t * 3) * 0.012; this.shadow(h.x + 24, h.y + 4, s * 0.3); pic(this.g, 'hero_' + pose, h.x + 24, y + 8, s, { rot, sy: br });
  }
  drawFx(dt) {
    const g = this.g; this.fxs = this.fxs.filter((f) => (f.t += dt) < f.d);
    for (const f of this.fxs) {
      if (f.t < 0) continue; const u = f.t / f.d;
      if (f.k === 'dot') { f.vy += 620 * dt; f.x += f.vx * dt; f.y += f.vy * dt; g.globalAlpha = 1 - u * u; g.fillStyle = f.c; g.beginPath(); g.arc(f.x, f.y, f.r * (1 - u * 0.5), 0, 7); g.fill(); g.globalAlpha = 1; }
      else if (f.k === 'puff') { f.x += f.vx * dt; f.y += f.vy * dt; g.globalAlpha = 0.8 * (1 - u); g.fillStyle = '#e9e2d8'; g.beginPath(); g.arc(f.x, f.y, f.r * (0.6 + u), 0, 7); g.fill(); g.globalAlpha = 1; }
      else if (f.k === 'heart') { f.x += f.vx * dt; f.y += f.vy * dt; pic(g, 'heart', f.x, f.y, f.r, { a: 1 - u * u }); }
      else if (f.k === 'throw') { const x = lerp(f.x, f.tx, u), y = lerp(f.y, f.ty, u) - (f.straight ? 0 : Math.sin(u * Math.PI) * 90); pic(g, f.w, x, y, f.s, { ay: 0.5, rot: f.spin ? f.t * f.spin * 2 : Math.sin(u * 6) * 0.3, w: f.s * 1.3 }); }
      else if (f.k === 'run') { const x = lerp(X_STONE, 1400, u * u * 0.4 + u * 0.6), s = Math.min(this.gap * 0.95, 140), ball = f.w === '공'; pic(g, f.w, x, f.y - (ball ? s * 0.4 : Math.abs(Math.sin(u * 22)) * 16), ball ? s * 0.8 : s, { ay: ball ? 0.5 : 1, rot: ball ? u * 20 : Math.sin(u * 22) * 0.09 }); if (Math.random() < 0.6) this.fxs.push({ k: 'puff', x: x - 40, y: f.y - 6, vx: -40, vy: -30, t: 0, d: 0.45, r: 9 }); }
      else if (f.k === 'wave') { const x = lerp(X_STONE, 1380, u); g.save(); g.globalAlpha = 0.85 * Math.min(1, (1 - u) * 3); for (let i = 0; i < 4; i++) { const X = x - i * 46, H = this.gap * (0.72 - i * 0.12); g.fillStyle = ['#3aa7f0', '#5cbcf7', '#8bd3fb', '#c2e9ff'][i]; g.beginPath(); g.moveTo(X - 70, f.y + 6); g.quadraticCurveTo(X - 20, f.y - H * 1.15, X + 34, f.y - H); g.quadraticCurveTo(X + 8, f.y - H * 0.5, X + 50, f.y + 6); g.fill(); } g.restore(); pic(g, f.w, x - 50, f.y - this.gap * 0.6, 60, { ay: 0.5, w: 70, rot: Math.sin(u * 14) * 0.2 }); }
      else if (f.k === 'glow') { const s = 90 + u * 40; g.save(); g.globalAlpha = Math.sin(u * Math.PI) * 0.8; const gr = g.createRadialGradient(f.x, f.y - 60, 0, f.x, f.y - 60, 260); gr.addColorStop(0, '#fff3a8'); gr.addColorStop(0.5, 'rgba(255,190,60,.5)'); gr.addColorStop(1, 'rgba(255,170,40,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(f.x, f.y - 60, 270, this.gap * 0.75, 0, 0, 7); g.fill(); g.restore(); pic(g, f.w, f.x, f.y - 70, s, { ay: 0.5, a: 1 - u ** 3, rot: Math.sin(f.t * 12) * 0.08 }); }
      else if (f.k === 'fall') { const y = lerp(f.y, f.ty, Math.min(1, u * 1.3)); pic(g, f.w, f.x + Math.sin(f.t * 5 + f.x) * 14, y, f.s, { ay: 0.5, a: u > 0.7 ? (1 - u) / 0.3 : 1, rot: f.t * 2, w: f.s * 1.2 }); }
      else if (f.k === 'ring') { for (let i = 0; i < 3; i++) { const r = (u * 1.4 - i * 0.18) * 900; if (r > 0) { g.globalAlpha = 0.6 * (1 - u); g.lineWidth = 12; g.strokeStyle = '#ffd34d'; g.beginPath(); g.ellipse(X_STONE + 60, f.y, r, r * 0.5, 0, 0, 7); g.stroke(); } } g.globalAlpha = 1; pic(g, f.w, X_STONE + 110, f.y, 110, { ay: 0.5, rot: Math.sin(f.t * 40) * 0.16 * (1 - u), a: 1 - u ** 4 }); }
      else if (f.k === 'coin') { f.vy += 900 * dt; f.x += f.vx * dt; f.y += f.vy * dt; coin(g, f.x, f.y, 17, f.t * 9); }
      else if (f.k === 'snow') { const x = lerp(f.x, f.tx, u), y = lerp(f.y, f.ty, u) - Math.sin(u * 3.14) * 90; g.fillStyle = '#eefaff'; g.strokeStyle = '#9cd4f0'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.stroke(); }
      else if (f.k === 'spit') { const [x, y] = this.tilePos(f.to), X = lerp(f.x, x, u), Y = lerp(f.y, y, u) - Math.sin(u * 3.14) * 120; blob(g, X, Y, 24, INK); }
      else if (f.k === 'slam') { g.save(); g.globalAlpha = 0.5 * (1 - u); g.fillStyle = '#fff6c9'; g.fillRect(-this.ox, 0, this.W, this.H); g.globalAlpha = 1 - u ** 3; g.translate(640, this.laneY(1)); g.rotate(lerp(-1.5, 0.35, Math.min(1, u * 4))); club(g, 0, -140, 330); g.restore(); }
    }
    this.pops = this.pops.filter((p) => (p.t += dt * 1.5) < 1);
    for (const p of this.pops) { if (p.t < 0) continue; const u = p.t * p.t, x = lerp(p.x, 1178, u), y = lerp(p.y, this.trayY, u) - Math.sin(p.t * 3.14) * 70; g.fillStyle = COLOR[p.j]; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); jamo(g, p.j, x, y, 30); }
  }
  drawHud(dt) {
    const { g, b } = this, y = this.oy + 40; this.heartPop = Math.max(0, this.heartPop - dt);
    const L = -this.ox * 0.6 + 44; for (let i = 0; i < b.heartMax; i++) pic(g, 'heart', L + i * 46, y + 20, 42 * (1 + (i === b.hearts ? this.heartPop * 0.6 : 0)), i < b.hearts ? {} : { a: 0.22 });
    for (let i = 0; i < b.pillow; i++) { g.fillStyle = '#ffc6df'; g.strokeStyle = '#d9729f'; g.lineWidth = 3; rr(g, L - 20 + i * 44, y + 30, 38, 24, 10); g.fill(); g.stroke(); }
    if (!b.s.boss && !b.s.endless) {
      const w = 360, x = 640 - w / 2, f = clamp((b.spawned - b.mons.filter((m) => !m.out).length * 0.6) / b.count, 0, 1); g.fillStyle = 'rgba(60,30,10,.55)'; rr(g, x, y - 10, w, 22, 11); g.fill(); g.fillStyle = '#ffd23f'; rr(g, x + 3, y - 7, Math.max(16, (w - 6) * f), 16, 8); g.fill();
      for (const r of b.rush) { const X = x + (w * r[0]) / b.count; g.fillStyle = '#e8483f'; g.beginPath(); g.moveTo(X, y - 24); g.lineTo(X + 20, y - 16); g.lineTo(X, y - 8); g.fill(); g.fillStyle = '#5b3a1e'; g.fillRect(X - 3, y - 25, 4, 38); }
      pic(g, 'hero_idle', x + 10 + (w - 20) * f, y + 24, 52);
    }
    if (b.boss) { // 대장의 배가 얼마나 찼는지
      const m = b.boss, w = 380, x = 640 - w / 2 + 24; this.bossF = lerp(this.bossF ?? 1, m.wants.length / m.n, 1 - Math.exp(-dt * 7)); g.fillStyle = 'rgba(60,30,10,.7)'; rr(g, x, y - 13, w, 28, 14); g.fill(); g.fillStyle = m.rage ? '#ff9a2e' : '#ff6b6b'; if (this.bossF > 0.02) { rr(g, x + 4, y - 9, Math.max(20, (w - 8) * this.bossF), 20, 10); g.fill(); }
      g.strokeStyle = 'rgba(60,30,10,.45)'; g.lineWidth = 2; g.beginPath(); for (let i = 1; i < m.n; i++) { const q = x + 4 + ((w - 8) * i) / m.n; g.moveTo(q, y - 9); g.lineTo(q, y + 11); } g.stroke(); pic(g, `${BOSSES[b.s.ch].art}_${m.out ? 'happy' : m.stop > 0 || m.push > 0 ? 'dizzy' : 'walk'}`, x - 6, y + 34, 74);
    }
    if (b.s.endless) { g.fillStyle = 'rgba(60,30,10,.6)'; rr(g, 540, y - 26, 200, 52, 26); g.fill(); pic(g, 'm1_happy', 588, y + 22, 44); g.font = `36px ${FONT}`; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(b.happy, 624, y + 2); }
  }
  drawTray(dt) {
    const { g, b } = this, y = this.trayY, n = b.tray.length, w = n * 112 + 26;
    g.save(); g.shadowColor = 'rgba(40,20,0,.35)'; g.shadowBlur = 16 * this.k; g.fillStyle = '#8a5a33'; rr(g, 600 - w / 2, y - 64, w, 150, 28); g.fill(); g.restore(); g.fillStyle = '#a9713f'; rr(g, 600 - w / 2 + 7, y - 57, w - 14, 150, 22); g.fill();
    const hint = new Set(); for (const l of b.lanes) { const m = b.mons.find((q) => q.id === l.target); if (m && m.wants[0] && m.wants[0].hint) hint.add(WORDS[m.wants[0].w].jong); }
    this.mixT = Math.max(0, (this.mixT || 0) - dt); this.iceWig = Math.max(0, this.iceWig - dt);
    b.tray.forEach((t, k) => {
      let [x, ty] = this.tilePos(k); if (this.mixT > 0) { const q = this.mixT / 0.55, e = q * q * (3 - 2 * q), o = this.tilePos(this.mixFrom.indexOf(k))[0]; x = lerp(x, o, e); ty -= Math.sin(q * Math.PI) * 60 * (k % 2 ? 1 : 0.4); }
      const held = [...this.drags.values()].some((d) => d.k === k && d.moved); g.fillStyle = 'rgba(60,30,10,.35)'; rr(g, x - 48, ty - 46, 96, 96, 20); g.fill();
      if (held) return; const c = 1 - t.cd / 0.45; let Y = ty, rot = 0, s = t.cd > 0 ? Math.max(0, back(clamp(c, 0, 1))) : 1; if (this.sel === k) { Y -= 16; s = 1.1; } if (hint.has(t.j)) { rot = Math.sin(this.t * 14) * 0.12; s *= 1.05; }
      tile(g, t.j, x, Y, 92 * s, rot, this.sel === k || hint.has(t.j)); if (t.slime > 0) { blob(g, x, ty, 24 + t.slime * 14, INK); }
    });
    // 방망이
    const f = b.gauge / 100, X = 1178, full = f >= 1; this.gl = lerp(this.gl || 0, f, 1 - Math.exp(-dt * 6)); this.clubWig = Math.max(0, (this.clubWig || 0) - dt);
    const s = full ? 1 + Math.sin(this.t * 7) * 0.05 : 1; if (full) { g.save(); g.translate(X, y); g.rotate(this.t); g.fillStyle = 'rgba(255,220,80,.55)'; for (let i = 0; i < 10; i++) { g.rotate(0.628); g.beginPath(); g.moveTo(-10, -60); g.lineTo(0, -98); g.lineTo(10, -60); g.fill(); } g.restore(); }
    g.fillStyle = '#5b3a1e'; g.beginPath(); g.arc(X, y, 68 * s, 0, 7); g.fill(); g.fillStyle = full ? '#ffd23f' : '#d9c3a3'; g.beginPath(); g.arc(X, y, 54 * s, 0, 7); g.fill();
    g.lineWidth = 11; g.strokeStyle = full ? '#fff' : '#ffb03a'; g.lineCap = 'round'; if (this.gl > 0.01) { g.beginPath(); g.arc(X, y, 61 * s, -Math.PI / 2, -Math.PI / 2 + this.gl * 6.283); g.stroke(); } g.lineCap = 'butt';
    g.save(); g.translate(X, y); g.rotate(0.6 + (this.clubWig ? Math.sin(this.clubWig * 40) * 0.2 : 0)); g.globalAlpha = full ? 1 : 0.75; club(g, 0, 0, 92 * s); g.restore();
    for (const d of this.drags.values()) if (d.moved && b.tray[d.k]) tile(g, b.tray[d.k].j, d.x, d.y - 24, 104, 0, true);
  }
  // 방금 만든 낱말을 크게 보여 준다.
  drawBanner(dt) {
    const B = this.banner; if (!B) return; B.t += dt; const life = B.bad ? 1 : 1.35; if (B.t > life) { this.banner = null; return; }
    const g = this.g, k = B.t < 0.2 ? back(B.t / 0.2) : B.t > life - 0.2 ? (life - B.t) / 0.2 : 1, small = this.LH < 760, y = this.oy + (small ? 60 : 118), w = (B.bad ? 170 : 210 + B.w.length * 74);
    g.save(); g.translate(640, y); g.scale(k * (small ? 0.78 : 1), k * (small ? 0.78 : 1)); g.shadowColor = 'rgba(40,20,0,.35)'; g.shadowBlur = 16 * this.k; g.fillStyle = B.bad ? '#eee7dd' : '#fffdf6'; rr(g, -w / 2, -62, w, 124, 34); g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 6; g.strokeStyle = B.bad ? '#b9ab98' : B.exact ? '#ffb03a' : '#8fc6e8'; g.stroke();
    if (B.bad) { drawGlyph(g, B.w, B.at, B.j, -28, 2, 82, { ink: '#8d8177', w: 108 }); g.font = `70px ${FONT}`; g.fillStyle = '#b9ab98'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 48, 4); }
    else { pic(g, B.w, -w / 2 + 66, 0, 98, { ay: 0.5, w: 104 }); drawGlyph(g, B.w, B.at, B.j, 52, 2, 92, { w: w - 142 }); }
    if (B.combo >= 2) { g.fillStyle = '#ff6b3d'; g.beginPath(); g.arc(w / 2 - 4, -52, 34, 0, 7); g.fill(); g.font = `36px ${FONT}`; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('×' + B.combo, w / 2 - 4, -50); }
    g.restore();
  }
  drawTut() {
    const b = this.b, l = b.lanes.find((q) => q.target && q.lock <= 0), m = l && b.mons.find((q) => q.id === l.target); if (!m || m.x > 1150 || this.drags.size) return;
    const k = b.tray.findIndex((t) => t.j === WORDS[m.wants[0].w].jong); if (k < 0) return; const [x, y] = this.tilePos(k), u = clamp((this.t % 2.2) / 1.5, 0, 1), e = u * u * (3 - 2 * u), X = lerp(x, X_STONE, e), Y = lerp(y, this.laneY(l.i) - 30, e);
    const g = this.g; g.globalAlpha = 0.6; tile(g, b.tray[k].j, X, Y, 80, 0, false); g.globalAlpha = 1; hand(g, X + 16, Y + 16, 64);
  }
}
function jongOf(w, at) { const c = (w.charCodeAt(at) - 0xac00) % 28; return ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'[c]; }
export function tile(g, j, x, y, s, rot = 0, on = false) {
  if (s <= 1) return; g.save(); g.translate(x, y); g.rotate(rot); const c = COLOR[j], h = s / 2, r = s * 0.24;
  if (on) { g.fillStyle = 'rgba(255,240,140,.8)'; rr(g, -h - 7, -h - 7, s + 14, s + 20, r + 6); g.fill(); }
  g.fillStyle = shade(c, -0.32); rr(g, -h, -h + s * 0.09, s, s, r); g.fill(); g.fillStyle = c; rr(g, -h, -h, s, s, r); g.fill();
  const gr = g.createLinearGradient(0, -h, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.34)'); gr.addColorStop(0.45, 'rgba(255,255,255,0)'); g.fillStyle = gr; rr(g, -h + s * 0.05, -h + s * 0.04, s * 0.9, s * 0.8, r * 0.8); g.fill();
  jamo(g, j, 0, 0, s * 0.74); g.restore();
}
function shade(c, k) { const v = [1, 3, 5].map((i) => parseInt((c.length === 4 ? '#' + [...c.slice(1)].map((q) => q + q).join('') : c).slice(i, i + 2), 16)); return `rgb(${v.map((q) => Math.round(q * (1 + k))).join(',')})`; }
const INK = ['#2a1f4a', '#4b3b78'];
function coin(g, x, y, r, a) { const s = Math.abs(Math.cos(a)) * 0.85 + 0.15; g.fillStyle = '#c98a00'; g.beginPath(); g.ellipse(x, y, r * s, r, 0, 0, 7); g.fill(); g.fillStyle = '#ffd23f'; g.beginPath(); g.ellipse(x, y, r * s * 0.76, r * 0.76, 0, 0, 7); g.fill(); }
// 글자 돌을 감싼 얼음. hit만큼 금이 간다.
function ice(g, x, y, w, h, hit) {
  g.save(); g.translate(x, y); const gr = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, 'rgba(225,248,255,.82)'); gr.addColorStop(0.5, 'rgba(140,208,245,.55)'); gr.addColorStop(1, 'rgba(190,235,255,.8)');
  g.fillStyle = gr; g.strokeStyle = '#fff'; g.lineWidth = 5; rr(g, -w / 2, -h / 2, w, h, 22); g.fill(); g.stroke(); g.strokeStyle = 'rgba(90,170,215,.8)'; g.lineWidth = 2; rr(g, -w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 24); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.moveTo(-w * 0.4, -h * 0.1); g.lineTo(-w * 0.12, -h * 0.42); g.lineTo(0, -h * 0.42); g.lineTo(-w * 0.4, h * 0.05); g.fill();
  g.fillStyle = '#dff5ff'; for (let i = 0; i < 5; i++) { const q = -w * 0.38 + i * w * 0.19; g.beginPath(); g.moveTo(q - 9, h / 2 - 2); g.lineTo(q + 9, h / 2 - 2); g.lineTo(q, h / 2 + 12 + (i % 2) * 9); g.fill(); }
  g.strokeStyle = 'rgba(40,110,160,.85)'; g.lineWidth = 3.5; g.beginPath(); if (hit > 0) { g.moveTo(w * 0.05, -h / 2); g.lineTo(w * 0.14, -h * 0.2); g.lineTo(-w * 0.04, 0); g.lineTo(w * 0.1, h * 0.2); } if (hit > 1) { g.moveTo(w / 2, -h * 0.1); g.lineTo(w * 0.2, h * 0.02); g.lineTo(w * 0.1, h * 0.3); g.moveTo(-w * 0.04, 0); g.lineTo(-w * 0.32, h * 0.18); g.lineTo(-w / 2, h * 0.1); } g.stroke(); g.restore();
}
function blob(g, x, y, r, col = ['#4a9423', '#74cc3d']) { g.save(); for (const [c, k, d] of [[col[0], 1, r * 0.1], [col[1], 1, 0]]) { g.fillStyle = c; for (const [a, b, q] of [[0, 0, 0.8], [-0.62, 0.1, 0.5], [0.6, -0.12, 0.55], [0.1, -0.5, 0.5], [-0.2, 0.52, 0.52], [0.48, 0.5, 0.42], [-0.5, -0.45, 0.4]]) { g.beginPath(); g.arc(x + a * r * k, y + b * r + d, q * r, 0, 7); g.fill(); } } g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.45, r * 0.26, r * 0.13, -0.5, 0, 7); g.fill(); g.restore(); }
export function club(g, x, y, h) {
  g.save(); g.translate(x, y); g.scale(h / 100, h / 100); g.shadowColor = 'transparent'; const gr = g.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, '#c98a4b'); gr.addColorStop(0.5, '#a5662f'); gr.addColorStop(1, '#6e3f1a'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(-7, 48); g.lineTo(-19, -28); g.quadraticCurveTo(-19, -50, 0, -50); g.quadraticCurveTo(19, -50, 19, -28); g.lineTo(7, 48); g.quadraticCurveTo(0, 54, -7, 48); g.fill();
  for (const [a, b, r] of [[-9, -34, 5], [8, -26, 6], [-6, -14, 5], [7, -4, 4.5], [-4, 6, 4]]) { g.fillStyle = '#e0ab6b'; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(a - r * 0.3, b - r * 0.3, r * 0.4, 0, 7); g.fill(); }
  g.fillStyle = '#d63a2f'; g.fillRect(-7.5, 28, 15, 7); g.restore();
}
export function speaker(g, x, y, s, t = 0) { g.save(); g.translate(x - s * 0.16, y); g.fillStyle = '#ff7b54'; g.beginPath(); g.moveTo(-s * 0.42, -s * 0.16); g.lineTo(-s * 0.18, -s * 0.16); g.lineTo(s * 0.12, -s * 0.44); g.lineTo(s * 0.12, s * 0.44); g.lineTo(-s * 0.18, s * 0.16); g.lineTo(-s * 0.42, s * 0.16); g.closePath(); g.lineJoin = 'round'; g.lineWidth = s * 0.08; g.strokeStyle = '#ff7b54'; g.stroke(); g.fill(); g.lineCap = 'round'; g.lineWidth = s * 0.1; for (let i = 0; i < 3; i++) { g.globalAlpha = 0.35 + 0.65 * Math.max(0, Math.sin(t * 5 - i)); g.beginPath(); g.arc(s * 0.14, 0, s * (0.22 + i * 0.17), -0.75, 0.75); g.stroke(); } g.restore(); }
function hand(g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-0.35); g.scale(s / 64, s / 64); g.fillStyle = '#fff'; g.strokeStyle = '#4a2f1a'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(0, -9, 6, 0); g.lineTo(6, 24); g.quadraticCurveTo(26, 22, 30, 34); g.lineTo(28, 54); g.quadraticCurveTo(24, 66, 6, 66); g.quadraticCurveTo(-8, 64, -20, 42); g.quadraticCurveTo(-22, 32, -6, 40); g.closePath(); g.fill(); g.stroke(); g.restore(); }
void compose; void atOf; void SOUND;
