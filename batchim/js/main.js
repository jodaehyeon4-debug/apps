import { STAGES, CHAPTERS, BOSSES, WORDS, BASES, JONGS, JNAME, COLOR, SHOP, split } from './data.js';
import { Battle, endless } from './battle.js';
import { View, club, tile } from './view.js';
import { loadArt, loadBg, picURL, glyph } from './art.js';
import { S, save, reset, learn, weak, opened, starSum } from './save.js';
import { loadVoice, unlock, say, hush, fx, music, vol } from './sound.js';
import { teachLine } from './lines.js';

const ui = document.getElementById('ui'), cv = document.getElementById('cv');
const view = new View(cv);
let battle = null, stage = null, paused = false, chap = 0, log0 = 0, foundNew = [];

const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const show = (el) => { ui.replaceChildren(el); return el; };
const on = (el, sel, fn) => el.querySelectorAll(sel).forEach((b) => b.addEventListener('click', (e) => { unlock(); fx('tap'); fn(b, e); }));
const urls = new Map();
const P = (n, s = 200, dark = false) => { const k = n + s + dark; if (!urls.has(k)) urls.set(k, picURL(n, s, dark)); return urls.get(k); };
const G = (w) => { const W = WORDS[w], k = 'g' + w; if (!urls.has(k)) urls.set(k, glyph(w, W.at, W.jong, 96).toDataURL()); return urls.get(k); };
const plain = (t) => { const k = 'p' + t; if (!urls.has(k)) urls.set(k, glyph(t, -1, '', 96).toDataURL()); return urls.get(k); };
const jt = (j) => `<span class="jt" style="background:${COLOR[j]}">${j}</span>`;
const CROWN = '<svg class="crown" viewBox="0 0 48 36"><path d="M4 32 2 9l12 9L24 3l10 15 12-9-2 23z" fill="#ffd23f" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="24" r="4" fill="#ff5d5d"/></svg>';
const IC = {
  back: '<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>',
  again: '<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M20 2.5v6h-6z" fill="#fff"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="m3 11 9-8 9 8v10h-6v-6H9v6H3z" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  say: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z" fill="#fff"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="6.5" cy="18" r="3.2" fill="#fff"/><circle cx="17.5" cy="16" r="3.2" fill="#fff"/></svg>',
};

// ── 처음 화면
async function boot() {
  const el = show(h(`<div class="full title" style="background-image:url(assets/title.webp)"><div class="logo"><b>뚝딱!</b> 받침 도깨비</div><div class="load"><i></i></div></div>`));
  let n = 0; const step = () => { el.querySelector('i').style.width = Math.min(100, ++n * 20) + '%'; };
  try { await Promise.all([loadArt(step), loadVoice().then(step), loadBg('bg1').then(step)]); }
  catch { el.querySelector('.load').outerHTML = '<div class="play clay" style="font-size:24px">인터넷 연결을 확인하고 다시 열어 주세요</div>'; return; }
  title();
}
function title() {
  battle = null; cv.style.display = 'none';
  const el = show(h(`<div class="full title" style="background-image:url(assets/title.webp)"><div class="logo"><b>뚝딱!</b> 받침 도깨비</div><button class="clay play" aria-label="시작하기">${IC.play.replace('<svg', '<svg width="1em" height="1em"')} 시작</button></div>`));
  on(el, '.play', () => { say('뚝딱! 받침 도깨비!', true); music('map'); chap = Math.min(4, CHAPTERS.findLastIndex((_, c) => opened(c * 5))); if (!S.played) story(INTRO, () => play(0)); else map(); });
}

