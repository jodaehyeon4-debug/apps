// 소리: 효과음은 그 자리에서 만들고, 음악과 읽어 주는 말은 녹음을 쓴다
let C = null, M, MU, FX, VO, nz; const LEN = { shop: 68.571429, tiger: 52.602740, goblin: 60.952381 }, BUF = new Map(), VB = new Map();
export class Sound {
  constructor(set) { this.set = set; this.last = {}; this.song = null; this.vp = -1; const un = () => { this.init(); C?.resume?.(); }; for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, un, true); document.addEventListener('visibilitychange', () => { if (C) document.hidden ? C.suspend() : C.resume(); }); }
  init() { if (C) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; C = new A(); M = C.createDynamicsCompressor(); M.threshold.value = -9; M.ratio.value = 5; M.connect(C.destination); [MU, FX, VO] = [0, 0, 0].map(() => { const g = C.createGain(); g.connect(M); return g; }); this.vol(); nz = C.createBuffer(1, C.sampleRate, C.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; if (this.song) this.play(this.song, 1); if (this.pend) { const p = this.pend; this.pend = null; this.say(...p); } }
  vol() { if (!C) return; MU.gain.setTargetAtTime(this.set.mu * .5 * (this.dk ? .42 : 1), C.currentTime, .12); FX.gain.value = this.set.fx * .8; VO.gain.value = this.set.fx * 1.7; }
  tone(f, t = 0, d = .15, { w = 'triangle', v = .2, to, a = .004, lp } = {}) { const o = C.createOscillator(), g = C.createGain(), T = C.currentTime + t; o.type = w; o.frequency.setValueAtTime(f, T); if (to) o.frequency.exponentialRampToValueAtTime(to, T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + a); g.gain.exponentialRampToValueAtTime(.0008, T + d); let n = o; if (lp) { const q = C.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = lp; o.connect(q); n = q; } n.connect(g); g.connect(FX); o.start(T); o.stop(T + d + .02); }
  noise(t = 0, d = .15, { v = .3, f = 1200, to, q = .8, ty = 'bandpass' } = {}) { const s = C.createBufferSource(), g = C.createGain(), b = C.createBiquadFilter(), T = C.currentTime + t; s.buffer = nz; b.type = ty; b.Q.value = q; b.frequency.setValueAtTime(f, T); if (to) b.frequency.exponentialRampToValueAtTime(to, T + d); g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.0008, T + d); s.connect(b); b.connect(g); g.connect(FX); s.start(T, Math.random() * .5, d + .05); }
  fx(n, k = 0) {
    if (!C || !this.set.fx) return; const now = C.currentTime; if (now - (this.last[n] ?? -1) < .04) return; this.last[n] = now; const t = (...a) => this.tone(...a), z = (...a) => this.noise(...a), P = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
    switch (n) {
      case 'ui': t(660, 0, .07, { v: .16 }); t(990, .05, .1, { v: .12 }); break;
      case 'grab': t(260, 0, .1, { to: 430, v: .2, w: 'sine' }); break;
      case 'drop': t(240, 0, .13, { to: 120, v: .3, w: 'sine' }); z(0, .06, { f: 500, v: .15 }); break;
      case 'cut': z(0, .1, { f: 3800, to: 1400, v: .28, q: 1.4 }); t(420, .04, .16, { to: 190, v: .3, w: 'sine' }); t(560, .1, .14, { to: 880, v: .16, w: 'sine' }); break;
      case 'join': t(170, 0, .2, { to: 520, v: .38, w: 'sine' }); z(0, .09, { f: 380, v: .3 }); t(720, .13, .12, { v: .14 }); break;
      case 'plop': t(320, 0, .1, { to: 640, v: .24, w: 'sine' }); break;
      case 'count': t(P[k % 10], 0, .16, { v: .12 }); break;
      case 'yum': [0, 1, 2].forEach(i => { z(i * .13, .07, { f: 900 + i * 200, v: .3 }); t(200 + i * 30, i * .13, .08, { v: .16, w: 'sine' }); }); break;
      case 'ok': [0, 2, 4].forEach((j, i) => t(P[Math.min(9, j + Math.min(5, k))], i * .07, .24, { v: .2 })); break;
      case 'coin': t(1175, 0, .05, { v: .09, w: 'square', lp: 4000 }); t(1568, .04, .14, { v: .09, w: 'square', lp: 4000 }); break;
      case 'no': t(300, 0, .12, { to: 230, v: .22 }); t(240, .13, .2, { to: 170, v: .22 }); break;
      case 'heart': t(520, 0, .3, { to: 160, v: .26 }); z(.05, .2, { f: 600, v: .2 }); break;
      case 'step': t(72, 0, .22, { to: 38, v: .7, w: 'sine' }); z(0, .1, { f: 180, v: .3, ty: 'lowpass' }); break;
      case 'roar': t(150, 0, .7, { to: 62, v: .4, w: 'sawtooth', lp: 620, a: .05 }); t(158, .02, .7, { to: 58, v: .3, w: 'sawtooth', lp: 500, a: .06 }); z(0, .6, { f: 420, to: 160, v: .4 }); break;
      case 'throw': z(0, .28, { f: 500, to: 2400, v: .25 }); break;
      case 'bonk': t(620, 0, .22, { to: 130, v: .3 }); z(0, .08, { f: 1500, v: .3 }); break;
      case 'magic': [0, 2, 4, 7, 9].forEach((j, i) => t(P[j] * 1.5, i * .05, .22, { v: .09, w: 'sine' })); break;
      case 'poof': z(0, .35, { f: 900, to: 260, v: .4 }); break;
      case 'chest': z(0, .25, { f: 300, to: 900, v: .3 }); [0, 3, 5, 8].forEach((j, i) => t(P[j], .15 + i * .09, .4, { v: .18 })); break;
      case 'win': [0, 2, 3, 5, 3, 5, 8].forEach((j, i) => { t(P[j], i * .13, .34, { v: .2 }); t(P[j] / 2, i * .13, .34, { v: .1 }); }); break;
      case 'lose': [5, 3, 2, 0].forEach((j, i) => t(P[j] / 2, i * .2, .32, { v: .2 })); break;
      case 'star': t(P[4 + k * 2], 0, .5, { v: .24 }); t(P[4 + k * 2] * 1.5, .05, .5, { v: .12, w: 'sine' }); break;
      case 'tick': t(1300, 0, .04, { v: .08, w: 'sine' }); break;
    }
  }
  async play(id, force) { if (this.song == id && !force) return; this.song = id; if (!C) return; const o = this.cur; this.cur = null; if (o) { o.g.gain.setTargetAtTime(0, C.currentTime, .15); o.s.stop(C.currentTime + .8); } if (!id) return; if (!BUF.has(id)) BUF.set(id, fetch(new URL(`../assets/bgm/${id}.mp3`, import.meta.url)).then(r => r.arrayBuffer()).then(a => C.decodeAudioData(a)).catch(() => { BUF.delete(id); return null; })); const b = await BUF.get(id); if (!b || this.song != id || this.cur) return; const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; s.loop = true; s.loopEnd = LEN[id]; s.connect(g); g.connect(MU); s.start(); this.cur = { s, g }; }
  // ── 읽어 주는 말. pri가 낮은 말은 높은 말을 끊지 못한다
  load(id) { if (!VB.has(id)) VB.set(id, fetch(new URL(`../assets/voice/${id}.mp3`, import.meta.url)).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(a => C.decodeAudioData(a)).catch(() => { VB.delete(id); return null; })); return VB.get(id); }
  warm(l) { if (C) l.forEach(i => this.load(i)); }
  async say(id, pri = 1, then) { if (!C) { this.pend = [id, pri, then]; return; } if (!this.set.fx) { then?.(); return; } if (this.vs && pri < this.vp) return; const k = this.vk = (this.vk || 0) + 1; this.vp = pri; const pre = this.vs; this.vs = 1; const b = await this.load(id); if (k != this.vk) return; if (pre && pre.stop) try { pre.stop(); } catch (e) { } if (!b) { this.vs = null; this.vp = -1; then?.(); return; } const s = C.createBufferSource(); s.buffer = b; s.connect(VO); s.start(); this.vs = s; this.dk = 1; this.vol(); s.onended = () => { if (this.vk != k) return; this.vs = null; this.vp = -1; this.dk = 0; this.vol(); then?.(); }; }
  hush() { this.vk = (this.vk || 0) + 1; if (this.vs?.stop) try { this.vs.stop(); } catch (e) { } this.vs = null; this.vp = -1; this.dk = 0; this.vol(); }
  get busy() { return !!this.vs; }
}
