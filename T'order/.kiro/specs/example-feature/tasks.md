# Tasks: 예시 기능 (헬스체크 API)

> 이 파일은 Kiro spec 구조를 이해하기 위한 예시입니다.
> 각 태스크에 담당자(Member)를 명시하여 병렬 작업이 가능하도록 합니다.

## Tasks

- [ ] 1. shared/types/api.ts에 HealthResponse 타입 추가 (Member C)
- [ ] 2. backend: GET /api/health 엔드포인트 구현 (Member B)
  - Express 라우터 생성
  - DB 연결 상태 확인 로직
  - ApiResponse 래퍼로 응답
- [ ] 3. frontend: HealthIndicator 컴포넌트 구현 (Member A)
  - 5초 간격 폴링
  - 연결 상태에 따라 초록/빨강 표시
- [ ] 4. api-spec.yaml에 /api/health 스펙 추가 (Member C)
- [ ] 5. 통합 테스트: FE → BE 헬스체크 연동 확인 (Member C)
