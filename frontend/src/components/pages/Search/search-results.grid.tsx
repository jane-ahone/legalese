// Have to do no results page

"use client";

import React, { use, useMemo, useState } from "react";
import styles from "./SearchPage.module.css";
import clsx from "clsx";
import { legislation } from "@/data/constants";
import SearchResultCard from "@/components/ui/Card/search-results.card";
import PageControls from "@/components/ui/Pagination/page-controls.component";
import { useSearchParams } from "next/navigation";
import { SearchResults } from "@/types/types";
import NoResults from "./not-found.page";

const mockResults = [
  {
    id: 1,
    title: "Article 123",
    subtitle: "Assault in the First Degree",
    book: "Book 2",
    chapter: "Chapter 5",
    severity: "Felony",
    category: "Violence",
    description:
      "A person commits assault in the first degree when they intentionally cause serious physical injury to another person by means of a deadly weapon or dangerous instrument.",
    fine: "$5,000 - $10,000",
    prison: "5-15 years",
  },
  {
    id: 2,
    title: "Article 245",
    subtitle: "Grand Larceny",
    book: "Book 2",
    chapter: "Chapter 8",
    severity: "Felony",
    category: "Property Offence",
    description:
      "Theft of property exceeding $1,000 in value constitutes grand larceny. This includes taking property from another person without consent with intent to deprive.",
    fine: "$2,000 - $5,000",
    prison: "1-7 years",
  },
  {
    id: 3,
    title: "Article 89",
    subtitle: "Disorderly Conduct",
    book: "Book 2",
    chapter: "Chapter 3",
    severity: "Misdemeanor",
    category: "Public Order",
    description:
      "Engaging in violent, tumultuous, or threatening behavior in a public place with intent to cause public inconvenience, annoyance, or alarm.",
    fine: "$500 - $1,000",
    prison: "Up to 90 days",
  },
  {
    id: 4,
    title: "Article 156",
    subtitle: "Embezzlement",
    book: "Book 2",
    chapter: "Chapter 6",
    severity: "Felony",
    category: "Financial Crimes",
    description:
      "The fraudulent appropriation of property by a person to whom it has been entrusted, typically by an employee or fiduciary.",
    fine: "$3,000 - $7,500",
    prison: "2-10 years",
  },
  {
    id: 5,
    title: "Article 203",
    subtitle: "Obstruction of Justice",
    book: "Book 2",
    chapter: "Chapter 9",
    severity: "Felony",
    category: "Public Order",
    description:
      "Knowingly and intentionally obstructing, impeding, or interfering with the administration of law or other governmental function.",
    fine: "$1,500 - $5,000",
    prison: "1-5 years",
  },
  {
    id: 6,
    title: "Article 78",
    subtitle: "Criminal Trespass",
    book: "Book 2",
    chapter: "Chapter 2",
    severity: "Misdemeanor",
    category: "Property Offence",
    description:
      "Entering or remaining unlawfully in or upon premises when notified not to enter or remain, or when not licensed or privileged to do so.",
    fine: "$250 - $750",
    prison: "Up to 6 months",
  },
];

interface Props {
  data: Promise<SearchResults | null>;
}

export default function SearchResultGrid({ data }: Props) {
  const searchResults = use(data);

  if (searchResults === null) {
    throw new Error("Errr fetching results");
  }

  console.log(searchResults);
  const searchParams = useSearchParams();

  const [activeCategory, setActiveCategory] = useState("All");

  const search = Object.fromEntries(
    [...searchParams.keys()].map((key) => {
      const values = searchParams.getAll(key);
      return [key, values.length === 1 ? values[0] : values];
    }),
  );

  console.log("Search results", search);

  // Pagination
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(mockResults.length / itemsPerPage);

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return searchResults.cb.slice(start, start + itemsPerPage);
  }, [currentPage]);

  return searchResults.cb.length > 0 ? (
    <>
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

      {/* Results Section */}
      <div className={styles.resultsSection}>
        <div className={styles.resultsGrid}>
          {currentItems.map((result) => (
            <SearchResultCard key={result.bookId} searchResult={result} />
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
