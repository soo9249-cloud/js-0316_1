# Git 사용 가이드: 로그인(설정) → 저장소 만들기

## 1단계: Git 사용자 설정 (한 번만 하면 됨)

Git이 커밋에 “누가” 했는지 기록하려면 **이름**과 **이메일**을 설정해야 합니다.  
(GitHub 로그인과는 별개입니다. 로컬 Git 설정입니다.)

**PowerShell 또는 명령 프롬프트에서 실행:**

```bash
git config --global user.name "본인이름"
git config --global user.email "본인이메일@example.com"
```

- `--global`: 이 컴퓨터의 모든 Git 저장소에 적용
- GitHub에 올릴 예정이면 **이메일은 GitHub 계정 이메일**과 맞추는 것이 좋습니다.

**설정 확인:**

```bash
git config --global --list
```

---

## 2단계: 로컬 저장소 초기화 및 첫 커밋

프로젝트 폴더에서:

```bash
cd c:\dev\js-0316_1

# 1) 저장소 생성
git init

# 2) 올릴 파일 스테이징 (.gitignore 제외된 파일만 추가됨)
git add .

# 3) 상태 확인 (선택)
git status

# 4) 첫 커밋
git commit -m "첫 커밋: Summer Cool Light 계산기"
```

이후 수정할 때마다:

```bash
git add .
git commit -m "변경 내용 요약"
```

---

## 3단계: 원격 저장소(GitHub 등) 만들고 연결

### A. GitHub에서 새 저장소 만들기

1. [GitHub](https://github.com) 로그인
2. 우측 상단 **+** → **New repository**
3. Repository name: 예) `js-calculator`
4. **Create repository** 클릭 (README, .gitignore 추가 안 해도 됨)

### B. 로컬과 원격 연결

GitHub 저장소 생성 후 나오는 주소를 사용합니다.  
(HTTPS 예: `https://github.com/사용자명/js-calculator.git`)

```bash
cd c:\dev\js-0316_1

# 원격 저장소 주소 등록 (이름은 보통 origin)
git remote add origin https://github.com/사용자명/js-calculator.git

# 첫 푸시 (기본 브랜치가 main인 경우)
git branch -M main
git push -u origin main
```

- `git push` 시 GitHub **로그인(또는 토큰)** 이 필요합니다.
- 비밀번호 대신 **Personal Access Token** 사용을 권장합니다.  
  GitHub → Settings → Developer settings → Personal access tokens 에서 생성.

### C. 이미 커밋이 있는 저장소에 연결할 때

원격에 README 등이 이미 있으면:

```bash
git pull origin main --allow-unrelated-histories
# 충돌 없으면
git push -u origin main
```

---

## 요약

| 단계 | 할 일 |
|------|--------|
| 1. 설정 | `git config --global user.name` / `user.email` |
| 2. 로컬 | `git init` → `git add .` → `git commit -m "메시지"` |
| 3. 원격 | GitHub에서 저장소 생성 → `git remote add origin 주소` → `git push -u origin main` |

이제 `GIT_SETUP.md`는 참고용으로 두고, 로컬에서 `git init`과 첫 커밋까지 진행해 드리겠습니다.
