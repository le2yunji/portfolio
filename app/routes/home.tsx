import { Link } from "react-router";

import { ArrowUpRight } from "../components/arrow-up-right";
import { ProjectVisual } from "../components/project-visual";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { projects } from "../content/projects/projects";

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
  const [featuredProject, ...otherProjects] = projects;

  return (
    <div className="overflow-hidden" id="top">
      <SiteHeader />
      <main>
        <section
          aria-labelledby="hero-title"
          className="mx-auto max-w-[1240px] px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-40"
        >
          <p className="mb-8 text-sm font-semibold tracking-[-0.02em] text-black/55 sm:mb-10">
            프론트엔드 개발자 이윤지
          </p>
          <h1
            className="max-w-[10em] break-keep text-balance text-[clamp(2.75rem,7vw,6.25rem)] font-semibold leading-[1.02] tracking-[-0.06em]"
            id="hero-title"
          >
            아이디어를 제품으로, 배포까지 주도합니다.
          </h1>
          <div className="mt-12 grid gap-10 border-t border-black/15 pt-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">
            <div>
              <p className="max-w-[650px] break-keep text-[17px] leading-[1.8] tracking-[-0.025em] text-black/65 sm:text-lg">
              안녕하세요, 이윤지입니다. 프론트엔드부터 API, 테스트, 배포까지 제품의
              전체 흐름을 이해하고 구현합니다.
              </p>
              <a
                className="mt-8 inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                href="#work"
              >
                프로젝트 보기
              </a>
            </div>
            <div className="min-w-[280px]">
              <p className="mb-4 text-sm font-semibold text-black/55">구현 범위</p>
              <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-black/15 pt-5">
                <div>
                  <dt className="mb-1 text-xs text-black/45">화면</dt>
                  <dd className="m-0 text-sm font-semibold">React, TypeScript</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs text-black/45">제품 흐름</dt>
                  <dd className="m-0 text-sm font-semibold">API, 테스트, 배포</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="border-t border-black/10 bg-panel" id="work">
          <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
            <header className="mb-14 grid gap-5 sm:mb-20 sm:grid-cols-[1fr_auto] sm:items-end">
              <h2
                className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl"
                id="projects-title"
              >
                주요 프로젝트
              </h2>
              <p className="max-w-[260px] break-keep text-sm leading-6 text-black/55">
                문제를 정의하고 제품으로 해결한 과정을 담았습니다.
              </p>
            </header>

            <article className="group grid gap-9 border-t border-black/15 pt-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:pt-14">
              <div className="flex flex-col justify-between lg:py-2">
                <div>
                  <div className="mb-7 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium text-black/55">
                    <span>{featuredProject.focus}</span>
                    <span aria-hidden="true" className="text-black/25">/</span>
                    <span>{featuredProject.type}</span>
                  </div>
                  <h3 className="mb-5 break-keep text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                    {featuredProject.title}
                  </h3>
                  <p className="max-w-md break-keep text-base leading-8 text-black/60">
                    {featuredProject.summary}
                  </p>
                  <p
                    aria-label={`${featuredProject.title} 기술`}
                    className="mt-7 text-xs leading-6 text-black/50"
                  >
                    {featuredProject.technologies.slice(0, 4).join(" / ")}
                  </p>
                </div>
                <Link
                  aria-label={`${featuredProject.title} 케이스 스터디`}
                  className="mt-9 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold underline decoration-black/30 underline-offset-8"
                  to={`/projects/${featuredProject.slug}/`}
                >
                  프로젝트 자세히 보기 <ArrowUpRight />
                </Link>
              </div>
              <Link
                aria-label={`${featuredProject.title} 프로젝트 보기`}
                className="transition-transform duration-500 group-hover:-translate-y-1"
                to={`/projects/${featuredProject.slug}/`}
              >
                <ProjectVisual
                  alt={featuredProject.image.alt}
                  src={featuredProject.image.src}
                />
              </Link>
            </article>

            <div className="mt-20 grid gap-16 sm:mt-24 lg:grid-cols-2 lg:gap-10">
              {otherProjects.map((project) => (
                <article className="group border-t border-black/15 pt-8" key={project.slug}>
                  <Link
                    aria-label={`${project.title} 프로젝트 보기`}
                    className="block transition-transform duration-500 group-hover:-translate-y-1"
                    to={`/projects/${project.slug}/`}
                  >
                    <ProjectVisual alt={project.image.alt} src={project.image.src} />
                  </Link>
                  <div className="pt-7">
                    <div className="mb-4 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium text-black/50">
                      <span>{project.focus}</span>
                      <span aria-hidden="true" className="text-black/25">/</span>
                      <span>{project.type}</span>
                    </div>
                    <h3 className="mb-3 break-keep text-3xl font-semibold tracking-[-0.04em]">
                      {project.title}
                    </h3>
                    <p className="max-w-lg break-keep text-[15px] leading-7 text-black/60">
                      {project.summary}
                    </p>
                    <p
                      aria-label={`${project.title} 기술`}
                      className="mt-5 text-xs leading-6 text-black/50"
                    >
                      {project.technologies.slice(0, 4).join(" / ")}
                    </p>
                    <Link
                      aria-label={`${project.title} 케이스 스터디`}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-black/30 underline-offset-8"
                      to={`/projects/${project.slug}/`}
                    >
                      프로젝트 자세히 보기 <ArrowUpRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="education-title"
          className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32"
          id="education"
        >
          <div className="grid gap-16 lg:grid-cols-[0.6fr_1.4fr] lg:gap-24">
            <header>
              <h2
                className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl"
                id="education-title"
              >
                교육
              </h2>
              <p className="mt-7 max-w-xs text-sm leading-7 text-black/50">
                기술과 미디어의 경계를 탐구하며
                <br />
                개발자로서의 기반을 쌓았습니다.
              </p>
            </header>
            <div>
              <p className="mb-5 text-sm font-semibold text-black/55">
                학력 및 교육
              </p>
              <article className="grid gap-4 border-t border-black/15 py-8 sm:grid-cols-[190px_1fr] sm:py-9">
                <p className="text-xs leading-5 text-black/50">
                  2021. 03 — 2026. 08
                </p>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-[-0.03em]">숭실대학교</h3>
                    <span className="text-xs text-black/45">글로벌미디어학부</span>
                  </div>
                </div>
              </article>
              <article className="grid gap-4 border-t border-black/15 py-8 sm:grid-cols-[190px_1fr] sm:py-9">
                <p className="text-xs leading-5 text-black/50">
                  2025. 07. 24 — 2026. 01. 22
                </p>
                <div>
                  <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-[-0.03em]">
                      코드잇 스프린트
                    </h3>
                    <span className="text-xs text-black/45">프론트엔드 엔지니어</span>
                  </div>
                  <span className="inline-flex rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
                    수료
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
