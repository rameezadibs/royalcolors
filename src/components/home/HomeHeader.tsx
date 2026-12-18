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

      {/* Right 3-Line Menu Trigger */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="fullscreen-studio-menu"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="group inline-flex h-11 w-11 items-center justify-center rounded-full text-[#121212] transition-opacity duration-200 hover:opacity-70"
        >
          <span className="flex flex-col items-center justify-center gap-[5px]">
            <span
              className={`block h-[2px] w-6 rounded-full bg-current transition-transform duration-300 ${
                isMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-6 rounded-full bg-current transition-opacity duration-200 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[2px] w-6 rounded-full bg-current transition-transform duration-300 ${
                isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  );
};
