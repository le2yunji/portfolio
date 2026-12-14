# Spec: 이윤지 포트폴리오

## Objective

신입 프론트엔드 개발자 지원을 중심으로, 풀스택 및 프로덕트 엔지니어 역량을 프로젝트 증거로 보여주는 한국어 포트폴리오를 만든다. 실무 면접관이 프로젝트의 문제, 판단, 구현, 검증 과정을 빠르게 이해하고 이력서 또는 이메일로 연락할 수 있어야 한다.

## Tech Stack

- React 19, TypeScript, Vite 8
- React Router Framework Mode, 런타임 서버 없는 정적 프리렌더링
- CSS Modules와 CSS 사용자 정의 속성
- Vitest와 Testing Library
- Vercel 정적 배포와 Vercel Web Analytics

## Commands

- 개발: `pnpm dev`
- 빌드: `pnpm build`
- 미리보기: `pnpm preview`
- 타입 검사: `pnpm typecheck`
- 린트: `pnpm lint`
- 테스트: `pnpm test`
- 전체 검증: `pnpm check`

## Project Structure

```text
app/                  React Router 애플리케이션
app/components/       재사용 UI 컴포넌트
app/content/projects/ 프로젝트별 상세 데이터
app/routes/           홈, 프로젝트 상세, 404 라우트
app/styles/           전역 스타일과 디자인 토큰
docs/                 제품 및 기술 명세
tasks/                구현 계획과 체크리스트
public/               정적 이미지, 이력서, 공유 이미지
```

## Code Style

```tsx
type ProjectCardProps = {
  title: string;
  summary: string;
};

export function ProjectCard({ title, summary }: ProjectCardProps) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{summary}</p>
    </article>
  );
}
```

- 컴포넌트와 함수는 이름 있는 export를 사용한다.
- 컴포넌트별 CSS Module과 테스트를 가까이 둔다.
- 색상과 간격은 의미가 드러나는 CSS 변수로 관리한다.
- 한 컴포넌트가 여러 책임을 갖지 않도록 작게 나눈다.

## Testing Strategy

- 프로젝트 데이터와 경로 생성은 빠른 단위 테스트로 검증한다.
- 주요 컴포넌트는 접근 가능한 이름과 결과를 기준으로 테스트한다.
- 홈, 프로젝트 상세 3개, 404는 실제 브라우저 흐름으로 확인한다.
- 구현 상세가 아니라 방문자가 관찰할 수 있는 결과를 검사한다.

## Boundaries

- Always: 실제 근거가 있는 내용만 게시하고, 키보드 탐색과 WCAG AA를 지키며, 변경 뒤 `pnpm check`를 실행한다.
- Ask first: 새 런타임 의존성 추가, 분석 범위 확대, 공개 개인정보 변경, CI 또는 배포 방식 변경.
- Never: 비밀 정보와 `.env` 파일 커밋, 확인되지 않은 성과 수치 게시, 자리표시자 상태 배포.

## Success Criteria

- `/`, 프로젝트 상세 3개, 404가 직접 접속과 클라이언트 이동 모두에서 동작한다.
- 모든 공개 경로가 빌드 시 정적 HTML로 생성된다.
- 모바일 360px부터 큰 화면까지 읽기 쉽다.
- 키보드 탐색, 의미 있는 제목 구조, 대체 텍스트, 움직임 줄이기를 지원한다.
- 최신 Chrome, Safari, Firefox에서 주요 흐름이 동작한다.
- Lighthouse 성능, 접근성, 검색 최적화가 각각 90점 이상이다.
- 테스트, 타입 검사, 린트, 빌드가 모두 통과하고 콘솔 오류가 없다.

## Scope

- 1차 범위: 홈, 프로젝트 상세 3개, PDF 이력서, 이메일 및 GitHub 링크, 정적 검색 메타데이터, 공유 이미지, 익명 페이지 방문 분석.
- 나중 할 일: 블로그, 다크 모드.
- 제외: 영문판, 콘텐츠 관리 화면, 내부 문의 양식, 로그인, 데이터베이스, 과도한 화면 전환 효과.

## Open Questions

- 실제 이메일 주소와 PDF 이력서는 공개 직전에 제공한다.
- 프로젝트별 최종 이미지와 영상은 콘텐츠 구현 단계에서 확정한다.
