# Fox Portfolio

GitHub 트렌딩 상위권 **VoltAgent/awesome-design-md**의 Linear `DESIGN.md` 디자인 토큰을 사용해 만든 개인 포트폴리오 페이지입니다.

의존성 없는 정적 HTML/CSS/JS로 동작하므로, 빌드 과정 없이 브라우저에서 바로 열 수 있습니다.

## 미리보기

- 저장소: https://github.com/whitefoxhoney777/simpleTest2
- 디자인 원본: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 의 `design-md/linear.app/DESIGN.md`

## 실행 방법

### 1. GitHub Codespaces에서 실행 (추천)

1. 저장소 페이지에서 **Code → Codespaces → Create codespace on main** 을 클릭합니다.
2. Codespaces가 열리면 터미널에서 아래 명령을 실행합니다.

```bash
python3 -m http.server 8000
```

3. 화면 오른쪽 아래에 뜨는 포트 8000 알림에서 **브라우저에서 열기** 를 클릭합니다.
   알림이 안 보이면 하단 **PORTS** 탭에서 8000 포트의 지구본 아이콘을 클릭하세요.
4. 종료하려면 터미널에서 `Ctrl + C` 를 누릅니다.

> `.devcontainer/devcontainer.json` 에 포트 8000 포워딩이 설정돼 있어 별도 설정은 필요 없습니다.

### 2. 로컬 컴퓨터에서 실행

```bash
git clone https://github.com/whitefoxhoney777/simpleTest2.git
cd simpleTest2
python3 -m http.server 8000
```

브라우저에서 http://localhost:8000 을 엽니다.

Python이 없다면 `index.html` 파일을 브라우저로 직접 열어도 됩니다.

### 3. GitHub Pages로 배포 (선택)

1. 저장소 **Settings → Pages** 로 이동합니다.
2. Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 설정하고 저장합니다.
3. 잠시 후 https://whitefoxhoney777.github.io/simpleTest2/ 에서 접속할 수 있습니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 포트폴리오 페이지 본체 (구조만 담당). |
| `style.css` | 페이지 스타일 전체. 색상은 상단 `:root` CSS 변수에서 수정합니다. |
| `script.js` | 페이지 스크립트 (푸터 연도 자동 표시). |
| `DESIGN.md` | 적용한 디자인 토큰 원본 (색상, 타이포그래피, 간격, 라운드 값 등). |
| `.devcontainer/devcontainer.json` | Codespaces 환경 설정 (포트 8000 포워딩). |
| `README.md` | 이 문서. |

## 디자인 시스템

`DESIGN.md`의 Linear 토큰을 CSS 변수로 옮겨 사용했습니다.

- 배경 캔버스: `#010102` (거의 검정)
- 본문 텍스트: `#f7f8f8`, 보조 텍스트: `#d0d6e0`, 흐린 텍스트: `#8a8f98`
- 포인트 색상: `#5e6ad2` (Linear 라벤더 블루), 호버: `#828fff`
- 카드 표면: `#0f1011` ~ `#18191a`, 테두리: `#23252a`
- 모서리: 카드 12px, 버튼 8px, 태그 pill
- 타이포그래피: 큰 제목은 자간을 좁힌 600 굵기, 본문 16px/1.5

색상을 바꾸고 싶으면 `style.css` 상단 `:root` 의 CSS 변수만 수정하면 전체에 반영됩니다.

## 내용 수정 방법

`index.html`에서 아래 부분을 찾아 교체하세요.

- 이름/로고: `<span class="mark">F</span>Fox`
- 메인 문구: `<h1>` 안의 제목과 `<p class="lead">` 소개
- 프로젝트 카드: `<article class="card">` 블록 (복사해서 개수 조절 가능)
- 스킬: `<span class="skill">` 목록
- 자기소개: `#about` 섹션의 문단
- GitHub 링크: `https://github.com/whitefoxhoney777`

## 참고

- DESIGN.md 파일은 실제 웹사이트를 분석한 비공식 추출본이며, 해당 브랜드의 공식 디자인 시스템이 아닙니다.
- awesome-design-md 저장소는 MIT 라이선스로 배포됩니다.
