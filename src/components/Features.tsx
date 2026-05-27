import { useEffect, useState } from "react";
import styles from "./Features.module.css";

const NEUTRAL_IMAGE = "/images/canvas-state-0.png";
// Hold the neutral state long enough for the fade-out to complete
// before the new state image begins fading in. Matches the CSS
// opacity transition duration on .animationImage.
const TRANSITION_MS = 600;

type Item = {
  number: string;
  title: string;
  body: string;
  image: string;
  defaultOpen?: boolean;
  locked?: boolean;
};

const items: Item[] = [
  {
    number: "01",
    title: "You bring models. We bring the compute.",
    body: "Get complete AI factories integrating high-density power, liquid cooling, and NVIDIA GPUs into one system designed for peak AI performance.",
    image: "/images/canvas-state-1.png",
    defaultOpen: true,
    locked: true,
  },
  {
    number: "02",
    title: "Your supercomputer. Your rules.",
    body: "Accelerate every stage of your AI lifecycle. Train foundation models and serve billions of tokens.",
    image: "/images/canvas-state-2.png",
  },
  {
    number: "03",
    title: "Orchestration, handled.",
    body: "Run large-scale AI workloads without the operational burden. We manage your clusters so you can focus on innovation.",
    image: "/images/canvas-state-3.png",
  },
  {
    number: "04",
    title: "Experts included.",
    body: "Co-engineer your workloads with the very people building the infrastructure behind the world's most advanced models.",
    image: "/images/canvas-state-4.png",
  },
];

export default function Features() {
  const initialIndex = items.findIndex((it) => it.defaultOpen);
  const [openIndex, setOpenIndex] = useState(initialIndex);
  // Image shown on the right. -1 means the neutral state-0 image.
  // Briefly drops to -1 between accordion switches so the slab highlight
  // resets before the new one lights up.
  const [displayedIndex, setDisplayedIndex] = useState(initialIndex);

  useEffect(() => {
    if (displayedIndex === openIndex) return;
    setDisplayedIndex(-1);
    const t = setTimeout(() => setDisplayedIndex(openIndex), TRANSITION_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex]);

  const handleToggle = (i: number, locked?: boolean) => {
    if (i === openIndex && locked) return;
    setOpenIndex(i === openIndex ? -1 : i);
  };

  return (
    <section className="pt-xl pb-xl module-comp">
      <div className="container">
        <div className="stack--md">
          {/* Section heading */}
          <div className={`dark-mode ${styles.titleBlock}`}>
            <div className={`${styles.gridX} ${styles.gridMarginX}`}>
              <div className={`${styles.cell} ${styles.medium7}`}>
                <h2 className="h2">
                  Built for AI. Ready for superintelligence.
                </h2>
              </div>
            </div>
          </div>

          {/* Accordion + illustration grid */}
          <div className={`${styles.gridX} ${styles.gridMarginX}`}>
            <div className={`${styles.cell} ${styles.medium7}`}>
              <div className={styles.accordion}>
                {items.map((item, i) => {
                  const isOpen = i === openIndex;
                  return (
                    <div key={item.number} className={styles.accordionItem}>
                      <div className={styles.accordionItemNumberColumn}>
                        <span
                          className={`h5 ${styles.accordionActiveItemNumber} ${
                            isOpen ? styles.active : ""
                          }`}
                          aria-hidden="true"
                        >
                          {item.number}
                        </span>
                      </div>
                      <div className={styles.accordionItemContentColumn}>
                        <h3 className={styles.accordionItemHeader}>
                          <button
                            type="button"
                            className={styles.accordionItemHeaderButton}
                            aria-expanded={isOpen}
                            data-locked={item.locked ? "true" : undefined}
                            onClick={() => handleToggle(i, item.locked)}
                          >
                            <span className={styles.accordionItemTitle}>
                              {item.title}
                            </span>
                            <span
                              className={styles.accordionToggle}
                              aria-hidden="true"
                            >
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                        </h3>
                        <div
                          className={`${styles.accordionItemContent} ${
                            isOpen ? styles.accordionItemContentOpen : ""
                          }`}
                          role="region"
                          inert={!isOpen}
                        >
                          <div className={styles.accordionItemRich}>
                            <div>{item.body}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: isometric datacenter illustration container
                Mirrors lambda.ai DOM: container > inner div > canvas/image.
                Image swaps to match the active accordion item. */}
            <div className={`${styles.cell} ${styles.medium5}`}>
              <div className={styles.animationContainer} aria-hidden="true">
                <div className={styles.animationInner}>
                  <img
                    src={NEUTRAL_IMAGE}
                    alt=""
                    className={`${styles.animationImage} ${
                      displayedIndex === -1 ? styles.animationImageActive : ""
                    }`}
                  />
                  {items.map((item, i) => (
                    <img
                      key={item.number}
                      src={item.image}
                      alt=""
                      className={`${styles.animationImage} ${
                        i === displayedIndex ? styles.animationImageActive : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="sectionBorder" />
    </section>
  );
}
