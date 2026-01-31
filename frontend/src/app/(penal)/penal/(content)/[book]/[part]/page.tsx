"use client";

import styles from "../../[book]/page.module.css";
import LinkCard from "@/components/ui/Card/PenalSectionSummaryCard";
import navigationData from "@/data/data.json";
import { usePathname, useRouter } from "next/navigation";
import { ContentCategories } from "@/types/types";
import z from "zod";

const PathNum = z.object({
  bookNum: z.number().int().min(1).max(2),
  partNum: z.number().int().min(1).max(5),
});

const routeProcessing = (route: string) => {
  const match = route.match(/book-(\d+)\/part-(\d+)/);
  let result = [-1, -1];
  if (match) {
    const [, bookId, partId] = match;
    result = [parseInt(bookId), parseInt(partId)];
  }
  return result;
};

const page = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [selectedBook, selectedPart] = routeProcessing(pathname);

  const result = PathNum.safeParse({
    bookNum: selectedBook,
    partNum: selectedPart,
  });

  if (!result.success) {
    console.error(result.error);
    router.push("/not-found");
    return null;
  }
  if (selectedBook == 1 && selectedPart > 4) {
    console.error(result.error);
    router.push("/not-found");
    return null;
  }
  return (
    <section className={styles.section}>
      <p className={styles.bookTitle}>
        Part {selectedPart}:{" "}
        {navigationData[selectedBook - 1].parts[selectedPart - 1].title}
      </p>
      <p className={styles.bookContent}>
        {navigationData[selectedBook - 1].parts[selectedPart - 1].description}
      </p>

      <section className={styles.cardSection}>
        {navigationData[selectedBook - 1].parts[selectedPart - 1].chapters.map(
          (data, index) => (
            <LinkCard
              key={index}
              type={ContentCategories.CHAP}
              partNumber={index + 1}
              title={data.title}
              description={data.description}
            />
          ),
        )}
      </section>
    </section>
  );
};

export default page;
