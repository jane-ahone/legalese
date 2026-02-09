"use client";

import React, { useEffect, useState } from "react";
import styles from "./filters.sidebar.module.css";
import { initialFilterState } from "@/data/constants";
import { FilterNames } from "./types";
import { FilterTypes } from "@/types/types";
import ActiveFilters from "./active-filter.component";
import { defaultFilterStates, filterConfig } from "./filters-sidebar.const";
import {
  CheckboxOption,
  FilterGroup,
  RangeInput,
} from "./filters-sidebar.components";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function FilterSidebar() {
  const [openSections, setOpenSections] =
    useState<Record<FilterNames, boolean>>(defaultFilterStates);
  const [filters, setFilters] = useState(initialFilterState);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  useEffect(() => {
    const newFilters = { ...initialFilterState };

    type ArrayFilterKeys =
      | "book"
      | "chapter"
      | "part"
      | "offense"
      | "entity_involved"
      | "action_type"
      | "intent";

    const arrayKeys: ArrayFilterKeys[] = [
      "book",
      "chapter",
      "part",
      "offense",
      "entity_involved",
      "action_type",
      "intent",
    ];

    // parse multi-value arrays
    arrayKeys.forEach((key) => {
      newFilters[key] = searchParams.getAll(key);
    });

    // parse booleans
    newFilters.has_fine = searchParams.get("has_fine") === "true";
    newFilters.has_imprisonment =
      searchParams.get("has_imprisonment") === "true";

    // parse numbers
    const numbers = [
      "minimum_fine",
      "maximum_fine",
      "min_imprisonment",
      "max_imprisonment",
    ] as const;
    numbers.forEach((key) => {
      const value = searchParams.get(key);
      if (value) newFilters[key] = Number(value);
    });

    setFilters(newFilters);
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    (Object.keys(filters) as Array<keyof typeof filters>).forEach((key) => {
      params.delete(key);
    });

    Object.entries(filters).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => params.append(key, String(item)));
        return;
      }

      if (value === undefined || value === null) return;

      if (typeof value === "boolean") {
        if (value) params.set(key, "true");
        return;
      }
      if (typeof value === "number") {
        if (!value) return;
      }

      params.set(key, String(value));
    });

    replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [filters]);

  const handleFilterChange = (
    key: keyof FilterTypes,
    value: string | number | boolean,
  ) => {
    setFilters((prev) => {
      const currentValue = prev[key];
      if (!Array.isArray(currentValue)) {
        // Update primitive filters
        return { ...prev, [key]: value };
      } else {
        const newArray = currentValue.includes(value as any)
          ? currentValue.filter((v) => v !== value) // Remove if exists
          : [...currentValue, value as any]; // Add if not exists

        return { ...prev, [key]: newArray };
      }
    });
  };

  // Remove individual filters
  const removeFilter = (
    key: FilterNames,
    value?: string | number | boolean,
  ) => {
    setFilters((prev) => {
      const current = prev[key];

      // Array filters
      if (Array.isArray(current) && typeof value === "string") {
        return {
          ...prev,
          [key]: current.filter((v) => v !== value),
        };
      }

      // Range filters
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

      // Boolean filters
      if (typeof current === "boolean") {
        return {
          ...prev,
          [key]: false,
        };
      }

      return prev;
    });
  };

  const toggleSection = (section: FilterNames) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const resetFilters = () => {
    setFilters(initialFilterState);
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
