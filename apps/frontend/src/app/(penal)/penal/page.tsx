"use client";

import Card from "@/components/features/Card";
import styles from "./page.module.css";

import clsx from "clsx";
import PenalTree from "@/components/features/penal/PenalTree";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import VersionHistoryTable from "@/components/features/penal/VersionHistoryTable";

const cardContent = [
  {
    title: "Basic Law Concepts",
    subtitle:
      "Understand concepts such as recidivism, how the loaw defines different offences...",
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

  return (
    <>
      <Header options={navItems} />
      <PenalTree />
      <section className={styles.popularSection}>
        <div className={styles.gridOverlay} />
        <h2 className={styles.popularTitle}>Need a Guide?</h2>
        <h2 className={styles.popularSubTitle}>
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
          className={clsx(styles.cardGrid)}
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
      <VersionHistoryTable />
    </>
  );
};

export default Penal;
