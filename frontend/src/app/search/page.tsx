"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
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
  const [filters, setFilters] = useState(initialFilterState);
  const [searchQuery, setSearchQuery] = useState("assault");
  const [activeCategory, setActiveCategory] = useState("All");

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
        <aside className={styles.sidebar}>
          {/* Profile Section */}
          <div className={styles.profileSection}>
            <button className={styles.resetButton} onClick={resetFilters}>
              Reset Filters{" "}
              {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
          </div>

          {/* Filters */}
          <div className={styles.filtersContainer}>
            {/* Book */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Book</label>
              <select
                className={styles.filterSelect}
                value={filters.book}
                onChange={(e) => handleFilterChange("book", e.target.value)}
              >
                <option value="">All Books</option>
                {books.map((book) => (
                  <option key={book} value={book}>
                    {book}
                  </option>
                ))}
              </select>
            </div>

            {/* Chapter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Chapter</label>
              <input
                className={styles.filterInput}
                type="text"
                value={filters.chapter}
                onChange={(e) => handleFilterChange("chapter", e.target.value)}
                placeholder="e.g., Chapter 5"
              />
            </div>

            {/* Part */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Part</label>
              <input
                className={styles.filterInput}
                type="text"
                value={filters.part}
                onChange={(e) => handleFilterChange("part", e.target.value)}
                placeholder="e.g., Part 2"
              />
            </div>

            {/* Offense Severity */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Offense Severity</label>
              <select
                className={styles.filterSelect}
                value={filters.offense}
                onChange={(e) => handleFilterChange("offense", e.target.value)}
              >
                <option value="">All Severities</option>
                {severities.map((sev) => (
                  <option key={sev} value={sev}>
                    {sev}
                  </option>
                ))}
              </select>
            </div>

            {/* Entity */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Entity</label>
              <select
                className={styles.filterSelect}
                value={filters.entity_involved}
                onChange={(e) => handleFilterChange("entity", e.target.value)}
              >
                <option value="">All Entities</option>
                {entities.map((entity) => (
                  <option key={entity} value={entity}>
                    {entity}
                  </option>
                ))}
              </select>
            </div>

            {/* Action Type */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Action Type</label>
              <select
                className={styles.filterSelect}
                value={filters.action_type}
                onChange={(e) =>
                  handleFilterChange("action_type", e.target.value)
                }
              >
                <option value="">All Actions</option>
                {actions.map((action) => (
                  <option key={action} value={action}>
                    {action}
                  </option>
                ))}
              </select>
            </div>

            {/* Intent */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Intent Level</label>
              <select
                className={styles.filterSelect}
                value={filters.intent}
                onChange={(e) => handleFilterChange("intent", e.target.value)}
              >
                <option value="">All Intent Levels</option>
                {intentLevels.map((intent) => (
                  <option key={intent} value={intent}>
                    {intent}
                  </option>
                ))}
              </select>
            </div>

            {/* Fine Section */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Fine Range</label>
              <select
                className={styles.filterSelect}
                value={filters.has_fine}
                onChange={(e) => handleFilterChange("has_fine", e.target.value)}
                style={{ marginBottom: "8px" }}
              >
                <option value="">Any</option>
                <option value="yes">Has Fine</option>
                <option value="no">No Fine</option>
              </select>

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

            {/* Prison Section */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Prison Time (years)</label>
              <select
                className={styles.filterSelect}
                value={filters.has_imprisonment}
                onChange={(e) =>
                  handleFilterChange("has_prison", e.target.value)
                }
                style={{ marginBottom: "8px" }}
              >
                <option value="">Any</option>
                <option value="yes">Has Prison Time</option>
                <option value="no">No Prison Time</option>
              </select>

              <div className={styles.rangeInputs}>
                <input
                  className={styles.filterInput}
                  type="number"
                  value={filters.min_imprisonment || ""}
                  onChange={(e) =>
                    handleFilterChange(
                      "minimum_prison",
                      parseInt(e.target.value) || 0
                    )
                  }
                  placeholder="Min"
                />
                <input
                  className={styles.filterInput}
                  type="number"
                  value={filters.max_imprisonment || ""}
                  onChange={(e) =>
                    handleFilterChange(
                      "maximum_prison",
                      parseInt(e.target.value) || 0
                    )
                  }
                  placeholder="Max"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={styles.mainContent}>
          {/* Header */}
          <header className={styles.header}>
            <div className={styles.headerTop}>
              <h1 className={styles.headerTitle}>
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
