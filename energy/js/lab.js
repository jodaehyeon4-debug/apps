// 실험실: 시간을 흐르게 하고, 해·붓·온도계를 손으로 다루게 한다.
import { Sky, KINDS, NX, NY, DX, F } from './sim.js';
import { View, clamp, lerp } from './view.js';
import { Sound } from './audio.js';
const $ = s => document.querySelector(s); export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export const STOP = Symbol();
const FLOW = { sun: ['햇빛', '#d99400'], refl: ['반사된 햇빛', '#a98b2c'], ground: ['땅과 물', '#a4552a'], air: ['공기', '#d9480f'], vapor: ['수증기', '#2f77e0'], space: ['우주', '#b52a5c'] };

export class Lab {
  constructor() {
    this.sky = new Sky(); this.view = new View(this.sky); this.dt = 1 / 30; this.acc = 0; this.speed = 1; this.waits = []; this.marks = []; this.probes = []; this.mode = 'fixed'; this.peak = 1; this.run = true; this.hist = []; this.ang = .5; this.input(); let last = performance.now();
    const loop = n => { requestAnimationFrame(loop); if (this.frozen) return; this.frame(Math.min(.1, (n - last) / 1000)); last = n; }; requestAnimationFrame(loop);
  }
  reset(o = {}) { this.sky.reset(o); this.view.pt = []; this.hist = []; this.view.cs.forEach(c => c.a = 0); this.t = 0; this.st = null; $('#fin').replaceChildren(); $('#fout').replaceChildren(); this.view.snap(); this.setSun(this.ang); this.probes.forEach(p => p.s = []); }
  clear() { const w = this.waits; this.waits = []; w.forEach(x => x.no(STOP)); this.marks.forEach(m => m.e.remove()); this.marks = []; this.probes = []; this.view.props.clear(); this.view.anim = null; this.view.clear = null; this.brush = null; this.tick = null; this.bench = null; this.big = 0; this.noise = 0; this.loupe = null; this.grab = null; $('#loupe').hidden = true; $('#flow').className = ''; [['#fin', '어디서 왔나요'], ['#fout', '어디로 갔나요']].forEach(([i, t]) => { const r = $(i).parentElement; r.hidden = false; r.firstChild.textContent = t; }); this.view.bench(false); $('#stage').classList.remove('bench'); this.speed = 1; this.peak = 1; this.run = true; this.mode = 'fixed'; this.view.rayAng = null; $('#chart').hidden = true; this.looks('heat', 'air', 'ray'); }
  looks(...on) { for (const k in this.view.on) this.look(k, on.includes(k)); }
  look(k, v) { this.view.on[k] = v; $(`#views [data-v=${k}]`).setAttribute('aria-pressed', v); $('#legend').style.visibility = this.view.on.heat ? '' : 'hidden'; }
  setSun(a) { this.ang = a; this.sky.sin = Math.sin(a) * this.peak; this.view.setSun(a); }
  until(f) { const p = new Promise((yes, no) => this.waits.push({ f, yes, no })); p.catch(() => { }); return p; }
  wait(s) { let t = this.view.time + s; return this.until(() => this.view.time >= t); }

