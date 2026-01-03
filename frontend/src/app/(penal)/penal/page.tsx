"use client";

import Card from "@/components/features/Card";
import styles from "./page.module.css";

import clsx from "clsx";
import PenalTree from "@/components/features/penal/PenalTree";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import VersionHistoryTable from "@/components/features/penal/VersionHistoryTable";

// const data: SectionDataType[] = [
//   {
//     title: "Books",
//     desc: "The Cameroonian Penal Code is divided into two main Books. Book I sets out general provisions such as definitions, scope of application, types of penalties, rules on criminal responsibility, and procedural matters. Book II contains special provisions dealing with specific offences (crimes and misdemeanors) and their corresponding penalties.",
//     href: "/penal/book-1",
//   },
//   {
//     title: "Parts",
//     desc: "Each Book is subdivided into Parts. For example, in Book II (Special Provisions), the Parts group together broad categories of offences: offences against the State, against persons, against property, and against public order. ",
//     href: "/penal/book-1/part-1",
//   },
//   {
//     title: "Chapters",
//     desc: "Within each Part, the Code is further divided into Chapters. Each Chapter focuses on a narrower category of offences. For example, under offences against persons, there are Chapters on homicide, bodily harm, sexual offences, and family-related offences. Chapters provide a structured pathway down to individual sections (articles).",
//     href: "/penal/book-1/part-1/chapter-1",
//   },
// ];

const cardContent = [
  {
    title: "Basic Law Concepts",
    subtitle:
      "Understand cocnepts such as recidivism, how the loaw defines different offences...",
  },
  {
    title: "Death Penalty",
    subtitle: "Understand the things that can send you to death penalty.",
  },
  {
    title: "Aggravation",
    subtitle: "Understand the things that can make sentences worse.",
  },
  {
    title: "Mitigation",
    subtitle: "Understand the things that can make sentences easier.",
  },
  {
    title: "A Begineer's Guide to Imprisonment",
    subtitle: "Everything you need to know about prison terms.",
  },
];

const navItems = [
  { id: "book-1", label: "Book 1", icon: "🎓", hasDropdown: true },
  { id: "book-2", label: "Book 2", hasDropdown: true },
];

const VISIBLECARDS = 3;

const maxIndex = cardContent.length - VISIBLECARDS;

const Penal = () => {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prev = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  console.log(index);

  return (
    <>
      <Header options={navItems} />
      <PenalTree />
      {/* Popular Sections */}
      <section className={styles.popularSection}>
        <div className={styles.gridOverlay} />
        <h2 className={styles.sectionTitlePop}>Need a Guide?</h2>
        <h2 className={styles.sectionSubTitlePop}>
          Get started with articles on specific topics
        </h2>
        <div className={styles.controls}>
          <button onClick={prev} disabled={index === 0}>
            <ArrowLeft width={32} color="white" />
          </button>
          <button onClick={next} disabled={index === maxIndex}>
            <ArrowRight width={32} color="white" />
          </button>
        </div>
        <div
          className={clsx(styles.cardsGrid)}
          style={{
            transform: `translateX(-${index * (100 / VISIBLECARDS)}%)`,
          }}
        >
          {cardContent.map((content, index) => (
            <Card
              className={styles.cardContent}
              key={index}
              title={content.title}
              description={content.subtitle}
            />
          ))}
        </div>
      </section>

      {/* Version History Section */}
      <VersionHistoryTable />
    </>
  );
};

export default Penal;
