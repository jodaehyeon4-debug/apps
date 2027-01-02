import { Sea } from './sea.js';
import * as A from './art.js';
import { sfx, wake, toggle, isOn, setMood, voice } from './sound.js';
import * as Demo from './demo.js';
import { NIGHTS, TIPS, PERKS, RADIO } from './data.js';
const { D, TAU, pt } = A, $ = s => document.querySelector(s), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), norm = a => ((a % 360) + 360) % 360;
const ov = $('#ov'), c = ov.getContext('2d'), sea = new Sea($('#gl')), panel = $('#panel'), screenEl = $('#screen'), modal = $('#modal');

/* ---------- 저장 ---------- */
const SK = 'angle.save.v1';
const save = Object.assign({ stars: [], perks: {}, seen: {}, best: 0, saved: 0, speed: 1, open: false, taken: {} }, (() => { try { return JSON.parse(localStorage.getItem(SK)) || {}; } catch { return {}; } })());
{ // 꼴이 틀린 저장값은 처음 값으로
  const num = (k, d) => { if (typeof save[k] !== 'number' || !isFinite(save[k])) save[k] = d; }; num('best', 0); num('saved', 0); num('speed', 1);
  if (!Array.isArray(save.stars)) save.stars = []; for (const k of ['perks', 'seen']) if (!save[k] || typeof save[k] !== 'object' || Array.isArray(save[k])) save[k] = {};
  if (save.perks.reload) { delete save.perks.reload; save.perks.pierce = 1; }
}
const store = () => { try { localStorage.setItem(SK, JSON.stringify(save)); } catch { } };

/* ---------- 난수 ---------- */
let rnd = Math.random;
const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pick = a => a[Math.floor(rnd() * a.length)], range = (a, b, s) => a + s * Math.floor(rnd() * (Math.floor((b - a) / s) + 1));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- 상태 ---------- */
const G = window.__g = { mode: 'title', t: 0, base: { ang: 0, dir: 1 }, beam: 60, flash: 0, ents: [], shells: [], fx: [], perks: {}, pro: { on: false, rot: 0, left: 0, time: 0 }, log: [], eq: [] };
let cam = { x: 0, y: 0, s: 1 }, run = 0; // run이 바뀌면 진행 중이던 흐름을 버림
const abs = b => G.base.ang + G.base.dir * b;
const bearing = (x, y) => norm(G.base.dir * (Math.atan2(-y, x) / D - G.base.ang));
const hw = () => G.super ? 45 : 6 + (G.perks.beam || 0) * 1.5;
const isl = s => { const u = 29 * s; return [[0, 4.95 * u, 13.2 * u, 3.1], [-15.5 * u, 6.2 * u, 3.6 * u, 8.4], [16.6 * u, 5.2 * u, 4 * u, 1.7], [-18.6 * u, 8 * u, 4.4 * u, 5.2]]; };

function layout() {
  const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1); ov.width = w * d; ov.height = h * d;
  const pan = !document.body.classList.contains('nopanel'), port = h > w, st = $('#stage'), on = pan && st.clientWidth, pw = on && !port ? w - st.clientWidth : 0, ph = on && port ? h - st.clientHeight : 0, W = w - pw, H = h - ph;
  if (G.mode === 'title') { const s = Math.max(w / 1500, h / 900); cam = { x: port ? w * .5 : w * .7, y: h * (port ? .5 : .43), s }; }
  else { const s = Math.min(W / 1130, H / 770); cam = { x: W / 2, y: H - 172 * s - Math.max(0, H - 770 * s) * .35, s }; }
  cam.d = d; cam.W = W; cam.H = H; A.setUI(clamp(.66 / cam.s, 1, 1.7)); sea.islands(isl(G.mode === 'title' ? 1.25 : .82)); sea.size(w, h, cam);
}
addEventListener('resize', layout);

/* ---------- 작은 창 ---------- */
let modalKey = null;
function card(html, btns, cls = '') { // btns: [[글, 값, 큰단추?]]
  G.hold = true;
  return new Promise(res => {
    modal.innerHTML = `<div class="card ${cls}" role="dialog" aria-modal="true">${html}<div class="acts">${btns.map(([t, , b], i) => `<button class="${b ? 'big' : 'sec'}" data-i="${i}">${t}</button>`).join('')}</div></div>`;
    modal.classList.add('show');
    const done = v => { modal.classList.remove('show'); modal.innerHTML = ''; modalKey = null; G.hold = false; res(v); };
    modal.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { wake(); sfx('key'); done(btns[+b.dataset.i][1]); });
    modal.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { wake(); sfx('shard', 2); done(b.dataset.v); });
    const big = btns.findIndex(b => b[2]); modalKey = big >= 0 ? () => done(btns[big][1]) : null; modal.querySelector('.big')?.focus();
  });
}
const say = (t, k = '') => { const e = $('#say'); if (e) { e.textContent = t; e.className = k; } };

