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
          <Menu width={20} height={20}  />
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

        <section className={styles.languageSelectorCntr}>
          {/* Language Selector */}
          <button
            className={styles.languageSelector}
            aria-label="Select language"
          >
            <span>en</span>{" "}
            <ChevronDown
              className={styles.languageSelectorIcon}
              width={16}
              height={16}
            />
          </button>
          <div className={styles.languageOptions}>
            <button lang="en">en</button>
            <button lang="fr">fr</button>
          </div>
        </section>
      </nav>
    </header>
  );
};

export default Header;
