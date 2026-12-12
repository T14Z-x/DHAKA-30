"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Calendar,
  Eye,
  Flame,
  Timer,
  Volume2,
  VolumeX,
  Wallet,
  Zap,
} from "lucide-react";
import { PlayerPortrait } from "@/components/ComicPortraits";
import { ARCHETYPES } from "@/data/archetypes";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { Archetype, ArchetypeId, GameMode, Language } from "@/types/game";

interface ArchetypeSelectProps {
  selectedMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  selectedArchetype: ArchetypeId;
  onSelectArchetype: (id: ArchetypeId) => void;
  dateSeed: string;
  lang: Language;
  onToggleLang: () => void;
  muted: boolean;
  onToggleMute: () => void;
  onStart: () => void;
}

export function ArchetypeSelect({
  selectedMode,
  onSelectMode,
  selectedArchetype,
  onSelectArchetype,
  dateSeed,
  lang,
  onToggleLang,
  muted,
  onToggleMute,
  onStart,
}: ArchetypeSelectProps) {
  const t = UI_STRINGS[lang];

  const modes: {
    id: GameMode;
    label: string;
    meta: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "standard",
      label: t.modes.standard.label,
      meta: t.modes.standard.meta,
      icon: <Flame className="h-3.5 w-3.5" />,
    },
    {
      id: "daily",
      label: t.modes.daily.label,
      meta: lang === "bn" ? toBengaliDigits(dateSeed) : dateSeed,
      icon: <Calendar className="h-3.5 w-3.5" />,
    },
    {
      id: "sprint",
      label: t.modes.sprint.label,
      meta: t.modes.sprint.meta,
      icon: <Timer className="h-3.5 w-3.5" />,
    },
  ];

  const renderArchetypeCard = (arch: Archetype) => {
    const isSelected = selectedArchetype === arch.id;
    const displayWallet =
      selectedMode === "sprint" ? 3500 : arch.startingResources.wallet;
    const loc = t.archetypes[arch.id];

    return (
      <button
        key={arch.id}
        type="button"
        onClick={() => onSelectArchetype(arch.id)}
        className={`w-full text-left rounded-xl p-2.5 sm:p-3.5 transition-all flex flex-col justify-between ${
          isSelected
            ? "bg-[#18181D] comic-panel"
            : "bg-[#121215] comic-panel-subtle hover:border-zinc-500"
        }`}
      >
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            {/* Comic Character Portrait */}
            <div
              className={`shrink-0 rounded-lg overflow-hidden border-2 ${
                isSelected ? "border-zinc-100" : "border-zinc-700"
              }`}
            >
              <PlayerPortrait
                archetypeId={arch.id}
                mood={isSelected ? "hyped" : "normal"}
                className="w-11 h-11 sm:w-14 sm:h-14"
              />
            </div>

            <div className="min-w-0">
              <div className="inline-block px-1.5 py-0.5 mb-0.5 rounded bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-200">
                {loc.characterName}
              </div>
              <h3 className="font-display text-sm sm:text-base font-bold text-zinc-50 leading-tight truncate">
                {loc.name}
              </h3>
              <p className="text-[11px] text-zinc-400 leading-tight truncate">
                {loc.subtitle}
              </p>
            </div>
          </div>

          {/* Starting Stats Strip */}
          <div className="grid grid-cols-4 gap-1 mb-1.5 py-1.5 px-2 rounded-lg bg-[#09090B] border border-[#27272A] font-display text-[11px] tabular-nums">
            <div className="flex items-center gap-0.5 text-zinc-200">
              <Wallet className="h-3 w-3 text-zinc-500 shrink-0" />
              <span>
                ৳
                {lang === "bn"
                  ? toBengaliDigits((displayWallet / 1000).toFixed(1))
                  : (displayWallet / 1000).toFixed(1)}
                k
              </span>
            </div>
            <div className="flex items-center gap-0.5 text-zinc-200">
              <Zap className="h-3 w-3 text-zinc-500 shrink-0" />
              <span>{formatNum(arch.startingResources.energy, lang)}%</span>
            </div>
            <div className="flex items-center gap-0.5 text-zinc-200">
              <Brain className="h-3 w-3 text-zinc-500 shrink-0" />
              <span>{formatNum(arch.startingResources.peace, lang)}%</span>
            </div>
            <div className="flex items-center gap-0.5 text-zinc-200">
              <Eye className="h-3 w-3 text-zinc-500 shrink-0" />
              <span>{formatNum(arch.startingResources.streetSmarts, lang)}%</span>
            </div>
          </div>
        </div>

        {/* Perk & Drawback */}
        <div className="space-y-0.5 text-[11px] leading-snug">
          <p className="text-emerald-400 truncate sm:whitespace-normal">
            <span className="font-bold">{loc.perkTitle}:</span>{" "}
            {loc.perkDescription}
          </p>
          <p className="text-zinc-500 hidden sm:block">
            {loc.drawbackDescription}
          </p>
        </div>
      </button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-3xl mx-auto px-4 py-3 sm:py-5 flex-1 flex flex-col justify-between sm:justify-center min-h-0"
    >
      {/* Top Comic Issue Header */}
      <div className="flex items-start justify-between gap-2 mb-2.5 sm:mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-400 text-zinc-950 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
            <span>{t.gameTagline}</span>
            <span>·</span>
            <span>{t.runTimeTag}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-50 leading-none">
            {t.gameTitle}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Bilingual EN / বাং Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            className="h-8 px-2.5 rounded-md bg-[#121215] comic-btn text-xs font-display font-bold tracking-wide text-zinc-100 flex items-center gap-1"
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

      {/* Mode Selector */}
      <div className="mb-2.5 sm:mb-4">
        <div className="grid grid-cols-3 gap-2">
          {modes.map((m) => {
            const active = selectedMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMode(m.id)}
                className={`rounded-lg px-2.5 py-2 text-left comic-btn ${
                  active
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                    : "bg-[#121215] text-zinc-300"
                }`}
              >
                <div className="flex items-center gap-1.5 font-display text-xs sm:text-sm font-bold leading-tight">
                  {m.icon}
                  <span className="truncate">{m.label}</span>
                </div>
                <div
                  className={`text-[10px] sm:text-[11px] mt-0.5 truncate ${
                    active ? "text-zinc-700" : "text-zinc-500"
                  }`}
                >
                  {m.meta}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comic Character Archetype Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-5">
        {ARCHETYPES.map(renderArchetypeCard)}
      </div>

      {/* Start CTA */}
      <button
        type="button"
        onClick={onStart}
        className="w-full h-11 sm:h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-extrabold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] transition-all"
      >
        <span>
          {selectedMode === "daily"
            ? `${t.startButtons.daily} (${
                lang === "bn" ? toBengaliDigits(dateSeed) : dateSeed
              })`
            : t.startButtons[selectedMode]}
        </span>
        <ArrowRight className="h-4 w-4 stroke-[2.5]" />
      </button>
    </motion.div>
  );
}
