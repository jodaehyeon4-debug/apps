// 돌 잇기: 번갈아 가며 지금 번호의 약수나 배수인 돌로 뛴다. 한 번 밟은 돌은 가라앉는다. 갈 돌이 없으면 진다.
export const fresh = n => ({ n, up: Array(n + 1).fill(1), at: 0, turn: 0, log: [] });
export const linked = (a, b) => a != b && (a % b == 0 || b % a == 0);
export function moves(s) { const o = []; for (let i = 1; i <= s.n; i++) if (s.up[i] && (s.at ? linked(i, s.at) : i % 2 == 0)) o.push(i); return o; }
export function play(s, i) { s.up[i] = 0; s.log.push(i); s.at = i; s.turn ^= 1; }
export function why(s, i) {
  if (!s.at) return '첫 돌은 짝수 번호만 고를 수 있어요.'; if (i == s.at) return '지금 서 있는 돌이에요.'; if (!s.up[i]) return '벌써 가라앉은 돌이에요.';
  const a = Math.max(i, s.at), b = Math.min(i, s.at); return `${a}÷${b}=${a / b | 0}…${a % b}. ${i}번은 ${s.at}의 약수도 배수도 아니에요.`;
}
// lv 0 아무 데나, 1 상대가 갈 곳이 적은 돌, 2 끝까지 내다보기
export function think(s, lv, rnd = Math.random, ms = 500) {
  const m = moves(s); if (!m.length) return 0; const any = () => m[rnd() * m.length | 0];
  const after = i => { const at = s.at; s.up[i] = 0; s.at = i; const c = moves(s).length; s.up[i] = 1; s.at = at; return c; };
  if (lv == 0) return any(); const by = m.map(i => [after(i), rnd(), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (lv == 1) return rnd() < .3 ? any() : by[0][2];
  const nb = []; for (let i = 1; i <= s.n; i++) { nb[i] = []; for (let j = 1; j <= s.n; j++) if (linked(i, j)) nb[i].push(j); }
  const up = s.up.slice(), end = Date.now() + ms; let cut = 0, best = by[0][2], ticks = 0;
  const win = (at, d) => { if (!(++ticks & 255) && Date.now() > end) cut = 1; if (cut || d == 0) return .5; const c = nb[at].filter(j => up[j]).map(j => [nb[j].reduce((q, x) => q + up[x], 0), j]).sort((a, b) => a[0] - b[0]); let r = 0; for (const [, j] of c) { up[j] = 0; const v = 1 - win(j, d - 1); up[j] = 1; if (v == 1) return 1; if (v > r) r = v; if (cut) return .5; } return r; };
  for (let d = 1; d <= s.n && !cut; d++) { let bv = -1, bi = best, sure = 1; for (const [, , i] of by) { up[i] = 0; const v = 1 - win(i, d); up[i] = 1; if (cut) break; if (v == .5) sure = 0; if (v > bv) { bv = v; bi = i; } if (v == 1) break; } if (cut) break; best = bi; if (bv == 1 || sure) break; }
  return best;
}
