// 규칙과 자료. 화면을 모르는 순수한 계산만 둔다(test/bot.mjs가 이 파일로 가상 경기를 돌린다).
export const ING = {
  rice: { n: '쌀', p: 200, keep: 1 }, gim: { n: '김', p: 100, keep: 1 }, berry: { n: '딸기', p: 300, keep: 0 },
  milk: { n: '우유', p: 200, keep: 0 }, potato: { n: '고구마', p: 300, keep: 1 },
};
export const IK = Object.keys(ING);
// fill 든든함, sweet 달콤함(3이 으뜸), temp 1 따뜻함 -1 시원함, taste 화면에 보여 주는 특징
export const DISH = {
  onigiri: { n: '주먹밥', p: 800, use: ['rice', 'gim'], fill: 3, sweet: 0, temp: 0, taste: ['fill'], how: 'press' },
  tteok: { n: '딸기떡', p: 1200, use: ['rice', 'berry'], fill: 2, sweet: 3, temp: 0, taste: ['sweet'], how: 'drop' },
  berrymilk: { n: '딸기우유', p: 1100, use: ['berry', 'milk'], fill: 1, sweet: 3, temp: -1, taste: ['sweet', 'cool'], how: 'pour' },
  latte: { n: '고구마라떼', p: 1100, use: ['potato', 'milk'], fill: 1, sweet: 3, temp: 1, taste: ['sweet', 'warm'], how: 'heat' },
  goguma: { n: '군고구마', p: 700, use: ['potato'], fill: 2, sweet: 2, temp: 1, taste: ['warm'], how: 'oven' },
};
export const DK = Object.keys(DISH);
export const WANT = {
  fill: { n: '든든한 것', f: d => d.fill }, sweet: { n: '달콤한 것', f: d => Math.max(1, d.sweet) }, warm: { n: '따뜻한 것', f: d => d.temp > 0 ? 3 : 1 },
  cool: { n: '시원한 것', f: d => d.temp < 0 ? 3 : 1 }, cheap: { n: '값싼 것', f: d => d.p <= 800 ? 3 : 1 }, potato: { n: '고구마 들어간 것', f: d => d.use.includes('potato') ? 3 : 1 },
};
// 손님 마음: 0 살 수 없음(why에 이유), 1~3 하트
export function rate(k, c) {
  const d = DISH[k]; if (d.p > c.b) return { h: 0, why: 'money' }; if (c.no && d.use.includes(c.no)) return { h: 0, why: 'no' };
  return { h: Math.min(...c.w.map(w => WANT[w].f(d))) };
}
const C = (n, w, b, no) => Array.from({ length: n }, () => ({ w: w.split(' '), b, no }));
export const DAYS = [
  { t: '첫째 날', wx: 'sun', wn: '맑음', ing: ['rice', 'gim', 'berry'], dish: ['onigiri', 'tteok'], pool: [C(5, 'fill', 1000), C(3, 'sweet', 1500)], len: 74, pat: 36, slots: 3, rival: 2600, mag: 0,
    clue: [[16, '오늘 우리 반 다섯 명이 소풍을 가. 많이 걸으니까 든든한 걸 사 줄 거야.'], [0, '소풍 가는 애들 용돈은 1,000원이래.'], [7, '떡 좋아하는 이웃 셋이 온다던데. 달콤한 걸 찾을 거야.']] },
  { t: '둘째 날', wx: 'rain', wn: '비, 추움', ing: IK, dish: DK, pool: [C(4, 'warm', 1200), C(2, 'warm cheap', 800), C(1, 'warm', 1200, 'milk'), C(2, 'sweet', 1500), C(1, 'fill', 900)], len: 92, pat: 34, slots: 3, rival: 3600, mag: 1, sp: [1, 0],
    clue: [[5, '하루 종일 비가 와. 손이 시려서 다들 따뜻한 것부터 찾을걸.'], [17, '우유를 못 먹는 손님도 있어. 그런 손님한테는 군고구마가 좋아.'], [1, '비 오는 날에도 달콤한 걸 찾는 손님은 두 명쯤 있더라.']] },
  { t: '셋째 날', wx: 'rain', wn: '이틀째 비', ing: IK, dish: DK, price: { berry: 600 }, stock: { berry: 3 }, road: 1, pool: [C(3, 'fill', 1000), C(3, 'sweet', 1300), C(2, 'warm sweet', 1200), C(2, 'warm cheap', 900), C(1, 'cool', 1500)], len: 98, pat: 31, slots: 4, rival: 4300, mag: 1, sp: [1, 1],
    clue: [[11, '비가 이틀째 와서 산길이 막혔어. 딸기가 거의 안 들어왔고 값도 두 배야.'], [7, '달콤한 게 꼭 딸기여야 하는 건 아니지. 고구마라떼도 달잖아.'], [16, '오늘은 체육관에서 체육 대회를 해. 든든한 걸 찾는 애가 셋은 돼.']] },
  { t: '넷째 날', wx: 'sun', wn: '볕이 뜨거움', ing: IK, dish: DK, price: { berry: 200 }, pool: [C(4, 'cool', 1300), C(3, 'potato', 1200), C(3, 'fill', 1000), C(2, 'sweet', 1500, 'milk')], len: 102, pat: 29, slots: 4, rival: 6800, mag: 2, sp: [1, 2], sale: 1,
    clue: [[4, '볕이 뜨거워서 시원한 걸 찾는 손님이 많겠어.'], [18, '딸기 마을 사람 셋이 놀러 와. 자기 마을에 없는 고구마를 먹고 싶대.'], [11, '길을 고쳤어! 딸기가 듬뿍 들어와서 오늘은 값이 싸.']] },
  { t: '큰 장날', wx: 'sun', wn: '맑음', ing: IK, dish: DK, pool: [C(4, 'fill', 1000), C(2, 'cheap', 800), C(3, 'sweet', 1500), C(2, 'warm sweet', 1200), C(2, 'cool', 1400), C(2, 'warm', 1200)], len: 118, pat: 27, slots: 4, rival: 8800, mag: 2, sp: [2, 2], sale: 1,
    clue: [[8, '온 마을이 다 와. 찾는 것도 저마다 달라!'], [13, '전부 다 만들 재료는 수레에 안 들어가. 무엇을 뺄지 정해야 해.'], [23, '오늘은 내가 이긴다. 한눈팔면 네 손님은 다 우리 가게로 온다!']] },
];
// 끝없는 장날에 돌아가며 생기는 일
const EV = [
  { wn: '눈, 추움', wx: 'rain', big: 'warm', s: '눈이 와서 따뜻한 것을 찾는 손님이 많아.', price: {} }, { wn: '볕이 뜨거움', wx: 'sun', big: 'cool', s: '더워서 시원한 것을 찾는 손님이 많아.', price: { milk: 300 }, s2: '우유를 찾는 가게가 많아서 우유 값이 올랐어.' },
  { wn: '맑음', wx: 'sun', big: 'fill', s: '운동회 날이야. 든든한 것을 찾는 손님이 많아.', price: { rice: 300 }, s2: '쌀을 찾는 가게가 많아서 쌀값이 올랐어.' }, { wn: '맑음', wx: 'sun', big: 'sweet', s: '아이들 잔칫날이야. 달콤한 것을 찾는 손님이 많아.', price: { berry: 400 }, s2: '딸기를 찾는 가게가 많아서 딸기 값이 올랐어.' },
  { wn: '흐림', wx: 'sun', big: 'cheap', s: '용돈 받는 날 바로 전이야. 값싼 것을 찾는 손님이 많아.', price: { potato: 200 }, s2: '고구마가 많이 나와서 고구마 값이 내렸어.' }, { wn: '비', wx: 'rain', big: 'warm', s: '비가 와서 따뜻한 것을 찾는 손님이 많아.', price: { berry: 600 }, stock: { berry: 3 }, s2: '산길이 막혀서 딸기는 세 개뿐이야.' },
];
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const SPEC = { fill: ['fill', 1000], sweet: ['sweet', 1500], warm: ['warm', 1200], cool: ['cool', 1300], cheap: ['cheap', 800] };
export function dayOf(i, seed = 1) {
  if (i < 5) return DAYS[i];
  const r = rng(seed * 131 + i * 977), e = EV[r() * EV.length | 0], n = Math.min(18, 11 + (i - 5)), big = Math.round(n * .45), pool = [C(big, ...SPEC[e.big])], etc = Object.keys(SPEC).filter(k => k != e.big);
  for (let k = big; k < n; k++) pool.push(C(1, ...SPEC[etc[r() * etc.length | 0]]));
  return { t: `장사 ${i + 1}일째`, wx: e.wx, wn: e.wn, ing: IK, dish: DK, price: e.price, stock: e.stock, pool, len: 60 + n * 3.6, pat: Math.max(15, 27 - (i - 4) * 1.1), slots: 4, sp: [2, 2], sale: 1, rival: Math.round((n * 560 + 1000 + Math.min(12, i - 5) * 260) / 100) * 100, mag: 2, endless: 1, clue: [[8, e.s], [11, e.s2 || '재료 값은 어제와 비슷해.'], [23, `손님을 세 번 뺏기면 네 장사는 끝이다! 오늘 손님은 ${n}명이야.`]] };
}
// 가게 물건: ad 광고 문구, tr 써 본 이웃의 말, tag 이 물건이 잘 맞는 기준
export const GOODS = {
  vinyl: { n: '비닐 천막', p: 600, ad: '비가 와도 끄떡없어요!', tr: '싸긴 한데 비 오는 날 하루를 못 버티고 찢어졌어. 비가 또 오면 새로 사야 해.', tag: '값' },
  canvas: { n: '천 천막', p: 1800, ad: '손으로 꿰맨 두꺼운 천', tr: '비를 여러 번 맞아도 멀쩡해. 지금도 쓰고 있어.', tag: '튼튼함' },
  pretty: { n: '딸기 무늬 천막', p: 3600, ad: '모두가 돌아보는 예쁜 천막', tr: '튼튼하고, 예쁘다고 돈을 더 주는 손님이 많아. 대신 재료 살 돈이 빠듯해지더라.', tag: '모양' },
  mould: { n: '주먹밥 틀', p: 900, ad: '꾹 한 번이면 완성!', tr: '주먹밥은 꾹 한 번이면 되고, 딸기떡은 딸기가 가운데에 딱 멈춰. 음료에는 못 써.', tag: '쓸모' },
  mixer: { n: '자동 믹서', p: 1600, ad: '음료 가게의 필수품', tr: '딸기우유랑 라떼가 한 번 눌러서 딱 맞게 나와. 음료를 안 팔면 쓸 일이 없어.', tag: '쓸모' },
  brazier2: { n: '두 칸 화로', p: 1200, ad: '두 개씩 구워요', tr: '고구마 두 개를 같이 구우니까 추운 날에 편해.', tag: '쓸모' },
  chair: { n: '기다림 의자', p: 1200, ad: '앉으면 마음도 느긋', tr: '앉아서 기다리니까 손님이 훨씬 오래 기다려 줘.', tag: '쓸모' },
  flyer: { n: '전단지 한 묶음', p: 700, ad: '손님이 두 배로 늘어요!', tr: '두 배는 무슨, 다음 날 손님이 두 명 더 왔어. 하루 쓰면 끝이야.', tag: '값', once: 1 },
  bell: { n: '놋쇠 종', p: 1500, ad: '멀리멀리 울려요', tr: '종소리를 듣고 날마다 한 명씩 더 와. 오래 쓸수록 이득이야.', tag: '튼튼함' },
  shelf: { n: '작은 선반', p: 700, ad: '작지만 알차요', tr: '수레에 네 칸이 더 생겨. 쭉 쓸 수 있어.', tag: '값' },
  cart: { n: '큰 수레', p: 2600, ad: '여덟 칸이나 더!', tr: '여덟 칸이 더 생겨. 오래 장사할 거면 좋지만 값이 세.', tag: '튼튼함' },
  rent: { n: '빌린 수레', p: 800, ad: '필요한 날만 빌리세요', tr: '내일 하루만 여덟 칸이 더 생겨. 저녁에는 돌려줘야 해.', tag: '값', once: 1 },
  icebox: { n: '얼음 상자', p: 1300, ad: '언제나 갓 딴 그대로', tr: '남은 딸기랑 우유가 다음 날까지 안 상해. 남기지 않으면 쓸 일이 없어.', tag: '쓸모' },
  scare: { n: '허수아비', p: 600, ad: '새들이 벌벌 떨어요', tr: '까치가 정말 안 와. 다 만든 간식을 물고 가는 일이 없어져.', tag: '쓸모' },
  sign: { n: '반짝 간판', p: 1300, ad: '손님이 줄을 서요!', tr: '손님 수는 그대로야. 그래도 보기 좋다고 돈을 조금 더 주더라.', tag: '모양' },
};
export const SHOPS = [['vinyl', 'canvas', 'pretty', 'mould'], ['vinyl', 'shelf', 'mixer', 'brazier2', 'bell'], ['cart', 'chair', 'sign', 'icebox'], ['rent', 'scare', 'flyer', 'chair', 'brazier2']];
export const CRIT = ['값', '튼튼함', '쓸모', '모양'];
export const WISH = {
  used: { n: '중고 자전거', p: 11000, s: '긁힌 자국은 있어도 잘 달려요.' }, bike: { n: '새 자전거', p: 20000, s: '바구니까지 달린 새것이에요.' }, feast: { n: '이웃 잔치', p: 8000, s: '도와준 이웃을 모두 불러요.' },
  books: { n: '책 세 권', p: 5000, s: '두고두고 여러 번 읽어요.' }, save: { n: '모아 두기', p: 0, s: '지금은 사지 않고 다음에 써요.' },
};
export const feeOf = i => i < 5 ? 2000 + i * 1000 : 6000 + (i - 4) * 400;
export const newGame = seed => ({ v: 1, seed, day: 0, phase: 'market', cash: 3000, stock: {}, own: {}, log: [], paid: {}, jobs: [], met: {}, lost: 0, relax: 0 });
export const slotsOf = S => 24 + (S.own.shelf ? 4 : 0) + (S.own.cart ? 8 : 0) + (S.own.rent ? 8 : 0);
export const priceOf = (S, k) => dayOf(S.day, S.seed).price?.[k] ?? ING[k].p;
export const capOf = (S, k) => dayOf(S.day, S.seed).stock?.[k] ?? 12;
export const used = st => IK.reduce((a, k) => a + (st[k] || 0), 0);
// 가진 돈과 재료로 간식을 하나라도 만들 수 있을까
export const canAny = S => dayOf(S.day, S.seed).dish.some(d => DISH[d].use.reduce((a, i) => a + (S.stock[i] ? 0 : priceOf(S, i)), 0) <= S.cash);
export const canMake = (st, k) => Math.min(...DISH[k].use.map(i => st[i] || 0));
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
// 하루 장사
export class Day {
  constructor(S, on = () => { }) {
    this.S = S; this.on = on; const D = this.D = dayOf(S.day, S.seed), o = S.own, r = this.r = rng(S.seed + S.day * 7919 + (S.re || 0) * 31);
    let q = shuffle(D.pool.flat().map(c => ({ ...c })), r); const tent = o.canvas || o.pretty;
    let more = (o.flyer ? 2 : 0) + (o.bell ? 1 : 0); while (more-- > 0) q.push({ ...q[r() * D.pool.flat().length | 0] });
    this.noTent = 0; if (D.wx == 'rain' && !tent && !o.vinyl) { const n = Math.ceil(q.length * .7); this.noTent = q.length - n; q = q.slice(0, n); }
    const sp = D.sp || [0, 0], ix = shuffle(q.map((_, i) => i).slice(1), r); ix.slice(0, sp[0]).forEach(i => q[i].rush = 1); ix.slice(sp[0], sp[0] + sp[1]).forEach(i => { q[i].two = 1; q[i].left = 2; });
    if (S.day == 0 && !S.log.length) { const i = q.findIndex(c => c.w[0] == 'fill'); [q[0], q[i]] = [q[i], q[0]]; }
    const who = shuffle(Array.from({ length: 23 }, (_, i) => i), r), gap = D.len / q.length; q.forEach((c, i) => { c.v = who[i % 23]; c.at = i ? 1 + gap * (i - .3 + r() * .5) : .6; c.id = i; });
    this.extra = 0; this.came = 0; this.q = q; this.total = q.length; this.t = 0; this.pat = D.pat * (o.chair ? 1.4 : 1) * (S.relax ? 2.2 : 1); this.slots = Array(D.slots).fill(null); this.tray = []; this.oven = Array(o.brazier2 ? 2 : 1).fill(null);
    this.extra += this.noTent * 200; this.sales = 0; this.tips = 0; this.combo = 0; this.best = 0; this.sold = {}; this.hearts = [0, 0, 0, 0]; this.miss = [];  this.stolen = 0; this.burnt = 0; this.over = false; this.rip = D.wx == 'rain' && o.vinyl && !tent ? D.len * .62 : 0;
    this.saleAt = D.sale ? D.len * (.35 + r() * .2) : 0; this.sale = 0; this.sampled = 0; this.fans = 0; this.cost = S.spent || 0; this.mag = null; this.mags = o.scare ? [] : Array.from({ length: D.mag }, (_, i) => D.len * (.25 + .4 * i + r() * .2));
  }
  // 감투네도 손님을 받을 때마다 조금씩 번다
  get rival() { return Math.round(this.D.rival * Math.min(1, this.came / Math.max(1, this.total - (this.torn || 0))) / 50) * 50 + this.extra; }
  // 겨루는 돈: 번 돈에서 오늘 재료 값을 뺀 것
  get left() { return this.sales + this.tips - this.cost; }
  get full() { return this.tray.length + this.hold >= 3; } hold = 0;
  can(k) { return this.D.dish.includes(k) && canMake(this.S.stock, k) > 0 && (DISH[k].how == 'oven' ? this.oven.includes(null) : !this.full); }
  start(k) { if (!this.can(k)) return false; DISH[k].use.forEach(i => this.S.stock[i]--); if (DISH[k].how == 'oven') this.oven[this.oven.indexOf(null)] = { t: 0 }; else this.hold = 1; return true; }
  finish(k, q) { this.hold = 0; this.tray.push({ k, q }); }
  // 화로: 7초에 익고 16초에 탄다
  ovenState(o) { return !o ? '' : o.t < 7 ? 'raw' : o.t < (this.S.relax ? 30 : 16) ? 'done' : 'burnt'; }
  take(i) { const o = this.oven[i], s = this.ovenState(o); if (s == 'burnt') { this.oven[i] = null; this.burnt++; return 'burnt'; } if (s == 'done') { if (this.full) return 'full'; this.oven[i] = null; this.tray.push({ k: 'goguma', q: o.t < 11 ? 1 : 0 }); return 'done'; } return s; }
  serve(ti, si) {
    const it = this.tray[ti], c = this.slots[si]; if (!it || !c || c.out) return null; const r = rate(it.k, c); if (!r.h) { c.p = Math.max(1, c.p - c.m * .12); this.combo = 0; return { ...r, c }; }
    this.tray.splice(ti, 1); const fast = c.p / c.m > .55; this.combo = r.h == 3 ? this.combo + 1 : 0; this.best = Math.max(this.best, this.combo);
    const o = this.S.own; let tip = 0; if (r.h == 3) tip = (it.q ? 100 + (fast ? 50 : 0) + Math.min(5, this.combo - 1) * 50 : 0) + (o.sign ? 100 : 0) + (o.pretty ? 100 : 0); if (c.rush && r.h >= 2) tip += 300; if (this.fans && r.h >= 2) { this.fans--; tip += 300; }
    const pay = r.h == 1 ? DISH[it.k].p / 2 : DISH[it.k].p; this.sales += pay; this.tips += tip; this.hearts[r.h]++; this.sold[it.k] = (this.sold[it.k] || 0) + 1; this.S.met[c.v] = 1; const more = c.two && --c.left > 0; if (more) c.p = Math.max(c.p, c.m * .8); else this.leave(si, 'ok'); return { ...r, c, pay, tip, combo: this.combo, k: it.k, more };
  }
  lose(si, why) { const c = this.slots[si]; if (!c || c.out) return; if (!c.two || c.left == 2) { this.miss.push({ v: c.v, w: c.w, no: c.no, b: c.b, why }); this.extra += 300; } if (why == 'late') this.combo = 0; this.leave(si, why); this.on('lost', { c, si, why }); }
  leave(si, how) { const c = this.slots[si]; c.out = how; c.ot = 1.5; }
  // 감투네 반값 행사: 간식 하나를 시식으로 내놓으면 끝난다
  sample(ti) { if (this.sale <= 0 || !this.tray[ti]) return false; this.tray.splice(ti, 1); this.sale = 0; this.sampled++; this.fans = 3; this.slots.forEach(c => { if (c && !c.out) c.p = Math.min(c.m, c.p + c.m * .3); }); return true; }
  update(dt) {
    if (this.over) return; if (this.frozen) { if (!this.slots.some(Boolean) && this.q.length) { const c = this.q.shift(); this.came++; c.p = c.m = this.pat; this.slots[0] = c; this.on('come', { c, si: 0 }); } this.oven.forEach(o => { if (o) o.t += dt; }); this.slots.forEach((c, i) => { if (c?.out && (c.ot -= dt) <= 0) { this.slots[i] = null; this.on('gone', { si: i }); this.frozen = 0; } }); return; } this.t += dt;
    if (this.saleAt && this.t > this.saleAt && this.slots.some(c => c && !c.out)) { this.saleAt = 0; this.sale = 12; this.on('sale', {}); } if (this.sale > 0) { this.sale -= dt; if (this.sale <= 0) this.on('saleend', {}); } const wait = this.slots.some(c => c && !c.out);
    if (this.rip && this.t > this.rip) { this.rip = 0; const n = Math.ceil(this.q.length * .5); this.torn = n; this.q.splice(this.q.length - n, n).forEach(c => this.extra += 400); this.on('rip', { n }); }
    if (!wait && this.q.length && this.q[0].at > this.t + .8) { const d = this.q[0].at - this.t - .8; this.q.forEach(c => c.at -= d); }
    if (this.q.length && this.q[0].at <= this.t) { const f = this.slots.map((c, i) => c ? -1 : i).filter(i => i >= 0); if (f.length) { const c = this.q.shift(), si = f[0]; this.came++; c.p = c.m = this.pat * (c.rush ? .6 : 1); this.slots[si] = c; this.on('come', { c, si }); } }
    this.slots.forEach((c, i) => { if (!c) return; if (c.out) { c.ot -= dt; if (c.ot <= 0) { this.slots[i] = null; this.on('gone', { si: i }); } return; } c.p -= dt * (this.sale > 0 ? 1.9 : 1); if (c.p <= 0) this.lose(i, 'late'); });
    this.oven.forEach((o, i) => { if (!o) return; const a = this.ovenState(o); o.t += dt; const b = this.ovenState(o); if (a != b) this.on('oven', { i, s: b }); });
    if (this.mags.length && this.t > this.mags[0]) { this.mags.shift(); const k = this.tray.length ? 'tray' : ['berry', 'potato', 'rice'].find(k => this.S.stock[k] > 0); if (k) { this.mag = { k, t: 6 }; this.on('mag', this.mag); } }
    if (this.mag) { this.mag.t -= dt; if (this.mag.t <= 0) { let k = this.mag.k, d = null; if (k == 'tray') { d = this.tray.shift(); if (d) this.stolen++; } else if (this.S.stock[k] > 0) { this.S.stock[k]--; this.stolen++; } this.mag = null; this.on('steal', { k, d: d?.k }); } }
    if (!this.q.length && this.slots.every(c => !c)) { this.over = true; this.on('over', {}); }
  }
  shoo() { if (!this.mag) return false; this.mag = null; return true; }
  // 저녁 정산. S를 바꾸고 기록 한 줄을 돌려준다
  close(spent) {
    const S = this.S, o = S.own, earn = this.sales + this.tips, net = earn - spent; const fee = feeOf(S.day), debt = S.debt || 0; S.cash = Math.max(0, S.cash + earn - fee - debt); delete S.debt; const waste = {}; let wv = 0;
    for (const k of IK) if (!ING[k].keep && !o.icebox && S.stock[k] > 0) { waste[k] = S.stock[k]; wv += S.stock[k] * priceOf(S, k); S.stock[k] = 0; }
    const win = net > this.rival, late = this.miss.length, star = [win, late <= 1, wv == 0 && !this.tray.length && !this.burnt];
    if (this.D.wx == 'rain') delete o.vinyl; delete o.flyer; delete o.rent; if (this.D.endless && !win) S.lost++;
    const L = { day: S.day, spent, sales: this.sales, tips: this.tips, fee, debt, earn, net, rival: this.rival, win, star, waste, wv, left: this.tray.length, burnt: this.burnt, miss: this.miss, hearts: this.hearts, sold: this.sold, best: this.best, total: this.total, noTent: this.noTent, torn: this.torn || 0, stolen: this.stolen }; S.log[S.day] = L; return L;
  }
}
export function offers(S) {
  if (S.day < 4) return SHOPS[S.day].filter(k => !S.own[k] && !(k == 'vinyl' && (S.own.canvas || S.own.pretty))).slice(0, 4); const r = rng(S.seed + S.day * 31), a = shuffle(Object.keys(GOODS).filter(k => !S.own[k] && !(k == 'vinyl' && (S.own.canvas || S.own.pretty)) && !(k == 'canvas' && S.own.pretty)), r); return a.slice(0, 4);
}

