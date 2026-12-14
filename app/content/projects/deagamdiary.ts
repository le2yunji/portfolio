import type { Project } from "./project.types";

export const deagamdiary = {
  slug: "deagamdiary",
  title: "대감다이어리",
  summary: "3D 장면을 탐색하며 여러 결말을 경험하는 웹 게임",
  focus: "단계적 로딩과 에셋 최적화",
  role: "프론트엔드 · 3D 웹 경험",
  technologies: ["React", "Three.js", "GSAP", "Cloudflare R2"],
  links: {
    github: "https://github.com/le2yunji/deagamdiary_react",
  },
} as const satisfies Project;
