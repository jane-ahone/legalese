import React, { useState } from "react";
import styles from "./penalTreeStyle.module.css";

type BookOptions = "book1" | "book2";
type PartOptionsBook1 = "part1" | "part2" | "part3" | "part4";
type PartOptionsBook2 = "part1" | "part2" | "part3" | "part4" | "part5";

interface PartContentType {
  title: string;
  subtitle?: string;
  chapters: string[];
}

type Book1PartsType = Record<PartOptionsBook1, PartContentType>;
type Book2PartsType = Record<PartOptionsBook2, PartContentType>;

interface Book1Type {
  title: string;
  parts: Book1PartsType;
}

interface Book2Type {
  title: string;
  parts: Book2PartsType;
}

type BookType = {
  book1: Book1Type;
  book2: Book2Type;
};

const data: BookType = {
  book1: {
    title: "Book 1: General Provisions",
    parts: {
      part1: {
        title: "Part 1: Criminal Law",
        chapters: [
          "Chapter 1: Preliminary Provisions",
          "Chapter 2: Application of Criminal Law In Time",
          "Chapter 3: Application of Space",
          "Chapter 4: Foreign Criminal Law and Judgements",
        ],
      },
      part2: {
        title: "Part 2: Punishment and Preventions",
        chapters: [
          "Chapter 1: Preliminary Provisions",
          "Chapter 2: Principal Penalties",
          "Chapter 3: Accessory Penalties",
          "Chapter 4: Preventive Measures",
          "Chapter 5: Recognizance",
          "Chapter 6: Concurrent and Consecutive Sentences",
          "Chapter 7: Suspension and Remission of Sentence",
          "Chapter 8: Expungement of Conviction",
        ],
      },
      part3: {
        title: "Part 3: Criminal Responsibilities",
        subtitle: "of Natural Persons and Corporate Bodies",
        chapters: [
          "Chapter 1: General Provisions",
          "Chapter 2: Irresponsibility and Diminished Responsibility",
          "Chapter 3: Aggravation of Criminal Responsibility of Natural Persons and Corporate Bodies",
          "Chapter 4: Mitigation and Selection of Sentence",
          "Chapter 5: Attempt and Conspiracy",
          "Chapter 6: Participation",
        ],
      },
      part4: {
        title: "Part 4: State Laws",
        chapters: ["Chapter 1: Jurisdictional Matters"],
      },
    },
  },
  book2: {
    title: "Book 2: Specific Offences",
    parts: {
      part1: {
        title: "Part 1: Felonies and Misdeameanours ",
        subtitle: "against the State",
        chapters: [
          "Chapter 1: The Security of the State",
          "Chapter 2: Offences Against the Constitution",
          "Chapter 3: Offences Committed By Public Servants",
          "Chapter 4: Offences Against Public Authority",
          "Chapter 3: Offences Against State Guarantees",
        ],
      },
      part2: {
        title: "Part 2: Felonies and Misdeameanours ",
        subtitle: "against the General Interest",
        chapters: [
          "Chapter 1: Public Safety",
          "Chapter 2: Offences Against Public Peace",
          "Chapter 3: Public Economy",
          "Chapter 4: Public Health",
          "Chapter 5: Public Decency",
          "Chapter 6: Public Worship",
        ],
      },
      part3: {
        title: "Part 3: Felonies and Misdeameanours ",
        subtitle: "against Private Interest",
        chapters: [
          "Chapter 1: The Person",
          "Chapter 2: Private Liberty and Tranquility",
          "Chapter 3: Confidence",
          "Chapter 4: Property",
          "Chapter 5: Children and Family Rights",
        ],
      },
      part4: {
        title: "Part 4: Simple Offences",
        chapters: ["Chapter 1: Theft and Larceny"],
      },
      part5: {
        title: "Part 5: Transitional and Final Provisions",
        chapters: ["Chapter 1: Theft and Larceny"],
      },
    },
  },
};

