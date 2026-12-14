# Implementation Plan: Portfolio

## Overview

피그마의 시각 언어를 유지하면서 홈과 프로젝트 상세 3개를 정적 프리렌더링하는 포트폴리오를 단계적으로 구현한다.

## Architecture Decisions

- React Router Framework Mode와 Vite를 사용한다. `ssr: false`와 명시적 `prerender` 경로로 런타임 서버 없이 경로별 HTML을 만든다.
- 프로젝트 콘텐츠는 타입이 있는 파일로 나누고 하나의 상세 라우트가 공통 레이아웃을 렌더링한다.
- CSS Modules와 CSS 변수로 피그마 스타일을 표현한다. Tailwind는 사용하지 않는다.
- 기능보다 증거가 먼저 보이도록 세 프로젝트를 제품 전체 소유, 3D 성능, 팀 협업 순서로 배치한다.

## Task List

### Phase 1: Foundation

- [x] Task 1: 저장소 규칙과 품질 도구 구성
- [x] Task 2: 정적 프리렌더 라우팅 뼈대 구성
- [x] Task 3: 프로젝트 콘텐츠 계약과 기본 데이터 구성

### Checkpoint: Foundation

- [x] 테스트, 타입 검사, 린트, 빌드 통과
- [x] 홈과 상세 경로가 정적 HTML로 생성됨

### Phase 2: Core Experience

- [x] Task 4: 전역 디자인 토큰과 공통 레이아웃 구현
- [x] Task 5: 홈 화면의 프로젝트 탐색 흐름 구현
- [x] Task 6: 공통 프로젝트 상세 화면 구현

### Checkpoint: Core Experience

- [x] 실제 콘텐츠로 홈과 상세 경로를 끝까지 탐색 가능
- [x] 모바일과 데스크톱에서 정보 순서가 유지됨

### Phase 3: Evidence and Launch

- [x] Task 7: 확인된 프로젝트 이미지와 외부 링크 연결
- [x] Task 8: 검색 메타데이터와 공유 이미지 구성
- [x] Task 9: 분석, 접근성, 브라우저 검증 및 미리보기 배포

### Checkpoint: Complete

- [ ] `docs/spec.md`의 성공 기준 충족
- [ ] 자리표시자와 확인되지 않은 주장 없음
- [ ] 공개 검토 준비 완료

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| 피그마 코드 레이어 미리보기가 최신이 아님 | 중간 | 레이아웃과 문구를 기준으로 구현하고 브라우저에서 시각 검증 |
| 프로젝트별 증거 수준이 다름 | 높음 | 저장소로 확인되는 사실만 사용하고 수치가 없으면 정성 결과로 표시 |
| 정적 호스팅의 직접 경로 404 | 높음 | 모든 공개 경로를 프리렌더하고 Vercel 배포 설정을 검증 |
| 이미지와 3D 영상이 성능을 저하시킴 | 중간 | 반응형 이미지, 지연 로딩, 짧은 미디어와 실제 측정 사용 |

## Open Questions

- 이메일과 이력서가 준비되는 시점
- 커스텀 도메인 연결 시점
