"use client";
import Link from "next/link";
import clsx from "clsx";
import { useState, useEffect } from "react";
import styles from "./style.module.css";
import SearchModal from "@/components/ui/Modal/SearchModal";
import { BotMessageSquareIcon, Search, X } from "lucide-react";
import { Menu } from "@/components/ui/Icon";
import HeaderSidebar from "./sidebar";

interface NavItem {
  id: string;
  label: string;
  icon?: string;
  hasDropdown?: boolean;
  isLink?: boolean;
}
interface HeaderProps {
  options?: NavItem[];
  isHeaderFixed?: boolean;
}

const defaultHeaderOptions: NavItem[] = [
  { id: "/penal", label: "Penal Code", isLink: true },
  { id: "/labour", label: "Labour Code", isLink: true },
  { id: "/constitution", label: "Constitution ", isLink: true },
];

export default function Header({
  options = defaultHeaderOptions,
  isHeaderFixed = false,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);
  const [isHeaderSidebarOpen, setIsHeaderSidebarOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());

  const toggleDropdown = (id: string) => {
    const newOpenDropdowns = new Set(openDropdowns);
    if (newOpenDropdowns.has(id)) {
      newOpenDropdowns.delete(id);
    } else {
      newOpenDropdowns.add(id);
    }
    setOpenDropdowns(newOpenDropdowns);
  };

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
        [styles.scrolled]: scrolled || isHeaderSidebarOpen,
        "!relative !bg-[#0e0b0b]": !isHeaderFixed,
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
            {!isHeaderSidebarOpen ? (
              // Menu Butoon
              <div onClick={() => setIsHeaderSidebarOpen(true)}>
                <Menu width={20} className={styles.menuButton} />
              </div>
            ) : (
              // Exit button
              <div onClick={() => setIsHeaderSidebarOpen(false)}>
                <X width={20} className={styles.menuButton} />
              </div>
            )}
          </span>
        </span>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </div>

      {/* Sidebar */}

      <HeaderSidebar
        navItems={options}
        className={clsx("left-full", { "!left-0": isHeaderSidebarOpen })}
      />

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

          <ul className="flex items-center gap-10">
            {options.map((option, index) =>
              option.isLink ? (
                <li className={styles.linkItems} key={index}>
                  <Link href={option.id}>
                    <span className={styles.linkName}>{option.label}</span>
                  </Link>
                </li>
              ) : (
                <button
                  key={index}
                  onClick={() =>
                    option.hasDropdown && toggleDropdown(option.id)
                  }
                  className="flex items-center gap-2  cursor-pointer"
                  aria-expanded={openDropdowns.has(option.id)}
                  aria-controls={`${option.id}-submenu`}
                >
                  <span className={styles.linkName}>{option.label}</span>
                  {option.hasDropdown && (
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdowns.has(option.id) ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </button>
              )
            )}
          </ul>
        </nav>

        <div className={clsx(styles.navButtons)}>
          <button className={styles.searchCntr} onClick={toggleSearchBar}>
            <Search width={14} color="white" />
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
