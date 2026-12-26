import json
S=['','일','이','삼','사','오','육','칠','팔','구','십']+['십'+x for x in '일이삼사오육칠팔구']
N=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉','열']+['열'+x for x in ['하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉']]
K=['','한','두','세','네','다섯','여섯','일곱','여덟','아홉','열']+['열'+x for x in ['한','두','세','네','다섯','여섯','일곱','여덟','아홉']]
def bat(w): return (ord(w[-1])-0xAC00)%28
gwa=lambda w:w+('과' if bat(w) else '와'); eul=lambda w:w+('을' if bat(w) else '를'); eun=lambda w:w+('은' if bat(w) else '는')
ro=lambda w:w+('으로' if bat(w) not in(0,8) else '로')
L={}
for i in range(1,20): L[f'c{i}']=N[i]+'!'; L[f'n{i}']=S[i]+'.'
for i in range(2,20): L[f'jt{i}']=f'콩 {K[i]} 개가 되게 모아 주세요.'; L[f'h{i}']=f'콩은 모두 {K[i]} 개예요. 숨은 콩은 몇 개일까요?'
for i in range(1,19): L[f'sp{i}']=f'콩 {K[i]} 개짜리 떡 주세요!'
for i in range(3,11): L[f'al{i}']=f'콩 {K[i]} 개를 가르는 방법을 모두 찾아보세요.'
for a in range(1,11):
  for b in range(1,11):
    if a+b<=10 or (a<=9 and b<=9) or (a==10 and b<=9) or (b==10 and a<=9):
      L[f'fj{a}_{b}']=f'{gwa(N[a])} {eul(N[b])} 모으면, {N[a+b]}!'
      L[f'fs{a}_{b}']=f'{eun(N[a+b])}, {gwa(N[a])} {ro(N[b])} 가를 수 있어요.'
L.update(
p1='딱 맞아요!',p2='잘 먹겠습니다!',p3='우와, 말랑말랑해요!',p4='고마워요!',p5='냠냠, 맛있어요!',p6='고맙습니다!',
under='조금 모자라요!',over='너무 많아요!',bye='아이, 배고파요.',twin='쌍둥이 떡! 최고예요!',fever='달빛이 반짝반짝! 신난다!',combo='연속 성공!',
dup='그건 벌써 찾았어요!',open='보물 상자가 열렸어요!',hard='이 떡은 굳어서 자를 수 없어요. 붙여서 써 보세요.',
t_join='떡을 밀어서, 다른 떡에 딱 붙여 보세요.',t_cut='손가락으로 떡을 위에서 아래로, 싹둑 잘라 보세요.',t_plate='손님에게 떡을 가져다주세요.',t_count='콩을 톡톡 누르면서 세어 보세요.',t_undo='괜찮아요. 떡은 다시 붙일 수 있어요.',t_hats='별사탕으로 모자를 살 수 있어요.',
story='달님이 배가 고파서 홀쭉해졌어요. 콩떡을 만들어서, 달님을 통통하게 해 주세요!',clear='달님이 조금 더 통통해졌어요!',lose='아이고, 아쉬워요. 한 번 더 해 볼까요?',full='보름달이 떴어요! 모두 모여서 잔치를 해요!',
r_shop='손님이 말하는 콩의 수에 맞춰서, 떡을 만들어 주세요.',r_tiger='호랑이가 내려와요! 콩의 수를 딱 맞춰서, 떡을 던져 주세요.',r_goblin='도깨비가 감투로 콩을 숨겼어요. 숨은 콩의 수만큼, 떡을 던져 주세요.',r_chest='같은 떡을 여러 가지로 잘라서, 보물 상자를 열어 보세요.',r_free='떡을 마음대로 붙이고 잘라 보세요.',
tg1='어흥! 떡 하나 주면 안 잡아먹지!',tg2='어흥! 더 줘!',tg3='아, 배부르다. 이제 잘래.',tg4='어흥! 이게 아니야!',
gb1='이히히! 내 감투를 쓰면 안 보인다!',gb2='앗, 들켰다!',gb3='이히히, 틀렸지!',gb4='으악! 내가 졌다!',gb5='모두 몇 개게?',
m_go='자, 시작!',m_hat='모자 가게.',m_free='말랑 놀이터.',m_map='달님 지도.')
for i in range(2,20):
  del L[f'jt{i}']; del L[f'h{i}']
for k in ['combo','t_undo','m_go','m_free','m_map','t_count','alldone','more']: L.pop(k,None)
for i in range(3,16): L[f'br{i}']=f'콩 {K[i]} 개를, 둘로 나눠 주세요!'
L.update(rest='나머지도 주세요!',br_no='떡을 잘라서, 둘로 나눠 주세요.',rush='급해요! 빨리 주세요!',t_br='새 손님이에요! 떡 하나를 둘로 갈라서, 따로따로 주세요.',facts='오늘 만든 떡이에요.')
for a in range(1,19):
  for b in range(1,19):
    if a+b<=19 and f'fj{a}_{b}' not in L:
      L[f'fj{a}_{b}']=f'{gwa(N[a])} {eul(N[b])} 모으면, {N[a+b]}!'
      L[f'fs{a}_{b}']=f'{eun(N[a+b])}, {gwa(N[a])} {ro(N[b])} 가를 수 있어요.'
for i in range(1,16): L[f'tw{i}']=f'어흥! 콩 {K[i]} 개짜리 떡!'
for i in range(3,19): L[f'gw{i}']=f'콩은 모두 {K[i]} 개! 숨은 콩은 몇 개게?'
for k in ['gb5','bye']: pass
json.dump(L,open('lines.json','w'),ensure_ascii=False,indent=0); print(len(L),sum(map(len,L.values())))
