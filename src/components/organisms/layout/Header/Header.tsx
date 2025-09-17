"use client";

import { ChevronDown } from "@/icons";
import styles from "./header.module.css";
import { useState, useEffect } from "react";
import clsx from "clsx";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className={clsx(styles.header, { [styles.scrolled]: scrolled })}>
      <h1 className={styles.logo}>Legalese</h1>
      <nav className={styles.nav}>
        <p className={styles.navItem}>Home</p>
        <p className={styles.navItem}>
          Search Laws <ChevronDown />
        </p>
        <p className={styles.navItem}>About</p>
      </nav>
      <div className={styles.languageSelector}>
        <p>en</p> <ChevronDown width={16} height={16} />
      </div>
    </header>
  );
};

export default Header;
