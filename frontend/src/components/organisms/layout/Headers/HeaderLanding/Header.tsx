"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./header.module.css";
import { ChevronDown } from "@/icons";
import SearchPage from "@/app/search/[query]/page";
import {
  Scale,
  FileText,
  TrendingUp,
  Landmark,
  ClipboardList,
  Search,
  BookOpen,
} from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);

  useEffect(() => {
    const body = document.querySelector("body");
    if (body) {
      if (isSearchBarOpen) {
        body.style.overflowY = "hidden";
      } else {
        body.style.overflowY = "none";
      }
    }
  }, [isSearchBarOpen]);

  const toggleSearchBar = () => {
    setIsSearchBarOpen(true);
  };

  // Monitor page position - could be performance issue

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // useEffect(() => {
  //   if (mobileMenuOpen) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "unset";
  //   }

  //   return () => {
  //     document.body.style.overflow = "unset";
  //   };
  // }, [mobileMenuOpen]);

  // Functions

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <header className={clsx(styles.header, { [styles.scrolled]: scrolled })}>
      <h1 className={styles.logo}>
        <Link href="/">Legalese</Link>
      </h1>

      <nav className={styles.navSecondary} aria-label="Secondary menu">
        <ul className={styles.searchCntr}>
          <Search
            style={{ marginRight: "0.5rem", marginBottom: "0.25rem" }}
            width={24}
          />
          <p
            className="text-xs cursor-pointer font-semibold hover:text-neutral-200"
            onClick={toggleSearchBar}
          >
            SEARCH
          </p>
        </ul>

        {isSearchBarOpen && <SearchPage />}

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

      {/* Mobile menu button */}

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
          <li className={clsx(styles.navItem, styles.dropdownContainer)}>
            <button
              className={clsx(styles.dropdownTrigger, {
                [styles.dropdownTriggerActiveState]: dropdownOpen,
              })}
              onClick={toggleDropdown}
            >
              Explore{" "}
              <ChevronDown
                width={20}
                height={20}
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
                <div>
                  <Link href="/penal" className={styles.dropdownItem}>
                    <div className={styles.dropdownIcon}>
                      <Scale color="#00000087" width={20} height={20} />
                    </div>
                    <div>
                      <div className={styles.dropdownItemTitle}>Penal Code</div>
                      <div className={styles.dropdownItemDesc}>
                        Criminal law and offenses
                      </div>
                    </div>
                  </Link>
                  <Link href="/civil" className={styles.dropdownItem}>
                    <div className={styles.dropdownIcon}>
                      <FileText color="#00000087" width={20} height={20} />
                    </div>
                    <div>
                      <div className={styles.dropdownItemTitle}>Civil Code</div>
                      <div className={styles.dropdownItemDesc}>
                        Private law and obligations
                      </div>
                    </div>
                  </Link>
                  <Link href="/commercial" className={styles.dropdownItem}>
                    <div className={styles.dropdownIcon}>
                      <TrendingUp color="#00000087" width={20} height={20} />
                    </div>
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
              </div>

              <div className={styles.dropdownSection}>
                <h3 className={styles.dropdownTitle}>CONSTITUTIONAL</h3>
                <div>
                  <Link href="/constitution" className={styles.dropdownItem}>
                    <div className={styles.dropdownIcon}>
                      <Landmark color="#00000087" width={20} height={20} />
                    </div>
                    <div>
                      <div className={styles.dropdownItemTitle}>
                        Constitution
                      </div>
                      <div className={styles.dropdownItemDesc}>
                        Fundamental law of the state
                      </div>
                    </div>
                  </Link>
                  <Link href="/administrative" className={styles.dropdownItem}>
                    <div className={styles.dropdownIcon}>
                      <ClipboardList color="#00000087" width={20} height={20} />
                    </div>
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
              </div>

              <div className={styles.dropdownSection}>
                <h3 className={styles.dropdownTitle}>RESOURCES</h3>
                <div>
                  <Link href="/search" className={styles.dropdownItem}>
                    <div className={styles.dropdownIcon}>
                      <Search color="#00000087" width={20} height={20} />
                    </div>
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
                    <div className={styles.dropdownIcon}>
                      <BookOpen color="#00000087" width={20} height={20} />
                    </div>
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
            </div>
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
            <span>Language</span>
            <ChevronDown
              className={styles.languageSelectorIcon}
              width={16}
              height={16}
            />
          </button>
          {
            <div className={styles.languageOptions}>
              <button lang="en">English</button>
              <button lang="fr">French</button>
            </div>
          }
        </section>
      </nav>

      {/* Mobile overlay */}

      {mobileMenuOpen && <div className={styles.mobileOverlay}></div>}

      {/* Desktop language options */}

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
    </header>
  );
}
