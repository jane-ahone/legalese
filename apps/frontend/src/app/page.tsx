"use client";
import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import {
  ArrowRight,
  Search,
} from "lucide-react";
import clsx from "clsx";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import { NavItem } from "@/types/types";


const defaultHeaderOptions: NavItem[] = [
  { id: "./penal", label: "Penal Code", isLink: true },
  { id: "./labour", label: "Labour Code", isLink: true },
  { id: "./criminal", label: "Criminal Procedure Code", isLink: true },
];

export default function Home() {

  return (
    <>
      <Header
        isHeaderFixed={true}
        options={defaultHeaderOptions}
        hideSearchbar = {true}
      />
      <main>
        {/* Hero */}

        <section className={styles.hero}>
          <div className={styles.heroBlur}>
            {/* Mobile */}

            <div className={clsx(styles.heroTitle)}>
              <h2 className="">Master </h2>
              <h2 className="">Cameroon&apos;s</h2>
              <h2 className="">Legal Landscape</h2>
            </div>

            <p className={clsx(styles.heroDescription)}>
              Search through the complete penal code quickly and easily. No more
              flipping through thick books or hundred page PDFs.
            </p>

            <div className={styles.ctaDiv}>
              <Link href="/penal/book-1" className={styles.cta}>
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

    
      </main>
    </>
  );
}
