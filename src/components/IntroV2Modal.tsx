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
const FUSE_MS = 4500;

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
  timeoutIdx: number;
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
  timeoutIdx: 1,
  choices: [
    {
      label: { bn: "দরদাম করে ৫০-এ নামান", en: "Haggle it down to ৳50" },
      delta: { wallet: -50, smarts: 8 },
      punch: {
        bn: "ঢাকাইয়া দরদামে জিতে গেলেন!",
        en: "Dhaka-style haggling. Victory!",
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
  timeoutIdx: 0,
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
      delta: { smarts: 10, peace: 4 },
      punch: {
        bn: "স্ক্যামার ফোন কেটে দিল—বেঁচে গেলেন!",
        en: "The scammer hung up. You're safe!",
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

const FLASH_CLEAR_MS = 1500;
const RESULT_HOLD_MS = 2300;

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
            transition={{ delay: stagger ? 0.25 + i * 0.42 : 0, duration: 0.25 }}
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
                  delay: stagger ? 0.4 + i * 0.42 : 0,
                  type: "spring",
                  stiffness: 200,
                  damping: 24,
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

      <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b-2 border-zinc-800">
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

      <p
        className={`font-display text-base sm:text-lg font-extrabold leading-snug mb-3 ${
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
          <div className="flex flex-col gap-1.5">
            {card.choices.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onChoose(i)}
                className="w-full text-left rounded-xl bg-[#09090B] comic-btn hover:border-amber-400 px-3 py-2.5 flex items-center gap-2.5 text-sm font-bold text-zinc-100"
              >
                <span className="h-5 w-5 shrink-0 rounded bg-amber-400 text-zinc-950 border border-zinc-950 font-display text-[11px] font-black flex items-center justify-center">
                  {formatNum(i + 1, lang)}
                </span>
                <span className="leading-snug">{c.label[lang]}</span>
              </button>
            ))}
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onAdvance}
            className="w-full text-left rounded-xl bg-[#09090B] comic-panel-subtle p-3"
          >
            <span
              className={`inline-block px-2 py-0.5 rounded border-2 border-zinc-950 font-display text-[11px] font-black uppercase mb-1.5 ${
                timedOut
                  ? "bg-rose-500 text-zinc-50"
                  : result.good
                  ? "bg-emerald-400 text-zinc-950"
                  : "bg-rose-500 text-zinc-50"
              }`}
            >
              {timedOut
                ? lang === "bn"
                  ? "সময় শেষ!"
                  : "TIME'S UP!"
                : result.good
                ? lang === "bn"
                  ? "জোস! ✓"
                  : "NICE! ✓"
                : lang === "bn"
                ? "ধরা খাইছে ✗"
                : "BUSTED ✗"}
            </span>
            <p className="text-sm font-semibold text-zinc-100 leading-snug mb-2">
              {result.punch[lang]}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {resultEntries.map(([k, v]) => (
                <span
                  key={k}
                  className={`font-display text-[11px] font-bold px-2 py-0.5 rounded border tabular-nums ${
                    v > 0
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                      : "bg-rose-500/15 border-rose-500/40 text-rose-400"
                  }`}
                >
                  {chipLabel(k, v)}
                </span>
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
      if (c.good && !byTimeout) soundEngine.playCashGain();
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

  // Per-scene timers and entry sounds
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (scene === 0) {
      soundEngine.playCardDeal();
      timer = setTimeout(next, 3400);
    } else if (scene === 1) {
      soundEngine.playClick();
      timer = setTimeout(next, 3300);
    } else if (scene === 2 || scene === 3) {
      setPicked(null);
      pickedRef.current = null;
      setTimedOut(false);
      if (scene === 3) soundEngine.playDangerAlert();
      else soundEngine.playCardDeal();
      const card = scene === 2 ? CARD_RICKSHAW : CARD_SCAM;
      timer = setTimeout(
        () => chooseRef.current(card.timeoutIdx, true),
        FUSE_MS
      );
    } else if (scene === 4) {
      setTiles(0);
      timer = setTimeout(next, 3300);
    } else if (scene === 5) {
      setHeroPinned(false);
      pinnedRef.current = false;
      timer = setTimeout(() => {
        if (!pinnedRef.current) next();
      }, 3800);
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
      className="fixed inset-0 z-50 bg-black flex flex-col overflow-hidden select-none"
      onClick={() => rootClickRef.current()}
    >
      {/* Rotating rickshaw-art sunburst backdrop */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-[60%] opacity-[0.09]"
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
          <span className="shrink-0 px-1.5 py-0.5 rounded bg-pink-500 text-zinc-50 font-display text-[9px] font-black tracking-widest">
            INTRO v2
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
                  transition={{ delay: 2.1, type: "spring", stiffness: 260, damping: 16 }}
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
              <div className="w-full max-w-md rounded-2xl bg-[#121215] comic-panel p-4 text-center space-y-3">
                <div className="font-display text-4xl sm:text-5xl font-black text-zinc-50 tabular-nums leading-none">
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
