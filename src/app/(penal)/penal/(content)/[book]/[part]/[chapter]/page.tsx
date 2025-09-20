import React, { useState, useEffect, useRef } from "react";
import styles from "./ChapterTemplate.module.css";

const ChapterTemplate = () => {
  // Sample tags data
  const tags = [
    "Legal Terminology",
    "Criminal Law",
    "Jurisprudence",
    "Case Studies",
    "Legislation",
    "Penal Code",
  ];

  return (
    <div className={styles.container}>
      <article className={styles.chapter}>
        <header className={styles.header}>
          <nav className={styles.breadcrumb}>
            <p>Book 2 / Part 1 / Chapter 1</p>
          </nav>
          <h1 className={styles.title}>Chapter 1: Legal Repercussions</h1>
        </header>

        <div className={styles.content}>
          <section id="introduction" className={styles.section}>
            <p className={styles.lead}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
              ipsum ex, bibendum nec facilisis ac, tempus non arcu. Nulla at
              consequat nisl. Duis laoreet quis leo non mollis.
            </p>
          </section>

          <section id="death" className={styles.section}>
            <h2 className={styles.sectionTitle}>A: Death</h2>

            <div id="section1" className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Section 1: Content</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                ipsum ex. Lorem ipsum dolor sit amet, consectetur adipiscing
                elit. Aliquam ipsum ex, bibendum nec facilisis ac, tempus non
                arcu. Nulla at consequat nisl. Duis laoreet quis leo non mollis.
              </p>
            </div>

            <div id="section2" className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Section 2: Content</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                ipsum ex. Lorem ipsum dolor sit amet, consectetur adipiscing
                elit. Aliquam ipsum ex, bibendum nec facilisis ac, tempus non
                arcu. Nulla at consequat nisl. Duis laoreet quis leo non mollis.
              </p>
            </div>
          </section>

          {/* Tags Section */}
          <section id="tags" className={styles.tagsSection}>
            <h3 className={styles.tagsTitle}>Chapter Tags</h3>
            <div className={styles.tagsContainer}>
              {tags.map((tag, index) => (
                <span key={index} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>

      <aside className={styles.tocSidebar}>
        <div className={styles.tocContainer}>
          <h3 className={styles.tocTitle}>Table of Contents</h3>
          <ul className={styles.tocList}>
            <li>
              <button>Introduction</button>
            </li>
            <li>
              <button>A: Death</button>
            </li>
            <li>
              <button>Section 1: Content</button>
            </li>
            <li>
              <button>Section 2: Content</button>
            </li>
            <li>
              <button>Tags</button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default ChapterTemplate;
