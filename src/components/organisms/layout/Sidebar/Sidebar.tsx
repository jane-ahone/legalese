import { ChevronRight, X } from "@/icons";
import styles from "./Sidebar.module.css";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import clsx from "clsx";

interface LinkType {
  num: number | string;
  title: string;
}

interface ChapterDataType {
  num: number;
  title: string;
  subchapters?: LinkType[];
}

const linkData: ChapterDataType[] = [
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
];

const chapterData: ChapterDataType[] = [
  {
    num: 1,
    title: "Punishment & Prevention",
    subchapters: [
      { num: "A", title: "Death" },
      { num: "B", title: "Imprisonment" },
      { num: "C", title: "Fine" },
    ],
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
  {
    num: 1,
    title: "Punishment & Prevention",
  },
];

const Options = ({ data, type }: { data: ChapterDataType; type: string }) => {
  return (
    <li className={styles.linkItem}>
      <div className={styles.linkContent}>
        <p className={styles.linkNum}>
          {type} {data.num}:
        </p>
        <p className={styles.linkTitle}>{data.title}</p>
        {data.subchapters &&
          data.subchapters.map((chapter, index) => (
            <p key={index} className={styles.linkSubChapter}>
              {chapter.num} : {chapter.title}
            </p>
          ))}
      </div>
      {type == "Part" && <ChevronRight />}
    </li>
  );
};

interface SidebarProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isOpen: boolean;
}

const Sidebar = ({ setIsOpen, isOpen }: SidebarProps) => {
  const [selectedOption, setSelectedOption] = useState(1);

  useEffect(() => {
    if (isOpen) {
      // Disable scrolling
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scrolling
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <aside  className={styles.sidebarContainer}>
      <button onClick={() => setIsOpen(false)} className={styles.exitIcon}>
        <X width={24} height={24} />
      </button>
      <div className={styles.sidebarContent}>
        <nav className={styles.navPrimary}>
          <header className={styles.header}>
            <button
              className={clsx(styles.bookTitle, {
                [styles.bookTitleSelected]: selectedOption == 1,
              })}
              onClick={() => setSelectedOption(1)}
            >
              Book 1: <br /> CRIMINAL LAW & APPLICATION
            </button>

            <button
              className={clsx(styles.bookTitle, {
                [styles.bookTitleSelected]: selectedOption == 2,
              })}
              onClick={() => setSelectedOption(2)}
            >
              Book 2: <br /> PARTICULAR CRIMES
            </button>
          </header>
          <ul className={styles.linkList}>
            {linkData.map((link, index) => (
              <Options type="Part" key={index} data={link} />
            ))}
          </ul>
        </nav>
        <nav className={styles.navSecondary}>
          <ul className={styles.linkList}>
            {chapterData.map((link, index) => (
              <Options type="Chapter" key={index} data={link} />
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
