import { Menu, ChevronDown } from "@/icons";
import styles from "./header.module.css";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Search } from "lucide-react";
import SearchPage from "@/app/search/[query]/page";

interface HeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  IsMenuPresentOnDesktop?: boolean;
}

const Header = ({ setIsOpen, IsMenuPresentOnDesktop = false }: HeaderProps) => {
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

  return (
    <header className={styles.header}>
      <nav className="flex items-center">
        <div
          className={clsx(
            styles.navPrimary,
            "md:hidden",
            IsMenuPresentOnDesktop && "md:!block"
          )}
          aria-label="Main menu"
        >
          <button onClick={() => setIsOpen(true)} className={styles.menuButton}>
            <Menu width={20} height={20} />
            <span className={styles.menuLabel}>Menu</span>
          </button>
        </div>
        <ul>
          <li className={styles.navItem}>
            <a href="/about-us">About Us</a>
          </li>
        </ul>
      </nav>

      <h1 className={styles.title}>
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
    </header>
  );
};

export default Header;
