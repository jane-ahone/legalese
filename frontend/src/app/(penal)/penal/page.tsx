"use client";

import Card from "@/components/organisms/Card";
import styles from "./page.module.css";

import Header from "@/components/organisms/layout/Headers/CategoryHeader/header";
import { useState } from "react";
import clsx from "clsx";
import Sidebar from "@/components/organisms/layout/Sidebar/Sidebar";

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

        <header className={styles.header}>
          <h1 className={styles.headerTitle}>Penal Code</h1>
          <p className={styles.headerDesc}>
            {`The Penal Code of Cameroon is the main law that explains what actions are considered crimes and what punishments apply. It is organized into sections that cover general rules and specific offences, like crimes against people, property, or public order. It helps everyone understand what the law allows or forbids, guides judges and lawyers in court, and protect the rights of citizens by making sure punishments are applied fairly and consistently.`}
          </p>
        </header>

        <section className={styles.penal}>
          <h2 className="text-center my-20 font-semibold">Organisation</h2>
          <div className={styles.routeTree}>
            {/* Level 1: Books */}
            <div className="flex flex-col gap-8 ">
              <button className="relative  px-5 py-3 bg-amber-50  text-amber-900 font-semibold rounded-md border-2 border-amber-600 hover:bg-amber-100 transition-colors text-left shadow-sm">
                Book 1: General Provisions
              </button>
              <button className="px-5 py-3 bg-gray-50 text-gray-600 font-semibold rounded-md border-2 border-gray-300 hover:bg-gray-100 transition-colors text-left">
                Book 2: Specific Offences
              </button>
            </div>

            <svg
              className="absolute left-[220px] top-0 pointer-events-none -z-10"
              width="320"
              height="300"
              style={{ overflow: "visible" }}
            >
              <path
                d="M 0 24 C 120 24, 200 10, 310 10"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 0 24 C 120 24, 200 85, 310 85"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 0 24 C 120 24, 200 160, 310 160"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 0 24 C 120 24, 200 235, 310 235"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            <svg
              className="absolute !hidden left-[220px] top-[80px] pointer-events-none -z-10"
              width="320"
              height="300"
              style={{ overflow: "visible" }}
            >
              {/* Line to Part 1 */}
              <path
                d="M 0 24 C 100 24, 250 -65, 310 -65"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              {/* Line to Part 2 */}
              <path
                d="M 0 24 C 100 24, 250 10, 310 10"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              {/* Line to Part 3 */}
              <path
                d="M 0 24 C 100 24, 250 85, 310 85"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              {/* Line to Part 4 */}
              <path
                d="M 0 24 C 100 24, 250 160, 310 160"
                stroke="#666"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            {/* Level 2: Parts for Book 1 */}
            <div className="flex flex-col gap-12 bg-[#f9f9f9] relative z-20 ml-8">
              <p className="text-gray-800 font-medium max-w-[400px] ">
                Part 1: Criminal Law
              </p>
              <p className="text-gray-800 font-medium max-w-[400px]">
                Part 2: Punishment and Preventions
              </p>
              <p className="text-gray-800 font-medium max-w-[400px]">
                Part 3: Criminal Responsibilities of Natural Persons and
                Corporate Bodies
              </p>
              <p className="text-gray-800 font-medium max-w-[400px]">
                Part 4: State Laws
              </p>
            </div>

            {/* Level 3: Chapters under each Part of Book 1 */}
            <div className="flex flex-col gap-8">
              {/* Chapters for Part 1: Criminal Law */}
              <div className="flex flex-col gap-2">
                <p className="text-gray-600 text-sm">
                  Chapter 1: Preliminary Provisions
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 2: Application of Criminal Law
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 3: Application of Space
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 3: Foreign Criminal Law and Judgements
                </p>
              </div>

              {/* Chapters for Part 2: Punishments */}
              <div className="flex flex-col gap-2">
                <p className="text-gray-600 text-sm">
                  Chapter 1: Preliminary Provisions
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 2: Principal Penalties
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 3: Accessory Penalties
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 4: Preventive Measures
                </p>
                <p className="text-gray-600 text-sm">Chapter 5: Recognizance</p>
                <p className="text-gray-600 text-sm">
                  Chapter 6: Concurrent and Consecutive Sentences
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 7: Suspension and Remission of Sentence
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 8: Expungement of Conviction
                </p>
              </div>

              {/* Chapters for Part 3: Criminal Responsibility */}
              <div className="flex flex-col gap-2">
                <p className="text-gray-600 text-sm">
                  Chapter 1: General Provisions
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 2: Irresponsibility and Diminished Responsibility
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 3: Aggravation of Criminal Responsibility of Natural
                  Persons and Corporate Bodies
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 4:Mitigation and Selection of Sentence
                </p>
                <p className="text-gray-600 text-sm">
                  Chapter 5:Attempt and Conspiracy
                </p>
                <p className="text-gray-600 text-sm">Chapter 6:Participation</p>
              </div>

              {/* Chapters for Part 4: Circumstances Affecting Criminal Responsibility */}
              <div className="flex flex-col gap-2">
                <p className="text-gray-600 text-sm">Chapter 1:</p>
              </div>
            </div>
          </div>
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
