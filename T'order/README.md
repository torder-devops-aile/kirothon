# Kirothon 해커톤 템플릿

Kiro를 활용한 3인 팀 해커톤 프로젝트 스캐폴딩입니다. 3시간 10분 내에 풀스택 애플리케이션을 빌드하고 발표할 수 있도록 설계되었습니다.

## 프로젝트 구조

```
├── .kiro/
│   ├── product.md                     # Kiro 제품 컨텍스트
│   ├── hooks/
│   │   ├── commit-msg-validate.md     # 커밋 메시지 규칙 검증
│   │   ├── shared-type-sync.md        # shared/types ↔ api-spec.yaml 동기화 검증
│   │   ├── branch-guard.md            # shared/ 수정 권한 검증
│   │   └── lint-on-save.md            # TypeScript 저장 시 컨벤션 검사
│   ├── specs/
│   │   └── example-feature/           # spec 구조 예시 (대회 당일 삭제)
│   │       ├── requirements.md        # 요구사항 정의
│   │       ├── design.md              # 설계 문서
│   │       └── tasks.md               # 구현 태스크 목록
│   └── steering/
│       ├── hackathon-context.md       # 대회 정보, 평가 기준, 개발 전략
│       ├── git-workflow.md            # 브랜치 전략, 머지 절차, 커밋 규칙
│       ├── workflow-guide.md          # 단계별 실행 가이드 (수동 로드)
│       └── coding-standards.md        # 코드 스타일 컨벤션
├── backend/
│   └── Dockerfile                     # Node.js 20 Alpine 기반
├── frontend/
│   └── Dockerfile                     # Node.js 20 Alpine 기반
├── shared/
│   ├── types/
│   │   └── api.ts                     # 공통 API 응답 타입 (ApiResponse, PaginatedResponse)
│   └── api-spec.yaml                  # OpenAPI 3.0 명세 템플릿
├── docs/
│   ├── HACKATHON-PLAYBOOK.md          # 대회 당일 퀵스타트 가이드
│   ├── QUICK-PROMPTS.md               # Kiro 복사-붙여넣기 프롬프트 모음
│   └── templates/
│       ├── idea-template.md           # 아이디어 정의 템플릿
│       ├── architecture-template.md   # 아키텍처 설계 템플릿
│       └── presentation-template.md   # 5분 발표 템플릿
└── docker-compose.yml                 # frontend + backend + PostgreSQL
```

## 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | React, Vite, TypeScript |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL 16 (선택사항) |
| DevOps | Docker, Docker Compose |
| 도구 | Kiro, npm, OpenAPI 3.0 |

## 팀 역할 분담

| 역할 | 브랜치 | 담당 |
|------|--------|------|
| Member A | `feat/frontend` | UI 컴포넌트, 페이지, API 연동 |
| Member B | `feat/backend` | API 서버, 데이터 모델, 비즈니스 로직 |
| Member C | `master` | 공유 타입, Docker, 머지 관리, 테스트 |

## 시작하기

### Docker Compose로 실행

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- PostgreSQL: localhost:5432

### 브랜치 생성 후 개발

```bash
# Member A
git checkout -b feat/frontend

# Member B
git checkout -b feat/backend

# Member C는 master에서 작업
```

## Git 워크플로우

1. 각 멤버는 담당 브랜치에서 개발
2. **30분 간격**으로 통합 체크포인트 수행
3. `shared/types/` 의 API 계약을 기준으로 FE/BE 동기화
4. Member C가 머지 및 충돌 해결 담당

## 해커톤 타임라인

| 시간 | 단계 |
|------|------|
| 0-10분 | 주제 분석 및 아이디어 선정 |
| 10-20분 | Kiro 스펙 생성 및 태스크 분배 |
| 20분-2시간 30분 | 병렬 개발 (30분 체크포인트) |
| 2시간 30분-3시간 10분 | 최종 통합 및 발표 준비 |

## 평가 기준

1. **문제 정의** — 주제에 대한 분석과 해결 방향
2. **Kiro 활용도** — 스펙, 훅, 스티어링 등 Kiro 기능 활용
3. **산출물 품질 및 확장성** — 완성도와 발전 가능성

## 참고 문서

- [대회 당일 플레이북](docs/HACKATHON-PLAYBOOK.md) — 단계별 실행 순서
- [Kiro 프롬프트 모음](docs/QUICK-PROMPTS.md) — 상황별 복사-붙여넣기 프롬프트
- Kiro spec — 대회 당일 아이디어 확정 후 생성
