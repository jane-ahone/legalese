import Header from "@/components/organisms/layout/Header/Header";
import SidebarMain from "@/components/organisms/layout/SidebarPrimary/SidebarMain";
import styles from "./page.module.css";

const page = () => {
  return (
    <>
      <Header />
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
        </section>
      </main>
    </>
  );
};

export default page;
