// 시작 이야기와 끝 이야기
import { h, img, btn } from './ui.js'; import { say, fx, hush, music } from './audio.js'; import { WORDS } from './words.js'; import { S, stars } from './save.js';
const pal = (l, c = 'joy') => l.map((p, i) => `<img src="assets/c/${p}_${c}.webp" alt="" style="--i:${i}">`).join(''), mon = (l, c) => l.map((m, i) => `<img src="assets/m/${m}_${c}.webp" alt="" style="--i:${i}">`).join(''), items = l => l.map((n, i) => `<img src="assets/i/${n}.webp" alt="" style="--i:${i}">`).join('');
const IT = ['flower', 'tree', 'corn', 'book', 'turtle'];
const INTRO = [
  { bg: 'play', v: 'n0', t: '지우개 괴물들이 마을에 왔어요. 글자만 보면 모두 지워 버려요.', a: `<div class="st-m in">${mon(['basic', 'cap', 'fast', 'bal'], 'mad')}</div>` },
  { bg: 'market', v: 'n1', t: '글자가 지워지자 물건도 하나씩 사라졌어요.', a: `<div class="st-i gone">${items(IT)}</div><div class="st-p">${pal(['dog', 'rabbit'], 'sad')}</div>` },
  { bg: 'wood', v: 'n2', t: '글자를 바르게 다시 쓰면 물건이 돌아와요. 잘 듣고 써서 괴물을 막아 주세요.', a: `<div class="st-i back">${items(IT)}</div><div class="st-p">${pal(['dog', 'rabbit', 'tiger'])}</div>` }];
const END = [
  { bg: 'sea', v: 'e0', t: '마지막 대장까지 물리쳤어요. 지우개 괴물들이 모두 도망갔어요.', a: `<div class="st-m out">${mon(['boss5', 'basic', 'tank', 'fast'], 'hurt')}</div>` },
  { bg: 'party', v: 'e1', t: '사라졌던 물건이 모두 돌아왔어요. 여러분이 낱말을 바르게 쓴 덕분이에요.', a: `<div class="st-i back">${items([...IT, 'taxi', 'hen'])}</div><div class="st-p six">${pal(['dog', 'pig', 'hedgehog', 'rabbit', 'tiger', 'penguin'])}</div>` },
  { bg: 'play', award: 1 }];
function run(show, L, end) {
  let i = 0; const go = () => {
    if (i >= L.length) { hush(); return end(); } const s = L[i++], c = h('div', 'story'); c.style.backgroundImage = `url(assets/bg/${s.bg}.webp)`;
    const next = btn(i < L.length ? '다음' : s.award ? '지도로' : '시작하기', () => { fx('tap'); go(); }, 'big');
    if (s.award) { const n = WORDS.filter(w => S.w[w.id]?.ok).length, f = Object.keys(S.forms).length, a = h('div', 'award', `${img('trophy')}<h2>받아쓰기 지킴이</h2><p>바르게 쓴 낱말 <b>${n + f}개</b></p><p>모은 별 <b>${stars()}개</b></p><p class="small">끝없는 밤에서 몇 번째 괴물 떼까지 막는지 도전해 봐요.</p>`); a.append(next); c.append(a); fx('win'); }
    else { const t = h('div', 'st-t', `<p>${s.t}</p>`), b = h('div', 'foot'); if (i < L.length) b.append(btn('건너뛰기', () => { fx('tap'); i = L.length - (L === END ? 1 : 0); go(); }, 'ghost')); b.append(next); t.append(b); c.append(h('div', 'st-a', s.a), t); say(.3, s.v); }
    show('s-story', c);
  }; go();
}
export const intro = (show, end) => run(show, INTRO, end), ending = (show, end) => { music('home'); run(show, END, end); };
