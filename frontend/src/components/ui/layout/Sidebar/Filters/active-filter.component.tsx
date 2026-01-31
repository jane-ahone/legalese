import {
  books,
  parts,
  severities,
  entities,
  actions,
  intentLevels,
} from "@/data/constants";
import styles from "./active-filter.module.css";
import { FilterTypes } from "@/types/types";
import { FilterNames } from "./types";

// Helper function to get active filters
const getActiveFilters = (filters: FilterTypes) => {
  const active: Array<{
    key: FilterNames;
    value: string | number | boolean;
    displayKey: string;
    displayValue: string;
  }> = [];

  // Handle array filters (multi-select)
  const arrayFilters: Array<FilterNames> = [
    "book",
    "chapter",
    "part",
    "offense",
    "entity_involved",
    "action_type",
    "intent",
  ];

  arrayFilters.forEach((key) => {
    const values = filters[key] as string[];
    if (values.length > 0) {
      values.forEach((value) => {
        // Find the display title from your config arrays
        const displayValue = getDisplayTitle(key, value);
        active.push({
          key,
          value,
          displayKey: formatFilterKey(key),
          displayValue,
        });
      });
    }
  });

  // Handle range filters
  if (filters.minimum_fine > 0 || filters.maximum_fine > 0) {
    active.push({
      key: "minimum_fine",
      value: `${filters.minimum_fine}-${filters.maximum_fine}`,
      displayKey: "Fine Range",
      displayValue: `${filters.minimum_fine} - ${filters.maximum_fine} CFAF`,
    });
  }

  if (filters.min_imprisonment > 0 || filters.max_imprisonment > 0) {
    active.push({
      key: "min_imprisonment",
      value: `${filters.min_imprisonment}-${filters.max_imprisonment}`,
      displayKey: "Imprisonment",
      displayValue: `${filters.min_imprisonment} - ${filters.max_imprisonment} years`,
    });
  }

  // Handle boolean filters
  if (filters.has_fine) {
    active.push({
      key: "has_fine",
      value: true,
      displayKey: "Has Fine",
      displayValue: "Yes",
    });
  }

  if (filters.has_imprisonment) {
    active.push({
      key: "has_imprisonment",
      value: true,
      displayKey: "Has Imprisonment",
      displayValue: "Yes",
    });
  }

  return active;
};

// Helper to format filter key names
const formatFilterKey = (key: FilterNames): string => {
  const keyMap: Record<string, string> = {
    book: "Book",
    chapter: "Chapter",
    part: "Part",
    offense: "Offense",
    entity_involved: "Entity",
    action_type: "Action Type",
    intent: "Intent",
  };
  return keyMap[key] || key;
};

// Helper to get display title from value
const getDisplayTitle = (key: FilterNames, value: string): string => {
  let options: readonly { value: string; title: string }[] = [];

  switch (key) {
    case "book":
      options = books;
      break;
    case "part":
      options = parts;
      break;
    case "offense":
      options = severities;
      break;
    case "entity_involved":
      options = entities;
      break;
    case "action_type":
      options = actions;
      break;
    case "intent":
      options = intentLevels;
      break;
    default:
      return value;
  }

  return options.find((opt) => opt.value === value)?.title || value;
};

// Component for active filter chips
const ActiveFilters = ({
  filters,
  onRemove,
}: {
  filters: FilterTypes;
  onRemove: (key: FilterNames, value?: string | number | boolean) => void;
}) => {
  const activeFilters = getActiveFilters(filters);

  if (activeFilters.length === 0) return null;

  return (
    <div className={styles.activeFiltersContainer}>
      {activeFilters.map((filter, index) => (
        <div
          key={`${filter.key}-${filter.value}-${index}`}
          className={styles.filterChip}
        >
          <span className={styles.filterChipText}>
            {filter.displayKey} › {filter.displayValue}
          </span>
          <button
            className={styles.filterChipRemove}
            onClick={() => onRemove(filter.key, filter.value)}
            aria-label={`Remove ${filter.displayKey} filter`}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default ActiveFilters;
