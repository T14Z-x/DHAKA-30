import { Language, Resources, SecretEndingDef, SpendingBreakdown } from "@/types/game";

export const SECRET_ENDINGS: SecretEndingDef[] = [
  {
    id: "coxs_bazar_escapee",
    emoji: "🏖️",
    title: { en: "Cox's Bazar Escapee", bn: "কক্সবাজার পলাতক" },
    subtitle: {
      en: "Peace hit 0% while holding ৳7k+ — ditched Dhaka for a midnight beach bus!",
      bn: "হাতে ৳৭,০০০+ থাকা অবস্থায় শান্তি ০% — ঢাকা ছেড়ে সোজা কক্সবাজারের বাসে!",
    },
    hint: { en: "Hit 0% Peace with ৳7,000+ cash", bn: "হাতে ৳৭,০০০+ রেখে শান্তি ০% করুন" },
  },
  {
    id: "bkash_detective",
    emoji: "🕵️",
    title: { en: "Cyber Crime Detective", bn: "সাইবার ক্রাইম গোয়েন্দা" },
    subtitle: {
      en: "Dodged 4+ Dhaka scams — Cyber Crime Division just offered you a badge!",
      bn: "৪+ স্ক্যাম ব্যর্থ করেছেন — সাইবার ক্রাইম ইউনিট আপনাকে চাকরির অফার দিয়েছে!",
    },
    hint: { en: "Dodge 4+ scams in one run", bn: "এক রানে ৪+ স্ক্যাম ব্যর্থ করুন" },
  },
  {
    id: "zero_taka_monk",
    emoji: "🧘",
    title: { en: "Zero-Taka Zen Monk", bn: "শূন্য-টাকা সন্ন্যাসী" },
    subtitle: {
      en: "Cleared Day 30 with under ৳1,000 left — pure spiritual survival!",
      bn: "পকেটে ৳১,০০০-এর কম নিয়েই ৩০ দিন জয় — খাঁটি আধ্যাত্মিক সারভাইভাল!",
    },
    hint: { en: "Win Day 30 with under ৳1,000", bn: "৳১,০০০-এর কম হাতে নিয়ে দিন ৩০ জিতুন" },
  },
  {
    id: "gulshan_tycoon",
    emoji: "💎",
    title: { en: "Gulshan Tycoon", bn: "গুলশানের কোটিপতি" },
    subtitle: {
      en: "Finished Day 30 with ৳18,000+ — you mastered Dhaka economics!",
      bn: "হাতে ৳১৮,০০০+ রেখেই ৩০ দিন জয় — ঢাকার অর্থনীতি আপনার মুঠোয়!",
    },
    hint: { en: "Win Day 30 with ৳18,000+", bn: "৳১৮,০০০+ নিয়ে দিন ৩০ জিতুন" },
  },
  {
    id: "tong_president",
    emoji: "☕",
    title: { en: "Tong Stall President", bn: "টং সমিতির সভাপতি" },
    subtitle: {
      en: "Lived on Dhaka cha & street food — opened your own viral Malai Cha stall!",
      bn: "টং আর স্ট্রিট ফুড খেয়েই দিন পার — শেষে নিজের ভাইরাল মালাই চায়ের দোকান দিলেন!",
    },
    hint: { en: "Make 4+ Food/Cha choices & win", bn: "৪+ খাবার/চা কার্ড খেলে জয়ী হোন" },
  },
  {
    id: "gambler_king",
    emoji: "🎲",
    title: { en: "Dhaka High-Roller", bn: "ঢাকার ভাগ্যবান ডন" },
    subtitle: {
      en: "Won 2+ risky gambles — pure luck carried you through the capital!",
      bn: "২+ ঝুঁকিপূর্ণ ভাগ্য-রোল জিতেছেন — ঢাকার ভাগ্যদেবতা আপনার সাথেই!",
    },
    hint: { en: "Win 2+ gambles in one run", bn: "এক রানে ২+ ভাগ্য-রোল জিতুন" },
  },
  {
    id: "karma_saint",
    emoji: "✨",
    title: { en: "Dhaka Karma Saint", bn: "ঢাকার ফেরেশতা" },
    subtitle: {
      en: "Your kindness came back as a clutch Dhaka Karma rescue!",
      bn: "আপনার ভালো কাজ ফিরে এসে কঠিন দিনে ঢাকা জয়ে সাহায্য করেছে!",
    },
    hint: { en: "Trigger a Karma Flashback & win", bn: "কর্মফল ফ্ল্যাশব্যাক পেয়ে দিন ৩০ জিতুন" },
  },
  {
    id: "hardcore_legend",
    emoji: "💀",
    title: { en: "Hardcore Ironman", bn: "হার্ডকোর কিংবদন্তি" },
    subtitle: {
      en: "Conquered Dhaka with Hardcore Mutators active — absolute legend!",
      bn: "হার্ডকোর মিউটেটর নিয়েও ঢাকা জয় — আপনি সত্যিকারের কিংবদন্তি!",
    },
    hint: { en: "Win with any Hardcore Mutator", bn: "যেকোনো হার্ডকোর মিউটেটর নিয়ে জিতুন" },
  },
  {
    id: "sprint_clutch",
    emoji: "⚡",
    title: { en: "Salary-Week Houdini", bn: "মাসশেষের জাদুকর" },
    subtitle: {
      en: "Turned ৳3,500 on Day 21 into a full month-end victory!",
      bn: "দিন ২১-এর মাত্র ৳৩,৫০০ দিয়েই পুরো মাসশেষ পার করে দেখালেন!",
    },
    hint: { en: "Win 10-Day Sprint mode", bn: "১০ দিন স্প্রিন্ট মোড জিতুন" },
  },
  {
    id: "broke_week_one_legend",
    emoji: "💸",
    title: { en: "Day-10 Speedrunner", bn: "প্রথম সপ্তাহেই ফকির" },
    subtitle: {
      en: "Hit ৳0 before Day 10 — fastest Dhaka bankruptcy speedrun!",
      bn: "দিন ১০-এর আগেই পকেট শূন্য — ঢাকার দ্রুততম দেউলিয়া স্পিডরান!",
    },
    hint: { en: "Hit ৳0 before Day 10", bn: "দিন ১০-এর আগেই ৳০ হয়ে যান" },
  },
];

