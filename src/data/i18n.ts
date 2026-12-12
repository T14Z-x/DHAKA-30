import { ArchetypeId, EventCategory, GameMode, Language } from "@/types/game";

export interface UiStrings {
  gameTitle: string;
  gameTagline: string;
  runTimeTag: string;
  subtitle: string;
  modes: Record<GameMode, { label: string; meta: string }>;
  startButtons: Record<GameMode, string>;
  dayLabel: string;
  meters: {
    wallet: string;
    energy: string;
    peace: string;
    streetSmarts: string;
  };
  categories: Record<EventCategory, string>;
  tapToContinue: string;
  controlsHint: string;
  lockedSmarts: (req: number) => string;
  lockedWallet: (req: number) => string;
  badgeRadar: string;
  badgeSmarts: string;
  certificateHeader: string;
  statusWon: string;
  statusLost: string;
  daysSurvived: string;
  finalWallet: string;
  archetypeLabel: string;
  modeLabel: string;
  downloadPng: string;
  copyShare: string;
  copied: string;
  playAgain: string;
  sfxGain: string;
  sfxLoss: string;
  sfxNeutral: string;
  sfxScamDodged: string;
  archetypes: Record<
    ArchetypeId,
    {
      characterName: string;
      name: string;
      subtitle: string;
      perkTitle: string;
      perkDescription: string;
      drawbackDescription: string;
    }
  >;
  defeatReasons: {
    wallet: string;
    energy: string;
    peace: string;
  };
  ranks: {
    brokeByDay: (day: number) => string;
    hospitalized: string;
    nightCoach: string;
    scamProof: string;
    gulshanLiquidity: string;
    zenFarmgate: string;
    sprintLegend: string;
    mirpurVeteran: string;
  };
  highlights: {
    scamProof: (scams: number, wallet: string) => string;
    gulshanLiquidity: (wallet: string) => string;
    zenFarmgate: (peace: number) => string;
    sprintLegend: string;
    mirpurVeteran: (wallet: string) => string;
  };
  perkNotes: {
    ironStomach: string;
    corporateDrain: string;
    streetSmartsSave: string;
  };
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  en: {
    gameTitle: "DHAKA 30",
    gameTagline: "COMIC SURVIVAL SIMULATOR",
    runTimeTag: "5–8 MIN RUN",
    subtitle:
      "Survive 30 days in Dhaka without letting Wallet, Energy, or Mental Peace hit zero.",
    modes: {
      standard: { label: "Standard", meta: "30 Days" },
      daily: { label: "Daily Seed", meta: "" },
      sprint: { label: "Salary Sprint", meta: "Day 21 · ৳3.5k" },
    },
    startButtons: {
      standard: "START DAY 1 OF 30",
      daily: "START DAILY CHALLENGE",
      sprint: "START SALARY SPRINT (DAY 21)",
    },
    dayLabel: "DAY",
    meters: {
      wallet: "Wallet",
      energy: "Energy",
      peace: "Peace",
      streetSmarts: "Smarts",
    },
    categories: {
      scam: "Scam Alert",
      commute: "Commute",
      housing: "Urban Life",
      food: "Street Food",
      social: "Social",
      work: "Hustle",
      weather: "Weather",
      chain: "Consequence",
    },
    tapToContinue: "Tap or press Space to continue",
    controlsHint: "Keys 1 / 2 / 3 or swipe card to decide",
    lockedSmarts: (req) => `Smarts > ${req}%`,
    lockedWallet: (req) => `Needs ৳${req.toLocaleString("en-IN")}`,
    badgeRadar: "Radar",
    badgeSmarts: "Smarts",
    certificateHeader: "DHAKA SURVIVAL CERTIFICATE",
    statusWon: "DAY 30 CLEARED",
    statusLost: "GAME OVER",
    daysSurvived: "Days Survived",
    finalWallet: "Final Wallet",
    archetypeLabel: "Character",
    modeLabel: "Mode",
    downloadPng: "Download PNG",
    copyShare: "Copy Share Text",
    copied: "Copied!",
    playAgain: "PLAY AGAIN",
    sfxGain: "NICE!",
    sfxLoss: "OUCH!",
    sfxNeutral: "SURVIVED",
    sfxScamDodged: "DODGED!",
    archetypes: {
      bachelor: {
        characterName: "Rafi",
        name: "The Mess Bachelor",
        subtitle: "Student / Sublet Survivor",
        perkTitle: "Iron Stomach",
        perkDescription: "50% lower Energy & Peace penalty from cheap street food.",
        drawbackDescription: "Higher exposure to landlord & mess meal-rate drama.",
      },
      corporate: {
        characterName: "Tanvir",
        name: "The Corporate Junior",
        subtitle: "Gulshan / Motijheel Commuter",
        perkTitle: "Paycheck Buffer",
        perkDescription: "Starts with ৳22,000 cash to weather early shocks.",
        drawbackDescription: "Extra -2% Peace drain on work & commute events.",
      },
      freelancer: {
        characterName: "Nabila",
        name: "The Night Owl Freelancer",
        subtitle: "Remote Dev / Designer",
        perkTitle: "Scam Radar",
        perkDescription: "Auto-unlocks hidden counter-moves on phishing & MFS scams.",
        drawbackDescription: "Lower starting Energy & delayed client payout events.",
      },
    },
    defeatReasons: {
      wallet: "Broke before payday",
      energy: "Hospitalized from exhaustion & street food",
      peace: "Rage-quit Dhaka and boarded a night coach home",
    },
    ranks: {
      brokeByDay: (day) => `Broke by Day ${day}`,
      hospitalized: "Hospitalized Before Payday",
      nightCoach: "Night-Coach Escapee",
      scamProof: "Certified Scam-Proof Citizen",
      gulshanLiquidity: "Gulshan Liquidity Survivor",
      zenFarmgate: "Zen Master of Farmgate",
      sprintLegend: "Salary-Week Clutch Legend",
      mirpurVeteran: "Mirpur Traffic Veteran",
    },
    highlights: {
      scamProof: (scams, wallet) =>
        `Outsmarted ${scams} Dhaka scams and reached Day 30 with ${wallet}.`,
      gulshanLiquidity: (wallet) =>
        `Cleared all 30 days with ${wallet} still intact.`,
      zenFarmgate: (peace) =>
        `Kept ${peace}% Mental Peace through 30 days of Dhaka chaos.`,
      sprintLegend: "Stretched ৳3,500 across the final 10 days to payday.",
      mirpurVeteran: (wallet) =>
        `Survived all 30 days with ${wallet} left in the wallet.`,
    },
    perkNotes: {
      ironStomach: "Iron Stomach: -50% street-food hit",
      corporateDrain: "Corporate Drain: -2% Peace",
      streetSmartsSave: "Street Smarts: -25% loss",
    },
  },
  bn: {
    gameTitle: "ঢাকা ৩০",
    gameTagline: "কমিক সারভাইভাল সিমুলেটর",
    runTimeTag: "৫–৮ মিনিটের খেলা",
    subtitle:
      "টাকা, এনার্জি আর মানসিক শান্তি শূন্য না করে ঢাকায় টানা ৩০ দিন টিকে থাকুন।",
    modes: {
      standard: { label: "স্ট্যান্ডার্ড", meta: "৩০ দিন" },
      daily: { label: "ডেইলি চ্যালেঞ্জ", meta: "" },
      sprint: { label: "মাসশেষ স্প্রিন্ট", meta: "দিন ২১ · ৳৩.৫কে" },
    },
    startButtons: {
      standard: "১ম দিন শুরু করুন",
      daily: "ডেইলি চ্যালেঞ্জ শুরু করুন",
      sprint: "মাসশেষ স্প্রিন্ট শুরু (দিন ২১)",
    },
    dayLabel: "দিন",
    meters: {
      wallet: "মানিব্যাগ",
      energy: "এনার্জি",
      peace: "শান্তি",
      streetSmarts: "বুদ্ধি",
    },
    categories: {
      scam: "স্ক্যাম অ্যালার্ট",
      commute: "যাতায়াত",
      housing: "বাসা ও মেস",
      food: "স্ট্রিট ফুড",
      social: "আড্ডা ও দাওয়াত",
      work: "কাজ ও হাসল",
      weather: "আবহাওয়া",
      chain: "পরিণতি",
    },
    tapToContinue: "পরের দিনে যেতে ট্যাপ বা স্পেস চাপুন",
    controlsHint: "কীবোর্ড ১ / ২ / ৩ অথবা কার্ড সোয়াইপ করুন",
    lockedSmarts: (req) => `বুদ্ধি > ${req}%`,
    lockedWallet: (req) => `প্রয়োজন ৳${req.toLocaleString("en-IN")}`,
    badgeRadar: "রাডার",
    badgeSmarts: "বুদ্ধি",
    certificateHeader: "ঢাকা সারভাইভাল সার্টিফিকেট",
    statusWon: "৩০ দিন জয়ী!",
    statusLost: "গেম ওভার",
    daysSurvived: "টিকে ছিলেন",
    finalWallet: "শেষ ব্যালেন্স",
    archetypeLabel: "চরিত্র",
    modeLabel: "মোড",
    downloadPng: "PNG ডাউনলোড",
    copyShare: "শেয়ার টেক্সট কপি",
    copied: "কপি হয়েছে!",
    playAgain: "আবার খেলুন",
    sfxGain: "জোস!",
    sfxLoss: "খাইছে!",
    sfxNeutral: "বাঁচা গেল",
    sfxScamDodged: "ধরা খাইনি!",
    archetypes: {
      bachelor: {
        characterName: "রাফি",
        name: "মেস ব্যাচেলর",
        subtitle: "ছাত্র / সাবলেট সারভাইভার",
        perkTitle: "লোহার পেট",
        perkDescription: "সস্তা স্ট্রিট ফুডে এনার্জি ও শান্তির ক্ষতি ৫০% কম।",
        drawbackDescription: "বাড়িওয়ালা আর মেসের মিল-রেট ড্রামা বেশি।",
      },
      corporate: {
        characterName: "তানভীর",
        name: "কর্পোরেট জুনিয়র",
        subtitle: "গুলশান / মতিঝিল যাতায়াত",
        perkTitle: "বেতনের কুশন",
        perkDescription: "শুরুতেই ৳২২,০০০ হাতে থাকায় শুরুর ধাক্কা সামলানো সহজ।",
        drawbackDescription: "অফিস ও জ্যামে প্রতিবার অতিরিক্ত -২% শান্তি কমে।",
      },
      freelancer: {
        characterName: "নাবিলা",
        name: "নাইট আউল ফ্রিল্যান্সার",
        subtitle: "রিমোট ডেভ / ডিজাইনার",
        perkTitle: "স্ক্যাম রাডার",
        perkDescription: "ফিশিং ও বিকাশ স্ক্যামে গোপন অপশন অটো আনলক হয়।",
        drawbackDescription: "শুরুর এনার্জি কম আর ক্লায়েন্টের পেমেন্ট লেট হয়।",
      },
    },
    defeatReasons: {
      wallet: "বেতনের আগেই পকেট ফাঁকা",
      energy: "অতিরিক্ত ক্লান্তি আর স্ট্রিট ফুডে হাসপাতালে ভর্তি",
      peace: "ঢাকার ওপর রাগ করে রাতের কোচে বাড়ি চলে গেছেন",
    },
    ranks: {
      brokeByDay: (day) => `${day} দিনেই পকেট ফাঁকা`,
      hospitalized: "বেতনের আগেই হাসপাতাল",
      nightCoach: "নাইট-কোচ পলাতক",
      scamProof: "সার্টিফাইড স্ক্যাম-প্রুফ ঢাকাইয়া",
      gulshanLiquidity: "গুলশান ক্যাশ সারভাইভার",
      zenFarmgate: "ফার্মগেটের জেন মাস্টার",
      sprintLegend: "মাসশেষ ক্লাচ লিজেন্ড",
      mirpurVeteran: "মিরপুর জ্যামের ভেটেরান",
    },
    highlights: {
      scamProof: (scams, wallet) =>
        `${scams}টি ঢাকার স্ক্যাম এড়িয়ে ${wallet} নিয়ে ৩০ দিন পার করেছেন।`,
      gulshanLiquidity: (wallet) =>
        `হাতে ${wallet} রেখেই পুরো ৩০ দিন জয় করেছেন।`,
      zenFarmgate: (peace) =>
        `ঢাকার জ্যামেও ${peace}% মানসিক শান্তি ধরে রেখেছেন।`,
      sprintLegend: "মাত্র ৳৩,৫০০ নিয়ে মাসের শেষ ১০ দিন টিকে ছিলেন।",
      mirpurVeteran: (wallet) =>
        `পকেটে ${wallet} রেখে ৩০ দিনের ঢাকা চ্যালেঞ্জ জিতেছেন।`,
    },
    perkNotes: {
      ironStomach: "লোহার পেট: স্ট্রিট ফুডের ক্ষতি -৫০%",
      corporateDrain: "কর্পোরেট প্রেশার: -২% শান্তি",
      streetSmartsSave: "স্ট্রিট স্মার্টস: ক্ষতি -২৫% কম",
    },
  },
};

export function toBengaliDigits(input: string | number): string {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(input).replace(/\d/g, (d) => bn[Number(d)]);
}

export function formatNum(val: number, lang: Language): string {
  const formatted = val.toLocaleString("en-IN");
  return lang === "bn" ? toBengaliDigits(formatted) : formatted;
}
