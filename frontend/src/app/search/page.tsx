"use client";

// Have to do no results page

import React, { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search, SidebarClose, X } from "lucide-react";
import styles from "./SearchPage.module.css";
import clsx from "clsx";
import {
  initialFilterState,
  books,
  severities,
  legislation,
  parts,
  entities,
  actions,
  intentLevels,
} from "@/data/constants";
import Header from "@/components/ui/layout/Header/HeaderLanding";

interface FilterProps {
  id: string;
  label: string;
  isOpen: boolean;
  onToggle: (id: string) => void;
  activeCount: number;
  children: React.ReactNode;
}

type RangeInputProps = {
  minValue: number;
  maxValue: number;
  onMinChange: (value: number) => void;
  onMaxChange: (value: number) => void;
  placeholder?: {
    min: string;
    max: string;
  };
};
type CheckboxOptionProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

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

const FilterGroup = ({
  id,
  label,
  isOpen,
  onToggle,
  activeCount,
  children,
}: FilterProps) => (
  <div className={styles.filterGroup}>
    <div className={styles.filterHeader} onClick={() => onToggle(id)}>
      <div>
        <span className={styles.filterLabel}>{label}</span>
        {activeCount > 0 && (
          <span className={styles.filterCount}>({activeCount})</span>
        )}
      </div>
      <ChevronDown
        size={16}
        className={`${styles.filterChevron} ${
          isOpen ? styles.filterChevronOpen : ""
        }`}
      />
    </div>
    <div
      className={`${styles.filterContent} ${
        isOpen ? styles.filterContentOpen : "max-h-0"
      }`}
    >
      <div className={styles.filterOptions}>{children}</div>
    </div>
  </div>
);

const CheckboxOption = ({ label, checked, onChange }: CheckboxOptionProps) => (
  <div className={styles.filterOption} onClick={onChange}>
    <div
      className={`${styles.filterCheckbox} ${
        checked ? styles.filterCheckboxChecked : "border-gray-300"
      }`}
    >
      {checked && <span className={styles.filterCheckmark}>✓</span>}
    </div>
    <span className={styles.filterOptionLabel}>{label}</span>
  </div>
);

const RangeInput = ({
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
  placeholder = { min: "Min", max: "Max" },
}: RangeInputProps) => (
  <div className={styles.filterOptions}>
    <span className={styles.rangeLabel}>Minimum - Maximum</span>
    <div className={styles.rangeInputs}>
      <input
        type="number"
        value={minValue || ""}
        onChange={(e) => onMinChange(parseInt(e.target.value) || 0)}
        placeholder={placeholder.min}
        className={styles.filterInput}
      />
      <input
        type="number"
        value={maxValue || ""}
        onChange={(e) => onMaxChange(parseInt(e.target.value) || 0)}
        placeholder={placeholder.max}
        className={styles.filterInput}
      />
    </div>
  </div>
);

