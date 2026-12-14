import { EVENTS } from "@/data/events";
import { EVENTS_BN } from "@/data/eventsBn";
import { DHAKA_AREA_MAP } from "@/data/dhakaAreas";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { POCKET_ITEMS } from "@/data/items";
import { SeededRNG } from "@/lib/prng";
import {
  Archetype,
  CustomHeroConfig,
  DhakaAreaId,
  EventChoice,
  EventPhase,
  GameEvent,
  GameMode,
  Language,
  MutatorId,
  PocketItemId,
  ResourceDelta,
  Resources,
  ScheduledChain,
} from "@/types/game";

export function getCustomHeroResources(custom: CustomHeroConfig): Resources {
  return {
    wallet: 8000 + custom.walletPoints * 2500, // 8,000 .. 20,500
    energy: 55 + custom.energyPoints * 8, // 55% .. 95%
    peace: 55 + custom.peacePoints * 8, // 55% .. 95%
    streetSmarts: 45 + custom.smartsPoints * 9, // 45% .. 90%
  };
}

export function getPhaseForDay(day: number): EventPhase {
  const modDay = ((day - 1) % 30) + 1;
  if (modDay <= 10) return "early";
  if (modDay <= 20) return "mid";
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

export function getDaysUntilNextBoss(
  day: number,
  isEndless = false
): number | null {
  if (isEndless) {
    const nextTen = Math.ceil((day + 1) / 10) * 10;
    const diff = nextTen - day;
    return diff > 0 && diff <= 3 ? diff : null;
  }
  const bosses = [10, 20, 30];
  for (const b of bosses) {
    if (b > day && b - day <= 3) {
      return b - day;
    }
  }
  return null;
}

export function getPitstopOffers(
  owned: PocketItemId[],
  rng: SeededRNG
): PocketItemId[] {
  const available = POCKET_ITEMS.filter((it) => !owned.includes(it.id));
  const pool = available.length >= 3 ? available : POCKET_ITEMS;
  return rng
    .shuffle(pool)
    .slice(0, 3)
    .map((i) => i.id);
}

export function pickNextEvent(
  day: number,
  usedEventIds: Set<string>,
  scheduledChains: ScheduledChain[],
  archetype: Archetype,
  rng: SeededRNG,
  mutators: MutatorId[] = [],
  mode: GameMode = "standard",
  extraCommunityEvents: GameEvent[] = [],
  routeArea?: DhakaAreaId
): { event: GameEvent; consumedChainId?: string } {
  const allEvents =
    extraCommunityEvents.length > 0 ? [...extraCommunityEvents, ...EVENTS] : EVENTS;
  // 1. Guaranteed Milestone & Boss Days (Day 10, 15, 20, 25, 30 — and every 10th day in Endless!)
  if (day > 30 && day % 10 === 0) {
    const endlessBossId = day % 20 === 0 ? "boss_day20_crisis" : "boss_day10_rent";
    const endlessBoss = EVENTS.find((e) => e.id === endlessBossId);
    if (endlessBoss) return { event: endlessBoss };
  }
  const bossEvent = EVENTS.find(
    (e) => e.bossDay === day && !usedEventIds.has(e.id)
  );
  if (bossEvent) {
    return { event: bossEvent };
  }

  // 2. Due Consequential Story Chains
  const dueChain = scheduledChains.find(
    (c) => c.triggerDay <= day && !usedEventIds.has(c.eventId)
  );
  if (dueChain) {
    const chainEvent = EVENTS.find((e) => e.id === dueChain.eventId);
    if (chainEvent) {
      return { event: chainEvent, consumedChainId: dueChain.eventId };
    }
  }

  // Helper: in Story/Daily/Sprint, strictly filter out other characters' exclusive/career cards!
  // In Free Run ("free"), ALL 150 cards from every role are unlocked!
  const isAllowedForMode = (e: GameEvent): boolean => {
    if (mode === "free") return true;
    const owner = e.exclusiveTo ?? e.archetypeBias;
    if (!owner) return true; // Universal Dhaka card
    return owner === archetype.id;
  };

  // 3. Regular Phase Pool
  const phase = getPhaseForDay(day);
  const phasePool = allEvents.filter(
    (e) =>
      !e.isChainOnly &&
      !e.isBoss &&
      e.phase === phase &&
      !usedEventIds.has(e.id) &&
      isAllowedForMode(e)
  );

  const fallbackPool = allEvents.filter(
    (e) =>
      !e.isChainOnly &&
      !e.isBoss &&
      !usedEventIds.has(e.id) &&
      isAllowedForMode(e)
  );

  const recycledPool = allEvents.filter(
    (e) => !e.isChainOnly && !e.isBoss && isAllowedForMode(e)
  );

  const pool =
    phasePool.length > 0
      ? phasePool
      : fallbackPool.length > 0
      ? fallbackPool
      : recycledPool;

  const chosen = rng.weightedPick(pool, (ev) => {
    let w = 1.0;
    const owner = ev.exclusiveTo ?? ev.archetypeBias;
    if (mode !== "free" && owner === archetype.id) w *= 3.8;
    if (mutators.includes("monsoon") && ev.category === "weather") w *= 2.5;
    if (routeArea) {
      w *= DHAKA_AREA_MAP[routeArea].favoredCategories[ev.category] ?? 1;
    }
    return w;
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

export function getGambleWinChance(
  choice: EventChoice,
  resources: Resources,
  archetype: Archetype
): number {
  if (!choice.gamble) return 1;
  let chance = choice.gamble.chance;
  if (choice.gamble.smartsBonus && resources.streetSmarts >= 60) {
    chance += 0.15;
  }
  if (archetype.id === "puran_dhaka") {
    chance += 0.15;
  }
  // Panic Penalty: below 25% Mental Peace drops gamble odds by -15%
  if (resources.peace < 25) {
    chance -= 0.15;
  }
  return Math.min(0.92, Math.max(0.1, chance));
}

export function getDailyUpkeep(
  day: number,
  mode: GameMode
): { wallet: number; energy: number; peace: number } {
  const wallet = mode === "sprint" ? 100 : day > 20 ? 200 : 150;
  return { wallet, energy: 2, peace: 1 };
}

export function applyChoiceDelta(params: {
  current: Resources;
  event: GameEvent;
  choice: EventChoice;
  archetype: Archetype;
  items: PocketItemId[];
  flowActive: boolean;
  mutators?: MutatorId[];
  day?: number;
  mode?: GameMode;
  rng: SeededRNG;
  lang: Language;
}): {
  nextResources: Resources;
  appliedDelta: ResourceDelta;
  outcomeText: string;
  perkNote?: string;
  upkeepNote?: string;
  gambleResult?: "lucky" | "busted";
  consumedItem?: PocketItemId;
  itemSavedNote?: string;
  triggeredChain?: { eventId: string; delayDays: number };
} {
  const {
    current,
    event,
    choice,
    archetype,
    items,
    flowActive,
    mutators = [],
    day = 1,
    mode = "standard",
    rng,
    lang,
  } = params;
  const t = UI_STRINGS[lang];
  const bnChoice =
    lang === "bn" ? EVENTS_BN[event.id]?.choices[choice.id] : undefined;

  let baseDelta: ResourceDelta = choice.delta;
  let outcomeText = bnChoice?.outcome ?? choice.outcome;
  let gambleResult: "lucky" | "busted" | undefined;
  let triggeredChain = choice.triggersChain;

  // Roll Press-Your-Luck Gamble if present
  if (choice.gamble) {
    const winChance = getGambleWinChance(choice, current, archetype);
    const wonRoll = rng.next() < winChance;
    gambleResult = wonRoll ? "lucky" : "busted";
    baseDelta = wonRoll ? choice.gamble.successDelta : choice.gamble.failDelta;
    outcomeText = wonRoll
      ? bnChoice?.successOutcome ?? choice.gamble.successOutcome
      : bnChoice?.failOutcome ?? choice.gamble.failOutcome;
    if (wonRoll && choice.gamble.successTriggersChain) {
      triggeredChain = choice.gamble.successTriggersChain;
    } else if (!wonRoll && choice.gamble.failTriggersChain) {
      triggeredChain = choice.gamble.failTriggersChain;
    }
  }

  let wallet = baseDelta.wallet ?? 0;
  let energy = baseDelta.energy ?? 0;
  let peace = baseDelta.peace ?? 0;
  let streetSmarts = baseDelta.streetSmarts ?? 0;

  const notes: string[] = [];

  // Burnout Spiral: below 25% Energy drains extra -4% Peace every turn
  if (current.energy < 25) {
    peace -= 4;
    notes.push(
      lang === "bn"
        ? "ক্লান্তি সর্পিল: -৪% শান্তি"
        : "Burnout Spiral: -4% Peace"
    );
  }

  // Archetype Passives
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
    if (reduced) notes.push(t.perkNotes.ironStomach);
  }

  if (
    archetype.id === "corporate" &&
    (event.category === "commute" || event.category === "work")
  ) {
    peace -= 2;
    notes.push(t.perkNotes.corporateDrain);
  }

  if (
    archetype.id === "puran_dhaka" &&
    (event.category === "social" || event.category === "food")
  ) {
    peace += 5;
    if (wallet < 0) {
      wallet = Math.round(wallet * 1.2);
    }
    notes.push(lang === "bn" ? "নবাবি মেজাজ: +৫% শান্তি" : "Nawab's Charm: +5% Peace");
  }

  // Sajjad (BCS): -3% Peace on relatives/social drama
  if (archetype.id === "bcs" && event.category === "social") {
    peace -= 3;
    notes.push(lang === "bn" ? "আত্মীয়দের চাপ: -৩% শান্তি" : "Relatives Pressure: -3% Peace");
  }

  // Dr. Mim (Doctor): Immune to street-food Energy hits; -3% Energy on work shifts
  if (archetype.id === "doctor") {
    if (choice.isStreetFood && energy < 0) {
      energy = 0;
      notes.push(lang === "bn" ? "মেডিকেল ইমিউনিটি: এনার্জি অক্ষত" : "Medical Immunity: 0 Energy hit");
    }
    if (event.category === "work") {
      energy -= 3;
      notes.push(lang === "bn" ? "ওয়ার্ড ক্লান্তি: -৩% এনার্জি" : "Ward Fatigue: -3% Energy");
    }
  }

  // Kamal (Rider): -50% Commute cost + ৳150 side-tip; -৳200 weather bike upkeep
  if (archetype.id === "rider") {
    if (event.category === "commute") {
      if (wallet < 0) wallet = Math.round(wallet * 0.5);
      wallet += 150;
      notes.push(lang === "bn" ? "শর্টকাট মাস্টার: +৳১৫০ টিপ" : "Shortcut Master: +৳150 tip");
    }
    if (event.category === "weather") {
      wallet -= 200;
      notes.push(lang === "bn" ? "বাইক খরচ: -৳২০০" : "Bike Upkeep: -৳200");
    }
  }

  // Farhana (Creator): +5% Peace & 35% chance for +৳1,200 Brand Collab on Social/Food; -3% Peace on hits
  if (archetype.id === "creator") {
    if (event.category === "social" || event.category === "food") {
      peace += 5;
      if (rng.next() < 0.35) {
        wallet += 1200;
        notes.push(lang === "bn" ? "ব্র্যান্ড কোলাব: +৳১,২০০!" : "Brand Collab: +৳1,200!");
      }
    } else if (wallet <= -800 || peace < 0) {
      peace -= 3;
    }
  }

  // Arnob (Founder): +25% on all cash gains; -৳250 daily burn rate
  if (archetype.id === "founder") {
    if (wallet > 0) {
      wallet = Math.round(wallet * 1.25);
      notes.push(lang === "bn" ? "হাই-রোলার: +২৫% আয়" : "High-Roller: +25% cash");
    }
    wallet -= 250;
    notes.push(lang === "bn" ? "বার্ন রেট: -৳২৫০" : "Burn Rate: -৳250");
  }

  // Rony (Tong Philosopher): +10% Peace on Social/Adda; Smoke Tax (-৳150 & -2% Energy) on Work/stressed turns
  if (archetype.id === "rony") {
    if (event.category === "social") {
      peace += 10;
      notes.push(lang === "bn" ? "টং নেটওয়ার্ক: +১০% শান্তি" : "Tong Intel: +10% Peace");
    }
    if (event.category === "work" || peace < 0) {
      wallet -= 150;
      energy -= 2;
      notes.push(lang === "bn" ? "সিগারেট খরচ: -৳১৫০" : "Smoke Tax: -৳150");
    }
  }

  // Kabir (Banani Nightlife): +10% Peace on Social/Food; +25% Social cash cost & -5% Energy on Commute
  if (archetype.id === "kabir") {
    if (event.category === "social" || event.category === "food") {
      peace += 10;
      if (event.category === "social" && wallet < 0) {
        wallet = Math.round(wallet * 1.25);
      }
      notes.push(lang === "bn" ? "ভিআইপি কানেকশন: +১০% শান্তি" : "VIP Connections: +10% Peace");
    }
    if (event.category === "commute") {
      energy -= 5;
      notes.push(lang === "bn" ? "হ্যাংওভার ক্লান্তি: -৫% এনার্জি" : "Hangover Drain: -5% Energy");
    }
  }

  // Zayan (Returning Expat): +৳1,200 consulting bonus on Work; +30% Tourist Tax on scams/commute/food!
  if (archetype.id === "expat") {
    if (event.category === "work") {
      wallet += 1200;
      notes.push(lang === "bn" ? "বিদেশি কনসাল্টিং: +৳১,২০০" : "Foreign Consulting: +৳1,200");
    }
    if (
      wallet < 0 &&
      (event.category === "scam" || event.category === "commute" || event.category === "food")
    ) {
      wallet = Math.round(wallet * 1.3);
      notes.push(lang === "bn" ? "ট্যুরিস্ট ট্যাক্স: +৩০% খরচ" : "Tourist Tax: +30% cost");
    }
  }

  // Sadia (Food Vlogger): Food cards give +8% Energy & 40% chance for +৳1,000 sponsor tip; -4% Energy on commute/weather
  if (archetype.id === "vlogger") {
    if (event.category === "food") {
      energy += 8;
      if (rng.next() < 0.4) {
        wallet += 1000;
        notes.push(lang === "bn" ? "স্পন্সরড ফুড বাইট: +৳১,০০০!" : "Sponsored Bite: +৳1,000!");
      } else {
        notes.push(lang === "bn" ? "ফুড ভ্লগার এনার্জি: +৮%" : "Foodie Boost: +8% Energy");
      }
    }
    if (event.category === "commute" || event.category === "weather") {
      energy -= 4;
      notes.push(lang === "bn" ? "ফুড কোমা: -৪% এনার্জি" : "Food Coma: -4% Energy");
    }
  }

  // Street Smarts Passive
  if (current.streetSmarts >= 60 && choice.isHaggleOrScamLoss && wallet < 0) {
    wallet = Math.round(wallet * 0.75);
    notes.push(t.perkNotes.streetSmartsSave);
  }

  // Dhaka Flow Streak Buff
  if (flowActive) {
    if (wallet > 0) {
      wallet = Math.round(wallet * 1.15);
      notes.push(lang === "bn" ? "ঢাকাইয়া ফ্লো: +১৫% ক্যাশ" : "Dhaka Flow: +15% cash");
    } else if (peace < 0) {
      peace = Math.round(peace * 0.8);
    }
  }

  // Hardcore Mutators & Escalating Endless Inflation (Days 31+)
  if (day > 30 && wallet < 0) {
    const cycle = Math.floor((day - 1) / 10) - 2; // 1 for Days 31-40, 2 for 41-50...
    const endlessFactor = 1 + cycle * 0.1;
    wallet = Math.round(wallet * endlessFactor);
    notes.push(
      lang === "bn"
        ? `এন্ডলেস মুদ্রাস্ফীতি +${toBengaliDigits(cycle * 10)}%`
        : `Endless Inflation +${cycle * 10}%`
    );
  }
  if (mutators.includes("inflation") && wallet < 0) {
    wallet = Math.round(wallet * 1.2);
    notes.push(lang === "bn" ? "মূল্যস্ফীতি +২০%" : "Inflation +20%");
  }
  if (
    mutators.includes("monsoon") &&
    (event.category === "weather" || event.category === "commute")
  ) {
    energy -= 3;
    notes.push(lang === "bn" ? "ভরা বর্ষা: -৩% এনার্জি" : "Peak Monsoon: -3% Energy");
  }

  // Passive Pocket Items
  if (items.includes("rapid_pass") && event.category === "commute" && wallet < 0) {
    wallet = Math.round(wallet * 0.5);
    notes.push(lang === "bn" ? "র‍্যাপিড পাস: -৫০% ভাড়া" : "Rapid Pass: -50% fare");
  }
  if (items.includes("umbrella") && event.category === "weather") {
    if (wallet < 0) wallet = Math.round(wallet * 0.5);
    if (energy < 0) energy = Math.round(energy * 0.5);
    notes.push(lang === "bn" ? "ঢাকার ছাতা: বৃষ্টিতে ৫০% রক্ষা" : "Dhaka Umbrella: -50% monsoon hit");
  }

  if (
    items.includes("power_bank") &&
    (event.category === "commute" ||
      event.category === "work" ||
      event.category === "weather") &&
    peace < 0
  ) {
    peace = Math.round(peace * 0.6);
    notes.push(lang === "bn" ? "পাওয়ার ব্যাংক: -৪০% স্ট্রেস" : "Power Bank: -40% stress");
  }

  if (
    items.includes("n95_mask") &&
    (event.category === "weather" || event.category === "commute") &&
    energy < 0
  ) {
    energy = Math.round(energy * 0.55);
    notes.push(lang === "bn" ? "এন৯৫ মাস্ক: -৪৫% ক্লান্তি" : "N95 Mask: -45% fatigue");
  }

  const nextResources: Resources = {
    wallet: Math.max(0, current.wallet + wallet),
    energy: Math.max(0, Math.min(100, current.energy + energy)),
    peace: Math.max(0, Math.min(100, current.peace + peace)),
    streetSmarts: Math.max(0, Math.min(100, current.streetSmarts + streetSmarts)),
  };

  // Clutch Auto-Save Consumable Items!
  let consumedItem: PocketItemId | undefined;
  let itemSavedNote: string | undefined;

  if (nextResources.energy <= 0 && items.includes("orsaline")) {
    nextResources.energy = 22;
    consumedItem = "orsaline";
    itemSavedNote =
      lang === "bn"
        ? "ওরস্যালাইন আপনাকে বাঁচিয়ে দিল! (+২২% এনার্জি)"
        : "Orsaline-N clutched your survival! (+22% Energy)";
  } else if (
    (nextResources.wallet <= 0 || nextResources.peace <= 0) &&
    items.includes("boro_bhai")
  ) {
    consumedItem = "boro_bhai";
    if (nextResources.wallet <= 0) {
      nextResources.wallet = 1800;
      itemSavedNote =
        lang === "bn"
          ? "বড় ভাই রেফারেন্সে ৳১,৮০০ ব্যাকআপ মিলল!"
          : "Boro Bhai Card bailed you out! (+৳1,800)";
    } else {
      nextResources.peace = 22;
      itemSavedNote =
        lang === "bn"
          ? "বড় ভাই কল করে ঝামেলা মিটিয়ে দিলেন! (+২২% শান্তি)"
          : "Boro Bhai Card calmed the crisis! (+22% Peace)";
    }
  }

  const appliedDelta: ResourceDelta = {
    wallet: nextResources.wallet - current.wallet,
    energy: nextResources.energy - current.energy,
    peace: nextResources.peace - current.peace,
    streetSmarts: nextResources.streetSmarts - current.streetSmarts,
  };

  return {
    nextResources,
    appliedDelta,
    outcomeText,
    perkNote: notes.length > 0 ? notes.join(" · ") : undefined,
    gambleResult,
    consumedItem,
    itemSavedNote,
    triggeredChain,
  };
}

export function checkDefeatReason(
  resources: Resources,
  lang: Language = "en"
): string | null {
  const t = UI_STRINGS[lang];
  if (resources.wallet <= 0) return t.defeatReasons.wallet;
  if (resources.energy <= 0) return t.defeatReasons.energy;
  if (resources.peace <= 0) return t.defeatReasons.peace;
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

export function computePersonalityAndBlood(params: {
  won: boolean;
  scamsDodged: number;
  finalResources: Resources;
  gamblesWon: number;
  lang: Language;
}): { personalityRoast: string; bloodGroup: string } {
  const { won, scamsDodged, finalResources, gamblesWon, lang } = params;

  if (!won && finalResources.wallet <= 0) {
    return {
      personalityRoast:
        lang === "bn"
          ? "পকেটে ৳০, তবু মানসম্মান আর কাচ্চির সাথে আপস নেই!"
          : "৳0 in the wallet, still refused to downgrade from kacchi.",
      bloodGroup: "Broke-",
    };
  }
  if (!won && finalResources.energy <= 0) {
    return {
      personalityRoast:
        lang === "bn"
          ? "৯৮% টং-এর চা আর ২% ঘুম নিয়ে চলার ফল!"
          : "Ran on 98% tong cha and 2% sleep until the engine quit.",
      bloodGroup: "Napa+",
    };
  }
  if (!won) {
    return {
      personalityRoast:
        lang === "bn"
          ? "ফার্মগেট জ্যামে মেজাজ হারিয়ে রাতের কোচের টিকিট কাটা!"
          : "Lost it in Farmgate traffic and booked a midnight coach home.",
      bloodGroup: "Rage+",
    };
  }
  if (scamsDodged >= 4) {
    return {
      personalityRoast:
        lang === "bn"
          ? "সার্টিফাইড স্ক্যাম-ধ্বংসকারী · বিকাশ প্রতারকদের দুঃস্বপ্ন!"
          : "Certified Scam-Destroyer · Nightmare of every fake 017 caller.",
      bloodGroup: "Smart+",
    };
  }
  if (gamblesWon >= 2) {
    return {
      personalityRoast:
        lang === "bn"
          ? "কোনো প্ল্যানিং নেই—শুধু কপাল আর সাহসে ঢাকা জয়!"
          : "Zero financial planning—survived Dhaka on pure luck and vibes.",
      bloodGroup: "Luck+",
    };
  }
  if (finalResources.wallet >= 14000) {
    return {
      personalityRoast:
        lang === "bn"
          ? "গুলশান লেভেল বাজেটিং · মাসশেষেও পকেটে কড়কড়ে নোট!"
          : "Elite Dhaka budgeting · Still holding crisp notes on Day 30.",
      bloodGroup: "Taka+",
    };
  }
  if (finalResources.wallet < 2000) {
    return {
      personalityRoast:
        lang === "bn"
          ? "শেষ কটা টাকা আর দোয়ার জোরে ৩০ তারিখ ছুঁয়ে ফেলেছেন!"
          : "Crossed Day 30 on dal-bhat, prayers, and pocket change.",
      bloodGroup: "Cha+",
    };
  }
  return {
    personalityRoast:
      lang === "bn"
        ? "৯৮% চা-চালিত · জ্যাম আর বৃষ্টিতেও অদম্য খাঁটি ঢাকাইয়া!"
        : "98% Cha-Powered · Unshakeable through rain, gridlock & rent.",
    bloodGroup: "Kacchi+",
  };
}

export function evaluateStickers(params: {
  existing: string[];
  won: boolean;
  day: number;
  mode: GameMode;
  finalResources: Resources;
  scamsDodged: number;
  gamblesWon: number;
  chainsSeen: number;
  ateStreetFoodOrOrsaline: boolean;
  triggeredFlow: boolean;
}): string[] {
  const earned = new Set<string>();
  const {
    existing,
    won,
    day,
    mode,
    finalResources,
    scamsDodged,
    gamblesWon,
    chainsSeen,
    ateStreetFoodOrOrsaline,
    triggeredFlow,
  } = params;

  if (won) earned.add("first_survivor");
  if (scamsDodged >= 4) earned.add("scam_buster");
  if (!won && finalResources.wallet <= 0 && day < 10) earned.add("broke_week_one");
  if (won && finalResources.wallet >= 15000) earned.add("gulshan_whale");
  if (won && finalResources.wallet < 1000) earned.add("clutch_taka");
  if (won && mode === "sprint") earned.add("sprint_champ");
  if (mode === "daily") earned.add("daily_warrior");
  if (gamblesWon >= 2) earned.add("lucky_gambler");
  if (won && ateStreetFoodOrOrsaline) earned.add("singara_immortal");
  if (!won && finalResources.peace <= 0) earned.add("night_coach");
  if (chainsSeen >= 2) earned.add("story_weaver");
  if (triggeredFlow) earned.add("flow_master");

  return [...earned].filter((id) => !existing.includes(id));
}
