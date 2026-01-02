"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./style.module.css";
import SearchModal from "@/components/ui/Modal/SearchModal";
import { BotMessageSquareIcon, Search, X } from "lucide-react";
import { Menu } from "@/components/ui/Icon";
import HeaderMenu from "./sidebar";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);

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
    <header
      className={clsx(styles.header, {
        [styles.scrolled]: scrolled || isHeaderMenuOpen,
      })}
    >
      {/* Mobile */}

      <div className="flex justify-between w-full relative items-center md:hidden">
        <h1 className={styles.logo}>
          <Link href="/">Legalese</Link>
        </h1>
        <span className="flex items-center gap-3 sm:gap-4">
          <ul className={styles.searchCntr}>
            <Search width={14} onClick={toggleSearchBar} color="white" />
          </ul>

          <ul className={clsx(styles.askAICntr)}>
            <BotMessageSquareIcon width={14} />
          </ul>

          <span className="flex items-center">
            {!isHeaderMenuOpen ? (
              // Menu Butoon
              <div onClick={() => setIsHeaderMenuOpen(true)}>
                <Menu width={20} className={styles.menuButton} />
              </div>
            ) : (
              // Exit button
              <div onClick={() => setIsHeaderMenuOpen(false)}>
                <X width={20} className={styles.menuButton} />
              </div>
            )}
          </span>
        </span>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </div>
      {isHeaderMenuOpen && <HeaderMenu />}

      {/* Tablet */}

      <div className="hidden md:flex justify-between w-full items-center lg:hidden">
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

          <ul className={clsx("!hidden sm:!flex", styles.askAICntr)}>
            <span>Ask AI</span>
            <BotMessageSquareIcon width={14} />
          </ul>
        </span>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </div>

      {/* Desktop */}
      <div className="hidden lg:flex justify-between w-full items-center">
        <nav className="flex items-center gap-16">
          <h1 className={styles.logo}>
            <Link href="/">Legalese</Link>
          </h1>

          <ul className="flex items-center gap-10 text-sm">
            <li className={styles.linkItems}>
              <span className={styles.linkName}>Penal Code</span>
            </li>

            <li>
              <span className={styles.linkName}>Constitution</span>
            </li>

            <li>
              <span className={styles.linkName}>Labour Code</span>
            </li>
          </ul>
        </nav>

        <div className={clsx(styles.navButtons)}>
          <button className={styles.searchCntr}>
            <Search width={14} onClick={toggleSearchBar} color="white" />
            <p>Search or jump to...</p>
          </button>

          <button className={clsx("!hidden sm:!flex", styles.askAICntr)}>
            <span>Ask AI</span>
            <BotMessageSquareIcon width={14} />
          </button>

          {isSearchBarOpen && (
            <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
          )}
        </div>
      </div>
    </header>
  );
}
