import { EVENTS } from "@/data/events";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { SeededRNG } from "@/lib/prng";
import {
  Archetype,
  EventChoice,
  EventPhase,
  GameEvent,
  GameMode,
  Language,
  ResourceDelta,
  Resources,
  ScheduledChain,
} from "@/types/game";

export function getPhaseForDay(day: number): EventPhase {
  if (day <= 10) return "early";
  if (day <= 20) return "mid";
  return "late";
}

export function getStartingResources(
  archetype: Archetype,
  mode: GameMode
): Resources {
  const base = { ...archetype.startingResources };
  if (mode === "sprint") {
    base.wallet = 3500;
  }
  return base;
}

export function getStartDay(mode: GameMode): number {
  return mode === "sprint" ? 21 : 1;
}

export function pickNextEvent(
  day: number,
  usedEventIds: Set<string>,
  scheduledChains: ScheduledChain[],
  archetype: Archetype,
  rng: SeededRNG
): { event: GameEvent; consumedChainId?: string } {
  const dueChain = scheduledChains.find(
    (c) => c.triggerDay <= day && !usedEventIds.has(c.eventId)
  );
  if (dueChain) {
    const chainEvent = EVENTS.find((e) => e.id === dueChain.eventId);
    if (chainEvent) {
      return { event: chainEvent, consumedChainId: dueChain.eventId };
    }
  }

  const phase = getPhaseForDay(day);
  const phasePool = EVENTS.filter(
    (e) => !e.isChainOnly && e.phase === phase && !usedEventIds.has(e.id)
  );

  const fallbackPool = EVENTS.filter(
    (e) => !e.isChainOnly && !usedEventIds.has(e.id)
  );

  const pool = phasePool.length > 0 ? phasePool : fallbackPool;

  const chosen = rng.weightedPick(pool, (ev) => {
    if (ev.archetypeBias === archetype.id) return 2.4;
    return 1.0;
  });

  return { event: chosen ?? EVENTS[0] };
}

export function isChoiceUnlocked(
  choice: EventChoice,
  resources: Resources,
  archetype: Archetype,
  lang: Language = "en"
): { unlocked: boolean; reason?: string } {
  const t = UI_STRINGS[lang];
  if (choice.requiresStreetSmarts !== undefined) {
    const hasFreelancerBypass =
      choice.freelancerAutoUnlock && archetype.id === "freelancer";
    if (!hasFreelancerBypass && resources.streetSmarts <= choice.requiresStreetSmarts) {
      return {
        unlocked: false,
        reason: t.lockedSmarts(choice.requiresStreetSmarts),
      };
    }
  }
  if (
    choice.requiresMinWallet !== undefined &&
    resources.wallet < choice.requiresMinWallet
  ) {
    return {
      unlocked: false,
      reason: t.lockedWallet(choice.requiresMinWallet),
    };
  }
  return { unlocked: true };
}

export function applyChoiceDelta(
  current: Resources,
  event: GameEvent,
  choice: EventChoice,
  archetype: Archetype,
  lang: Language = "en"
): {
  nextResources: Resources;
  appliedDelta: ResourceDelta;
  perkNote?: string;
} {
  const t = UI_STRINGS[lang];
  let wallet = choice.delta.wallet ?? 0;
  let energy = choice.delta.energy ?? 0;
  let peace = choice.delta.peace ?? 0;
  let streetSmarts = choice.delta.streetSmarts ?? 0;

  const notes: string[] = [];

  if (archetype.id === "bachelor" && choice.isStreetFood) {
    let reduced = false;
    if (energy < 0) {
      energy = Math.round(energy * 0.5);
      reduced = true;
    }
    if (peace < 0) {
      peace = Math.round(peace * 0.5);
      reduced = true;
    }
    if (reduced) {
      notes.push(t.perkNotes.ironStomach);
    }
  }

  if (
    archetype.id === "corporate" &&
    (event.category === "commute" || event.category === "work")
  ) {
    peace -= 2;
    notes.push(t.perkNotes.corporateDrain);
  }

  if (
    current.streetSmarts >= 60 &&
    choice.isHaggleOrScamLoss &&
    wallet < 0
  ) {
    wallet = Math.round(wallet * 0.75);
    notes.push(t.perkNotes.streetSmartsSave);
  }

  const nextResources: Resources = {
    wallet: Math.max(0, current.wallet + wallet),
    energy: Math.max(0, Math.min(100, current.energy + energy)),
    peace: Math.max(0, Math.min(100, current.peace + peace)),
    streetSmarts: Math.max(0, Math.min(100, current.streetSmarts + streetSmarts)),
  };

  const appliedDelta: ResourceDelta = {
    wallet: nextResources.wallet - current.wallet,
    energy: nextResources.energy - current.energy,
    peace: nextResources.peace - current.peace,
    streetSmarts: nextResources.streetSmarts - current.streetSmarts,
  };

  return {
    nextResources,
    appliedDelta,
    perkNote: notes.length > 0 ? notes.join(" · ") : undefined,
  };
}

export function checkDefeatReason(
  resources: Resources,
  lang: Language = "en"
): string | null {
  const t = UI_STRINGS[lang];
  if (resources.wallet <= 0) {
    return t.defeatReasons.wallet;
  }
  if (resources.energy <= 0) {
    return t.defeatReasons.energy;
  }
  if (resources.peace <= 0) {
    return t.defeatReasons.peace;
  }
  return null;
}

export function computeRankAndHighlight(params: {
  won: boolean;
  day: number;
  mode: GameMode;
  finalResources: Resources;
  defeatReason: string | null;
  scamsDodged: number;
  lang?: Language;
}): { rankTitle: string; causeOrHighlight: string } {
  const {
    won,
    day,
    mode,
    finalResources,
    defeatReason,
    scamsDodged,
    lang = "en",
  } = params;
  const t = UI_STRINGS[lang];
  const walletStr = `৳${formatNum(finalResources.wallet, lang)}`;

  if (!won) {
    if (finalResources.wallet <= 0) {
      return {
        rankTitle:
          lang === "bn"
            ? t.ranks.brokeByDay(day).replace(String(day), toBengaliDigits(day))
            : t.ranks.brokeByDay(day),
        causeOrHighlight: defeatReason ?? t.defeatReasons.wallet,
      };
    }
    if (finalResources.energy <= 0) {
      return {
        rankTitle: t.ranks.hospitalized,
        causeOrHighlight: defeatReason ?? t.defeatReasons.energy,
      };
    }
    return {
      rankTitle: t.ranks.nightCoach,
      causeOrHighlight: defeatReason ?? t.defeatReasons.peace,
    };
  }

  if (scamsDodged >= 4 && finalResources.streetSmarts >= 75) {
    return {
      rankTitle: t.ranks.scamProof,
      causeOrHighlight: t.highlights.scamProof(scamsDodged, walletStr),
    };
  }
  if (finalResources.wallet >= 16000) {
    return {
      rankTitle: t.ranks.gulshanLiquidity,
      causeOrHighlight: t.highlights.gulshanLiquidity(walletStr),
    };
  }
  if (finalResources.peace >= 70) {
    return {
      rankTitle: t.ranks.zenFarmgate,
      causeOrHighlight: t.highlights.zenFarmgate(finalResources.peace),
    };
  }
  if (mode === "sprint") {
    return {
      rankTitle: t.ranks.sprintLegend,
      causeOrHighlight: t.highlights.sprintLegend,
    };
  }
  return {
    rankTitle: t.ranks.mirpurVeteran,
    causeOrHighlight: t.highlights.mirpurVeteran(walletStr),
  };
}
