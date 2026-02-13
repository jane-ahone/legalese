import styles from "./page.module.css";
import LinkCard from "@/components/ui/Card/PenalSectionSummaryCard";
import navigationData from "@/data/data.json";
import { ContentCategories } from "@/types/types";

export const dynamicParams = false;

const routeProcessing = (route: string) => {
  const parts = route.split("book-");
  return Number(parts[1]);
};

const Page = async ({ params }: { params: Promise<{ book: string }> }) => {
  const { book } = await params;

  const selectedBookNum = routeProcessing(book);
  const bookData = navigationData[selectedBookNum - 1];

  return (
    <section className={styles.section}>
      <p className={styles.title}>
        Book {selectedBookNum}: {bookData.title}
      </p>
      <p className={styles.content}>{bookData.desc}</p>

      <section className={styles.cardSection}>
        {bookData.parts.map((data, index) => (
          <LinkCard
            key={index}
            type={ContentCategories.PARTS}
            parentNumber={index + 1}
            title={data.title}
            description={data.description!}
          />
        ))}
      </section>
    </section>
  );
};

export default Page;
