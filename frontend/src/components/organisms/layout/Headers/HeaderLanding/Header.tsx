"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./header.module.css";
import SearchModal from "@/components/modals/searchModal";
import { BotMessageSquareIcon, MenuIcon, Search } from "lucide-react";
import { Menu } from "@/icons";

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
      {/* Mobile */}

      <div className="flex justify-between w-full items-center lg:hidden">
        <span className="flex items-center">
          <Menu width={20} className={styles.menuButton} />
          <span className={clsx("ml-4 hidden sm:inline", styles.menuText)}>
            Menu
          </span>
        </span>

        <h1 className={styles.logo}>
          <Link href="/">Legalese</Link>
        </h1>
        <span className="flex items-center gap-4">
          <ul className={styles.searchCntr}>
            <Search width={14} onClick={toggleSearchBar} color="white" />
          </ul>

          <ul className={clsx("!hidden sm:!inline-block", styles.askAICntr)}>
            <span>Ask AI</span>
            <BotMessageSquareIcon width={14} />
          </ul>
        </span>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </div>

      {/* Desktop */}
      <div className="hidden lg:flex mx-8 justify-between w-full items-center">
        <div className="flex items-center">
          <h1 className={styles.logo}>
            <Link href="/">L</Link>
          </h1>

          <nav className="flex gap-24">
            <p>Penal Code</p>
            <p>Search</p>
            <p>Ask AI</p>
          </nav>
        </div>

        <div>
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
                Search or jump to...
              </p>
            </ul>

            {isSearchBarOpen && (
              <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
            )}
          </nav>
        </div>
      </div>

      {/* Desktop */}
    </header>
  );
}
