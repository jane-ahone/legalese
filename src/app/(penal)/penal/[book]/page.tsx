import SidebarMain from "@/components/organisms/layout/SidebarPrimary/SidebarMain";
import styles from "./page.module.css";
import Header from "@/components/organisms/layout/HeaderSub/page";
import HeaderAlternate from "@/components/organisms/layout/HeaderSub/headeralternate";
import LinkCard from "@/components/molecules/LinkCard/LinkCard";

import data from "@/data/data.json";

const page = () => {
  console.log("Penal partitions", data);

  return (
    <div className="px-9 pt-9">
      <HeaderAlternate />
      <main className={styles.container}>
        <SidebarMain />
        <section className={styles.section}>
          <p className={styles.bookTitle}>
            Book 1: Criminal Law and Application of Criminal Law
          </p>
          <p className={styles.bookContent}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
            ipsum ex, bibendum nec facilisis ac, tempus non arcu. Nulla at
            consequat nisl. Duis laoreet quis leo non mollis.
          </p>

          <section className={styles.cardSection}>
            <LinkCard />
            <LinkCard />
            <LinkCard />
            <LinkCard />
            <LinkCard />
          </section>
        </section>
      </main>
    </div>
  );
};

export default page;
