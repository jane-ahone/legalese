import styles from "../../[book]/page.module.css";
import LinkCard from "@/components/ui/Card/PenalSectionSummaryCard";
import navigationData from "@/data/data.json";
import { ContentCategories } from "@/types/types";

export const dynamicParams = false;

export async function generateStaticParams() {
  return navigationData.flatMap((book, bookNum) =>
    book.parts.map((_, partNum) => ({
      book: `book-${bookNum + 1}`,
      part: `part-${partNum + 1}`,
    })),
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ book: string; part: string }>;
}) {
  const { book, part } = await params;

  const bookId = Number(book.split("-")[1]) - 1;
  const partId = Number(part.split("-")[1]) - 1;

  return (
    <section className={styles.section}>
      <p className={styles.bookTitle}>
        Part {partId + 1}: {navigationData[bookId].parts[partId].title}
      </p>
      <p className={styles.bookContent}>
        {navigationData[bookId].parts[partId].description}
      </p>

      <section className={styles.cardSection}>
        {navigationData[bookId].parts[partId].chapters.map((data, index) => (
          <LinkCard
            key={index}
            type={ContentCategories.CHAP}
            partNumber={index + 1}
            title={data.title}
            description={data.description}
          />
        ))}
      </section>
    </section>
  );
}
