"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Eye,
  RotateCcw,
  Volume2,
  VolumeX,
  Wallet,
  Zap,
} from "lucide-react";
import { PlayerPortrait, PortraitMood } from "@/components/ComicPortraits";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import {
  ArchetypeId,
  GameMode,
  Language,
  ResourceDelta,
  Resources,
} from "@/types/game";

interface HudBarProps {
  day: number;
  totalDays: number;
  mode: GameMode;
  dateSeed?: string;
  archetypeId: ArchetypeId;
  lang: Language;
  onToggleLang: () => void;
  resources: Resources;
  maxWallet: number;
  lastDelta: ResourceDelta | null;
  deltaKey: number;
  muted: boolean;
  onToggleMute: () => void;
  onQuit: () => void;
}

interface MeterConfig {
  key: keyof Resources;
  label: string;
  formatted: string;
  percent: number;
  delta?: number;
  deltaFormatted?: string;
  isCritical: boolean;
  isWarning: boolean;
  isBoosted?: boolean;
  icon: React.ReactNode;
}

export function HudBar({
  day,
  totalDays,
  mode,
  dateSeed,
  archetypeId,
  lang,
  onToggleLang,
  resources,
  maxWallet,
  lastDelta,
  deltaKey,
  muted,
  onToggleMute,
  onQuit,
}: HudBarProps) {
  const t = UI_STRINGS[lang];

  const modeLabel =
    mode === "daily"
      ? `${t.modes.daily.label} · ${
          lang === "bn" ? toBengaliDigits(dateSeed ?? "") : dateSeed ?? ""
        }`
      : t.modes[mode].label;

  // Dynamic character mood based on current survival resources
  const mood: PortraitMood =
    resources.wallet <= 1500 || resources.energy <= 25 || resources.peace <= 25
      ? "stressed"
      : resources.energy >= 70 && resources.peace >= 65
      ? "hyped"
      : "normal";

  const formatDelta = (key: keyof Resources, val?: number): string | undefined => {
    if (!val || val === 0) return undefined;
    const sign = val > 0 ? "+" : "-";
    const abs = formatNum(Math.abs(val), lang);
    if (key === "wallet") {
      return `${sign}৳${abs}`;
    }
    return `${sign}${abs}%`;
  };

  const meters: MeterConfig[] = [
    {
      key: "wallet",
      label: t.meters.wallet,
      formatted: `৳${formatNum(resources.wallet, lang)}`,
      percent: Math.min(100, Math.max(0, (resources.wallet / maxWallet) * 100)),
      delta: lastDelta?.wallet,
      deltaFormatted: formatDelta("wallet", lastDelta?.wallet),
      isCritical: resources.wallet <= 1200,
      isWarning: resources.wallet > 1200 && resources.wallet <= 3000,
      icon: <Wallet className="h-3.5 w-3.5" />,
    },
    {
      key: "energy",
      label: t.meters.energy,
      formatted: `${formatNum(resources.energy, lang)}%`,
      percent: resources.energy,
      delta: lastDelta?.energy,
      deltaFormatted: formatDelta("energy", lastDelta?.energy),
      isCritical: resources.energy <= 20,
      isWarning: resources.energy > 20 && resources.energy <= 35,
      icon: <Zap className="h-3.5 w-3.5" />,
    },
    {
      key: "peace",
      label: t.meters.peace,
      formatted: `${formatNum(resources.peace, lang)}%`,
      percent: resources.peace,
      delta: lastDelta?.peace,
      deltaFormatted: formatDelta("peace", lastDelta?.peace),
      isCritical: resources.peace <= 20,
      isWarning: resources.peace > 20 && resources.peace <= 35,
      icon: <Brain className="h-3.5 w-3.5" />,
    },
    {
      key: "streetSmarts",
      label: t.meters.streetSmarts,
      formatted: `${formatNum(resources.streetSmarts, lang)}%`,
      percent: resources.streetSmarts,
      delta: lastDelta?.streetSmarts,
      deltaFormatted: formatDelta("streetSmarts", lastDelta?.streetSmarts),
      isCritical: false,
      isWarning: false,
      isBoosted: resources.streetSmarts >= 60,
      icon: <Eye className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <header className="w-full max-w-2xl mx-auto px-4 pt-3 pb-2 shrink-0">
      {/* Top Status Strip with Reactive Character Avatar */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`shrink-0 rounded-lg overflow-hidden border-2 ${
              mood === "stressed"
                ? "border-rose-500"
                : mood === "hyped"
                ? "border-emerald-400"
                : "border-zinc-300"
            } shadow-[2px_2px_0px_#000]`}
          >
            <PlayerPortrait
              archetypeId={archetypeId}
              mood={mood}
              className="w-9 h-9 sm:w-10 sm:h-10"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="font-display text-base sm:text-xl font-extrabold tracking-tight text-zinc-50 tabular-nums leading-none">
                {t.dayLabel} {formatNum(day, lang)}{" "}
                <span className="text-zinc-500 font-semibold">
                  / {formatNum(totalDays, lang)}
                </span>
              </div>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-[#121215] border border-zinc-700 text-zinc-400 truncate">
                {modeLabel}
              </span>
            </div>
            <div className="text-[11px] font-medium text-zinc-400 leading-tight mt-0.5 truncate">
              {t.archetypes[archetypeId].characterName} ·{" "}
              {t.archetypes[archetypeId].name}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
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
            onClick={onQuit}
            title="Return to menu"
            aria-label="Return to menu"
            className="h-8 w-8 flex items-center justify-center rounded-md bg-[#121215] comic-btn text-zinc-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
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

      {/* 4 Comic-Framed Resource Meters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {meters.map((m) => {
          const barColor = m.isCritical
            ? "bg-rose-500"
            : m.isWarning
            ? "bg-amber-400"
            : m.isBoosted
            ? "bg-emerald-400"
            : "bg-zinc-100";

          const valueColor = m.isCritical
            ? "text-rose-400"
            : m.isWarning
            ? "text-amber-400"
            : "text-zinc-50";

          return (
            <div
              key={m.key}
              className="relative rounded-lg bg-[#121215] comic-panel-subtle px-2.5 py-1.5 sm:px-3 sm:py-2"
            >
              {/* Floating Delta Popup */}
              <AnimatePresence>
                {m.deltaFormatted && (
                  <motion.span
                    key={`${m.key}-${deltaKey}`}
                    initial={{ opacity: 0, y: 6, scale: 0.85, rotate: -4 }}
                    animate={{ opacity: 1, y: -13, scale: 1, rotate: -2 }}
                    exit={{ opacity: 0, y: -22 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className={`pointer-events-none absolute -top-1 right-2 z-20 font-display text-xs font-extrabold px-1.5 py-0.5 rounded bg-[#09090B] border-2 border-zinc-800 shadow-[2px_2px_0px_#000] tabular-nums ${
                      (m.delta ?? 0) > 0 ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {m.deltaFormatted}
                  </motion.span>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="flex items-center gap-1 text-[11px] font-semibold text-zinc-400">
                  {m.icon}
                  {m.label}
                </span>
                <span
                  className={`font-display text-xs sm:text-sm font-extrabold tabular-nums ${valueColor}`}
                >
                  {m.formatted}
                </span>
              </div>

              <div className="h-2 w-full rounded-sm bg-zinc-900 border border-zinc-800 overflow-hidden">
                <motion.div
                  className={`h-full ${barColor}`}
                  initial={false}
                  animate={{ width: `${m.percent}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </header>
  );
}
