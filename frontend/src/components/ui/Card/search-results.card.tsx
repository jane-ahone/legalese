import styles from "./search-result.module.css";
import { SearchResult } from "@/types/types";

interface Props {
  searchResult: SearchResult;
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
              CFAF {searchResult.minFine} - CFAF {searchResult.maxFine}{" "}
            </span>
          ) : (
            <span className={styles.detailValue}>None</span>
          )}
        </div>

        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Imprisonment:</span>

          {searchResult.hasFine ? (
            <span className={styles.detailValue}>
              {searchResult.minImprisonment === -1
                ? "Life Imprisonment"
                : searchResult.minImprisonment}{" "}
              -{" "}
              {searchResult.maxImprisonment === -1
                ? "Life Imprisonment"
                : searchResult.maxImprisonment}{" "}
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
