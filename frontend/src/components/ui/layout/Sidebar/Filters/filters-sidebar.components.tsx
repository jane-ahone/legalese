import { ChevronDown } from "lucide-react";
import styles from "./filters.sidebar.module.css";
import { FilterProps, CheckboxOptionProps, RangeInputProps } from "./types";

export const FilterGroup = ({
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

export const CheckboxOption = ({ label, checked, onChange }: CheckboxOptionProps) => (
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

export const RangeInput = ({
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
