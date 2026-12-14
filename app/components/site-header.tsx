import { Link } from "react-router";

import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} to="/" aria-label="이윤지 포트폴리오 홈">
        <span aria-hidden="true">YJ</span>
        <strong>YUNJI LEE</strong>
      </Link>
      <nav aria-label="주요 메뉴">
        <a href="/#projects">프로젝트</a>
        <a href="/#experience">경험</a>
        <a href="/#about">소개</a>
      </nav>
    </header>
  );
}
