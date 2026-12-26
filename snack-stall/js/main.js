import { ING, IK, DISH, DK, WANT, rate, dayOf, GOODS, CRIT, WISH, newGame, slotsOf, priceOf, capOf, used, canMake, canAny, Day, offers, feeOf, TITLES, titlesOf } from './core.js';
import { PEOPLE, KIND, ROUTE, MAKER, HEAD, J } from './people.js';
import { wake, mute, music, fx, babble } from './audio.js';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], stage = $('#stage'), won = n => n.toLocaleString('ko-KR') + '원';
const img = (n, c = '', alt = '') => `<img class="${c}" src="assets/${n}.webp" alt="${alt}" draggable="false">`, ch = (v, s = 0, c = '') => img(`ch/${v}_${s}`, c, PEOPLE[v].n);
const LS = 'oneul-mwo-palkka'; const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } }, store = o => { try { localStorage.setItem(LS, JSON.stringify({ ...load(), ...o })); } catch { } };
let S = null, day = null, raf = 0, opt = { relax: 0, mute: 0, ...load().opt }; mute(opt.mute);
const save = () => store({ S }), saveOpt = () => store({ opt });
function fit() { const w = innerWidth, h = innerHeight, k = Math.min(w / 1280, h / 720); stage.style.transform = `translate(${(w - 1280 * k) / 2}px,${(h - 720 * k) / 2}px) scale(${k})`; document.body.classList.toggle('tall', h > w * 1.05); }
addEventListener('resize', fit); fit();
const live = $('#live'), say = t => { live.textContent = t; };
const act = {}; // data-a 이름 → 함수
let held = null;
document.addEventListener('pointerdown', e => { wake(); const b = e.target.closest('[data-hold]'); if (b) { e.preventDefault(); held?.up(); held = null; hold[b.dataset.hold]?.(b); if (held) held.id = e.pointerId; } });
for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, e => { if (held && e.pointerId != null && held.id != null && e.pointerId != held.id) return; held?.up(); held = null; });
const hold = {};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled || b.getAttribute('aria-disabled') == 'true') return; const [n, ...a] = b.dataset.a.split(':'); act[n]?.(...a, b); });
document.addEventListener('contextmenu', e => { if (e.target.closest('#stage')) e.preventDefault(); });
function screen(cls, html) { cancelAnimationFrame(raf); clearTimeout(tutT); $$('.pop,.toast,.fly', stage).forEach(e => e.remove()); const s = $('#scr'); s.inert = false; s.className = cls; s.innerHTML = html; }
function pop(html, cls = '') { const d = document.createElement('div'); d.className = 'pop ' + cls; d.innerHTML = `<div class="card" role="dialog" aria-modal="true">${html}</div>`; stage.append(d); $('#scr').inert = true; $('.main', d)?.focus({ preventScroll: true }); return d; }
const unpop = () => { $$('.pop', stage).at(-1)?.remove(); $('#scr').inert = !!$('.pop', stage); }; act.x = () => { fx('back'); unpop(); };
function toast(t, cls = '') { $$('.toast', stage).forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast ' + cls; d.innerHTML = t; stage.append(d); say(d.textContent); setTimeout(() => d.remove(), 2600); }
const top = () => `<div class="corner"><button data-a="menu" aria-label="메뉴">메뉴</button></div>`;
act.menu = () => { fx('tap'); if (day) day.paused = 1; pop(`<h2>잠깐 쉬기</h2><div class="col"><button class="main" data-a="resume">이어서 하기</button><button data-a="sound">소리 ${opt.mute ? '켜기' : '끄기'}</button><button data-a="relax">느긋하게 하기 ${opt.relax ? '끄기' : '켜기'}</button><button data-a="home">첫 화면으로</button></div><p class="small">자판으로는 1~5로 만들고, 스페이스로 꾹 누르고, Q W E R로 손님에게 건네고, F로 고구마를 꺼내요.<br>느긋하게 하기를 켜면 손님이 두 배 넘게 오래 기다려요. 손님이 기다리는 시간은 다음 날부터 바뀌어요.</p>`); };
act.resume = () => { unpop(); if (day) { day.paused = 0; day.last = 0; } }; act.sound = b => { opt.mute = opt.mute ? 0 : 1; mute(opt.mute); saveOpt(); b.textContent = '소리 ' + (opt.mute ? '켜기' : '끄기'); }; act.relax = b => { opt.relax = opt.relax ? 0 : 1; if (S) { S.relax = opt.relax; if (!day) save(); } saveOpt(); b.textContent = '느긋하게 하기 ' + (opt.relax ? '끄기' : '켜기'); };
act.home = () => { day = null; title(); };

// ── 첫 화면
function title() {
  day = null; S = load().S || null; const best = load().best || 0; music('lobby');
  screen('title', `${img('bg_day', 'bg')}<h1 class="sr">오늘은 뭘 팔까?</h1>${img('x_title', 'logo')}<p class="sub">닷새 동안 건너편 가게를 이겨라!</p>
  <div class="cast">${ch(0, 1)}${ch(7, 0)}${ch(13, 1)}${ch(23, 3)}</div><div class="foods">${DK.map(k => img('d_' + k)).join('')}</div>${img('counter', 'counter')}
  <div class="btns">${S ? `<button class="main big" data-a="cont">이어서 하기 <small>${dayOf(S.day, S.seed).t}</small></button><button class="big" data-a="fresh">처음부터</button>` : `<button class="main big" data-a="go">장사 시작</button>`}</div>
  <div class="corner"><button data-a="teacher">선생님 안내</button><button data-a="menu0">설정</button></div><div class="best"><button data-a="titles">칭호 ${(load().titles || []).length} / ${TITLES.length}</button>${best ? `<span>끝없는 장날 최고 ${best}일</span>` : ''}</div>`);
}
act.menu0 = () => { fx('tap'); pop(`<h2>설정</h2><div class="col"><button data-a="sound">소리 ${opt.mute ? '켜기' : '끄기'}</button><button data-a="relax">느긋하게 하기 ${opt.relax ? '끄기' : '켜기'}</button><button class="main" data-a="x">닫기</button></div><p class="small">느긋하게 하기를 켜면 손님이 두 배 넘게 오래 기다려요.</p>`); };
act.titles = () => { fx('page'); const h = load().titles || []; pop(`<h2>칭호 모으기</h2><p>닷새를 끝까지 하면 해낸 일에 따라 칭호를 받아.</p><ul class="tl">${TITLES.map(([k, n, d]) => `<li class="${h.includes(k) ? 'on' : ''}"><i></i><span><b>${n}</b><small>${d}</small></span></li>`).join('')}</ul><div class="row"><button class="main" data-a="x">닫기</button></div>`, 'wide'); };
act.go = () => { fx('buy'); S = newGame(Math.random() * 1e6 | 0); S.relax = opt.relax; save(); pop(`<div class="talk">${ch(14, 1)}<div><h2>장터에 온 걸 환영해!</h2><p>나는 옆 가게 다온이야. 닷새 동안 간식 가게를 해 보자. 재료 값을 빼고 건너편 감투네보다 많이 남기면 이기는 거야.</p><p>돈도, 수레 칸도, 시간도 모자라. <b>다 가질 수는 없으니까 잘 골라야 해.</b></p></div></div><div class="row"><button class="main big" data-a="market">장 보러 가기</button></div>`); };
act.fresh = () => { fx('tap'); pop(`<h2>처음부터 다시 할까?</h2><p>지금까지 한 장사 기록은 지워져.</p><div class="row"><button data-a="x">그만두기</button><button class="main" data-a="go2">처음부터</button></div>`); }; act.go2 = () => { unpop(); act.go(); };
act.cont = () => { fx('buy'); route(); };
const route = () => ({ market, night, shop: nightShop, wish, finale, report })[S.phase]();

// ── 아침 장보기
let cartN = {};
act.market = () => market();
function market() {
  unpop(); music('lobby'); S.phase = 'market'; if (!S.back) S.back = JSON.stringify(S); if (!canAny(S) || S.cash < 1000 && used(S.stock) < 4) { S.debt = (S.debt || 0) + 2000 - S.cash; S.cash = 2000; S.help = 1; } save(); cartN = {}; const D = dayOf(S.day, S.seed); day = null;
  const tent = S.own.canvas || S.own.pretty || S.own.vinyl;
  screen('market', `${img('table', 'bg')}<div class="news"><div class="nh"><b>${D.t}</b><span class="wx ${D.wx}">${D.wn}</span></div>${D.clue.map(([v, t]) => `<div class="clue"><span class="face" style="--h:${HEAD[v]}">${ch(v)}</span><p>${t}</p></div>`).join('')}${D.sp ? `<div class="sps">${D.sp[0] ? `<span class="rush">급한 손님 ${D.sp[0]}명</span>` : ''}${D.sp[1] ? `<span class="pair">두 개 사는 손님 ${D.sp[1]}명</span>` : ''}</div>` : ''}<div class="goal">재료 값을 빼고 <b>${won(D.rival)}</b> 넘게 남겨야 감투네를 이겨. 저녁에 낼 자리세는 <b>${won(feeOf(S.day))}</b>이야.${D.endless ? `<br><em>지금까지 ${S.lost}번 졌어. 세 번 지면 끝이야.</em>` : ''}${D.wx == 'rain' ? `<br><em>${tent ? '천막이 있어서 비를 막을 수 있어.' : '천막이 없어서 손님이 덜 올 거야.'}</em>` : ''}</div></div>
  <div class="goods">${IK.map(k => { const on = D.ing.includes(k); return `<div class="ing ${on ? '' : 'off'}" data-k="${k}"><button class="pic" data-a="origin:${k}" ${on ? '' : 'disabled'} aria-label="${ING[k].n}, 어디서 왔을까">${img('i_' + k)}<i>${S.jobs.includes(k) ? '만난 곳' : '어디서 왔을까?'}</i></button><b>${ING[k].n}</b><span class="pr ${D.price?.[k] > ING[k].p ? 'up' : D.price?.[k] < ING[k].p ? 'dn' : ''}">${on ? won(priceOf(S, k)) : '내일부터'}</span><div class="cnt"><button data-a="less:${k}" aria-label="${ING[k].n} 빼기" ${on ? '' : 'disabled'}>−</button><output>0</output><button data-a="more:${k}" aria-label="${ING[k].n} 담기" ${on ? '' : 'disabled'}>+</button></div><small class="st"></small></div>`; }).join('')}</div>
  <div class="cartbox"><div class="ch"><b>내 수레</b><span class="sl"></span></div><div class="slots"></div></div>
  <div class="menuinfo"><b>이 재료로 만들 수 있는 간식</b><div class="ds">${D.dish.map(k => `<div class="d" data-d="${k}">${img('d_' + k)}<span>${DISH[k].n}</span><small>${DISH[k].use.map(i => ING[i].n).join('+')}</small><small class="pt2">${taste(k)}${won(DISH[k].p)}</small><b class="n">0</b></div>`).join('')}</div><p class="share"></p></div>
  <div class="purse">${img('i_coin')}<div><small>남은 돈</small><b class="cash"></b></div></div><button class="main big open" data-a="open">장사하러 가기</button>${top()}`); mk();
  if (S.help) { delete S.help; save(); toast(`재료 살 돈이 모자라서 다온이가 ${won(S.debt)}을 빌려줬어. 저녁에 갚자.`, 'long'); }
  if (S.day == 3 && !S.t4) { S.t4 = 1; save(); pop(`<h2>감투네가 꾀를 냈어!</h2><div class="talk">${ch(23, 1)}<div><p>오늘부터 장사하다가 감투네가 <b>반값 행사</b>를 벌여. 그동안 우리 손님은 빨리 가 버려.</p><p>쟁반에 있는 간식 하나를 <b>시식</b>으로 내놓으면 행사가 바로 끝나. 맛을 본 손님 셋은 300원씩 더 내.</p><p>간식이 모자란 날에는 그냥 버텨도 돼.</p></div></div><div class="row"><button class="main big" data-a="x">알겠어</button></div>`); }
  if (D.road && !S.road) road(); else if (S.day == 1 && !S.t2) { S.t2 = 1; save(); pop(`<h2>새 재료가 들어왔어!</h2><div class="row pics">${['berrymilk', 'latte', 'goguma'].map(k => `<figure>${img('d_' + k)}<figcaption>${DISH[k].n}</figcaption></figure>`).join('')}</div><p>군고구마는 화로에 올려 두면 저절로 익어. 너무 오래 두면 타!</p><p>남은 딸기와 우유는 저녁에 상해서 버려야 해. 쌀, 김, 고구마는 내일도 쓸 수 있어.</p><p>오늘은 <b>급한 손님</b>도 와. 금방 가 버리지만 300원을 더 내.</p><div class="row"><button class="main big" data-a="x">알겠어</button></div>`); }
}
const ICO = { fill: 'k_fill', sweet: 'k_sweet', warm: 'k_warm', cool: 'k_cool', cheap: 'i_coin1', potato: 'i_potato' }, taste = k => DISH[k].taste.map(t => img(ICO[t], '', WANT[t].n.replace(' 것', ''))).join('');
const cost = () => IK.reduce((a, k) => a + (cartN[k] || 0) * priceOf(S, k), 0), have = () => Object.fromEntries(IK.map(k => [k, (S.stock[k] || 0) + (cartN[k] || 0)]));
function mk() {
  const h = have(), sl = slotsOf(S), u = used(h), left = S.cash - cost();
  $$('.ing').forEach(e => { const k = e.dataset.k, n = cartN[k] || 0; $('output', e).textContent = n; $('.st', e).textContent = [S.stock[k] ? `어제 남은 것 ${S.stock[k]}` : '', capOf(S, k) < 12 ? `${capOf(S, k)}개뿐` : ''].filter(Boolean).join(', '); });
  $('.sl').textContent = `${u} / ${sl}칸`; $('.sl').classList.toggle('full', u >= sl); $('.slots').innerHTML = (() => { let o = ''; for (const k of IK) for (let i = 0; i < (h[k] || 0); i++) o += `<span>${img('i_' + k)}</span>`; for (let i = u; i < sl; i++) o += '<span></span>'; return o; })(); $('.slots').classList.toggle('many', sl > 22);
  $$('.ds .d').forEach(e => { const n = canMake(h, e.dataset.d); $('.n', e).textContent = n; e.classList.toggle('zero', !n); }); $('.cash').textContent = won(left);
  const D = dayOf(S.day, S.seed), sh = D.ing.map(k => { const ds = D.dish.filter(d => DISH[d].use.includes(k)), sum = ds.reduce((a, d) => a + canMake(h, d), 0); return ds.length > 1 && sum > h[k] ? [k, ds, sum - h[k]] : 0; }).filter(Boolean).sort((a, b) => b[2] - a[2])[0];
  $('.share').textContent = sh ? `${ING[sh[0]].n} ${h[sh[0]]}개를 ${sh[1].map(d => DISH[d].n).join(', ')}에 나눠 써야 해. 한쪽을 많이 만들면 다른 쪽은 줄어들어.` : '사진을 누르면 재료가 어디서 왔는지 볼 수 있어. 처음 보면 재료 하나를 받아!';
}
act.more = k => { const u = used(have()); if (u >= slotsOf(S)) { fx('no'); return toast('수레가 꽉 찼어. 다른 재료를 빼야 담을 수 있어.'); } if (cost() + priceOf(S, k) > S.cash) { fx('no'); return toast('돈이 모자라. 무엇을 포기할까?'); } if ((cartN[k] || 0) >= capOf(S, k)) { fx('no'); return toast(`오늘 장터에 ${J(ING[k].n, '은', '는')} 이것뿐이야.`); } cartN[k] = (cartN[k] || 0) + 1; fx('buy'); mk(); };
act.less = k => { if (!cartN[k]) return; cartN[k]--; fx('back'); mk(); };
act.origin = k => {
  fx('page'); const first = !S.jobs.includes(k), room = used(have()) < slotsOf(S); if (first) { S.jobs.push(k); if (room) S.stock[k] = (S.stock[k] || 0) + 1; else S.jobs.pop(); save(); mk(); if (room) $(`.ing[data-k=${k}] i`).textContent = '만난 곳'; }
  pop(`<h2>${J(ING[k].n, '은', '는')} 어디서 왔을까?</h2><div class="routep">${ROUTE[k].map(([p, t, g]) => `<figure>${img(p)}<figcaption>${t}</figcaption><span class="kind ${g}">${KIND[g]}</span></figure>`).join('<i class="ar"></i>')}</div><p>모두 <b>생산</b>이야. 농사짓기도, 물건 만들기도, 날라 주기도 다 생산에 들어가.</p>${first && room ? `<p class="gift">${img('i_' + k)} 인사했더니 ${J(ING[k].n, '을', '를')} 하나 더 줬어!</p>` : first ? '<p class="gift">수레가 꽉 차서 하나 더 받지 못했어. 한 칸을 비우고 다시 와.</p>' : ''}<div class="row"><button class="main big" data-a="x">장보기로</button></div>`, 'wide');
};
function road() {
  pop(`<h2>딸기가 왜 안 왔을까?</h2><p>오늘은 딸기가 세 개뿐이고 값도 두 배야. 어디에서 막혔는지 찾아봐.</p><div class="routep pick">${[['p_berry', '딸기밭'], ['p_road', '산길'], ['p_market', '장터']].map(([p, t], i) => `<button data-a="road:${i}">${img(p)}<b>${t}</b></button>`).join('<i class="ar"></i>')}</div><p class="ans" aria-live="polite">&nbsp;</p><div class="row"></div>`, 'wide');
}
act.road = (i, b) => {
  const a = $('.pop .ans'); $$('.pop .pick button').forEach(e => e.classList.remove('bad')); if (i != 1) { fx('no'); b.classList.add('bad'); a.textContent = i == 0 ? '밭에는 딸기가 잘 익어 있어. 여기는 아니야.' : '상인은 가게를 열고 딸기를 기다리고 있어. 여기는 아니야.'; return; }
  fx('done'); b.classList.add('ok'); $$('.pop .pick button').forEach(e => e.disabled = true); S.road = 1; save(); a.innerHTML = '찾았다! 흙이 무너져서 트럭이 못 지나가. 딸기가 아무리 잘 익어도 <b>날라 주는 사람</b>이 없으면 우리는 살 수 없어.'; $('.pop .row').innerHTML = '<button class="main big" data-a="x">딸기 없이 뭘 팔지 정하기</button>';
};
act.open = () => {
  const h = have(), D = dayOf(S.day, S.seed), n = D.pool.flat().length, tot = Math.max(...D.dish.map(d => canMake(h, d))); if (!tot) { fx('no'); return toast('이 재료로는 만들 수 있는 간식이 없어. 짝이 맞게 사야 해.'); }
  const lone = IK.filter(k => cartN[k] && !D.dish.some(d => DISH[d].use.includes(k) && canMake(h, d))); if (lone.length) { fx('no'); return pop(`<h2>짝이 없는 재료가 있어</h2><p>${J(ING[lone[0]].n, '은', '는')} 혼자서는 간식이 안 돼. 이대로 갈까?</p><div class="row"><button class="main" data-a="x">더 고르기</button><button data-a="open2">이대로 가기</button></div>`); }
  if (S.cash - cost() >= 500 && used(h) < Math.min(slotsOf(S) - 1, n)) return pop(`<h2>벌써 다 골랐어?</h2><p>돈이 ${won(S.cash - cost())} 남았고 수레도 ${slotsOf(S) - used(h)}칸이 비었어. 오늘 손님은 ${n}명쯤 올 거야.</p><div class="row"><button class="main" data-a="x">더 고르기</button><button data-a="open2">이대로 가기</button></div>`); act.open2();
};
act.open2 = () => { unpop(); fx('coin'); S.spent = cost(); for (const k of IK) if (cartN[k]) { S.paid[k] = (S.paid[k] || 0) + cartN[k] * priceOf(S, k); S.stock[k] = (S.stock[k] || 0) + cartN[k]; } S.cash -= S.spent; stall(); };

// ── 낮 장사
let V = null, tutT = 0; const X4 = [160, 420, 680, 940], X3 = [230, 540, 850];
function stall() {
  const keep = JSON.stringify(S); day = new Day(S, onDay); day.keep = keep; const D = day.D, o = S.own; music(S.day >= 4 ? 'dance' : 'game1');
  const aw = o.pretty ? 'awn_pretty' : o.canvas ? 'awn_canvas' : o.vinyl ? 'awn_vinyl' : '';
  screen('stall ' + D.wx, `${img(D.wx == 'rain' ? 'bg_rain' : 'bg_day', 'bg')}<div class="riv">${ch(23, 0)}<b>감투네 <span></span></b></div>${D.wx == 'rain' ? '<div class="rainfx"></div>' : ''}<div class="walkers"></div><div class="custs">${day.slots.map((_, i) => `<div role="button" tabindex="0" class="cust" data-a="cust:${i}" style="left:${(day.slots.length > 3 ? X4 : X3)[i]}px" hidden></div>`).join('')}</div>
  ${aw ? img(aw, 'awn') : ''}${img('counter', 'counter')}
  <div class="hud"><div class="sales"><small>우리가 남긴 돈</small><b>0원</b></div><div class="race"><i></i><s></s><em></em></div><div class="left"><small>남은 손님</small><b></b></div></div><div class="combo"></div><div class="salep" hidden><b>감투네 반값 행사!</b><i></i><button data-a="sample">${img('x_sample')}<span>시식 내놓기<small>간식 하나</small></span></button></div><div class="guide" hidden></div>
  <div class="stock">${D.ing.map(k => `<span data-k="${k}">${img('i_' + k)}<b></b></span>`).join('')}</div>
  <div class="dishes">${D.dish.map((k, i) => `<button data-a="cook:${k}" data-k="${k}">${img('d_' + k)}<b>${DISH[k].n}</b><small class="pt2">${taste(k)}${won(DISH[k].p)}</small><i class="n"></i><kbd>${i + 1}</kbd></button>`).join('')}</div>
  ${D.dish.length < 3 ? `<div class="hint">${ch(14, 0)}<p>든든한 것을 찾으면 <b>주먹밥</b>,<br>달콤한 것을 찾으면 <b>딸기떡</b>이야.</p></div>` : ''}<div class="tray"><small>쟁반</small><div class="t3"></div></div>${D.dish.includes('goguma') ? `<div class="ovens n${day.oven.length}">${img('t_brazier', 'bz')}${day.oven.map((_, i) => `<button data-a="oven:${i}" aria-label="화로"></button>`).join('')}</div>` : ''}
  <div class="magp" hidden><button data-a="shoo">${img('t_magpie')}<b>훠이!</b></button></div><div class="cookp" hidden></div>${top()}`);
  V = { sel: 0, cook: null, sig: '' }; ref(); let last = 0; const D0 = day;
  const loop = t => { if (day != D0) return; raf = requestAnimationFrame(loop); if (D0.paused) { last = 0; return; } let dt = last ? Math.min(.1, (t - last) / 1000) : 0; last = t; dt *= window.SPEED || 1; D0.update(dt); cookTick(dt); if (day == D0) frame(); }; raf = requestAnimationFrame(loop); if (window.HOLD) return;
  if (day.noTent) toast(`천막이 없어서 ${day.noTent}명이 비를 피해 감투네로 갔어.`, 'long'); if (S.day == 0 && !S.log.length && canMake(S.stock, 'onigiri')) { day.frozen = 1; V.guide = 1; } walkers();
}
const REACT = { 3: ['딱 이거야!', '바로 이 맛이야!', '이걸 찾고 있었어!'], 2: ['응, 괜찮네.', '나쁘지 않아.'], 1: ['찾던 건 아니니까 반값만 낼게.', '이건 반값이면 살게.'] }, pick = a => a[Math.random() * a.length | 0];
function bubble(c) { return `<div class="bub">${c.rush ? '<em class="rush">급해요! 300원 더</em>' : ''}${c.two ? `<em class="pair">${c.left == 2 ? '두 개 주세요' : '하나 더 주세요'}</em>` : ''}<div class="ws">${c.w.map(w => `<span class="w ${w}">${img(ICO[w])}${WANT[w].n}</span>`).join('')}</div><div class="bl"><span class="m">${won(c.b)}까지</span>${c.no ? `<span class="nn">${ING[c.no].n} 못 먹어</span>` : ''}</div><div class="pt"><i></i></div></div>`; }
function onDay(n, e) {
  const el = i => $$('.cust')[i];
  if (n == 'come') { const c = e.c, b = el(e.si); b.hidden = false; b.className = 'cust in'; b.innerHTML = `${bubble(c)}<span class="who">${ch(c.v)}</span><b class="nm">${PEOPLE[c.v].n}</b><span class="sorry" data-a="sorry:${e.si}" role="button" aria-label="미안해요, 줄 게 없어요">미안해요</span>`; b.setAttribute('aria-label', `${PEOPLE[c.v].n}, ${c.w.map(w => WANT[w].n).join(', ')}, ${won(c.b)}까지`); fx('bell'); setTimeout(() => babble(c.v, 4), 260); }
  if (n == 'lost') { const b = el(e.si); b.className = 'cust out r'; setFace(b, e.c.v, 2); $('.bub', b).innerHTML = `<p>${e.why == 'late' ? '너무 오래 걸려. 감투네로 갈래.' : '없구나. 감투네에 가 볼게.'}</p>`; fx('lost'); }
  if (n == 'gone') { el(e.si).hidden = true; el(e.si).innerHTML = ''; }
  if (n == 'oven') { if (e.s == 'done') fx('oven'); if (e.s == 'burnt') fx('burnt'); }
  if (n == 'mag') { const m = $('.magp'); m.hidden = false; fx('mag'); toast(`까치가 ${e.k == 'tray' ? '쟁반 위 간식을' : J(ING[e.k].n, '을', '를')} 노린다! 눌러서 쫓아내.`); }
  if (n == 'steal') { $('.magp').hidden = true; if (e.d || e.k != 'tray') toast(`까치가 ${e.d ? J(DISH[e.d].n, '을', '를') : J(ING[e.k].n, '을', '를')} 물고 갔어!`); fx('shoo'); }
  if (n == 'rip') { $('.awn')?.classList.add('torn'); fx('rip'); toast(`비닐 천막이 찢어졌어! ${e.n ? `손님 ${e.n}명이 돌아갔어.` : ''}`, 'long'); }
  if (n == 'sale') { $('.salep').hidden = false; stage.classList.add('sale'); $('.riv img').src = 'assets/ch/23_1.webp'; fx('sale'); babble(23, 7); }
  if (n == 'saleend') endSale();
  if (n == 'over') { closeDay(); return; } ref();
}
function endSale() { const p = $('.salep'); if (p) p.hidden = true; stage.classList.remove('sale'); const i = $('.riv img'); if (i) i.src = 'assets/ch/23_0.webp'; }
act.sample = () => { if (!day.tray.length) { fx('no'); return toast('쟁반이 비었어. 간식을 만들어야 시식을 내놓을 수 있어.'); } const k = day.tray[V.sel].k; if (day.sample(V.sel)) { endSale(); fx('win'); toast(`${J(DISH[k].n, '을', '를')} 시식으로 내놨어. 맛을 본 손님들이 돈을 더 낼 거야!`); ref(); } };
// 뒤로 지나가는 이웃
function walkers() { const D0 = day, go = () => { if (day != D0) return; const w = $('.walkers'); if (w && !D0.paused && !document.hidden && w.children.length < 2) { const now = D0.slots.map(c => c?.v), a = PEOPLE.map((_, i) => i).filter(i => i < 23 && !now.includes(i)), e = document.createElement('span'); e.className = Math.random() < .5 ? 'l' : 'r'; e.innerHTML = ch(a[Math.random() * a.length | 0]); e.style.animationDuration = 9 + Math.random() * 5 + 's'; e.addEventListener('animationend', x => x.target == e && e.remove()); w.append(e); } setTimeout(go, 2600 + Math.random() * 3500); }; go(); }
// 동전이 날아가고 하트가 튄다
function burst(x, y, src, n, tx, ty) { for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.className = 'pt1 ' + (src == 'heart' ? 'heart' : ''); if (src != 'heart') e.innerHTML = img(src); e.style.left = x + 'px'; e.style.top = y + 'px'; stage.append(e); const a = Math.random() * 6.28, d = 50 + Math.random() * 70, mx = Math.cos(a) * d, my = Math.sin(a) * d - 50, k = tx == null ? [{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: `translate(${mx}px,${my}px) scale(1)`, opacity: 1, offset: .5 }, { transform: `translate(${mx * 1.3}px,${my + 60}px) scale(.7)`, opacity: 0 }] : [{ transform: 'translate(0,0) scale(.5)' }, { transform: `translate(${mx}px,${my}px) scale(1)`, offset: .35 }, { transform: `translate(${tx - x}px,${ty - y}px) scale(.5)`, opacity: .9 }]; e.animate(k, { duration: tx == null ? 900 : 650 + i * 70, easing: 'ease-in-out' }).onfinish = () => e.remove(); } }
function guide() {
  const g = $('.guide'); if (!g || !V.guide) return; const D = day; let t, x, y, s = '';
  $('[data-a="cook:onigiri"]')?.classList.toggle('poke', !!D.frozen && !V.cook && !D.tray.length); $('#scr').classList.toggle('learn', !!D.frozen);
  if (!D.frozen) { V.guide = 0; g.hidden = true; toast('잘했어! 이제 손님이 몰려온다.'); return; }
  const c = D.slots[0]; if (!c) return; if (c.out) { g.hidden = true; return; }
  if (V.cook) [t, x, y] = ['막대가 가운데 칸에 올 때 <b>꾹!</b> 세 번 맞히면 돼.', 300, 392]; else if (D.tray.length) [t, x, y] = ['다 됐다! <b>손님을 눌러서</b> 건네줘.', 330, 260, s = 'left']; else [t, x, y] = ['', 0, 0], t = `${PEOPLE[c.v].n}가 <b>든든한 것</b>을 찾아. 1,000원까지 낼 수 있대.<br>아래에서 <b>주먹밥</b>을 눌러 만들자.`, x = 290, y = 580, s = 'no';
  t = t.replace(PEOPLE[c.v].n + '가', J(PEOPLE[c.v].n, '이', '가')); const k = t + s; if (g.dataset.k != k) { g.dataset.k = k; g.className = 'guide ' + s; g.innerHTML = `<span>${ch(14)}</span><p>${t}</p>`; g.style.left = x + 'px'; g.style.top = y + 'px'; } g.hidden = false;
}
const setFace = (b, v, s) => { const i = $('.who img', b); if (i) i.src = `assets/ch/${v}_${s}.webp`; };
function ref() {
  if (!day) return; const st = S.stock; $$('.stock span').forEach(e => { const n = st[e.dataset.k] || 0; $('b', e).textContent = n; e.classList.toggle('zero', !n); });
  $$('.dishes button').forEach(e => { const n = canMake(st, e.dataset.k); $('.n', e).textContent = n; e.setAttribute('aria-disabled', !day.can(e.dataset.k) || !!V.cook); e.classList.toggle('zero', !n); });
  V.sel = Math.max(0, Math.min(V.sel, day.tray.length - 1)); $('.t3').innerHTML = [0, 1, 2].map(i => { const t = day.tray[i]; return `<button data-a="tray:${i}" class="${t && i == V.sel ? 'sel' : ''} ${t?.q ? 'q' : ''}" ${t ? '' : 'disabled'} aria-label="${t ? DISH[t.k].n : '빈 자리'}">${t ? img('d_' + t.k) : ''}</button>`; }).join('');
  const e = day.left, m = Math.max(day.D.rival * 1.25, day.rival, e), z = -day.cost, at = v => (Math.max(z, v) - z) / (m - z) * 100 + '%'; $('.sales b').textContent = won(e); $('.sales').classList.toggle('neg', e < 0); $('.riv span').textContent = won(day.rival); $('.race i').style.width = at(e); $('.race em').style.left = at(day.rival); $('.race s').style.left = at(0); $('.race').classList.toggle('win', e > day.rival); $('.left b').textContent = day.q.length + day.slots.filter(c => c && !c.out).length + '명';
  $('.combo').innerHTML = day.combo > 1 ? `<b>${day.combo}</b>연속 딱!` : ''; stage.classList.toggle('fire', day.combo >= 5);
}
function frame() {
  guide(); if (day.sale > 0) $('.salep i').style.width = day.sale / 12 * 100 + '%';
  day.slots.forEach((c, i) => { if (!c || c.out) return; const b = $$('.cust')[i], r = c.p / c.m, p = $('.pt i', b); if (p) { p.style.width = r * 100 + '%'; p.className = r < .28 ? 'hot' : r < .55 ? 'mid' : ''; } if (r < .28 && !c.f3) { c.f3 = 1; setFace(b, c.v, 3); b.classList.add('hurry'); fx('tick'); } else if (!c.f3) { c.bk = (c.bk ?? Math.random() * 180 + 60) - 1; if (c.bk <= 0) { c.bk = 150 + Math.random() * 200; setFace(b, c.v, 4); setTimeout(() => { if (day?.slots[i] == c && !c.out && !c.f3) setFace(b, c.v, 0); }, 130); } } });
  $$('.ovens button').forEach((b, i) => { const o = day.oven[i], s = day.ovenState(o); if (b.dataset.s != s) { b.dataset.s = s; b.className = s; b.innerHTML = s ? img(s == 'raw' ? 'd_goguma_raw' : s == 'done' ? 'd_goguma' : 'd_goguma_burnt') + `<b>${s == 'raw' ? '굽는 중' : s == 'done' ? '꺼내!' : '탔다'}</b><i></i>` : ''; } if (s == 'raw') $('i', b).style.width = o.t / 7 * 100 + '%'; });
}
act.tray = i => { V.sel = +i; fx('tap'); ref(); };
act.sorry = i => { const c = day.slots[i]; if (c && !c.out) day.lose(+i, 'none'); };
act.oven = i => { const r = day.take(+i); if (r == 'done') { fx('done'); V.sel = day.tray.length - 1; } else if (r == 'full') { fx('no'); toast('쟁반이 꽉 찼어. 먼저 손님에게 건네줘.'); } else if (r == 'burnt') { fx('burnt'); toast('탄 고구마를 버렸어.'); } else if (r == 'raw') toast('아직 덜 익었어.'); ref(); };
act.shoo = () => { if (day.shoo()) { fx('shoo'); const m = $('.magp'); m.classList.add('fly2'); setTimeout(() => { m.hidden = true; m.classList.remove('fly2'); }, 450); } };
act.cust = i => {
  const c = day.slots[i]; if (!c || c.out) return; if (!day.tray.length) { fx('no'); return toast('쟁반이 비었어. 먼저 아래에서 간식을 만들어.'); }
  const b = $$('.cust')[i], r = day.serve(V.sel, +i); if (!r) return; if (!r.h) { fx('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); const p = $('.bub', b); p.dataset.o ||= p.innerHTML; const old = p.dataset.o; babble(c.v, 3); p.innerHTML = `<p>${r.why == 'money' ? '돈이 모자라서 못 사.' : `${J(ING[c.no].n, '을', '를')} 못 먹어.`}</p><div class="pt"><i></i></div>`; setTimeout(() => { if (day?.slots[i] == c && !c.out) p.innerHTML = old; }, 1300); ref(); return; }
  const X = parseInt(b.style.left); fx('coin', r.combo); burst(X + 10, 330, 'i_coin1', 3 + Math.min(4, r.combo || 0), 120, 40); if (r.h == 3) burst(X + 10, 260, 'heart', 7); babble(c.v, r.h == 3 ? 6 : 3, r.h == 3); if (day.combo == 5 || day.combo == 10) { toast(day.combo == 5 ? '다섯 번 연속! 맞힐수록 손님이 돈을 더 내!' : '열 번 연속! 장터가 들썩인다!'); fx('win'); }
  if (r.more) { setFace(b, c.v, 1); c.f3 = 0; b.classList.remove('hurry'); const p = $('.bub', b); p.innerHTML = bubble(c).replace(/^<div class="bub">|<\/div>$/g, ''); setTimeout(() => { if (day?.slots[i] == c && !c.out) setFace(b, c.v, 0); }, 700); } else { setFace(b, c.v, r.h == 3 ? 1 : r.h == 2 ? 0 : 2); b.className = 'cust out ' + (r.h == 3 ? 'joy' : ''); const P = PEOPLE[c.v]; $('.bub', b).innerHTML = `<p>${r.h == 3 ? (Math.random() < .6 ? `${pick(REACT[3])} ${P.s}` : pick(REACT[3])) : pick(REACT[r.h])}</p><div class="hs">${'<i></i>'.repeat(r.h)}</div>`; if (r.h == 3) c.ot = 2; }
  const f = document.createElement('div'); f.className = 'fly'; f.style.left = b.style.left; f.innerHTML = `+${won(r.pay)}${r.tip ? `<small>+${won(r.tip)} 더</small>` : ''}`; stage.append(f); setTimeout(() => f.remove(), 1300); ref();
};
// 만들기: 누르기(press)와 따르기(pour)
act.cook = k => {
  if (V.cook || !day) return; if (day.frozen && k != 'onigiri') { fx('no'); return toast('첫 손님은 든든한 것을 찾아. 주먹밥부터 만들자.'); } if (day.frozen && day.tray.length) return; const d = DISH[k]; if (!canMake(S.stock, k)) { fx('no'); return; } if (d.how == 'oven') { if (!day.start(k)) { fx('no'); return toast('화로에 자리가 없어.'); } fx('press'); ref(); return; } if (!day.start(k)) { fx('no'); return toast('쟁반이 꽉 찼어. 먼저 손님에게 건네줘.'); } fx('tap');
  const p = $('.cookp'), one = d.how == 'press' || d.how == 'drop' ? S.own.mould : S.own.mixer, easy = S.relax, n = DISH[k].n; p.hidden = false; const gap = easy ? .3 : .2, ings = `<div class="mix">${d.use.map(i => img('i_' + i)).join('')}</div>`, mid = t => `<div class="mid"><h3>${n}</h3><p>${t}</p>`, btn = (h, t) => `<button class="main big" data-hold="${h}">${t}</button>`;
  if (d.how == 'press') { V.cook = { k, how: 'press', n: one ? 1 : 3, i: 0, good: 0, t: 0, z: [.5 - gap / 2, .5 + gap / 2] }; p.innerHTML = `${ings}${mid('가운데 칸에서 꾹!')}<div class="bar"><u style="left:${V.cook.z[0] * 100}%;width:${gap * 100}%"></u><i></i></div><div class="dots">${'<i></i>'.repeat(V.cook.n)}</div></div>${btn('press', '꾹!')}`; }
  if (d.how == 'drop') { V.cook = { k, how: 'drop', t: Math.random() * 2, auto: one }; p.innerHTML = `${mid(one ? '틀이 딸기를 가운데에 잡아 줘.' : '딸기가 떡 가운데에 오면 놓아!')}</div><div class="air">${img('x_cake', 'ck')}${img('x_berry', 'bb')}</div>${btn('drop', '놓기')}`; }
  if (d.how == 'pour') { const z = .62 + Math.random() * .2; V.cook = { k, how: 'pour', lv: one ? z + .04 : 0, z: [z, z + (easy ? .16 : .11)], auto: one }; p.innerHTML = `${ings}${mid(one ? '믹서가 눈금에 맞춰 줘.' : '눈금에서 손을 떼!')}</div><div class="cup ${k}"><i></i><u style="bottom:${z * 100}%;height:${(V.cook.z[1] - z) * 100}%"></u></div>${btn('pour', one ? '돌리기' : '따르기')}`; if (one) $('.cup i').style.height = V.cook.lv * 100 + '%'; }
  if (d.how == 'heat') { V.cook = { k, how: 'heat', lv: .1, ok: 0, z: [.52, easy ? .86 : .8], auto: one }; p.innerHTML = `<div class="pot">${img('x_pot')}<b></b></div>${mid(one ? '믹서가 알아서 데워 줘.' : '눌렀다 뗐다 하면서 바늘을 가운데 칸에 두기!')}<div class="bar heat"><u style="left:52%;width:${(V.cook.z[1] - .52) * 100}%"></u><s></s><i></i></div><div class="okb"><i></i></div></div>${btn('heat', one ? '데우기' : '불 키우기')}`; }
  ref();
};
hold.press = () => { const c = V.cook; if (!c || c.end || c.how != 'press') return; const x = pos(c), g = x >= c.z[0] && x <= c.z[1]; if (c.slow > 0) return; if (!g) { c.bad = (c.bad || 0) + 1; c.slow = .45; const b = $('.bar'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return fx('no'); } $$('.dots i')[c.i].className = 'g'; c.i++; const m = $('.mix'); m.classList.remove('sq'); void m.offsetWidth; m.classList.add('sq'); fx('good'); if (c.i >= c.n) done((c.bad || 0) < 2); };
hold.pour = () => { const c = V.cook; if (!c || c.end || c.how != 'pour') return; if (c.auto) { fx('pour'); return done(true); } c.on = 1; held = { up() { c.on = 0; if (!c.end && c.lv >= c.z[0]) done(c.lv <= c.z[1]); } }; };
hold.drop = () => { const c = V.cook; if (!c || c.end || c.fall || c.how != 'drop') return; c.x = c.auto ? .5 : pos(c); c.fall = 1; const b = $('.air .bb'), off = Math.abs(c.x - .5); b.style.left = c.x * 100 + '%'; b.classList.add('fall'); fx('tap'); setTimeout(() => { if (V.cook != c) return; const g = off < (S.relax ? .17 : .11); fx(g ? 'good' : 'press'); if (off > .3) b.classList.add('slip'); done(g); }, 230); };
hold.heat = () => { const c = V.cook; if (!c || c.end || c.how != 'heat') return; if (c.auto) { fx('pour'); return done(true); } c.on = 1; held = { up() { c.on = 0; } }; };
const pos = c => { const t = c.t * (S.relax ? .65 : .95) % 2; return t < 1 ? t : 2 - t; };
function cookTick(dt) { const c = V?.cook; if (!c || c.end) return; c.t = (c.t || 0) + dt; if (c.how == 'press') { if (c.slow > 0) { c.slow -= dt; c.t -= dt; } const b = $('.bar i'); if (b) b.style.left = pos(c) * 100 + '%'; } else if (c.how == 'drop') { if (!c.fall) $('.air .bb').style.left = (c.auto ? .5 : pos(c)) * 100 + '%'; } else if (c.how == 'heat') { if (c.auto) return; c.v = (c.v || 0) + ((c.on ? .95 : -.8) * (S.relax ? .7 : 1) - (c.v || 0) * 1.6) * dt; c.lv = Math.max(0, c.lv + c.v * dt); if (!c.lv) c.v = 0; const g = c.lv >= c.z[0] && c.lv <= c.z[1]; if (g) c.ok += dt; $('.bar.heat i').style.left = Math.min(1, c.lv) * 100 + '%'; $('.okb i').style.width = Math.min(1, c.ok / 1.1) * 100 + '%'; $('.pot').classList.toggle('warm', g); $('.pot').classList.toggle('hot', c.lv > c.z[1]); if ((c.ps = (c.ps || 0) + dt) > .16 && c.lv > .4) { c.ps = 0; fx('pour'); } if (c.ok >= 1.1) done(true); else if (c.lv >= 1) { fx('burnt'); done(false, '끓어 넘쳤어!'); } } else if (c.on) { c.lv += dt * (S.relax ? .42 : .62); if ((c.ps = (c.ps || 0) + dt) > .11) { c.ps = 0; fx('pour'); } $('.cup i').style.height = Math.min(1, c.lv) * 100 + '%'; if (c.lv >= 1) { c.on = 0; done(false); } } }
function done(q, t) { const c = V.cook, D0 = day; c.end = 1; const p = $('.cookp'); p.classList.add(q ? 'perfect' : 'soso'); const h = $('h3', p); h.textContent = q ? '딱 좋아!' : t || '완성!'; const w = $('.mix,.pot', p); if (w) w.innerHTML = img('d_' + c.k, 'res on'); setTimeout(() => { if (day != D0) return; p.hidden = true; p.className = 'cookp'; p.innerHTML = ''; V.cook = null; day.finish(c.k, q ? 1 : 0); V.sel = day.tray.length - 1; fx('done'); ref(); }, c.how == 'drop' ? 520 : 380); }
document.addEventListener('keydown', e => { if (e.repeat) return; const P = $('.pop', stage); if (e.key == 'Escape') { if (P && day?.paused) act.resume(); else if (P && $('[data-a=x]', P)) unpop(); return; } if (!day || day.paused || P) return; if (e.key == 'Enter' && e.target.matches?.('.cust')) return act.cust(e.target.dataset.a.split(':')[1]); if (V.cook) { if (e.code == 'Space') { e.preventDefault(); wake(); held?.up(); held = null; hold[V.cook.how](); } return; } const n = +(/^(?:Digit|Numpad)([1-5])$/.exec(e.code)?.[1] || 0) - 1, m = ['KeyQ', 'KeyW', 'KeyE', 'KeyR'].indexOf(e.code); if (n >= 0 && day.D.dish[n]) act.cook(day.D.dish[n]); else if (m >= 0 && m < day.slots.length) act.cust(m); else if (e.code == 'KeyF') act.oven(Math.max(0, day.oven.findIndex(o => o && day.ovenState(o) != 'raw'))); });
document.addEventListener('keyup', e => { if (e.code == 'Space') { held?.up(); held = null; } });
document.addEventListener('visibilitychange', () => { if (document.hidden && day && !day.paused && !$('.pop')) act.menu(); });

// ── 저녁
function closeDay() { const D0 = day; const L = day.close(S.spent); stage.classList.remove('sale', 'fire'); day = null; S.phase = 'night'; save(); cancelAnimationFrame(raf); fx(L.win ? 'win' : 'lose'); night(); }
function night() {
  music('board3'); const L = S.log[S.day], D = dayOf(S.day, S.seed), hs = L.hearts, wt = Object.entries(L.waste), net = L.net ?? L.earn, m = Math.max(net, L.rival, 1), rows = [];
  const miss = L.miss.slice(0, 2), wc = {}; L.miss.forEach(x => { const k = x.w[0]; wc[k] = (wc[k] || 0) + 1; }); const tw = Object.entries(wc).sort((a, b) => b[1] - a[1])[0], lateN = L.miss.filter(x => x.why == 'late').length, fit = tw && D.dish.filter(k => rate(k, L.miss.find(x => x.w[0] == tw[0])).h == 3).map(k => DISH[k].n); const why = !tw ? '' : lateN > L.miss.length / 2 ? '기다리다 간 손님이 많아. 줄 게 없으면 미안해요를 눌러.' : `${WANT[tw[0]].n}을 찾는 손님을 ${tw[1]}명 놓쳤어.${fit?.length ? ` ${J(fit.join('나 ').replace('밥나', '밥이나').replace('떡나', '떡이나'), '이', '가')} 더 있으면 좋았겠다.` : ''}`;
  screen('night', `${img('bg_eve', 'bg')}<div class="shade"></div><div class="panel"><h2>${D.t} 저녁 <span class="${L.win ? 'w' : 'l'}">${L.win ? '감투네를 이겼다!' : '감투네가 이겼다'}</span></h2>
  <div class="duel"><div><span class="face" style="--h:${HEAD[14]}">${ch(14, L.win ? 1 : 2)}</span><b>우리</b><div class="bar2"><i style="width:${Math.max(0, net) / m * 100}%"></i></div><b>${won(net)}</b></div><div><span class="face" style="--h:${HEAD[23]}">${ch(23, L.win ? 2 : 1)}</span><b>감투네</b><div class="bar2 r"><i style="width:${L.rival / m * 100}%"></i></div><b>${won(L.rival)}</b></div></div>
  <div class="two"><div class="led"><h3>돈 정산</h3><p><span>간식을 판 돈</span><b>${won(L.sales)}</b></p><p><span>고맙다고 더 준 돈</span><b>${won(L.tips)}</b></p><p class="minus"><span>오늘 재료 산 돈</span><b>${L.spent ? '-' : ''}${won(L.spent)}</b></p><p class="sum"><span>오늘 남긴 돈</span><b>${won(net)}</b></p><p class="minus"><span>장터 자리를 빌린 값(자리세)</span><b>-${won(L.fee)}</b></p>${L.debt ? `<p class="minus"><span>다온이에게 갚은 돈</span><b>-${won(L.debt)}</b></p>` : ''}${wt.length ? `<p class="bad">${wt.map(([k, n]) => `${ING[k].n} ${n}개`).join(', ')}가 상해서 버렸어. ${won(L.wv)}어치야.</p>` : L.left ? `<p class="bad">팔지 못한 간식이 ${L.left}개 남았어.</p>` : ''}</div>
  <div class="led"><h3>오늘 얻은 별</h3><ul class="stars">${[['감투네보다 많이 남기기'], ['놓친 손님 한 명 이하'], ['재료와 간식 버리지 않기']].map(([t], i) => `<li class="${L.star[i] ? 'on' : ''}"><i></i>${t}</li>`).join('')}</ul>${miss.length ? `<h3>놓친 손님 ${L.miss.length}명</h3><div class="missed">${miss.map(x => `<span><span class="face" style="--h:${HEAD[x.v]}">${ch(x.v, 2)}</span><small>${x.w.map(w => WANT[w].n).join(', ')}<br>${x.why == 'late' ? '오래 기다림' : '줄 게 없었음'}</small></span>`).join('')}</div><p class="why">${why}</p>` : ''}</div></div>
  <div class="row">${D.endless ? '' : '<button data-a="retry">이 날 다시 하기</button>'}<button class="main big" data-a="after">${S.day == 4 ? '모은 돈 쓰러 가기' : D.endless && S.lost >= 3 ? '장사 마치기' : '저녁 가게 구경 가기'}</button></div></div>${top()}`);
}
act.retry = () => { const b = S.back; if (!b) return; const re = (S.re || 0) + 1; S = JSON.parse(b); S.back = b; S.re = re; fx('page'); market(); };
act.after = () => {
  fx('tap'); const D = dayOf(S.day, S.seed); if (S.day == 4 && !S.wish) { S.phase = 'wish'; save(); return wish(); }
  if (D.endless && S.lost >= 3) { const n = S.day + 1; if (n > (load().best || 0)) store({ best: n }); S.phase = 'report'; S.end = n; save(); return report(); }
  S.phase = 'shop'; save(); nightShop();
};
let N = null;
function nightShop() {
  music('board3'); const nx = dayOf(S.day + 1, S.seed); S.off ||= offers(S); N = S.n ||= { ask: 2, crit: null, seen: {} }; save();
  if (!S.off.length) return next(null);
  const f = S.day == 0 ? '내일부터 이틀 동안 비가 온대.' : S.day == 1 ? '내일도 비가 온대. 손님은 날마다 늘고 있어.' : S.day == 2 ? '내일은 볕이 뜨겁대. 손님이 열두 명쯤 와.' : S.day == 3 ? '내일은 닷새 가운데 마지막 날, 큰 장날이야!' : nx.wx == 'rain' ? `내일 날씨는 ${nx.wn}이래.` : `내일 날씨는 ${nx.wn}. 손님은 ${nx.pool.flat().length}명쯤 온대.`;
  screen('nshop', `${img('bg_eve', 'bg')}<div class="shade"></div><div class="panel"><h2>저녁 가게 <span class="fc">${f}</span></h2><p class="q">물건은 <b>하나만</b> 살 수 있어. 오늘은 무엇을 가장 중요하게 볼까?</p><div class="crit">${CRIT.map(c => `<button data-a="crit:${c}">${c}</button>`).join('')}</div>
  <div class="cards">${S.off.map(k => { const g = GOODS[k]; return `<div class="g" data-g="${k}">${img('t_' + k)}<b>${g.n}</b><span class="pr">${won(g.p)}</span><p class="ad ${N.seen[k] ? 'tr' : ''}">${N.seen[k] ? g.tr : g.ad}</p><button class="ask" data-a="ask:${k}">써 본 이웃에게 묻기</button><button class="main buy" data-a="buy:${k}">사기</button></div>`; }).join('')}</div>
  <div class="row foot"><div class="purse">${img('i_coin')}<div><small>가진 돈</small><b>${won(S.cash)}</b></div></div><span class="askn"></span><button class="big" data-a="buy:">안 사고 가기</button></div></div>${top()}`); nref();
}
function nref() { $$('.crit button').forEach(b => { const on = b.textContent == N.crit; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('.cards').classList.toggle('lock', !N.crit); $('.foot>button').disabled = !N.crit; $$('.g').forEach(e => { const k = e.dataset.g, g = GOODS[k]; $('.buy', e).disabled = !N.crit || g.p > S.cash; $('.buy', e).textContent = g.p > S.cash ? '돈이 모자라' : '사기'; $('.ask', e).disabled = !N.crit || !!N.seen[k] || !N.ask; }); $('.askn').textContent = N.crit ? N.ask ? `가게 문 닫기 전까지 ${N.ask}번 더 물어볼 수 있어.` : '물어볼 시간이 다 됐어.' : '무엇을 중요하게 볼지 하나 골라 봐.'; }
act.crit = c => { fx('tap'); N.crit = c; save(); nref(); };
act.ask = k => { N.ask--; S.asks = (S.asks || 0) + 1; N.seen[k] = 1; fx('page'); const e = $(`.g[data-g=${k}] .ad`); e.className = 'ad tr'; e.innerHTML = GOODS[k].tr; save(); nref(); };
act.buy = k => {
  if (S.phase != 'shop' || !S.off || !N.crit || k && (!S.off.includes(k) || S.cash < GOODS[k].p)) return; const rest = S.cash - (k ? GOODS[k].p : 0); if (k && rest < 2500 && !N.sure) { N.sure = k; fx('no'); return pop(`<h2>내일 재료 살 돈은 남았어?</h2><p>${J(GOODS[k].n, '을', '를')} 사면 ${won(rest)}만 남아. 재료는 보통 3,000원에서 5,000원쯤 들어.</p><div class="row"><button class="main" data-a="nosure">다시 생각하기</button><button data-a="buy2:${k}">그래도 사기</button></div>`); }
  fx(k ? 'coin' : 'page'); N.buy = k || null; if (k) { S.cash -= GOODS[k].p; S.own[k] = 1; S.paidG = (S.paidG || 0) + GOODS[k].p; } const L = S.log[S.day]; L.crit = N.crit; L.buy = N.buy; L.off = S.off; L.could = S.off.some(x => GOODS[x].p <= S.cash + (k ? GOODS[k].p : 0)); S.phase = 'regret'; const others = S.off.filter(x => x != k); unpop();
  S.phase = 'market'; const cont = () => { }; pop(`<h2>${k ? `${J(GOODS[k].n, '을', '를')} 골랐어!` : '오늘은 돈을 아꼈어!'}</h2><p>하나를 고르면 나머지는 포기하는 거야. <b>포기한 것 중에 무엇이 가장 아까워?</b></p><div class="row pics">${others.map(x => `<button data-a="regret:${x}">${img('t_' + x)}<b>${GOODS[x].n}</b></button>`).join('')}${k ? `<button data-a="regret:cash">${img('i_coin')}<b>${won(GOODS[k].p)}</b></button>` : ''}<button data-a="regret:"><b>아까운 게 없어</b></button></div>`, 'wide'); L.regret = null; next(null, true);
};
act.buy2 = k => { unpop(); act.buy(k); }; act.nosure = () => { N.sure = 0; unpop(); };
act.regret = k => { S.log.at(-1).regret = k || null; fx('tap'); S.back = null; next(null); };
function next(_, quiet) { if (quiet) { S.day++; delete S.off; delete S.n; delete S.back; delete S.re; save(); return; } if (S.off) { S.day++; delete S.off; delete S.n; delete S.re; } S.phase = 'market'; delete S.back; S.back = JSON.stringify(S); save(); market(); }

// ── 마지막 날: 모은 돈 쓰기
function wish() {
  music('board3'); let n = S.log.filter(l => l?.win).length;
  screen('nshop wishs', `${img('bg_eve', 'bg')}<div class="shade"></div><div class="panel"><h2>${n == 5 ? '으뜸 가게가 됐다!' : n >= 3 ? '이름난 가게가 됐다!' : '닷새 장사가 끝났다!'} <span class="fc">감투네를 ${n}번 이겼어.</span></h2><p class="q">닷새 동안 <b>${won(S.cash)}</b>을 모았어. 이제 내가 살 차례야. 무엇을 가장 중요하게 볼까?</p><div class="crit">${['값', '오래 쓰기', '함께 즐기기', '갖고 싶은 마음'].map(c => `<button data-a="wc:${c}">${c}</button>`).join('')}</div>
  <div class="cards five lock">${Object.entries(WISH).map(([k, w]) => `<div class="g" data-w="${k}">${img('w_' + k)}<b>${w.n}</b><span class="pr">${w.p ? won(w.p) : '0원'}</span><p class="ad">${w.s}</p><button class="main buy" data-a="wb:${k}" disabled>${w.p > S.cash ? '돈이 모자라' : k == 'save' ? '모으기' : '고르기'}</button></div>`).join('')}</div></div>${top()}`);
}
act.wc = (c, b) => { fx('tap'); S.wc = c; $$('.crit button').forEach(e => e.classList.toggle('on', e == b)); $('.cards').classList.remove('lock'); $$('[data-w]').forEach(e => $('.buy', e).disabled = WISH[e.dataset.w].p > S.cash); };
act.wb = k => { fx('win'); S.total = S.cash; S.cash -= WISH[k].p; S.wish = k; const got = titlesOf(S), had = load().titles || []; S.got = got; S.fresh = got.filter(x => !had.includes(x)); store({ titles: [...new Set([...had, ...got])] }); S.phase = 'finale'; save(); finale(); };
const FIN = { used: ['중고 자전거를 탔다!', '삐걱거려도 바람은 시원해. 내가 번 돈으로 샀으니까.'], bike: ['새 자전거가 생겼다!', '닷새 동안 하나하나 고른 덕분이야.'], feast: ['다 같이 잔칫날!', '손님이던 이웃들이 오늘은 모두 내 손님상에 앉았어.'], books: ['책 세 권을 품에 안았다!', '한 권은 요리책이야. 다음 장날에 써먹어야지.'], save: ['저금통이 묵직하다!', '지금 사지 않은 것도 내가 고른 거야.'] };
function finale() {
  music('dance'); const w = S.log.slice(0, 5).filter(l => l?.win).length, md = w == 5 ? 'gold' : w >= 3 ? 'silver' : 'wood', mt = w == 5 ? '장터 으뜸 가게' : w >= 3 ? '이름난 가게' : '정다운 가게', met = Object.keys(S.met).map(Number).filter(v => v < 23 && v != 14), a = [...met, 0, 7, 13, 2, 4, 9].filter((v, i, z) => z.indexOf(v) == i).slice(0, 6), [t, s] = FIN[S.wish];
  screen('finale', `${img('bg_eve', 'bg')}<div class="glow"></div><div class="md">${img('x_' + md)}<b>${mt}</b></div><h1>${t}</h1><p class="sub">${s}</p><div class="crowd">${a.slice(0, 3).map(v => ch(v, 1)).join('')}<span class="it">${img('w_' + S.wish)}</span>${a.slice(3).map(v => ch(v, 1)).join('')}</div><div class="gam">${ch(23, w >= 3 ? 2 : 1)}<p>${w == 5 ? '한 번도 못 이기다니. 졌다, 졌어!' : w >= 3 ? '쳇, 다음 장날에는 안 져!' : '이번엔 내가 이겼다! 그래도 네 간식은 맛있더라.'}</p></div>
  ${S.got?.length ? `<div class="tits"><small>받은 칭호</small>${S.got.map(k => `<span class="${S.fresh?.includes(k) ? 'new' : ''}">${TITLES.find(t => t[0] == k)[1]}</span>`).join('')}</div>` : ''}<div class="btns"><button class="main big" data-a="torep">장사 기록 보기</button></div>`); fx('win'); let n = 0; const T = setInterval(() => { if (!$('.finale') || n++ > 26) return clearInterval(T); const e = document.createElement('i'); e.className = 'cf'; e.style.cssText = `left:${Math.random() * 1280}px;background:${['#b23f2b', '#d99a2b', '#f3e6cb', '#3f5f78', '#5f4a88'][n % 5]};animation-duration:${2.4 + Math.random() * 1.8}s`; $('#scr').append(e); setTimeout(() => e.remove(), 4300); }, 130);
}
act.torep = () => { fx('page'); S.phase = 'report'; save(); report(); };
function report() {
  music('lobby'); const L = S.log.filter(Boolean), w = L.filter(l => l.win).length, st = L.reduce((a, l) => a + l.star.filter(Boolean).length, 0), mx = Math.max(...L.flatMap(l => [l.net ?? l.earn, l.rival]), 1), sum = f => L.reduce((a, l) => a + f(l), 0), cr = {}; L.forEach(l => l.crit && (cr[l.crit] = (cr[l.crit] || 0) + 1)); const tc = Object.entries(cr).sort((a, b) => b[1] - a[1])[0], paid = Object.entries(S.paid).sort((a, b) => b[1] - a[1]), met = Object.keys(S.met).map(Number).filter(v => v < 23);
  const ch5 = L.slice(-8);
  screen('report', `<div class="paper"><h2>${S.end ? `끝없는 장날 ${S.end}일` : '나의 닷새 장사 기록'} <span>${w}승 ${L.length - w}패, 별 ${st}개</span></h2><div class="rg">
  <section><h3>날마다 남긴 돈</h3><div class="chart">${ch5.map(l => `<div><span class="bars"><i style="height:${Math.max(0, l.net ?? l.earn) / mx * 100}%"></i><i class="r" style="height:${l.rival / mx * 100}%"></i></span><small>${l.day + 1}일</small></div>`).join('')}</div><p class="lg"><i></i>우리 <i class="r"></i>감투네</p></section>
  <section><h3>내가 쓴 돈은 누구에게 갔을까?</h3><ul class="paid">${paid.map(([k, v]) => `<li>${img('i_' + k)}<span>${MAKER[k]}</span><b>${won(v)}</b></li>`).join('')}${S.paidG ? `<li>${img('t_bell')}<span>저녁 가게 상인</span><b>${won(S.paidG)}</b></li>` : ''}</ul></section>
  <section><h3>내가 고른 것과 포기한 것</h3><ul class="picks">${L.filter(l => l.crit).slice(-6).map(l => `<li><b>${l.day + 1}일</b> 중요한 것은 ${l.crit}. <u>${l.buy ? GOODS[l.buy].n : '아무것도 안 삼'}</u>${l.regret ? `, 아까운 것은 ${l.regret == 'cash' ? '쓴 돈' : GOODS[l.regret].n}` : ''}</li>`).join('')}${S.wish ? `<li><b>끝</b> 중요한 것은 ${S.wc}. <u>${WISH[S.wish].n}</u></li>` : ''}</ul>${tc ? `<p>나는 <b>${tc[0]}</b>${J(tc[0], '을', '를').slice(tc[0].length)} 가장 자주 중요하게 봤어.</p>` : ''}</section>
  <section><h3>손님도 저마다 생산하는 사람이야</h3><div class="kinds">${['n', 'm', 's'].map(g => `<div><span class="kind ${g}">${KIND[g]}</span><div>${met.filter(v => PEOPLE[v].k == g).slice(0, 5).map(v => `<span class="face" title="${PEOPLE[v].job}">${ch(v)}<small>${PEOPLE[v].job}</small></span>`).join('')}</div></div>`).join('')}</div></section></div>
  <p class="talkq"><b>짝과 이야기하기</b> 가장 잘 고른 날은 언제야? 다시 한다면 무엇을 다르게 고를까?</p>
  <div class="row"><button data-a="print">인쇄하기</button><button data-a="home">첫 화면</button>${S.end ? '<button class="main big" data-a="go">새로 장사하기</button>' : '<button class="main big" data-a="endless">끝없는 장날 도전</button>'}</div></div>`);
}
act.print = () => print(); act.endless = () => { fx('buy'); S.phase = 'shop'; S.lost = 0; save(); pop(`<div class="talk">${ch(23, 3)}<div><h2>한 번 더 붙자!</h2><p>이제 날씨도 재료 값도 날마다 달라져. 손님은 점점 늘고, 기다려 주는 시간은 짧아져.</p><p><b>나한테 세 번 지면 끝이야.</b> 며칠이나 버틸까?</p></div></div><div class="row"><button class="main big" data-a="shopgo">도전!</button></div>`); }; act.shopgo = () => { unpop(); nightShop(); };
act.teacher = () => { fx('page'); pop(`<h2>선생님 안내</h2><div class="tch"><p><b>4학년 사회 [4사07-01], [4사07-02]</b><br>자원의 희소성과 합리적 선택, 생산과 소비, 서로 기대어 사는 지역.</p><p><b>시간</b> 닷새를 다 하면 15~20분쯤 걸려요. 날마다 저장되니 나누어 해도 돼요. 닷새를 마치면 누구나 ‘끝없는 장날’을 이어 할 수 있어요.</p>
  <h3>게임에서 겪는 것</h3><ul><li>돈, 수레 칸, 시간이 모두 모자라서 무엇을 포기할지 고릅니다. 딸기 하나로 딸기떡과 딸기우유를 둘 다 만들 수는 없어요.</li><li>이기고 지는 것은 번 돈에서 재료 값을 뺀 ‘남긴 돈’으로 가려요. 많이 사서 남기면 손해예요.</li><li>손님마다 원하는 것과 가진 돈이 달라서, 같은 간식도 누구에게는 좋은 선택이고 누구에게는 아니에요.</li><li>저녁 가게에서는 광고 문구와 써 본 이웃의 말이 다릅니다. 무엇을 중요하게 볼지 정하고, 두 번만 물어보고 골라요.</li><li>셋째 날에는 비 때문에 산길이 막혀 딸기가 못 옵니다. 나르는 일도 생산이라는 것을 봅니다.</li></ul>
  <h3>수업 흐름 (40분)</h3><p>첫째 날 같이 하기 5분, 각자 하기 20분, 마지막 기록을 보며 짝과 이야기하기 10분, 정리 5분.</p><h3>이렇게 물어보세요</h3><ul><li>비가 이틀 올 때 비닐 천막과 천 천막 중 무엇이 나았나요? 하루만 온다면요?</li><li>산 물건 때문에 포기한 것은 무엇이었나요?</li><li>손님은 간식을 살 돈을 어떻게 벌었나요?</li></ul>
  <h3>알아 두실 점</h3><p>값과 손님 수는 게임에 맞게 줄인 숫자예요. 손이 느린 학생은 설정에서 ‘느긋하게 하기’를 켜 주세요. 로그인은 없고 기록은 그 기기에만 남아요.</p></div><div class="row"><button class="main" data-a="x">닫기</button></div>`, 'wide'); };
window.G = { finale, get S() { return S; }, set S(v) { S = v; }, get day() { return day; }, act, get V() { return V; }, pos, hold, up() { held?.up(); held = null; }, rate, route, get cartN() { return cartN; } };
title(); $('#boot')?.remove();
for (const n of ['bg_eve', 'bg_rain', 'table', 'counter', ...DK.map(k => 'd_' + k)]) new Image().src = `assets/${n}.webp`;
