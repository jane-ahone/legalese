import { Menu, ChevronDown } from "@/icons";
import styles from "./header.module.css";
import { Dispatch, SetStateAction, useState } from "react";
import Link from "next/link";
import clsx from "clsx";

interface HeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const Header = ({ setIsOpen }: HeaderProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };
  return (
    <header className={styles.header}>
      <nav className={styles.navPrimary} aria-label="Main menu">
        <button onClick={() => setIsOpen(true)} className={styles.menuButton}>
          <Menu width={20} height={20} />
          <span className={styles.menuLabel}>Menu</span>
        </button>
      </nav>

      <h1 className={styles.title}>
        <Link href="/">Legalese</Link>
      </h1>

      <nav className={styles.navSecondary} aria-label="Secondary menu">
        <ul className={styles.navList}>
          <li
            className={clsx(styles.navItem, styles.dropdownContainer)}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className={styles.dropdownTrigger} onClick={toggleDropdown}>
              Explore{" "}
              <ChevronDown
                className={clsx(styles.chevron, {
                  [styles.rotated]: dropdownOpen,
                })}
              />
            </button>

            <div
              className={clsx(styles.dropdown, {
                [styles.dropdownOpen]: dropdownOpen,
              })}
            >
              <div className={styles.dropdownSection}>
                <h3 className={styles.dropdownTitle}>LEGAL CODES</h3>
                <Link href="/penal" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>⚖️</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>Penal Code</div>
                    <div className={styles.dropdownItemDesc}>
                      Criminal law and offenses
                    </div>
                  </div>
                </Link>
                <Link href="/civil" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>📋</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>Civil Code</div>
                    <div className={styles.dropdownItemDesc}>
                      Private law and obligations
                    </div>
                  </div>
                </Link>
                <Link href="/commercial" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>💼</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>
                      Commercial Code
                    </div>
                    <div className={styles.dropdownItemDesc}>
                      Business and trade regulations
                    </div>
                  </div>
                </Link>
              </div>

              <div className={styles.dropdownSection}>
                <h3 className={styles.dropdownTitle}>CONSTITUTIONAL</h3>
                <Link href="/constitution" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>🏛️</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>Constitution</div>
                    <div className={styles.dropdownItemDesc}>
                      Fundamental law of the state
                    </div>
                  </div>
                </Link>
                <Link href="/administrative" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>🏢</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>
                      Administrative Law
                    </div>
                    <div className={styles.dropdownItemDesc}>
                      Government operations
                    </div>
                  </div>
                </Link>
              </div>

              <div className={styles.dropdownSection}>
                <h3 className={styles.dropdownTitle}>RESOURCES</h3>
                <Link href="/search" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>🔍</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>
                      Advanced Search
                    </div>
                    <div className={styles.dropdownItemDesc}>
                      Find specific articles and sections
                    </div>
                  </div>
                </Link>
                <Link href="/glossary" className={styles.dropdownItem}>
                  <div className={styles.dropdownIcon}>📚</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>
                      Legal Glossary
                    </div>
                    <div className={styles.dropdownItemDesc}>
                      Definitions and terminology
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </li>
          <li className={styles.navItem}>
            <a href="#about">About</a>
          </li>
        </ul>

        <section className={styles.languageSelectorCntr}>
          <button
            className={styles.languageSelector}
            aria-label="Select language"
            aria-expanded="false"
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
