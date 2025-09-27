"use client";

import { ChevronRight } from "@/icons";
import styles from "./sidebarmain.module.css";
import data from "@/data/data.json";
import { Dispatch, JSX, SetStateAction, useState } from "react";
import { toSentenceCase } from "@/helper/toSentenceCase";
import clsx from "clsx";
import Link from "next/link";

interface OptionType {
  id: string;
  prefix: string;
  num: number;
  title: string;
  icon?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
}

interface IterateType {
  iteratee: unknown;
  prefix: string;
  openMap: Record<string, boolean>;
  toggle: (id: string) => void;
  parentId: string;
  setOpenMap: Dispatch<SetStateAction<Record<string, boolean>>>;
}

// Used to iterate sidebar hierarchially - brittle
function iterate({
  iteratee,
  prefix,
  openMap,
  toggle,
  parentId,
  setOpenMap,
}: IterateType): null | JSX.Element[] {
  let iterating: any = null;

  if (!Array.isArray(iteratee)) {
    return null;
  }

  return iteratee.map((item: any, index: number) => {
    const id = `${parentId}${prefix}-${index + 1}`; // unique ID per node
    const isOpen = openMap[id] ?? false;

    const keys = Object.keys(item);
    const values = Object.values(item);
    iterating = values.findIndex((element: any) => Array.isArray(element));
    const childPrefix = toSentenceCase(keys[iterating]).slice(0, -1);

    return (
      <li
        key={index}
        className={clsx(styles.optionItem, {
          [styles.optionItemBorder]: prefix != "Chapter",
          [styles.optionItemActive]: isOpen,
        })}
      >
        <Options
          id={id}
          num={index + 1}
          prefix={prefix}
          title={item.title}
          icon={prefix !== "Chapter"}
          isOpen={isOpen}
          onToggle={() => toggle(id)}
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
}: OptionType) => {
  return (
    <div className={styles.optionContent}>
      <Link href={`/penal/${id}`}>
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

const SidebarMain = () => {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <aside className={clsx(styles.sidebar, "hidden md:block")}>
      <nav>
        <ul className={styles.linkList}>
          <li className={styles.linkItem}>
            <div className={styles.linkContent}>
              <ChevronRight
                width={16}
                height={16}
                onClick={() => toggle("book-1")}
                className={`shrink-0 ${openMap["book-1"] ? styles.rotate : ""}`}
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
                className={`shrink-0 ${openMap["book-2"] ? styles.rotate : ""}`}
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
                })}
              </ul>
            )}
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default SidebarMain;
