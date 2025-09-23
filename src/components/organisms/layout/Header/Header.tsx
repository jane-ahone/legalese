"use client";

import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./header.module.css";
import { ChevronDown } from "@/icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={clsx(styles.header, { [styles.scrolled]: scrolled })}>
      {/* Logo / Branding */}
      <h1 className={styles.logo}>
        <Link href="/">Legalese</Link>
      </h1>

      {/* Navigation */}
      <nav className={styles.nav} aria-label="Main Navigation">
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link href="/">Home</Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/search-laws">
              Search Laws <ChevronDown />
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/about">About</Link>
          </li>
        </ul>
      </nav>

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
    </header>
  );
}
