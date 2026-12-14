import { Link } from "react-router";

import type { Route } from "./+types/project-detail";
import { getProjectBySlug } from "../content/projects/projects";
import type { Project } from "../content/projects/project.types";
import styles from "./project-detail.module.css";

export function loader({ params }: Route.LoaderArgs) {
  const project = getProjectBySlug(params.slug ?? "");

  if (!project) {
    throw new Response("Not Found", { status: 404 });
  }

  return { project };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) {
    return [{ title: "프로젝트를 찾을 수 없습니다 | 이윤지" }];
  }

  return [
    { title: `${loaderData.project.title} | 이윤지 포트폴리오` },
    { name: "description", content: loaderData.project.summary },
  ];
}

export function ProjectDetailContent({ project }: { project: Project }) {
  return (
    <main className={styles.page}>
      <nav aria-label="프로젝트 상세">
        <Link className={styles.backLink} to="/">
          ← 프로젝트 목록
        </Link>
      </nav>

      <header className={styles.hero}>
        <p className={styles.focus}>{project.focus}</p>
        <h1>{project.title}</h1>
        <p className={styles.summary}>{project.summary}</p>
      </header>

      <section className={styles.overview} aria-labelledby="overview-title">
        <h2 id="overview-title">프로젝트 개요</h2>
        <dl>
          <div>
            <dt>담당</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>기술</dt>
            <dd>{project.technologies.join(" · ")}</dd>
          </div>
        </dl>
      </section>

      <a
        className={styles.sourceLink}
        href={project.links.github}
        rel="noreferrer"
        target="_blank"
      >
        GitHub에서 코드 보기
      </a>
    </main>
  );
}

export default function ProjectDetail({ loaderData }: Route.ComponentProps) {
  return <ProjectDetailContent project={loaderData.project} />;
}
