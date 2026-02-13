"use client";

// To do - Caching,

import clsx from "clsx";
import styles from "./page.module.css";
import { usePathname, useRouter } from "next/navigation";
import React, { Fragment, useEffect, useState } from "react";
import { Chapter, ChaptersResponse, TocChapter } from "@/types/types";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { determineNavigationUrls, isUrlValid } from "@/utils/determineNextUrl";
import Link from "next/link";

const routeProcessing = (route: string) => {
  const match = route.match(/book-(\d+)\/part-(\d+)\/chapter-(\d+)/);
  let result = [-1, -1, -1];
  if (match) {
    const [, bookId, partId, chapId] = match;
    result = [parseInt(bookId), parseInt(partId), parseInt(chapId)];
  }
  return result;
};

const ChapterTemplate = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [selectedBook, selectedPart, selectedChapter] =
    routeProcessing(pathname);
  const [chapters, setChapter] = useState<Chapter[] | null>(null);
  const [toc, setToc] = useState<TocChapter[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Add more robust validation
  const isValid = isUrlValid([selectedBook, selectedPart, selectedChapter]);

  if (isValid.status == false) {
    router.push("/not-found");
    return null;
  }

  // Fetch next route
  const data = determineNavigationUrls(pathname);

  const fetchChapter = () => {
    (async () => {
      setIsLoading(true);
      setError(null);

      const url = `${process.env.NEXT_PUBLIC_API_LOCAL}/sections`;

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
        setChapter(result.chapter);
        setToc(result.toc);
      } catch (error) {
        console.error(error);
        setError(
          error instanceof Error ? error.message : "Failed to load chapter",
        );
      } finally {
        setIsLoading(false);
      }
    })();
  };

  // Fetch chapter
  useEffect(() => {
    fetchChapter();
  }, [selectedBook, selectedPart, selectedChapter]);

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
          <button onClick={() => fetchChapter()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Main content */}
      <article className={styles.chapter}>
        <header className={styles.header}>
          <nav className={styles.breadcrumb}>
            <p>
              <Home width={16} /> / Penal / Book {selectedBook} / Part{" "}
              {selectedPart} / Chapter {selectedChapter}
            </p>
          </nav>
          <h1 className={styles.title}>
            Chapter {selectedChapter}: {chapters?.[0].chapter_title}
          </h1>
        </header>

        <div className={styles.content}>
          {/* Render sections */}
          <section className={styles.section}>
            {chapters?.map((chapter, index) => (
              <Fragment key={index}>
                {chapter.sub_chapter && (
                  <h2
                    className={clsx(styles.sectionTitle, styles.scrollOffset)}
                    id={`sub-chapter-${chapter.sub_chapter}`}
                    key={`sub-chapter-${chapter.sub_chapter}`}
                  >
                    {chapter.sub_chapter} : {chapter.subchapter_title}
                  </h2>
                )}
                {/* Section heading e.g Section 131 */}
                {chapter.sections.map((data, sIndex) => (
                  <article
                    id={`section-${data.section_num}`}
                    className={styles.subsection}
                    key={`section-${sIndex}`}
                  >
                    <h3 className={styles.subsectionTitle}>
                      Section {data.section_num}: {data.section_title}
                    </h3>
                    <p className={styles.sectionDescription}>
                      {data.description}
                    </p>

                    {/* render sub section if exists */}
                    {data.sub_section && (
                      <article className={styles.subsection}>
                        <h3 className={styles.subsectionTitle}>
                          Section {data.section_num} - {data.sub_section}:{" "}
                          {data.subsection_title}
                        </h3>
                        <p className={styles.sectionDescription}>
                          {data.sub_description}
                        </p>
                      </article>
                    )}
                  </article>
                ))}
              </Fragment>
            ))}

            {/* Navigation button */}
            <nav aria-label="Chapter navigation" className={styles.chapterNav}>
              <Link href={`/penal/${data?.previousUrlData}`}>
                <button
                  className={styles.navButton}
                  disabled={
                    selectedChapter === 1 || data?.previousUrlData === null
                  } // Disable if on first chapter
                  aria-label="Go to previous chapter"
                >
                  <ChevronLeft className={styles.navIcon} />
                  Previous
                </button>
              </Link>

              <Link href={`/penal/${data?.nextUrlData}`}>
                <button
                  className={styles.navButton}
                  aria-label="Go to next chapter"
                >
                  Next
                  <ChevronRight className={styles.navIcon} />
                </button>
              </Link>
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

      {/* Table of Contents */}
      <aside className={clsx(styles.tocSidebar)}>
        <h3 className={styles.tocTitle}>Table of Contents</h3>
        <ul className={styles.tocList}>
          {toc?.map((data, index) => (
            <li key={index}>
              {data.sub_chapter && (
                <Link
                  className={clsx("scroll-smooth")}
                  key={`sub-chapter-${data.sub_chapter}`}
                  href={`#sub-chapter-${data.sub_chapter}`}
                >
                  {data.sub_chapter}: {data.subchapter_title}
                </Link>
              )}
              <ul>
                {data.sections.map((section, sectionIndex) => (
                  <Link
                    className={"scroll-smooth"}
                    key={sectionIndex}
                    href={`#section-${section.section_num}`}
                  >
                    <li className={clsx()} onClick={() => {}}>
                      Section {section.section_num}: {section.section_title}
                    </li>
                  </Link>
                ))}
              </ul>
            </li>
          ))}
          <Link href="#tags">
            <li>Tags</li>
          </Link>
        </ul>
      </aside>
    </div>
  );
};

export default ChapterTemplate;
