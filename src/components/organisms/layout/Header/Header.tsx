"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./header.module.css";
import { ChevronDown } from "@/icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuOpen &&
        !(event.target as Element).closest(`.${styles.header}`)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <header className={clsx(styles.header, { [styles.scrolled]: scrolled })}>
      <h1 className={styles.logo}>
        <Link href="/" onClick={closeMobileMenu}>
          Legalese
        </Link>
      </h1>

      <button
        className={clsx(styles.mobileMenuBtn, {
          [styles.open]: mobileMenuOpen,
        })}
        onClick={toggleMobileMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        className={clsx(styles.nav, { [styles.mobileNavOpen]: mobileMenuOpen })}
        aria-label="Main Navigation"
      >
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
                <Link
                  href="/penal"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
                  <div className={styles.dropdownIcon}>⚖️</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>Penal Code</div>
                    <div className={styles.dropdownItemDesc}>
                      Criminal law and offenses
                    </div>
                  </div>
                </Link>
                <Link
                  href="/civil"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
                  <div className={styles.dropdownIcon}>📋</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>Civil Code</div>
                    <div className={styles.dropdownItemDesc}>
                      Private law and obligations
                    </div>
                  </div>
                </Link>
                <Link
                  href="/commercial"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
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
                <Link
                  href="/constitution"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
                  <div className={styles.dropdownIcon}>🏛️</div>
                  <div>
                    <div className={styles.dropdownItemTitle}>Constitution</div>
                    <div className={styles.dropdownItemDesc}>
                      Fundamental law of the state
                    </div>
                  </div>
                </Link>
                <Link
                  href="/administrative"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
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
                <Link
                  href="/search"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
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
                <Link
                  href="/glossary"
                  className={styles.dropdownItem}
                  onClick={closeMobileMenu}
                >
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
            <Link href="/about" onClick={closeMobileMenu}>
              About
            </Link>
          </li>
        </ul>

        <section
          className={clsx(
            styles.languageSelectorCntr,
            styles.mobileLanguageSelector
          )}
        >
          <button
            className={styles.languageSelector}
            aria-label="Select language"
          >
            <span>en</span>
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

      <section
        className={clsx(
          styles.languageSelectorCntr,
          styles.desktopLanguageSelector
        )}
      >
        
        <button
          className={styles.languageSelector}
          aria-label="Select language"
        >
          <span>en</span>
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

      {mobileMenuOpen && (
        <div className={styles.mobileOverlay} onClick={closeMobileMenu}></div>
      )}
    </header>
  );
}
