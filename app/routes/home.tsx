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
      content:
        "프론트엔드부터 API, 테스트, 배포까지 제품의 전체 흐름을 구현합니다.",
    },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function Home() {
  return (
    <div className="overflow-hidden" id="top">
      <SiteHeader />
      <main>
        <section
          aria-labelledby="hero-title"
          className="mx-auto max-w-[1240px] px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44"
        >
          <p className="mb-10 flex items-center gap-3 text-xs font-medium text-black/55">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[#2563eb] opacity-50" />
              <span className="relative h-2 w-2 rounded-full bg-[#2563eb]" />
            </span>
            탄탄한 책임감으로 서비스 성장에 기여하는 프론트엔드 개발자
          </p>
          <h1
            className="max-w-[980px] text-[36px] font-semibold leading-[calc(0.98em+2px)] tracking-[-0.06em] sm:text-[clamp(2.75rem,7vw,6.25rem)]"
            id="hero-title"
          >
            아이디어를 제품으로,
            <br />
            <span className="text-[#2563eb]">배포까지 주도</span>합니다.
          </h1>
          <div className="mt-12 flex flex-col justify-between gap-9 border-t border-black/15 pt-7 sm:flex-row sm:items-end">
            <p className="max-w-[620px] text-[17px] leading-[1.75] tracking-[-0.025em] text-black/60 sm:text-lg">
              안녕하세요, 이윤지입니다. 프론트엔드부터 API, 테스트, 배포까지
              제품의 전체 흐름을 이해하고 구현합니다.
            </p>
            <a
              className="w-fit rounded-full bg-[#171816] px-5 py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
              href="#work"
            >
              프로젝트 보기
            </a>
          </div>
        </section>

        <section className="border-t border-black/10 bg-[#f3f5f8]" id="work">
          <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
            <header className="mb-14 flex items-end justify-between sm:mb-20">
              <div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
                  Selected work — 01
                </p>
                <h2
                  className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl"
                  id="projects-title"
                >
                  프로젝트
                </h2>
              </div>
              <p className="hidden text-right text-xs leading-5 text-black/45 sm:block">
                문제를 정의하고
                <br />
                제품으로 해결한 기록
              </p>
            </header>

            <ol
              aria-labelledby="projects-title"
              className="m-0 grid list-none grid-cols-2 gap-x-4 p-0 sm:gap-x-8 lg:block"
            >
              {projects.map((project, index) => (
                <li className="h-full" key={project.slug}>
                  <article className="group grid h-full grid-rows-[1fr_auto_auto] gap-5 border-t border-black/15 py-8 sm:gap-7 sm:py-10 lg:grid-cols-[0.8fr_1.5fr] lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:gap-y-8 lg:py-14">
                    <div>
                      <div className="mb-5 flex flex-col items-start gap-1 text-[10px] font-medium text-black/45 sm:mb-7 sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
                        <span>
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {project.focus}
                        </span>
                        <span>{project.type}</span>
                      </div>
                      <h3 className="mb-3 text-xl font-semibold tracking-[-0.04em] sm:text-2xl lg:text-3xl">
                        {project.title}
                      </h3>
                      <p className="max-w-sm text-[13px] leading-6 text-black/55 sm:text-sm lg:text-[15px] lg:leading-7">
                        {project.summary}
                      </p>
                      <ul
                        aria-label={`${project.title} 기술`}
                        className="mt-3 flex list-none flex-wrap gap-2 p-0"
                      >
                        {project.technologies.slice(0, 4).map((technology) => (
                          <li
                            className="rounded-full border border-black/10 px-2.5 py-1 font-mono text-[9px] text-black/55 sm:px-3 sm:py-1.5 sm:text-[10px]"
                            key={technology}
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      aria-label={`${project.title} 프로젝트 보기`}
                      className="transition-transform duration-500 group-hover:-translate-y-1 lg:col-start-2 lg:row-span-2 lg:row-start-1"
                      to={`/projects/${project.slug}`}
                    >
                      <ProjectVisual
                        alt={project.image.alt}
                        src={project.image.src}
                      />
                    </Link>
                    <a
                      aria-label={`${project.title} 서비스 방문하기`}
                      className="flex w-fit items-center gap-2 border-b border-black pb-1 text-xs font-semibold lg:col-start-1 lg:row-start-2 lg:self-end"
                      href={project.links.website}
                      rel="noreferrer"
                      target="_blank"
                    >
                      서비스 방문하기 <ArrowUpRight />
                    </a>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="education-title"
          className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32"
          id="education"
        >
          <div className="grid gap-16 lg:grid-cols-[0.6fr_1.4fr] lg:gap-24">
            <header>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
                Education — 02
              </p>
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
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.13em] text-black/40">
                Education &amp; Training
              </p>
              <article className="grid gap-4 border-t border-black/15 py-8 sm:grid-cols-[190px_1fr] sm:items-baseline sm:py-9">
                <p className="font-mono text-[11px] leading-5 text-black/45">
                  2021. 03 — 2026. 08
                </p>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-[-0.03em]">
                      숭실대학교
                    </h3>
                    <span className="text-xs text-black/45">
                      글로벌미디어학부
                    </span>
                  </div>
                </div>
              </article>
              <article className="grid gap-4 border-t border-black/15 py-8 sm:grid-cols-[190px_1fr] sm:items-baseline sm:py-9">
                <p className="font-mono text-[11px] leading-5 text-black/45">
                  2025. 07. 24 — 2026. 01. 22
                </p>
                <div>
                  <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-[-0.03em]">
                      코드잇 스프린트
                    </h3>
                    <span className="text-xs text-black/45">
                      프론트엔드 엔지니어
                    </span>
                  </div>
                  <span className="inline-flex rounded-full bg-[#eef2ff] px-3 py-1.5 text-[11px] font-medium text-[#2563eb]">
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
