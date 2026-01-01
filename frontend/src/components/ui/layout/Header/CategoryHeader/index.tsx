import { ChevronDown, Menu } from "@/components/ui/Icon";
import styles from "./style.module.css";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { BotMessageSquareIcon, Search } from "lucide-react";
import SearchModal from "@/components/ui/Modal/SearchModal";

const Header = () => {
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
    <>
      <header className={clsx(styles.header)}>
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
            <ul className="flex items-center gap-10 text-sm">
              <h1 className={styles.logo}>
                <Link href="/">Legalese</Link>
              </h1>
              <li className={styles.linkItems}>
                <span className={styles.linkName}>Book 1</span>
                <ChevronDown width={18} />
              </li>

              <li>
                <span className={styles.linkName}>Book 2</span>
                <ChevronDown width={18} />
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
    </>
  );
};

export default Header;
