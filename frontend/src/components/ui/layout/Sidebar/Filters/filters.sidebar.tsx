"use client";

import React, { useState } from "react";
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

  const createQueryString = (
    name: string,
    value: string | number | boolean,
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(name, value as string);
    } else {
      params.delete(name);
    }

    return params.toString();
  };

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

        console.log(key, newArray);

        return { ...prev, [key]: newArray };
      }
      console.log(key, value);

      // Handle primitive filters
      return { ...prev, [key]: value };
    });

    const newUrl = `${pathname}?${createQueryString(key, value)}`;

    replace(newUrl, { scroll: false });
  };
  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  // Handler to remove individual filter
  const removeFilter = (
    key: FilterNames,
    value?: string | number | boolean,
  ) => {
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
