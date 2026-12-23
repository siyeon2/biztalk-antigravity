# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 문서는 **업무 말투 변환기** 프로젝트를 개발할 때 Antigravity 에이전트가 참고해야 하는 프로젝트 개요, 목표 구조, 그리고 반드시 지켜야 할 작업 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **서비스명**: 업무 말투 변환기 (One Day 바이브 코딩 프로젝트)
- **목적**: 사용자가 편하게 입력한 문장을 수신 대상(`boss`, `colleague`, `client`, `team`)에 맞는 적절한 비즈니스 말투로 자동 변환하는 웹 서비스
- **핵심 흐름**: `Frontend (HTML/CSS/JS)` → `Backend (FastAPI)` → `LangChain (langchain-upstage)` → `Upstage Solar-Pro4`
- **주요 참고 문서**:
  - [개요서_업무말투변환기.md](개요서_업무말투변환기.md) — 서비스 배경, 사용자, 핵심 개념
  - [PRD_업무말투변환기.md](PRD_업무말투변환기.md) — 완료 체크리스트, API 명세, 구현 순서, 프롬프트 전략

---

## 2. 기술 스택 및 아키텍처

| 영역 | 기술 | 비고 |
|------|------|------|
| **Frontend** | HTML5 / CSS3 / Vanilla JS (ES6+) | 프레임워크 미사용 |
| **Backend** | Python 3.11+ / FastAPI / Uvicorn | `.venv` 가상환경 사용, CORS 설정, Static(`index.html`) 라우팅 |
| **AI 연동** | `langchain`, `langchain-upstage` | Upstage `Solar-Pro4` 모델 사용 |
| **환경 변수** | `python-dotenv` | `.env` 내 `UPSTAGE_API_KEY` 관리 |
| **배포** | GitHub + Vercel | 프론트엔드 및 백엔드 배포 |

### 핵심 API 명세
- `POST /api/convert`: `{ "text": str, "target_audience": "boss" | "colleague" | "client" | "team" }` → `{ "converted_text", "target_audience", "original_text" }`
- `GET /health`: `{ "status": "ok" }`
- `GET /docs`: FastAPI Swagger UI

---

## 3. 프로젝트 구조 (현재 및 목표)

현재 루트에는 기획 문서와 에이전트 설정 파일(`.agents/`, `.env`, `.gitignore`, `install.cmd`)이 있으며, 구현 코드는 [PRD_업무말투변환기.md](PRD_업무말투변환기.md)의 STEP 1~4에 따라 아래 구조로 구축합니다.

```text
biztalk_antigravity/
├── .agents/
│   ├── mcp_config.json            # MCP 서버 설정 (github, context7, playwright)
│   └── skills/
│       ├── frontend-design/       # UI/UX 디자인 가이드 스킬
│       └── karpathy-guidelines/   # LLM 코딩 실수 방지 가이드 스킬
├── .venv/                         # Python 가상환경 (생성 완료)
├── backend/                       # FastAPI 백엔드 (생성 예정)
│   ├── main.py                    # FastAPI 앱 + CORS + Static 라우팅
│   ├── routers/convert.py         # /api/convert 라우터
│   ├── services/tone_converter.py # LangChain + Solar-Pro4 연동
│   ├── prompts/templates.py       # 수신 대상별 시스템 프롬프트 (4종)
│   ├── models/schemas.py          # Pydantic 요청/응답 스키마
│   └── requirements.txt           # 최신 의존성 명시 완료
├── frontend/                      # 정적 웹 화면 (생성 예정)
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── .env                           # API 키 (절대 열람/출력/커밋 금지)
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
├── 개요서_업무말투변환기.md
└── install.cmd
```

---

## 4. Antigravity 필수 준수 규칙

### 4-1. 바이브 코딩 3원칙 (PRD 기준)
1. **완료 기준 우선 (Scope 준수)**
   - [PRD_업무말투변환기.md](PRD_업무말투변환기.md)의 체크리스트 항목만 구현합니다.
   - **제외 기능 임의 추가 금지**: 로그인/회원 기능, DB 및 변환 이력 저장, 과도한 디자인 고도화, 복잡한 에러 재시도 로직 등은 요청 없이 추가하지 않습니다.
2. **조사 먼저, 구현 나중**
   - `langchain-upstage`, `Solar-Pro4`, `fastapi` 등 외부 라이브러리 연동 전 `context7` MCP나 공식 문서를 통해 최신 사용법과 버전을 먼저 확인한 뒤 코드를 작성합니다.
3. **버그는 분석 먼저, 수정 나중**
   - 에러 발생 시 즉시 코드를 덮어쓰기보다 원인을 먼저 분석·설명하고, 합의된 방향으로 수정합니다.

### 4-2. Karpathy Guidelines (`.agents/skills/karpathy-guidelines/SKILL.md`)
- **Think Before Coding**: 모호한 요구사항이나 여러 해석이 가능한 경우 임의로 가정하지 말고 사용자에게 먼저 확인합니다.
- **Simplicity First**: 요청된 문제를 해결하는 최소한의 단순한 코드만 작성합니다. 단일 용도 코드에 불필요한 추상화나 과도한 설정을 넣지 않습니다.
- **Surgical Changes**: 요청과 직접 관련된 파일·라인만 수정합니다. 주변 코드나 주석을 임의로 리팩토링하지 않으며, 내 변경으로 생긴 미사용 코드만 정리합니다.
- **Goal-Driven Execution**: "작동하게 만들기" 대신 검증 가능한 기준(예: `/health` 200 응답 확인, `POST /api/convert` 4종 테스트, UI 동작 확인)을 세우고 확인 후 완료를 보고합니다.

### 4-3. 스킬 및 MCP 활용
- UI 작성/수정 시 `.agents/skills/frontend-design/SKILL.md`를 참고하되, One Day 핵심 기능 우선 원칙을 벗어나지 않도록 간결하게 유지합니다.
- 라이브러리 최신 문서 확인은 `context7` MCP, 브라우저 검증은 `playwright` MCP(또는 로컬 확인)를 활용합니다.

### 4-4. 보안 및 Git/환경 규칙
- **`.env` 절대 보호**: `.env` 파일의 내용을 읽거나 출력하거나 수정하지 않으며, Git에 커밋되지 않도록 `.gitignore`를 유지합니다.
- **`.gitignore` 필수 항목**: `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/`
- **파괴적/비가역적 작업 금지**: 사용자 확인 없는 `git commit`, `git push`, `git reset --hard`, `git push --force`, 패키지 임의 설치 등은 수행하지 않습니다.
- **응답 언어**: 모든 설명과 보고는 명확하고 간결한 한국어로 작성합니다.

---

## 5. 주요 실행 및 검증 명령어

```powershell
# 가상환경 활성화 (Windows PowerShell)
.\.venv\Scripts\Activate.ps1

# 백엔드 로컬 실행
cd backend
uvicorn main:app --reload --port 8000

# API 문서 확인
# http://localhost:8000/docs
```
## 6. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

## 7.Plan 수립한 결과를 plans/ 폴더에 md 형식으로 저장하세요
* 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans/ 폴더 아래에 작성하세요
* plan을 작성하고 확인을 받으세요.