"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Lock, Play, RotateCcw, SkipForward } from "lucide-react";
import { PlayerPortrait } from "@/components/ComicPortraits";
import { ARCHETYPES } from "@/data/archetypes";
import { UI_STRINGS } from "@/data/i18n";
import { soundEngine } from "@/lib/sound";
import { ArchetypeId, Language } from "@/types/game";

interface IntroTrailerModalProps {
  lang: Language;
  onFinish: () => void;
}

const BEAT_DURATIONS_MS = [2000, 2400, 2400, 2400, 4200, 999999];

const SCENE_LABELS = [
  { en: "DAY ONE", bn: "দিন এক" },
  { en: "THE CITY NEVER SLEEPS", bn: "ঢাকা কখনো ঘুমায় না" },
  { en: "WATCH YOUR WALLET", bn: "পকেট সামলে চলুন" },
  { en: "SURVIVE THE SIDE QUESTS", bn: "সাইড-কোয়েস্টে টিকে থাকুন" },
  { en: "PICK YOUR DHAKA LEGEND", bn: "আপনার ঢাকা-লেজেন্ড বাছুন" },
  { en: "YOUR STORY STARTS NOW", bn: "আপনার গল্প শুরু এখনই" },
];

function CityNightBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 -top-20 h-80 w-80 rounded-full bg-pink-600/15 blur-[100px]"
        animate={{ x: [0, 70, 0], y: [0, 36, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]"
        animate={{ x: [0, -55, 0], y: [0, -28, 0], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-x-0 bottom-0 h-[34%] opacity-70">
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          fill="none"
        >
          <path d="M0 300V144h74v-37h34v37h42V71h85v73h31V42h98v102h34V96h56v48h40V56h92v88h32V20h106v124h44V82h72v62h43V46h92v98h30V91h57v53h44V32h105v112h48V77h73v67h62V300H0Z" fill="#09090B" fillOpacity=".92" />
          <path d="M0 144h74v-37h34v37h42V71h85v73h31V42h98v102h34V96h56v48h40V56h92v88h32V20h106v124h44V82h72v62h43V46h92v98h30V91h57v53h44V32h105v112h48V77h73v67h62" stroke="#27272A" strokeWidth="3" />
          <path d="M331 59h10m-10 15h10m-10 15h10m-10 15h10m-10 15h10m342-90h12m-12 17h12m-12 17h12m-12 17h12m-12 17h12m308-42h12m-12 17h12m-12 17h12m-12 17h12m-12 17h12m208-81h12m-12 17h12m-12 17h12m-12 17h12m-12 17h12" stroke="#FACC15" strokeOpacity=".55" strokeWidth="4" />
          <path d="M0 250h1440" stroke="#EC4899" strokeOpacity=".65" strokeWidth="2" />
          <path d="M0 266h1440" stroke="#22D3EE" strokeOpacity=".35" strokeWidth="1" />
        </svg>
      </div>

      <motion.div
        className="absolute inset-y-0 left-[-30%] w-[25%] -skew-x-[24deg] bg-gradient-to-r from-transparent via-cyan-300/[0.035] to-transparent"
        animate={{ x: ["0vw", "160vw"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100%_5px] opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/25 via-transparent to-[#09090B]/45" />
    </div>
  );
}

/** Bespoke Animated SVG Artwork 1: Dhaka Traffic, CNG & Rickshaw Chaos */
function DhakaTrafficArtwork() {
  return (
    <svg
      viewBox="0 0 320 140"
      className="w-full h-32 sm:h-36 rounded-xl border-2 border-cyan-400 shadow-[4px_4px_0px_#000] bg-[#0B1220]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Night Dhaka Skyline + Neon Glow */}
      <rect width="320" height="140" fill="url(#trafficSky)" />
      <defs>
        <linearGradient id="trafficSky" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F172A" />
          <stop offset="1" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>
      {/* Flyover Pillars & City Silhouette */}
      <rect x="14" y="28" width="28" height="62" fill="#1E293B" />
      <rect x="52" y="18" width="34" height="72" fill="#0F172A" />
      <rect x="230" y="22" width="38" height="68" fill="#1E293B" />
      <rect x="276" y="34" width="30" height="56" fill="#0F172A" />
      {/* MRT / Flyover Deck */}
      <rect x="0" y="42" width="320" height="10" fill="#334155" stroke="#09090B" strokeWidth="2" />
      <rect x="84" y="28" width="110" height="14" rx="4" fill="#E2E8F0" stroke="#09090B" strokeWidth="2" />
      <rect x="92" y="32" width="94" height="4" fill="#10B981" />

      {/* Wet Asphalt Road */}
      <rect x="0" y="90" width="320" height="50" fill="#18181B" />
      <line x1="0" y1="115" x2="320" y2="115" stroke="#FACC15" strokeWidth="3" strokeDasharray="16 12" />

      {/* Iconic Green Dhaka CNG */}
      <g transform="translate(22, 66)">
        <rect x="0" y="8" width="76" height="36" rx="10" fill="#10B981" stroke="#09090B" strokeWidth="3" />
        <path d="M8 10C12 0 58 0 66 10H8Z" fill="#059669" stroke="#09090B" strokeWidth="3" />
        <rect x="14" y="14" width="22" height="14" rx="3" fill="#09090B" />
        <rect x="42" y="14" width="24" height="14" rx="3" fill="#BAE6FD" stroke="#09090B" strokeWidth="2" />
        <circle cx="16" cy="46" r="8" fill="#27272A" stroke="#09090B" strokeWidth="3" />
        <circle cx="62" cy="46" r="8" fill="#27272A" stroke="#09090B" strokeWidth="3" />
        {/* Headlight beam */}
        <polygon points="76,30 112,20 112,42" fill="#FACC15" fillOpacity="0.28" />
      </g>

      {/* Vibrant Rickshaw-Art Hood on Right */}
      <g transform="translate(178, 56)">
        {/* Decorative Colorful Rickshaw Hood */}
        <path d="M22 48C20 14 48 2 84 8C104 12 114 26 112 48H22Z" fill="#EC4899" stroke="#09090B" strokeWidth="3" />
        <path d="M30 46C30 22 52 12 80 16C94 18 102 28 102 46H30Z" fill="#FACC15" stroke="#09090B" strokeWidth="2.5" />
        {/* Painted Rickshaw Lotus Flower */}
        <circle cx="68" cy="30" r="10" fill="#22D3EE" stroke="#09090B" strokeWidth="2" />
        <circle cx="68" cy="30" r="4.5" fill="#EC4899" />
        {/* Wheels */}
        <circle cx="32" cy="54" r="11" fill="#18181B" stroke="#FACC15" strokeWidth="3" />
        <circle cx="96" cy="54" r="11" fill="#18181B" stroke="#22D3EE" strokeWidth="3" />
      </g>

      {/* Comic HONK Burst */}
      <g transform="translate(116, 48)">
        <polygon
          points="24,0 32,10 48,6 42,20 56,28 40,34 44,46 28,38 14,48 16,34 0,28 14,18 8,6 22,12"
          fill="#FACC15"
          stroke="#09090B"
          strokeWidth="2.5"
        />
        <text x="27" y="29" textAnchor="middle" fontSize="11" fontWeight="900" fill="#09090B">
          HONK!
        </text>
      </g>
    </svg>
  );
}

/** Bespoke Animated SVG Artwork 2: Fake bKash & Cyber Scam Trap */
function DhakaScamArtwork() {
  return (
    <svg
      viewBox="0 0 320 140"
      className="w-full h-32 sm:h-36 rounded-xl border-2 border-amber-400 shadow-[4px_4px_0px_#000] bg-[#160B12]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Radar Danger Rings */}
      <circle cx="160" cy="70" r="95" stroke="#F43F5E" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="8 6" />
      <circle cx="160" cy="70" r="64" stroke="#FACC15" strokeOpacity="0.25" strokeWidth="2" />

      {/* Center Smartphone with Fake bKash SMS */}
      <rect x="108" y="12" width="104" height="116" rx="14" fill="#18181B" stroke="#E4E4E7" strokeWidth="3" />
      <rect x="116" y="22" width="88" height="96" rx="8" fill="#09090B" />
      {/* Fake Pink Header */}
      <rect x="116" y="22" width="88" height="22" rx="6" fill="#E11D48" />
      <text x="160" y="37" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FAFAFA">
        017-FAKE-SMS
      </text>
      {/* Fake Cash-In Text */}
      <text x="160" y="60" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FACC15">
        Cash-In ৳4,500!
      </text>
      <text x="160" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill="#A1A1AA">
        Send OTP Now!!
      </text>
      <rect x="128" y="84" width="64" height="20" rx="6" fill="#F43F5E" />
      <text x="160" y="98" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FAFAFA">
        ⚠ TRAP!
      </text>

      {/* Left Floating OTP / EMI Warning Chips */}
      <g transform="translate(18, 28) rotate(-8)">
        <rect width="74" height="30" rx="8" fill="#FACC15" stroke="#09090B" strokeWidth="2.5" />
        <text x="37" y="19" textAnchor="middle" fontSize="11" fontWeight="900" fill="#09090B">
          0% EMI?!
        </text>
      </g>
      <g transform="translate(22, 82) rotate(6)">
        <rect width="70" height="28" rx="8" fill="#EC4899" stroke="#09090B" strokeWidth="2.5" />
        <text x="35" y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FAFAFA">
          OTP: 4209
        </text>
      </g>

      {/* Right Flying Taka & Warning */}
      <g transform="translate(226, 26) rotate(9)">
        <rect width="74" height="30" rx="8" fill="#10B981" stroke="#09090B" strokeWidth="2.5" />
        <text x="37" y="19" textAnchor="middle" fontSize="12" fontWeight="900" fill="#09090B">
          -৳5,500
        </text>
      </g>
      <g transform="translate(228, 82) rotate(-7)">
        <rect width="72" height="28" rx="8" fill="#22D3EE" stroke="#09090B" strokeWidth="2.5" />
        <text x="36" y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill="#09090B">
          2AM DESCO
        </text>
      </g>
    </svg>
  );
}

/** Bespoke Animated SVG Artwork 3: Vibrant Rickshaw Art + 5-Sec Dhaka Reflexes */
function RickshawArtShowcase() {
  return (
    <svg
      viewBox="0 0 320 140"
      className="w-full h-32 sm:h-36 rounded-xl border-[3px] border-pink-500 shadow-[4px_4px_0px_#000] bg-[#2D0620]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rickshaw Art Sunburst */}
      <rect width="320" height="140" fill="#3B0726" />
      <polygon points="160,70 0,0 70,0" fill="#FACC15" fillOpacity="0.16" />
      <polygon points="160,70 130,0 190,0" fill="#22D3EE" fillOpacity="0.16" />
      <polygon points="160,70 250,0 320,0" fill="#FACC15" fillOpacity="0.16" />
      <polygon points="160,70 0,140 80,140" fill="#22D3EE" fillOpacity="0.16" />
      <polygon points="160,70 240,140 320,140" fill="#FACC15" fillOpacity="0.16" />

      {/* Inner Rickshaw Border */}
      <rect x="8" y="8" width="304" height="124" rx="10" stroke="#FACC15" strokeWidth="3" />
      <rect x="14" y="14" width="292" height="112" rx="6" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="6 4" />

      {/* Decorative Corner Rickshaw Lotuses */}
      {[
        [24, 24],
        [296, 24],
        [24, 116],
        [296, 116],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="9" fill="#EC4899" stroke="#09090B" strokeWidth="2" />
          <circle cx={cx} cy={cy} r="4" fill="#FACC15" />
        </g>
      ))}

      {/* Left: Steaming Malai Cha Cup */}
      <g transform="translate(38, 38)">
        <rect x="8" y="24" width="44" height="44" rx="8" fill="#FEF3C7" stroke="#09090B" strokeWidth="3" />
        <rect x="11" y="34" width="38" height="31" rx="5" fill="#D97706" />
        <path d="M52 34C62 34 62 54 52 54" stroke="#FEF3C7" strokeWidth="4" />
        <path d="M22 18C20 12 26 10 24 4" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M36 18C34 12 40 10 38 4" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        <text x="30" y="84" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FACC15">
          MALAI CHA
        </text>
      </g>

      {/* Center: Golden Cinema Star Medal */}
      <g transform="translate(122, 24)">
        <circle cx="38" cy="46" r="34" fill="#10B981" stroke="#09090B" strokeWidth="3" />
        <circle cx="38" cy="46" r="27" fill="#FACC15" stroke="#09090B" strokeWidth="2.5" />
        <text x="38" y="42" textAnchor="middle" fontSize="16" fontWeight="900" fill="#09090B">
          5 SEC
        </text>
        <text x="38" y="57" textAnchor="middle" fontSize="10" fontWeight="900" fill="#9F1239">
          ARCADE!
        </text>
      </g>

      {/* Right: Eid Train Ticket Stub */}
      <g transform="translate(216, 40)">
        <rect x="0" y="14" width="66" height="44" rx="7" fill="#22D3EE" stroke="#09090B" strokeWidth="3" />
        <line x1="0" y1="36" x2="66" y2="36" stroke="#09090B" strokeWidth="2" strokeDasharray="4 3" />
        <text x="33" y="30" textAnchor="middle" fontSize="10" fontWeight="900" fill="#09090B">
          EID TRAIN
        </text>
        <text x="33" y="51" textAnchor="middle" fontSize="10" fontWeight="900" fill="#09090B">
          SEAT A1 ✓
        </text>
        <text x="33" y="76" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FACC15">
          TICKET RUSH
        </text>
      </g>
    </svg>
  );
}

export function IntroTrailerModal({ lang, onFinish }: IntroTrailerModalProps) {
  const [beat, setBeat] = useState(0);
  const [spotlightHeroId, setSpotlightHeroId] = useState<ArchetypeId>("bachelor");
  const [userInteractedRoster, setUserInteractedRoster] = useState(false);

  const t = UI_STRINGS[lang];

  // Auto-advance beats (pauses on Beat 4 if user taps heroes to explore them!)
  useEffect(() => {
    if (beat >= 5) return;
    if (beat === 4 && userInteractedRoster) return;

    if (beat === 0) soundEngine.playCardDeal();
    else if (beat === 1) soundEngine.playCardDeal();
    else if (beat === 2) soundEngine.playDangerAlert();
    else if (beat === 3) soundEngine.playCashGain();
    else if (beat === 4) soundEngine.playCardDeal();

    const timer = setTimeout(() => {
      setBeat((b) => Math.min(5, b + 1));
    }, BEAT_DURATIONS_MS[beat]);

    return () => clearTimeout(timer);
  }, [beat, userInteractedRoster]);

  // Auto-cycle hero spotlight on Beat 4 so all 11 feel alive!
  useEffect(() => {
    if (beat !== 4 || userInteractedRoster) return;
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % ARCHETYPES.length;
      setSpotlightHeroId(ARCHETYPES[idx].id);
    }, 520);
    return () => clearInterval(interval);
  }, [beat, userInteractedRoster]);

  useEffect(() => {
    if (beat === 5) {
      soundEngine.playVictory();
    }
  }, [beat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onFinish();
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (beat < 5) setBeat((b) => b + 1);
        else onFinish();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [beat, onFinish]);

  const progressPct = ((beat + 1) / 6) * 100;
  const spotLoc = t.archetypes[spotlightHeroId];
  const spotArch = ARCHETYPES.find((a) => a.id === spotlightHeroId) ?? ARCHETYPES[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#09090B] comic-halftone flex flex-col justify-between p-3 sm:p-6 overflow-hidden select-none"
      onClick={() => {
        if (beat < 5 && !(beat === 4 && userInteractedRoster)) {
          setBeat((b) => b + 1);
        }
      }}
    >
      <CityNightBackdrop />

      {/* Cinematic trailer header */}
      <div className="relative z-20 w-full max-w-2xl mx-auto flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-display text-[10px] sm:text-xs font-black tracking-[0.2em] text-zinc-100">
                DHAKA <span className="text-amber-400">30</span>
              </span>
              <span className="h-3 w-px bg-zinc-700" />
              <span className="truncate text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-cyan-300">
                {SCENE_LABELS[beat][lang]}
              </span>
            </div>
            <span className="font-display text-[10px] font-extrabold tabular-nums text-zinc-400">
              {String(beat + 1).padStart(2, "0")}{" "}
              <span className="text-zinc-600">/ 06</span>
            </span>
          </div>
          <div className="relative h-2 rounded-full bg-black/70 border border-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-300 via-pink-500 to-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.55)]"
              initial={{ width: "0%" }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
            <div className="absolute inset-0 flex justify-between px-[16.5%]">
              {[0, 1, 2, 3].map((step) => (
                <span key={step} className="h-full w-px bg-black/70" />
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            soundEngine.playClick();
            onFinish();
          }}
          className="h-8 px-3 rounded-lg bg-black/65 border border-zinc-700 hover:border-amber-400 text-[10px] sm:text-[11px] font-display font-extrabold text-zinc-300 hover:text-amber-300 flex items-center gap-1.5 shrink-0 backdrop-blur-sm"
        >
          <span>{lang === "bn" ? "স্কিপ" : "SKIP"}</span>
          <SkipForward className="h-3 w-3" />
        </button>
      </div>

      {/* Center Animated Comic-Cinema Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-2xl mx-auto my-2">
        <AnimatePresence mode="wait">
          {/* BEAT 0: DAY 1 HOOK */}
          {beat === 0 && (
            <motion.div
              key="beat-0"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.28 }}
              className="text-center space-y-3 px-2"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-zinc-950 font-display text-xs font-black uppercase tracking-widest border-2 border-zinc-950 shadow-[3px_3px_0px_#000]">
                {lang === "bn" ? "★ ঢাকা · মাসের ১ তারিখ ★" : "★ DHAKA · DAY 1 OF 30 ★"}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-black text-zinc-50 leading-tight drop-shadow-[3px_3px_0px_#EC4899]">
                {lang === "bn" ? "পকেটে ৳৯,৫০০।" : "৳9,500 IN POCKET."}
              </h2>
              <p className="font-display text-lg sm:text-xl font-bold text-amber-300">
                {lang === "bn"
                  ? "বেতন আসতে বাকি পুরো ৩০ দিন..."
                  : "30 wild days until payday..."}
              </p>
            </motion.div>
          )}

          {/* BEAT 1: DHAKA TRAFFIC & RICKSHAW CHAOS ARTWORK */}
          {beat === 1 && (
            <motion.div
              key="beat-1"
              initial={{ opacity: 0, x: 55, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: -1 }}
              exit={{ opacity: 0, x: -55, rotate: -3 }}
              transition={{ duration: 0.26 }}
              className="w-full rounded-2xl bg-[#121215] comic-panel p-4 sm:p-5 text-center relative space-y-3"
            >
              <span className="absolute -top-3 -right-2 px-2.5 py-0.5 rounded bg-cyan-400 text-zinc-950 font-display text-xs font-black border-2 border-zinc-950 rotate-6 shadow-[2px_2px_0px_#000]">
                {lang === "bn" ? "পিঁপ-পিঁপ!!" : "HONK!!"}
              </span>
              <DhakaTrafficArtwork />
              <h2 className="font-display text-xl sm:text-3xl font-black text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "ঢাকার জ্যাম, রিকশা আর ৩ গুণ সিএনজি ভাড়া!"
                  : "DHAKA GRIDLOCK, RICKSHAWS & 3X CNG SURGES!"}
              </h2>
            </motion.div>
          )}

          {/* BEAT 2: SCAM ALERT & CYBER TRAPS ARTWORK */}
          {beat === 2 && (
            <motion.div
              key="beat-2"
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1, x: [0, -6, 6, -4, 4, 0] }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.32 }}
              className="w-full rounded-2xl bg-[#121215] comic-panel-danger p-4 sm:p-5 text-center relative space-y-3"
            >
              <span className="inline-block px-2.5 py-0.5 rounded bg-rose-500 text-zinc-50 font-display text-xs font-black uppercase border-2 border-zinc-950 animate-pulse">
                ⚠ {lang === "bn" ? "স্ক্যাম অ্যালার্ট!" : "SCAM ALERT!"}
              </span>
              <DhakaScamArtwork />
              <h2 className="font-display text-xl sm:text-3xl font-black text-amber-300 leading-tight">
                {lang === "bn"
                  ? "ভুয়া বিকাশ, ০% EMI আর রাত ২টার ডেসকো!"
                  : "FAKE bKASH, 0% EMI TRAPS & 2 AM DESCO!"}
              </h2>
            </motion.div>
          )}

          {/* BEAT 3: RICKSHAW ART & 5-SECOND ARCADE SHOWCASE (Replaced Bariwala!) */}
          {beat === 3 && (
            <motion.div
              key="beat-3"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.28 }}
              className="w-full rounded-2xl bg-gradient-to-b from-[#3B0726] to-[#121215] border-2 border-pink-500 shadow-[5px_5px_0px_#000] p-4 sm:p-5 text-center relative space-y-3"
            >
              <span className="absolute -top-3 left-4 px-2.5 py-0.5 rounded bg-emerald-400 text-zinc-950 font-display text-xs font-black border-2 border-zinc-950 -rotate-2 shadow-[2px_2px_0px_#000]">
                ⚡ {lang === "bn" ? "১০টি ৫-সেকেন্ড মিনি-গেম!" : "10 FIVE-SEC MINI-GAMES!"}
              </span>
              <RickshawArtShowcase />
              <h2 className="font-display text-xl sm:text-3xl font-black text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "মালাই চা, ঈদ টিকিট আর রিকশা-আর্ট পোস্টার!"
                  : "MALAI CHA, EID TICKETS & RICKSHAW-ART POSTERS!"}
              </h2>
            </motion.div>
          )}

          {/* BEAT 4: INTERACTIVE ALL 11 HEROES ROSTER */}
          {beat === 4 && (
            <motion.div
              key="beat-4"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-2xl bg-[#121215] comic-panel p-4 sm:p-5 text-center space-y-3"
            >
              {/* Live Interactive Hero Spotlight Bubble */}
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#09090B] border-2 border-amber-400 text-left">
                <div className="relative shrink-0 rounded-xl overflow-hidden border-2 border-amber-300">
                  <PlayerPortrait
                    archetypeId={spotArch.id}
                    mood="hyped"
                    className="w-12 h-12 sm:w-14 sm:h-14"
                  />
                  {spotArch.isSecret && (
                    <span className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full bg-zinc-950 border border-amber-400 flex items-center justify-center">
                      <Lock className="h-2.5 w-2.5 text-amber-400" />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-display text-sm sm:text-base font-black text-amber-300">
                      {spotLoc.characterName}
                    </span>
                    <span className="text-[11px] font-bold text-zinc-300 truncate">
                      — {spotLoc.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                    {spotArch.isSecret
                      ? lang === "bn"
                        ? "🔒 সিক্রেট হিরো · খেললে আনলক হবে!"
                        : "🔒 Secret Hero · Play to unlock!"
                      : spotLoc.perkDescription}
                  </p>
                </div>
              </div>

              {/* ALL 11 Heroes Interactive Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 justify-items-center">
                {ARCHETYPES.map((arch, i) => {
                  const isSpot = arch.id === spotlightHeroId;
                  return (
                    <motion.button
                      key={arch.id}
                      type="button"
                      initial={{ opacity: 0, y: 14, scale: 0.75 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: isSpot ? 1.08 : 1,
                      }}
                      transition={{ delay: i * 0.035, duration: 0.2 }}
                      onClick={() => {
                        soundEngine.playClick();
                        setUserInteractedRoster(true);
                        setSpotlightHeroId(arch.id);
                      }}
                      onMouseEnter={() => setSpotlightHeroId(arch.id)}
                      className={`relative rounded-xl overflow-hidden border-2 transition-colors ${
                        isSpot
                          ? "border-amber-400 ring-2 ring-amber-400/40 shadow-[3px_3px_0px_#000] z-10"
                          : "border-zinc-700 hover:border-zinc-400"
                      }`}
                    >
                      <PlayerPortrait
                        archetypeId={arch.id}
                        mood={isSpot ? "hyped" : "normal"}
                        className={`w-12 h-12 sm:w-14 sm:h-14 ${
                          arch.isSecret ? "opacity-85" : ""
                        }`}
                      />
                      {arch.isSecret && (
                        <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-zinc-950/90 border border-amber-400 flex items-center justify-center">
                          <Lock className="h-2.5 w-2.5 text-amber-400" />
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="text-left">
                  <div className="font-display text-sm sm:text-base font-black text-zinc-50 leading-tight">
                    {lang === "bn"
                      ? "১১ জন চরিত্র · ২০৮+ গল্প!"
                      : "ALL 11 HEROES · 208+ CARDS!"}
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    {lang === "bn"
                      ? "যেকোনো চরিত্রে ট্যাপ করে দেখুন!"
                      : "Tap any hero to preview their vibe!"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setBeat(5);
                  }}
                  className="h-9 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display text-xs font-black flex items-center gap-1 border-2 border-zinc-950 shadow-[3px_3px_0px_#000] shrink-0"
                >
                  <span>{lang === "bn" ? "পরের দৃশ্য" : "NEXT"}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* BEAT 5: DHALLYWOOD CINEMA POSTER + RICKSHAW-ART TITLE SLAM */}
          {beat === 5 && (
            <motion.div
              key="beat-5"
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full rounded-2xl bg-gradient-to-b from-[#7F1D1D] via-[#4C0519] to-[#18051C] border-[3px] border-pink-500 shadow-[6px_6px_0px_#000,0_0_0_3px_#FACC15_inset] p-5 sm:p-6 text-center space-y-3.5 overflow-hidden"
            >
              {/* Rotating Subtle Cinema Sunburst Backdrop */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-24 opacity-15"
                style={{
                  background:
                    "repeating-conic-gradient(from 0deg, #FACC15 0deg 15deg, transparent 15deg 30deg)",
                }}
              />

              <div className="relative z-10 space-y-3">
                <div className="inline-block px-3 py-0.5 rounded-full bg-cyan-400 text-zinc-950 border border-zinc-950 font-display text-[10px] font-black uppercase tracking-widest">
                  ★{" "}
                  {lang === "bn"
                    ? "ঢাকা-৩০ ফিল্মস · রিকশা-আর্ট এডিশন"
                    : "DHAKA-30 FILMS · RICKSHAW-ART EDITION"}{" "}
                  ★
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-black text-amber-300 drop-shadow-[3px_3px_0px_#EC4899] leading-none">
                  DHAKA 30
                </h1>

                <p className="font-display text-sm sm:text-base font-extrabold text-zinc-100">
                  {lang === "bn"
                    ? "তুমি কি ঢাকায় ৩০ দিন টিকে থাকতে পারবে?"
                    : "Can you survive 30 days in Dhaka?"}
                </p>

                {/* Mini Cinema Poster Strip of Icons */}
                <div className="flex items-center justify-center gap-1.5 flex-wrap text-[10px] font-display font-black">
                  <span className="px-2 py-0.5 rounded bg-black/50 border border-amber-400/60 text-amber-300">
                    🎬 {lang === "bn" ? "সিনেমা পোস্টার" : "MOVIE POSTERS"}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/50 border border-cyan-400/60 text-cyan-300">
                    🛺 {lang === "bn" ? "রিকশা আর্ট" : "RICKSHAW ART"}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/50 border border-pink-400/60 text-pink-300">
                    ⚡ {lang === "bn" ? "১১ হিরো" : "11 HEROES"}
                  </span>
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onFinish();
                    }}
                    className="w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-base tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-y-[2px]"
                  >
                    <Play className="h-4 w-4 fill-zinc-950" />
                    <span>{lang === "bn" ? "খেলা শুরু করুন!" : "PLAY NOW!"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setUserInteractedRoster(false);
                      setBeat(0);
                    }}
                    className="w-full h-9 rounded-xl bg-black/45 hover:bg-black/65 border border-pink-400/50 text-pink-200 font-display text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{lang === "bn" ? "ট্রেলার আবার দেখুন" : "Replay Trailer"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Tap Hint */}
      <div className="relative z-20 text-center text-[10px] sm:text-[11px] font-display text-zinc-400/80">
        {beat < 5
          ? lang === "bn"
            ? "ট্যাপ করুন · পরের দৃশ্যের জন্য SPACE চাপুন"
            : "TAP TO CONTINUE  ·  PRESS SPACE"
          : "DHAKA 30  ·  SURVIVAL SIMULATOR"}
      </div>
    </div>
  );
}
