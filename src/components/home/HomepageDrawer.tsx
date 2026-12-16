"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { COMPANY_INFO, ROYAL_SERVICES, RoyalService } from "@/data/services";

export type DrawerMode =
  | { type: "service"; service: RoyalService }
  | { type: "about" }
  | { type: "portfolio" }
  | { type: "contact"; preselectedService?: string }
  | null;

interface HomepageDrawerProps {
  mode: DrawerMode;
  onClose: () => void;
  onSelectServiceIndex: (index: number) => void;
  onSwitchToContact: (serviceTitle?: string) => void;
}

export const HomepageDrawer: React.FC<HomepageDrawerProps> = ({
  mode,
  onClose,
  onSelectServiceIndex,
  onSwitchToContact,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [serviceOverride, setServiceOverride] = useState<{
    sessionKey: string;
    value: string;
  } | null>(null);
  const [brief, setBrief] = useState("");

  const sessionKey =
    mode?.type === "contact"
      ? `contact:${mode.preselectedService ?? ""}`
      : mode?.type === "service"
      ? `service:${mode.service.id}`
      : mode?.type ?? "closed";

  const derivedService =
    mode?.type === "contact" && mode.preselectedService
      ? mode.preselectedService
      : mode?.type === "service"
      ? mode.service.title
      : ROYAL_SERVICES[0].title;

  const selectedService =
    serviceOverride && serviceOverride.sessionKey === sessionKey
      ? serviceOverride.value
      : derivedService;

  useEffect(() => {
    if (!mode) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mode, onClose]);

  const buildMessageBody = () => {
    const lines = [
      `Hello Royal Colors Team,`,
      ``,
      `Service Interest: ${selectedService}`,
      name ? `Name: ${name}` : null,
      company ? `Company: ${company}` : null,
      brief ? `Project Brief: ${brief}` : `I would like to discuss a creative/production requirement.`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const whatsappHref = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
    buildMessageBody()
  )}`;
  const mailtoHref = `${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(
    `Project Enquiry — ${selectedService}`
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  return (
    <AnimatePresence>
      {mode && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#121212]/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Studio Sheet */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Royal Colors studio preview and enquiry drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#121212]/15 bg-[#FAFAF8] text-[#121212] shadow-2xl"
          >
            {/* Top Header */}
            <div>
              <div className="flex items-center justify-between border-b border-[#121212]/12 px-6 py-4">
                <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.18em] text-[#121212]/60 uppercase">
                  {mode.type === "service" && `Capability ${mode.service.index} / 08`}
                  {mode.type === "about" && "About Royal Colors"}
                  {mode.type === "portfolio" && "Production Spectrum"}
                  {mode.type === "contact" && "Start a Project"}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#121212]/20 transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Service Preview Content */}
              {mode.type === "service" && (
                <div className="space-y-6 p-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: mode.service.accent }}
                      />
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#121212]/55 uppercase">
                        {mode.service.materialNote}
                      </span>
                    </div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.02em]">
                      {mode.service.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#121212]/70">
                      {mode.service.tagline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#121212]/80">
                    {mode.service.description}
                  </p>

                  <div>
                    <h3 className="mb-3 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.16em] text-[#121212]/55 uppercase">
                      Core Deliverables
                    </h3>
                    <ul className="space-y-2">
                      {mode.service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl border border-[#121212]/10 bg-white/80 px-3.5 py-2.5 text-sm font-medium"
                        >
                          <Check
                            className="h-4 w-4 shrink-0"
                            style={{ color: mode.service.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#121212]/10 pt-4">
                    <p className="mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#121212]/50 uppercase">
                      Switch 3D Showcase Face
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {ROYAL_SERVICES.map((srv, idx) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            onSelectServiceIndex(idx);
                          }}
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                            srv.id === mode.service.id
                              ? "border-[#121212] bg-[#121212] text-[#FAFAF8]"
                              : "border-[#121212]/15 bg-white/70 hover:border-[#121212]"
                          }`}
                        >
                          {srv.index} · {srv.shortTitle}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-[#121212]/50">
                      Dedicated service page route prepared at{" "}
                      <code className="font-mono text-[#121212]/80">
                        {mode.service.href}
                      </code>
                    </p>
                  </div>
                </div>
              )}

              {/* About Preview Content */}
              {mode.type === "about" && (
                <div className="space-y-5 p-6">
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.02em]">
                    Where Colour Becomes Physical Craft.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#121212]/80">
                    <strong>{COMPANY_INFO.legalName}</strong> is a multidisciplinary
                    creative design, printing, corporate gifting, packaging, signage,
                    exhibition, glass frosting, and commercial branding partner serving
                    businesses across the UAE.
                  </p>
                  <p className="text-sm leading-relaxed text-[#121212]/80">
                    Rather than separating design studio thinking from workshop
                    production, we bridge artwork precision with physical fabrication—from
                    single business cards and bespoke rigid boxes to architectural
                    signage, mall kiosks, and commercial fleet branding.
                  </p>
                  <div className="border-t border-[#121212]/12 pt-4">
                    <h3 className="mb-3 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.16em] text-[#121212]/55 uppercase">
                      Eight Integrated Disciplines
                    </h3>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {ROYAL_SERVICES.map((srv, idx) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            onSelectServiceIndex(idx);
                            onClose();
                          }}
                          className="flex items-center gap-2 border border-[#121212]/12 px-3 py-2 text-left text-xs font-semibold transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8]"
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: srv.accent }}
                          />
                          <span className="truncate">
                            {srv.index} — {srv.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Portfolio / Spectrum Preview Content */}
              {mode.type === "portfolio" && (
                <div className="space-y-5 p-6">
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.02em]">
                    Explore The Royal Spectrum.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#121212]/80">
                    Our dedicated portfolio showcase is currently being curated. Use the
                    interactive 3D Royal Spectrum on the homepage to inspect conceptual
                    material specimens across all eight capabilities—or request physical
                    print, packaging, and material samples for your project.
                  </p>
                  <div className="space-y-2">
                    {ROYAL_SERVICES.map((srv, idx) => (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => {
                          onSelectServiceIndex(idx);
                          onClose();
                        }}
                        className="flex w-full items-center justify-between border border-[#121212]/12 bg-white/75 px-3.5 py-2.5 text-left transition-colors hover:border-[#121212]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: srv.accent }}
                          />
                          <div>
                            <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold">
                              {srv.index} — {srv.title}
                            </p>
                            <p className="text-xs text-[#121212]/60">
                              {srv.materialNote}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold tracking-[0.1em] text-[#121212]/60 uppercase">
                          Rotate 3D
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact / Project Enquiry Composer */}
              {mode.type === "contact" && (
                <div className="space-y-5 p-6">
                  <div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.02em]">
                      Let&apos;s Create Something.
                    </h2>
                    <p className="mt-1 text-sm text-[#121212]/70">
                      Share your requirement and send directly via WhatsApp or Email to
                      our UAE team.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="rc-service"
                        className="mb-1 block text-xs font-semibold tracking-[0.1em] uppercase"
                      >
                        Service Category
                      </label>
                      <select
                        id="rc-service"
                        value={selectedService}
                        onChange={(e) =>
                          setServiceOverride({
                            sessionKey,
                            value: e.target.value,
                          })
                        }
                        className="w-full border border-[#121212]/20 bg-white px-3 py-2.5 text-sm font-medium focus:border-[#121212] focus:outline-none"
                      >
                        {ROYAL_SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.index} — {srv.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rc-name"
                          className="mb-1 block text-xs font-semibold tracking-[0.1em] uppercase"
                        >
                          Your Name
                        </label>
                        <input
                          id="rc-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full border border-[#121212]/20 bg-white px-3 py-2 text-sm focus:border-[#121212] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rc-company"
                          className="mb-1 block text-xs font-semibold tracking-[0.1em] uppercase"
                        >
                          Company
                        </label>
                        <input
                          id="rc-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company name"
                          className="w-full border border-[#121212]/20 bg-white px-3 py-2 text-sm focus:border-[#121212] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rc-brief"
                        className="mb-1 block text-xs font-semibold tracking-[0.1em] uppercase"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="rc-brief"
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Quantities, dimensions, materials, or target delivery timeline..."
                        className="w-full border border-[#121212]/20 bg-white px-3 py-2 text-sm focus:border-[#121212] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#121212] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#FAFAF8] uppercase transition-colors hover:bg-[#38A64A]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#121212]/25 bg-white px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#121212] uppercase transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FAFAF8]"
                      >
                        <Mail className="h-4 w-4" />
                        Send via Email
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer inside Drawer */}
            <div className="border-t border-[#121212]/12 bg-[#F3F2ED] px-6 py-4">
              {mode.type !== "contact" && (
                <button
                  type="button"
                  onClick={() =>
                    onSwitchToContact(
                      mode.type === "service" ? mode.service.title : undefined
                    )
                  }
                  className="mb-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#121212] px-4 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAFAF8] uppercase transition-colors hover:bg-[#2857B8]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#121212]/70">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium hover:text-[#121212]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 font-medium hover:text-[#121212]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
