import BackgroundAnimation from "./BackgroundAnimation";
import FontSwap from "./FontSwap";
import HeroCards from "./HeroCards";
import styles from "./Hero.module.css";

const HEADING_TEXT = "Supercomputers for training and inference";

export default function Hero() {
  return (
    <section
      id="section-home-hero"
      className={`pt-xl pb-xl module-comp ${styles.homeHero}`}
    >
      <div className={styles.wrapper}>
        <BackgroundAnimation />

        <p className={styles.eyebrow}>The Superintelligence Cloud</p>

        {/* Reduced-motion fallback — static plain text */}
        <h1 className={`h1-large ${styles.reducedMotionTitle}`}>
          <span>{HEADING_TEXT}</span>
        </h1>

        {/* Main heading — letters u / e / a cycle to pixel font */}
        <h1 className={`h1-large ${styles.heroTitle}`}>
          <span className="sr-only">{HEADING_TEXT}</span>
          <span aria-hidden="true">
            <span className="no-wrap">
              S
              <FontSwap delay={1000} loopDuration={11000}>u</FontSwap>
              percomput
              <FontSwap delay={4000} loopDuration={11000}>e</FontSwap>
              rs{" "}
            </span>
            <br className={styles.breakline} />
            <span className="no-wrap">for</span> training{" "}
            <span className="no-wrap">
              <FontSwap delay={7000} loopDuration={11000}>a</FontSwap>nd
            </span>{" "}
            inference
          </span>
        </h1>

        <div className={`container ${styles.titleContainer}`}>
          <div className={styles.buttonGroup} data-align="center">
            <a
              href="/sign-up"
              className={styles.button}
              aria-label="Launch GPU instance"
            >
              Launch GPU instance
            </a>
            <a
              href="/talk-to-our-team"
              className={`${styles.button} ${styles.buttonSecondary}`}
              aria-label="Talk to our team"
            >
              Talk to our team
            </a>
          </div>
        </div>

        <div className="container">
          <HeroCards />
        </div>
      </div>
    </section>
  );
}
