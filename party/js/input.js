// 조작: 키보드, 손가락, 게임패드
export class Input {
  constructor(root) {
    this.k = {}; this.ap = 0; this.bp = 0; this.j = { x: 0, z: 0 }; this.ta = 0; this.tb = 0; this.cx = 0; this.cy = 0; this.mode = 'move'; this.on = 0; this.dir = null; this.press = null; this.num = null; this.root = root; this.tid = null;
    const K = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'a', KeyK: 'a', KeyX: 'b', KeyJ: 'b', ShiftLeft: 'b', ShiftRight: 'b', Enter: 'b' }; this.K = K;
    addEventListener('keydown', e => { const t = e.target; if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return; const q = K[e.code]; if (this.on && q) { e.preventDefault(); } if (e.repeat) return; if (q) { this.k[e.code] = q; this.down(q); } if (/^(Digit|Numpad)\d$/.test(e.code)) this.num?.(+e.code.at(-1)); });
    addEventListener('keyup', e => { delete this.k[e.code]; }); addEventListener('blur', () => { this.k = {}; });
    this.ui();
  }
  down(q) { if (!this.on) return; if (this.mode == 'dirs') { const i = 'urdl'.indexOf(q); if (i >= 0) this.dir?.(i); return; } if (this.mode == 'mash') { if (q == 'l') this.ap++; if (q == 'r') this.bp++; if (q == 'l' || q == 'r') this.press?.(q == 'l' ? 'a' : 'b'); return; } if (q == 'a') { this.ap++; this.press?.('a'); } if (q == 'b') { this.bp++; this.press?.('b'); } }
  ui() {
    const r = this.root; r.innerHTML = `<div class="stick"><i></i></div><div class="tb"><button class="bb" aria-label="둘째 단추"></button><button class="ab" aria-label="첫째 단추"></button></div><div class="dp">${['u', 'r', 'd', 'l'].map((d, i) => `<button class="d${d}" data-d="${i}" aria-label="방향">${'▲▶▼◀'[i]}</button>`).join('')}</div><div class="mb"><button data-m="a">왼발</button><button data-m="b">오른발</button></div>`;
    const s = r.querySelector('.stick'), n = s.firstChild; const mv = e => { const b = s.getBoundingClientRect(), R = b.width / 2; let x = (e.clientX - b.left - R) / R, z = (e.clientY - b.top - R) / R; const d = Math.hypot(x, z); if (d > 1) { x /= d; z /= d; } n.style.transform = `translate(${x * 38}px,${z * 38}px)`; this.j = d < .18 ? { x: 0, z: 0 } : { x, z }; };
    s.addEventListener('pointerdown', e => { this.tid = e.pointerId; s.setPointerCapture(e.pointerId); mv(e); }); s.addEventListener('pointermove', e => { if (e.pointerId == this.tid) mv(e); }); const up = () => { this.tid = null; this.j = { x: 0, z: 0 }; n.style.transform = ''; }; s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    const bt = (q, k) => { const b = r.querySelector(q); b.addEventListener('pointerdown', e => { e.preventDefault(); this['t' + k] = 1; this.down(k); b.classList.add('on'); }); for (const v of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(v, () => { this['t' + k] = 0; b.classList.remove('on'); }); }; bt('.ab', 'a'); bt('.bb', 'b');
    r.querySelectorAll('[data-d]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); this.on && this.dir?.(+b.dataset.d); })); r.querySelectorAll('[data-m]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (!this.on) return; this[b.dataset.m + 'p']++; this.press?.(b.dataset.m); })); r.addEventListener('contextmenu', e => e.preventDefault());
  }
  set(def) { this.k = {}; this.mode = def.k.includes('dirs') ? 'dirs' : def.k.includes('mash') ? 'mash' : def.k.includes('aim') ? 'aim' : def.k.includes('pick') ? 'pick' : 'move'; const L = c => def.k.find(q => q.startsWith(c + ':'))?.slice(2); this.root.dataset.mode = this.mode; const a = this.root.querySelector('.ab'), b = this.root.querySelector('.bb'); a.textContent = L('a') || ''; b.textContent = L('b') || ''; a.hidden = !L('a'); b.hidden = !L('b'); this.root.querySelector('.stick').hidden = !def.k.includes('move'); }
  read() {
    const v = Object.values(this.k), h = q => v.includes(q) ? 1 : 0; let x = h('r') - h('l') + this.j.x, z = h('d') - h('u') + this.j.z, a = h('a') || this.ta, b = h('b') || this.tb; const g = navigator.getGamepads?.()?.find?.(q => q); if (g) { if (Math.hypot(g.axes[0], g.axes[1]) > .25) { x += g.axes[0]; z += g.axes[1]; } const pa = g.buttons[0]?.pressed, pb = g.buttons[2]?.pressed || g.buttons[1]?.pressed; if (pa && !this.ga) this.down('a'); if (pb && !this.gb) this.down('b'); this.ga = pa; this.gb = pb; }
    const d = Math.hypot(x, z); if (d > 1) { x /= d; z /= d; } if (this.mode != 'move' || !this.on) x = z = 0; const f = q => Math.round(q * 100) / 100; return { x: f(x), z: f(z), a, b, ap: this.ap, bp: this.bp, cx: f(this.cx), cy: f(this.cy) };
  }
}
