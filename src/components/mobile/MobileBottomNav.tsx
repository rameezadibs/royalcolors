"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ROYAL_SERVICES } from "@/data/services";
import {
  getDivisionForServiceId,
  MOBILE_DIVISIONS,
  MobileDivisionId,
} from "@/data/mobileNavigationConfig";
import { ServiceBottomSheet } from "./ServiceBottomSheet";

interface MobileBottomNavProps {
  activeServiceIndex: number;
  prefersReducedMotion: boolean;
  onSelectService: (index: number) => void;
  onGoHome: () => void;
  onSheetOpenChange?: (isOpen: boolean) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeServiceIndex,
  prefersReducedMotion,
  onSelectService,
  onGoHome,
  onSheetOpenChange,
}) => {
  const [openDivisionId, setOpenDivisionId] =
    useState<MobileDivisionId | null>(null);
  const [isHomeSelected, setIsHomeSelected] = useState(true);

  const introFinished = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("rc-intro-complete", onStoreChange);
      return () => window.removeEventListener("rc-intro-complete", onStoreChange);
    },
    () => document.documentElement.dataset.rcIntro === "skip",
    () => false
  );

  useEffect(() => {
    onSheetOpenChange?.(openDivisionId !== null);
  }, [openDivisionId, onSheetOpenChange]);

  const activeService = ROYAL_SERVICES[activeServiceIndex] ?? ROYAL_SERVICES[0];
  const serviceDivisionId = getDivisionForServiceId(activeService.id);

  // Active tab highlights open sheet division, or currently selected service division, or Home
  const activeTabId: MobileDivisionId = openDivisionId
    ? openDivisionId
    : isHomeSelected
    ? "home"
    : serviceDivisionId;

  const openDivision =
    openDivisionId && openDivisionId !== "home"
      ? MOBILE_DIVISIONS.find((d) => d.id === openDivisionId) ?? null
      : null;

  const handleTabPress = (divisionId: MobileDivisionId) => {
    if (divisionId === "home") {
      setOpenDivisionId(null);
      setIsHomeSelected(true);
      onGoHome();
      return;
    }
    setIsHomeSelected(false);
    setOpenDivisionId((prev) => (prev === divisionId ? null : divisionId));
  };

  const handleSelectServiceFromSheet = (serviceIndex: number) => {
    setOpenDivisionId(null);
    setIsHomeSelected(false);
    onSelectService(serviceIndex);

    // Smoothly scroll to Royal Spectrum 3D showcase if it's outside the mobile viewport
    const stage = document.getElementById("royal-spectrum-stage");
    if (stage) {
      const rect = stage.getBoundingClientRect();
      const inView =
        rect.top >= 16 && rect.bottom <= window.innerHeight - 96;
      if (!inView) {
        stage.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center",
        });
      }
    }
  };

  if (!introFinished) {
    return null;
  }

  return (
    <>
      {/* Service Division Bottom Sheet */}
      <ServiceBottomSheet
        division={openDivision}
        activeServiceId={activeService.id}
        prefersReducedMotion={prefersReducedMotion}
        onClose={() => setOpenDivisionId(null)}
        onSelectService={handleSelectServiceFromSheet}
      />

      {/* Mobile-Only Floating Bottom Navigation Bar */}
      <motion.nav
        aria-label="Mobile primary navigation"
        initial={
          prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.32,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed right-3 bottom-[calc(12px+env(safe-area-inset-bottom))] left-3 z-50 md:hidden"
      >
        <div className="grid h-[72px] w-full grid-cols-5 items-center rounded-[24px] border border-[#121212]/[0.08] bg-[#FFFFFF] px-1 shadow-[0_10px_30px_rgba(18,18,18,0.09)]">
          {MOBILE_DIVISIONS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTabId === tab.id;
            const isSheetTrigger = tab.id !== "home";
            const isExpanded = openDivisionId === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabPress(tab.id)}
                aria-current={isActive && tab.id === "home" ? "page" : undefined}
                aria-expanded={isSheetTrigger ? isExpanded : undefined}
                aria-haspopup={isSheetTrigger ? "dialog" : undefined}
                aria-label={tab.label}
                className="relative flex min-h-[52px] min-w-[44px] flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 transition-transform active:scale-95"
              >
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: isActive ? -1.5 : 0 }
                  }
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex items-center justify-center"
                >
                  <Icon
                    className="h-[22px] w-[22px] transition-colors duration-200"
                    strokeWidth={isActive ? 2.1 : 1.75}
                    style={{
                      color: isActive ? tab.accent : "#52525B",
                    }}
                  />
                </motion.span>

                <span
                  className={`max-w-full truncate font-[family-name:var(--font-manrope)] text-[10px] leading-none tracking-[-0.01em] transition-colors duration-200 ${
                    isActive ? "font-semibold" : "font-medium text-[#52525B]"
                  }`}
                  style={
                    isActive ? { color: tab.activeTextColor } : undefined
                  }
                >
                  {tab.label}
                </span>

                {/* Animated active-state indicator beneath label */}
                <span className="relative mt-0.5 h-[3px] w-4">
                  {isActive && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "rc-mobile-nav-indicator"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: tab.accent }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};
