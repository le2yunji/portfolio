export type ProjectSlug =
  | "sopum-map"
  | "deagamdiary"
  | "global-nomad";

export type Project = {
  slug: ProjectSlug;
  title: string;
  summary: string;
  focus: string;
  role: string;
  technologies: readonly string[];
  links: {
    github: string;
    website?: string;
  };
};
