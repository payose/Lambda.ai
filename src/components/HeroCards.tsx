import { useState } from "react";
import styles from "./HeroCards.module.css";

type Card = {
  title: string;
  copy: string;
  buttonText: string;
  buttonHref: string;
};

const cards: Card[] = [
  {
    title: "You bring models. We bring compute.",
    copy: "Complete AI factories with high-density power, liquid cooling, and NVIDIA GPUs in one system.",
    buttonText: "Learn more",
    buttonHref: "/ai-infrastructure",
  },
  {
    title: "Your supercomputer. Your rules.",
    copy: "Train foundation models and serve billions of tokens on dedicated, single-tenant infrastructure.",
    buttonText: "Learn more",
    buttonHref: "/superintelligence",
  },
  {
    title: "Experts and orchestration included.",
    copy: "Managed clusters and co-engineering from the team building infrastructure for the largest AI labs.",
    buttonText: "Learn more",
    buttonHref: "/superclusters",
  },
];

export default function HeroCards() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div
      className={styles.heroCards}
      style={{ ["--cards-expanded-height" as string]: "308px" }}
    >
      {cards.map((card, i) => {
        const isOpen = i === openIndex;
        const cls = `${styles.heroCard} ${isOpen ? styles.isOpen : ""}`;
        return (
          <div
            key={card.title}
            className={cls}
            style={{ ["--card-index" as string]: i }}
            onMouseEnter={() => setOpenIndex(i)}
            onFocus={() => setOpenIndex(i)}
            tabIndex={0}
          >
            <div className={styles.cardNumber} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className={styles.content}>
              <h2 className={styles.cardTitle}>{card.title}</h2>
              <p className={styles.cardCopy}>{card.copy}</p>
            </div>
            <a
              href={card.buttonHref}
              className={styles.button}
              aria-label={card.buttonText}
            >
              {card.buttonText}
            </a>
          </div>
        );
      })}
    </div>
  );
}
