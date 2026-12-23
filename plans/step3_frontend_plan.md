# STEP 3. 프론트엔드 구현 계획 (Plan)

> **참고 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md), [AGENTS.md](../AGENTS.md), [frontend-design SKILL.md](../.agents/skills/frontend-design/SKILL.md)

---

## 1. 디자인 방향 (One Day 핵심 기능 중심)

- **컨셉**: 불필요한 장식 없이 원문과 변환 결과를 나란히 비교할 수 있는 깔끔한 한국어 비즈니스 문서 변환 워크스페이스
- **컬러 팔레트**:
  - 배경: `#F8FAFC` (Clean Slate)
  - 카드/에디터 표면: `#FFFFFF`
  - 기본 텍스트: `#0F172A`, 보조 텍스트: `#475569`
  - 강조/액션(선택·변환 버튼): `#1D4ED8` (Business Cobalt), 호버 `#1E40AF`
  - 테두리: `#E2E8F0`
- **타이포그래피 & 레이아웃**:
  - 한국어 가독성이 높은 `Pretendard`, `Apple SD Gothic Neo`, `Noto Sans KR`, `sans-serif` 스택
  - 데스크톱: 좌측(원문 입력 + 수신 대상 선택 + 변환하기) / 우측(변환 결과 + 복사하기) 2단 레이아웃, 모바일: 1단 스택
  - 제외 기능 준수: 로그인, 변환 이력 저장 등 PRD 범위 외 기능 미포함

---

## 2. 구현 순서 및 대상 파일

1. **`frontend/index.html`**
   - 서비스 제목 및 한 줄 안내
   - 원문 입력 `<textarea id="inputText">`
   - 수신 대상 선택 버튼 4종 (`boss`: 상사/임원, `colleague`: 타팀 동료, `client`: 고객/외부, `team`: 팀 내 동료)
   - `[변환하기]` 버튼 및 처리 중 로딩 표시 영역
   - 변환 결과 출력 `<textarea id="outputText" readonly>` 및 `[복사하기]` 버튼
2. **`frontend/css/style.css`**
   - 반응형 2단/1단 그리드, 버튼 `active` 상태 강조, 키보드 포커스 스타일, 로딩 스피너 및 복사 완료 상태 스타일
3. **`frontend/js/app.js`**
   - 수신 대상 버튼 단일 선택(`.active` 토글)
   - `POST http://localhost:8000/api/convert` 호출 (동일 오리진 서빙 시에도 호환되도록 `API_BASE` 구성)
   - 요청 중 버튼 비활성화 및 로딩 표시(`setLoading`)
   - 변환 결과 출력 및 빈 입력/미선택/서버 오류 안내
   - `navigator.clipboard.writeText` 기반 `[복사하기]` 버튼 및 복사 완료 피드백
4. **브라우저 테스트 (Playwright)**
   - `http://localhost:8000/` 접속 확인 (FastAPI `StaticFiles` 연동)
   - 수신 대상 4종 선택, `[변환하기]` 호출, 로딩 표시, 결과 출력, `[복사하기]` 동작 검증

---

## 3. 완료 후 문서 최신화

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `2. 완료 체크리스트` 프론트엔드 6개 항목 체크
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `8. 단계별 구현 순서` `[x] STEP 3. 프론트엔드 구현` 체크