// ── 이야기. 누르면 다음 장면으로 넘어간다.
const INTRO = [['s1', '도깨비 마을에는, 황금 열매가 열리는 큰 나무가 있어요.'], ['s2', '어느 날, 배고픈 먹깨비들이 몰려왔어요!'], ['s3', '글자 돌에 받침을 넣고 뚝딱 치면, 낱말이 진짜로 나와요!']];
const FEAST = [['s4', '모두 배가 불러요. 도깨비와 먹깨비는 친구가 되었답니다!']];
function story(cuts, done) {
  battle = null; cv.style.display = 'none'; let k = -1, wait = 0;
  const el = show(h(`<div class="full story"><div class="cut"></div><p></p><button class="clay round nx" style="--c:#3f9e6a" aria-label="다음">${IC.next}</button></div>`));
  cuts.forEach(([f]) => { new Image().src = `assets/${f}.webp`; });
  const go = () => { clearTimeout(wait); if (!el.isConnected) return; if (++k >= cuts.length) { hush(); done(); return; } const [f, t] = cuts[k], c = el.querySelector('.cut'), n = c.cloneNode(); n.style.backgroundImage = `url(assets/${f}.webp)`; c.replaceWith(n); el.querySelector('p').textContent = t; say(t, true); if (k < cuts.length - 1) wait = setTimeout(go, 6500); };
  on(el, '.nx', go); go();
}

// ── 지도
function map(quiet) {
  battle = null; cv.style.display = 'none'; music('map'); const C = CHAPTERS[chap]; loadBg(C.bg);
  const now = STAGES.findIndex((s) => opened(s.i) && !S.stars[s.i]);
  const nodes = STAGES.filter((s) => s.ch === chap).map((s) => { const ok = opened(s.i), st = S.stars[s.i] || 0; return `<button class="node ${s.boss ? 'boss' : ''} ${ok ? '' : 'lock'} ${s.i === now ? 'now' : ''}" data-i="${s.i}" aria-label="${s.ch + 1}-${s.no}">${s.boss ? `<img src="${P(BOSSES[s.ch].art + (st ? '_happy' : '_walk'), 260)}" alt="">` : s.no}${st ? `<span class="st">${[1, 2, 3].map((k) => `<i class="star ${k > st ? 'off' : ''}"></i>`).join('')}</span>` : ''}${S.crown[s.i] ? CROWN : ''}</button>`; }).join('');
  const canEnd = opened(5);
  const el = show(h(`<div class="full" style="background-image:url(assets/${C.bg}.webp)">
    <div class="top"><button class="clay round home" style="--c:#8a6bd1" aria-label="처음으로">${IC.map}</button><span class="pill"><i class="star"></i>${starSum()}</span><span class="pill"><i class="coin"></i>${S.coins}</span><span class="sp"></span><button class="clay tch-go" style="--c:#7b8a94;font-size:calc(var(--u)*2.6)">선생님</button></div>
    <div class="chname">${C.name}</div><div class="jongs">${[...C.jongs].map(jt).join('')}</div>
    <div class="nodes">${nodes}</div>
    ${chap ? `<button class="clay round arrow l" aria-label="앞 마을">${IC.back}</button>` : ''}${chap < 4 ? `<button class="clay round arrow r" aria-label="다음 마을">${IC.next}</button>` : ''}
    <div class="menu"><button class="clay book" style="--c:#3f9e6a"><img src="${P('곰')}" alt="">낱말 도감</button><button class="clay shop-go" style="--c:#d9772b"><img src="${P('chest')}" alt="">가게</button><button class="clay night" style="--c:${canEnd ? '#4b57b8' : '#a59c92'}"><img src="${P('달')}" alt="">끝없는 밤${S.endless ? ' ' + S.endless : ''}</button></div></div>`));
  on(el, '.node', (b) => { const i = +b.dataset.i; if (!opened(i)) { say('아직 잠겨 있어!', true); return; } play(i); });
  on(el, '.jt', () => 0); el.querySelectorAll('.jongs .jt').forEach((b) => b.addEventListener('click', () => say(JNAME[b.textContent], true)));
  on(el, '.l', () => { chap--; map(true); }); on(el, '.r', () => { chap++; map(true); });
  on(el, '.home', title); on(el, '.book', book); on(el, '.shop-go', shop); on(el, '.tch-go', teacher);
  on(el, '.night', () => { if (!canEnd) { say('아직 잠겨 있어!', true); return; } let c = 0; while (c < 4 && opened((c + 1) * 5)) c++; begin(endless(c), '끝없는 밤이야!'); });
  if (!quiet) say('가고 싶은 곳을 눌러 봐!');
}

