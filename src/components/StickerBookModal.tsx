"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Crown, Film, Flame, Lock, Trophy, X } from "lucide-react";
import { PlayerPortrait } from "@/components/ComicPortraits";
import { ARCHETYPES } from "@/data/archetypes";
import { DHAKA_AREA_MAP } from "@/data/dhakaAreas";
import { formatNum, UI_STRINGS } from "@/data/i18n";
import { SECRET_ENDINGS } from "@/data/secretEndings";
import { STICKERS } from "@/data/stickers";
import { Language, PlayerProfile } from "@/types/game";

interface StickerBookModalProps {
  profile: PlayerProfile;
  lang: Language;
  onClose: () => void;
}

export function StickerBookModal({
  profile,
  lang,
  onClose,
}: StickerBookModalProps) {
  const [tab, setTab] = useState<"stickers" | "endings" | "hall">("stickers");
  const t = UI_STRINGS[lang];
  const mastered = profile.masteredHeroes ?? [];
  const hall = profile.hallOfFame ?? [];
  const unlockedEndings = profile.unlockedEndings ?? [];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-xl max-h-[88dvh] flex flex-col rounded-2xl bg-[#121215] comic-panel p-4 sm:p-5"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-zinc-800 shrink-0">
          <div>
            <div className="font-display text-base sm:text-lg font-extrabold text-amber-400 tracking-wide">
              {tab === "stickers"
                ? t.stickerBookTitle
                : tab === "endings"
                ? lang === "bn"
                  ? "১০টি সিক্রেট ঢাকা এন্ডিং"
                  : "10 Secret Dhaka Endings"
                : lang === "bn"
                ? "হল অব ফেম ও হিরো মাস্টারি"
                : "Hall of Fame & Hero Mastery"}
            </div>
            <div className="flex items-center gap-3 text-[11px] text-zinc-400 mt-0.5 flex-wrap">
              <span>
                🏅 {formatNum(profile.unlockedStickers.length, lang)}/
                {formatNum(STICKERS.length, lang)}
              </span>
              <span>
                🎬 {formatNum(unlockedEndings.length, lang)}/
                {formatNum(SECRET_ENDINGS.length, lang)}
              </span>
              <span>
                👑 {formatNum(mastered.length, lang)}/{formatNum(ARCHETYPES.length, lang)}
              </span>
              {profile.dailyStreak > 0 && (
                <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
                  <Flame className="h-3 w-3" />
                  {t.dailyStreakLabel(profile.dailyStreak)}
                </span>
              )}
              <span>
                {lang === "bn" ? "জয়:" : "Wins:"} {formatNum(profile.totalWins, lang)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sticker book"
            className="h-8 w-8 rounded-md bg-[#09090B] comic-btn flex items-center justify-center text-zinc-300 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3-Tab Switcher */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#09090B] border border-zinc-800 mb-3 shrink-0">
          <button
            type="button"
            onClick={() => setTab("stickers")}
            className={`h-8 rounded-lg font-display text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${
              tab === "stickers"
                ? "bg-amber-400 text-zinc-950"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {lang === "bn" ? "স্টিকার" : "Stickers"} (
              {formatNum(profile.unlockedStickers.length, lang)}/
              {formatNum(STICKERS.length, lang)})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab("endings")}
            className={`h-8 rounded-lg font-display text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${
              tab === "endings"
                ? "bg-amber-400 text-zinc-950"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <Film className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {lang === "bn" ? "এন্ডিং" : "Endings"} (
              {formatNum(unlockedEndings.length, lang)}/
              {formatNum(SECRET_ENDINGS.length, lang)})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab("hall")}
            className={`h-8 rounded-lg font-display text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${
              tab === "hall"
                ? "bg-amber-400 text-zinc-950"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <Trophy className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {lang === "bn" ? "সেরা" : "Hall"} (👑
              {formatNum(mastered.length, lang)})
            </span>
          </button>
        </div>

        {tab === "stickers" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto pr-1">
            {STICKERS.map((st) => {
              const unlocked = profile.unlockedStickers.includes(st.id);
              const toneBadge =
                st.tone === "emerald"
                  ? "bg-emerald-400 text-zinc-950"
                  : st.tone === "rose"
                  ? "bg-rose-500 text-zinc-50"
                  : st.tone === "violet"
                  ? "bg-violet-400 text-zinc-950"
                  : "bg-amber-400 text-zinc-950";

              return (
                <div
                  key={st.id}
                  className={`rounded-xl p-2.5 border-2 flex flex-col justify-between ${
                    unlocked
                      ? "bg-[#09090B] border-zinc-300 shadow-[2px_2px_0px_#000]"
                      : "bg-[#09090B]/50 border-zinc-800/80 opacity-55"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span
                      className={`h-6 w-6 rounded-md flex items-center justify-center border border-zinc-950 ${
                        unlocked ? toneBadge : "bg-zinc-800 text-zinc-500"
                      }`}
                    >
                      {unlocked ? (
                        <Award className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-xs font-extrabold text-zinc-100 leading-tight">
                      {st.title[lang]}
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-snug mt-0.5">
                      {st.description[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : tab === "endings" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 overflow-y-auto pr-1">
            {SECRET_ENDINGS.map((end) => {
              const unlocked = unlockedEndings.includes(end.id);
              return (
                <div
                  key={end.id}
                  className={`rounded-xl p-3 border-2 flex items-start gap-2.5 ${
                    unlocked
                      ? "bg-[#09090B] border-amber-400/70 shadow-[2px_2px_0px_#000]"
                      : "bg-[#09090B]/50 border-zinc-800/80 opacity-65"
                  }`}
                >
                  <div
                    className={`h-9 w-9 rounded-lg flex items-center justify-center text-lg shrink-0 border ${
                      unlocked
                        ? "bg-amber-400/15 border-amber-400/50"
                        : "bg-zinc-900 border-zinc-800 text-zinc-500"
                    }`}
                  >
                    {unlocked ? end.emoji : <Lock className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-xs font-extrabold text-zinc-100 leading-tight">
                      {unlocked
                        ? end.title[lang]
                        : lang === "bn"
                        ? "??? (লকড এন্ডিং)"
                        : "??? (Locked Ending)"}
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-snug mt-0.5">
                      {unlocked ? end.subtitle[lang] : `💡 ${end.hint[lang]}`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="overflow-y-auto pr-1 space-y-4">
            {/* 11-Hero Mastery Crown Grid */}
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-display font-extrabold uppercase tracking-wider text-amber-400 mb-2">
                <Crown className="h-3.5 w-3.5" />
                <span>
                  {lang === "bn"
                    ? `হিরো মাস্টারি (${formatNum(mastered.length, lang)}/${formatNum(ARCHETYPES.length, lang)} জন ৩০ দিন জয়ী)`
                    : `HERO MASTERY (${mastered.length}/${ARCHETYPES.length} CLEARED DAY 30)`}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                {ARCHETYPES.map((arch) => {
                  const isMastered = mastered.includes(arch.id);
                  const loc = t.archetypes[arch.id];
                  return (
                    <div
                      key={arch.id}
                      className={`relative rounded-xl p-1.5 border flex flex-col items-center text-center ${
                        isMastered
                          ? "bg-amber-400/10 border-amber-400"
                          : "bg-[#09090B] border-zinc-800 opacity-50"
                      }`}
                    >
                      {isMastered && (
                        <span className="absolute -top-1.5 -right-1 text-xs">👑</span>
                      )}
                      <PlayerPortrait
                        archetypeId={arch.id}
                        mood={isMastered ? "hyped" : "normal"}
                        className={`w-9 h-9 rounded-lg ${isMastered ? "" : "grayscale"}`}
                      />
                      <span className="font-display text-[9px] font-bold text-zinc-200 truncate w-full mt-1">
                        {loc.characterName}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top 5 Best Runs Hall of Fame */}
            <div>
              <div className="text-[10px] font-display font-extrabold uppercase tracking-wider text-amber-400 mb-2">
                {lang === "bn" ? "আপনার সেরা ৫টি রান" : "YOUR TOP 5 BEST RUNS"}
              </div>
              {hall.length === 0 ? (
                <div className="rounded-xl bg-[#09090B] border border-zinc-800 p-4 text-center text-xs text-zinc-500">
                  {lang === "bn"
                    ? "এখনো কোনো রান রেকর্ড হয়নি—একটি রান শেষ করলেই এখানে দেখাবে!"
                    : "No runs recorded yet—complete a run to enter the Hall of Fame!"}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {hall.map((entry, idx) => (
                    <div
                      key={entry.id}
                      className="rounded-xl bg-[#09090B] border border-zinc-800 px-3 py-2 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-display text-xs font-black text-amber-400 w-5 shrink-0">
                          #{formatNum(idx + 1, lang)}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-xs font-extrabold text-zinc-100 truncate">
                            {entry.heroName}
                            {entry.area ? ` · ${DHAKA_AREA_MAP[entry.area]?.name[lang]}` : ""}
                          </div>
                          <div className="text-[10px] text-zinc-400">
                            {lang === "bn" ? "দিন" : "Day"}{" "}
                            {formatNum(entry.daysSurvived, lang)} · ৳
                            {formatNum(entry.wallet, lang)}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded font-display text-xs font-black shrink-0 ${
                          entry.won
                            ? "bg-emerald-400 text-zinc-950"
                            : "bg-zinc-800 text-zinc-300"
                        }`}
                      >
                        {entry.grade}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
