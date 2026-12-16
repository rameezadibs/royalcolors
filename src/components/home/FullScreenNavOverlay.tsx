"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, Globe, X, MessageCircle } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, ROYAL_SERVICES, RoyalService } from "@/data/services";
import type { NavSectionId } from "./HomeHeader";

interface FullScreenNavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (id: NavSectionId) => void;
  onInspectService: (service: RoyalService, index: number) => void;
}

const NAV_ACCENTS: Record<string, string> = {
  home: "#F5D83D",
  about: "#F39A24",
  services: "#36BCE0",
  portfolio: "#38A64A",
  contact: "#E52B38",
};

export const FullScreenNavOverlay: React.FC<FullScreenNavOverlayProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onInspectService,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [hoveredNav, setHoveredNav] = useState<string>("home");

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const activeAccent = NAV_ACCENTS[hoveredNav] ?? "#F5D83D";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="fullscreen-studio-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Colors full-screen navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#121212] text-[#FAFAF8] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* Subtle top colour line inspired by the original logo */}
          <div
            className="h-[3px] w-full shrink-0 transition-colors duration-500"
            style={{
              background: `linear-gradient(90deg, #F5D83D 0%, #F39A24 20%, #E52B38 40%, #38A64A 60%, #2857B8 80%, #36BCE0 100%)`,
            }}
          />

          {/* Subtle ambient glow shifted by hovered nav item */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full opacity-15 blur-[130px] transition-colors duration-500"
            style={{ backgroundColor: activeAccent }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#FAFAF8]/12 px-5 py-4 sm:px-10">
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full transition-colors duration-300"
                style={{ backgroundColor: activeAccent }}
              />
              <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.2em] text-[#FAFAF8]/75 uppercase">
                {COMPANY_INFO.legalName}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation overlay"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAFAF8]/25 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#FAFAF8] uppercase transition-colors hover:border-[#FAFAF8] hover:bg-[#FAFAF8] hover:text-[#121212]"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center Grid: Oversized Navigation + 8 Services Directory */}
          <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-10 px-5 py-8 sm:px-10 lg:grid-cols-12 lg:items-center lg:py-10">
            {/* Primary Navigation */}
            <nav aria-label="Full screen navigation" className="lg:col-span-6">
              <p className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-[#FAFAF8]/45 uppercase">
                Studio Navigation
              </p>
              <ul className="space-y-1.5 sm:space-y-2">
                {NAV_LINKS.map((item, idx) => {
                  const accent = NAV_ACCENTS[item.id] ?? "#F5D83D";
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04, duration: 0.35 }}
                    >
                      <a
                        href={item.href}
                        onMouseEnter={() => setHoveredNav(item.id)}
                        onFocus={() => setHoveredNav(item.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          onClose();
                          onNavigate(item.id as NavSectionId);
                        }}
                        className="group flex items-baseline gap-4 py-1 font-[family-name:var(--font-space-grotesk)] text-4xl font-semibold tracking-[-0.03em] text-[#FAFAF8]/85 transition-colors hover:text-[#FAFAF8] sm:text-5xl lg:text-[54px]"
                      >
                        <span className="text-xs font-semibold tracking-[0.16em] text-[#FAFAF8]/40">
                          0{idx + 1}
                        </span>
                        <span className="relative">
                          {item.label}
                          <span
                            className="absolute -bottom-1 left-0 h-[3px] w-0 transition-all duration-300 group-hover:w-full"
                            style={{ backgroundColor: accent }}
                          />
                        </span>
                        <ArrowUpRight className="h-6 w-6 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* 8 Services Directory */}
            <div className="border-t border-[#FAFAF8]/12 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <p className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-[#FAFAF8]/45 uppercase">
                Capabilities & Production (08)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ROYAL_SERVICES.map((service, idx) => (
                  <a
                    key={service.id}
                    href={service.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      onInspectService(service, idx);
                    }}
                    className="group flex items-center justify-between rounded-xl border border-[#FAFAF8]/12 bg-[#FAFAF8]/[0.03] px-3.5 py-2.5 transition-colors hover:border-[#FAFAF8]/40 hover:bg-[#FAFAF8]/[0.08]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: service.accent }}
                      />
                      <span className="text-[11px] font-semibold tracking-[0.1em] text-[#FAFAF8]/50">
                        {service.index}
                      </span>
                      <span className="truncate font-[family-name:var(--font-space-grotesk)] text-sm font-medium text-[#FAFAF8]">
                        {service.title}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#FAFAF8]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAF8]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Contact Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAFAF8]/12 px-5 py-4 text-xs text-[#FAFAF8]/75 sm:px-10">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FAFAF8]"
              >
                <Phone className="h-3.5 w-3.5" />
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FAFAF8]"
              >
                <Mail className="h-3.5 w-3.5" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={COMPANY_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FAFAF8]"
              >
                <Globe className="h-3.5 w-3.5" />
                {COMPANY_INFO.websiteDisplay}
              </a>
            </div>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#38A64A] px-4 py-1.5 font-semibold text-[#FAFAF8] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
