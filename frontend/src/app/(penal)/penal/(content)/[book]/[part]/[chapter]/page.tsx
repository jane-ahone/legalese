"use client";

// To do - Caching, Add a Next and Previous button

import clsx from "clsx";
import styles from "./ChapterTemplate.module.css";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Chapter, ChaptersResponse, TocChapter } from "@/types/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { determineNavigationUrls, isUrlValid } from "@/helper/determineNextUrl";
import Link from "next/link";

const routeProcessing = (route: string) => {
  const match = route.match(/book-(\d+)\/part-(\d+)\/chapter-(\d+)/);
  console.log("Match", match);
  let result = [-1, -1, -1];
  if (match) {
    const [, bookId, partId, chapId] = match;
    result = [parseInt(bookId), parseInt(partId), parseInt(chapId)];
  }
  return result;
};

const ChapterTemplate = () => {
  const pathname = usePathname();

  console.log("pathname:", pathname);
  const router = useRouter();

  const [selectedBook, selectedPart, selectedChapter] =
    routeProcessing(pathname);
  const [chapters, setChapter] = useState<Chapter[] | null>(null);
  const [toc, setToc] = useState<TocChapter[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  console.log(selectedBook, selectedPart, selectedChapter);

  // Add more robust validation
  const isValid = isUrlValid([selectedBook, selectedPart, selectedChapter]);
  console.log(isValid);
  if (isValid.status == false) {
    // router.push("/not-found");
    console.log("error");
  }

  // Fetch next route

  const data = determineNavigationUrls(pathname);

  console.log(data);

  // Fetch chapter
  useEffect(() => {
    (async () => {
      // Reset states when starting a new fetch
      setIsLoading(true);
      setError(null);

      const url = `${process.env.NEXT_PUBLIC_BACKEND_URL}/fetch-section`;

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
        setChapter(result.chapter);
        setToc(result.toc);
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
          {/* <section id="introduction" className={styles.section}>
            <p className={styles.lead}>summary</p>
          </section> */}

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

      <aside className={clsx(styles.tocSidebar, "hidden lg:block")}>
        <div className={styles.tocContainer}>
          <h3 className={styles.tocTitle}>Table of Contents</h3>
          <ul className={styles.tocList}>
            {toc?.map((data, index) => (
              <li key={index}>
                {data.sub_chapter && (
                  <button className={clsx(data.sub_chapter)}>
                    {data.sub_chapter}: {data.subchapter_title}
                  </button>
                )}
                <ul>
                  {data.sections.map((section, sectionIndex) => (
                    <li
                      key={sectionIndex}
                      className={clsx()}
                      onClick={() => {}}
                    >
                      Section {section.section_num}: {section.section_title}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li>
              <button onClick={() => {}}>Tags</button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default ChapterTemplate;
