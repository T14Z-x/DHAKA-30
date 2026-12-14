"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArchetypeId } from "@/types/game";

interface PlayerFullBody2DProps {
  archetypeId: ArchetypeId;
  waveKey?: number;
  className?: string;
}

interface Hero2DTheme {
  bgGlow: string;
  skin: string;
  hair: string;
  top: string;
  topAccent: string;
  pants: string;
  shoes: string;
}

const HERO_2D_THEMES: Record<ArchetypeId, Hero2DTheme> = {
  bachelor: {
    bgGlow: "#FACC15",
    skin: "#E4B58D",
    hair: "#18181B",
    top: "#3F3F46",
    topAccent: "#FACC15",
    pants: "#1E293B",
    shoes: "#FAFAFA",
  },
  corporate: {
    bgGlow: "#38BDF8",
    skin: "#DFAF87",
    hair: "#09090B",
    top: "#1E293B",
    topAccent: "#EF4444",
    pants: "#0F172A",
    shoes: "#09090B",
  },
  freelancer: {
    bgGlow: "#A78BFA",
    skin: "#E8BC96",
    hair: "#18181B",
    top: "#27272A",
    topAccent: "#38BDF8",
    pants: "#1E1B4B",
    shoes: "#E4E4E7",
  },
  bcs: {
    bgGlow: "#34D399",
    skin: "#DDB08A",
    hair: "#18181B",
    top: "#1E3A5F",
    topAccent: "#34D399",
    pants: "#27272A",
    shoes: "#18181B",
  },
  doctor: {
    bgGlow: "#22D3EE",
    skin: "#EBBF99",
    hair: "#18181B",
    top: "#FAFAFA",
    topAccent: "#0EA5E9",
    pants: "#0369A1",
    shoes: "#E2E8F0",
  },
  rider: {
    bgGlow: "#FB923C",
    skin: "#D49B6A",
    hair: "#18181B",
    top: "#27272A",
    topAccent: "#F97316",
    pants: "#1E293B",
    shoes: "#18181B",
  },
  creator: {
    bgGlow: "#EC4899",
    skin: "#EBBF99",
    hair: "#18181B",
    top: "#EC4899",
    topAccent: "#FACC15",
    pants: "#18181B",
    shoes: "#F472B6",
  },
  founder: {
    bgGlow: "#818CF8",
    skin: "#E0B18B",
    hair: "#09090B",
    top: "#18181B",
    topAccent: "#6366F1",
    pants: "#27272A",
    shoes: "#FAFAFA",
  },
  rony: {
    bgGlow: "#94A3B8",
    skin: "#DFB18B",
    hair: "#09090B",
    top: "#7F1D1D",
    topAccent: "#18181B",
    pants: "#1E293B",
    shoes: "#E4E4E7",
  },
  kabir: {
    bgGlow: "#A855F7",
    skin: "#E4B58D",
    hair: "#09090B",
    top: "#18181B",
    topAccent: "#A855F7",
    pants: "#09090B",
    shoes: "#FACC15",
  },
  puran_dhaka: {
    bgGlow: "#F59E0B",
    skin: "#E0B18B",
    hair: "#09090B",
    top: "#FAFAFA",
    topAccent: "#78350F",
    pants: "#E4E4E7",
    shoes: "#78350F",
  },
  expat: {
    bgGlow: "#38BDF8",
    skin: "#E8B890",
    hair: "#18181B",
    top: "#1D4ED8",
    topAccent: "#38BDF8",
    pants: "#1E293B",
    shoes: "#FAFAFA",
  },
  vlogger: {
    bgGlow: "#F43F5E",
    skin: "#EBBF99",
    hair: "#BE123C",
    top: "#D97706",
    topAccent: "#BE123C",
    pants: "#18181B",
    shoes: "#FACC15",
  },
};

/**
 * Stylized 2D Standing Comic Character matching each hero's exact PFP face,
 * outfit, colors, and signature Dhaka prop.
 */
