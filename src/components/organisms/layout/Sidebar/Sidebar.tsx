// Potental performance boost, memoising the value of onHovered

"use client";

import { ChevronLeft, ChevronRight, X } from "@/icons";
import styles from "./Sidebar.module.css";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import clsx from "clsx";
import Link from "next/link";
import { ChapterDataType, ContentCategories } from "@/types/types";

const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;
console.log("I am a touch device", isTouchDevice);

// Types
interface OptionProps {
  data: ChapterDataType;
  type: string;
  num: number;
  selectedOption: SelectedOptionType;
  setSelectedOption: Dispatch<SetStateAction<SelectedOptionType>>;
  setOnHovered?: Dispatch<SetStateAction<boolean>>;
  setIsChapterTabVisible?: Dispatch<SetStateAction<boolean>>;
}

interface SidebarProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isOpen: boolean;
}

interface SelectedOptionType {
  book: number;
  part: number;
  chapter: undefined | number;
}

// Parts

const book1Parts: ChapterDataType[] = [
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
    title: "Criminal Responsibilities of Natural Persons and Corporate Bodies",
  },
  {
    part_num: 4,
    title: "State Laws",
  },
];

const book2Parts: ChapterDataType[] = [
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
];

// Chapters

const book1Chapters = [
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
];

const book2Chapters = [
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
];

const Options = ({
  data,
  type,
  num,
  selectedOption,
  setIsChapterTabVisible,
  setSelectedOption,
  setOnHovered,
}: OptionProps) => {
  const handleSelection = (
    type: string,
    part_num: number | undefined,
    chap_num: number | undefined
  ) => {
    if (type == "Part" && part_num) {
      setSelectedOption((prev) => ({ ...prev, part: part_num }));
    } else if (type == "Chapter" && chap_num) {
      setSelectedOption((prev) => ({ ...prev, chapter: chap_num }));
    }
  };

  const constructUrl = (selectedOption: SelectedOptionType) => {
    const url = `penal/book-${selectedOption.book}/part-${selectedOption.part}/chapter-${selectedOption.chapter}`;
    return url;
  };
  return (
    <>
      <li
        className={clsx(
          styles.linkMobileItem,
          "flex justify-between items-center w-full gap-4 ",
          !isTouchDevice && "md:hidden"
        )}
        onMouseEnter={() => {
          setOnHovered?.(true);
          handleSelection(type, data.part_num, data.chap_num);
        }}
      >
        <div className={styles.linkMobileContent}>
          <Link
            href={
              type == "Part"
                ? `/penal/book-${selectedOption.book}/part-${data.part_num}`
                : constructUrl(selectedOption)
            }
          >
            <p className={styles.linkMobileNum}>
              {type} {num} :
            </p>
          </Link>

          <p className={styles.linkTitle}>{data.title}</p>
          {data.subchapters &&
            data.subchapters.map((chapter, index) => (
              <p key={index} className={styles.linkSubChapter}>
                {chapter.num} : {chapter.title}
              </p>
            ))}
        </div>

        {type == ContentCategories.PARTS && (
          <button onClick={() => setIsChapterTabVisible?.(true)}>
            <ChevronRight className="shrink-0" />
          </button>
        )}
      </li>
      {/* Desktop lists */}
      <li
        className={clsx(
          styles.linkItem,
          "hidden",
          !isTouchDevice && "md:block"
        )}
        onMouseEnter={() => {
          setOnHovered?.(true);
          handleSelection(type, data.part_num, data.chap_num);
        }}
      >
        <Link
          href={
            type == "Part"
              ? `/penal/book-${selectedOption.book}/part-${data.part_num}`
              : constructUrl(selectedOption)
          }
          className="flex justify-between items-center w-full gap-4"
        >
          <div className={styles.linkContent}>
            <p className={styles.linkNum}>
              {type} {num} :
            </p>
            <p className={styles.linkTitle}>{data.title}</p>
            {data.subchapters &&
              data.subchapters.map((chapter, index) => (
                <p key={index} className={styles.linkSubChapter}>
                  {chapter.num} : {chapter.title}
                </p>
              ))}
          </div>
          {type == "Part" && <ChevronRight className="shrink-0" />}
        </Link>
      </li>
    </>
  );
};

