import { Menu, ChevronDown } from "@/icons";
import styles from "./header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navPrimary} aria-label="Main menu">
        <button className={styles.menuButton}>
          <Menu />
          <span className={styles.menuLabel}>Menu</span>
        </button>
      </nav>

      <h1 className={styles.title}>Legalese</h1>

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
