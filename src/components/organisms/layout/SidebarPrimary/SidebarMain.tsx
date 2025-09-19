import { ChevronRight } from "@/icons";
import styles from "./sidebarmain.module.css";
import data from "@/data/data.json";

console.log("Penal partitions", data);
const Options = () => {
  return (
    <li className={styles.linkItem}>
      <div className={styles.linkContent}>
        <p className={styles.linkText}>
          <ChevronRight width={16} height={16} />
          <span className={styles.bookNum}>Book 1:</span>{" "}
          <span className={styles.bookTitle}>
            Criminal Law and Application of Criminal Law
          </span>
        </p>
      </div>
    </li>
  );
};

const SidebarMain = () => {
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul className={styles.linkList}>
          <Options />
          <Options />
        </ul>
      </nav>
    </aside>
  );
};

export default SidebarMain;
