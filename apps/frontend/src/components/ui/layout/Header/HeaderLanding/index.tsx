"use client";
import Link from "next/link";
import clsx from "clsx";
import { useEffect, useRef, Dispatch, SetStateAction, RefObject } from "react";
import styles from "./style.module.css";
import SearchModal from "@/components/ui/Modal/search.modal";
import { Search } from "lucide-react";
import { Menu } from "@/components/ui/Icon";
import HeaderSidebar from "./sidebar";
import { NavItem } from "@/types/types";
import { useHeaderState } from "@/hooks/useHeaderState.hook";

/*

options - Subcategories to go in the navbar
noOptions - triggers the layout without any rendred options
isHeaderFixed - makes the header fixed when true
addCustomSidebar - Are we using the default header sidebar or a different one
isCustomSidebarOpen - Controls the custom sidebar
*/

interface HeaderProps {
  options?: NavItem[] | undefined;
  noOptions?: boolean;
  isHeaderSticky?: boolean;
  isHeaderFixed?: boolean;
  addCustomSidebar?: boolean;
  hideHeaderActions?: boolean;
  hideSearchbar?: boolean;
  isCustomSidebarOpen?: boolean;
  searchBarTriggerState?: boolean;
  setIsCustomSidebarOpen?: Dispatch<SetStateAction<boolean>>;
}

export default function Header({
  options,
  isHeaderFixed = false,
  isHeaderSticky,
  addCustomSidebar,
  isCustomSidebarOpen,
  searchBarTriggerState = false,
  hideSearchbar = false,
  setIsCustomSidebarOpen,
}: HeaderProps) {
  const {
    isSidebarCustom,
    openDropdowns,
    toggleDropdown,
    scrolled,
    isSearchBarOpen,
    setIsSearchBarOpen,
    isHeaderSidebarOpen,
    setIsHeaderSidebarOpen,
  } = useHeaderState({ searchBarTriggerState });
  const headerRef = useRef<HTMLElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLDialogElement>(null);

  // Toggle Functions

  const toggleSearchBar = () => {
    if (isSearchBarOpen) {
      setIsSearchBarOpen(false);
      searchButtonRef.current?.focus();
    } else {
      setIsSearchBarOpen(true);
    }
  };

  const menu = (
    <MenuToggle
      isHeaderSidebarOpen={
        isSidebarCustom ? isCustomSidebarOpen! : isHeaderSidebarOpen
      }
      setIsHeaderSidebarOpen={
        isSidebarCustom ? setIsCustomSidebarOpen! : setIsHeaderSidebarOpen
      }
      ref={menuButtonRef}
    />
  );

  useEffect(() => {
    if (isHeaderSidebarOpen) {
      sidebarRef.current?.showModal();
    } else {
      sidebarRef.current?.close();
    }
  }, [isHeaderSidebarOpen]);

  return (
    <header
      ref={headerRef}
      className={clsx(styles.header, {
        [styles.scrolled]: scrolled || isHeaderSidebarOpen,
        [styles.fixedHeader]: isHeaderFixed,
        [styles.stickyHeader]: isHeaderSticky,
      })}
    >

      <nav className="flex justify-between w-full relative items-center ">
        {/* Sidebar Menu */}

        {menu}

        <h1 className={styles.logo}>
          <Link href="/">Legalese</Link>
        </h1>

        {/* Options */}

        <ul className="hidden lg:flex items-center gap-10">
          {options &&
            options.map((option, index) =>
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
              ),
            )}
        </ul>

        {/* Search bar */}
        {!hideSearchbar && (
          <span className="flex items-center gap-3 sm:gap-4 relative">
            <SearchBar toggleSearchBar={toggleSearchBar} />
          </span>
        )}
      </nav>

      {/* Options view on mobile/tablet */}
      {/* Hide when custom sidebar is added */}

      {!addCustomSidebar && options && (
        <HeaderSidebar
          navItems={options}
          ref={sidebarRef}
          setIsHeaderSidebarOpen={setIsHeaderSidebarOpen}
          className={clsx("opacity-0 invisible pointer-events-none", {
            [styles.mobileSidebarVisibility]: isHeaderSidebarOpen,
          })}
        />
      )}

      {/* Search Modal */}

      {!hideSearchbar && (
        <SearchModal
          isSearchModalOpen={isSearchBarOpen}
          setIsSearchModalOpen={setIsSearchBarOpen}
        />
      )}

      <div role="status" aria-live="polite" className="sr-only">
        {isHeaderSidebarOpen && "Navigation menu opened"}
        {isSearchBarOpen && "Search opened"}
      </div>
    </header>
  );
}

interface MenuToggleProps {
  isHeaderSidebarOpen: boolean;
  setIsHeaderSidebarOpen: Dispatch<SetStateAction<boolean>>;
  ref: RefObject<HTMLButtonElement | null>;
}

const MenuToggle = ({
  isHeaderSidebarOpen,
  setIsHeaderSidebarOpen,
  ref,
}: MenuToggleProps) => {
  return (
    <span className="flex items-center lg:hidden">
      {!isHeaderSidebarOpen && (
        // Menu button
        <button
          onClick={() => setIsHeaderSidebarOpen(true)}
          aria-label="Open navigation menu"
          aria-controls="headerSidebar"
          aria-expanded="false"
          ref={ref}
        >
          <Menu width={20} className={styles.menuButton} />
          <span className={clsx("ml-2 hidden sm:inline", styles.menuText)}>
            Menu
          </span>
        </button>
      )}
    </span>
  );
};

type SearchBarProps = {
  toggleSearchBar: () => void;
};

const SearchBar = ({ toggleSearchBar }: SearchBarProps) => {
  return (
    <>
      <div className={clsx(styles.navButtons)}>
        <button className={styles.searchCntr} onClick={toggleSearchBar}>
          <Search width={14} color="white" />
          <p className="hidden lg:block">Search or jump to...</p>
        </button>
      </div>
    </>
  );
};
