import React from "react";
import styles from "./DescriptionCard.module.css";

type CardData = {
  title: string;
  subtitle: string;
  desc: string;
};

interface DescriptionCardsProps {
  data: CardData[];
}

const DescriptionCards: React.FC<DescriptionCardsProps> = ({ data }) => {
  return (
    <section className={styles.cardsContainer} aria-label="Description Cards">
      {data.map((item, index) => (
        <div
          key={index}
          className={styles.card}
          aria-labelledby={`card-title-${index}`}
        >
          <h2 id={`card-title-${index}`} className={styles.title}>
            &quot;Neither ignorance of the law nor motive shall be material to
            criminal responsibility.&#34; - Section 75, Cameroon Penal Code
          </h2>
        </div>
      ))}
    </section>
  );
};

export default DescriptionCards;
