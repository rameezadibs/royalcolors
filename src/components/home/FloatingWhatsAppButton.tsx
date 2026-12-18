"use client";

import React, { useSyncExternalStore } from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/services";

interface FloatingWhatsAppButtonProps {
  hideOnMobile?: boolean;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  hideOnMobile = false,
}) => {
  const introFinished = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("rc-intro-complete", onStoreChange);
      return () => window.removeEventListener("rc-intro-complete", onStoreChange);
    },
    () => document.documentElement.dataset.rcIntro === "skip",
    () => false
  );

  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Royal Colors on WhatsApp"
      title="WhatsApp Enquiry (+971 56 649 3087)"
      className={`group fixed z-30 inline-flex items-center justify-center rounded-full transition-all duration-300 ${
        // Mobile: compact circular button positioned cleanly above floating bottom nav
        "bottom-[calc(96px+env(safe-area-inset-bottom))] right-3.5 h-11 w-11 bg-[#38A64A] text-[#FAFAF8] shadow-[0_8px_22px_rgba(18,18,18,0.2)]"
      } ${
        // Hide temporarily on mobile while intro or service sheet is open
        !introFinished || hideOnMobile
          ? "pointer-events-none scale-90 opacity-0 md:pointer-events-auto md:scale-100 md:opacity-100"
          : "opacity-100"
      } ${
        // Desktop (md+): preserve exact original pill styling and position
        "md:bottom-3 md:right-6 md:h-auto md:w-auto md:gap-2 md:bg-[#121212] md:px-3.5 md:py-2 md:text-[11px] md:font-semibold md:tracking-[0.08em] md:uppercase md:shadow-[0_8px_24px_rgba(18,18,18,0.2)] md:hover:-translate-y-0.5 md:hover:bg-[#38A64A]"
      }`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#38A64A] text-[#FAFAF8] transition-colors md:h-5 md:w-5 md:group-hover:bg-[#FAFAF8] md:group-hover:text-[#38A64A]">
        <MessageCircle className="h-5 w-5 md:h-3 md:w-3" />
      </span>
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  );
};