/* ---------- 조작판 ---------- */
let typed = '';
const jawIcon = a => `<svg width="46" height="34" viewBox="0 0 46 34" fill="none" stroke="#ffcf6b" stroke-width="4" stroke-linecap="round"><path d="${[a, 0].map((v, i) => { const [x, y] = pt(v, 21, a > 90 ? 24 : 12, 28); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + (i ? '' : `L${a > 90 ? 24 : 12} 28`); }).join('')}"/></svg>`;
function setPanel(tools) {
  document.body.classList.remove('nopanel'); G.tools = tools; const has = t => tools.includes(t);
  panel.classList.toggle('tight', tools.length > 3); panel.classList.toggle('roomy', !has('cannon'));
  panel.innerHTML = `<div id="say" aria-live="polite"></div><div class="row">` +
    (has('pro') ? `<button class="wide" id="bPro"></button>` : '') +
    (has('beam') ? `<button class="wide" id="bSuper"></button>` : '') + '</div>' +
    (has('bell') ? `<div class="tool"><h3>종</h3><div id="bells">${[['예각', 45], ['직각', 90], ['둔각', 135]].map(([n, a], i) => `<button class="bell" data-b="${i}">${jawIcon(a)}<span>${n}</span></button>`).join('')}</div></div>` : '') +
    (has('shard') ? `<div class="tool"><h3>빛 조각</h3><div id="hand"></div></div>` : '') +
    (has('seal') ? `<div class="tool"><h3>모아 본 각</h3><canvas id="sum" width="568" height="380"></canvas></div>` : '') +
    (has('cannon') ? `<div class="tool"><h3>대포 각도</h3><div id="dial"></div><div id="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-k="${n}">${n}</button>`).join('')}<button data-k="0">0</button><button class="del" data-k="del">지우기</button><button class="go" data-k="go">발사</button></div></div>` : '') + `<div id="log"></div>`; logDraw();
  panel.querySelectorAll('[data-k]').forEach(b => b.onclick = () => key(b.dataset.k)); panel.querySelectorAll('[data-b]').forEach(b => b.onclick = () => bell(+b.dataset.b));
  if ($('#bPro')) $('#bPro').onclick = togglePro; typed = ''; dial(); hand(); proBtn(); superBtn(); if ($('#bSuper')) $('#bSuper').onclick = startSuper; layout();
}
const dial = () => { const e = $('#dial'); if (e) e.textContent = (typed || '–') + '°'; };
const proBtn = () => { const e = $('#bPro'); if (!e) return; e.textContent = G.pro.on ? '각도기 넣기' : G.mode === 'board' || G.pro.left > 50 ? '각도기 꺼내기' : `각도기 (${G.pro.left}번)`; e.classList.toggle('on', G.pro.on); e.classList.toggle('off', !G.pro.on && (G.pro.left <= 0 || !['play', 'board'].includes(G.mode))); };
function key(k) {
  wake(); if (G.hold || !$('#keys')) return;
  if (k === 'go') return fire(); sfx('key');
  if (k === 'del') typed = typed.slice(0, -1); else if (typed.length < 3) typed = String(+(typed + k)); dial();
}
function hand() {
  const e = $('#hand'); if (!e) return; const g = G.ents.find(e => e.kind === 'gap'); e.innerHTML = '';
  (g ? g.hand : []).forEach((v, i) => { const b = document.createElement('button'); b.className = 'shard' + (g.placed.includes(i) ? ' used' : ''); b.textContent = v + '°'; b.onclick = () => shard(i); e.append(b); });
  const u = document.createElement('button'); u.className = 'shard undo' + (g && g.placed.length ? '' : ' off'); u.textContent = '빼기'; u.onclick = () => { g.placed.pop(); sfx('key'); hand(); }; e.append(u);
}
const superBtn = () => { const e = $('#bSuper'); if (!e) return; const full = G.charge >= 8; e.textContent = G.super ? '빛을 돌리세요' : full ? '직각 불꽃 쓰기' : `직각 불꽃 ${G.charge}/8`; e.classList.toggle('on', full || G.super); e.classList.toggle('off', !full && !G.super); e.style.setProperty('--f', G.charge / 8); };
function startSuper() { wake(); if (G.hold || G.mode !== 'play' || G.charge < 8 || G.super) return; G.charge = 0; G.super = true; sfx('slow'); superBtn(); }
function togglePro() {
  wake(); if (G.hold) return; const p = G.pro; if (p.on) p.on = false; else if (p.left > 0 && (G.mode === 'play' || G.mode === 'board')) { p.on = true; if (p.left < 50) p.left--; p.time = G.mode === 'board' ? 1e9 : 25; p.rot = 0; sfx('slow'); } proBtn();
}

/* ---------- 점수와 피해 ---------- */
const fxText = (x, y, t, col = '#ffe39c', size = 26) => G.fx.push({ k: 'text', x, y, t, col, size, life: 1.7, max: 1.7 });
const burst = (x, y, col, n = 22, v = 230) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, q = v * (.3 + Math.random()); G.fx.push({ k: 'dot', x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, r: 2 + Math.random() * 5, col, life: .5 + Math.random() * .6, max: 1.1 }); } };
function gain(pts, err, x, y) {
  G.combo++; G.hits++; G.stop = err !== undefined && err <= 1 ? .09 : .05; const m = 1 + Math.min(20, G.combo - 1) * .1; let bonus = 0, word = '';
  if (err !== undefined) { G.err.push(err); if (err <= 1) { bonus = 100; word = '정통!'; } else if (err <= 3) { bonus = 50; word = '아주 가까워요'; } else word = `${Math.round(err)}° 차이`; }
  if (!G.super && $('#bSuper')) { G.charge = Math.min(8, G.charge + 1); superBtn(); if (G.charge === 8 && !G.duel) tip('super'); } const p = Math.round((pts + bonus) * m); G.score += p; fxText(x, y - 46, word ? `${word} +${p}` : `+${p}`, bonus === 100 ? '#fff3b8' : '#ffd98a', bonus === 100 ? 32 : 25); sfx(bonus === 100 ? 'perfect' : 'hit', G.combo); hud();
}
const jot = (mine, real) => { G.log.unshift([Math.round(mine), Math.round(real)]); G.log.length = Math.min(6, G.log.length); logDraw(); };
function logDraw() { const e = $('#log'); if (!e) return; if (G.eq.length && panel.classList.contains('roomy')) { e.innerHTML = '<h3>맞춘 각</h3>' + G.eq.map(t => `<p>${t}</p>`).join(''); return; } const q = (a, r) => { const [x, y] = pt(a, r, 30, 31); return x.toFixed(1) + ' ' + y.toFixed(1); }; e.innerHTML = G.log.length ? '<h3>어림 기록</h3>' + G.log.map(([m, r]) => { const d = Math.abs(m - r), lo = Math.min(m, r), hi = Math.max(m, r); return `<div><svg width="60" height="36" viewBox="0 0 60 36" fill="none" stroke-linecap="round" stroke-width="3">${d ? `<path d="M30 31L${q(lo, 27)}A27 27 0 0 0 ${q(hi, 27)}Z" fill="#f0624a" fill-opacity=".45"/>` : ''}<path d="M30 31H58" stroke="#5cc7c2"/><path d="M30 31L${q(r, 27)}" stroke="#ffcf6b"/><path d="M30 31L${q(m, 27)}" stroke="${d ? '#ff8d73' : '#ffcf6b'}"/></svg><span>${m}°</span><small>${d ? `정확히는 ${r}°` : '딱 맞음'}</small></div>`; }).join('') : ''; }
function slip() { G.misses++; G.jolt = 1; if (G.perks.guard && !G.guardUsed) { G.guardUsed = true; } else { G.combo = 0; G.guardUsed = false; } hud(); }
function hurt(msg) {
  sfx('hurt'); G.shake = .5; G.redFlash = 1; G.combo = 0; say(msg, 'bad');
  if (G.duel) { G.score = Math.max(0, G.score - 150); hud(); return; }
  G.hearts--; hud(); if (G.hearts <= 0) G.dead = true;
}
let radioKey = '';
function hud() {
  $('#hearts').innerHTML = G.duel ? '' : Array.from({ length: Math.max(G.maxHearts, 0) }, (_, i) => `<i class="${i < G.hearts ? '' : 'off'}"></i>`).join('');
  $('#score').textContent = (G.score || 0).toLocaleString(); $('#combo').textContent = G.combo > 1 ? `연속 ${G.combo}` : ''; $('#wave').textContent = G.waveName || '';
}
function radio() {
  const s = G.mode === 'play' ? G.ents.filter(e => e.kind === 'ship' && !e.lit) : [], k = s.map(e => e.id).join();
  if (k !== radioKey) { radioKey = k; $('#radio').innerHTML = s.map(e => `<div class="call"><b>${e.a}°</b><span>${e.name}</span><i data-r="${e.id}"></i></div>`).join(''); }
  for (const e of s) { const i = $(`[data-r="${e.id}"]`); if (i) i.style.width = clamp((e.r - 165) / 355 * 100, 0, 100) + '%'; }
}

/* ---------- 나타나기 ---------- */
let uid = 0;
const SPD = { ship: 355 / 27, blob: 440 / 27, turtle: 440 / 46, fish: 440 / 19 };
function freeAngle(step, lo = 15, hi = 165) {
  if (G.duel) return range(lo, hi, step);
  for (let g = 24; g >= 0; g -= 6) for (let i = 0; i < 30; i++) { const a = range(lo, hi, step); if (G.ents.every(e => e.a === undefined || Math.abs(e.a - a) >= g)) return a; }
  return range(lo, hi, step);
}
const sums = (n) => { const o = []; for (let i = 0; i < n; i++) o.push(range(15, 60, 5)); return o; };
function spawn(spec, w) {
  const [kind, arg] = spec.split(':'), step = w.step || 5, t = { id: ++uid, seed: uid * 1.37, born: G.t };
  if (kind === 'ship' || kind === 'keeper') { const k = kind === 'keeper' ? 2 : Math.floor(rnd() * 8); Object.assign(t, { kind: 'ship', k, name: kind === 'keeper' ? '등대지기' : A.SHIPS[k], keeper: kind === 'keeper', a: arg ? +arg : freeAngle(step, 20, 160), r: 520, v: SPD.ship * (kind === 'keeper' ? .6 : 1) }); sfx('radio'); voice(t.name, t.a); if (!arg || G.duel) say(`무전: “${t.name}, 기준에서 ${t.a}°. ${RADIO[t.name]}.”`); }
  if (kind === 'blob') Object.assign(t, { kind, a: arg ? +arg : freeAngle(step), r: 540, v: SPD.blob, rad: 46 });
  if (kind === 'hop') Object.assign(t, { kind: 'blob', type: 'hop', hop: 5, a: freeAngle(step, 30, 150), r: 540, v: SPD.blob * .85, rad: 42 });
  if (kind === 'twin') Object.assign(t, { kind: 'blob', twin: true, a: freeAngle(step, 35, 145), r: 540, v: SPD.blob * .85, rad: 56 });
  if (kind === 'turtle') Object.assign(t, { kind, a: arg ? +arg : freeAngle(step), r: 500, v: SPD.turtle, rad: 25 });
  if (kind === 'fish') { const j = arg ? +arg : pick([range(25, 75, 5), range(30, 75, 5), 90, 90, range(105, 155, 5), range(105, 150, 5)]); Object.assign(t, { kind, jaw: j, rot: range(0, 345, 15), a: freeAngle(5, 20, 160), r: 540, v: SPD.fish, rad: 50 }); }
  if (kind.startsWith('gap')) {
    let need, cov = 0, sol;
    if (kind === 'gap+') { sol = sums(rnd() < .75 ? 2 : 3); need = sol.reduce((a, b) => a + b); }
    else { const T = pick([90, 180, range(100, 170, 5), range(100, 170, 5)]); cov = range(25, T - 30, 5); need = T - cov; sol = need > 70 || rnd() < .5 ? [need] : [15, need - 15].filter(v => v > 0); }
    const G0 = need + cov, h = [...sol]; if (kind === 'gap-' && !h.includes(G0) && G0 < 180) h.push(G0);
    while (h.length < 5) { const v = need > 60 ? range(15, 85, 5) : range(10, 65, 5); if (!h.includes(v) && v !== need) h.push(v); }
    Object.assign(t, { kind: 'gap', type: kind, need, cov, G: G0, s: G0 >= 180 ? 0 : range(0, 180 - G0, 5), hand: shuffle(h), placed: [], r: 520, v: 355 / (cov ? 48 : 42) });
  }
  G.ents.push(t); if (t.kind === 'gap') hand();
  if (!t.small) tip(t.type || t.kind, t.id); return t;
}
/* 처음 만날 때: 놀이를 멈추지 않고, 바다 구석에 시범을 띄운 채 느리게 흐름 */
const coachEl = $('#coach');
function tip(k, id) {
  if (!TIPS[k] || save.seen[k] || G.coach || G.duel) return; save.seen[k] = 1; store(); G.coach = { k, id, t: G.t };
  coachSide(); coachEl.innerHTML = (Demo.has(k) ? '<canvas class="demo" width="870" height="420"></canvas>' : '') + `<p>${TIPS[k]}</p><button aria-label="시범 닫기"></button>`; coachEl.querySelector('button').onclick = coachOff; const cv = coachEl.querySelector('.demo'); if (cv) Demo.play(cv, k);
}
const coachSide = () => { const r = G.coach.k === 'seal' ? !G.seal?.u : G.base.dir < 0; coachEl.className = r ? 'show right' : 'show'; }; // 가리면 안 되는 것의 반대쪽
function coachOff() { G.coach = null; coachEl.className = ''; coachEl.innerHTML = ''; }
function coachStep() {
  const h = G.coach; if (!h) return; if (coachEl.classList.contains('right') !== (h.k === 'seal' ? !G.seal?.u : G.base.dir < 0)) coachSide(); if (h.k === 'super') { if (G.super && G.t - h.t > 14 || !G.super && G.charge < 8) coachOff(); return; }
  if (h.k === 'seal') { if (G.mode !== 'seal' || G.seal?.closed) coachOff(); return; }
  const e = G.ents.find(e => e.id === h.id); if (!e || e.lit) coachOff();
}

/* ---------- 공격 ---------- */
function flash() {
  if (G.mode !== 'play' || G.hold || G.cool > 0) return; const b = Math.round(G.beam * 10) / 10; const sup = G.super; G.flash = sup ? 2 : 1; G.cool = G.coolMax = .55; sfx('flash'); G.mark = { a: b, life: 1.8, t: `${Math.round(b)}°` };
  const hit = G.ents.filter(e => e.kind === 'ship' && !e.lit && Math.abs(e.a - b) <= hw() + .3);
  if (sup) {
    let n = 0; for (const e of G.ents) if (!e.dead && Math.abs(e.a - b) <= 45.3 && ['blob', 'fish', 'turtle', 'arm'].includes(e.kind)) { e.dead = true; n++; const [x, y] = pt(abs(e.a), e.r); burst(x, y, '#ffcf6b', 24, 320); G.score += 100; fxText(x, y - 40, '+100'); }
    G.super = false; superBtn(); G.shake = .4; sfx('boom'); G.sweep = { s: b - 45, G: 90, life: 1.2 }; for (const e of hit) { const [x, y] = pt(abs(e.a), e.r); Object.assign(e, { lit: true, litT: 0, x, y }); G.rescued++; G.score += 100; } hud(); say(`${Math.round(b)}°를 가운데에 두고 90°를 태웠어요. 한 번에 ${n + hit.length}개를 막았어요!`, 'good'); return;
  }
  for (const e of hit) {
    const er = Math.abs(e.a - b), [x, y] = pt(abs(e.a), e.r); e.lit = true; e.litT = 0; e.x = x; e.y = y; G.rescued++; jot(b, e.a); burst(x, y, '#ffe39c', 16, 170); sfx('horn'); gain(100, er, x, y);
    say(`${e.name}${e.name.endsWith('선') ? '을' : '를'} 찾았어요. 무전은 ${e.a}°, 비춘 빛은 ${Math.round(b)}°예요.`, 'good');
    if (G.perks.push) G.ents.forEach(o => { if (o.v && o.kind !== 'ship') o.r = Math.min(540, o.r + 60); });
  }
  if (hit.length) G.heat = 0;
  else if (G.ents.some(e => e.kind === 'ship' && !e.lit)) {
    const n = G.ents.filter(e => e.kind === 'ship' && !e.lit).sort((p, q) => Math.abs(p.a - b) - Math.abs(q.a - b))[0], hot = (G.heat = (G.heat || 0) + 1) >= 3; jot(b, n.a); G.err.push(Math.abs(n.a - b)); slip(); sfx('miss'); G.cool = G.coolMax = hot ? 3.4 : 1.25; if (hot) G.heat = 0;
    say(hot ? '렌즈가 뜨거워져서 잠깐 식혀야 해요. 무전에 적힌 각도를 다시 보세요.' : `지금 비춘 곳은 ${Math.round(b)}°예요. ${n.a}°는 ${n.a > b ? '더 벌려야' : '더 좁혀야'} 해요.`, 'bad');
  }
}
function fire() {
  if (G.hold || !$('#keys')) return; if (!typed) { const e = $('#dial'); e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); return; }
  const v = +typed;
  if (G.mode !== 'play' || G.reload > 0) return;
  if (v > 180) { say('대포는 0°부터 180°까지만 돌아가요.', 'bad'); typed = ''; dial(); return; }
  typed = ''; dial(); G.reload = .8; G.gun = { a: abs(v), back: 1 }; sfx('fire'); G.shake = .12; G.shells.push({ a: v, r: 24, trail: 0 }); G.mark = { a: v, life: 2.4, t: `${v}°`, shot: 1 };
}
function bell(i) {
  wake(); if (G.hold || G.mode !== 'play' || G.belled > 0 || !$('#bells')) return; const bb = $(`[data-b="${i}"]`); if (bb) { bb.classList.remove('ding'); void bb.offsetWidth; bb.classList.add('ding'); } sfx('bell', i); G.ring = { i, life: 1 };
  const f = front(); if (!f) return; const k = f.jaw < 90 ? 0 : f.jaw === 90 ? 1 : 2, [x, y] = pt(abs(f.a), f.r), n = ['예각', '직각', '둔각'];
  if (k === i) { f.dead = true; burst(x, y, '#8fe6df', 20); gain(80, undefined, x, y); G.bells++; say(`${f.jaw}°는 ${n[k]}이에요.`, 'good'); fxText(x, y + 34, `${f.jaw}° ${n[k]}`, '#c8fff6', 23); }
  else { f.v *= 1.45; f.r = Math.max(130, f.r - 95); f.lunge = 1; G.belled = 1.4; $('#bells').classList.add('dumb'); slip(); sfx('miss'); say((k === 1 ? '두 변이 네모난 창문의 귀퉁이처럼 반듯하게 만났어요.' : k === 0 ? '직각보다 좁게 벌어졌어요.' : '직각보다 넓게 벌어졌어요.') + ' 화가 나서 달려들어요!', 'bad'); }
}
const front = () => G.ents.filter(e => e.kind === 'fish' && !e.dead).sort((a, b) => a.r - b.r)[0];
function shard(i) {
  wake(); const g = G.ents.find(e => e.kind === 'gap'); if (!g || G.hold || G.stuck > 0 || g.placed.includes(i)) return; g.placed.push(i); sfx('shard', g.placed.length); const s = g.placed.reduce((a, j) => a + g.hand[j], 0);
  if (s === g.need) {
    const m = g.s + g.G / 2; g.dead = true; for (let k = 0; k < 5; k++) { const [x, y] = pt(abs(g.s + g.G * (k + .5) / 5), g.r); burst(x, y, '#ffe39c', 12, 260); } G.sweep = { s: g.s, G: g.G, life: 1 };
    const [x, y] = pt(abs(m), Math.min(g.r, 330)); gain(200, undefined, x, y); G.gaps++; const p = g.placed.map(j => g.hand[j] + '°'); note(g.cov ? `${g.G}° − ${g.cov}° = ${g.need}°` : `${p.join(' + ')} = ${g.need}°`); say(g.cov ? `${g.G}° − ${g.cov}° = ${g.need}°, 딱 맞아요.` : `${p.join(' + ')} = ${g.need}°, 딱 맞아요.`, 'good');
    G.ents.forEach(e => { if (!e.dead && ['blob', 'fish'].includes(e.kind) && e.a >= g.s && e.a <= g.s + g.G) { e.dead = true; const [x, y] = pt(abs(e.a), e.r); burst(x, y, '#cbb0ff'); } });
  } else if (s > g.need) { slip(); sfx('miss'); say(`${g.cov ? '남은 틈' : '틈'}보다 ${s - g.need}° 넘쳤어요. 조각이 튕겨 나오고 안개가 밀려와요.`, 'bad'); g.placed = []; g.r -= 62; G.stuck = 1.3; G.shake = .25; $('#hand')?.classList.add('dumb'); }
  else say(`지금까지 ${s}°를 채웠어요.`);
  hand();
}

const note = t => { G.eq.unshift(t); G.eq.length = Math.min(5, G.eq.length); logDraw(); };

/* ---------- 봉인 ---------- */
const interior = P => P.map((p, i) => { const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length]; const u = Math.atan2(a[1] - p[1], a[0] - p[0]), v = Math.atan2(b[1] - p[1], b[0] - p[0]); let d = Math.abs(u - v) / D; return d > 180 ? 360 - d : d; });
function fit(P, W, H, X, Y) { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), e = Math.min(...ys), f = Math.max(...ys), s = Math.min(W / (b - a), H / (f - e)); return P.map(([x, y]) => [X + (x - (a + b) / 2) * s, Y + (y - (e + f) / 2) * s]); }
function shape(n) { // y는 아래로 +
  for (; ;) {
    if (n === 3) { const a = range(30, 100, 5), b = range(30, 100, 5), g = 180 - a - b; if (g < 30 || g > 110) continue; const r = Math.sin(b * D) / Math.sin(g * D); return { ang: [a, g, b], P: [[0, 0], [r * Math.cos(a * D), -r * Math.sin(a * D)], [1, 0]] }; }
    const a = range(60, 125, 5), b = range(60, 125, 5), g = range(60, 125, 5), d = 360 - a - b - g; if (d < 55 || d > 130) continue; // A(0,0) B(1,0) C D
    const t = .6 + rnd() * .5, C = [1 - t * Math.cos(b * D), -t * Math.sin(b * D)], dirCB = Math.atan2(-C[1], 1 - C[0]), x = dirCB + g * D, dx = Math.cos(x), dy = Math.sin(x), ax = Math.cos(a * D), ay = -Math.sin(a * D), det = dx * -ay + dy * ax; if (Math.abs(det) < .1) continue;
    const u = (-C[0] * -ay + -C[1] * ax) / det, v = (dx * -C[1] + dy * C[0]) / det; const q = [C[0] + dx * u, C[1] + dy * u]; if (u < .45 || u > 1.6 || Math.hypot(...q) < .45 || v < .3) continue;
    const P = [[0, 0], q, C, [1, 0]], I = interior(P); if (Math.abs(I[0] - a) > .1 || Math.abs(I[2] - g) > .1 || Math.abs(I[3] - b) > .1) continue; return { ang: [a, d, g, b], P };
  }
}
/* 바닥의 두 등불만 보이고 위쪽은 안개 속. 물음표 등불에서 빛을 돌려 나머지 한 각을 만든다 */
function newSeal() {
  const S = G.seal, q = shape(S.n); S.ang = q.ang; S.P = fit(q.P, 640, 300, 0, -300); S.u = rnd() < .5 ? 0 : S.n - 1; S.o = S.u ? 0 : S.n - 1; S.v = null; S.wrong = null; S.tries = 0; S.closed = 0; S.over = 0;
  S.time = S.max = Math.max(S.n === 3 ? 26 : 40, (S.n === 3 ? 40 : 52) - S.k++ * 3); say(S.n === 3 ? '세 등불의 각이 맞아야 빛이 이어져요. 물음표 등불은 몇 도로 벌려야 할까요?' : '네 등불의 각이 맞아야 빛이 이어져요. 물음표 등불은 몇 도로 벌려야 할까요?'); if (!S.quiet) tip('seal');
}
const ray = v => G.seal.u ? 180 - v : v; // 물음표 등불에서 v도 벌린 빛의 방향
function sealAim(x, y) { const S = G.seal, p = S.P[S.u], a = Math.atan2(-(y - p[1]), x - p[0]) / D; let v = norm(S.u ? 180 - a : a); if (v > 180) v = v > 270 ? 0 : 180; S.v = clamp(Math.round(v / 5) * 5, 5, 175); S.wrong = null; }
function seal(v) {
  const S = G.seal; if (!S || S.closed || S.over || G.hold) return; const need = S.ang[S.u], T = S.n === 3 ? 180 : 360, others = S.ang.filter((_, i) => i !== S.u), name = S.n === 3 ? '세' : '네'; S.v = v; sfx('flash');
  if (v === need) {
    S.closed = .001; const quick = S.time / S.max > .55 && !S.tries; S.hp = Math.max(0, S.hp - (quick ? 2 : 1)); S.hurt = 1; if (quick) fxText(0, -500, '빠른 봉인! 고래가 두 배로 다쳤어요', '#fff3b8', 32); const x = S.P.reduce((a, p) => a + p[0], 0) / S.n, y = S.P.reduce((a, p) => a + p[1], 0) / S.n; gain(250, undefined, x, y); burst(x, y, '#ffe39c', 40, 330); G.shake = .35; sfx('boom'); note(`${S.ang.join('° + ')}° = ${T}°`); say(`${[...others, need].join('° + ')}° = ${T}°. 빛이 이어져서 봉인이 닫혔어요!`, 'good');
  } else {
    S.tries++; slip(); sfx('miss'); S.wrong = { v, life: 6 }; S.time -= 4; const sum = others.reduce((a, b) => a + b, 0) + v;
    say(S.tries < 2 ? `${name} 각을 더하면 ${sum}°예요. ${sum > T ? '너무 벌려서' : '덜 벌려서'} 빛이 어긋났어요.${G.endless ? '' : S.n === 3 ? ' 봉인석의 세 귀퉁이를 모으면 무엇이 되었나요?' : ' 봉인석의 네 귀퉁이를 모으면 무엇이 되었나요?'}` : `${T}°에서 ${others.join('°와 ')}°를 빼면 나머지 한 각이 나와요.`, 'bad');
  }
}

/* ---------- 봉인석 귀퉁이 모으기 ---------- */
const COL = ['#f0725a', '#5cc7c2', '#ffcf6b', '#b79af0'];
function tearSetup(n) { const q = shape(n); const P = fit(q.P, 430, 300, -260, -270), t = G.tear = { n, ang: q.ang, P, pieces: [], sum: 0, target: [n === 3 ? 285 : 290, n === 3 ? -200 : -270] }; P.forEach((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; let u = Math.atan2(-(a[1] - p[1]), a[0] - p[0]) / D, v = Math.atan2(-(b[1] - p[1]), b[0] - p[0]) / D; let lo = Math.abs(norm(v - u) - q.ang[i]) < 1 ? u : v; t.pieces.push({ x: p[0], y: p[1], hx: p[0], hy: p[1], rot: lo, home0: lo, a: q.ang[i] }); }); }
function tearDrop(p) {
  const t = G.tear, d = Math.hypot(p.x - t.target[0], p.y - t.target[1]);
  if (d < 130) { p.set = true; p.tx = t.target[0]; p.ty = t.target[1]; let r = t.sum; p.trot = p.rot + (((r - p.rot) % 360) + 540) % 360 - 180; t.sum += p.a; sfx('shard', t.pieces.filter(q => q.set).length); if (t.pieces.every(q => q.set)) { t.done = G.t; sfx('perfect'); } }
  else { p.back = true; }
}

/* ---------- 진행 ---------- */
const wait = s => { const id = run, end = G.t + s; return new Promise((ok, no) => (G.waits ||= []).push(() => { if (id !== run) { no('quit'); return true; } if (G.t >= end) { ok(); return true; } })); };
const until = f => { const id = run; return new Promise((ok, no) => (G.waits ||= []).push(() => { if (id !== run) { no('quit'); return true; } if (G.dead && G.mode !== 'tear') { no('dead'); return true; } if (f()) { ok(); return true; } })); };
function begin(o) { // 한 판 준비
  run++; Object.assign(G, { mode: 'play', ents: [], shells: [], fx: [], mark: null, sweep: null, seal: null, tear: null, boss: null, dead: false, hold: false, duel: false, endless: false, log: [], eq: [], heat: 0, belled: 0, stuck: 0, hits: 0, gun: null, bossLeft: null, score: 0, combo: 0, misses: 0, err: [], rescued: 0, bells: 0, gaps: 0, flash: 0, cool: 0, reload: 0, charge: 0, super: false, perks: {}, waveName: '', cont: 0, night: undefined, speed: save.speed, marks: 0, left: 0, board: null }, o);
  G.maxHearts = G.hearts = 5 + (G.perks.heart || 0); G.pro = { on: false, rot: 0, left: (o.pro || 2) + (G.perks.pro || 0) * 2, time: 0 }; G.beam = 60; radioKey = 'x'; coachOff(); $('#cap').className = ''; document.body.classList.remove('noplay'); document.body.classList.toggle('duel', !!o.duel); screenEl.classList.remove('show'); hud(); wake();
}
async function wave(w) {
  G.mode = 'play'; G.pro.on = false; proBtn(); G.ents = []; G.shells = []; G.base = { ...w.base }; G.marks = w.marks || G.perks.mark; G.wslow = w.slow || 1; hand(); say(w.say || (w.base.dir > 0 ? '푸른 기준 빛이 0°예요. 거기서부터 벌어진 만큼이 각도예요.' : '왼쪽의 푸른 기준 빛이 0°예요.')); if (w.say) { sfx('radio'); fxText(0, -280, w.base.dir < 0 ? '기준 빛이 왼쪽에 있어요' : w.base.ang ? '기준 빛이 기울었어요' : '물결이 몰려와요', '#8fe6ea', 34); }
  await wait(w.say ? 2.2 : 1);
  if (w.tear) return tear(w.tear); if (w.seal) return sealFight(w); if (w.octo) return octo(w);
  for (const s of w.list) {
    if (s.startsWith('gap')) await until(() => !G.ents.some(e => e.kind === 'gap')); await until(() => G.ents.filter(e => !e.lit).length < 5);
    spawn(s, w); const t0 = G.t; let calm = 0; await until(() => { if (G.ents.every(e => e.lit)) calm ||= G.t; else calm = 0; return G.t - t0 > w.gap / G.wslow || (calm && G.t - calm > .9); });
  }
  await until(() => !G.ents.length); await wait(.6);
}
async function tear(n) {
  G.mode = 'tear'; G.pro.on = false; proBtn(); panel.classList.add('idle'); tearSetup(n); say(`금이 간 ${n === 3 ? '세모' : '네모'} 봉인석이에요. 귀퉁이를 끌어다 오른쪽 한 점에 모아 보세요.`);
  await until(() => G.tear.done && G.t - G.tear.done > .9); const s = G.tear.ang.map(v => v + '°').join(' + ');
  say(n === 3 ? `세 귀퉁이를 모았더니 곧은 선이 되었어요. ${s} = 180°. 삼각형은 어떤 모양이든 그래요.` : `네 귀퉁이를 모았더니 한 바퀴가 되었어요. ${s} = 360°. 사각형을 삼각형 두 개로 나누면 180°가 두 번이에요.`, 'good'); await wait(5.5); panel.classList.remove('idle'); G.tear = null; G.mode = 'play';
}
async function sealFight(w) {
  const back = G.tools, old = G.bossLeft?.w === w ? G.bossLeft.hp : w.hp; G.mode = 'seal'; G.pro.on = false; setPanel(['seal']); const S = G.seal = { n: w.seal, hp: old, k: 0, hurt: 0 }; G.sealHp = w.hp; newSeal();
  while (S.hp > 0) {
    await until(() => S.closed > 1.9 || (!S.closed && S.time <= 0));
    if (S.closed) { G.bossLeft = { w, hp: S.hp }; if (S.hp > 0) newSeal(); }
    else { S.over = 1; drag = null; S.v = null; S.wrong = null; const o = S.ang.filter((_, i) => i !== S.u); hurt(`고래가 등대를 들이받았어요. ${S.n === 3 ? 180 : 360}°에서 ${o.join('°와 ')}°를 빼면 ${S.ang[S.u]}°였어요.`); const m = $('#say').textContent; await wait(2.6); await until(() => true); newSeal(); say(m, 'bad'); }
  }
  G.seal = null; G.bossLeft = null; G.mode = 'play'; setPanel(back);
}
async function octo(w) {
  const b = G.boss = { a: 90, r: 400, hp: G.bossLeft?.w === w ? G.bossLeft.hp : w.octo, max: w.octo, open: 0, hurt: 0 };
  while (b.hp > 0) {
    b.open = 0; b.to = pick([50, 70, 90, 110, 130].filter(v => v !== b.to)) + range(-2, 2, 1) * 5; await wait(1.6); say('빨판을 맞히세요. 다리가 점점 다가오다가 등대를 내려쳐요.');
    for (const a of shuffle([range(15, 60, 5), range(75, 110, 5), range(125, 165, 5)])) { G.ents.push({ id: ++uid, seed: uid, kind: 'arm', a, r: 335, v: 0, rad: 30, time: 34, max: 34, born: G.t }); await wait(.5); }
    await until(() => !G.ents.length); b.open = 1; b.time = 26; say('문어가 눈을 떴어요. 지금 눈을 쏘세요!', 'good'); sfx('radio'); const hp = b.hp;
    await until(() => b.hp < hp || b.time <= 0); if (b.hp === hp) hurt('문어가 눈을 감고 먹물을 뿜었어요.'); else await wait(1); G.bossLeft = { w, hp: b.hp };
  }
  G.boss = G.bossLeft = null; burst(0, -400, '#ff9d8a', 60, 400); await wait(1);
}
const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : null;

async function night(i) {
  const N = NIGHTS[i], first = !save.stars[i];
  begin({ perks: { ...save.perks }, pro: N.pro, night: i }); setPanel(N.tools); sea.fog = N.fog; sea.storm = N.storm || 0; G.red = N.red || 0; setMood(N.boss ? 'boss' : 'fight'); rnd = Math.random; const me = run, cap = $('#cap');
  try {
    G.waveName = N.name; hud(); G.skip = false; cap.innerHTML = `<small>${i + 1}번째 밤</small><h2>${N.name}</h2><p>${N.intro}</p>`; cap.className = 'show'; say(i < 8 ? '등대지기의 일지를 펼쳤어요.' : '바다가 거칠어요. 단단히 준비하세요.'); const c0 = G.t; await until(() => G.skip || G.t - c0 > 7); cap.className = '';
    for (let w = 0; w < N.waves.length;) {
      G.waveName = `${N.name} · ${w + 1}/${N.waves.length}`; hud();
      try { await wave(N.waves[w]); w++; } catch (e) { if (e !== 'dead') throw e; sfx('lose'); G.ents = []; G.shells = []; G.seal = G.boss = null; G.mode = 'play'; G.pro.on = false; G.super = false; coachOff(); panel.classList.remove('idle'); const v = await card(`<h2>등불이 꺼졌어요</h2><p>${avg(G.err) !== null ? `지금까지 어림한 각도는 평균 ${avg(G.err)}°만큼 달랐어요. ` : ''}다시 불을 붙이면 이 물결부터, 조금 느린 바다에서 이어져요.</p>`, [['다시 불 붙이기', 1, 1], ['등대로 돌아가기', 0]]); if (me !== run) return; if (!v) return title(); G.dead = false; G.cont++; G.speed *= .87; G.hearts = G.maxHearts; G.combo = 0; G.pro.left = Math.max(G.pro.left, 2); setPanel(N.tools); hud(); }
    }
  } catch (e) { if (e === 'quit') return; throw e; }
  const lost = G.maxHearts - G.hearts, acc = G.hits + G.misses ? Math.round(G.hits / (G.hits + G.misses) * 100) : 100, st = G.cont ? 1 : lost <= 0 && acc >= 70 ? 3 : lost <= 2 && acc >= 35 ? 2 : 1; save.stars[i] = Math.max(save.stars[i] || 0, st); save.saved += G.rescued; store(); sfx('win'); setMood('calm'); const e = avg(G.err);
  const left = Object.keys(PERKS).filter(k => !save.perks[k]), offer = first && i < 8 ? left.sort(() => Math.random() - .5).slice(0, 3) : [];
  const html = `<div class="stars">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div><h2>${i === 8 ? '등대지기가 돌아왔어요' : '날이 밝았어요'}</h2>${i === 8 ? '<p>“불이 한 번도 안 꺼졌구나.” 등대지기가 젖은 모자를 벗어 씌워 주었어요. 이제 이 등대에는 등대지기가 둘이에요.</p>' : ''}<div class="res"><div><b>${G.score.toLocaleString()}</b>점수</div>${G.rescued ? `<div><b>${G.rescued}척</b>구한 배</div>` : ''}${e !== null ? `<div><b>${e}°</b>평균 어림 차이</div>` : ''}${G.bells ? `<div><b>${G.bells}번</b>맞게 친 종</div>` : ''}${G.gaps ? `<div><b>${G.gaps}번</b>채운 틈</div>` : ''}<div><b>${acc}%</b>한 번에 맞힌 비율</div></div>${st < 3 ? `<p class="hint">${G.cont || lost > 0 ? '등불을 하나도 잃지 않고 70% 넘게 맞히면 별이 세 개예요.' : '한 번에 맞힌 비율이 70%를 넘으면 별이 세 개예요.'}</p>` : ''}`;
  const v = await card(html + (offer.length ? `<p><b>등대를 하나 고칠 수 있어요. 무엇을 고칠까요?</b></p><div class="perks">${offer.map(k => `<button class="perk" data-v="${k}">${perkIcon(k)}<b>${PERKS[k][0]}</b>${PERKS[k][1]}</button>`).join('')}</div>` : ''), offer.length ? [] : i < 8 ? [['다음 밤', 'next', 1], ['등대로 돌아가기', 0]] : [['등대로 돌아가기', 0, 1]]);
  if (PERKS[v]) { save.perks[v] = 1; store(); } if (v && i < 8) return night(i + 1); title();
}

const PI = { // 고칠 곳 그림
  beam: 'M6 24 40 10v28zM6 24h40', ball: 'M24 24m-13 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0M17 19a9 9 0 0 1 7-5', pierce: 'M4 24h36M32 15l10 9-10 9M16 12a14 14 0 0 1 0 24', heart: 'M24 6c8 10 11 15 11 21a11 11 0 0 1-22 0c0-6 3-11 11-21zM24 38V26',
  slow: 'M4 17c6-6 10-6 16 0s10 6 16 0 6-4 8-4M4 31c6-6 10-6 16 0s10 6 16 0 6-4 8-4', pro: 'M5 34a19 19 0 0 1 38 0zM24 34 33 20M24 15v4M10 21l3 3M38 21l-3 3', push: 'M8 40V8M16 24h26M34 15l9 9-9 9', guard: 'M24 5l16 6v12c0 10-7 16-16 20C15 39 8 33 8 23V11zM17 24l5 5 10-11', mark: 'M10 6v32h32M10 26h12v12',
};
const perkIcon = k => `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PI[k]}"/></svg>`;

