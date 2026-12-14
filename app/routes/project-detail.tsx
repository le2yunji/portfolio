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
        <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40">
          <Link
            className="mb-14 inline-flex items-center gap-2 text-xs font-semibold text-black/50 transition-colors hover:text-black"
            to="/#work"
          >
            <span aria-hidden="true">←</span> 모든 프로젝트
          </Link>
          <div className="grid gap-14 border-b border-black/15 pb-16 sm:pb-20 lg:grid-cols-[1.3fr_0.7fr] lg:gap-24">
            <div>
              <p className="mb-5 font-mono text-[11px] tracking-[0.18em] text-[#2563eb]">
                {String(currentIndex + 1).padStart(2, "0")} / {project.focus}
              </p>
              <h1 className="max-w-[760px] break-keep text-[clamp(3.25rem,7vw,6rem)] font-semibold leading-none tracking-[-0.06em]">
                {project.title}
              </h1>
              <p className="mt-8 max-w-[620px] text-[17px] leading-8 tracking-[-0.02em] text-black/55 sm:text-lg">
                {project.description}
              </p>
              <nav
                aria-label="프로젝트 외부 링크"
                className="mt-8 flex flex-wrap gap-x-7 gap-y-4"
              >
                <a
                  aria-label="서비스 방문하기"
                  className="group inline-flex items-center gap-2 border-b border-black/30 pb-1 text-sm font-semibold transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
                  href={project.links.website}
                  rel="noreferrer"
                  target="_blank"
                >
                  서비스 보기
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  aria-label="GitHub에서 코드 보기"
                  className="group inline-flex items-center gap-2 border-b border-black/30 pb-1 text-sm font-semibold transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
                  href={project.links.github}
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub 코드
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </nav>
            </div>
            <dl className="grid content-start gap-8 lg:pt-9">
              <div>
                <dt className="text-xs font-medium text-black/40">역할</dt>
                <dd className="mt-2 text-[17px] font-semibold leading-7 tracking-[-0.02em] sm:text-lg">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-black/40">프로젝트 유형</dt>
                <dd className="mt-2 text-[17px] font-semibold leading-7 tracking-[-0.02em] sm:text-lg">
                  {project.type}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-black/40">사용 기술</dt>
                <dd className="mt-3">
                  <ul
                    aria-label={`${project.title} 사용 기술`}
                    className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0"
                  >
                    {project.technologies.map((technology) => (
                      <li
                        className="flex items-center gap-2 text-sm font-semibold leading-6"
                        key={technology}
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[#2563eb]"
                        />
                        {technology}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 pt-8 sm:px-8 sm:pt-10">
          <ProjectVisual
            alt={project.image.alt}
            large
            src={project.image.src}
          />
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
          <section
            aria-labelledby="problem-title"
            className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14"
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
              <p className="max-w-3xl text-[17px] leading-8 tracking-[-0.015em] text-black/60 sm:text-lg sm:leading-9">
                {project.problem}
              </p>
            </div>
          </section>

          <section
            aria-labelledby="approach-title"
            className="bg-[#f3f5f8] px-6 py-14 sm:px-14 sm:py-20"
          >
            <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14">
              <p className="font-mono text-[11px] tracking-[0.15em] text-black/40">
                02 / APPROACH
              </p>
              <div>
                <h2
                  className="mb-8 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl"
                  id="approach-title"
                >
                  단순하게, 그러나 단단하게
                </h2>
                <ol className="m-0 list-none border-t border-black/10 p-0">
                  {project.contributions.map((contribution, index) => (
                    <li
                      className="grid grid-cols-[36px_1fr] gap-4 border-b border-black/10 py-5 text-[17px] leading-8 tracking-[-0.015em] text-black/65"
                      key={contribution}
                    >
                      <span className="pt-0.5 font-mono text-[10px] text-[#2563eb]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {contribution}
                    </li>
                  ))}
                </ol>
                <div className="mt-12 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      className="rounded-full border border-black/10 bg-white px-4 py-2 font-mono text-[10px] text-black/55"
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
            className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14"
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
              <p className="mb-12 max-w-3xl text-[17px] leading-8 tracking-[-0.015em] text-black/60 sm:mb-14 sm:text-lg sm:leading-9">
                {project.retrospective}
              </p>
              <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-3">
                {project.results.map((result, index) => (
                  <li className="border-t border-black/15 pt-6" key={result}>
                    <p className="mb-3 text-4xl font-semibold tracking-[-0.05em] text-[#2563eb]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="text-sm leading-7 text-black/55">{result}</p>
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
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black/[0.06] transition-colors group-hover:bg-[#171816] group-hover:text-white">
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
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
