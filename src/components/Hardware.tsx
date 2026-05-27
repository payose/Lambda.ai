import { useState } from "react";
import styles from "./Hardware.module.css";

type Product = {
  title: string;
  description: string;
  image: string;
};

const products: Product[] = [
  {
    title: "NVIDIA VR200 NVL72",
    description: "Rack-scale systems optimized for agentic AI.",
    image: "/images/vr200.jpg",
  },
  {
    title: "NVIDIA GB300 NVL72",
    description: "Rack-scale systems optimized for AI reasoning",
    image: "/images/gb300.png",
  },
  {
    title: "NVIDIA HGX B300",
    description: "Peak performance per watt for the largest training runs",
    image: "/images/hgx-b300.png",
  },
  {
    title: "NVIDIA HGX B200",
    description: "Versatile fine-tuning and inference",
    image: "/images/hgx-b200.png",
  },
];

export default function Hardware() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.hardwareSection}>
      <div className={styles.hardwareInner}>
        <div className={styles.hardwareTitleBlock}>
          <div className={styles.hardwareTitleLeft}>
            <h2 className={styles.hardwareHeading}>
              The engines of
              <br />
              superintelligence
            </h2>
          </div>
          <div className={styles.hardwareTitleRight}>
            <p className={styles.hardwareSubtitle}>
              Give your team the computational precision to train foundation
              models and serve inference at global scale.
            </p>
          </div>
        </div>

        <div className={styles.hardwareAccordionItems}>
          {products.map((product, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={product.title}
                type="button"
                className={`${styles.hardwareAccordionItem} ${
                  isActive ? styles.hardwareActive : ""
                }`}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(i)}
              >
                <div
                  className={`${styles.hardwareAccordionImage} ${
                    isActive ? styles.hardwareActiveImage : ""
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    width={410}
                    height={410}
                    className={styles.hardwareAccordionImg}
                  />
                </div>
                <div className={styles.hardwareAccordionItemInner}>
                  <div
                    className={`${styles.hardwareAccordionTextContent} ${
                      isActive ? styles.hardwareActiveTextContent : ""
                    }`}
                  >
                    <h3 className={styles.hardwareAccordionItemTitle}>
                      {product.title}
                    </h3>
                    <div
                      className={`${styles.hardwareAccordionItemRichText} ${
                        isActive ? styles.hardwareActiveRichText : ""
                      }`}
                    >
                      {product.description}
                    </div>
                  </div>
                </div>
                <div
                  className={`${styles.hardwareAccordionItemIndicator} ${
                    isActive ? styles.hardwareActiveIndicator : ""
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
