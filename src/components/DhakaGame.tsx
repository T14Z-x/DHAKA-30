"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArchetypeSelect } from "@/components/ArchetypeSelect";
import { DhakaNewsTicker } from "@/components/DhakaNewsTicker";
import {
  DhakaPhoneInterrupt,
  PhoneInterruptKind,
} from "@/components/DhakaPhoneInterrupt";
import { EventCard } from "@/components/EventCard";
import { HudBar } from "@/components/HudBar";
import { IntroTrailerModal } from "@/components/IntroTrailerModal";
import { IntroV2Modal } from "@/components/IntroV2Modal";
import { MiniGameCard, MiniGameResult } from "@/components/MiniGameCard";
import { PitstopShop } from "@/components/PitstopShop";
import { QuestsThemesModal } from "@/components/QuestsThemesModal";
import { RouteSelect } from "@/components/RouteSelect";
import { ScorecardModal } from "@/components/ScorecardModal";
import { StickerBookModal } from "@/components/StickerBookModal";
import { SubmitCardModal } from "@/components/SubmitCardModal";
import { ARCHETYPE_MAP } from "@/data/archetypes";
import {
  DHAKA_AREAS,
  DHAKA_AREA_MAP,
  getChoiceCommunityPercent,
} from "@/data/dhakaAreas";
import { NPC_ENCOUNTER_BY_DAY } from "@/data/eventsPack6";
import { EVENTS } from "@/data/events";
import { EVENTS_BN } from "@/data/eventsBn";
import { UI_STRINGS } from "@/data/i18n";
import { POCKET_ITEM_MAP } from "@/data/items";
import { evaluateDailyQuests } from "@/data/questsAndThemes";
import { evaluateSecretEnding } from "@/data/secretEndings";
import {
  applyChoiceDelta,
  checkDefeatReason,
  computePersonalityAndBlood,
  computeRankAndHighlight,
  evaluateStickers,
  getCustomHeroResources,
  getPitstopOffers,
  getStartDay,
  getStartingResources,
  isChoiceUnlocked,
  pickNextEvent,
} from "@/lib/gameEngine";
import {
  DEFAULT_PROFILE,
  loadCommunityCards,
  loadProfile,
  saveProfile,
  updateDailyStreak,
} from "@/lib/persistence";
import { computeSurvivalGrade } from "@/lib/scorecardCanvas";
import { getTodayDateSeed, SeededRNG } from "@/lib/prng";
import { soundEngine } from "@/lib/sound";
import {
  ArchetypeId,
  CustomHeroConfig,
  DayTileType,
  DhakaAreaId,
  EventChoice,
  GameEvent,
  GameMode,
  KarmaMemory,
  Language,
  MiniGameType,
  MutatorId,
  OutcomeFeedback,
  PlayerProfile,
  PocketItemId,
  ResourceDelta,
  Resources,
  RivalryChallenge,
  RunHighlight,
  RunSummary,
  ScheduledChain,
  SpendingBreakdown,
  SpendingBucket,
  UiThemeId,
} from "@/types/game";

type ScreenState =
  | "menu"
  | "route"
  | "playing"
  | "minigame"
  | "phone"
  | "pitstop"
  | "summary";

function createEmptySpending(): SpendingBreakdown {
  return {
    food: 0,
    commute: 0,
    housing: 0,
    scam: 0,
    social: 0,
    other: 0,
  };
}

function categoryToSpendingBucket(
  category: GameEvent["category"]
): SpendingBucket {
  if (
    category === "food" ||
    category === "commute" ||
    category === "housing" ||
    category === "scam" ||
    category === "social"
  ) {
    return category;
  }
  return "other";
}

function getPhoneInterruptForDay(
  day: number,
  mode: GameMode,
  isEndless: boolean,
  rng: SeededRNG
): PhoneInterruptKind | null {
  if (isEndless && day > 30) {
    if (day % 7 === 0) {
      const kinds: PhoneInterruptKind[] = [
        "ammu_call",
        "scam_call",
        "messenger_kacchi",
      ];
      return kinds[Math.floor(rng.next() * kinds.length)];
    }
    return null;
  }
  if (mode === "sprint") {
    if (day === 25) return rng.next() < 0.5 ? "scam_call" : "ammu_call";
    return null;
  }
  if (day === 7) return rng.next() < 0.5 ? "ammu_call" : "messenger_kacchi";
  if (day === 18) return rng.next() < 0.55 ? "scam_call" : "messenger_kacchi";
  return null;
}

function buildKarmaFlashbackEvent(
  memory: KarmaMemory,
  lang: Language
): GameEvent {
  return {
    id: `karma_flashback_${memory.day}`,
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    location: lang === "bn" ? "ঢাকা কর্মফল এক্সপ্রেস" : "Dhaka Karma Express",
    title:
      lang === "bn"
        ? `⚡ দিন ${memory.day}-এর কথা মনে আছে?`
        : `⚡ REMEMBER DAY ${memory.day}?`,
    description:
      lang === "bn"
        ? `দিন ${memory.day}-এ আপনি "${memory.labelBn}" বেছে নিয়েছিলেন। আজ রাস্তায় সেই মানুষটিই আপনাকে চিনে ফেলেছে—হাতে গরম কাচ্চির প্যাকেট আর ৳১,৫০০ উপহার!`
        : `Back on Day ${memory.day} you chose "${memory.labelEn}". Today that exact person spots you in Dhaka—holding hot Kacchi and ৳1,500 as a thank-you!`,
    choices: [
      {
        id: "karma_accept",
        label:
          lang === "bn"
            ? "হাসিমুখে গিফট ও কাচ্চি নিন! (+৳১,৫০০)"
            : "Accept the gift & Kacchi happily! (+৳1,500)",
        delta: { wallet: 1500, energy: 15, peace: 15, streetSmarts: 5 },
        outcome:
          lang === "bn"
            ? "ভালো কাজের ফল ঢাকায় কখনো বৃথা যায় না! পেট আর পকেট দুই-ই ভরল!"
            : "Good Dhaka karma always comes back! Wallet and stomach both full!",
      },
      {
        id: "karma_humble",
        label:
          lang === "bn"
            ? "টাকা ফিরিয়ে শুধু এক কাপ চা খান (+২৫% শান্তি)"
            : "Decline cash, share tea & blessings (+25% Peace)",
        delta: { energy: 15, peace: 25, streetSmarts: 10 },
        outcome:
          lang === "bn"
            ? "এক কাপ মালাই চা আর মন ভরা দোয়া—ঢাকার সবচেয়ে বড় সম্পদ!"
            : "One cup of Malai Cha and pure blessings—priceless Dhaka energy!",
      },
    ],
  };
}

const TOTAL_DAYS = 30;

const ALL_MINIGAMES: MiniGameType[] = [
  "bus_jump",
  "mosquito_swat",
  "rickshaw_haggle",
  "desco_punch",
  "cha_pour",
  "spot_scam",
  "road_cross",
  "eid_ticket",
  "traffic_dodge",
  "bazar_haggle",
];

function getMiniGameForDay(
  day: number,
  mode: GameMode,
  isEndless: boolean,
  rng: SeededRNG
): MiniGameType | null {
  if (isEndless && day > 30) {
    if (day % 5 === 3) {
      return ALL_MINIGAMES[Math.floor(day / 5) % ALL_MINIGAMES.length];
    }
    return null;
  }
  if (mode === "sprint") {
    if (day === 23) return "eid_ticket";
    if (day === 26) return "traffic_dodge";
    if (day === 28) return "bazar_haggle";
    return null;
  }
  const miniGameDays = [4, 8, 12, 16, 21, 24, 28];
  const slotIdx = miniGameDays.indexOf(day);
  if (slotIdx === -1) return null;
  // Deterministic per-run shuffle across all 10 Dhaka mini-games
  const pickIdx = (slotIdx + Math.floor(rng.next() * ALL_MINIGAMES.length)) % ALL_MINIGAMES.length;
  return ALL_MINIGAMES[pickIdx];
}

