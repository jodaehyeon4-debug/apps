// 여섯 날의 이야기와 문제. 숫자는 자정부터 센 분
import { say, sayBefore, sayDur, H12, M, J, mod, ye } from './time.js';
const R = (a, b, s = 1) => a + s * Math.floor(Math.random() * ((b - a) / s + 1)), T = (h, m = 0) => h * 60 + m;
// 마을에서 벌어지는 일: 일찍 왔을 때, 늦게 왔을 때, 맞았을 때
export const EV = {
  fountain: ['분수가 아직 잠잠해요.', '분수가 벌써 그쳤어요.', '분수가 솟았어요! 물기둥을 타고 올라가요.'],
  bus: ['버스가 아직 안 왔어요.', '버스가 벌써 떠났어요.', '버스가 왔어요! 버스 옆으로 가면 탈 수 있어요.'],
  bridge: ['다리가 아직 올라가 있어요.', '다리가 다시 올라가 버렸어요.', '다리가 내려왔어요! 건너가 봐요.'],
  bread: ['빵이 아직 하얀 반죽이에요.', '빵이 까맣게 탔어요.', '노릇노릇하게 구워졌어요! 화덕에서 꺼내서 포근이에게 갖다줘요.'],
  flower: ['꽃이 아직 오므리고 있어요.', '꽃잎이 벌써 닫혔어요.', '꽃이 피었어요! 꽃 위에 올라가면 지붕까지 튀어 올라요.'],
  balloon: ['풍선이 아직 하늘에 있어요.', '풍선이 벌써 날아갔어요.', '풍선이 내려왔어요! 톱니를 싣고 왔어요.'],
  school: ['콩이가 아직 교실에 있어요.', '콩이가 벌써 집에 갔어요.', '콩이가 나왔어요! 술래잡기를 하재요. 잡으면 톱니를 줘요.'],
  pads: ['연잎이 아직 물속에 있어요.', '연잎이 벌써 가라앉았어요.', '연잎이 떠올랐어요! 한 장씩 뛰어서 건너요.'],
  cat: ['나리가 아직 자고 있어요.', '나리가 다시 잠들었어요.', '나리가 깼어요! 깔고 자던 톱니를 가져가요.'],
  crow: ['까미가 아직 안 왔어요.', '까미가 벌써 가 버렸어요.', '까미다! 달려가서 잡아요.'],
};
const G = 14, C = 24; // 다온, 까미
const S = (g, who, t, text, o = {}) => ({ g, who, t, text, ...o });
export const DAYS = [
  { d: '월요일', skill: 'm5', n: '5분씩 읽기', c: '#8f4a32' }, { d: '화요일', skill: 'm1', n: '1분까지 읽기', c: '#94702c' }, { d: '수요일', skill: 'before', n: '몇 시 몇 분 전', c: '#5b6a35' }, { d: '목요일', skill: 'dur', n: '걸린 시간', c: '#2f625d' }, { d: '금요일', skill: 'ap', n: '오전과 오후', c: '#38546c' }, { d: '토요일', skill: 'cal', n: '달력과 마지막 대결', c: '#6d4250' },
];
export const STAGES = [
  { id: '1-1', k: 'town', name: '멈춘 마을', start: T(7), snap: 5, learn: '긴바늘이 숫자 1에 가면 5분, 2에 가면 10분, 3에 가면 15분이에요.',
    intro: [[G, '큰일 났어! 까미가 시계탑의 황금 톱니를 가져가 버렸어.'], [G, '톱니가 없으니까 마을의 시간이 멈췄어. 움직이는 시계는 네가 든 이 시계뿐이야.'], [G, '네 시계를 돌리면 마을 시간도 따라 움직여. 때를 잘 맞춰서 톱니를 찾아 줘!']],
    steps: [S('fountain', G, T(8, 30), '분수는 8시 30분에 높이 솟아. 톱니가 그 위에 걸려 있어.'), S('bus', 11, T(9, 15), '버스는 9시 15분에 정류장에 와. 강 건너까지 태워 줄게.'), S('cat', 0, T(10, 40), '나리는 10시 40분이 되면 낮잠에서 깨. 톱니를 깔고 자고 있어.'), S('bridge', 16, T(11, 55), '강 다리는 11시 55분에 내려와. 건너편에 톱니가 있어!')],
    chase: [T(13, 20), T(14, 45), T(16, 5)], outro: [[C, '까악! 잡혔네. 그래도 시계탑 꼭대기는 내 거야!'], [G, '까미가 시계판 위로 올라갔어. 따라가자!']] },
  { id: '1-2', k: 'arena', name: '시계판 위의 까미', hour: 10, skill: 'm5', cycles: 3, calls: [2, 3, 3], sec: 9, mice: 0, rim: 1, learn: '긴바늘은 분, 짧은바늘은 시를 가리켜요. 3시 40분이면 짧은바늘은 3과 4 사이에 있어요.', intro: [[C, '여기까지 왔네? 이 시계판은 이제 내 놀이터야.'], [C, '내가 부르는 시각을 못 맞히면 톱니 비를 맞을걸!']], outro: [[C, '아야야. 오늘은 이만 갈래! 내일은 1분도 안 봐줄 거야.']] },
  { id: '2-1', k: 'town', name: '1분도 틀리면 안 돼', start: T(8), snap: 1, learn: '긴바늘이 작은 눈금 한 칸을 가면 1분이에요. 숫자까지 5분씩 세고, 남은 칸을 1분씩 더해요.',
    intro: [[G, '오늘은 까미가 톱니를 더 꼭꼭 숨겼어.'], [G, '이제 1분까지 맞춰야 해. 작은 눈금 한 칸이 1분이야.']],
    steps: [S('school', 13, T(8, 52), '콩이는 8시 52분에 학교 앞에 나와. 콩이가 톱니를 주웠대.'), S('pads', 5, T(9, 8), '연잎은 9시 8분에 물 위로 떠올라. 가운데 섬에 톱니가 있어.'), S('balloon', 15, T(10, 27), '풍선은 10시 27분에 풀밭에 내려앉아.'), S('flower', 2, T(11, 43), '큰 꽃은 11시 43분에 활짝 펴. 빵집 지붕 위에 톱니가 보여.')],
    chase: [T(13, 34), T(14, 6), T(15, 58)], outro: [[C, '까악! 1분도 안 틀리다니!'], [G, '시계판으로 도망갔어. 가자!']] },
  { id: '2-2', k: 'arena', name: '초침을 뛰어넘어라', hour: 14, skill: 'm1', cycles: 3, calls: [2, 3, 3], sec: 9.5, mice: 2, spin: 34, learn: '4시 8분은 긴바늘이 숫자 1에서 작은 눈금 3칸을 더 간 곳이에요.', intro: [[C, '진짜 초침은 한 바퀴 도는 데 1분이 걸려. 내 초침은 훨씬 빨라!'], [G, '초침이 오면 뛰어넘어!']], outro: [[C, '칫, 내일은 거꾸로 말해 줄 거야.']] },
  { id: '3-1', k: 'town', name: '거꾸로 말하는 까미', start: T(8), snap: 5, learn: '9시 10분 전은 9시가 되기 10분 전, 그러니까 8시 50분이에요. 짧은바늘은 아직 9에 닿지 않았어요.',
    intro: [[G, '까미가 말을 바꿔 놨어. 8시 50분을 9시 10분 전이라고 하더라.'], [G, '9시가 되려면 10분이 남았다는 뜻이야. 12에서 거꾸로 세어 봐.']],
    steps: [S('bus', 11, T(8, 50), '버스는 9시 10분 전이 되면 떠날 준비를 해.', { before: 1 }), S('bread', 7, T(10, 55), '빵은 11시 5분 전이 되면 다 구워져. 포근이가 빵을 기다리다 잠들었어.', { before: 1 }), S('bridge', 16, T(11, 45), '다리는 12시 15분 전이 되면 내려와.', { before: 1 }), S('pads', 18, T(13, 50), '연잎은 2시 10분 전이 되면 떠올라.', { before: 1 })],
    chase: [T(14, 55), T(15, 40), T(16, 50)], before: 1, outro: [[C, '까악! 어떻게 알아들은 거야?']] },
  { id: '3-2', k: 'arena', name: '몇 분 전 대결', hour: 17.4, skill: 'before', cycles: 3, calls: [2, 3, 3], sec: 10, mice: 3, spin: 0, tricks: [['nums']], learn: '몇 분 전은 긴바늘을 12에서 거꾸로 세요. 5분 전은 11, 10분 전은 10에 있어요.', intro: [[C, '12시 5분 전! 1시 10분 전! 헷갈리지?'], [C, '숫자도 몇 개 가져갈게. 자리를 외워 뒀으려나?']], outro: [[C, '하나도 안 헷갈리네…. 내일은 시간을 재 볼 거야.']] },
  { id: '4-1', k: 'town', name: '빵이 다 구워질 때', start: T(9), snap: 5, learn: '긴바늘이 한 바퀴를 돌면 60분, 1시간이에요. 1시간 20분은 한 바퀴를 돌고 숫자 4까지 더 간 만큼이에요.',
    intro: [[G, '오늘은 몇 시인지 아무도 안 알려 줘. 얼마나 걸리는지만 알려 준대.'], [G, '지금 시각에서 그만큼 시계를 돌리면 돼. 긴바늘이 한 바퀴 돌면 1시간이야.']],
    steps: [S('bread', 7, 0, '지금 반죽을 넣었어. 딱 40분 구우면 맛있어. 포근이가 기다려!', { from: T(9, 30), dur: 40 }), S('balloon', 15, 0, '풍선이 방금 떠났어. 1시간 20분 뒤에 돌아와.', { from: T(10, 30), dur: 80 }), S('cat', 0, 0, '나리가 방금 잠들었어. 낮잠은 꼭 50분을 자.', { from: T(13, 25), dur: 50 }), S('bus', 11, 0, '다음 버스는 90분 뒤에 와. 90분은 1시간보다 30분이 길어.', { from: T(14, 40), dur: 90 })],
    chaseDur: [30, 45, 70], outro: [[C, '시간을 재는 것도 할 줄 알아? 까악!']] },
  { id: '4-2', k: 'arena', name: '몇 분 뒤 대결', hour: 9, skill: 'dur', cycles: 3, calls: [2, 3, 3], sec: 12, mice: 3, spin: 0, tricks: [['feather']], learn: '2시 50분에서 30분이 지나면 3시 20분이에요. 60분이 되면 시가 하나 올라가요.', intro: [[C, '지금부터 몇 분 뒤인지 불러 주지. 셈이 느리면 꽝이야!'], [G, '깃털 폭탄을 조심해! 빨간 동그라미가 보이면 비켜.']], outro: [[C, '이제 밤에 만나. 밤눈은 내가 더 밝거든.']] },
  { id: '5-1', k: 'town', name: '밤이 온 마을', start: T(7), snap: 5, learn: '하루는 24시간이에요. 짧은바늘은 하루에 두 바퀴를 돌아요. 낮 12시 앞은 오전, 뒤는 오후예요.', ap: 1,
    intro: [[G, '시계는 똑같이 8시인데, 하나는 아침이고 하나는 밤이야.'], [G, '밤 12시부터 낮 12시까지가 오전, 낮 12시부터 밤 12시까지가 오후야. 해와 달을 잘 봐.']],
    steps: [S('school', 13, T(8, 40), '콩이는 오전 8시 40분에 학교 앞에 나와.', { ap: 1 }), S('balloon', 15, 0, '풍선은 오전 11시에 떠났어. 2시간 뒤에 돌아와.', { ap: 1, from: T(11), dur: 120 }), S('flower', 2, T(20, 10), '달맞이꽃은 오후 8시 10분에 활짝 펴. 지붕 위를 봐!', { ap: 1 }), S('pads', 5, T(21, 35), '개구리 합창은 오후 9시 35분에 시작해. 그때 연잎이 떠올라.', { ap: 1 })],
    chase: [T(22, 15), T(5, 30), T(11, 50)], outro: [[C, '밤에도 쫓아오다니. 까악!']] },
  { id: '5-2', k: 'arena', name: '낮 12시를 넘어서', hour: 21, skill: 'ap', cycles: 3, calls: [2, 3, 3], sec: 13, mice: 4, spin: 0, tricks: [['dark']], learn: '오전 11시 40분에서 30분이 지나면 오후 12시 10분이에요. 낮 12시를 넘으면 오후가 돼요.', intro: [[C, '낮 12시를 넘어가는 문제야. 오전일까, 오후일까?'], [C, '참, 불은 끌게. 까악!']], outro: [[C, '마지막 톱니는 달력 위에 숨겨 뒀어. 날짜를 모르면 떨어질걸!']] },
  { id: '6-1', k: 'cal', name: '떨어지는 달력', hour: 16, first: 3, last: 31, n: 10, sec: 9, learn: '1주일은 7일이에요. 달력에서 바로 아래 칸이 1주일 뒤예요. 1년은 12개월이에요.', intro: [[C, '내가 부르는 날짜로 뛰어! 다른 칸은 모두 떨어질 거야.'], [G, '빨간 동그라미가 보이면 피해. 톱니가 떨어져!']], outro: [[C, '날짜도 다 아네. 그럼 마지막이야. 시계판으로 와!']] },
  { id: '6-2', k: 'arena', name: '마지막 톱니', hour: 19, skill: 'mix', cycles: 5, calls: [2, 2, 3, 3, 3], sec: 11, mice: 4, spin: 36, tricks: [['feather'], ['nums'], ['dark'], ['nums', 'feather'], ['dark', 'feather']], final: 1, learn: '시각은 어느 한 때, 시간은 때와 때 사이예요. 이제 둘 다 읽을 수 있어요!', intro: [[C, '이게 마지막 톱니야. 절대 안 줘!'], [C, '…시간이 멈추면 저녁이 안 오잖아. 그럼 다 같이 계속 놀 수 있잖아.'], [G, '까미야, 그래서 그랬구나. 그래도 시간은 돌려줘야 해!']], outro: [[C, '졌어…. 톱니 돌려줄게. 나는 그냥 더 놀고 싶었어.'], [G, '그럼 내일 또 놀면 되지! 시간이 가야 내일도 오는 거야.'], [C, '내일 몇 시에?'], [G, '오후 3시 30분에 분수 앞에서!']] },
];
// 한 번 깬 판을 다시 하면 시각을 새로 뽑는다. 말 속의 시각도 함께 바꾼다
export function vary(st) {
  if (st.k != 'town') return st; const h0 = t => Math.floor(t / 60) * 60, nt = t => { let n, i = 0; do n = h0(t) + (st.before || st.id == '3-1' ? R(7, 11) * 5 : st.snap == 1 ? R(1, 59) : R(1, 11) * 5); while ((n == t || st.snap == 1 && n % 5 == 0) && ++i < 60); return n; };
  let pv = 0; const steps = st.steps.map(s => { if (s.from != null) { if (s.dur >= 90) { pv = s.from + s.dur; return s; } const d = s.dur + (R(0, 1) ? 1 : -1) * R(1, 2) * 5, f = Math.max(pv, s.from + (st.ap ? 0 : R(-2, 2) * 5)); pv = f + d; return s.text.includes(sayDur(s.dur)) ? { ...s, from: f, dur: d, text: s.text.replace(sayDur(s.dur), sayDur(d)) } : s; } const t = nt(s.t); pv = t; const w = s.before ? sayBefore : say; return { ...s, t, text: s.text.replace(w(s.t), w(t)) }; });
  return { ...st, steps, chase: st.chase?.map(nt), chaseDur: st.chaseDur?.map((_, i) => [R(4, 7), R(8, 11), R(13, 17)][i] * 5) };
}
// 시계판에서 부를 문제. {t, text, before, from, dur, ap}
export function ask(skill, last) {
  let q, n = 0; do { q = one(skill); } while (last != null && Math.abs(q.t % 60 - last % 60) < 6 && ++n < 9); return q;
}
function one(k) {
  if (k == 'mix') k = ['m5', 'm1', 'before', 'dur', 'ap'][Math.random() * 5 | 0];
  if (k == 'm5') { const t = T(R(1, 12), R(1, 11) * 5); return { t, text: say(t), k }; } if (k == 'm1') { let t = T(R(1, 12), R(1, 59)); if (t % 5 == 0) t += R(1, 4); return { t, text: say(t), k }; }
  if (k == 'before') { const m = R(1, 5) * 5, h = R(1, 12), t = T(h) - m; return { t: mod(t, 1440), text: sayBefore(t), before: 1, k }; }
  if (k == 'dur') { const f = T(R(1, 11), R(1, 11) * 5), d = R(2, 14) * 5; return { t: f + d, from: f, dur: d, text: `${say(f)}에서 ${sayDur(d)} 뒤`, k }; }
  if (Math.random() < .5) { const f = T(R(9, 11), R(1, 11) * 5), d = (Math.ceil((T(12) - f) / 60) + R(0, 2)) * 60; return { t: f + d, from: f, dur: d, ap: 1, text: `${say(f, 1)}에서 ${sayDur(d)} 뒤`, k }; }
  const f = T(R(9, 11), R(0, 11) * 5), d = T(12) - f + R(1, 11) * 5; return { t: f + d, from: f, dur: d, ap: 1, text: `${say(f, 1)}에서 ${sayDur(d)} 뒤`, k };
}
// 긴바늘을 밀어서 맞출 문제: 지금 시각과 가깝게
export function askPush(skill) {
  let k = skill == 'mix' ? ['m5', 'm1', 'before', 'dur', 'ap'][Math.random() * 5 | 0] : skill; if (k == 'dur') { const f = T(R(1, 11), R(1, 11) * 5), d = R(4, 15) * 5; return { t: f + d, from: f, dur: d, rel: 1, text: `지금 시각에서 ${sayDur(d)} 뒤`, k, snap: 5 }; }
  if (k == 'ap') { const f = T(11, R(4, 11) * 5), d = T(12) - f + R(1, 6) * 5; return { t: f + d, from: f, dur: d, ap: 1, text: `${say(f, 1)}에서 ${sayDur(d)} 뒤`, k, snap: 5 }; }
  const q = one(k); return { ...q, from: q.t - R(4, 9) * 5 * (Math.random() < .3 ? -1 : 1) + (k == 'm1' ? R(0, 4) : 0), start: 1, snap: k == 'm1' ? 1 : 5 };
}
// 어디로 갔어야 하는지
export function tell(q, hand) {
  const m = M(q.t), h = H12(q.t), pre = q.before || q.dur ? `${q.text}${q.before ? `${J0(q.text)}` : '는'} ${ye(say(q.t, q.ap))}. ` : ''; if (hand == 'h') return pre + (m ? `짧은바늘은 ${h}${J(h, '과', '와')} ${h % 12 + 1} 사이에 있어요.` : `짧은바늘은 ${h}에 있어요.`);
  return pre + (m % 5 ? `${m}분은 숫자 ${(m / 5 | 0) || 12}에서 ${m % 5}칸 더 간 곳이에요.` : m ? `${m}분은 숫자 ${m / 5}에 있어요.` : '정각은 숫자 12에 있어요.');
}
const J0 = () => '은';
// 달력 문제. first 1일의 요일, last 마지막 날
const WD = '일월화수목금토';
export function askCal(first, last, i) {
  const wd = d => (first + d - 1) % 7, col = w => [...Array(last)].map((_, k) => k + 1).filter(d => wd(d) == w), k = i < 2 ? ['next', 'col'][i] : ['next', 'prev', 'n2', 'col', 'nth', 'len', 'mod', 'year', 'last', 'after'][Math.random() * 10 | 0]; let d, w;
  switch (k) {
    case 'next': d = R(1, last - 7); return { set: [d + 7], text: `${d}일에서 1주일 뒤`, why: `1주일은 7일이라서 바로 아래 칸, ${d + 7}일이에요.` }; case 'prev': d = R(8, last); return { set: [d - 7], text: `${d}일에서 1주일 전`, why: `1주일 전은 바로 위 칸, ${d - 7}일이에요.` };
    case 'n2': d = R(1, last - 14); return { set: [d + 14], text: `${d}일에서 2주일 뒤`, why: `2주일은 14일이라서 두 칸 아래, ${d + 14}일이에요.` }; case 'col': w = R(1, 6); return { set: col(w), text: `${WD[w]}요일이면 어디든!`, why: `${WD[w]}요일은 세로로 한 줄이에요. 7일마다 돌아와요.` };
    case 'nth': w = R(0, 6); d = R(2, 4); return { set: [col(w)[d - 1]], text: `${['', '첫', '둘', '셋', '넷'][d]}째 ${WD[w]}요일`, why: `${WD[w]}요일 줄에서 위부터 세면 ${col(w)[d - 1]}일이에요.` }; case 'len': d = R(1, 4); return { set: [d * 7], text: `${d}주일은 며칠? 그 숫자로!`, why: `1주일이 7일이니까 ${d}주일은 ${d * 7}일이에요.` };
    case 'mod': d = R(8, 13); return { set: [d - 7], text: `${d}일은 1주일하고 며칠 더? 그 숫자로!`, why: `${d}일은 7일하고 ${d - 7}일 더예요.` }; case 'year': return Math.random() < .5 ? { set: [12], text: '1년은 몇 개월? 그 숫자로!', why: '1년은 12개월이에요.' } : { set: [24], text: '하루는 몇 시간? 그 숫자로!', why: '하루는 24시간이에요.' };
    case 'last': return { set: [last], text: '이번 달의 마지막 날', why: `이번 달은 ${last}일까지 있어요.` }; default: d = R(1, last - 6); w = R(2, 6); return { set: [d + w], text: `${d}일에서 ${w}일 뒤`, why: `${d}일에서 ${w}칸을 세면 ${d + w}일이에요.` };
  }
}
