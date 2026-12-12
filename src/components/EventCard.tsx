"use client";

import React from "react";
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
  Home,
  Link2,
  Lock,
  MapPin,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { NpcComicPortrait } from "@/components/ComicPortraits";
import { EVENTS_BN } from "@/data/eventsBn";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { isChoiceUnlocked } from "@/lib/gameEngine";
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
  onAdvanceOutcome,
}: EventCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 160], [-4.5, 4.5]);
  const t = UI_STRINGS[lang];
  const bnEvent = lang === "bn" ? EVENTS_BN[event.id] : undefined;

  const title = bnEvent?.title ?? event.title;
  const location = bnEvent?.location ?? event.location;
  const description = bnEvent?.description ?? event.description;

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

  const getComicSfx = (feedback: OutcomeFeedback): { text: string; tone: "good" | "bad" | "neutral" } => {
    const w = feedback.appliedDelta.wallet ?? 0;
    const mood = (feedback.appliedDelta.energy ?? 0) + (feedback.appliedDelta.peace ?? 0);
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
    <div className="w-full max-w-xl mx-auto px-4 flex-1 flex flex-col justify-center min-h-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${day}-${event.id}`}
          style={{ x, rotate }}
          drag={outcome ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`relative w-full rounded-2xl bg-[#121215] overflow-hidden ${
            event.isDanger ? "comic-panel-danger" : "comic-panel"
          } p-4 sm:p-6 select-none`}
        >
          {/* Top Comic Caption Strip */}
          <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b-2 border-zinc-800/90">
            <div
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-extrabold uppercase tracking-wider border-2 ${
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

            <div className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400">
              <MapPin className="h-3 w-3 shrink-0 text-amber-400" />
              <span className="truncate max-w-[170px]">{location}</span>
            </div>
          </div>

          {/* Comic Character Panel + Speech Caption */}
          <div className="flex items-start gap-3 sm:gap-4 mb-4">
            <div
              className={`shrink-0 rounded-xl overflow-hidden border-2 ${
                event.isDanger ? "border-amber-400" : "border-zinc-200"
              } shadow-[3px_3px_0px_#000]`}
            >
              <NpcComicPortrait
                category={event.category}
                isDanger={event.isDanger}
                className="w-16 h-16 sm:w-20 sm:h-20"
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
                    {/* Tilted Comic SFX Stamp */}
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

                    <p className="text-sm sm:text-[15px] font-semibold text-zinc-100 leading-snug mb-3 pr-16">
                      {outcome.punchline}
                    </p>

                    {/* Resource Delta Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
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

                    {outcome.perkNote && (
                      <p className="text-[11px] text-amber-400 font-semibold mb-2.5">
                        {outcome.perkNote}
                      </p>
                    )}

                    {/* 1.2s Auto-Advance Progress Bar */}
                    <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
                      <span>{t.tapToContinue}</span>
                      <div className="w-20 h-1.5 rounded-sm bg-zinc-800 overflow-hidden">
                        <motion.div
                          className="h-full bg-amber-400"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 1.2, ease: "linear" }}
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
                  const status = isChoiceUnlocked(choice, resources, archetype, lang);
                  const isSpecialUnlocked =
                    status.unlocked &&
                    (choice.requiresStreetSmarts !== undefined ||
                      (choice.freelancerAutoUnlock &&
                        archetype.id === "freelancer"));
                  const choiceLabel =
                    bnEvent?.choices[choice.id]?.label ?? choice.label;

                  return (
                    <button
                      key={choice.id}
                      type="button"
                      disabled={!status.unlocked}
                      onClick={() => onSelectChoice(choice)}
                      className={`group w-full text-left rounded-xl px-3.5 py-2.5 sm:py-3 flex items-center justify-between gap-3 ${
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
        </motion.div>
      </AnimatePresence>

      {/* Subtle Controls Hint */}
      <div className="mt-2.5 text-center text-[11px] text-zinc-500 hidden sm:block">
        {t.controlsHint}
      </div>
    </div>
  );
}
