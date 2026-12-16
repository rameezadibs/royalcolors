"use client";

import React, { useCallback, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ROYAL_SERVICES, RoyalService } from "@/data/services";
import { StudioBackground } from "./StudioBackground";
import { HomeHeader, NavSectionId } from "./HomeHeader";
import { ServiceSelector } from "./ServiceSelector";
import { MagneticButton } from "./MagneticButton";
import { FullScreenNavOverlay } from "./FullScreenNavOverlay";
import { DrawerMode, HomepageDrawer } from "./HomepageDrawer";
import { SignatureBottomBar } from "./SignatureBottomBar";
import { FloatingWhatsAppButton } from "./FloatingWhatsAppButton";
import { RoyalSpectrumShowcase } from "../spectrum/RoyalSpectrumShowcase";

export const RoyalColorsHomepage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [targetRequestVersion, setTargetRequestVersion] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);

  const prefersReducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const activeService = ROYAL_SERVICES[activeIndex] ?? ROYAL_SERVICES[0];

  const handleSelectService = useCallback((index: number) => {
    setActiveIndex(index);
    setSelectedIndex(index);
    setTargetRequestVersion((v) => v + 1);
    setDrawerMode((prev) =>
      prev && prev.type === "service"
        ? { type: "service", service: ROYAL_SERVICES[index] }
        : prev
    );
  }, []);

  const handleFrontFaceChange = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleInspectService = useCallback((service: RoyalService) => {
    setDrawerMode({ type: "service", service });
  }, []);

  const handleNavigate = useCallback(
    (id: NavSectionId) => {
      switch (id) {
        case "home":
          setDrawerMode(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
          break;
        case "about":
          setDrawerMode({ type: "about" });
          break;
        case "services":
          setDrawerMode({ type: "service", service: activeService });
          break;
        case "portfolio":
          setDrawerMode({ type: "portfolio" });
          break;
        case "contact":
          setDrawerMode({ type: "contact", preselectedService: activeService.title });
          break;
      }
    },
    [activeService]
  );

  const staggerTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      id="top"
      className="homepage-shell relative min-h-dvh w-full bg-[#FAFAF8] text-[#121212]"
    >
      {/* Dynamic Studio Background */}
      <StudioBackground activeService={activeService} />

      {/* Minimal Header */}
      <HomeHeader
        activeAccent={activeService.accent}
        isMenuOpen={isMenuOpen}
        onNavigate={handleNavigate}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
      />

      {/* Asymmetric Split-Screen Hero (52% Left Content / 48% Right 3D Showcase) */}
      <main className="hero-grid relative z-10">
        {/* Left Content Area (~52%) */}
        <section
          aria-label="Royal Colors Introduction and Capabilities"
          className="hero-copy flex w-full flex-col justify-between gap-5 px-5 pt-4 pb-4 sm:px-8 lg:justify-center lg:gap-6 lg:py-3 lg:pl-12 lg:pr-6 xl:gap-8 xl:pl-16 xl:pr-8"
        >
          <div className="space-y-4 xl:space-y-5">
            {/* Eyebrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={staggerTransition(0.04)}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#121212]/10 bg-white/75 px-3 py-1 backdrop-blur-xs"
            >
              <span
                className="inline-block h-2 w-2 rounded-full transition-colors duration-500"
                style={{ backgroundColor: activeService.accent }}
              />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10.5px] font-semibold tracking-[0.18em] text-[#121212]/75 uppercase sm:text-[11px]">
                CREATIVE DESIGN · PRINT · BRAND EXPERIENCES
              </p>
            </motion.div>

            {/* Editorial Oversized H1 */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={staggerTransition(0.12)}
              className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.5rem,4.7vw,4.7rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#121212]"
            >
              <span className="block">
                Ideas in{" "}
                <span className="relative inline-block">
                  <span>Colour.</span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full transition-colors duration-500"
                    style={{ backgroundColor: activeService.accent }}
                  />
                </span>
              </span>
              <span className="mt-1.5 block text-[#121212]/90">
                Impact in Reality.
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={staggerTransition(0.2)}
              className="max-w-[52ch] text-[13.5px] leading-[1.65] text-[#121212]/72 sm:text-[14.5px] xl:text-[15.5px]"
            >
              Royal Colors brings ideas to life through creative design, printing,
              corporate gifting, packaging, signage and branded environments. From
              the smallest detail to the largest installation, we create visual
              solutions that make businesses stand out.
            </motion.p>

            {/* Sculptural Pill CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={staggerTransition(0.26)}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton
                prefersReducedMotion={prefersReducedMotion}
                onClick={() =>
                  setDrawerMode({ type: "service", service: activeService })
                }
                className="group inline-flex items-center gap-3 rounded-full bg-[#121212] py-2 pl-5 pr-2 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.06em] text-[#FAFAF8] uppercase shadow-[0_12px_28px_rgba(18,18,18,0.16)] transition-colors hover:bg-[#1F1F23] sm:text-[13px]"
              >
                <span>Explore Our Services</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAFAF8] text-[#121212] transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </MagneticButton>

              <MagneticButton
                prefersReducedMotion={prefersReducedMotion}
                onClick={() =>
                  setDrawerMode({
                    type: "contact",
                    preselectedService: activeService.title,
                  })
                }
                className="group inline-flex items-center gap-2 rounded-full border border-[#121212]/16 bg-white/80 px-5 py-3 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.06em] text-[#121212] uppercase backdrop-blur-xs transition-colors hover:border-[#121212] hover:bg-white sm:text-[13px]"
              >
                <span>Let&apos;s Create Something</span>
                <ArrowUpRight className="h-4 w-4 text-[#121212]/65 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#121212]" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Interactive 8-Service Capsule Index */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={staggerTransition(0.32)}
          >
            <ServiceSelector
              activeIndex={activeIndex}
              prefersReducedMotion={prefersReducedMotion}
              onSelectService={handleSelectService}
              onInspectService={handleInspectService}
            />
          </motion.div>
        </section>

        {/* Right Interactive 3D Showcase (~48%) */}
        <section
          aria-label="THE ROYAL SPECTRUM Interactive 360-degree 3D Service Showcase"
          className="spectrum-column relative px-4 lg:px-6"
        >
          <RoyalSpectrumShowcase
            activeIndex={activeIndex}
            selectedIndex={selectedIndex}
            targetRequestVersion={targetRequestVersion}
            prefersReducedMotion={prefersReducedMotion}
            onSelectService={handleSelectService}
            onFrontFaceChange={handleFrontFaceChange}
            onInspectService={handleInspectService}
          />
        </section>
      </main>

      {/* Signature Bottom Contact & Legal Bar */}
      <SignatureBottomBar
        onOpenContact={() =>
          setDrawerMode({
            type: "contact",
            preselectedService: activeService.title,
          })
        }
      />

      {/* Tasteful Floating WhatsApp CTA */}
      <FloatingWhatsAppButton />

      {/* Full-Screen Animated Menu Overlay */}
      <FullScreenNavOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
        onInspectService={(service, idx) => {
          handleSelectService(idx);
          setDrawerMode({ type: "service", service });
        }}
      />

      {/* Preview & Enquiry Drawer */}
      <HomepageDrawer
        mode={drawerMode}
        onClose={() => setDrawerMode(null)}
        onSelectServiceIndex={handleSelectService}
        onSwitchToContact={(serviceTitle) =>
          setDrawerMode({ type: "contact", preselectedService: serviceTitle })
        }
      />
    </div>
  );
};
