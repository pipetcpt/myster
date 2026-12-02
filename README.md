# MYSTER

**M**ultidisciplinary **Y**oung **S**cientists **T**alk **E**xposure-**R**esponse.
PK-PD를 연구하는 젊은 과학자들의 학문적 교류와 연구 활성화를 위한 정기 집담회입니다.

웹사이트: <https://pipetcpt.github.io/myster>

처음 오셨다면 [가입 인사](https://github.com/pipetcpt/myster/issues/1)를 남겨 주세요.

## 웹사이트 내용 고치기

일정, 세미나, 지난 모임 기록은 모두 [`assets/data.js`](assets/data.js) 한 파일에 있습니다.
레이아웃은 건드리지 않고 이 파일만 고치면 됩니다.

- **세미나 소식 올리기**: `seminars` 배열에 한 항목을 추가합니다.

  ```js
  {
    date: "2027-03-12",          // YYYY-MM-DD
    time: "16:00",               // 24시간제
    speaker: "홍길동",
    honorific: "박사님",        // 생략하면 선생님 (교수님은 honorifics 에 등록)
    affiliation: "소속",
    host: "주최 기관/연구실",
    title: "",                   // 모르면 비워 두기
    venue: "",                   // 선택
    url: "",                     // 선택: 안내 페이지 링크
  },
  ```

- **정기 모임 일정·프로그램**: `meetings` 배열을 고칩니다. 확정 전 발표는 `program`에 `tentative: true`로 적습니다.
- **모임이 끝나면**: 해당 모임의 발표를 `talks`로 옮기고 `attendees`(참석 인원), `images`(포스터·사진 경로)를 채웁니다.

요일은 날짜에서 자동 계산되고, 날짜가 지나면 '예정' 목록에서 '지난' 목록으로 자동으로 옮겨집니다.

`data.js`는 방문할 때마다 새로 불러오므로, 고치고 배포하면 바로 반영됩니다.
`assets/style.css`나 `assets/main.js`를 고쳤다면 `index.html`에서 두 파일 주소 끝의 `?v=` 값(예: `?v=20261202`)을 새 날짜로 바꿔 주세요.
바꾸지 않으면 방문자 브라우저가 최대 10분 정도 옛 파일을 계속 쓸 수 있습니다.

GitHub 웹에서 바로 고칠 수도 있습니다: [data.js 편집하기](https://github.com/pipetcpt/myster/edit/master/assets/data.js)
(권한이 없으면 자동으로 fork 후 Pull Request가 만들어집니다.)

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 구조와 고정 문구 |
| `assets/data.js` | 일정, 세미나, 기록, 연락 담당 데이터 |
| `assets/main.js` | data.js를 읽어 화면을 그리는 스크립트 |
| `assets/style.css` | 디자인 (파랑 `#4074B4`, 노랑 `#FFC000`) |
| `.nojekyll` | GitHub Pages가 Jekyll 없이 HTML을 그대로 배포하도록 함 |
| `favicon.ico`, `assets/icons/`, `manifest.webmanifest` | 파비콘과 홈 화면 아이콘 (원본은 `assets/icons/icon.svg`) |
| `assets/og-image.png` | 카카오톡 등에서 링크를 공유할 때 보이는 미리보기 이미지 |

## 로컬에서 미리 보기

`index.html`을 브라우저로 열면 됩니다. 별도 빌드 과정은 없습니다.
