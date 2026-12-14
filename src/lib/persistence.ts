import { DayTileType, GameEvent, PlayerProfile } from "@/types/game";

const STORAGE_KEY = "dhaka30_profile_v1";
const COMMUNITY_CARDS_KEY = "dhaka30_community_cards_v1";

export const DEFAULT_PROFILE: PlayerProfile = {
  dailyStreak: 0,
  lastDailyDate: null,
  totalRuns: 0,
  totalWins: 0,
  bestWallet: 0,
  unlockedStickers: [],
  unlockedEndings: [],
  unlockedSecretHero: false,
  unlockedExpat: false,
  unlockedVlogger: false,
  bestEndlessDay: 0,
  completedQuestDate: null,
  completedTodayQuestIds: [],
  totalQuestsCompleted: 0,
  selectedTheme: "obsidian",
  dhakaArea: "mirpur",
  areaWins: {},
  masteredHeroes: [],
  hallOfFame: [],
};

export function loadProfile(): PlayerProfile {
  if (typeof window === "undefined") return { ...DEFAULT_PROFILE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    return {
      dailyStreak: parsed.dailyStreak ?? 0,
      lastDailyDate: parsed.lastDailyDate ?? null,
      totalRuns: parsed.totalRuns ?? 0,
      totalWins: parsed.totalWins ?? 0,
      bestWallet: parsed.bestWallet ?? 0,
      unlockedStickers: Array.isArray(parsed.unlockedStickers)
        ? parsed.unlockedStickers
        : [],
      unlockedEndings: Array.isArray(parsed.unlockedEndings)
        ? parsed.unlockedEndings
        : [],
      unlockedSecretHero: Boolean(parsed.unlockedSecretHero),
      unlockedExpat: Boolean(parsed.unlockedExpat),
      unlockedVlogger: Boolean(parsed.unlockedVlogger),
      bestEndlessDay: parsed.bestEndlessDay ?? 0,
      completedQuestDate: parsed.completedQuestDate ?? null,
      completedTodayQuestIds: Array.isArray(parsed.completedTodayQuestIds)
        ? parsed.completedTodayQuestIds
        : [],
      totalQuestsCompleted: parsed.totalQuestsCompleted ?? 0,
      selectedTheme: parsed.selectedTheme ?? "obsidian",
      dhakaArea: parsed.dhakaArea ?? "mirpur",
      areaWins: parsed.areaWins ?? {},
      masteredHeroes: Array.isArray(parsed.masteredHeroes)
        ? parsed.masteredHeroes
        : [],
      hallOfFame: Array.isArray(parsed.hallOfFame) ? parsed.hallOfFame : [],
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function loadCommunityCards(): GameEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(COMMUNITY_CARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GameEvent[]) : [];
  } catch {
    return [];
  }
}

export function saveCommunityCard(card: GameEvent): GameEvent[] {
  const existing = loadCommunityCards();
  const next = [card, ...existing].slice(0, 20);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(COMMUNITY_CARDS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function saveProfile(profile: PlayerProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

function getYesterdayDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function updateDailyStreak(
  profile: PlayerProfile,
  todayDate: string
): PlayerProfile {
  if (profile.lastDailyDate === todayDate) {
    return profile;
  }
  const yesterday = getYesterdayDate(todayDate);
  const nextStreak =
    profile.lastDailyDate === yesterday ? profile.dailyStreak + 1 : 1;
  return {
    ...profile,
    dailyStreak: nextStreak,
    lastDailyDate: todayDate,
  };
}

export function formatEmojiTimeline(dayLog: DayTileType[]): string {
  const map: Record<DayTileType, string> = {
    safe: "🟩",
    scam_dodged: "🟨",
    hit: "🟥",
    boss: "⚡",
    chain: "🔗",
    dead: "💀",
  };
  const emojis = dayLog.map((t) => map[t]);
  // Group into rows of 10 for clean Wordle-like formatting
  const rows: string[] = [];
  for (let i = 0; i < emojis.length; i += 10) {
    rows.push(emojis.slice(i, i + 10).join(""));
  }
  return rows.join("\n");
}
