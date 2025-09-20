import styles from "../../[book]/page.module.css";
import LinkCard from "@/components/molecules/LinkCard/LinkCard";

const page = () => {
  return (
    <section className={styles.section}>
      <p className={styles.bookTitle}>
        Part 1: Criminal Law and Application of Criminal Law
      </p>
      <p className={styles.bookContent}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ipsum
        ex, bibendum nec facilisis ac, tempus non arcu. Nulla at consequat nisl.
        Duis laoreet quis leo non mollis.
      </p>

      <section className={styles.cardSection}>
        <LinkCard />
        <LinkCard />
        <LinkCard />
        <LinkCard />
        <LinkCard />
      </section>
    </section>
  );
};

export default page;
