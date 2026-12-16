"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/services";

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Royal Colors on WhatsApp"
      title="WhatsApp Enquiry (+971 56 649 3087)"
      className="group fixed bottom-2.5 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#121212] px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#FAFAF8] uppercase shadow-[0_8px_24px_rgba(18,18,18,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#38A64A] sm:bottom-3 sm:right-6"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#38A64A] text-[#FAFAF8] transition-colors group-hover:bg-[#FAFAF8] group-hover:text-[#38A64A]">
        <MessageCircle className="h-3 w-3" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};
