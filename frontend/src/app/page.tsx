import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import DescriptionCards from "@/components/templates/descriptionCard";
import Card from "@/components/organisms/Card";
import Header from "@/components/organisms/layout/Headers/HeaderLanding/Header";
import { ChevronRightCircle } from "lucide-react";
import clsx from "clsx";

const appFeatures = [
  {
    title: "Browse by Category",
    subtitle: " Organized Like the Official Code",
    desc: "All sections arranged exactly as they appear in the official penal code, from preliminary provisions to specific offenses.",
  },
  {
    title: "Find Any Section Fast",
    subtitle: " Organized Like the Official Code",
    desc: "Search by keywords, offense names, or section numbers. Get to the exact law you need in seconds.",
  },
  {
    title: "Quick Navigation",
    subtitle: "Jump Around Easily ",
    desc: "Bookmark sections, go back to previous searches, and move between related laws without losing your place",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}

        <section className={styles.hero}>
          <div className={styles.heroBlur}>
            <h2 className={styles.heroSubtitle}>
              Your Digital Shortcut to Cameroon&#39;s Penal Code{" "}
            </h2>

            <div className={styles.heroDiv}>
              <p className={styles.heroDescription}>
                Search through the complete penal code quickly and easily. No
                more flipping through thick books or hundred page PDFs
              </p>
              <Link href="/penal" className={styles.cta}>
                Get Started
              </Link>
            </div>
            <p className={styles.heroDisclaimer}>
              This is not legal advice - purely a reference tool for reading
              actual legal text
            </p>
          </div>

          <Image
            src="/Monument.webp"
            alt="Image of the Reunification Monument"
            width={4000}
            height={4000}
            className={styles.heroImg}
          />
        </section>

        <section className={styles.featureSection}>
          <header className={styles.featureSectionHeader}>
            <h2 className={styles.featureSectionHeaderText}>
              Accelerate your entire workflow
            </h2>
            <p className={styles.featureSectionDescription}>
              Built for easy access and navigation of foundational Cameroonian
              laws, designed to support research, learning, and everyday legal
              use.
            </p>
          </header>

          <div className={styles.featureList}>
            <div className={styles.featureItem}>
              <Image
                height={300}
                width={300}
                alt="picture"
                src="/public/Monument.png"
              />
              <div>
                <span className={styles.featureItemText}>Penal Code</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
            <div className={styles.featureItem}>
              <Image
                height={300}
                width={300}
                alt="picture"
                src="/public/Monument.png"
              />
              <div className="">
                <span className={styles.featureItemText}>Constitution</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
            <div className={styles.featureItem}>
              <Image
                height={300}
                width={300}
                alt="picture"
                src="/public/Monument.png"
              />
              <div>
                <span className={styles.featureItemText}>Labour Code</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
          </div>

          <div className={clsx(styles.orb, styles.orb1)}></div>
          <div className={clsx(styles.orb, styles.orb2)}></div>
          <div className={clsx(styles.orb, styles.orb3)}></div>
        </section>

        <section className={styles.featureSection}>
          <header className={styles.featureSectionHeader}>
            <h2 className={styles.featureSectionHeaderText}>
              Your legal repository
            </h2>
            <p className={styles.featureSectionDescription}>
              Built for easy access and navigation of foundational Cameroonian
              laws, designed to support research, learning, and everyday legal
              use.
            </p>
          </header>

          <div className={styles.featureList}>
            <div className={styles.featureItem}>
              <Image
                height={300}
                width={300}
                alt="picture"
                src="/public/Monument.png"
              />
              <div>
                <span className={styles.featureItemText}>Penal Code</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
            <div className={styles.featureItem}>
              <Image
                height={300}
                width={300}
                alt="picture"
                src="/public/Monument.png"
              />
              <div className="">
                <span className={styles.featureItemText}>Constitution</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
            <div className={styles.featureItem}>
              <Image
                height={300}
                width={300}
                alt="picture"
                src="/public/Monument.png"
              />
              <div>
                <span className={styles.featureItemText}>Labour Code</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
          </div>
        </section>
        {/* Description section */}

        <DescriptionCards data={appFeatures} />

        {/* Quick Access section */}

        <section className="py-20 bg-gray-100">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-12">
              Quick Access to Popular Sections
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card />
              <Card />
              <Card />
              <Card />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
