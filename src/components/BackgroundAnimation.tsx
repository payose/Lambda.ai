import UnicornScene from "unicornstudio-react";
import styles from "./BackgroundAnimation.module.css";

const PROJECT_URL =
  "https://lambda.ai/hubfs/web-static/motion/superintelligence-II-1.json";

export default function BackgroundAnimation() {
  return (
    <div aria-hidden="true">
      <div className={`${styles.backgroundAnimation} ${styles.heroBg} hero-bg`}>
        <div
          style={{
            width: "100%",
            height: "100%",
            ["--unicorn-width" as string]: "100%",
            ["--unicorn-height" as string]: "100%",
          }}
          className={`${styles.animationContainer} ${styles.fadeIn}`}
        >
          <UnicornScene
            jsonFilePath={PROJECT_URL}
            width="1800px"
            height="1125px"
            altText="Scene"
            ariaLabel="Scene"
          />
        </div>
      </div>
    </div>
  );
}
