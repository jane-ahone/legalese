import clsx from "clsx";
import styles from "./versionHistoryTable.module.css";

interface VersionHistoryType {
  version: string;
  changes: string;
  enacted: string;
  current: boolean;
}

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
const VersionHistoryTable = () => {
  return (
    <section className={styles.versionSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Version history</h2>
        <p className={styles.sectionSubTitle}>
          Overview of history of the penal code
        </p>
        <table className={styles.table}>
          <tbody className={styles.tableBody}>
            {versionHistory.map((item, index) => (
              <tr key={index} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <div className={styles.versionCell}>
                    <span className={styles.versionBadge}>{item.version}</span>
                    {item.current && (
                      <span className={styles.currentBadge}>CURRENT</span>
                    )}
                  </div>
                </td>
                <td className={clsx(styles.tableCell, styles.changesCell)}>
                  {item.changes}
                  <div className={styles.mobileEnacted}>{item.enacted}</div>
                </td>
                <td
                  className={clsx(
                    styles.tableCell,
                    styles.hideOnMobile,
                    styles.enactedCell
                  )}
                >
                  {item.enacted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.note}>
        <p className={styles.noteText}>
          <span className={styles.noteBold}>Note:</span> The version marked as
          &quot;CURRENT&quot; represents the version of the Penal Code currently
          reflected in this application.
        </p>
      </div>
    </section>
  );
};

export default VersionHistoryTable;
