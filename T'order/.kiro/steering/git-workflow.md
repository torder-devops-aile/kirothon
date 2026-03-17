---
inclusion: always
---

# Git 협업 워크플로우

## 브랜치 전략 (Feature Branch)

```
master (항상 동작하는 상태 유지)
  ├── feat/frontend   ← Member A 전용
  ├── feat/backend    ← Member B 전용
  └── Member C는 master에서 직접 작업 (shared, docker, 통합)
```

## 역할별 Git 권한

| 역할 | 브랜치 | master merge | shared/ 수정 |
|------|--------|-------------|-------------|
| Member A (프론트) | feat/frontend | X (Member C에게 요청) | X |
| Member B (백엔드) | feat/backend | X (Member C에게 요청) | X |
| Member C (통합) | master | O (merge 담당자) | O (유일) |

## 작업 흐름

### Phase 1: 프로젝트 세팅 (Member C, master에서)
1. `shared/types/`에 API 인터페이스(요청/응답 타입) 정의
2. master에 commit & push
3. Member A, B에게 브랜치 생성 지시

### Phase 2: 브랜치 생성 & 병렬 개발
```bash
# Member A
git checkout -b feat/frontend
# frontend/ 폴더에서 작업

# Member B
git checkout -b feat/backend
# backend/ 폴더에서 작업
```

### Phase 3: 통합 체크포인트 (30분 간격)
1. Member A, B: 자기 브랜치에 commit & push
2. Member C: 각 브랜치를 master에 merge
3. 문제 발생 시 즉시 해결
4. Member A, B: master 변경사항을 자기 브랜치에 반영
```bash
git checkout feat/frontend
git merge master
```

### Phase 4: 최종 통합
1. Member A, B: 최종 commit & push
2. Member C: master에 순차 merge (frontend → backend 순서)
3. 전체 동작 테스트

## 커밋 규칙

```
feat: 새로운 기능
fix: 버그 수정
docs: 문서 수정
refactor: 리팩토링
chore: 설정, 빌드 관련
```

형식: `feat: [작업 내용] (Member X)`
예시: `feat: 로그인 페이지 UI 구현 (Member A)`

## Conflict 해결 규칙

1. `shared/` 파일 충돌: **Member C만 수정** — A, B는 절대 직접 수정하지 않음
2. 자기 영역 충돌: 해당 팀원이 자기 브랜치에서 해결
3. 교차 영역 충돌: Member C가 중재

```bash
# conflict 발생 시 (Member A/B)
git merge master
# conflict 해결
git add .
git commit -m "fix: merge conflict 해결 (Member X)"
```

## 핵심 금지 사항

- `git push --force` 절대 금지
- 다른 팀원의 브랜치에 push 금지
- shared/ 파일을 Member C 외에 수정 금지
- master에 직접 push는 Member C만 가능

## API 인터페이스 계약

개발 시작 전 Member C가 API 계약을 정의한다:
1. `shared/api-spec.yaml` — OpenAPI 3.0 명세
2. `shared/types/api.ts` — TypeScript 타입 (FE/BE 코드에서 import)

두 파일은 동기화 상태를 유지해야 한다.
프론트/백 모두 `shared/types/`의 타입을 import하여 사용한다.
