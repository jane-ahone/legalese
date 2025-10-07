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
          <div className={styles.numbering} aria-hidden="true">
            {index + 1}
          </div>

          <h2 id={`card-title-${index}`} className={styles.title}>
            {item.title}
          </h2>
          <h3 className={styles.subtitle}>{item.subtitle}</h3>
          <p className={styles.description}>{item.desc}</p>
        </div>
      ))}
    </section>
  );
};

export default DescriptionCards;