async function endless() {
  begin({ perks: {}, endless: true }); const T = ['beam', 'cannon', 'pro', 'bell', 'shard']; setPanel(T); rnd = Math.random; sea.fog = .7; sea.storm = .2; G.red = 0; setMood('fight'); let n = 0;
  try {
    for (; ;) {
      n++; G.waveName = `끝없는 밤 · ${n}번째 물결`; hud(); G.speed = save.speed * (1 + n * .045); setMood(n % 5 === 0 ? 'boss' : 'fight'); sea.storm = Math.min(1, n * .08);
      if (n % 5 === 0) await wave(n % 10 ? { base: { ang: 0, dir: 1 }, octo: 1 + Math.floor(n / 10) } : { base: { ang: 0, dir: 1 }, seal: pick([3, 4]), hp: 2 });
      else { const pool = ['ship', 'blob', 'blob', 'ship', ...(n > 1 ? ['fish', 'fish', 'twin'] : []), ...(n > 2 ? ['gap+', 'gap-', 'turtle', 'hop'] : [])], list = shuffle(Array.from({ length: 4 + Math.floor(n * .8) }, (_, i) => pool[(i + Math.floor(rnd() * 3)) % pool.length])); await wave({ base: pick([{ ang: 0, dir: 1 }, { ang: 180, dir: -1 }, ...(n > 3 ? [{ ang: 20, dir: 1 }, { ang: 165, dir: -1 }] : [])]), list, gap: Math.max(2.4, 6 - n * .35), step: n < 3 ? 10 : 5 }); }
      if (n % 2 === 0) { const o = shuffle(Object.keys(PERKS).filter(k => ['beam', 'heart', 'slow', 'pro'].includes(k) || !G.perks[k])).slice(0, 3), v = await card(`<h2>물결이 잦아들었어요</h2><p>다음 물결이 오기 전에 하나를 고르세요.</p><div class="perks">${o.map(k => `<button class="perk" data-v="${k}">${perkIcon(k)}<b>${PERKS[k][0]}</b>${PERKS[k][1]}</button>`).join('')}</div>`, []); G.perks[v] = (G.perks[v] || 0) + 1; if (v === 'heart') { G.maxHearts++; G.hearts++; } if (v === 'pro') G.pro.left += 2; G.pro.left++; proBtn(); hud(); }
    }
  } catch (e) { if (e !== 'dead') { if (e === 'quit') return; throw e; } }
  sfx('lose'); setMood('calm'); const rec = G.score > save.best; save.best = Math.max(save.best, G.score); save.saved += G.rescued; store(); const e = avg(G.err);
  const v = await card(`<h2>${n}번째 물결에서 불이 꺼졌어요</h2><div class="res"><div><b>${G.score.toLocaleString()}</b>${rec ? '새 기록!' : `점수 (최고 ${save.best.toLocaleString()})`}</div><div><b>${G.rescued}척</b>구한 배</div>${e !== null ? `<div><b>${e}°</b>평균 어림 차이</div>` : ''}</div>`, [['한 번 더', 1, 1], ['등대로 돌아가기', 0]]); v ? endless() : title();
}

