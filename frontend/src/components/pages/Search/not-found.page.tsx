import styles from "./NoResults.module.css";

interface Props {
  searchQuery: string;
  onReset?: () => void;
}

export default function NoResults({ searchQuery, onReset }: Props) {
  return (
    <div className={styles.noResults}>
      <div className={styles.iconWrapper}>
        <svg
          className={styles.icon}
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
          <path d="M11 8v6" />
          <path d="M8 11h6" />
        </svg>
      </div>

      <h3 className={styles.title}>No results found</h3>

      <p className={styles.description}>
        {searchQuery
          ? `We couldn't find any matches for "${searchQuery}"`
          : "We couldn't find any results matching your filters"}
      </p>

      <div className={styles.suggestions}>
        <p className={styles.suggestionTitle}>Try adjusting your search:</p>
        <ul className={styles.suggestionList}>
          <li>Check your spelling</li>
          <li>Use different keywords</li>
          <li>Remove some filters</li>
          <li>Broaden your search criteria</li>
        </ul>
      </div>

      {onReset && (
        <button className={styles.resetButton} onClick={onReset}>
          Clear all filters
        </button>
      )}
    </div>
  );
}
