import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { sopumMap } from "../content/projects/sopum-map";
import { ProjectDetailContent } from "./project-detail";

describe("ProjectDetailContent", () => {
  it("shows the project role, technologies, and source link", () => {
    render(
      <MemoryRouter>
        <ProjectDetailContent project={sopumMap} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "소품지도" }),
    ).toBeInTheDocument();
    expect(screen.getByText("프론트엔드 · 백엔드 · 배포")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub에서 코드 보기" })).toHaveAttribute(
      "href",
      "https://github.com/le2yunji/sopum-map",
    );
  });
});
