"use client";

import { ChapterDataType } from "@/components/organisms/layout/Sidebar/Sidebar";
import styles from "../../[book]/page.module.css";
import LinkCard from "@/components/molecules/LinkCard/LinkCard";
import { use } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ContentCategories } from "@/types/types";

interface BookPartstype {
  title: string;
  desc: string;
  parts: ChapterDataType[];
}

const bookParts: BookPartstype[] = [
  {
    title: "Criminal Law and Application of Criminal Law",
    desc: "Lorem Ipsum sit dolor Lorem Ipsum sit dolor Lorem Ipsum sit dolor",
    parts: [
      {
        part_num: 1,
        title: "null", // This appears to be general provisions
      },
      {
        part_num: 2,
        title: "Punishment and Prevention",
      },
      {
        part_num: 3,
        title:
          "Criminal Responsibilities of Natural Persons and Corporate Bodies",
      },
      {
        part_num: 4,
        title: "State Laws",
      },
    ],
  },

  {
    title: "Criminal Things",
    desc: "Lorem ipsum",
    parts: [
      {
        part_num: 1,
        title: "Felonies and Misdemeanours Against the State",
      },
      {
        part_num: 2,
        title: "Felonies and Misdemeanours Against the General Interest",
      },
      {
        part_num: 3,
        title: "Felonies and Misdemeanours Against Private Interest",
      },
      {
        part_num: 4,
        title: "Simple Offences",
      },
      {
        part_num: 5,
        title: "Transitional and Final Provisions",
      },
    ],
  },
];

const routeProcessing = (route: string) => {
  const routeNum = route.split("book-");
  console.log(routeNum)
  const num = Number(routeNum[1]);
  return num;
};

const page = ({ params }: { params: Promise<{ book: string }> }) => {
  const { book } = use(params);
  const pathname = usePathname();
  const router = useRouter();

  const selectedBook = routeProcessing(book);

  if (selectedBook > 2) {
    router.push("/not-found");
  }

  return (
    <section className={styles.section}>
      <p className={styles.bookTitle}>
        Book {selectedBook}: {bookParts[selectedBook - 1].title}
      </p>
      <p className={styles.bookContent}>{bookParts[selectedBook-1].desc}</p>

      <section className={styles.cardSection}>
        {bookParts[selectedBook-1].parts.map((data, index) => (
          <LinkCard
            key={index}
            type={ContentCategories.PARTS}
            title={index + 1}
            content={data.title}
          />
        ))}
      </section>
    </section>
  );
};

export default page;

