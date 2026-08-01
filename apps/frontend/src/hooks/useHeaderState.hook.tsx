import { Dispatch, SetStateAction, useEffect, useState } from "react";

interface HeaderProps {
  searchBarTriggerState: boolean;
  setIsCustomSidebarOpen?: Dispatch<SetStateAction<boolean>>;
}

export function useHeaderState({
  searchBarTriggerState,
  setIsCustomSidebarOpen,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(searchBarTriggerState);
  const [isHeaderSidebarOpen, setIsHeaderSidebarOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());
    const isSidebarCustom = setIsCustomSidebarOpen !== undefined;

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



  useEffect(() => {
    setIsSearchBarOpen(searchBarTriggerState);
  }, [searchBarTriggerState]);

  // Toggle functions

  const toggleDropdown = (id: string) => {
    const newOpenDropdowns = new Set(openDropdowns);
    if (newOpenDropdowns.has(id)) {
      newOpenDropdowns.delete(id);
    } else {
      newOpenDropdowns.add(id);
    }
    setOpenDropdowns(newOpenDropdowns);
  };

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

  return {
    isSidebarCustom,
    scrolled,
    toggleDropdown,
    setScrolled,
    isSearchBarOpen,
    setIsSearchBarOpen,
    isHeaderSidebarOpen,
    setIsHeaderSidebarOpen,
    openDropdowns,
    setOpenDropdowns,
  };
}
