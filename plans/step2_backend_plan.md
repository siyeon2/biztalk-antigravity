# STEP 2. 백엔드 구현 계획 (Plan)

> **참고 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md), [AGENTS.md](../AGENTS.md)

---

## 1. 사전 조사 결과 (`context7` MCP 확인)

- **Upstage 모델명**: Upstage 공식 문서 기준 최신 플래그십 모델 ID는 소문자 `"solar-pro4"`를 사용합니다.
- **LangChain 연동 (`langchain-upstage==0.7.7`)**:
  - `from langchain_upstage import ChatUpstage` 사용
  - `UPSTAGE_API_KEY` 환경변수를 자동 인식 (`python-dotenv`의 `load_dotenv()`로 `.env` 로드)
  - `SystemMessage`, `HumanMessage`를 전달해 `invoke` / `ainvoke` 호출 후 `response.content` 반환
- **FastAPI (`0.168.4`)**:
  - `CORSMiddleware`로 프론트엔드 CORS 허용
  - `StaticFiles(..., html=True, check_dir=False)`로 정적 페이지(`frontend/index.html`) 라우팅 구성 (STEP 3 `frontend/` 생성 전에도 서버 기동 가능하도록 `check_dir=False` 적용)

---

## 2. 구현 순서 및 대상 파일

1. **`backend/models/schemas.py`**
   - `ConvertRequest`: `text` (공백 제외 1자 이상), `target_audience` (`"boss" | "colleague" | "client" | "team"`)
   - `ConvertResponse`: `converted_text`, `target_audience`, `original_text`
2. **`backend/prompts/templates.py`**
   - 수신 대상 4종(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트 `PROMPTS` 딕셔너리 정의
3. **`backend/services/tone_converter.py`**
   - `.env` 로드 및 `ChatUpstage(model="solar-pro4")` 연동 변환 함수 구현
4. **`backend/routers/convert.py`**
   - `POST /api/convert` 엔드포인트 구현 (요청 검증 422, LLM 호출 오류 시 500 반환)
5. **`backend/main.py`**
   - FastAPI 앱 생성, `CORSMiddleware` 설정
   - `GET /health` (`{"status": "ok"}`) 추가
   - `/api` 프리픽스로 `convert.router` 등록
   - `frontend/` 정적 파일(`index.html`) 라우팅 마운트

---

## 3. 검증 계획

1. `.venv` 환경에서 `uvicorn main:app --reload --port 8000` 실행
2. `GET http://localhost:8000/health` → `200 OK` (`{"status": "ok"}`) 확인
3. `GET http://localhost:8000/docs` → Swagger UI 정상 노출 확인
4. `POST http://localhost:8000/api/convert` → 4종(`boss`, `colleague`, `client`, `team`) 정상 응답 및 빈 입력 422 오류 확인

---

## 4. 완료 후 문서 최신화

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `2. 완료 체크리스트` 백엔드 항목 체크
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `8. 단계별 구현 순서` `[x] STEP 2. 백엔드 구현` 체크
