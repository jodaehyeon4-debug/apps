// 밤마다 나오는 것과 글. a: 각 단위(도), gap: 다음 것이 나올 때까지의 초
const R = { ang: 0, dir: 1 }, L = { ang: 180, dir: -1 }, T1 = { ang: 20, dir: 1 }, T2 = { ang: 165, dir: -1 };
export const NIGHTS = [
  { name: '첫 불', sub: '빛을 벌려 배 찾기', learn: '각의 크기, 직각과 1도', tools: ['beam'], fog: .95,
    intro: '“사흘 안에 돌아오마. 그동안 등대를 부탁한다. 무전에 각도가 들어오면, 기준 빛에서 그만큼 벌려 배를 비추어라.”',
    waves: [
      { base: R, list: ['ship:90', 'ship:45', 'ship:135'], gap: 30, marks: 1, slow: .7 },
      { base: R, list: ['ship', 'ship', 'ship', 'ship'], gap: 9, step: 10, marks: 1, say: '직각을 똑같이 90으로 나눈 하나가 1°예요. 이제 표시 없이 어림해 봐요.', cap: '물결이 몰려와요' },
      { base: L, list: ['ship', 'ship', 'ship', 'ship', 'ship', 'ship'], gap: 5.5, step: 10, say: '기준 빛이 왼쪽으로 옮겨 갔어요. 이제 왼쪽에서부터 벌려야 해요.' },
      { base: R, list: ['ship', 'ship', 'ship', 'ship', 'ship', 'ship', 'ship', 'ship', 'ship'], gap: 4.2, step: 5, say: '배가 한꺼번에 몰려와요. 암초에 가까운 배부터 비추세요!' }] },
  { name: '먹물이 떼', sub: '눈대중으로 대포 쏘기', learn: '각도 어림하기', tools: ['beam', 'cannon'], fog: .7,
    intro: '“안개가 짙은 밤에는 먹물이가 기어 나온다. 몇 도 방향인지 눈대중으로 재어 대포를 쏘아라.”',
    waves: [
      { base: R, list: ['blob:90', 'blob:60', 'blob'], gap: 22, step: 10, marks: 1, slow: .75 },
      { base: R, list: ['blob', 'blob', 'ship', 'blob', 'ship'], gap: 8, step: 10 },
      { base: L, list: ['blob', 'ship', 'hop', 'blob', 'ship', 'blob', 'hop'], gap: 5.5, step: 10 },
      { base: R, list: ['twin', 'blob', 'ship', 'twin', 'hop', 'blob', 'ship', 'twin', 'blob', 'blob'], gap: 4.8, step: 10, say: '덩치가 큰 놈은 맞으면 둘로 갈라져요!' }] },
  { name: '황동 각도기', sub: '각도기로 정확히 재기', learn: '각도기로 각도 재기', tools: ['beam', 'cannon', 'pro'], pro: 99, fog: .6,
    intro: '“갑옷거북은 등의 보석을 정확히 맞혀야 물러난다. 창고에 내 황동 각도기가 있다.”',
    waves: [
      { base: R, list: ['turtle:70', 'turtle'], gap: 40, step: 10, slow: .8 },
      { base: L, list: ['turtle', 'turtle', 'blob'], gap: 16, step: 5, say: '기준이 왼쪽이에요. 왼쪽 0에서 시작하는 눈금을 읽어야 해요.' },
      { base: R, list: ['turtle', 'blob', 'hop', 'turtle', 'blob', 'turtle', 'blob'], gap: 7, step: 5 },
      { base: T1, list: ['turtle', 'blob', 'turtle', 'twin', 'turtle', 'turtle'], gap: 7, step: 5, say: '기준 빛이 기울었어요. 각도기 끝의 손잡이를 돌려 밑금을 기준 빛에 맞추세요.' }] },
  { name: '입쩍이의 밤', sub: '예각, 직각, 둔각 종 치기', learn: '예각과 둔각', tools: ['beam', 'bell', 'cannon'], fog: .6,
    intro: '“입쩍이에게는 대포가 안 통한다. 벌린 입에 맞는 종소리를 들려주어라.”',
    waves: [
      { base: R, list: ['fish:50', 'fish:90', 'fish:130', 'fish', 'fish'], gap: 9, slow: .8 },
      { base: R, list: ['fish', 'fish', 'ship', 'fish', 'fish', 'ship', 'fish'], gap: 5, step: 10 },
      { base: L, list: ['fish', 'blob', 'fish', 'fish', 'ship', 'fish', 'blob', 'fish', 'fish'], gap: 3, step: 10 },
      { base: R, list: ['fish', 'fish', 'twin', 'fish', 'fish', 'ship', 'fish', 'hop', 'fish', 'fish', 'ship', 'fish', 'fish'], gap: 2.2, step: 10, say: '입쩍이가 떼로 와요! 가까운 놈부터 종을 치세요.' }] },
  { name: '대왕문어', sub: '우두머리', learn: '어림하고 고쳐 쏘기', tools: ['beam', 'cannon', 'pro'], fog: .75, boss: 1, red: .5,
    intro: '“그놈은 다리부터 올라온다. 빨판을 모두 맞히면 눈을 뜬다. 그때 쏘아라.”',
    waves: [{ base: R, list: ['ship', 'blob', 'hop', 'ship', 'blob', 'twin'], gap: 5, step: 5 }, { base: R, octo: 4 }] },
  { name: '갈라진 안개', sub: '빛 조각을 이어 붙이기', learn: '각도의 합과 차', tools: ['beam', 'shard'], fog: .8,
    intro: '“안개 벽이 갈라지면 빛 조각으로 틈을 메워라. 모자라도, 넘쳐도 안 된다.”',
    waves: [
      { base: R, list: ['gap+', 'gap+', 'gap+'], gap: 60, slow: .8 },
      { base: R, list: ['gap-', 'ship', 'gap-', 'gap+', 'ship'], gap: 8, step: 5, say: '이미 채워진 곳이 있어요. 전체에서 그만큼을 빼고 남은 만큼만 채우세요.' },
      { base: L, list: ['gap+', 'ship', 'gap-', 'ship', 'gap-', 'ship', 'gap+'], gap: 5.5, step: 5 },
      { base: R, list: ['gap-', 'ship', 'ship', 'gap+', 'ship', 'gap-', 'ship', 'ship', 'gap+'], gap: 3.4, step: 5, say: '안개 벽 사이로 배까지 들어와요. 어느 쪽이 급한지 보고 움직이세요.' }] },
  { name: '세모 봉인', sub: '우두머리', learn: '삼각형 세 각의 크기의 합', tools: ['beam', 'cannon', 'pro'], fog: .85, boss: 1, red: .55,
    intro: '“그림자 고래를 가두려면 봉인등 세 개가 필요하다. 먼저 깨진 봉인석을 맞추어 보아라.”',
    waves: [{ base: R, tear: 3 }, { base: R, seal: 3, hp: 3 },
      { base: L, list: ['blob', 'twin', 'ship', 'hop', 'blob', 'ship', 'twin', 'blob'], gap: 4.6, step: 5, say: '고래가 봉인을 찢고 먹물이를 뱉어 내요. 등대를 지키세요!' },
      { base: R, seal: 3, hp: 4 }] },
  { name: '네모 봉인', sub: '우두머리', learn: '사각형 네 각의 크기의 합', tools: ['beam', 'cannon', 'pro'], fog: .85, boss: 1, red: .55,
    intro: '“고래가 더 커져서 돌아왔다면, 이번에는 봉인등이 네 개여야 한다.”',
    waves: [{ base: R, tear: 4 }, { base: R, seal: 4, hp: 3 },
      { base: T1, list: ['hop', 'turtle', 'ship', 'twin', 'blob', 'ship', 'turtle', 'hop', 'twin'], gap: 4.2, step: 5, say: '고래가 꼬리로 바다를 뒤집었어요. 기준 빛이 기울었어요!' },
      { base: R, seal: 4, hp: 4 }] },
  { name: '폭풍이 치는 밤', sub: '마지막 밤', learn: '배운 것 모두', tools: ['beam', 'cannon', 'pro', 'bell', 'shard'], fog: .8, boss: 1, red: .35, storm: 1,
    intro: '먼바다에서 작은 불빛이 깜빡여요. 등대지기의 배예요. 돌아올 때까지 불을 꺼뜨리지 마세요!',
    waves: [
      { base: T1, list: ['ship', 'blob', 'fish', 'turtle', 'gap+', 'fish', 'hop', 'fish', 'ship'], gap: 5, step: 5 },
      { base: T2, list: ['fish', 'ship', 'gap-', 'twin', 'fish', 'turtle', 'ship', 'fish', 'blob', 'fish'], gap: 3.5, step: 5 },
      { base: R, octo: 2 }, { base: R, seal: 3, hp: 2 }, { base: R, seal: 4, hp: 2 },
      { base: R, list: ['keeper:74'], gap: 5, step: 1, say: '등대지기의 배예요. 마지막으로 빛을 비춰 주세요!' }] },
];
export const TIPS = { // 처음 만날 때 바다 구석에 뜨는 시범과 한 줄
  ship: '바다를 누른 채 돌리다가 손을 떼면 불이 켜져요',
  blob: '몇 도인지 어림해서 숫자를 넣고 쏘세요',
  hop: '옆으로 10°씩 뛰어요. 뛴 다음에 쏘세요',
  super: '단추를 누르고, 많이 덮을 곳으로 빛을 돌리세요',
  turtle: '기준 빛이 닿은 쪽 0에서부터 눈금을 읽으세요',
  fish: '노란 입에 맞는 종을 치세요',
  'gap+': '더해서 틈과 똑같은 각도를 만드세요',
  'gap-': '전체에서 푸른 만큼을 빼면 남은 틈이에요',
  seal: '물음표 등불에서 빛을 돌려 나머지 한 각을 만드세요',
};
export const PERKS = {
  beam: ['넓은 렌즈', '등대 빛이 양쪽으로 1.5°씩 넓어져요.'], ball: ['묵직한 포탄', '포탄이 커져서 조금 빗나가도 맞아요.'], pierce: ['꿰뚫는 포탄', '한 발이 뒤에 있는 괴물까지 맞혀요.'],
  heart: ['여벌 등불', '등불이 하나 늘어나요.'], slow: ['잔잔한 물살', '모두 8% 느리게 다가와요.'], pro: ['각도기 손질', '각도기를 밤마다 두 번 더 꺼낼 수 있어요.'],
  push: ['번지는 빛', '배를 찾을 때마다 괴물이 뒤로 밀려나요.'], guard: ['침착한 손', '한 번 실수해도 연속 성공이 끊기지 않아요.'], mark: ['직각 부표', '90° 자리에 늘 부표가 떠 있어요.'],
};
export const RADIO = { 고깃배: '만선이라 배가 무거워요', 우편선: '편지가 젖겠어요', 돛단배: '바람이 멎었어요', 연락선: '손님이 많이 타고 있어요', 통통배: '기름이 얼마 안 남았어요', 귤배: '귤이 막 굴러다녀요', 예인선: '밧줄이 풀렸어요', 병원선: '환자가 기다려요', 등대지기: '나다. 불이 보이는구나' };
