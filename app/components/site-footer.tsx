import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>제품의 전체 흐름을 이해하고 구현하는 개발자</p>
      <a href="https://github.com/le2yunji" rel="noreferrer" target="_blank">
        GitHub
      </a>
      <small>© Yunji Lee</small>
    </footer>
  );
}
