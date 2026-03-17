---
inclusion: always
---

# 코딩 표준 및 규칙

## 공통 규칙
- 언어: TypeScript 우선 (프론트/백 모두)
- 패키지 매니저: npm
- 코드 스타일: 일관된 네이밍 컨벤션 유지
- 변수/함수: camelCase
- 컴포넌트/클래스: PascalCase
- 상수: UPPER_SNAKE_CASE
- 파일명: kebab-case

## 프로젝트 구조 원칙
- 모노레포 또는 단일 프로젝트로 구성 (시간 절약)
- 프론트엔드와 백엔드를 명확히 분리
- 공통 타입은 shared 폴더에 정의

## 커밋 규칙
- feat: 새로운 기능
- fix: 버그 수정
- docs: 문서 수정
- refactor: 리팩토링

## 개발 우선순위
1. 동작하는 MVP 먼저
2. UI 다듬기는 나중에
3. 에러 핸들링은 기본만
4. 테스트는 핵심 로직만
