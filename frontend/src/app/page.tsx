import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ChevronRightCircle,
  Plus,
  Search,
} from "lucide-react";
import clsx from "clsx";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import { NavItem } from "@/types/types";

const defaultHeaderOptions: NavItem[] = [
  { id: "./penal", label: "Penal Code", isLink: true },
  { id: "./labour", label: "Labour Code", isLink: true },
  { id: "./constitution", label: "Constitution ", isLink: true },
];

export default function Home() {
  return (
    <>
      <Header
        isHeaderFixed={true}
        options={defaultHeaderOptions}
        addCustomSidebar={false}
      />
      <main>
        {/* Hero */}

        <section className={styles.hero}>
          <div className={styles.heroBlur}>
            {/* Mobile */}

            <div className={clsx("lg:hidden", styles.heroTitle)}>
              <h2 className="">Master </h2>
              <h2 className="">Cameroon&apos;s</h2>
              <h2 className="">Legal Landscape</h2>
            </div>

            <p className={clsx("lg:hidden", styles.heroDescription)}>
              Search through the complete penal code quickly and easily. No more
              flipping through thick books or hundred page PDFs.
            </p>

            {/* Desktop */}
            {/* 
            <div className={clsx("hidden lg:flex", styles.heroDiv)}>
              <h2 className={styles.heroTitle}>
                Master Cameroon&apos;s Legal Landscape
              </h2>

              <p className={styles.heroDescription}>
                Search through the complete penal code quickly and easily. No
                more flipping through thick books or hundred page PDFs
              </p>
            </div> */}

            <div className={clsx("hidden lg:block", styles.heroTitle)}>
              <h2 className="">Master </h2>
              <h2 className="">Cameroon&apos;s Legal Landscape</h2>
            </div>

            <p className={clsx("hidden lg:block", styles.heroDescription)}>
              Navigate the complete penal code, labor laws and constitution with
              precision.
            </p>
            <div className="flex gap-4">
              <Link href="/penal" className={styles.cta}>
                <span>Get Started</span>
                <ArrowRight width={20} />
              </Link>
              <button className={styles.cta}>
                <span>Browse Code</span>
                <Search width={20} />
              </button>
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

        {/* Accelerate your workflow */}

        <section
          className={clsx(
            styles.featureSectionContainer,
            styles.featureSectionPrimary,
          )}
        >
          <header className={styles.featureSectionHeader}>
            <h2 className={styles.featureSectionTitle}>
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
        </section>

        {/* Navigate a modern application */}

        <section
          className={clsx(
            styles.featureSectionContainer,
            styles.featureSectionSecondary,
          )}
        >
          <header
            className={clsx(
              styles.featureSectionHeader,
              styles.textGradient,
              styles.textGradientLightToDark,
            )}
          >
            <h2 className={styles.featureSectionTitle}>
              Navigate like it&apos;s a modern application
            </h2>
            <p className={styles.featureSectionDescription}>
              Organized like the official code from preliminary provisions to
              specific offenses
            </p>
          </header>
          <div className={styles.featurePreviewSecondary}>
            <ul className={styles.featureDescription3}>
              <li>
                <p>
                  Smart navigation at your fingertips. Save time and access
                  content with ease.
                </p>
              </li>
              <li>
                Check it out <ChevronRight />
              </li>
            </ul>
            <div className={styles.featurePreview3}>
              <div className={styles.featureImageSecondary}>
                {/* <Image
                  width={300}
                  height={300}
                  alt="image"
                  src="/Monument.webp"
                /> */}
              </div>
            </div>
          </div>
        </section>

        {/* Search the code in milliseconds */}

        <section
          className={clsx(
            styles.featureSectionContainer,
            styles.featureSectionSecondary,
          )}
        >
          <header
            className={clsx(
              styles.featureSectionHeader,
              styles.textGradient,
              styles.textGradientLightToDark,
            )}
          >
            <h2 className={styles.featureSectionTitle}>
              Search the entire code in milliseconds
            </h2>
            <p className={styles.featureSectionDescription}>
              Find exactly what you need—whether by keyword, offense name, or
              section number—in seconds.
            </p>
          </header>

          <div className={styles.featureListTertiary}>
            <ul className={styles.featureDescriptionCntr1}>
              <li className={styles.featureItem1}>
                <h3 className={styles.featureTitle1}>
                  Powerful full-text and semantic search
                  <Plus strokeWidth={3} width={16} />
                </h3>
                <p className={styles.featureDescription1}>
                  Find any article instantly and get precise results even if you
                  don&apos;t know the exact wording. Jump directly to any
                  article by number
                </p>
              </li>

              <li className={styles.featureItem1}>
                <h3 className={styles.featureTitle1}>
                  Filter by book, title, or chapter
                  <Plus strokeWidth={3} width={16} />
                </h3>
                <p className={styles.featureDescription1}>
                  Refine your search by book, fine, or offense for more precise
                  results.
                </p>
              </li>
              <li className={styles.featureItem1}>
                <h3 className={styles.featureTitle1}>
                  Ask questions, get precise answers
                  <Plus strokeWidth={3} width={16} />
                </h3>
                <p className={styles.featureDescription1}>
                  RAG-powered chatbot trained on the Penal Code. Verify every
                  answer against the actual legal text.
                </p>
              </li>
            </ul>

            <div className={styles.featurePreview}>
              <Image height={300} width={300} alt="picture" src="/" />
            </div>
          </div>

          <section className="overflow-hidden">
            <div className={clsx(styles.streak, styles.streak1)}></div>
            <div className={clsx(styles.streak)}></div>
          </section>
        </section>

        {/* Frequently asked questions */}

        <section className={styles.outroText}>
          <p id={`card-title`} className={styles.title}>
            &quot;Neither ignorance of the law nor motive shall be material to
            criminal responsibility.&#34;
          </p>
          <p>Section 75, Cameroon Penal Code</p>
        </section>
      </main>
    </>
  );
}
