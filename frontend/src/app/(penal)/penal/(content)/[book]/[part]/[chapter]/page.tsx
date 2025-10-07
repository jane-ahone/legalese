"use client";

// To do - Caching, Add a Next and Previous button

import clsx from "clsx";
import styles from "./ChapterTemplate.module.css";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChaptersResponse } from "@/types/types";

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
  const [chapters, setChapter] = useState<ChaptersResponse | null>(null);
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

        const result: ChaptersResponse = await response.json();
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
  }, [selectedBook, selectedPart, selectedChapter]); // Refetches when route changes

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
          <h1 className={styles.title}>
            Chapter {selectedChapter}: {chapters?.[0].chapter_title}
          </h1>
        </header>

        <div className={styles.content}>
          <section id="introduction" className={styles.section}>
            <p className={styles.lead}>summary</p>
          </section>

          {/* Render sub-chapter */}
          <section id="death" className={styles.section}>
            {chapters?.map((chapter, index) => (
              <article key={index}>
                {chapter.sub_chapter && (
                  <h2 className={styles.sectionTitle} key={`chapter-${index}`}>
                    {chapter.sub_chapter} : {chapter.subchapter_title}
                  </h2>
                )}

                {chapter.sections.map((data, sIndex) => (
                  <div
                    id="section2"
                    className={styles.subsection}
                    key={`section-${sIndex}`}
                  >
                    <h3 className={styles.subsectionTitle}>
                      Section {data.section_num}: {data.section_title}
                    </h3>
                    <p style={{ whiteSpace: "pre-wrap" }}>{data.description}</p>

                    {/* render sub section if exists */}
                    {data.sub_section && (
                      <article className={styles.subsection}>
                        <h3 className={styles.subsectionTitle}>
                          Section {data.section_num} - {data.sub_section}:{" "}
                          {data.subsection_title}
                        </h3>
                        <p style={{ whiteSpace: "pre-wrap" }}>
                          {data.sub_description}
                        </p>
                      </article>
                    )}
                  </div>
                ))}
              </article>
            ))}

            <nav aria-label="Chapter navigation" className={styles.chapterNav}>
              <button
                className={styles.navButton}
                onClick={() => {
                  /* Navigate to previous chapter */
                }}
                disabled={selectedChapter === 1} // Disable if on first chapter
                aria-label="Go to previous chapter"
              >
                <svg
                  className={styles.navIcon}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12.5 15L7.5 10L12.5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Previous
              </button>

              <button
                className={styles.navButton}
                onClick={() => {
                  /* Navigate to next chapter */
                }}
                aria-label="Go to next chapter"
              >
                Next
                <svg
                  className={styles.navIcon}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7.5 15L12.5 10L7.5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </nav>
          </section>

          {/* Tags Section */}
          <section id="tags" className={styles.tagsSection}>
            <h3 className={styles.tagsTitle}>Tags</h3>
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
