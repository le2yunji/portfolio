import { Link } from "react-router";

import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import type { Route } from "./+types/project-detail";
import { getProjectBySlug, projects } from "../content/projects/projects";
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
    { property: "og:title", content: `${loaderData.project.title} | 이윤지 포트폴리오` },
    { property: "og:description", content: loaderData.project.description },
    { property: "og:image", content: loaderData.project.image.src },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function ProjectDetailContent({ project }: { project: Project }) {
  const currentIndex = projects.findIndex(({ slug }) => slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <nav aria-label="프로젝트 상세">
          <Link className={styles.backLink} to="/#projects">
            ← 프로젝트 목록
          </Link>
        </nav>

        <header className={styles.hero}>
          <div>
            <p className={styles.focus}>{project.focus}</p>
            <h1>{project.title}</h1>
            <p className={styles.summary}>{project.description}</p>
          </div>
          <figure className={styles.heroVisual}>
            <img src={project.image.src} alt={project.image.alt} />
          </figure>
        </header>

        <section className={styles.overview} aria-label="프로젝트 개요">
          <dl>
            <div>
              <dt>형태</dt>
              <dd>{project.type}</dd>
            </div>
            <div>
              <dt>담당</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>기술</dt>
              <dd>{project.technologies.join(" · ")}</dd>
            </div>
          </dl>
          <div className={styles.externalLinks}>
            <a aria-label="서비스 방문하기" href={project.links.website} rel="noreferrer" target="_blank">
              서비스 방문하기 ↗
            </a>
            <a aria-label="GitHub에서 코드 보기" href={project.links.github} rel="noreferrer" target="_blank">
              GitHub에서 코드 보기 ↗
            </a>
          </div>
        </section>

        <section className={styles.storySection} aria-labelledby="problem-title">
          <p className={styles.sectionIndex}>01 / BACKGROUND</p>
          <div>
            <h2 id="problem-title">문제</h2>
            <p className={styles.lead}>{project.problem}</p>
          </div>
        </section>

        <section className={styles.storySection} aria-labelledby="contribution-title">
          <p className={styles.sectionIndex}>02 / CONTRIBUTION</p>
          <div>
            <h2 id="contribution-title">기여</h2>
            <ol className={styles.contributionList}>
              {project.contributions.map((contribution, index) => (
                <li key={contribution}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{contribution}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.storySection} aria-labelledby="process-title">
          <p className={styles.sectionIndex}>03 / PROCESS</p>
          <div>
            <h2 id="process-title">해결 과정</h2>
            <div className={styles.challengeList}>
              {project.challenges.map((challenge, index) => (
                <article key={challenge.title}>
                  <p>CHALLENGE {String(index + 1).padStart(2, "0")}</p>
                  <h3>{challenge.title}</h3>
                  <dl>
                    <div>
                      <dt>상황</dt>
                      <dd>{challenge.context}</dd>
                    </div>
                    <div>
                      <dt>해결</dt>
                      <dd>{challenge.action}</dd>
                    </div>
                    <div>
                      <dt>결과</dt>
                      <dd>{challenge.outcome}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.storySection} aria-labelledby="result-title">
          <p className={styles.sectionIndex}>04 / RESULT</p>
          <div>
            <h2 id="result-title">결과와 검증</h2>
            <ul className={styles.resultList}>
              {project.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.storySection} aria-labelledby="retrospective-title">
          <p className={styles.sectionIndex}>05 / RETROSPECTIVE</p>
          <div>
            <h2 id="retrospective-title">회고</h2>
            <p className={styles.lead}>{project.retrospective}</p>
          </div>
        </section>

        <Link className={styles.nextProject} to={`/projects/${nextProject.slug}`}>
          <span>다음 프로젝트</span>
          <strong>{nextProject.title} ↗</strong>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}

export default function ProjectDetail({ loaderData }: Route.ComponentProps) {
  return <ProjectDetailContent project={loaderData.project} />;
}
