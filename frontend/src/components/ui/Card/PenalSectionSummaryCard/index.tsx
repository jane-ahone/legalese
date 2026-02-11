"use client";

import { usePathname } from "next/navigation";
import { ExternalLink } from "@/components/ui/Icon";
import styles from "./style.module.css";
import { ContentCategories } from "@/types/types";
import Link from "next/link";

interface LinkCardProps {
  type: ContentCategories;
  partNumber: string | number;
  title: string;
  description: string;
}

const constructUrl = (
  type: ContentCategories,
  currentURL: string,
  destinationNum: string | number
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

const LinkCard = ({ type, title, partNumber, description }: LinkCardProps) => {
  const pathname = usePathname();
  const destinationUrl = constructUrl(type, pathname, partNumber);

  return (
    <Link href={destinationUrl} className={styles.sectionCntr}>
      <section className={styles.section}>
        <p className={styles.chapterNum}>
          {type} {partNumber}
          <ExternalLink
            width={20}
            height={20}
            className={styles.externalLink}
          />
        </p>
        <p className={styles.chapterTitle}>{title}</p>
        <p className={styles.chapterDescription}>{description}</p>
      </section>
    </Link>
  );
};

export default LinkCard;
