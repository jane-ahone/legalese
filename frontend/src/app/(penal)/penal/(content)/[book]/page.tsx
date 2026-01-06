"use client";

import styles from "./page.module.css";
import LinkCard from "@/components/patterns/PenalSectionSummaryCard";
import navigationData from "@/data/data.json";
import { use } from "react";
import { useRouter } from "next/navigation";
import { ContentCategories } from "@/types/types";
import * as z from "zod";

const bookNum = z.number().int().min(1).max(2);

const routeProcessing = (route: string) => {
  const routeNum = route.split("book-");
  const num = Number(routeNum[1]);
  return num;
};

const page = ({ params }: { params: Promise<{ book: string }> }) => {
  const { book } = use(params);
  const router = useRouter();

  const selectedBook = routeProcessing(book);

  try {
    bookNum.parse(selectedBook);
  } catch (error) {
    console.error(error);
    router.push("/not-found");
  }

  return (
    <section className={styles.section}>
      <p className={styles.bookTitle}>
        Book {selectedBook}: {navigationData[selectedBook - 1].title}
      </p>
      <p className={styles.bookContent}>
        {navigationData[selectedBook - 1].desc}
      </p>

      <section className={styles.cardSection}>
        {navigationData[selectedBook - 1].parts.map((data, index) => (
          <LinkCard
            key={index}
            type={ContentCategories.PARTS}
            partNumber={index + 1}
            title={data.title}
            description={data.description!}
          />
        ))}
      </section>
    </section>
  );
};

export default page;
