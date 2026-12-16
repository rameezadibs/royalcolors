"use client";

import React from "react";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/services";

export type NavSectionId = "home" | "about" | "services" | "portfolio" | "contact";

interface HomeHeaderProps {
  activeAccent: string;
  isMenuOpen: boolean;
  onNavigate: (id: NavSectionId) => void;
  onToggleMenu: () => void;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  activeAccent,
  isMenuOpen,
  onNavigate,
  onToggleMenu,
}) => {
  return (
    <header className="relative z-30 flex w-full items-center justify-between px-5 pt-3 pb-1.5 sm:px-8 lg:px-12 lg:pt-4 lg:pb-2">
      {/* Left Brand Lockup using unmodified original logo */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("home");
        }}
        className="group flex items-center gap-3 focus-visible:outline-none"
        aria-label={`${COMPANY_INFO.legalName} — Home`}
      >
        <Image
          src="/logo.png"
          alt="Royal Colors Design & Artwork Services L.L.C. crowned lion logo"
          width={2871}
          height={2260}
          priority
          className="h-16 w-auto shrink-0 object-contain mix-blend-multiply sm:h-[72px] lg:h-[84px]"
        />
      </a>

      {/* Right Sleek Menu Trigger */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="fullscreen-studio-menu"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="group inline-flex items-center gap-2.5 rounded-full border border-[#121212]/15 bg-white/85 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#121212] uppercase shadow-[0_2px_10px_rgba(18,18,18,0.04)] transition-all duration-300 hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: activeAccent }}
          />
          <span className="hidden sm:inline">Menu</span>
          <span className="flex flex-col items-end gap-[4px]">
            <span
              className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                isMenuOpen ? "translate-y-[2.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] bg-current transition-all duration-300 ${
                isMenuOpen ? "w-4 -translate-y-[2.75px] -rotate-45" : "w-2.5 group-hover:w-4"
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  );
};
