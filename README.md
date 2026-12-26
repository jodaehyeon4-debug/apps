# 선생님의 웹앱 서랍

지금까지 만든 웹앱·게임을 한곳에서 바로 여는 모음 사이트입니다 (GitHub Pages, 빌드 없음).

## 파일
- `index.html` — 화면 전체 (과목·학년·상태 필터, 검색, 링크 복사, QR)
- `apps.json` — 앱 목록 (기획 중인 앱도 여기에)
- `thumbs/` — 카드 그림
- `qrcode.js` — QR 생성 (qrcode-generator, MIT)

## 저절로 채워지는 것
`.github/workflows/drawer.yml`이 이 저장소에 push하거나 Pages가 새로 나올 때, 그리고 하루 두 번(13:12, 21:12, Claude 예약 작업이 직접 돌림) (30분 예약은 GitHub 사정으로 네댓 시간에 한 번쯤만 돎, 2026-12-26 확인) `tools/sync.mjs`를 돌려 `apps.json`과 `thumbs/`를 고칩니다. 토큰을 따로 넣을 필요가 없습니다.

- **새 앱:** Pages가 켜진 새 저장소, 또는 이 저장소에 새로 생긴 폴더(`party/`처럼 `index.html`이 든 것)를 찾아 카드를 만듭니다. 제목은 `<title>`, 설명은 `<meta name="description">`이나 README 첫 문단에서 가져오고, 그림은 첫 화면을 찍습니다. `hub.json`이 있으면 그 내용을 씁니다.
- **이름과 방향:** 게임의 `<title>`이 바뀌면 카드 제목을, 소개 글이 크게 바뀌면 카드 설명을 고치고 그림을 다시 찍습니다. `hub.json`의 설명·과목·학년·상태를 고치면 고친 항목이 카드에 옮겨집니다.
- **기획 중인 앱:** `"expect"`에 적어 둔 주소가 열리면 카드에 연결하고 '체험'으로 바꿉니다.
- **그림:** 자동으로 찍은 그림은 앱이 바뀌면 사흘에 한 번까지 새로 찍습니다.

`apps.json`은 손으로 고쳐도 됩니다. 앱 쪽이 바뀌기 전까지 그대로 남습니다. 자동으로 고치지 않을 카드에는 `"lock": true`를 적습니다. 어디까지 확인했는지는 `tools/state.json`에 있습니다.
이 저장소에 push하기 전에는 자동 커밋이 있을 수 있으니 `git pull --rebase`를 하세요.

GitHub 밖에 있는 앱(Firebase `web.app`, 구글 Apps Script, Claude 아티팩트)은 자동으로 찾을 수 없어서 `apps.json`에 직접 적습니다.

카드로 만들지 않을 저장소는 `apps.json`의 `site.ignoreRepos`에, 폴더는 `site.ignorePaths`에 적습니다.

## hub.json (각 앱 저장소의 맨 위 폴더에 둠)
```json
{
  "title": "역사재판",
  "desc": "변명하는 역사 인물을 사료로 반박하는 법정 추리 게임.",
  "subjects": ["사회"],
  "grades": [5, 6],
  "status": "live",
  "thumb": "hub-thumb.jpg",
  "links": [{ "label": "교사용 화면", "url": "teacher.html" }]
}
```
- `status`: `live`(바로 쓰기) · `dev`(개발중·체험 가능) · `plan`(기획 중, 링크 없음)
- `subjects`: 사회 · 도덕 · 과학 · 수학 · 음악 · 체육 · 실과·정보 · 수업 도구 (국어·영어·미술 등 새 과목도 그대로 쓰면 필터에 생김)
- `grades`: 숫자 1~6, 또는 `"어른"`
- `url`을 빼면 그 저장소의 Pages 주소가 됩니다. `thumb`·`links`의 상대 경로는 그 앱 기준입니다.
- 카드에서 숨기려면 `"hide": true`

## 기획 중인 앱 추가
`apps.json`에 `"status": "plan"`, `"url": ""`로 넣고 `thumbs/`에 그림을 둡니다. 올라올 주소를 알면 `"expect"`에 적어 두세요. 그 주소가 열리는 순간 카드가 연결됩니다.

## 비밀번호
학년이 '어른'뿐이거나 과목이 '쉬는 시간'뿐인 카드는 저절로 잠깁니다. 카드나 `hub.json`에 `"pass": true`나 `"pass": false`를 적으면 그것을 따릅니다. 한 번 풀면 그 탭을 닫을 때까지 풀려 있습니다.

비밀번호는 저장소에 적지 않습니다. `apps.json`의 `site.gate`에는 비밀번호를 거꾸로 알아낼 수 없는 짧은 확인값만 있습니다. 서랍의 카드만 잠그는 것이라, 게임 주소를 직접 열면 그대로 열립니다.
