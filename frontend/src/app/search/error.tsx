"use client";

import Link from "next/link";
import styles from "./error.module.css";
import { Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className={styles.errorContainer}>
      <Link href="/penal" className={styles.homeRoute}>
        <Home /> Return Home
      </Link>
      <div className={styles.errorIcon}>
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" stroke="#dc2626" strokeWidth="2" />
          <path
            d="M12 8V12M12 16H12.01"
            stroke="#dc2626"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h2>Something went wrong!</h2>

      <p>
        We encountered an unexpected error while processing your request.
        Don&apos;t worry, our team has been notified and we&apos;re working on
        it.
      </p>

      {error.digest && (
        <p className={styles.errorDigest}>
          Error ID: <code>{error.digest}</code>
        </p>
      )}

      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
