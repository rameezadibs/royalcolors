"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const HEADLINE_PHRASES = [
  "Creative Excellence",
  "Limitless Creativity",
  "Distinctive Designs",
  "Powerful Branding",
  "Exceptional Printing",
  "Endless Possibilities",
] as const;

const LONGEST_PHRASE = "Endless Possibilities";
const HOLD_DURATION_MS = 3000;

interface AnimatedHeroHeadlineProps {
  prefersReducedMotion: boolean;
}

export const AnimatedHeroHeadline: React.FC<AnimatedHeroHeadlineProps> = ({
  prefersReducedMotion,
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  const introFinished = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("rc-intro-complete", onStoreChange);
      return () => window.removeEventListener("rc-intro-complete", onStoreChange);
    },
    () => document.documentElement.dataset.rcIntro === "skip",
    () => false
  );

  const isTabHidden = useSyncExternalStore(
    (onStoreChange) => {
      document.addEventListener("visibilitychange", onStoreChange);
      return () =>
        document.removeEventListener("visibilitychange", onStoreChange);
    },
    () => document.hidden,
    () => false
  );

  useEffect(() => {
    if (!introFinished || prefersReducedMotion || isTabHidden) {
      return;
    }

    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HEADLINE_PHRASES.length);
    }, HOLD_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [introFinished, prefersReducedMotion, isTabHidden]);

  const activePhrase = prefersReducedMotion
    ? HEADLINE_PHRASES[0]
    : HEADLINE_PHRASES[phraseIndex];

  return (
    <div className="space-y-3 xl:space-y-4">
      {/* Editorial Eyebrow */}
      <div className="flex items-center justify-between gap-3">
        <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium tracking-[0.18em] text-[#52525B] uppercase sm:text-xs">
          UAE&apos;S CREATIVE DESIGN &amp; PRODUCTION PARTNER
        </p>
      </div>

      {/* Single Semantic H1 (server-rendered & stable for SEO/screen readers) */}
      <h1 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.15rem,4.2vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#121212]">
        <span className="sr-only">Creative Excellence Beyond Ordinary!</span>

        {/* Clipped Vertical Carousel Line 1 (zero layout shift via invisible spacer) */}
        <span
          aria-hidden="true"
          className="relative block overflow-hidden"
        >
          {/* Reserves exact height of longest phrase across all breakpoints */}
          <span className="invisible block select-none" aria-hidden="true">
            {LONGEST_PHRASE}
          </span>

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={activePhrase}
              initial={
                prefersReducedMotion ? false : { y: "100%", opacity: 0 }
              }
              animate={{ y: "0%", opacity: 1 }}
              exit={
                prefersReducedMotion ? undefined : { y: "-100%", opacity: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.56,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0 block text-[#121212]"
            >
              {activePhrase}
            </motion.span>
          </AnimatePresence>
        </span>

        {/* Permanent Stationary Line 2 */}
        <span aria-hidden="true" className="mt-1.5 block text-[#E52B38]">
          Beyond Ordinary!
        </span>
      </h1>

      {/* Concise Supporting Description */}
      <p className="max-w-[52ch] text-[14px] leading-[1.65] text-[#121212]/72 sm:text-[15px] xl:text-[15.5px]">
        Your trusted partner for{" "}
        <strong className="font-semibold text-[#121212]">
          creative design, printing, branding and custom manufacturing
        </strong>{" "}
        solutions across the UAE.
      </p>
    </div>
  );
};
