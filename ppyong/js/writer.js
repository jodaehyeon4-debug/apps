// 듣고 쓰는 판: 원고지, 낱자 자판, 판정과 힌트
import { Pad, split, join, sound, KEYS } from './hangul.js'; import { say, hush, fx, koVoice } from './audio.js'; import { $, h, img, wait } from './ui.js'; import { S, save, rec } from './save.js'; 
const CONS = [...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', '', ...'ㄲㄸㅃㅆㅉ'], VOWS = [...'ㅏㅑㅓㅕㅗㅐㅛㅜㅠㅡㅣㅔㅒㅖㅘㅙㅚㅟㅝㅞㅢ'];
let W = null; export const writing = () => W;
const box = $('#writer');
// 소리가 어떻게 옮겨 가는지 보여 주는 움직임. 글자와 표준 발음을 견주어 바뀐 낱자를 찾는다.
export function soundMove(word, pron, { auto = true, speak } = {}) {
  const A = [...word].map(split), B = [...pron].map(split), el = h('div', 'mv'), top = h('div', 'mv-r'), bot = h('div', 'mv-r mv-s'); el.append(h('div', 'mv-l', '쓸 때'), top, h('div', 'mv-l', '읽을 때'), bot);
  A.forEach((a, k) => { const c = h('div', 'mv-c'); c.append(h('b', '', word[k])); const p = h('div', 'mv-j'); a.forEach((j, q) => { const s = h('i', q === 2 ? 'f' : ''); s.textContent = j; if (j) p.append(s); c['j' + q] = s; }); c.append(p); top.append(c); const d = h('div', 'mv-c'); d.append(h('b', '', pron[k])); d.className += word[k] !== pron[k] ? ' ch' : ''; bot.append(d); });
  const run = async () => {
    el.classList.remove('on'); el.querySelectorAll('.fly').forEach(x => x.remove()); await wait(350); if (!el.isConnected) return; speak?.();
    A.forEach((a, k) => { const b = B[k], n = A[k + 1], m = B[k + 1], f = top.children[k].j2; if (a[2] !== b[2] && f.isConnected) { f.classList.add('hot'); if (n && n[0] !== m[0]) { const t = top.children[k + 1].j0, r = el.getBoundingClientRect(), p = f.getBoundingClientRect(), q = t.getBoundingClientRect(), z = r.width / el.offsetWidth || 1, y = h('i', 'fly', a[2].length ? a[2] : ''); y.style.left = (p.left - r.left) / z + 'px'; y.style.top = (p.top - r.top) / z + 'px'; el.append(y); requestAnimationFrame(() => requestAnimationFrame(() => { y.style.transform = `translate(${(q.left - p.left) / z}px,${(q.top - p.top) / z}px) scale(1.15)`; })); } } if (a[0] !== b[0] && a[2] === b[2]) top.children[k].j0.classList.add('hot'); if (a[0] !== b[0]) top.children[k].j0.classList.add('hot'); });
    await wait(700); el.classList.add('on');
  }; el.run = run; if (auto) setTimeout(run, 60); return el;
}
const cells = t => [...t.replace(/ /g, '')];
// o: {word} 또는 {sent:[글,발음,소리 번호]}, title, mode, done(점수), cancel, wrong(쓴 글자, 엉뚱한 것)
export function openWriter(o) {
  const w = o.word, text = w ? w.w : o.sent[0], T = cells(text), pad = new Pad(T.length), st = o.tried || { miss: 0, hint: false }; W = { o, pad, T, st, busy: false, text, guide: w && st.miss > 1 ? 2 : 0 };
  box.innerHTML = ''; box.className = 'on ' + (w ? T.length < 4 ? 'short' : '' : 'long'); document.body.classList.add('writing');
    const L = h('div', 'w-paper'), R = h('div', 'w-keys'), head = h('div', 'w-head'), said = w ? w.s ? w.s.split(w.w) : null : null;
  const listen = W.listen = () => w ? w.custom ? say({ say: w.w }, .5, { say: w.w, rate: .7 }) : say('w' + w.k, .35, 's' + w.k) : say(o.sent[2]);
  const b1 = h('button', 'b snd', `${img('speaker')}<span>다시 듣기</span>`); b1.onclick = listen;
  const b2 = h('button', 'b hint', `${img('glass')}<span>힌트</span>`); b2.onclick = () => { if (W.busy) return; W.st.hint = true; showHint(); };
  const x = h('button', 'b w-x', '닫기'); x.onclick = () => close(true); head.append(b1, ...(w?.h || !w ? [b2] : []), x);
  const pic = h('div', 'w-pic', w ? img(w.i) : img('notes')), line = h('div', 'w-line'); if (said) { line.innerHTML = `${said[0]}<u>${T.map(() => '○').join('')}</u>${said.slice(1).join(w.w)}`; } else line.textContent = w ? (w.custom && !koVoice() ? `${w.no}번 낱말. 선생님이 불러 주는 말을 듣고 써요.` : '잘 듣고 써요.') : '문장을 잘 듣고 모두 써요.';
  const grid = h('div', 'w-grid'); let k = 0; for (const c of text) { if (c === ' ') { grid.append(h('span', 'gap')); continue; } const n = k++, e = h('button', 'sq'); e.onclick = () => { if (W.busy) return; pad.pick(n); fx('tap'); draw(); }; grid.append(e); }
  const msg = h('div', 'w-msg'); L.append(head, h('div', 'w-top', ''), grid, msg); L.children[1].append(pic, line); if (o.title) head.prepend(h('div', 'w-title', o.title));
  const cg = h('div', 'k-c'), vg = h('div', 'k-v'); CONS.forEach(j => { if (!j) { cg.append(h('span')); return; } const b = h('button', 'k' + ('ㄲㄸㅃㅆㅉ'.includes(j) ? ' kk' : ''), j); b.dataset.j = j; cg.append(b); }); VOWS.forEach((j, i) => { const b = h('button', 'k v' + (i > 11 || 'ㅐㅔ'.includes(j) ? ' kk' : ''), j); b.dataset.j = j; vg.append(b); });
  const del = h('button', 'k del', '지우기'), go = h('button', 'k go', '뿅!'); vg.append(del); R.append(cg, vg, go); box.append(L, R);
  box.onmousedown = e => e.preventDefault(); R.onpointerdown = e => { const j = e.target.closest('[data-j]')?.dataset.j; if (j) { e.preventDefault(); press(j); } }; del.onpointerdown = e => { e.preventDefault(); back(); }; go.onclick = check;
  Object.assign(W, { grid, msg, go, pic, L }); draw(); listen(); o.opened?.();
}
function draw() { const { pad, grid, go } = W, q = [...grid.querySelectorAll('.sq')]; q.forEach((e, n) => { const t = pad.c[n].some(Boolean) ? join(...pad.c[n]) : ''; if (e.dataset.t !== t + W.guide || !e.firstChild) { e.dataset.t = t + W.guide; e.innerHTML = `${W.guide ? `<s>${W.guide === 1 ? split(W.T[n])[0] : W.T[n]}</s>` : ''}<b>${t}</b>`; } e.classList.toggle('cur', n === pad.k && !pad.lock[n]); e.classList.toggle('ok', pad.lock[n]); }); go.classList.toggle('ready', pad.full()); }
function press(j) { if (!W || W.busy) return; if (W.pad.put(j)) { fx('key'); if (navigator.vibrate) navigator.vibrate(6); draw(); } else shake(W.grid); }
function back() { if (!W || W.busy) return; W.pad.back(); fx('tap'); draw(); }
const shake = e => { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); };
function note(html, c = '') { W.msg.className = 'w-msg on ' + c; W.msg.innerHTML = html; }
async function showHint() { const { o } = W, w = o.word; if (!w) { W.guide = Math.min(2, (W.guide || 0) + 1); note(W.guide === 1 ? '흐린 첫소리를 보고 써 봐요.' : '흐린 글자를 보고 써 봐요.'); draw(); return W.listen(); } if (!w.h) { W.guide = 2; draw(); return; } note(`${img('glass')} <b>${w.h[0]}</b>`, 'h'); await say('h' + w.k); }
async function check() {
  if (!W || W.busy) return; const me = W, { pad, T, o } = W, w = o.word; if (!pad.full()) { shake(W.grid); note('빈칸을 모두 채워요.'); return; }
  const got = pad.text(), want = T.join(''), r = w && !w.custom ? rec(w.id) : { ok: 0, first: 0, miss: 0 };
  if (got === want) {
    W.busy = true; const g = W.st.miss === 0 && !W.st.hint ? 3 : W.st.miss < 2 ? 2 : 1; r.ok++; if (g === 3) r.first++; save(); hush(); fx(g === 3 ? 'good' : 'ok'); me.grid.classList.add('win'); [...me.grid.querySelectorAll('.sq')].forEach((e, i) => e.style.animationDelay = i * 50 + 'ms'); note(g === 3 ? '<b>한 번에 맞혔어요!</b>' : '<b>맞았어요!</b>', 'g'); await wait(o.mode === 'drill' ? 900 : 620); if (W !== me) return; if (o.letters) o.letters([...me.grid.querySelectorAll('.sq')].map((e, i) => { const r = e.getBoundingClientRect(); return { t: T[i], x: r.left + r.width / 2, y: r.top + r.height / 2, s: r.width }; })); close(false); o.done?.(g); return;
  }
  W.busy = true; W.st.miss++; r.miss++; save(); fx('bad'); const same = [...got].map((c, i) => c === T[i]), sq = [...W.grid.querySelectorAll('.sq')]; sq.forEach((e, i) => { if (!same[i]) { e.classList.add('no'); shake(e); } });
  const x = w?.x?.[got], full = w ? got : null, snd = w ? sound(got) : '', like = w && snd === w.p; let html;
  if (x) { if (x[0]) S.prank[got] = 1; save(); html = `${x[0] ? img(x[0]) : ''}<span><b>'${got}'</b>${x[0] ? josa(got) + ' 나왔어요! ' : ' 말고 다른 낱말이에요. '}${x[1]}</span>`; o.wrong?.(got, x[0]); } else if (like) { html = `${img('dizzy')}<span>소리는 <b>[${snd}]</b>${ro(snd)} 같지만 글자가 달라요.${o.wrong ? ' 낙서가 되어 버렸어요!' : ''}</span>`; o.wrong?.(got, 'doodle'); } else html = w ? `${img('dizzy')}<span>'${full}'${split(full.at(-1))[2] ? '이라고' : '라고'} 썼어요. 소리를 다시 잘 들어 봐요.</span>` : `${img('dizzy')}<span>빨간 칸을 고쳐요.</span>`;
  note(html, 'x' + (x && x[0] ? ' big' : '')); await wait(x ? 3400 : like ? 2300 : 1900); if (W !== me) return;
  sq.forEach(e => e.classList.remove('no')); same.forEach((s, i) => { pad.lock[i] = s; if (!s) pad.c[i] = ['', '', '']; }); pad.k = Math.max(0, same.indexOf(false));
  if (W.st.miss >= 2) { if (w && !w.custom) { W.guide = 2; const m = soundMove(w.w, w.p, { speak: () => say('h' + w.k) }); W.msg.className = 'w-msg on m'; W.msg.innerHTML = ''; W.msg.append(m); } else { W.guide = 2; W.listen(); } W.busy = false; draw(); return; }
  W.busy = false; draw(); if (w?.h) showHint(); else W.listen();
}
const ro = t => { const f = split(t.at(-1))[2]; return f && f !== 'ㄹ' ? '으로' : '로'; }, josa = t => split(t.at(-1))[2] ? '이' : '가';
export function close(cancel) { if (!W) return; const o = W.o; W = null; hush(); box.className = ''; document.body.classList.remove('writing'); setTimeout(() => { if (!W) box.innerHTML = ''; }, 260); if (cancel) o.cancel?.(); }
addEventListener('keydown', e => { if (!W || e.ctrlKey || e.metaKey || e.altKey || $('.modal')) return; if (e.code === 'Space') { e.preventDefault(); if (!e.repeat && !W.busy) W.listen(); return; } if (e.code === 'Backspace') { e.preventDefault(); back(); } else if (e.code === 'Enter') { e.preventDefault(); if (!e.repeat) check(); } else if (e.code === 'Escape') close(true); else { const k = KEYS[e.code]; if (k) { e.preventDefault(); if (!e.repeat) press(e.shiftKey && k[1] ? k[1] : k[0]); } } });
// 싸움 없이 낱말만 이어서 쓰기
export function drill(list, end) { let i = 0, first = 0; const next = () => { if (i >= list.length) return end?.(first, list.length); openWriter({ word: list[i], mode: 'drill', title: `${i + 1} / ${list.length}`, done: g => { if (g === 3) first++; i++; next(); }, cancel: () => end?.(first, i) }); }; next(); }
