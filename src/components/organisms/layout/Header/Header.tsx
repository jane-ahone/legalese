"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./header.module.css";
import { ChevronDown } from "@/icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check the position of the header on the page, if it has passed a certain level, set scrolled to true

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside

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

  // Prevent body scroll when mobile menu is open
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

  return (
    <header className={clsx(styles.header, { [styles.scrolled]: scrolled })}>
      {/* Logo / Branding */}
      <h1 className={styles.logo}>
        <Link href="/" onClick={closeMobileMenu}>
          Legalese
        </Link>
      </h1>

      {/* Mobile Menu Button */}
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

      {/* Navigation */}
      <nav
        className={clsx(styles.nav, { [styles.mobileNavOpen]: mobileMenuOpen })}
        aria-label="Main Navigation"
      >
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link href="/" onClick={closeMobileMenu}>
              Home
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/search-laws" onClick={closeMobileMenu}>
              Search Laws <ChevronDown />
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/about" onClick={closeMobileMenu}>
              About
            </Link>
          </li>
        </ul>

        {/* Language Selector in Mobile Menu */}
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

      {/* Desktop Language Selector */}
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

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileOverlay} onClick={closeMobileMenu}></div>
      )}
    </header>
  );
}
