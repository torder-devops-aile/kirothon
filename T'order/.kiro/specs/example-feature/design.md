# Design: 예시 기능 (헬스체크 API)

> 이 파일은 Kiro spec 구조를 이해하기 위한 예시입니다.

## API 설계

### GET /api/health
- Response 200:
  ```json
  {
    "status": "ok",
    "db": "connected",
    "uptime": 12345
  }
  ```

## 프론트엔드 설계

### HealthIndicator 컴포넌트
- 위치: 헤더 우측
- 상태: connected (초록) / disconnected (빨강)
- 폴링: 5초 간격 GET /api/health

## 영향 범위
- backend/src/routes/health.ts (신규)
- frontend/src/components/HealthIndicator.tsx (신규)
- shared/types/api.ts (HealthResponse 타입 추가)
