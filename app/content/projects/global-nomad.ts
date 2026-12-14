import type { Project } from "./project.types";

export const globalNomad = {
  slug: "global-nomad",
  title: "GlobalNomad",
  summary: "체험 검색과 예약, 제공자 관리를 연결한 팀 프로젝트",
  focus: "팀 협업과 인증 흐름",
  role: "프론트엔드 · 인증 및 공통 UI",
  technologies: ["React", "TypeScript", "TanStack Query", "Kakao OAuth"],
  links: {
    github: "https://github.com/Codeit-FE19-Part4-Team6/GlobalNomad",
  },
} as const satisfies Project;
