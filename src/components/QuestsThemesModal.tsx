"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Lock, Palette, Target, X } from "lucide-react";
import { formatNum } from "@/data/i18n";
import { getDailyQuests, UI_THEMES } from "@/data/questsAndThemes";
import { Language, PlayerProfile, UiThemeId } from "@/types/game";

interface QuestsThemesModalProps {
  profile: PlayerProfile;
  dateSeed: string;
  lang: Language;
  onSelectTheme: (theme: UiThemeId) => void;
  onClose: () => void;
}

export function QuestsThemesModal({
  profile,
  dateSeed,
  lang,
  onSelectTheme,
  onClose,
}: QuestsThemesModalProps) {
  const quests = getDailyQuests(dateSeed);
  const completedToday =
    profile.completedQuestDate === dateSeed
      ? profile.completedTodayQuestIds ?? []
      : [];
  const totalDone = profile.totalQuestsCompleted ?? 0;
  const activeTheme = profile.selectedTheme ?? "obsidian";

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-2xl bg-[#121215] comic-panel p-4 sm:p-5"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-zinc-800">
          <div>
            <h2 className="font-display text-lg font-black text-zinc-50 flex items-center gap-2">
              <Target className="h-4 w-4 text-amber-400" />
              {lang === "bn" ? "ডেইলি মিশন ও থিম" : "Daily Quests & Themes"}
            </h2>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              {lang === "bn"
                ? `মোট সম্পন্ন মিশন: ${formatNum(totalDone, lang)} · নতুন হিরো ও থিম আনলক করুন!`
                : `Total Quests Done: ${totalDone} · Unlock secret heroes & UI themes!`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-md bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-zinc-50 flex items-center justify-center"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section 1: Today's 3 Daily Quests */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-display font-extrabold uppercase tracking-wider text-amber-400">
              {lang === "bn" ? "আজকের ৩টি মিশন" : "TODAY'S 3 QUESTS"}
            </span>
            <span className="text-[10px] font-display font-bold text-zinc-500">
              {formatNum(completedToday.length, lang)}/{formatNum(3, lang)}
            </span>
          </div>

          <div className="space-y-1.5">
            {quests.map((q) => {
              const done = completedToday.includes(q.id);
              return (
                <div
                  key={q.id}
                  className={`flex items-center justify-between gap-2.5 p-2.5 rounded-xl border-2 ${
                    done
                      ? "bg-emerald-950/30 border-emerald-500/60"
                      : "bg-[#09090B] border-zinc-800"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-lg shrink-0">{q.badge}</span>
                    <div className="min-w-0">
                      <div className="font-display text-xs font-extrabold text-zinc-100 truncate">
                        {q.title[lang]}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {q.desc[lang]}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border ${
                      done
                        ? "bg-emerald-400 text-zinc-950 border-emerald-300"
                        : "bg-zinc-900 text-zinc-600 border-zinc-700"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : <span className="text-[10px]">○</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Secret Heroes Unlock Progress Strip */}
          <div className="mt-2.5 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-snug">
            {lang === "bn"
              ? "🔓 ১টি মিশন সম্পন্ন করলে প্রবাসী হিরো (জায়ান) · ২টি মিশনে ফুড ভ্লগার (সাদিয়া) আনলক হবে!"
              : "🔓 Complete 1 Quest → Unlock Zayan (Returning Expat) · 2 Quests → Unlock Sadia (Food Vlogger)!"}
          </div>
        </div>

        {/* Section 2: Unlockable UI Themes */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Palette className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-[10px] font-display font-extrabold uppercase tracking-wider text-amber-400">
              {lang === "bn" ? "গেম থিম (৪টি স্টাইল)" : "UI THEMES (4 STYLES)"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {UI_THEMES.map((th) => {
              const unlocked = th.isUnlocked(profile);
              const selected = activeTheme === th.id;
              return (
                <button
                  key={th.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && onSelectTheme(th.id)}
                  className={`text-left p-2.5 rounded-xl border-2 transition-all ${
                    selected
                      ? "border-amber-400 bg-zinc-900 shadow-[3px_3px_0px_#000]"
                      : unlocked
                      ? "border-zinc-800 bg-[#09090B] hover:border-zinc-600"
                      : "border-zinc-900 bg-[#09090B]/60 opacity-60 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <div className="flex items-center gap-1">
                      {th.swatches.map((hex, i) => (
                        <span
                          key={i}
                          style={{ backgroundColor: hex }}
                          className="h-3.5 w-3.5 rounded-full border border-white/25"
                        />
                      ))}
                    </div>
                    {selected ? (
                      <span className="text-[9px] font-display font-black px-1.5 py-0.5 rounded bg-amber-400 text-zinc-950">
                        {lang === "bn" ? "চালু" : "ACTIVE"}
                      </span>
                    ) : !unlocked ? (
                      <Lock className="h-3 w-3 text-zinc-500" />
                    ) : null}
                  </div>
                  <div className="font-display text-xs font-extrabold text-zinc-100">
                    {th.name[lang]}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-0.5 leading-tight">
                    {unlocked ? th.subtitle[lang] : th.unlockHint[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