export function PlayerFullBody2D({
  archetypeId,
  waveKey = 0,
  className = "w-24 h-36",
}: PlayerFullBody2DProps) {
  const th = HERO_2D_THEMES[archetypeId];
  const isFemaleHair = archetypeId === "freelancer" || archetypeId === "doctor" || archetypeId === "creator";
  const isScarf = archetypeId === "vlogger";
  const hasGlasses = archetypeId === "bachelor" || archetypeId === "bcs";
  const hasShades =
    archetypeId === "creator" ||
    archetypeId === "puran_dhaka" ||
    archetypeId === "expat" ||
    archetypeId === "kabir";
  const hasHelmet = archetypeId === "rider";

  return (
    <motion.svg
      key={`${archetypeId}-${waveKey}`}
      initial={{ y: 6, scale: 0.96 }}
      animate={{ y: [6, -4, 0], scale: [0.96, 1.03, 1] }}
      transition={{ duration: 0.42, ease: "easeOut" }}
      viewBox="0 0 120 176"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`2D full character view: ${archetypeId}`}
    >
      {/* Spotlight Ground Shadow + Ambient Glow */}
      <ellipse cx="60" cy="164" rx="34" ry="7" fill="#000000" fillOpacity="0.6" />
      <circle cx="60" cy="76" r="46" fill={th.bgGlow} fillOpacity="0.14" />

      {/* Back Hair (for long-hair / scarf heroes) */}
      {isFemaleHair && (
        <path
          d="M37 36C34 54 36 74 42 82H78C84 74 86 54 83 36C80 18 71 12 60 12C49 12 40 18 37 36Z"
          fill={th.hair}
          stroke="#09090B"
          strokeWidth="2.6"
        />
      )}
      {isScarf && (
        <path
          d="M36 38C35 20 46 12 60 12C74 12 85 20 84 38C84 56 76 72 60 76C44 72 36 56 36 38Z"
          fill={th.topAccent}
          stroke="#09090B"
          strokeWidth="2.8"
        />
      )}

      {/* Legs & Shoes */}
      <rect x="44" y="114" width="13" height="44" rx="5" fill={th.pants} stroke="#09090B" strokeWidth="2.8" />
      <rect x="63" y="114" width="13" height="44" rx="5" fill={th.pants} stroke="#09090B" strokeWidth="2.8" />
      <rect x="41" y="153" width="18" height="9" rx="4" fill={th.shoes} stroke="#09090B" strokeWidth="2.5" />
      <rect x="61" y="153" width="18" height="9" rx="4" fill={th.shoes} stroke="#09090B" strokeWidth="2.5" />

      {/* Waving Left Arm — native SVG rotate(angle, 38, 72) guarantees exact shoulder pivot! */}
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 38 72; 138 38 72; 108 38 72; 142 38 72; 108 38 72; 138 38 72; 0 38 72"
          keyTimes="0; 0.22; 0.38; 0.54; 0.70; 0.84; 1"
          dur="1.25s"
          repeatCount="1"
          fill="freeze"
        />
        <path d="M38 72L25 104" stroke="#09090B" strokeWidth="15" strokeLinecap="round" />
        <path d="M38 72L25 104" stroke={th.top} strokeWidth="10" strokeLinecap="round" />
        <circle cx="24" cy="107" r="5.5" fill={th.skin} stroke="#09090B" strokeWidth="2.2" />
      </g>

      {/* Cute Comic Wave Motion Lines near raised hand */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1.08, 1, 0.8] }}
        transition={{ duration: 1.1, times: [0, 0.2, 0.78, 1] }}
      >
        <path d="M12 28C9 33 9 39 12 44" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M18 31C16 34 16 38 18 41" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Right Arm (holding signature Dhaka prop) */}
      <path d="M82 72L93 102" stroke="#09090B" strokeWidth="15" strokeLinecap="round" />
      <path d="M82 72L93 102" stroke={th.top} strokeWidth="10" strokeLinecap="round" />
      <circle cx="94" cy="105" r="5" fill={th.skin} stroke="#09090B" strokeWidth="2.2" />

      {/* Torso / Signature Outfit */}
      <path
        d="M38 69C38 63 45 60 60 60C75 60 82 63 82 69L85 118H35L38 69Z"
        fill={th.top}
        stroke="#09090B"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Outfit Details per Character */}
      {archetypeId === "corporate" && (
        <>
          {/* White Dress Shirt V-Collar inside Suit Jacket */}
          <path d="M48 61L60 94L72 61H48Z" fill="#FAFAFA" stroke="#09090B" strokeWidth="2" strokeLinejoin="round" />
          {/* Tailored Suit Lapels */}
          <path d="M48 61L42 74L54 88L60 94" fill="#334155" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M72 61L78 74L66 88L60 94" fill="#334155" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Crimson Corporate Tie */}
          <path d="M57 63H63L64 87L60 93L56 87L57 63Z" fill="#EF4444" stroke="#09090B" strokeWidth="1.8" />
          {/* Suit Buttons & Pocket Square */}
          <circle cx="60" cy="101" r="2" fill="#94A3B8" />
          <circle cx="60" cy="109" r="2" fill="#94A3B8" />
          <path d="M68 79H76L74 75H70L68 79Z" fill="#38BDF8" />
        </>
      )}
      {archetypeId === "puran_dhaka" && (
        <>
          <path d="M38 68L52 68L54 117H36L38 68Z" fill="#78350F" stroke="#09090B" strokeWidth="2.2" />
          <path d="M82 68L68 68L66 117H84L82 68Z" fill="#78350F" stroke="#09090B" strokeWidth="2.2" />
          <line x1="60" y1="64" x2="60" y2="108" stroke="#FACC15" strokeWidth="2.5" />
        </>
      )}
      {archetypeId === "doctor" && (
        <>
          <path d="M47 64C47 80 54 88 60 88C66 88 73 80 73 64" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="91" r="4.5" fill="#94A3B8" stroke="#09090B" strokeWidth="1.8" />
        </>
      )}
      {archetypeId === "rider" && (
        <line x1="60" y1="62" x2="60" y2="117" stroke="#F97316" strokeWidth="4" />
      )}
      {archetypeId === "expat" && (
        <path d="M51 62L60 116L69 62H51Z" fill="#FAFAFA" stroke="#09090B" strokeWidth="2" />
      )}
      {archetypeId === "bachelor" && (
        <>
          <line x1="53" y1="65" x2="53" y2="82" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="67" y1="65" x2="67" y2="82" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {archetypeId === "rony" && (
        <path d="M51 62L60 116L69 62H51Z" fill="#18181B" stroke="#09090B" strokeWidth="2" />
      )}
      {archetypeId === "kabir" && (
        <>
          <path d="M51 62L60 116L69 62H51Z" fill="#3B0764" stroke="#09090B" strokeWidth="2" />
          <path d="M53 68C57 74 63 74 67 68" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {archetypeId === "vlogger" && (
        <>
          <circle cx="71" cy="79" r="4.5" fill="#18181B" stroke="#FACC15" strokeWidth="1.8" />
          <circle cx="71" cy="79" r="1.4" fill="#EF4444" />
        </>
      )}

      {/* Signature Dhaka Prop in Right Hand! */}
      {archetypeId === "corporate" && (
        <g transform="translate(82, 102)">
          <path d="M7 0V-4C7 -5.5 8.5 -6 10 -6H14C15.5 -6 17 -5.5 17 -4V0" stroke="#94A3B8" strokeWidth="2.2" />
          <rect width="24" height="18" rx="3" fill="#18181B" stroke="#09090B" strokeWidth="2.2" />
          <line x1="2" y1="7" x2="22" y2="7" stroke="#334155" strokeWidth="1.6" />
          <rect x="10" y="5.5" width="4" height="3.5" rx="0.8" fill="#FACC15" />
        </g>
      )}
      {(archetypeId === "bachelor" || archetypeId === "rony") && (
        <g transform="translate(86, 90)">
          <rect width="16" height="18" rx="3" fill="#FEF3C7" stroke="#09090B" strokeWidth="2" />
          <rect x="2" y="6" width="12" height="10" rx="2" fill="#D97706" />
          <path d="M6 -3C5 -7 9 -7 8 -11 M11 -3C10 -7 14 -7 13 -11" stroke="#22D3EE" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
      {archetypeId === "kabir" && (
        <g transform="translate(86, 92)">
          <circle cx="8" cy="6" r="5" fill="#FACC15" stroke="#09090B" strokeWidth="2" />
          <line x1="8" y1="11" x2="8" y2="23" stroke="#E4E4E7" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="8" y1="17" x2="13" y2="17" stroke="#E4E4E7" strokeWidth="2.2" />
        </g>
      )}
      {(archetypeId === "freelancer" || archetypeId === "founder") && (
        <g transform="translate(76, 86)">
          <rect width="26" height="18" rx="3" fill="#38BDF8" stroke="#09090B" strokeWidth="2.2" />
          <rect x="3" y="3" width="20" height="12" rx="1.5" fill="#0F172A" />
          <circle cx="13" cy="9" r="2.5" fill="#FACC15" />
        </g>
      )}
      {archetypeId === "bcs" && (
        <g transform="translate(80, 84)">
          <rect y="0" width="24" height="7" rx="2" fill="#EF4444" stroke="#09090B" strokeWidth="1.8" />
          <rect y="7" width="24" height="7" rx="2" fill="#34D399" stroke="#09090B" strokeWidth="1.8" />
          <rect y="14" width="24" height="7" rx="2" fill="#FACC15" stroke="#09090B" strokeWidth="1.8" />
        </g>
      )}
      {archetypeId === "creator" && (
        <g transform="translate(86, 78)">
          <rect width="14" height="22" rx="3" fill="#18181B" stroke="#FACC15" strokeWidth="2" />
          <circle cx="7" cy="11" r="4" stroke="#EC4899" strokeWidth="1.8" />
        </g>
      )}
      {archetypeId === "expat" && (
        <g transform="translate(84, 98)">
          <rect width="22" height="32" rx="4" fill="#0EA5E9" stroke="#09090B" strokeWidth="2.2" />
          <line x1="11" y1="-10" x2="11" y2="0" stroke="#A1A1AA" strokeWidth="2.5" />
          <rect x="5" y="6" width="12" height="8" rx="2" fill="#FACC15" />
        </g>
      )}
      {archetypeId === "rony" && (
        <path d="M51 62L60 116L69 62H51Z" fill="#18181B" stroke="#09090B" strokeWidth="2" />
      )}
      {archetypeId === "kabir" && (
        <>
          <path d="M51 62L60 116L69 62H51Z" fill="#3B0764" stroke="#09090B" strokeWidth="2" />
          <path d="M53 68C57 74 63 74 67 68" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {archetypeId === "vlogger" && (
        <g transform="translate(84, 82)">
          <rect width="18" height="14" rx="3" fill="#18181B" stroke="#FACC15" strokeWidth="2" />
          <circle cx="9" cy="7" r="3.5" fill="#38BDF8" />
          <line x1="9" y1="14" x2="9" y2="26" stroke="#A1A1AA" strokeWidth="2.5" />
        </g>
      )}

      {/* Neck & Head */}
      <rect x="54" y="51" width="12" height="12" rx="4" fill={th.skin} stroke="#09090B" strokeWidth="2.4" />
      <path
        d="M42 36C42 23 49 17 60 17C71 17 78 23 78 36C78 48 71 55 60 55C49 55 42 48 42 36Z"
        fill={th.skin}
        stroke="#09090B"
        strokeWidth="3"
      />

      {/* Hair or Helmet */}
      {hasHelmet ? (
        <>
          <path d="M38 34C38 18 47 10 60 10C73 10 82 18 82 34C76 28 69 26 60 26C51 26 44 28 38 34Z" fill="#F97316" stroke="#09090B" strokeWidth="2.8" />
          <rect x="44" y="18" width="32" height="8" rx="3" fill="#18181B" stroke="#09090B" strokeWidth="2" />
        </>
      ) : !isScarf ? (
        <path
          d="M40 32C40 18 48 11 60 11C72 11 80 18 79 32C74 23 66 20 57 21C49 22 44 25 40 32Z"
          fill={th.hair}
        />
      ) : null}

      {/* Freelancer Headphones */}
      {archetypeId === "freelancer" && (
        <>
          <path d="M39 34C39 14 48 9 60 9C72 9 81 14 81 34" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="35" y="29" width="7" height="14" rx="3" fill="#18181B" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="78" y="29" width="7" height="14" rx="3" fill="#18181B" stroke="#38BDF8" strokeWidth="1.8" />
        </>
      )}

      {/* Eyes / Glasses / Shades */}
      {hasShades ? (
        <>
          <rect x="44" y="32" width="14" height="9" rx="3" fill={archetypeId === "expat" ? "#0EA5E9" : "#09090B"} stroke={archetypeId === "puran_dhaka" ? "#FACC15" : "#EC4899"} strokeWidth="2" />
          <rect x="62" y="32" width="14" height="9" rx="3" fill={archetypeId === "expat" ? "#0EA5E9" : "#09090B"} stroke={archetypeId === "puran_dhaka" ? "#FACC15" : "#EC4899"} strokeWidth="2" />
          <line x1="58" y1="36" x2="62" y2="36" stroke="#FACC15" strokeWidth="2" />
        </>
      ) : hasGlasses ? (
        <>
          <rect x="44" y="32" width="13" height="9" rx="2.5" fill="#FAFAFA" fillOpacity="0.22" stroke="#09090B" strokeWidth="2.2" />
          <rect x="63" y="32" width="13" height="9" rx="2.5" fill="#FAFAFA" fillOpacity="0.22" stroke="#09090B" strokeWidth="2.2" />
          <line x1="57" y1="36" x2="63" y2="36" stroke="#09090B" strokeWidth="2" />
          <circle cx="50.5" cy="36.5" r="2" fill="#09090B" />
          <circle cx="69.5" cy="36.5" r="2" fill="#09090B" />
        </>
      ) : (
        <>
          <circle cx="51" cy="36" r="2.3" fill="#09090B" />
          <circle cx="69" cy="36" r="2.3" fill="#09090B" />
        </>
      )}

      {/* Confident Smile */}
      <path d="M53 46C57 50 63 50 67 46" stroke="#09090B" strokeWidth="2.4" strokeLinecap="round" />
    </motion.svg>
  );
}
