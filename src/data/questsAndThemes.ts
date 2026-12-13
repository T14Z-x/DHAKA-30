import { SeededRNG } from "@/lib/prng";
import { Language, PlayerProfile, UiThemeId } from "@/types/game";

export interface DailyQuestDef {
  id: string;
  title: Record<Language, string>;
  desc: Record<Language, string>;
  badge: string;
}

export interface UiThemeDef {
  id: UiThemeId;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  unlockHint: Record<Language, string>;
  swatches: [string, string, string];
  isUnlocked: (profile: PlayerProfile) => boolean;
}

export const ALL_DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: "dodge_2_scams",
    title: { en: "Scam-Proof Radar", bn: "স্ক্যাম-প্রুফ রাডার" },
    desc: {
      en: "Dodge 2+ scams in a single run",
      bn: "একটি রানে ২+ স্ক্যাম ব্যর্থ করুন",
    },
    badge: "🛡️",
  },
  {
    id: "reach_day_15",
    title: { en: "Mid-Month Veteran", bn: "মাসের মাঝপথে অটল" },
    desc: {
      en: "Survive to Day 15 or beyond",
      bn: "অন্তত দিন ১৫ পর্যন্ত টিকে থাকুন",
    },
    badge: "📅",
  },
  {
    id: "win_minigame",
    title: { en: "5-Second Reflexes", bn: "৫-সেকেন্ড রিফ্লেক্স" },
    desc: {
      en: "Win at least 1 Dhaka Mini-Game",
      bn: "কমপক্ষে ১টি ঢাকা মিনি-গেম জিতুন",
    },
    badge: "⚡",
  },
  {
    id: "rich_finish",
    title: { en: "Gulshan Liquidity", bn: "পকেট ভরা টাকা" },
    desc: {
      en: "Finish a run with ৳5,000+ cash",
      bn: "হাতে ৳৫,০০০+ নিয়ে রান শেষ করুন",
    },
    badge: "💸",
  },
  {
    id: "survive_boss",
    title: { en: "Boss Day Survivor", bn: "বস ডে সারভাইভার" },
    desc: {
      en: "Clear Day 10 Rent or Day 20 Crisis",
      bn: "দিন ১০ ভাড়া বা দিন ২০ ক্রাইসিস পার করুন",
    },
    badge: "🔥",
  },
  {
    id: "hardcore_try",
    title: { en: "Hardcore Dhakaiya", bn: "হার্ডকোর ঢাকাইয়া" },
    desc: {
      en: "Play a run with any Hardcore Mutator",
      bn: "যেকোনো হার্ডকোর মিউটেটর নিয়ে খেলুন",
    },
    badge: "💀",
  },
];

export function getDailyQuests(dateSeed: string): DailyQuestDef[] {
  const rng = new SeededRNG(`quests-${dateSeed}`);
  return rng.shuffle(ALL_DAILY_QUESTS).slice(0, 3);
}

export function evaluateDailyQuests(params: {
  dateSeed: string;
  alreadyCompletedToday: string[];
  daysSurvived: number;
  scamsDodged: number;
  miniGamesWon: number;
  finalWallet: number;
  mutatorsCount: number;
  won: boolean;
}): string[] {
  const todays = getDailyQuests(params.dateSeed);
  const newlyCompleted: string[] = [];

  for (const q of todays) {
    if (params.alreadyCompletedToday.includes(q.id)) continue;
    let passed = false;
    if (q.id === "dodge_2_scams" && params.scamsDodged >= 2) passed = true;
    if (q.id === "reach_day_15" && params.daysSurvived >= 15) passed = true;
    if (q.id === "win_minigame" && params.miniGamesWon >= 1) passed = true;
    if (q.id === "rich_finish" && params.finalWallet >= 5000) passed = true;
    if (q.id === "survive_boss" && (params.daysSurvived >= 11 || params.won)) passed = true;
    if (q.id === "hardcore_try" && params.mutatorsCount >= 1) passed = true;
    if (passed) newlyCompleted.push(q.id);
  }

  return newlyCompleted;
}

export const UI_THEMES: UiThemeDef[] = [
  {
    id: "obsidian",
    name: { en: "Classic Obsidian", bn: "ক্লাসিক ডার্ক" },
    subtitle: { en: "High-contrast dark comic", bn: "হাই-কন্ট্রাস্ট ডার্ক কমিক" },
    unlockHint: { en: "Unlocked by default", bn: "শুরু থেকেই আনলকড" },
    swatches: ["#09090B", "#121215", "#FACC15"],
    isUnlocked: () => true,
  },
  {
    id: "rickshaw",
    name: { en: "Rickshaw Art Pop", bn: "রিকশা আর্ট পপ" },
    subtitle: { en: "Vibrant Dhaka neon magenta & cyan", bn: "রঙিন ঢাকার রিকশা আর্ট ভাইব" },
    unlockHint: { en: "Complete 1 Daily Quest or win 1 run", bn: "১টি ডেইলি মিশন বা ১টি জয়" },
    swatches: ["#140A1E", "#EC4899", "#22D3EE"],
    isUnlocked: (p) => (p.totalQuestsCompleted ?? 0) >= 1 || p.totalWins >= 1,
  },
  {
    id: "neon_rain",
    name: { en: "Dhaka Neon Rain", bn: "বর্ষা নিয়ন নাইট" },
    subtitle: { en: "Midnight monsoon indigo & teal", bn: "মধ্যরাতের বৃষ্টি ও নিয়ন আভা" },
    unlockHint: { en: "Complete 2 Daily Quests or 2 runs", bn: "২টি ডেইলি মিশন বা ২টি রান" },
    swatches: ["#06131F", "#0E293B", "#2DD4BF"],
    isUnlocked: (p) => (p.totalQuestsCompleted ?? 0) >= 2 || p.totalRuns >= 2,
  },
  {
    id: "newsprint",
    name: { en: "Daily Newsprint", bn: "দৈনিক পত্রিকা" },
    subtitle: { en: "Vintage warm Dhaka press ink", bn: "ভিনটেজ পত্রিকা স্টাইল" },
    unlockHint: { en: "Complete 3 Daily Quests or 3 runs", bn: "৩টি ডেইলি মিশন বা ৩টি রান" },
    swatches: ["#1C1917", "#292524", "#F59E0B"],
    isUnlocked: (p) => (p.totalQuestsCompleted ?? 0) >= 3 || p.totalRuns >= 3,
  },
];
