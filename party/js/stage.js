// 그리기 판과 화면 글씨. 게임과 시험이 같이 쓴다
import { T } from './gfx.js'; import { Audio2 } from './audio.js'; import { Input } from './input.js';
export function stage(opt = {}) {
  const q = s => document.querySelector(s), cv = q('#gl'), r = new T.WebGLRenderer({ canvas: cv, antialias: opt.aa ?? true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NoToneMapping;
  const cam = new T.PerspectiveCamera(40, 1, .3, 400), H = q('#hud'), h = s => H.querySelector(s);
  const G = { r, cam, size: [1, 1], hud: { fl: h('.fls'), tip: h('.tip'), big: h('.big'), vs: h('.vs'), bar: h('.bar'), dim: h('.dim'), score: h('.score'), time: h('.time'), pick: h('.pick'), say: h('.say'), hp: h('.hp'), hint: h('.hint') }, c2: q('#c2'), au: new Audio2(), inp: new Input(q('#pad')), mouse: null, send() { }, q: opt.fix ? 1 : Math.max(.55, Math.min(1, (+localStorage.wgQ || .9) + .1)) };
  let sayT; G.say = t => { const e = G.hud.say; e.innerHTML = t; e.classList.add('no'); void e.offsetWidth; e.classList.remove('no'); clearTimeout(sayT); sayT = setTimeout(() => e.classList.add('no'), 2100); };
  G.feed = t => { const f = h('.feed'), p = document.createElement('p'); p.innerHTML = t; f.append(p); if (f.children.length > 6) f.firstChild.remove(); setTimeout(() => p.remove(), 3400); };
  G.resize = () => { const w = innerWidth, a = innerHeight; G.size = [w, a]; r.setPixelRatio(Math.min(devicePixelRatio || 1, opt.pr || 1.5) * G.q); r.setSize(w, a, false); cam.aspect = w / a; cam.updateProjectionMatrix(); }; addEventListener('resize', G.resize); G.resize();
  // 느린 기기에서는 스스로 선명도와 그림자를 낮춘다
  let acc = 0, n = 0; G.tune = dt => { if (opt.fix || document.hidden || dt > .25) return; acc += dt; if (++n < 24 || acc < 1.6) return; const f = n / acc; acc = n = 0; if (f < 34 && G.q > .55) { G.q = Math.max(.55, G.q - (f < 20 ? .3 : .15)); try { localStorage.wgQ = G.q; } catch (e) { } if (G.q < .8 && r.shadowMap.type != T.PCFShadowMap) r.shadowMap.type = T.PCFShadowMap; if (G.q <= .6) r.shadowMap.enabled = false; G.low = G.q < .8 ? 1 : 0; G.resize(); } };
  addEventListener('pointermove', e => { G.mouse = [e.clientX / innerWidth, e.clientY / innerHeight]; }); addEventListener('pointerdown', e => { G.mouse = [e.clientX / innerWidth, e.clientY / innerHeight]; if (e.pointerType == 'touch') document.body.classList.add('touch'); G.tap?.(e); }); if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
  return G;
}
