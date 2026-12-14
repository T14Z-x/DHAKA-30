"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  Brain,
  Eye,
  Lock,
  Play,
  RotateCcw,
  SkipForward,
  Skull,
  Wallet,
  Zap,
} from "lucide-react";
import { PlayerPortrait } from "@/components/ComicPortraits";
import { ARCHETYPES } from "@/data/archetypes";
import { formatNum, UI_STRINGS } from "@/data/i18n";
import { soundEngine } from "@/lib/sound";
import { ArchetypeId, Language } from "@/types/game";

interface IntroV2ModalProps {
  lang: Language;
  onFinish: () => void;
}

type T = Record<Language, string>;
type MeterKey = "wallet" | "energy" | "peace" | "smarts";
type Meters = Record<MeterKey, number>;
type MeterDelta = Partial<Record<MeterKey, number>>;

const START_METERS: Meters = { wallet: 9500, energy: 90, peace: 70, smarts: 55 };
const TOTAL_SCENES = 7;
const FUSE_MS = 3800;

interface IntroChoice {
  label: T;
  delta: MeterDelta;
  punch: T;
  good: boolean;
}

interface IntroCard {
  tag: T;
  place: T;
  text: T;
  danger: boolean;
  properIdx: number;
  choices: [IntroChoice, IntroChoice];
}

const CARD_RICKSHAW: IntroCard = {
  tag: { bn: "যাতায়াত", en: "COMMUTE" },
  place: { bn: "মিরপুর ১০", en: "Mirpur 10" },
  text: {
    bn: "রিকশাওয়ালা মামা ৪০ টাকার পথে ১৫০ টাকা চাইছেন!",
    en: "Rickshaw Mama wants ৳150 for a ৳40 ride!",
  },
  danger: false,
  properIdx: 0,
  choices: [
    {
      label: { bn: "দরদাম করে ৫০-এ নামান", en: "Haggle it down to ৳50" },
      delta: { wallet: 100, peace: 8, smarts: 10 },
      punch: {
        bn: "জ্যাকপট! ৳১০০ বাঁচালেন + ঢাকাইয়া দরদামে জয়!",
        en: "JACKPOT! Saved ৳100 + Dhaka haggling victory!",
      },
      good: true,
    },
    {
      label: { bn: "চুপচাপ ১৫০ দিয়ে দিন", en: "Just pay the ৳150" },
      delta: { wallet: -150, peace: -4 },
      punch: {
        bn: "পকেট কাঁদছে, মামা হাসছেন!",
        en: "Your wallet weeps, Mama smiles!",
      },
      good: false,
    },
  ],
};

const CARD_SCAM: IntroCard = {
  tag: { bn: "স্ক্যাম অ্যালার্ট", en: "SCAM ALERT" },
  place: { bn: "বিকাশ এসএমএস", en: "bKash SMS" },
  text: {
    bn: "০১৭৯৮-৪৪১২০৯: ভুল করে ৳৪,৫০০ ক্যাশ-ইন হয়ে গেছে! প্লিজ ফেরত দিন!",
    en: "017-98-441209: Sent ৳4,500 to you by mistake! Please refund!",
  },
  danger: true,
  properIdx: 1,
  choices: [
    {
      label: { bn: "ফেরত পাঠিয়ে দিন", en: "Send the money back" },
      delta: { wallet: -4500, peace: -18 },
      punch: {
        bn: "ব্যালেন্স তো বাড়েইনি! স্ক্যামারের বিরিয়ানি ফ্রি!",
        en: "Your balance never rose. Scammer's biryani is on you!",
      },
      good: false,
    },
    {
      label: { bn: "আগে অ্যাপে ব্যালেন্স দেখুন", en: "Check the official app first" },
      delta: { wallet: 500, peace: 12, smarts: 12 },
      punch: {
        bn: "বিগ উইন! স্ক্যামার ব্লক—৳৪,৫০০ পকেটেই নিরাপদ!",
        en: "BIG WIN! Scammer blocked—৳4,500 safe + bonus smarts!",
      },
      good: true,
    },
  ],
};

const SUBS: T[] = [
  {
    bn: "এই শহরে বেঁচে থাকাটাই একটা সিনেমা...",
    en: "Surviving this city is a movie in itself...",
  },
  {
    bn: "পকেট, শরীর, মন, বুদ্ধি—একটাও শূন্য হলেই খেলা শেষ!",
    en: "Wallet, energy, peace, smarts. Hit zero on any one and it's over!",
  },
  {
    bn: "প্রতিটা সিদ্ধান্তের দাম আছে। ট্যাপ করুন, নয়তো সোয়াইপ!",
    en: "Every choice has a price. Tap it, or swipe it!",
  },
  {
    bn: "সাবধান! স্ক্যামারের ঘড়ি চলছে—সিদ্ধান্ত নিন চটপট!",
    en: "Careful! The scammer's clock is ticking. Decide fast!",
  },
  {
    bn: "৩০ দিন। ১০ তারিখে বাড়িওয়ালা। ২০ তারিখে মহাজ্যাম। মাঝখানে ৫ সেকেন্ডের পাগলামি!",
    en: "30 days. Landlord on the 10th. Mega gridlock on the 20th. 5-second chaos in between!",
  },
  { bn: "", en: "" },
  {
    bn: "ঢাকা ৩০—বাঁচতে পারবেন তো?",
    en: "Dhaka 30. Can you survive?",
  },
];

const HERO_LINES: Record<ArchetypeId, T> = {
  bachelor: { bn: "মেসের ভাত আর দোয়াই ভরসা!", en: "Mess rice and prayers!" },
  corporate: { bn: "মিটিংয়ের পর মিটিং, বেতন কই?", en: "Meeting after meeting. Where's payday?" },
  freelancer: { bn: "ক্লায়েন্ট পেমেন্ট দিলেই বাঁচি!", en: "I live if the client pays!" },
  bcs: { bn: "গাইডবুকই আমার সংসার!", en: "The guidebook is my whole life!" },
  doctor: { bn: "৩৬ ঘণ্টা ডিউটি, তবু হাসি!", en: "36-hour shift, still smiling!" },
  rider: { bn: "গলির শর্টকাট আমার মুখস্থ!", en: "I know every alley shortcut!" },
  creator: { bn: "রিলস না হলে জীবন বৃথা!", en: "No reel, no life!" },
  founder: { bn: "বার্ন রেট বাড়ছে, পিচ চলছে!", en: "Burn rate climbing, pitching on!" },
  rony: { bn: "টং-এর চা আর ধোঁয়াতেই সব সমাধান!", en: "Every Dhaka problem gets solved at the tong!" },
  kabir: { bn: "রাত ২টার পর আসল ঢাকা শুরু!", en: "Real Dhaka starts after 2 AM!" },
  puran_dhaka: { bn: "নবাবি মেজাজ, কাচ্চির ভাগ বেশি!", en: "Nawabi mood, extra kacchi!" },
  expat: { bn: "ট্যাক্সিওয়ালা আমাকে চিনে ফেলেছে!", en: "The taxi driver has spotted me!" },
  vlogger: { bn: "আগে খাবো, তারপর রিভিউ!", en: "Eat first, review later!" },
};

