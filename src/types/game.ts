export type Language = "en" | "bn";

export type GameMode = "standard" | "daily" | "sprint" | "free";

export interface CustomAvatarConfig {
  hairStyle: "messy" | "parted" | "long" | "cap";
  eyewear: "none" | "glasses" | "shades";
  outfitColor: string;
  skinTone: string;
}

export interface CustomHeroConfig {
  name: string;
  avatar: CustomAvatarConfig;
  perkSourceId: ArchetypeId;
  walletPoints: number; // 0..5
  energyPoints: number; // 0..5
  peacePoints: number; // 0..5
  smartsPoints: number; // 0..5
}

export type ArchetypeId =
  | "bachelor"
  | "corporate"
  | "freelancer"
  | "bcs"
  | "doctor"
  | "rider"
  | "creator"
  | "founder"
  | "rony"
  | "kabir"
  | "puran_dhaka"
  | "expat"
  | "vlogger";

export type UiThemeId = "obsidian" | "rickshaw" | "neon_rain" | "newsprint";

export type DhakaAreaId =
  | "mirpur"
  | "dhanmondi"
  | "uttara"
  | "mohammadpur"
  | "puran_dhaka"
  | "gulshan"
  | "badda"
  | "motijheel";

export type EventPhase = "early" | "mid" | "late";

export type EventCategory =
  | "scam"
  | "commute"
  | "housing"
  | "food"
  | "social"
  | "work"
  | "weather"
  | "chain";

export type PocketItemId =
  | "orsaline"
  | "rapid_pass"
  | "power_bank"
  | "n95_mask"
  | "boro_bhai"
  | "umbrella"
  | "malai_cha";

export type MiniGameType =
  | "bus_jump"
  | "rickshaw_haggle"
  | "spot_scam"
  | "mosquito_swat"
  | "desco_punch"
  | "cha_pour"
  | "road_cross"
  | "eid_ticket"
  | "traffic_dodge"
  | "bazar_haggle";

export type MutatorId = "inflation" | "monsoon" | "no_pitstop";

export type DayTileType =
  | "safe"
  | "scam_dodged"
  | "hit"
  | "boss"
  | "chain"
  | "dead";

export interface PocketItem {
  id: PocketItemId;
  cost: number;
  consumable: boolean;
  name: Record<Language, string>;
  shortDesc: Record<Language, string>;
}

export interface Resources {
  wallet: number; // BDT (৳)
  energy: number; // 0 - 100 (%)
  peace: number; // 0 - 100 (%)
  streetSmarts: number; // 0 - 100 (%)
}

export interface ResourceDelta {
  wallet?: number;
  energy?: number;
  peace?: number;
  streetSmarts?: number;
}

export interface Archetype {
  id: ArchetypeId;
  name: string;
  subtitle: string;
  startingResources: Resources;
  perkTitle: string;
  perkDescription: string;
  drawbackDescription: string;
  isSecret?: boolean;
}

export interface ChainTrigger {
  eventId: string;
  delayDays: number; // 2 to 5 days later
}

export interface GambleConfig {
  chance: number; // 0.0 to 1.0 base win chance
  smartsBonus?: boolean; // +15% chance if streetSmarts >= 60
  successDelta: ResourceDelta;
  successOutcome: string;
  failDelta: ResourceDelta;
  failOutcome: string;
  failTriggersChain?: ChainTrigger;
  successTriggersChain?: ChainTrigger;
}

export interface EventChoice {
  id: string;
  label: string; // 4-7 words
  delta: ResourceDelta;
  outcome: string; // Sharp 1-line punchline
  requiresStreetSmarts?: number;
  requiresMinWallet?: number;
  freelancerAutoUnlock?: boolean;
  triggersChain?: ChainTrigger;
  isStreetFood?: boolean;
  isHaggleOrScamLoss?: boolean;
  gamble?: GambleConfig;
  grantsItem?: PocketItemId;
}

