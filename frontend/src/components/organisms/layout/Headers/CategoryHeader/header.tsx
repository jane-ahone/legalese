import { Menu } from "@/icons";
import styles from "./header.module.css";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Search } from "lucide-react";
import SearchModal from "@/components/modals/searchModal";

interface HeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  IsMenuPresentOnDesktop?: boolean;
  className?: string;
}

const Header = ({
  setIsOpen,
  IsMenuPresentOnDesktop = false,
  className = " ",
}: HeaderProps) => {
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);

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

  const toggleSearchBar = () => {
    setIsSearchBarOpen(true);
  };

  return (
    <header className={clsx(styles.header, className)}>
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
      </nav>

      <h1 className={styles.title}>
        <Link href="/">Legalese</Link>
      </h1>

      <nav
        className={clsx("!hidden lg:!block", styles.navSecondary)}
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
        className={clsx("lg:!hidden", styles.navSecondary)}
        aria-label="Secondary menu"
      >
        <ul className={styles.searchCntr}>
          <Search width={16} onClick={toggleSearchBar} />
        </ul>

        {isSearchBarOpen && (
          <SearchModal setIsSearchBarOpen={setIsSearchBarOpen} />
        )}
      </nav>
    </header>
  );
};

export default Header;