async function duel(code) {
  if (!code) { const p = card(`<h2>우리 반 대결</h2><p>같은 번호를 넣으면 모두 똑같은 바다가 나와요. 2분 동안 누가 점수를 가장 많이 얻는지 겨루어 보세요. 놓치면 150점이 깎여요.</p><p><input id="code" inputmode="numeric" maxlength="4" placeholder="번호 네 자리" aria-label="대결 번호"></p>`, [['시작하기', 1, 1], ['돌아가기', 0]]); const inp = $('#code'); inp.value = 1000 + Math.floor(Math.random() * 9000); inp.focus(); inp.select(); let val = inp.value; inp.oninput = () => val = inp.value = inp.value.replace(/\D/g, ''); if (!await p) return title(); code = +val || 1; }
  begin({ duel: true, left: 120 }); G.speed = 1.15 * save.speed; setPanel(['beam', 'cannon', 'pro', 'bell', 'shard']); G.pro.left = 2; proBtn(); sea.fog = .7; sea.storm = .3; G.red = 0; setMood('fight'); rnd = seeded(code * 7919); G.base = { ang: 0, dir: 1 }; G.wslow = 1; G.marks = 0;
  const plan = Array.from({ length: 80 }, (_, i) => { const k = i % 7 === 5 ? pick(['gap+', 'gap-']) : pick(['ship', 'blob', 'fish', 'blob', 'fish', 'ship', 'twin']); return [k === 'fish' ? 'fish:' + pick([range(25, 75, 5), 90, range(105, 155, 5)]) : k === 'ship' ? 'ship:' + range(20, 160, 5) : k === 'blob' ? 'blob:' + range(15, 165, 5) : k, Math.floor(rnd() * 1e9)]; }); let i = 0;
  say(`대결 번호 ${code}번 바다예요.`);
  try { while (G.left > 0) { const s = plan[i++ % 80]; if (s[0].startsWith('gap')) await until(() => G.left <= 0 || !G.ents.some(e => e.kind === 'gap')); await until(() => G.left <= 0 || G.ents.filter(e => !e.lit).length < 4); if (G.left <= 0) break; rnd = seeded(s[1]); spawn(s[0], { step: 5 }); const t0 = G.t; await until(() => G.left <= 0 || G.t - t0 > 6 || (!G.ents.filter(e => !e.lit).length && G.t - t0 > .5)); } } catch (e) { return; }
  sfx('win'); setMood('calm'); G.ents = []; const e = avg(G.err), v = await card(`<p class="learn">대결 번호 ${code}</p><h2>${G.score.toLocaleString()}점</h2><div class="res"><div><b>${G.rescued}척</b>구한 배</div>${e !== null ? `<div><b>${e}°</b>평균 어림 차이</div>` : ''}<div><b>${G.misses}번</b>빗나감</div></div><p>친구에게 번호를 알려 주고 점수를 견주어 보세요.</p>`, [['같은 바다 한 번 더', 1, 1], ['등대로 돌아가기', 0]]); v ? duel(code) : title();
}

