"use client";
import styles from "./SearchResultsSkeleton.module.css";

interface Props {
  variant?: string;
  showSearch?: boolean;
}

const SearchResultsSkeleton = ({
  variant = "grid",
  showSearch = false,
}: Props) => {
  return (
    <div className={styles.container}>
      {/* Search Modal Skeleton */}
      {showSearch && (
        <div className={`${styles.modalOverlay} ${styles.fadeAnimate}`}>
          <div className={styles.modalWrapper}>
            <div
              className={`${styles.modal} ${styles.cardAnimate}`}
              style={{ animationDelay: "0.1s" }}
            >
              {/* Search Header */}
              <div className={styles.searchHeader}>
                <div className={styles.searchHeaderContent}>
                  <div
                    className={`${styles.skeletonBase} ${styles.searchHeaderTitle}`}
                  ></div>
                  <div className={styles.flexGrow}></div>
                  <div
                    className={`${styles.skeletonBase} ${styles.iconButton}`}
                  ></div>
                  <div
                    className={`${styles.skeletonBase} ${styles.iconButton}`}
                  ></div>
                  <div
                    className={`${styles.skeletonBase} ${styles.headerButton}`}
                  ></div>
                </div>
              </div>

              {/* Search Results Header */}
              <div className={styles.resultsHeader}>
                <div className={styles.resultsHeaderTop}>
                  <div
                    className={`${styles.skeletonAccent} ${styles.resultsTitle}`}
                  ></div>
                  <div
                    className={`${styles.skeletonBase} ${styles.resultsCount}`}
                  ></div>
                </div>
                <div
                  className={`${styles.skeletonBase} ${styles.searchInput}`}
                ></div>
              </div>

              {/* Filter Pills */}
              <div className={styles.filterPills}>
                <div className={`${styles.skeletonBase} ${styles.pill1}`}></div>
                <div className={`${styles.skeletonBase} ${styles.pill2}`}></div>
              </div>

              {/* Search Results */}
              <div className={styles.searchResults}>
                {[...Array(2)].map((_, i) => (
                  <div key={i} className={styles.resultCard}>
                    <div
                      className={`${styles.skeletonBase} ${styles.resultBadge}`}
                    ></div>
                    <div
                      className={`${styles.skeletonAccent} ${styles.resultTitle}`}
                    ></div>
                    <div
                      className={`${styles.skeletonBase} ${styles.resultSubtitle}`}
                    ></div>
                    <div className={styles.resultDescription}>
                      <div
                        className={`${styles.skeletonBase} ${styles.descLine}`}
                      ></div>
                      <div
                        className={`${styles.skeletonBase} ${styles.descLine}`}
                      ></div>
                      <div
                        className={`${styles.skeletonBase} ${styles.descLineShort}`}
                      ></div>
                    </div>
                    <div className={styles.resultFooter}>
                      <div className={styles.resultInfo}>
                        <div
                          className={`${styles.skeletonBase} ${styles.infoLine1}`}
                        ></div>
                        <div
                          className={`${styles.skeletonBase} ${styles.infoLine2}`}
                        ></div>
                      </div>
                      <div
                        className={`${styles.skeletonBase} ${styles.resultButton} ${styles.pulseAnimate}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Header with Logo */}
        <div
          className={`${styles.header} ${styles.cardAnimate}`}
          style={{ animationDelay: "0s" }}
        >
          <div className={styles.headerInner}>
            <div className={`${styles.skeletonAccent} ${styles.logo}`}></div>
            <div className={styles.headerText}>
              <div
                className={`${styles.skeletonAccent} ${styles.headerTitle}`}
              ></div>
              <div
                className={`${styles.skeletonBase} ${styles.headerSubtitle}`}
              ></div>
            </div>
          </div>
        </div>

        {/* Search Bar (Grid View Only) */}
        {variant === "grid" && (
          <div
            className={`${styles.searchBar} ${styles.cardAnimate}`}
            style={{ animationDelay: "0.1s" }}
          >
            <div
              className={`${styles.skeletonBase} ${styles.searchBarInput}`}
            ></div>
          </div>
        )}

        {/* Article Grid */}
        {variant === "grid" && (
          <div className={styles.articleGrid}>
            {[...Array(6)].map((_, index) => (
              <ArticleCardSkeleton key={index} index={index} />
            ))}
          </div>
        )}

        {/* List View */}
        {variant === "list" && (
          <div className={styles.articleList}>
            {[...Array(4)].map((_, index) => (
              <ArticleListSkeleton key={index} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Decorative Background Elements */}
      <div
        className={`${styles.bgDecor1} ${styles.pulseAnimate}`}
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className={`${styles.bgDecor2} ${styles.pulseAnimate}`}
        style={{ animationDelay: "1.2s" }}
      ></div>
    </div>
  );
};

// Article Card Skeleton Component
const ArticleCardSkeleton = ({ index }: { index: number }) => {
  return (
    <div
      className={`${styles.articleCard} ${styles.cardAnimate}`}
      style={{ animationDelay: `${0.15 + index * 0.08}s` }}
    >
      {/* Badge */}
      <div className={styles.cardBadgeWrapper}>
        <div className={`${styles.skeletonBase} ${styles.cardBadge}`}></div>
      </div>

      {/* Article Number */}
      <div className={styles.cardNumberWrapper}>
        <div className={`${styles.skeletonAccent} ${styles.cardNumber}`}></div>
      </div>

      {/* Title */}
      <div className={styles.cardTitleWrapper}>
        <div className={`${styles.skeletonBase} ${styles.cardTitle}`}></div>
      </div>

      {/* Description Lines */}
      <div className={styles.cardDescription}>
        <div className={`${styles.skeletonBase} ${styles.cardDescLine}`}></div>
        <div className={`${styles.skeletonBase} ${styles.cardDescLine}`}></div>
        <div
          className={`${styles.skeletonBase} ${styles.cardDescLineShort}`}
        ></div>
      </div>

      {/* Spacer for consistent height */}
      <div className={styles.cardSpacer}></div>

      {/* Penalties Section */}
      <div className={styles.cardPenalties}>
        <div className={styles.penaltyRow}>
          <div
            className={`${styles.skeletonBase} ${styles.penaltyLabel1}`}
          ></div>
          <div
            className={`${styles.skeletonAccent} ${styles.penaltyValue1}`}
          ></div>
        </div>
        <div className={styles.penaltyRow}>
          <div
            className={`${styles.skeletonBase} ${styles.penaltyLabel2}`}
          ></div>
          <div
            className={`${styles.skeletonAccent} ${styles.penaltyValue2}`}
          ></div>
        </div>
      </div>

      {/* Button */}
      <div
        className={`${styles.skeletonAccent} ${styles.cardButton} ${styles.pulseAnimate}`}
      ></div>
    </div>
  );
};

// Article List Skeleton Component
const ArticleListSkeleton = ({ index }: { index: number }) => {
  return (
    <div
      className={`${styles.listItem} ${styles.cardAnimate}`}
      style={{ animationDelay: `${0.1 + index * 0.1}s` }}
    >
      <div className={styles.listItemContent}>
        <div className={styles.listItemMain}>
          <div className={`${styles.skeletonBase} ${styles.listBadge}`}></div>
          <div
            className={`${styles.skeletonAccent} ${styles.listNumber}`}
          ></div>
          <div className={`${styles.skeletonBase} ${styles.listTitle}`}></div>
          <div className={styles.listDescription}>
            <div
              className={`${styles.skeletonBase} ${styles.listDescLine}`}
            ></div>
            <div
              className={`${styles.skeletonBase} ${styles.listDescLine}`}
            ></div>
            <div
              className={`${styles.skeletonBase} ${styles.listDescLineShort}`}
            ></div>
          </div>
        </div>
        <div className={styles.listItemSide}>
          <div className={styles.listSideItem}>
            <div
              className={`${styles.skeletonBase} ${styles.listSideLabel}`}
            ></div>
            <div
              className={`${styles.skeletonAccent} ${styles.listSideValue1}`}
            ></div>
          </div>
          <div className={styles.listSideItem}>
            <div
              className={`${styles.skeletonBase} ${styles.listSideLabel}`}
            ></div>
            <div
              className={`${styles.skeletonAccent} ${styles.listSideValue2}`}
            ></div>
          </div>
          <div
            className={`${styles.skeletonAccent} ${styles.listButton} ${styles.pulseAnimate}`}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsSkeleton;
