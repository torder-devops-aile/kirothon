# 🏗️ 기술 아키텍처

## 기술 스택

| 영역 | 기술 | 이유 |
|------|------|------|
| 프론트엔드 | | |
| 백엔드 | | |
| 데이터베이스 | | |
| 배포 | | |

## 시스템 구조

```
[프론트엔드] <---> [백엔드 API] <---> [데이터베이스]
```

## 프로젝트 구조

```
project/
├── frontend/        # Member A 담당
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   └── package.json
├── backend/         # Member B 담당
│   ├── src/
│   │   ├── routes/
│   │   ├── models/
│   │   └── services/
│   └── package.json
├── shared/          # 공통 타입
│   └── types/
├── docs/
└── README.md
```

## API 설계

| Method | Endpoint | 설명 | 담당 |
|--------|----------|------|------|
| | | | |

## 데이터 모델

```typescript
// 핵심 데이터 모델 정의
```

## 팀원별 작업 범위

### Member A (프론트엔드) — `feat/frontend` 브랜치
-

### Member B (백엔드) — `feat/backend` 브랜치
-

### Member C (통합/공통) — `master` 브랜치 관리자
- shared/types 정의 및 관리
- docker-compose 세팅
- API 인터페이스 계약 확정
- FE↔BE 연동 테스트
- 30분 간격 merge 체크포인트 수행
- 발표자료 준비
