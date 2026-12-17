import React from 'react';

/**
 * Subtle animated single-engine training aircraft gliding across the opening background.
 */
export const FlyingAircraftBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 top-16 sm:top-20 h-32 overflow-hidden select-none"
  >
    {/* Subtle flight corridor dashed trajectory */}
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full opacity-[0.14]"
    >
      <path
        d="M-20 86 Q 420 58, 760 52 T 1460 28"
        stroke="#8E9AA6"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
    </svg>

    {/* Gliding single-engine training aircraft silhouette */}
    <div className="animate-aircraft-pass absolute top-8 left-0">
      <svg
        width="54"
        height="24"
        viewBox="0 0 64 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#7A8692]"
      >
        {/* Fuselage & tail silhouette of a sleek single-engine trainer */}
        <path
          d="M6 16.5 L12 15.2 L14.5 7.5 L17.5 7.5 L18.5 14.4 L33 13.4 C38 12.2 44 12.2 49.5 13.7 L57.5 15.2 C59 15.5 59.5 16.4 58.2 16.9 L51 17.8 L38.5 18.2 L33.5 23.2 L30.2 23.2 L32.2 18.2 L15 17.7 L7 18.2 Z"
          fill="currentColor"
        />
        {/* Propeller vertical motion line */}
        <line
          x1="60.5"
          y1="11.2"
          x2="60.5"
          y2="20.6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Subtle wing highlight line */}
        <path
          d="M27 15.8 L41 15.6"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  </div>
);

/**
 * Technical pencil-sketch style single-engine training aircraft orthographic schematic.
 * Rendered in subtle grey with low opacity for background engineering depth.
 */
export const AircraftBlueprintDrawing: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 520 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Datum axis & station ticks */}
    <line
      x1="18"
      y1="142"
      x2="502"
      y2="142"
      stroke="#9BA6B2"
      strokeWidth="0.75"
      strokeDasharray="6 6"
    />
    <line
      x1="278"
      y1="26"
      x2="278"
      y2="244"
      stroke="#9BA6B2"
      strokeWidth="0.65"
      strokeDasharray="4 6"
    />

    {/* Top-down single-engine trainer planform outline */}
    {/* Wings */}
    <path
      d="M242 126 L256 34 C257 29 262 27 268 27 L286 27 C291 27 294 31 295 36 L305 126"
      stroke="#7C8894"
      strokeWidth="1.15"
    />
    <path
      d="M242 158 L256 250 C257 254 262 256 268 256 L286 256 C291 256 294 252 295 247 L305 158"
      stroke="#7C8894"
      strokeWidth="1.15"
    />
    {/* Wing flap & aileron panel lines */}
    <line x1="254" y1="54" x2="296" y2="54" stroke="#9BA6B2" strokeWidth="0.7" />
    <line x1="250" y1="92" x2="300" y2="92" stroke="#9BA6B2" strokeWidth="0.7" />
    <line x1="254" y1="230" x2="296" y2="230" stroke="#9BA6B2" strokeWidth="0.7" />
    <line x1="250" y1="192" x2="300" y2="192" stroke="#9BA6B2" strokeWidth="0.7" />

    {/* Fuselage planform */}
    <path
      d="M92 142 C108 134 156 128 214 125 L318 124 C362 125 404 131 434 137 L446 142 L434 147 C404 153 362 159 318 160 L214 159 C156 156 108 150 92 142 Z"
      stroke="#6C7884"
      strokeWidth="1.25"
    />

    {/* Canopy technical contour */}
    <path
      d="M254 131 C278 129 314 130 336 135 C344 138 344 146 336 149 C314 154 278 155 254 153 C244 151 244 133 254 131 Z"
      stroke="#7C8894"
      strokeWidth="0.95"
    />
    <line x1="292" y1="130" x2="292" y2="154" stroke="#9BA6B2" strokeWidth="0.7" />

    {/* Horizontal stabilizer (tailplane) */}
    <path
      d="M98 134 L82 96 C81 93 84 91 88 91 L108 91 C111 91 114 94 115 97 L126 132"
      stroke="#7C8894"
      strokeWidth="1.1"
    />
    <path
      d="M98 150 L82 188 C81 191 84 193 88 193 L108 193 C111 193 114 190 115 187 L126 152"
      stroke="#7C8894"
      strokeWidth="1.1"
    />

    {/* Propeller arc & spinner */}
    <path
      d="M446 137 L456 142 L446 147"
      stroke="#6C7884"
      strokeWidth="1.1"
    />
    <line x1="449" y1="104" x2="449" y2="180" stroke="#8C97A4" strokeWidth="1" />
    <circle cx="449" cy="142" r="2.5" stroke="#6C7884" strokeWidth="1" />

    {/* Technical drafting measurement callouts */}
    <line x1="82" y1="22" x2="456" y2="22" stroke="#B0BAC4" strokeWidth="0.65" />
    <line x1="82" y1="17" x2="82" y2="27" stroke="#B0BAC4" strokeWidth="0.65" />
    <line x1="456" y1="17" x2="456" y2="27" stroke="#B0BAC4" strokeWidth="0.65" />

    {/* Center of gravity cross */}
    <circle cx="278" cy="142" r="5" stroke="#8C97A4" strokeWidth="0.8" />
    <line x1="271" y1="142" x2="285" y2="142" stroke="#8C97A4" strokeWidth="0.8" />
    <line x1="278" y1="135" x2="278" y2="149" stroke="#8C97A4" strokeWidth="0.8" />
  </svg>
);

