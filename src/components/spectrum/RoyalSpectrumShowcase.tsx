"use client";

import React, { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";
import { RoyalService, ROYAL_SERVICES } from "@/data/services";
import { SpectrumStaticPreview } from "./SpectrumStaticPreview";

const DynamicSpectrumScene = dynamic(
  () => import("./RoyalSpectrumScene").then((m) => m.RoyalSpectrumScene),
  { ssr: false }
);

class SceneBoundary extends React.Component<{ children: React.ReactNode; fallback: React.ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

interface RoyalSpectrumShowcaseProps {
  activeIndex: number;
  selectedIndex: number;
  targetRequestVersion: number;
  prefersReducedMotion: boolean;
  onSelectService: (index: number) => void;
  onFrontFaceChange: (index: number) => void;
  onInspectService: (service: RoyalService) => void;
}

export const RoyalSpectrumShowcase: React.FC<RoyalSpectrumShowcaseProps> = React.memo(({
  activeIndex,
  selectedIndex,
  targetRequestVersion,
  prefersReducedMotion,
  onSelectService,
  onFrontFaceChange,
  onInspectService,
}) => {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [webglLost, setWebglLost] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const activeService = ROYAL_SERVICES[activeIndex] ?? ROYAL_SERVICES[0];

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + ROYAL_SERVICES.length) % ROYAL_SERVICES.length;
    onSelectService(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % ROYAL_SERVICES.length;
    onSelectService(nextIdx);
  };

  const effectivelyPaused = isPaused || prefersReducedMotion;

  return (
    <div className="spectrum-showcase">
      {/* Subtle architectural label */}
      <div className="pointer-events-none relative z-20 flex w-full items-center justify-end px-2">
        <div className="hidden items-center gap-2 lg:flex">
          <span className="h-px w-6 bg-[#121212]/20" />
          <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.2em] text-[#121212]/45 uppercase">
            THE ROYAL SPECTRUM
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="spectrum-aura" style={{ "--spectrum-accent": activeService.accent } as React.CSSProperties} />

      {/* 3D Canvas Stage */}
      <div className="spectrum-stage relative z-10">
        {/* Show a static fallback only after an actual WebGL failure. */}
        {webglLost && (
          <div className="absolute inset-0 flex items-center justify-center">
            <SpectrumStaticPreview service={activeService} webglUnavailable />
          </div>
        )}

        {mounted && (
          <SceneBoundary fallback={null} onFailure={() => setWebglLost(true)}>
          <DynamicSpectrumScene
            selectedIndex={selectedIndex}
            targetRequestVersion={targetRequestVersion}
            isPaused={isPaused}
            prefersReducedMotion={prefersReducedMotion}
            onFrontFaceChange={onFrontFaceChange}
            onSceneReady={() => setWebglLost(false)}
            onWebglFallback={() => setWebglLost(true)}
          />
          </SceneBoundary>
        )}
      </div>

      {/* Sleek Floating Pill Controls + Synchronized Face Index */}
      <div className="spectrum-controls relative z-20 flex w-full flex-col items-center gap-3">
        <div className="flex min-h-16 w-full items-center justify-between gap-2 rounded-full border border-[#121212]/10 bg-white/90 px-2 py-1.5 shadow-[0_10px_28px_rgba(18,18,18,0.06)] backdrop-blur-xs">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service face"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#121212]/12 text-[#121212] transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service face"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#121212]/12 text-[#121212] transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onInspectService(activeService)}
            className="group flex min-w-0 flex-1 items-center justify-center gap-2 px-2 text-center"
            title={`Preview ${activeService.title}`}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeService.accent }}
            />
            <span className="spectrum-service-name font-[family-name:var(--font-space-grotesk)] text-[11.5px] font-semibold tracking-[0.1em] text-[#121212] uppercase">
              {activeService.index} / 08 — {activeService.title}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#121212]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#121212]" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            disabled={prefersReducedMotion}
            aria-label={effectivelyPaused ? "Resume 360° rotation" : "Pause 360° rotation"}
            title={
              prefersReducedMotion
                ? "Auto-rotation disabled for reduced motion"
                : effectivelyPaused
                ? "Resume rotation"
                : "Pause rotation"
            }
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#121212]/12 text-[#121212] transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {effectivelyPaused ? (
              <Play className="h-3 w-3" />
            ) : (
              <Pause className="h-3 w-3" />
            )}
          </button>
        </div>

        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#121212]/50 uppercase">
          DRAG TO EXPLORE · 360° EXPERIENCE
        </p>
      </div>
    </div>
  );
});

RoyalSpectrumShowcase.displayName = "RoyalSpectrumShowcase";
