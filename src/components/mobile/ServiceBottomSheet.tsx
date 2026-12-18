"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ROYAL_SERVICES, RoyalService } from "@/data/services";
import {
  FALLBACK_SERVICE_ICON,
  MobileDivisionConfig,
  SERVICE_ICON_MAP,
} from "@/data/mobileNavigationConfig";

interface ServiceBottomSheetProps {
  division: MobileDivisionConfig | null;
  activeServiceId: string;
  prefersReducedMotion: boolean;
  onClose: () => void;
  onSelectService: (serviceIndex: number, service: RoyalService) => void;
}

export const ServiceBottomSheet: React.FC<ServiceBottomSheetProps> = ({
  division,
  activeServiceId,
  prefersReducedMotion,
  onClose,
  onSelectService,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!division) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [division, onClose]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 60 || info.velocity.y > 320) {
      onClose();
    }
  };

  const divisionServices = division
    ? division.serviceIds
        .map((id) => {
          const idx = ROYAL_SERVICES.findIndex((s) => s.id === id);
          return idx >= 0 ? { service: ROYAL_SERVICES[idx], idx } : null;
        })
        .filter((item): item is { service: RoyalService; idx: number } => item !== null)
    : [];

  return (
    <AnimatePresence>
      {division && (
        <div className="md:hidden">
          {/* Translucent Backdrop (keeps bottom nav at z-50 accessible) */}
          <motion.div
            key="rc-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#121212]/35"
          />

          {/* Floating Service Bottom Sheet directly above MobileBottomNav */}
          <motion.div
            key="rc-sheet-container"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rc-mobile-sheet-heading"
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 28 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.26,
              ease: [0.22, 1, 0.36, 1],
            }}
            drag={prefersReducedMotion ? false : "y"}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.38 }}
            onDragEnd={handleDragEnd}
            className="fixed right-3 bottom-[calc(94px+env(safe-area-inset-bottom))] left-3 z-[45] max-h-[62dvh] overflow-y-auto rounded-[24px] border border-[#121212]/[0.08] bg-[#FFFFFF] px-4 pt-2.5 pb-4 text-[#121212] shadow-[0_18px_48px_rgba(18,18,18,0.14)]"
          >
            {/* Drag Handle */}
            <div className="mb-3 flex justify-center">
              <span
                aria-hidden="true"
                className="h-1 w-9 rounded-full bg-[#121212]/15"
              />
            </div>

            {/* Smoothly transitioning division content */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={division.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
              >
                {/* Sheet Header */}
                <div className="flex items-start justify-between gap-3 border-b border-[#121212]/[0.08] pb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: division.accent }}
                      />
                      <h2
                        id="rc-mobile-sheet-heading"
                        className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-[-0.02em] text-[#121212]"
                      >
                        {division.sheetHeading}
                      </h2>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#121212]/68">
                      {division.sheetDescription}
                    </p>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close service menu"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#121212]/12 bg-[#FAFAF8] text-[#121212] transition-colors active:scale-95"
                  >
                    <X className="h-4 w-4" strokeWidth={1.9} />
                  </button>
                </div>

                {/* Editorial Service Rows */}
                <div className="mt-3 space-y-2">
                  {divisionServices.map(({ service, idx }, rowIndex) => {
                    const ServiceIcon =
                      SERVICE_ICON_MAP[service.id] ?? FALLBACK_SERVICE_ICON;
                    const isSelected = service.id === activeServiceId;

                    return (
                      <motion.button
                        key={service.id}
                        type="button"
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.2,
                          delay: prefersReducedMotion ? 0 : rowIndex * 0.04,
                        }}
                        onClick={() => onSelectService(idx, service)}
                        className={`group flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-colors active:scale-[0.99] ${
                          isSelected
                            ? "border-[#121212] bg-[#121212] text-[#FAFAF8]"
                            : "border-[#121212]/10 bg-[#FAFAF8]/70 text-[#121212] hover:border-[#121212]/30"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                              isSelected
                                ? "border-[#FAFAF8]/15 bg-[#FAFAF8]/10"
                                : "border-[#121212]/10 bg-[#FFFFFF]"
                            }`}
                          >
                            <ServiceIcon
                              className="h-[18px] w-[18px]"
                              strokeWidth={1.85}
                              style={{
                                color: isSelected
                                  ? division.accent
                                  : division.activeTextColor,
                              }}
                            />
                          </span>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.08em] ${
                                  isSelected
                                    ? "text-[#FAFAF8]/60"
                                    : "text-[#121212]/45"
                                }`}
                              >
                                {service.index}
                              </span>
                              <span className="truncate font-[family-name:var(--font-space-grotesk)] text-[13.5px] font-semibold tracking-[-0.01em]">
                                {service.title}
                              </span>
                            </div>
                            <p
                              className={`truncate text-[11px] ${
                                isSelected
                                  ? "text-[#FAFAF8]/70"
                                  : "text-[#121212]/60"
                              }`}
                            >
                              {service.tagline}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isSelected
                              ? "text-[#FAFAF8]"
                              : "text-[#121212]/45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          }`}
                          strokeWidth={1.85}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
