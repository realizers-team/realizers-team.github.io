# realizers-team.github.io

Realizers Team 개발사 사이트. 빌드 과정 없이 `main` 브랜치에 올리면 https://realizers-team.github.io/ 에 반영됩니다.
로컬 확인은 `index.html`을 브라우저로 열면 됩니다.

## 자주 바꾸는 것은 `js/content.js` 한 곳

| 하고 싶은 일 | 방법 |
|---|---|
| 스크린샷 추가 | 이미지를 `images/screenshots/`에 넣고 `screenshots`에 한 줄 추가 |
| 스크린샷 교체 | 같은 파일 이름으로 덮어쓰기 |
| 층 이미지·설명 수정 | `images/floors/`의 파일 교체, 문구는 `floors` |
| 영상 추가 (유튜브) | `videos`에 `{ youtube: "영상ID", title: "제목" }` |
| 영상 추가 (파일) | `videos/`에 mp4를 넣고 `{ file: "videos/이름.mp4", poster: "images/이름.jpg", title: "제목" }` |
| 새 소식 | `news`에 추가 (최신이 위) |
| Steam 버튼 표시 | 스토어 공개 후 `steamUrl`에 주소 입력 |

`videos`와 `news`는 비어 있으면 구역과 메뉴가 자동으로 숨겨지고, 한 개라도 넣으면 나타납니다.

## 이미지·영상 기준

- 스크린샷: 16:9, 가로 1600px, JPG 품질 80 안팎 (장당 0.5MB 이하 권장). HUD를 끈 화면 사용
- 첫 화면 이미지: `images/hero.jpg` (1920×1080, 위쪽이 하늘처럼 단순한 장면. 오른쪽 위에 글자가 놓임)
- 링크 공유 미리보기: `images/og.jpg` (1200×630)
- 영상은 유튜브 권장. GitHub는 파일 하나가 100MB를 넘으면 올릴 수 없음

## 언어 (영어·중국어 간체·중국어 번체·일본어)

오른쪽 위 지구본 버튼에서 언어를 고르면 페이지의 모든 문구가 그 언어로 바뀝니다. 처음에는 방문자의 브라우저 언어로 보이고, 고른 언어는 다음 방문에도 유지됩니다.
특정 언어로 바로 여는 주소: `https://realizers-team.github.io/?lang=ja` (`en`, `zh-Hans`, `zh-Hant`, `ja`)

| 고칠 문구 | 위치 |
|---|---|
| 고정 문구의 영어 | `index.html` |
| 고정 문구의 나머지 세 언어 | `js/i18n.js` (`index.html`의 `data-i18n` 이름과 짝) |
| 층·스크린샷·영상·소식 | `js/content.js`에서 `{ en: "...", "zh-Hans": "...", "zh-Hant": "...", ja: "..." }` |

번역이 빠진 문구는 영어로 나옵니다. 영어 문구를 고치면 나머지 세 언어도 함께 고쳐 주세요.

## 그 외 문구

소개·지원 등 고정 문구는 `index.html`, 색과 배치는 `css/style.css`에 있습니다.
지구본 아이콘은 Feather(MIT License), 글꼴 Alegreya Sans는 SIL Open Font License 1.1 (`fonts/OFL.txt`).
