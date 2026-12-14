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
            프론트엔드부터 API, 테스트, 배포까지
            <br />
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
            기능 목록보다 어떤 문제를 발견했고, 왜 그렇게 해결했는지를 담았습니다.
          </p>
        </header>

        <ol className={styles.projectList}>
          {projects.map((project, index) => (
            <li key={project.slug} className={styles.projectItem}>
              <Link
                className={styles.projectLink}
                to={`/projects/${project.slug}`}
                aria-label={`${project.title} 프로젝트 보기`}
              >
                <div className={styles.projectCopy}>
                  <p className={styles.projectIndex}>
                    {String(index + 1).padStart(2, "0")} / {project.focus}
                  </p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul aria-label={`${project.title} 기술`}>
                    {project.technologies.slice(0, 4).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <span className={styles.readMore}>프로젝트 보기 ↗</span>
                </div>
                <figure className={styles.projectVisual}>
                  <img src={project.image.src} alt={project.image.alt} loading="lazy" />
                </figure>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.skills} aria-labelledby="skills-title">
        <header className={styles.sectionHeader}>
          <p>HOW I WORK — 02</p>
          <h2 id="skills-title">기술을 고르는 기준</h2>
        </header>
        <div className={styles.principleGrid}>
          <article>
            <span>01</span>
            <h3>사용자 흐름부터 봅니다</h3>
            <p>화면 하나보다 사용자가 시작해서 목적을 이루는 전체 경로를 먼저 정리합니다.</p>
          </article>
          <article>
            <span>02</span>
            <h3>경계를 명확히 만듭니다</h3>
            <p>컴포넌트, API, 데이터가 맡을 일을 나눠 변경하기 쉬운 구조를 만듭니다.</p>
          </article>
          <article>
            <span>03</span>
            <h3>검증 가능한 결과를 남깁니다</h3>
            <p>테스트와 배포 환경에서 다시 확인할 수 있을 때 기능이 완성됐다고 봅니다.</p>
          </article>
        </div>
      </section>

      <section className={styles.experience} id="experience" aria-labelledby="experience-title">
        <header className={styles.sectionHeader}>
          <p>EXPERIENCE — 03</p>
          <h2 id="experience-title">함께 만든 경험</h2>
        </header>
        <div className={styles.experienceBody}>
          <p>코드잇 스프린트 프론트엔드 과정</p>
          <p>
            역할을 나누는 데서 끝나지 않고 공통 UI와 데이터 규칙을 맞추며,
            PR 리뷰로 서로의 변경을 제품 하나로 연결했습니다.
          </p>
        </div>
      </section>

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <p>ABOUT — 04</p>
        <h2 id="about-title">
          낯선 문제를 작은 단위로 나누고,
          <br />
          끝까지 동작하는 제품으로 만듭니다.
        </h2>
        <a aria-label="GitHub 프로필 보기" href="https://github.com/le2yunji" rel="noreferrer" target="_blank">
          GitHub ↗
        </a>
      </section>
      </main>
      <SiteFooter />
    </>
  );
}
