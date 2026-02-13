import styles from "./search-result.module.css";
import { SearchResult } from "@/types/types";

interface Props {
  searchResult: SearchResult;
}

export function formatMoney(amount: number): string {
  return amount.toLocaleString("en-US");
}

export function formatSentence(days: number): string {
  if (days === -1) {
    return "Life imprisonment";
  }

  if (days < 30) {
    return days === 1 ? "1 day" : `${days} days`;
  }

  if (days < 365) {
    const months = Math.floor(days / 30);
    return months === 1 ? "1 month" : `${months} months`;
  }

  const years = Math.floor(days / 365);
  return years === 1 ? "1 year" : `${years} years`;
}

export default function SearchResultCard({ searchResult }: Props) {
  return (
    <article key={searchResult.bookId} className={styles.resultCard}>
      <div className={styles.resultHeader}>
        <div className={styles.resultBadge}>
          Book {searchResult.bookId} · Part {searchResult.partNum} · Chapter{" "}
          {searchResult.chapNum}
        </div>

        <h3 className={styles.resultTitle}>
          Section {searchResult.sectionNum}
        </h3>

        <div className={styles.resultSubtitle}>{searchResult.sectionTitle}</div>
      </div>

      <p className={styles.resultDescription}>{searchResult.description}</p>

      <div className={styles.resultDetails}>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Fine:</span>
          {searchResult.hasFine ? (
            <span className={styles.detailValue}>
              CFAF {formatMoney(searchResult.minFine!)} - CFAF{" "}
              {formatMoney(searchResult.maxFine!)}{" "}
            </span>
          ) : (
            <span className={styles.detailValue}>None</span>
          )}
        </div>

        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Imprisonment:</span>

          {searchResult.hasFine ? (
            <span className={styles.detailValue}>
              {formatSentence(searchResult.minImprisonment!)} - {""}
              {formatSentence(searchResult.maxImprisonment!)}
            </span>
          ) : (
            <span className={styles.detailValue}>None</span>
          )}
        </div>
      </div>

      <div className={styles.resultActions}>
        <button className={styles.actionButtonPrimary}>View</button>
      </div>
    </article>
  );
}
