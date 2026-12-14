# Portfolio Tasks

## Task 1: 저장소 규칙과 품질 도구 구성

**Acceptance criteria:**
- [x] `AGENTS.md`, 명세, 계획, 작업 목록이 저장소에 존재한다.
- [x] 테스트, 타입 검사, 린트, 빌드를 한 명령으로 실행할 수 있다.

**Verification:** `pnpm check`

**Dependencies:** None

**Files likely touched:** `AGENTS.md`, `package.json`, 구성 파일, `docs/`, `tasks/`

**Estimated scope:** Medium

## Task 2: 정적 프리렌더 라우팅 뼈대 구성

**Acceptance criteria:**
- [x] 홈, 프로젝트 상세 3개, 404 라우트가 정의된다.
- [x] 빌드 결과에 공개 경로별 HTML이 생성된다.

**Verification:** `pnpm test && pnpm build`

**Dependencies:** Task 1

**Files likely touched:** `react-router.config.ts`, `app/routes.ts`, `app/routes/`

**Estimated scope:** Medium

## Task 3: 프로젝트 콘텐츠 계약과 기본 데이터 구성

**Acceptance criteria:**
- [x] 세 프로젝트가 공통 타입을 만족한다.
- [x] slug로 프로젝트를 찾고 알 수 없는 slug를 거절한다.
- [x] 테스트가 데이터 누락과 중복 slug를 막는다.

**Verification:** `pnpm test`

**Dependencies:** Task 1

**Files likely touched:** `app/content/projects/`, 관련 테스트

**Estimated scope:** Medium

## Later Tasks

- [ ] 공통 레이아웃과 디자인 토큰
- [ ] 홈 화면
- [ ] 프로젝트 상세 화면
- [ ] 실제 이미지, 영상, 이력서
- [ ] 검색 메타데이터와 공유 이미지
- [ ] 분석, 접근성, 브라우저 검증, 배포
