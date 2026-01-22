import React, { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./filters.sidebar.module.css";
import navigationData from "@/data/data.json";
import {
  initialFilterState,
  books,
  severities,
  entities,
  actions,
  intentLevels,
  parts,
} from "@/data/constants";
import {
  FilterProps,
  CheckboxOptionProps,
  RangeInputProps,
  FilterNames,
  FilterConfig,
} from "./types";
import { FilterTypes } from "@/types/types";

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
  <div className="flex flex-col gap-4">
    <div className={styles.rangeInputs}>
      <span className={styles.rangeLabel}>Minimum </span>
      <input
        type="number"
        value={minValue || ""}
        onChange={(e) => onMinChange(parseInt(e.target.value) || 0)}
        placeholder={placeholder.min}
        className={styles.filterInput}
      />
    </div>

    <div className={styles.rangeInputs}>
      <span className={styles.rangeLabel}>Maximum</span>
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

const filterConfig: FilterConfig = [
  {
    id: "book",
    label: "Book",
    type: "checkbox",
    options: books,
  },
  {
    id: "part",
    label: "Part",
    type: "checkbox",
    options: parts,
  },
  {
    id: "chapter",
    label: "Chapter",
    type: "checkbox",
    options: parts,
  },
  {
    id: "offense",
    label: "Offense Severity",
    type: "checkbox",
    options: severities,
  },
  {
    id: "has_fine",
    label: "Has Fine",
    type: "boolean",
    checkboxLabel: "Only show offenses with fines",
  },
  {
    id: "fine",
    label: "Fine Range (CFAF)",
    type: "range",
    minKey: "minimum_fine",
    maxKey: "maximum_fine",
  },
  {
    id: "has_imprisonment",
    label: "Has Imprisonment",
    type: "boolean",
    checkboxLabel: "Only show offenses with imprisonment",
  },
  {
    id: "imprisonment",
    label: "Imprisonment Range (months)",
    type: "range",
    minKey: "min_imprisonment",
    maxKey: "max_imprisonment",
  },
  {
    id: "entity_involved",
    label: "Entity Involved",
    type: "checkbox",
    options: entities,
  },
  {
    id: "action_type",
    label: "Action Type",
    type: "checkbox",
    options: actions,
  },
  {
    id: "intent",
    label: "Intent",
    type: "checkbox",
    options: intentLevels,
  },
];

export default function FilterSidebar() {
  const [openSections, setOpenSections] = useState<
    Record<FilterNames, boolean>
  >({
    book: true,
    chapter: false,
    part: false,
    offense: false,
    has_fine: false,
    fine: false,
    minimum_fine: false,
    maximum_fine: false,
    imprisonment: false,
    has_imprisonment: false,
    min_imprisonment: false,
    max_imprisonment: false,
    entity_involved: false,
    action_type: false,
    intent: false,
  });
  const [selectedBook, setSelectedBook] = useState<number | null>(null);
  const [selectedPart, setSelectedPart] = useState<number | null>(null);
  const [filters, setFilters] = useState(initialFilterState);

  console.log("Filters, ", filters);

  const derivedParts = useMemo(() => {
    if (selectedBook !== null) {
      return navigationData[selectedBook].parts;
    } else {
      return null;
    }
  }, [selectedBook]);

  const derivedChapters = useMemo(() => {
    if (selectedBook !== null && selectedPart !== null) {
      return navigationData[selectedBook].parts[selectedPart].chapters;
    } else {
      return null;
    }
  }, [selectedBook, selectedPart]);

  console.log(filters);

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = (
    key: keyof FilterTypes,
    value: string | number | boolean,
  ) => {
    setFilters((prev) => {
      const currentValue = prev[key];

      if (Array.isArray(currentValue)) {
        const newArray = currentValue.includes(value as any)
          ? currentValue.filter((v) => v !== value) // Remove if exists
          : [...currentValue, value as any]; // Add if not exists

        if (key === "book" && typeof value === "string") {
          setSelectedBook(Number(value) - 1);
        }
        if (key === "part" && typeof value === "string") {
          setSelectedPart(Number(value) - 1);
        }

        return { ...prev, [key]: newArray };
      }

      // Handle primitive filters
      return { ...prev, [key]: value };
    });
  };
  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  const activeFiltersCount = useMemo(() => {
    return Object.values(filters).filter(
      (value) => value !== "" && value !== 0 && value !== false,
    ).length;
  }, [filters]);

  const isChecked = (
    filterValue: number | boolean | string[] | undefined,
    optionValue: string,
  ): boolean => {
    if (Array.isArray(filterValue)) {
      return filterValue.includes(optionValue);
    }
    if (typeof filterValue === "string") {
      return filterValue === optionValue;
    }
    if (typeof filterValue === "number") {
      return filterValue.toString() === optionValue;
    }
    return false;
  };
  return (
    <aside className={styles.sidebar}>
      <h1 className={styles.headerTitleSidebar}>Filters</h1>
      {/* Filter Controls */}
      <menu className={styles.sidebarControls}>
        <button className={styles.resetButton} onClick={resetFilters}>
          Reset Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </button>
        <button className={styles.resetButton} onClick={resetFilters}>
          Apply Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </button>
      </menu>
      {/* Filters */}
      <div className={styles.filtersContainer}>
        {filterConfig.map((config) => {
          // Calculate active count based on filter type
          const getActiveCount = () => {
            if (config.type === "range") {
              return filters[config.minKey] || filters[config.maxKey] ? 1 : 0;
            }
            return filters[config.id] ? 1 : 0;
          };

          return (
            <FilterGroup
              key={config.id}
              id={config.id}
              label={config.label}
              isOpen={openSections[config.id]}
              onToggle={toggleSection}
              activeCount={getActiveCount()}
            >
              {config.type === "checkbox" &&
                config.options?.map((option) => {
                  const label = option.title;
                  const value = option.value;

                  return (
                    <CheckboxOption
                      key={value}
                      label={label}
                      checked={isChecked(filters[config.id], value)}
                      onChange={() =>
                        handleFilterChange(config.id, option.value)
                      }
                    />
                  );
                })}

              {config.type === "text" && (
                <input
                  type="text"
                  value={filters[config.id]}
                  onChange={(e) =>
                    handleFilterChange(config.id, e.target.value)
                  }
                  placeholder={config.placeholder}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}

              {config.type === "boolean" && (
                <CheckboxOption
                  label={config.checkboxLabel}
                  checked={isChecked(filters[config.id])}
                  onChange={() =>
                    handleFilterChange(config.id, !filters[config.id])
                  }
                />
              )}

              {config.type === "range" && (
                <RangeInput
                  minValue={filters[config.minKey]}
                  maxValue={filters[config.maxKey]}
                  onMinChange={(v) => handleFilterChange(config.minKey, v)}
                  onMaxChange={(v) => handleFilterChange(config.maxKey, v)}
                />
              )}
            </FilterGroup>
          );
        })}
      </div>
    </aside>
  );
}