/* ---------- 선생님 칠판 ---------- */
function board() {
  begin({ perks: {} }); G.mode = 'board'; G.pro.left = 99; G.board = { a: 70, show: false, n: 4, kind: 'all' }; G.base = { ang: 0, dir: 1 }; sea.fog = .35; sea.storm = 0; G.red = 0; setMood('calm'); document.body.classList.remove('nopanel'); G.waveName = '선생님 칠판'; hud(); $('#hearts').innerHTML = ''; $('#score').textContent = '';
  const vals = []; const draw = () => {
    panel.querySelectorAll('[data-g]').forEach(e => vals[+e.dataset.g] = e.value); panel.className = '';
    panel.innerHTML = `<div id="say">빛의 끝을 끌면 각이 바뀌어요. 모둠마다 어림한 각도를 적고 정답을 열어 보세요.</div><div class="two"><button class="wide" id="nx">새 각</button><button class="wide" id="tl">기울이기</button></div><button class="wide" id="bPro"></button><div class="tool"><h3>모둠이 어림한 각도</h3><div class="grp">${Array.from({ length: G.board.n }, (_, i) => `<label>${i + 1}모둠<input inputmode="numeric" maxlength="3" data-g="${i}" value="${(vals[i] || '').replace(/\D/g, '')}"></label>`).join('')}</div></div><div class="two"><button class="wide" id="gm">모둠 줄이기</button><button class="wide" id="gp">모둠 늘리기</button></div><button class="wide on" id="rv">정답 열기</button><div class="rank" id="rk"></div>`;
    $('#bPro').onclick = togglePro; proBtn(); $('#nx').onclick = () => { G.board.a = 15 + Math.floor(Math.random() * 31) * 5; G.board.show = false; G.pro.on = false; panel.innerHTML = ''; vals.length = 0; draw(); sfx('flash'); }; $('#tl').onclick = () => { const o = [[0, 1], [180, -1], [20, 1], [165, -1]], i = (o.findIndex(v => v[0] === G.base.ang) + 1) % 4; G.base = { ang: o[i][0], dir: o[i][1] }; };
    $('#gm').onclick = () => { G.board.n = Math.max(1, G.board.n - 1); draw(); }; $('#gp').onclick = () => { G.board.n = Math.min(10, G.board.n + 1); draw(); };
    G.board.hide = () => { G.board.show = false; $('#rv').textContent = '정답 열기'; $('#rk').innerHTML = ''; };
    const reveal = () => { $('#rv').textContent = G.board.show ? '정답 가리기' : '정답 열기'; const a = Math.round(G.board.a), r = [...panel.querySelectorAll('[data-g]')].filter(e => e.value.trim() !== '' && !isNaN(+e.value)).map(e => [+e.dataset.g + 1, +e.value, Math.abs(+e.value - a)]).sort((p, q) => p[2] - q[2]); $('#rk').innerHTML = G.board.show ? r.map((v) => `<div><b>${v[0]}모둠</b> ${v[1]}°, ${v[2] ? v[2] + '° 차이' : '딱 맞았어요'}</div>`).join('') : ''; if (G.board.show) { sfx('perfect'); say(`정답은 ${a}°, ${a < 90 ? '예각' : a === 90 ? '직각' : '둔각'}이에요.`, 'good'); } };
    $('#rv').onclick = () => { G.board.show = !G.board.show; reveal(); }; if (G.board.show) reveal();
  }; draw(); layout();
}

/* ---------- 첫 화면 ---------- */
function moonDraw(cv, i, on) { const x = cv.getContext('2d'), r = 46, k = (i + 1) / 9; cv.width = cv.height = 104; if (!on) { x.translate(52, 52); x.fillStyle = 'rgba(14,44,54,.9)'; x.strokeStyle = 'rgba(170,205,203,.6)'; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); x.stroke(); x.fillStyle = '#a9cfcb'; x.beginPath(); x.roundRect(-13, -4, 26, 21, 4); x.fill(); x.lineWidth = 5; x.strokeStyle = '#a9cfcb'; x.beginPath(); x.arc(0, -6, 8.5, Math.PI, 0); x.stroke(); return; } x.translate(52, 52); x.fillStyle = '#12333d'; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); x.save(); x.clip(); x.fillStyle = A.rad(x, 10, -8, r * 1.2, on ? '#fff6d8' : '#6d8d90', on ? '#f1cf83' : '#48666b'); x.beginPath(); x.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); const q = r * (1 - 2 * k); x.ellipse(0, 0, Math.abs(q), r, 0, Math.PI / 2, -Math.PI / 2, q > 0); x.fill(); x.fillStyle = 'rgba(120,90,40,.16)'; for (const [a, b, s] of [[18, -14, 9], [26, 12, 6], [-6, 20, 8], [4, -30, 5], [-22, -8, 7]]) { x.beginPath(); x.arc(a, b, s, 0, TAU); x.fill(); } x.restore(); }
function title() {
  run++; Object.assign(G, { mode: 'title', ents: [], shells: [], fx: [], seal: null, tear: null, boss: null, board: null, mark: null, sweep: null, hold: false, red: 0, duel: false, dead: false, waits: [] }); G.pro.on = false; coachOff(); $('#cap').className = ''; panel.className = ''; sea.fog = .55; sea.storm = 0; setMood('calm'); document.body.classList.add('nopanel', 'noplay'); modal.classList.remove('show');
  const nx = Math.min(8, save.stars.filter(Boolean).length), ok = i => save.open || i === 0 || save.stars[i - 1];
  const icon = { t: '<path d="M4 7c5-2 9-2 12 1 3-3 7-3 12-1v18c-5-2-9-2-12 1-3-3-7-3-12-1zM16 8v18"/>', s: '<path d="M5 12v8h5l7 6V6l-7 6z"/>' + (isOn() ? '<path d="M21 12a6 6 0 0 1 0 8M24.5 8.5a11 11 0 0 1 0 15"/>' : '<path d="M22 13l6 6M28 13l-6 6"/>') }, svg = p => `<svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`, had = Object.keys(PERKS).filter(k => save.perks[k]);
  screenEl.innerHTML = `<div class="title"><div class="corner"><button id="tc">${svg(icon.t)}선생님께</button><button id="snd" aria-label="${isOn() ? '소리 끄기' : '소리 켜기'}">${svg(icon.s)}</button></div><div class="lead"><h1>안개 바다<br>등대지기</h1><button class="big" id="go"><small>${nx + 1}번째 밤</small>${NIGHTS[nx].name}</button><div class="more"><button id="en">끝없는 밤${save.best ? `<small>최고 ${save.best.toLocaleString()}점</small>` : ''}</button><button id="du">우리 반 대결</button></div>${had.length ? `<div class="had"><span>고친 곳</span>${had.map(k => `<i title="${PERKS[k][0]}">${perkIcon(k)}</i>`).join('')}</div>` : ''}</div><div class="moons">${NIGHTS.map((n, i) => `<button class="moon${i === nx ? ' now' : ''}" data-n="${i}" title="${n.learn}" ${ok(i) ? '' : 'disabled'}><canvas></canvas><b>${n.name}</b><em>${'★'.repeat(save.stars[i] || 0)}</em></button>`).join('')}</div></div>`;
  screenEl.classList.add('show'); screenEl.querySelectorAll('.moon').forEach((b, i) => { moonDraw(b.querySelector('canvas'), i, ok(i)); b.onclick = () => { wake(); night(i); }; });
  $('#go').onclick = () => { wake(); night(nx); }; $('#en').onclick = () => { wake(); endless(); }; $('#du').onclick = () => { wake(); duel(); }; $('#tc').onclick = teacher; $('#snd').onclick = () => { wake(); toggle(); title(); }; layout();
}
async function teacher() {
  const p = card(`<h2>선생님께</h2><p>4학년 수학 ‘각도’ 단원에 맞춘 게임입니다. 한 밤은 2~6분이고, 로그인은 없습니다. 점수는 그 기기에만 남습니다.</p><p>1~5밤은 각의 크기, 어림하기, 각도기, 예각과 둔각을, 6밤은 각도의 합과 차를, 7밤과 8밤은 삼각형과 사각형 각의 크기의 합을 다룹니다.</p><p><b>다가오는 빠르기</b><br><span class="seg">${[[.7, '천천히'], [1, '보통'], [1.3, '빠르게']].map(([v, n]) => `<button data-s="${v}" class="${save.speed === v ? 'on' : ''}">${n}</button>`).join('')}</span></p>`, [['칠판 열기', 'b', 1], [save.open ? '차례대로 열기' : '모든 밤 열기', 'o'], ['처음부터 다시', 'r'], ['닫기', 0]]);
  modal.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { save.speed = +b.dataset.s; store(); modal.querySelectorAll('[data-s]').forEach(e => e.classList.toggle('on', e === b)); });
  const v = await p; if (v === 'b') return board(); if (v === 'o') { save.open = !save.open; store(); } if (v === 'r' && await card('<h2>기록을 모두 지울까요?</h2><p>별과 고친 등대, 최고 점수가 사라집니다.</p>', [['그대로 두기', 0, 1], ['지우기', 1]])) { Object.assign(save, { stars: [], perks: {}, seen: {}, best: 0, saved: 0 }); store(); } title();
}
const pause = async () => { if (G.hold) return; const had = Object.keys(PERKS).filter(k => G.perks[k]); G.pausing = true; for (; ;) { const v = await card(`<h2>잠시 멈춤</h2>${had.length ? `<p class="hint">고친 곳: ${had.map(k => PERKS[k][0]).join(', ')}</p>` : ''}`, [['계속하기', 0, 1], [isOn() ? '소리 끄기' : '소리 켜기', 's'], ['등대로 돌아가기', 1]]); if (v === 's') { toggle(); continue; } G.pausing = false; if (v === 1) title(); return; } };
$('#bHome').onclick = pause;

/* ---------- 입력 ---------- */
let drag = null; const world = e => [(e.clientX - cam.x) / cam.s, (e.clientY - cam.y) / cam.s];
const aim = (x, y) => { let b = bearing(x, y); if (b > 180) b = b > 270 ? 0 : 180; return b; };
ov.addEventListener('pointerdown', e => {
  wake(); if (G.hold) return; if ($('#cap').className) { G.skip = true; return; } const [x, y] = world(e); try { ov.setPointerCapture(e.pointerId); } catch { }
  if (G.mode === 'tear') { const p = G.tear.pieces.filter(p => !p.set).map(p => { const [u, v] = pt(p.rot + p.a / 2, 45, p.x, p.y); return [Math.hypot(x - u, y - v), p]; }).sort((a, b) => a[0] - b[0])[0]; if (p && p[0] < 80) { drag = { p: p[1], dx: p[1].x - x, dy: p[1].y - y }; p[1].back = false; sfx('key'); } return; }
  if (G.pro.on) for (const f of [0, 180]) { const [u, v] = pt(G.pro.rot + f, 330); if (Math.hypot(x - u, y - v) < 46) { drag = { pro: f }; return; } }
  if (G.mode === 'seal') { if (!G.seal.closed && !G.seal.over) { drag = { seal: 1 }; sealAim(x, y); } return; }
  if (G.mode === 'board') { drag = { beam: 1 }; G.board.a = clamp(Math.round(aim(x, y)), 5, 175); if (G.board.show) G.board.hide(); return; }
  if (G.mode === 'play' && $('#panel') && Math.hypot(x, y) > 30 && (G.night === undefined || G.duel || G.endless || NIGHTS[G.night].tools.includes('beam'))) { drag = { beam: 1 }; G.beam = aim(x, y); }
});
ov.addEventListener('pointermove', e => {
  if (!drag) return; const [x, y] = world(e); if (drag.p) { drag.p.x = x + drag.dx; drag.p.y = y + drag.dy; return; }
  if (drag.pro !== undefined) { let r = Math.atan2(-y, x) / D - drag.pro; r = ((r + 540) % 360) - 180; for (const s of [G.base.ang, G.base.ang - 180, G.base.ang + 180]) { const d = ((s - r) % 360 + 540) % 360 - 180; if (Math.abs(d) < 3) r = s; } G.pro.rot = r; return; }
  if (G.mode === 'board') G.board.a = clamp(Math.round(aim(x, y)), 5, 175); else if (drag.seal) sealAim(x, y); else G.beam = aim(x, y);
});
const up = () => { if (!drag) return; const d = drag; drag = null; if (d.p) { if (G.tear) tearDrop(d.p); } else if (d.seal) { if (G.seal && G.seal.v) seal(G.seal.v); } else if (d.beam && G.mode === 'play') flash(); };
ov.addEventListener('pointerup', up); ov.addEventListener('pointercancel', () => { if (drag?.p) drag.p.back = true; drag = null; });
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Enter' && modalKey) modalKey(); return; }
  if (G.pausing && e.key === 'Escape') { modalKey?.(); return; }
  if (G.hold) { if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON' && modalKey) modalKey(); return; } if (G.mode === 'title') return;
  if ($('#cap').className && /^( |Enter)$/.test(e.key)) { e.preventDefault(); G.skip = true; return; }
  const k = e.key; if (G.mode === 'seal' && G.seal && !G.seal.closed && !G.seal.over && /^(Arrow(Left|Right)| |Enter)$/.test(k)) { e.preventDefault(); const S = G.seal; if (k[0] === 'A') { S.wrong = null; S.v = clamp((S.v || 90) + (k === 'ArrowLeft' ? 5 : -5) * (S.u ? -1 : 1), 5, 175); } else if (S.v) seal(S.v); return; }
  if (/^[0-9]$/.test(k)) key(k); else if (k === 'Backspace') key('del'); else if (k === 'Enter') { e.preventDefault(); fire(); } else if (k === 'ArrowLeft' || k === 'ArrowRight') { const s = (k === 'ArrowLeft' ? 1 : -1) * G.base.dir * (e.shiftKey ? 5 : 1); G.beam = clamp(G.beam + s, 0, 180); } else if (k === ' ') { e.preventDefault(); flash(); } else if (/^[qQㅂ]$/.test(k)) bell(0); else if (/^[wWㅈ]$/.test(k)) bell(1); else if (/^[eEㄷ]$/.test(k)) bell(2); else if (/^[pPㅔ]$/.test(k) && $('#bPro')) togglePro(); else if (/^[rRㄱ]$/.test(k)) startSuper(); else if (k === 'Escape') $('#bHome').click();
});

