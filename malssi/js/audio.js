/* 소리: 가야금처럼 뜯는 줄 소리와 장구를 그 자리에서 만듦 */
'use strict';
const Snd = (() => {
  let ac, out, mus, eff, plucks = {}, noise, on = true, timer, song = null, pos = 0, next = 0;
  const f = n => 440 * Math.pow(2, (n - 69) / 12);
  function init() {
    if (ac) { ac.resume && ac.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; ac = new X(); out = ac.createDynamicsCompressor(); out.connect(ac.destination); mus = ac.createGain(); mus.gain.value = .3; mus.connect(out); eff = ac.createGain(); eff.gain.value = .5; eff.connect(out);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; set(on); if (song) play(song);
  }
  function pluck(n) { if (plucks[n]) return plucks[n]; const sr = 22050, len = sr * 1.7 | 0, b = ac.createBuffer(1, len, sr), d = b.getChannelData(0), N = Math.round(sr / f(n)), r = new Float32Array(N); let p = 0; for (let i = 0; i < N; i++) { p = p * .45 + (Math.random() * 2 - 1) * .55; r[i] = p; } let k = 0; for (let i = 0; i < len; i++) { const a = r[k], c = r[(k + 1) % N]; d[i] = a; r[k] = (a * .52 + c * .48) * .9965; k = (k + 1) % N; } for (let i = 0; i < 400; i++) d[len - 1 - i] *= i / 400; return plucks[n] = b; }
  function str(n, t, v = .5, bend = 0) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = pluck(n); if (bend) { s.playbackRate.setValueAtTime(1, t + .1); s.playbackRate.linearRampToValueAtTime(1 + bend, t + .22); s.playbackRate.linearRampToValueAtTime(1, t + .42); } g.gain.value = v; s.connect(g); g.connect(mus); s.start(t); }
  function drum(lo, t, v) { const o = ac.createOscillator(), g = ac.createGain(); if (lo) { o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(62, t + .16); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); g.connect(mus); o.start(t); o.stop(t + .32); } else nz(t, .06, 2600, v * .5, mus, 'bandpass'); }
  function nz(t, l, fr, v, to = eff, type = 'lowpass', f2) { const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; q.type = type; q.frequency.setValueAtTime(fr, t); if (f2) q.frequency.exponentialRampToValueAtTime(f2, t + l); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + l); s.connect(q); q.connect(g); g.connect(to); s.start(t, Math.random() * .5); s.stop(t + l + .02); }
  function tone(a, b, l, v, type = 'triangle', d = 0) { const t = ac.currentTime + d, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, b), t + l); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + l); o.connect(g); g.connect(eff); o.start(t); o.stop(t + l + .02); }
  /* 다섯 음계 가락. 12칸이 한 장단(굿거리). 0은 쉼 */
  const SONG = {
    river:  { bpm: 104, k: 62, m: '5..7..9.7 5..|7..5..3.. 2..|0..2..3.5 7..|5..3..2.. 0..|9..c..9.7 5..|7..9..7.5 3..|2..3..5.7 5..|3..2..0.. ...' },
    autumn: { bpm: 112, k: 60, m: 'c..9..7.9 c..|e..c..9.. 7..|5..7..9.c 9..|7..5..3.. 5..|9.79..c.. e..|c..9..7.5 7..|5..3..2.3 5..|7..5..5.. ...' },
    market: { bpm: 126, k: 62, m: '0.02..3.5 5..|7.75..3.2 3..|5.57..9.c 9..|7.95..3.. 2..|c.c9..7.9 7..|5.73..2.3 5..|0.23..5.7 5..|3.20..0.. ...' },
    rice:   { bpm: 116, k: 64, m: '5..5..7.9 9..|c..9..7.. 5..|7..9..c.e c..|9..7..5.. 7..|3..5..7.. 9..|7..5..3.2 3..|5..7..5.3 2..|3..2..0.. ...' },
    cave:   { bpm: 84,  k: 57, m: '0.....3.. ...|2.....0.. ...|3.....5.. 7..|5........ ...|7.....5.. 3..|2.....3.. ...|0.....2.. 3..|0........ ...' },
    snow:   { bpm: 138, k: 60, m: '0..3..5.7 9..|7..5..7.9 c..|e..c..9.7 9..|7..5..3.5 2..|0..3..5.7 9..|c..e..c.9 7..|5..7..9.7 5..|3..2..0.. ...' },
    boss:   { bpm: 148, k: 57, m: '0.03..0.3 5..|0.03..5.3 2..|7.75..7.5 3..|5.53..2.3 0..' },
    title:  { bpm: 92,  k: 62, m: '5.....7.. 9..|7.....5.. 3..|2.....3.. 5..|3........ ...|7.....9.. c..|9.....7.. 5..|3.....5.. 2..|0........ ...' },
  };
  const DEG = { 0: 0, 2: 3, 3: 5, 5: 7, 7: 10, 9: 12, c: 15, e: 17 };
  function tick() { if (!ac || !song) return; const s = SONG[song], st = 60 / s.bpm / 3; if (!s.n) s.n = s.m.replace(/[ |]/g, ''); if (next < ac.currentTime - .3) next = ac.currentTime + .05;
    while (next < ac.currentTime + .25) { const c = s.n[pos % s.n.length], b = pos % 12, bar = Math.floor(pos / 12); if (c !== '.' && DEG[c] !== undefined) { str(s.k + DEG[c], next, .55, b === 0 && bar % 2 ? .03 : 0); if (b === 0) str(s.k + DEG[c] - 12, next, .34); }
      if (b === 0) { str(s.k - 12 + [0, 7, 0, 5][bar % 4], next, .5); } if (song !== 'cave' && song !== 'title') { if (b === 0) { drum(1, next, .5); drum(0, next, .3); } if (b === 3 || b === 9) drum(0, next, .2); if (b === 5 || b === 11) drum(0, next, .12); if (b === 6) drum(1, next, .36); if (song === 'boss' && b === 3) drum(1, next, .3); }
      pos++; next += st; } }
  function play(n) { if (song === n && timer) return; song = n; if (!ac) return; pos = 0; next = ac.currentTime + .1; clearInterval(timer); timer = setInterval(tick, 60); }
  const FX = {
    jump: () => tone(300, 620, .16, .16), land: () => nz(ac.currentTime, .08, 700, .2), thud: () => { tone(120, 45, .3, .6, 'sine'); nz(ac.currentTime, .2, 300, .5); }, coin: () => { tone(1320, 1320, .07, .1); tone(1760, 1760, .16, .1, 'triangle', .06); },
    bok: () => [0, 1, 2, 3].forEach(i => tone([660, 880, 990, 1320][i], [660, 880, 990, 1320][i], .22, .13, 'triangle', i * .08)), cp: () => [0, 1, 2].forEach(i => tone([523, 659, 784][i], [523, 659, 784][i], .25, .13, 'triangle', i * .09)),
    form: () => { tone(400, 900, .14, .13); tone(900, 1300, .12, .09, 'triangle', .1); }, off: () => tone(700, 320, .14, .1), no: () => { tone(220, 180, .16, .2, 'square'); }, hurt: () => { tone(420, 120, .28, .25, 'sawtooth'); }, back: () => tone(300, 500, .2, .1),
    pop: () => { nz(ac.currentTime, .16, 2400, .4, eff, 'bandpass'); tone(500, 160, .14, .2); }, slap: () => nz(ac.currentTime, .1, 1800, .5, eff, 'bandpass'), plane: () => { for (let i = 0; i < 16; i++) tone(90 + i * 3, 86 + i * 3, .1, .13, 'sawtooth', i * .07); }, water: () => nz(ac.currentTime, .7, 3200, .45, eff, 'lowpass', 500), hiss: () => nz(ac.currentTime + .1, .8, 5200, .3, eff, 'highpass'),
    cart: () => { for (let i = 0; i < 11; i++) { nz(ac.currentTime + i * .09, .07, 900 + (i % 3) * 500, .65, eff, 'bandpass'); tone(170 - i % 2 * 50, 90, .07, .3, 'square', i * .09); } }, quake: () => nz(ac.currentTime, .9, 260, 1), rice: () => nz(ac.currentTime, .9, 3600, .2, eff, 'bandpass', 1400), monkey: () => { tone(900, 1500, .09, .16); tone(1500, 800, .12, .16, 'triangle', .1); tone(1200, 300, .5, .13, 'triangle', .24); },
    roar: () => { for (let i = 0; i < 3; i++) tone(170 + i * 23, 62, 1, .3, 'sawtooth'); nz(ac.currentTime, .9, 600, .6); }, scream: () => tone(700, 1500, .4, .13, 'square'), gate: () => { nz(ac.currentTime, .4, 420, .5); tone(160, 230, .4, .16, 'square'); }, break: () => { nz(ac.currentTime, .4, 1200, .7); tone(140, 50, .3, .4); }, tok: () => tone(900, 700, .06, .2, 'square'),
    spit: () => { tone(260, 620, .1, .16, 'square'); nz(ac.currentTime + .05, .08, 1500, .2, eff, 'bandpass'); },
    neigh: () => { for (let i = 0; i < 6; i++) tone(1000 - i * 90, 800 - i * 80, .09, .1, 'sawtooth', i * .07); }, boss: () => { tone(80, 60, 1, .5, 'sawtooth'); nz(ac.currentTime, .6, 300, .6); }, ask: () => { tone(520, 520, .1, .14); tone(780, 780, .2, .14, 'triangle', .1); }, shot: () => tone(400, 1400, .34, .16), ok: () => { tone(660, 660, .1, .15); tone(990, 990, .24, .15, 'triangle', .1); }, talk: () => tone(420 + Math.random() * 120, 400, .04, .045), click: () => tone(700, 760, .05, .1),
    win: () => [0, 1, 2, 3, 4].forEach(i => tone([523, 659, 784, 1047, 1319][i], [523, 659, 784, 1047, 1319][i], .4, .15, 'triangle', i * .12)), clear: () => [0, 1, 2, 3, 4, 5].forEach(i => tone([523, 587, 659, 784, 880, 1047][i], [523, 587, 659, 784, 880, 1047][i], .42, .14, 'triangle', i * .11)),
  };
  function sfx(n) { if (ac && on && FX[n]) try { FX[n](); } catch (e) { /* 소리가 안 나도 놀이는 이어짐 */ } }
  function set(v) { on = v; if (out && ac) { mus.gain.value = v ? .3 : 0; eff.gain.value = v ? .5 : 0; } }
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
  return { init, play, sfx, set, get on() { return on; } };
})();
