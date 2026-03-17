# Requirements: 예시 기능 (헬스체크 API)

> 이 파일은 Kiro spec 구조를 이해하기 위한 예시입니다.
> 대회 당일 아이디어 확정 후 실제 spec을 생성하고, 이 예시는 삭제하세요.

## Requirement 1: 서버 헬스체크 엔드포인트
**User Story**: 운영자로서, 서버 상태를 확인할 수 있는 API가 필요하다.
**Acceptance Criteria**:
- GET /api/health 호출 시 200 응답
- 응답 본문에 `{ "status": "ok" }` 포함
- DB 연결 상태도 함께 반환

## Requirement 2: 프론트엔드 헬스 표시
**User Story**: 사용자로서, 서버 연결 상태를 UI에서 확인하고 싶다.
**Acceptance Criteria**:
- 헤더에 서버 연결 상태 표시 (초록/빨강)
- 5초 간격으로 자동 갱신
