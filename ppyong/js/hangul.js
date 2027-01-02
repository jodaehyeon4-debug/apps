// 한글 낱자 다루기: 쪼개기, 합치기, 두벌식 조합, 표준 발음 구하기
export const I = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'], F = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const F2 = { ㄱㅅ: 'ㄳ', ㄴㅈ: 'ㄵ', ㄴㅎ: 'ㄶ', ㄹㄱ: 'ㄺ', ㄹㅁ: 'ㄻ', ㄹㅂ: 'ㄼ', ㄹㅅ: 'ㄽ', ㄹㅌ: 'ㄾ', ㄹㅍ: 'ㄿ', ㄹㅎ: 'ㅀ', ㅂㅅ: 'ㅄ' };
const V2 = { ㅗㅏ: 'ㅘ', ㅗㅐ: 'ㅙ', ㅗㅣ: 'ㅚ', ㅜㅓ: 'ㅝ', ㅜㅔ: 'ㅞ', ㅜㅣ: 'ㅟ', ㅡㅣ: 'ㅢ' };
const inv = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k])); const F2i = inv(F2), V2i = inv(V2);
export const isHan = c => c >= '가' && c <= '힣', isV = j => V.includes(j);
export const split = c => { const n = c.charCodeAt(0) - 44032; return [I[n / 588 | 0], V[(n % 588) / 28 | 0], F[n % 28]]; };
export const join = (i, v, f = '') => i && v ? String.fromCharCode(44032 + I.indexOf(i) * 588 + V.indexOf(v) * 28 + F.indexOf(f)) : i || v || '';

// 칸마다 [첫소리, 가운뎃소리, 받침]을 담는 원고지. n칸.
export class Pad {
  constructor(n) { this.n = n; this.clear(); }
  clear() { this.c = Array.from({ length: this.n }, () => ['', '', '']); this.k = 0; this.lock = Array(this.n).fill(false); }
  text() { return this.c.map(x => join(...x)).join(''); }
  full() { return this.c.every(x => x[0] && x[1]); }
  next(k) { for (let j = k + 1; j < this.n; j++) if (!this.lock[j]) return j; return -1; }
  // 칸을 누르면 그 칸으로 가고, 한 번 더 누르면 비운다
  pick(k) { if (this.lock[k]) return; if (this.k !== k) { this.k = k; return; } this.c[k] = ['', '', '']; }
  // 낱자 하나를 넣는다. 들어갈 곳이 없으면 false
  put(j) {
    let c = this.c[this.k];
    if (this.lock[this.k]) { const n = this.next(-1); if (n < 0) return false; this.k = n; c = this.c[n]; }
    if (isV(j)) {
      if (!c[0]) return false;
      if (!c[1]) { c[1] = j; return true; }
      if (!c[2]) { const d = V2[c[1] + j]; if (d) { c[1] = d; return true; } return false; }
      // 받침이 다음 칸의 첫소리로 넘어간다
      const n = this.k + 1; if (n >= this.n || this.lock[n] || this.c[n][0]) return false;
      const d = F2i[c[2]], mv = d ? d[1] : c[2]; if (!I.includes(mv)) return false; c[2] = d ? d[0] : ''; this.c[n] = [mv, j, '']; this.k = n; return true;
    }
    if (!c[0]) { c[0] = j; return true; }
    if (!c[1]) { if (c[0] === j && 'ㄱㄷㅂㅅㅈ'.includes(j)) { c[0] = I[I.indexOf(j) + 1]; return true; } c[0] = j; return true; }
    if (!c[2] && F.includes(j)) { c[2] = j; return true; }
    const d = c[2] && F2[c[2] + j]; if (d) { c[2] = d; return true; }
    const n = this.next(this.k); if (n < 0 || this.c[n][0]) return false; this.k = n; this.c[n] = [j, '', '']; return true;
  }
  back() {
    let c = this.c[this.k]; if (!c[0]) { for (let j = this.k - 1; j >= 0; j--) if (!this.lock[j] && this.c[j][0]) { this.k = j; c = this.c[j]; break; } }
    if (c[2]) c[2] = F2i[c[2]] ? F2i[c[2]][0] : ''; else if (c[1]) c[1] = V2i[c[1]] ? V2i[c[1]][0] : ''; else c[0] = '';
  }
}

