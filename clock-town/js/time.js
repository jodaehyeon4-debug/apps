// 시각을 말로 바꾸기, 두 바늘의 각도, 틀렸을 때 까닭 짚기. t는 자정부터 센 분(0~1439)
export const mod = (a, n) => ((a % n) + n) % n;
export const H12 = t => { const h = Math.floor(mod(t, 720) / 60); return h || 12; }, M = t => mod(Math.round(t), 60);
export const half = t => mod(t, 1440) < 720 ? '오전' : '오후';
export const say = (t, ap) => (ap ? half(t) + ' ' : '') + H12(t) + '시' + (M(t) ? ' ' + M(t) + '분' : '');
// 몇 시 몇 분 전
export const sayBefore = (t, ap) => { const m = 60 - M(t), n = t + m; return (ap ? half(n) + ' ' : '') + H12(n) + '시 ' + m + '분 전'; };
export const sayDur = d => [d >= 60 && Math.floor(d / 60) + '시간', d % 60 && d % 60 + '분'].filter(Boolean).join(' ');
export const angM = t => mod(t, 60) * 6, angH = t => mod(t, 720) * .5;
// 숫자 뒤에 붙는 조사, '~이에요'
export const J = (n, a, b) => [2, 4, 5, 9].includes(n % 10) ? b : a, ye = s => s + (/시$/.test(s) ? '예요' : '이에요');
// 시계판에서 본 차이(12시간이 한 바퀴)
export const diff = (a, b, cyc = 720) => { const d = mod(a - b, cyc); return d > cyc / 2 ? d - cyc : d; };
// 왜 틀렸는지 한 가지만 짚어 준다. q: {t 맞는 시각, before, from, dur, ap}
export function why(a, q) {
  const t = q.t, d = diff(a, t, 1440), h = H12(t), m = M(t), am = M(a);
  if (q.ap && Math.abs(Math.abs(d) - 720) < 1) return ['ap', `시계 모양은 맞았어요. 지금은 ${half(a) == '오전' ? '오전이에요' : '오후예요'}. 짧은바늘을 한 바퀴 더 돌리면 ${half(t) == '오전' ? '오전이' : '오후가'} 돼요.`];
  if (q.before && am == M(t) && Math.abs(diff(a, t + 60)) < 1) return ['before', `${H12(t + 60 - m)}시 ${60 - m}분 전이면 아직 ${H12(t + 60 - m)}시가 안 된 때예요. 짧은바늘이 ${H12(t + 60 - m)}${J(H12(t + 60 - m), '을', '를')} 지나가면 안 돼요.`];
  if (q.before && am == 60 - m) return ['before', `지금은 ${ye(say(a))}. '전'은 12에서 거꾸로 세요. 긴바늘을 12에서 왼쪽으로 ${60 - m}칸 돌려 보세요.`];
  if (am == m && Math.abs(diff(a, t)) % 60 < 1) return ['hour', q.dur ? `분은 맞았어요. 시를 다시 봐요. ${say(q.from, q.ap)}에서 ${sayDur(q.dur)}이 지나야 해요.` : `긴바늘은 맞았어요. 짧은바늘이 ${h}${m >= 25 && m <= 35 ? `${J(h, '과', '와')} ${h % 12 + 1}의 한가운데에` : m > 30 ? `${J(h, '과', '와')} ${h % 12 + 1} 사이에서 ${h % 12 + 1}에 가까이` : m ? J(h, '을', '를') + ' 조금 지난 곳에' : J(h, '을', '를') + ' 똑바로'} ${m ? '있어야' : '가리켜야'} 해요.`];
  if (q.dur) { const g = diff(a, q.from, 1440); if (g > 0) return ['dur', `${say(q.from, q.ap)}에서 ${sayDur(g)}이 지났어요. ${sayDur(q.dur)}이 지나야 해요.`]; return ['dur', `시간을 거꾸로 돌렸어요. ${say(q.from, q.ap)}보다 뒤로 가야 해요.`]; }
  // 긴바늘이 가리킨 숫자를 그대로 분으로 읽은 경우
  if (m % 5 == 0 && m <= 12 && am == m * 5 % 60 || am * 5 == m) return ['num', `긴바늘이 숫자 1에 가면 5분, 2에 가면 10분이에요. ${m}분은 숫자 ${m / 5 | 0}에 있어요.`];
  if (Math.abs(diff(a, t)) <= 4) return ['tick', `거의 다 왔어요. 지금은 ${ye(say(a))}. 작은 눈금 한 칸이 1분이에요.`];
  if (Math.abs(diff(angM(a), angH(t), 360)) < 15 && Math.abs(diff(angH(a), angM(t), 360)) < 20 && Math.abs(diff(a, t)) > 5) return ['swap', `두 바늘을 바꿔서 본 것 같아요. 긴바늘이 분, 짧은바늘이 시예요.`];
  return ['etc', `지금은 ${ye(say(a, q.ap))}. ${m ? `${m}분이면 긴바늘이 ${m % 5 ? `숫자 ${m / 5 | 0 || 12}에서 ${m % 5}칸 더 간 곳` : `숫자 ${m / 5}`}에 있어요.` : '정각이면 긴바늘이 12에 있어요.'}`];
}
export const ERR = { ap: '오전과 오후', before: '몇 시 몇 분 전', hour: '짧은바늘(시)', dur: '걸린 시간', num: '긴바늘 숫자를 분으로 읽기', tick: '1분 눈금 세기', swap: '두 바늘 바꿔 보기', etc: '긴바늘(분)', late: '시간 안에 못 맞춤', cal: '달력' };
