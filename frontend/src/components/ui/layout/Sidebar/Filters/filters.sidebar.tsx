import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./filters.sidebar.module.css";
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
import ActiveFilters from "./active-filter.component";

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
    type: "checkbox-multi",
    options: books,
  },
  {
    id: "part",
    label: "Part",
    type: "checkbox-multi",
    options: parts,
  },
  {
    id: "chapter",
    label: "Chapter",
    type: "checkbox-multi",
    options: parts,
  },
  {
    id: "offense",
    label: "Offense Severity",
    type: "checkbox-multi",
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
    type: "checkbox-multi",
    options: entities,
  },
  {
    id: "action_type",
    label: "Action Type",
    type: "checkbox-multi",
    options: actions,
  },
  {
    id: "intent",
    label: "Intent",
    type: "checkbox-multi",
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

  //   const derivedParts = useMemo(() => {
  //     if (selectedBook !== null) {
  //       return navigationData[selectedBook].parts;
  //     } else {
  //       return null;
  //     }
  //   }, [selectedBook]);

  //   const derivedChapters = useMemo(() => {
  //     if (selectedBook !== null && selectedPart !== null) {
  //       return navigationData[selectedBook].parts[selectedPart].chapters;
  //     } else {
  //       return null;
  //     }
  //   }, [selectedBook, selectedPart]);

  const toggleSection = (section: FilterNames) => {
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

  // Handler to remove individual filter
  const removeFilter = (key: FilterNames, value?: string | number) => {
    setFilters((prev) => {
      const current = prev[key];

      // Handle array filters
      if (Array.isArray(current) && typeof value === "string") {
        return {
          ...prev,
          [key]: current.filter((v) => v !== value),
        };
      }

      // Handle range filters
      if (key === "minimum_fine" || key === "maximum_fine") {
        return {
          ...prev,
          minimum_fine: 0,
          maximum_fine: 0,
        };
      }

      if (key === "min_imprisonment" || key === "max_imprisonment") {
        return {
          ...prev,
          min_imprisonment: 0,
          max_imprisonment: 0,
        };
      }

      // Handle boolean filters
      if (typeof current === "boolean") {
        return {
          ...prev,
          [key]: false,
        };
      }

      return prev;
    });
  };
  return (
    <aside className={styles.sidebar}>
      <h1 className={styles.headerTitleSidebar}>Filters</h1>

      <menu className={styles.sidebarControls}>
        <ActiveFilters filters={filters} onRemove={removeFilter} />
        <button className={styles.resetButton} onClick={resetFilters}>
          Reset Filters
        </button>
      </menu>

      <div className={styles.filtersContainer}>
        {filterConfig.map((config) => {
          const getActiveCount = () => {
            if (config.type === "range") {
              const minValue = filters[config.minKey as keyof FilterTypes];
              const maxValue = filters[config.maxKey as keyof FilterTypes];
              return minValue || maxValue ? 1 : 0;
            }
            if (config.type === "boolean") {
              return filters[config.id] ? 1 : 0;
            }
            if (config.type === "checkbox-multi") {
              const filterValue = filters[config.id];
              return Array.isArray(filterValue) ? filterValue.length : 0;
            }
            return 0;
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
              {config.type === "checkbox-multi" &&
                config.options?.map((option) => {
                  const label = option.title;
                  const value = option.value;
                  const filterArray = filters[config.id] as string[];

                  return (
                    <CheckboxOption
                      key={value}
                      label={label}
                      checked={filterArray.includes(value)}
                      onChange={() =>
                        handleFilterChange(config.id, option.value)
                      }
                    />
                  );
                })}

              {config.type === "boolean" && (
                <CheckboxOption
                  label={config.checkboxLabel}
                  checked={filters[config.id] as boolean}
                  onChange={() =>
                    handleFilterChange(config.id, !filters[config.id])
                  }
                />
              )}
              {config.type === "range" &&
                (() => {
                  const minKey = config.minKey as keyof FilterTypes;
                  const maxKey = config.maxKey as keyof FilterTypes;

                  return (
                    <RangeInput
                      minValue={filters[minKey] as number}
                      maxValue={filters[maxKey] as number}
                      onMinChange={(v) => handleFilterChange(minKey, v)}
                      onMaxChange={(v) => handleFilterChange(maxKey, v)}
                    />
                  );
                })()}
            </FilterGroup>
          );
        })}
      </div>
    </aside>
  );
}
