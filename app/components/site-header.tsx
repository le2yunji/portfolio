import { Link } from "react-router";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#fbfbfa]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link
          aria-label="이윤지 포트폴리오 홈"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em]"
          to="/"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#171816] text-[10px] font-bold text-white transition-transform group-hover:rotate-6">
            YJ
          </span>
          YUNJI LEE
        </Link>
        <nav
          aria-label="주요 메뉴"
          className="hidden items-center gap-8 text-[13px] font-medium text-black/55 sm:flex"
        >
          <a className="transition-colors hover:text-black" href="/#work">
            프로젝트
          </a>
          <a className="transition-colors hover:text-black" href="/#education">
            교육
          </a>
          <a className="transition-colors hover:text-black" href="/#about">
            소개
          </a>
        </nav>
      </div>
    </header>
  );
}
