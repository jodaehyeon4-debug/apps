// 화면 위 글과 단추
const $ = s => document.querySelector(s);
export { $ };
export const el = (t, c = '', h = '') => { const e = document.createElement(t); e.className = c; e.innerHTML = h; return e; };
const I = (p, v = 24) => `<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${p}</svg>`;
export const IC = {
  heart: I('<path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z" fill="#ff5b6e" stroke="#a02440" stroke-width="1.600"/><path d="M6 7a2.400 2.400 0 0 1 2.300-1.700" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>'),
  noheart: I('<path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z" fill="#5b4a78" stroke="#3d2f5c" stroke-width="1.600"/>'),
  star: I('<path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7L12 17.700 5.700 21.100l1.300-7L1.800 9.200l7.100-.9z" fill="#ffcf3f" stroke="#b9791a" stroke-width="1.500" stroke-linejoin="round"/>'),
  nostar: I('<path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7L12 17.700 5.700 21.100l1.300-7L1.800 9.200l7.100-.9z" fill="#4f4272" stroke="#372b58" stroke-width="1.500" stroke-linejoin="round"/>'),
  coin: I('<path d="M12 2l2 3.600 4-1-.900 4L21 11l-3.600 2.200.900 4.200-4.200-.800L12 21l-2.300-3.900-4.200 1 .9-4.200L3 12l3.500-2.400-1-4 4.200.9z" fill="#ff9fc4" stroke="#b34d7f" stroke-width="1.500" stroke-linejoin="round"/><circle cx="10" cy="10" r="1.700" fill="#fff"/>'),
  home: I('<path d="M3 11.500L12 4l9 7.500M5.500 10v10h13V10M10 20v-5.500h4V20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'),
  play: I('<path d="M7 4.500v15l12.500-7.500z" fill="currentColor" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/>'),
  again: I('<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.800 3.500v4.300h-4.300" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>'),
  gear: I('<path d="M12 8.300a3.700 3.700 0 1 0 0 7.400 3.700 3.700 0 0 0 0-7.400zM12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900L7 7M17 17l2.100 2.100M4.900 19.100L7 17M17 7l2.100-2.100" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>'),
  hat: I('<path d="M3 17c0-1.500 4-2 9-2s9 .5 9 2-4 2.600-9 2.600S3 18.500 3 17z" fill="currentColor"/><path d="M6.500 15c0-6 1.500-10 5.500-10s5.500 4 5.500 10" fill="none" stroke="currentColor" stroke-width="2.600"/>'),
  moon: I('<path d="M19.500 14.500A8.500 8.500 0 1 1 10 4a7 7 0 0 0 9.500 10.500z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/>'),
  dough: I('<path d="M2.500 14c0-4 3-6.500 6-6 1.500-2 6-2 7.500.500 3-.5 5.500 2 5.500 5.500 0 3-3 4.500-9.500 4.500S2.500 17 2.500 14z" fill="none" stroke="currentColor" stroke-width="2.400"/><circle cx="8" cy="12.500" r="1.500" fill="currentColor"/><circle cx="12.500" cy="14" r="1.500" fill="currentColor"/><circle cx="16.500" cy="12" r="1.500" fill="currentColor"/>'),
  pause: I('<path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'),
  lock: I('<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/>'),
  bin: I('<path d="M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>'),
  fan: I('<path d="M12 20L3 9.500a12.500 12.500 0 0 1 18 0z" fill="#8fd9c0" stroke="#2f7f68" stroke-width="1.600" stroke-linejoin="round"/><path d="M12 20L7.500 6.700M12 20V5.500M12 20l4.500-13.300" stroke="#2f7f68" stroke-width="1.300"/>'),
  bag: I('<path d="M8 8.500C3.500 12 3 21 12 21s8.500-9 4-12.500z" fill="#ff7a7a" stroke="#a83244" stroke-width="1.600"/><path d="M7 8.500h10M8.500 8L7 4l3 1.500L12 3.500l2 2L17 4l-1.500 4" fill="#ffd34d" stroke="#a83244" stroke-width="1.500" stroke-linejoin="round"/>'),
};
IC.heart2 = IC.heart;
// 콩 그림: 열 개씩 묶고 다섯 개에서 한 번 띄운다
export const dots = (n, f = n, cls = '') => { let h = ''; for (let i = 0; i < n; i++) h += `<i class="${i < f ? 'on' : ''}${i % 10 == 5 ? ' g' : ''}"></i>` + (i == 9 && n > 10 ? '<br>' : ''); return `<span class="dots ${cls}">${h}</span>`; };
export class UI {
  constructor(w) { this.w = w; this.lay = $('#lay'); this.tags = new Map(); this.trail = []; this.cv = $('#ink'); this.g = this.cv.getContext('2d'); this.hand = el('div', 'hand', '<svg viewBox="0 0 60 70"><path d="M22 62c-6-7-13-15-16-22-1.500-4 3-6 6-3l7 7V9c0-6 8-6 8 0v18c1-3 7-3 8 1 2-3 7-2 7 2 3-2 7 0 7 4v14c0 8-4 11-6 15z" fill="#fff" stroke="#4a2d3c" stroke-width="3.500" stroke-linejoin="round"/></svg>'); this.hand.hidden = true; this.lay.append(this.hand); }
  clear() { this.lay.querySelectorAll('.bub,.tag,.bond,.fly').forEach(e => e.remove()); this.tags.clear(); }
  at(e, x, y) { e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  tag(p, on) { let e = this.tags.get(p); if (!on) { if (e) { e.remove(); this.tags.delete(p); } return; } if (!e) { e = el('div', 'tag', '<b></b>'); this.lay.append(e); this.tags.set(p, e); } if (e.n != p.c) { e.n = p.c; e.firstChild.textContent = p.c; e.firstChild.className = ''; void e.offsetWidth; e.firstChild.className = 'pop'; } const [x, y] = this.w.project(p.x, p.y, p.z + .78 * p.s); this.at(e, x, y); }
  // 수를 모으고 가른 그림(교과서의 가지 그림)
  bond(a, b, op, x, y) { this.lay.querySelectorAll('.bond').forEach(e => e.remove()); const s = a + b, up = op == 'cut', e = el('div', 'bond ' + op, `<div><svg viewBox="0 0 150 110"><path d="M75 ${up ? 26 : 84}L35 ${up ? 84 : 26}M75 ${up ? 26 : 84}L115 ${up ? 84 : 26}" stroke="#6b3f5b" stroke-width="6" stroke-linecap="round"/></svg><b class="w" style="left:50%;top:${up ? 22 : 78}%">${s}</b><b class="p" style="left:23%;top:${up ? 78 : 22}%">${a}</b><b class="p q" style="left:77%;top:${up ? 78 : 22}%">${b}</b></div>`); x = Math.max(90, Math.min(innerWidth - 90, x)); y = Math.max(150, Math.min(innerHeight - 40, y)); this.at(e, x, y); this.lay.append(e); setTimeout(() => e.remove(), 2100); }
  float(t, x, y, c = '') { const e = el('div', 'fly ' + c, `<span>${t}</span>`); this.at(e, x, y); this.lay.append(e); setTimeout(() => e.remove(), 1300); }
  // 별사탕이 오른쪽 위로 날아간다
  coins(n, x, y) { const r = $('#coin').getBoundingClientRect(); for (let i = 0; i < Math.min(n, 9); i++) { const e = el('div', 'fly cn', IC.coin); this.lay.append(e); const a = Math.random() * 6.28, q = 30 + Math.random() * 40; e.animate([{ transform: `translate(${x}px,${y}px) scale(.3)` }, { transform: `translate(${x + Math.cos(a) * q}px,${y + Math.sin(a) * q}px) scale(1.1)`, offset: .3 }, { transform: `translate(${r.left + 18}px,${r.top + 18}px) scale(.7)` }], { duration: 650 + i * 60, easing: 'ease-in-out' }).onfinish = () => e.remove(); } }
  ink() { const g = this.g, c = this.cv; if (!this.trail.length) { if (this.dirty) { g.clearRect(0, 0, c.width, c.height); this.dirty = 0; } return; } if (c.width != innerWidth || c.height != innerHeight) { c.width = innerWidth; c.height = innerHeight; } g.clearRect(0, 0, c.width, c.height); this.dirty = 1; const t = performance.now(); this.trail = this.trail.filter(p => t - p.t < 200); const L = this.trail; g.lineCap = 'round'; for (let i = 1; i < L.length; i++) { if (L[i].k != L[i - 1].k) continue; const a = 1 - (t - L[i].t) / 200; for (const [w, s] of [[16 * a, 'rgba(255,214,120,.55)'], [7 * a, '#fff']]) { g.lineWidth = Math.max(.5, w); g.strokeStyle = s; g.beginPath(); g.moveTo(L[i - 1].x, L[i - 1].y); g.lineTo(L[i].x, L[i].y); g.stroke(); } } }
  // 시범 손: from에서 to로 되풀이해 움직인다
  guide(a, b, t) { if (!a) { this.hand.hidden = true; return; } this.hand.hidden = false; const k = t % 1.9 / 1.9, e = k < .18 ? 0 : k > .72 ? 1 : (k - .18) / .54, s = e * e * (3 - 2 * e); this.hand.style.opacity = k < .1 ? k * 10 : k > .88 ? (1 - k) * 8 : 1; this.at(this.hand, a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s); this.hand.firstChild.style.transform = `scale(${k > .12 && k < .8 ? .9 : 1.05})`; }
  hud(o) { if (o.hearts != null) $('#hearts').innerHTML = Array.from({ length: o.max }, (_, i) => i < o.hearts ? IC.heart : IC.noheart).join(''); if (o.coins != null) $('#coin b').textContent = o.coins; if (o.prog) { const [a, b] = o.prog; $('#prog').innerHTML = b ? Array.from({ length: b }, (_, i) => `<i class="${i < a ? 'on' : ''}"></i>`).join('') : ''; } }
  combo(n, fev) { const e = $('#combo'); e.hidden = n < 2; e.className = fev ? 'fev' : ''; if (n >= 2) { e.innerHTML = `<b>${n}</b><span>연속!</span>`; e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit'); } }
}
