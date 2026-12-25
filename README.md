# 선생님의 웹앱 서랍

지금까지 만든 웹앱·게임을 한곳에서 바로 여는 모음 사이트입니다 (GitHub Pages, 빌드 없음).

## 파일
- `index.html` — 화면 전체 (과목·학년·상태 필터, 검색, 링크 복사, QR)
- `apps.json` — 앱 목록 (기획 중인 앱도 여기에)
- `thumbs/` — 카드 그림
- `qrcode.js` — QR 생성 (qrcode-generator, MIT)

## 앱이 자동으로 반영되는 방식
페이지를 열 때마다 두 가지를 확인합니다. 토큰이 필요 없고, 앱 저장소가 GitHub Pages에 배포되자마자 반영됩니다.

1. **각 앱 저장소의 `hub.json`** — `https://jodaehyeon4-debug.github.io/<저장소>/hub.json`을 읽어 `apps.json`의 같은 저장소 항목을 덮어씁니다.
2. **GitHub 저장소 목록** — Pages가 켜진 새 저장소는 `apps.json`에 없어도 카드가 생깁니다. `hub.json`이 있으면 그 내용으로, 없으면 페이지 제목으로 '새로 올라온 앱' 칸에 놓입니다. 마지막 푸시 날짜로 "n일 전 업데이트"를 표시합니다.
3. **GitHub 밖에 있는 앱**(Firebase `web.app`, 구글 Apps Script, Claude 아티팩트)은 자동으로 찾을 수 없어서 `apps.json`에 직접 적습니다.

4. **이 저장소 안에 실행본을 둔 앱**(`party/`, `ecocity/`, `slow-island/`)도 자동으로 찾지 못합니다. `apps.json`에 항목과 `url`(`https://jodaehyeon4-debug.github.io/apps/<폴더>/`)을 적고 `thumbs/`에 그림(640×360)을 둡니다.

카드로 만들지 않을 저장소는 `apps.json`의 `site.ignoreRepos`에 적습니다.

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
저장소가 아직 없으면 `apps.json`에 `"status": "plan"`, `"url": ""`로 넣고 `thumbs/`에 그림을 둡니다. 나중에 저장소를 만들면 `"repo"`를 적어 두세요. 그 저장소에 `hub.json`이 생기는 순간 카드가 자동으로 바뀝니다.
