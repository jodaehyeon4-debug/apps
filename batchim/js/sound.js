// 목소리(미리 만들어 둔 voice.bin), 효과음과 음악(그 자리에서 합성)
import { S } from './save.js';
let ac, out, mus, voc, bin, idx = {}, cache = new Map(), cur = null, queue = [], last = 0;

export async function loadVoice() {
  const [j, b] = await Promise.all([fetch('assets/voice.json').then((r) => r.json()), fetch('assets/voice.bin').then((r) => r.arrayBuffer())]);
  idx = j; bin = b;
}
export function unlock() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    out = ac.createDynamicsCompressor(); out.connect(ac.destination);
    mus = ac.createGain(); mus.connect(out); voc = ac.createGain(); voc.connect(out); vol();
  }
  if (ac.state !== 'running') ac.resume();
}
export function vol() { if (ac) { mus.gain.value = S.music * 0.5; voc.gain.value = S.voice * 1.5; } }
export const has = (t) => t in idx;

async function clip(t) {
  if (cache.has(t)) return cache.get(t);
  const [o, n] = idx[t];
  const p = ac.decodeAudioData(bin.slice(o, o + n)); cache.set(t, p);
  if (cache.size > 90) cache.delete(cache.keys().next().value);
  return p;
}
// now: 하던 말을 끊고 바로 말한다. 아니면 줄을 세우되 셋 넘게 밀리면 버린다.
export function say(t, now = false) {
  const list = (Array.isArray(t) ? t : [t]).filter(has);
  if (!ac || !bin || !list.length || !S.voice) return;
  if (now) hush(); else if (queue.length > 2) return;
  queue.push(...list); if (!cur) next();
}
export function hush() { queue = []; if (cur) { try { cur.stop(); } catch { /* 이미 끝남 */ } cur = null; } }
export const talking = () => !!cur;
async function next() {
  const t = queue.shift(); if (!t) { cur = null; duck(false); return; }
  const me = (cur = ac.createBufferSource());
  try { me.buffer = await clip(t); } catch { if (cur === me) next(); return; }
  if (cur !== me) return;
  me.connect(voc); duck(true); me.onended = () => { if (cur === me) next(); }; me.start(); last = ac.currentTime;
}
function duck(on) { if (ac) mus.gain.setTargetAtTime(S.music * (on ? 0.22 : 0.5), ac.currentTime, 0.12); }

