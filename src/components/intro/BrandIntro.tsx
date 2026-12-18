"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";

const SESSION_KEY = "rc_intro_seen";

// Exact X right-edges of each letter in "ROYAL COLORS" inside public/logo.png (2871x2260)
const LETTER_CLIP_X = [
  444, // R
  715, // O
  896, // Y
  1074, // A
  1300, // L
  1625, // C
  1880, // O
  2060, // L
  2305, // O
  2505, // R
  2725, // S
] as const;

const WORDMARK_MIN_X = 144;
const WORDMARK_WIDTH = 2582;

const OUTLINE_PATHS = [
  // Royal crown silhouette + jewels
  {
    d: "M 1225 275 L 1198 178 L 1285 215 L 1345 142 L 1435 208 L 1525 142 L 1585 215 L 1672 178 L 1645 275 Z",
    delay: 0.2,
    duration: 0.45,
  },
  // Outer mane contour (left + top + right + chin)
  {
    d: "M 1230 300 C 1080 305, 920 355, 815 470 C 725 570, 695 725, 735 895 C 775 1075, 875 1295, 1085 1455 C 1225 1560, 1345 1620, 1435 1650 C 1525 1620, 1645 1560, 1785 1455 C 1995 1295, 2095 1075, 2135 895 C 2175 725, 2145 570, 2055 470 C 1950 355, 1790 305, 1640 300",
    delay: 0.28,
    duration: 0.58,
  },
  // Inner mane lock flow lines (left)
  {
    d: "M 1265 375 C 1100 410, 955 510, 880 650 M 1190 520 C 1040 580, 935 710, 910 885 M 1165 730 C 1055 835, 1030 1015, 1085 1215",
    delay: 0.38,
    duration: 0.48,
  },
  // Inner mane lock flow lines (right)
  {
    d: "M 1605 375 C 1770 410, 1915 510, 1990 650 M 1680 520 C 1830 580, 1935 710, 1960 885 M 1705 730 C 1815 835, 1840 1015, 1785 1215",
    delay: 0.42,
    duration: 0.48,
  },
  // Facial outer contour & brow
  {
    d: "M 1225 655 C 1220 555, 1300 495, 1435 515 C 1570 495, 1650 555, 1645 655 C 1655 785, 1615 955, 1545 1075 C 1500 1150, 1465 1195, 1435 1205 C 1405 1195, 1370 1150, 1325 1075 C 1255 955, 1215 785, 1225 655 Z",
    delay: 0.45,
    duration: 0.45,
  },
  // Eyes, nose bridge, nose & mouth
  {
    d: "M 1275 685 L 1365 705 M 1595 685 L 1505 705 M 1385 735 L 1375 885 M 1485 735 L 1495 885 M 1365 890 L 1505 890 L 1435 960 Z M 1355 1020 Q 1435 1070 1515 1020 M 1265 950 L 1345 960 M 1605 950 L 1525 960",
    delay: 0.55,
    duration: 0.35,
  },
];

const MANE_COLOUR_SECTORS = [
  {
    id: "yellow",
    clipPolygon: "680,220 1350,220 1240,760 1150,1220 680,1220",
    origin: "72% 28%",
    delay: 0.65,
    duration: 0.28,
  },
  {
    id: "orange",
    clipPolygon: "960,220 1440,220 1440,1220 960,1220",
    origin: "65% 22%",
    delay: 0.76,
    duration: 0.28,
  },
  {
    id: "red",
    clipPolygon: "1430,220 2190,220 2190,1130 1580,1130 1430,720",
    origin: "18% 25%",
    delay: 0.88,
    duration: 0.3,
  },
  {
    id: "green",
    clipPolygon: "820,1010 1440,1010 1440,1665 820,1665",
    origin: "35% 15%",
    delay: 1.0,
    duration: 0.28,
  },
  {
    id: "royal-blue",
    clipPolygon: "1560,940 2140,940 2140,1665 1560,1665",
    origin: "20% 20%",
    delay: 1.1,
    duration: 0.28,
  },
  {
    id: "cyan-blue",
    clipPolygon: "1400,1040 1760,1040 1760,1665 1400,1665",
    origin: "30% 10%",
    delay: 1.18,
    duration: 0.27,
  },
] as const;

