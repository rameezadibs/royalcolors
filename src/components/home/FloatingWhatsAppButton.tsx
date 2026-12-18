"use client";

import React, { useSyncExternalStore } from "react";
import { FileDown } from "lucide-react";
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

  const hiddenOnMobile = !introFinished || hideOnMobile;

  return (
    <div
      className={`fixed right-3.5 bottom-[calc(96px+env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-2.5 transition-all duration-300 md:right-6 md:bottom-3 md:flex-row md:items-center ${
        hiddenOnMobile
          ? "pointer-events-none scale-90 opacity-0 md:pointer-events-auto md:scale-100 md:opacity-100"
          : "opacity-100"
      }`}
    >
      {/* Company Profile PDF Circular Download Button */}
      <a
        href="/company%20profile.pdf"
        download="Royal-Colors-Company-Profile.pdf"
        aria-label="Download Royal Colors Company Profile PDF"
        title="Download Company Profile (PDF)"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#121212]/15 bg-[#FFFFFF] text-[#121212] shadow-[0_8px_24px_rgba(18,18,18,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121212]"
      >
        <FileDown className="h-5 w-5" strokeWidth={2} />
      </a>

      {/* WhatsApp Circular Floating Button */}
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Royal Colors on WhatsApp"
        title="WhatsApp Enquiry (+971 56 649 3087)"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#FFFFFF] shadow-[0_8px_24px_rgba(37,211,102,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D]"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-6 w-6 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.75 12.75 0 0 0 6.32 1.67h.01c7.07 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.72 12.72 0 0 0 16.004 3.2zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.56 10.56 0 0 1-1.62-5.64c0-5.85 4.76-10.6 10.61-10.6 2.83 0 5.49 1.1 7.49 3.1a10.54 10.54 0 0 1 3.1 7.5c0 5.85-4.76 10.6-10.66 10.52zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.13 3.06 1.29 3.27.16.21 2.23 3.41 5.4 4.78.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </div>
  );
};