// 표준 발음(이 게임의 낱말에 나오는 규칙만)
const TENSE = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' }, ASP = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' };
const END = { ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄳ: 'ㄱ', ㄺ: 'ㄱ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㅍ: 'ㅂ', ㅄ: 'ㅂ', ㄿ: 'ㅂ', ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㅀ: 'ㄹ', ㄻ: 'ㅁ' }, NAS = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
export function sound(word) {
  const verb = /([다요고]|다가)$/.test(word), s = [...word].map(c => isHan(c) ? split(c) : c);
  for (let k = 0; k < s.length; k++) {
    const a = s[k], b = s[k + 1]; if (typeof a === 'string') continue; const nx = Array.isArray(b) ? b : null; let [, , f] = a;
    if (!f) continue; if (!nx) { a[2] = END[f] || f; continue; }
    if (nx[0] === 'ㅇ') {
      if (f === 'ㅇ') continue; if (f === 'ㅎ') { a[2] = ''; continue; }
      if (f === 'ㄶ' || f === 'ㅀ') { a[2] = ''; nx[0] = f === 'ㄶ' ? 'ㄴ' : 'ㄹ'; continue; }
      const d = F2i[f]; let m = d ? d[1] : f; a[2] = d ? d[0] : ''; if (d && m === 'ㅅ') m = 'ㅆ';
      if (nx[1] === 'ㅣ' && m === 'ㄷ') m = 'ㅈ'; if ('ㅣㅕ'.includes(nx[1]) && m === 'ㅌ') { m = 'ㅊ'; if (nx[1] === 'ㅕ') nx[1] = 'ㅓ'; } nx[0] = m; continue;
    }
    if (nx[0] === 'ㅎ') { const d = F2i[f], m = d ? d[1] : f, e = ASP[END[m] || m]; if (e && m !== 'ㅎ') { a[2] = d ? d[0] : ''; nx[0] = nx[1] === 'ㅣ' && (m === 'ㄷ' || m === 'ㅈ') || m === 'ㅈ' ? 'ㅊ' : e; continue; } }
    if ('ㅎㄶㅀ'.includes(f)) { const r = f === 'ㄶ' ? 'ㄴ' : f === 'ㅀ' ? 'ㄹ' : ''; if (ASP[nx[0]]) { a[2] = r; nx[0] = ASP[nx[0]]; continue; } if (nx[0] === 'ㅅ') { a[2] = r; nx[0] = 'ㅆ'; continue; } }
    let e = END[f] || f; if (f === 'ㄼ' && a[0] === 'ㅂ' && a[1] === 'ㅏ') e = 'ㅂ'; if (f === 'ㄺ' && verb && nx[0] === 'ㄱ') e = 'ㄹ';
    if ('ㄱㄷㅂ'.includes(e) || f === 'ㄵ' || verb && 'ㄼㄾㄻ'.includes(f)) nx[0] = TENSE[nx[0]] || nx[0];
    if (nx[0] === 'ㄴ' || nx[0] === 'ㅁ') e = NAS[e] || e;
    if (nx[0] === 'ㄹ' && NAS[e]) { e = NAS[e]; nx[0] = 'ㄴ'; }
    if (e === 'ㄴ' && nx[0] === 'ㄹ') e = 'ㄹ'; if (e === 'ㄹ' && nx[0] === 'ㄴ') nx[0] = 'ㄹ';
    if (e === 'ㄷ' && nx[0] === 'ㅆ') e = 'ㄷ'; a[2] = e;
  }
  return s.map(x => typeof x === 'string' ? x : join(...x)).join('');
}
// 두벌식 자판(진짜 키보드로 칠 때)
export const KEYS = { KeyQ: 'ㅂㅃ', KeyW: 'ㅈㅉ', KeyE: 'ㄷㄸ', KeyR: 'ㄱㄲ', KeyT: 'ㅅㅆ', KeyY: 'ㅛ', KeyU: 'ㅕ', KeyI: 'ㅑ', KeyO: 'ㅐㅒ', KeyP: 'ㅔㅖ', KeyA: 'ㅁ', KeyS: 'ㄴ', KeyD: 'ㅇ', KeyF: 'ㄹ', KeyG: 'ㅎ', KeyH: 'ㅗ', KeyJ: 'ㅓ', KeyK: 'ㅏ', KeyL: 'ㅣ', KeyZ: 'ㅋ', KeyX: 'ㅌ', KeyC: 'ㅊ', KeyV: 'ㅍ', KeyB: 'ㅠ', KeyN: 'ㅜ', KeyM: 'ㅡ' };
