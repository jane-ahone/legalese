"use client";

/*

Consider changing to dialog

*/

import {
  useState,
  useMemo,
  Dispatch,
  SetStateAction,
  ChangeEvent,
  useEffect,
} from "react";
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
  Filter,
  RotateCcw,
} from "lucide-react";
import clsx from "clsx";

interface Props {
  setIsSearchBarOpen: Dispatch<SetStateAction<boolean>>;
}

interface FilterTypes {
  book: string;
  chapter: string;
  part: string;
  offense: string;
  has_fine: string;
  minimum_fine: number;
  maximum_fine: number;
  has_prison: string;
  minimum_prison: number;
  maximum_prison: number;
  entity: string;
  action_type: string;
  intent: string;
}

const initialFilterState: FilterTypes = {
  book: "",
  chapter: "",
  part: "",
  offense: "",
  has_fine: "",
  minimum_fine: 0,
  maximum_fine: 0,
  has_prison: "",
  minimum_prison: 0,
  maximum_prison: 0,
  entity: "",
  action_type: "",
  intent: "",
};

const books = [
  "Book 1 : Criminal Law - Application of Criminal Law",
  "Book 2 : Particular Crimes",
];

const severities = [
  "Capital Offense",
  "Felony",
  "Misdemeanor",
  "Constitutional",
];
const types = ["Statute", "Constitutional Article", "Regulation", "Amendment"];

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

// Compares if 2 objects are equal

const isShallowEqual = (a: Record<any, any>, b: Record<any, any>) =>
  Object.keys(a).length === Object.keys(b).length &&
  Object.keys(a).every((key) => a[key] === b[key]);