export function DhakaGame({
  introVariant = "v2",
}: {
  introVariant?: "v1" | "v2";
}) {
  const [screen, setScreen] = useState<ScreenState>("menu");
  const [lang, setLang] = useState<Language>("bn");
  const [selectedMode, setSelectedMode] = useState<GameMode>("standard");
  const [selectedArchetypeId, setSelectedArchetypeId] =
    useState<ArchetypeId>("bachelor");
  const [customHero, setCustomHero] = useState<CustomHeroConfig>({
    name: "ঢাকা হিরো",
    avatar: {
      hairStyle: "messy",
      eyewear: "glasses",
      outfitColor: "#F59E0B",
      skinTone: "#DFB18B",
    },
    perkSourceId: "bachelor",
    walletPoints: 3,
    energyPoints: 2,
    peacePoints: 2,
    smartsPoints: 3,
  });
  const [activeMutators, setActiveMutators] = useState<MutatorId[]>([]);
  const [dateSeed] = useState<string>(() => getTodayDateSeed());
  const [muted, setMuted] = useState<boolean>(false);
  const [ambienceOn, setAmbienceOn] = useState<boolean>(false);
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [showStickers, setShowStickers] = useState<boolean>(false);

  // Active Run State
  const [day, setDay] = useState<number>(1);
  const [isEndless, setIsEndless] = useState<boolean>(false);
  const [resources, setResources] = useState<Resources>({
    wallet: 9500,
    energy: 90,
    peace: 70,
    streetSmarts: 55,
  });
  const [maxWallet, setMaxWallet] = useState<number>(20000);
  const [pocketItems, setPocketItems] = useState<PocketItemId[]>([]);
  const [pitstopOffers, setPitstopOffers] = useState<PocketItemId[]>([]);
  const [activeMiniGame, setActiveMiniGame] = useState<MiniGameType | null>(null);
  const [activePhoneInterrupt, setActivePhoneInterrupt] =
    useState<PhoneInterruptKind | null>(null);
  const [miniGameOutcome, setMiniGameOutcome] = useState<MiniGameResult | null>(null);
  const [newsHeadlines, setNewsHeadlines] = useState<string[]>([]);
  const [flowDaysLeft, setFlowDaysLeft] = useState<number>(0);
  const [quip, setQuip] = useState<string | null>(null);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [outcome, setOutcome] = useState<OutcomeFeedback | null>(null);
  const [lastDelta, setLastDelta] = useState<ResourceDelta | null>(null);
  const [deltaKey, setDeltaKey] = useState<number>(0);
  const [summary, setSummary] = useState<RunSummary | null>(null);
  const [rivalry, setRivalry] = useState<RivalryChallenge | null>(null);
  const [showQuests, setShowQuests] = useState<boolean>(false);
  const [showSubmitCard, setShowSubmitCard] = useState<boolean>(false);
  const [showTrailer, setShowTrailer] = useState<boolean>(false);
  const [communityCards, setCommunityCards] = useState<GameEvent[]>([]);
  const [routeOffers, setRouteOffers] = useState<DhakaAreaId[]>([]);

  // Mutable refs for deterministic run tracking
  const rngRef = useRef<SeededRNG>(new SeededRNG("init"));
  const routeAreaRef = useRef<DhakaAreaId | null>(null);
  const lastRouteChoiceDayRef = useRef<number>(0);
  const pendingNpcEventsRef = useRef<string[]>([]);
  const usedEventsRef = useRef<Set<string>>(new Set());
  const chainsRef = useRef<ScheduledChain[]>([]);
  const scamsDodgedRef = useRef<number>(0);
  const miniGamesWonRef = useRef<number>(0);
  const gamblesWonRef = useRef<number>(0);
  const chainsSeenRef = useRef<number>(0);
  const ateStreetFoodOrOrsalineRef = useRef<boolean>(false);
  const triggeredFlowRef = useRef<boolean>(false);
  const smartStreakRef = useRef<number>(0);
  const dayLogRef = useRef<DayTileType[]>([]);
  const highlightsRef = useRef<RunHighlight[]>([]);
  const startingWalletRef = useRef<number>(9500);
  const biggestWinRef = useRef<number>(0);
  const biggestLossRef = useRef<number>(0);
  const spendingRef = useRef<SpendingBreakdown>(createEmptySpending());
  const foodTurnsRef = useRef<number>(0);
  const karmaMemoryRef = useRef<KarmaMemory | null>(null);
  const karmaTriggeredRef = useRef<boolean>(false);
  const peakWalletRef = useRef<number>(0);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingNextStateRef = useRef<{
    nextResources: Resources;
    nextDay: number;
    defeatReason: string | null;
    completedBossDay?: 10 | 15 | 20 | 25 | 30;
  } | null>(null);

  // Load localStorage profile + community cards + parse ?beat=Name-Day-Cash-Grade rivalry challenge on mount
  useEffect(() => {
    setProfile(loadProfile());
    setCommunityCards(loadCommunityCards());
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const beat = params.get("beat");
      if (
        !beat &&
        !window.localStorage.getItem(
          introVariant === "v2" ? "dhaka30_intro_seen_v2" : "dhaka30_intro_seen_v1"
        )
      ) {
        setShowTrailer(true);
      }
      if (beat) {
        const parts = beat.split("-");
        if (parts.length >= 3) {
          const challengerName = decodeURIComponent(parts[0]).slice(0, 16);
          const targetDay = Number(parts[1]) || 30;
          const targetWallet = Number(parts[2]) || 0;
          const targetGrade = parts[3] || "A";
          setRivalry({
            challengerName,
            targetDay,
            targetWallet,
            targetGrade,
          });
          setSelectedMode("daily");
        }
      }
    }
  }, [introVariant]);

  const effectiveArchetypeId: ArchetypeId =
    selectedMode === "free" ? customHero.perkSourceId : selectedArchetypeId;
  const archetype = ARCHETYPE_MAP[effectiveArchetypeId];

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

  const handleToggleAmbience = useCallback(() => {
    const next = soundEngine.toggleAmbience();
    setAmbienceOn(next);
  }, []);

  const handleToggleMutator = useCallback((id: MutatorId) => {
    soundEngine.playClick();
    setActiveMutators((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  }, []);

  const pickQuip = useCallback(
    (kind: "good" | "bad" | "scamDodged" | "boss", activeLang: Language) => {
      const list = UI_STRINGS[activeLang].hudQuips[kind];
      const chosen = list[Math.floor(Math.random() * list.length)];
      setQuip(chosen);
    },
    []
  );

  const pushNews = useCallback((headline: string) => {
    setNewsHeadlines((prev) => [headline, ...prev].slice(0, 5));
  }, []);

  const recordSpending = useCallback(
    (bucket: SpendingBucket, amountSpent: number) => {
      if (amountSpent <= 0) return;
      spendingRef.current[bucket] += amountSpent;
    },
    []
  );

  const dealCardForDay = useCallback(
    (targetDay: number, activeArchId: ArchetypeId, endlessFlag = isEndless) => {
      const needsRouteChoice =
        targetDay % 10 === 1 && lastRouteChoiceDayRef.current !== targetDay;
      if (needsRouteChoice) {
        setRouteOffers(
          rngRef.current
            .shuffle(DHAKA_AREAS)
            .slice(0, 3)
            .map((area) => area.id)
        );
        setCurrentEvent(null);
        setOutcome(null);
        setScreen("route");
        return;
      }

      const scheduledNpcId = NPC_ENCOUNTER_BY_DAY[targetDay];
      if (
        scheduledNpcId &&
        !usedEventsRef.current.has(scheduledNpcId) &&
        !pendingNpcEventsRef.current.includes(scheduledNpcId)
      ) {
        pendingNpcEventsRef.current.push(scheduledNpcId);
      }

      const phoneInterrupt = getPhoneInterruptForDay(
        targetDay,
        selectedMode,
        endlessFlag,
        rngRef.current
      );
      if (phoneInterrupt) {
        setActivePhoneInterrupt(phoneInterrupt);
        setActiveMiniGame(null);
        setMiniGameOutcome(null);
        setCurrentEvent(null);
        setOutcome(null);
        setScreen("phone");
        soundEngine.playDangerAlert();
        return;
      }

      const miniGame = getMiniGameForDay(
        targetDay,
        selectedMode,
        endlessFlag,
        rngRef.current
      );
      if (miniGame) {
        setActiveMiniGame(miniGame);
        setActivePhoneInterrupt(null);
        setMiniGameOutcome(null);
        setCurrentEvent(null);
        setOutcome(null);
        setScreen("minigame");
        soundEngine.playDangerAlert();
        return;
      }

      // Karma Flashback: 5-8 days after an early positive move, reward the player!
      const karmaMem = karmaMemoryRef.current;
      const isBossDay = targetDay === 10 || targetDay === 20 || targetDay === 30;
      if (
        karmaMem &&
        !karmaTriggeredRef.current &&
        !isBossDay &&
        targetDay >= karmaMem.day + 5 &&
        targetDay <= karmaMem.day + 8
      ) {
        karmaTriggeredRef.current = true;
        const flashbackEvent = buildKarmaFlashbackEvent(karmaMem, lang);
        setActiveMiniGame(null);
        setActivePhoneInterrupt(null);
        setMiniGameOutcome(null);
        setCurrentEvent(flashbackEvent);
        setOutcome(null);
        setScreen("playing");
        soundEngine.playCashGain();
        pushNews(
          lang === "bn"
            ? `কর্মফল: দিন ${karmaMem.day}-এর ভালো কাজের পুরস্কার আজ হাতেনাতে মিলল!`
            : `KARMA: A kind move from Day ${karmaMem.day} just came back to bless a Dhaka local!`
        );
        return;
      }

      const activeArch = ARCHETYPE_MAP[activeArchId];
      const hasDueStoryChain = chainsRef.current.some(
        (chain) =>
          chain.triggerDay <= targetDay &&
          !usedEventsRef.current.has(chain.eventId)
      );
      const forcedNpcId = pendingNpcEventsRef.current[0];
      const forcedNpcEvent =
        forcedNpcId &&
        !hasDueStoryChain &&
        !usedEventsRef.current.has(forcedNpcId)
          ? EVENTS.find((event) => event.id === forcedNpcId)
          : undefined;
      const { event, consumedChainId } = forcedNpcEvent
        ? { event: forcedNpcEvent }
        : pickNextEvent(
            targetDay,
            usedEventsRef.current,
            chainsRef.current,
            activeArch,
            rngRef.current,
            activeMutators,
            selectedMode,
            communityCards,
            routeAreaRef.current ?? undefined
          );

      if (forcedNpcEvent) {
        pendingNpcEventsRef.current.shift();
      }
      usedEventsRef.current.add(event.id);
      if (consumedChainId) {
        chainsRef.current = chainsRef.current.filter(
          (c) => c.eventId !== consumedChainId
        );
        chainsSeenRef.current += 1;
      }

      setActiveMiniGame(null);
      setActivePhoneInterrupt(null);
      setMiniGameOutcome(null);
      setCurrentEvent(event);
      setOutcome(null);
      setScreen("playing");

      if (event.isBoss) {
        pickQuip("boss", lang);
        soundEngine.playDangerAlert();
      } else if (event.isDanger) {
        soundEngine.playDangerAlert();
      } else {
        soundEngine.playCardDeal();
      }
    },
    [activeMutators, communityCards, isEndless, lang, pickQuip, pushNews, selectedMode]
  );

  const startRun = useCallback(() => {
    const activeId =
      selectedMode === "free" ? customHero.perkSourceId : selectedArchetypeId;
    if (selectedMode !== "free") {
      if (activeId === "puran_dhaka" && !profile.unlockedSecretHero) return;
      if (activeId === "expat" && !profile.unlockedExpat) return;
      if (activeId === "vlogger" && !profile.unlockedVlogger) return;
    }
    clearAdvanceTimer();
    const arch = ARCHETYPE_MAP[activeId];
    const startDay = getStartDay(selectedMode);
    const startRes =
      selectedMode === "free"
        ? getCustomHeroResources(customHero)
        : getStartingResources(arch, selectedMode);

    const seed =
      selectedMode === "daily"
        ? `dhaka30-daily-${dateSeed}`
        : `dhaka30-${selectedMode}-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;

    rngRef.current = new SeededRNG(seed);
    routeAreaRef.current = null;
    lastRouteChoiceDayRef.current = 0;
    pendingNpcEventsRef.current = [];
    setRouteOffers([]);
    usedEventsRef.current = new Set();
    chainsRef.current = [];
    scamsDodgedRef.current = 0;
    miniGamesWonRef.current = 0;
    gamblesWonRef.current = 0;
    chainsSeenRef.current = 0;
    ateStreetFoodOrOrsalineRef.current = false;
    triggeredFlowRef.current = false;
    smartStreakRef.current = 0;
    dayLogRef.current = [];
    highlightsRef.current = [];
    startingWalletRef.current = startRes.wallet;
    biggestWinRef.current = 0;
    biggestLossRef.current = 0;
    peakWalletRef.current = startRes.wallet;
    spendingRef.current = createEmptySpending();
    foodTurnsRef.current = 0;
    karmaMemoryRef.current = null;
    karmaTriggeredRef.current = false;
    pendingNextStateRef.current = null;

    setDay(startDay);
    setIsEndless(false);
    setResources(startRes);
    setPocketItems(activeId === "doctor" ? ["orsaline"] : []);
    setActivePhoneInterrupt(null);
    setNewsHeadlines([]);
    setFlowDaysLeft(0);
    setQuip(null);
    setMaxWallet(Math.max(startRes.wallet, selectedMode === "sprint" ? 6000 : 20000));
    setLastDelta(null);
    setDeltaKey(0);
    setSummary(null);
    setScreen("playing");

    dealCardForDay(startDay, activeId, false);
  }, [
    clearAdvanceTimer,
    customHero,
    dateSeed,
    dealCardForDay,
    profile.unlockedExpat,
    profile.unlockedSecretHero,
    profile.unlockedVlogger,
    selectedArchetypeId,
    selectedMode,
  ]);

  const handleChooseRoute = useCallback(
    (areaId: DhakaAreaId) => {
      if (screen !== "route" || !routeOffers.includes(areaId)) return;
      soundEngine.playClick();
      routeAreaRef.current = areaId;
      lastRouteChoiceDayRef.current = day;
      setRouteOffers([]);
      dealCardForDay(day, effectiveArchetypeId, isEndless);
    },
    [day, dealCardForDay, effectiveArchetypeId, isEndless, routeOffers, screen]
  );

  const finishRun = useCallback(
    (won: boolean, finalDay: number, finalResources: Resources, defeatReason: string | null) => {
      clearAdvanceTimer();
      const arch = ARCHETYPE_MAP[effectiveArchetypeId];
      const { rankTitle, causeOrHighlight } = computeRankAndHighlight({
        won,
        day: finalDay,
        mode: selectedMode,
        finalResources,
        defeatReason,
        scamsDodged: scamsDodgedRef.current,
        lang,
      });

      const currentProfile = loadProfile();
      let updatedProfile: PlayerProfile = {
        ...currentProfile,
        totalRuns: currentProfile.totalRuns + 1,
        totalWins: currentProfile.totalWins + (won ? 1 : 0),
        bestWallet: Math.max(currentProfile.bestWallet, finalResources.wallet),
        bestEndlessDay: isEndless
          ? Math.max(currentProfile.bestEndlessDay, finalDay)
          : currentProfile.bestEndlessDay,
      };

      if (selectedMode === "daily") {
        updatedProfile = updateDailyStreak(updatedProfile, dateSeed);
      }

      const newlyUnlockedStickers = evaluateStickers({
        existing: updatedProfile.unlockedStickers,
        won,
        day: finalDay,
        mode: selectedMode,
        finalResources,
        scamsDodged: scamsDodgedRef.current,
        gamblesWon: gamblesWonRef.current,
        chainsSeen: chainsSeenRef.current,
        ateStreetFoodOrOrsaline: ateStreetFoodOrOrsalineRef.current,
        triggeredFlow: triggeredFlowRef.current,
      });

      const alreadyToday =
        updatedProfile.completedQuestDate === dateSeed
          ? updatedProfile.completedTodayQuestIds ?? []
          : [];
      const newlyDoneQuests = evaluateDailyQuests({
        dateSeed,
        alreadyCompletedToday: alreadyToday,
        daysSurvived: won && !isEndless ? TOTAL_DAYS : finalDay,
        scamsDodged: scamsDodgedRef.current,
        miniGamesWon: miniGamesWonRef.current,
        finalWallet: finalResources.wallet,
        mutatorsCount: activeMutators.length,
        won,
      });
      const nextCompletedToday = [...alreadyToday, ...newlyDoneQuests];
      const nextTotalQuests =
        (updatedProfile.totalQuestsCompleted ?? 0) + newlyDoneQuests.length;

      const unlockedExpat =
        Boolean(updatedProfile.unlockedExpat) ||
        nextTotalQuests >= 1 ||
        finalDay >= 15;
      const unlockedVlogger =
        Boolean(updatedProfile.unlockedVlogger) ||
        nextTotalQuests >= 2 ||
        won;
      const newlyUnlockedHero =
        (won && !updatedProfile.unlockedSecretHero) ||
        (unlockedExpat && !updatedProfile.unlockedExpat) ||
        (unlockedVlogger && !updatedProfile.unlockedVlogger);

      const prevMastered = updatedProfile.masteredHeroes ?? [];
      const nextMastered =
        won && !prevMastered.includes(arch.id)
          ? [...prevMastered, arch.id]
          : prevMastered;

      const summaryDraft = {
        won,
        isEndless,
        daysSurvived: won && !isEndless ? TOTAL_DAYS : finalDay,
        finalResources,
        isGoldFoil: won && activeMutators.length > 0,
      } as RunSummary;
      const { grade: runGrade } = computeSurvivalGrade(summaryDraft);

      const heroDisplay =
        selectedMode === "free"
          ? customHero.name.trim() || "Custom Hero"
          : UI_STRINGS[lang].archetypes[arch.id].characterName;

      const nextHall = [
        ...(updatedProfile.hallOfFame ?? []),
        {
          id: `${Date.now()}`,
          date: dateSeed,
          heroName: heroDisplay,
          archetypeId: arch.id,
          daysSurvived: won && !isEndless ? TOTAL_DAYS : finalDay,
          wallet: finalResources.wallet,
          grade: runGrade,
          won,
          area: updatedProfile.dhakaArea ?? "mirpur",
        },
      ]
        .sort((a, b) => b.daysSurvived - a.daysSurvived || b.wallet - a.wallet)
        .slice(0, 5);

      const secretEndingId = evaluateSecretEnding({
        won,
        day: finalDay,
        mode: selectedMode,
        finalResources,
        scamsDodged: scamsDodgedRef.current,
        gamblesWon: gamblesWonRef.current,
        foodTurns: foodTurnsRef.current,
        karmaTriggered: karmaTriggeredRef.current,
        mutatorsCount: activeMutators.length,
      });
      const prevEndings = updatedProfile.unlockedEndings ?? [];
      const newlyUnlockedEnding =
        Boolean(secretEndingId) && !prevEndings.includes(secretEndingId!);
      const nextEndings =
        secretEndingId && newlyUnlockedEnding
          ? [...prevEndings, secretEndingId]
          : prevEndings;

      updatedProfile = {
        ...updatedProfile,
        unlockedStickers: [
          ...updatedProfile.unlockedStickers,
          ...newlyUnlockedStickers,
        ],
        unlockedEndings: nextEndings,
        unlockedSecretHero: updatedProfile.unlockedSecretHero || won,
        unlockedExpat,
        unlockedVlogger,
        completedQuestDate: dateSeed,
        completedTodayQuestIds: nextCompletedToday,
        totalQuestsCompleted: nextTotalQuests,
        masteredHeroes: nextMastered,
        hallOfFame: nextHall,
      };

      saveProfile(updatedProfile);
      setProfile(updatedProfile);

      const { personalityRoast, bloodGroup } = computePersonalityAndBlood({
        won,
        scamsDodged: scamsDodgedRef.current,
        finalResources,
        gamblesWon: gamblesWonRef.current,
        lang,
      });

      const topHighlights = [...highlightsRef.current]
        .sort((a, b) => b.priority - a.priority || a.day - b.day)
        .slice(0, 3)
        .sort((a, b) => a.day - b.day);

      setSummary({
        won,
        isEndless,
        daysSurvived: won && !isEndless ? TOTAL_DAYS : finalDay,
        startDay: getStartDay(selectedMode),
        totalDays: TOTAL_DAYS,
        archetype: arch,
        mode: selectedMode,
        dateSeed: selectedMode === "daily" ? dateSeed : undefined,
        startingWallet: startingWalletRef.current,
        biggestWin: biggestWinRef.current,
        biggestLoss: biggestLossRef.current,
        finalResources,
        rankTitle,
        causeOrHighlight,
        personalityRoast,
        bloodGroup,
        highlights: topHighlights,
        scamsDodged: scamsDodgedRef.current,
        peakWallet: peakWalletRef.current,
        dayLog: [...dayLogRef.current],
        newlyUnlockedStickers,
        newlyUnlockedHero,
        dailyStreak: updatedProfile.dailyStreak,
        activeMutators: [...activeMutators],
        isGoldFoil: won && activeMutators.length > 0,
        customHero: selectedMode === "free" ? customHero : undefined,
        beatChallenger: rivalry,
        dhakaArea: updatedProfile.dhakaArea ?? "mirpur",
        secretEndingId,
        newlyUnlockedEnding,
        spending: { ...spendingRef.current },
      });
      setScreen("summary");

      if (won) {
        soundEngine.playVictory();
      } else {
        soundEngine.playGameOver();
      }
    },
    [activeMutators, clearAdvanceTimer, customHero, dateSeed, effectiveArchetypeId, isEndless, lang, rivalry, selectedMode]
  );

  const advanceToNextDay = useCallback(() => {
    clearAdvanceTimer();
    const pending = pendingNextStateRef.current;
    if (!pending) return;
    pendingNextStateRef.current = null;

    const { nextResources, nextDay, defeatReason, completedBossDay } = pending;

    if (defeatReason) {
      finishRun(false, day, nextResources, defeatReason);
      return;
    }

    if (!isEndless && nextDay > TOTAL_DAYS) {
      finishRun(true, TOTAL_DAYS, nextResources, null);
      return;
    }

    // Open New Market Pitstop after clearing Day 10, Day 20, or every 10th Endless Boss!
    const isEndlessBossClear = isEndless && day > 30 && day % 10 === 0;
    if (
      (completedBossDay === 10 || completedBossDay === 20 || isEndlessBossClear) &&
      !activeMutators.includes("no_pitstop")
    ) {
      setDay(nextDay);
      setPitstopOffers(getPitstopOffers(pocketItems, rngRef.current));
      setScreen("pitstop");
      soundEngine.playCardDeal();
      return;
    }

    setDay(nextDay);
    setFlowDaysLeft((prev) => Math.max(0, prev - 1));
    dealCardForDay(nextDay, effectiveArchetypeId);
  }, [activeMutators, clearAdvanceTimer, day, dealCardForDay, effectiveArchetypeId, finishRun, isEndless, pocketItems]);

  const handleContinueEndless = useCallback(() => {
    soundEngine.playCashGain();
    setIsEndless(true);
    setSummary(null);
    setDay(31);
    setScreen("playing");
    dealCardForDay(31, effectiveArchetypeId, true);
  }, [dealCardForDay, effectiveArchetypeId]);

  const handlePitstopBuy = useCallback(
    (itemId: PocketItemId) => {
      const item = POCKET_ITEM_MAP[itemId];
      if (!item || pocketItems.includes(itemId) || pocketItems.length >= 3) return;
      if (resources.wallet < item.cost) return;

      soundEngine.playCashGain();
      setResources((prev) => ({ ...prev, wallet: prev.wallet - item.cost }));
      setPocketItems((prev) => [...prev, itemId]);
      setScreen("playing");
      dealCardForDay(day, effectiveArchetypeId);
    },
    [day, dealCardForDay, effectiveArchetypeId, pocketItems, resources.wallet]
  );

  const handlePitstopSkip = useCallback(() => {
    soundEngine.playClick();
    setScreen("playing");
    dealCardForDay(day, effectiveArchetypeId);
  }, [day, dealCardForDay, effectiveArchetypeId]);

  const handleUsePocketItem = useCallback(
    (itemId: PocketItemId) => {
      if (screen !== "playing" || outcome || !pocketItems.includes(itemId)) return;

      if (itemId === "orsaline") {
        soundEngine.playCashGain();
        const nextEnergy = Math.min(100, resources.energy + 25);
        const gained = nextEnergy - resources.energy;
        setResources((prev) => ({ ...prev, energy: nextEnergy }));
        setPocketItems((prev) => prev.filter((id) => id !== "orsaline"));
        setLastDelta({ energy: gained });
        setDeltaKey((k) => k + 1);
        ateStreetFoodOrOrsalineRef.current = true;
        pickQuip("good", lang);
        return;
      }

      if (itemId === "malai_cha") {
        soundEngine.playCashGain();
        const nextPeace = Math.min(100, resources.peace + 25);
        const nextEnergy = Math.min(100, resources.energy + 10);
        setResources((prev) => ({
          ...prev,
          peace: nextPeace,
          energy: nextEnergy,
        }));
        setPocketItems((prev) => prev.filter((id) => id !== "malai_cha"));
        setLastDelta({
          peace: nextPeace - resources.peace,
          energy: nextEnergy - resources.energy,
        });
        setDeltaKey((k) => k + 1);
        pickQuip("good", lang);
        return;
      }

      if (itemId === "boro_bhai" && currentEvent) {
        soundEngine.playCashGain();
        const nextPeace = Math.min(100, resources.peace + 10);
        const nextRes: Resources = { ...resources, peace: nextPeace };
        setResources(nextRes);
        setPocketItems((prev) => prev.filter((id) => id !== "boro_bhai"));
        setLastDelta({ peace: nextPeace - resources.peace });
        setDeltaKey((k) => k + 1);
        if (currentEvent.category === "scam") {
          scamsDodgedRef.current += 1;
        }
        dayLogRef.current.push("safe");
        setOutcome({
          choiceLabel: lang === "bn" ? "বড় ভাই রেফারেন্স" : "Boro Bhai Card",
          punchline:
            lang === "bn"
              ? "বড় ভাই এক কলেই পুরো ঝামেলা মিটিয়ে দিলেন! জিরো ক্ষতি!"
              : "One phone call from Boro Bhai cleared the entire crisis with zero loss!",
          appliedDelta: { peace: nextPeace - resources.peace },
        });
        pendingNextStateRef.current = {
          nextResources: nextRes,
          nextDay: day + 1,
          defeatReason: null,
          completedBossDay: currentEvent.bossDay,
        };
        clearAdvanceTimer();
        advanceTimerRef.current = setTimeout(() => {
          advanceToNextDay();
        }, 2800);
      }
    },
    [
      advanceToNextDay,
      clearAdvanceTimer,
      currentEvent,
      day,
      lang,
      outcome,
      pickQuip,
      pocketItems,
      resources,
      screen,
    ]
  );

  const handleMiniGameComplete = useCallback(
    (result: MiniGameResult) => {
      const d = result.delta;
      const nextResources: Resources = {
        wallet: Math.max(0, resources.wallet + (d.wallet ?? 0)),
        energy: Math.max(0, Math.min(100, resources.energy + (d.energy ?? 0))),
        peace: Math.max(0, Math.min(100, resources.peace + (d.peace ?? 0))),
        streetSmarts: Math.max(
          0,
          Math.min(100, resources.streetSmarts + (d.streetSmarts ?? 0))
        ),
      };

      const appliedDelta: ResourceDelta = {
        wallet: nextResources.wallet - resources.wallet,
        energy: nextResources.energy - resources.energy,
        peace: nextResources.peace - resources.peace,
        streetSmarts: nextResources.streetSmarts - resources.streetSmarts,
      };

      if (result.isScamDodged) {
        scamsDodgedRef.current += 1;
      }
      if (result.won) {
        miniGamesWonRef.current += 1;
      }
      if ((appliedDelta.wallet ?? 0) > biggestWinRef.current) {
        biggestWinRef.current = appliedDelta.wallet ?? 0;
      }
      if ((appliedDelta.wallet ?? 0) < 0 && Math.abs(appliedDelta.wallet ?? 0) > biggestLossRef.current) {
        biggestLossRef.current = Math.abs(appliedDelta.wallet ?? 0);
      }
      if ((appliedDelta.wallet ?? 0) < 0) {
        const bucket: SpendingBucket =
          activePhoneInterrupt === "scam_call"
            ? "scam"
            : activePhoneInterrupt === "messenger_kacchi"
            ? "food"
            : "other";
        recordSpending(bucket, Math.abs(appliedDelta.wallet ?? 0));
      }
      if (activePhoneInterrupt) {
        pushNews(
          lang === "bn"
            ? `ফোন অ্যালার্ট: ${result.punchline}`
            : `PHONE ALERT: ${result.punchline}`
        );
      }
      highlightsRef.current.push({
        day,
        text: result.punchline,
        priority: result.won ? 3 : 4,
      });
      if (nextResources.wallet > peakWalletRef.current) {
        peakWalletRef.current = nextResources.wallet;
      }

      pickQuip(result.won ? "good" : "bad", lang);

      const defeatReason = checkDefeatReason(nextResources, lang);
      dayLogRef.current.push(
        defeatReason
          ? "dead"
          : result.isScamDodged
          ? "scam_dodged"
          : result.won
          ? "safe"
          : "hit"
      );

      setResources(nextResources);
      setMaxWallet((prev) => Math.max(prev, nextResources.wallet));
      setLastDelta(appliedDelta);
      setDeltaKey((k) => k + 1);
      setMiniGameOutcome(result);

      pendingNextStateRef.current = {
        nextResources,
        nextDay: day + 1,
        defeatReason,
      };

      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        advanceToNextDay();
      }, 3200);
    },
    [activePhoneInterrupt, advanceToNextDay, clearAdvanceTimer, day, lang, pickQuip, pushNews, recordSpending, resources]
  );

  const handlePanicTimeout = useCallback(() => {
    if (!currentEvent || outcome) return;
    soundEngine.playCashLoss();

    const totalWalletLoss = 1500;
    const nextResources: Resources = {
      wallet: Math.max(0, resources.wallet - totalWalletLoss),
      energy: Math.max(0, resources.energy - 10),
      peace: Math.max(0, resources.peace - 14),
      streetSmarts: resources.streetSmarts,
    };

    // Check Orsaline / Boro Bhai clutch auto-save even on panic timeout
    let nextItems = pocketItems;
    let itemSavedNote: string | undefined;
    if (nextResources.energy <= 0 && nextItems.includes("orsaline")) {
      nextResources.energy = 22;
      nextItems = nextItems.filter((id) => id !== "orsaline");
      itemSavedNote =
        lang === "bn"
          ? "ওরস্যালাইন আপনাকে বাঁচিয়ে দিল! (+২২% এনার্জি)"
          : "Orsaline-N clutched your survival! (+22% Energy)";
    } else if (
      (nextResources.wallet <= 0 || nextResources.peace <= 0) &&
      nextItems.includes("boro_bhai")
    ) {
      nextItems = nextItems.filter((id) => id !== "boro_bhai");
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
    if (nextItems !== pocketItems) setPocketItems(nextItems);

    const appliedDelta: ResourceDelta = {
      wallet: nextResources.wallet - resources.wallet,
      energy: nextResources.energy - resources.energy,
      peace: nextResources.peace - resources.peace,
      streetSmarts: 0,
    };

    smartStreakRef.current = 0;
    pickQuip("bad", lang);

    const defeatReason = checkDefeatReason(nextResources, lang);
    dayLogRef.current.push(defeatReason ? "dead" : "hit");

    setResources(nextResources);
    setLastDelta(appliedDelta);
    setDeltaKey((k) => k + 1);

    setOutcome({
      choiceLabel: lang === "bn" ? "সময় শেষ!" : "TIME OUT!",
      punchline:
        lang === "bn"
          ? "৮ সেকেন্ডে সিদ্ধান্ত নিতে না পেরে প্যানিকে বড় ক্ষতি হলো!"
          : "Froze under pressure! Hesitating in Dhaka cost you dearly!",
      appliedDelta,
      gambleResult: "busted",
      itemSavedNote,
    });

    pendingNextStateRef.current = {
      nextResources,
      nextDay: day + 1,
      defeatReason,
      completedBossDay: currentEvent.bossDay,
    };

    clearAdvanceTimer();
    advanceTimerRef.current = setTimeout(() => {
      advanceToNextDay();
    }, 3200);
  }, [
    advanceToNextDay,
    clearAdvanceTimer,
    currentEvent,
    day,
    lang,
    outcome,
    pickQuip,
    pocketItems,
    resources,
  ]);

  const handleSelectChoice = useCallback(
    (choice: EventChoice) => {
      if (!currentEvent || outcome) return;

      const arch = ARCHETYPE_MAP[effectiveArchetypeId];
      const check = isChoiceUnlocked(choice, resources, arch, lang);
      if (!check.unlocked) return;

      const {
        nextResources,
        appliedDelta,
        outcomeText,
        perkNote,
        upkeepNote,
        gambleResult,
        consumedItem,
        itemSavedNote,
        triggeredChain,
      } = applyChoiceDelta({
        current: resources,
        event: currentEvent,
        choice,
        archetype: arch,
        items: pocketItems,
        flowActive: flowDaysLeft > 0,
        mutators: activeMutators,
        day,
        mode: selectedMode,
        rng: rngRef.current,
        lang,
      });

      // Update pocket items (consume clutch item or grant reward item)
      let nextItems = pocketItems;
      if (consumedItem) {
        nextItems = nextItems.filter((id) => id !== consumedItem);
        if (consumedItem === "orsaline") {
          ateStreetFoodOrOrsalineRef.current = true;
        }
      }
      if (
        choice.grantsItem &&
        !nextItems.includes(choice.grantsItem) &&
        nextItems.length < 3
      ) {
        nextItems = [...nextItems, choice.grantsItem];
      }
      if (nextItems !== pocketItems) {
        setPocketItems(nextItems);
      }

      if (choice.isStreetFood) {
        ateStreetFoodOrOrsalineRef.current = true;
      }

      // Track scam dodges, gamble wins, Dhaka Flow streak & peak wallet
      const dodgedScam =
        currentEvent.category === "scam" && (appliedDelta.wallet ?? 0) >= 0;
      if (dodgedScam) {
        scamsDodgedRef.current += 1;
      }
      if (gambleResult === "lucky") {
        gamblesWonRef.current += 1;
      }
      if (nextResources.wallet > peakWalletRef.current) {
        peakWalletRef.current = nextResources.wallet;
      }
      if ((appliedDelta.wallet ?? 0) > biggestWinRef.current) {
        biggestWinRef.current = appliedDelta.wallet ?? 0;
      }
      if ((appliedDelta.wallet ?? 0) < 0 && Math.abs(appliedDelta.wallet ?? 0) > biggestLossRef.current) {
        biggestLossRef.current = Math.abs(appliedDelta.wallet ?? 0);
      }
      if ((appliedDelta.wallet ?? 0) < 0) {
        recordSpending(
          categoryToSpendingBucket(currentEvent.category),
          Math.abs(appliedDelta.wallet ?? 0)
        );
      }
      if (currentEvent.category === "food" || choice.isStreetFood) {
        foodTurnsRef.current += 1;
      }

      // Record an early kind/smart move for the Dhaka Karma Flashback 5-8 days later
      if (
        !karmaMemoryRef.current &&
        day <= 16 &&
        !currentEvent.isBoss &&
        !currentEvent.isChainOnly &&
        ((appliedDelta.peace ?? 0) >= 8 || dodgedScam)
      ) {
        const bnCh = EVENTS_BN[currentEvent.id]?.choices[choice.id];
        karmaMemoryRef.current = {
          day,
          labelEn: choice.label,
          labelBn: bnCh?.label ?? choice.label,
        };
      }

      // Push reactive Breaking News headline for Living Dhaka News Ticker
      if (dodgedScam) {
        pushNews(
          lang === "bn"
            ? "ব্রেকিং: ভুয়া স্ক্যামারকে লাইভ ধরাশায়ী করলেন এক ঢাকাইয়া!"
            : "BREAKING: Local Dhaka survivor outsmarts scammer live!"
        );
      } else if ((appliedDelta.wallet ?? 0) >= 1500) {
        pushNews(
          lang === "bn"
            ? `অর্থনীতি: এক দিনেই +৳${(appliedDelta.wallet ?? 0).toLocaleString("en-IN")} কামাই—এলাকায় শোরগোল!`
            : `ECONOMY: Sudden +৳${(appliedDelta.wallet ?? 0).toLocaleString("en-IN")} hustle payday shakes Dhaka!`
        );
      } else if ((appliedDelta.wallet ?? 0) <= -1500) {
        pushNews(
          lang === "bn"
            ? `খরচ অ্যালার্ট: এক ধাক্কায় ৳${Math.abs(appliedDelta.wallet ?? 0).toLocaleString("en-IN")} গায়েব—মাস শেষ নিয়ে উদ্বেগ!`
            : `BUDGET ALERT: ৳${Math.abs(appliedDelta.wallet ?? 0).toLocaleString("en-IN")} vanished in one Dhaka crisis!`
        );
      } else if (nextResources.wallet > 0 && nextResources.wallet < 1200) {
        pushNews(
          lang === "bn"
            ? `জরুরি: পকেটে মাত্র ৳${nextResources.wallet.toLocaleString("en-IN")}—ডাল-ভাত জোগাড়ই এখন মিশন!`
            : `URGENT: Down to ৳${nextResources.wallet.toLocaleString("en-IN")}—extreme Dhaka survival mode!`
        );
      }

      // Record memorable Run Highlights for the viral end-of-run card!
      if (itemSavedNote) {
        highlightsRef.current.push({ day, text: itemSavedNote, priority: 5 });
      } else if (
        currentEvent.isBoss ||
        currentEvent.isChainOnly ||
        gambleResult === "lucky" ||
        (appliedDelta.wallet ?? 0) >= 2500 ||
        (appliedDelta.wallet ?? 0) <= -1500
      ) {
        highlightsRef.current.push({
          day,
          text: outcomeText,
          priority: currentEvent.isBoss || currentEvent.isChainOnly ? 4 : 3,
        });
      } else if (dodgedScam) {
        highlightsRef.current.push({ day, text: outcomeText, priority: 3 });
      }

      // Dhaka Flow streak counter
      const isStrongTurn =
        dodgedScam ||
        gambleResult === "lucky" ||
        (appliedDelta.wallet ?? 0) > 0 ||
        ((appliedDelta.peace ?? 0) >= 6 && (appliedDelta.wallet ?? 0) >= -200);

      if (isStrongTurn) {
        smartStreakRef.current += 1;
        if (smartStreakRef.current >= 3 && flowDaysLeft === 0) {
          setFlowDaysLeft(2);
          triggeredFlowRef.current = true;
          smartStreakRef.current = 0;
        }
      } else if ((appliedDelta.wallet ?? 0) <= -1000 || gambleResult === "busted") {
        smartStreakRef.current = 0;
      }

      // Schedule consequential story chain
      if (triggeredChain) {
        chainsRef.current.push({
          eventId: triggeredChain.eventId,
          triggerDay: day + triggeredChain.delayDays,
        });
      }

      // Reactive HUD Quip + Audio
      const walletChange = appliedDelta.wallet ?? 0;
      const netMood = (appliedDelta.energy ?? 0) + (appliedDelta.peace ?? 0);
      if (dodgedScam) {
        pickQuip("scamDodged", lang);
        soundEngine.playCashGain();
      } else if (walletChange > 0 || gambleResult === "lucky" || (walletChange === 0 && netMood > 0)) {
        pickQuip("good", lang);
        soundEngine.playCashGain();
      } else if (walletChange <= -1000 || gambleResult === "busted" || netMood < -10) {
        pickQuip("bad", lang);
        soundEngine.playCashLoss();
      } else {
        soundEngine.playClick();
      }

      const defeatReason = checkDefeatReason(nextResources, lang);

      // Record Wordle-style Day Tile
      let tile: DayTileType = "safe";
      if (defeatReason) tile = "dead";
      else if (currentEvent.isBoss) tile = "boss";
      else if (currentEvent.isChainOnly) tile = "chain";
      else if (dodgedScam) tile = "scam_dodged";
      else if (walletChange <= -1200 || gambleResult === "busted" || netMood <= -14)
        tile = "hit";
      dayLogRef.current.push(tile);

      const bnChoice =
        lang === "bn"
          ? EVENTS_BN[currentEvent.id]?.choices[choice.id]
          : undefined;

      setResources(nextResources);
      setMaxWallet((prev) => Math.max(prev, nextResources.wallet));
      setLastDelta(appliedDelta);
      setDeltaKey((k) => k + 1);

      const showCommunityStat = Boolean(
        currentEvent.isDanger || currentEvent.isBoss || choice.gamble
      );

      setOutcome({
        choiceLabel: bnChoice?.label ?? choice.label,
        choiceId: choice.id,
        communityPercent: showCommunityStat
          ? getChoiceCommunityPercent(
              currentEvent.id,
              choice.id,
              currentEvent.choices.length,
              dateSeed
            )
          : undefined,
        punchline: outcomeText,
        appliedDelta,
        perkNote,
        upkeepNote,
        gambleResult,
        itemSavedNote,
      });

      pendingNextStateRef.current = {
        nextResources,
        nextDay: day + 1,
        defeatReason,
        completedBossDay: currentEvent.bossDay,
      };

      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        advanceToNextDay();
      }, 3200);
    },
    [
      activeMutators,
      advanceToNextDay,
      clearAdvanceTimer,
      currentEvent,
      dateSeed,
      day,
      flowDaysLeft,
      lang,
      outcome,
      pickQuip,
      pocketItems,
      pushNews,
      recordSpending,
      resources,
      selectedArchetypeId,
    ]
  );

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, [clearAdvanceTimer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showStickers) {
        if (e.key === "Escape") setShowStickers(false);
        return;
      }

      if (screen === "menu") {
        if (e.key === "Enter") {
          e.preventDefault();
          startRun();
        }
        return;
      }

      if (screen === "route") {
        const routeIndex = ["1", "2", "3"].indexOf(e.key);
        const areaId = routeOffers[routeIndex];
        if (areaId) {
          e.preventDefault();
          handleChooseRoute(areaId);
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
  }, [
    advanceToNextDay,
    currentEvent,
    handleChooseRoute,
    handleSelectChoice,
    outcome,
    routeOffers,
    screen,
    showStickers,
    startRun,
  ]);

  const handleQuitToMenu = useCallback(() => {
    clearAdvanceTimer();
    pendingNextStateRef.current = null;
    soundEngine.playClick();
    setScreen("menu");
  }, [clearAdvanceTimer]);

  const handleSelectTheme = useCallback((theme: UiThemeId) => {
    soundEngine.playClick();
    setProfile((prev) => {
      const next = { ...prev, selectedTheme: theme };
      saveProfile(next);
      return next;
    });
  }, []);

  const handleSelectArea = useCallback((area: DhakaAreaId) => {
    soundEngine.playClick();
    setProfile((prev) => {
      const next = { ...prev, dhakaArea: area };
      saveProfile(next);
      return next;
    });
  }, []);

  const themeClass =
    profile.selectedTheme === "rickshaw"
      ? "theme-rickshaw"
      : profile.selectedTheme === "neon_rain"
      ? "theme-neon-rain"
      : profile.selectedTheme === "newsprint"
      ? "theme-newsprint"
      : "";

  return (
    <main
      className={`h-[100dvh] w-full overflow-hidden bg-[#09090B] comic-halftone text-zinc-50 flex flex-col ${themeClass} ${
        lang === "bn" ? "font-bangla" : "font-sans"
      }`}
    >
      {/* Active Friend Rivalry Challenge Banner (?beat=...) */}
      {rivalry && screen !== "summary" && (
        <div className="w-full bg-amber-400 text-zinc-950 px-3 py-1 text-center font-display text-[11px] font-black uppercase tracking-wide shrink-0 border-b-2 border-zinc-950">
          ⚔️{" "}
          {lang === "bn"
            ? `চ্যালেঞ্জ: ${rivalry.challengerName}-কে হারান (দিন ${rivalry.targetDay} · ৳${rivalry.targetWallet.toLocaleString("en-IN")} · গ্রেড ${rivalry.targetGrade})`
            : `CHALLENGE: BEAT ${rivalry.challengerName.toUpperCase()} (DAY ${rivalry.targetDay} · ৳${rivalry.targetWallet.toLocaleString("en-IN")} · GRADE ${rivalry.targetGrade})`}
        </div>
      )}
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
          customHero={customHero}
          onChangeCustomHero={setCustomHero}
          activeMutators={activeMutators}
          onToggleMutator={handleToggleMutator}
          dateSeed={dateSeed}
          lang={lang}
          onToggleLang={handleToggleLang}
          muted={muted}
          onToggleMute={handleToggleMute}
          ambienceOn={ambienceOn}
          onToggleAmbience={handleToggleAmbience}
          profile={profile}
          onSelectArea={handleSelectArea}
          onOpenStickers={() => {
            soundEngine.playClick();
            setShowStickers(true);
          }}
          onOpenQuests={() => {
            soundEngine.playClick();
            setShowQuests(true);
          }}
          onOpenSubmitCard={() => {
            soundEngine.playClick();
            setShowSubmitCard(true);
          }}
          onOpenTrailer={() => {
            soundEngine.playClick();
            setShowTrailer(true);
          }}
          onStart={startRun}
        />
      )}

      {(screen === "route" ||
        screen === "playing" ||
        screen === "minigame" ||
        screen === "phone" ||
        screen === "pitstop") && (
        <HudBar
          day={day}
          totalDays={TOTAL_DAYS}
          isEndless={isEndless}
          mode={selectedMode}
          dateSeed={selectedMode === "daily" ? dateSeed : undefined}
          archetypeId={effectiveArchetypeId}
          customHero={selectedMode === "free" ? customHero : undefined}
          lang={lang}
          onToggleLang={handleToggleLang}
          resources={resources}
          maxWallet={maxWallet}
          lastDelta={lastDelta}
          deltaKey={deltaKey}
          pocketItems={pocketItems}
          flowDaysLeft={flowDaysLeft}
          quip={quip}
          muted={muted}
          onToggleMute={handleToggleMute}
          ambienceOn={ambienceOn}
          onToggleAmbience={handleToggleAmbience}
          onUseItem={handleUsePocketItem}
          canUseActiveItems={screen === "playing" && !outcome}
          onQuit={handleQuitToMenu}
        />
      )}

      {screen === "route" && (
        <RouteSelect
          day={day}
          offers={routeOffers.map((areaId) => DHAKA_AREA_MAP[areaId])}
          lang={lang}
          onChoose={handleChooseRoute}
        />
      )}

      {screen === "playing" && currentEvent && (
        <EventCard
          event={currentEvent}
          day={day}
          lang={lang}
          resources={resources}
          archetype={archetype}
          outcome={outcome}
          onSelectChoice={handleSelectChoice}
          onPanicTimeout={handlePanicTimeout}
          onAdvanceOutcome={advanceToNextDay}
        />
      )}

      {screen === "minigame" && activeMiniGame && !miniGameOutcome && (
        <MiniGameCard
          type={activeMiniGame}
          day={day}
          lang={lang}
          onComplete={handleMiniGameComplete}
        />
      )}

      {screen === "phone" && activePhoneInterrupt && !miniGameOutcome && (
        <DhakaPhoneInterrupt
          kind={activePhoneInterrupt}
          lang={lang}
          onComplete={handleMiniGameComplete}
        />
      )}

      {(screen === "minigame" || screen === "phone") && miniGameOutcome && (
        <div className="w-full max-w-xl mx-auto px-4 flex-1 flex flex-col justify-center min-h-0">
          <button
            type="button"
            onClick={advanceToNextDay}
            className={`w-full text-left rounded-2xl bg-[#121215] p-5 sm:p-6 cursor-pointer ${
              miniGameOutcome.won ? "comic-panel" : "comic-panel-danger"
            }`}
          >
            <span
              className={`inline-block px-2.5 py-0.5 rounded font-display text-xs font-black uppercase tracking-wider border-2 border-zinc-950 mb-3 ${
                miniGameOutcome.won
                  ? "bg-emerald-400 text-zinc-950"
                  : "bg-rose-500 text-zinc-50"
              }`}
            >
              {miniGameOutcome.won
                ? lang === "bn"
                  ? "জোস! অ্যাকশন জয়ী!"
                  : "NAILED IT!"
                : lang === "bn"
                ? "ধরা খাইছে!"
                : "BUSTED!"}
            </span>
            <p className="font-display text-base sm:text-lg font-extrabold text-zinc-50 leading-snug mb-3">
              {miniGameOutcome.punchline}
            </p>
            <div className="text-xs text-zinc-400">
              {UI_STRINGS[lang].tapToContinue}
            </div>
          </button>
        </div>
      )}

      {screen === "pitstop" && (
        <PitstopShop
          offers={pitstopOffers}
          ownedItems={pocketItems}
          wallet={resources.wallet}
          lang={lang}
          onBuy={handlePitstopBuy}
          onSkip={handlePitstopSkip}
        />
      )}

      {(screen === "playing" ||
        screen === "minigame" ||
        screen === "phone" ||
        screen === "pitstop") && (
        <DhakaNewsTicker headlines={newsHeadlines} lang={lang} />
      )}

      {screen === "summary" && summary && (
        <ScorecardModal
          summary={summary}
          lang={lang}
          bestEndlessDay={profile.bestEndlessDay}
          onToggleLang={handleToggleLang}
          onContinueEndless={handleContinueEndless}
          onOpenSubmitCard={() => {
            soundEngine.playClick();
            setShowSubmitCard(true);
          }}
          onPlayAgain={() => {
            soundEngine.playClick();
            setScreen("menu");
          }}
        />
      )}

      {showStickers && (
        <StickerBookModal
          profile={profile}
          lang={lang}
          onClose={() => {
            soundEngine.playClick();
            setShowStickers(false);
          }}
        />
      )}

      {showQuests && (
        <QuestsThemesModal
          profile={profile}
          dateSeed={dateSeed}
          lang={lang}
          onSelectTheme={handleSelectTheme}
          onClose={() => {
            soundEngine.playClick();
            setShowQuests(false);
          }}
        />
      )}

      {showSubmitCard && (
        <SubmitCardModal
          lang={lang}
          onCardAdded={(card) => setCommunityCards((prev) => [card, ...prev])}
          onClose={() => {
            soundEngine.playClick();
            setShowSubmitCard(false);
          }}
        />
      )}

      {showTrailer &&
        (introVariant === "v2" ? (
          <IntroV2Modal
            lang={lang}
            onFinish={() => {
              if (typeof window !== "undefined") {
                try {
                  window.localStorage.setItem("dhaka30_intro_seen_v2", "1");
                } catch {
                  // ignore
                }
              }
              setShowTrailer(false);
            }}
          />
        ) : (
          <IntroTrailerModal
            lang={lang}
            onFinish={() => {
              if (typeof window !== "undefined") {
                try {
                  window.localStorage.setItem("dhaka30_intro_seen_v1", "1");
                } catch {
                  // ignore
                }
              }
              setShowTrailer(false);
            }}
          />
        ))}
    </main>
  );
}
