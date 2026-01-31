// Have to do no results page
"use client";
import React, { useState } from "react";
import { Search, SidebarClose, X } from "lucide-react";
import styles from "./SearchPage.module.css";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import FilterSidebar from "@/components/ui/layout/Sidebar/Filters/filters.sidebar";
import { useSearchParams } from "next/navigation";

export default function SearchResultHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [searchQuery, setSearchQuery] = useState("assault");

  return (
    <div>
      <Header
        isHeaderSticky={true}
        options={undefined}
        addCustomSidebar={true}
        isCustomSidebarOpen={isSidebarVisible}
        setIsCustomSidebarOpen={setIsSidebarVisible}
      />
      <div className={styles.container}>
        {/* Sidebar */}
        {isSidebarVisible && <FilterSidebar />}

        <main className={styles.mainContent}>
          <header className={styles.header}>
            <div className={styles.headerTop}>
              <h1 className={styles.headerTitle}>
                <SidebarClose
                  size={20}
                  className="cursor-pointer"
                  onClick={() => setIsSidebarVisible((prev) => !prev)}
                />
                Search Results for &quot;Assault&quot;
              </h1>
              <p className={styles.headerSubtitle}>Found 36 results</p>
            </div>

            <div className={styles.searchWrapper}>
              <Search size={18} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, chapters, or keywords..."
              />
              {searchQuery && (
                <button
                  className={styles.clearButton}
                  onClick={() => setSearchQuery("")}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}