// ── 효과음
function tone(f, t0, d, { type = 'sine', g = 0.2, to, bus = out, a = 0.004 } = {}) {
  const o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
  v.gain.setValueAtTime(0, t0); v.gain.linearRampToValueAtTime(g, t0 + a); v.gain.exponentialRampToValueAtTime(0.0008, t0 + d);
  o.connect(v).connect(bus); o.start(t0); o.stop(t0 + d + 0.03);
}
let nb;
function noise(t0, d, { g = 0.2, f = 2000, q = 1, to, type = 'bandpass', bus = out } = {}) {
  if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  const s = ac.createBufferSource(), b = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = nb; s.loop = true;
  b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t0); if (to) b.frequency.exponentialRampToValueAtTime(to, t0 + d);
  v.gain.setValueAtTime(g, t0); v.gain.exponentialRampToValueAtTime(0.0008, t0 + d);
  s.connect(b).connect(v).connect(bus); s.start(t0, Math.random() * 0.5); s.stop(t0 + d + 0.02);
}
const N = (m) => 440 * 2 ** ((m - 69) / 12);
const FX = {
  tap: (t) => { tone(620, t, 0.07, { g: 0.12, to: 880 }); },
  grab: (t) => { tone(420, t, 0.08, { g: 0.14, to: 640, type: 'triangle' }); },
  thump: (t) => { tone(190, t, 0.18, { g: 0.5, to: 55 }); noise(t, 0.05, { g: 0.25, f: 900 }); tone(980, t + 0.01, 0.12, { g: 0.1, type: 'triangle' }); },
  good: (t, c = 1) => { const k = Math.min(8, c - 1); [0, 4, 7, 12].forEach((n, i) => tone(N(72 + n + k), t + i * 0.055, 0.28, { g: 0.14, type: 'triangle' })); },
  miss: (t) => { tone(260, t, 0.16, { g: 0.2, to: 190, type: 'triangle' }); tone(200, t + 0.14, 0.24, { g: 0.2, to: 120, type: 'triangle' }); },
  munch: (t) => { for (let i = 0; i < 3; i++) { noise(t + i * 0.11, 0.06, { g: 0.3, f: 700 + i * 150, q: 2 }); tone(150, t + i * 0.11, 0.06, { g: 0.25, to: 90 }); } },
  leak: (t) => { tone(330, t, 0.5, { g: 0.3, to: 80, type: 'sawtooth' }); noise(t, 0.3, { g: 0.2, f: 400 }); },
  wave: (t) => { noise(t, 0.9, { g: 0.35, f: 400, to: 2400, q: 0.6 }); },
  fire: (t) => { noise(t, 0.6, { g: 0.3, f: 2500, to: 500, q: 0.7 }); [0, 5, 9].forEach((n, i) => tone(N(79 + n), t + i * 0.05, 0.5, { g: 0.05 })); },
  ice: (t) => { [0, 7, 11, 14, 19].forEach((n, i) => tone(N(84 + n), t + i * 0.05, 0.4, { g: 0.06 })); },
  gong: (t) => { [1, 1.48, 2.1, 2.72].forEach((m, i) => tone(180 * m, t, 1.2 - i * 0.2, { g: 0.2 / (i + 1) })); },
  roll: (t) => { for (let i = 0; i < 7; i++) tone(90 + (i % 2) * 20, t + i * 0.09, 0.1, { g: 0.3 - i * 0.025, to: 50 }); },
  whoosh: (t) => { noise(t, 0.28, { g: 0.35, f: 500, to: 3500, q: 1.2 }); },
  wall: (t) => { tone(120, t, 0.25, { g: 0.6, to: 45 }); noise(t, 0.12, { g: 0.3, f: 500 }); },
  heal: (t) => { [0, 4, 7, 11, 14].forEach((n, i) => tone(N(76 + n), t + i * 0.07, 0.4, { g: 0.09 })); },
  clang: (t) => { tone(1320, t, 0.3, { g: 0.12, type: 'square' }); tone(1870, t, 0.25, { g: 0.08 }); },
  smash: (t) => { tone(160, t, 0.7, { g: 0.8, to: 30 }); noise(t, 0.6, { g: 0.5, f: 1200, to: 150, q: 0.5 }); for (let i = 0; i < 10; i++) tone(N(72 + [0, 2, 4, 7, 9][i % 5] + 12 * (i > 4)), t + 0.12 + i * 0.045, 0.35, { g: 0.09, type: 'triangle' }); },
  crack: (t) => { noise(t, 0.07, { g: 0.4, f: 3600, q: 2 }); tone(1700, t, 0.08, { g: 0.12, to: 900, type: 'triangle' }); },
  shatter: (t) => { noise(t, 0.35, { g: 0.4, f: 5000, to: 1500, q: 0.8 }); [0, 3, 7, 10, 15].forEach((n, i) => tone(N(88 + n), t + i * 0.03, 0.3, { g: 0.07 })); },
  charge: (t) => { for (let i = 0; i < 12; i++) tone(90 + i * 22, t + i * 0.2, 0.2, { g: 0.12 + i * 0.008, type: 'sawtooth', to: 130 + i * 26 }); },
  slime: (t) => { tone(500, t, 0.35, { g: 0.2, to: 90 }); noise(t + 0.2, 0.12, { g: 0.3, f: 350 }); },
  rush: (t) => { [0, 0.16, 0.32, 0.64, 0.8, 0.96].forEach((d) => { tone(110, t + d, 0.18, { g: 0.5, to: 50 }); }); tone(N(62), t, 1, { g: 0.08, type: 'sawtooth' }); tone(N(65), t + 0.6, 0.6, { g: 0.08, type: 'sawtooth' }); },
  star: (t, i = 0) => { [0, 4, 7].forEach((n, k) => tone(N(76 + i * 3 + n), t + k * 0.05, 0.5, { g: 0.14, type: 'triangle' })); },
  win: (t) => { [67, 72, 76, 79, 76, 79, 84].forEach((n, i) => { tone(N(n), t + i * 0.12, 0.4, { g: 0.16, type: 'triangle' }); tone(N(n - 12), t + i * 0.12, 0.3, { g: 0.1 }); }); },
  lose: (t) => { [67, 64, 60, 55].forEach((n, i) => tone(N(n), t + i * 0.2, 0.45, { g: 0.16, type: 'triangle' })); },
  coin: (t) => { tone(N(88), t, 0.08, { g: 0.1, type: 'square' }); tone(N(93), t + 0.07, 0.25, { g: 0.1, type: 'square' }); },
};
export function fx(n, a) { if (ac && ac.state === 'running' && S.fx) FX[n](ac.currentTime + 0.005, a); }

