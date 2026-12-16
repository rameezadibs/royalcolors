"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RoyalService, ROYAL_SERVICES } from "@/data/services";

interface ServiceSelectorProps {
  activeIndex: number;
  prefersReducedMotion: boolean;
  onSelectService: (index: number) => void;
  onInspectService: (service: RoyalService) => void;
}

export const ServiceSelector: React.FC<ServiceSelectorProps> = ({
  activeIndex,
  prefersReducedMotion,
  onSelectService,
  onInspectService,
}) => {
  return (
    <div className="w-full" aria-label="Royal Colors eight core service categories">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.18em] text-[#121212]/50 uppercase">
          Core Capabilities · Hover or Select to Rotate
        </span>
        <span className="hidden text-[10px] font-semibold tracking-[0.14em] text-[#121212]/45 uppercase sm:inline">
          01 — 08
        </span>
      </div>

      {/* Sleek fluid editorial capsule index — zero cramped truncation */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {ROYAL_SERVICES.map((service, idx) => {
          const isActive = idx === activeIndex;

          return (
            <div
              key={service.id}
              onMouseEnter={() => onSelectService(idx)}
              className={`group relative inline-flex items-center rounded-full transition-colors duration-200 ${
                isActive
                  ? "text-[#FAFAF8]"
                  : "border border-[#121212]/10 bg-white/75 text-[#121212]/80 hover:border-[#121212]/30 hover:bg-white hover:text-[#121212]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "activeServiceCapsule"}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#121212] shadow-[0_6px_18px_rgba(18,18,18,0.16)]"
                />
              )}

              <button
                type="button"
                onClick={() => onSelectService(idx)}
                aria-pressed={isActive}
                className="relative z-10 inline-flex items-center gap-2 py-1.5 pl-3 pr-2 text-left sm:py-[7px] sm:pl-3.5"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                  style={{ backgroundColor: service.accent }}
                />
                <span
                  className={`font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.06em] ${
                    isActive ? "text-[#FAFAF8]/60" : "text-[#121212]/42"
                  }`}
                >
                  {service.index}
                </span>
                <span className="font-[family-name:var(--font-space-grotesk)] text-[11.5px] font-medium tracking-[-0.01em] whitespace-nowrap xl:text-xs">
                  {service.title}
                </span>
              </button>

              {/* Dedicated future service route preview link */}
              <a
                href={service.href}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onSelectService(idx);
                  onInspectService(service);
                }}
                aria-label={`Inspect ${service.title} details`}
                title={`View ${service.title}`}
                className={`relative z-10 mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? "bg-[#FAFAF8]/15 text-[#FAFAF8] hover:bg-[#FAFAF8]/25"
                    : "text-[#121212]/35 hover:bg-[#121212]/8 hover:text-[#121212]"
                }`}
              >
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};
