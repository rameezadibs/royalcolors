"use client";

import React from "react";
import { Globe, Mail, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/services";

interface SignatureBottomBarProps {
  onOpenContact: () => void;
}

export const SignatureBottomBar: React.FC<SignatureBottomBarProps> = ({
  onOpenContact,
}) => {
  return (
    <footer className="relative z-20 w-full border-t border-[#121212]/[0.07] bg-[#FAFAF8]/85 backdrop-blur-xs">
      {/* Subtle 6-tone spectrum hairline inspired by the original lion logo */}
      <div aria-hidden="true" className="grid h-[1.5px] w-full grid-cols-6 opacity-90">
        <span className="bg-[#F5D83D]" />
        <span className="bg-[#F39A24]" />
        <span className="bg-[#E52B38]" />
        <span className="bg-[#38A64A]" />
        <span className="bg-[#2857B8]" />
        <span className="bg-[#36BCE0]" />
      </div>

      <div className="flex flex-col items-start justify-between gap-2 px-5 py-2.5 text-[11px] text-[#121212]/70 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={COMPANY_INFO.phoneHref}
            className="group inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#121212]"
          >
            <Phone className="h-3 w-3 text-[#121212]/45 transition-colors group-hover:text-[#E52B38]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <a
            href={COMPANY_INFO.emailHref}
            className="group inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#121212]"
          >
            <Mail className="h-3 w-3 text-[#121212]/45 transition-colors group-hover:text-[#2857B8]" />
            <span>{COMPANY_INFO.email}</span>
          </a>

          <a
            href={COMPANY_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#121212]"
          >
            <Globe className="h-3 w-3 text-[#121212]/45 transition-colors group-hover:text-[#36BCE0]" />
            <span>{COMPANY_INFO.websiteDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="font-semibold text-[#121212] underline decoration-[#121212]/25 underline-offset-4 transition-colors hover:decoration-[#121212]"
          >
            Start an Enquiry
          </button>
        </div>

        {/* Clearance on the right for floating Company Profile + WhatsApp buttons */}
        <p className="pr-14 text-[11px] font-medium text-[#121212]/55 md:pr-36">
          {COMPANY_INFO.copyright}
        </p>
      </div>
    </footer>
  );
};
