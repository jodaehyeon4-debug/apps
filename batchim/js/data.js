// 낱말, 받침, 스테이지 자료. 화면이나 소리와 상관없는 순수한 자료만 둔다.
export const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
export const JNAME = { ㄱ: '기역', ㄴ: '니은', ㄷ: '디귿', ㄹ: '리을', ㅁ: '미음', ㅂ: '비읍', ㅅ: '시옷', ㅇ: '이응', ㅈ: '지읒', ㅊ: '치읓', ㅋ: '키읔', ㅌ: '티읕', ㅍ: '피읖', ㅎ: '히읗' };
// 같은 소리가 나는 받침끼리 묶는다(대표음 일곱 가지).
export const SOUND = { ㄱ: 'ㄱ', ㅋ: 'ㄱ', ㄴ: 'ㄴ', ㄷ: 'ㄷ', ㅅ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㄹ: 'ㄹ', ㅁ: 'ㅁ', ㅂ: 'ㅂ', ㅍ: 'ㅂ', ㅇ: 'ㅇ' };
// 받침은 모두 한 빛깔이다. 색을 맞춰서 고르지 못하고 글자 모양을 보아야 한다.
export const ACC = '#d9432a';

// 받침을 뺀 글자에 받침을 끼운다. at은 받침이 들어갈 글자 자리(기본은 마지막).
export function compose(base, jong, at = base.length - 1) {
  const c = base.charCodeAt(at);
  return base.slice(0, at) + String.fromCharCode(c - ((c - 0xac00) % 28) + JONG.indexOf(jong)) + base.slice(at + 1);
}
export function split(word, at = word.length - 1) {
  const c = word.charCodeAt(at) - 0xac00;
  return { base: word.slice(0, at) + String.fromCharCode(0xac00 + c - (c % 28)) + word.slice(at + 1), jong: JONG[c % 28], at };
}

// 낱말이 싸움터에서 하는 일
//  feed 먹이기, roll 길을 따라 돌진, wall 길 막기, wave 뒤로 밀기, burn 환하게 비추기,
//  freeze 느리게, stun 모두 멈추기, hit 크게 밀치기, tool 날아가는 도구, heal 하트 채우기
const KIND = {
  feed: '밥 밤 떡 빵 콩 팥 꿀 감 수박 사탕 버섯 부엌',
  roll: '곰 공 뱀 벌 똥 기린 거북 젖소',
  wall: '벽 문 산 성 집 탑 숲 창 지붕 우산 옷',
  wave: '물 강 병 컵',
  burn: '불 빛 별 달 낮 돋보기',
  freeze: '눈 솜 잠 섬 구름',
  stun: '북 종 징 탈',
  hit: '손 발 팔 입 로봇 무릎',
  tool: '톱 못 삽 붓 빗 솔 윷 연필 숟가락',
  heal: '꽃 잎 밭 솥',
};
const FIRST = new Set(['숟가락', '젖소', '돋보기']); // 첫 글자에 받침을 끼우는 낱말
export const WORDS = {};
for (const kind in KIND) for (const w of KIND[kind].split(' ')) {
  const s = split(w, FIRST.has(w) ? 0 : w.length - 1);
  WORDS[w] = { w, kind, ...s };
}
// 먹깨비가 찾는 낱말은 아니지만 진짜 있는 낱말. 틀렸다고 하지 않고 '이것도 낱말'이라고 알려 준다.
export const REAL = new Set('살 변 반 골 간 방 번 분 꿈 단 담 당 선 설 삼 상 판 잔 장 찬 참 짐 인 일 임 탕 톤 통 박 옥 몸 목 갓 각 빚 꼭 낫 날 육 옻 속 난 남 납 짚 순 숯 술 숨 탄 콜 구릉 버선'.split(' '));
export const BASES = {};
for (const w in WORDS) (BASES[WORDS[w].base] ||= []).push(w);
export const atOf = (base) => WORDS[BASES[base][0]].at;

