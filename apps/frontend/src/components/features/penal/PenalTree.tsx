import React, { useState } from "react";
import styles from "./penalTreeStyle.module.css";
import Link from "next/link";
import { ArrowUpRightFromSquare } from "lucide-react";
import { BookOptions, PartOptionsBook1 } from "./types";
import { data } from "./constants";

// SVG Path generator for curved connections
const generatePath = (
  startX: number,
  startY: number,
  endX: number,
  endY: number,
) => {
  const controlOffset = 60;
  const midX = startX + (endX - startX) * 0.5;
  return `M ${startX} ${startY} C ${
    startX + controlOffset
  } ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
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

  return (
    <div className={styles.container}>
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

      <div className={styles.treeContainer}>
        {/* Books Column */}
        <div className={styles.booksColumn}>
          {Object.entries(data).map(([bookKey, book], index) => (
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
                <Link href={`/penal/book-${index + 1}`}>
                  <ArrowUpRightFromSquare width={18} />
                </Link>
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
                <Link href={`/penal/book-1/part-${index + 1}`}>
                  <ArrowUpRightFromSquare width={18} />
                </Link>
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
            <Link
              key={index}
              href={chapter.link}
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
                  {chapter.title.split(": ")[1]}
                </span>
              </span>
            </Link>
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
