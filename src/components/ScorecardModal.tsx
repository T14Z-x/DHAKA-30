"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Check,
  CreditCard,
  Download,
  Film,
  Flame,
  Infinity as InfinityIcon,
  Newspaper,
  PlusCircle,
  Receipt,
  RotateCcw,
  Share2,
  Skull,
  Sparkles,
  Swords,
} from "lucide-react";
import { CustomAvatarPortrait, PlayerPortrait } from "@/components/ComicPortraits";
import { DHAKA_AREA_MAP } from "@/data/dhakaAreas";
import { formatNum, UI_STRINGS } from "@/data/i18n";
import {
  buildSalaryAutopsyRoast,
  SECRET_ENDING_MAP,
} from "@/data/secretEndings";
import { STICKER_MAP } from "@/data/stickers";
import {
  buildMoviePosterCopy,
  buildNewsHeadline,
  computeSurvivalGrade,
  downloadScorecardPng,
} from "@/lib/scorecardCanvas";
import {
  Language,
  RunSummary,
  ShareCardFormat,
  ShareCardStyle,
} from "@/types/game";

interface ScorecardModalProps {
  summary: RunSummary;
  lang: Language;
  bestEndlessDay?: number;
  onToggleLang: () => void;
  onContinueEndless?: () => void;
  onOpenSubmitCard?: () => void;
  onPlayAgain: () => void;
}

