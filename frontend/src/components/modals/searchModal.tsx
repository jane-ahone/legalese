"use client";

import { useState, useMemo, Dispatch, SetStateAction } from "react";
import styles from "./searchmodal.module.css";
import {
  Search,
  Scale,
  Book,
  FileText,
  Brain,
  Clock,
  Coins,
  Tag,
  Users,
  Wallet,
  Lock,
  Activity,
  X,
} from "lucide-react";

interface Props {
  setIsSearchBarOpen: Dispatch<SetStateAction<boolean>>;
}

const SearchModal = ({ setIsSearchBarOpen }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [selectedSeverity, setSelectedSeverity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedHasFine, setSelectedHasFine] = useState("all");
  const [fineMin, setFineMin] = useState("");
  const [fineMax, setFineMax] = useState("");
  const [selectedHasPrison, setSelectedHasPrison] = useState("all");
  const [prisonMin, setPrisonMin] = useState("");
  const [prisonMax, setPrisonMax] = useState("");
  const [selectedEntity, setSelectedEntity] = useState("all");
  const [selectedAction, setSelectedAction] = useState("all");
  const [selectedIntent, setSelectedIntent] = useState("all");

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

  const categories: string[] = [
    "Violence",
    "Property Offence",
    "Public Order",
    "Financial Crimes",
    "Civil Rights",
    "Procedural Rules",
    "Miscellaneous",
  ];

  const entities: string[] = [
    "Person",
    "Public Officer",
    "Corporation",
    "Minor",
    "Government Agency",
    "Foreign National",
  ];

  const actions: string[] = [
    "Assault",
    "Forgery",
    "Theft",
    "Fraud",
    "Obstruction",
    "Harassment",
    "Negligence",
    "Misappropriation",
  ];

  const intentLevels: string[] = [
    "Intentional",
    "Reckless",
    "Negligent",
    "Strict Liability",
  ];

  return (
    <div
      className={styles.modalContainer}
      onClick={() => {
        setIsSearchBarOpen(false);
      }}
    >
      <div className={styles.container} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <header className={styles.header}>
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
          <X size={30}
          className="lg:!hidden cursor-pointer exit-icon"
            onClick={() => {
              setIsSearchBarOpen(false);
            }}
          />
        </header>

        <div className={styles.main}>
          <p>Filter by :</p>

          {/* Advanced Filters */}
          <div className={styles.advancedFilters}>
            {/* Book Filter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Book className={styles.filterLabelIcon} />
                Book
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

            {/* Part Filter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Scale className={styles.filterLabelIcon} />
                Part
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

            {/* Chapter Filter */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <FileText className={styles.filterLabelIcon} />
                Chapter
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

            {/* Offence Category / Tags */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Tag className={styles.filterLabelIcon} />
                Offence Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Has Fine */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Coins className={styles.filterLabelIcon} />
                Has Fine
              </label>
              <select
                value={selectedHasFine}
                onChange={(e) => setSelectedHasFine(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">Any</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            {/* Fine Amount Range */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Wallet className={styles.filterLabelIcon} />
                Fine Range
              </label>
              <div className={styles.rangeInputs}>
                <input
                  type="number"
                  placeholder="Min"
                  min={0}
                  value={fineMin}
                  onChange={(e) => setFineMin(e.target.value)}
                  className={styles.filterInput}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={fineMax}
                  onChange={(e) => setFineMax(e.target.value)}
                  className={styles.filterInput}
                />
              </div>
            </div>

            {/* Has Imprisonment */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Lock className={styles.filterLabelIcon} />
                Has Imprisonment
              </label>
              <select
                value={selectedHasPrison}
                onChange={(e) => setSelectedHasPrison(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">Any</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            {/* Imprisonment Duration */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Clock className={styles.filterLabelIcon} />
                Imprisonment (Months)
              </label>
              <div className={styles.rangeInputs}>
                <input
                  type="number"
                  placeholder="Min"
                  min={0}
                  value={prisonMin}
                  onChange={(e) => setPrisonMin(e.target.value)}
                  className={styles.filterInput}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={prisonMax}
                  onChange={(e) => setPrisonMax(e.target.value)}
                  className={styles.filterInput}
                />
              </div>
            </div>

            {/* Entities Involved */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Users className={styles.filterLabelIcon} />
                Entity Involved
              </label>
              <select
                value={selectedEntity}
                onChange={(e) => setSelectedEntity(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Entities</option>
                {entities.map((entity) => (
                  <option key={entity} value={entity}>
                    {entity}
                  </option>
                ))}
              </select>
            </div>

            {/* Action / Verb Type */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Activity className={styles.filterLabelIcon} />
                Action Type
              </label>
              <select
                value={selectedAction}
                onChange={(e) => setSelectedAction(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Actions</option>
                {actions.map((action) => (
                  <option key={action} value={action}>
                    {action}
                  </option>
                ))}
              </select>
            </div>

            {/* Mens Rea (Intent Level) */}
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>
                <Brain className={styles.filterLabelIcon} />
                Intent (Mens Rea)
              </label>
              <select
                value={selectedIntent}
                onChange={(e) => setSelectedIntent(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Levels</option>
                {intentLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <p>Tip: Press Enter or search icon to search</p>
      </div>
    </div>
  );
};

export default SearchModal;
