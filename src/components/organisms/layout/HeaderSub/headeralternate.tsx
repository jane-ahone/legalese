import { ChevronDown, Menu } from "@/icons";
import styles from "./header.module.css";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

interface HeaderProps {
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

const HeaderAlternate = ({ setIsSidebarOpen }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <nav className={styles.navPrimary} aria-label="Main menu">
        <button
          className={styles.menuButton}
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu width={20} height={20} />
          <span className={styles.menuLabel}>Menu</span>
        </button>
      </nav>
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