export const BrandIntro: React.FC = () => {
  const seenInSession = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        return false;
      }
    },
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const [isDone, setIsDone] = useState(false);
  const [letterCount, setLetterCount] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorFading, setCursorFading] = useState(false);
  const [bgFading, setBgFading] = useState(false);
  const [logoFading, setLogoFading] = useState(false);
  const finishedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.documentElement.dataset.rcIntro = "skip";
      window.dispatchEvent(new CustomEvent("rc-intro-complete"));
    } catch {
      // Ignore storage failures in restricted contexts
    }
    document.body.style.overflow = "";
    setIsDone(true);
  }, []);

  useEffect(() => {
    if (seenInSession) return;

    if (reducedMotion) {
      const t1 = window.setTimeout(() => setBgFading(true), 250);
      const t2 = window.setTimeout(() => setLogoFading(true), 420);
      const t3 = window.setTimeout(finishIntro, 700);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
      };
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers: number[] = [];

    // 1.00s -> 1.95s: Letter-by-letter typewriter reveal of ROYAL COLORS
    timers.push(window.setTimeout(() => setCursorVisible(true), 960));
    LETTER_CLIP_X.forEach((_, idx) => {
      const t = 1000 + idx * 86; // 1.00s .. 1.86s
      timers.push(window.setTimeout(() => setLetterCount(idx + 1), t));
    });

    // 2.15s: Fade cursor out after brief blink
    timers.push(window.setTimeout(() => setCursorFading(true), 2120));

    // 2.45s: Pure white background begins dissolving to reveal mounted homepage
    timers.push(window.setTimeout(() => setBgFading(true), 2450));

    // 2.75s: Completed logo remains briefly over emerging homepage, then gently fades
    timers.push(window.setTimeout(() => setLogoFading(true), 2750));

    // 3.22s: Unmount overlay cleanly
    timers.push(window.setTimeout(finishIntro, 3220));

    // Fail-safe timer so overlay can never permanently block page
    timers.push(window.setTimeout(finishIntro, 3900));

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [finishIntro, reducedMotion, seenInSession]);

  if (isDone || seenInSession) return null;

  const effectiveLetterCount = reducedMotion ? LETTER_CLIP_X.length : letterCount;
  const currentClipX =
    effectiveLetterCount === 0
      ? WORDMARK_MIN_X
      : LETTER_CLIP_X[Math.min(effectiveLetterCount - 1, LETTER_CLIP_X.length - 1)];
  const cursorLeftPct = ((currentClipX - WORDMARK_MIN_X) / WORDMARK_WIDTH) * 100;

  return (
    <div
      className="rc-intro-root fixed inset-0 z-[70] flex items-center justify-center overflow-hidden select-none"
      role="presentation"
      aria-label="Royal Colors brand introduction"
    >
      {/* Independent Pure White Backdrop (#FFFFFF) */}
      <div
        className={`absolute inset-0 bg-[#FFFFFF] transition-opacity duration-[600ms] ease-out ${
          bgFading ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Centered Horizontal Brand Composition (55-70% desktop width, max-w-[920px]) */}
      <div
        className={`relative z-10 flex w-[88vw] max-w-[920px] flex-col items-center justify-center gap-5 transition-opacity duration-[450ms] ease-out sm:w-[76vw] md:w-[66vw] md:flex-row md:gap-8 lg:gap-10 ${
          logoFading ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Left: Progressive Crowned Lion Construction (exact public/logo.png bounds) */}
        <div className="relative aspect-[1490/1544] w-[46vw] max-w-[240px] shrink-0 sm:w-[34vw] md:w-[33%] md:max-w-[300px]">
          <svg
            viewBox="690 113 1490 1544"
            className="h-full w-full overflow-visible"
            aria-label="Royal Colors Crowned Lion"
          >
            <defs>
              {/* Phase B: Facial + Crown region */}
              <clipPath id="rc-lion-face-crown">
                <rect x="1160" y="113" width="550" height="215" rx="16" />
                <ellipse cx="1435" cy="870" rx="285" ry="370" />
              </clipPath>

              {/* Phase C: 6 Mane Colour Sectors */}
              {MANE_COLOUR_SECTORS.map((sector) => (
                <clipPath key={sector.id} id={`rc-mane-${sector.id}`}>
                  <polygon points={sector.clipPolygon} />
                </clipPath>
              ))}
            </defs>

            {/* Phase A: Progressive Vector Outline Construction (0.20s - 0.90s) */}
            {!reducedMotion && (
              <motion.g
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ delay: 1.0, duration: 0.4, ease: "easeOut" }}
              >
                {OUTLINE_PATHS.map((path, idx) => (
                  <motion.path
                    key={idx}
                    d={path.d}
                    fill="none"
                    stroke="#18181B"
                    strokeWidth={6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.9 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: {
                        delay: path.delay,
                        duration: path.duration,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { delay: path.delay, duration: 0.1 },
                    }}
                  />
                ))}
              </motion.g>
            )}

            {/* Phase B: Original Facial Details & Crown Reveal (0.50s - 1.15s) */}
            <motion.g
              clipPath="url(#rc-lion-face-crown)"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ transformOrigin: "1435px 760px" }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { delay: 0.5, duration: 0.58, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <image
                href="/logo.png"
                x="0"
                y="0"
                width="2871"
                height="2260"
                preserveAspectRatio="none"
              />
            </motion.g>

            {/* Phase C: Progressive Directional Mane Colour Reveals */}
            {MANE_COLOUR_SECTORS.map((sector) => (
              <motion.g
                key={sector.id}
                clipPath={`url(#rc-mane-${sector.id})`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ transformOrigin: sector.origin }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        delay: sector.delay,
                        duration: sector.duration,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                <image
                  href="/logo.png"
                  x="0"
                  y="0"
                  width="2871"
                  height="2260"
                  preserveAspectRatio="none"
                />
              </motion.g>
            ))}

            {/* Phase D: Seamless Full Original Lion Lock-in */}
            <motion.image
              href="/logo.png"
              x="0"
              y="0"
              width="2871"
              height="2260"
              preserveAspectRatio="none"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { delay: 1.26, duration: 0.24, ease: "easeOut" }
              }
            />
          </svg>
        </div>

        {/* Right: Reserved Full-Width Wordmark + Subtitle Composition */}
        <div className="flex w-full flex-1 flex-col items-center md:items-start">
          {/* Original ROYAL COLORS Wordmark isolated & revealed letter-by-letter */}
          <div className="relative aspect-[2582/310] w-full max-w-[560px]">
            <svg
              viewBox="144 1728 2582 310"
              className="h-full w-full overflow-visible"
              aria-label="ROYAL COLORS"
            >
              <defs>
                {/* Excludes subtitle box (690..2470, y > 2015) while keeping R/S outer swashes */}
                <clipPath id="rc-wordmark-only">
                  <rect
                    x="144"
                    y="1728"
                    width={Math.max(0, currentClipX - 144)}
                    height="287"
                  />
                  <rect
                    x="144"
                    y="2015"
                    width={Math.max(0, Math.min(currentClipX, 688) - 144)}
                    height="23"
                  />
                  <rect
                    x="2470"
                    y="2015"
                    width={Math.max(0, currentClipX - 2470)}
                    height="23"
                  />
                </clipPath>
              </defs>
              <g clipPath="url(#rc-wordmark-only)">
                <image
                  href="/logo.png"
                  x="0"
                  y="0"
                  width="2871"
                  height="2260"
                  preserveAspectRatio="none"
                />
              </g>
            </svg>

            {/* Thin Black Typing Cursor tracking revealed letter */}
            {cursorVisible && !reducedMotion && (
              <span
                aria-hidden="true"
                style={{ left: `${Math.min(cursorLeftPct + 0.6, 100.5)}%` }}
                className={`absolute top-[12%] h-[68%] w-[2px] bg-[#121212] transition-opacity duration-200 sm:w-[2.5px] ${
                  cursorFading
                    ? "opacity-0"
                    : letterCount >= LETTER_CLIP_X.length
                    ? "animate-pulse opacity-100"
                    : "opacity-100"
                }`}
              />
            )}
          </div>

          {/* Official Subtitle: DESIGN & ARTWORK SERVICES L.L.C. */}
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10, clipPath: "inset(0 0 100% 0)" }
            }
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { delay: 1.75, duration: 0.4, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-1.5 aspect-[1780/116] w-[72%] max-w-[395px] md:ml-[18%]"
          >
            <svg
              viewBox="690 2032 1780 116"
              className="h-full w-full"
              aria-label="Design & Artwork Services L.L.C."
            >
              <image
                href="/logo.png"
                x="0"
                y="0"
                width="2871"
                height="2260"
                preserveAspectRatio="none"
              />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Discreet Skip Control */}
      <button
        type="button"
        onClick={finishIntro}
        className={`fixed bottom-5 right-5 z-20 rounded-full border border-[#121212]/15 bg-[#FFFFFF]/90 px-3.5 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.16em] text-[#121212]/55 uppercase transition-all hover:border-[#121212] hover:text-[#121212] ${
          bgFading ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        Skip
      </button>
    </div>
  );
};
