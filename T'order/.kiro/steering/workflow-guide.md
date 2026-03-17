---
inclusion: manual
---

# 해커톤 워크플로우 가이드

이 문서는 대회 당일 주제가 공개된 후 따라야 할 워크플로우입니다.

## Phase 1: 주제 분석 & 아이디어 도출 (0~10분)

사용자가 주제를 입력하면 다음을 수행하세요:

1. 주제 키워드 분석
2. 해결할 수 있는 문제 3가지 제안
3. 각 문제에 대한 솔루션 아이디어 제시
4. 3시간 내 MVP 구현 가능성 평가
5. 최종 아이디어 1개 선정 도움

아이디어 선정 기준:
- 문제 정의가 명확한가? (평가 기준 1)
- 3시간 내 MVP 완성 가능한가?
- Kiro 활용을 잘 보여줄 수 있는가? (평가 기준 2)
- 완성도와 확장가능성이 있는가? (평가 기준 3)

## Phase 2: Spec 생성 & Task 분배 (10~20분)

아이디어가 확정되면:

1. `docs/idea.md` 생성 - 선정된 아이디어 문서화
2. `docs/architecture.md` 생성 - 기술 아키텍처 설계
3. Kiro spec 생성 - 요구사항 → 설계 → 태스크
4. 태스크를 3명에게 분배:
   - Member A tasks: 프론트엔드 관련
   - Member B tasks: 백엔드 관련
   - Member C tasks: 통합/인프라 관련

## Phase 3: 브랜치 생성 & 병렬 개발 (20분~2시간30분)

브랜치 생성:
- Member A: `git checkout -b feat/frontend`
- Member B: `git checkout -b feat/backend`
- Member C: master에서 shared/types 관리, docker 세팅, 연동 지원

각 팀원은 자신의 Kiro에서:
- 할당된 spec task를 순서대로 실행
- task 완료 시 커밋
- 막히면 Kiro에게 도움 요청

30분 체크포인트 (12:55, 13:25, 13:55, 14:25):
- Member A, B: 자기 브랜치에 commit & push
- Member C: 각 브랜치를 master에 merge, 문제 있으면 즉시 해결

## Phase 4: 최종 통합 & 마무리 (2시간30분~3시간10분)

- Member C: feat/frontend, feat/backend → master 최종 merge
- docker-compose up으로 전체 동작 확인
- FE↔BE 연동 테스트
- 치명적 버그 수정
- 발표 자료 준비 (README.md 기반)
- 데모 리허설 (5분)
