"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArchetypeSelect } from "@/components/ArchetypeSelect";
import { EventCard } from "@/components/EventCard";
import { HudBar } from "@/components/HudBar";
import { ScorecardModal } from "@/components/ScorecardModal";
import { ARCHETYPE_MAP } from "@/data/archetypes";
import { EVENTS_BN } from "@/data/eventsBn";
import {
  applyChoiceDelta,
  checkDefeatReason,
  computeRankAndHighlight,
  getStartDay,
  getStartingResources,
  isChoiceUnlocked,
  pickNextEvent,
} from "@/lib/gameEngine";
import { getTodayDateSeed, SeededRNG } from "@/lib/prng";
import { soundEngine } from "@/lib/sound";
import {
  ArchetypeId,
  EventChoice,
  GameEvent,
  GameMode,
  Language,
  OutcomeFeedback,
  ResourceDelta,
  Resources,
  RunSummary,
  ScheduledChain,
} from "@/types/game";

type ScreenState = "menu" | "playing" | "summary";

const TOTAL_DAYS = 30;

export function DhakaGame() {
  const [screen, setScreen] = useState<ScreenState>("menu");
  const [lang, setLang] = useState<Language>("en");
  const [selectedMode, setSelectedMode] = useState<GameMode>("standard");
  const [selectedArchetypeId, setSelectedArchetypeId] =
    useState<ArchetypeId>("bachelor");
  const [dateSeed] = useState<string>(() => getTodayDateSeed());
  const [muted, setMuted] = useState<boolean>(false);

  // Active Run State
  const [day, setDay] = useState<number>(1);
  const [resources, setResources] = useState<Resources>({
    wallet: 9500,
    energy: 90,
    peace: 70,
    streetSmarts: 55,
  });
  const [maxWallet, setMaxWallet] = useState<number>(20000);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [outcome, setOutcome] = useState<OutcomeFeedback | null>(null);
  const [lastDelta, setLastDelta] = useState<ResourceDelta | null>(null);
  const [deltaKey, setDeltaKey] = useState<number>(0);
  const [summary, setSummary] = useState<RunSummary | null>(null);

  const rngRef = useRef<SeededRNG>(new SeededRNG("init"));
  const usedEventsRef = useRef<Set<string>>(new Set());
  const chainsRef = useRef<ScheduledChain[]>([]);
  const scamsDodgedRef = useRef<number>(0);
  const peakWalletRef = useRef<number>(0);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingNextStateRef = useRef<{
    nextResources: Resources;
    nextDay: number;
    defeatReason: string | null;
  } | null>(null);

  const archetype = ARCHETYPE_MAP[selectedArchetypeId];

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const handleToggleLang = useCallback(() => {
    soundEngine.playClick();
    setLang((prev) => (prev === "en" ? "bn" : "en"));
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const dealCardForDay = useCallback(
    (targetDay: number, activeArchId: ArchetypeId) => {
      const activeArch = ARCHETYPE_MAP[activeArchId];
      const { event, consumedChainId } = pickNextEvent(
        targetDay,
        usedEventsRef.current,
        chainsRef.current,
        activeArch,
        rngRef.current
      );

      usedEventsRef.current.add(event.id);
      if (consumedChainId) {
        chainsRef.current = chainsRef.current.filter(
          (c) => c.eventId !== consumedChainId
        );
      }

      setCurrentEvent(event);
      setOutcome(null);

      if (event.isDanger) {
        soundEngine.playDangerAlert();
      } else {
        soundEngine.playCardDeal();
      }
    },
    []
  );

  const startRun = useCallback(() => {
    clearAdvanceTimer();
    const arch = ARCHETYPE_MAP[selectedArchetypeId];
    const startDay = getStartDay(selectedMode);
    const startRes = getStartingResources(arch, selectedMode);

    const seed =
      selectedMode === "daily"
        ? `dhaka30-daily-${dateSeed}`
        : `dhaka30-${selectedMode}-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;

    rngRef.current = new SeededRNG(seed);
    usedEventsRef.current = new Set();
    chainsRef.current = [];
    scamsDodgedRef.current = 0;
    peakWalletRef.current = startRes.wallet;
    pendingNextStateRef.current = null;

    setDay(startDay);
    setResources(startRes);
    setMaxWallet(Math.max(startRes.wallet, selectedMode === "sprint" ? 6000 : 20000));
    setLastDelta(null);
    setDeltaKey(0);
    setSummary(null);
    setScreen("playing");

    dealCardForDay(startDay, selectedArchetypeId);
  }, [clearAdvanceTimer, dateSeed, dealCardForDay, selectedArchetypeId, selectedMode]);

  const finishRun = useCallback(
    (won: boolean, finalDay: number, finalResources: Resources, defeatReason: string | null) => {
      clearAdvanceTimer();
      const arch = ARCHETYPE_MAP[selectedArchetypeId];
      const { rankTitle, causeOrHighlight } = computeRankAndHighlight({
        won,
        day: finalDay,
        mode: selectedMode,
        finalResources,
        defeatReason,
        scamsDodged: scamsDodgedRef.current,
        lang,
      });

      setSummary({
        won,
        daysSurvived: won ? TOTAL_DAYS : finalDay,
        startDay: getStartDay(selectedMode),
        totalDays: TOTAL_DAYS,
        archetype: arch,
        mode: selectedMode,
        dateSeed: selectedMode === "daily" ? dateSeed : undefined,
        finalResources,
        rankTitle,
        causeOrHighlight,
        scamsDodged: scamsDodgedRef.current,
        peakWallet: peakWalletRef.current,
      });
      setScreen("summary");

      if (won) {
        soundEngine.playVictory();
      } else {
        soundEngine.playGameOver();
      }
    },
    [clearAdvanceTimer, dateSeed, lang, selectedArchetypeId, selectedMode]
  );

  const advanceToNextDay = useCallback(() => {
    clearAdvanceTimer();
    const pending = pendingNextStateRef.current;
    if (!pending) return;
    pendingNextStateRef.current = null;

    const { nextResources, nextDay, defeatReason } = pending;

    if (defeatReason) {
      finishRun(false, day, nextResources, defeatReason);
      return;
    }

    if (nextDay > TOTAL_DAYS) {
      finishRun(true, TOTAL_DAYS, nextResources, null);
      return;
    }

    setDay(nextDay);
    dealCardForDay(nextDay, selectedArchetypeId);
  }, [clearAdvanceTimer, day, dealCardForDay, finishRun, selectedArchetypeId]);

  const handleSelectChoice = useCallback(
    (choice: EventChoice) => {
      if (!currentEvent || outcome) return;

      const arch = ARCHETYPE_MAP[selectedArchetypeId];
      const check = isChoiceUnlocked(choice, resources, arch, lang);
      if (!check.unlocked) return;

      const { nextResources, appliedDelta, perkNote } = applyChoiceDelta(
        resources,
        currentEvent,
        choice,
        arch,
        lang
      );

      if (currentEvent.category === "scam" && (appliedDelta.wallet ?? 0) >= 0) {
        scamsDodgedRef.current += 1;
      }
      if (nextResources.wallet > peakWalletRef.current) {
        peakWalletRef.current = nextResources.wallet;
      }

      if (choice.triggersChain) {
        chainsRef.current.push({
          eventId: choice.triggersChain.eventId,
          triggerDay: day + choice.triggersChain.delayDays,
        });
      }

      const walletChange = appliedDelta.wallet ?? 0;
      const netMood = (appliedDelta.energy ?? 0) + (appliedDelta.peace ?? 0);
      if (walletChange > 0 || (walletChange === 0 && netMood > 0)) {
        soundEngine.playCashGain();
      } else if (walletChange < 0 || netMood < -6) {
        soundEngine.playCashLoss();
      } else {
        soundEngine.playClick();
      }

      const bnChoice =
        lang === "bn"
          ? EVENTS_BN[currentEvent.id]?.choices[choice.id]
          : undefined;

      setResources(nextResources);
      setMaxWallet((prev) => Math.max(prev, nextResources.wallet));
      setLastDelta(appliedDelta);
      setDeltaKey((k) => k + 1);

      setOutcome({
        choiceLabel: bnChoice?.label ?? choice.label,
        punchline: bnChoice?.outcome ?? choice.outcome,
        appliedDelta,
        perkNote,
      });

      const defeatReason = checkDefeatReason(nextResources, lang);
      pendingNextStateRef.current = {
        nextResources,
        nextDay: day + 1,
        defeatReason,
      };

      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        advanceToNextDay();
      }, 1200);
    },
    [
      advanceToNextDay,
      clearAdvanceTimer,
      currentEvent,
      day,
      lang,
      outcome,
      resources,
      selectedArchetypeId,
    ]
  );

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, [clearAdvanceTimer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen === "menu") {
        if (e.key === "Enter") {
          e.preventDefault();
          startRun();
        }
        return;
      }

      if (screen !== "playing" || !currentEvent) return;

      if (outcome) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          advanceToNextDay();
        }
        return;
      }

      let choiceIndex = -1;
      if (e.key === "1" || e.key === "ArrowLeft") choiceIndex = 0;
      else if (e.key === "2" || e.key === "ArrowRight") choiceIndex = 1;
      else if (e.key === "3" || e.key === "ArrowDown") choiceIndex = 2;

      if (choiceIndex >= 0 && currentEvent.choices[choiceIndex]) {
        e.preventDefault();
        handleSelectChoice(currentEvent.choices[choiceIndex]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [advanceToNextDay, currentEvent, handleSelectChoice, outcome, screen, startRun]);

  const handleQuitToMenu = useCallback(() => {
    clearAdvanceTimer();
    pendingNextStateRef.current = null;
    soundEngine.playClick();
    setScreen("menu");
  }, [clearAdvanceTimer]);

  return (
    <main
      className={`h-[100dvh] w-full overflow-hidden bg-[#09090B] comic-halftone text-zinc-50 flex flex-col ${
        lang === "bn" ? "font-bangla" : "font-sans"
      }`}
    >
      {screen === "menu" && (
        <ArchetypeSelect
          selectedMode={selectedMode}
          onSelectMode={(m) => {
            soundEngine.playClick();
            setSelectedMode(m);
          }}
          selectedArchetype={selectedArchetypeId}
          onSelectArchetype={(id) => {
            soundEngine.playClick();
            setSelectedArchetypeId(id);
          }}
          dateSeed={dateSeed}
          lang={lang}
          onToggleLang={handleToggleLang}
          muted={muted}
          onToggleMute={handleToggleMute}
          onStart={startRun}
        />
      )}

      {screen === "playing" && currentEvent && (
        <>
          <HudBar
            day={day}
            totalDays={TOTAL_DAYS}
            mode={selectedMode}
            dateSeed={selectedMode === "daily" ? dateSeed : undefined}
            archetypeId={selectedArchetypeId}
            lang={lang}
            onToggleLang={handleToggleLang}
            resources={resources}
            maxWallet={maxWallet}
            lastDelta={lastDelta}
            deltaKey={deltaKey}
            muted={muted}
            onToggleMute={handleToggleMute}
            onQuit={handleQuitToMenu}
          />
          <EventCard
            event={currentEvent}
            day={day}
            lang={lang}
            resources={resources}
            archetype={archetype}
            outcome={outcome}
            onSelectChoice={handleSelectChoice}
            onAdvanceOutcome={advanceToNextDay}
          />
        </>
      )}

      {screen === "summary" && summary && (
        <ScorecardModal
          summary={summary}
          lang={lang}
          onToggleLang={handleToggleLang}
          onPlayAgain={() => {
            soundEngine.playClick();
            setScreen("menu");
          }}
        />
      )}
    </main>
  );
}
