import { Link } from "react-router";

import { ArrowUpRight } from "../components/arrow-up-right";
import { ProjectVisual } from "../components/project-visual";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import type { Project } from "../content/projects/project.types";
import { getProjectBySlug, projects } from "../content/projects/projects";
import type { Route } from "./+types/project-detail";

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
    {
      property: "og:title",
      content: `${loaderData.project.title} | 이윤지 포트폴리오`,
    },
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
      <main>
        <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-36 sm:px-8 sm:pb-24 sm:pt-44">
          <Link
            className="mb-12 inline-flex items-center gap-2 text-xs font-semibold text-black/50 hover:text-black"
            to="/#work"
          >
            <span aria-hidden="true">←</span> 모든 프로젝트
          </Link>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <p className="mb-5 font-mono text-[11px] tracking-[0.18em] text-[#2563eb]">
                {String(currentIndex + 1).padStart(2, "0")} / {project.focus}
              </p>
              <h1 className="break-keep text-[clamp(3.5rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.065em]">
                {project.title}
              </h1>
              <p className="mt-5 text-[17px] leading-8 text-black/55">
                {project.description}
              </p>
            </div>
          </div>
          <div className="mt-14 border-y border-black/15 sm:mt-20">
            <dl className="grid sm:grid-cols-2 lg:grid-cols-[0.8fr_0.8fr_1.4fr]">
              <div className="border-b border-black/10 py-6 sm:border-r sm:px-6 lg:border-b-0 lg:pl-0">
                <dt className="mb-3 font-mono text-[10px] tracking-[0.15em] text-black/35">
                  ROLE
                </dt>
                <dd className="m-0 text-sm font-semibold leading-6">{project.role}</dd>
              </div>
              <div className="border-b border-black/10 py-6 sm:px-6 lg:border-r lg:border-b-0">
                <dt className="mb-3 font-mono text-[10px] tracking-[0.15em] text-black/35">
                  TYPE
                </dt>
                <dd className="m-0 text-sm font-semibold leading-6">{project.type}</dd>
              </div>
              <div className="py-6 sm:col-span-2 lg:col-span-1 lg:px-6">
                <dt className="mb-3 font-mono text-[10px] tracking-[0.15em] text-black/35">
                  TECH
                </dt>
                <dd className="m-0 text-sm font-semibold leading-6">
                  {project.technologies.join(" · ")}
                </dd>
              </div>
            </dl>

            <nav
              aria-label="프로젝트 외부 링크"
              className="grid border-t border-black/15 text-xs font-semibold sm:grid-cols-2"
            >
              <a
                aria-label="서비스 방문하기"
                className="group flex items-center justify-between py-4 transition-colors hover:text-[#2563eb] sm:border-r sm:border-black/15 sm:px-6 sm:pl-0"
                href={project.links.website}
                rel="noreferrer"
                target="_blank"
              >
                서비스 방문하기
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <a
                aria-label="GitHub에서 코드 보기"
                className="group flex items-center justify-between border-t border-black/10 py-4 transition-colors hover:text-[#2563eb] sm:border-t-0 sm:px-6"
                href={project.links.github}
                rel="noreferrer"
                target="_blank"
              >
                GitHub에서 코드 보기
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </nav>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-3 sm:px-6">
          <ProjectVisual
            alt={project.image.alt}
            large
            src={project.image.src}
          />
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
          <section
            aria-labelledby="problem-title"
            className="grid gap-14 py-20 lg:grid-cols-[0.55fr_1.45fr] lg:py-28"
          >
            <p className="font-mono text-[11px] tracking-[0.15em] text-black/40">
              01 / CHALLENGE
            </p>
            <div>
              <h2
                className="mb-8 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl"
                id="problem-title"
              >
                풀어야 했던 문제
              </h2>
              <p className="max-w-3xl text-lg leading-9 text-black/60">
                {project.problem}
              </p>
            </div>
          </section>

          <section
            aria-labelledby="approach-title"
            className="bg-[#f5f5f5] px-6 py-16 sm:px-14 sm:py-20"
          >
            <div className="grid gap-14 lg:grid-cols-[0.55fr_1.45fr]">
              <p className="font-mono text-[11px] tracking-[0.15em]">
                02 / APPROACH
              </p>
              <div>
                <h2
                  className="mb-8 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl"
                  id="approach-title"
                >
                  단순하게, 그러나 단단하게
                </h2>
                <ol className="m-0 list-none border-t border-white/15 p-0">
                  {project.contributions.map((contribution, index) => (
                    <li
                      className="grid grid-cols-[36px_1fr] gap-4 border-b border-white/15 py-5 text-base leading-8"
                      key={contribution}
                    >
                      <span className="font-mono text-[10px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {contribution}
                    </li>
                  ))}
                </ol>
                <div className="mt-12 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] text-white/60"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="outcome-title"
            className="grid gap-14 py-20 lg:grid-cols-[0.55fr_1.45fr] lg:py-28"
          >
            <p className="font-mono text-[11px] tracking-[0.15em] text-black/40">
              03 / OUTCOME
            </p>
            <div>
              <h2
                className="mb-8 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl"
                id="outcome-title"
              >
                결과와 회고
              </h2>
              <p className="mb-14 max-w-3xl text-lg leading-9 text-black/60">
                {project.retrospective}
              </p>
              <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-3">
                {project.results.map((result, index) => (
                  <li className="border-t border-black/15 pt-6" key={result}>
                    <p className="mb-3 text-4xl font-semibold tracking-[-0.05em] text-[#2563eb]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="text-xs leading-6 text-black/55">{result}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <Link
            className="group flex items-end justify-between border-t border-black/15 py-12 sm:py-16"
            to={`/projects/${nextProject.slug}/`}
          >
            <div>
              <p className="mb-4 font-mono text-[10px] tracking-[0.15em] text-black/40">
                NEXT PROJECT
              </p>
              <p className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {nextProject.title}
              </p>
            </div>
            <ArrowUpRight className="h-8 w-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function ProjectDetail({ loaderData }: Route.ComponentProps) {
  return <ProjectDetailContent project={loaderData.project} />;
}