/**
 * Subtle cockpit instrument & flight navigation VOR/HSI technical schematic.
 */
export const CockpitInstrumentBlueprint: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Outer compass bezel rings */}
    <circle cx="160" cy="160" r="142" stroke="#8C98A4" strokeWidth="0.9" />
    <circle
      cx="160"
      cy="160"
      r="128"
      stroke="#A3AEBA"
      strokeWidth="0.7"
      strokeDasharray="3 5"
    />
    <circle cx="160" cy="160" r="76" stroke="#8C98A4" strokeWidth="0.85" />

    {/* Cardinal & 30-degree navigation ticks */}
    {Array.from({ length: 36 }).map((_, idx) => {
      const angle = idx * 10;
      const isMajor = idx % 3 === 0;
      const rad = (angle * Math.PI) / 180;
      const rOuter = 142;
      const rInner = isMajor ? 129 : 135;
      const x1 = 160 + rInner * Math.sin(rad);
      const y1 = 160 - rInner * Math.cos(rad);
      const x2 = 160 + rOuter * Math.sin(rad);
      const y2 = 160 - rOuter * Math.cos(rad);
      return (
        <line
          key={angle}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#7C8894"
          strokeWidth={isMajor ? '1.1' : '0.65'}
        />
      );
    })}

    {/* Artificial horizon pitch ladder */}
    <line x1="94" y1="160" x2="226" y2="160" stroke="#7C8894" strokeWidth="1" />
    <line x1="136" y1="138" x2="184" y2="138" stroke="#9BA6B2" strokeWidth="0.8" />
    <line x1="146" y1="120" x2="174" y2="120" stroke="#9BA6B2" strokeWidth="0.7" />
    <line x1="136" y1="182" x2="184" y2="182" stroke="#9BA6B2" strokeWidth="0.8" />
    <line x1="146" y1="200" x2="174" y2="200" stroke="#9BA6B2" strokeWidth="0.7" />

    {/* Center aircraft reference chevron */}
    <path
      d="M126 160 L148 160 L154 166 L160 160 L166 166 L172 160 L194 160"
      stroke="#5C6874"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Heading lubber triangle at top */}
    <path d="M160 22 L155 12 L165 12 Z" fill="#7C8894" />

    {/* Course deviation needle */}
    <line
      x1="160"
      y1="42"
      x2="160"
      y2="112"
      stroke="#8C98A4"
      strokeWidth="0.85"
      strokeDasharray="3 4"
    />
    <line
      x1="160"
      y1="208"
      x2="160"
      y2="278"
      stroke="#8C98A4"
      strokeWidth="0.85"
      strokeDasharray="3 4"
    />
  </svg>
);

/**
 * Minimalist runway threshold & centerline architectural motif
 * used gently above the closing section.
 */
export const RunwayMarkingsMotif: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 280 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Left & right runway threshold piano keys */}
    <rect x="34" y="18" width="4" height="20" fill="#D4DBE2" />
    <rect x="44" y="18" width="4" height="20" fill="#D4DBE2" />
    <rect x="54" y="18" width="4" height="20" fill="#D4DBE2" />

    <rect x="222" y="18" width="4" height="20" fill="#D4DBE2" />
    <rect x="232" y="18" width="4" height="20" fill="#D4DBE2" />
    <rect x="242" y="18" width="4" height="20" fill="#D4DBE2" />

    {/* Centerline dashes */}
    <line
      x1="78"
      y1="28"
      x2="122"
      y2="28"
      stroke="#D4DBE2"
      strokeWidth="1.5"
      strokeDasharray="10 8"
    />
    <line
      x1="158"
      y1="28"
      x2="202"
      y2="28"
      stroke="#D4DBE2"
      strokeWidth="1.5"
      strokeDasharray="10 8"
    />

    {/* Subtle centered heading silhouette */}
    <path
      d="M140 19 L142.3 25.4 L148.5 27.6 L148.5 29.2 L142.3 28.4 L142.3 33.4 L144.6 35 L144.6 36.2 L140 35.1 L135.4 36.2 L135.4 35 L137.7 33.4 L137.7 28.4 L131.5 29.2 L131.5 27.6 L137.7 25.4 Z"
      fill="#B8C2CC"
    />
  </svg>
);
