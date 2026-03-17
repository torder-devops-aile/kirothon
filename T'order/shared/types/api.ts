/**
 * 공통 API 타입 정의
 * Member C가 관리하며, 개발 시작 전 확정한다.
 * 프론트/백 모두 이 타입을 import하여 사용한다.
 *
 * API 명세: shared/api-spec.yaml (OpenAPI 3.0)
 * 이 파일의 타입은 api-spec.yaml과 동기화되어야 한다.
 * 대회 당일 실제 API 스펙에 맞게 수정하세요.
 */

// 공통 API 응답 래퍼
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

// 페이지네이션
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}

// === 여기 아래에 각 엔드포인트별 타입을 정의하세요 ===
// api-spec.yaml의 components/schemas와 동기화할 것
//
// 예시:
// export interface CreateItemRequest {
//   name: string;
//   description: string;
// }
//
// export interface Item {
//   id: string;
//   name: string;
//   description: string;
//   createdAt: string;
// }
