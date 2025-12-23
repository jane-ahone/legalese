import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import DescriptionCards from "@/components/templates/descriptionCard";
import Card from "@/components/organisms/Card";
import Header from "@/components/organisms/layout/Headers/HeaderLanding/Header";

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
          <h2 className={styles.featureSectionHeader}>
            Search the entire code in milliseconds
          </h2>
          <ul>
            <li>Full-text search across all articles and provisions</li>
            <li>
              Semantic search that understands legal concepts, not just keywords
            </li>
            <li>Jump directly to any article by number</li>
            <li>Filter by book, title, or chapter</li>
          </ul>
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
