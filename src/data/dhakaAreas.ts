import { SeededRNG } from "@/lib/prng";
import { DhakaAreaId, Language } from "@/types/game";

export interface DhakaAreaDef {
  id: DhakaAreaId;
  name: Record<Language, string>;
  pride: Record<Language, string>;
}

export const DHAKA_AREAS: DhakaAreaDef[] = [
  {
    id: "mirpur",
    name: { en: "Mirpur", bn: "মিরপুর" },
    pride: { en: "Pride of Mirpur", bn: "মিরপুরের গর্ব" },
  },
  {
    id: "dhanmondi",
    name: { en: "Dhanmondi", bn: "ধানমন্ডি" },
    pride: { en: "Pride of Dhanmondi", bn: "ধানমন্ডির গর্ব" },
  },
  {
    id: "uttara",
    name: { en: "Uttara", bn: "উত্তরা" },
    pride: { en: "Pride of Uttara", bn: "উত্তরার গর্ব" },
  },
  {
    id: "mohammadpur",
    name: { en: "Mohammadpur", bn: "মোহাম্মদপুর" },
    pride: { en: "Pride of Mohammadpur", bn: "মোহাম্মদপুরের গর্ব" },
  },
  {
    id: "puran_dhaka",
    name: { en: "Puran Dhaka", bn: "পুরান ঢাকা" },
    pride: { en: "Pride of Puran Dhaka", bn: "পুরান ঢাকার গর্ব" },
  },
  {
    id: "gulshan",
    name: { en: "Gulshan / Banani", bn: "গুলশান / বনানী" },
    pride: { en: "Pride of Gulshan", bn: "গুলশান-বনানীর গর্ব" },
  },
  {
    id: "badda",
    name: { en: "Badda / Rampura", bn: "বাড্ডা / রামপুরা" },
    pride: { en: "Pride of Badda", bn: "বাড্ডা-রামপুরার গর্ব" },
  },
  {
    id: "motijheel",
    name: { en: "Motijheel / Khilgaon", bn: "মতিঝিল / খিলগাঁও" },
    pride: { en: "Pride of Khilgaon", bn: "খিলগাঁও-মতিঝিলের গর্ব" },
  },
];

export const DHAKA_AREA_MAP: Record<DhakaAreaId, DhakaAreaDef> = Object.fromEntries(
  DHAKA_AREAS.map((a) => [a.id, a])
) as Record<DhakaAreaId, DhakaAreaDef>;

/**
 * Computes a realistic deterministic % of Dhaka players who picked a given choice today.
 */
export function getChoiceCommunityPercent(
  eventId: string,
  choiceId: string,
  totalChoices: number,
  dateSeed: string
): number {
  const rng = new SeededRNG(`choice-stat-${dateSeed}-${eventId}-${choiceId}`);
  if (totalChoices <= 2) {
    return Math.round(28 + rng.next() * 48); // 28%..76%
  }
  return Math.round(18 + rng.next() * 44); // 18%..62%
}

/**
 * Returns time remaining until next midnight in Dhaka (BST = UTC+6) as HH:MM:SS.
 */
export function getDhakaMidnightCountdown(): string {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const bstNow = new Date(utcMs + 6 * 3600000);
  const nextMidnight = new Date(bstNow);
  nextMidnight.setHours(24, 0, 0, 0);
  const diffSec = Math.max(0, Math.floor((nextMidnight.getTime() - bstNow.getTime()) / 1000));
  const hh = String(Math.floor(diffSec / 3600)).padStart(2, "0");
  const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
  const ss = String(diffSec % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}
