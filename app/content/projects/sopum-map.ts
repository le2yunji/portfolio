import type { Project } from "./project.types";

export const sopumMap = {
  slug: "sopum-map",
  title: "소품지도",
  summary: "소품샵 탐색과 방문 기록을 연결한 지도 서비스",
  focus: "제품 전체 소유와 배포",
  role: "프론트엔드 · 백엔드 · 배포",
  technologies: ["Next.js", "Express", "MongoDB", "AWS"],
  links: {
    github: "https://github.com/le2yunji/sopum-map",
  },
} as const satisfies Project;