// ── 음악: 자진모리(한 마디 열두 칸)와 오음 음계. 숫자는 으뜸음에서 센 반음, .은 쉼.
const SONG = {
  map: { bpm: 84, key: 67, mel: '0..2.4 7..4.2 | 9..7.4 7..... | 4..7.9 12..9.7 | 4..2.4 0..... | 9..12.14 12..9.7 | 4..7.9 7..4.2 | 0..2.4 7.4.2. | 0...... 0.....', ch: '0 0 9 0 5 4 7 0', drum: 'D..k..D.kt..' },
  bat: { bpm: 112, key: 69, mel: '0.0.3.5..7.5 | 3..0..-2.0... | 0.0.3.5..7.10 | 12..10..7..... | 12.12.10.7..5.7 | 10..7..5..3.. | 5.5.3.0..3.5 | 0.....0.-2.0.', ch: '0 0 0 3 5 3 5 0', drum: 'D.kD.kt.kDkt' },
  boss: { bpm: 126, key: 64, mel: '0..0..3..0.. | 5..3..0..-2.. | 0..0..3..5.. | 7.5.3.0..... | 12..12..10..7.. | 10..7..5..7.. | 5.7.5.3.5.3. | 0..0..0.....', ch: '0 -2 0 5 0 3 5 0', drum: 'DkkDktDkDkkt' },
};
function parse(s) {
  const bars = s.split('|').map((b) => { const a = b.trim().replace(/\s+/g, ''); const r = []; let i = 0; while (i < a.length) { if (a[i] === '.') { r.push(null); i++; } else { const m = /^-?\d+/.exec(a.slice(i))[0]; r.push(+m); i += m.length; } } while (r.length < 12) r.push(null); return r.slice(0, 12); });
  return bars.flat();
}
let song = null, step = 0, at = 0, timer = 0, trans = 0;
export function music(n, tr = 0) {
  trans = tr; if (song && song.n === n) return;
  song = n ? { n, ...SONG[n], notes: parse(SONG[n].mel), chord: SONG[n].ch.split(' ').map(Number) } : null;
  step = 0; at = 0; if (!timer) timer = setInterval(tick, 60);
}
function bell(f, t, d, g) { tone(f, t, d, { g, bus: mus }); tone(f * 4, t, d * 0.3, { g: g * 0.25, bus: mus }); }
function tick() {
  if (!song || !ac || ac.state !== 'running' || document.hidden) return;
  const d = 60 / song.bpm / 3; if (at < ac.currentTime) at = ac.currentTime + 0.05;
  while (at < ac.currentTime + 0.25) {
    const L = song.notes.length, k = step % L, bar = Math.floor(k / 12), s = k % 12, key = song.key + trans, round = Math.floor(step / L);
    const n = song.notes[k];
    if (n != null) { bell(N(key + n), at, 0.5, 0.2); if (round % 2) bell(N(key + n + 12), at + d / 2, 0.25, 0.05); }
    const c = song.chord[bar % song.chord.length];
    if (s % 6 === 0) tone(N(key - 24 + c), at, d * 5, { g: 0.26, type: 'triangle', bus: mus });
    if (s % 6 === 3) tone(N(key - 17 + c), at, d * 2, { g: 0.1, type: 'triangle', bus: mus });
    const h = song.drum[s];
    if (h === 'D') tone(120, at, 0.16, { g: 0.34, to: 55, bus: mus });
    if (h === 'D' || h === 't') noise(at, 0.05, { g: 0.1, f: 3200, bus: mus });
    if (h === 'k') noise(at, 0.035, { g: 0.09, f: 1500, q: 3, bus: mus });
    step++; at += d;
  }
}
