# Summer Cool Light 계산기

`cursor/rules/calculator-style.mdc` 규칙에 맞춘 파스텔 테마의 바닐라 JS 계산기입니다.

## 실행 방법

### 방법 1: 브라우저에서 파일 직접 열기

1. 프로젝트 폴더에서 `index.html`을 더블 클릭하거나  
2. 브라우저 주소창에 아래처럼 입력합니다.

   ```
   file:///c:/dev/js-0316_1/index.html
   ```

   (경로는 실제 `index.html` 위치에 맞게 수정하세요.)

### 방법 2: 로컬 웹 서버로 실행 (권장)

일부 브라우저는 `file://`로 열면 보안 제한으로 스크립트/폰트가 동작하지 않을 수 있습니다. 로컬 서버를 쓰면 안정적으로 실행할 수 있습니다.

**Node.js가 있을 때 (npx 사용):**

```bash
cd c:\dev\js-0316_1
npx --yes serve .
```

또는:

```bash
npx --yes http-server c:\dev\js-0316_1 -p 8080
```

실행 후 브라우저에서 `http://localhost:8080` (또는 터미널에 표시된 주소)로 접속합니다.

**Python이 있을 때:**

```bash
cd c:\dev\js-0316_1
python -m http.server 8080
```

이후 브라우저에서 `http://localhost:8080` 으로 접속합니다.

**VS Code / Cursor 사용 시:**

- "Live Server" 확장을 설치한 뒤  
- `index.html`을 연 다음  
- 에디터에서 "Go Live" 또는 "Open with Live Server"로 실행합니다.

## 기능 요약

- **사칙연산:** ＋, －, ×, ÷ (곱·나눗셈 우선 계산)
- **소수:** 소수점 입력 지원
- **입력 검증:** 연속 연산자·연속 소수점 방지
- **부동소수점:** 연산 후 반올림으로 오차 최소화
- **접근성:** 버튼 `aria-label`, 디스플레이 `aria-live` 적용

## 프로젝트 구조

```
js-0316_1/
├── index.html   # 계산기 마크업
├── styles.css   # Summer Cool Light 스타일 (BEM, 디자인 토큰)
├── script.js    # 계산 로직 + UI 이벤트 (모듈 분리)
├── README.md    # 이 파일
└── cursor/
    └── rules/
        └── calculator-style.mdc
```
