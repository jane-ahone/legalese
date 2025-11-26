"use client";

import { useState, useMemo } from "react";
import styles from "./page.module.css";
import {
  Search,
  Clock,
  ArrowRight,
  Star,
  Scale,
  Book,
  FileText,
} from "lucide-react";

const LegalDocumentSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [selectedSeverity, setSelectedSeverity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  // Sample legal documents data
  const documents = [
    {
      id: 1,
      title: "Article 122 - Theft and Larceny",
      category: "Criminal Law",
      chapter: "Property Crimes",
      severity: "Felony",
      type: "Statute",
      description:
        "Defines the unlawful taking of another person's property with intent to permanently deprive the owner of possession.",
      tags: ["Property", "Theft", "Criminal"],
      path: "Penal Code > Title II > Chapter 5",
      updated: "2 months ago",
      penalty: "1-10 years imprisonment",
    },
    {
      id: 2,
      title: "Article 45 - Freedom of Speech",
      category: "Constitutional Law",
      chapter: "Fundamental Rights",
      severity: "Constitutional",
      type: "Constitutional Article",
      description:
        "Guarantees the right to freedom of expression and prohibits censorship except in cases specified by law.",
      tags: ["Rights", "Freedom", "Speech"],
      path: "Constitution > Chapter III > Section 1",
      updated: "5 years ago",
      penalty: "N/A",
    },
    {
      id: 3,
      title: "Article 189 - Assault and Battery",
      category: "Criminal Law",
      chapter: "Crimes Against Persons",
      severity: "Misdemeanor",
      type: "Statute",
      description:
        "Defines physical assault, battery, and the degrees of harm constituting criminal offense.",
      tags: ["Assault", "Violence", "Criminal"],
      path: "Penal Code > Title III > Chapter 2",
      updated: "1 month ago",
      penalty: "Up to 2 years imprisonment",
    },
    {
      id: 4,
      title: "Article 67 - Right to Privacy",
      category: "Constitutional Law",
      chapter: "Fundamental Rights",
      severity: "Constitutional",
      type: "Constitutional Article",
      description:
        "Protects citizens from unreasonable searches and seizures and guarantees privacy in personal communications.",
      tags: ["Privacy", "Rights", "Protection"],
      path: "Constitution > Chapter III > Section 2",
      updated: "5 years ago",
      penalty: "N/A",
    },
    {
      id: 5,
      title: "Article 234 - First Degree Murder",
      category: "Criminal Law",
      chapter: "Crimes Against Persons",
      severity: "Capital Offense",
      type: "Statute",
      description:
        "Defines premeditated and deliberate killing of another human being with malice aforethought.",
      tags: ["Homicide", "Murder", "Capital Crime"],
      path: "Penal Code > Title III > Chapter 1",
      updated: "3 months ago",
      penalty: "Life imprisonment or death",
    },
    {
      id: 6,
      title: "Article 156 - Fraud and Embezzlement",
      category: "Criminal Law",
      chapter: "Property Crimes",
      severity: "Felony",
      type: "Statute",
      description:
        "Covers fraudulent schemes, misrepresentation, and unlawful appropriation of funds or property.",
      tags: ["Fraud", "Financial", "White Collar"],
      path: "Penal Code > Title II > Chapter 6",
      updated: "6 months ago",
      penalty: "2-15 years imprisonment",
    },
    {
      id: 7,
      title: "Article 12 - Due Process",
      category: "Constitutional Law",
      chapter: "Legal Procedures",
      severity: "Constitutional",
      type: "Constitutional Article",
      description:
        "Guarantees fair treatment through the judicial system and prohibits arbitrary deprivation of life, liberty, or property.",
      tags: ["Process", "Rights", "Procedure"],
      path: "Constitution > Chapter II > Section 3",
      updated: "5 years ago",
      penalty: "N/A",
    },
    {
      id: 8,
      title: "Article 98 - Drug Possession",
      category: "Criminal Law",
      chapter: "Controlled Substances",
      severity: "Misdemeanor",
      type: "Statute",
      description:
        "Criminalizes possession of controlled substances for personal use without valid prescription.",
      tags: ["Drugs", "Possession", "Controlled Substances"],
      path: "Penal Code > Title IV > Chapter 1",
      updated: "4 months ago",
      penalty: "Up to 1 year imprisonment",
    },
  ];

  // Get unique values for filters
  const chapters = useMemo(() => {
    const uniqueChapters = [...new Set(documents.map((doc) => doc.chapter))];
    return uniqueChapters.sort();
  }, []);

  const severities = [
    "Capital Offense",
    "Felony",
    "Misdemeanor",
    "Constitutional",
  ];
  const types = [
    "Statute",
    "Constitutional Article",
    "Regulation",
    "Amendment",
  ];

  // Main category filters
  const filters = [
    { id: "all", label: "All Documents", count: documents.length },
    {
      id: "criminal",
      label: "Criminal Law",
      count: documents.filter((d) => d.category === "Criminal Law").length,
    },
    {
      id: "constitutional",
      label: "Constitutional",
      count: documents.filter((d) => d.category === "Constitutional Law")
        .length,
    },
    {
      id: "property",
      label: "Property Crimes",
      count: documents.filter((d) => d.chapter === "Property Crimes").length,
    },
    {
      id: "persons",
      label: "Crimes Against Persons",
      count: documents.filter((d) => d.chapter === "Crimes Against Persons")
        .length,
    },
  ];

  // Filtered results based on all filters
  const filteredResults = useMemo(() => {
    return documents.filter((doc) => {
      // Search query filter
      const matchesSearch =
        !searchQuery ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // Category filter
      const matchesCategory =
        activeFilter === "all" ||
        (activeFilter === "criminal" && doc.category === "Criminal Law") ||
        (activeFilter === "constitutional" &&
          doc.category === "Constitutional Law") ||
        (activeFilter === "property" && doc.chapter === "Property Crimes") ||
        (activeFilter === "persons" &&
          doc.chapter === "Crimes Against Persons");

      // Chapter filter
      const matchesChapter =
        selectedChapter === "all" || doc.chapter === selectedChapter;

      // Severity filter
      const matchesSeverity =
        selectedSeverity === "all" || doc.severity === selectedSeverity;

      // Type filter
      const matchesType = selectedType === "all" || doc.type === selectedType;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesChapter &&
        matchesSeverity &&
        matchesType
      );
    });
  }, [
    searchQuery,
    activeFilter,
    selectedChapter,
    selectedSeverity,
    selectedType,
  ]);

  return (
    <div className={styles.modalContainer}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <div className={styles.headerContent}>
              <div className={styles.searchWrapper}>
                <div className={styles.searchContainer}>
                  <Search className={styles.searchIcon} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search laws, articles, or regulations..."
                    className={styles.searchInput}
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className={styles.main}>
          {/* Main Category Filters */}
          <div className={styles.filters}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`${styles.filterButton} ${
                  activeFilter === filter.id ? styles.filterButtonActive : ""
                }`}
              >
                {filter.label}{" "}
                <span className={styles.filterCount}>({filter.count})</span>
              </button>
            ))}
          </div>

          {/* Advanced Filters */}
          <div className={styles.advancedFilters}>
            {/* Chapter Filter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Book className={styles.filterLabelIcon} />
                Chapter
              </label>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Chapters</option>
                {chapters.map((chapter) => (
                  <option key={chapter} value={chapter}>
                    {chapter}
                  </option>
                ))}
              </select>
            </div>

            {/* Severity Filter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Scale className={styles.filterLabelIcon} />
                Severity
              </label>
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Severities</option>
                {severities.map((severity) => (
                  <option key={severity} value={severity}>
                    {severity}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <FileText className={styles.filterLabelIcon} />
                Document Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Types</option>
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results count */}
          {searchQuery && (
            <div className={styles.resultsCount}>
              Found{" "}
              <span className={styles.resultsCountHighlight}>
                {filteredResults.length}
              </span>{" "}
              results
              {searchQuery && ` for "${searchQuery}"`}
            </div>
          )}

          {/* Results grid */}
          <div className={styles.resultsGrid}>
            {filteredResults.map((result) => (
              <div key={result.id} className={styles.resultCard}>
                <div className={styles.resultCardInner}>
                  <div className={styles.resultIcon}>
                    <Scale size={20} />
                  </div>
                  <div className={styles.resultContent}>
                    <div className={styles.resultHeader}>
                      <div className={styles.resultHeaderMain}>
                        <h3 className={styles.resultTitle}>{result.title}</h3>
                        <div className={styles.resultMeta}>
                          <span className={styles.resultCategory}>
                            {result.category}
                          </span>
                          <span
                            className={styles.resultSeverity}
                            data-severity={result.severity
                              .toLowerCase()
                              .replace(" ", "-")}
                          >
                            {result.severity}
                          </span>
                          <span className={styles.resultUpdated}>
                            <Clock className={styles.resultUpdatedIcon} />
                            {result.updated}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className={styles.resultArrow} />
                    </div>
                    <p className={styles.resultDescription}>
                      {result.description}
                    </p>
                    <div className={styles.resultTags}>
                      {result.tags.map((tag) => (
                        <span key={tag} className={styles.resultTag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className={styles.resultFooter}>
                      <div className={styles.resultPath}>{result.path}</div>
                      {result.penalty !== "N/A" && (
                        <div className={styles.resultPenalty}>
                          Penalty: {result.penalty}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredResults.length === 0 && (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcon}>
                <Search className={styles.emptyStateIconSvg} />
              </div>
              <h3 className={styles.emptyStateTitle}>No results found</h3>
              <p className={styles.emptyStateText}>
                Try adjusting your search or filters
              </p>
            </div>
          )}

          {/* Popular searches */}
          {!searchQuery && (
            <div className={styles.popularSection}>
              <h3 className={styles.popularHeader}>
                <Star className={styles.popularIcon} />
                Popular topics
              </h3>
              <div className={styles.popularTopics}>
                {[
                  "Theft",
                  "Constitutional Rights",
                  "Murder",
                  "Fraud",
                  "Due Process",
                  "Privacy",
                ].map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setSearchQuery(topic)}
                    className={styles.popularTopic}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalDocumentSearch;
