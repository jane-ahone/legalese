import { ChevronDown } from "@/icons";
import styles from "./header.module.css";
import Link from "next/link";

const HeaderAlternate = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        <Link href="/">Legalese</Link>
      </h1>

      <nav className={styles.navSecondary} aria-label="Secondary menu">
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <a href="#about">About</a>
          </li>
          <li className={styles.navItem}>
            <a href="#search-laws">Search Laws</a>
          </li>
        </ul>

        <button className={styles.languageButton}>
          en <ChevronDown width={16} height={16} />
        </button>
      </nav>
    </header>
  );
};

export default HeaderAlternate;
