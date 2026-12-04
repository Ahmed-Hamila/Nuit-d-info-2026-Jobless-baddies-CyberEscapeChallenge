import React from "react";
import { ArtworkMotif } from "../collection-data";

interface ArtworkIllustrationProps {
  motif: ArtworkMotif;
  accentHue: string;
  className?: string;
}

/**
 * Bespoke museum-grade procedural SVG artwork renders for the 16 stolen pieces.
 * Zero external image requests — renders crisply at any DPI offline or embedded.
 */
export function ArtworkIllustration({
  motif,
  accentHue,
  className = "",
}: ArtworkIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full object-cover select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`glow-${motif}`} cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor={accentHue} stopOpacity="0.34" />
          <stop offset="65%" stopColor="#121622" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#07090e" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={`frame-${motif}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accentHue} stopOpacity="0.55" />
          <stop offset="100%" stopColor="#3c3118" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Canvas Background */}
      <rect width="320" height="220" fill={`url(#glow-${motif})`} />
      <rect
        x="10"
        y="10"
        width="300"
        height="200"
        rx="4"
        stroke={`url(#frame-${motif})`}
        strokeWidth="1.5"
      />

      {motif === "nocturne-harbor" && (
        <g>
          <circle cx="222" cy="68" r="22" fill={accentHue} fillOpacity="0.45" />
          <path d="M18 152 Q95 138 170 150 T302 146 L302 202 L18 202 Z" fill="#0b0e15" />
          <path d="M84 148 L96 86 L122 148 Z" fill={accentHue} fillOpacity="0.32" />
          <line x1="185" y1="158" x2="255" y2="158" stroke={accentHue} strokeOpacity="0.5" strokeWidth="2" />
          <line x1="198" y1="168" x2="244" y2="168" stroke={accentHue} strokeOpacity="0.3" strokeWidth="1.5" />
        </g>
      )}

      {motif === "chiaroscuro-portrait" && (
        <g>
          <ellipse cx="160" cy="86" rx="28" ry="34" fill={accentHue} fillOpacity="0.28" stroke={accentHue} strokeOpacity="0.6" />
          <path d="M104 198 C110 140 210 140 216 198 Z" fill="#6b1d28" fillOpacity="0.55" stroke={accentHue} strokeOpacity="0.4" />
          <path d="M134 132 L160 154 L186 132" stroke="#f3e5be" strokeOpacity="0.55" strokeWidth="2" />
        </g>
      )}

      {motif === "gilded-astrolabe" && (
        <g stroke={accentHue}>
          <circle cx="160" cy="114" r="64" strokeWidth="2" strokeOpacity="0.7" />
          <circle cx="160" cy="114" r="46" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.55" />
          <circle cx="160" cy="114" r="22" strokeWidth="1.5" strokeOpacity="0.65" />
          <line x1="90" y1="114" x2="230" y2="114" strokeOpacity="0.45" />
          <line x1="160" y1="42" x2="160" y2="184" strokeOpacity="0.45" />
          <line x1="118" y1="72" x2="202" y2="156" strokeWidth="2" strokeOpacity="0.8" />
        </g>
      )}

      {motif === "marble-bust" && (
        <g>
          <ellipse cx="160" cy="78" rx="30" ry="36" fill="#dcd9d0" fillOpacity="0.24" stroke="#e8e2d5" strokeOpacity="0.55" />
          <path d="M122 68 Q160 36 198 68 Q186 116 160 122 Q134 116 122 68 Z" stroke={accentHue} strokeOpacity="0.45" fill="none" />
          <path d="M114 188 C122 142 198 142 206 188 Z" fill="#cfc9bc" fillOpacity="0.2" stroke="#dcd6c8" strokeOpacity="0.4" />
          <rect x="132" y="188" width="56" height="12" fill={accentHue} fillOpacity="0.28" />
        </g>
      )}

      {motif === "velvet-still-life" && (
        <g>
          <path d="M40 176 L280 176" stroke={accentHue} strokeOpacity="0.4" strokeWidth="2" />
          <path d="M118 176 C102 142 118 106 144 114 C162 120 158 156 138 176 Z" fill={accentHue} fillOpacity="0.32" stroke={accentHue} />
          <polygon points="188,102 216,102 202,138 216,176 188,176 202,138" stroke="#e8dec4" strokeOpacity="0.6" fill={accentHue} fillOpacity="0.14" />
          <circle cx="92" cy="162" r="14" fill="#9c3b3b" fillOpacity="0.45" />
        </g>
      )}

      {motif === "anatomical-codex" && (
        <g stroke={accentHue} strokeOpacity="0.62">
          <rect x="74" y="34" width="172" height="152" rx="3" fill="#1b1711" fillOpacity="0.65" />
          <path d="M92 126 Q142 56 226 78 Q184 112 162 148 Z" fill={accentHue} fillOpacity="0.16" />
          <line x1="92" y1="54" x2="158" y2="54" strokeOpacity="0.4" />
          <line x1="92" y1="64" x2="142" y2="64" strokeOpacity="0.35" />
          <circle cx="196" cy="142" r="20" strokeDasharray="3 3" />
        </g>
      )}

      {motif === "crimson-triptych" && (
        <g>
          <rect x="44" y="42" width="62" height="138" rx="28" fill="#591822" fillOpacity="0.48" stroke={accentHue} strokeOpacity="0.7" />
          <rect x="114" y="28" width="92" height="152" rx="42" fill="#6d1b27" fillOpacity="0.58" stroke={accentHue} strokeWidth="1.8" />
          <rect x="214" y="42" width="62" height="138" rx="28" fill="#591822" fillOpacity="0.48" stroke={accentHue} strokeOpacity="0.7" />
          <circle cx="160" cy="84" r="18" stroke={accentHue} strokeOpacity="0.75" />
        </g>
      )}

      {motif === "bronze-horseman" && (
        <g>
          <rect x="106" y="168" width="108" height="24" rx="2" fill="#231c12" stroke={accentHue} strokeOpacity="0.6" />
          <path d="M122 168 L134 118 L166 96 L194 74 L204 92 L186 122 L198 168" stroke={accentHue} strokeWidth="2.2" fill={accentHue} fillOpacity="0.22" />
          <circle cx="158" cy="76" r="10" fill={accentHue} fillOpacity="0.48" />
        </g>
      )}

      {motif === "celestial-tapestry" && (
        <g stroke={accentHue}>
          <circle cx="160" cy="110" r="68" strokeOpacity="0.4" strokeDasharray="6 3" />
          <polygon points="160,52 175,94 218,94 183,119 196,162 160,136 124,162 137,119 102,94 145,94" fill={accentHue} fillOpacity="0.18" strokeOpacity="0.65" />
          <circle cx="76" cy="64" r="4" fill={accentHue} />
          <circle cx="246" cy="64" r="4" fill={accentHue} />
          <circle cx="76" cy="158" r="4" fill={accentHue} />
          <circle cx="246" cy="158" r="4" fill={accentHue} />
        </g>
      )}

      {motif === "obsidian-reliquary" && (
        <g>
          <polygon points="160,34 214,88 194,182 126,182 106,88" fill="#090b10" stroke={accentHue} strokeWidth="1.8" />
          <polygon points="160,58 192,92 178,160 142,160 128,92" fill={accentHue} fillOpacity="0.2" stroke={accentHue} strokeOpacity="0.6" />
          <circle cx="160" cy="108" r="12" fill={accentHue} fillOpacity="0.5" />
        </g>
      )}

      {motif === "venetian-canal" && (
        <g>
          <rect x="36" y="72" width="58" height="78" fill="#181b26" stroke={accentHue} strokeOpacity="0.4" />
          <rect x="224" y="64" width="60" height="86" fill="#181b26" stroke={accentHue} strokeOpacity="0.4" />
          <path d="M94 150 Q160 112 224 150" stroke={accentHue} strokeWidth="2" fill="none" />
          <path d="M24 166 L296 166" stroke={accentHue} strokeOpacity="0.45" />
          <path d="M126 178 Q160 190 196 176" stroke="#f0d999" strokeWidth="2" fill="none" />
        </g>
      )}

      {motif === "alabaster-urne" && (
        <g>
          <path d="M136 52 L184 52 L176 74 C202 96 198 148 178 184 L142 184 C122 148 118 96 144 74 Z" fill="#d8d2c5" fillOpacity="0.22" stroke={accentHue} strokeOpacity="0.65" strokeWidth="1.6" />
          <line x1="128" y1="112" x2="192" y2="112" stroke={accentHue} strokeOpacity="0.4" />
          <line x1="130" y1="136" x2="190" y2="136" stroke={accentHue} strokeOpacity="0.4" />
        </g>
      )}

      {motif === "ivory-polyptych" && (
        <g stroke={accentHue}>
          {[62, 114, 166, 218].map((x, idx) => (
            <rect
              key={idx}
              x={x}
              y="44"
              width="42"
              height="132"
              rx="16"
              fill="#e9dfc8"
              fillOpacity="0.14"
              strokeOpacity="0.65"
            />
          ))}
        </g>
      )}

      {motif === "byzantine-icon" && (
        <g>
          <circle cx="160" cy="84" r="40" stroke={accentHue} strokeWidth="2" fill={accentHue} fillOpacity="0.16" />
          <circle cx="160" cy="84" r="22" fill="#181410" stroke={accentHue} strokeOpacity="0.7" />
          <path d="M112 192 C118 138 202 138 208 192 Z" fill="#271d12" stroke={accentHue} strokeOpacity="0.6" />
        </g>
      )}

      {motif === "clockwork-automaton" && (
        <g stroke={accentHue}>
          <circle cx="142" cy="108" r="42" strokeWidth="1.8" strokeDasharray="8 4" fill={accentHue} fillOpacity="0.1" />
          <circle cx="192" cy="124" r="28" strokeWidth="1.6" strokeDasharray="5 3" fill={accentHue} fillOpacity="0.15" />
          <circle cx="142" cy="108" r="10" fill={accentHue} fillOpacity="0.5" />
          <circle cx="192" cy="124" r="7" fill={accentHue} fillOpacity="0.5" />
          <line x1="90" y1="170" x2="230" y2="170" strokeOpacity="0.5" />
        </g>
      )}

      {motif === "storm-seascape" && (
        <g>
          <path d="M24 148 Q78 122 132 148 T240 144 T298 152 L298 198 L24 198 Z" fill="#101a28" stroke={accentHue} strokeOpacity="0.45" />
          <path d="M148 142 L166 70 L198 138 Z" fill="#e6dcc5" fillOpacity="0.25" stroke={accentHue} strokeOpacity="0.6" />
          <path d="M126 144 L148 88 L158 140 Z" fill={accentHue} fillOpacity="0.22" />
        </g>
      )}
    </svg>
  );
}
