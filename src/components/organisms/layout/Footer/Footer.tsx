import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <nav className={styles.navSection} aria-label="Legal documents">
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="/penal-code">
              Penal Code
            </a>
          </li>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="/constitution">
              Constitution
            </a>
          </li>
          <li className={styles.navItem}>
            <a className={styles.navLink} href="/labour-code">
              Labour Code
            </a>
          </li>
        </ul>
      </nav>

      <p className={styles.footerBrand}>Legalese</p>

      <nav className={styles.navSection} aria-label="Footer">
        <ul className={styles.navList}>
          <div>
            <li className={styles.navItem}>
              <span className={styles.navText}>© 2025 Legalese</span>
            </li>
            <li className={styles.navItem}>
              <a
                className={styles.navLink}
                href="https://www.github.com/jane-ahone"
              >
                Site credit
              </a>
            </li>
          </div>
          <div>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="/about">
                About
              </a>
            </li>
            <li className={styles.navItem}>
              <a
                className={styles.navLink}
                href="mailto:jane.eloundou@gmail.com"
              >
                Email us
              </a>
            </li>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="/privacy">
                Privacy Policy
              </a>
            </li>
          </div>
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;
