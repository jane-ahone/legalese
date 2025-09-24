"use client";

import Card from "@/components/organisms/Card";
import styles from "./page.module.css";
import Sidebar from "@/components/organisms/layout/Sidebar/Sidebar";
import HeaderSub from "@/components/organisms/layout/HeaderSub/page";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
interface SectionDataType {
  title: string;
  desc: string;
  href: string;
}

const data: SectionDataType[] = [
  {
    title: "Books",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor n reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    href: "/penal/book-1",
  },
  {
    title: "Parts",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor n reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    href: "/penal/book-1/part-1",
  },
  {
    title: "Chapters",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor n reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    href: "/penal/book-1/part-1/chapter-1",
  },
];

const Section = ({ title, desc, href }: SectionDataType) => {
  return (
    <section className={styles.section} aria-labelledby="books-title">
      <Link href={href}>
        <h2 id="books-title" className={styles.sectionTitle}>
          {title}
        </h2>
      </Link>
      <p className={styles.sectionDesc}>{desc}</p>
    </section>
  );
};

const Penal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className={styles.penalContainer}>
      <HeaderSub setIsOpen={setIsOpen} />

      <div
        id="sidebar-modal"
        className={clsx(styles.penalModal, { [styles.finalPosition]: isOpen })}
      >
        <Sidebar setIsOpen={setIsOpen} isOpen={isOpen} />
      </div>

      <section className={styles.penal}>
        <header className={styles.header}>
          <h1 className={styles.headerTitle}>Penal Code</h1>
          <p className={styles.headerDesc}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </header>

        {data.map((value, index) => (
          <Section
            key={index}
            title={value.title}
            desc={value.desc}
            href={value.href}
          />
        ))}

        <section className="py-20 bg-gray-100">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-left mb-12">
              Popular Sections
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card />
              <Card />
              <Card />
              <Card />
            </div>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Penal;
