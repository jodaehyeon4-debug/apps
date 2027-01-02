// 이 기기에만 남는 기록(이름은 묻지 않는다)
const K = 'ppyong1', D = () => ({ star: {}, w: {}, prank: {}, set: { bgm: true, sfx: true, lv: 1 }, best: 0, pen: 0, deck: [], seen: {}, forms: {}, intro: 0, end: 0 });
let raw = null; try { raw = JSON.parse(localStorage.getItem(K)); } catch { }
export const S = Object.assign(D(), raw || {}); S.set = { ...D().set, ...S.set };
export const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch { } };
export const reset = () => { const s = S.set; Object.assign(S, D()); S.set = s; save(); };
// 낱말마다 ok 바르게 쓴 횟수, first 한 번에 쓴 횟수, miss 틀린 횟수
export const rec = id => S.w[id] ||= { ok: 0, first: 0, miss: 0 };
export const LV = [0, 2, 5, 9, 14]; export const level = id => { const f = S.w[id]?.first || 0; let n = 1; while (n < 5 && f >= LV[n]) n++; return n; };
export const stars = () => Object.entries(S.star).reduce((a, [k, v]) => a + (+k < 24 ? v : 0), 0), weak = id => { const r = S.w[id]; return !!r && r.miss > 0 && r.miss >= r.first; };
export const PENS = [{ i: 'pencil', n: '노란 연필', d: '처음부터 쓰는 연필이에요.', s: 0 }, { i: 'crayon', n: '색연필', d: '잉크 두 칸을 더 가지고 시작해요.', s: 8 }, { i: 'brush', n: '큰 붓', d: '잉크가 더 빨리 차요.', s: 20 }, { i: 'pen', n: '파란 볼펜', d: '한 번에 맞히면 친구가 훨씬 튼튼해져요.', s: 34 }, { i: 'nib', n: '만년필', d: '네 번만 한 번에 맞혀도 문장 마법을 써요.', s: 50 }];
