"use client";

// Have to do no results page

import React, { useMemo, useState } from "react";
import { ChevronDown, Newspaper, Search, SidebarClose, X } from "lucide-react";
import styles from "./SearchPage.module.css";
import clsx from "clsx";
import {
  initialFilterState,
  books,
  severities,
  entities,
  actions,
  intentLevels,
  legislation,
  parts,
} from "@/data/constants";
import Header from "@/components/organisms/layout/Headers/CategoryHeader/header";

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

export default function LegalSearchPage() {
  const [test, setTest] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [filters, setFilters] = useState(initialFilterState);
  const [searchQuery, setSearchQuery] = useState("assault");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    book: true,
    chapter: false,
    part: false,
    offense: false,
    entity: false,
    action: false,
    intent: false,
    fine: false,
    prison: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  console.log(test);

  // Pagination logic
  const itemsPerPage = 9;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(mockResults.length / itemsPerPage);

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return mockResults.slice(start, start + itemsPerPage);
  }, [currentPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleFilterChange = (key: string, value: string | number) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  const activeFiltersCount = Object.values(filters).filter(
    (v) => v !== "" && v !== 0
  ).length;

  return (
    <div style={{ padding: "2rem" }}>
      <Header setIsOpen={setTest} className={styles.modifyHeader} />
      <div className={styles.container}>
        {/* Sidebar with Filters */}

        {isSidebarVisible && (
          <aside className={styles.sidebar}>
            {/* Filters */}
            <div className={styles.filtersContainer}>
              {/* Book Filter */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("book")}
                >
                  <div>
                    <span className={styles.filterLabel}>Book</span>
                    {filters.book && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.book ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.book ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {books.map((book) => (
                      <div
                        key={book}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "book",
                            filters.book === book ? "" : book
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.book === book
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.book === book && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>{book}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Part Filter */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("book")}
                >
                  <div>
                    <span className={styles.filterLabel}>Part</span>
                    {filters.part && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.book ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.book ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {parts.map((part) => (
                      <div
                        key={part}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "part",
                            filters.part === part ? "" : part
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.part === part
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.part === part && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>{part}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chapter Filter (Text Input) */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("chapter")}
                >
                  <div>
                    <span className={styles.filterLabel}>Chapter</span>
                    {filters.chapter && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.chapter ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.chapter ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    <input
                      className={styles.filterInput}
                      type="text"
                      value={filters.chapter}
                      onChange={(e) =>
                        handleFilterChange("chapter", e.target.value)
                      }
                      placeholder="e.g., Chapter 5"
                    />
                  </div>
                </div>
              </div>

              {/* Offense Severity */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("offense")}
                >
                  <div>
                    <span className={styles.filterLabel}>Offense Severity</span>
                    {filters.offense && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.offense ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.offense ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {severities.map((severity) => (
                      <div
                        key={severity}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "offense",
                            filters.offense === severity ? "" : severity
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.offense === severity
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.offense === severity && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>
                          {severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Has Fine */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("offense")}
                >
                  <div>
                    <span className={styles.filterLabel}>Offense Severity</span>
                    {filters.offense && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.offense ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.offense ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {severities.map((severity) => (
                      <div
                        key={severity}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "offense",
                            filters.offense === severity ? "" : severity
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.offense === severity
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.offense === severity && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>
                          {severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Fine Range */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("fine")}
                >
                  <div>
                    <span className={styles.filterLabel}>Fine Range</span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.fine ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.fine ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    <span className={styles.rangeLabel}>Minimum - Maximum</span>
                    <div className={styles.rangeInputs}>
                      <input
                        className={styles.filterInput}
                        type="number"
                        value={filters.minimum_fine || ""}
                        onChange={(e) =>
                          handleFilterChange(
                            "minimum_fine",
                            parseInt(e.target.value) || 0
                          )
                        }
                        placeholder="Min"
                      />
                      <input
                        className={styles.filterInput}
                        type="number"
                        value={filters.maximum_fine || ""}
                        onChange={(e) =>
                          handleFilterChange(
                            "maximum_fine",
                            parseInt(e.target.value) || 0
                          )
                        }
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Has Imprisonment */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("offense")}
                >
                  <div>
                    <span className={styles.filterLabel}>Offense Severity</span>
                    {filters.offense && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.offense ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.offense ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {severities.map((severity) => (
                      <div
                        key={severity}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "offense",
                            filters.offense === severity ? "" : severity
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.offense === severity
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.offense === severity && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>
                          {severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Imprisonment Range */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("fine")}
                >
                  <div>
                    <span className={styles.filterLabel}>Fine Range</span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.fine ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.fine ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    <span className={styles.rangeLabel}>Minimum - Maximum</span>
                    <div className={styles.rangeInputs}>
                      <input
                        className={styles.filterInput}
                        type="number"
                        value={filters.minimum_fine || ""}
                        onChange={(e) =>
                          handleFilterChange(
                            "minimum_fine",
                            parseInt(e.target.value) || 0
                          )
                        }
                        placeholder="Min"
                      />
                      <input
                        className={styles.filterInput}
                        type="number"
                        value={filters.maximum_fine || ""}
                        onChange={(e) =>
                          handleFilterChange(
                            "maximum_fine",
                            parseInt(e.target.value) || 0
                          )
                        }
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Entity Involved*/}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("offense")}
                >
                  <div>
                    <span className={styles.filterLabel}>Offense Severity</span>
                    {filters.offense && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.offense ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.offense ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {severities.map((severity) => (
                      <div
                        key={severity}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "offense",
                            filters.offense === severity ? "" : severity
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.offense === severity
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.offense === severity && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>
                          {severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Type */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("offense")}
                >
                  <div>
                    <span className={styles.filterLabel}>Offense Severity</span>
                    {filters.offense && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.offense ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.offense ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {severities.map((severity) => (
                      <div
                        key={severity}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "offense",
                            filters.offense === severity ? "" : severity
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.offense === severity
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.offense === severity && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>
                          {severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Intent */}
              <div className={styles.filterGroup}>
                <div
                  className={styles.filterHeader}
                  onClick={() => toggleSection("offense")}
                >
                  <div>
                    <span className={styles.filterLabel}>Offense Severity</span>
                    {filters.offense && (
                      <span className={styles.filterCount}>(1)</span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.filterChevron} ${
                      openSections.offense ? styles.filterChevronOpen : ""
                    }`}
                  />
                </div>
                <div
                  className={`${styles.filterContent} ${
                    openSections.offense ? styles.filterContentOpen : ""
                  }`}
                >
                  <div className={styles.filterOptions}>
                    {severities.map((severity) => (
                      <div
                        key={severity}
                        className={styles.filterOption}
                        onClick={() =>
                          handleFilterChange(
                            "offense",
                            filters.offense === severity ? "" : severity
                          )
                        }
                      >
                        <div
                          className={`${styles.filterCheckbox} ${
                            filters.offense === severity
                              ? styles.filterCheckboxChecked
                              : ""
                          }`}
                        >
                          {filters.offense === severity && (
                            <span className={styles.filterCheckmark}>✓</span>
                          )}
                        </div>
                        <span className={styles.filterOptionLabel}>
                          {severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Controls */}
            <div className={styles.profileSection}>
              <button className={styles.resetButton} onClick={resetFilters}>
                Reset Filters{" "}
                {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>
              <button className={styles.resetButton} onClick={resetFilters}>
                Apply Filters{" "}
                {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className={styles.mainContent}>
          {/* Header */}
          <header className={styles.header}>
            <div className={styles.headerTop}>
              <h1 className={styles.headerTitle}>
                <SidebarClose
                  size={20}
                  className="cursor-pointer"
                  onClick={() => setIsSidebarVisible((prev) => !prev)}
                />
                Search Results for &quot;Assault&quot;
              </h1>
              <p className={styles.headerSubtitle}>Found 36 results</p>
            </div>

            <div className={styles.searchWrapper}>
              <Search size={18} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, chapters, or keywords..."
              />
              {searchQuery && (
                <button
                  className={styles.clearButton}
                  onClick={() => setSearchQuery("")}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </header>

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
                <article key={result.id} className={styles.resultCard}>
                  <div className={styles.resultHeader}>
                    <div className={styles.resultBadge}>
                      {result.book} · {result.chapter}
                    </div>

                    <h3 className={styles.resultTitle}>{result.title}</h3>

                    <div className={styles.resultSubtitle}>
                      {result.subtitle}
                    </div>
                  </div>

                  <p className={styles.resultDescription}>
                    {result.description}
                  </p>

                  <div className={styles.resultDetails}>
                    <div className={styles.detailRow}>
                      <span className={styles.detailLabel}>Fine:</span>
                      <span className={styles.detailValue}>{result.fine}</span>
                    </div>
                    <div className={styles.detailRow}>
                      <span className={styles.detailLabel}>Prison:</span>
                      <span className={styles.detailValue}>
                        {result.prison}
                      </span>
                    </div>
                  </div>

                  <div className={styles.resultActions}>
                    <button className={styles.actionButtonPrimary}>View</button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination - Make sticky footer */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                {/* First and Prev */}
                <button
                  onClick={() => goToPage(1)}
                  disabled={currentPage === 1}
                  className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
                >
                  «
                </button>
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
                >
                  ‹
                </button>

                {/* Page numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (page) =>
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                  )
                  .map((page, i, arr) => (
                    <React.Fragment key={page}>
                      {i > 0 && arr[i - 1] !== page - 1 && (
                        <span className="px-1">…</span>
                      )}
                      <button
                        onClick={() => goToPage(page)}
                        className={`w-8 h-8 rounded-full ${
                          currentPage === page
                            ? "bg-[#4a2c5e] text-white"
                            : "hover:bg-gray-200"
                        }`}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  ))}

                {/* Next and Last */}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
                >
                  ›
                </button>
                <button
                  onClick={() => goToPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
                >
                  »
                </button>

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
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
