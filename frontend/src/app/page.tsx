import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import DescriptionCards from "@/components/templates/descriptionCard";
import Card from "@/components/organisms/Card";
import Header from "@/components/organisms/layout/Headers/HeaderLanding/Header";
import { Plus } from "lucide-react";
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

        {/* <section className={styles.featureSection}>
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
              <Image height={300} width={300} alt="picture" src="/" />
              <div>
                <span className={styles.featureItemText}>Penal Code</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
            <div className={styles.featureItem}>
              <Image height={300} width={300} alt="picture" src="/" />
              <div className="">
                <span className={styles.featureItemText}>Constitution</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
            <div className={styles.featureItem}>
              <Image height={300} width={300} alt="picture" src="/" />
              <div>
                <span className={styles.featureItemText}>Labour Code</span>
                <ChevronRightCircle className={styles.featureItemIcon} />
              </div>
            </div>
          </div>

          <div className={clsx(styles.orb, styles.orb1)}></div>
          <div className={clsx(styles.orb, styles.orb2)}></div>
          <div className={clsx(styles.orb, styles.orb3)}></div>
          <div className={clsx(styles.streak, styles.streak1)}></div>
          <div className={clsx(styles.streak, styles.streak2)}></div>
          <div className={clsx(styles.streak, styles.streak3)}></div>
        </section> */}

        {/* Quick Search */}

        <section className={clsx(styles.featureSection)}>
          <header
            className={clsx(styles.featureSectionHeader, styles.textGradient1)}
          >
            <h2 className={styles.featureSectionHeaderText}>
              Search the entire code in milliseconds
            </h2>
            <p className={styles.featureSectionDescription}>
              Find exactly what you need—whether by keyword, offense name, or
              section number—in seconds.
            </p>
          </header>

          <div className={styles.featureList1}>
            <ul className={styles.featureDescriptionCntr1}>
              <li className={styles.featureItem1}>
                <h3 className={styles.featureTitle1}>
                  Powerful full-text and semantic search
                  <Plus strokeWidth={3} width={16} />
                </h3>
                <p className={styles.featureDescription1}>
                  Find any article instantly and get precise results even if you
                  don&apos;t know the exact wording.
                </p>
              </li>
              <li className={styles.featureItem1}>
                <h3 className={styles.featureTitle1}>
                  Jump directly to any article by number
                  <Plus strokeWidth={3} width={16} />
                </h3>
                <p className={styles.featureDescription1}>
                  Go straight to the article you need without scrolling.
                </p>
              </li>
              <li className={styles.featureItem1}>
                <h3 className={styles.featureTitle1}>
                  Filter by book, title, or chapter
                  <Plus strokeWidth={3} width={16} />
                </h3>
                <p className={styles.featureDescription1}>
                  Refine your search by book, title, or chapter for faster
                  results.
                </p>
              </li>
            </ul>

            <div className={styles.featurePreview}>
              <Image height={300} width={300} alt="picture" src="/" />
            </div>
          </div>

          <section>
            <div className={clsx(styles.orb, styles.orb1)}></div>
            <div className={clsx(styles.orb, styles.orb2)}></div>
            <div className={clsx(styles.orb, styles.orb3)}></div>
            <div className={clsx(styles.streak, styles.streak1)}></div>
            <div className={clsx(styles.streak, styles.streak2)}></div>
            <div className={clsx(styles.streak, styles.streak3)}></div>
          </section>
        </section>

        {/* AI Assistant */}
        {/* <section className={styles.featureSection}>
          <h2>Ask questions, get precise answers</h2>
          <ul>
            <li>RAG-powered chatbot trained on the Penal Code</li>
            <li>Natural language questions get accurate citations</li>
            <li>Verify every answer against the actual legal text</li>
            <li>Cross-reference related provisions automatically</li>
          </ul>
        </section> */}

        {/* Clean Navigation */}

        {/* Feature: Navigation */}
        {/* <section className={styles.featureSection}>
          <h2>Navigate like it&apos;s a modern application</h2>
          <ul>
            <li>Clean hierarchy from books down to articles</li>
            <li>Quick links to related sections</li>
            <li>Bookmark frequently referenced provisions</li>
            <li>Mobile-friendly for reference anywhere</li>
          </ul>
        </section> */}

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
