import clsx from "clsx";
import Link from "next/link";
import React, { Dispatch, RefObject, SetStateAction, useState } from "react";
import styles from "./sidebar.module.css";

interface NavItem {
  id: string;
  label: string;
  icon?: string;
  hasDropdown?: boolean;
  isLink?: boolean;
}

interface HeaderMenuProps {
  navItems: NavItem[];
  className: string;
  ref: RefObject<HTMLDialogElement | null>;
  setIsHeaderSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

export default function HeaderSidebar({
  navItems,
  className,
  ref,
  setIsHeaderSidebarOpen,
}: HeaderMenuProps) {
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());

  //   const navItems: NavItem[] = [
  //     { id: "penal", label: "Penal Code", icon: "🎓", hasDropdown: true },
  //     { id: "constitution", label: "Constitution", hasDropdown: true },
  //     { id: "labour", label: "Labour Code", hasDropdown: true },
  //     { id: "cybersecurity", label: "Cybersecurity Code", hasDropdown: true },
  //   ];

  const toggleDropdown = (id: string) => {
    const newOpenDropdowns = new Set(openDropdowns);
    if (newOpenDropdowns.has(id)) {
      newOpenDropdowns.delete(id);
    } else {
      newOpenDropdowns.add(id);
    }
    setOpenDropdowns(newOpenDropdowns);
  };

  const closeDialogViaBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = ref.current;
    if (!dialog) {
      return;
    }
    if (e.target === dialog) {
      dialog.close();
      setIsHeaderSidebarOpen(false);
    }
  };

  return (
    <dialog
      ref={ref}
      className={styles.modalContainer}
      onClick={closeDialogViaBackdrop}
    >
      <nav
        className={clsx(
          "fixed top-0 right-0 h-screen w-full sm:w-96 bg-[#1b1b1b] text-white transition-all duration-500 ease-in-out z-[10000]",
          className,
        )}
        id="headerSidebar"
        role="navigation"
        aria-label="Side navigation"
      >
        <ul>
          {navItems.map((item, index) => (
            <li
              key={item.id}
              className={`${
                index !== navItems.length - 1 && index !== navItems.length - 2
                  ? "border-b border-gray-700"
                  : ""
              }`}
            >
              {item.isLink ? (
                <Link
                  href={`/${item.id}`}
                  className="flex items-center justify-between px-6 py-4
                  hover:bg-[#252525] transition-colors duration-200 text-white
                  no-underline"
                >
                  <span className="text-base sm:text-lg font-normal">
                    {item.label}
                  </span>
                </Link>
              ) : (
                <button
                  onClick={() => item.hasDropdown && toggleDropdown(item.id)}
                  className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#252525] transition-colors duration-200 text-left bg-transparent border-none cursor-pointer"
                  aria-expanded={openDropdowns.has(item.id)}
                  aria-controls={`${item.id}-submenu`}
                >
                  <span className="text-base sm:text-lg font-normal flex items-center gap-2">
                    {item.label}
                    {item.icon && <span aria-hidden="true">{item.icon}</span>}
                  </span>
                  {item.hasDropdown && (
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdowns.has(item.id) ? "rotate-180" : ""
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
              )}
              {/* Dropdown content placeholder */}
              {item.hasDropdown && openDropdowns.has(item.id) && (
                <div
                  id={`${item.id}-submenu`}
                  className="bg-[#0d0d0d] px-6 py-4 border-t border-gray-800"
                  role="region"
                  aria-label={`${item.label} submenu`}
                >
                  <p className="text-gray-400 text-sm">
                    {item.label} content goes here
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </dialog>
  );
}