export const SECRET_ENDING_MAP: Record<string, SecretEndingDef> = Object.fromEntries(
  SECRET_ENDINGS.map((e) => [e.id, e])
);

export function evaluateSecretEnding(params: {
  won: boolean;
  day: number;
  mode: string;
  finalResources: Resources;
  scamsDodged: number;
  gamblesWon: number;
  foodTurns: number;
  karmaTriggered: boolean;
  mutatorsCount: number;
}): string | null {
  const {
    won,
    day,
    mode,
    finalResources,
    scamsDodged,
    gamblesWon,
    foodTurns,
    karmaTriggered,
    mutatorsCount,
  } = params;

  if (!won && finalResources.peace <= 0 && finalResources.wallet >= 7000) {
    return "coxs_bazar_escapee";
  }
  if (!won && finalResources.wallet <= 0 && day < 10) {
    return "broke_week_one_legend";
  }
  if (won && mutatorsCount > 0) return "hardcore_legend";
  if (won && finalResources.wallet < 1000) return "zero_taka_monk";
  if (won && finalResources.wallet >= 18000) return "gulshan_tycoon";
  if (scamsDodged >= 4) return "bkash_detective";
  if (won && karmaTriggered) return "karma_saint";
  if (won && mode === "sprint") return "sprint_clutch";
  if (gamblesWon >= 2) return "gambler_king";
  if (won && foodTurns >= 4) return "tong_president";
  return null;
}

export function buildSalaryAutopsyRoast(
  spending: SpendingBreakdown,
  lang: Language
): { topBucket: keyof SpendingBreakdown; totalSpent: number; roast: string } {
  const entries = (Object.entries(spending) as [keyof SpendingBreakdown, number][]).sort(
    (a, b) => b[1] - a[1]
  );
  const totalSpent = entries.reduce((sum, [, v]) => sum + v, 0);
  const topBucket = entries[0]?.[0] ?? "housing";

  if (totalSpent <= 0) {
    return {
      topBucket,
      totalSpent: 0,
      roast:
        lang === "bn"
          ? "এক টাকাও খরচ করেননি? নাকি শুধু বাতাস খেয়েই বেঁচে ছিলেন!"
          : "Spent literally ৳0?! Did you survive Dhaka on pure air?",
    };
  }

  const roasts: Record<keyof SpendingBreakdown, Record<Language, string>> = {
    food: {
      en: "Half your salary went to kacchi, singara & cha—and zero regrets.",
      bn: "বেতনের বেশিরভাগই কাচ্চি, সিঙ্গারা আর চায়ে উড়িয়েছেন!",
    },
    commute: {
      en: "Rickshaw mamas & CNG surge fares funded their Eid shopping off you!",
      bn: "রিকশা মামা আর সিএনজি ভাড়াতেই আপনার পকেট ফাঁকা হয়েছে!",
    },
    housing: {
      en: "Landlord, DESCO meter & bills took your soul before payday.",
      bn: "বাড়িওয়ালা, ডেসকো মিটার আর বিলেই আপনার অর্ধেক বেতন শেষ!",
    },
    scam: {
      en: "Dhaka scammers & EMI traps had a festival on your wallet!",
      bn: "স্ক্যামার আর কিস্তির ফাঁদেই আপনার বড় অঙ্কের টাকা গেছে!",
    },
    social: {
      en: "Friends, dawats & Banani hangouts drained you—worth the memories?",
      bn: "বন্ধুদের আড্ডা আর দাওয়াতেই পকেটের বারোটা বেজেছে!",
    },
    other: {
      en: "Surprise Dhaka emergencies ate your budget alive!",
      bn: "হঠাৎ আসা ঢাকার খরচগুলোই আপনার বাজেট খেয়ে ফেলেছে!",
    },
  };

  return { topBucket, totalSpent, roast: roasts[topBucket][lang] };
}
