"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  Briefcase,
  Bus,
  CloudRain,
  Coffee,
  Dices,
  Home,
  Link2,
  Lock,
  MapPin,
  ShieldAlert,
  Skull,
  Sparkles,
  Timer,
  Users,
} from "lucide-react";
import { ComicScenePanel } from "@/components/ComicScenePanel";
import { EVENTS_BN } from "@/data/eventsBn";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { getGambleWinChance, isChoiceUnlocked } from "@/lib/gameEngine";
import {
  Archetype,
  EventCategory,
  EventChoice,
  GameEvent,
  Language,
  OutcomeFeedback,
  Resources,
} from "@/types/game";

interface EventCardProps {
  event: GameEvent;
  day: number;
  lang: Language;
  resources: Resources;
  archetype: Archetype;
  outcome: OutcomeFeedback | null;
  onSelectChoice: (choice: EventChoice) => void;
  onPanicTimeout: () => void;
  onAdvanceOutcome: () => void;
}

const CATEGORY_ICONS: Record<EventCategory, React.ReactNode> = {
  scam: <ShieldAlert className="h-3.5 w-3.5" />,
  commute: <Bus className="h-3.5 w-3.5" />,
  housing: <Home className="h-3.5 w-3.5" />,
  food: <Coffee className="h-3.5 w-3.5" />,
  social: <Users className="h-3.5 w-3.5" />,
  work: <Briefcase className="h-3.5 w-3.5" />,
  weather: <CloudRain className="h-3.5 w-3.5" />,
  chain: <Link2 className="h-3.5 w-3.5" />,
};

