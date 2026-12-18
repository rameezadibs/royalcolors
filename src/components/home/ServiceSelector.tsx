"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RoyalService, ROYAL_SERVICES } from "@/data/services";
import {
  FALLBACK_SERVICE_ICON,
  SERVICE_ICON_MAP,
} from "@/data/mobileNavigationConfig";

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
  const activeService = ROYAL_SERVICES[activeIndex] ?? ROYAL_SERVICES[0];

  return (
    <div className="w-full" aria-label="Royal Colors eight core service categories">
      {/* Editorial Section Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: activeService.accent }}
          />
          <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.2em] text-[#121212]/70 uppercase">
            Core Capabilities
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#121212]/10 bg-[#FFFFFF] px-2.5 py-0.5 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.14em] text-[#121212]/65 uppercase">
          <span>{activeService.index}</span>
          <span className="text-[#121212]/30">/</span>
          <span>08</span>
        </span>
      </div>

      {/* 8 Tactile Capability Tiles */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
        {ROYAL_SERVICES.map((service, idx) => {
          const isActive = idx === activeIndex;
          const Icon = SERVICE_ICON_MAP[service.id] ?? FALLBACK_SERVICE_ICON;

          return (
            <div
              key={service.id}
              onMouseEnter={() => onSelectService(idx)}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 ${
                isActive
                  ? "border-[#121212] bg-[#121212] text-[#FAFAF8] shadow-[0_12px_28px_rgba(18,18,18,0.16)]"
                  : "border-[#121212]/10 bg-[#FFFFFF]/90 text-[#121212] shadow-[0_2px_10px_rgba(18,18,18,0.03)] hover:-translate-y-0.5 hover:border-[#121212]/30 hover:bg-[#FFFFFF] hover:shadow-[0_10px_24px_rgba(18,18,18,0.08)]"
              }`}
            >
              {/* Animated Top Accent Bar */}
              {isActive && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : "activeServiceBar"}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: service.accent }}
                />
              )}

              <button
                type="button"
                onClick={() => onSelectService(idx)}
                aria-pressed={isActive}
                className="flex h-full w-full flex-col justify-between gap-2.5 p-3 text-left"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isActive
                        ? "border-[#FAFAF8]/15 bg-[#FAFAF8]/10"
                        : "border-[#121212]/10 bg-[#FAFAF8]"
                    }`}
                  >
                    <Icon
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.9}
                      style={{ color: service.accent }}
                    />
                  </span>

                  <span
                    className={`font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.12em] ${
                      isActive ? "text-[#FAFAF8]/55" : "text-[#121212]/40"
                    }`}
                  >
                    {service.index}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-1.5">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[11.5px] font-semibold leading-snug tracking-[-0.01em] xl:text-[12px]">
                    {service.title}
                  </span>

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
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isActive
                        ? "bg-[#FAFAF8]/15 text-[#FAFAF8] hover:bg-[#FAFAF8]/25"
                        : "text-[#121212]/35 hover:bg-[#121212]/8 hover:text-[#121212]"
                    }`}
                  >
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
