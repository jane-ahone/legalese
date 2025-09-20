import { ChevronRight } from "@/icons";
import styles from "./sidebarmain.module.css";
import data from "@/data/data.json";
import { JSX } from "react";
import { toSentenceCase } from "@/helper/toSentenceCase";

interface OptionType {
  prefix: string;
  num: number;
  title: string;
  icon?: boolean;
}

// Used to iterate sidebar hierarchially - brittle
function iterate(iteratee: any, prefix: string): null | JSX.Element[] {
  let iterating: any = null;

  if (!Array.isArray(iteratee)) {
    return null;
  }

  return iteratee.map((item: any, index: number) => (
    <li key={index} className={styles.optionItem}>
      <Options
        num={index + 1}
        prefix={prefix}
        title={item.title}
        icon={prefix !== "Chapter"}
      />

      <ul>
        {(() => {
          const keys = Object.keys(item);
          const values = Object.values(item);
          iterating = values.findIndex((element: any) =>
            Array.isArray(element)
          );
          const prefix = toSentenceCase(keys[iterating]).slice(0, -1);
          return iterate(values[iterating], prefix);
        })()}
      </ul>
    </li>
  ));
}

const Options = ({ prefix, num, title, icon = true }: OptionType) => {
  return (
    <div className={styles.optionContent}>
      {icon && (
        <ChevronRight width={16} height={16} className={styles.optionIcon} />
      )}
      <p className={styles.optionText}>
        <span className={styles.optionNum}>
          {prefix} {num}:
        </span>{" "}
        <span className={styles.optionTitle}>{toSentenceCase(title)}</span>
      </p>
    </div>
  );
};

const SidebarMain = () => {
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul className={styles.linkList}>
          <li className={styles.linkItem}>
            <div className={styles.linkContent}>
              <ChevronRight width={16} height={16} className="shrink-0" />
              <p className={styles.linkText}>
                <span className={styles.bookNum}>Book 1:</span>{" "}
                <span className={styles.bookTitle}>
                  Criminal Law - Application of Criminal Law
                </span>
              </p>
            </div>
            <ul>{iterate(data[0].parts, "Part")}</ul>
          </li>

          <li className={styles.linkItem}>
            <div className={styles.linkContent}>
              <ChevronRight width={16} height={16} className="shrink-0" />
              <p className={styles.linkText}>
                <span className={styles.bookNum}>Book 2:</span>{" "}
                <span className={styles.bookTitle}>Particular Crimes</span>
              </p>
            </div>
            <ul>{iterate(data[1].parts, "Part")}</ul>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default SidebarMain;
