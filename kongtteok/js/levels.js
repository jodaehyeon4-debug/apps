// 열다섯 밤. t 종류, M 가장 큰 수, k 떡이 나오는 꼴, n 손님(또는 먹일) 수, s 자리, p 기다리는 시간(초)
export const LV = [
  { t: 'shop', M: 5, k: 'join', n: 6, s: 1, p: 60, tut: 'join', dots: 1 },
  { t: 'shop', M: 5, k: 'cut', n: 7, s: 1, p: 60, tut: 'cut', dots: 1 },
  { t: 'tiger', M: 5, k: 'mix', n: 6, w: 1, v: 62, dots: 1 },
  { t: 'shop', M: 7, k: 'mix', n: 9, s: 2, p: 54, br: .34 },
  { t: 'chest', L: [4, 5, 6], p: 60 },
  { t: 'goblin', M: 7, n: 7, p: 45 },
  { t: 'shop', M: 9, k: 'mix', n: 10, s: 3, p: 56, br: .25, rush: .2 },
  { t: 'tiger', M: 9, k: 'mix', n: 9, w: 2, v: 78 },
  { t: 'shop', M: 9, k: 'mix', n: 11, s: 3, p: 56, hard: .4, br: .25, rush: .2 },
  { t: 'shop', M: 10, k: 'ten', n: 10, s: 2, p: 50, br: .4 },
  { t: 'chest', L: [8, 9, 10], p: 75, mv: 1 },
  { t: 'goblin', M: 10, n: 9, p: 40 },
  { t: 'shop', M: 15, k: 'teen', n: 10, s: 2, p: 70, hard: .2, br: .2, rush: .15 },
  { t: 'goblin', M: 18, n: 9, p: 46, teen: 1 },
  { t: 'tiger', M: 12, k: 'mix', n: 12, w: 2, v: 92, hard: .2, last: 1 },
];
export const KIND = { shop: '떡집 장사', tiger: '호랑이 고개', goblin: '도깨비 감투', chest: '보물 상자' };
export const NOTE = ['5까지 모으기', '5까지 가르기', '5까지 모으기와 가르기', '7까지 모으기와 가르기', '4, 5, 6을 여러 가지로 가르기', '7까지, 숨은 수 찾기', '9까지 모으기와 가르기', '9까지, 두 수를 한꺼번에', '9까지, 자를 수 없는 굳은 떡', '10이 되는 모으기, 10 가르기', '8, 9, 10을 여러 가지로 가르기', '10까지, 숨은 수 찾기', '10보다 큰 수 모으기와 가르기', '10보다 큰 수에서 숨은 수 찾기', '12까지 섞어서 마무리'];
export const HATS = [[0, 0, '모자 없이'], [3, 20, '꽃'], [2, 30, '왕 리본'], [1, 40, '야구 모자'], [10, 50, '바람개비'], [6, 60, '요리사 모자'], [4, 70, '안전모'], [7, 80, '산타 모자'], [5, 90, '마법사 모자'], [9, 100, '갓']];
export const TOOLS = [['fan', 40, '느긋한 부채', '손님이 더 오래 기다려요'], ['heart', 60, '하트 방석', '하트가 하나 늘어나요'], ['bag', 80, '복주머니', '별사탕을 하나씩 더 받아요']];
// 세 밤마다 철이 바뀌고, 호랑이와 도깨비의 밤은 하늘빛이 다르다
export const mood = d => { const t = LV[d - 1]?.t; return t == 'tiger' || t == 'goblin' ? t : ['spring', 'summer', 'autumn', 'winter', 'full'][Math.max(0, Math.ceil(d / 3) - 1)]; };