// 칭호: 닷새를 마치면 해낸 것을 모은다
export const TITLES = [
  ['full', '닷새 모두 이긴 가게', '감투네를 다섯 번 이기기', (S, L) => L.filter(l => l.win).length == 5], ['clean', '버리지 않는 가게', '재료와 간식을 하나도 안 버린 날 네 번', (S, L) => L.filter(l => l.star[2]).length >= 4],
  ['combo', '번개손', '열두 번 연달아 딱 맞게 주기', (S, L) => L.some(l => l.best >= 12)], ['kind', '아무도 안 돌려보내는 가게', '놓친 손님 없는 날 세 번', (S, L) => L.filter(l => !l.miss.length).length >= 3],
  ['ask', '꼼꼼한 소비자', '물건 이야기를 여덟 번 묻기', S => (S.asks || 0) >= 8], ['maker', '생산자의 친구', '재료 다섯 가지가 온 길을 모두 보기', S => S.jobs.length >= 5],
  ['thrift', '알뜰한 주인', '살 수 있는데도 안 산 저녁이 두 번', (S, L) => L.filter(l => l.crit && !l.buy && l.could).length >= 2], ['rich', '큰손', '마지막 날까지 20,000원 모으기', S => (S.total || 0) >= 20000],
];
export const titlesOf = S => { const L = S.log.slice(0, 5).filter(Boolean); return TITLES.filter(t => t[3](S, L)).map(t => t[0]); };
