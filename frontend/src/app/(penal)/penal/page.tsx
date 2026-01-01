"use client";

import Card from "@/components/features/Card";
import styles from "./page.module.css";

import { useState } from "react";
import clsx from "clsx";
import Header from "@/components/ui/layout/Header/CategoryHeader";
import Sidebar from "@/components/ui/layout/Sidebar";
import PenalTree from "@/components/features/penal/PenalTree";

// interface SectionDataType {
//   title: string;
//   desc: string;
//   href: string;
// }

interface VersionHistoryType {
  version: string;
  changes: string;
  enacted: string;
  current: boolean;
}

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

const versionHistory: VersionHistoryType[] = [
  {
    version: "Post-2016: implementing provisions & smaller amendments",
    changes:
      "After 2016 there have been implementing decrees and various regulatory or sectoral measures referencing or operationalizing the reformed Penal Code (criminal procedure, enforcement, specialised offences).",
    enacted: "2016-present",
    current: false,
  },
  {
    version: "Law No. 2016/007 (12 Jul 2016) — comprehensive reform",
    changes:
      "Major overhaul and codification: introduced alternative sanctions (e.g., community service/work of general interest), extended criminal liability of legal persons, strengthened protection for women, children and vulnerable persons (e.g., criminalisation of FGM and sexual harassment), added and updated offences (cybercrime, money-laundering, trafficking, IP offences), revised sentencing structure and juvenile responsibility rules.",
    enacted: "2016-07-12",
    current: true,
  },
  {
    version: "Law No. 90-61 (19 Dec 1990) — selected amendments",
    changes:
      "1990 amendment package changed numerous sections (including higher penalties in certain cases, new/adjusted provisions on contempt of public bodies, and other substantive and procedural provisions). The 1990 laws are a notable modernization and expansion of criminal provisions.",
    enacted: "1990-12-19",
    current: false,
  },
  {
    version: "Loi n°67/LF/1 (12 Jun 1967)",
    changes:
      "Promulgation/entry into force of the consolidated Penal Code (Code pénal n°67/LF/1) that became the principal source of criminal law for the Republic; early consolidation of the 1965 foundations into a full criminal code.",
    enacted: "1967-06-12",
    current: false,
  },
  {
    version: "Loi n°65-LF-24 (12 Nov 1965)",
    changes:
      "Initial institution of a new national penal law framework (institution du Code pénal). This act began the process of unifying criminal law provisions in post-independence Cameroon.",
    enacted: "1965-11-12",
    current: false,
  },
];

// const Section = ({ title, desc, href }: SectionDataType) => {
//   return (
//     <section className={styles.section} aria-labelledby="books-title">
//       <Link href={href}>
//         <h2 id="books-title" className={styles.sectionTitle}>
//           {title}
//         </h2>
//       </Link>
//       <p className={styles.sectionDesc}>{desc}</p>
//     </section>
//   );
// };

const Penal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Header />
      <main className={styles.penalContainer}>
        <div
          id="sidebar-modal"
          className={clsx(styles.penalModal, {
            [styles.finalPosition]: isOpen,
          })}
        >
          <Sidebar
            activateMobileNavStyling={true}
            onClose={() => setIsOpen(false)}
            isOpen={isOpen}
          />
        </div>

        <section className={styles.hero}>
          {/* Scales of Justice SVG */}
          <svg
            className={styles.scalesDecoration}
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path
              d="M50 5v90M30 20h40M20 35a10 10 0 0020 0M60 35a10 10 0 0020 0M25 35v-15M75 35v-15"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
          </svg>

          <div className={styles.heroContent}>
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

            <h1 className={styles.heroTitle}>
              <span>Official Legal Documentation</span>
              Penal Code
            </h1>

            <p className={styles.heroDescription}>
              The comprehensive criminal law framework of Cameroon, defining
              offences against persons, property, and public order—guiding
              judicial interpretation and ensuring fair, consistent application
              of justice.
            </p>

            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <div className={styles.statValue}>2</div>
                <div className={styles.statLabel}>Books</div>
              </div>

              <div className={styles.statDivider}></div>

              <div className={styles.stat}>
                <div className={styles.statValue}>370+</div>
                <div className={styles.statLabel}>Articles</div>
              </div>

              <div className={styles.statDivider}></div>

              <div className={styles.stat}>
                <div className={styles.statValue}>2016</div>
                <div className={styles.statLabel}>Enacted</div>
              </div>
            </div>
          </div>

          {/* Cameroon flag accent */}
          <div className={styles.flagAccent}>
            <div className={styles.flagGreen}></div>
            <div className={styles.flagRed}></div>
            <div className={styles.flagYellow}></div>
          </div>
        </section>

        <section className={styles.penal}>
          <h2 className="text-center my-20 font-semibold">Organisation</h2>
          <PenalTree />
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
          {/* Version History Section */}
          <section className="py-20 bg-gray-50">
            <div className="container mx-auto ">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-12">
                Version history
              </h2>
              <div className="overflow-x-scroll">
                <table className="w-full ">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold text-sm md:text-base">
                        Version
                      </th>
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold text-sm md:text-base">
                        Changes
                      </th>
                      <th className="text-left py-4 px-4 text-gray-700 font-semibold text-sm md:text-base hidden sm:table-cell">
                        Enacted
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {versionHistory.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-200 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex flex-col  items-start gap-2">
                            <p className="inline-block bg-gray-800 text-white px-3 py-1 rounded-md text-xs md:text-sm font-mono">
                              {item.version}
                            </p>
                            {item.current && (
                              <p className="inline-block bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                                CURRENT
                              </p>
                            )}
                          </div>
                        </td>
                        <td
                          className={clsx(
                            "py-4 px-4 text-gray-700 text-xs  md:text-base break-keep ",
                            styles.lineBreak
                          )}
                        >
                          {item.changes}
                          <div className="text-xs text-gray-500 mt-1 sm:hidden">
                            {item.enacted}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600 text-sm md:text-base hidden sm:table-cell">
                          {item.enacted}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 p-4 bg-gray-100 border-l-4 border-gray-400 rounded">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Note:</span> The version
                  marked as &quot;CURRENT&quot; represents the version of the
                  Penal Code currently reflected in this application.
                </p>
              </div>
            </div>
          </section>
        </section>
      </main>
    </>
  );
};

export default Penal;