const SPECIALS: { day: number; text: T; tone: string }[] = [
  {
    day: 4,
    text: { bn: "⚡ ৫ সেকেন্ডের মিনি-গেম!", en: "⚡ 5-SECOND MINI-GAME!" },
    tone: "bg-cyan-400 text-zinc-950",
  },
  {
    day: 10,
    text: { bn: "🏠 বাড়িওয়ালা: ভাড়া −৳৪,৫০০!", en: "🏠 LANDLORD: RENT −৳4,500!" },
    tone: "bg-rose-500 text-zinc-50",
  },
  {
    day: 16,
    text: { bn: "⚡ চা ঢালুন, সময় ৫ সেকেন্ড!", en: "⚡ POUR THE CHA. 5 SECONDS!" },
    tone: "bg-cyan-400 text-zinc-950",
  },
  {
    day: 20,
    text: { bn: "🚦 মহাজ্যাম বস-ডে!", en: "🚦 MEGA GRIDLOCK BOSS DAY!" },
    tone: "bg-rose-500 text-zinc-50",
  },
  {
    day: 24,
    text: { bn: "⚡ ঈদের টিকিট রাশ!", en: "⚡ EID TICKET RUSH!" },
    tone: "bg-cyan-400 text-zinc-950",
  },
  {
    day: 30,
    text: { bn: "🎉 বেতনের এসএমএস এসেছে!", en: "🎉 THE PAYDAY SMS ARRIVES!" },
    tone: "bg-emerald-400 text-zinc-950",
  },
];

const BOSS_DAYS = new Set([10, 20, 30]);
const HIT_DAYS = new Set([3, 7, 13, 17, 23, 27]);
const DODGE_DAYS = new Set([5, 12, 19, 25]);

const FLASH_CLEAR_MS = 2200;
const RESULT_HOLD_MS = 3600;

