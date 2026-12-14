"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Brain,
  Calendar,
  Check,
  CloudRain,
  Eye,
  Flame,
  Lock,
  MapPin,
  Play,
  PlusCircle,
  Shuffle,
  SlidersHorizontal,
  Target,
  Timer,
  Volume2,
  VolumeX,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { PlayerPortrait } from "@/components/ComicPortraits";
import { CustomHeroBuilder } from "@/components/CustomHeroBuilder";
import { PlayerFullBody2D } from "@/components/PlayerFullBody2D";
import { ARCHETYPES, ARCHETYPE_MAP } from "@/data/archetypes";
import { DHAKA_AREAS, getDhakaMidnightCountdown } from "@/data/dhakaAreas";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { STICKERS } from "@/data/stickers";
import {
  ArchetypeId,
  CustomHeroConfig,
  DhakaAreaId,
  GameMode,
  Language,
  MutatorId,
  PlayerProfile,
} from "@/types/game";

interface ArchetypeSelectProps {
  selectedMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  selectedArchetype: ArchetypeId;
  onSelectArchetype: (id: ArchetypeId) => void;
  customHero: CustomHeroConfig;
  onChangeCustomHero: (next: CustomHeroConfig) => void;
  activeMutators: MutatorId[];
  onToggleMutator: (id: MutatorId) => void;
  dateSeed: string;
  lang: Language;
  onToggleLang: () => void;
  muted: boolean;
  onToggleMute: () => void;
  ambienceOn: boolean;
  onToggleAmbience: () => void;
  profile: PlayerProfile;
  onSelectArea: (area: DhakaAreaId) => void;
  onOpenStickers: () => void;
  onOpenQuests: () => void;
  onOpenSubmitCard: () => void;
  onOpenTrailer: () => void;
  onStart: () => void;
}