export const CHAPTERS = [
  { name: '풀빛 들판', bg: 'bg1', jongs: 'ㄴㄹㅁㅇ', lane: ['#c99b63', '#b98850'] },
  { name: '바닷가', bg: 'bg2', jongs: 'ㄱㅂ', lane: ['#efd7a2', '#dfc084'] },
  { name: '눈 나라', bg: 'bg3', jongs: 'ㅅㅈㅊ', lane: ['#d6e6f7', '#b9d2ec'] },
  { name: '도깨비 시장', bg: 'bg4', jongs: 'ㅌㅍ', lane: ['#8a7fb8', '#7468a5'] },
  { name: '구름 궁궐', bg: 'bg5', jongs: 'ㄷㅋ', lane: ['#fff0f8', '#f3d3ea'] },
];
export const JONGS = CHAPTERS.map((c) => c.jongs).join('');

// 먹깨비. sp 빠르기, n 원하는 낱말 수
export const MONS = {
  m1: { name: '꼬르륵', sp: 1, n: 1, size: 1 },
  m2: { name: '후다닥', sp: 1.65, n: 1, size: 0.95 },
  m3: { name: '뚱보', sp: 0.72, n: 3, size: 1.35 },
  m4: { name: '팔랑이', sp: 1.1, n: 1, size: 0.95, fly: true },
  m5: { name: '냄비 머리', sp: 0.9, n: 2, size: 1.05, armor: true },
  m6: { name: '쫑긋이', sp: 0.95, n: 1, size: 1, ear: true },
  m7: { name: '황금 꿀꿀이', sp: 1.5, n: 1, size: 0.9, gold: true },
  boss: { name: '임금 먹깨비', sp: 0.5, n: 8, size: 2.3, boss: true },
};

