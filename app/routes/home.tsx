import { Link } from "react-router";

import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { projects } from "../content/projects/projects";
import styles from "./home.module.css";

export function meta() {
  return [
    { title: "이윤지 | 프론트엔드 개발자" },
    {
      name: "description",
      content:
        "사용자 문제를 제품으로 완성하는 프론트엔드 개발자 이윤지의 포트폴리오입니다.",
    },
    { property: "og:title", content: "이윤지 | 프론트엔드 개발자" },
    {
      property: "og:description",
      content: "프론트엔드부터 API, 테스트, 배포까지 제품의 전체 흐름을 구현합니다.",
    },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
      <section className={styles.hero} aria-labelledby="hero-title">
        <p className={styles.eyebrow}>
          <span aria-hidden="true" /> 문제를 구조적으로 분석하고 끝까지 해결하는 프론트엔드 개발자
        </p>
        <h1 id="hero-title" className={styles.title}>
          사용자 문제를 제품으로 완성하는
          <br />
          <em>프론트엔드 개발자</em>
        </h1>
        <div className={styles.heroBottom}>
          <p className={styles.introduction}>
            안녕하세요, 이윤지입니다. 프론트엔드부터 API, 테스트, 배포까지
            제품의 전체 흐름을 이해하고 구현합니다.
          </p>
          <a className={styles.primaryLink} href="#projects">
            프로젝트 보기 <span aria-hidden="true">↘</span>
          </a>
        </div>
      </section>

      <section
        className={styles.projects}
        id="projects"
        aria-labelledby="projects-title"
      >
        <header className={styles.sectionHeader}>
          <p>SELECTED WORK — 01</p>
          <h2 id="projects-title">프로젝트</h2>
          <p className={styles.sectionDescription}>
            문제를 정의하고
            <br />
            제품으로 해결한 기록
          </p>
        </header>

        <ol className={styles.projectList}>
          {projects.map((project, index) => (
            <li key={project.slug} className={styles.projectItem}>
              <Link
                className={styles.projectLink}
                to={`/projects/${project.slug}/`}
                aria-label={`${project.title} 프로젝트 보기`}
              >
                <div className={styles.projectCopy}>
                  <div className={styles.projectMeta}>
                    <p className={styles.projectIndex}>
                      {String(index + 1).padStart(2, "0")} / {project.focus}
                    </p>
                    <p>{project.type}</p>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul aria-label={`${project.title} 기술`}>
                    {project.technologies.slice(0, 4).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <span className={styles.readMore}>케이스 스터디 ↗</span>
                </div>
                <figure className={styles.projectVisual}>
                  <img src={project.image.src} alt={project.image.alt} loading="lazy" />
                </figure>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={styles.education}
        id="education"
        aria-labelledby="education-title"
      >
        <header className={styles.sectionHeader}>
          <p>EDUCATION — 02</p>
          <h2 id="education-title">교육</h2>
          <p className={styles.sectionDescription}>
            기술과 미디어의 경계를 탐구하며
            <br />
            개발자로서의 기반을 쌓았습니다.
          </p>
        </header>
        <div className={styles.educationList}>
          <p className={styles.educationLabel}>EDUCATION &amp; TRAINING</p>
          <article>
            <p>2021. 03 — 2026. 08</p>
            <div>
              <h3>숭실대학교</h3>
              <p>글로벌미디어학부</p>
            </div>
          </article>
          <article>
            <p>2025. 07. 24 — 2026. 01. 22</p>
            <div>
              <h3>코드잇 스프린트</h3>
              <p>프론트엔드 엔지니어 수료</p>
            </div>
          </article>
        </div>
      </section>
      </main>
      <SiteFooter />
    </>
  );
}
