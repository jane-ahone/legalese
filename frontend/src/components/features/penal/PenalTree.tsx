import styles from "./penalTreeStyles.module.css";

import React, { useState } from "react";

const PenalTree = () => {
  const [selectedBook, setSelectedBook] = useState("book1");
  const [selectedPart, setSelectedPart] = useState("part1");
  const [hoveredChapter, setHoveredChapter] = useState(null);

  const data = {
    book1: {
      title: "Book 1: General Provisions",
      parts: {
        part1: {
          title: "Part 1: Criminal Law",
          chapters: [
            "Chapter 1: Preliminary Provisions",
            "Chapter 2: Application of Criminal Law",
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
            "Chapter 1: General Principles",
            "Chapter 2: Intent and Negligence",
            "Chapter 3: Corporate Liability",
            "Chapter 4: Defenses and Exemptions",
          ],
        },
        part4: {
          title: "Part 4: State Laws",
          chapters: [
            "Chapter 1: Jurisdictional Matters",
            "Chapter 2: Interstate Cooperation",
            "Chapter 3: Local Ordinances",
          ],
        },
      },
    },
    book2: {
      title: "Book 2: Specific Offences",
      parts: {
        part1: {
          title: "Part 1: Crimes Against Persons",
          chapters: [
            "Chapter 1: Homicide",
            "Chapter 2: Assault and Battery",
            "Chapter 3: Kidnapping",
          ],
        },
        part2: {
          title: "Part 2: Crimes Against Property",
          chapters: [
            "Chapter 1: Theft and Larceny",
            "Chapter 2: Robbery",
            "Chapter 3: Fraud and Embezzlement",
          ],
        },
      },
    },
  };

  const currentBook = data[selectedBook];
  const currentPart =
    currentBook.parts[selectedPart] || Object.values(currentBook.parts)[0];
  const partKeys = Object.keys(currentBook.parts);

  // SVG Path generator for curved connections
  const generatePath = (startX, startY, endX, endY, index, total) => {
    const controlOffset = 60;
    const midX = startX + (endX - startX) * 0.5;
    return `M ${startX} ${startY} C ${
      startX + controlOffset
    } ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)",
        fontFamily: '"Source Serif 4", Georgia, serif',
        padding: "40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid pattern overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
          backgroundSize: "50px 50px",
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
          position: "relative",
        }}
      >
        <h1
          style={{
            fontSize: "14px",
            fontWeight: 400,
            color: "#666",
            letterSpacing: "4px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          Legal Framework
        </h1>
        <h2
          style={{
            fontSize: "32px",
            fontWeight: 300,
            color: "#e8e4dc",
            letterSpacing: "1px",
          }}
        >
          Criminal Code Structure
        </h2>
        <div
          style={{
            width: "60px",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, #c9a227, transparent)",
            margin: "20px auto 0",
          }}
        />
      </div>

      {/* Main Tree Container */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: "0",
          position: "relative",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* Books Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            minWidth: "220px",
            paddingTop: "20px",
          }}
        >
          {Object.entries(data).map(([bookKey, book]) => (
            <button
              key={bookKey}
              onClick={() => {
                setSelectedBook(bookKey);
                setSelectedPart(Object.keys(book.parts)[0]);
              }}
              style={{
                background:
                  selectedBook === bookKey
                    ? "linear-gradient(135deg, #c9a227 0%, #a8841c 100%)"
                    : "rgba(255,255,255,0.03)",
                border:
                  selectedBook === bookKey
                    ? "none"
                    : "1px solid rgba(255,255,255,0.1)",
                borderRadius: "4px",
                padding: "20px 24px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                boxShadow:
                  selectedBook === bookKey
                    ? "0 10px 40px rgba(201, 162, 39, 0.3)"
                    : "none",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: selectedBook === bookKey ? "rgba(0,0,0,0.6)" : "#666",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                {bookKey === "book1" ? "Book One" : "Book Two"}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "15px",
                  fontWeight: 500,
                  color: selectedBook === bookKey ? "#0f0f0f" : "#e8e4dc",
                  lineHeight: 1.4,
                }}
              >
                {book.title.split(": ")[1]}
              </span>
              {selectedBook === bookKey && (
                <div
                  style={{
                    position: "absolute",
                    right: "-8px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "16px",
                    height: "16px",
                    background: "#c9a227",
                    borderRadius: "50%",
                    boxShadow: "0 0 20px rgba(201, 162, 39, 0.6)",
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Connection SVG - Books to Parts */}
        <svg
          width="100"
          height="300"
          style={{ marginTop: "20px", flexShrink: 0 }}
        >
          {partKeys.map((_, index) => {
            const startY = selectedBook === "book1" ? 40 : 120;
            const endY = 30 + index * 65;
            return (
              <path
                key={index}
                d={generatePath(0, startY, 100, endY, index, partKeys.length)}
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            minWidth: "280px",
          }}
        >
          {Object.entries(currentBook.parts).map(([partKey, part], index) => (
            <button
              key={partKey}
              onClick={() => setSelectedPart(partKey)}
              style={{
                background:
                  selectedPart === partKey
                    ? "rgba(201, 162, 39, 0.15)"
                    : "transparent",
                border:
                  selectedPart === partKey
                    ? "1px solid rgba(201, 162, 39, 0.4)"
                    : "1px solid transparent",
                borderRadius: "4px",
                padding: "16px 20px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.3s ease",
                animation: `fadeSlideIn 0.4s ease-out ${index * 0.08}s both`,
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "10px",
                  fontWeight: 600,
                  color: selectedPart === partKey ? "#c9a227" : "#555",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "4px",
                }}
              >
                Part {index + 1}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: selectedPart === partKey ? "#e8e4dc" : "#888",
                  lineHeight: 1.4,
                }}
              >
                {part.title.split(": ")[1]}
              </span>
              {part.subtitle && (
                <span
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: selectedPart === partKey ? "#999" : "#555",
                    marginTop: "2px",
                  }}
                >
                  {part.subtitle}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Connection SVG - Parts to Chapters */}
        <svg width="80" height="500" style={{ marginTop: "0", flexShrink: 0 }}>
          {currentPart.chapters.map((_, index) => {
            const partIndex = partKeys.indexOf(selectedPart);
            const startY = 30 + partIndex * 65 + 20;
            const endY = 24 + index * 48;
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            minWidth: "340px",
          }}
        >
          {currentPart.chapters.map((chapter, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredChapter(index)}
              onMouseLeave={() => setHoveredChapter(null)}
              style={{
                background:
                  hoveredChapter === index
                    ? "rgba(255,255,255,0.05)"
                    : "transparent",
                borderLeft:
                  hoveredChapter === index
                    ? "2px solid #c9a227"
                    : "2px solid transparent",
                padding: "12px 16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
                animation: `fadeSlideIn 0.4s ease-out ${index * 0.05}s both`,
                borderRadius: "0 4px 4px 0",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    color: hoveredChapter === index ? "#c9a227" : "#555",
                    letterSpacing: "1px",
                    flexShrink: 0,
                    fontFamily: "monospace",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 400,
                    color: hoveredChapter === index ? "#e8e4dc" : "#888",
                    lineHeight: 1.5,
                  }}
                >
                  {chapter.split(": ")[1]}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend / Info Footer */}
      <div
        style={{
          position: "fixed",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "30px",
          padding: "12px 24px",
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(10px)",
          borderRadius: "30px",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              background: "linear-gradient(135deg, #c9a227, #a8841c)",
              borderRadius: "2px",
            }}
          />
          <span
            style={{ fontSize: "11px", color: "#888", letterSpacing: "1px" }}
          >
            SELECTED
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "12px",
              height: "2px",
              background: "#8b7355",
            }}
          />
          <span
            style={{ fontSize: "11px", color: "#888", letterSpacing: "1px" }}
          >
            HIERARCHY
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "11px", color: "#666" }}>
            Click to navigate
          </span>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@300;400;500;600&display=swap');
        
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes drawLine {
          from {
            stroke-dasharray: 200;
            stroke-dashoffset: 200;
          }
          to {
            stroke-dasharray: 200;
            stroke-dashoffset: 0;
          }
        }
        
        button:hover {
          transform: translateX(4px);
        }
      `}</style>
    </div>
  );
};

export default PenalTree;
