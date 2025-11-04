"use client";

import { ChevronRight, X } from "@/icons";
import styles from "./sidebarmain.module.css";
import data from "@/data/data.json";
import { Dispatch, JSX, SetStateAction, useEffect, useState } from "react";
import { toSentenceCase } from "@/helper/toSentenceCase";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContentCategories } from "@/types/types";

// Props

interface OptionType {
  id: string;
  prefix: string;
  num: number;
  title: string;
  icon?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
  onLinkClick: () => void;
}

interface IterateType {
  iteratee: unknown;
  prefix: string;
  openMap: Record<string, boolean>;
  toggle: (id: string) => void;
  parentId: string;
  setOpenMap: Dispatch<SetStateAction<Record<string, boolean>>>;
  onLinkClick: () => void;
}

interface SidebarMainProps {
  isOpen?: boolean;
  onClose: () => void;
  activateMobileNavStyling?: boolean;
}

// Used to iterate sidebar hierarchially - brittle - check later
function iterate({
  iteratee,
  prefix,
  openMap,
  toggle,
  parentId,
  setOpenMap,
  onLinkClick,
}: IterateType): null | JSX.Element[] {
  let iterating: any = null;

  if (!Array.isArray(iteratee)) {
    return null;
  }

  return iteratee.map((item: any, index: number) => {
    const id = `${parentId}${prefix}-${index + 1}`; // unique ID per node
    const isOpen = openMap[id] ?? false;
    let childPrefix = "";

    // Titles of node
    const keys = Object.keys(item);
    // Values of node
    const values = Object.values(item);
    // Finding the object key pair which is an iteratable
    iterating = values.findIndex((element: any) => Array.isArray(element));

    // Getting its title to serve as the prefix of its link

    if (iterating >= 0) {
      childPrefix = keys[iterating].slice(0, -1);
    }

    return (
      <li
        key={index}
        className={clsx(styles.optionItem, {
          [styles.optionItemBorder]:
            prefix != ContentCategories.CHAP.toLowerCase(),
          [styles.optionItemActive]: isOpen,
        })}
      >
        <Options
          id={id}
          num={index + 1}
          prefix={prefix}
          title={item.title}
          icon={prefix !== ContentCategories.CHAP.toLowerCase()}
          isOpen={isOpen}
          onToggle={() => toggle(id)}
          onLinkClick={onLinkClick}
        />

        {childPrefix && isOpen && (
          <ul>
            {iterate({
              iteratee: values[iterating],
              prefix: childPrefix,
              openMap,
              toggle,
              setOpenMap,
              parentId: id + "/",
              onLinkClick,
            })}
          </ul>
        )}
      </li>
    );
  });
}

// Renders each option

const Options = ({
  prefix,
  num,
  title,
  icon = true,
  isOpen,
  id,
  onToggle,
  onLinkClick,
}: OptionType) => {
  return (
    <div className={styles.optionContent}>
      <Link href={`/penal/${id}`} onClick={onLinkClick}>
        <p className={styles.optionText}>
          <span className={styles.optionNum}>
            {prefix.toUpperCase()} {num}:
          </span>{" "}
          <span className={styles.optionTitle}>{toSentenceCase(title)}</span>
        </p>
      </Link>
      {icon && (
        <ChevronRight
          width={16}
          height={16}
          className={`${styles.optionIcon} ${isOpen ? styles.rotate : ""}`}
          onClick={onToggle}
        />
      )}
    </div>
  );
};

const SidebarMain = ({
  isOpen,
  onClose,
  activateMobileNavStyling = false,
}: SidebarMainProps) => {
  const pathname = usePathname();

  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  // Open current section in sidebar when navigated to
  const deconstructUrl = (url: string) => {
    const splitUrl = url.split("/penal/");

    if (splitUrl.length >= 2) {
      const result = splitUrl[1].match(
        /^book-\d+(?:\/part-\d+(?:\/chapter-\d+)?)?$/
      );

      if (result) {
        const path = result[0]; // e.g. "book-1/part-2/chap-3"
        const segments = path.split("/");

        // Build parent paths: ["book-1", "book-1/part-2", "book-1/part-2/chap-3"]
        const parents: string[] = [];
        for (let i = 0; i < segments.length; i++) {
          parents.push(segments.slice(0, i + 1).join("/"));
        }

        // Update openMap with all parent paths set to true
        setOpenMap((prev) => {
          const updated = { ...prev };
          parents.forEach((p) => {
            updated[p] = true;
          });
          return updated;
        });
      }
    }
  };

  useEffect(() => {
    deconstructUrl(pathname);
  }, []);

  const toggle = (id: string) => {
    setOpenMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className={clsx({ [styles.forceMobile]: activateMobileNavStyling })}>
      <aside
        className={clsx(
          styles.sidebar,
          "hidden md:block", // Hidden on mobile by default
          isOpen && styles.sidebarOpen // Show when open on mobile
        )}
      >
        {/* Mobile close button */}
        <div className={clsx(styles.mobileHeader)}>
          <h2 className={styles.sidebarTitle}>Navigation</h2>
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close sidebar"
          >
            <X width={24} height={24} />
          </button>
        </div>
        <nav>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <div className={styles.linkContent}>
                <ChevronRight
                  width={16}
                  height={16}
                  onClick={() => toggle("book-1")}
                  className={`shrink-0 ${
                    openMap["book-1"] ? styles.rotate : ""
                  }`}
                />
                <Link href="/penal/book-1">
                  <p className={styles.linkText}>
                    <span className={styles.bookNum}>Book 1:</span>{" "}
                    <span className={styles.bookTitle}>
                      Criminal Law - Application of Criminal Law
                    </span>
                  </p>
                </Link>
              </div>
              <ul>
                {openMap["book-1"] && (
                  <ul>
                    {iterate({
                      iteratee: data[0].parts,
                      prefix: "part",
                      openMap,
                      toggle,
                      setOpenMap,
                      parentId: "book-1/",
                      onLinkClick: onClose,
                    })}
                  </ul>
                )}
              </ul>
            </li>
            <li className={styles.linkItem}>
              <div className={styles.linkContent}>
                <ChevronRight
                  width={16}
                  height={16}
                  className={`shrink-0 ${
                    openMap["book-2"] ? styles.rotate : ""
                  }`}
                  onClick={() => toggle("book-2")}
                />
                <Link href="/penal/book-2">
                  <p className={styles.linkText}>
                    <span className={styles.bookNum}>Book 2:</span>{" "}
                    <span className={styles.bookTitle}>Particular Crimes</span>
                  </p>
                </Link>
              </div>
              {openMap["book-2"] && (
                <ul>
                  {iterate({
                    iteratee: data[1].parts,
                    prefix: "part",
                    openMap,
                    toggle,
                    setOpenMap,
                    parentId: "book-2/",
                    onLinkClick: onClose,
                  })}
                </ul>
              )}
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
};

export default SidebarMain;
