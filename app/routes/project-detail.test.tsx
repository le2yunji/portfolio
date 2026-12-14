import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { sopumMap } from "../content/projects/sopum-map";
import { ProjectDetailContent } from "./project-detail";

describe("ProjectDetailContent", () => {
  it("shows the complete project story and external links", () => {
    render(
      <MemoryRouter>
        <ProjectDetailContent project={sopumMap} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "소품지도" }),
    ).toBeInTheDocument();
    expect(screen.getByText("프론트엔드 · 백엔드 · 배포")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "문제" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "기여" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "해결 과정" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "결과와 검증" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "회고" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub에서 코드 보기" })).toHaveAttribute(
      "href",
      "https://github.com/le2yunji/sopum-map",
    );
    expect(screen.getByRole("link", { name: "서비스 방문하기" })).toHaveAttribute(
      "href",
      "https://sopum-map-frontend.vercel.app",
    );
  });
});
