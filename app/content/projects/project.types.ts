export type ProjectSlug =
  | "sopum-map"
  | "deagamdiary"
  | "global-nomad";

export type Project = {
  slug: ProjectSlug;
  title: string;
  summary: string;
  description: string;
  focus: string;
  type: string;
  role: string;
  technologies: readonly string[];
  image: {
    src: string;
    alt: string;
  };
  links: {
    github: string;
    website: string;
  };
  problem: string;
  contributions: readonly string[];
  challenges: readonly {
    title: string;
    context: string;
    action: string;
    outcome: string;
  }[];
  results: readonly string[];
  retrospective: string;
};