export interface GameEvent {
  id: string;
  title: string;
  location: string;
  phase: EventPhase;
  category: EventCategory;
  description: string;
  isDanger?: boolean;
  isChainOnly?: boolean;
  isBoss?: boolean;
  bossDay?: 10 | 15 | 20 | 25 | 30;
  archetypeBias?: ArchetypeId;
  exclusiveTo?: ArchetypeId; // Only dealt to this character in Story/Daily/Sprint; unlocked for all in Free Run
  choices: EventChoice[];
}

export interface ScheduledChain {
  eventId: string;
  triggerDay: number;
}

export interface OutcomeFeedback {
  choiceLabel: string;
  choiceId?: string;
  communityPercent?: number;
  punchline: string;
  appliedDelta: ResourceDelta;
  perkNote?: string;
  upkeepNote?: string;
  gambleResult?: "lucky" | "busted";
  itemSavedNote?: string;
}

export interface StickerDef {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  tone: "emerald" | "amber" | "rose" | "violet";
}

export interface HallOfFameEntry {
  id: string;
  date: string;
  heroName: string;
  archetypeId: ArchetypeId;
  daysSurvived: number;
  wallet: number;
  grade: string;
  won: boolean;
  area?: DhakaAreaId;
}

export type SpendingBucket = "food" | "commute" | "housing" | "scam" | "social" | "other";

export interface SpendingBreakdown {
  food: number;
  commute: number;
  housing: number;
  scam: number;
  social: number;
  other: number;
}

export interface SecretEndingDef {
  id: string;
  emoji: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  hint: Record<Language, string>;
}

export interface KarmaMemory {
  day: number;
  labelEn: string;
  labelBn: string;
}

export interface PlayerProfile {
  dailyStreak: number;
  lastDailyDate: string | null;
  totalRuns: number;
  totalWins: number;
  bestWallet: number;
  unlockedStickers: string[];
  unlockedEndings?: string[];
  unlockedSecretHero: boolean;
  unlockedExpat?: boolean;
  unlockedVlogger?: boolean;
  bestEndlessDay: number;
  completedQuestDate?: string | null;
  completedTodayQuestIds?: string[];
  totalQuestsCompleted?: number;
  selectedTheme?: UiThemeId;
  dhakaArea?: DhakaAreaId;
  areaWins?: Partial<Record<DhakaAreaId, number>>;
  masteredHeroes?: ArchetypeId[];
  hallOfFame?: HallOfFameEntry[];
}

export type ShareCardStyle = "id_card" | "newspaper" | "receipt" | "poster";

export type ShareCardFormat = "feed" | "story";

export interface RunHighlight {
  day: number;
  text: string;
  priority: number;
}

export interface RivalryChallenge {
  challengerName: string;
  targetDay: number;
  targetWallet: number;
  targetGrade: string;
}

export interface RunSummary {
  won: boolean;
  isEndless?: boolean;
  daysSurvived: number;
  startDay: number;
  totalDays: number;
  archetype: Archetype;
  mode: GameMode;
  dateSeed?: string;
  startingWallet: number;
  biggestWin: number;
  biggestLoss: number;
  finalResources: Resources;
  rankTitle: string;
  causeOrHighlight: string;
  personalityRoast: string;
  bloodGroup: string;
  highlights: RunHighlight[];
  scamsDodged: number;
  peakWallet: number;
  dayLog: DayTileType[];
  newlyUnlockedStickers: string[];
  newlyUnlockedHero: boolean;
  dailyStreak: number;
  activeMutators: MutatorId[];
  isGoldFoil: boolean;
  customHero?: CustomHeroConfig;
  beatChallenger?: RivalryChallenge | null;
  dhakaArea?: DhakaAreaId;
  secretEndingId?: string | null;
  newlyUnlockedEnding?: boolean;
  spending?: SpendingBreakdown;
}
