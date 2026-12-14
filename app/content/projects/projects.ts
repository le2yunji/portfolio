import { deagamdiary } from "./deagamdiary";
import { globalNomad } from "./global-nomad";
import type { Project, ProjectSlug } from "./project.types";
import { sopumMap } from "./sopum-map";

export const projects = [sopumMap, deagamdiary, globalNomad] as const satisfies
  readonly Project[];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return projects.some((project) => project.slug === slug);
}