const SearchModal = ({ setIsSearchBarOpen }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [filters, setFilters] = useState(initialFilterState);
  const [appliedFilters, setAppliedFilters] = useState({});

  const onFilterValueChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const targetValue = e.currentTarget.value;
    const targetKey = e.currentTarget.getAttribute("name")!;

    setFilters((prev) => ({ ...prev, [targetKey]: targetValue }));
  };

  const resetForm = () => {
    setFilters(initialFilterState);
  };

  const dismissFilters = () => {
    setIsFiltersVisible(false);
  };

  const applyFilters = () => {
    const nonNullFilters = Object.fromEntries(
      Object.entries(filters).filter(
        (value) => value[1] !== "" && value[1] !== 0
      )
    );

    const results = isShallowEqual(nonNullFilters, appliedFilters);

    // Only update when filter values have changed
    if (!results) {
      setAppliedFilters(nonNullFilters);
    }
  };

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    console.log(formData);
  };

  return (
    <div
      className={styles.modalContainer}
      onClick={() => {
        setIsSearchBarOpen(false);
      }}
    >
      <form
        className={styles.container}
        onClick={(e) => e.stopPropagation()}
        onSubmit={onFormSubmit}
      >
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.searchContainer}>
            <button type="submit">
              <Search className={styles.searchIcon} />
            </button>
            <input
              type="text"
              name="search-query"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search laws, articles, or regulations..."
              className={styles.searchInput}
            />
          </div>
          <X
            size={44}
            className="lg:!hidden cursor-pointer exit-icon"
            onClick={() => {
              setIsSearchBarOpen(false);
            }}
          />
        </header>

        {/* Form Controls */}

        <div role="menu" className={styles.formControlCntr}>
          <button
            className={clsx(styles.toggleFilterVisibility, {
              "!bg-amber-900 !text-white": isFiltersVisible,
            })}
            onClick={() => setIsFiltersVisible((prev) => !prev)}
          >
            <Filter size={16} />
            Filters
            {/* Count for applied filters */}
            <span
              className={styles.filterCount}
              style={{
                backgroundColor: isFiltersVisible ? "#fff" : "#6f240c",
                color: isFiltersVisible ? "#6f240c" : "#fff",
              }}
            >
              0
            </span>
          </button>
          <button role="submit" className={styles.searchButton}>
            Search
          </button>

          {/* Add a tiny dot when a filter is applied */}
        </div>

        {isFiltersVisible && (
          <>
            <div className={styles.main}>
              <header className={styles.filterHeader}>
                <p className={styles.filterDescription}>Filter by :</p>
                <button onClick={resetForm} className={styles.resetFilters}>
                  <RotateCcw size={14} />
                  Reset All
                </button>
              </header>

              {/* Advanced Filters */}
              <div className={styles.advancedFilters}>
                {/* Book Filter */}
                <div className={styles.filterGroup}>
                  <label htmlFor="filter-book" className={styles.filterLabel}>
                    <Book className={styles.filterLabelIcon} />
                    Book
                    <span className={styles.activeFilter}></span>
                  </label>
                  <select
                    value={filters.book}
                    id="filter-boook"
                    name="book"
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    {books.map((book, index) => (
                      <option key={index} value={index + 1}>
                        {book}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Part Filter */}
                <div className={styles.filterGroup}>
                  <label className={styles.filterLabel} htmlFor="filter-intent">
                    <Scale className={styles.filterLabelIcon} />
                    Part
                  </label>
                  <select
                    value={filters.part}
                    id="filter-part"
                    name="part"
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>

                    {severities.map((severity) => (
                      <option key={severity} value={severity}>
                        {severity}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Chapter Filter */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-chapter"
                  >
                    <FileText className={styles.filterLabelIcon} />
                    Chapter
                  </label>
                  <select
                    name="chapter"
                    id="filter-chapter"
                    value={filters.chapter}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>

                    {types.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Offence Category / Tags */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-offense"
                  >
                    <Tag className={styles.filterLabelIcon} />
                    Offence Category
                  </label>
                  <select
                    name="offense-category"
                    id="filter-offense"
                    value={filters.offense}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Has Fine */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-has-fine"
                  >
                    <Coins className={styles.filterLabelIcon} />
                    Has Fine
                  </label>
                  <select
                    name="has-fine"
                    id="filter-has-fine"
                    value={filters.has_fine}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                {/* Fine Amount Range */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-fine-range"
                  >
                    <Wallet className={styles.filterLabelIcon} />
                    Fine Range
                  </label>
                  <div className={styles.rangeInputs}>
                    <input
                      name="min-fine-range"
                      type="number"
                      placeholder="Min"
                      min={0}
                      id="filter-fine-range"
                      value={filters.minimum_fine}
                      onChange={onFilterValueChange}
                      className={styles.filterInput}
                    />
                    <input
                      name="max-fine-range"
                      type="number"
                      placeholder="Max"
                      id="filter-action"
                      value={filters.maximum_fine}
                      onChange={onFilterValueChange}
                      className={styles.filterInput}
                    />
                  </div>
                </div>

                {/* Has Imprisonment */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-hasimprisonment"
                  >
                    <Lock className={styles.filterLabelIcon} />
                    Has Imprisonment
                  </label>
                  <select
                    name="has-imprisonment"
                    id="filter-hasimprisonment"
                    value={filters.has_prison}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                {/* Imprisonment Duration */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-imprisonment"
                  >
                    <Clock className={styles.filterLabelIcon} />
                    Imprisonment (Months)
                  </label>
                  <div className={styles.rangeInputs}>
                    <input
                      name="min-imprisonment"
                      type="number"
                      placeholder="Min"
                      min={0}
                      id="filter-imprisonment"
                      value={filters.minimum_prison}
                      onChange={onFilterValueChange}
                      className={styles.filterInput}
                    />
                    <input
                      name="max-imprisonment"
                      type="number"
                      placeholder="Max"
                      id="filter-action"
                      value={filters.maximum_prison}
                      onChange={onFilterValueChange}
                      className={styles.filterInput}
                    />
                  </div>
                </div>

                {/* Entities Involved */}
                <div className={styles.filterGroup}>
                  <label className={styles.filterLabel} htmlFor="filter-entity">
                    <Users className={styles.filterLabelIcon} />
                    Entity Involved
                  </label>
                  <select
                    name="entity-involved"
                    id="filter-entity"
                    value={filters.entity}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    {entities.map((entity) => (
                      <option key={entity} value={entity}>
                        {entity}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Action / Verb Type */}
                <div className={styles.filterGroup}>
                  <label className={styles.filterLabel} htmlFor="filter-action">
                    <Activity className={styles.filterLabelIcon} />
                    Action Type
                  </label>
                  <select
                    name="action-type"
                    id="filter-action"
                    value={filters.action_type}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    {actions.map((action) => (
                      <option key={action} value={action}>
                        {action}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mens Rea (Intent Level) */}
                <div className={styles.filterGroup}>
                  <label className={styles.filterLabel} htmlFor="filter-intent">
                    <Brain className={styles.filterLabelIcon} />
                    Intent (Mens Rea)
                  </label>
                  <select
                    name="intent"
                    id="filter-intent"
                    value={filters.intent}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value=""></option>
                    {intentLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <menu role="menu" className={styles.filterControlCntr}>
                <button
                  className={styles.dismissFilter}
                  onClick={dismissFilters}
                >
                  Cancel
                </button>

                {/* Make disabled if filters have been applied and there is no change */}
                <button
                  role="button"
                  onClick={applyFilters}
                  className={styles.applyButton}
                >
                  Apply Filters
                </button>
              </menu>
            </div>
            <p>Tip: Apply filters to fine tune your search</p>
          </>
        )}
      </form>
    </div>
  );
};

export default SearchModal;
