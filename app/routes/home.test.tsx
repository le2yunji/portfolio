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
        name: /어떻게 만들지 고민할 때,\s*왜 만드는지도 함께 생각합니다\./,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /안녕하세요\. 이윤지입니다\. 기획부터 디자인, 개발까지 다양한 경험을 바탕으로\s*서비스의 목적과 비즈니스의 맥락을 이해하며 개발하고자 합니다\./,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "소품지도 프로젝트 보기" }),
    ).toHaveAttribute("href", "/projects/sopum-map");
    expect(
      screen.getByRole("link", { name: "나는야 말하는 감자 프로젝트 보기" }),
    ).toHaveAttribute("href", "/projects/deagamdiary");
    expect(
      screen.getByRole("link", { name: "GlobalNomad 프로젝트 보기" }),
    ).toHaveAttribute("href", "/projects/global-nomad");

    expect(
      screen.getByRole("link", { name: "소품지도 서비스 방문하기" }),
    ).toHaveAttribute("href", "https://www.sopummap.com");
    expect(
      screen.getByRole("link", { name: "나는야 말하는 감자 서비스 방문하기" }),
    ).toHaveAttribute("href", "https://iamtalkingpotato.vercel.app");
    expect(
      screen.getByRole("link", { name: "GlobalNomad 서비스 방문하기" }),
    ).toHaveAttribute("href", "https://global-nomad-two.vercel.app");

    expect(
      screen.getByRole("heading", { level: 2, name: "교육" }),
    ).toBeInTheDocument();
    expect(screen.getByText("숭실대학교")).toBeInTheDocument();
    expect(screen.getByText("코드잇 스프린트")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Contact" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "교육" })).toHaveAttribute(
      "href",
      "/#education",
    );
    expect(screen.getByRole("link", { name: "프로젝트" })).toHaveAttribute(
      "href",
      "/#work",
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/le2yunji",
    );
    expect(screen.getByRole("link", { name: "이메일" })).toHaveAttribute(
      "href",
      "mailto:le2yunji@gmail.com",
    );
    expect(screen.getByRole("link", { name: "블로그" })).toHaveAttribute(
      "href",
      "https://velog.io/@leeyunji00/posts",
    );

    expect(
      screen.queryByRole("heading", { level: 2, name: "기술을 고르는 기준" }),
    ).not.toBeInTheDocument();
  });
});
