import { ExternalLink } from "@/icons";
import styles from "./LinkCard.module.css";

const LinkCard = () => {
  return (
    <section className={styles.section}>
      <ExternalLink className={styles.externalLink} />
      <p className={styles.chapterTitle}>Chapter 1</p>
      <p className={styles.chapterContent}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ipsum
        ex.
      </p>
    </section>
  );
};

export default LinkCard;
