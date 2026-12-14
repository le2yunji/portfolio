import { Link } from "react-router";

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
  ];
}

export default function Home() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="hero-title">
        <p className={styles.eyebrow}>YUNJI LEE · FRONTEND DEVELOPER</p>
        <h1 id="hero-title" className={styles.title}>
          사용자 문제를 제품으로 완성하는
          <br />
          프론트엔드 개발자
        </h1>
        <p className={styles.introduction}>
          프론트엔드부터 API, 테스트, 배포까지
          <br />
          제품의 전체 흐름을 이해하고 구현합니다.
        </p>
        <a className={styles.primaryLink} href="#projects">
          프로젝트 보기
        </a>
      </section>

      <section
        className={styles.projects}
        id="projects"
        aria-labelledby="projects-title"
      >
        <header className={styles.sectionHeader}>
          <p>SELECTED WORK</p>
          <h2 id="projects-title">문제를 정의하고 제품으로 해결한 기록</h2>
        </header>

        <ol className={styles.projectList}>
          {projects.map((project, index) => (
            <li key={project.slug} className={styles.projectItem}>
              <p className={styles.projectIndex}>
                {String(index + 1).padStart(2, "0")} / {project.focus}
              </p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <Link to={`/projects/${project.slug}`}>
                {project.title} 프로젝트 보기
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
