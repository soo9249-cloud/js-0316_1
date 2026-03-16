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

## 3단계: GitHub 연동 (원격 저장소 연결)

### ① GitHub에서 새 저장소 만들기

1. [GitHub](https://github.com) 로그인
2. 우측 상단 **+** → **New repository**
3. **Repository name** 입력 (예: `js-calculator`)
4. **Public** 선택
5. **"Add a README file" 등 체크하지 말고** 그대로 **Create repository** 클릭

(로컬에 이미 코드가 있으므로 빈 저장소로 만듭니다.)

### ② 로컬과 GitHub 연결 후 푸시

GitHub 저장소 페이지에 나오는 주소를 사용합니다.  
예: `https://github.com/soo9249-cloud/js-calculator.git`

**PowerShell에서:**

```powershell
cd c:\dev\js-0316_1

# 원격 저장소 등록 (한 번만)
git remote add origin https://github.com/사용자명/저장소이름.git

# 현재 브랜치가 master이면 그대로 푸시 (또는 main으로 바꾸려면 아래 주석 참고)
git push -u origin master
```

- **사용자명/저장소이름**을 본인 GitHub 사용자명과 방금 만든 저장소 이름으로 바꾸세요.
- GitHub 기본 브랜치가 `main`이라면, 푸시 전에 `git branch -M main` 실행 후 `git push -u origin main` 해도 됩니다.

### ③ 푸시 시 로그인

- **HTTPS**로 푸시하면 GitHub **사용자명** + **비밀번호** 대신 **Personal Access Token** 입력이 필요합니다.
- 토큰 생성: GitHub → 우측 상단 프로필 → **Settings** → 왼쪽 맨 아래 **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate new token**.  
  권한에서 `repo` 체크 후 생성한 토큰을 비밀번호 자리에 붙여넣으면 됩니다.

### ④ 이미 원격에 파일이 있을 때 (README 등 추가한 경우)

```powershell
git pull origin main --allow-unrelated-histories
# 충돌 해결 후
git push -u origin main
```

(원격 기본 브랜치가 `main`인 경우. `master`면 `main`을 `master`로 바꿔서 실행.)

---

## 요약

| 단계 | 할 일 |
|------|--------|
| 1. 설정 | `git config --global user.name` / `user.email` |
| 2. 로컬 | `git init` → `git add .` → `git commit -m "메시지"` |
| 3. 원격 | GitHub에서 저장소 생성 → `git remote add origin 주소` → `git push -u origin main` |

이제 `GIT_SETUP.md`는 참고용으로 두고, 로컬에서 `git init`과 첫 커밋까지 진행해 드리겠습니다.
