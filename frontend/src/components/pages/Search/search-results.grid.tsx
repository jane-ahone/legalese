"use client";

import { use, useEffect, useMemo, useRef, useState } from "react";
import styles from "./search-results.module.css";
import clsx from "clsx";
import { legislation } from "@/data/constants";
import SearchResultCard from "@/components/ui/Card/search-results.card";
import PageControls from "@/components/ui/Pagination/page-controls.component";
import { SearchResults } from "@/types/types";
import NoResults from "./not-found.page";

// const mockResults = [
//   {
//     id: 1,
//     title: "Article 123",
//     subtitle: "Assault in the First Degree",
//     book: "Book 2",
//     chapter: "Chapter 5",
//     severity: "Felony",
//     category: "Violence",
//     description:
//       "A person commits assault in the first degree when they intentionally cause serious physical injury to another person by means of a deadly weapon or dangerous instrument.",
//     fine: "$5,000 - $10,000",
//     prison: "5-15 years",
//   },
//   {
//     id: 2,
//     title: "Article 245",
//     subtitle: "Grand Larceny",
//     book: "Book 2",
//     chapter: "Chapter 8",
//     severity: "Felony",
//     category: "Property Offence",
//     description:
//       "Theft of property exceeding $1,000 in value constitutes grand larceny. This includes taking property from another person without consent with intent to deprive.",
//     fine: "$2,000 - $5,000",
//     prison: "1-7 years",
//   },
//   {
//     id: 3,
//     title: "Article 89",
//     subtitle: "Disorderly Conduct",
//     book: "Book 2",
//     chapter: "Chapter 3",
//     severity: "Misdemeanor",
//     category: "Public Order",
//     description:
//       "Engaging in violent, tumultuous, or threatening behavior in a public place with intent to cause public inconvenience, annoyance, or alarm.",
//     fine: "$500 - $1,000",
//     prison: "Up to 90 days",
//   },
//   {
//     id: 4,
//     title: "Article 156",
//     subtitle: "Embezzlement",
//     book: "Book 2",
//     chapter: "Chapter 6",
//     severity: "Felony",
//     category: "Financial Crimes",
//     description:
//       "The fraudulent appropriation of property by a person to whom it has been entrusted, typically by an employee or fiduciary.",
//     fine: "$3,000 - $7,500",
//     prison: "2-10 years",
//   },
//   {
//     id: 5,
//     title: "Article 203",
//     subtitle: "Obstruction of Justice",
//     book: "Book 2",
//     chapter: "Chapter 9",
//     severity: "Felony",
//     category: "Public Order",
//     description:
//       "Knowingly and intentionally obstructing, impeding, or interfering with the administration of law or other governmental function.",
//     fine: "$1,500 - $5,000",
//     prison: "1-5 years",
//   },
//   {
//     id: 6,
//     title: "Article 78",
//     subtitle: "Criminal Trespass",
//     book: "Book 2",
//     chapter: "Chapter 2",
//     severity: "Misdemeanor",
//     category: "Property Offence",
//     description:
//       "Entering or remaining unlawfully in or upon premises when notified not to enter or remain, or when not licensed or privileged to do so.",
//     fine: "$250 - $750",
//     prison: "Up to 6 months",
//   },
// ];

interface Props {
  data: Promise<SearchResults | null>;
  searchQuery: string;
}

export default function SearchResultGrid({ data, searchQuery }: Props) {
  const searchResults = use(data);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  if (searchResults === null) {
    throw new Error("Errr fetching results");
  }

  // Pagination
  const itemsPerPage = 9;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(searchResults.cb.length / itemsPerPage);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return searchResults.cb.slice(start, start + itemsPerPage);
  }, [currentPage, searchResults, itemsPerPage]);

  useEffect(() => {
    window.scrollTo({ top: 130, behavior: "smooth" });
  }, [currentPage]);

  return searchResults.cb.length > 0 ? (
    <>
      <div className={styles.header}>
        <div
          ref={resultsRef}
          className={clsx(
            "flex items-center justify-between",
            styles.headerTop,
          )}
        >
          <h1 className={styles.headerTitle}>
            Search Results for &quot;{searchQuery}&quot;
          </h1>
          <p className={styles.headerSubtitle}>
            Found {searchResults.cb.length} results
          </p>
        </div>
      </div>
      {/* Category Pills */}
      <div className={styles.categoryBar}>
        <div className={styles.categoryPills}>
          {legislation.map((category) => (
            <button
              key={category}
              className={clsx(styles.categoryPill, {
                [styles.categoryPillActive]: activeCategory === category,
              })}
              onClick={() => setActiveCategory(category)}
            >
              {category} (0)
            </button>
          ))}
        </div>
      </div>
      {/* Page dropdown */}
      <div className="ml-4 flex items-center text-gray-600">
        Page
        <select
          value={currentPage}
          onChange={(e) => goToPage(Number(e.target.value))}
          className="mx-2 border rounded px-2 py-1"
        >
          {Array.from({ length: totalPages }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        of {totalPages}
      </div>
      {/* Results Section */}
      <div className={styles.resultsSection}>
        <div className={styles.resultsGrid}>
          {currentItems.map((result) => (
            <SearchResultCard key={result.sectionNum} searchResult={result} />
          ))}
        </div>

        {/* Pagination - Make sticky footer */}
        <PageControls
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </>
  ) : (
    <NoResults searchQuery="Living Life" />
  );
}
