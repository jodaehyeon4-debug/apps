// 수 계산과 조사
export const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
export const gcdAll = l => l.reduce(gcd), lcmAll = l => l.reduce(lcm);
export const factors = n => { const a = []; for (let i = 1; i <= n; i++) if (n % i == 0) a.push(i); return a; };
// 수를 읽을 때의 끝소리에 맞추어 조사를 붙인다
export function J(n, pair) {
  const end = [1, 8, 0, 1, 0, 0, 1, 8, 8, 0][+String(n).at(-1)], [a, b] = { 은: ['은', '는'], 이: ['이', '가'], 을: ['을', '를'], 과: ['과', '와'], 으로: ['으로', '로'], 이에: ['이에요', '예요'] }[pair];
  return n + (pair == '으로' && end == 8 ? b : end ? a : b);
}
export const and = a => a.length < 2 ? String(a[0]) : a.slice(0, -1).map(n => J(n, '과')).join(' ') + ' ' + a.at(-1);
export const rng = s => { let a = s | 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