export function ArchetypeSelect({
  selectedMode,
  onSelectMode,
  selectedArchetype,
  onSelectArchetype,
  customHero,
  onChangeCustomHero,
  activeMutators,
  onToggleMutator,
  dateSeed,
  lang,
  onToggleLang,
  muted,
  onToggleMute,
  ambienceOn,
  onToggleAmbience,
  profile,
  onSelectArea,
  onOpenStickers,
  onOpenQuests,
  onOpenSubmitCard,
  onOpenTrailer,
  onStart,
}: ArchetypeSelectProps) {
  const [showHardcoreModal, setShowHardcoreModal] = useState(false);
  const [countdown, setCountdown] = useState<string>("");
  const [waveKey, setWaveKey] = useState(0);

  useEffect(() => {
    setCountdown(getDhakaMidnightCountdown());
    const id = setInterval(() => {
      setCountdown(getDhakaMidnightCountdown());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const t = UI_STRINGS[lang];
  const currentArch = ARCHETYPE_MAP[selectedArchetype];
  const currentLoc = t.archetypes[selectedArchetype];
  const isArchLocked = (id: ArchetypeId): boolean => {
    const a = ARCHETYPE_MAP[id];
    if (!a?.isSecret) return false;
    if (id === "puran_dhaka") return !profile.unlockedSecretHero;
    if (id === "expat") return !profile.unlockedExpat;
    if (id === "vlogger") return !profile.unlockedVlogger;
    return false;
  };
  const isSelectedLocked = selectedMode !== "free" && isArchLocked(selectedArchetype);
  const displayWallet =
    selectedMode === "sprint" ? 3500 : currentArch.startingResources.wallet;

  const modes: {
    id: GameMode;
    label: string;
    plainHint: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "standard",
      label: t.modes.standard.label,
      plainHint:
        lang === "bn" ? "৩০ দিন · নিজস্ব গল্প" : "30d · Hero's own story",
      icon: <Flame className="h-3.5 w-3.5" />,
    },
    {
      id: "daily",
      label: t.modes.daily.label,
      plainHint:
        lang === "bn" ? "আজ সবার একই কার্ড" : "Same deck today",
      icon: <Calendar className="h-3.5 w-3.5" />,
    },
    {
      id: "sprint",
      label: t.modes.sprint.label,
      plainHint:
        lang === "bn" ? "দিন ২১ · মাত্র ৳৩.৫কে" : "Day 21 · ৳3.5k left",
      icon: <Timer className="h-3.5 w-3.5" />,
    },
    {
      id: "free",
      label: t.modes.free.label,
      plainHint:
        lang === "bn" ? "কাস্টম হিরো · ২০০+ কার্ড" : "Custom hero · All 200+ cards",
      icon: <Shuffle className="h-3.5 w-3.5" />,
    },
  ];

  const mutatorOptions: {
    id: MutatorId;
    title: Record<Language, string>;
    desc: Record<Language, string>;
  }[] = [
    {
      id: "inflation",
      title: { en: "Inflation +20%", bn: "মূল্যস্ফীতি +২০%" },
      desc: {
        en: "Every cash expense & scam loss costs 20% more.",
        bn: "সব খরচ এবং স্ক্যামের ক্ষতি ২০% বেশি হবে।",
      },
    },
    {
      id: "monsoon",
      title: { en: "Peak Monsoon", bn: "ভরা বর্ষা" },
      desc: {
        en: "2.5x more weather disasters + extra -3% Energy drain.",
        bn: "বৃষ্টির বিপদ ২.৫ গুণ বেশি ও প্রতিবার -৩% এনার্জি কমবে।",
      },
    },
    {
      id: "no_pitstop",
      title: { en: "No Pitstops", bn: "পিটস্টপ নেই" },
      desc: {
        en: "No Day 10 or Day 20 item shop. Pure survival.",
        bn: "দিন ১০ ও ২০-এ কোনো আইটেম দোকান থাকবে না।",
      },
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="w-full max-w-3xl mx-auto px-3 sm:px-4 py-2.5 sm:py-5 flex-1 min-h-0 overflow-y-auto flex flex-col"
    >
      <div className="my-auto w-full flex flex-col">
      {/* 1. Compact Header + Controls */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3 sm:mb-4">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            <span className="px-2 py-0.5 rounded bg-amber-400 text-zinc-950 text-[10px] font-black uppercase tracking-wider">
              {t.gameTagline}
            </span>
            {profile.dailyStreak > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/50 text-rose-300 text-[10px] font-extrabold uppercase">
                <Flame className="h-3 w-3" />
                {t.dailyStreakLabel(profile.dailyStreak)}
              </span>
            )}
            {profile.bestEndlessDay > 30 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-violet-500/20 border border-violet-400/50 text-violet-300 text-[10px] font-extrabold uppercase">
                ∞ {lang === "bn" ? "সেরা দিন" : "BEST DAY"}{" "}
                {formatNum(profile.bestEndlessDay, lang)}
              </span>
            )}
            {countdown && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300 text-[10px] font-display font-bold tabular-nums">
                ⏱ {lang === "bn" ? "নতুন ডেইলি:" : "NEXT DAILY:"}{" "}
                {lang === "bn" ? toBengaliDigits(countdown) : countdown}
              </span>
            )}
          </div>
          <h1 className="font-display text-xl sm:text-4xl font-black tracking-tight text-zinc-50 leading-none">
            {t.gameTitle}
          </h1>
          <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-snug">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={onOpenTrailer}
            className="h-8 px-2 rounded-md bg-[#121215] comic-btn text-[11px] font-display font-bold text-pink-400 flex items-center gap-1"
            title={lang === "bn" ? "গেম ট্রেলার দেখুন" : "Watch Game Trailer"}
          >
            <Play className="h-3 w-3 fill-pink-400" />
            <span className="hidden sm:inline">
              {lang === "bn" ? "ট্রেলার" : "Trailer"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSubmitCard}
            className="h-8 px-2 rounded-md bg-[#121215] comic-btn text-[11px] font-display font-bold text-cyan-300 flex items-center gap-1"
            title={lang === "bn" ? "নিজের কার্ড বানান" : "Create Community Card"}
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {lang === "bn" ? "কার্ড" : "Card"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenQuests}
            className="h-8 px-2 rounded-md bg-[#121215] comic-btn text-[11px] font-display font-bold text-emerald-400 flex items-center gap-1"
            title={lang === "bn" ? "ডেইলি মিশন ও থিম" : "Daily Quests & Themes"}
          >
            <Target className="h-3.5 w-3.5" />
            <span>
              {formatNum(
                profile.completedQuestDate === dateSeed
                  ? (profile.completedTodayQuestIds ?? []).length
                  : 0,
                lang
              )}
              /{formatNum(3, lang)}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenStickers}
            className="h-8 px-2 rounded-md bg-[#121215] comic-btn text-[11px] font-display font-bold text-amber-400 flex items-center gap-1"
            title={t.stickerBookTitle}
          >
            <Award className="h-3.5 w-3.5" />
            <span>
              {formatNum(profile.unlockedStickers.length, lang)}/
              {formatNum(STICKERS.length, lang)}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="h-8 px-2 rounded-md bg-[#121215] comic-btn text-[11px] font-display font-bold text-zinc-100 flex items-center gap-0.5"
            title="Switch Language (English / বাংলা)"
          >
            <span className={lang === "en" ? "text-amber-400" : "text-zinc-500"}>
              EN
            </span>
            <span className="text-zinc-600">/</span>
            <span className={lang === "bn" ? "text-amber-400" : "text-zinc-500"}>
              বাং
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleAmbience}
            title={lang === "bn" ? "বৃষ্টির আবহ" : "Lo-Fi Rain Ambience"}
            aria-label="Toggle rain ambience"
            className={`h-8 w-8 flex items-center justify-center rounded-md comic-btn ${
              ambienceOn && !muted
                ? "bg-sky-500/20 border-sky-400 text-sky-300"
                : "bg-[#121215] text-zinc-400"
            }`}
          >
            <CloudRain className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            title={muted ? "Unmute audio" : "Mute audio"}
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            className="h-8 w-8 flex items-center justify-center rounded-md bg-[#121215] comic-btn text-zinc-300"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-zinc-500" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* 1.5 Compact Dhaka Neighborhood Pride Bar */}
      <div className="flex items-center justify-between gap-2 mb-2.5 px-2.5 py-1.5 rounded-xl bg-[#121215]/90 border border-zinc-800">
        <div className="flex items-center gap-1.5 text-[11px] font-display font-bold text-zinc-300 shrink-0">
          <MapPin className="h-3.5 w-3.5 text-amber-400" />
          <span>{lang === "bn" ? "আপনার এলাকা:" : "Your Area:"}</span>
        </div>
        <select
          value={profile.dhakaArea ?? "mirpur"}
          onChange={(e) => onSelectArea(e.target.value as DhakaAreaId)}
          aria-label="Select Dhaka Neighborhood"
          className="h-7 px-2 rounded-lg bg-[#09090B] border border-zinc-700 text-[11px] font-display font-extrabold text-amber-300 focus:outline-none focus:border-amber-400"
        >
          {DHAKA_AREAS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name[lang]}
            </option>
          ))}
        </select>
      </div>

      {/* 2. STEP 1 — CHOOSE MODE (Crystal-Clear Descriptions) */}
      <div className="mb-3 sm:mb-4">
        <div className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500 mb-1.5">
          {lang === "bn" ? "১. গেম মোড বাছুন" : "1. CHOOSE MODE"}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
          {modes.map((m) => {
            const active = selectedMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMode(m.id)}
                className={`rounded-xl px-2.5 py-2 text-left comic-btn ${
                  active
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                    : "bg-[#121215] text-zinc-200"
                }`}
              >
                <div className="flex items-center gap-1.5 font-display text-xs sm:text-sm font-extrabold leading-tight">
                  {m.icon}
                  <span className="truncate">{m.label}</span>
                </div>
                <div
                  className={`text-[10px] sm:text-[11px] mt-1 leading-tight ${
                    active ? "text-zinc-700 font-medium" : "text-zinc-400"
                  }`}
                >
                  {m.plainHint}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. STEP 2 — CHOOSE CHARACTER (3x3 Grid OR Custom Hero Builder in Free Run) */}
      <div className="mb-3 sm:mb-4">
        <div className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500 mb-1.5">
          {selectedMode === "free"
            ? lang === "bn"
              ? "২. নিজের কাস্টম চরিত্র বানান (সব ২০০+ কার্ড আনলক!)"
              : "2. BUILD YOUR CUSTOM HERO (ALL 200+ CARDS UNLOCKED!)"
            : lang === "bn"
            ? "২. আপনার চরিত্র বাছুন (১১ জন · আলাদা আলাদা গল্প)"
            : "2. CHOOSE CHARACTER (11 HEROES · ROLE-SPECIFIC STORIES)"}
        </div>

        {selectedMode === "free" ? (
          <CustomHeroBuilder
            customHero={customHero}
            onChange={onChangeCustomHero}
            unlockedSecretHero={profile.unlockedSecretHero}
            lang={lang}
          />
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
          {/* Comic Character Grid (11 Heroes) */}
          <div className="grid grid-cols-4 gap-1.5">
            {ARCHETYPES.map((arch) => {
              const locked = isArchLocked(arch.id);
              const mastered = (profile.masteredHeroes ?? []).includes(arch.id);
              const active = selectedArchetype === arch.id;
              const loc = t.archetypes[arch.id];
              return (
                <button
                  key={arch.id}
                  type="button"
                  onClick={() => {
                    onSelectArchetype(arch.id);
                    setWaveKey((k) => k + 1);
                  }}
                  className={`relative rounded-xl px-1 py-1.5 sm:p-1.5 flex flex-col items-center justify-center text-center transition-all ${
                    active
                      ? "bg-[#1A1A20] border-2 border-amber-400 shadow-[3px_3px_0px_#000]"
                      : locked
                      ? "bg-[#121215]/90 border-2 border-zinc-800 hover:border-amber-400/60"
                      : "bg-[#121215] comic-panel-subtle hover:border-zinc-500"
                  }`}
                >
                  {mastered && !locked && (
                    <span
                      title={lang === "bn" ? "৩০ দিন জয়ী!" : "Mastered (Cleared Day 30!)"}
                      className="absolute -top-1.5 -right-1 text-[11px] drop-shadow"
                    >
                      👑
                    </span>
                  )}
                  <div className="relative rounded-lg overflow-hidden border border-zinc-700 mb-1">
                    <PlayerPortrait
                      archetypeId={arch.id}
                      mood={active && !locked ? "hyped" : "normal"}
                      className={`w-8 h-8 sm:w-10 sm:h-10 ${
                        locked ? "opacity-80" : ""
                      }`}
                    />
                    {locked && (
                      <div className="absolute inset-0 bg-zinc-950/35 flex items-center justify-center">
                        <span className="h-5 w-5 rounded-full bg-zinc-950/85 border border-amber-400 flex items-center justify-center shadow">
                          <Lock className="h-3 w-3 text-amber-400" />
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="font-display text-[10px] sm:text-[11px] font-extrabold text-zinc-100 leading-tight truncate w-full">
                    {loc.characterName}
                  </span>
                  {locked && (
                    <span className="font-display text-[8px] font-bold text-amber-400 leading-tight truncate w-full mt-0.5">
                      {lang === "bn" ? "খেললে আনলক" : "Play to unlock"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Character Spotlight Card (2D Full-Body View + Highlighted Abilities!) */}
          <div className="rounded-2xl bg-[#121215] comic-panel p-3 sm:p-4 flex flex-col justify-between gap-2.5">
            {/* Top Split: Standing 2D Hero View + Identity & Color-Coded Meters */}
            <div className="flex items-stretch gap-3">
              {/* 2D Full-Body Character Showcase */}
              <div className="relative shrink-0 w-24 sm:w-28 rounded-xl bg-gradient-to-b from-zinc-900 via-[#0C0C10] to-zinc-950 border-2 border-zinc-700/90 flex items-center justify-center p-1 overflow-hidden shadow-[inset_0_0_24px_rgba(250,204,21,0.08)]">
                <PlayerFullBody2D
                  archetypeId={currentArch.id}
                  waveKey={waveKey}
                  className={`w-20 h-32 sm:w-24 sm:h-36 ${
                    isSelectedLocked ? "opacity-75" : ""
                  }`}
                />
                {isSelectedLocked && (
                  <div className="absolute inset-0 bg-zinc-950/35 flex items-center justify-center">
                    <span className="h-8 w-8 rounded-full bg-zinc-950/90 border-2 border-amber-400 flex items-center justify-center shadow-lg">
                      <Lock className="h-4 w-4 text-amber-400" />
                    </span>
                  </div>
                )}
              </div>

              {/* Right Details: Name + 4 Color-Coded Stat Bars */}
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="font-display text-base sm:text-lg font-black text-amber-300 leading-tight truncate">
                      {currentLoc.characterName}
                    </h2>
                    {isSelectedLocked && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-400/20 border border-amber-400/70 text-[9px] font-display font-black text-amber-300">
                        🔒 {lang === "bn" ? "খেললে আনলক" : "Play to unlock"}
                      </span>
                    )}
                  </div>
                  <div className="font-display text-xs font-extrabold text-zinc-100 truncate">
                    {currentLoc.name}
                  </div>
                  <p className="text-[10px] text-zinc-400 truncate">
                    {currentLoc.subtitle}
                  </p>
                </div>

                {/* 4 Color-Coded Starting Meters with Mini Visual Bars */}
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  {[
                    {
                      icon: <Wallet className="h-2.5 w-2.5 text-amber-400 shrink-0" />,
                      label: t.meters.wallet,
                      val: `৳${formatNum(displayWallet, lang)}`,
                      pct: Math.min(100, (displayWallet / 32000) * 100),
                      bar: "bg-amber-400",
                    },
                    {
                      icon: <Zap className="h-2.5 w-2.5 text-emerald-400 shrink-0" />,
                      label: t.meters.energy,
                      val: `${formatNum(currentArch.startingResources.energy, lang)}%`,
                      pct: currentArch.startingResources.energy,
                      bar: "bg-emerald-400",
                    },
                    {
                      icon: <Brain className="h-2.5 w-2.5 text-sky-400 shrink-0" />,
                      label: t.meters.peace,
                      val: `${formatNum(currentArch.startingResources.peace, lang)}%`,
                      pct: currentArch.startingResources.peace,
                      bar: "bg-sky-400",
                    },
                    {
                      icon: <Eye className="h-2.5 w-2.5 text-violet-400 shrink-0" />,
                      label: t.meters.streetSmarts,
                      val: `${formatNum(currentArch.startingResources.streetSmarts, lang)}%`,
                      pct: currentArch.startingResources.streetSmarts,
                      bar: "bg-violet-400",
                    },
                  ].map((st) => (
                    <div
                      key={st.label}
                      className="rounded-lg bg-[#09090B] border border-zinc-800 px-2 py-1"
                    >
                      <div className="flex items-center justify-between gap-1 text-[9px]">
                        <span className="flex items-center gap-1 text-zinc-400 truncate">
                          {st.icon}
                          <span className="truncate">{st.label}</span>
                        </span>
                        <span className="font-display text-[10px] font-black text-zinc-50 tabular-nums shrink-0">
                          {st.val}
                        </span>
                      </div>
                      <div className="h-1 w-full rounded-full bg-zinc-900 mt-1 overflow-hidden">
                        <div
                          className={`h-full ${st.bar}`}
                          style={{ width: `${st.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Highlighted Special Ability & Weakness Cards (Crystal Clear!) */}
            <div className="space-y-1.5">
              <div className="rounded-xl bg-emerald-500/12 border-2 border-emerald-500/50 px-2.5 py-2">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-400 text-zinc-950 font-display text-[9px] font-black uppercase tracking-wider">
                    ⚡ {lang === "bn" ? "বিশেষ ক্ষমতা" : "ABILITY"}
                  </span>
                  <span className="font-display text-xs font-black text-emerald-300 truncate">
                    {currentLoc.perkTitle}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-zinc-100 leading-snug">
                  {currentLoc.perkDescription}
                </p>
              </div>

              <div className="rounded-xl bg-rose-500/10 border-2 border-rose-500/40 px-2.5 py-1.5">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="px-1.5 py-0.5 rounded bg-rose-500 text-zinc-50 font-display text-[9px] font-black uppercase tracking-wider">
                    ⚠ {lang === "bn" ? "দুর্বলতা" : "CATCH"}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-rose-100/90 leading-snug">
                  {currentLoc.drawbackDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* 4. Bottom Action Row: Optional Hardcore Button + Big Start CTA */}
      <div className="flex items-center gap-2 pb-1">
        <button
          type="button"
          onClick={() => setShowHardcoreModal(true)}
          className={`shrink-0 h-11 sm:h-12 px-3 rounded-xl comic-btn font-display text-xs font-extrabold flex items-center gap-1.5 ${
            activeMutators.length > 0
              ? "bg-amber-400/20 border-amber-400 text-amber-300"
              : "bg-[#121215] text-zinc-300"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>
            {lang === "bn" ? "হার্ডকোর" : "Hardcore"}
            {activeMutators.length > 0
              ? ` (${formatNum(activeMutators.length, lang)})`
              : ""}
          </span>
        </button>

        <button
          type="button"
          disabled={isSelectedLocked}
          onClick={onStart}
          className={`flex-1 h-11 sm:h-12 rounded-xl font-display font-black text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 transition-all ${
            isSelectedLocked
              ? "bg-zinc-800 text-zinc-400 cursor-not-allowed shadow-[2px_2px_0px_#000000]"
              : "bg-amber-400 hover:bg-amber-300 text-zinc-950 shadow-[4px_4px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000]"
          }`}
        >
          {isSelectedLocked ? (
            <>
              <Lock className="h-4 w-4 text-amber-400" />
              <span>
                {lang === "bn"
                  ? "খেললে আনলক হবে (অন্য চরিত্র বাছুন)"
                  : "PLAY TO UNLOCK (PICK AN UNLOCKED HERO)"}
              </span>
            </>
          ) : (
            <>
              <span>
                {selectedMode === "daily"
                  ? `${t.startButtons.daily} (${
                      lang === "bn" ? toBengaliDigits(dateSeed) : dateSeed
                    })`
                  : t.startButtons[selectedMode]}
              </span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </>
          )}
        </button>
      </div>

      {/* Clean Hardcore Options Popover Modal (Explains every option clearly!) */}
      <AnimatePresence>
        {showHardcoreModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl bg-[#121215] comic-panel p-5"
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-zinc-800">
                <div>
                  <h3 className="font-display text-base font-extrabold text-amber-400">
                    {lang === "bn"
                      ? "হার্ডকোর চ্যালেঞ্জ (ঐচ্ছিক)"
                      : "HARDCORE MODIFIERS (OPTIONAL)"}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {lang === "bn"
                      ? "যেকোনো ১টি চালু করে ৩০ দিন জিতলে গোল্ড সার্টিফিকেট পাবেন!"
                      : "Win Day 30 with any modifier on to earn a Gold-Foil Certificate!"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHardcoreModal(false)}
                  className="h-8 w-8 rounded-md bg-[#09090B] comic-btn flex items-center justify-center text-zinc-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2 mb-4">
                {mutatorOptions.map((m) => {
                  const on = activeMutators.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onToggleMutator(m.id)}
                      className={`w-full text-left rounded-xl p-3 border-2 flex items-center justify-between gap-3 transition-colors ${
                        on
                          ? "bg-amber-400/15 border-amber-400"
                          : "bg-[#09090B] border-zinc-800 hover:border-zinc-600"
                      }`}
                    >
                      <div>
                        <div className="font-display text-sm font-extrabold text-zinc-100">
                          {m.title[lang]}
                        </div>
                        <div className="text-xs text-zinc-400 mt-0.5">
                          {m.desc[lang]}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 h-6 w-6 rounded-md border-2 flex items-center justify-center ${
                          on
                            ? "bg-amber-400 border-zinc-950 text-zinc-950"
                            : "bg-[#121215] border-zinc-700 text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowHardcoreModal(false)}
                className="w-full h-10 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-display font-extrabold text-sm border-2 border-zinc-950 shadow-[3px_3px_0px_#000]"
              >
                {lang === "bn" ? "ঠিক আছে" : "DONE"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </motion.div>
  );
}
