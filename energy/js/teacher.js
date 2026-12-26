const H = `
<h2>선생님 안내</h2>
<p>에너지, 날씨, 발전소 세 묶음에 실험이 21개 있어요. 하나에 3~5분쯤 걸려요. 처음부터 차례대로 해도 되고, 수업에 필요한 것만 골라 써도 돼요.</p>
<h3>수업에서 이렇게 써 보세요</h3>
<ul>
<li>먼저 예상을 고르고 실험을 해요. 결과가 나오면 ‘왜 그럴까?’를 누르기 전에 학생에게 먼저 물어봐 주세요.</li>
<li>아래 막대는 에너지의 양이에요. 색은 바뀌는데 전체 길이는 왜 그대로인지 물어봐 주세요.</li>
<li>오른쪽 위 창에서는 눈에 안 보이는 전자와 알갱이를 볼 수 있어요. 고무줄이나 도미노처럼 비슷한 장면도 있으니, 실험과 무엇이 비슷하고 무엇이 다른지 이야기하기 좋아요.</li>
<li>글 읽기를 어려워하는 학생은 ‘소리로 듣기’를 켜 주세요.</li>
</ul>
<h3>화면의 색</h3>
<ul>
<li>에너지: 위치는 초록, 운동은 파랑, 열은 빨강, 화학은 갈색, 전기는 보라, 빛은 노랑, 핵은 자주색이에요. 모든 실험에서 같아요.</li>
<li>날씨: 처음보다 뜨거워지면 빨강, 차가워지면 파랑이에요. 노란 줄기는 햇빛, 분홍 화살표는 땅에서 나가는 열, 파란 점은 수증기, 하얀 줄기는 바람이에요. 왼쪽 단추로 켜고 끌 수 있어요.</li>
</ul>
<h3>교육과정 (2022 개정)</h3>
<ul><li>[6과06-01] 기상 요소와 날씨, [6과06-03] 고기압과 저기압</li><li>[6과07-02] 온도가 다른 두 물체, [6과07-03] 열의 이동</li><li>[6과06-02]에서 구름은 날씨 4번에 나와요. 이슬과 안개는 없어요.</li><li>에너지와 발전소 묶음은 6학년에서 배우는 에너지의 종류와 전환을 미리 만나는 내용이에요.</li></ul>
<h3>실제와 다른 점</h3>
<p>학생이 물어볼 때 참고해 주세요.</p>
<ul>
<li>나무 태우기: 태울 때 나오는 에너지는 나무와 산소가 함께 있어야 나와요. 용수철 그림은 이해하기 쉽게 바꾼 것이에요.</li>
<li>전선: 전자는 실제로 1초에 1mm도 못 갈 만큼 느려요. 전선 전체에서 한꺼번에 움직이기 때문에 전구가 바로 켜져요. 집에서 쓰는 전기는 전자가 앞뒤로 왔다 갔다 해요.</li>
<li>발전소: 받은 에너지 중 전기로 바뀌는 비율을 화력 40%, 원자력 34%, 수력 90%, 태양광 20%로 계산했어요. 풍력 발전기는 날개 지름 90m, 최대 2,000kW예요. 불이 켜지는 집의 수는 비교하려고 정한 숫자예요.</li>
<li>원자력: 물이 지나가는 길이 두 개인 가압 경수로를 그렸어요. 실제로는 제어봉을 넣은 뒤에도 남은 열을 한동안 식혀야 해요.</li>
<li>날씨: 하늘을 옆에서 자른 한 면(너비 약 6.7km, 높이 3km)만 계산해요. 하루를 1분으로 줄여서 땅 가까운 공기가 실제보다 조금 더 뜨겁게 나와요. 공기와 구름이 햇빛을 흡수하는 것, 전선, 태풍은 넣지 않았어요.</li>
<li>땅속은 크게 늘려 그렸어요. 모래는 수십 cm, 바다는 약 8m 깊이까지예요.</li>
<li>날씨 8번의 ‘아주 많음’은 실제로 걱정하는 양보다 훨씬 많아요. 몇 도인지보다 더워진다는 점만 봐 주세요.</li>
</ul>
<h3>자료</h3>
<p>날씨 7번의 기온과 강수 기록은 미국 해양대기청(NOAA)의 2021~2024년 실제 자료예요. 하루에 1mm 이상 내리면 비나 눈이 온 날로 세었어요.</p>
<p>어디까지 했는지와 ‘내 기록’은 이 기기에만 저장돼요. ‘내 기록’을 열면 학생이 고른 예상과 실험 결과를 한눈에 볼 수 있어요.</p>`;
export function teacher(d, wipe) { d.innerHTML = H; const a = document.createElement('div'); a.className = 'acts'; const b = (t, c, f) => { const x = document.createElement('button'); x.className = c; x.textContent = t; x.onclick = () => f(x); a.append(x); }; b('닫기', 'big', () => d.close()); let sure = 0; b('진행 기록 지우기', 'act', x => { if (!sure++) { x.textContent = '한 번 더 누르면 지워요'; return; } wipe(); }); d.append(a); }

// 내 기록: 실험마다 내가 고른 예상과 알아낸 결과
export function record(d, qs, tabs, save) {
  const mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, log = save.log || {}, out = [mk('h2', '', '내 기록')], n = Object.keys(log).length;
  out.push(mk('p', '', `지금까지 ${n}가지를 예상하고 실험했어요. 예상과 결과가 달랐던 실험은 노란색이에요. 왜 달랐는지 짝에게 설명해 보세요.`));
  tabs.forEach((name, t) => { const l = qs.filter(q => q.t === t && log[q.key]); if (!l.length) return; out.push(mk('h3', '', name)); for (const q of l) { const [mine, real, fact] = log[q.key], c = mk('div', 'rec' + (mine === real ? '' : ' diff')); c.append(mk('b', '', q.n), mk('span', '', mine === real ? `내 예상: ${mine} (맞았어요)` : `내 예상: ${mine} / 답: ${real}`), mk('p', '', fact)); out.push(c); } });
  const a = mk('div', 'acts'), b = mk('button', 'big', '닫기'); b.onclick = () => d.close(); a.append(b); out.push(a); d.replaceChildren(...out);
}
