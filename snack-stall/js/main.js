import { ING, IK, DISH, DK, WANT, rate, dayOf, GOODS, CRIT, WISH, newGame, slotsOf, priceOf, capOf, used, canMake, Day, offers, feeOf } from './core.js';
import { PEOPLE, KIND, ROUTE, MAKER, HEAD, J } from './people.js';
import { wake, mute, music, fx, snd } from './audio.js';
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
document.addEventListener('pointerdown', e => { wake(); const b = e.target.closest('[data-hold]'); if (b) { e.preventDefault(); held?.up(); held = null; hold[b.dataset.hold]?.(b); } });
for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => { held?.up(); held = null; });
const hold = {};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled || b.getAttribute('aria-disabled') == 'true') return; const [n, ...a] = b.dataset.a.split(':'); act[n]?.(...a, b); });
document.addEventListener('contextmenu', e => { if (e.target.closest('#stage')) e.preventDefault(); });
function screen(cls, html) { cancelAnimationFrame(raf); clearTimeout(tutT); $$('.pop,.toast,.fly', stage).forEach(e => e.remove()); const s = $('#scr'); s.className = cls; s.innerHTML = html; }
function pop(html, cls = '') { const d = document.createElement('div'); d.className = 'pop ' + cls; d.innerHTML = `<div class="card" role="dialog" aria-modal="true">${html}</div>`; stage.append(d); $('.main', d)?.focus({ preventScroll: true }); return d; }
const unpop = () => { $$('.pop', stage).at(-1)?.remove(); }; act.x = () => { fx('back'); unpop(); };
function toast(t, cls = '') { $$('.toast', stage).forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast ' + cls; d.innerHTML = t; stage.append(d); say(d.textContent); setTimeout(() => d.remove(), 2600); }
const top = () => `<div class="corner"><button data-a="menu" aria-label="메뉴">메뉴</button></div>`;
act.menu = () => { fx('tap'); if (day) day.paused = 1; pop(`<h2>잠깐 쉬기</h2><div class="col"><button class="main" data-a="resume">이어서 하기</button><button data-a="sound">소리 ${opt.mute ? '켜기' : '끄기'}</button><button data-a="relax">느긋하게 하기 ${opt.relax ? '끄기' : '켜기'}</button><button data-a="home">첫 화면으로</button></div><p class="small">자판으로는 1~5로 만들고, 스페이스로 꾹 누르고, Q W E R로 손님에게 건네고, F로 고구마를 꺼내요.<br>느긋하게 하기를 켜면 손님이 두 배 넘게 오래 기다려요. 장사하는 중에 바꾸면 다음 날부터 바뀌어요.</p>`); };
act.resume = () => { unpop(); if (day) { day.paused = 0; day.last = 0; } }; act.sound = b => { opt.mute = opt.mute ? 0 : 1; mute(opt.mute); saveOpt(); b.textContent = '소리 ' + (opt.mute ? '켜기' : '끄기'); }; act.relax = b => { opt.relax = opt.relax ? 0 : 1; if (S) { S.relax = opt.relax; if (!day) save(); } saveOpt(); b.textContent = '느긋하게 하기 ' + (opt.relax ? '끄기' : '켜기'); };
act.home = () => { day = null; title(); };

// ── 첫 화면
function title() {
  day = null; S = load().S || null; const best = load().best || 0; music('lobby');
  screen('title', `${img('bg_day', 'bg')}<div class="shade"></div><h1>오늘은 뭘 팔까?</h1><p class="sub">닷새 장날, 건너편 가게를 이겨라!</p>
  <div class="cast">${ch(0, 1)}${ch(7, 0)}${ch(13, 1)}${ch(23, 3)}</div><div class="foods">${DK.map(k => img('d_' + k)).join('')}</div>${img('counter', 'counter')}
  <div class="btns">${S ? `<button class="main big" data-a="cont">이어서 하기 <small>${dayOf(S.day, S.seed).t}</small></button><button class="big" data-a="fresh">처음부터</button>` : `<button class="main big" data-a="go">장사 시작</button>`}</div>
  <div class="corner"><button data-a="teacher">선생님 안내</button><button data-a="menu0">설정</button></div>${best ? `<div class="best">끝없는 장날 최고 기록 ${best}일</div>` : ''}`);
}
act.menu0 = () => { fx('tap'); pop(`<h2>설정</h2><div class="col"><button data-a="sound">소리 ${opt.mute ? '켜기' : '끄기'}</button><button data-a="relax">느긋하게 하기 ${opt.relax ? '끄기' : '켜기'}</button><button class="main" data-a="x">닫기</button></div><p class="small">느긋하게 하기를 켜면 손님이 두 배 넘게 오래 기다려요.</p>`); };
act.go = () => { fx('buy'); S = newGame(Math.random() * 1e6 | 0); S.relax = opt.relax; save(); pop(`<div class="talk">${ch(14, 1)}<div><h2>장터에 온 걸 환영해!</h2><p>나는 옆 가게 다온이야. 닷새 동안 간식 가게를 해 보자. 건너편 감투네보다 많이 벌면 이기는 거야. 저녁마다 자리세도 내야 해.</p><p>돈도, 수레 칸도, 시간도 모자라. <b>다 가질 수는 없으니까 잘 골라야 해.</b></p></div></div><div class="row"><button class="main big" data-a="market">장 보러 가기</button></div>`); };
act.fresh = () => { fx('tap'); pop(`<h2>처음부터 다시 할까?</h2><p>지금까지 한 장사 기록은 지워져.</p><div class="row"><button data-a="x">그만두기</button><button class="main" data-a="go2">처음부터</button></div>`); }; act.go2 = () => { unpop(); act.go(); };
act.cont = () => { fx('buy'); route(); };
const route = () => ({ market, night, shop: nightShop, wish, report })[S.phase]();

// ── 아침 장보기
let cartN = {};
act.market = () => market();
function market() {
  unpop(); music('lobby'); S.phase = 'market'; if (!S.back) S.back = JSON.stringify(S); if (S.cash < 2000 && used(S.stock) < 6) { S.cash = 2000; S.help = 1; } save(); cartN = {}; const D = dayOf(S.day, S.seed); day = null;
  const tent = S.own.canvas || S.own.pretty || S.own.vinyl;
  screen('market', `${img('table', 'bg')}<div class="news"><div class="nh"><b>${D.t}</b><span class="wx ${D.wx}">${D.wn}</span></div>${D.clue.map(([v, t]) => `<div class="clue"><span class="face" style="--h:${HEAD[v]}">${ch(v)}</span><p>${t}</p></div>`).join('')}<div class="goal">감투네 가게가 오늘 <b>${won(D.rival)}</b> 넘게 벌 것 같아. 저녁에는 장터 자리세 <b>${won(feeOf(S.day))}</b>도 내야 해.${D.endless ? `<br><em>지금까지 ${S.lost}번 졌어. 세 번 지면 끝이야.</em>` : ''}${D.wx == 'rain' ? `<br><em>${tent ? '천막이 있어서 비를 막을 수 있어.' : '천막이 없어서 손님이 덜 올 거야.'}</em>` : ''}</div></div>
  <div class="goods">${IK.map(k => { const on = D.ing.includes(k); return `<div class="ing ${on ? '' : 'off'}" data-k="${k}"><button class="pic" data-a="origin:${k}" ${on ? '' : 'disabled'} aria-label="${ING[k].n}, 어디서 왔을까">${img('i_' + k)}<i>${S.jobs.includes(k) ? '만난 곳' : '어디서 왔을까?'}</i></button><b>${ING[k].n}</b><span class="pr ${D.price?.[k] > ING[k].p ? 'up' : D.price?.[k] < ING[k].p ? 'dn' : ''}">${on ? won(priceOf(S, k)) : '내일부터'}</span><div class="cnt"><button data-a="less:${k}" aria-label="${ING[k].n} 빼기" ${on ? '' : 'disabled'}>−</button><output>0</output><button data-a="more:${k}" aria-label="${ING[k].n} 담기" ${on ? '' : 'disabled'}>+</button></div><small class="st"></small></div>`; }).join('')}</div>
  <div class="cartbox"><div class="ch"><b>내 수레</b><span class="sl"></span></div><div class="slots"></div></div>
  <div class="menuinfo"><b>이 재료로 만들 수 있는 간식</b><div class="ds">${D.dish.map(k => `<div class="d" data-d="${k}">${img('d_' + k)}<span>${DISH[k].n}</span><small>${DISH[k].use.map(i => ING[i].n).join('+')}</small><small>${won(DISH[k].p)}</small><b class="n">0</b></div>`).join('')}</div><p class="share"></p></div>
  <div class="purse">${img('i_coin')}<div><small>남은 돈</small><b class="cash"></b></div></div><button class="main big open" data-a="open">장사하러 가기</button>${top()}`); mk();
  if (S.help) { delete S.help; save(); toast('돈이 모자라서 다온이가 2,000원이 되도록 보태 줬어.'); }
  if (D.road && !S.road) road(); else if (S.day == 1 && !S.t2) { S.t2 = 1; save(); pop(`<h2>새 재료가 들어왔어!</h2><div class="row pics">${['berrymilk', 'latte', 'goguma'].map(k => `<figure>${img('d_' + k)}<figcaption>${DISH[k].n}</figcaption></figure>`).join('')}</div><p>군고구마는 화로에 올려 두면 저절로 익어. 너무 오래 두면 타!</p><p>남은 딸기와 우유는 저녁에 상해서 버려야 해. 쌀, 김, 고구마는 내일도 쓸 수 있어.</p><div class="row"><button class="main big" data-a="x">알겠어</button></div>`); }
}
const cost = () => IK.reduce((a, k) => a + (cartN[k] || 0) * priceOf(S, k), 0), have = () => Object.fromEntries(IK.map(k => [k, (S.stock[k] || 0) + (cartN[k] || 0)]));
function mk() {
  const h = have(), sl = slotsOf(S), u = used(h), left = S.cash - cost();
  $$('.ing').forEach(e => { const k = e.dataset.k, n = cartN[k] || 0; $('output', e).textContent = n; $('.st', e).textContent = [S.stock[k] ? `어제 남은 것 ${S.stock[k]}` : '', capOf(S, k) < 12 ? `${capOf(S, k)}개뿐` : ''].filter(Boolean).join(', '); });
  $('.sl').textContent = `${u} / ${sl}칸`; $('.sl').classList.toggle('full', u >= sl); $('.slots').innerHTML = (() => { let o = ''; for (const k of IK) for (let i = 0; i < (h[k] || 0); i++) o += `<span>${img('i_' + k)}</span>`; for (let i = u; i < sl; i++) o += '<span></span>'; return o; })(); $('.slots').classList.toggle('many', sl > 22);
  $$('.ds .d').forEach(e => { const n = canMake(h, e.dataset.d); $('.n', e).textContent = n; e.classList.toggle('zero', !n); }); $('.cash').textContent = won(left);
  const D = dayOf(S.day, S.seed), sh = D.ing.map(k => { const ds = D.dish.filter(d => DISH[d].use.includes(k)), sum = ds.reduce((a, d) => a + canMake(h, d), 0); return ds.length > 1 && sum > h[k] ? [k, ds, sum - h[k]] : 0; }).filter(Boolean).sort((a, b) => b[2] - a[2])[0];
  $('.share').textContent = sh ? `${ING[sh[0]].n} ${h[sh[0]]}개를 ${sh[1].map(d => DISH[d].n).join(', ')}에 나눠 써야 해. 한쪽을 많이 만들면 다른 쪽은 줄어들어.` : '사진을 누르면 재료가 어디서 왔는지 볼 수 있어. 처음 보면 하나를 덤으로 받아!';
}
act.more = k => { const u = used(have()); if (u >= slotsOf(S)) { fx('no'); return toast('수레가 꽉 찼어. 다른 재료를 빼야 담을 수 있어.'); } if (cost() + priceOf(S, k) > S.cash) { fx('no'); return toast('돈이 모자라. 무엇을 포기할까?'); } if ((cartN[k] || 0) >= capOf(S, k)) { fx('no'); return toast(`오늘 장터에 ${J(ING[k].n, '은', '는')} 이것뿐이야.`); } cartN[k] = (cartN[k] || 0) + 1; fx('buy'); mk(); };
act.less = k => { if (!cartN[k]) return; cartN[k]--; fx('back'); mk(); };
act.origin = k => {
  fx('page'); const first = !S.jobs.includes(k), room = used(have()) < slotsOf(S); if (first) { S.jobs.push(k); if (room) S.stock[k] = (S.stock[k] || 0) + 1; save(); mk(); $(`.ing[data-k=${k}] i`).textContent = '만난 곳'; }
  pop(`<h2>${J(ING[k].n, '은', '는')} 어디서 왔을까?</h2><div class="routep">${ROUTE[k].map(([p, t, g]) => `<figure>${img(p)}<figcaption>${t}</figcaption><span class="kind ${g}">${KIND[g]}</span></figure>`).join('<i class="ar"></i>')}</div><p>모두 <b>생산</b>이야. 농사짓기도, 물건 만들기도, 날라 주기도 다 생산에 들어가.</p>${first && room ? `<p class="gift">${img('i_' + k)} 인사했더니 ${J(ING[k].n, '을', '를')} 하나 덤으로 줬어!</p>` : ''}<div class="row"><button class="main big" data-a="x">장보기로</button></div>`, 'wide');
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
  screen('stall ' + D.wx, `${img(D.wx == 'rain' ? 'bg_rain' : 'bg_day', 'bg')}<div class="riv">${ch(23, 0)}<b>감투네 <span></span></b></div>${D.wx == 'rain' ? '<div class="rainfx"></div>' : ''}<div class="custs">${day.slots.map((_, i) => `<div role="button" tabindex="0" class="cust" data-a="cust:${i}" style="left:${(day.slots.length > 3 ? X4 : X3)[i]}px" hidden></div>`).join('')}</div>
  ${aw ? img(aw, 'awn') : ''}${img('counter', 'counter')}
  <div class="hud"><div class="sales"><small>우리 가게</small><b>0원</b></div><div class="race"><i></i><em></em></div><div class="left"><small>남은 손님</small><b></b></div></div><div class="combo"></div>
  <div class="stock">${D.ing.map(k => `<span data-k="${k}">${img('i_' + k)}<b></b></span>`).join('')}</div>
  <div class="dishes">${D.dish.map((k, i) => `<button data-a="cook:${k}" data-k="${k}">${img('d_' + k)}<b>${DISH[k].n}</b><small>${won(DISH[k].p)}</small><i class="n"></i><kbd>${i + 1}</kbd></button>`).join('')}</div>
  ${D.dish.length < 3 ? `<div class="hint">${ch(14, 0)}<p>든든한 것을 찾으면 <b>주먹밥</b>,<br>달콤한 것을 찾으면 <b>딸기떡</b>이야.</p></div>` : ''}<div class="tray"><small>쟁반</small><div class="t3"></div></div>${D.dish.includes('goguma') ? `<div class="ovens n${day.oven.length}">${img('t_brazier', 'bz')}${day.oven.map((_, i) => `<button data-a="oven:${i}" aria-label="화로"></button>`).join('')}</div>` : ''}
  <div class="magp" hidden><button data-a="shoo">${img('t_magpie')}<b>훠이!</b></button></div><div class="cookp" hidden></div>${top()}`);
  V = { sel: 0, cook: null, sig: '' }; ref(); let last = 0; const D0 = day;
  const loop = t => { if (day != D0) return; raf = requestAnimationFrame(loop); if (D0.paused) { last = 0; return; } let dt = last ? Math.min(.1, (t - last) / 1000) : 0; last = t; dt *= window.SPEED || 1; D0.update(dt); cookTick(dt); if (day == D0) frame(); }; raf = requestAnimationFrame(loop);
  if (day.noTent) toast(`천막이 없어서 ${day.noTent}명이 비를 피해 감투네로 갔어.`, 'long'); else if (S.day == 0) { day.paused = 1; pop(`<h2>장사하는 법</h2><ol class="how"><li><b>손님 말풍선</b>을 봐. 원하는 것과 낼 수 있는 돈이 적혀 있어.</li><li>아래에서 <b>간식을 골라 만들어</b>. 만들 때 손맛을 잘 맞추면 덤을 받아.</li><li>다 만들면 <b>손님을 눌러서</b> 건네줘. 연달아 딱 맞게 주면 덤이 점점 커져!</li></ol><p>줄 게 없으면 손님 옆 <b>미안해요</b>를 눌러. 오래 세워 두면 감투네로 가 버려.</p><div class="row"><button class="main big" data-a="resume">문 열기</button></div>`); }
}
const REACT = { 3: ['딱 이거야!', '바로 이 맛이야!', '이걸 찾고 있었어!'], 2: ['응, 괜찮네.', '나쁘지 않아.'], 1: ['음, 이걸 찾은 건 아닌데.', '배고프니까 먹을게.'] }, pick = a => a[Math.random() * a.length | 0];
function bubble(c) { return `<div class="bub"><div class="ws">${c.w.map(w => `<span class="w ${w}">${WANT[w].n}</span>`).join('')}</div><div class="bl"><span class="m">${won(c.b)}까지</span>${c.no ? `<span class="nn">${ING[c.no].n} 못 먹어</span>` : ''}</div><div class="pt"><i></i></div></div>`; }
function onDay(n, e) {
  const el = i => $$('.cust')[i];
  if (n == 'come') { const c = e.c, b = el(e.si); b.hidden = false; b.className = 'cust in'; b.innerHTML = `${bubble(c)}<span class="who">${ch(c.v)}</span><b class="nm">${PEOPLE[c.v].n}</b><span class="sorry" data-a="sorry:${e.si}" role="button" aria-label="미안해요, 줄 게 없어요">미안해요</span>`; b.setAttribute('aria-label', `${PEOPLE[c.v].n}, ${c.w.map(w => WANT[w].n).join(', ')}, ${won(c.b)}까지`); fx('bell'); }
  if (n == 'lost') { const b = el(e.si); b.className = 'cust out r'; setFace(b, e.c.v, 2); $('.bub', b).innerHTML = `<p>${e.why == 'late' ? '너무 오래 걸려. 감투네로 갈래.' : '없구나. 감투네에 가 볼게.'}</p>`; fx('lost'); }
  if (n == 'gone') { el(e.si).hidden = true; el(e.si).innerHTML = ''; }
  if (n == 'oven') { if (e.s == 'done') fx('oven'); if (e.s == 'burnt') fx('burnt'); }
  if (n == 'mag') { const m = $('.magp'); m.hidden = false; fx('mag'); toast(`까치가 ${J(ING[e.k].n, '을', '를')} 노린다! 눌러서 쫓아내.`); }
  if (n == 'steal') { $('.magp').hidden = true; toast(`까치가 ${J(ING[e.k].n, '을', '를')} 물고 갔어!`); fx('shoo'); }
  if (n == 'rip') { $('.awn')?.classList.add('torn'); fx('rip'); toast(`비닐 천막이 찢어졌어! ${e.n ? `손님 ${e.n}명이 돌아갔어.` : ''}`, 'long'); }
  if (n == 'over') { closeDay(); return; } ref();
}
const setFace = (b, v, s) => { const i = $('.who img', b); if (i) i.src = `assets/ch/${v}_${s}.webp`; };
function ref() {
  if (!day) return; const st = S.stock; $$('.stock span').forEach(e => { const n = st[e.dataset.k] || 0; $('b', e).textContent = n; e.classList.toggle('zero', !n); });
  $$('.dishes button').forEach(e => { const n = canMake(st, e.dataset.k); $('.n', e).textContent = n; e.setAttribute('aria-disabled', !day.can(e.dataset.k) || !!V.cook); e.classList.toggle('zero', !n); });
  V.sel = Math.max(0, Math.min(V.sel, day.tray.length - 1)); $('.t3').innerHTML = [0, 1, 2].map(i => { const t = day.tray[i]; return `<button data-a="tray:${i}" class="${t && i == V.sel ? 'sel' : ''} ${t?.q ? 'q' : ''}" ${t ? '' : 'disabled'} aria-label="${t ? DISH[t.k].n : '빈 자리'}">${t ? img('d_' + t.k) : ''}</button>`; }).join('');
  const e = day.sales + day.tips; $('.sales b').textContent = won(e); $('.riv span').textContent = won(day.rival); const m = Math.max(day.D.rival * 1.25, day.rival, e); $('.race i').style.width = e / m * 100 + '%'; $('.race em').style.left = day.rival / m * 100 + '%'; $('.race').classList.toggle('win', e > day.rival); $('.left b').textContent = day.q.length + day.slots.filter(c => c && !c.out).length + '명';
  $('.combo').innerHTML = day.combo > 1 ? `<b>${day.combo}</b>연속 딱!` : '';
}
function frame() {
  day.slots.forEach((c, i) => { if (!c || c.out) return; const b = $$('.cust')[i], r = c.p / day.pat, p = $('.pt i', b); if (p) { p.style.width = r * 100 + '%'; p.className = r < .28 ? 'hot' : r < .55 ? 'mid' : ''; } if (r < .28 && !c.f3) { c.f3 = 1; setFace(b, c.v, 3); b.classList.add('hurry'); } });
  $$('.ovens button').forEach((b, i) => { const o = day.oven[i], s = day.ovenState(o); if (b.dataset.s != s) { b.dataset.s = s; b.className = s; b.innerHTML = s ? img(s == 'raw' ? 'd_goguma_raw' : s == 'done' ? 'd_goguma' : 'd_goguma_burnt') + `<b>${s == 'raw' ? '굽는 중' : s == 'done' ? '꺼내!' : '탔다'}</b><i></i>` : ''; } if (s == 'raw') $('i', b).style.width = o.t / 7 * 100 + '%'; });
}
act.tray = i => { V.sel = +i; fx('tap'); ref(); };
act.sorry = i => { const c = day.slots[i]; if (c && !c.out) day.lose(+i, 'none'); };
act.oven = i => { const r = day.take(+i); if (r == 'done') { fx('done'); V.sel = day.tray.length - 1; } else if (r == 'full') { fx('no'); toast('쟁반이 꽉 찼어. 먼저 손님에게 건네줘.'); } else if (r == 'burnt') { fx('burnt'); toast('탄 고구마를 버렸어.'); } else if (r == 'raw') toast('아직 덜 익었어.'); ref(); };
act.shoo = () => { if (day.shoo()) { fx('shoo'); const m = $('.magp'); m.classList.add('fly2'); setTimeout(() => { m.hidden = true; m.classList.remove('fly2'); }, 450); } };
act.cust = i => {
  const c = day.slots[i]; if (!c || c.out) return; if (!day.tray.length) { fx('no'); return toast('쟁반이 비었어. 먼저 아래에서 간식을 만들어.'); }
  const b = $$('.cust')[i], r = day.serve(V.sel, +i); if (!r) return; if (!r.h) { fx('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); const p = $('.bub', b); p.dataset.o ||= p.innerHTML; const old = p.dataset.o; p.innerHTML = `<p>${r.why == 'money' ? '돈이 모자라서 못 사.' : `${J(ING[c.no].n, '을', '를')} 못 먹어.`}</p><div class="pt"><i></i></div>`; setTimeout(() => { if (day?.slots[i] == c && !c.out) p.innerHTML = old; }, 1300); ref(); return; }
  setFace(b, c.v, r.h == 3 ? 1 : r.h == 2 ? 0 : 2); b.className = 'cust out ' + (r.h == 3 ? 'joy' : ''); const P = PEOPLE[c.v]; $('.bub', b).innerHTML = `<p>${r.h == 3 ? (Math.random() < .6 ? `${pick(REACT[3])} ${P.s}` : pick(REACT[3])) : pick(REACT[r.h])}</p><div class="hs">${'<i></i>'.repeat(r.h)}</div>`; fx('coin', r.combo); if (r.h == 3) c.ot = 2;
  const f = document.createElement('div'); f.className = 'fly'; f.style.left = b.style.left; f.innerHTML = `+${won(r.pay)}${r.tip ? `<small>덤 +${won(r.tip)}</small>` : ''}`; stage.append(f); setTimeout(() => f.remove(), 1300); ref();
};
// 만들기: 누르기(press)와 따르기(pour)
act.cook = k => {
  if (V.cook || !day) return; const d = DISH[k]; if (!canMake(S.stock, k)) { fx('no'); return; } if (d.how == 'oven') { if (!day.start(k)) { fx('no'); return toast('화로에 자리가 없어.'); } fx('press'); ref(); return; } if (!day.start(k)) { fx('no'); return toast('쟁반이 꽉 찼어. 먼저 손님에게 건네줘.'); } fx('tap');
  const p = $('.cookp'), one = d.how == 'press' ? S.own.mould : S.own.mixer; p.hidden = false; const gap = S.relax ? .3 : .2;
  if (d.how == 'press') { V.cook = { k, how: 'press', n: one ? 1 : 3, i: 0, good: 0, t: 0, z: [.5 - gap / 2, .5 + gap / 2] }; p.innerHTML = `<div class="mix">${d.use.map(i => img('i_' + i)).join('')}</div><div class="mid"><h3>${DISH[k].n}</h3><p>초록 칸에서 꾹!</p><div class="bar"><u style="left:${V.cook.z[0] * 100}%;width:${gap * 100}%"></u><i></i></div><div class="dots">${'<i></i>'.repeat(V.cook.n)}</div></div><button class="main big" data-hold="press">꾹!</button>`; }
  else { const z = .62 + Math.random() * .2; V.cook = { k, how: 'pour', lv: one ? z + .04 : 0, z: [z, z + (S.relax ? .16 : .11)], auto: one }; p.innerHTML = `<div class="mix">${d.use.map(i => img('i_' + i)).join('')}</div><div class="mid"><h3>${DISH[k].n}</h3><p>${one ? '믹서가 눈금에 맞춰 줘.' : '초록 눈금에서 손을 떼!'}</p></div><div class="cup ${k}"><i></i><u style="bottom:${z * 100}%;height:${(V.cook.z[1] - z) * 100}%"></u></div><button class="main big" data-hold="pour">${one ? '돌리기' : '따르기'}</button>`; if (one) $('.cup i').style.height = V.cook.lv * 100 + '%'; }
  ref();
};
hold.press = () => { const c = V.cook; if (!c || c.end || c.how != 'press') return; const x = pos(c), g = x >= c.z[0] && x <= c.z[1]; if (g) c.good++; const dd = $$('.dots i')[c.i]; dd.className = g ? 'g' : 'b'; c.i++; const m = $('.mix'); m.classList.remove('sq'); void m.offsetWidth; m.classList.add('sq'); fx(g ? 'good' : 'press'); if (c.i >= c.n) done(c.good >= Math.ceil(c.n * .67)); };
hold.pour = () => { const c = V.cook; if (!c || c.end || c.how != 'pour') return; if (c.auto) { fx('pour'); return done(true); } c.on = 1; held = { up() { c.on = 0; if (!c.end && c.lv >= c.z[0]) done(c.lv <= c.z[1]); } }; };
const pos = c => { const t = c.t * (S.relax ? .65 : .95) % 2; return t < 1 ? t : 2 - t; };
function cookTick(dt) { const c = V?.cook; if (!c || c.end) return; c.t = (c.t || 0) + dt; if (c.how == 'press') { const b = $('.bar i'); if (b) b.style.left = pos(c) * 100 + '%'; } else if (c.on) { c.lv += dt * (S.relax ? .42 : .62); if ((c.ps = (c.ps || 0) + dt) > .11) { c.ps = 0; fx('pour'); } $('.cup i').style.height = Math.min(1, c.lv) * 100 + '%'; if (c.lv >= 1) { c.on = 0; done(false); } } }
function done(q) { const c = V.cook, D0 = day; c.end = 1; const p = $('.cookp'); p.classList.add(q ? 'perfect' : 'soso'); const h = $('h3', p); h.textContent = q ? '딱 좋아!' : '완성!'; $('.mix', p).innerHTML = img('d_' + c.k, 'res on'); setTimeout(() => { if (day != D0) return; p.hidden = true; p.className = 'cookp'; p.innerHTML = ''; V.cook = null; day.finish(c.k, q ? 1 : 0); V.sel = day.tray.length - 1; fx('done'); ref(); }, 380); }
document.addEventListener('keydown', e => { if (e.repeat) return; const P = $('.pop', stage); if (e.key == 'Escape') { if (P && day?.paused) act.resume(); else if (P && $('[data-a=x]', P)) unpop(); return; } if (!day || day.paused || P) return; if (e.key == 'Enter' && e.target.matches?.('.cust')) return act.cust(e.target.dataset.a.split(':')[1]); if (V.cook) { if (e.code == 'Space') { e.preventDefault(); wake(); hold[V.cook.how](); } return; } const n = '12345'.indexOf(e.key), m = 'qwer'.indexOf(e.key.toLowerCase()); if (n >= 0 && day.D.dish[n]) act.cook(day.D.dish[n]); else if (m >= 0 && m < day.slots.length) act.cust(m); else if (e.key == 'f') act.oven(Math.max(0, day.oven.findIndex(o => o && day.ovenState(o) != 'raw'))); });
document.addEventListener('keyup', e => { if (e.code == 'Space') { held?.up(); held = null; } });
document.addEventListener('visibilitychange', () => { if (document.hidden && day && !day.paused && !$('.pop')) act.menu(); });

// ── 저녁
function closeDay() { const D0 = day; const L = day.close(S.spent); S.hold = 0; day = null; S.phase = 'night'; save(); cancelAnimationFrame(raf); fx(L.win ? 'win' : 'lose'); night(); }
function night() {
  music('board3'); const L = S.log[S.day], D = dayOf(S.day, S.seed), hs = L.hearts, wt = Object.entries(L.waste), m = Math.max(L.earn, L.rival, 1), rows = [];
  const miss = L.miss.slice(0, 4);
  screen('night', `${img('bg_eve', 'bg')}<div class="shade"></div><div class="panel"><h2>${D.t} 저녁 <span class="${L.win ? 'w' : 'l'}">${L.win ? '감투네를 이겼다!' : '감투네가 이겼다'}</span></h2>
  <div class="duel"><div><span class="face" style="--h:${HEAD[14]}">${ch(14, L.win ? 1 : 2)}</span><b>우리</b><div class="bar2"><i style="width:${L.earn / m * 100}%"></i></div><b>${won(L.earn)}</b></div><div><span class="face" style="--h:${HEAD[23]}">${ch(23, L.win ? 2 : 1)}</span><b>감투네</b><div class="bar2 r"><i style="width:${L.rival / m * 100}%"></i></div><b>${won(L.rival)}</b></div></div>
  <div class="two"><div class="led"><h3>돈 정산</h3><p><span>간식을 판 돈</span><b>${won(L.sales)}</b></p><p><span>덤으로 받은 돈</span><b>${won(L.tips)}</b></p><p class="minus"><span>오늘 재료 산 돈</span><b>-${won(L.spent)}</b></p><p class="minus"><span>장터 자리세</span><b>-${won(L.fee)}</b></p><p class="sum"><span>오늘 남긴 돈</span><b>${won(L.earn - L.spent - L.fee)}</b></p>${wt.length ? `<p class="bad">${wt.map(([k, n]) => `${ING[k].n} ${n}개`).join(', ')}가 상해서 버렸어. ${won(L.wv)}어치야.</p>` : L.left ? `<p class="bad">팔지 못한 간식이 ${L.left}개 남았어.</p>` : ''}</div>
  <div class="led"><h3>오늘 얻은 별</h3><ul class="stars">${[['감투네보다 많이 벌기'], ['놓친 손님 한 명 이하'], ['재료와 간식 버리지 않기']].map(([t], i) => `<li class="${L.star[i] ? 'on' : ''}"><i></i>${t}</li>`).join('')}</ul>${miss.length ? `<h3>놓친 손님 ${L.miss.length}명</h3><div class="missed">${miss.map(x => `<span><span class="face" style="--h:${HEAD[x.v]}">${ch(x.v, 2)}</span><small>${x.w.map(w => WANT[w].n).join(', ')}<br>${x.why == 'late' ? '오래 기다림' : '줄 게 없었음'}</small></span>`).join('')}</div>` : ''}</div></div>
  <div class="row"><button data-a="retry">이 날 다시 하기</button><button class="main big" data-a="after">${S.day == 4 ? '모은 돈 쓰러 가기' : D.endless && S.lost >= 3 ? '장사 마치기' : '저녁 가게 구경 가기'}</button></div></div>${top()}`);
}
act.retry = () => { const b = S.back; if (!b) return; S = JSON.parse(b); S.back = b; fx('page'); market(); };
act.after = () => {
  fx('tap'); const D = dayOf(S.day, S.seed); if (S.day == 4 && !S.wish) { S.phase = 'wish'; save(); return wish(); }
  if (D.endless && S.lost >= 3) { const n = S.day + 1; if (n > (load().best || 0)) store({ best: n }); S.phase = 'report'; S.end = n; save(); return report(); }
  S.phase = 'shop'; save(); nightShop();
};
let N = null;
function nightShop() {
  music('board3'); const nx = dayOf(S.day + 1, S.seed); S.off ||= offers(S); N = { ask: 2, crit: S.ncrit || null, seen: {} }; save();
  if (!S.off.length) return next(null);
  const f = S.day == 0 ? '내일은 하루 종일 비가 온대.' : S.day == 1 ? '모레까지 날이 맑대. 손님은 날마다 늘고 있어.' : S.day == 2 ? '내일은 볕이 뜨겁대. 손님이 열두 명쯤 온대.' : S.day == 3 ? '내일은 닷새 가운데 마지막 날, 큰 장날이야!' : nx.wx == 'rain' ? `내일 날씨는 ${nx.wn}이래.` : `내일 날씨는 ${nx.wn}. 손님은 ${nx.pool.flat().length}명쯤 온대.`;
  screen('nshop', `${img('bg_eve', 'bg')}<div class="shade"></div><div class="panel"><h2>저녁 가게 <span class="fc">${f}</span></h2><p class="q">물건은 <b>하나만</b> 들고 갈 수 있어. 오늘은 무엇을 가장 먼저 볼까?</p><div class="crit">${CRIT.map(c => `<button data-a="crit:${c}">${c}</button>`).join('')}</div>
  <div class="cards">${S.off.map(k => { const g = GOODS[k]; return `<div class="g" data-g="${k}">${img('t_' + k)}<b>${g.n}</b><span class="pr">${won(g.p)}</span><p class="ad">${g.ad}</p><button class="ask" data-a="ask:${k}">써 본 이웃에게 묻기</button><button class="main buy" data-a="buy:${k}">사기</button></div>`; }).join('')}</div>
  <div class="row foot"><div class="purse">${img('i_coin')}<div><small>가진 돈</small><b>${won(S.cash)}</b></div></div><span class="askn"></span><button class="big" data-a="buy:">안 사고 가기</button></div></div>${top()}`); nref();
}
function nref() { $$('.crit button').forEach(b => { const on = b.textContent == N.crit; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('.cards').classList.toggle('lock', !N.crit); $('.foot>button').disabled = !N.crit; $$('.g').forEach(e => { const k = e.dataset.g, g = GOODS[k]; $('.buy', e).disabled = !N.crit || g.p > S.cash; $('.buy', e).textContent = g.p > S.cash ? '돈이 모자라' : '사기'; $('.ask', e).disabled = !N.crit || !!N.seen[k] || !N.ask; e.classList.toggle('fit', g.tag == N.crit); }); $('.askn').textContent = N.crit ? N.ask ? `가게 문 닫기 전까지 ${N.ask}번 더 물어볼 수 있어.` : '물어볼 시간이 다 됐어.' : '먼저 볼 것을 하나 골라 봐.'; }
act.crit = c => { fx('tap'); N.crit = c; nref(); };
act.ask = k => { N.ask--; N.seen[k] = 1; fx('page'); const e = $(`.g[data-g=${k}] .ad`); e.className = 'ad tr'; e.innerHTML = GOODS[k].tr; nref(); };
act.buy = k => {
  if (k && S.cash < GOODS[k].p) return; const rest = S.cash - (k ? GOODS[k].p : 0); if (k && rest < 2500 && !N.sure) { N.sure = k; fx('no'); return pop(`<h2>내일 재료 살 돈은 남았어?</h2><p>${J(GOODS[k].n, '을', '를')} 사면 ${won(rest)}만 남아. 재료는 보통 3,000원에서 5,000원쯤 들어.</p><div class="row"><button class="main" data-a="nosure">다시 생각하기</button><button data-a="buy2:${k}">그래도 사기</button></div>`); }
  fx(k ? 'coin' : 'page'); N.buy = k || null; if (k) { S.cash -= GOODS[k].p; S.own[k] = 1; S.paidG = (S.paidG || 0) + GOODS[k].p; } const L = S.log[S.day]; L.crit = N.crit; L.buy = N.buy; L.off = S.off; S.phase = 'regret'; const others = S.off.filter(x => x != k); unpop();
  S.phase = 'market'; const cont = () => { }; pop(`<h2>${k ? `${J(GOODS[k].n, '을', '를')} 골랐어!` : '오늘은 돈을 아꼈어!'}</h2><p>하나를 고르면 나머지는 포기하는 거야. <b>포기한 것 중에 무엇이 가장 아까워?</b></p><div class="row pics">${others.map(x => `<button data-a="regret:${x}">${img('t_' + x)}<b>${GOODS[x].n}</b></button>`).join('')}${k ? `<button data-a="regret:cash">${img('i_coin')}<b>${won(GOODS[k].p)}</b></button>` : ''}<button data-a="regret:"><b>아까운 게 없어</b></button></div>`, 'wide'); L.regret = null; next(null, true);
};
act.buy2 = k => { unpop(); act.buy(k); }; act.nosure = () => { N.sure = 0; unpop(); };
act.regret = k => { S.log.at(-1).regret = k || null; fx('tap'); S.back = null; next(null); };
function next(_, quiet) { if (quiet) { S.day++; delete S.off; save(); return; } if (S.off) { S.day++; delete S.off; } S.phase = 'market'; delete S.back; S.back = JSON.stringify(S); save(); market(); }

// ── 마지막 날: 모은 돈 쓰기
function wish() {
  music('board3'); let n = S.log.filter(l => l?.win).length;
  screen('nshop wishs', `${img('bg_eve', 'bg')}<div class="shade"></div><div class="panel"><h2>${n >= 3 ? '으뜸 가게가 됐다!' : '닷새 장사가 끝났다!'} <span class="fc">감투네를 ${n}번 이겼어.</span></h2><p class="q">닷새 동안 <b>${won(S.cash)}</b>을 모았어. 이제 내가 살 차례야. 무엇을 가장 먼저 볼까?</p><div class="crit">${['값', '오래 쓰기', '함께 즐기기', '갖고 싶은 마음'].map(c => `<button data-a="wc:${c}">${c}</button>`).join('')}</div>
  <div class="cards five lock">${Object.entries(WISH).map(([k, w]) => `<div class="g" data-w="${k}">${img('w_' + k)}<b>${w.n}</b><span class="pr">${w.p ? won(w.p) : '0원'}</span><p class="ad">${w.s}</p><button class="main buy" data-a="wb:${k}" disabled>${w.p > S.cash ? '돈이 모자라' : k == 'save' ? '모으기' : '고르기'}</button></div>`).join('')}</div></div>${top()}`);
}
act.wc = (c, b) => { fx('tap'); S.wc = c; $$('.crit button').forEach(e => e.classList.toggle('on', e == b)); $('.cards').classList.remove('lock'); $$('[data-w]').forEach(e => $('.buy', e).disabled = WISH[e.dataset.w].p > S.cash); };
act.wb = k => { fx('win'); S.total = S.cash; S.cash -= WISH[k].p; S.wish = k; S.phase = 'report'; save(); report(); };
function report() {
  music('lobby'); const L = S.log.filter(Boolean), w = L.filter(l => l.win).length, st = L.reduce((a, l) => a + l.star.filter(Boolean).length, 0), mx = Math.max(...L.flatMap(l => [l.earn, l.rival])), sum = f => L.reduce((a, l) => a + f(l), 0), cr = {}; L.forEach(l => l.crit && (cr[l.crit] = (cr[l.crit] || 0) + 1)); const tc = Object.entries(cr).sort((a, b) => b[1] - a[1])[0], paid = Object.entries(S.paid).sort((a, b) => b[1] - a[1]), met = Object.keys(S.met).map(Number).filter(v => v < 23);
  const ch5 = L.slice(-8);
  screen('report', `<div class="paper"><h2>${S.end ? `끝없는 장날 ${S.end}일` : '나의 닷새 장사 기록'} <span>${w}승 ${L.length - w}패, 별 ${st}개</span></h2><div class="rg">
  <section><h3>날마다 번 돈</h3><div class="chart">${ch5.map(l => `<div><span class="bars"><i style="height:${l.earn / mx * 100}%"></i><i class="r" style="height:${l.rival / mx * 100}%"></i></span><small>${l.day + 1}일</small></div>`).join('')}</div><p class="lg"><i></i>우리 <i class="r"></i>감투네</p></section>
  <section><h3>내가 쓴 돈은 누구에게 갔을까?</h3><ul class="paid">${paid.map(([k, v]) => `<li>${img('i_' + k)}<span>${MAKER[k]}</span><b>${won(v)}</b></li>`).join('')}${S.paidG ? `<li>${img('t_bell')}<span>저녁 가게 상인</span><b>${won(S.paidG)}</b></li>` : ''}</ul></section>
  <section><h3>내가 고른 것과 포기한 것</h3><ul class="picks">${L.filter(l => l.crit).slice(-6).map(l => `<li><b>${l.day + 1}일</b> ${l.crit}부터 봤다. <u>${l.buy ? GOODS[l.buy].n : '아무것도 안 삼'}</u>${l.regret ? `, 아까운 것은 ${l.regret == 'cash' ? '쓴 돈' : GOODS[l.regret].n}` : ''}</li>`).join('')}${S.wish ? `<li><b>끝</b> ${S.wc}부터 봤다. <u>${WISH[S.wish].n}</u></li>` : ''}</ul>${tc ? `<p>나는 <b>${tc[0]}</b>${J(tc[0], '을', '를').slice(tc[0].length)} 가장 자주 먼저 봤어.</p>` : ''}</section>
  <section><h3>손님도 저마다 생산하는 사람이야</h3><div class="kinds">${['n', 'm', 's'].map(g => `<div><span class="kind ${g}">${KIND[g]}</span><div>${met.filter(v => PEOPLE[v].k == g).slice(0, 5).map(v => `<span class="face" title="${PEOPLE[v].job}">${ch(v)}<small>${PEOPLE[v].job}</small></span>`).join('')}</div></div>`).join('')}</div></section></div>
  <p class="talkq"><b>짝과 이야기하기</b> 가장 잘 고른 날은 언제야? 다시 한다면 무엇을 다르게 고를까?</p>
  <div class="row"><button data-a="print">인쇄하기</button><button data-a="home">첫 화면</button>${S.end ? '<button class="main big" data-a="go">새로 장사하기</button>' : '<button class="main big" data-a="endless">끝없는 장날 도전</button>'}</div></div>`);
}
act.print = () => print(); act.endless = () => { fx('buy'); S.phase = 'shop'; S.lost = 0; save(); pop(`<div class="talk">${ch(23, 3)}<div><h2>한 번 더 붙자!</h2><p>이제 날씨도 재료 값도 날마다 달라져. 손님은 점점 늘고, 기다려 주는 시간은 짧아져.</p><p><b>나한테 세 번 지면 끝이야.</b> 며칠이나 버틸까?</p></div></div><div class="row"><button class="main big" data-a="shopgo">도전!</button></div>`); }; act.shopgo = () => { unpop(); nightShop(); };
act.teacher = () => { fx('page'); pop(`<h2>선생님 안내</h2><div class="tch"><p><b>4학년 사회 [4사07-01], [4사07-02]</b><br>자원의 희소성과 합리적 선택, 생산과 소비, 서로 기대어 사는 지역.</p><p><b>시간</b> 닷새를 다 하면 15~20분쯤 걸려요. 날마다 저장되니 나누어 해도 돼요. 이긴 사람은 ‘끝없는 장날’로 이어 할 수 있어요.</p>
  <h3>게임에서 겪는 것</h3><ul><li>돈, 수레 칸, 시간이 모두 모자라서 무엇을 포기할지 고릅니다. 딸기 하나로 딸기떡과 딸기우유를 둘 다 만들 수는 없어요.</li><li>손님마다 원하는 것과 가진 돈이 달라서, 같은 간식도 누구에게는 좋은 선택이고 누구에게는 아니에요.</li><li>저녁 가게에서는 광고 문구와 써 본 이웃의 말이 다릅니다. 먼저 볼 기준을 정하고, 두 번만 물어보고 골라요.</li><li>셋째 날에는 산길이 막혀 딸기가 못 옵니다. 나르는 일도 생산이라는 것을 봅니다.</li></ul>
  <h3>수업 흐름 (40분)</h3><p>첫째 날 같이 하기 5분, 각자 하기 20분, 마지막 기록을 보며 짝과 이야기하기 10분, 정리 5분.</p><h3>이렇게 물어보세요</h3><ul><li>가장 싼 물건이 늘 좋은 선택이었나요? 비닐 천막은 어땠나요?</li><li>산 물건 때문에 포기한 것은 무엇이었나요?</li><li>손님은 간식을 살 돈을 어떻게 벌었나요?</li></ul>
  <h3>알아 두실 점</h3><p>값과 손님 수는 게임에 맞게 줄인 숫자예요. 손이 느린 학생은 설정에서 ‘느긋하게 하기’를 켜 주세요. 로그인은 없고 기록은 그 기기에만 남아요.</p></div><div class="row"><button class="main" data-a="x">닫기</button></div>`, 'wide'); };
window.G = { get S() { return S; }, set S(v) { S = v; }, get day() { return day; }, act, get V() { return V; }, pos, hold, up() { held?.up(); held = null; }, rate, route, get cartN() { return cartN; } };
title(); $('#boot')?.remove();
for (const n of ['bg_eve', 'bg_rain', 'table', 'counter', ...DK.map(k => 'd_' + k)]) new Image().src = `assets/${n}.webp`;
