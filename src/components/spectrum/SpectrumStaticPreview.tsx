"use client";

import React from "react";
import { RoyalService } from "@/data/services";

interface SpectrumStaticPreviewProps {
  service: RoyalService;
  webglUnavailable?: boolean;
}

/**
 * Lightweight architectural SVG preview rendered immediately during initial
 * hydration / 3D chunk loading and as an accessible fallback when WebGL
 * is unavailable.
 */
export const SpectrumStaticPreview: React.FC<SpectrumStaticPreviewProps> = ({
  service,
  webglUnavailable = false,
}) => {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center select-none"
      aria-label={`THE ROYAL SPECTRUM preview — ${service.title}`}
    >
      <svg
        viewBox="0 0 420 500"
        className="h-[82%] w-auto max-w-[360px] drop-shadow-[0_28px_36px_rgba(18,18,18,0.12)]"
        role="img"
        aria-label={`${service.index} ${service.title} architectural showcase preview`}
      >
        {/* Concentric architectural calibration rings */}
        <circle
          cx="210"
          cy="245"
          r="182"
          fill="none"
          stroke="#121212"
          strokeOpacity="0.07"
          strokeDasharray="4 6"
        />
        <circle
          cx="210"
          cy="245"
          r="148"
          fill="none"
          stroke={service.accent}
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />

        {/* Octagonal cap silhouette */}
        <polygon
          points="150,74 270,74 306,96 114,96"
          fill="#1A1A1D"
          stroke="#121212"
          strokeWidth="1.5"
        />

        {/* Left bevelled side facet */}
        <polygon
          points="98,104 134,96 134,394 98,386"
          fill="#202024"
          stroke="#121212"
          strokeWidth="1.5"
        />
        {/* Right bevelled side facet */}
        <polygon
          points="286,96 322,104 322,386 286,394"
          fill="#18181B"
          stroke="#121212"
          strokeWidth="1.5"
        />

        {/* Primary front specimen bay */}
        <rect
          x="134"
          y="96"
          width="152"
          height="298"
          fill="#121212"
          stroke="#121212"
          strokeWidth="2"
        />
        <rect
          x="144"
          y="108"
          width="132"
          height="274"
          fill="#FAFAF8"
        />

        {/* Accent trim bars */}
        <rect x="144" y="108" width="132" height="6" fill={service.accent} />
        <rect x="144" y="376" width="132" height="6" fill={service.accent} />

        {/* Specimen header inside bay */}
        <text
          x="156"
          y="138"
          fill="#121212"
          fillOpacity="0.55"
          fontSize="10"
          fontWeight="600"
          letterSpacing="1.5"
        >
          SPECIMEN {service.index}
        </text>
        <text
          x="156"
          y="160"
          fill="#121212"
          fontSize="15"
          fontWeight="700"
        >
          {service.shortTitle.toUpperCase()}
        </text>

        {/* Minimal geometric specimen illustration */}
        <rect
          x="160"
          y="186"
          width="100"
          height="120"
          rx="2"
          fill="#F2F1EC"
          stroke="#121212"
          strokeOpacity="0.14"
        />
        <rect x="174" y="204" width="44" height="58" fill={service.accent} />
        <rect x="200" y="220" width="46" height="64" fill="#121212" />
        <circle cx="222" cy="252" r="14" fill="#FAFAF8" />

        {/* Material caption */}
        <text
          x="156"
          y="346"
          fill="#121212"
          fillOpacity="0.55"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.8"
        >
          {service.materialNote.toUpperCase()}
        </text>

        {/* Sculptural stepped plinth */}
        <polygon
          points="126,396 294,396 312,412 108,412"
          fill="#18181B"
        />
        <rect x="108" y="412" width="204" height="14" rx="2" fill="#121212" />
        <rect
          x="148"
          y="404"
          width="124"
          height="3"
          fill={service.accent}
          fillOpacity="0.9"
        />
      </svg>

      {webglUnavailable && (
        <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-[#121212]/55 uppercase">
          Architectural Preview · {service.title}
        </p>
      )}
    </div>
  );
};
