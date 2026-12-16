import { describe, expect, it } from "vitest";

import { getProjectBySlug, projects } from "./projects";

describe("projects", () => {
  it("keeps the approved project order", () => {
    expect(projects.map((project) => project.slug)).toEqual([
      "sopum-map",
      "deagamdiary",
      "global-nomad",
    ]);
  });

  it("uses a unique slug for every project", () => {
    const slugs = projects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps complete evidence for every project story", () => {
    for (const project of projects) {
      expect(project.links.website).toMatch(/^https:\/\//);
      expect(project.image.src).toMatch(/^\/images\/projects\//);
      expect(project.contributions.length).toBeGreaterThanOrEqual(3);
      expect(project.challenges.length).toBeGreaterThanOrEqual(2);
      expect(project.results.length).toBeGreaterThanOrEqual(2);
      expect(project.retrospective.length).toBeGreaterThan(20);
    }
  });

  it("finds a project by slug", () => {
    const project = getProjectBySlug("sopum-map");

    expect(project?.title).toBe("소품지도");
    expect(project?.technologies).toContain("Node.js");
  });

  it("identifies the graduation team project correctly", () => {
    const project = getProjectBySlug("deagamdiary");

    expect(project?.title).toBe("나는야 말하는 감자");
    expect(project?.type).toBe("졸업 팀 프로젝트");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProjectBySlug("unknown-project")).toBeUndefined();
  });
});