/* ------------------------------------------------------------------ */
/* Hybrid Visuals from v1: Dhaka Night Skyline + Bespoke SVG Artworks  */
/* ------------------------------------------------------------------ */
function CityNightBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 -top-20 h-80 w-80 rounded-full bg-pink-600/20 blur-[100px]"
        animate={{ x: [0, 70, 0], y: [0, 36, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[110px]"
        animate={{ x: [0, -55, 0], y: [0, -28, 0], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-12 h-[34%] opacity-75">
        <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className="h-full w-full" fill="none">
          <path d="M0 300V144h74v-37h34v37h42V71h85v73h31V42h98v102h34V96h56v48h40V56h92v88h32V20h106v124h44V82h72v62h43V46h92v98h30V91h57v53h44V32h105v112h48V77h73v67h62V300H0Z" fill="#09090B" fillOpacity=".92" />
          <path d="M0 144h74v-37h34v37h42V71h85v73h31V42h98v102h34V96h56v48h40V56h92v88h32V20h106v124h44V82h72v62h43V46h92v98h30V91h57v53h44V32h105v112h48V77h73v67h62" stroke="#27272A" strokeWidth="3" />
          <path d="M331 59h10m-10 15h10m-10 15h10m-10 15h10m-10 15h10m342-90h12m-12 17h12m-12 17h12m-12 17h12m-12 17h12m308-42h12m-12 17h12m-12 17h12m-12 17h12m-12 17h12m208-81h12m-12 17h12m-12 17h12m-12 17h12m-12 17h12" stroke="#FACC15" strokeOpacity=".55" strokeWidth="4" />
          <path d="M0 250h1440" stroke="#EC4899" strokeOpacity=".65" strokeWidth="2" />
          <path d="M0 266h1440" stroke="#22D3EE" strokeOpacity=".35" strokeWidth="1" />
        </svg>
      </div>
      <motion.div
        className="absolute inset-y-0 left-[-30%] w-[25%] -skew-x-[24deg] bg-gradient-to-r from-transparent via-cyan-300/[0.04] to-transparent"
        animate={{ x: ["0vw", "160vw"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100%_5px] opacity-30" />
    </div>
  );
}

function DhakaTrafficMiniArt() {
  return (
    <svg
      viewBox="0 0 480 150"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-28 sm:h-32 rounded-xl border-2 border-cyan-400/80 shadow-[3px_3px_0px_#000] bg-[#0B1220] mb-2.5 block"
      fill="none"
    >
      <defs>
        <linearGradient id="dhkSky" x1="0" y1="0" x2="0" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#090D1F" />
          <stop offset="55%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#7C2D12" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="dhkRoad" x1="0" y1="98" x2="0" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="headlightBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Atmospheric Dhaka Dusk Sky */}
      <rect width="480" height="102" fill="url(#dhkSky)" />

      {/* Distant Dhaka Apartment Skyline */}
      <path
        d="M0 98V56h28v-14h24v14h18V32h42v66h14V44h36v54h20V26h48v72h18V50h38v48h16V36h44v62h22V22h50v76h18V46h44v52H0Z"
        fill="#0F172A"
      />
      {/* Lit Apartment Windows */}
      <g fill="#FDE047" fillOpacity="0.45">
        <rect x="76" y="40" width="5" height="4" />
        <rect x="86" y="40" width="5" height="4" />
        <rect x="76" y="50" width="5" height="4" />
        <rect x="96" y="50" width="5" height="4" />
        <rect x="190" y="34" width="6" height="4" />
        <rect x="202" y="34" width="6" height="4" />
        <rect x="190" y="46" width="6" height="4" />
        <rect x="312" y="44" width="5" height="4" />
        <rect x="322" y="44" width="5" height="4" />
        <rect x="378" y="30" width="6" height="4" />
        <rect x="390" y="30" width="6" height="4" />
        <rect x="378" y="42" width="6" height="4" />
      </g>

      {/* Elevated MRT Line 6 Viaduct + Sleek Metro Train */}
      <rect x="0" y="54" width="480" height="7" fill="#334155" />
      <rect x="0" y="61" width="480" height="2" fill="#0F172A" />
      <rect x="58" y="61" width="12" height="38" fill="#1E293B" />
      <rect x="234" y="61" width="12" height="38" fill="#1E293B" />
      <rect x="410" y="61" width="12" height="38" fill="#1E293B" />
      {/* Metro Train Passing */}
      <path d="M150 40H328C334 40 338 45 338 54H142C142 45 145 40 150 40Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="150" y="48" width="180" height="3" fill="#10B981" />
      <g fill="#0F172A" fillOpacity="0.85">
        <rect x="156" y="43" width="18" height="4" rx="1" />
        <rect x="180" y="43" width="18" height="4" rx="1" />
        <rect x="204" y="43" width="18" height="4" rx="1" />
        <rect x="228" y="43" width="18" height="4" rx="1" />
        <rect x="252" y="43" width="18" height="4" rx="1" />
        <rect x="276" y="43" width="18" height="4" rx="1" />
        <rect x="300" y="43" width="18" height="4" rx="1" />
      </g>

      {/* Tangled Dhaka Overhead Wires & Warm Sodium Street Lamps */}
      <path d="M0 24 Q120 38 240 22 T480 28" stroke="#09090B" strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M0 30 Q140 44 260 28 T480 34" stroke="#09090B" strokeWidth="1" strokeOpacity="0.55" />
      <circle cx="118" cy="36" r="24" fill="url(#lampGlow)" />
      <circle cx="118" cy="36" r="3" fill="#FEF08A" />
      <circle cx="368" cy="36" r="24" fill="url(#lampGlow)" />
      <circle cx="368" cy="36" r="3" fill="#FEF08A" />

      {/* Wet Rain-Slicked Asphalt Road + Shimmering Neon Reflections */}
      <rect x="0" y="98" width="480" height="52" fill="url(#dhkRoad)" />
      <line x1="0" y1="126" x2="480" y2="126" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="22 16" strokeOpacity="0.75" />
      {/* Wet Road Reflections */}
      <ellipse cx="115" cy="138" rx="48" ry="4" fill="#10B981" fillOpacity="0.22" />
      <ellipse cx="325" cy="140" rx="64" ry="5" fill="#EC4899" fillOpacity="0.24" />
      <ellipse cx="225" cy="134" rx="34" ry="3" fill="#FDE047" fillOpacity="0.22" />

      {/* Detailed Green Dhaka CNG Auto-Rickshaw (Left) */}
      <g transform="translate(36, 68)">
        {/* Headlight Beam */}
        <polygon points="104,34 195,18 195,54 104,44" fill="url(#headlightBeam)" />
        {/* Body Chassis */}
        <path d="M12 22C14 8 30 4 68 4C88 4 98 12 104 28V48H10V26C10 24 11 23 12 22Z" fill="#059669" stroke="#09090B" strokeWidth="2.2" />
        {/* Curved Dark-Green Soft Canopy Roof */}
        <path d="M16 14C22 4 66 2 84 10L78 20H14L16 14Z" fill="#065F46" stroke="#09090B" strokeWidth="1.8" />
        {/* Slanted Windshield + Rear Passenger Cage */}
        <path d="M74 12L96 14L101 28H74V12Z" fill="#7DD3FC" fillOpacity="0.78" stroke="#09090B" strokeWidth="1.8" />
        <rect x="20" y="18" width="46" height="17" rx="3" fill="#09090B" fillOpacity="0.75" stroke="#047857" strokeWidth="1.5" />
        {/* Yellow Dhaka Safety Stripe & Grille Bars */}
        <line x1="35" y1="18" x2="35" y2="35" stroke="#10B981" strokeWidth="1.6" />
        <line x1="50" y1="18" x2="50" y2="35" stroke="#10B981" strokeWidth="1.6" />
        <rect x="12" y="38" width="90" height="4" fill="#FACC15" />
        {/* Headlight & Tail Light */}
        <circle cx="104" cy="36" r="4" fill="#FEF08A" stroke="#09090B" strokeWidth="1.4" />
        <rect x="8" y="34" width="4" height="8" rx="1" fill="#F43F5E" />
        {/* Tires */}
        <circle cx="28" cy="50" r="10" fill="#18181B" stroke="#09090B" strokeWidth="2.5" />
        <circle cx="28" cy="50" r="4" fill="#71717A" />
        <circle cx="88" cy="50" r="10" fill="#18181B" stroke="#09090B" strokeWidth="2.5" />
        <circle cx="88" cy="50" r="4" fill="#71717A" />
      </g>

      {/* Detailed Dhaka Cycle-Rickshaw + Puller (Right, Facing Left) */}
      <g transform="translate(262, 54)">
        {/* Puller Silhouette (Leaning on Handlebars, Red Gamcha around neck) */}
        <circle cx="38" cy="24" r="6.5" fill="#C68E5E" stroke="#09090B" strokeWidth="1.8" />
        <path d="M33 20C35 16 42 16 44 20" fill="#18181B" />
        {/* Shirt + Gamcha */}
        <path d="M32 32C35 30 43 31 46 37L42 52L29 48L32 32Z" fill="#E2E8F0" stroke="#09090B" strokeWidth="1.8" />
        <path d="M33 32L44 35L41 40L32 37Z" fill="#EF4444" />
        {/* Arm to Handlebar + Lungi Legs */}
        <path d="M34 36L20 42" stroke="#C68E5E" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M31 48L44 48L46 66L30 66Z" fill="#1D4ED8" stroke="#09090B" strokeWidth="1.8" />

        {/* Bicycle Front Fork & Spoked Front Wheel */}
        <path d="M20 40L26 66" stroke="#A1A1AA" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 40H25" stroke="#E4E4E7" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="26" cy="68" r="14" fill="none" stroke="#18181B" strokeWidth="3.5" />
        <circle cx="26" cy="68" r="11" fill="none" stroke="#71717A" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="26" cy="68" r="2.5" fill="#FACC15" />

        {/* Ornate Painted Rickshaw Passenger Carriage & Canopy Hood */}
        <path d="M52 58H126V42H58L52 58Z" fill="#BE185D" stroke="#09090B" strokeWidth="2.2" />
        {/* Colorful Painted Side Art Panel */}
        <rect x="64" y="45" width="54" height="10" rx="2" fill="#22D3EE" stroke="#09090B" strokeWidth="1.5" />
        <circle cx="80" cy="50" r="3.5" fill="#FACC15" />
        <circle cx="92" cy="50" r="3.5" fill="#EC4899" />
        <circle cx="104" cy="50" r="3.5" fill="#10B981" />

        {/* Folded-Rib Iconic Rickshaw Hood */}
        <path d="M62 42C62 14 88 4 118 8C134 10 142 22 140 42H62Z" fill="#EC4899" stroke="#09090B" strokeWidth="2.4" />
        <path d="M72 42C72 20 94 12 116 15C128 17 134 26 132 42" fill="#FACC15" stroke="#09090B" strokeWidth="1.8" />
        {/* Rib Lines + Lotus Art */}
        <path d="M88 14L84 42 M106 13L106 42 M122 18L124 42" stroke="#09090B" strokeWidth="1.4" strokeOpacity="0.6" />
        <circle cx="106" cy="28" r="7" fill="#22D3EE" stroke="#09090B" strokeWidth="1.6" />
        <circle cx="106" cy="28" r="3" fill="#EC4899" />

        {/* Spoked Rear Wheel */}
        <circle cx="108" cy="66" r="16" fill="none" stroke="#18181B" strokeWidth="3.8" />
        <circle cx="108" cy="66" r="13" fill="none" stroke="#FACC15" strokeWidth="1.3" strokeDasharray="3 4" />
        <circle cx="108" cy="66" r="3" fill="#EC4899" />

        {/* Floating Price Speech Bubble from Mama */}
        <g transform="translate(-14, -4)">
          <rect width="50" height="20" rx="6" fill="#FACC15" stroke="#09090B" strokeWidth="2" />
          <text x="25" y="14" textAnchor="middle" fontSize="11" fontWeight="900" fill="#09090B">৳১৫০!</text>
        </g>
      </g>
    </svg>
  );
}

function DhakaScamMiniArt() {
  return (
    <svg
      viewBox="0 0 480 150"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-28 sm:h-32 rounded-xl border-2 border-amber-400/90 shadow-[3px_3px_0px_#000] bg-[#120710] mb-2.5 block"
      fill="none"
    >
      <defs>
        <radialGradient id="scamGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#E11D48" stopOpacity="0.38" />
          <stop offset="60%" stopColor="#4C0519" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0.95" />
        </radialGradient>
      </defs>

      <rect width="480" height="150" fill="#0B060B" />
      <rect width="480" height="150" fill="url(#scamGlow)" />

      {/* Subtle Night Room Grid + Radar Warning Rings */}
      <circle cx="240" cy="75" r="120" stroke="#F43F5E" strokeOpacity="0.16" strokeWidth="2" strokeDasharray="10 8" />
      <circle cx="240" cy="75" r="82" stroke="#FACC15" strokeOpacity="0.22" strokeWidth="1.8" strokeDasharray="6 6" />

      {/* Left Desk Silhouette: Warm Tea Cup + Glowing DESCO Meter */}
      <g transform="translate(26, 30)">
        <rect width="88" height="34" rx="8" fill="#18181B" stroke="#22D3EE" strokeWidth="1.8" />
        <circle cx="14" cy="17" r="4" fill="#EF4444" />
        <text x="52" y="15" textAnchor="middle" fontSize="9" fontWeight="900" fill="#22D3EE">2AM DESCO</text>
        <text x="52" y="27" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FACC15">৳12 LEFT!</text>
      </g>
      <g transform="translate(36, 86) rotate(-5)">
        <rect width="84" height="32" rx="8" fill="#FACC15" stroke="#09090B" strokeWidth="2.2" />
        <text x="42" y="20" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#09090B">0% EMI?!</text>
      </g>

      {/* Center Detailed Angled Smartphone Showing Fake bKash SMS */}
      <g transform="translate(174, 10)">
        <rect x="4" y="4" width="132" height="130" rx="16" fill="#000" fillOpacity="0.6" />
        <rect width="132" height="130" rx="16" fill="#18181B" stroke="#E4E4E7" strokeWidth="2.5" />
        <rect x="8" y="8" width="116" height="114" rx="10" fill="#09090B" />
        {/* Status Bar + Fake Pink Header */}
        <rect x="8" y="8" width="116" height="24" rx="8" fill="#E11D48" />
        <text x="66" y="24" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FAFAFA">01798-441209</text>
        {/* Fake SMS Bubble */}
        <rect x="15" y="38" width="102" height="44" rx="7" fill="#18181B" stroke="#3F3F46" strokeWidth="1.2" />
        <text x="66" y="54" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FACC15">Cash-In ৳4,500</text>
        <text x="66" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#A1A1AA">Pls refund urgent!</text>
        {/* Danger Stamp */}
        <rect x="24" y="90" width="84" height="24" rx="6" fill="#F43F5E" />
        <text x="66" y="106" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FAFAFA">⚠ SCAM CALL</text>
      </g>

      {/* Right Floating Threat Chips */}
      <g transform="translate(342, 26) rotate(6)">
        <rect width="102" height="34" rx="8" fill="#10B981" stroke="#09090B" strokeWidth="2.2" />
        <text x="51" y="21" textAnchor="middle" fontSize="12" fontWeight="900" fill="#09090B">-৳4,500?</text>
      </g>
      <g transform="translate(348, 84) rotate(-6)">
        <rect width="96" height="32" rx="8" fill="#EC4899" stroke="#09090B" strokeWidth="2.2" />
        <text x="48" y="20" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FAFAFA">OTP: 4209</text>
      </g>
    </svg>
  );
}

function RickshawArtMiniBanner() {
  return (
    <svg
      viewBox="0 0 480 96"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-18 sm:h-20 rounded-xl border-2 border-pink-500 shadow-[3px_3px_0px_#000] bg-[#3B0726] block"
      fill="none"
    >
      <defs>
        <linearGradient id="rickBg" x1="0" y1="0" x2="480" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#701A75" />
          <stop offset="50%" stopColor="#4C0519" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="480" height="96" fill="url(#rickBg)" />
      {/* Sunburst Rays */}
      <polygon points="240,48 0,0 90,0" fill="#FACC15" fillOpacity="0.14" />
      <polygon points="240,48 180,0 300,0" fill="#22D3EE" fillOpacity="0.12" />
      <polygon points="240,48 390,0 480,0" fill="#FACC15" fillOpacity="0.14" />
      <polygon points="240,48 0,96 100,96" fill="#22D3EE" fillOpacity="0.12" />
      <polygon points="240,48 380,96 480,96" fill="#FACC15" fillOpacity="0.14" />

      {/* Ornate Rickshaw-Art Double Border & Corner Lotuses */}
      <rect x="7" y="7" width="466" height="82" rx="9" stroke="#FACC15" strokeWidth="2.5" />
      <rect x="13" y="13" width="454" height="70" rx="6" stroke="#22D3EE" strokeWidth="1.2" strokeDasharray="6 4" />
      {[
        [24, 24],
        [456, 24],
        [24, 72],
        [456, 72],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="8" fill="#EC4899" stroke="#09090B" strokeWidth="1.8" />
          <circle cx={cx} cy={cy} r="3.5" fill="#FACC15" />
        </g>
      ))}

      {/* Left: Steaming Glass Malai Cha */}
      <g transform="translate(64, 18)">
        <path d="M12 18H44L40 48H16L12 18Z" fill="#FEF3C7" stroke="#09090B" strokeWidth="2.2" />
        <path d="M14 26H42L39 46H17L14 26Z" fill="#D97706" />
        <rect x="14" y="23" width="28" height="5" rx="2" fill="#FFFBEB" />
        <path d="M22 14C20 9 25 7 23 3 M32 14C30 9 35 7 33 3" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
        <text x="28" y="61" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FACC15">MALAI CHA</text>
      </g>

      {/* Center: 5-Sec Arcade Medal */}
      <g transform="translate(200, 12)">
        <circle cx="40" cy="36" r="30" fill="#10B981" stroke="#09090B" strokeWidth="2.5" />
        <circle cx="40" cy="36" r="24" fill="#FACC15" stroke="#09090B" strokeWidth="2" />
        <text x="40" y="34" textAnchor="middle" fontSize="14" fontWeight="900" fill="#09090B">5 SEC</text>
        <text x="40" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#9F1239">ARCADE!</text>
      </g>

      {/* Right: Eid Train Ticket Stub */}
      <g transform="translate(338, 20)">
        <rect x="0" y="8" width="76" height="38" rx="6" fill="#22D3EE" stroke="#09090B" strokeWidth="2.2" />
        <line x1="0" y1="27" x2="76" y2="27" stroke="#09090B" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="38" y="22" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#09090B">EID TRAIN</text>
        <text x="38" y="40" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#09090B">SEAT A1 ✓</text>
        <text x="38" y="59" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FACC15">TICKET RUSH</text>
      </g>
    </svg>
  );
}

interface FlashState {
  id: number;
  delta: MeterDelta;
}

function clampMeters(m: Meters, d: MeterDelta): Meters {
  return {
    wallet: Math.max(0, m.wallet + (d.wallet ?? 0)),
    energy: Math.max(0, Math.min(100, m.energy + (d.energy ?? 0))),
    peace: Math.max(0, Math.min(100, m.peace + (d.peace ?? 0))),
    smarts: Math.max(0, Math.min(100, m.smarts + (d.smarts ?? 0))),
  };
}

function formatDelta(key: MeterKey, v: number, lang: Language): string {
  const sign = v > 0 ? "+" : "-";
  const abs = formatNum(Math.abs(v), lang);
  return key === "wallet" ? `${sign}৳${abs}` : `${sign}${abs}%`;
}

/* ------------------------------------------------------------------ */
/* Meter strip                                                          */
/* ------------------------------------------------------------------ */
function MeterStrip({
  meters,
  flash,
  lang,
  stagger,
}: {
  meters: Meters;
  flash: FlashState | null;
  lang: Language;
  stagger: boolean;
}) {
  const t = UI_STRINGS[lang];
  const items: {
    key: MeterKey;
    label: string;
    icon: React.ReactNode;
    value: string;
    pct: number;
    bar: string;
  }[] = [
    {
      key: "wallet",
      label: t.meters.wallet,
      icon: <Wallet className="h-3.5 w-3.5" />,
      value: `৳${formatNum(meters.wallet, lang)}`,
      pct: Math.min(100, meters.wallet / 120),
      bar: "bg-amber-400",
    },
    {
      key: "energy",
      label: t.meters.energy,
      icon: <Zap className="h-3.5 w-3.5" />,
      value: `${formatNum(meters.energy, lang)}%`,
      pct: meters.energy,
      bar: "bg-emerald-400",
    },
    {
      key: "peace",
      label: t.meters.peace,
      icon: <Brain className="h-3.5 w-3.5" />,
      value: `${formatNum(meters.peace, lang)}%`,
      pct: meters.peace,
      bar: "bg-sky-400",
    },
    {
      key: "smarts",
      label: t.meters.streetSmarts,
      icon: <Eye className="h-3.5 w-3.5" />,
      value: `${formatNum(meters.smarts, lang)}%`,
      pct: meters.smarts,
      bar: "bg-violet-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-1.5 w-full">
      {items.map((it, i) => {
        const fd = flash?.delta[it.key];
        return (
          <motion.div
            key={it.key}
            initial={stagger ? { opacity: 0, y: 14, scale: 0.85 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: stagger ? 0.35 + i * 0.58 : 0, duration: 0.35 }}
            className="relative rounded-lg bg-[#121215] border-2 border-zinc-700 px-2.5 py-1.5"
          >
            <AnimatePresence>
              {fd ? (
                <motion.span
                  key={`${flash?.id}-${it.key}`}
                  initial={{ opacity: 0, y: 6, scale: 0.8 }}
                  animate={{ opacity: 1, y: -14, scale: 1 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.4 }}
                  className={`pointer-events-none absolute -top-1 right-2 z-20 font-display text-xs font-extrabold px-1.5 py-0.5 rounded bg-[#09090B] border-2 border-zinc-800 shadow-[2px_2px_0px_#000] ${
                    fd > 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {formatDelta(it.key, fd, lang)}
                </motion.span>
              ) : null}
            </AnimatePresence>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="flex items-center gap-1 text-[11px] font-semibold text-zinc-400">
                {it.icon}
                {it.label}
              </span>
              <span className="font-display text-xs sm:text-sm font-extrabold text-zinc-50 tabular-nums">
                {it.value}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-sm bg-zinc-900 border border-zinc-800 overflow-hidden">
              <motion.div
                className={`h-full ${it.bar}`}
                initial={stagger ? { width: 0 } : false}
                animate={{ width: `${it.pct}%` }}
                transition={{
                  delay: stagger ? 0.55 + i * 0.58 : 0,
                  type: "spring",
                  stiffness: 180,
                  damping: 22,
                }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Swipe / tap choice card                                              */
/* ------------------------------------------------------------------ */
function IntroChoiceCard({
  card,
  lang,
  picked,
  timedOut,
  onChoose,
  onAdvance,
}: {
  card: IntroCard;
  lang: Language;
  picked: number | null;
  timedOut: boolean;
  onChoose: (idx: number) => void;
  onAdvance: () => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 160], [-5, 5]);
  const leftOpacity = useTransform(x, [-100, -24], [1, 0]);
  const rightOpacity = useTransform(x, [24, 100], [0, 1]);
  const t = UI_STRINGS[lang];

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (picked !== null) return;
    if (info.offset.x < -70) onChoose(0);
    else if (info.offset.x > 70) onChoose(1);
  };

  const result = picked !== null ? card.choices[picked] : null;
  const resultEntries = result
    ? (Object.entries(result.delta) as [MeterKey, number][]).filter(
        ([, v]) => v !== 0
      )
    : [];

  const chipLabel = (k: MeterKey, v: number): string => {
    const name =
      k === "wallet"
        ? ""
        : ` ${
            k === "smarts"
              ? t.meters.streetSmarts
              : k === "energy"
              ? t.meters.energy
              : t.meters.peace
          }`;
    return `${formatDelta(k, v, lang)}${name}`;
  };

  return (
    <motion.div
      style={{ x, rotate }}
      drag={picked === null ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.3}
      onDragEnd={handleDragEnd}
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => e.stopPropagation()}
      className={`relative w-full rounded-2xl bg-[#121215] p-4 ${
        card.danger ? "comic-panel-danger" : "comic-panel"
      }`}
    >
      {picked === null && (
        <>
          <motion.div
            style={{ opacity: leftOpacity }}
            className="pointer-events-none absolute top-2 left-2 z-20 max-w-[70%] px-2 py-0.5 rounded-lg bg-amber-400 text-zinc-950 border-2 border-zinc-950 font-display text-[10px] font-black truncate"
          >
            ← {card.choices[0].label[lang]}
          </motion.div>
          <motion.div
            style={{ opacity: rightOpacity }}
            className="pointer-events-none absolute top-2 right-2 z-20 max-w-[70%] px-2 py-0.5 rounded-lg bg-emerald-400 text-zinc-950 border-2 border-zinc-950 font-display text-[10px] font-black truncate"
          >
            {card.choices[1].label[lang]} →
          </motion.div>
        </>
      )}

      <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b-2 border-zinc-800">
        <span
          className={`px-2 py-0.5 rounded border-2 border-zinc-950 font-display text-[10px] font-black uppercase tracking-wider ${
            card.danger
              ? "bg-amber-400 text-zinc-950 animate-pulse"
              : "bg-zinc-100 text-zinc-950"
          }`}
        >
          {card.danger ? "⚠ " : ""}
          {card.tag[lang]}
        </span>
        <span className="text-[11px] font-semibold text-zinc-400">
          📍 {card.place[lang]}
        </span>
      </div>

      {/* Custom Dhaka Vector Artwork right inside the interactive card! */}
      {card.danger ? <DhakaScamMiniArt /> : <DhakaTrafficMiniArt />}

      <p
        className={`font-display text-sm sm:text-base font-extrabold leading-snug mb-2.5 ${
          card.danger ? "text-amber-200" : "text-zinc-50"
        }`}
      >
        {card.text[lang]}
      </p>

      {picked === null ? (
        <>
          <div className="mb-2.5 h-1.5 w-full rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden">
            <motion.div
              className={`h-full ${card.danger ? "bg-rose-500" : "bg-amber-400"}`}
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: FUSE_MS / 1000, ease: "linear" }}
            />
          </div>
          <div className="relative flex flex-col gap-1.5">
            {card.choices.map((c, i) => {
              const isProper = i === card.properIdx;
              return (
                <motion.button
                  key={i}
                  type="button"
                  onClick={() => onChoose(i)}
                  animate={
                    isProper
                      ? {
                          borderColor: ["#3f3f46", "#3f3f46", "#facc15", "#facc15"],
                          scale: [1, 1, 1.02, 0.98],
                        }
                      : undefined
                  }
                  transition={
                    isProper
                      ? {
                          duration: FUSE_MS / 1000,
                          times: [0, 0.62, 0.78, 0.96],
                          ease: "easeInOut",
                        }
                      : undefined
                  }
                  className="w-full text-left rounded-xl bg-[#09090B] comic-btn hover:border-amber-400 px-3 py-2.5 flex items-center gap-2.5 text-sm font-bold text-zinc-100"
                >
                  <span className="h-5 w-5 shrink-0 rounded bg-amber-400 text-zinc-950 border border-zinc-950 font-display text-[11px] font-black flex items-center justify-center">
                    {formatNum(i + 1, lang)}
                  </span>
                  <span className="leading-snug">{c.label[lang]}</span>
                </motion.button>
              );
            })}

            {/* BIG ASS DEMO CURSOR gliding onto the proper choice & clicking it! */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-30"
              initial={{
                left: "78%",
                top: card.properIdx === 0 ? "82%" : "-8%",
                opacity: 0,
                scale: 1.25,
              }}
              animate={{
                left: ["78%", "56%", "46%", "46%"],
                top:
                  card.properIdx === 0
                    ? ["82%", "48%", "18%", "18%"]
                    : ["-8%", "30%", "66%", "66%"],
                opacity: [0, 1, 1, 1],
                scale: [1.25, 1.15, 1.15, 0.88],
              }}
              transition={{
                duration: FUSE_MS / 1000,
                times: [0, 0.45, 0.78, 0.97],
                ease: "easeInOut",
              }}
            >
              {/* Click Shockwave Ripple */}
              <motion.span
                className="absolute -left-3 -top-3 h-10 w-10 rounded-full border-[3px] border-amber-400 bg-amber-400/25"
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: [0.2, 0.2, 1.7], opacity: [0, 0, 0.9, 0] }}
                transition={{
                  duration: FUSE_MS / 1000,
                  times: [0, 0.85, 0.94, 1],
                }}
              />
              {/* Giant Crisp Cartoon Arrow Cursor SVG (54px!) */}
              <svg
                width="54"
                height="54"
                viewBox="0 0 48 48"
                className="drop-shadow-[4px_6px_0px_rgba(0,0,0,0.85)]"
                fill="none"
              >
                <path
                  d="M9 5L39 22L25 26L31 39L24 42L18 29L10 36V5Z"
                  fill="#FAFAFA"
                  stroke="#09090B"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 10L33 21.5L22.5 24.5L12 31.5V10Z"
                  fill="#FACC15"
                  fillOpacity="0.22"
                />
              </svg>
            </motion.div>
          </div>
          <div className="mt-2 text-center text-[10px] font-display font-bold text-zinc-500">
            {lang === "bn"
              ? "← সোয়াইপ বা ট্যাপ →  ·  কী: ১ / ২"
              : "← SWIPE OR TAP →  ·  KEYS: 1 / 2"}
          </div>
        </>
      ) : (
        result && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
            onClick={onAdvance}
            className={`relative w-full text-left rounded-xl p-3.5 overflow-visible border-2 ${
              result.good
                ? "bg-gradient-to-br from-[#2B1F04] via-[#171206] to-[#0A1F14] border-amber-400 shadow-[0_0_28px_rgba(250,204,21,0.35),4px_4px_0px_#000]"
                : "bg-[#09090B] comic-panel-subtle"
            }`}
          >
            {/* CASINO / ARCADE GOLDEN ৳ COIN SHOWER ON WIN! */}
            {result.good && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-visible z-30"
              >
                {Array.from({ length: 14 }).map((_, ci) => {
                  const spreadX = (ci - 6.5) * 26;
                  const peakY = -48 - (ci % 4) * 24;
                  return (
                    <motion.div
                      key={ci}
                      initial={{ x: 0, y: 8, opacity: 1, scale: 0.4, rotate: 0 }}
                      animate={{
                        x: spreadX,
                        y: [8, peakY, 45],
                        opacity: [1, 1, 0],
                        scale: [0.5, 1.15, 0.85],
                        rotate: ci % 2 === 0 ? 540 : -540,
                      }}
                      transition={{
                        duration: 1.45 + (ci % 3) * 0.2,
                        delay: ci * 0.045,
                        ease: "easeOut",
                      }}
                      style={{ left: "50%", top: "24%" }}
                      className="absolute h-7 w-7 -ml-3.5 rounded-full bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-600 border-2 border-zinc-950 shadow-[0_2px_6px_rgba(0,0,0,0.6)] flex items-center justify-center font-display text-xs font-black text-zinc-950"
                    >
                      ৳
                    </motion.div>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 mb-2">
              <motion.span
                initial={{ scale: 0.6, rotate: -6 }}
                animate={{ scale: [0.6, 1.18, 1], rotate: [-6, 3, -1] }}
                transition={{ duration: 0.45 }}
                className={`inline-block px-2.5 py-0.5 rounded border-2 border-zinc-950 font-display text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#000] ${
                  result.good
                    ? "bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400 text-zinc-950"
                    : "bg-rose-500 text-zinc-50"
                }`}
              >
                {result.good
                  ? lang === "bn"
                    ? "🪙 জ্যাকপট উইন! ★"
                    : "🪙 BIG WIN! ★"
                  : timedOut
                  ? lang === "bn"
                    ? "সময় শেষ!"
                    : "TIME'S UP!"
                  : lang === "bn"
                  ? "ধরা খাইছে ✗"
                  : "BUSTED ✗"}
              </motion.span>
            </div>

            <p className="font-display text-sm sm:text-base font-extrabold text-amber-100 leading-snug mb-2.5">
              {result.punch[lang]}
            </p>

            {/* Big Glowing Casino-Style Reward Chips */}
            <div className="flex flex-wrap gap-2">
              {resultEntries.map(([k, v], ri) => (
                <motion.span
                  key={k}
                  initial={{ scale: 0.4, y: 12, opacity: 0 }}
                  animate={{ scale: [0.4, 1.2, 1], y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + ri * 0.12, duration: 0.35 }}
                  className={`font-display text-xs sm:text-sm font-black px-2.5 py-1 rounded-lg border-2 tabular-nums shadow-[2px_2px_0px_#000] ${
                    v > 0
                      ? k === "wallet"
                        ? "bg-amber-400 border-zinc-950 text-zinc-950"
                        : "bg-emerald-400 border-zinc-950 text-zinc-950"
                      : "bg-rose-500/20 border-rose-500 text-rose-300"
                  }`}
                >
                  {v > 0 && k === "wallet" ? "🪙 " : v > 0 ? "✨ " : ""}
                  {chipLabel(k, v)}
                </motion.span>
              ))}
            </div>
          </motion.button>
        )
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                       */
/* ------------------------------------------------------------------ */
export function IntroV2Modal({ onFinish }: IntroV2ModalProps) {
  const [l, setL] = useState<Language>("bn");
  const [scene, setScene] = useState(0);
  const [meters, setMeters] = useState<Meters>(START_METERS);
  const [flash, setFlash] = useState<FlashState | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [tiles, setTiles] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPinned, setHeroPinned] = useState(false);

  const sceneRef = useRef(0);
  const pickedRef = useRef<number | null>(null);
  const pinnedRef = useRef(false);
  const flashIdRef = useRef(0);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  sceneRef.current = scene;
  pickedRef.current = picked;
  pinnedRef.current = heroPinned;

  const t = UI_STRINGS[l];

  const clearResultTimer = useCallback(() => {
    if (resultTimerRef.current) {
      clearTimeout(resultTimerRef.current);
      resultTimerRef.current = null;
    }
  }, []);

  const next = useCallback(() => {
    clearResultTimer();
    setScene((s) => Math.min(TOTAL_SCENES - 1, s + 1));
  }, [clearResultTimer]);

  const choose = useCallback(
    (idx: number, byTimeout = false) => {
      const s = sceneRef.current;
      if ((s !== 2 && s !== 3) || pickedRef.current !== null) return;
      const card = s === 2 ? CARD_RICKSHAW : CARD_SCAM;
      const c = card.choices[idx];
      pickedRef.current = idx;
      setPicked(idx);
      setTimedOut(byTimeout);
      setMeters((m) => clampMeters(m, c.delta));
      flashIdRef.current += 1;
      setFlash({ id: flashIdRef.current, delta: c.delta });
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      flashTimerRef.current = setTimeout(() => setFlash(null), FLASH_CLEAR_MS);
      if (c.good) soundEngine.playJackpotWin();
      else soundEngine.playCashLoss();
      clearResultTimer();
      resultTimerRef.current = setTimeout(() => {
        setScene((cur) => Math.min(TOTAL_SCENES - 1, cur + 1));
      }, RESULT_HOLD_MS);
    },
    [clearResultTimer]
  );

  const chooseRef = useRef(choose);
  chooseRef.current = choose;

  // Per-scene timers and entry sounds (slowed down on meters & choices for crystal clarity!)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (scene === 0) {
      soundEngine.playCardDeal();
      timer = setTimeout(next, 3500);
    } else if (scene === 1) {
      soundEngine.playClick();
      timer = setTimeout(next, 5600);
    } else if (scene === 2 || scene === 3) {
      setPicked(null);
      pickedRef.current = null;
      setTimedOut(false);
      if (scene === 3) soundEngine.playDangerAlert();
      else soundEngine.playCardDeal();
      const card = scene === 2 ? CARD_RICKSHAW : CARD_SCAM;
      timer = setTimeout(
        () => chooseRef.current(card.properIdx, false),
        FUSE_MS
      );
    } else if (scene === 4) {
      setTiles(0);
      timer = setTimeout(next, 3800);
    } else if (scene === 5) {
      setHeroPinned(false);
      pinnedRef.current = false;
      timer = setTimeout(() => {
        if (!pinnedRef.current) next();
      }, 4200);
    } else if (scene === 6) {
      soundEngine.playVictory();
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [scene, next]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, []);

  // 30-day tile fill
  useEffect(() => {
    if (scene !== 4) return;
    const id = setInterval(() => {
      setTiles((n) => Math.min(30, n + 1));
    }, 62);
    return () => clearInterval(id);
  }, [scene]);

  // Hero spotlight cycle
  useEffect(() => {
    if (scene !== 5) return;
    setHeroIdx(0);
    const id = setInterval(() => {
      if (pinnedRef.current) return;
      setHeroIdx((i) => (i + 1) % ARCHETYPES.length);
    }, 280);
    return () => clearInterval(id);
  }, [scene]);

  const handleRootClick = useCallback(() => {
    const s = sceneRef.current;
    if (s === 6) return;
    if (s === 2 || s === 3) {
      if (pickedRef.current !== null) next();
      return;
    }
    if (s === 5 && pinnedRef.current) return;
    next();
  }, [next]);

  const rootClickRef = useRef(handleRootClick);
  rootClickRef.current = handleRootClick;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = sceneRef.current;
      if (e.key === "Escape") {
        onFinish();
        return;
      }
      if ((s === 2 || s === 3) && pickedRef.current === null) {
        if (e.key === "1" || e.key === "ArrowLeft") {
          e.preventDefault();
          chooseRef.current(0);
          return;
        }
        if (e.key === "2" || e.key === "ArrowRight") {
          e.preventDefault();
          chooseRef.current(1);
          return;
        }
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (s === 6) onFinish();
        else rootClickRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onFinish]);

  const spotArch = ARCHETYPES[heroIdx] ?? ARCHETYPES[0];
  const spotLoc = t.archetypes[spotArch.id];

  const choiceCard = scene === 2 ? CARD_RICKSHAW : scene === 3 ? CARD_SCAM : null;

  let subtitle = SUBS[scene][l];
  if (choiceCard && picked !== null) {
    subtitle = choiceCard.choices[picked].punch[l];
  } else if (scene === 5) {
    subtitle = `“${HERO_LINES[spotArch.id][l]}” — ${spotLoc.characterName}`;
  }

  const lastSpecial = [...SPECIALS].reverse().find((s) => s.day <= tiles);

  const curtainBase: React.CSSProperties = {
    background:
      "repeating-linear-gradient(90deg,#7F1D1D 0px,#9F1818 14px,#5F1212 30px)",
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#09090B] flex flex-col overflow-hidden select-none"
      onClick={() => rootClickRef.current()}
    >
      {/* Hybrid Dhaka Night Skyline Backdrop from v1 */}
      <CityNightBackdrop />
      {/* Rotating rickshaw-art sunburst backdrop */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-[60%] opacity-[0.08]"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, #FACC15 0deg 8deg, transparent 8deg 22deg)",
        }}
      />
      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      {/* Film grain flicker */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.05, 0.1, 0.06, 0.09] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="pointer-events-none absolute inset-0 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Top letterbox: progress, language, skip */}
      <div className="relative z-20 w-full bg-black px-3 sm:px-5 pt-3 pb-2">
        <div className="max-w-lg mx-auto flex items-center gap-2">
          <span className="shrink-0 px-1.5 py-0.5 rounded bg-gradient-to-r from-pink-500 to-amber-400 text-zinc-950 font-display text-[9px] font-black tracking-widest">
            {l === "bn" ? "ঢাকা ৩০" : "DHAKA 30"}
          </span>
          <div className="flex-1 flex items-center gap-1">
            {Array.from({ length: TOTAL_SCENES }).map((_, i) => (
              <div
                key={i}
                className="flex-1 h-1 rounded-full bg-zinc-900 overflow-hidden"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 to-pink-500"
                  initial={false}
                  animate={{ width: i < scene ? "100%" : i === scene ? "55%" : "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playClick();
              setL((v) => (v === "bn" ? "en" : "bn"));
            }}
            className="h-7 px-2 rounded-md bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-[11px] font-display font-extrabold text-zinc-300 shrink-0"
          >
            {l === "bn" ? "EN" : "বাং"}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playClick();
              onFinish();
            }}
            className="h-7 px-2 rounded-md bg-zinc-900 border border-zinc-700 hover:border-amber-400 text-[11px] font-display font-extrabold text-zinc-300 hover:text-amber-300 flex items-center gap-1 shrink-0"
          >
            <span>{l === "bn" ? "স্কিপ" : "SKIP"}</span>
            <SkipForward className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="relative z-10 flex-1 min-h-0">
        <AnimatePresence mode="wait">
          {/* SCENE 0: Dhallywood curtain-open title */}
          {scene === 0 && (
            <motion.div
              key="s0"
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.9 }}
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 40%, rgba(250,204,21,0.3), transparent 62%)",
                }}
              />
              <div className="relative text-center px-4 space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.3 }}
                  className="inline-block px-3 py-1 rounded-full bg-cyan-400 text-zinc-950 border-2 border-zinc-950 font-display text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_#000]"
                >
                  ★ {l === "bn" ? "ঢাকা-৩০ ফিল্মস নিবেদিত" : "DHAKA-30 FILMS PRESENTS"} ★
                </motion.div>
                <motion.h1
                  initial={{ scale: 0.3, opacity: 0, rotate: -8 }}
                  animate={{ scale: 1, opacity: 1, rotate: -2 }}
                  transition={{
                    delay: 1.2,
                    type: "spring",
                    stiffness: 220,
                    damping: 13,
                  }}
                  className="font-display text-6xl sm:text-8xl font-black text-amber-300 drop-shadow-[4px_4px_0px_#EC4899] leading-none"
                >
                  {l === "bn" ? "ঢাকা ৩০" : "DHAKA 30"}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8, duration: 0.4 }}
                  className="font-display text-xs sm:text-sm font-extrabold tracking-[0.25em] text-zinc-200"
                >
                  {l === "bn" ? "সারভাইভাল সিমুলেটর" : "SURVIVAL SIMULATOR"}
                </motion.p>
              </div>
              {/* Curtains */}
              <motion.div
                aria-hidden="true"
                initial={{ x: 0 }}
                animate={{ x: "-100%" }}
                transition={{ delay: 0.5, duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-y-0 left-0 w-1/2 z-10"
                style={{
                  ...curtainBase,
                  boxShadow: "inset -22px 0 34px rgba(0,0,0,0.6)",
                  borderRight: "5px solid #FACC15",
                }}
              />
              <motion.div
                aria-hidden="true"
                initial={{ x: 0 }}
                animate={{ x: "100%" }}
                transition={{ delay: 0.5, duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-y-0 right-0 w-1/2 z-10"
                style={{
                  ...curtainBase,
                  boxShadow: "inset 22px 0 34px rgba(0,0,0,0.6)",
                  borderLeft: "5px solid #FACC15",
                }}
              />
            </motion.div>
          )}

          {/* SCENE 1: The 4 meters */}
          {scene === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
            >
              <div className="w-full max-w-md space-y-3">
                <div className="text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-zinc-950 border-2 border-zinc-950 font-display text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_#000]">
                    {l === "bn" ? "সকাল ৬টা · মাসের ১ তারিখ" : "6:00 AM · DAY 1 OF 30"}
                  </span>
                </div>
                <MeterStrip meters={meters} flash={null} lang={l} stagger />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.9, type: "spring", stiffness: 240, damping: 16 }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-rose-500/15 border-2 border-rose-500 px-3 py-2 font-display text-sm sm:text-base font-black text-rose-300"
                >
                  <Skull className="h-4 w-4 shrink-0" />
                  <span>
                    {l === "bn"
                      ? "যেকোনো একটা ০ হলেই গেম ওভার!"
                      : "ANY METER AT ZERO = GAME OVER!"}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SCENES 2 & 3: Interactive choice cards */}
          {choiceCard && (
            <motion.div
              key={`s${scene}`}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
            >
              <div className="w-full max-w-md space-y-3 my-auto">
                <MeterStrip meters={meters} flash={flash} lang={l} stagger={false} />
                <IntroChoiceCard
                  card={choiceCard}
                  lang={l}
                  picked={picked}
                  timedOut={timedOut}
                  onChoose={(i) => choose(i)}
                  onAdvance={next}
                />
              </div>
            </motion.div>
          )}

          {/* SCENE 4: 30-day montage */}
          {scene === 4 && (
            <motion.div
              key="s4"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
            >
              <div className="w-full max-w-md rounded-2xl bg-[#121215] comic-panel p-4 text-center space-y-2.5">
                <RickshawArtMiniBanner />
                <div className="font-display text-3xl sm:text-4xl font-black text-zinc-50 tabular-nums leading-none">
                  {l === "bn" ? "দিন" : "DAY"} {formatNum(Math.max(1, tiles), l)}
                  <span className="text-zinc-600"> / {formatNum(30, l)}</span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 30 }).map((_, i) => {
                    const day = i + 1;
                    const filled = day <= tiles;
                    const cls = !filled
                      ? "bg-zinc-900 border-zinc-800"
                      : BOSS_DAYS.has(day)
                      ? "bg-amber-400 border-zinc-950"
                      : HIT_DAYS.has(day)
                      ? "bg-rose-500 border-zinc-950"
                      : DODGE_DAYS.has(day)
                      ? "bg-yellow-300 border-zinc-950"
                      : "bg-emerald-500 border-zinc-950";
                    return (
                      <motion.div
                        key={day}
                        animate={filled ? { scale: [0.6, 1.15, 1] } : { scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className={`aspect-square rounded border-2 flex items-center justify-center text-[9px] font-black text-zinc-950 ${cls}`}
                      >
                        {filled && BOSS_DAYS.has(day) ? "⚡" : ""}
                      </motion.div>
                    );
                  })}
                </div>
                <div className="h-9 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {lastSpecial && (
                      <motion.span
                        key={lastSpecial.day}
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className={`px-3 py-1.5 rounded-lg border-2 border-zinc-950 shadow-[2px_2px_0px_#000] font-display text-xs sm:text-sm font-black ${lastSpecial.tone}`}
                      >
                        {lastSpecial.text[l]}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 5: 11 heroes parade */}
          {scene === 5 && (
            <motion.div
              key="s5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
            >
              <div className="w-full max-w-md rounded-2xl bg-[#121215] comic-panel p-4 space-y-3">
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#09090B] border-2 border-amber-400">
                  <motion.div
                    key={spotArch.id}
                    initial={{ scale: 0.7, rotate: -6, opacity: 0.4 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 16 }}
                    className="relative shrink-0 rounded-xl overflow-hidden border-2 border-amber-300"
                  >
                    <PlayerPortrait
                      archetypeId={spotArch.id}
                      mood="hyped"
                      className="w-16 h-16 sm:w-20 sm:h-20"
                    />
                    {spotArch.isSecret && (
                      <span className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full bg-zinc-950 border border-amber-400 flex items-center justify-center">
                        <Lock className="h-2.5 w-2.5 text-amber-400" />
                      </span>
                    )}
                  </motion.div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-lg sm:text-xl font-black text-amber-300 leading-tight truncate">
                      {spotLoc.characterName}
                    </div>
                    <div className="text-xs font-bold text-zinc-300 truncate">
                      {spotLoc.name}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5 truncate">
                      {spotArch.isSecret
                        ? l === "bn"
                          ? "🔒 খেললে আনলক হবে"
                          : "🔒 Play to unlock"
                        : spotLoc.perkTitle}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-1.5">
                  {ARCHETYPES.map((arch, i) => {
                    const isSpot = i === heroIdx;
                    return (
                      <button
                        key={arch.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          pinnedRef.current = true;
                          setHeroPinned(true);
                          setHeroIdx(i);
                        }}
                        className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                          isSpot
                            ? "border-amber-400 scale-110 z-10 shadow-[2px_2px_0px_#000]"
                            : "border-zinc-700 opacity-80"
                        }`}
                      >
                        <PlayerPortrait
                          archetypeId={arch.id}
                          mood={isSpot ? "hyped" : "normal"}
                          className="w-full aspect-square"
                        />
                        {arch.isSecret && (
                          <span className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-zinc-950/90 border border-amber-400 flex items-center justify-center">
                            <Lock className="h-2 w-2 text-amber-400" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="font-display text-sm font-black text-zinc-50 leading-tight">
                    {l === "bn" ? "১১ জন হিরো · ২০৮+ গল্প" : "11 HEROES · 208+ STORIES"}
                  </div>
                  {heroPinned && (
                    <button
                      type="button"
                      onClick={next}
                      className="h-8 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display text-xs font-black border-2 border-zinc-950 shadow-[2px_2px_0px_#000] shrink-0"
                    >
                      {l === "bn" ? "পরের দৃশ্য →" : "NEXT →"}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 6: Title slam + CTA */}
          {scene === 6 && (
            <motion.div
              key="s6"
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
            >
              <div className="relative w-full max-w-md rounded-2xl bg-gradient-to-b from-[#7F1D1D] via-[#4C0519] to-[#18051C] border-[3px] border-pink-500 shadow-[6px_6px_0px_#000,0_0_0_3px_#FACC15_inset] p-6 text-center space-y-3.5 overflow-hidden">
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute -inset-24 opacity-15"
                  style={{
                    background:
                      "repeating-conic-gradient(from 0deg, #FACC15 0deg 15deg, transparent 15deg 30deg)",
                  }}
                />
                {["🛺", "☕", "📱", "🚌"].map((e, i) => (
                  <motion.span
                    key={e}
                    aria-hidden="true"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
                    className="absolute text-xl"
                    style={{
                      top: i < 2 ? "10px" : undefined,
                      bottom: i >= 2 ? "10px" : undefined,
                      left: i % 2 === 0 ? "12px" : undefined,
                      right: i % 2 === 1 ? "12px" : undefined,
                    }}
                  >
                    {e}
                  </motion.span>
                ))}
                <div className="relative z-10 space-y-3.5">
                  <div className="inline-block px-3 py-0.5 rounded-full bg-cyan-400 text-zinc-950 border border-zinc-950 font-display text-[10px] font-black uppercase tracking-widest">
                    ★ {l === "bn" ? "এখন সব হলে" : "NOW SHOWING"} ★
                  </div>
                  <h1 className="font-display text-5xl sm:text-6xl font-black text-amber-300 drop-shadow-[3px_3px_0px_#EC4899] leading-none">
                    {l === "bn" ? "ঢাকা ৩০" : "DHAKA 30"}
                  </h1>
                  <p className="font-display text-sm sm:text-base font-extrabold text-zinc-100">
                    {l === "bn"
                      ? "তুমি কি ঢাকায় ৩০ দিন টিকে থাকতে পারবে?"
                      : "Can you survive 30 days in Dhaka?"}
                  </p>
                  <div className="pt-1 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onFinish();
                      }}
                      className="w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-base tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-y-[2px]"
                    >
                      <Play className="h-4 w-4 fill-zinc-950" />
                      <span>{l === "bn" ? "খেলা শুরু করুন!" : "PLAY NOW!"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        clearResultTimer();
                        setMeters(START_METERS);
                        setFlash(null);
                        setScene(0);
                      }}
                      className="w-full h-9 rounded-xl bg-black/45 hover:bg-black/65 border border-pink-400/50 text-pink-200 font-display text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{l === "bn" ? "আবার দেখুন" : "Replay Intro"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom letterbox: Dhallywood-style subtitle */}
      <div className="relative z-20 w-full bg-black px-4 pt-2 pb-3">
        <div className="max-w-lg mx-auto text-center min-h-[3.75rem] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${scene}-${picked}-${scene === 5 ? heroIdx : 0}-${l}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="font-display text-sm sm:text-lg font-extrabold leading-snug text-amber-300"
              style={{
                textShadow: "2px 2px 0 #000, 0 0 14px rgba(250,204,21,0.35)",
              }}
            >
              {subtitle}
            </motion.p>
          </AnimatePresence>
          <div className="mt-1 text-[10px] font-display text-zinc-600">
            {scene === 6
              ? "DHAKA 30 · SURVIVAL SIMULATOR"
              : l === "bn"
              ? "পরের দৃশ্যে যেতে ট্যাপ করুন · SPACE"
              : "Tap anywhere or press SPACE to continue"}
          </div>
        </div>
      </div>
    </div>
  );
}
