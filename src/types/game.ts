export type Language = "en" | "bn";

export type GameMode = "standard" | "daily" | "sprint";

export type ArchetypeId = "bachelor" | "corporate" | "freelancer";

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
}

export interface ChainTrigger {
  eventId: string;
  delayDays: number; // 2 to 4 days later
}

export interface EventChoice {
  id: string;
  label: string; // 4-7 words
  delta: ResourceDelta;
  outcome: string; // Sharp 1-line punchline
  requiresStreetSmarts?: number; // e.g. 60 => [Street Smarts > 60%]
  requiresMinWallet?: number; // Optional minimum cash check
  freelancerAutoUnlock?: boolean; // Freelancer perk for spotting MFS/phishing scams
  triggersChain?: ChainTrigger;
  isStreetFood?: boolean; // Bachelor 50% lower penalty
  isHaggleOrScamLoss?: boolean; // Street Smarts reduces penalty
}

export interface GameEvent {
  id: string;
  title: string;
  location: string; // e.g. "Rampura Bridge", "Farmgate", "Dhanmondi 27"
  phase: EventPhase;
  category: EventCategory;
  description: string; // Max 2 short sentences, 25-35 words
  isDanger?: boolean; // Triggers danger buzz & subtle warning indicator
  isChainOnly?: boolean; // Only dealt when triggered by an earlier choice
  archetypeBias?: ArchetypeId; // Higher chance of appearing for this archetype
  choices: EventChoice[];
}

export interface ScheduledChain {
  eventId: string;
  triggerDay: number;
}

export interface OutcomeFeedback {
  choiceLabel: string;
  punchline: string;
  appliedDelta: ResourceDelta;
  perkNote?: string;
}

export interface RunSummary {
  won: boolean;
  daysSurvived: number;
  startDay: number;
  totalDays: number;
  archetype: Archetype;
  mode: GameMode;
  dateSeed?: string;
  finalResources: Resources;
  rankTitle: string;
  causeOrHighlight: string;
  scamsDodged: number;
  peakWallet: number;
}
