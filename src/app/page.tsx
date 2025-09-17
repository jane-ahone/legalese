import Header from "@/components/organisms/layout/Header/Header";
import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero */}

      <section className={styles.hero}>
        <div className={styles.heroBlur}>
          <h1 className={styles.heroTitle}>Legalese</h1>
          <h2 className={styles.heroSubtitle}>
            Find Any Law in the Cameroonian Penal Code
          </h2>
          <p className={styles.heroDescription}>
            Search through the complete penal code quickly and easily.
          </p>
          <p className={styles.heroDescription}>
            No more flipping through thick books or hundred page PDFs
          </p>
          <p className={styles.heroDisclaimer}>
            This is not legal advice - purely a reference tool for reading
            actual legal text
          </p>
          <Link href='/penal'><button className={styles.heroButton}>Get Started</button></Link>
        </div>

        <Image
          src="/Monument.png"
          alt="Image of the Reunification Monument"
          width={4000}
          height={4000}
          className={styles.heroImg}
        />
      </section>
    </>
  );
}
