"use client";
import Link from "next/link";
import clsx from "clsx";
import {
  useState,
  useEffect,
  useRef,
  Dispatch,
  SetStateAction,
  RefObject,
} from "react";
import styles from "./style.module.css";
import SearchModal from "@/components/ui/Modal/search.modal";
import { BotMessageSquareIcon, Search } from "lucide-react";
import { Menu } from "@/components/ui/Icon";
import HeaderSidebar from "./sidebar";
import { NavItem } from "@/types/types";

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
  hideSearchbar?: boolean;
  isCustomSidebarOpen?: boolean;
  searchBarTriggerState?: boolean;
  setIsCustomSidebarOpen?: Dispatch<SetStateAction<boolean>>;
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
    <span className="flex items-center">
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

type HeaderActionsProps = {
  toggleSearchBar: () => void;
};

const HeaderActions = ({ toggleSearchBar }: HeaderActionsProps) => {
  return (
    <>
      <div className={clsx(styles.navButtons)}>
        <button className={styles.searchCntr} onClick={toggleSearchBar}>
          <Search width={14} color="white" />
          <p className="hidden lg:block">Search or jump to...</p>
        </button>

        <button className={clsx(styles.askAICntr)}>
          <span className="hidden lg:block">Ask AI</span>
          <BotMessageSquareIcon width={14} />
        </button>
      </div>
    </>
  );
};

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
  const [scrolled, setScrolled] = useState(false);
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(searchBarTriggerState);
  const [isHeaderSidebarOpen, setIsHeaderSidebarOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());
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

  useEffect(() => {
    setIsSearchBarOpen(searchBarTriggerState);
  }, [searchBarTriggerState]);

  useEffect(() => {
    if (isHeaderSidebarOpen) {
      sidebarRef.current?.showModal();
    } else {
      sidebarRef.current?.close();
    }
  }, [isHeaderSidebarOpen]);

  // Observer - Run only when fixed
  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.position = "absolute";
    sentinel.style.top = "50px";
    sentinel.style.height = "1px";
    document.body.prepend(sentinel);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  // Keyboard support

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isSearchBarOpen) setIsSearchBarOpen(false);
        if (isHeaderSidebarOpen) setIsHeaderSidebarOpen(false);
        setOpenDropdowns(new Set());
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isSearchBarOpen, isHeaderSidebarOpen]);

  const toggleDropdown = (id: string) => {
    const newOpenDropdowns = new Set(openDropdowns);
    if (newOpenDropdowns.has(id)) {
      newOpenDropdowns.delete(id);
    } else {
      newOpenDropdowns.add(id);
    }
    setOpenDropdowns(newOpenDropdowns);
  };

  return (
    <header
      ref={headerRef}
      className={clsx(styles.header, {
        [styles.scrolled]: scrolled || isHeaderSidebarOpen,
        [styles.fixedHeader]: isHeaderFixed,
        [styles.stickyHeader]: isHeaderSticky,
      })}
    >
      {/* Mobile */}

      <div className="flex justify-between w-full relative items-center md:hidden">
        <h1 className={styles.logo}>
          <Link href="/">Legalese</Link>
        </h1>
        <span className="flex items-center gap-3 sm:gap-4 relative">
          <HeaderActions toggleSearchBar={toggleSearchBar} />

          {/* Header Sidebar Controls */}
          {!addCustomSidebar && (
            <MenuToggle
              isHeaderSidebarOpen={isHeaderSidebarOpen}
              setIsHeaderSidebarOpen={setIsHeaderSidebarOpen}
              ref={menuButtonRef}
            />
          )}

          {/* Custom Sidebar Controls */}

          {addCustomSidebar && setIsCustomSidebarOpen && (
            <MenuToggle
              isHeaderSidebarOpen={isCustomSidebarOpen!}
              setIsHeaderSidebarOpen={setIsCustomSidebarOpen}
              ref={menuButtonRef}
            />
          )}
        </span>
      </div>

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

      {/* Tablet */}

      <div
        className={clsx(
          "hidden md:flex lg:!hidden justify-between w-full items-center ",
          {},
        )}
      >
        {/* Header Sidebar Controls */}
        {!addCustomSidebar && (
          <MenuToggle
            isHeaderSidebarOpen={isHeaderSidebarOpen}
            setIsHeaderSidebarOpen={setIsHeaderSidebarOpen}
            ref={menuButtonRef}
          />
        )}

        {/* Custom Sidebar Controls */}

        {addCustomSidebar && setIsCustomSidebarOpen && (
          <MenuToggle
            isHeaderSidebarOpen={isCustomSidebarOpen!}
            setIsHeaderSidebarOpen={setIsCustomSidebarOpen}
            ref={menuButtonRef}
          />
        )}

        <h1 className={styles.logo}>
          <Link href="/">Legalese</Link>
        </h1>

        {!hideSearchbar && <HeaderActions toggleSearchBar={toggleSearchBar} />}
      </div>

      {/* Desktop - Hidden when custom sidebar is added*/}
      <div
        className={clsx(
          "hidden lg:flex justify-between w-full items-center",
          {},
        )}
      >
        <nav className="flex items-center gap-16">
          <h1 className={styles.logo}>
            <Link href="/">Legalese</Link>
          </h1>

          <ul className="flex items-center gap-10">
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
        </nav>

        {!hideSearchbar && <HeaderActions toggleSearchBar={toggleSearchBar} />}
      </div>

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