const Sidebar = ({ setIsOpen, isOpen }: SidebarProps) => {
  const [selectedOption, setSelectedOption] = useState<SelectedOptionType>({
    book: 1,
    part: 1,
    chapter: undefined,
  });

  // For desktop hover effect
  const [onHovered, setOnHovered] = useState(false);

  // For mobile effect
  const [isChapterTabVisible, setIsChapterTabVisible] = useState(false);
  console.log("Chapters open sesames", isChapterTabVisible);

  useEffect(() => {
    if (isOpen) {
      // Disable scrolling
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scrolling
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <aside className={styles.sidebarContainer}>
      <button onClick={() => setIsOpen(false)} className={styles.exitIcon}>
        <X width={24} height={24} />
      </button>

      <div className={styles.sidebarContent}>
        <nav className={styles.navPrimary}>
          {/* Books */}
          <header className={styles.header}>
            <button
              className={clsx(styles.bookTitle, {
                [styles.bookTitleSelected]: selectedOption.book == 1,
              })}
              onClick={() =>
                setSelectedOption((prev) => ({ ...prev, book: 1 }))
              }
            >
              Book 1: <br /> CRIMINAL LAW & APPLICATION
            </button>

            <button
              className={clsx(styles.bookTitle, {
                [styles.bookTitleSelected]: selectedOption.book == 2,
              })}
              onClick={() =>
                setSelectedOption((prev) => ({ ...prev, book: 2 }))
              }
            >
              Book 2: <br /> PARTICULAR CRIMES
            </button>
          </header>

          {/* Parts */}
          <ul className={styles.linkList}>
            {selectedOption.book == 1
              ? book1Parts.map((link, index) => (
                  <Options
                    type="Part"
                    key={index}
                    num={index + 1}
                    data={link}
                    selectedOption={selectedOption}
                    setSelectedOption={setSelectedOption}
                    setOnHovered={setOnHovered}
                    setIsChapterTabVisible={setIsChapterTabVisible}
                  />
                ))
              : book2Parts.map((link, index) => (
                  <Options
                    type="Part"
                    key={index}
                    num={index + 1}
                    data={link}
                    selectedOption={selectedOption}
                    setSelectedOption={setSelectedOption}
                    setOnHovered={setOnHovered}
                    setIsChapterTabVisible={setIsChapterTabVisible}
                  />
                ))}
          </ul>
        </nav>

        {/* Chapters */}

        {
          <nav
            className={clsx(styles.navSecondary, {
              [styles.hidden]: !isChapterTabVisible && isTouchDevice,
              [styles.visible]: onHovered || isChapterTabVisible,
            })}
          >
            {
              <button
                onClick={() => setIsChapterTabVisible(false)}
                className={clsx(
                  !isTouchDevice && "md:hidden md:opacity-100",
                  styles.chevronLeftIcon
                )}
              >
                <ChevronLeft width={24} height={24} />
              </button>
            }
            <ul className={styles.linkList}>
              {selectedOption.book == 1
                ? book1Chapters[selectedOption.part - 1].map((link, index) => (
                    <Options
                      type="Chapter"
                      key={index}
                      num={index + 1}
                      data={link}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                      setIsChapterTabVisible={setIsChapterTabVisible}
                    />
                  ))
                : book2Chapters[selectedOption.part - 1].map((link, index) => (
                    <Options
                      num={index + 1}
                      type="Chapter"
                      key={index}
                      data={link}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                      setIsChapterTabVisible={setIsChapterTabVisible}
                    />
                  ))}
            </ul>
          </nav>
        }
      </div>
    </aside>
  );
};

export default Sidebar;