/* ---------- 움직임 ---------- */
function update(dt) {
  G.t += dt; G.waits = (G.waits || []).filter(f => !f()); const S = G.speed || 1, slow = G.pro.on ? .12 : 1, sp = dt * slow * S * (G.wslow || 1) * (G.coach ? .4 : 1) * (1 - .08 * (G.perks.slow || 0)); coachStep(); G.jolt = Math.max(0, (G.jolt || 0) - dt * 3); if (G.gun) G.gun.back = Math.max(0, G.gun.back - dt * 3);
  if (G.belled > 0 && (G.belled -= dt) <= 0) $('#bells')?.classList.remove('dumb'); if (G.stuck > 0 && (G.stuck -= dt) <= 0) $('#hand')?.classList.remove('dumb');
  G.cool -= dt; G.reload -= dt; G.flash = Math.max(0, G.flash - dt * 1.7); G.shake = Math.max(0, (G.shake || 0) - dt); G.redFlash = Math.max(0, (G.redFlash || 0) - dt * 1.2); if (G.mark && (G.mark.life -= dt) <= 0) G.mark = null; if (G.sweep && (G.sweep.life -= dt) <= 0) G.sweep = null; if (G.ring && (G.ring.life -= dt * 1.4) <= 0) G.ring = null;
  if (G.pro.on && G.mode === 'play' && G.pro.time < 1e8 && (G.pro.time -= dt) <= 0) { G.pro.on = false; proBtn(); }
  if (G.duel && G.left > 0) { G.left -= dt; const s = `남은 시간 ${Math.max(0, Math.ceil(G.left))}초`; if (s !== G.waveName) { G.waveName = s; hud(); } }
  for (const e of G.ents) {
    if (e.lit) { e.litT += dt; const tx = e.x < 0 ? -150 : 150, k = 1 - Math.exp(-dt * 1.1); e.x += (tx - e.x) * k; e.y += (120 - e.y) * k; if (e.litT > 2.6) e.dead = true; continue; }
    if (e.lunge) e.lunge = Math.max(0, e.lunge - dt * 2.5); if (e.kind === 'arm') { e.time -= sp; e.r = 335 - 110 * (1 - Math.max(0, e.time) / e.max); if (e.time <= 0) { e.dead = true; hurt(`다리가 등대를 내려쳤어요. 그 다리는 ${e.a}°에 있었어요.`); } continue; }
    e.r -= e.v * sp; if (e.hop !== undefined && (e.hop -= sp) <= 0) { e.hop = 5; const d = e.a <= 30 ? 10 : e.a >= 150 ? -10 : Math.random() < .5 ? 10 : -10; e.from = e.a; e.a += d; e.jump = 1; } if (e.jump) e.jump = Math.max(0, e.jump - dt * 2.4);
    if (e.kind === 'ship' && e.r < 165) { e.dead = true; const [x, y] = pt(abs(e.a), e.r); burst(x, y, '#d6efe6', 26); fxText(x, y - 40, `${e.a}°`, '#ffb6a3', 30); hurt(`${e.name}${e.name.endsWith('선') ? '이' : '가'} 암초에 걸렸어요. ${e.a}° 방향에 있었어요.`); }
    else if (e.kind === 'gap' && e.r < 165) { e.dead = true; hurt(e.cov ? `안개 벽이 등대에 닿았어요. ${e.G}° − ${e.cov}° = ${e.need}°가 필요했어요.` : `안개 벽이 등대에 닿았어요. 더해서 ${e.need}°가 되어야 했어요.`); }
    else if (e.r < 80) { e.dead = true; burst(0, 0, '#ff9d8a', 26); hurt(e.kind === 'fish' ? `입쩍이가 등대를 물었어요. 입은 ${e.jaw}°였어요.` : `괴물이 등대에 닿았어요. ${e.a}° 방향에서 왔어요.`); }
  }
  const n = G.ents.length; G.ents = G.ents.filter(e => !e.dead); if (n !== G.ents.length) hand();
  if (G.boss) { const b = G.boss; b.hurt = Math.max(0, b.hurt - dt); if (b.to !== undefined) b.a += (b.to - b.a) * (1 - Math.exp(-dt * 2.2)); if (b.open) b.time -= sp; }
  for (const s of G.shells) {
    s.r += 950 * dt; const [x, y] = pt(abs(s.a), s.r), pad = 9 + (G.perks.ball ? 10 : 0);
    let best = null; for (const e of G.ents) if (['blob', 'turtle', 'arm'].includes(e.kind)) { const [u, v] = pt(abs(e.a), e.r); if (e.born <= G.t - .02 && Math.hypot(u - x, v - y) < e.rad + pad) best = e; }
    if (best) { s.dead = !G.perks.pierce || s.thru; s.thru = 1; best.dead = true; if (best.twin) for (const f of [-1, 1]) G.ents.push({ id: ++uid, seed: uid, kind: 'blob', a: clamp(best.a + f * 15, 5, 175), r: best.r + 20, v: SPD.blob * 1.05, rad: 34, small: 1, born: G.t - 1 }); sfx('boom'); G.shake = .2; burst(x, y, best.kind === 'turtle' ? '#ff9d7a' : best.kind === 'arm' ? '#ffb7a5' : '#b794f2', 30, 300); jot(s.a, best.a); gain(best.kind === 'turtle' ? 160 : 100, Math.abs(best.a - s.a), x, y); say(`${s.a}°로 쏘아 맞혔어요. 정확한 각도는 ${best.a}°예요.`, 'good'); }
    else if (G.boss?.open && !G.boss.hurt) { const b = G.boss, [u, v] = pt(abs(b.a), b.r); if (Math.hypot(u - x, v - y) < 34 + pad) { s.dead = true; b.hp--; b.hurt = 1; b.open = 0; sfx('boom'); G.shake = .4; burst(u, v, '#ffd1a5', 46, 380); gain(300, Math.abs(Math.round(b.a) - s.a), u, v); say(`눈을 맞혔어요! ${b.hp ? `${b.hp}번 더 맞히면 물러나요.` : ''}`, 'good'); } }
    if (!s.dead && s.r > 640 && s.thru) s.dead = true; else if (!s.dead && s.r > 640) { s.dead = true; const t = [...G.ents.filter(e => ['blob', 'turtle', 'arm'].includes(e.kind)), ...(G.boss?.open ? [{ a: G.boss.a }] : [])].sort((p, q) => Math.abs(p.a - s.a) - Math.abs(q.a - s.a))[0]; slip(); if (t) { jot(s.a, t.a); G.err.push(Math.abs(t.a - s.a)); say(`${s.a}° 쪽으로 날아갔어요. 과녁은 그보다 ${t.a > s.a ? '더 벌어진' : '덜 벌어진'} 쪽에 있어요.`, 'bad'); } }
  }
  G.shells = G.shells.filter(s => !s.dead);
  for (const f of G.fx) { f.life -= dt; if (f.k === 'dot') { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .97; f.vy *= .97; } else f.y -= dt * 26; } G.fx = G.fx.filter(f => f.life > 0);
  if (G.seal) { const q = G.seal; q.hurt = Math.max(0, (q.hurt || 0) - dt); if (q.closed) q.closed += dt; else if (!q.over) q.time -= dt * S * (G.coach ? .3 : 1); if (q.wrong && (q.wrong.life -= dt) <= 0) q.wrong = null; }
  if (G.tear) for (const p of G.tear.pieces) { const k = 1 - Math.exp(-dt * 9); if (p.set) { p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k; p.rot += (p.trot - p.rot) * k; } else if (p.back) { p.x += (p.hx - p.x) * k; p.y += (p.hy - p.y) * k; if (Math.hypot(p.hx - p.x, p.hy - p.y) < 1) p.back = false; } }
  if (sea.storm > .5 && G.mode === 'play') { G.bolt = (G.bolt ?? 7) - dt; if (G.bolt <= 0) { G.bolt = 9 + Math.random() * 8; G.lit = 1; sfx('thunder'); } } G.lit = Math.max(0, (G.lit || 0) - dt * .8);
  radio();
}