export function EventCard({
  event,
  day,
  lang,
  resources,
  archetype,
  outcome,
  onSelectChoice,
  onPanicTimeout,
  onAdvanceOutcome,
}: EventCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 160], [-4.5, 4.5]);
  const leftSwipeOpacity = useTransform(x, [-110, -28], [1, 0]);
  const rightSwipeOpacity = useTransform(x, [28, 110], [0, 1]);
  const t = UI_STRINGS[lang];
  const bnEvent = lang === "bn" ? EVENTS_BN[event.id] : undefined;
  const swipeLeftChoice = event.choices[0];
  const swipeRightChoice = event.choices[1];
  const swipeLeftLabel = swipeLeftChoice
    ? (lang === "bn"
        ? bnEvent?.choices[swipeLeftChoice.id]?.label
        : undefined) ?? swipeLeftChoice.label
    : "";
  const swipeRightLabel = swipeRightChoice
    ? (lang === "bn"
        ? bnEvent?.choices[swipeRightChoice.id]?.label
        : undefined) ?? swipeRightChoice.label
    : "";

  // 8-Second Panic Timer on Scam Alerts & Boss Days!
  const hasPanicTimer = Boolean((event.isDanger || event.isBoss) && !outcome);
  const [panicTimeLeft, setPanicTimeLeft] = useState(8.0);
  const timedOutRef = useRef(false);

  useEffect(() => {
    timedOutRef.current = false;
    setPanicTimeLeft(8.0);
    if (!hasPanicTimer) return;

    const start = performance.now();
    const interval = setInterval(() => {
      const left = Math.max(0, 8.0 - (performance.now() - start) / 1000);
      setPanicTimeLeft(left);
      if (left <= 0 && !timedOutRef.current) {
        timedOutRef.current = true;
        clearInterval(interval);
        onPanicTimeout();
      }
    }, 60);

    return () => clearInterval(interval);
  }, [day, event.id, hasPanicTimer, onPanicTimeout]);

  const title = bnEvent?.title ?? event.title;
  const location = bnEvent?.location ?? event.location;
  const description = bnEvent?.description ?? event.description;

  const shouldShake =
    outcome !== null &&
    (outcome.gambleResult === "busted" ||
      (outcome.appliedDelta.wallet ?? 0) <= -1500 ||
      (outcome.appliedDelta.peace ?? 0) <= -14);

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (outcome) return;
    if (info.offset.x < -95 && event.choices[0]) {
      const check = isChoiceUnlocked(event.choices[0], resources, archetype, lang);
      if (check.unlocked) onSelectChoice(event.choices[0]);
    } else if (info.offset.x > 95 && event.choices[1]) {
      const check = isChoiceUnlocked(event.choices[1], resources, archetype, lang);
      if (check.unlocked) onSelectChoice(event.choices[1]);
    }
  };

  const renderDeltaChips = (feedback: OutcomeFeedback) => {
    const chips: { label: string; positive: boolean }[] = [];
    const d = feedback.appliedDelta;
    if (d.wallet && d.wallet !== 0) {
      chips.push({
        label: `${d.wallet > 0 ? "+" : "-"}৳${formatNum(Math.abs(d.wallet), lang)}`,
        positive: d.wallet > 0,
      });
    }
    if (d.energy && d.energy !== 0) {
      chips.push({
        label: `${d.energy > 0 ? "+" : "-"}${formatNum(Math.abs(d.energy), lang)}% ${t.meters.energy}`,
        positive: d.energy > 0,
      });
    }
    if (d.peace && d.peace !== 0) {
      chips.push({
        label: `${d.peace > 0 ? "+" : "-"}${formatNum(Math.abs(d.peace), lang)}% ${t.meters.peace}`,
        positive: d.peace > 0,
      });
    }
    if (d.streetSmarts && d.streetSmarts !== 0) {
      chips.push({
        label: `${d.streetSmarts > 0 ? "+" : "-"}${formatNum(Math.abs(d.streetSmarts), lang)}% ${t.meters.streetSmarts}`,
        positive: d.streetSmarts > 0,
      });
    }
    return chips;
  };

  const getComicSfx = (
    feedback: OutcomeFeedback
  ): { text: string; tone: "good" | "bad" | "neutral" } => {
    if (feedback.gambleResult === "lucky") {
      return { text: t.sfxLucky, tone: "good" };
    }
    if (feedback.gambleResult === "busted") {
      return { text: t.sfxBusted, tone: "bad" };
    }
    const w = feedback.appliedDelta.wallet ?? 0;
    const mood =
      (feedback.appliedDelta.energy ?? 0) + (feedback.appliedDelta.peace ?? 0);
    if (event.category === "scam" && w >= 0) {
      return { text: t.sfxScamDodged, tone: "good" };
    }
    if (w > 0 || (w === 0 && mood > 4)) {
      return { text: t.sfxGain, tone: "good" };
    }
    if (w <= -1000 || mood <= -12) {
      return { text: t.sfxLoss, tone: "bad" };
    }
    return { text: t.sfxNeutral, tone: "neutral" };
  };

  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 py-2 flex-1 min-h-0 overflow-y-auto flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${day}-${event.id}`}
          style={{ x, rotate }}
          drag={outcome ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={
            shouldShake
              ? {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  x: [0, -7, 7, -5, 5, 0],
                }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={{ opacity: 0, y: -14, scale: 0.96 }}
          transition={{ duration: shouldShake ? 0.35 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`relative my-auto w-full rounded-2xl bg-[#121215] overflow-hidden ${
            event.isBoss
              ? "border-2 border-rose-500 shadow-[4px_4px_0px_#000,5px_5px_0px_rgba(244,63,94,0.45)]"
              : event.isDanger
              ? "comic-panel-danger"
              : "comic-panel"
          } p-3.5 sm:p-6 select-none`}
        >
          {/* Reigns-Style Swipe Direction Preview Badges (Mobile One-Handed Play!) */}
          {!outcome && swipeLeftChoice && (
            <motion.div
              style={{ opacity: leftSwipeOpacity }}
              className="pointer-events-none absolute top-3 left-3 z-30 max-w-[75%] px-2.5 py-1 rounded-lg bg-amber-400 text-zinc-950 border-2 border-zinc-950 shadow-[2px_2px_0px_#000] font-display text-[11px] font-black truncate"
            >
              ← {swipeLeftLabel}
            </motion.div>
          )}
          {!outcome && swipeRightChoice && (
            <motion.div
              style={{ opacity: rightSwipeOpacity }}
              className="pointer-events-none absolute top-3 right-3 z-30 max-w-[75%] px-2.5 py-1 rounded-lg bg-emerald-400 text-zinc-950 border-2 border-zinc-950 shadow-[2px_2px_0px_#000] font-display text-[11px] font-black truncate"
            >
              {swipeRightLabel} →
            </motion.div>
          )}

          {/* Subtle Monsoon Diagonal Rain Overlay on Weather Cards */}
          {event.category === "weather" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-25deg, transparent, transparent 18px, rgba(56,189,248,0.5) 18px, rgba(56,189,248,0.5) 20px)",
              }}
            />
          )}

          {/* 8-Second Burning Panic Fuse Bar on Scam & Boss Cards */}
          {hasPanicTimer && (
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-zinc-900 z-20 overflow-hidden">
              <div
                className={`h-full transition-all duration-75 ${
                  panicTimeLeft <= 3 ? "bg-rose-500" : "bg-amber-400"
                }`}
                style={{ width: `${(panicTimeLeft / 8) * 100}%` }}
              />
            </div>
          )}

          {/* Top Comic Caption Strip */}
          <div className="relative z-10 flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-zinc-800/90">
            <div className="flex items-center gap-1.5">
              {event.isBoss && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500 border-2 border-zinc-950 text-zinc-50 text-[10px] font-black uppercase tracking-wider">
                  <Skull className="h-3 w-3" />
                  {t.bossBadge}
                </span>
              )}
              <div
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider border-2 ${
                  event.isDanger
                    ? "bg-amber-400 border-zinc-950 text-zinc-950"
                    : event.isChainOnly
                    ? "bg-zinc-100 border-zinc-950 text-zinc-950"
                    : "bg-[#09090B] border-zinc-700 text-zinc-200"
                }`}
              >
                {event.isDanger ? (
                  <AlertTriangle className="h-3 w-3" />
                ) : (
                  CATEGORY_ICONS[event.category]
                )}
                <span>{t.categories[event.category]}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {hasPanicTimer && (
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-display text-[11px] font-black tabular-nums border ${
                    panicTimeLeft <= 3
                      ? "bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse"
                      : "bg-amber-400/15 border-amber-400/50 text-amber-300"
                  }`}
                >
                  <Timer className="h-3 w-3" />
                  {lang === "bn"
                    ? `${toBengaliDigits(panicTimeLeft.toFixed(1))} সে.`
                    : `${panicTimeLeft.toFixed(1)}s`}
                </span>
              )}
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400">
                <MapPin className="h-3 w-3 shrink-0 text-amber-400" />
                <span className="truncate max-w-[130px]">{location}</span>
              </div>
            </div>
          </div>

          {/* Comic Character Panel + Speech Caption */}
          <div className="relative z-10 flex items-start gap-2.5 sm:gap-4 mb-3 sm:mb-4">
            <div
              className={`shrink-0 rounded-xl overflow-hidden border-2 ${
                event.isBoss
                  ? "border-rose-500"
                  : event.isDanger
                  ? "border-amber-400"
                  : "border-zinc-200"
              } shadow-[3px_3px_0px_#000]`}
            >
              <ComicScenePanel
                event={event}
                className="w-16 h-16 sm:w-24 sm:h-24"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="font-display text-base sm:text-xl font-extrabold tracking-tight text-zinc-50 leading-snug mb-1">
                {title}
              </h2>
              <p className="text-xs sm:text-[14.5px] leading-relaxed text-zinc-300">
                {description}
              </p>
            </div>
          </div>

          {/* Choice Buttons OR Comic Outcome Panel */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {outcome ? (
                (() => {
                  const sfx = getComicSfx(outcome);
                  return (
                    <motion.button
                      key="outcome-panel"
                      type="button"
                      onClick={onAdvanceOutcome}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="relative w-full text-left rounded-xl bg-[#09090B] comic-panel-subtle hover:border-zinc-400 p-4 transition-colors cursor-pointer"
                    >
                      <motion.span
                        initial={{ scale: 0.5, rotate: -14, opacity: 0 }}
                        animate={{ scale: 1, rotate: -6, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 360, damping: 18 }}
                        className={`absolute -top-3 right-3 px-2.5 py-0.5 rounded font-display text-xs font-black uppercase tracking-wider border-2 border-zinc-950 shadow-[2px_2px_0px_#000] ${
                          sfx.tone === "good"
                            ? "bg-emerald-400 text-zinc-950"
                            : sfx.tone === "bad"
                            ? "bg-rose-500 text-zinc-50"
                            : "bg-amber-400 text-zinc-950"
                        }`}
                      >
                        {sfx.text}
                      </motion.span>

                      <p className="text-sm sm:text-[15px] font-semibold text-zinc-100 leading-snug mb-2.5 pr-16">
                        {outcome.punchline}
                      </p>

                      {outcome.itemSavedNote && (
                        <div className="mb-2.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/50 text-xs font-bold text-emerald-300">
                          {outcome.itemSavedNote}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {renderDeltaChips(outcome).map((chip) => (
                          <span
                            key={chip.label}
                            className={`font-display text-xs font-bold px-2 py-0.5 rounded border tabular-nums ${
                              chip.positive
                                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                                : "bg-rose-500/15 border-rose-500/40 text-rose-400"
                            }`}
                          >
                            {chip.label}
                          </span>
                        ))}
                      </div>

                      {outcome.upkeepNote && (
                        <div className="mb-2 px-2 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-[10px] sm:text-[11px] text-zinc-400 font-medium">
                          {outcome.upkeepNote}
                        </div>
                      )}

                      {outcome.perkNote && (
                        <p className="text-[11px] text-amber-400 font-semibold mb-2">
                          {outcome.perkNote}
                        </p>
                      )}

                      {outcome.communityPercent !== undefined && (
                        <div className="mb-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-400/30 text-[10px] sm:text-[11px] font-bold text-sky-300">
                          <span>📊</span>
                          <span>
                            {lang === "bn"
                              ? `${formatNum(outcome.communityPercent, lang)}% ঢাকাইয়া আজ এই অপশন বেছেছে`
                              : `${outcome.communityPercent}% of Dhaka players picked this today`}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
                        <span>{t.tapToContinue}</span>
                        <div className="w-20 h-1.5 rounded-sm bg-zinc-800 overflow-hidden">
                          <motion.div
                            className="h-full bg-amber-400"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 3.2, ease: "linear" }}
                          />
                        </div>
                      </div>
                    </motion.button>
                  );
                })()
              ) : (
                <motion.div
                  key="choices-list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-2"
                >
                  {event.choices.map((choice, idx) => {
                    const status = isChoiceUnlocked(
                      choice,
                      resources,
                      archetype,
                      lang
                    );
                    const isSpecialUnlocked =
                      status.unlocked &&
                      (choice.requiresStreetSmarts !== undefined ||
                        (choice.freelancerAutoUnlock &&
                          archetype.id === "freelancer"));
                    const choiceLabel =
                      bnEvent?.choices[choice.id]?.label ?? choice.label;
                    const gamblePct = choice.gamble
                      ? Math.round(
                          getGambleWinChance(choice, resources, archetype) * 100
                        )
                      : null;

                    return (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={!status.unlocked}
                        onClick={() => onSelectChoice(choice)}
                        className={`group w-full text-left rounded-xl px-3.5 py-2.5 sm:py-3 flex items-center justify-between gap-2.5 ${
                          status.unlocked
                            ? isSpecialUnlocked
                              ? "comic-btn bg-emerald-500/10 border-emerald-400/70 hover:bg-emerald-500/15 text-zinc-50"
                              : "comic-btn bg-[#09090B] hover:bg-zinc-900 hover:border-zinc-300 text-zinc-100"
                            : "border-2 border-zinc-800/70 bg-[#09090B]/50 text-zinc-500 cursor-not-allowed opacity-65"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`shrink-0 h-6 w-6 rounded-md font-display text-xs font-extrabold flex items-center justify-center border-2 ${
                              status.unlocked
                                ? isSpecialUnlocked
                                  ? "bg-emerald-400 border-zinc-950 text-zinc-950"
                                  : "bg-[#121215] border-zinc-700 text-zinc-300 group-hover:bg-amber-400 group-hover:border-zinc-950 group-hover:text-zinc-950"
                                : "bg-[#121215] border-zinc-800 text-zinc-600"
                            }`}
                          >
                            {status.unlocked ? (
                              lang === "bn" ? toBengaliDigits(idx + 1) : idx + 1
                            ) : (
                              <Lock className="h-3 w-3" />
                            )}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold leading-snug">
                            {choiceLabel}
                          </span>
                        </div>

                        {!status.unlocked && status.reason && (
                          <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-400">
                            {status.reason}
                          </span>
                        )}

                        {status.unlocked && gamblePct !== null && (
                          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-400/15 border border-amber-400/50 text-amber-300">
                            <Dices className="h-3 w-3" />
                            {t.gambleLabel(gamblePct)}
                          </span>
                        )}

                        {isSpecialUnlocked && (
                          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-400 text-zinc-950">
                            <Sparkles className="h-2.5 w-2.5" />
                            {choice.freelancerAutoUnlock &&
                            archetype.id === "freelancer"
                              ? t.badgeRadar
                              : t.badgeSmarts}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-2 text-center text-[11px] text-zinc-500 hidden sm:block">
        {t.controlsHint}
      </div>
    </div>
  );
}
