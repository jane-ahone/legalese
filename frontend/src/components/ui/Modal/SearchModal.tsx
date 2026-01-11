"use client";

import {
  useState,
  Dispatch,
  SetStateAction,
  ChangeEvent,
  useRef,
  useEffect,
  useMemo,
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
import { useRouter } from "next/navigation";
import {
  actions,
  books,
  categories,
  entities,
  initialFilterState,
  intentLevels,
  severities,
  types,
} from "@/data/constants";
import z from "zod";

// Types
interface Props {
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: Dispatch<SetStateAction<boolean>>;
}

// Compares if shallow copy of object are equal

const isShallowEqual = (a: Record<any, any>, b: Record<any, any>) =>
  Object.keys(a).length === Object.keys(b).length &&
  Object.keys(a).every((key) => a[key] === b[key]);

const SearchModal = ({ isSearchModalOpen, setIsSearchModalOpen }: Props) => {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [filters, setFilters] = useState(initialFilterState);
  const [appliedFilters, setAppliedFilters] = useState({});
  const [searchError, setSearchError] = useState<string | null>(null);
  const searchModalDialog = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = searchModalDialog.current;
    if (!dialog) {
      return;
    }
    if (isSearchModalOpen) {
      dialog.showModal();
    } else {
      dialog.close();
      setIsSearchModalOpen(false);
    }
  }, [isSearchModalOpen]);

  const closeDialog = () => {
    const dialog = searchModalDialog.current;
    if (!dialog) {
      return;
    }

    dialog.close();
    setIsSearchModalOpen(false);
  };

  const closeDialogViaBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = searchModalDialog.current;
    if (!dialog) {
      return;
    }
    if (e.target === dialog) {
      dialog.close();
      setIsSearchModalOpen(false);
    }
  };

  const activeFilterCount = useMemo(() => {
    return Object.entries(filters).filter(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      ([_, value]) => value !== "" && value !== 0
    ).length;
  }, [filters]);

  //Functions

  // Update state when value changes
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

    // Only update when filter values have changed
    const results = isShallowEqual(nonNullFilters, appliedFilters);

    if (!results) {
      setAppliedFilters(nonNullFilters);
    }

    setIsFiltersVisible(false);
  };

  const searchQuerySchema = z.object({
    query: z
      .string()
      .min(1, "Search query cannot be empty")
      .max(100, "Search query is too long")
      .trim(),
  });

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clear any previous errors
    setSearchError(null);

    // Validate with Zod
    const validation = searchQuerySchema.safeParse({
      query: searchQuery,
    });

    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => issue.message);
      setSearchError(errors.join(", "));
      return;
    }

    const baseRoute = `/search?q=`;
    const query = searchQuery.toLowerCase().replaceAll(" ", "+");
    let searchParams = "";

    if (appliedFilters) {
      searchParams =
        "&" + new URLSearchParams(appliedFilters).toString().toLowerCase();
    }

    const fullRoute = baseRoute + query + searchParams;

    router.push(fullRoute);
    return;
  };

  return (
    <dialog
      ref={searchModalDialog}
      className={styles.modalContainer}
      onClick={closeDialogViaBackdrop}
    >
      <form className={styles.formContainer} onSubmit={onFormSubmit}>
        {/* Header */}
        <header className={styles.header}>
          <input
            type="text"
            name="search-query"
            autoFocus={true}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documentation..."
            className={clsx(styles.searchInput, {
              [styles.inputError]: searchError,
            })}
          />

          <X
            size={44}
            className={clsx("md:!hidden cursor-pointer", styles.exitIcon)}
            onClick={closeDialog}
          />
        </header>

        {searchError && <p className={styles.errorMessage}>{searchError}</p>}

        {/* Form Controls */}

        <div role="menu" className={styles.formControlCntr}>
          <button
            type="button"
            className={clsx(styles.toggleFilterBtn, {
              "!bg-amber-900 !text-white": isFiltersVisible,
            })}
            onClick={() => setIsFiltersVisible((prev) => !prev)}
          >
            <Filter size={16} />
            Filters
            {/* Count for applied filters */}
            <span
              className={clsx(styles.filterCount, {
                "bg-white text-[#6f240c]": isFiltersVisible,
              })}
            >
              {activeFilterCount}
            </span>
          </button>
          <button role="submit" className={styles.searchButton}>
            <Search size={16} className={styles.searchIcon} />
            Find
          </button>

          {/* Add a tiny dot when a filter is applied */}
        </div>
        {!isFiltersVisible && (
          <p className={styles.advice}>
            Tip: Apply filters to fine-tune your search
          </p>
        )}

        {isFiltersVisible && (
          <>
            <div className={styles.filters}>
              <header className={styles.filterHeader}>
                <p className={styles.filterDescription}>Filter by :</p>
                <button
                  type="button"
                  onClick={resetForm}
                  className={styles.resetFilters}
                >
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
                    id="filter-book"
                    name="book"
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value="">All</option>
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
                    <option value="">All</option>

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
                    <option value="">All</option>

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
                    name="offense"
                    id="filter-offense"
                    value={filters.offense}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value="">All</option>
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
                    name="has_fine"
                    id="filter-has-fine"
                    value={filters.has_fine}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value="">All</option>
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
                    Fine Range (CFAF)
                  </label>
                  <div className={styles.rangeInputs}>
                    <input
                      name="minimum_fine"
                      type="number"
                      placeholder="Min"
                      min={0}
                      id="filter-fine-range"
                      value={filters.minimum_fine}
                      onChange={onFilterValueChange}
                      className={styles.filterInput}
                    />
                    <input
                      name="maximum_fine"
                      type="number"
                      placeholder="Max"
                      id="filter-max-fine"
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
                    htmlFor="filter-has-imprisonment"
                  >
                    <Lock className={styles.filterLabelIcon} />
                    Has Imprisonment
                  </label>
                  <select
                    name="has_imprisonment"
                    id="filter-has-imprisonment"
                    value={filters.has_imprisonment}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value="">All</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                {/* Imprisonment Duration */}
                <div className={styles.filterGroup}>
                  <label
                    className={styles.filterLabel}
                    htmlFor="filter-min-imprisonment"
                  >
                    <Clock className={styles.filterLabelIcon} />
                    Imprisonment (Months)
                  </label>
                  <div className={styles.rangeInputs}>
                    <input
                      name="min_imprisonment"
                      type="number"
                      placeholder="Min"
                      min={0}
                      id="filter-min-imprisonment"
                      value={filters.min_imprisonment}
                      onChange={onFilterValueChange}
                      className={styles.filterInput}
                    />
                    <input
                      name="max_imprisonment"
                      type="number"
                      placeholder="Max"
                      id="filter-max-action"
                      value={filters.max_imprisonment}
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
                    name="entity_involved"
                    id="filter-entity"
                    value={filters.entity_involved}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value="">All</option>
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
                    name="action_type"
                    id="filter-action"
                    value={filters.action_type}
                    onChange={onFilterValueChange}
                    className={styles.filterSelect}
                  >
                    <option value="">All</option>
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
                    <option value="">All</option>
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
                  role="button"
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
            <p className={styles.advice}>
              Tip: Apply filters to fine-tune your search
            </p>
          </>
        )}
      </form>
    </dialog>
  );
};

export default SearchModal;
