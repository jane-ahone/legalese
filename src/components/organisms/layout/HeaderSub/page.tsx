import { Menu, ChevronDown } from "@/icons";
import styles from "./header.module.css";
import { Dispatch, SetStateAction } from "react";
import Link from "next/link";

interface HeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const Header = ({ setIsOpen }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <nav className={styles.navPrimary} aria-label="Main menu">
        <button onClick={() => setIsOpen(true)} className={styles.menuButton}>
          <Menu />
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

export default Header;
