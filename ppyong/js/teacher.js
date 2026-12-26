// 선생님 화면: 교실에서 불러 주기, 인쇄, 우리 반 낱말 주소
import { LANDS } from './words.js'; import { $, h, img, btn } from './ui.js'; import { say, hush, koVoice, fx } from './audio.js'; import { soundMove } from './writer.js'; import { isHan } from './hangul.js';
const ES = ['shoot', 'wall', 'bite', 'freeze', 'lob', 'spread', 'push', 'dash', 'heal', 'pierce'], IS = ['robot', 'brick', 'croc', 'ice', 'peach', 'kite', 'slide', 'taxi', 'angel', 'feather'];
const enc = l => btoa(String.fromCharCode(...new TextEncoder().encode(l.join(',')))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), clean = t => [...new Set(t.split(/[\s,]+/).filter(w => w && w.length <= 6 && [...w].every(isHan)))].slice(0, 10);
export function ownWords() { const m = location.hash.match(/^#w=([\w-]+)/); if (!m) return null; try { const l = clean(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); return l.length ? l.map((w, i) => ({ id: 'u' + i, no: i + 1, w, p: null, i: 'memo', e: ES[i], custom: 1 })) : null; } catch { return null; } }
let tab = 0, land = 0, kind = 's', list = '';
export function teacher(show, home) {
  hush(); const w = h('div', 'tch'), t = h('div', 'tabs'), re = () => teacher(show, home); ['교실에서 불러 주기', '급수표와 공책 인쇄', '우리 반 낱말로 놀기'].forEach((n, i) => t.append(btn(n, () => { tab = i; re(); }, i === tab ? 'on' : '')));
  const lands = f => { const s = h('div', 'seg wrap'); LANDS.forEach((l, i) => s.append(btn(`${i + 1}. ${l.rule}`, () => { land = i; re(); }, i === land ? 'on' : ''))); return s; }, kinds = () => { const s = h('div', 'seg'); [['s', '문장 10개'], ['w', '낱말 10개']].forEach(([k, n]) => s.append(btn(n, () => { kind = k; re(); }, k === kind ? 'on' : ''))); return s; };
  if (tab < 2) { const pre = h('ol', 'pre'); LANDS[land].w.forEach(o => pre.append(h('li', '', kind === 's' ? o.s.replace(o.w, `<b>${o.w}</b>`) + '.' : `<b>${o.w}</b> <i>[${o.p}]</i>`))); w.append(h('p', 'small', tab ? '받아쓰기 급수표와 네모 칸 공책을 A4로 인쇄해요.' : '큰 화면에 띄우고 아이들은 공책에 써요. 목소리가 두 번씩 읽어 주고, 정답은 눌러야 보여요.'), lands(), kinds(), pre); const f = h('div', 'foot'); if (!tab) f.append(btn('불러 주기 시작', () => call(show, re), 'big')); else f.append(btn(`${img('printer')}급수표 인쇄`, () => print(0)), btn(`${img('printer')}빈 공책 인쇄`, () => print(1), 'big')); w.append(f); }
  else {
    const ta = h('textarea'), out = h('div', 'own'); ta.value = list; ta.placeholder = '예) 닭장 볶음밥 꽃밭 맏형 곶감'; ta.rows = 3; w.append(h('p', 'small', '낱말을 열 개까지 띄어서 적으면 그 낱말로 하는 놀이판 주소가 만들어져요. 여섯 글자가 넘는 낱말은 빠져요. 소리는 학생 기기에 들어 있는 한국어 목소리로 읽어 줘요.'), ta, out);
    const mk = () => { list = ta.value; const l = clean(list); out.innerHTML = ''; if (!l.length) return; const u = location.href.split('#')[0] + '#w=' + enc(l), q = window.qrcode(0, 'M'); q.addData(u); q.make(); out.append(h('div', 'qr', q.createSvgTag({ scalable: true, margin: 2 })), h('div', '', `<p>낱말 ${l.length}개: <b>${l.join(', ')}</b></p><p class="u">${u}</p>`)); const d = out.lastChild, c = btn('주소 복사', async () => { try { await navigator.clipboard.writeText(u); c.textContent = '복사했어요'; } catch { c.textContent = '위 주소를 길게 눌러 복사해요'; } }, 'big'); d.append(c, btn('해 보기', () => { location.hash = 'w=' + enc(l); })); if (!koVoice()) d.append(h('p', 'warn', '이 기기에는 한국어 목소리가 없어서 소리가 나지 않아요. 선생님이 직접 불러 주세요.')); }; ta.oninput = mk; mk();
  }
  const b = h('header', 'bar'); b.append(btn('돌아가기', home, 'ghost'), h('h1', '', '선생님'), h('div')); show('s-tch', b, t, w);
}
function call(show, back) {
  let i = 0, auto = 0; const L = LANDS[land].w, go = () => {
    const o = L[i], k = (kind === 's' ? 's' : 'w') + o.id, c = h('div', 'call'), ans = h('div', 'ans'); c.append(h('div', 'num', `${i + 1}<small>번</small>`), ans); const read = () => say(k, 1.6, k); read();
    const f = h('div', 'foot'); f.append(btn('이전', () => { if (i) { i--; go(); } }, i ? '' : 'dim'), btn(`${img('speaker')}다시 듣기`, () => say(k)), btn('정답 보기', () => { ans.innerHTML = ''; ans.append(h('p', 'as', kind === 's' ? o.s.replace(o.w, `<b>${o.w}</b>`) + '.' : `<b>${o.w}</b>`), soundMove(o.w, o.p)); fx('ok'); }, 'big'), btn(i < L.length - 1 ? '다음' : '끝내기', () => { if (i < L.length - 1) { i++; go(); } else { hush(); back(); } }));
    const b = h('header', 'bar'); b.append(btn('그만하기', () => { hush(); back(); }, 'ghost'), h('h1', '', `받아쓰기 ${land + 1}급`), h('span', 'count', `${i + 1} / ${L.length}`)); show('s-tch', b, c, f);
  }; go();
}
function print(blank) {
  const p = $('#print'), l = LANDS[land]; if (blank) p.innerHTML = `<h1>받아쓰기</h1><p class="nm">(　　)학년 (　　)반 이름 (　　　　　　　)</p>` + Array.from({ length: 10 }, (_, i) => `<div class="ln"><b>${i + 1}</b>${'<i></i>'.repeat(14)}</div>`).join('');
  else p.innerHTML = `<h1>받아쓰기 ${land + 1}급</h1><p class="nm">${l.rule}. ${l.say}</p><table>${l.w.map((o, i) => `<tr><td>${i + 1}</td><td>${kind === 's' ? o.s.replace(o.w, `<b>${o.w}</b>`) + '.' : `<b>${o.w}</b>`}</td><td>[${o.p}]</td><td>${o.h[0]}</td></tr>`).join('')}</table>`; window.print();
}
