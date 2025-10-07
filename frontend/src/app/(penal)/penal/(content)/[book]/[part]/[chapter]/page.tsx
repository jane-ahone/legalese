"use client";

import clsx from "clsx";
import styles from "./ChapterTemplate.module.css";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const ChapterTemplate = () => {
  const routeProcessing = (route: string) => {
    const match = route.match(/book-(\d+)\/part-(\d+)\/chapter-(\d+)/);
    let result = [-1, -1, -1];
    if (match) {
      const [, bookId, partId, chapId] = match;
      result = [parseInt(bookId), parseInt(partId), parseInt(chapId)];
    }
    return result;
  };

  const pathname = usePathname();
  const router = useRouter();

  const [selectedBook, selectedPart, selectedChapter] =
    routeProcessing(pathname);
  const [chapter, setChapter] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Add more robust validation
  if (selectedBook > 2 || selectedBook < 0 || selectedPart < 0) {
    router.push("/not-found");
  }

  // Fetch chapter
  useEffect(() => {
    (async () => {
      // Reset states when starting a new fetch
      setIsLoading(true);
      setError(null);

      const url = "http://localhost:3000/fetch-section";
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookId: selectedBook,
            partNum: selectedPart,
            chapterNum: selectedChapter,
          }),
        });
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        setChapter(result);
      } catch (error) {
        console.error(error);
        setError(
          error instanceof Error ? error.message : "Failed to load chapter"
        );
      } finally {
        setIsLoading(false);
      }
    })();
  }, [selectedBook, selectedPart, selectedChapter]); // Added dependencies so it refetches when route changes

  // Sample tags data
  const tags = [
    "Legal Terminology",
    "Criminal Law",
    "Jurisprudence",
    "Case Studies",
    "Legislation",
    "Penal Code",
  ];

  // Show loading state while fetching
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>Loading chapter content...</p>
        </div>
      </div>
    );
  }

  // Show error state if something went wrong
  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <h2>Error Loading Chapter</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <article className={styles.chapter}>
        <header className={styles.header}>
          <nav className={styles.breadcrumb}>
            <p>
              Book {selectedBook} / Part {selectedPart} / Chapter{" "}
              {selectedChapter}
            </p>
          </nav>
          <h1 className={styles.title}>Chapter 1: Legal Repercussions</h1>
        </header>

        <div className={styles.content}>
          <section id="introduction" className={styles.section}>
            <p className={styles.lead}>
              The criminal law of the Republic shall apply: a) to any offence of
              which any ingredient has taken place within its territory ; b) to
              any offence against the security of the State or of counterfeiting
              the Great Seal or the current money of the State wherever
              committed. Provided that no foreigner may be tried for an offence
              to which the law of the Republic applies solely by virtue of this
              Subsection unless he has been arrested within the territory of the
              Republic or has been extradited to it
            </p>
          </section>

          <section id="death" className={styles.section}>
            <h2 className={styles.sectionTitle}>A: Death</h2>

            <div id="section1" className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Section 1: Content</h3>
              <p style={{ whiteSpace: "pre-wrap" }}>
                {`(1) Whoever, with intent to commit a feicriy defined by Sections 77
112 and 114, or to hinder the operations of the forces of order against those
committing any such felony forms an armed band, or holds any office or
command in it or joins in such band's commission of or attempt to commit
such felony shall be punished with imprisonment for life.

(2) Any other member of such band shall be punished with
imprisonment for from 10 (ten) to (twenty) years.

(3) For the purposes of this Section an armed band shall mean any

gathering of 5 (five) or more persons of whom any one bears any arm, open
or concealed.

(4) The provisions of Section 95 (5) of this Code shall apply to this
Section.`}
              </p>
            </div>

            <div id="section2" className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Section 2: Content</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                ipsum ex. Lorem ipsum dolor sit amet, consectetur adipiscing
                elit. Aliquam ipsum ex, bibendum nec facilisis ac, tempus non
                arcu. Nulla at consequat nisl. Duis laoreet quis leo non mollis.
              </p>
            </div>
          </section>

          {/* Tags Section */}
          <section id="tags" className={styles.tagsSection}>
            <h3 className={styles.tagsTitle}>Chapter Tags</h3>
            <div className={styles.tagsContainer}>
              {tags.map((tag, index) => (
                <span key={index} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>

      <aside className={clsx(styles.tocSidebar, "hidden lg:block")}>
        <div className={styles.tocContainer}>
          <h3 className={styles.tocTitle}>Table of Contents</h3>
          <ul className={styles.tocList}>
            <li>
              <button>Introduction</button>
            </li>
            <li>
              <button>A: Death</button>
            </li>
            <li>
              <button>Section 1: Content</button>
            </li>
            <li>
              <button>Section 2: Content</button>
            </li>
            <li>
              <button>Tags</button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default ChapterTemplate;
