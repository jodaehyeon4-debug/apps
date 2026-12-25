# 법을 바꿔라! 글자대로 로봇

로봇은 법판에 적힌 문장을 글자 그대로 지킵니다. 로봇 눈을 피해 낱말을 가져와 법을 고치고, 쫓겨난 이웃을 구하는 3D 액션 퍼즐입니다. 초등학교 5학년 사회 인권과 법 단원용으로, 12스테이지와 대왕전, 점수 도전, 헌법 조항 모으기가 들어 있습니다.

- 설치와 로그인 없이 `index.html`로 열립니다. 빌드가 없습니다. 학생 정보는 모으지 않고, 별과 기록만 그 기기에 저장합니다.
- 조작: 화살표나 WASD, 스페이스(집기·끼우기), Shift(달리기). 태블릿은 화면 단추.

## 구조
- `js/world.js` 규칙과 셈(그리기와 떨어져 있음): 법 문장, 로봇, 이웃, 수레, 대왕, 점수 도전
- `js/levels.js` 판 12개와 점수 도전의 지도, 법판, 낱말, 이웃, 힌트, 헌법 조항
- `js/view.js` 3D 그리기, `js/main.js` 화면과 조작, `js/audio.js` 소리
- `js/gfx.js` `js/clay.js` `js/chars.js` `js/friends.js` 는 `party/`에서 가져온 점토 친구와 그림 도구

## 시험
- `node test/solve.mjs` 판마다 정해진 풀이로 풀리는지
- `node test/laws.mjs` 끼울 수 있는 낱말을 모두 끼워 보고 풀리는 법을 모두 적음(엉뚱한 풀이 찾기)
- `node test/play.mjs 30 .35` 피할 줄 아는 가상 어린이로 난이도 재기(판 수, 반응 시간)
- `node test/live.mjs 폴더`, `node test/shot.mjs` 브라우저로 직접 하기와 화면 찍기. 정적 서버 8124, playwright-core 필요
- 주소: `?go=2-1` 그 판부터, `&now` 소개 없이, `?all` 모두 열기, `?lo` 낮은 화질

## 쓴 것
three.js(MIT), 주아체(OFL). 라이선스는 `vendor/`에 있습니다. 배경음악 악기 소리는 FluidR3 GM SoundFont, © 2000-2002, 2008 Frank Wen, MIT License.
헌법 문장은 현행 대한민국헌법에서 옮겼습니다.
