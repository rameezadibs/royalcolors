"use client";

import React, { useCallback, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ROYAL_SERVICES, RoyalService } from "@/data/services";
import { StudioBackground } from "./StudioBackground";
import { HomeHeader, NavSectionId } from "./HomeHeader";
import { AnimatedHeroHeadline } from "./AnimatedHeroHeadline";
import { ServiceSelector } from "./ServiceSelector";
import { MagneticButton } from "./MagneticButton";
import { FullScreenNavOverlay } from "./FullScreenNavOverlay";
import { DrawerMode, HomepageDrawer } from "./HomepageDrawer";
import { SignatureBottomBar } from "./SignatureBottomBar";
import { FloatingWhatsAppButton } from "./FloatingWhatsAppButton";
import { MobileBottomNav } from "../mobile/MobileBottomNav";
import styles from "./HeroBrand.module.css";

export const RoyalColorsHomepage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [targetRequestVersion, setTargetRequestVersion] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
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
      className="homepage-shell relative min-h-dvh w-full bg-[#FAFAF8] pb-[calc(96px+env(safe-area-inset-bottom))] text-[#121212] md:pb-0"
    >
      {/* Dynamic Studio Background */}
      <StudioBackground />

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
            <AnimatedHeroHeadline prefersReducedMotion={prefersReducedMotion} />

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
                className="group inline-flex items-center gap-3 rounded-full bg-[#121212] py-2 pl-5 pr-2 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.06em] text-[#FAFAF8] uppercase shadow-[0_12px_28px_rgba(18,18,18,0.16)] transition-colors hover:bg-[#1F1F23] sm:text-[13px]"
              >
                <span>Let&apos;s Create Something</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAFAF8] text-[#121212] transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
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

        {/* Right Brand Logo Showcase (~48% on desktop, centered above headline on mobile) */}
        <section
          id="royal-spectrum-stage"
          aria-label="Royal Colors Brand Identity"
          className={styles.column}
        >
          {/* Centered Soft Radial Glow + Subtle Circular Decorative Outlines */}
          <div
            aria-hidden="true"
            className={styles.decoration}
          >
            <div
              className={styles.ambient}
              style={{ backgroundColor: activeService.auraSoft }}
            />
            <div
              className={styles.glow}
              style={{ backgroundColor: activeService.aura }}
            />
            <div className={styles.outerRing} />
            <div className={styles.innerRing} />
          </div>

          <Image
            src="/logo.png"
            alt="Royal Colors Design & Artwork Services L.L.C. crowned lion logo"
            width={2871}
            height={2260}
            preload
            sizes="(min-width: 1440px) 623px, (min-width: 1024px) 45.6vw, (min-width: 640px) 534px, (min-width: 400px) 378px, 94.5vw"
            className={styles.logo}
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
      <FloatingWhatsAppButton hideOnMobile={isMobileSheetOpen} />

      {/* Mobile-Only Floating Bottom Navigation & Service Bottom Sheets */}
      <MobileBottomNav
        activeServiceIndex={activeIndex}
        prefersReducedMotion={prefersReducedMotion}
        onSelectService={handleSelectService}
        onGoHome={() => handleNavigate("home")}
        onSheetOpenChange={setIsMobileSheetOpen}
      />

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
