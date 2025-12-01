"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./header.module.css";
import SearchModal from "@/components/modals/searchModal";
import { Search } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);

  console.log(isSearchBarOpen);

  // useEffect(() => {
  //   const body = document.querySelector("body");
  //   if (body) {
  //     if (isSearchBarOpen) {
  //       body.style.overflowY = "hidden";
  //     } else {
  //       body.style.overflowY = "none";
  //     }
  //   }
  // }, [isSearchBarOpen]);

  // Monitor page position - could be performance issue

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle Functions

  const toggleSearchBar = () => {
    setIsSearchBarOpen(true);
  };

  return (
    <header className={clsx(styles.header, { [styles.scrolled]: scrolled })}>
      <h1 className={styles.logo}>
        <Link href="/">Legalese</Link>
      </h1>

      <nav
        className={clsx("hidden lg:block", styles.navSecondary)}
        aria-label="Secondary menu"
      >
        <ul className={styles.searchCntr}>
          <Search width={16} onClick={toggleSearchBar} />
          <p
            className="text-xs cursor-pointer font-semibold hover:text-neutral-200"
            onClick={toggleSearchBar}
          >
            Section 151
          </p>
        </ul>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </nav>
      {/* Mobile menu */}

      <nav
        className={clsx("lg:hidden", styles.navSecondary)}
        aria-label="Secondary menu"
      >
        <ul className={styles.searchCntr}>
          <Search width={16} />
        </ul>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </nav>
    </header>
  );
}
