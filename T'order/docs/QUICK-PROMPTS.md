# ⚡ 대회 당일 빠른 프롬프트 모음

복사해서 Kiro 채팅에 바로 붙여넣기하세요.

---

## 1️⃣ 아이디어 도출 (대회 시작 직후)

```
#workflow-guide

해커톤 주제가 공개되었습니다: "[주제]"

이 주제에 맞는 아이디어를 제안해주세요.
평가 기준(문제 정의, Kiro 활용도, 완성도/확장가능성)을 고려해서
3시간 내 MVP 구현이 가능한 아이디어 3개를 제시해주세요.
각 아이디어별로 구현 난이도와 예상 소요시간도 알려주세요.
반드시 아이디어가 이미 상용화된 것은 아닌지 검증하세요.
```

## 2️⃣ 아이디어 확정 & 문서/Spec 생성

```
"[선택한 아이디어]"로 확정합니다.

다음을 순서대로 생성해주세요:
1. docs/idea.md - docs/templates/idea-template.md 기반으로 작성
2. docs/architecture.md - docs/templates/architecture-template.md 기반으로 작성
3. Kiro spec 생성 - 요구사항, 설계, 구현 태스크 포함
4. 태스크를 Member A(프론트), B(백엔드), C(통합/공통모듈)로 분배
5. README.md 업데이트
```

## 3️⃣ 브랜치 생성 & 개발 시작

```bash
# Member A
git checkout -b feat/frontend

# Member B
git checkout -b feat/backend

# Member C는 master에서 계속 작업
```

### Member A (프론트엔드)
```
나는 Member A(프론트엔드 담당)입니다.
feat/frontend 브랜치에서 작업합니다.
spec에서 나에게 할당된 태스크를 순서대로 진행해주세요.
shared/types의 API 타입을 기반으로 mock 데이터로 개발합니다.
```

### Member B (백엔드)
```
나는 Member B(백엔드 담당)입니다.
feat/backend 브랜치에서 작업합니다.
spec에서 나에게 할당된 태스크를 순서대로 진행해주세요.
shared/types의 API 타입을 기반으로 실제 API를 구현합니다.
```

### Member C (통합/공통)
```
나는 Member C(통합/공통모듈 담당)입니다.
master 브랜치에서 작업합니다.
shared/types 관리, docker 세팅, 30분마다 merge를 진행합니다.
spec에서 나에게 할당된 태스크를 순서대로 진행해주세요.
```

## 3.5️⃣ 30분 체크포인트 (Member A/B)

```bash
git add .
git commit -m "feat: [작업 내용] (Member X)"
git push origin feat/frontend  # 또는 feat/backend
```

## 3.5️⃣ 30분 체크포인트 (Member C - merge)

```bash
git merge feat/frontend
git merge feat/backend
git push origin master
# 문제 있으면 팀원에게 알림
```

## 4️⃣ 최종 통합 (종료 40분 전 = 14:35)

```
모든 팀원의 작업을 최종 통합해주세요.
1. feat/frontend, feat/backend → master 최종 merge
2. docker-compose up으로 전체 동작 확인
3. 프론트엔드와 백엔드 연동 확인
4. 치명적 버그 수정
```

## 5️⃣ 발표 준비 (종료 20분 전 = 14:55)

```
발표 준비를 해주세요.
1. docs/templates/presentation-template.md 기반으로 docs/presentation.md 작성
2. README.md 최종 업데이트 (프로젝트 설명, 실행 방법, 스크린샷 위치)
3. 데모 시나리오 정리
```

## 🆘 긴급 상황 프롬프트

### 기능 구현이 늦어질 때
```
시간이 부족합니다. 현재 진행 상황을 기준으로
반드시 완성해야 할 핵심 기능 1개만 선정하고
나머지는 과감히 제외해주세요.
```

### 통합 문제 발생 시
```
프론트엔드와 백엔드 통합에서 문제가 발생했습니다.
[에러 내용]
빠르게 해결해주세요. 시간이 없습니다.
```

### 막혔을 때
```
현재 [작업 내용]에서 막혔습니다.
가장 빠르게 해결할 수 있는 방법을 알려주세요.
완벽하지 않아도 됩니다. 동작만 하면 됩니다.
```

### merge conflict 발생 시
```
git merge master 중 conflict가 발생했습니다.
[충돌 파일 목록]
빠르게 해결해주세요.
```

### Docker 문제 시
```
docker-compose up에서 문제가 발생했습니다.
[에러 내용]
Docker를 포기하고 로컬 직접 실행으로 전환할까요,
아니면 문제를 수정할까요?
```
