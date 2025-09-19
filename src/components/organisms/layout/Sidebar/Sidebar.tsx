import { ChevronRight, X } from "@/icons";
import styles from "./Sidebar.module.css";
import { Dispatch, SetStateAction, useState } from "react";
import clsx from "clsx";

interface LinkType {
  num: number;
  title: string;
}

const linkData: LinkType[] = [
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

interface LinkType {
  num: number;
  title: string;
}

const Link = ({ data }: { data: LinkType }) => {
  return (
    <li className={styles.linkItem}>
      <div className={styles.linkContent}>
        <p className={styles.linkNum}>Part {data.num}:</p>
        <p className={styles.linkTitle}>{data.title}</p>
      </div>
      <ChevronRight />
    </li>
  );
};

interface SidebarProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const Sidebar = ({ setIsOpen }: SidebarProps) => {
  const [selectedOption, setSelectedOption] = useState(1);

  return (
    <aside className={styles.sidebarContainer}>
      <button onClick={() => setIsOpen(false)} className={styles.exitIcon}>
        <X width={24} height={24} />
      </button>
      <nav className={styles.sidebar}>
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
            <Link key={index} data={link} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