// ── 싸움
function play(i) { const s = STAGES[i]; chap = s.ch; if (s.teach && !(S.stars[i] > 0)) teach(s); else begin(s); }
async function teach(s) {
  cv.style.display = 'none'; hush(); const C = CHAPTERS[s.ch];
  const eq = (w) => { const q = split(w, WORDS[w].at); return `<button data-w="${w}"><img class="p" src="${P(w, 300)}" alt=""><div class="eq"><img class="gl" src="${plain(q.base)}" alt="${q.base}">+${jt(q.jong)}=<img class="gl" src="${G(w)}" alt="${w}"></div></button>`; };
  const el = show(h(`<div class="full" style="background-image:url(assets/${C.bg}.webp)"><div class="dim"><div class="card"><div class="teach">${s.teach.map(eq).join('')}</div><button class="clay go" style="--c:#3f9e6a" aria-label="시작">${IC.play.replace('<svg', '<svg width="1.6em" height="1.2em"')}</button></div></div></div>`));
  const tell = (w) => { el.querySelectorAll('.teach button').forEach((b) => b.classList.toggle('on', b.dataset.w === w)); say([teachLine(w), w], true); };
  on(el, '.teach button', (b) => tell(b.dataset.w)); on(el, '.go', () => { el.gone = 1; begin(s); });
  say('새 받침이야!', true); s.teach.forEach((w, k) => setTimeout(() => { if (!el.gone && el.isConnected) tell(w); }, 1500 + k * 3600));
}
async function begin(s, line) {
  stage = s; paused = false; hush(); await loadBg(CHAPTERS[s.ch].bg);
  battle = new Battle(s, { up: S.up, speed: S.speed, assist: s.endless ? 0 : Math.min(4, S.fails[s.i] || 0), weak: weak() }); log0 = 0; foundNew = []; S.played++; save();
  cv.style.display = 'block'; view.fit(); view.start(battle); view.paused = false; told = {};
  const el = show(h(`<button class="clay round pausebtn" style="--c:#7b8a94" aria-label="잠깐 멈추기">${IC.pause}</button>`)); el.addEventListener('click', pause);
  music(s.boss ? 'boss' : 'bat', [0, 2, -2, 0, 3][s.ch]);
  say(line || (s.boss ? BOSSES[s.ch].cry : s.i === 0 ? '받침을 끌어다가, 글자 밑에 쏙 넣어 봐!' : '먹깨비가 먹고 싶은 걸 만들어 주자!'));
}
view.onCast = (l, k) => {
  const r = battle.cast(l, k); if (!r) { fx('tap'); return; }
  if (r.valid) { if (!S.found[r.word]) { S.found[r.word] = 1; foundNew.push(r.word); } say(r.word, true); if (r.m) r.m.hush = 1; } else say(r.word, true);
  pump();
};
view.onSmash = () => { battle.smash(); pump(); };
let told = {};
const once = (k, t) => { if (!told[k]) { told[k] = 1; say(t); } };
const TELL = { slime: '먹물이다! 눌러서 닦아 줘!', ice: '돌이 꽁꽁 얼었어! 톡톡 눌러서 깨자!', mix: '받침이 뒤죽박죽 섞였어!', charge: '돌진한다! 얼른 먹여 주자!' };
function pump() {
  for (const e of battle.ev.splice(0)) {
    view.event(e);
    if (e.type === 'spawn' && e.m.wants[0]?.mode === 'S') once('S', '소리만 듣고 맞혀 봐!');
    if (TELL[e.type]) once(e.type, TELL[e.type]);
    if (e.type === 'spawn' && e.m.kind === 'm7') once('m7', '황금 꿀꿀이다! 얼른 먹여 주자!');
    if (e.type === 'end') setTimeout(() => battle && battle.over && finish(battle), e.r === 'win' ? 1500 : 1200);
  }
  if (battle.gauge >= 100) once('g', '방망이를 눌러 봐!');
}
let prev = 0;
function loop(t) {
  requestAnimationFrame(loop); const dt = Math.min(0.05, (t - prev) / 1000 || 0); prev = t;
  if (!battle || cv.style.display === 'none') return;
  if (!paused) {
    if (view.tut) { const l = battle.lanes.find((q) => q.target), m = l && battle.mons.find((q) => q.id === l.target); battle.hold = !!m && m.x < 880; } else battle.hold = false;
    battle.step(dt); pump(); view.draw(dt);
  }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && battle && !battle.over && !paused) pause(); });