const PenalTree = () => {
  const [selectedBook, setSelectedBook] = useState<BookOptions>("book1");
  const [selectedPart, setSelectedPart] = useState<string>("part1");
  const [hoveredChapter, setHoveredChapter] = useState<number | null>(null);

  const currentBook = data[selectedBook];
  const currentPart =
    currentBook.parts[selectedPart as PartOptionsBook1] ??
    Object.values(currentBook.parts)[0];
  const partKeys = Object.keys(currentBook.parts);

  // SVG Path generator for curved connections
  const generatePath = (
    startX: number,
    startY: number,
    endX: number,
    endY: number
  ) => {
    const controlOffset = 60;
    const midX = startX + (endX - startX) * 0.5;
    return `M ${startX} ${startY} C ${
      startX + controlOffset
    } ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
  };

  return (
    <div className={styles.container}>
      {/* Subtle grid pattern overlay */}
      <div className={styles.gridOverlay} />

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.badge}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          Republic of Cameroon
        </div>
        <h1 className={styles.headerSubtitle}>Legal Framework</h1>
        <h2 className={styles.headerTitle}>Penal Code Structure</h2>
        <div className={styles.headerDivider} />
      </div>

      {/* Main Tree Container */}
      <div className={styles.treeContainer}>
        {/* Books Column */}
        <div className={styles.booksColumn}>
          {Object.entries(data).map(([bookKey, book]) => (
            <button
              key={bookKey}
              onClick={() => {
                setSelectedBook(bookKey as BookOptions);
                setSelectedPart(Object.keys(book.parts)[0]);
              }}
              className={`${styles.bookButton} ${
                selectedBook === bookKey ? styles.bookButtonSelected : ""
              }`}
            >
              <span
                className={`${styles.bookLabel} ${
                  selectedBook === bookKey ? styles.bookLabelSelected : ""
                }`}
              >
                {bookKey === "book1" ? "Book One" : "Book Two"}
              </span>
              <span
                className={`${styles.bookTitle} ${
                  selectedBook === bookKey ? styles.bookTitleSelected : ""
                }`}
              >
                {book.title.split(": ")[1]}
              </span>
              {selectedBook === bookKey && (
                <div className={styles.bookIndicator} />
              )}
            </button>
          ))}
        </div>

        {/* Connection SVG - Books to Parts */}
        <svg width="100" height="410" className={styles.connectionSvgBooks}>
          {partKeys.map((_, index) => {
            const startY = selectedBook === "book1" ? 40 : 142;
            const endY =
              selectedBook === "book1" ? 30 + index * 85 : 30 + index * 95;
            return (
              <path
                key={index}
                d={generatePath(0, startY, 100, endY)}
                fill="none"
                stroke="url(#goldGradient)"
                strokeWidth="1.5"
                opacity="0.6"
                style={{
                  animation: `drawLine 0.6s ease-out ${index * 0.1}s both`,
                }}
              />
            );
          })}
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c9a227" />
              <stop offset="100%" stopColor="#8b7355" />
            </linearGradient>
          </defs>
        </svg>

        {/* Parts Column */}
        <div className={styles.partsColumn}>
          {Object.entries(currentBook.parts).map(([partKey, part], index) => (
            <button
              key={partKey}
              onClick={() => setSelectedPart(partKey)}
              className={`${styles.partButton} ${
                selectedPart === partKey ? styles.partButtonSelected : ""
              }`}
              style={{
                animationDelay: `${index * 0.08}s`,
              }}
            >
              <span
                className={`${styles.partLabel} ${
                  selectedPart === partKey ? styles.partLabelSelected : ""
                }`}
              >
                Part {index + 1}
              </span>
              <span
                className={`${styles.partTitle} ${
                  selectedPart === partKey ? styles.partTitleSelected : ""
                }`}
              >
                {part.title.split(": ")[1]}
              </span>
              {part.subtitle && (
                <span
                  className={`${styles.partSubtitle} ${
                    selectedPart === partKey ? styles.partSubtitleSelected : ""
                  }`}
                >
                  {part.subtitle}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Connection SVG - Parts to Chapters */}
        <svg width="80" height="500" className={styles.connectionSvgParts}>
          {currentPart.chapters.map((_, index) => {
            const partIndex = partKeys.indexOf(selectedPart);
            const startY = 30 + partIndex * 65 + 20;
            let endY;

            switch (partIndex) {
              case 0:
                endY = 24 + index * 48;
                break;

              case 1:
                endY = 24 + index * 51;
                break;
              case 2:
                endY = 24 + index * 58;
                break;
              case 3:
                endY = 24 + index * 48;
                break;

              default:
                endY = 24 + index * 48;
            }

            return (
              <path
                key={index}
                d={`M 0 ${startY} C 30 ${startY}, 50 ${endY}, 80 ${endY}`}
                fill="none"
                stroke="#8b7355"
                strokeWidth="1"
                opacity="0.4"
                style={{
                  animation: `drawLine 0.5s ease-out ${index * 0.05}s both`,
                }}
              />
            );
          })}
        </svg>

        {/* Chapters Column */}
        <div className={styles.chaptersColumn}>
          {currentPart.chapters.map((chapter, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredChapter(index)}
              onMouseLeave={() => setHoveredChapter(null)}
              className={`${styles.chapterItem} ${
                hoveredChapter === index ? styles.chapterItemHovered : ""
              }`}
              style={{
                animationDelay: `${index * 0.05}s`,
              }}
            >
              <span className={styles.chapterContent}>
                <span
                  className={`${styles.chapterNumber} ${
                    hoveredChapter === index ? styles.chapterNumberHovered : ""
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`${styles.chapterTitle} ${
                    hoveredChapter === index ? styles.chapterTitleHovered : ""
                  }`}
                >
                  {chapter.split(": ")[1]}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend / Info Footer */}
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={styles.legendIconSelected} />
          <span className={styles.legendText}>SELECTED</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendIconHierarchy} />
          <span className={styles.legendText}>HIERARCHY</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendHint}>Click to navigate</span>
        </div>
      </div>
    </div>
  );
};

export default PenalTree;
