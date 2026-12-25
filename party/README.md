# 와글와글 파티섬

2명부터 14명까지 함께 하는 한국어 웹 파티 보드게임입니다. 모두가 한꺼번에 주사위를 굴려 섬을 돌고, 한 번 굴릴 때마다 미니게임을 합니다. 미니게임은 46가지이고, 모두 14명이 한 번에 할 수 있습니다. 컴퓨터 친구가 있어서 혼자서도 됩니다.

- 설치와 빌드가 없습니다. 정적 파일이라 웹 서버에 올리면 바로 열립니다.
- 한 사람이 방을 만들면 네 자리 방 번호가 나오고, 나머지는 번호를 적어 들어옵니다. `주소?1234`처럼 번호를 붙인 주소도 됩니다.
- 방을 만든 기기가 놀이를 계산하고 나머지 기기와 바로 연결됩니다(WebRTC, PeerJS). 방 번호를 찾을 때만 PeerJS의 공개 서버를 씁니다. 이름은 놀이하는 기기끼리만 주고받고 서버에 저장하지 않습니다.
- 인터넷이 끊겨도 자리를 맡아 두고, 방을 만든 기기가 새로고침되면 '하던 방 이어 열기'로 되살립니다.

## 파일
- `js/room.js` 방 진행(보드판, 고르기, 결과), `js/boards.js` 섬 세 곳의 길과 물건
- `js/core.js` 미니게임 계산, `js/games/` 미니게임 46개(규칙과 그림이 한 파일에)
- `js/view.js` 미니게임 화면, `js/boardview.js` 보드판 화면, `js/plaza.js` 대기실과 시상대
- `js/ui.js` 글과 단추, `js/net.js` 연결, `js/input.js` 조작, `js/audio.js` 소리(그 자리에서 합성)
- `js/quiz.js` OX 문제와 풀이

## 시험
- `node test/sim.mjs all 2` 컴퓨터끼리 미니게임 전부, `node test/room.mjs` 한 판 전체
- `test/play.html` 미니게임 하나만 띄우기: 콘솔에서 `go('ice', 14, 0, 8)`

## 쓴 것
three.js r180(MIT), PeerJS 1.5.5(MIT), 주아체(OFL). 라이선스는 `vendor/`에 있습니다. 그림과 소리, 캐릭터는 모두 새로 만든 것입니다.

## 배경음악
`assets/bgm/`의 12곡은 `test/music/bgm.py`에 적힌 악보로 만들었습니다. 고치려면 fluidsynth, ffmpeg, FluidR3 GM 악기 모음을 갖추고 `python3 bgm.py 곡이름`을 돌린 뒤 `out/`의 mp3를 옮깁니다. 곡 길이가 바뀌면 `js/audio.js`의 `LEN`도 고칩니다. 게임마다 쓰는 곡은 `js/main.js`의 `TUNE`에 있습니다.
악기 소리: FluidR3 GM SoundFont, © 2000-2002, 2008 Frank Wen, MIT License.

## 캐릭터 얼굴과 자판
- 단추에 `data-pk`를 붙이면 자판으로 눌립니다(s 스페이스, x X, l r 화살표, 숫자).

## 친구들
- 24명은 같은 저장소 「작은 섬, 느린 하루」(`slow-island/`)의 점토 이웃들이다. 모형을 바꾸면 `python3 test/friends/bake.py <slow-island 폴더>`로 다시 묶는다(`assets/friends/*.bin`, `js/friends.js`).
- `js/clay.js`: 묶음 풀기, 2등신 다듬기, 뼈마디 11개, 점토 살결과 얼굴 그림(셰이더). `js/chars.js`: 이름·즐기는 일·성격(`ANIMALS`, `TEMPER`), 모자, 동작.
- 가벼운 모형(한 명 삼각형 1,800개)은 처음에 한꺼번에 받고, 자세한 모형(8,000개)은 내 캐릭터이거나 5명 이하일 때만 받는다.
- 확인: `test/chars.html?from=0|8|16`, `&back=1`, `&pose`, `&hat=all`.

## 놀이 시간
- 대기실에서 15~90분을 고르면 `Room.plan()`이 지금까지 한 판에 걸린 시간을 재서 남은 판 수를 맞춘다. `opt.min`을 0으로 두면 `opt.rounds` 판만 한다(시험용).
