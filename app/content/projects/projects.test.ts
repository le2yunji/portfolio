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

  it("finds a project by slug", () => {
    expect(getProjectBySlug("sopum-map")?.title).toBe("소품지도");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProjectBySlug("unknown-project")).toBeUndefined();
  });
});