export default function LegalSearchPage() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isLoading] = useState(false);
  const [filters, setFilters] = useState(initialFilterState);
  const [searchQuery, setSearchQuery] = useState("assault");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    book: true,
    chapter: false,
    part: false,
    offense: false,
    has_fine: false,
    minimum_fine: false,
    maximum_fine: false,
    has_imprisonment: false,
    min_imprisonment: false,
    max_imprisonment: false,
    entity_involved: false,
    action_type: false,
    intent: false,
  });

  useEffect(() => {});

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = (
    key: string,
    value: string | number | boolean
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  const activeFiltersCount = useMemo(
    () => Object.values(filters).filter((v) => v !== "" && v !== 0).length,
    [filters]
  );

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

  return isLoading ? (
    <p>Loading</p>
  ) : (
    <div>
      <Header
        isHeaderSticky={true}
        options={undefined}
        addCustomSidebar={true}
        isCustomSidebarOpen={isSidebarVisible}
        setIsCustomSidebarOpen={setIsSidebarVisible}
      />
      <div className={styles.container}>
        {/* Sidebar with Filters */}

        {isSidebarVisible && (
          <aside className={styles.sidebar}>
            <h1 className={styles.headerTitleSidebar}>Filters</h1>
            {/* Filter Controls */}
            <menu className={styles.sidebarControls}>
              <button className={styles.resetButton} onClick={resetFilters}>
                Reset Filters{" "}
                {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>
              <button className={styles.resetButton} onClick={resetFilters}>
                Apply Filters{" "}
                {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>
            </menu>
            {/* Filters */}
            <div className={styles.filtersContainer}>
              {/* Book Filter */}
              <FilterGroup
                id="book"
                label="Book"
                isOpen={openSections.book}
                onToggle={toggleSection}
                activeCount={filters.book ? 1 : 0}
              >
                {books.map((book) => (
                  <CheckboxOption
                    key={book}
                    label={book}
                    checked={filters.book === book}
                    onChange={() =>
                      handleFilterChange(
                        "book",
                        filters.book === book ? "" : book
                      )
                    }
                  />
                ))}
              </FilterGroup>

              {/* Part Filter */}
              <FilterGroup
                id="part"
                label="Part"
                isOpen={openSections.part}
                onToggle={toggleSection}
                activeCount={filters.part ? 1 : 0}
              >
                {parts.map((part) => (
                  <CheckboxOption
                    key={part}
                    label={part}
                    checked={filters.part === part}
                    onChange={() =>
                      handleFilterChange(
                        "part",
                        filters.part === part ? "" : part
                      )
                    }
                  />
                ))}
              </FilterGroup>

              {/* Chapter Filter */}
              <FilterGroup
                id="chapter"
                label="Chapter"
                isOpen={openSections.chapter}
                onToggle={toggleSection}
                activeCount={filters.chapter ? 1 : 0}
              >
                <input
                  type="text"
                  value={filters.chapter}
                  onChange={(e) =>
                    handleFilterChange("chapter", e.target.value)
                  }
                  placeholder="e.g., Chapter 5"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </FilterGroup>

              {/* Offense Severity */}
              <FilterGroup
                id="offense"
                label="Offense Severity"
                isOpen={openSections.offense}
                onToggle={toggleSection}
                activeCount={filters.offense ? 1 : 0}
              >
                {severities.map((severity) => (
                  <CheckboxOption
                    key={severity}
                    label={severity}
                    checked={filters.offense === severity}
                    onChange={() =>
                      handleFilterChange(
                        "offense",
                        filters.offense === severity ? "" : severity
                      )
                    }
                  />
                ))}
              </FilterGroup>

              {/* Has Fine */}
              <FilterGroup
                id="hasFine"
                label="Has Fine"
                isOpen={openSections.hasFine}
                onToggle={toggleSection}
                activeCount={filters.has_fine ? 1 : 0}
              >
                <CheckboxOption
                  label="Only show offenses with fines"
                  checked={filters.has_fine}
                  onChange={() =>
                    handleFilterChange("hasFine", !filters.has_fine)
                  }
                />
              </FilterGroup>

              {/* Fine Range */}
              <FilterGroup
                id="fine"
                label="Fine Range"
                isOpen={openSections.fine}
                onToggle={toggleSection}
                activeCount={
                  filters.minimum_fine || filters.maximum_fine ? 1 : 0
                }
              >
                <RangeInput
                  minValue={filters.minimum_fine}
                  maxValue={filters.maximum_fine}
                  onMinChange={(v) => handleFilterChange("minimum_fine", v)}
                  onMaxChange={(v) => handleFilterChange("maximum_fine", v)}
                />
              </FilterGroup>

              {/* Has Imprisonment */}
              <FilterGroup
                id="hasImprisonment"
                label="Has Imprisonment"
                isOpen={openSections.hasImprisonment}
                onToggle={toggleSection}
                activeCount={filters.has_imprisonment ? 1 : 0}
              >
                <CheckboxOption
                  label="Only show offenses with imprisonment"
                  checked={filters.has_imprisonment}
                  onChange={() =>
                    handleFilterChange(
                      "hasImprisonment",
                      !filters.has_imprisonment
                    )
                  }
                />
              </FilterGroup>

              {/* Imprisonment Range */}
              <FilterGroup
                id="imprisonment"
                label="Imprisonment Range (years)"
                isOpen={openSections.imprisonment}
                onToggle={toggleSection}
                activeCount={
                  filters.min_imprisonment || filters.max_imprisonment ? 1 : 0
                }
              >
                <RangeInput
                  minValue={filters.min_imprisonment}
                  maxValue={filters.max_imprisonment}
                  onMinChange={(v) =>
                    handleFilterChange("minimum_imprisonment", v)
                  }
                  onMaxChange={(v) =>
                    handleFilterChange("maximum_imprisonment", v)
                  }
                />
              </FilterGroup>

              {/* Entity Involved */}
              <FilterGroup
                id="entity"
                label="Entity Involved"
                isOpen={openSections.entity}
                onToggle={toggleSection}
                activeCount={filters.entity_involved ? 1 : 0}
              >
                {entities.map((entity) => (
                  <CheckboxOption
                    key={entity}
                    label={entity}
                    checked={filters.entity_involved === entity}
                    onChange={() =>
                      handleFilterChange(
                        "entity",
                        filters.entity_involved === entity ? "" : entity
                      )
                    }
                  />
                ))}
              </FilterGroup>

              {/* Action Type */}
              <FilterGroup
                id="actionType"
                label="Action Type"
                isOpen={openSections.actionType}
                onToggle={toggleSection}
                activeCount={filters.action_type ? 1 : 0}
              >
                {actions.map((type) => (
                  <CheckboxOption
                    key={type}
                    label={type}
                    checked={filters.action_type === type}
                    onChange={() =>
                      handleFilterChange(
                        "actionType",
                        filters.action_type === type ? "" : type
                      )
                    }
                  />
                ))}
              </FilterGroup>

              {/* Intent */}
              <FilterGroup
                id="intent"
                label="Intent"
                isOpen={openSections.intent}
                onToggle={toggleSection}
                activeCount={filters.intent ? 1 : 0}
              >
                {intentLevels.map((intent) => (
                  <CheckboxOption
                    key={intent}
                    label={intent}
                    checked={filters.intent === intent}
                    onChange={() =>
                      handleFilterChange(
                        "intent",
                        filters.intent === intent ? "" : intent
                      )
                    }
                  />
                ))}
              </FilterGroup>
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
