# portfolio

이윤지의 프론트엔드 개발자 포트폴리오입니다. 사용자 문제를 제품으로 완성한 과정과 프론트엔드부터 API, 테스트, 배포까지의 경험을 소개합니다.

## 현재 상태

홈과 프로젝트 상세 3개의 공개 검토용 구현이 완료된 상태입니다.

- React Router + Vite + TypeScript
- 런타임 서버 없는 정적 프리렌더링
- CSS Modules + CSS 변수
- 프로젝트별 타입 안전 데이터
- Vitest + Testing Library
- ESLint, 타입 검사, 프로덕션 빌드 통합
- Vercel 정적 배포 설정

미리보기: [Vercel Preview](https://portfolio-jn1qs1r4c-yunjis-projects-4ed4c307.vercel.app)

현재 미리보기에는 Vercel 로그인 보호가 적용되어 있습니다.

## 시작하기

```bash
pnpm install
pnpm dev
```

개발 서버는 기본적으로 `http://localhost:5173`에서 실행됩니다.

## 검증 명령

```bash
pnpm test
pnpm lint
pnpm typecheck
pnpm build
pnpm check
```

`pnpm check`는 린트, 타입 검사, 테스트, 빌드를 순서대로 실행합니다.

## 공개 경로

- `/`
- `/projects/sopum-map`
- `/projects/deagamdiary`
- `/projects/global-nomad`

각 경로는 `pnpm build` 중 정적 HTML로 생성됩니다.

## 문서

- 제품 및 기술 명세: [`docs/spec.md`](docs/spec.md)
- 구현 계획: [`tasks/plan.md`](tasks/plan.md)
- 작업 목록: [`tasks/todo.md`](tasks/todo.md)
