"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Check,
  Copy,
  Download,
  RotateCcw,
  Skull,
} from "lucide-react";
import { PlayerPortrait } from "@/components/ComicPortraits";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { downloadScorecardPng } from "@/lib/scorecardCanvas";
import { Language, RunSummary } from "@/types/game";

interface ScorecardModalProps {
  summary: RunSummary;
  lang: Language;
  onToggleLang: () => void;
  onPlayAgain: () => void;
}

export function ScorecardModal({
  summary,
  lang,
  onToggleLang,
  onPlayAgain,
}: ScorecardModalProps) {
  const [copied, setCopied] = useState(false);
  const t = UI_STRINGS[lang];
  const charLoc = t.archetypes[summary.archetype.id];

  const modeLabel =
    summary.mode === "daily"
      ? `${t.modes.daily.label} (${
          lang === "bn"
            ? toBengaliDigits(summary.dateSeed ?? "")
            : summary.dateSeed ?? ""
        })`
      : t.modes[summary.mode].label;

  const handleCopyShare = async () => {
    const statusLine = summary.won
      ? `${t.statusWon} (${formatNum(summary.daysSurvived, lang)}/${formatNum(
          summary.totalDays,
          lang
        )})`
      : `${t.statusLost} (${t.dayLabel} ${formatNum(
          summary.daysSurvived,
          lang
        )}/${formatNum(summary.totalDays, lang)})`;

    const shareText = [
      `${t.gameTitle}: ${t.gameTagline}`,
      `${statusLine} — "${summary.rankTitle}"`,
      `${t.archetypeLabel}: ${charLoc.characterName} (${charLoc.name}) | ${t.modeLabel}: ${modeLabel}`,
      `${t.meters.wallet}: ৳${formatNum(summary.finalResources.wallet, lang)} | ${t.meters.energy}: ${formatNum(summary.finalResources.energy, lang)}% | ${t.meters.peace}: ${formatNum(summary.finalResources.peace, lang)}% | ${t.meters.streetSmarts}: ${formatNum(summary.finalResources.streetSmarts, lang)}%`,
      `${summary.causeOrHighlight}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-lg mx-auto px-4 flex-1 flex flex-col justify-center min-h-0"
    >
      <div className="rounded-2xl bg-[#121215] comic-panel p-5 sm:p-6">
        {/* Top Certificate Header */}
        <div className="flex items-center justify-between gap-2 mb-4 pb-2.5 border-b-2 border-zinc-800">
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
            {t.certificateHeader}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLang}
              className="h-6 px-2 rounded bg-[#09090B] border border-zinc-700 text-[10px] font-display font-bold text-zinc-200"
            >
              {lang === "en" ? "বাং" : "EN"}
            </button>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider border-2 border-zinc-950 ${
                summary.won
                  ? "bg-emerald-400 text-zinc-950"
                  : "bg-rose-500 text-zinc-50"
              }`}
            >
              {summary.won ? (
                <Award className="h-3 w-3" />
              ) : (
                <Skull className="h-3 w-3" />
              )}
              {summary.won ? t.statusWon : t.statusLost}
            </span>
          </div>
        </div>

        {/* Character Portrait + Rank Title */}
        <div className="flex items-center gap-3.5 mb-4">
          <div className="shrink-0 rounded-xl overflow-hidden border-2 border-zinc-200 shadow-[3px_3px_0px_#000]">
            <PlayerPortrait
              archetypeId={summary.archetype.id}
              mood={summary.won ? "hyped" : "stressed"}
              className="w-16 h-16 sm:w-20 sm:h-20"
            />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-50 leading-tight mb-1">
              {summary.rankTitle}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-snug">
              {summary.causeOrHighlight}
            </p>
          </div>
        </div>

        {/* 2x2 Stats Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="rounded-xl bg-[#09090B] comic-panel-subtle p-2.5 sm:p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.daysSurvived}
            </div>
            <div className="font-display text-lg font-extrabold text-zinc-50 tabular-nums mt-0.5">
              {formatNum(summary.daysSurvived, lang)}{" "}
              <span className="text-zinc-500 text-sm">
                / {formatNum(summary.totalDays, lang)}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#09090B] comic-panel-subtle p-2.5 sm:p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.finalWallet}
            </div>
            <div className="font-display text-lg font-extrabold text-zinc-50 tabular-nums mt-0.5">
              ৳{formatNum(summary.finalResources.wallet, lang)}
            </div>
          </div>

          <div className="rounded-xl bg-[#09090B] comic-panel-subtle p-2.5 sm:p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.archetypeLabel}
            </div>
            <div className="font-display text-xs sm:text-sm font-bold text-zinc-200 truncate mt-0.5">
              {charLoc.characterName} · {charLoc.name}
            </div>
          </div>

          <div className="rounded-xl bg-[#09090B] comic-panel-subtle p-2.5 sm:p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.modeLabel}
            </div>
            <div className="font-display text-xs sm:text-sm font-bold text-zinc-200 truncate mt-0.5">
              {modeLabel}
            </div>
          </div>
        </div>

        {/* Remaining Resource Strip */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-center">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.meters.energy}
            </div>
            <div className="font-display text-sm font-extrabold text-zinc-200 tabular-nums">
              {formatNum(summary.finalResources.energy, lang)}%
            </div>
          </div>
          <div className="rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-center">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.meters.peace}
            </div>
            <div className="font-display text-sm font-extrabold text-zinc-200 tabular-nums">
              {formatNum(summary.finalResources.peace, lang)}%
            </div>
          </div>
          <div className="rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-center">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              {t.meters.streetSmarts}
            </div>
            <div className="font-display text-sm font-extrabold text-zinc-200 tabular-nums">
              {formatNum(summary.finalResources.streetSmarts, lang)}%
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => downloadScorecardPng(summary, lang)}
              className="h-10 rounded-xl bg-[#09090B] comic-btn text-zinc-100 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.downloadPng}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShare}
              className="h-10 rounded-xl bg-[#09090B] comic-btn text-zinc-100 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.copyShare}</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full h-11 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] transition-all"
          >
            <RotateCcw className="h-4 w-4 stroke-[2.5]" />
            <span>{t.playAgain}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
