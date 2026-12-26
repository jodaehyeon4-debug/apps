// 밤마다 나오는 것과 글. a: 각 단위(도), gap: 다음 것이 나올 때까지의 초
const R = { ang: 0, dir: 1 }, L = { ang: 180, dir: -1 }, T1 = { ang: 20, dir: 1 }, T2 = { ang: 165, dir: -1 };
export const NIGHTS = [
  { name: '첫 불', sub: '빛을 벌려 배 찾기', learn: '각의 크기, 직각과 1도', tools: ['beam'], fog: .95,
    intro: '등대지기가 사흘째 돌아오지 않습니다. 오늘 밤부터는 당신이 등대를 지킵니다. 무전으로 각도가 들어오면 기준 빛에서 그만큼 벌려 배를 비추세요.',
    waves: [
      { base: R, list: ['ship:90', 'ship:45', 'ship:135'], gap: 30, marks: 1, slow: .7 },
      { base: R, list: ['ship', 'ship', 'ship', 'ship'], gap: 9, step: 10, marks: 1 },
      { base: L, list: ['ship', 'ship', 'ship', 'ship', 'ship', 'ship'], gap: 5.5, step: 10, say: '기준 빛이 왼쪽으로 옮겨 갔습니다. 이제 왼쪽에서부터 벌려야 합니다.' },
      { base: R, list: ['ship', 'ship', 'ship', 'ship', 'ship', 'ship', 'ship', 'ship', 'ship'], gap: 4.2, step: 5, say: '배가 한꺼번에 몰려옵니다. 암초에 가까운 배부터 비추세요!' }] },
  { name: '먹물이 떼', sub: '눈대중으로 대포 쏘기', learn: '각도 어림하기', tools: ['beam', 'cannon'], fog: .7,
    intro: '안개에서 먹물이가 기어 나옵니다. 몇 도 방향인지 눈대중으로 재어 대포에 숫자를 넣으세요. 빗나가도 포탄이 날아간 각도를 보고 고쳐 쏘면 됩니다.',
    waves: [
      { base: R, list: ['blob:90', 'blob:60', 'blob'], gap: 22, step: 10, marks: 1, slow: .75 },
      { base: R, list: ['blob', 'blob', 'ship', 'blob', 'ship'], gap: 8, step: 10 },
      { base: L, list: ['blob', 'ship', 'hop', 'blob', 'ship', 'blob', 'hop'], gap: 5.5, step: 10 },
      { base: R, list: ['twin', 'blob', 'ship', 'twin', 'hop', 'blob', 'ship', 'twin', 'blob', 'blob'], gap: 4.8, step: 10, say: '덩치 큰 놈은 맞으면 둘로 갈라집니다!' }] },
  { name: '황동 각도기', sub: '각도기로 정확히 재기', learn: '각도기로 각도 재기', tools: ['beam', 'cannon', 'pro'], pro: 99, fog: .6,
    intro: '창고에서 등대지기의 황동 각도기를 찾았습니다. 갑옷거북은 이마의 보석을 정확히 맞혀야만 물러납니다. 각도기를 꺼내면 시간이 느려집니다.',
    waves: [
      { base: R, list: ['turtle:70', 'turtle'], gap: 40, step: 10, slow: .8 },
      { base: L, list: ['turtle', 'turtle', 'blob'], gap: 16, step: 5, say: '기준이 왼쪽입니다. 왼쪽 0에서 시작하는 눈금을 읽어야 합니다.' },
      { base: R, list: ['turtle', 'blob', 'hop', 'turtle', 'blob', 'turtle', 'blob'], gap: 7, step: 5 },
      { base: T1, list: ['turtle', 'blob', 'turtle', 'twin', 'turtle', 'turtle'], gap: 7, step: 5, say: '기준 빛이 기울었습니다. 각도기 끝의 손잡이를 돌려 밑금을 기준 빛에 맞추세요.' }] },
  { name: '입쩍이의 밤', sub: '예각, 직각, 둔각 종 치기', learn: '예각과 둔각', tools: ['beam', 'bell', 'cannon'], fog: .6,
    intro: '입쩍이는 대포가 통하지 않습니다. 벌린 입에 맞는 종소리를 들려주면 입을 다물고 달아납니다. 어느 쪽으로 누워 있든 벌어진 크기만 보세요.',
    waves: [
      { base: R, list: ['fish:50', 'fish:90', 'fish:130', 'fish', 'fish'], gap: 9, slow: .8 },
      { base: R, list: ['fish', 'fish', 'ship', 'fish', 'fish', 'ship', 'fish'], gap: 5, step: 10 },
      { base: L, list: ['fish', 'blob', 'fish', 'fish', 'ship', 'fish', 'blob', 'fish', 'fish'], gap: 3, step: 10 },
      { base: R, list: ['fish', 'fish', 'twin', 'fish', 'fish', 'ship', 'fish', 'hop', 'fish', 'fish', 'ship', 'fish', 'fish'], gap: 2.2, step: 10, say: '입쩍이 떼입니다! 가까운 놈부터 종을 치세요.' }] },
  { name: '대왕문어', sub: '우두머리', learn: '어림하고 고쳐 쏘기', tools: ['beam', 'cannon', 'pro'], fog: .75, boss: 1, red: .5,
    intro: '바다 밑에서 커다란 것이 떠오릅니다. 다리의 빨판을 모두 맞히면 문어가 눈을 뜹니다. 그때가 기회입니다.',
    waves: [{ base: R, list: ['ship', 'blob', 'hop', 'ship', 'blob', 'twin'], gap: 5, step: 5 }, { base: R, octo: 4 }] },
  { name: '갈라진 안개', sub: '빛 조각을 이어 붙이기', learn: '각도의 합과 차', tools: ['beam', 'shard'], fog: .8,
    intro: '안개 벽이 부채꼴로 밀려옵니다. 빛 조각을 이어 붙여 벌어진 틈을 빈틈없이 채우세요. 모자라도, 넘쳐도 안 됩니다.',
    waves: [
      { base: R, list: ['gap+', 'gap+', 'gap+'], gap: 60, slow: .8 },
      { base: R, list: ['gap-', 'ship', 'gap-', 'gap+', 'ship'], gap: 8, step: 5, say: '이미 채워진 곳이 있습니다. 전체에서 그만큼을 빼고 남은 만큼만 채우세요.' },
      { base: L, list: ['gap+', 'ship', 'gap-', 'ship', 'gap-', 'ship', 'gap+'], gap: 5.5, step: 5 },
      { base: R, list: ['gap-', 'ship', 'ship', 'gap+', 'ship', 'gap-', 'ship', 'ship', 'gap+'], gap: 3.4, step: 5, say: '안개 벽 사이로 배까지 들어옵니다. 어느 쪽이 급한지 보고 움직이세요.' }] },
  { name: '세 등불의 봉인', sub: '우두머리', learn: '삼각형 세 각의 크기의 합', tools: ['beam', 'cannon', 'pro'], fog: .85, boss: 1, red: .55,
    intro: '등대지기의 일지에 그림자 고래를 가두는 법이 적혀 있습니다. 깨진 세모 봉인석의 세 귀퉁이를 한 점에 모아 보라고 합니다.',
    waves: [{ base: R, tear: 3 }, { base: R, seal: 3, hp: 4 },
      { base: L, list: ['blob', 'twin', 'ship', 'hop', 'blob', 'ship', 'twin', 'blob'], gap: 4.6, step: 5, say: '고래가 봉인을 찢고 먹물이를 뱉어 냅니다. 등대를 지키세요!' },
      { base: R, seal: 3, hp: 7 }] },
  { name: '네 등불의 봉인', sub: '우두머리', learn: '사각형 네 각의 크기의 합', tools: ['beam', 'cannon', 'pro'], fog: .85, boss: 1, red: .55,
    intro: '고래가 더 커져서 돌아왔습니다. 이번에는 등불 네 개가 필요합니다. 네모 봉인석도 귀퉁이를 모아 보세요.',
    waves: [{ base: R, tear: 4 }, { base: R, seal: 4, hp: 4 },
      { base: T1, list: ['hop', 'turtle', 'ship', 'twin', 'blob', 'ship', 'turtle', 'hop', 'twin'], gap: 4.2, step: 5, say: '고래가 꼬리로 바다를 뒤집었습니다. 기준 빛이 기울었습니다!' },
      { base: R, seal: 4, hp: 6 }] },
  { name: '폭풍이 치는 밤', sub: '마지막 밤', learn: '배운 것 모두', tools: ['beam', 'cannon', 'pro', 'bell', 'shard'], fog: .8, boss: 1, red: .35, storm: 1,
    intro: '먼바다에서 불빛 하나가 깜빡입니다. 등대지기의 배입니다. 폭풍을 뚫고 돌아올 때까지 불을 꺼뜨리지 마세요.',
    waves: [
      { base: T1, list: ['ship', 'blob', 'fish', 'turtle', 'gap+', 'fish', 'hop', 'fish', 'ship'], gap: 5, step: 5 },
      { base: T2, list: ['fish', 'ship', 'gap-', 'twin', 'fish', 'turtle', 'ship', 'fish', 'blob', 'fish'], gap: 3.5, step: 5 },
      { base: R, octo: 2 }, { base: R, seal: 3, hp: 3 }, { base: R, seal: 4, hp: 3 },
      { base: R, list: ['keeper:74'], gap: 5, step: 1, say: '등대지기의 배입니다. 마지막으로 빛을 비춰 주세요!' }] },
];
export const TIPS = {
  ship: ['배를 비추기', '무전에 적힌 각도만큼 빛을 벌리세요. 바다를 누른 채 돌리다가 손을 떼면 불이 켜집니다. 직각을 똑같이 90으로 나눈 하나가 1°입니다.'],
  blob: ['대포로 쏘기', '기준 빛에서 먹물이까지 몇 도 벌어졌는지 어림해서 숫자를 넣고 발사하세요. 직각인 90°보다 좁은지 넓은지부터 보면 쉽습니다.'],
  hop: ['폴짝이', '노란 점무늬 먹물이는 가만히 있지 않습니다. 옆으로 10°씩 폴짝 뛰니, 뛴 다음에 다시 어림해서 쏘세요.'],
  super: ['직각 불꽃', '연속으로 맞혀서 불꽃이 가득 찼습니다. 단추를 누르고 빛을 돌리면 한 번에 90°를 환하게 태웁니다. 어디를 덮어야 가장 많이 막을지 골라 보세요.'],
  turtle: ['각도기로 재기', '각도기를 꺼내고, 기준 빛이 닿은 쪽의 0에서 시작하는 눈금을 따라가며 보석이 있는 곳의 숫자를 읽으세요. 갑옷거북은 정확히 맞아야만 물러납니다.'],
  fish: ['종 치기', '직각보다 작으면 예각, 직각보다 크고 180°보다 작으면 둔각입니다. 노란 입을 가진 맨 앞의 입쩍이에게 맞는 종을 치세요.'],
  'gap+': ['빛 조각 잇기', '조각의 각도를 더해서 틈의 각도와 똑같이 만드세요. 넘치면 조각이 모두 튕겨 나옵니다.'],
  'gap-': ['남은 틈 채우기', '흰 숫자는 틈 전체의 각도, 푸른 숫자는 이미 채워진 각도입니다. 전체에서 채워진 만큼을 빼면 남은 틈이 나옵니다.'],
};
export const PERKS = {
  beam: ['넓은 렌즈', '등대 빛이 양쪽으로 1.5°씩 넓어집니다.'], ball: ['묵직한 포탄', '포탄이 커져서 조금 빗나가도 맞습니다.'], reload: ['기름칠한 포신', '대포를 두 배 빨리 다시 쏩니다.'],
  heart: ['여벌 등불', '등불이 하나 늘어납니다.'], slow: ['잔잔한 물살', '모두 8% 느리게 다가옵니다.'], pro: ['각도기 손질', '각도기를 밤마다 두 번 더 쓸 수 있습니다.'],
  push: ['번지는 빛', '배를 찾을 때마다 괴물이 뒤로 밀려납니다.'], guard: ['침착한 손', '연속 성공이 한 번의 실수로는 끊기지 않습니다.'], mark: ['직각 부표', '90° 자리에 늘 부표가 떠 있습니다.'],
};
export const RADIO = { 고깃배: '만선이라 배가 무겁습니다', 우편선: '편지가 젖겠습니다', 돛단배: '바람이 멎었습니다', 연락선: '손님이 많이 타고 있습니다', 통통배: '기름이 얼마 안 남았습니다', 귤배: '귤이 굴러다닙니다', 예인선: '밧줄이 풀렸습니다', 병원선: '환자가 기다립니다', 등대지기: '나다. 불이 보이는구나' };
