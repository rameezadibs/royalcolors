"use client";

import React from "react";
import { RoyalService } from "@/data/services";

interface StudioBackgroundProps {
  activeService: RoyalService;
}

export const StudioBackground: React.FC<StudioBackgroundProps> = ({
  activeService,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="studio-paper-bg absolute inset-0" />
      <div className="studio-grain absolute inset-0" />

      {/* Controlled ambient wash behind THE ROYAL SPECTRUM */}
      <div
        className="absolute right-[-6%] top-[6%] h-[82vh] w-[54vw] rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: activeService.auraSoft }}
      />

      {/* Abstract lion-mane contour curves */}
      <svg
        viewBox="0 0 900 900"
        className="absolute -right-20 top-1/2 h-[106vh] w-auto -translate-y-1/2 text-[#121212] opacity-[0.032]"
        fill="none"
      >
        <path
          d="M520 90 C680 140 790 290 770 460 C750 630 620 770 450 810"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M465 135 C635 190 725 335 700 500 C675 655 555 760 395 790"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M410 185 C580 240 655 375 630 525 C605 660 495 745 350 765"
          stroke="currentColor"
          strokeWidth="0.9"
        />
      </svg>

      {/* Subtle corner print crop/registration marks */}
      <svg
        className="absolute left-5 top-5 hidden h-4 w-4 text-[#121212]/18 lg:block"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1" />
        <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg
        className="absolute right-5 top-5 hidden h-4 w-4 text-[#121212]/18 lg:block"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1" />
        <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Vertical studio colour calibration dots on ultra-wide screens */}
      <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 2xl:flex">
        <span className="mb-1 text-[8px] font-semibold tracking-[0.26em] text-[#121212]/35 [writing-mode:vertical-rl]">
          SPECTRUM
        </span>
        {[
          "#F5D83D",
          "#F39A24",
          "#E52B38",
          "#38A64A",
          "#2857B8",
          "#36BCE0",
        ].map((hex) => (
          <span
            key={hex}
            className="h-1.5 w-1.5 rounded-full opacity-75"
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    </div>
  );
};
