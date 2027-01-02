// 효과음과 음악은 그 자리에서 만들고, 말은 녹음한 목소리(voice.js, vo/)를 쓴다.
import { clip } from './voice.js';
let vq = [], vk = 0; const VB = {}, get = n => VB[n] ??= fetch(`vo/en_${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(a => ac.decodeAudioData(a)).catch(e => { delete VB[n]; throw e; });
const device = t => new Promise(f => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = .95; const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('ko')); if (v) u.voice = v; u.onend = u.onerror = f; speechSynthesis.speak(u); } catch { f(); } });
let ac, out, windG, muted = false, timer;
export const Sound = {
  get muted() { return muted; },
  mute(m) { muted = m; if (out) out.gain.setTargetAtTime(m ? 0 : .5, ac.currentTime, .05); if (m) this.hush(); },
  start() {
    if (ac) { ac.resume?.(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); out = ac.createGain(); out.gain.value = muted ? 0 : .5; out.connect(ac.destination);
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let l = 0;
    for (let i = 0; i < d.length; i++) d[i] = l = l * .97 + (Math.random() * 2 - 1) * .08;
    const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 520; f.Q.value = .6;
    windG = ac.createGain(); windG.gain.value = 0; s.connect(f).connect(windG).connect(out); s.start(); music();
  },
  tone(f, { type = 'sine', d = .35, g = .16, t = 0, to } = {}) {
    if (!ac || muted) return; const o = ac.createOscillator(), a = ac.createGain(), n = ac.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d);
    a.gain.setValueAtTime(0, n); a.gain.linearRampToValueAtTime(g, n + .012); a.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(a).connect(out); o.start(n); o.stop(n + d + .05);
  },
  pick(n) { this.tone(PENTA[n % 10] * 2, { type: 'triangle', d: .22, g: .1 }); },
  land(form, n = 0) {
    const f = PENTA[n % 10];
    if (form === 'light') { this.tone(f * 4, { d: .5, g: .06 }); this.tone(f * 6, { d: .3, g: .03 }); }
    else if (form === 'heat') { this.tone(f, { type: 'triangle', d: .45, g: .2 }); this.tone(f * 2, { d: .2, g: .06 }); }
    else if (form === 'move') this.tone(f * 1.5, { d: .35, g: .1, to: f * 3 });
    else if (form === 'vapor') { this.tone(f * 1.2, { d: .14, g: .14, to: f * 2.6 }); this.tone(f * 1.6, { d: .12, g: .08, t: .08, to: f * 3 }); }
    else this.tone(f * 3, { d: .9, g: .05, to: f * 2.2 });
  },
  no() { this.tone(196, { type: 'triangle', d: .16, g: .14 }); this.tone(165, { type: 'triangle', d: .22, g: .14, t: .1 }); },
  win() { [0, 2, 4, 5, 7].forEach((k, i) => { this.tone(PENTA[k] * 2, { type: 'triangle', d: .6, g: .13, t: i * .09 }); this.tone(PENTA[k] * 4, { d: .5, g: .04, t: i * .09 }); }); },
  wind(k) { if (windG) windG.gain.setTargetAtTime(Math.min(1, k) * .9, ac.currentTime, .3); },
  // 말하기: 이어서 말할 글들. 녹음(voice.js)이 있는 글만 말하고, dev면 녹음이 없는 글을 기기 목소리로 읽는다
  hush() { vk++; for (const s of vq) try { s.stop(); } catch { } vq = []; try { speechSynthesis.cancel(); } catch { } },
  async say(list, dev) {
    this.hush(); if (muted) return; const L = [].concat(list).filter(Boolean), k = vk;
    for (const t of L) {
      const n = clip(t); let b = null; if (n && ac) try { b = await get(n); } catch { } if (k !== vk) return;
      if (b) { ac.resume?.(); const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = 1.8; s.buffer = b; s.connect(g).connect(ac.destination); vq = [s]; s.start(ac.currentTime + .02); await new Promise(f => s.onended = f); }
      else if (dev) await device(t); else continue;
      if (k !== vk) return; await new Promise(f => setTimeout(f, 300)); if (k !== vk) return;
    }
  }
};
const PENTA = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880];
function music() {
  const chords = [[0, 2, 4], [1, 3, 5], [0, 3, 6], [2, 4, 7]]; let k = 0;
  const step = () => {
    if (!document.hidden && !muted) {
      const c = chords[k++ % 4];
      c.forEach((n, i) => Sound.tone(PENTA[n] / 2, { d: 5.4, g: .035, t: i * .06 }));
      for (let i = 0; i < 4; i++) if (Math.random() < .6) Sound.tone(PENTA[c[i % 3] + (Math.random() < .3 ? 2 : 0)] * 2, { type: 'triangle', d: 1.1, g: .022, t: .4 + i * 1.1 });
    } timer = setTimeout(step, 4800);
  }; step();
}