addEventListener('keydown', (e) => {
  if (!battle || paused || battle.over || cv.style.display === 'none') return; unlock();
  if (e.key >= '1' && e.key <= '9') { const k = +e.key - 1; if (k < battle.tray.length && !battle.wipe(k)) { view.sel = k; fx('grab'); } }
  const l = { q: 0, ㅂ: 0, a: 1, ㅁ: 1, z: 2, ㅋ: 2 }[e.key]; if (l != null && battle.crack(l)) pump(); else if (l != null && view.sel >= 0) { const k = view.sel; view.sel = -1; view.onCast(l, k); }
  if (e.key === ' ') { e.preventDefault(); view.onSmash(); } if (e.key === 'Escape') pause();
});
const SPD = [[0.7, '거북', '천천히!'], [1, '곰', '보통 빠르기!'], [1.35, '범', '빨리빨리!']];
function pause() {
  if (!battle || battle.over || paused) return; paused = view.paused = true; hush(); fx('tap'); music(null);
  const el = h(`<div class="dim"><div class="card"><div class="row">${SPD.map(([v, p]) => `<button class="spd ${S.speed === v ? 'sel' : ''}" data-v="${v}"><img src="${P(p)}" alt=""></button>`).join('')}<button class="clay round mus" style="--c:${S.music ? '#3f9e6a' : '#b9ab98'}" aria-label="음악">${IC.note}</button></div><div class="btns"><button class="clay round m" style="--c:#8a6bd1" aria-label="지도로">${IC.map}</button><button class="clay round a" style="--c:#d9772b" aria-label="다시">${IC.again}</button><button class="clay go" style="--c:#3f9e6a" aria-label="계속하기">${IC.play.replace('<svg', '<svg width="2em" height="1.3em"')}</button></div></div></div>`);
  ui.append(el);
  on(el, '.spd', (b) => { S.speed = +b.dataset.v; battle.speed = S.speed; save(); el.querySelectorAll('.spd').forEach((q) => q.classList.toggle('sel', q === b)); say(SPD.find((q) => q[0] === S.speed)[2], true); });
  on(el, '.mus', (b) => { S.music = S.music ? 0 : 0.5; vol(); save(); b.style.setProperty('--c', S.music ? '#3f9e6a' : '#b9ab98'); });
  on(el, '.m', () => { flush(); map(); }); on(el, '.a', () => { flush(); begin(stage); });
  on(el, '.go', () => { el.remove(); paused = view.paused = false; music(stage.boss ? 'boss' : 'bat', [0, 2, -2, 0, 3][stage.ch]); });
}
function flush() { learn(battle.log.splice(0)); save(); }
function finish(b) {
  if (b !== battle || b.done) return; b.done = 1; paused = true; const log = [...b.log]; flush();
  const win = b.over === 'win', s = b.s; let gain = Math.floor(b.happy / 4) + b.coins, rec = false;
  if (s.endless) { rec = b.happy > S.endless; S.endless = Math.max(S.endless, b.happy); }
  else if (win) { gain += b.stars * 2; S.stars[s.i] = Math.max(S.stars[s.i] || 0, b.stars); S.fails[s.i] = 0; if (b.crown) { if (!S.crown[s.i]) gain += 3; S.crown[s.i] = 1; } } else S.fails[s.i] = (S.fails[s.i] || 0) + 1;
  S.coins += gain; save(); music(null); fx(win || rec ? 'win' : 'lose');
  // 새로 찾은 낱말, 없으면 이번에 헷갈린 낱말을 다시 보여 준다.
  const miss = [...new Set(log.filter((e) => !e.ok).map((e) => e.w))], list = (foundNew.length ? foundNew : miss).slice(0, 5), last = win && s.i === 24;
  const el = h(`<div class="dim"><div class="card" style="min-width:calc(var(--u)*64)">
    ${s.endless ? `<div class="row big"><img src="${P('m1_happy')}" alt="" style="height:calc(var(--u)*12)"><span style="font-size:calc(var(--u)*11)">${b.happy}</span></div>` : win ? `<div class="stars">${[1, 2, 3].map((k) => `<i class="star ${k > b.stars ? 'off' : ''}" style="animation-delay:${k * 0.35}s"></i>`).join('')}${b.crown ? CROWN : ''}</div>` : `<img src="${P('hero_sad', 320)}" alt="" style="height:calc(var(--u)*17)">`}
    ${list.length ? `<div class="found">${list.map((w) => `<div data-w="${w}"><img src="${P(w)}" alt=""><img class="gl" src="${G(w)}" alt="${w}"></div>`).join('')}</div>` : ''}
    <div class="row mid"><i class="coin"></i>+${gain}</div>
    <div class="btns"><button class="clay round m" style="--c:#8a6bd1" aria-label="지도로">${IC.map}</button><button class="clay ${win && !s.endless ? 'round' : ''} a" style="--c:#d9772b" aria-label="다시">${IC.again.replace('<svg', '<svg width="1.7em" height="1.3em"')}</button>${win && s.i < 24 && !s.endless ? `<button class="clay n" style="--c:#3f9e6a" aria-label="다음">${IC.next.replace('<svg', '<svg width="2em" height="1.4em"')}</button>` : ''}</div></div></div>`);
  ui.append(el); if (win && !s.endless) for (let k = 0; k < b.stars; k++) setTimeout(() => fx('star', k), 350 + k * 350);
  say(s.endless ? [rec ? '최고 기록이야!' : '우아, 정말 잘했어!'] : win ? [...(s.boss ? ['냠냠! 배불러! 이제 우리는 친구야!'] : []), b.crown ? '한 번도 안 틀렸어! 왕관을 줄게!' : b.stars === 3 ? '우아, 정말 잘했어!' : '다 막아 냈어!', ...(foundNew.length ? ['새 낱말을 찾았어!', ...list.slice(0, 3)] : [])] : ['괜찮아! 다시 해 보자!', ...list.slice(0, 2)], true);
  on(el, '.found div', (d) => say(d.dataset.w, true)); on(el, '.m', () => { if (last) story(FEAST, ending); else map(); }); on(el, '.a', () => begin(stage)); on(el, '.n', () => { chap = STAGES[s.i + 1].ch; if (STAGES[s.i + 1].no === 1) map(); else play(s.i + 1); });
  if (last) setTimeout(() => el.isConnected && story(FEAST, ending), 6500);
}
function ending() {
  cv.style.display = 'none'; battle = null; music('map', 5); fx('win');
  const el = show(h(`<div class="full" style="background-image:url(assets/bg5.webp)"><div class="logo" style="text-align:center">모두 배불러요!</div><div class="row" style="position:absolute;bottom:14%;width:100%;gap:0;align-items:flex-end">${['m1', 'm2', 'm3'].map((m) => `<img src="${P(m + '_happy', 320)}" alt="" style="height:calc(var(--u)*17)">`).join('')}<img src="${P('hero_cheer', 420)}" alt="" style="height:calc(var(--u)*25)"><img src="${P('boss_happy', 420)}" alt="" style="height:calc(var(--u)*27)">${['m4', 'm6'].map((m) => `<img src="${P(m + '_happy', 320)}" alt="" style="height:calc(var(--u)*17)">`).join('')}</div><button class="clay round m" style="position:absolute;right:3%;bottom:4%;--c:#8a6bd1" aria-label="지도로">${IC.map}</button></div>`));
  say('우아, 정말 잘했어!', true); on(el, '.m', () => map());
}

