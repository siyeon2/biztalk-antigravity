# Swagger / API 테스트 결과

- **테스트 대상**: `http://127.0.0.1:8000` (FastAPI)
- **총 테스트 케이스**: 7건 (모두 예상 상태 코드 일치)

| 케이스 | 엔드포인트 | 상태 코드 | 응답 시간(ms) | 비고 |
|--------|------------|-----------|---------------|------|
| `health_check` | `GET /health` | 200 | 22 | 정상 응답 |
| `convert_boss` | `POST /api/convert` | 200 | 1738 | 정상 응답 |
| `convert_colleague` | `POST /api/convert` | 200 | 3224 | 정상 응답 |
| `convert_client` | `POST /api/convert` | 200 | 3786 | 정상 응답 |
| `convert_team` | `POST /api/convert` | 200 | 856 | 정상 응답 |
| `validation_empty_text` | `POST /api/convert` | 422 | 27 | 유효성 검증 오류(예상) |
| `validation_invalid_audience` | `POST /api/convert` | 422 | 19 | 유효성 검증 오류(예상) |

## 상세 응답

### health_check (`GET /health`)
**Response (200, 22ms):**
```json
{
  "status": "ok"
}
```

### convert_boss (`POST /api/convert`)
**Request:**
```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "boss"
}
```
**Response (200, 1738ms):**
```json
{
  "converted_text": "내일 중으로 보고서 제출이 어려울 것으로 예상되어 미리 보고드립니다. 정확한 제출 가능 일정은 확정되는 대로 다시 안내드리겠습니다. 학습에 참고 부탁드립니다.",
  "target_audience": "boss",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```

### convert_colleague (`POST /api/convert`)
**Request:**
```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "colleague"
}
```
**Response (200, 3224ms):**
```json
{
  "converted_text": "OO님, 안녕하세요.\n\n준비 중인 보고서와 관련하여 말씀드립니다. 현재 마무리 검토 단계에서 예상보다 시간이 소요되어, 내일까지 제출하기 어려울 것 같습니다.\n\n업무에 불편을 드려 죄송합니다. 가능한 한 빠르게 완성하여 공유드릴 수 있도록 최선을 다하겠습니다. 일정 조정이 필요하시면 편하게 말씀해 주세요.\n\n감사합니다.",
  "target_audience": "colleague",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```

### convert_client (`POST /api/convert`)
**Request:**
```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "client"
}
```
**Response (200, 3786ms):**
```json
{
  "converted_text": "안녕하세요. 작성해 주신 보고서를 최종 검토하던 중, 데이터의 정밀도와 보고서의 완성도를 한 단계 더 높이기 위해 추가 정리 및 확인이 필요한 부분이 발견되었습니다.\n\n이에 따라 아쉽게도 내일까지로 예정되어 있던 제출 일정은 다소 지연될 예정임을 사전에 안내해 드립니다. 현재 관련 작업을 최대한 신속히 마무리하고 있으며, 완료되는 대로 바로 공유드리겠습니다.\n\n일정이 변경되어 불편을 드리게 되어 죄송합니다. 너그러운 양해 부탁드리며, 추가로 필요하신 자료나 피드백이 있으시면 언제든지 말씀해 주세요. 최대한 빠르게 준비하여 전달드리겠습니다.\n\n감사합니다.",
  "target_audience": "client",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```

### convert_team (`POST /api/convert`)
**Request:**
```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "team"
}
```
**Response (200, 856ms):**
```json
{
  "converted_text": "오늘 중으로 준비 상황을 공유하고, 내일 제출은 어려울 것 같다는 점을 미리 전달해 드립니다.",
  "target_audience": "team",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```

### validation_empty_text (`POST /api/convert`)
**Request:**
```json
{
  "text": "   ",
  "target_audience": "boss"
}
```
**Response (422, 27ms):**
```json
{
  "detail": [
    {
      "type": "value_error",
      "loc": [
        "body",
        "text"
      ],
      "msg": "Value error, text 필드는 필수입니다.",
      "input": "   ",
      "ctx": {
        "error": {}
      }
    }
  ]
}
```

### validation_invalid_audience (`POST /api/convert`)
**Request:**
```json
{
  "text": "안녕하세요",
  "target_audience": "unknown"
}
```
**Response (422, 19ms):**
```json
{
  "detail": [
    {
      "type": "literal_error",
      "loc": [
        "body",
        "target_audience"
      ],
      "msg": "Input should be 'boss', 'colleague', 'client' or 'team'",
      "input": "unknown",
      "ctx": {
        "expected": "'boss', 'colleague', 'client' or 'team'"
      }
    }
  ]
}
```
