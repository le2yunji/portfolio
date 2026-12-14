import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Vercel static routing", () => {
  it("serves prerendered project HTML before the SPA fallback", () => {
    const config = JSON.parse(
      readFileSync("vercel.json", "utf8"),
    );

    expect(config.rewrites).toEqual([
      {
        source: "/projects/sopum-map",
        destination: "/projects/sopum-map/index.html",
      },
      {
        source: "/projects/deagamdiary",
        destination: "/projects/deagamdiary/index.html",
      },
      {
        source: "/projects/global-nomad",
        destination: "/projects/global-nomad/index.html",
      },
      { source: "/(.*)", destination: "/__spa-fallback.html" },
    ]);
  });
});