/* ---------- 그리기 ---------- */
const line = (x0, y0, x1, y1, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); };
function arc(a, r, col, w = 3) { const s = abs(0), e = abs(a); if (Math.abs(a - 90) < .5) { const [p, q] = pt(s, 40), [u, v] = pt(e, 40), [m, n] = pt(abs(45), 40 * Math.SQRT2); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(p, q); c.lineTo(m, n); c.lineTo(u, v); c.stroke(); return; } A.wedge(c, 0, 0, r, Math.min(s, e), Math.max(s, e), null, col, w); }
function gap(e) {
  const s = e.s, r = e.r, [lo, hi] = [abs(s), abs(s + e.G)].sort((a, b) => a - b), q = Math.min(260, r - 30);
  const seg = (a, b, col, st) => { const [x, y] = [abs(a), abs(b)].sort((p, q) => p - q); A.wedge(c, 0, 0, q, x, y, col); line(0, 0, ...pt(abs(b), q), st, 3); };
  c.save(); c.beginPath(); c.arc(0, 0, 640, -lo * D, -hi * D, true); c.arc(0, 0, r, -hi * D, -lo * D, false); c.closePath(); c.fillStyle = A.rad(c, 0, 0, 640, 'rgba(70,40,100,.9)', 'rgba(70,40,100,.9)', 'rgba(70,40,100,.1)'); c.fill(); c.clip();
  for (let i = 0; i < Math.max(3, e.G / 11); i++) { const a = lo + (i + .5) * (hi - lo) / Math.max(3, e.G / 11), R = r + 42 + 30 * ((i * 7) % 3) + Math.sin(G.t * 1.5 + i) * 7, [x, y] = pt(a, R); c.fillStyle = '#ffd98a'; for (const f of [-6, 6]) { c.beginPath(); c.ellipse(x + f, y, 3.4, 4.6 * (Math.sin(G.t + i * 2) > .95 ? .1 : 1), 0, 0, TAU); c.fill(); } } c.restore();
  c.strokeStyle = 'rgba(214,190,255,.9)'; c.lineWidth = 4; c.beginPath(); for (let a = lo; a <= hi + .01; a += 1) { const [x, y] = pt(a, r + Math.sin(a * .5 + G.t * 3) * 5); a === lo ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  for (const a of [s, s + e.G]) line(...pt(abs(a), 30), ...pt(abs(a), r), 'rgba(255,243,214,.9)', 3, [10, 9]);
  let at = s; if (e.cov) { seg(at, at + e.cov, 'rgba(92,199,194,.5)', '#8fe6ea'); A.pill(c, ...pt(abs(at + e.cov / 2), q * .72), e.cov + '°', { fg: '#9be8ea', bd: '#5cc7c2', size: 23 }); at += e.cov; }
  e.placed.forEach((j, i) => { const v = e.hand[j]; seg(at, at + v, i % 2 ? 'rgba(255,170,80,.6)' : 'rgba(255,214,120,.62)', '#fff3d0'); A.pill(c, ...pt(abs(at + v / 2), q * .72), v + '°', { size: 21 }); at += v; });
}
const fogPuff = (x, y, r, k) => { c.fillStyle = A.rad(c, x, y, r, `rgba(96,110,128,${k})`, `rgba(74,84,108,${k * .7})`, 'rgba(60,70,94,0)'); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
function drawSeal() {
  const S = G.seal, n = S.n, T = G.t, k = S.closed ? Math.min(1, S.closed * 1.6) : 0, m = [S.P.reduce((a, p) => a + p[0], 0) / n, S.P.reduce((a, p) => a + p[1], 0) / n], U = S.P[S.u], O = S.P[S.o], tense = S.time < 10 && !S.closed;
  const cx = m[0] * k, cy = -335 + (m[1] + 335) * k, sz = 92 - 40 * k;
  if (k) { c.beginPath(); S.P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fillStyle = `rgba(255,214,120,${.5 * k * Math.max(0, 1.5 - S.closed * .6)})`; c.fill(); S.P.forEach((p, i) => line(...p, ...S.P[(i + 1) % n], '#fff0c0', 6)); }
  c.save(); c.globalAlpha = S.closed > 1.2 ? Math.max(0, 1.9 - S.closed) / .7 : 1; A.whale(c, cx + (S.hurt > 0 ? Math.sin(T * 60) * 8 : Math.sin(T * .7) * 46 * (1 - k)), cy + Math.sin(T * 1.1) * 10 * (1 - k), sz * (tense ? 1.08 + .05 * Math.sin(T * 9) : 1), T, tense || S.over); c.restore();
  if (k < 1) { // 위쪽 등불은 안개 속: 자리는 안 보이고 무전으로 각만 안다
    c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 16; i++) fogPuff(-330 + (i % 8) * 94 + Math.sin(T * .3 + i * 2) * 26, -420 + (i >> 3) * 96 + Math.cos(T * .25 + i) * 14, 104, i >> 3 ? .3 : .55);
    (n === 3 ? [[1, 0]] : [[1, -170], [2, 170]]).forEach(([j, x]) => { const y = -462 + Math.sin(T * 1.2 + j) * 5; c.fillStyle = A.rad(c, x, y, 70, 'rgba(255,214,130,.5)', 'rgba(255,190,90,0)'); c.beginPath(); c.arc(x, y, 70, 0, TAU); c.fill(); A.pill(c, x, y, S.ang[j] + '°', { size: 33, fg: '#ffe39c' }); }); c.restore();
  }
  const f = clamp(S.time / S.max, 0, 1); line(-150, -545, 150, -545, 'rgba(6,28,36,.75)', 13); if (f > 0) line(-146, -545, -146 + 292 * f, -545, f < .25 ? '#f0624a' : '#ffcf6b', 7);
  for (let i = 0; i < G.sealHp; i++) { c.fillStyle = i < S.hp ? '#b794f2' : '#27444c'; c.beginPath(); c.arc((i - (G.sealHp - 1) / 2) * 28, -518, 9, 0, TAU); c.fill(); }
  const od = S.u ? 0 : 180, oa = S.ang[S.o], oray = S.u ? oa : 180 - oa, bad = S.wrong && !S.closed; // 아는 등불
  if (!S.closed) {
    line(...O, ...U, 'rgba(255,240,196,.85)', 4); const L = bad ? 430 : 128; const g = c.createLinearGradient(...O, ...pt(oray, L, ...O)); g.addColorStop(0, 'rgba(255,227,156,1)'); g.addColorStop(1, 'rgba(255,227,156,0)'); line(...O, ...pt(oray, L, ...O), g, 5);
    A.wedge(c, ...O, 62, Math.min(od, oray), Math.max(od, oray), 'rgba(255,207,107,.38)', '#ffe39c');
    const ud = S.u ? 180 : 0; if (S.v) { const r = ray(S.v), col = bad ? '#ff8d73' : '#fff6dc'; line(...U, ...pt(r, bad ? 430 : 300, ...U), col, 5); A.wedge(c, ...U, 74, Math.min(ud, r), Math.max(ud, r), bad ? 'rgba(240,98,74,.42)' : 'rgba(255,255,255,.2)', col, 4); }
    else { const r = ray(90 + Math.sin(T * 1.6) * 34); c.globalAlpha = .5; line(...U, ...pt(r, 120, ...U), '#fff6dc', 4, [3, 13]); c.globalAlpha = 1; }
  } else S.P.forEach((p, i) => { const a = S.P[(i + n - 1) % n], b = S.P[(i + 1) % n], dA = Math.atan2(-(a[1] - p[1]), a[0] - p[0]) / D, dB = Math.atan2(-(b[1] - p[1]), b[0] - p[0]) / D, lo = Math.abs(norm(dB - dA) - S.ang[i]) < 1 ? dA : dB; A.wedge(c, ...p, 60, lo, lo + S.ang[i], 'rgba(255,207,107,.4)', '#ffe39c'); });
  S.P.forEach((p, i) => { const base = i === S.u || i === S.o; if (!base && !k) return; c.globalAlpha = base ? 1 : k; A.lighthouse(c, p[0], p[1], .5, T, i === S.u && !S.v && !S.closed ? 0 : 1); const s = base ? 1 : -1, x = clamp(p[0] + (p[0] < m[0] ? -1 : 1) * 62, -500, 500), q = i === S.u && !S.closed; A.pill(c, x, p[1] + (base ? 62 : -44), q ? (S.v ? S.v + '°' : '?') : S.ang[i] + '°', { size: q ? 38 : 31, fg: q ? (bad ? '#ff9d8a' : '#fff') : '#ffe39c' }); c.globalAlpha = 1; });
}
/* 조작판: 아는 각들을 한 점에 모아 본 그림. 한 번 틀리면 지금 벌린 각도 함께 놓아 봄 */
let sumKey = '';
function drawSum() {
  const cv = $('#sum'), S = G.seal; if (!cv || !S || !S.ang) return; const show = S.closed || S.tries, v = show ? (S.closed ? S.ang[S.u] : S.v || 0) : 0, key = [S.k, S.tries, v, S.closed ? 1 : 0].join(); if (sumKey === key && cv.dataset.on) return; sumKey = key; cv.dataset.on = 1;
  const x = cv.getContext('2d'), n = S.n, T = n === 3 ? 180 : 360, X = 284, Y = n === 3 ? 300 : 190, R = n === 3 ? 230 : 172; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 568, 380); x.fillStyle = 'rgba(4,19,25,.75)'; x.beginPath(); x.roundRect(6, 6, 556, 368, 16); x.fill();
  A.wedge(x, X, Y, R, 0, n === 3 ? 180 : 359.9, 'rgba(255,255,255,.05)', 'rgba(255,243,214,.6)', 4); if (n === 3) { x.strokeStyle = 'rgba(255,243,214,.6)'; x.lineWidth = 4; x.beginPath(); x.moveTo(X - R - 24, Y); x.lineTo(X + R + 24, Y); x.stroke(); }
  let at = 0; const put = (a, col, t) => { x.save(); x.beginPath(); x.moveTo(X, Y); x.arc(X, Y, R - 6, -at * D, -(at + a) * D, true); x.closePath(); x.fillStyle = col; x.fill(); x.strokeStyle = '#0a2630'; x.lineWidth = 5; x.stroke(); x.restore(); if (t) { const [p, q] = pt(at + a / 2, R * .64, X, Y); x.font = '700 40px Plex'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#12242a'; x.fillText(t, p, q); } at += a; };
  S.ang.forEach((a, i) => { if (i !== S.u) put(a, COL[i], a + '°'); }); const rest = T - at; if (v) put(v, S.closed ? '#fff3b8' : v > rest ? 'rgba(240,98,74,.85)' : 'rgba(255,255,255,.75)', v + '°'); else { const [p, q] = pt(at + rest / 2, R * .64, X, Y); x.font = '700 54px Hahm'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText('?', p, q); }
}
function stonePath(P) { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); }
function carve(x, y, r, a0, a1, col) { c.lineWidth = 3; c.strokeStyle = 'rgba(10,24,28,.75)'; c.beginPath(); c.arc(x, y, r, -a0 * D, -a1 * D, true); c.stroke(); c.save(); c.translate(1.5, 2); c.strokeStyle = 'rgba(235,250,240,.3)'; c.stroke(); c.restore(); if (col) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = col; c.globalAlpha *= .55; c.lineWidth = 7; c.stroke(); c.restore(); } }
function drawTear() {
  const t = G.tear, full = t.done ? Math.min(1, (G.t - t.done) * 1.5) : 0, P = t.P, mx = P.reduce((a, p) => a + p[0], 0) / t.n, my = P.reduce((a, p) => a + p[1], 0) / t.n;
  // 물에 뜬 돌판: 두께, 돌결, 빛 받는 모서리
  c.fillStyle = 'rgba(2,10,18,.45)'; c.save(); c.translate(6, 26); stonePath(P); c.fill(); c.restore(); c.save(); c.translate(0, 13); stonePath(P); c.fillStyle = '#26373c'; c.fill(); c.restore(); stonePath(P); c.fillStyle = A.rock(c, .62); c.fill(); c.save(); stonePath(P); c.clip();
  c.fillStyle = A.rad(c, mx, my, 250, 'rgba(255,214,130,.16)', 'rgba(6,24,30,.42)'); c.fill(); P.forEach((p, i) => { const q = P[(i + 1) % t.n], up = (q[0] - p[0]) * (my - p[1]) - (q[1] - p[1]) * (mx - p[0]) > 0; line(...p, ...q, Math.max(p[1], q[1]) < my + 20 || (p[1] + q[1]) / 2 < my ? 'rgba(236,250,240,.6)' : 'rgba(8,20,24,.7)', 9); }); carve(mx, my, 46, 0, 359.9); carve(mx, my, 32, 0, 359.9, 'rgba(255,190,90,.7)'); c.restore();
  P.forEach((p, i) => { const q = t.pieces[i], a0 = q.home0 ??= q.rot; if (Math.hypot(q.x - p[0], q.y - p[1]) > 2 || q.set) { A.wedge(c, ...p, 93, a0, a0 + q.a, 'rgba(5,22,28,.93)'); A.wedge(c, ...p, 93, a0, a0 + q.a, null, 'rgba(8,20,24,.8)', 5); } });
  // 모을 자리: 푸른 빛 고리
  const [x, y] = t.target, glow = .55 + .2 * Math.sin(G.t * 3); c.fillStyle = A.rad(c, x, y, 150, `rgba(120,220,220,${.2 * glow})`, 'rgba(120,220,220,0)'); c.beginPath(); c.arc(x, y, 150, 0, TAU); c.fill();
  if (t.n === 3) line(x - 190, y, x + 190, y, full ? '#fff3b8' : `rgba(155,232,234,${glow})`, full ? 7 : 3, full ? [] : [10, 10]); A.wedge(c, x, y, 95, 0, t.n === 3 ? 180 : 359.9, null, `rgba(155,232,234,${glow})`, 3); c.fillStyle = '#d6fbf6'; c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill();
  t.pieces.forEach((p, i) => { p.home0 ??= p.rot; const lift = drag?.p === p ? 12 : p.set ? 0 : 0, a = p.rot, b = p.rot + p.a; c.save(); if (lift) { c.save(); c.translate(6, 16); A.wedge(c, p.x, p.y, 90, a, b, 'rgba(2,10,18,.45)'); c.restore(); c.translate(0, -lift); }
    c.save(); c.translate(0, 8); A.wedge(c, p.x, p.y, 90, a, b, '#1f2f34'); c.restore(); A.wedge(c, p.x, p.y, 90, a, b, A.rock(c, .62)); c.save(); c.globalAlpha = .5; c.globalCompositeOperation = 'overlay'; A.wedge(c, p.x, p.y, 90, a, b, COL[i]); c.globalCompositeOperation = 'source-over'; c.globalAlpha = .34; A.wedge(c, p.x, p.y, 90, a, b, COL[i]); c.restore();
    line(p.x, p.y, ...pt(a, 88, p.x, p.y), COL[i], 5); line(p.x, p.y, ...pt(b, 88, p.x, p.y), COL[i], 5); carve(p.x, p.y, 40, a, b, COL[i]);
    const [u, v] = pt(a + p.a / 2, p.a < 40 ? 70 : 62, p.x, p.y); c.font = '700 23px Plex'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 5; c.lineJoin = 'round'; c.strokeStyle = 'rgba(8,22,28,.85)'; c.strokeText(p.a + '°', u, v); c.fillStyle = '#fff6dc'; c.fillText(p.a + '°', u, v); c.restore(); });
  if (full) { c.globalAlpha = full; A.pill(c, x, y + (t.n === 3 ? 46 : 134), t.n === 3 ? '180°' : '360°', { size: 40 }); c.globalAlpha = 1; }
}
function draw() {
  const B = sea.beams = [], T = G.t, play = G.mode === 'play' || G.mode === 'board';
  sea.bolt = (G.lit || 0) * .7;
  sea.red += ((G.red || 0) + (G.redFlash || 0) * .7 - sea.red) * .06;
  if (G.mode === 'title') B.push({ x: 0, y: 0, a: 158 + Math.sin(T * .22) * 64, hw: 9, i: 1.25, len: 1500 }, { x: 0, y: 0, a: 338 + Math.sin(T * .22) * 64, hw: 5, i: .3, len: 900, glow: 0 });
  if (play) { const b = G.board ? G.board.a : G.beam; B.push({ x: 0, y: 0, a: abs(0), hw: 1.6, i: .75, len: 760, warm: 0, glow: .4 }); const has = G.board || !$('#panel') || G.night === undefined || G.duel || G.endless || NIGHTS[G.night]?.tools.includes('beam'); if (has) B.push({ x: 0, y: 0, a: abs(b), hw: G.board ? 2.4 : hw(), i: G.board ? 1 : G.cool > .56 ? .08 + G.flash : (drag?.beam ? .5 : .3) + G.flash * 1.3, len: 900 }); if (G.sweep) B.push({ x: 0, y: 0, a: abs(G.sweep.s + G.sweep.G / 2), hw: Math.min(80, G.sweep.G / 2), i: G.sweep.life * 1.6, len: 900 }); }
  if (G.seal?.P) { const S = G.seal, O = S.P[S.o], U = S.P[S.u]; if (S.closed) S.P.forEach((p, i) => { const q = S.P[(i + 1) % S.n]; B.push({ x: p[0], y: p[1], a: Math.atan2(-(q[1] - p[1]), q[0] - p[0]) / D, hw: 4, i: 1, len: Math.hypot(q[0] - p[0], q[1] - p[1]) * 1.3, glow: .6 }); }); else { B.push({ x: O[0], y: O[1], a: S.u ? S.ang[S.o] : 180 - S.ang[S.o], hw: 5, i: .9, len: S.wrong ? 700 : 260 }); if (S.v) B.push({ x: U[0], y: U[1], a: ray(S.v), hw: 5, i: 1.1, len: S.wrong ? 700 : 520, warm: S.wrong ? 2 : 1 }); } drawSum(); }
  c.setTransform(cam.d, 0, 0, cam.d, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight); const sh = (G.shake || 0) * 14; c.translate(cam.x + (Math.random() - .5) * sh, cam.y + (Math.random() - .5) * sh); c.scale(cam.s, cam.s);
  if (G.mode === 'title') { const n = Math.min(9, 3 + Math.floor(save.saved / 4)); for (let i = n - 1; i >= 0; i--) { const a = [[330, -34], [186, -104], [436, -92], [300, -165], [40, -176], [130, -226], [505, -20], [400, -178], [-90, -236]][i], far = clamp((a[1] + 330) / 300, 0, 1); A.ship(c, (i * 3 + 1) % 8, a[0] + Math.sin(T * .1 + i) * 12, a[1], { s: .5 + .5 * far, lit: .55 + .35 * far, t: T + i, flip: a[0] > 0 }); } }
  A.island(c, G.mode === 'title' ? 1.25 : .82, T);
  if (G.boss) { for (const e of G.ents) if (e.kind === 'arm') { const [x, y] = pt(abs(e.a), e.r), [u, v] = pt(abs(G.boss.a), G.boss.r); c.strokeStyle = 'rgba(70,18,44,.3)'; c.lineCap = 'round'; for (const [w, o] of [[34, 0], [20, 5]]) { c.lineWidth = w; c.beginPath(); c.moveTo(u, v + 60); c.quadraticCurveTo((u + x) / 2 + Math.sin(T * 1.4 + e.seed) * 26, Math.max(v, y) + 96, x, y + 44 + o); c.stroke(); } } const b = G.boss, [x, y] = pt(abs(b.a), b.r); A.octo(c, x, y, 88, T, b.open, b.hurt); for (let i = 0; i < b.max; i++) { c.fillStyle = i < b.hp ? '#ff8a76' : '#27444c'; c.beginPath(); c.arc(x + (i - (b.max - 1) / 2) * 24, Math.max(-556, y - 158), 8, 0, TAU); c.fill(); } if (b.open) { c.strokeStyle = '#ffcf6b'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 52, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(b.time / 26, 0, 1)); c.stroke(); } }
  for (const e of G.ents) if (e.kind === 'gap') gap(e);
  if (play && !G.tear) {
    line(0, 0, ...pt(abs(0), 560), 'rgba(155,232,234,.95)', 3.5); A.pill(c, ...pt(abs(0), 500).map((v, i) => i ? v + 26 : v), '기준 0°', { size: 19, fg: '#9be8ea', bd: '#5cc7c2' });
    if (G.marks) { line(...pt(abs(90), 60), ...pt(abs(90), 560), 'rgba(255,243,214,.55)', 2.5, [4, 12]); A.pill(c, ...pt(abs(90), 196), '직각 90°', { size: 17, bd: 'rgba(255,243,214,.5)' }); }
    if (G.board) { const a = G.board.a; line(0, 0, ...pt(abs(a), 540), '#ffe39c', 6); line(0, 0, ...pt(abs(0), 540), '#9be8ea', 6); arc(a, 78, '#fff3d6', 5); c.fillStyle = '#ffe39c'; c.beginPath(); c.arc(...pt(abs(a), 540), 15, 0, TAU); c.fill(); if (G.board.show) A.pill(c, ...pt(abs(a / 2), 180), Math.round(a) + '°', { size: 64 }); }
    else if (B.length > 1) { line(...pt(abs(G.beam), 26), ...pt(abs(G.beam), 560), `rgba(255,227,156,${.45 + G.flash * .5})`, 2); if (drag?.beam) arc(G.beam, 66, 'rgba(255,227,156,.8)', 3); }
    if (G.mark) { const m = G.mark, k = Math.min(1, m.life); c.globalAlpha = k; if (m.shot) line(0, 0, ...pt(abs(m.a), 600), 'rgba(255,170,130,.75)', 3, [12, 10]); arc(m.a, 92, m.shot ? '#ffab88' : '#ffe39c', 4); A.pill(c, ...pt(abs(m.a / 2), m.a < 25 ? 170 : 134), m.t, { size: 27 }); c.globalAlpha = 1; }
  }
  const fr = front();
  for (const e of [...G.ents].sort((a, b) => b.r - a.r)) {
    if (e.kind === 'gap') continue; if (e.lit) { A.ship(c, e.k, e.x, e.y, { lit: 1, a: Math.min(1, 2.6 - e.litT), t: T, flip: e.x > 0, s: 1.05 - e.litT * .1 }); continue; }
    const j = e.jump || 0, [x, yy] = pt(abs(j ? e.a + (e.from - e.a) * j : e.a), e.r), y = yy - Math.sin(j * Math.PI) * 34, to = [-x / (e.r || 1), -y / (e.r || 1)], al = Math.min(1, (T - e.born) * 1.4);
    if (e.kind === 'ship') { const near = Math.max(clamp((330 - e.r) / 170, 0, .55), (G.lit || 0) * .9); if (near > 0) { A.ship(c, e.k, x, y, { lit: 0, a: near, t: T, flip: x > 0 }); c.fillStyle = A.rad(c, x, y - 34, 22, `rgba(255,210,120,${near * (Math.sin(T * 5) > 0 ? 1.4 : .3)})`, 'rgba(255,200,90,0)'); c.beginPath(); c.arc(x, y - 34, 22, 0, TAU); c.fill(); } continue; }
    c.globalAlpha = al; if (e.kind === 'blob') { A.blob(c, x, y, e.twin ? 54 : e.small ? 28 : 40, T, e.seed, e.twin ? 'twin' : e.small ? 'twin' : e.hop !== undefined ? 'hop' : 'blob');} if (e.kind === 'turtle') A.turtle(c, x, y, 24, T, e.seed, to); if (e.kind === 'arm') { A.arm(c, x, y, e.a, T, 1 - e.time / e.max, e.seed); c.strokeStyle = e.time < 9 ? '#f0624a' : '#ffcf6b'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 34, -Math.PI / 2, -Math.PI / 2 + TAU * e.time / e.max); c.stroke(); } if (e.kind === 'fish') A.fish(c, x, y, { jaw: e.jaw, rot: e.rot, t: T, s: e.seed, front: e === fr, dim: e !== fr }); c.globalAlpha = 1;
  }
  for (const e of G.ents) if (e.kind === 'gap') A.pill(c, ...pt(abs(e.s + e.G / 2), Math.min(e.r + 34, 470)), e.G + '°', { size: 34, bd: '#fff3d6', bg: 'rgba(40,18,62,.92)' });
  if (G.mode) A.lighthouse(c, 0, 0, G.mode === 'title' ? 1.25 : .82, T);
  if (play && !G.board && $('#keys')) A.cannon(c, G.gun ? G.gun.a : 90, G.gun?.back || 0);
  if (G.cool > .56 && G.mode === 'play') { c.strokeStyle = 'rgba(6,28,36,.8)'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.stroke(); c.strokeStyle = '#ff8d73'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 40, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(G.cool / G.coolMax, 0, 1)); c.stroke(); }
  if (G.seal?.P) drawSeal(); if (G.tear) drawTear();
  for (const s of G.shells) { const [x, y] = pt(abs(s.a), s.r), [u, v] = pt(abs(s.a), Math.max(0, s.r - 70)); const g = c.createLinearGradient(u, v, x, y); g.addColorStop(0, 'rgba(255,160,80,0)'); g.addColorStop(1, 'rgba(255,230,170,.95)'); line(u, v, x, y, g, 11); c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(x, y, G.perks.ball ? 13 : 9, 0, TAU); c.fill(); }
  if (G.pro.on) { A.protractor(c, 0, 0, G.pro.rot, .96); for (const f of [0, 180]) { const [x, y] = pt(G.pro.rot + f, 330); c.fillStyle = '#d9a441'; c.strokeStyle = '#fff3d6'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 15, 0, TAU); c.fill(); c.stroke(); } if (G.pro.time < 1e8) { c.strokeStyle = '#9be8ea'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 345, -(G.pro.rot + 180) * D, -(G.pro.rot + 180) * D + Math.PI * clamp(G.pro.time / 25, 0, 1)); c.stroke(); } }
  if (G.ring) { c.strokeStyle = `rgba(200,255,246,${G.ring.life * .7})`; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, (1 - G.ring.life) * 520, 0, TAU); c.stroke(); }
  if (sea.storm > .5 && G.mode !== 'title') { c.strokeStyle = 'rgba(190,220,232,.2)'; c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i < 90; i++) { const x = ((i * 137.5 + T * 260) % 1300) - 650, y = ((i * 91.7 + T * (900 + i % 5 * 90)) % 860) - 620; c.moveTo(x, y); c.lineTo(x + 9, y + 34); } c.stroke(); }
  for (const f of G.fx) { c.globalAlpha = clamp(f.life / f.max * 1.6, 0, 1); if (f.k === 'dot') { c.fillStyle = f.col; c.beginPath(); c.arc(f.x, f.y, f.r * f.life / f.max, 0, TAU); c.fill(); } else { c.font = `700 ${f.size}px Hahm, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(f.t).width / 2, x = clamp(f.x, w - 545, 545 - w); c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = 'rgba(4,20,27,.85)'; c.strokeText(f.t, x, f.y); c.fillStyle = f.col; c.fillText(f.t, x, f.y); } } c.globalAlpha = 1;
}

let last = 0;
function frame(ms) { if (!G.manual) requestAnimationFrame(frame); const raw = (ms - last) / 1000, dt = clamp(raw, 0, .05); last = ms; if (document.hidden) return; if (G.stop > 0) G.stop -= dt; else if (!G.hold) update(dt); draw(); sea.draw(ms / 1000, raw < .5 ? raw : 0); }
G.step = (sec, d = .05) => { for (let s = 0; s < sec; s += d) if (!G.hold) update(d); }; G.api = { tip, seal, sealAim, fire: v => { typed = String(v); fire(); }, bell, shard, flash: b => { G.cool = 0; G.beam = b; flash(); }, night, endless, duel, board, title, draw: () => { draw(); sea.draw(G.t, 0); }, save, tearDrop, abs, shape, interior, seeded, setRnd: f => rnd = f, spawn };
title(); requestAnimationFrame(frame);
A.ready.then(() => { if (G.mode === 'title') draw(); }); document.fonts?.load('700 20px Plex').then(() => A.resetPro()); document.fonts?.load('700 20px Hahm', '안');
