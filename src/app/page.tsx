import Header from "@/components/organisms/layout/Header/Header";
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div>
      <Header />
      <section className={styles.hero}>
        <div className={styles.heroBlur}></div>
        <Image
          src="/Monument.png"
          alt="Image of the Reunification Monument"
          width={4000}
          height={4000}
          className={styles.heroImg}
        />
      </section>
    </div>
  );
}