export function ScorecardModal({
  summary,
  lang,
  bestEndlessDay = 0,
  onToggleLang,
  onContinueEndless,
  onOpenSubmitCard,
  onPlayAgain,
}: ScorecardModalProps) {
  const [cardStyle, setCardStyle] = useState<ShareCardStyle>("poster");
  const [cardFormat, setCardFormat] = useState<ShareCardFormat>("story");
  const [copied, setCopied] = useState(false);
  const portraitContainerRef = useRef<HTMLDivElement | null>(null);

  const handleDownloadPng = () => {
    const svgEl = portraitContainerRef.current?.querySelector("svg") ?? null;
    void downloadScorecardPng(summary, lang, cardStyle, cardFormat, svgEl);
  };

  const t = UI_STRINGS[lang];
  const charLoc = t.archetypes[summary.archetype.id];
  const { grade, color: gradeColor } = computeSurvivalGrade(summary);
  const headline = buildNewsHeadline(summary, lang);
  const posterCopy = buildMoviePosterCopy(summary, lang);

  const heroShortName = summary.customHero
    ? summary.customHero.name.trim() || "Hero"
    : charLoc.characterName;
  const areaObj = DHAKA_AREA_MAP[summary.dhakaArea ?? "mirpur"];

  const beatRival =
    summary.beatChallenger &&
    (summary.daysSurvived > summary.beatChallenger.targetDay ||
      (summary.daysSurvived === summary.beatChallenger.targetDay &&
        summary.finalResources.wallet > summary.beatChallenger.targetWallet));

  const handleCopyChallenge = async () => {
    const safeName = encodeURIComponent(heroShortName.slice(0, 14));
    const origin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const beatUrl = `${origin}/?beat=${safeName}-${summary.daysSurvived}-${summary.finalResources.wallet}-${grade}`;

    const topMoment = summary.highlights[0]
      ? `📌 ${t.dayLabel} ${formatNum(summary.highlights[0].day, lang)}: ${summary.highlights[0].text}`
      : `📌 ${summary.causeOrHighlight}`;

    const shareText = [
      `🏙️ ${t.gameTitle} · GRADE ${grade} (${areaObj.pride[lang]})`,
      summary.won
        ? `🏆 ${headline}`
        : `💀 ${headline}`,
      `💬 "${summary.personalityRoast}"`,
      topMoment,
      `⚔️ ${lang === "bn" ? "আমার স্কোর হারাতে পারবি?" : "Think you can beat my run?"} ${beatUrl}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const styles: { id: ShareCardStyle; label: string; icon: React.ReactNode }[] = [
    {
      id: "poster",
      label: lang === "bn" ? "পোস্টার" : "Poster",
      icon: <Film className="h-3.5 w-3.5 shrink-0" />,
    },
    {
      id: "id_card",
      label: lang === "bn" ? "স্মার্ট আইডি" : "ID Card",
      icon: <CreditCard className="h-3.5 w-3.5 shrink-0" />,
    },
    {
      id: "newspaper",
      label: lang === "bn" ? "নিউজ" : "News",
      icon: <Newspaper className="h-3.5 w-3.5 shrink-0" />,
    },
    {
      id: "receipt",
      label: lang === "bn" ? "রসিদ" : "Receipt",
      icon: <Receipt className="h-3.5 w-3.5 shrink-0" />,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-4xl mx-auto px-3 sm:px-4 py-3 flex-1 min-h-0 overflow-y-auto flex flex-col"
    >
      {/* Hidden Portrait Source for Canvas PNG Export (always mounted across all 4 styles!) */}
      <div
        ref={portraitContainerRef}
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] w-[240px] h-[240px]"
      >
        {summary.customHero ? (
          <CustomAvatarPortrait
            avatar={summary.customHero.avatar}
            mood={summary.won ? "hyped" : "stressed"}
            className="w-[240px] h-[240px]"
          />
        ) : (
          <PlayerPortrait
            archetypeId={summary.archetype.id}
            mood={summary.won ? "hyped" : "stressed"}
            className="w-[240px] h-[240px]"
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-4 md:gap-6 items-center my-auto w-full pb-2">
        {/* LEFT COLUMN: Clean Card Showcase Stage */}
        <div className="flex flex-col items-center w-full">
          {/* Segmented Style Switcher Pill Bar */}
          <div className="w-full max-w-[420px] p-1 rounded-xl bg-[#121215] border border-zinc-800 grid grid-cols-4 gap-1 mb-3">
            {styles.map((s) => {
              const active = cardStyle === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCardStyle(s.id)}
                  className={`h-8 rounded-lg px-1.5 sm:px-2 font-display text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${
                    active
                      ? "bg-amber-400 text-zinc-950 shadow-[0_2px_0_#000]"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                  }`}
                >
                  {s.icon}
                  <span className="truncate">{s.label}</span>
                </button>
              );
            })}
          </div>

      {/* LIVE PREVIEW FRAME (Visually morphs between 9:16 Story and 4:5 Feed!) */}
      <motion.div
        layout
        transition={{ duration: 0.2 }}
        className={
          cardFormat === "story"
            ? "mx-auto w-full max-w-[330px] rounded-2xl bg-[#09090B] border-2 border-amber-400/50 p-2.5 mb-2 shadow-[0_0_24px_rgba(250,204,21,0.12)]"
            : "w-full mb-2"
        }
      >
        {cardFormat === "story" && (
          <div className="text-center mb-1.5">
            <div className="font-display text-[10px] font-black tracking-widest text-amber-400">
              DHAKA 30 · 9:16 STORY PREVIEW
            </div>
          </div>
        )}

      {/* LIVE PREVIEW OF SELECTED VIRAL CARD STYLE */}
      {cardStyle === "id_card" && (
        <div
          className={`rounded-2xl p-4 mb-2.5 overflow-hidden ${
            summary.isGoldFoil
              ? "bg-gradient-to-br from-[#1F1A0C] via-[#121215] to-[#1A1407] border-2 border-amber-400 shadow-[4px_4px_0px_#000]"
              : "bg-[#121215] comic-panel"
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-400 text-zinc-950 font-display text-[10px] font-black uppercase tracking-wider mb-3">
            <span>
              {lang === "bn"
                ? "ঢাকা সারভাইভাল স্মার্ট আইডি"
                : "DHAKA SURVIVAL SMART ID"}
            </span>
            <span>
              {lang === "bn" ? "রক্ত:" : "BLOOD:"} {summary.bloodGroup}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2.5 mb-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="shrink-0 rounded-xl overflow-hidden border-2 border-zinc-200 shadow-[2px_2px_0px_#000]">
                {summary.customHero ? (
                  <CustomAvatarPortrait
                    avatar={summary.customHero.avatar}
                    mood={summary.won ? "hyped" : "stressed"}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                  />
                ) : (
                  <PlayerPortrait
                    archetypeId={summary.archetype.id}
                    mood={summary.won ? "hyped" : "stressed"}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="font-display text-base sm:text-lg font-black text-zinc-50 leading-tight truncate">
                  {heroShortName} · {summary.rankTitle}
                </div>
                <div className="text-[11px] font-semibold text-amber-300 leading-snug mt-0.5 line-clamp-2">
                  &ldquo;{summary.personalityRoast}&rdquo;
                </div>
              </div>
            </div>

            <div
              style={{ backgroundColor: gradeColor }}
              className="shrink-0 w-12 h-12 rounded-xl border-2 border-zinc-950 shadow-[2px_2px_0px_#000] rotate-6 flex flex-col items-center justify-center text-zinc-950"
            >
              <span className="text-[7px] font-black leading-none">GRADE</span>
              <span className="font-display text-xl font-black leading-none">
                {grade}
              </span>
            </div>
          </div>

          {/* Top 3 Run Highlights (Replaces cryptic emoji grid!) */}
          <div className="rounded-xl bg-[#09090B] border border-zinc-800 p-2.5 mb-2.5 space-y-1">
            <div className="text-[9px] font-extrabold uppercase tracking-wider text-zinc-500">
              {lang === "bn" ? "এই মাসের সেরা মুহূর্ত" : "RUN HIGHLIGHTS"}
            </div>
            {(summary.highlights.length > 0
              ? summary.highlights.slice(0, 3)
              : [{ day: summary.daysSurvived, text: summary.causeOrHighlight, priority: 1 }]
            ).map((hl, i) => (
              <div key={i} className="flex items-start gap-1.5 text-[11px] text-zinc-200 leading-snug">
                <span className="shrink-0 px-1.5 py-0.2 rounded bg-amber-400 text-zinc-950 font-display text-[9px] font-black mt-0.5">
                  {t.dayLabel} {formatNum(hl.day, lang)}
                </span>
                <span className="line-clamp-1">{hl.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] font-display font-bold text-zinc-300">
            <span>
              {t.daysSurvived}: {formatNum(summary.daysSurvived, lang)}/
              {summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)}
              {summary.isEndless && bestEndlessDay > 0
                ? ` (${lang === "bn" ? "সেরা" : "Best"} ${formatNum(bestEndlessDay, lang)})`
                : ""}
            </span>
            <span className="text-emerald-400">
              ৳{formatNum(summary.finalResources.wallet, lang)}
            </span>
            <span
              className={`px-1.5 py-0.5 rounded border text-[9px] font-black uppercase ${
                summary.won
                  ? "border-emerald-400 text-emerald-400"
                  : "border-rose-500 text-rose-400"
              }`}
            >
              {summary.won ? t.statusWon : t.statusLost}
            </span>
          </div>
        </div>
      )}

      {cardStyle === "newspaper" && (
        <div className="rounded-2xl bg-[#F4EFE6] text-zinc-950 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] p-4 mb-2.5">
          <div className="text-center border-b-2 border-zinc-900 pb-1.5 mb-2">
            <div className="font-serif text-xl sm:text-2xl font-black tracking-tight leading-none">
              {lang === "bn" ? "দৈনিক ঢাকা ৩০" : "THE DAILY DHAKA"}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-zinc-600 mt-0.5">
              {lang === "bn" ? "বিশেষ সংস্করণ · গ্রেড" : "SPECIAL EDITION · GRADE"}{" "}
              {grade}
            </div>
          </div>

          <div
            className={`px-2 py-0.5 text-center text-[10px] font-black uppercase tracking-wider text-white mb-2 ${
              summary.won ? "bg-emerald-700" : "bg-red-600"
            }`}
          >
            {summary.won
              ? lang === "bn"
                ? "★ ব্রেকিং নিউজ: ৩০ দিন জয়! ★"
                : "★ BREAKING NEWS: SURVIVED DHAKA! ★"
              : lang === "bn"
              ? "⚠ ব্রেকিং নিউজ: ঢাকার কাছে হার! ⚠"
              : "⚠ BREAKING NEWS: KNOCKED OUT! ⚠"}
          </div>

          <div className="flex items-start gap-2.5 mb-2">
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-sm sm:text-base font-black leading-tight mb-1">
                {headline}
              </h2>
              <p className="text-[10px] sm:text-[11px] italic font-semibold text-zinc-700">
                &ldquo;{summary.personalityRoast}&rdquo;
              </p>
            </div>
            <div className="shrink-0 rounded-md overflow-hidden border-2 border-zinc-950 shadow-[2px_2px_0px_#000]">
              {summary.customHero ? (
                <CustomAvatarPortrait
                  avatar={summary.customHero.avatar}
                  mood={summary.won ? "hyped" : "stressed"}
                  className="w-12 h-12 sm:w-14 sm:h-14"
                />
              ) : (
                <PlayerPortrait
                  archetypeId={summary.archetype.id}
                  mood={summary.won ? "hyped" : "stressed"}
                  className="w-12 h-12 sm:w-14 sm:h-14"
                />
              )}
            </div>
          </div>

          <div className="rounded-lg bg-[#EAE3D5] border border-zinc-400 p-2 space-y-1 text-[11px] font-semibold">
            {(summary.highlights.length > 0
              ? summary.highlights.slice(0, 3)
              : [{ day: summary.daysSurvived, text: summary.causeOrHighlight, priority: 1 }]
            ).map((hl, i) => (
              <div key={i} className="truncate">
                • {t.dayLabel} {formatNum(hl.day, lang)}: {hl.text}
              </div>
            ))}
          </div>
        </div>
      )}

      {cardStyle === "receipt" && (
        <div className="rounded-2xl bg-[#FAF9F5] text-zinc-950 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] p-4 mb-2.5 font-mono">
          <div className="text-center border-b-2 border-dashed border-zinc-400 pb-2 mb-2">
            <div className="text-base font-black tracking-wider">
              DHAKA 30 RECEIPT
            </div>
            <div className="text-[10px] text-zinc-600">
              {heroShortName.toUpperCase()} · GRADE {grade} · {summary.bloodGroup}
            </div>
          </div>

          <div className="space-y-1 text-[11px] border-b-2 border-dashed border-zinc-400 pb-2 mb-2">
            <div className="flex justify-between">
              <span>{lang === "bn" ? "শুরুর টাকা" : "STARTING CASH"}</span>
              <span className="font-bold">৳{formatNum(summary.startingWallet, lang)}</span>
            </div>
            <div className="flex justify-between">
              <span>{lang === "bn" ? "সর্বোচ্চ আয়" : "BIGGEST HUSTLE"}</span>
              <span className="font-bold text-emerald-700">
                +৳{formatNum(summary.biggestWin, lang)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>{lang === "bn" ? "সবচেয়ে বড় ক্ষতি" : "BIGGEST HIT"}</span>
              <span className="font-bold text-red-600">
                -৳{formatNum(summary.biggestLoss, lang)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>{lang === "bn" ? "স্ক্যাম এড়িয়েছি" : "SCAMS DODGED"}</span>
              <span className="font-bold">{formatNum(summary.scamsDodged, lang)}x</span>
            </div>
          </div>

          <div className="flex justify-between text-sm font-black mb-1.5">
            <span>{lang === "bn" ? "শেষ ব্যালেন্স" : "FINAL BALANCE"}</span>
            <span className={summary.won ? "text-emerald-700" : "text-red-600"}>
              ৳{formatNum(summary.finalResources.wallet, lang)}
            </span>
          </div>
          <p className="text-center font-sans text-[11px] font-semibold text-zinc-700">
            &ldquo;{summary.personalityRoast}&rdquo;
          </p>
        </div>
      )}

      {cardStyle === "poster" && (
        <div className="rounded-2xl bg-gradient-to-b from-[#7F1D1D] via-[#4C0519] to-[#18051C] text-zinc-50 border-[3px] border-pink-500 shadow-[4px_4px_0px_#000,0_0_0_2px_#FACC15_inset] p-3.5 mb-2.5 text-center relative overflow-hidden">
          <div className="text-[9px] font-display font-black uppercase tracking-widest text-cyan-300 mb-0.5">
            ★ {areaObj.pride[lang]} ·{" "}
            {lang === "bn"
              ? "ঢাকা-৩০ ফিল্মস নিবেদিত"
              : "DHAKA-30 FILMS PRESENTS"}{" "}
            ★
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-black text-amber-300 drop-shadow-[2px_2px_0px_#EC4899] leading-tight">
            {posterCopy.title}
          </h2>
          <div className="inline-block mt-1 mb-2 px-2.5 py-0.5 rounded-full bg-emerald-400 text-zinc-950 border border-zinc-950 font-display text-[9px] font-black">
            {posterCopy.tagline}
          </div>

          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="relative rounded-xl overflow-hidden border-[3px] border-amber-300 shadow-[3px_3px_0px_#000] shrink-0">
              {summary.customHero ? (
                <CustomAvatarPortrait
                  avatar={summary.customHero.avatar}
                  mood={summary.won ? "hyped" : "stressed"}
                  className="w-16 h-16"
                />
              ) : (
                <PlayerPortrait
                  archetypeId={summary.archetype.id}
                  mood={summary.won ? "hyped" : "stressed"}
                  className="w-16 h-16"
                />
              )}
            </div>
            <div className="text-left min-w-0">
              <div className="text-[9px] font-bold uppercase text-cyan-300">
                {lang === "bn" ? "নাম ভূমিকায়" : "STARRING"}
              </div>
              <div className="font-display text-sm font-black text-amber-300 truncate">
                {heroShortName}
              </div>
              <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-cyan-300 text-zinc-950 font-display text-[10px] font-black border border-zinc-950">
                {lang === "bn" ? "গ্রেড" : "GRADE"} {grade} · ৳
                {formatNum(summary.finalResources.wallet, lang)}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 text-rose-900 border-2 border-zinc-950 px-2.5 py-1.5 font-display text-[11px] font-extrabold leading-snug mb-2">
            {posterCopy.dialogue}
          </div>

          <div className="rounded-lg bg-black/50 border border-pink-500/50 px-2.5 py-1.5 text-[10px] text-zinc-200 space-y-0.5 text-left">
            <div className="truncate">
              <span className="text-cyan-300 font-bold">
                {lang === "bn" ? "পরিচালনায়: " : "DIR: "}
              </span>
              {lang === "bn"
                ? "ফার্মগেটের জ্যাম ও বাড়িওয়ালা"
                : "Farmgate Gridlock & Landlord"}
            </div>
            <div className="truncate">
              <span className="text-cyan-300 font-bold">
                {lang === "bn" ? "বক্স অফিস: " : "RUN: "}
              </span>
              {formatNum(summary.daysSurvived, lang)}/
              {summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)}{" "}
              {lang === "bn" ? "দিন হাউসফুল!" : "Days Housefull!"} ·{" "}
              {lang === "bn" ? "স্ক্যাম ব্যর্থ:" : "Scams:"}{" "}
              {formatNum(summary.scamsDodged, lang)}x
            </div>
          </div>
        </div>
      )}

        {cardFormat === "story" && (
          <div className="mt-1.5 rounded-lg border border-amber-400/60 bg-[#121215] py-1 text-center font-display text-[10px] font-black text-amber-300 tracking-wide">
            ⚔️ {lang === "bn" ? "আমার স্কোর হারাও! · DHAKA 30" : "BEAT MY SCORE! · DHAKA 30"}
          </div>
        )}
      </motion.div>
        </div>

        {/* RIGHT COLUMN: Calm, Organized Control & Share Dock */}
        <div className="w-full rounded-2xl bg-[#121215]/95 border border-zinc-800/90 p-4 flex flex-col gap-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          {/* Status + Grade + Lang Header */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2 min-w-0">
              <span
                style={{ backgroundColor: gradeColor }}
                className="h-9 w-9 rounded-lg border-2 border-zinc-950 text-zinc-950 font-display text-lg font-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#000]"
              >
                {grade}
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm font-black text-zinc-50 leading-tight truncate">
                  {summary.won ? t.statusWon : t.statusLost}
                </div>
                <div className="text-[11px] text-zinc-400 truncate">
                  {formatNum(summary.daysSurvived, lang)}/
                  {summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)}{" "}
                  {lang === "bn" ? "দিন" : "days"} · ৳
                  {formatNum(summary.finalResources.wallet, lang)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleLang}
              className="h-8 px-2.5 rounded-lg bg-[#09090B] border border-zinc-700 hover:border-zinc-500 text-[11px] font-display font-bold text-zinc-200 shrink-0"
            >
              {lang === "en" ? "বাং" : "EN"}
            </button>
          </div>

          {/* Rivalry Result Banner (only if ?beat= challenge active) */}
          {summary.beatChallenger && (
            <div
              className={`px-3 py-2 rounded-xl border text-[11px] font-bold flex items-center gap-2 ${
                beatRival
                  ? "bg-emerald-500/15 border-emerald-400/60 text-emerald-300"
                  : "bg-rose-500/15 border-rose-500/60 text-rose-300"
              }`}
            >
              <Swords className="h-3.5 w-3.5 shrink-0" />
              <span>
                {beatRival
                  ? lang === "bn"
                    ? `জয়! ${summary.beatChallenger.challengerName}-এর রেকর্ড ভেঙে দিয়েছেন!`
                    : `Beat ${summary.beatChallenger.challengerName}'s record!`
                  : lang === "bn"
                  ? `${summary.beatChallenger.challengerName} এখনো এগিয়ে (দিন ${formatNum(summary.beatChallenger.targetDay, lang)})`
                  : `${summary.beatChallenger.challengerName} still leads (Day ${summary.beatChallenger.targetDay})`}
              </span>
            </div>
          )}

          {/* Unlocks Celebration Strip */}
          {(summary.newlyUnlockedHero || summary.newlyUnlockedStickers.length > 0) && (
            <div className="rounded-xl bg-amber-400/10 border border-amber-400/40 px-3 py-2 flex items-center gap-1.5 flex-wrap text-[10px] font-bold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
              {summary.newlyUnlockedHero && (
                <span className="text-amber-300">{t.secretHeroUnlocked}</span>
              )}
              {summary.newlyUnlockedStickers.map((id) => (
                <span
                  key={id}
                  className="px-1.5 py-0.5 rounded bg-emerald-400 text-zinc-950 text-[9px] font-black"
                >
                  {STICKER_MAP[id]?.title[lang] ?? id}
                </span>
              ))}
            </div>
          )}

          {/* Secret Dhaka Ending Banner */}
          {summary.secretEndingId && SECRET_ENDING_MAP[summary.secretEndingId] && (() => {
            const ending = SECRET_ENDING_MAP[summary.secretEndingId];
            return (
              <div className="rounded-xl bg-gradient-to-r from-amber-500/15 via-pink-500/15 to-violet-500/15 border border-amber-400/50 px-3 py-2 flex items-center gap-2.5">
                <span className="text-xl leading-none shrink-0">{ending.emoji}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] font-display font-black uppercase tracking-wider text-amber-300">
                      {summary.newlyUnlockedEnding
                        ? lang === "bn"
                          ? "★ নতুন সিক্রেট এন্ডিং!"
                          : "★ NEW SECRET ENDING!"
                        : lang === "bn"
                        ? "সিক্রেট এন্ডিং"
                        : "SECRET ENDING"}
                    </span>
                  </div>
                  <div className="font-display text-xs font-black text-zinc-50 leading-tight truncate">
                    {ending.title[lang]}
                  </div>
                  <div className="text-[10px] text-zinc-300 leading-snug">
                    {ending.subtitle[lang]}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* "Where Did My Salary Go?" Spending Autopsy */}
          {summary.spending && (() => {
            const sp = summary.spending;
            const autopsy = buildSalaryAutopsyRoast(sp, lang);
            if (autopsy.totalSpent <= 0) return null;
            const buckets = [
              { key: "housing" as const, emoji: "🏠", label: lang === "bn" ? "ভাড়া" : "Rent", color: "#F43F5E", val: sp.housing },
              { key: "food" as const, emoji: "🍽️", label: lang === "bn" ? "খাওয়া" : "Food", color: "#F59E0B", val: sp.food },
              { key: "commute" as const, emoji: "🚌", label: lang === "bn" ? "যাতায়াত" : "Commute", color: "#38BDF8", val: sp.commute },
              { key: "scam" as const, emoji: "🎣", label: lang === "bn" ? "স্ক্যাম" : "Scam", color: "#A855F7", val: sp.scam },
              { key: "social" as const, emoji: "🎉", label: lang === "bn" ? "আড্ডা" : "Social", color: "#EC4899", val: sp.social },
              { key: "other" as const, emoji: "📦", label: lang === "bn" ? "অন্যান্য" : "Other", color: "#71717A", val: sp.other },
            ]
              .filter((b) => b.val > 0)
              .sort((a, b) => b.val - a.val);

            return (
              <div className="rounded-xl bg-[#09090B] border border-zinc-800 px-3 py-2.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-display font-extrabold uppercase tracking-wider text-zinc-400">
                    {lang === "bn" ? "💸 বেতন গেল কই?" : "💸 WHERE DID MY SALARY GO?"}
                  </span>
                  <span className="font-display text-[10px] font-black text-rose-400">
                    -৳{formatNum(autopsy.totalSpent, lang)}
                  </span>
                </div>

                {/* Segmented spending bar */}
                <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden flex">
                  {buckets.map((b) => (
                    <div
                      key={b.key}
                      style={{
                        width: `${Math.max(4, Math.round((b.val / autopsy.totalSpent) * 100))}%`,
                        backgroundColor: b.color,
                      }}
                      title={`${b.label}: ৳${b.val}`}
                    />
                  ))}
                </div>

                {/* Top 3 spending pills */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {buckets.slice(0, 3).map((b) => {
                    const pct = Math.round((b.val / autopsy.totalSpent) * 100);
                    return (
                      <span
                        key={b.key}
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-bold text-zinc-300"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: b.color }}
                        />
                        <span>
                          {b.emoji} {b.label} {formatNum(pct, lang)}%
                        </span>
                      </span>
                    );
                  })}
                </div>

                <p className="text-[10px] text-amber-300/90 font-semibold leading-snug">
                  &ldquo;{autopsy.roast}&rdquo;
                </p>
              </div>
            );
          })()}

          {/* Share & Export Group */}
          <div className="space-y-2">
            <div className="text-[10px] font-display font-extrabold uppercase tracking-wider text-zinc-500">
              {lang === "bn" ? "শেয়ার ও ডাউনলোড" : "SHARE & EXPORT"}
            </div>

            {/* Clean 2-Way Aspect Ratio Switch */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#09090B] border border-zinc-800">
              <button
                type="button"
                onClick={() => setCardFormat("story")}
                className={`h-8 rounded-lg font-display text-[11px] font-extrabold transition-all ${
                  cardFormat === "story"
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {lang === "bn" ? "৯:১৬ স্টোরি" : "9:16 Story"}
              </button>
              <button
                type="button"
                onClick={() => setCardFormat("feed")}
                className={`h-8 rounded-lg font-display text-[11px] font-extrabold transition-all ${
                  cardFormat === "feed"
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {lang === "bn" ? "৪:৫ ফিড" : "4:5 Feed"}
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full h-10 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-display text-xs sm:text-sm font-black flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[3px_3px_0px_#000] active:translate-y-[1px] transition-all"
            >
              <Download className="h-4 w-4 stroke-[2.5]" />
              <span>
                {lang === "bn" ? "হাই-রেজ PNG সেভ করুন" : "Download High-Res PNG"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyChallenge}
              className="w-full h-10 rounded-xl bg-[#09090B] hover:bg-zinc-900 border border-zinc-700 text-zinc-100 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">{t.copied}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-amber-400" />
                  <span>
                    {lang === "bn" ? "বন্ধুকে চ্যালেঞ্জ লিংক পাঠান" : "Copy Friend Challenge Link"}
                  </span>
                </>
              )}
            </button>
            {onOpenSubmitCard && (
              <button
                type="button"
                onClick={onOpenSubmitCard}
                className="w-full h-9 rounded-xl bg-transparent hover:bg-zinc-900 border border-dashed border-zinc-700 text-cyan-300 text-[11px] font-display font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                <span>
                  {lang === "bn"
                    ? "আপনার ঢাকার ঘটনা গেমে যোগ করুন!"
                    : "Submit Your Own Dhaka Card!"}
                </span>
              </button>
            )}
          </div>

          {/* Primary Play Actions */}
          <div className="pt-3 border-t border-zinc-800 space-y-2">
            {summary.won && !summary.isEndless && onContinueEndless && (
              <button
                type="button"
                onClick={onContinueEndless}
                className="w-full h-10 rounded-xl bg-violet-400 hover:bg-violet-300 text-zinc-950 font-display font-black text-xs tracking-wide flex items-center justify-center gap-1.5 border-2 border-zinc-950 shadow-[3px_3px_0px_#000] transition-all"
              >
                <InfinityIcon className="h-4 w-4 stroke-[2.5]" />
                <span>{lang === "bn" ? "এন্ডলেস মোড খেলুন (৩১+)" : "CONTINUE ENDLESS (31+)"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onPlayAgain}
              className="w-full h-11 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-sm tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-y-[1px] transition-all"
            >
              <RotateCcw className="h-4 w-4 stroke-[2.5]" />
              <span>{t.playAgain}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
