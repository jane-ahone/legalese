"use client";

import { usePathname } from "next/navigation";
import { ExternalLink } from "@/icons";
import styles from "./LinkCard.module.css";
import { ContentCategories } from "@/types/types";
import Link from "next/link";

interface LinkCardProps {
  type: ContentCategories;
  title: string | number;
  content: string;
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

const LinkCard = ({ type, title, content }: LinkCardProps) => {
  const pathname = usePathname();
  const destinationUrl = constructUrl(type, pathname, title);

  return (
    <section className={styles.section}>
      <Link href={destinationUrl} className="self-end">
        <ExternalLink className={styles.externalLink} />
        <p className={styles.chapterTitle}>
          {type} {title}
        </p>
        <p className={styles.chapterContent}>{content}</p>
      </Link>
    </section>
  );
};

export default LinkCard;
