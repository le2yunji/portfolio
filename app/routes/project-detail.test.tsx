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
    expect(screen.getAllByRole("heading", { level: 3, name: "문제" })).toHaveLength(
      sopumMap.challenges.length,
    );
    expect(screen.getAllByRole("heading", { level: 3, name: "해결" })).toHaveLength(
      sopumMap.challenges.length,
    );
    expect(
      screen.queryByRole("heading", { level: 2, name: "풀어야 했던 문제" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "단순하게, 그러나 단단하게" }),
    ).not.toBeInTheDocument();
    for (const challenge of sopumMap.challenges) {
      expect(
        screen.getByRole("heading", { level: 2, name: challenge.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(challenge.context)).toBeInTheDocument();
      expect(screen.getByText(challenge.action)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("heading", { level: 2, name: "결과와 회고" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub에서 코드 보기" })).toHaveAttribute(
      "href",
      "https://github.com/le2yunji/sopum-map",
    );
    expect(screen.getByRole("link", { name: "서비스 방문하기" })).toHaveAttribute(
      "href",
      "https://www.sopummap.com",
    );
    expect(
      screen.getByRole("link", { name: /나는야 말하는 감자/ }),
    ).toHaveAttribute("href", "/projects/deagamdiary");
  });
});
