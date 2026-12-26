// 소리: 모두 WebAudio로 그 자리에서 만듦
let ac, master, music, on = localStorage.getItem('angle.mute') !== '1', timer, step = 0, mood = 'calm';
const NOTE = m => 440 * 2 ** ((m - 69) / 12);
export const isOn = () => on;
export function toggle() { on = !on; localStorage.setItem('angle.mute', on ? '0' : '1'); if (master) master.gain.setTargetAtTime(on ? .8 : 0, ac.currentTime, .05); return on; }
export function setMood(m) { mood = m; }
export function wake() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  master = ac.createGain(); master.gain.value = on ? .8 : 0;
  const cp = ac.createDynamicsCompressor(); master.connect(cp); cp.connect(ac.destination);
  music = ac.createGain(); music.gain.value = .5; music.connect(master);
  const n = noise(4), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  n.loop = true; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = .07; l.frequency.value = .11; lg.gain.value = .035; l.connect(lg); lg.connect(g.gain); n.connect(f); f.connect(g); g.connect(master); n.start(); l.start();
  loadVoice(); timer = setInterval(tick, 60); next = ac.currentTime + .1;
}
document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume(); });
function noise(sec) { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; return s; }
function tone(f, t, d, v, type = 'sine', to = 0, out = master) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05); }
function hiss(t, d, v, f, to, q = 1) { const n = noise(d + .05), b = ac.createBiquadFilter(), g = ac.createGain(); b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); n.connect(b); b.connect(g); g.connect(master); n.start(t); }
let next = 0;
const CH = { calm: [[45, 57, 60, 64, 67], [41, 53, 57, 60, 64], [48, 55, 60, 64, 71], [43, 55, 59, 62, 66]], fight: [[38, 57, 62, 65, 69], [34, 58, 62, 65, 70], [36, 55, 60, 64, 67], [33, 57, 61, 64, 69]], boss: [[38, 62, 65, 69, 74], [39, 63, 67, 70, 75], [38, 60, 65, 69, 72], [33, 61, 64, 69, 73]] };
function tick() {
  if (!ac || ac.state !== 'running') return;
  while (next < ac.currentTime + .15) {
    const sp = { calm: .3, fight: .2, boss: .165 }[mood], c = CH[mood][(step >> 4) % 4], s = step % 16;
    if (s === 0) { tone(NOTE(c[0]), next, sp * 15, .13, 'triangle', 0, music); for (const m of [1, 2, 3]) tone(NOTE(c[m]), next, sp * 16, .035, 'sine', 0, music); }
    if (mood === 'calm' ? s % 4 === 2 || s === 7 : s % 2 === 0 || s === 5) tone(NOTE(c[1 + [0, 2, 3, 1, 3, 2, 1, 3][(s >> 1) % 8]] + (s > 9 ? 12 : 0)), next, .5, mood === 'calm' ? .05 : .06, 'triangle', 0, music);
    if (mood !== 'calm') { if (s % 4 === 0) tone(110, next, .16, .24, 'sine', 42, music); if (s % 4 === 2) hiss(next, .05, .035, 6000, 5000); if (mood === 'boss' && s % 8 === 4) hiss(next, .13, .11, 1500, 900); if (s % 2 === 0) tone(NOTE(c[0]), next, sp * 1.7, .1, 'sawtooth', 0, lp()); }
    step++; next += sp;
  }
}
let _lp; function lp() { if (!_lp) { _lp = ac.createBiquadFilter(); _lp.type = 'lowpass'; _lp.frequency.value = 330; _lp.connect(music); } return _lp; }
export function sfx(k, x = 0) {
  if (!ac || !on) return; const t = ac.currentTime + .005;
  ({
    tick: () => tone(1500, t, .04, .05, 'square'),
    key: () => tone(620, t, .07, .09, 'triangle'),
    flash: () => { hiss(t, .35, .16, 700, 3600, .7); tone(392, t, .3, .08); },
    fire: () => { tone(190, t, .3, .5, 'sine', 45); hiss(t, .25, .35, 1800, 200, .6); },
    boom: () => { tone(130, t, .5, .5, 'sine', 32); hiss(t, .5, .4, 900, 120, .5); },
    hit: () => [0, 4, 7, 12].forEach((n, i) => tone(NOTE(67 + n + Math.min(x, 8)), t + i * .055, .32, .12, 'triangle')),
    perfect: () => [0, 7, 12, 16, 19].forEach((n, i) => tone(NOTE(72 + n), t + i * .05, .5, .1, 'triangle')),
    horn: () => { tone(147, t, 1.1, .16, 'sawtooth', 0, lp()); tone(220, t, 1.1, .12, 'triangle'); },
    miss: () => { tone(220, t, .22, .13, 'triangle', 150); },
    hurt: () => { tone(90, t, .6, .5, 'sawtooth', 30); hiss(t, .6, .5, 500, 80, .4); },
    bell: () => { const f = [523, 659, 880][x]; tone(f, t, 1, .16); tone(f * 2.76, t, .6, .05); tone(f * 5.4, t, .25, .025); },
    shard: () => { tone(NOTE(76 + x * 3), t, .5, .11, 'triangle'); hiss(t, .08, .1, 5000, 7000); },
    radio: () => { hiss(t, .12, .08, 2400, 2000, 4); tone(988, t + .08, .09, .07, 'square'); tone(1318, t + .18, .12, .07, 'square'); },
    win: () => [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => tone(NOTE(60 + n), t + i * .12, .7, .15, 'triangle')),
    lose: () => [0, -2, -5, -9].forEach((n, i) => tone(NOTE(57 + n), t + i * .22, .7, .16, 'triangle')),
    thunder: () => { hiss(t + .12, .3, .5, 2400, 300, .5); hiss(t + .25, 2.2, .5, 240, 60, .6); },
    slow: () => tone(700, t, .5, .1, 'sine', 230),
  })[k]?.();
}

/* 무전 목소리: 한 파일을 잘라 씀 */
let clips, buf, queue = 0; const HIGH = ['연락선', '우편선', '귤배', '병원선'];
async function loadVoice() { if (clips) return; clips = {}; try { const [j, a] = await Promise.all([fetch('audio/radio.json').then(r => r.json()), fetch('audio/radio.mp3').then(r => r.arrayBuffer())]); buf = await ac.decodeAudioData(a); clips = j; } catch (e) { clips = {}; } }
export function voice(name, a) {
  if (!ac || !on) return; if (!buf) { loadVoice(); return; }
  const t = Math.max(ac.currentTime + .28, queue); if (t > ac.currentTime + 3.2) return;
  const list = name === '등대지기' ? ['keeper'] : [name, (HIGH.includes(name) ? 'F2_' : 'M2_') + a]; let at = t;
  const hp = ac.createBiquadFilter(), lp2 = ac.createBiquadFilter(), g = ac.createGain(); hp.type = 'highpass'; hp.frequency.value = 380; lp2.type = 'lowpass'; lp2.frequency.value = 3600; g.gain.value = 1.5; hp.connect(lp2); lp2.connect(g); g.connect(master);
  for (const k of list) { const c = clips[k]; if (!c) continue; const s = ac.createBufferSource(); s.buffer = buf; s.connect(hp); s.start(at, c[0], c[1]); at += c[1] + .04; }
  music.gain.setTargetAtTime(.22, t, .1); music.gain.setTargetAtTime(.5, at, .3); hiss(at, .1, .07, 2400, 2000, 4); queue = at + .15;
}
export const preload = () => ac && loadVoice();
