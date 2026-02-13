"use client";
import React, { useEffect, useState } from "react";
import { Search, SidebarClose, X } from "lucide-react";
import styles from "./search-results.module.css";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import FilterSidebar from "@/components/ui/layout/Sidebar/Filters/filters.sidebar";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchResultHeader({
  children,
  query,
}: {
  children: React.ReactNode;
  query: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [searchQuery, setSearchQuery] = useState(query ?? "");

  useEffect(() => {
    setSearchQuery(query ?? "");
  }, [query]);

  const submitSearchQuery = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentSearchParams = new URLSearchParams(searchParams);
    currentSearchParams.set("q", searchQuery);
    const route = `/search?${currentSearchParams.toString()}`;
    router.push(route);
    return;
  };

  return (
    <div>
      <Header
        isHeaderSticky={true}
        options={undefined}
        addCustomSidebar={true}
        isCustomSidebarOpen={isSidebarVisible}
        hideSearchbar={true}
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
              </h1>
            </div>

            <form className={styles.searchWrapper} onSubmit={submitSearchQuery}>
              <button type="submit">
                <Search
                  size={18}
                  className={styles.searchIcon}
                  aria-label="submit query"
                />
              </button>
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
            </form>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}
