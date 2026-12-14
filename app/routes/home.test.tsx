import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import Home from "./home";

describe("Home", () => {
  it("introduces the portfolio and links to every project", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /사용자 문제를 제품으로 완성하는\s*프론트엔드 개발자/,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "소품지도 프로젝트 보기" }),
    ).toHaveAttribute("href", "/projects/sopum-map/");
    expect(
      screen.getByRole("link", { name: "대감다이어리 프로젝트 보기" }),
    ).toHaveAttribute("href", "/projects/deagamdiary/");
    expect(
      screen.getByRole("link", { name: "GlobalNomad 프로젝트 보기" }),
    ).toHaveAttribute("href", "/projects/global-nomad/");

    expect(
      screen.getByRole("heading", { level: 2, name: "교육" }),
    ).toBeInTheDocument();
    expect(screen.getByText("숭실대학교")).toBeInTheDocument();
    expect(screen.getByText("코드잇 스프린트")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "연락" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "교육" })).toHaveAttribute(
      "href",
      "/#education",
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/le2yunji",
    );

    expect(
      screen.queryByRole("heading", { level: 2, name: "기술을 고르는 기준" }),
    ).not.toBeInTheDocument();
  });
});
