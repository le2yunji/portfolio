import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="about">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>GET IN TOUCH</p>
        <h2>연락</h2>
        <a
          aria-label="GitHub"
          href="https://github.com/le2yunji"
          rel="noreferrer"
          target="_blank"
        >
          <span>GITHUB</span>
          github.com/le2yunji ↗
        </a>
        <small>© 2026 YUNJI LEE. ALL RIGHTS RESERVED.</small>
      </div>
    </footer>
  );
}
