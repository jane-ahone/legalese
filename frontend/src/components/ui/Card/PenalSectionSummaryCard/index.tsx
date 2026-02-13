"use client";

import { usePathname } from "next/navigation";
import styles from "./style.module.css";
import { ContentCategories } from "@/types/types";
import Link from "next/link";

interface LinkCardProps {
  type: ContentCategories;
  parentNumber: string | number;
  title: string;
  description: string;
}

const constructUrl = (
  type: ContentCategories,
  currentURL: string,
  destinationNum: string | number,
) => {
  // Read the current link, add to it

  let url = "";

  if (type == ContentCategories.PARTS) {
    url = `${currentURL}/part-${destinationNum}`;
  }

  if (type == ContentCategories.CHAP) {
    url = `${currentURL}/chapter-${destinationNum}`;
  }
  return url;
};

const LinkCard = ({
  type,
  title,
  parentNumber,
  description,
}: LinkCardProps) => {
  const pathname = usePathname();
  const destinationUrl = constructUrl(type, pathname, parentNumber);

  return (
    <Link
      href={destinationUrl}
      className={styles.sectionCntr}
      aria-label={`Go to ${destinationUrl}`}
    >
      <section className={styles.section}>
        <p className={styles.destinationNum}>
          {type} {parentNumber}
        </p>
        <p className={styles.destinationTitle}>{title}</p>
        <p className={styles.destinationDescription}>{description}</p>
      </section>
    </Link>
  );
};

export default LinkCard;
