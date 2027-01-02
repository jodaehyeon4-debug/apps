// 이 기기에만 남는 기록. 이름이나 개인 정보는 받지 않는다.
const KEY = 'batchim.v1';
const fresh = () => ({ stars: {}, crown: {}, coins: 0, up: { heart: 0, club: 0, slow: 0, pillow: 0 }, found: {}, traced: {}, jong: {}, mix: {}, speed: 1, club: 'club1', clubs: ['club1'], fx: 1, music: 0.5, voice: 1, open: false, endless: 0, fails: {}, played: 0 });
export let S = fresh();
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) S = { ...S, ...o, up: { ...S.up, ...o.up } }; } catch { /* 저장을 막은 기기에서도 놀 수는 있다 */ }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* 위와 같음 */ } }
export function reset() { const { music, voice, speed } = S; S = { ...fresh(), music, voice, speed }; save(); }

// 싸움에서 고른 기록을 받침별로 모은다. jong[ㄴ] = {n 본 횟수, ok 한 번에 맞힌 횟수, r 최근 열 번}
export function learn(log) {
  for (const e of log) {
    if (e.first) { // 도움을 보고 맞힌 것도 만난 횟수에는 넣는다
      const o = (S.jong[e.j] ||= { n: 0, ok: 0, r: [] });
      o.n++; if (e.ok) o.ok++; o.r.push(e.ok ? 1 : 0); if (o.r.length > 10) o.r.shift();
    }
    if (!e.made && e.got !== e.j) { const k = e.j + e.got; S.mix[k] = (S.mix[k] || 0) + 1; }
  }
}
export function weak() {
  const o = {};
  for (const j in S.jong) { const r = S.jong[j].r; if (r.length >= 3) o[j] = 2 * (1 - r.reduce((a, b) => a + b, 0) / r.length); }
  return o;
}
export const opened = (i) => S.open || i === 0 || (S.stars[i - 1] || 0) > 0;
export const starSum = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