  frame(d) {
    this.avg = lerp(this.avg ?? .017, d, .05); const slow = this.avg > .045; if (slow && this.view.pr > .75 && !this.fix && this.view.time - (this.pt || 0) > 3) { this.view.pr *= .8; this.pt = this.view.time; this.view.size(); }
    if (this.bench) { let n = 0; this.acc += d; while (this.acc > 1 / 60 && n++ < 8) { this.acc -= 1 / 60; if (this.run) this.bench(1 / 60, this.view.time); } if (this.acc > .1) this.acc = 0; } else if (this.run) { if (this.mode === 'auto') this.setSun((this.ang + d * this.speed * 2 * Math.PI / 60) % (2 * Math.PI)); this.acc += d * this.speed; const h = this.big || (slow ? .05 : this.dt); let n = 0; while (this.acc >= h && n++ < (this.fast || 4)) { this.sky.step(h); this.acc -= h; this.t += h; this.tick?.(h); } if (this.acc > h) this.acc = 0; this.sample(); }
    this.view.frame(d); this.drawMarks(); const w = this.waits; this.waits = []; for (const x of w) { let ok = false; try { ok = x.f(); } catch (e) { console.error(e); } ok ? x.yes(ok) : this.waits.push(x); }
    this.loupe?.(); let m = 0; const s = this.sky; if (!this.bench) for (let i = 20; i < 100; i += 8) m += Math.hypot(...s.vel(-10 + i * DX, .8)); Sound.wind(this.bench ? this.noise || 0 : m / 10 * .5);
  }
  // 에너지 장부: 최근 2초 동안 나온 곳과 간 곳. 두 줄의 길이는 언제나 같다.
  sample() {
    if (this.t - (this.st ?? -1) < .25 && this.t >= this.st) return; this.st = this.t; const s = this.sky, q = s.store(); this.hist.push({ t: this.t, ...q, ...{ S: s.sum.sun, R: s.sum.refl, O: s.sum.space } }); while (this.hist.length > 9) this.hist.shift(); const a = this.hist[0], b = this.hist.at(-1), T = Math.max(.01, b.t - a.t) * F; if (this.hist.length < 3) return;
    const f = this.flow = { sun: (b.S - a.S) / T, refl: (b.R - a.R) / T, space: (b.O - a.O) / T, ground: (b.ground - a.ground) / T, air: (b.air - a.air) / T, vapor: (b.vapor - a.vapor) / T }, inn = [], out = []; if (f.sun > 1) inn.push(['sun', f.sun]); for (const k of ['ground', 'air', 'vapor']) if (f[k] < -1) inn.push([k, -f[k]]); for (const k of ['refl', 'ground', 'air', 'vapor', 'space']) if (f[k] > 1) out.push([k, f[k]]); if (f.space < -1) inn.push(['space', -f.space]);
    const mx = this.mx = Math.max(420, (this.mx || 0) * .97, inn.reduce((x, y) => x + y[1], 0)); for (const [id, L, src] of [['#fin', inn, 1], ['#fout', out, 0]]) { const box = $(id); const have = {}; [...box.children].forEach(c => have[c.dataset.k] = c); for (const [k, v] of L) { let c = have[k]; if (!c) { c = el('span'); c.dataset.k = k; c.style.background = FLOW[k][1]; box.append(c); } delete have[k]; const w = v / mx * 100; c.style.width = w + '%'; const nm = src && k !== 'sun' ? FLOW[k][0] + '의 열' : src ? FLOW[k][0] : { refl: '반사된 햇빛', ground: '땅과 물을 데워요', air: '공기를 데워요', vapor: '물이 증발해요', space: '우주로 나가요' }[k]; const px = box.clientWidth * w / 100, t = px > nm.length * 15 ? nm : px > 70 ? FLOW[k][0].slice(0, 5) : ''; if (c.textContent !== t) c.textContent = t; c.title = nm; } for (const k in have) have[k].remove(); }
  }
  // 작업대의 에너지 막대. rows: [이름, [[에너지 이름, 색, 양], …]]
  bars(rows, full) { const F = $('#flow'); F.className = 'stock'; const mx = full || Math.max(1e-6, ...rows.map(r => r[1].reduce((a, p) => a + p[2], 0))); [['#fin', rows[0]], ['#fout', rows[1]]].forEach(([id, r]) => { const box = $(id), row = box.parentElement; row.hidden = !r; if (!r) return; if (row.firstChild.textContent !== r[0]) row.firstChild.textContent = r[0]; while (box.children.length > r[1].length) box.lastChild.remove(); r[1].forEach(([n, c, v], i) => { let e = box.children[i]; if (!e) { e = el('span'); box.append(e); } const w = clamp(v / mx) * 100; e.style.background = c; e.style.width = w + '%'; const px = box.clientWidth * w / 100, t = px > n.length * 16 ? n : px > 48 ? n.split(' ')[0] : ''; if (e.textContent !== t) e.textContent = t; e.title = n; }); }); }
  // 돋보기: 눈에 보이지 않는 속과 비유를 그려 보여 준다
  lens(list) { const F = $('#loupe'), c = F.querySelector('canvas'), cap = F.querySelector('p'), tabs = F.querySelector('div'); let k = 0; F.hidden = false; const set = i => { k = i; cap.textContent = list[i][1]; [...tabs.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); }; tabs.replaceChildren(...list.map((l, i) => { const b = el('button', '', l[0]); b.type = 'button'; b.onclick = () => set(i); return b; })); tabs.hidden = list.length < 2; set(0); this.view.size(); this.loupe = () => { const w = 280, h = 190, R = Math.min(2, devicePixelRatio || 1); if (c.width !== w * R) { c.width = w * R; c.height = h * R; } const g = c.getContext('2d'); g.setTransform(R, 0, 0, R, 0, 0); g.clearRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round'; list[k][2](g, this.view.time); }; return set; }
  /* 화면 위 표시 */
  mark(e, x, y, o = {}) { e.classList.add('m'); $('#marks').append(e); const m = { e, x, y, ...o }; this.marks.push(m); return m; }
  unmark(m) { if (!m) return; m.e.remove(); this.marks = this.marks.filter(q => q !== m); }
  tag(t, x, y, c = 'tag') { return this.mark(el('div', c, t), x, y); }
  probe(name, x, y, color, o = {}) { const e = el('div', 'probe' + (o.drag ? ' drag' : '')), b = el('b'), s = el('small', '', name); e.append(b, s); e.style.setProperty('--c', color); const p = this.mark(e, x, y, { b, sm: s, name, color, s: [], up: 1, ...o }); this.probes.push(p); if (o.drag) { e.addEventListener('pointerdown', v => { v.stopPropagation(); this.pd = p; e.setPointerCapture(v.pointerId); }); e.addEventListener('pointermove', v => { if (this.pd !== p) return; const [X, Y] = this.at(v); p.x = clamp(X, -9.8, 9.8); p.y = clamp(Y - .9, -1.3, 8.6); }); e.addEventListener('pointerup', () => this.pd = null); } return p; }
  read(p) { const s = this.sky; if (p.y < 0) { const i = clamp(Math.floor((p.x + 10) / DX), 0, NX - 1), k = clamp(Math.floor(-p.y / 1.75 * 8), 0, 7); return { T: s.soil[i * 8 + k] }; } return s.at(p.x, p.y); }
  T(p) { let a = 0; for (const d of [-.5, -.25, 0, .25, .5]) a += this.read({ x: clamp(p.x + d * (p.w ?? 3), -9.9, 9.9), y: p.y }).T; return a / 5; }
  drawMarks() {
    const V = this.view, put = []; for (const m of [...this.marks].sort((a, b) => (a.follow ? 1 : 0) - (b.follow ? 1 : 0))) { if (m.e.hidden) continue; if (m.follow) [m.x, m.y] = m.follow(); let [x, y] = V.screen(m.x, m.y, m.z ?? 2.7); const w = m.e.offsetWidth / 2 + 6, h = m.e.offsetHeight; x = clamp(x, w, V.w - w); y -= m.up ? h / 2 + 16 : 0; for (let i = 0; i < 5; i++) { const q = put.find(q => Math.abs(q[0] - x) < q[2] + w - 8 && Math.abs(q[1] - y) < q[3] + h / 2 + 1); if (!q) break; y = q[1] - q[3] - h / 2 - 4; } put.push([x, y, w, h / 2]); m.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; }
    if (V.time - (this.ct || 0) < .2) return; this.ct = V.time; for (const p of this.probes) { const T = p.T = this.T(p), r = this.read(p); p.b.textContent = Math.round(T) + '도'; if (p.wind && r.u != null) { const k = r.u * 2.2, sp = Math.hypot(r.u, r.v) * 2.2; p.sm.textContent = sp < .3 ? '바람 거의 없음' : `${k < 0 ? '← ' : ''}바람 초속 ${sp.toFixed(1)}m${k > 0 ? ' →' : ''}`; } else if (p.wind) p.sm.textContent = '땅속, 물속'; if (this.run) { p.s.push([this.t, T]); if (p.s.length > 260) p.s.shift(); } } this.chart();
  }
  chart() {
    const f = $('#chart'); if (f.hidden) return; const c = f.firstChild, w = c.clientWidth, h = c.clientHeight, R = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * R)) { c.width = Math.round(w * R); c.height = Math.round(h * R); } const g = c.getContext('2d'); g.setTransform(R, 0, 0, R, 0, 0); g.clearRect(0, 0, w, h); const S = this.probes.filter(p => p.s.length > 1 && p.chart !== false); if (!S.length) return; let a = 1e9, b = -1e9, t0 = 1e9, t1 = 0; S.forEach(p => p.s.forEach(([t, v]) => { a = Math.min(a, v); b = Math.max(b, v); t0 = Math.min(t0, t); t1 = Math.max(t1, t); })); const pad = Math.max(1, (12 - (b - a)) / 2); a -= pad; b += pad; t1 = Math.max(t1, t0 + 8);
    const X = t => 4 + (t - t0) / (t1 - t0) * (w - 58), Y = v => h - 6 - (v - a) / (b - a) * (h - 26); g.font = '14px Jua, sans-serif'; g.fillStyle = '#12323f'; g.fillText('온도의 변화', 4, 13); g.lineJoin = 'round'; const ends = []; for (const p of S) { g.strokeStyle = p.color; g.lineWidth = 3.5; g.beginPath(); p.s.forEach(([t, v], i) => i ? g.lineTo(X(t), Y(v)) : g.moveTo(X(t), Y(v))); g.stroke(); ends.push([Y(p.s.at(-1)[1]), p, X(p.s.at(-1)[0])]); } ends.sort((m, n) => m[0] - n[0]); let y0 = 14; for (const [y, p, x] of ends) { const yy = y0 = Math.max(y0 + 15, y + 5); g.fillStyle = p.color; g.fillText(p.short || p.name, Math.min(x + 5, w - 52), Math.min(yy, h - 2)); }
  }
  /* 손 */
  at(e, z) { const b = $('#stage').getBoundingClientRect(); return this.view.world(e.clientX - b.left, e.clientY - b.top, z); }
  input() {
    const st = $('#stage'); st.addEventListener('pointerdown', e => {
      Sound.start(); if (e.target.closest('#top,#dock,#views,#home,dialog,.guess,#loupe')) return; if (this.bench) { const [X, Y] = this.at(e); this.touch = this.grab?.down?.(X, Y) !== false && this.grab; if (this.touch) st.setPointerCapture(e.pointerId); return; } const b = st.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, [sx, sy] = this.sunXY();
      if (this.mode === 'drag' && Math.hypot(x - sx, y - sy) < 80 * this.view.k + 14) { this.sd = true; st.setPointerCapture(e.pointerId); this.touched = true; Sound.pick(5); return; } const [wx, wy] = this.at(e); if (this.brush && wy < .5 && wy > -2.1) { this.bd = true; st.setPointerCapture(e.pointerId); this.sky.paint(wx, this.brush); this.painted = true; Sound.land('heat', 2); } });
    st.addEventListener('pointermove', e => { if (this.touch) { const [X, Y] = this.at(e); this.touch.move?.(X, Y); return; } if (this.sd) { const [x, y] = this.at(e, -3.2); let a = Math.atan2((y - .4) / 7.7, x / 9.1); if (a < -Math.PI / 2) a += 2 * Math.PI; this.setSun(clamp(a, this.lo ?? -.55, this.hi ?? Math.PI + .55)); } if (this.bd) this.sky.paint(this.at(e)[0], this.brush); });
    const up = () => { if (this.touch) { this.touch.up?.(); this.touch = null; } this.sd = this.bd = false; }; st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    addEventListener('keydown', e => { if (this.mode !== 'drag' || !/^Arrow(Left|Right|Up|Down)$/.test(e.key) || e.target.closest?.('dialog,input')) return; e.preventDefault(); this.touched = true; this.setSun(clamp(this.ang + (e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? .08 : -.08) * (e.key === 'ArrowUp' ? (this.ang < 1.57 ? -1 : 1) : e.key === 'ArrowDown' ? (this.ang < 1.57 ? -1 : 1) : 1), this.lo ?? -.55, this.hi ?? Math.PI + .55)); });
  }
  sunXY() { return this.view.screen(Math.cos(this.ang) * 9.1, Math.sin(this.ang) * 7.7 + .4, -3.2); }
  shade(a, b) { let s = 0, n = 0; for (let i = 0; i < NX; i++) { const x = -10 + (i + .5) * DX; if (x >= a && x < b) { s += this.sky.shade[i]; n++; } } return s / n; }
  rain(a, b) { let s = 0, n = 0; for (let i = 0; i < NX; i++) { const x = -10 + (i + .5) * DX; if (x >= a && x < b) { s += this.sky.rain[i]; n++; } } return s / n; }
  wind(a, b, y = .7) { let s = 0, n = 0; for (let x = a; x <= b; x += .25) { s += this.sky.vel(x, y)[0]; n++; } return s / n; }
}
const fin = w => { const c = w.replace(/[^가-힣]+$/, '').charCodeAt(w.replace(/[^가-힣]+$/, '').length - 1) - 0xac00; return c >= 0 ? c % 28 : 0; };
export const jo = (w, a, b) => fin(w) ? a : b; // 받침이 있으면 a, 없으면 b
export const ro = w => fin(w) && fin(w) !== 8 ? '으로' : '로';
export { KINDS };
