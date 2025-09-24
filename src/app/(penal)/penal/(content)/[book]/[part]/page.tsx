"use client";

import { ChapterDataType } from "@/components/organisms/layout/Sidebar/Sidebar";
import styles from "../../[book]/page.module.css";
import LinkCard from "@/components/molecules/LinkCard/LinkCard";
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
    title: "Particular Crimes",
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

const bookChapter: ChapterDataType[][][] = [
  // Book 1
  [
    // Part 1 Chapters (no subchapters in CSV)
    [
      { chap_num: 1, title: "Preliminary Provisions" },
      { chap_num: 2, title: "Application Of Criminal Law In Time" },
      { chap_num: 3, title: "Application In Space" },
      { chap_num: 4, title: "Foreign Criminal Law And Judgments" },
    ],

    // Part 2 Chapters
    [
      {
        chap_num: 1,
        title: "Preliminary Provisions",
        subchapters: [
          { num: "A", title: "Death" },
          { num: "B", title: "Imprisonment" },
          { num: "C", title: "Fine" },
          { num: "D", title: "Dissolution" },
          { num: "E", title: "Closure Of An Establishment" },
          { num: "F", title: "Alternative Penalties" },
          { num: "G", title: "Loss Of Liberty, Common Provisions" },
        ],
      },
      { chap_num: 2, title: "Principal Penalties" },
      {
        chap_num: 3,
        title: "Accessory Penalties",
        subchapters: [
          { num: "A", title: "Forfeitures" },
          { num: "B", title: "Other Accessory Penalties" },
        ],
      },
      {
        chap_num: 4,
        title: "Preventive Measures",
        subchapters: [
          { num: "A", title: "Banned Occupation" },
          { num: "B", title: "Preventive Confinement" },
          { num: "C", title: "Post Penal Supervision And Assistance" },
          { num: "D", title: "Health Institutions" },
          { num: "E", title: "Confiscation" },
        ],
      },
      { chap_num: 5, title: "Recognizance" },
      { chap_num: 6, title: "Concurrent And Consecutive Sentences" },
      {
        chap_num: 7,
        title: "Suspension And Remission Of Sentence",
        subchapters: [
          { num: "A", title: "Suspended Sentence" },
          { num: "B", title: "Probation" },
          { num: "C", title: "Release On License" },
          { num: "D", title: "Suspension Of Post-Penal Measures" },
          { num: "E", title: "Pardon - Prescription - Death" },
        ],
      },
      {
        chap_num: 8,
        title: "Expungement Of The Conviction",
        subchapters: [
          { num: "A", title: "Rehabilitation" },
          { num: "B", title: "Amnesty" },
        ],
      },
    ],

    // Part 3 Chapters (no subchapters in CSV)
    [
      { chap_num: 1, title: "General Provisions" },
      {
        chap_num: 2,
        title: "Irresponsibility And Diminished Responsibility",
      },
      {
        chap_num: 3,
        title:
          "Aggravation Of Criminal Responsibility Of Natural Persons And Corporate Bodies",
      },
      { chap_num: 4, title: "Mitigation And Selection Of Sentence" },
      { chap_num: 5, title: "Attempt And Conspiracy" },
      { chap_num: 6, title: "Participation" },
    ],

    // Part 4 (no specific chapters)
    [{ chap_num: -1, title: "Null" }],
  ],

  // Book 2

  [
    // Part 1 Chapters
    [
      {
        chap_num: 1,
        title: "The Security Of The State",
        subchapters: [
          { num: "A", title: "External Security" },
          { num: "B", title: "Internal Security Of The State" },
          { num: "C", title: "Accessory Penalties" },
        ],
      },
      {
        chap_num: 2,
        title: "Offences Against The Constitution",
        subchapters: [
          { num: "A", title: "Electoral Offences" },
          { num: "B", title: "Concert" },
          { num: "C", title: "Trespass" },
          { num: "D", title: "Misuse Of Public Force" },
          { num: "E", title: "Accessory Penalties" },
        ],
      },
      {
        chap_num: 3,
        title: "Offences Committed By Public Servants",
        subchapters: [
          { num: "A", title: "Preliminary" },
          { num: "B", title: "Undue Advantage" },
          { num: "C", title: "Offences Against The Public Interest" },
          { num: "D", title: "Offences Against The Private Interest" },
          { num: "E", title: "Culpable Abstention" },
        ],
      },
      {
        chap_num: 4,
        title: "Offences Against Public Authority",
        subchapters: [
          { num: "A", title: "Contempt And Assault" },
          { num: "B", title: "Resistance" },
          { num: "C", title: "Influence And Fraud" },
          { num: "D", title: "Perversion Of Justice" },
          { num: "E", title: "Refusal To Assist Justice" },
          { num: "F", title: "Disobedience To Judicial Orders" },
          { num: "G", title: "Obstruction Of Public Service" },
        ],
      },
      {
        chap_num: 5,
        title: "Offences Against State Guarantees",
        subchapters: [
          { num: "A", title: "Forgery And Counterfeiting" },
          { num: "B", title: "Usurpation" },
          { num: "C", title: "Guarantees To The National Economy" },
        ],
      },
    ],

    // Part 2 Chapters (no subchapters in CSV)
    [
      { chap_num: 1, title: "Public Safety" },
      { chap_num: 2, title: "Offences Against Public Peace" },
      { chap_num: 3, title: "Public Economy" },
      { chap_num: 4, title: "Public Health" },
      { chap_num: 5, title: "Public Decency" },
      { chap_num: 6, title: "Public Worship" },
    ],

    // Part 3 Chapters
    [
      {
        chap_num: 1,
        title: "The Person",
        subchapters: [
          { num: "A", title: "Intentional Killing And Harm" },
          { num: "B", title: "Intentional Force And Interference" },
          { num: "C", title: "Common Provisions" },
          { num: "D", title: "Unintentional Killing And Harm" },
        ],
      },
      {
        chap_num: 2,
        title: "Private Liberty And Tranquility",
        subchapters: [
          { num: "A", title: "Liberty" },
          { num: "B", title: "Sexual Offences" },
          { num: "C", title: "Personal Tranquility" },
        ],
      },
      { chap_num: 3, title: "Confidence" },
      {
        chap_num: 4,
        title: "Property",
        subchapters: [
          { num: "A", title: "Destruction" },
          { num: "B", title: "Against Proprietary Interest" },
          { num: "C", title: "Insolvency" },
        ],
      },
      // Might be an error here. Check db
      { chap_num: 5, title: "Children And The Family Rights" },
    ],

    // Part 4 & 5 (no specific chapters)
    [{ chap_num: -1, title: "Null" }],
    [{ chap_num: -1, title: "Null" }],
  ],
];

const routeProcessing = (route: string) => {
  const match = route.match(/book-(\d+)\/part-(\d+)/);
  let result = [-1, -1];
  if (match) {
    const [, bookId, partId] = match;
    result = [parseInt(bookId), parseInt(partId)];
    console.log(result); // [1, 1]
  }
  return result;
};

const page = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [selectedBook, selectedPart] = routeProcessing(pathname);

  console.log(selectedBook, selectedPart);

  // Add more robust things

  if (selectedBook > 2 || selectedBook < 0 || selectedPart < 0) {
    router.push("/not-found");
  }

  return (
    <section className={styles.section}>
      <p className={styles.bookTitle}>
        Part {selectedPart}:{" "}
        {bookParts[selectedBook - 1].parts[selectedPart-1].title }
      </p>
      <p className={styles.bookContent}>{bookParts[selectedBook - 1].desc}</p>

      <section className={styles.cardSection}>
        {bookChapter[selectedBook - 1][selectedPart - 1].map((data, index) => (
          <LinkCard
            key={index}
            type={ContentCategories.CHAP}
            title={index + 1}
            content={data.title}
          />
        ))}
      </section>
    </section>
  );
};

export default page;
