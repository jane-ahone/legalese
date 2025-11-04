import Header from "@/components/organisms/layout/Headers/HeaderLanding/Header";
import styles from "./about.module.css";

export default function About() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <main className={styles.main}>
          <h1 className={styles.title}>ABOUT US</h1>

          <section className={styles.content}>
            <p>
              Legalese is your comprehensive legal research platform, designed
              to make law accessible to everyone. We believe that understanding
              the law shouldn&rsquo;t require a law degree, which is why
              we&rsquo;ve built a powerful yet intuitive tool that simplifies
              legal research for professionals, students, and citizens alike.
            </p>

            <p>
              Our platform provides instant access to an extensive database of
              laws, regulations, and legal precedents. With advanced search
              capabilities and user-friendly navigation, you can quickly find
              the information you need, whether you&rsquo;re preparing for a
              case, conducting academic research, or simply seeking to
              understand your rights and obligations.
            </p>

            <p>
              Founded by a team of legal professionals and technology
              innovators, Legalese combines decades of legal expertise with
              cutting-edge technology. We&rsquo;re committed to transparency,
              accuracy, and empowering individuals with the knowledge they need
              to make informed decisions. Our mission is to democratize legal
              information and bridge the gap between complex legal language and
              everyday understanding.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}
