import { useEffect, useState } from "react";
import styles from "./FontSwap.module.css";

type Phase = "sans" | "highlight" | "pixel";

type Props = {
  children: string;
  /** Initial delay into each cycle before the highlight phase starts (ms). */
  delay: number;
  /** Total cycle length (ms). */
  loopDuration: number;
  /** How long the white highlight box stays before fading to pixel-only. */
  highlightHold?: number;
  /** How long the pixel-with-text-shadow lingers before returning to sans. */
  pixelHold?: number;
};

/**
 * Mirrors the lambda.ai `font-swap-island` DOM:
 *
 *   <span data-highlight="none|highlight">
 *     <span aria-hidden style="position:absolute;visibility:hidden;font-family:var(--font-pixel)">u</span>
 *     <span style="font-family: var(--font-sans|--font-pixel)"><span>u</span></span>
 *   </span>
 *
 * Cycle: sans (none) → highlight (pixel + white box) → pixel (pixel, no box) → sans
 *
 * Captured per-letter timings: u → 1000, e → 4000, a → 7000, loopDuration 11000.
 */
export default function FontSwap({
  children,
  delay,
  loopDuration,
  highlightHold = 450,
  pixelHold = 1400,
}: Props) {
  const [phase, setPhase] = useState<Phase>("sans");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const cycle = () => {
      timers.push(setTimeout(() => setPhase("highlight"), delay));
      timers.push(
        setTimeout(() => setPhase("pixel"), delay + highlightHold),
      );
      timers.push(
        setTimeout(
          () => setPhase("sans"),
          delay + highlightHold + pixelHold,
        ),
      );
    };

    cycle();
    const intervalId = setInterval(cycle, loopDuration);

    return () => {
      clearInterval(intervalId);
      timers.forEach(clearTimeout);
    };
  }, [delay, loopDuration, highlightHold, pixelHold]);

  const usePixelFont = phase !== "sans";

  return (
    <span
      className={styles.island}
      data-highlight={phase === "highlight" ? "highlight" : "none"}
    >
      <span aria-hidden="true" className={styles.ghost}>
        {children}
      </span>
      <span
        className={styles.letter}
        data-font={usePixelFont ? "pixel" : "sans"}
        style={{
          fontFamily: usePixelFont ? "var(--font-pixel)" : "var(--font-sans)",
        }}
      >
        <span>{children}</span>
      </span>
    </span>
  );
}
