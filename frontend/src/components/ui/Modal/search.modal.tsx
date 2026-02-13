"use client";

import { useState, Dispatch, SetStateAction, useRef, useEffect } from "react";
import styles from "./searchmodal.module.css";
import { FileText, Search, X } from "lucide-react";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import z from "zod";

interface Props {
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: Dispatch<SetStateAction<boolean>>;
}

const searchQuerySchema = z.object({
  query: z.string().max(100, "Search query is too long").trim(),
});

const SUGGESTED_SEARCHES = [
  "Adultery",
  "Theft",
  "Assault",
  "Fraud",
  "Homicide",
  "Cybercrime",
];

const SearchModal = ({ isSearchModalOpen, setIsSearchModalOpen }: Props) => {
  const router = useRouter();
  const searchModalDialog = useRef<HTMLDialogElement | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [appliedFilters] = useState({});
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = searchModalDialog.current;
    if (!dialog) {
      return;
    }
    if (isSearchModalOpen) {
      dialog.showModal();
    } else {
      dialog.close();
      setIsSearchModalOpen(false);
    }
  }, [isSearchModalOpen]);

  const closeDialog = () => {
    const dialog = searchModalDialog.current;
    if (!dialog) {
      return;
    }
    dialog.close();
    setIsSearchModalOpen(false);
  };

  const closeDialogViaBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = searchModalDialog.current;
    if (!dialog) {
      return;
    }
    if (e.target === dialog) {
      dialog.close();
      setIsSearchModalOpen(false);
    }
  };

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchError(null);

    // Validate with Zod
    const validation = searchQuerySchema.safeParse({
      query: searchQuery,
    });

    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => issue.message);
      setSearchError(errors.join(", "));
      return;
    }

    const baseRoute = `/search?q=`;
    const query = searchQuery.toLowerCase().replaceAll(" ", "+");
    let searchParams = "";

    // Appending filters as query params
    if (Object.entries(appliedFilters).length > 0) {
      searchParams =
        "&" + new URLSearchParams(appliedFilters).toString().toLowerCase();
    }

    const fullRoute = baseRoute + query + searchParams;
    router.push(fullRoute);
    return;
  };

  return (
    <dialog
      ref={searchModalDialog}
      className={styles.modalContainer}
      onClick={closeDialogViaBackdrop}
    >
      <form className={styles.formContainer} onSubmit={onFormSubmit}>
        {/* Header */}
        <header className={styles.header}>
          <input
            type="text"
            name="search-query"
            autoFocus={true}
            value={searchQuery}
            onFocus={() => router.prefetch("/search")}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search penal code..."
            className={clsx(styles.searchInput, {
              [styles.inputError]: searchError,
            })}
          />

          <button
            type="button"
            onClick={closeDialog}
            className="md:!hidden cursor-pointer"
          >
            <X size={44} className={styles.exitIcon} />
          </button>
        </header>
        <button type="submit" className={styles.searchButton}>
          <Search size={16} className={styles.searchIcon} />
          Find
        </button>
        {/* Suggestions */}
        <div className={styles.suggestionsContainer}>
          <p className={styles.categoryTitle}>Examples</p>
          <ul className={styles.suggestionsList}>
            {SUGGESTED_SEARCHES.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={styles.suggestionItem}
                  onClick={() => setSearchQuery(item)}
                >
                  <FileText size={18} className={styles.suggestionIcon} />
                  <span>{item}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {searchError && <p className={styles.errorMessage}>{searchError}</p>}
      </form>
    </dialog>
  );
};

export default SearchModal;