// ── 낱말 도감
function book() {
  say('낱말 도감이야!', true);
  const by = {}; for (const w in WORDS) (by[WORDS[w].jong] ||= []).push(w);
  const el = show(h(`<div class="page"><div class="top"><button class="clay round bk" style="--c:#8a6bd1" aria-label="지도로">${IC.back}</button><span class="pill" style="font-size:calc(var(--u)*4)">낱말 도감 ${Object.keys(S.found).length} / ${Object.keys(WORDS).length}</span></div><div class="scroll">${[...JONGS].filter((j) => by[j]).map((j) => `<div class="sec">${jt(j)}<div class="grid">${by[j].map((w) => S.found[w] ? `<button class="w" data-w="${w}"><img src="${P(w)}" alt=""><img class="gl" src="${G(w)}" alt="${w}">${S.traced[w] ? '<i class="star"></i>' : ''}</button>` : `<button class="w no"><img src="${P(w, 120, true)}" alt=""></button>`).join('')}</div></div>`).join('')}</div></div>`));
  on(el, '.bk', () => map(true)); el.querySelectorAll('.sec > .jt').forEach((b) => b.addEventListener('click', () => { unlock(); say(JNAME[b.textContent], true); })); on(el, '.w.no', () => say('아직 잠겨 있어!', true)); on(el, '.w:not(.no)', (b) => word(b.dataset.w));
}
function word(w) {
  const W = WORDS[w], el = h(`<div class="dim"><div class="card"><div class="wc"><div><img class="pp" src="${P(w, 400)}" alt=""><div class="eq" style="justify-content:center"><img class="gl" src="${plain(W.base)}" alt="${W.base}" style="height:calc(var(--u)*8)">+${jt(W.jong)}</div></div><canvas class="trace" width="800" height="680"></canvas></div><div class="btns"><button class="clay round s" style="--c:#2f7de1" aria-label="듣기">${IC.say}</button><button class="clay round c" style="--c:#d9772b" aria-label="지우고 다시 쓰기">${IC.again}</button><button class="clay round x" style="--c:#3f9e6a" aria-label="닫기">${IC.back}</button></div></div></div>`);
  ui.append(el); say([w, '손가락으로 따라 써 봐!'], true); trace(el.querySelector('.trace'), w);
  on(el, '.s', () => say([teachLineSafe(w), w], true)); on(el, '.c', () => trace(el.querySelector('.trace'), w)); on(el, '.x', () => { const y = document.querySelector('.scroll').scrollTop; hush(); book(); hush(); document.querySelector('.scroll').scrollTop = y; });
}
const teachLineSafe = (w) => teachLine(w);
// 옅은 글자 위를 손가락으로 따라 쓴다. 글자의 82%를 지나가면 별을 준다.
function trace(c, w) {
  const g = c.getContext('2d'), W = WORDS[w], size = Math.min(520, 700 / w.length), im = glyph(w, W.at, W.jong, size, '#d8cbb8', '#ffc9a8'), x0 = (800 - im.width) / 2, y0 = (680 - im.height) / 2;
  const base = () => { g.clearRect(0, 0, 800, 680); g.strokeStyle = '#f0e2c8'; g.lineWidth = 4; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(400, 20); g.lineTo(400, 660); g.moveTo(20, 340); g.lineTo(780, 340); g.stroke(); g.setLineDash([]); g.drawImage(im, x0, y0); };
  base(); const d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data, pts = [];
  for (let y = 0; y < im.height; y += 14) for (let x = 0; x < im.width; x += 14) if (d[(y * im.width + x) * 4 + 3] > 150) pts.push([x + x0, y + y0, 0]);
  const R = size * 0.075; let hit = 0, len = 0, ink = 0, last = null, done = false;
  const at = (e) => { const r = c.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 800, ((e.clientY - r.top) / r.height) * 680]; };
  c.onpointerdown = (e) => { last = at(e); try { c.setPointerCapture(e.pointerId); } catch { /* */ } };
  c.onpointermove = (e) => {
    if (!last || done) return; const p = at(e), D = Math.hypot(p[0] - last[0], p[1] - last[1]), n = Math.ceil(D / 6) || 1; len += D;
    g.strokeStyle = COLOR[W.jong]; g.lineCap = 'round'; g.lineWidth = size * 0.1; g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke();
    for (let i = 1; i <= n; i++) { const x = last[0] + ((p[0] - last[0]) * i) / n, y = last[1] + ((p[1] - last[1]) * i) / n; let near = false; for (const q of pts) { const a = Math.hypot(q[0] - x, q[1] - y); if (a < R) near = true; if (!q[2] && a < R) { q[2] = 1; hit++; } } if (near) ink += D / n; }
    last = p;
  };
  c.onpointerup = c.onpointercancel = () => {
    last = null; if (done || hit < pts.length * 0.82) return;
    if (ink < len * 0.6) { base(); hit = len = ink = 0; pts.forEach((q) => (q[2] = 0)); return; } // 마구 칠한 것은 지우고 다시
    done = true; if (!S.traced[w]) S.coins++; S.traced[w] = 1; save(); fx('win'); say(['참 잘 썼어!', w], true); g.font = '1px Jua'; g.fillStyle = '#ffd23f'; g.strokeStyle = '#e09a00'; g.lineWidth = 8; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 34 : 76; g.lineTo(700 + Math.cos(a) * r, 100 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
  };
}