const S = (words, mons, o) => ({ words: words.split(' '), mons, ...o });
// 마을마다 다른 대장. tricks에 적힌 재주를 차례로 부린다.
//  ink 받침에 먹물 뱉기, ice 글자 돌 얼리기, mix 받침 자리 섞기, dash 힘을 모았다가 돌진
export const BOSSES = [
  { name: '임금 먹깨비', art: 'boss', tricks: [], cry: '임금 먹깨비가 나타났다!' },
  { name: '문어 임금', art: 'b2', tricks: ['ink'], cry: '문어 임금이 나타났다!' },
  { name: '눈보라 임금', art: 'b3', tricks: ['ice'], cry: '눈보라 임금이 나타났다!' },
  { name: '너구리 임금', art: 'b4', tricks: ['mix'], cry: '너구리 임금이 나타났다!' },
  { name: '천둥 임금', art: 'b5', tricks: ['dash', 'ink', 'dash', 'ice', 'dash', 'mix'], cry: '천둥 임금이 나타났다!' },
];
// want: L 글자까지 보여 줌, P 그림만, S 소리만
export const STAGES = [
  // 1. 풀빛 들판
  S('문 물 손 솔 산 눈 별 발', { m1: 1 }, { count: 8, gap: 9.5, want: { L: 1 }, teach: ['문', '물'], tray: 'ㄴㄹ', lanes: 1 }),
  S('곰 공 솜 손 감 강 밤 종 콩 문 물', { m1: 1 }, { count: 11, gap: 7.6, want: { L: 3, P: 1 }, teach: ['곰', '공'], tray: 'ㄴㄹㅁㅇ', lanes: 2 }),
  S('벌 별 불 꿀 달 뱀 밤 빵 똥 성 섬 산 눈', { m1: 3, m2: 1 }, { count: 13, gap: 6.8, want: { L: 1, P: 2 }, tray: 'ㄴㄹㅁㅇ', lanes: 3 }),
  S('팔 밤 발 잠 창 징 솜 솔 손 감 강 공 곰 물 문', { m1: 3, m2: 1, m3: 1 }, { count: 14, gap: 6.6, want: { P: 4, S: 1 }, tray: 'ㄴㄹㅁㅇ', lanes: 3 }),
  S('곰 공 문 물 손 솔 솜 별 병 밤 발 감 강 섬 성', { m1: 1 }, { boss: 9, want: { L: 1, P: 3 }, tray: 'ㄴㄹㅁㅇ', lanes: 3 }),
  // 2. 바닷가
  S('벽 북 떡 물 문 별 병 불 종', { m1: 3, m2: 1 }, { count: 12, gap: 7, want: { L: 2, P: 1 }, teach: ['북', '벽'], tray: 'ㄱㄴㄹㅇ', lanes: 3 }),
  S('밥 삽 입 집 컵 산 밤 발 징', { m1: 3, m4: 1 }, { count: 13, gap: 6.8, want: { L: 2, P: 2 }, teach: ['밥', '집'], tray: 'ㅂㄴㄹㅁㅇ', lanes: 3 }),
  S('탑 톱 탈 밥 밤 떡 벽 별 병 집 징 북 불', { m1: 2, m2: 1, m4: 1, m3: 1 }, { count: 14, gap: 6.4, want: { L: 1, P: 4 }, tray: 'ㄱㄴㄹㅁㅂㅇ', lanes: 3 }),
  S('밥 밤 발 북 불 문 물 삽 산 탑 탈 컵 떡 입', { m1: 2, m5: 1, m6: 1, m2: 1 }, { count: 15, gap: 6.2, want: { P: 4, S: 1 }, tray: 'ㄱㄴㄹㅁㅂㅇ', lanes: 3 }),
  S('밥 밤 발 벽 별 병 북 불 삽 산 탑 탈 문 물', { m1: 2, m4: 1 }, { boss: 10, want: { P: 4, S: 1 }, tray: 'ㄱㄴㄹㅁㅂㅇ', lanes: 3 }),
  // 3. 눈 나라
  S('붓 빗 옷 못 북 불 감 강', { m1: 3, m2: 1 }, { count: 13, gap: 6.6, want: { L: 2, P: 1 }, teach: ['옷', '빗'], tray: 'ㅅㄱㄹㅁㅇ', lanes: 3 }),
  S('빛 꽃 낮 윷 빗 붓 북 옷', { m1: 2, m5: 1, m4: 1 }, { count: 13, gap: 6.6, want: { L: 3, P: 1 }, teach: ['꽃', '낮'], tray: 'ㅅㅈㅊㄱㄹ', lanes: 3 }),
  S('꽃 옷 못 붓 북 불 감 강 떡 눈 솜 윷', { m1: 2, m2: 1, m3: 1, m5: 1 }, { count: 15, gap: 6, want: { L: 1, P: 4 }, tray: 'ㅅㅊㄱㄴㄹㅁㅇ', lanes: 3 }),
  S('빗 빛 낮 붓 꽃 윷 밥 밤 별 병 벽 눈', { m1: 2, m6: 1, m4: 1, m2: 1 }, { count: 15, gap: 6, want: { L: 2, P: 3 }, tray: 'ㅅㅈㅊㄱㄴㄹㅁㅂㅇ', lanes: 3 }),
  S('빗 빛 낮 붓 북 불 꽃 옷 윷 감 강 못', { m1: 2, m5: 1 }, { boss: 11, want: { L: 1, P: 3 }, tray: 'ㅅㅈㅊㄱㄹㅁㅇ', lanes: 3 }),
  // 4. 도깨비 시장
  S('밭 솥 팥 밥 밤 발 손 솜 솔 팔', { m1: 2, m4: 1, m2: 1 }, { count: 14, gap: 6.2, want: { L: 2, P: 1 }, teach: ['밭', '솥'], tray: 'ㅌㄴㄹㅁㅂ', lanes: 3 }),
  S('잎 숲 입 집 징 삽 산 솥', { m1: 2, m5: 1, m3: 1 }, { count: 14, gap: 6.2, want: { L: 2, P: 1 }, teach: ['잎', '숲'], tray: 'ㅍㅂㅇㄴㅌ', lanes: 3 }),
  S('밭 솥 팥 잎 숲 무릎 꽃 빛 떡 꿀 콩 감 빵', { m1: 2, m2: 1, m3: 1, m5: 1 }, { count: 16, gap: 5.7, want: { L: 1, P: 4 }, tray: 'ㅌㅍㅊㄱㄹㅁㅇ', lanes: 3 }),
  S('잎 입 밭 밥 밤 발 솥 솜 손 솔 빗 빛 낮 톱 탑 무릎', { m1: 1, m6: 1, m4: 1, m2: 1 }, { count: 16, gap: 5.7, want: { L: 1, P: 3 }, tray: 'ㅌㅍㅅㅈㅊㄴㄹㅁㅂ', lanes: 3 }),
  S('잎 입 숲 무릎 밭 밥 솥 솜 팥 팔 꽃 빛 붓 낮', { m1: 1, m5: 1, m2: 1 }, { boss: 12, want: { L: 1, P: 4 }, tray: 'ㅌㅍㅅㅈㅊㄹㅁㅂ', lanes: 3 }),
  // 5. 구름 궁궐: 두세 글자 낱말
  S('기린 우산 연필 수박 거북', { m1: 2, m2: 1 }, { count: 13, gap: 6.6, want: { L: 1, P: 2 }, teach: ['우산', '수박'], tray: 'ㄱㄴㄹㅁㅂ', lanes: 3 }),
  S('사탕 지붕 구름 버섯 로봇 기린', { m1: 2, m4: 1, m5: 1 }, { count: 14, gap: 6.2, want: { L: 1, P: 2 }, teach: ['사탕', '버섯'], tray: 'ㅅㅇㅁㄴㄱ', lanes: 3 }),
  S('숟가락 돋보기 부엌 수박 연필 거북 구름 사탕 젖소', { m1: 2, m3: 1, m2: 1 }, { count: 14, gap: 6.6, want: { L: 2, P: 2 }, teach: ['숟가락', '부엌'], tray: 'ㄷㅋㄱㄹㅁㅇㅈ', lanes: 3 }),
  S('숟가락 돋보기 부엌 우산 로봇 버섯 지붕 기린 꽃 무릎 밭 젖소', { m1: 1, m6: 1, m5: 1, m4: 1, m2: 1 }, { count: 17, gap: 5.5, want: { L: 1, P: 4 }, tray: 'ㄷㅋㄴㅅㅇㅊㅍㅌㅈ', lanes: 3 }),
  S('숟가락 돋보기 부엌 로봇 수박 거북 구름 연필 꽃 무릎 숲 젖소 버섯', { m1: 2, m5: 1 }, { boss: 10, want: { L: 2, P: 4 }, tray: 'ㄷㅋㅅㄱㅁㄹㅊㅍㅈ', lanes: 3 }),
];
STAGES.forEach((s, i) => { s.i = i; s.ch = Math.floor(i / 5); s.no = (i % 5) + 1; });
// 그림이나 소리로는 받침을 가릴 수 없는 낱말(소리가 같은 짝)은 그림을 함께 보여 줄 때만 낸다.
export const homophones = (w) => BASES[WORDS[w].base].filter((x) => x !== w && SOUND[WORDS[x].jong] === SOUND[WORDS[w].jong]);

export const SHOP = [
  { id: 'heart', name: '튼튼 하트', cost: [10, 25, 45] },
  { id: 'club', name: '번쩍 방망이', cost: [10, 25, 45] },
  { id: 'slow', name: '꿀 바른 길', cost: [10, 25, 45] },
  { id: 'pillow', name: '폭신 방석', cost: [15, 35] },
];
export const CLUBS = [{ id: 'club1', name: '나무 방망이', cost: 0 }, { id: 'club4', name: '당근 방망이', cost: 30 }, { id: 'club3', name: '사탕 방망이', cost: 60 }, { id: 'club2', name: '황금 방망이', cost: 120 }];
