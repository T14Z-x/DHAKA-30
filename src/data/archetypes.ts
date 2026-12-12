import { Archetype } from "@/types/game";

export const ARCHETYPES: Archetype[] = [
  {
    id: "bachelor",
    name: "The Mess Bachelor",
    subtitle: "Student / Sublet Survivor",
    startingResources: {
      wallet: 9500,
      energy: 90,
      peace: 70,
      streetSmarts: 55,
    },
    perkTitle: "Iron Stomach",
    perkDescription: "50% lower Energy & Peace penalty from cheap street food.",
    drawbackDescription: "Higher exposure to landlord & mess meal-rate drama.",
  },
  {
    id: "corporate",
    name: "The Corporate Junior",
    subtitle: "Gulshan / Motijheel Commuter",
    startingResources: {
      wallet: 22000,
      energy: 75,
      peace: 65,
      streetSmarts: 45,
    },
    perkTitle: "Paycheck Buffer",
    perkDescription: "Starts with ৳22,000 liquidity to weather early shocks.",
    drawbackDescription: "Higher daily commute & office stress (-2 Peace on work/commute).",
  },
  {
    id: "freelancer",
    name: "The Night Owl Freelancer",
    subtitle: "Remote Dev / Designer",
    startingResources: {
      wallet: 14000,
      energy: 60,
      peace: 75,
      streetSmarts: 70,
    },
    perkTitle: "Scam Radar",
    perkDescription: "Auto-unlocks hidden counter-moves on phishing & MFS scams.",
    drawbackDescription: "Lower starting Energy & subject to delayed client payouts.",
  },
];

export const ARCHETYPE_MAP: Record<string, Archetype> = Object.fromEntries(
  ARCHETYPES.map((a) => [a.id, a])
);