// ── 가게
const WHY = { heart: '하트가 하나 더 늘어나!', club: '방망이가 더 빨리 차올라!', slow: '먹깨비가 더 천천히 걸어!', pillow: '방석이 한 번 막아 줘!' };
function shop(quiet) {
  if (quiet !== true) say('도깨비 가게야!', true);
  const el = show(h(`<div class="page"><div class="top"><button class="clay round bk" style="--c:#8a6bd1" aria-label="지도로">${IC.back}</button><span class="pill" style="font-size:calc(var(--u)*4)">도깨비 가게</span><span class="sp"></span><span class="pill"><i class="coin"></i>${S.coins}</span></div><div class="shop">${SHOP.map((q) => { const n = S.up[q.id], c = q.cost[n]; return `<div class="item" data-id="${q.id}">${q.id === 'heart' ? `<img src="${P('heart')}" alt="">` : q.id === 'slow' ? `<img src="${P('m1_dizzy')}" alt="">` : `<canvas width="200" height="200"></canvas>`}<div class="mid">${q.name}</div><div class="dots">${q.cost.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>${c ? `<button class="clay buy" style="--c:${S.coins >= c ? '#3f9e6a' : '#b9ab98'};font-size:calc(var(--u)*3.2)"><i class="coin"></i>${c}</button>` : '<span class="star" style="font-size:calc(var(--u)*6)"></span>'}</div>`; }).join('')}</div></div>`));
  const c1 = el.querySelector('[data-id=club] canvas').getContext('2d'); c1.translate(100, 100); c1.rotate(0.5); club(c1, 0, 0, 180);
  const c2 = el.querySelector('[data-id=pillow] canvas').getContext('2d'); c2.fillStyle = '#d9729f'; c2.beginPath(); c2.roundRect(16, 62, 168, 92, 40); c2.fill(); c2.fillStyle = '#ffc6df'; c2.beginPath(); c2.roundRect(16, 50, 168, 88, 40); c2.fill(); c2.fillStyle = '#fff'; c2.beginPath(); c2.arc(100, 92, 9, 0, 7); c2.fill();
  on(el, '.bk', () => map(true)); el.querySelectorAll('.item').forEach((i) => i.addEventListener('click', (e) => { if (!e.target.closest('.buy')) { unlock(); say(WHY[i.dataset.id], true); } }));
  on(el, '.buy', (b) => { const id = b.closest('.item').dataset.id, q = SHOP.find((x) => x.id === id), c = q.cost[S.up[id]]; if (S.coins < c) { say('금화가 모자라!', true); return; } S.coins -= c; S.up[id]++; save(); fx('coin'); say(['더 튼튼해졌어!', WHY[id]], true); shop(true); });
}

// ── 선생님 화면
function teacher() {
  hush(); const rows = [...JONGS].filter((j) => S.jong[j]).map((j) => { const o = S.jong[j], p = Math.round((o.ok / o.n) * 100), mix = Object.entries(S.mix).filter(([k]) => k[0] === j).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k, n]) => `${k[1]} ${n}번`).join(', '); return `<tr><td><b>${j}</b> ${JNAME[j]}</td><td>${o.n}</td><td><span class="bar ${p < 70 ? 'low' : ''}" style="width:${p}px"></span>${p}%</td><td>${mix || '없음'}</td></tr>`; }).join('');
  const el = show(h(`<div class="page tch"><div class="scroll"><div class="in"><button class="b bk">놀이로 돌아가기</button><h1>선생님 화면</h1>
    <p>1학년 국어의 받침이 있는 글자를 익히는 놀이입니다. 먹깨비가 먹고 싶어 하는 낱말의 그림을 보거나 소리를 듣고, 알맞은 받침을 골라 글자 밑에 끼웁니다. 한 판은 1~3분입니다.</p>
    <h2>이 기기에서 놀이한 기록</h2>${rows ? `<table><tr><th>받침</th><th>만난 횟수</th><th>한 번에 맞힌 비율</th><th>대신 고른 받침</th></tr>${rows}</table><p>도움(받침이 흔들림)을 보고 맞힌 것은 '한 번에 맞힌' 것으로 세지 않습니다. 자주 틀린 받침이 든 낱말은 다음 판에 저절로 더 자주 나옵니다.</p>` : '<p>아직 기록이 없습니다.</p>'}
    <h2>차례</h2><table><tr><th>마을</th><th>새로 배우는 받침</th><th>낱말</th></tr>${CHAPTERS.map((c, i) => `<tr><td>${i + 1}. ${c.name}</td><td>${[...c.jongs].join(' ')}</td><td>${[...new Set(STAGES.filter((s) => s.ch === i).flatMap((s) => s.words))].join(', ')}</td></tr>`).join('')}</table>
    <p>쌍받침과 겹받침(ㄲ, ㅆ, ㄶ 등), 받침 ㅎ은 넣지 않았습니다. 빗·빛, 낫·낮, 입·잎처럼 소리가 같은 낱말은 소리만으로 묻지 않고 그림을 함께 보여 줍니다.</p>
    <h2>수업에서 쓰실 때</h2><p>큰 화면에서는 두 아이가 함께 받침을 끌 수 있습니다(여러 손가락을 함께 알아봅니다). 자판으로도 됩니다. 숫자는 받침 고르기, Q·A·Z는 위·가운데·아래 길, 띄어쓰기는 방망이이고, 언 돌은 Q·A·Z로 깹니다. 잘 맞히면 먹깨비가 점점 빨리, 많이 몰려오고 틀리면 다시 느려집니다. 하트를 하나도 잃지 않고 한 번도 틀리지 않으면 별 위에 왕관을 줍니다. 한 판을 지면 다음에는 먹깨비가 조금 느려지고 도움이 빨리 나옵니다. 멈춤 단추에서 빠르기를 고를 수 있습니다.</p>
    <p>기록은 이 기기의 브라우저에만 남고, 이름이나 개인 정보는 받지 않습니다. 낱말을 읽는 목소리는 컴퓨터로 만든 목소리입니다.</p>
    <h2>설정</h2><button class="b op">${S.open ? '모든 판 열기 끄기' : '모든 판 열기'}</button><button class="b g vo">목소리 ${S.voice ? '끄기' : '켜기'}</button><button class="b g mu">음악 ${S.music ? '끄기' : '켜기'}</button><button class="b g rs">기록을 모두 지우고 처음부터</button></div></div></div>`));
  on(el, '.bk', () => map(true)); on(el, '.op', () => { S.open = !S.open; save(); teacher(); }); on(el, '.vo', () => { S.voice = S.voice ? 0 : 1; vol(); save(); teacher(); }); on(el, '.mu', () => { S.music = S.music ? 0 : 0.5; vol(); save(); teacher(); });
  let sure = 0; on(el, '.rs', (b) => { if (!sure++) { b.textContent = '정말 지우려면 한 번 더 누르세요'; return; } reset(); chap = 0; teacher(); });
}

addEventListener('pointerdown', unlock); addEventListener('contextmenu', (e) => e.preventDefault());
boot(); requestAnimationFrame(loop);
// 시험에서 들여다볼 것들
window.__game = { get battle() { return battle; }, view, S, begin, map, STAGES, endless, get told() { return told; } }; void BASES; void tile;
