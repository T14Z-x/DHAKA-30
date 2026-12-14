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
  sfxLucky: string;
  sfxBusted: string;
  bossBadge: string;
  bossCountdown: (days: number) => string;
  flowBadge: string;
  gambleLabel: (pct: number) => string;
  pitstopTitle: string;
  pitstopSubtitle: string;
  pitstopSkip: string;
  pitstopOwned: string;
  pitstopFull: string;
  pocketEmpty: string;
  stickerBookTitle: string;
  newStickerBanner: string;
  secretHeroUnlocked: string;
  lockedHeroHint: string;
  dailyStreakLabel: (n: number) => string;
  hudQuips: {
    good: string[];
    bad: string[];
    scamDodged: string[];
    boss: string[];
  };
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
      standard: { label: "Story Run", meta: "30 Days" },
      daily: { label: "Daily Seed", meta: "" },
      sprint: { label: "10d Sprint", meta: "Day 21 · ৳3.5k" },
      free: { label: "Free Run", meta: "Custom Hero" },
    },
    startButtons: {
      standard: "START STORY RUN (DAY 1)",
      daily: "START DAILY CHALLENGE",
      sprint: "START 10-DAY SPRINT",
      free: "START FREE RUN (CUSTOM)",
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
    sfxLucky: "LUCKY!",
    sfxBusted: "BUSTED!",
    bossBadge: "BOSS DAY",
    bossCountdown: (d) => `BOSS IN ${d}D`,
    flowBadge: "DHAKA FLOW",
    gambleLabel: (pct) => `${pct}% LUCK`,
    pitstopTitle: "NEW MARKET PITSTOP",
    pitstopSubtitle: "Stock up before the next stretch (Max 3 pocket slots)",
    pitstopSkip: "Skip & Save Cash",
    pitstopOwned: "OWNED",
    pitstopFull: "POCKET FULL",
    pocketEmpty: "Empty",
    stickerBookTitle: "DHAKA STICKER BOOK",
    newStickerBanner: "NEW STICKER UNLOCKED!",
    secretHeroUnlocked: "SECRET HERO UNLOCKED: TARIQ (PURAN DHAKA HEIR)!",
    lockedHeroHint: "Survive Day 30 once to unlock",
    dailyStreakLabel: (n) => `${n}D STREAK`,
    hudQuips: {
      good: ["Easy!", "Smooth!", "Payday soon!", "Boss move!"],
      bad: ["Traffic again?!", "My wallet...", "Dhur!", "Need cha..."],
      scamDodged: ["Not today!", "Nice try!", "Scam proof!"],
      boss: ["Here we go...", "Hold tight!", "Big day!"],
    },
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
      bcs: {
        characterName: "Sajjad",
        name: "The BCS Aspirant",
        subtitle: "Nilkhet Guidebook Veteran",
        perkTitle: "Encyclopedia Brain",
        perkDescription: "Starts at 80% Smarts—unlocks hidden moves & -25% scam loss.",
        drawbackDescription: "Tightest budget (৳7k) & -3% Peace on relatives/social cards.",
      },
      doctor: {
        characterName: "Dr. Mim",
        name: "The Intern Doctor",
        subtitle: "36-Hour Ward Survivor",
        perkTitle: "Medical Immunity",
        perkDescription: "Starts with free Orsaline-N & immune to street-food Energy hits.",
        drawbackDescription: "Starts at 55% Energy & -3% extra Energy on work shifts.",
      },
      rider: {
        characterName: "Kamal",
        name: "The Ride-Share Hustler",
        subtitle: "Dhaka Alleyway Navigator",
        perkTitle: "Shortcut Master",
        perkDescription: "Commute costs -50% & earns +৳150 side-tips on traffic cards.",
        drawbackDescription: "Monsoon/weather cards cost an extra ৳200 in bike upkeep.",
      },
      creator: {
        characterName: "Farhana",
        name: "The Content Creator",
        subtitle: "Banani 11 Reels & Matcha",
        perkTitle: "Brand Collab",
        perkDescription: "+5% Peace & 35% chance for +৳1,200 tip on Social/Food cards.",
        drawbackDescription: "Algorithm anxiety: -3% extra Peace on negative turns.",
      },
      founder: {
        characterName: "Arnob",
        name: "The Startup Founder",
        subtitle: "Pitch Decks & Burn Rate",
        perkTitle: "High-Roller",
        perkDescription: "All positive cash gains & gamble wins pay +25% extra.",
        drawbackDescription: "Daily -৳250 burn rate & fragile 50% starting Peace.",
      },
      rony: {
        characterName: "Rony",
        name: "Tong Philosopher",
        subtitle: "2 AM Tea Stall & Smoke Regular",
        perkTitle: "Tong Intel",
        perkDescription: "Starts at 75% Smarts & +10% Peace on Social/Adda cards.",
        drawbackDescription: "Smoke Tax: Work & stressful turns cost -৳150 & -2% Energy.",
      },
      kabir: {
        characterName: "Kabir",
        name: "Banani Nightlife",
        subtitle: "Rooftop Parties & Checkposts",
        perkTitle: "VIP Connections",
        perkDescription: "Starts with ৳24,000 & +10% Peace on Social & Food cards.",
        drawbackDescription: "Party Tab: Social costs +25% cash & commute drains -5% Energy.",
      },
      puran_dhaka: {
        characterName: "Tariq",
        name: "Puran Dhaka Heir",
        subtitle: "Nazirabazar Royalty",
        perkTitle: "Nawab's Charm",
        perkDescription: "+15% Gamble luck & +5% Peace on Social/Food cards.",
        drawbackDescription: "Hospitality tax: Social & food costs +20% cash.",
      },
      expat: {
        characterName: "Zayan",
        name: "Returning Expat",
        subtitle: "Jet-Lagged Probashi",
        perkTitle: "Foreign Savings",
        perkDescription: "Starts with ৳32,000 & +৳1,200 consulting bonus on Work cards.",
        drawbackDescription: "Tourist Tax: Scams, commute & food cost +30% extra!",
      },
      vlogger: {
        characterName: "Sadia",
        name: "Food Vlogger",
        subtitle: "Old-Dhaka Street Critic",
        perkTitle: "Sponsored Bite",
        perkDescription: "Food cards give +8% Energy & 40% chance for +৳1,000 tip.",
        drawbackDescription: "Food Coma: Commute & weather drain -4% extra Energy.",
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
      standard: { label: "স্টোরি রান", meta: "৩০ দিন" },
      daily: { label: "ডেইলি চ্যালেঞ্জ", meta: "" },
      sprint: { label: "১০ দিন স্প্রিন্ট", meta: "দিন ২১ · ৳৩.৫কে" },
      free: { label: "ফ্রি রান", meta: "কাস্টম হিরো" },
    },
    startButtons: {
      standard: "স্টোরি রান শুরু (দিন ১)",
      daily: "ডেইলি চ্যালেঞ্জ শুরু",
      sprint: "১০ দিনের স্প্রিন্ট শুরু",
      free: "ফ্রি রান শুরু (কাস্টম)",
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
    sfxLucky: "কপাল ভালো!",
    sfxBusted: "ধরা খাইছে!",
    bossBadge: "বস ডে",
    bossCountdown: (d) => `${toBengaliDigits(d)} দিনে বস`,
    flowBadge: "ঢাকাইয়া ফ্লো",
    gambleLabel: (pct) => `${toBengaliDigits(pct)}% ভাগ্য`,
    pitstopTitle: "নিউ মার্কেট পিটস্টপ",
    pitstopSubtitle: "পরের ধাপের আগে পকেটে জিনিস নিন (সর্বোচ্চ ৩টি)",
    pitstopSkip: "স্কিপ করে টাকা বাঁচান",
    pitstopOwned: "আছে",
    pitstopFull: "পকেট ফুল",
    pocketEmpty: "খালি",
    stickerBookTitle: "ঢাকা স্টিকার বুক",
    newStickerBanner: "নতুন স্টিকার আনলক!",
    secretHeroUnlocked: "সিক্রেট হিরো আনলক: তারিক (পুরান ঢাকার নবাব)!",
    lockedHeroHint: "আনলক করতে একবার ৩০ দিন জিতুন",
    dailyStreakLabel: (n) => `${toBengaliDigits(n)} দিন স্ট্রিক`,
    hudQuips: {
      good: ["জোস!", "চিল!", "হয়ে গেছে!", "বস মুভ!"],
      bad: ["আবার জ্যাম?!", "পকেট শেষ...", "ধুর!", "চা লাগবে..."],
      scamDodged: ["আজকে না!", "ভালো চেষ্টা!", "ধরা খাইনি!"],
      boss: ["এবার আসল খেলা!", "ধৈর্য ধরো!", "বড় দিন!"],
    },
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
      bcs: {
        characterName: "সাজ্জাদ",
        name: "বিসিএস প্রার্থী",
        subtitle: "নীলক্ষেত গাইডবুক যোদ্ধা",
        perkTitle: "এনসাইক্লোপিডিয়া ব্রেন",
        perkDescription: "শুরুতেই ৮০% বুদ্ধি—গোপন অপশন ও স্ক্যামে ২৫% কম ক্ষতি।",
        drawbackDescription: "পকেটে মাত্র ৳৭,০০০ আর আত্মীয়/আড্ডায় -৩% শান্তি।",
      },
      doctor: {
        characterName: "ডা. মিম",
        name: "ইন্টার্ন ডাক্তার",
        subtitle: "৩৬ ঘণ্টা ওয়ার্ড শিফট",
        perkTitle: "মেডিকেল ইমিউনিটি",
        perkDescription: "ফ্রি ওরস্যালাইন নিয়ে শুরু ও স্ট্রিট ফুডে এনার্জি কমে না।",
        drawbackDescription: "শুরুর এনার্জি মাত্র ৫৫% ও কাজের কার্ডে -৩% এনার্জি।",
      },
      rider: {
        characterName: "কামাল",
        name: "রাইড-শেয়ার রাইডার",
        subtitle: "ঢাকার শর্টকাট মাস্টার",
        perkTitle: "শর্টকাট মাস্টার",
        perkDescription: "যাতায়াত খরচ -৫০% ও জ্যাম কার্ডে +৳১৫০ সাইড-টিপ।",
        drawbackDescription: "বৃষ্টি/আবহাওয়া কার্ডে বাইক খরচে অতিরিক্ত -৳২০০।",
      },
      creator: {
        characterName: "ফারহানা",
        name: "কনটেন্ট ক্রিয়েটর",
        subtitle: "বনানী ১১ রিলস ও ম্যাচা",
        perkTitle: "ব্র্যান্ড কোলাব",
        perkDescription: "আড্ডা/খাবারে +৫% শান্তি ও ৩৫% চান্সে +৳১,২০০ কোলাব টিপ।",
        drawbackDescription: "খারাপ ফলাফলে অ্যালগরিদম চাপে অতিরিক্ত -৩% শান্তি।",
      },
      founder: {
        characterName: "অর্ণব",
        name: "স্টার্টআপ ফাউন্ডার",
        subtitle: "পিচ ডেক ও বার্ন রেট",
        perkTitle: "হাই-রোলার",
        perkDescription: "সব ক্যাশ আয় ও ভাগ্য-রোল জয়ে +২৫% অতিরিক্ত টাকা।",
        drawbackDescription: "প্রতিদিন -৳২৫০ বার্ন রেট ও শুরুর শান্তি মাত্র ৫০%।",
      },
      rony: {
        characterName: "রনি",
        name: "টং-এর দার্শনিক",
        subtitle: "রাত ২টার টং ও ধোঁয়া",
        perkTitle: "টং নেটওয়ার্ক",
        perkDescription: "শুরুতেই ৭৫% বুদ্ধি ও আড্ডা/সোশ্যাল কার্ডে +১০% শান্তি।",
        drawbackDescription: "সিগারেট খরচ: কাজের ও চাপের টার্নে -৳১৫০ ও -২% এনার্জি।",
      },
      kabir: {
        characterName: "কবির",
        name: "নাইটলাইফ কবির",
        subtitle: "রুফটপ পার্টি ও চেকপোস্ট",
        perkTitle: "ভিআইপি কানেকশন",
        perkDescription: "শুরুতেই ৳২৪,০০০ ও আড্ডা/খাবার কার্ডে +১০% শান্তি।",
        drawbackDescription: "পার্টি বিল: আড্ডায় +২৫% খরচ ও যাতায়াতে -৫% এনার্জি।",
      },
      puran_dhaka: {
        characterName: "তারিক",
        name: "পুরান ঢাকার নবাব",
        subtitle: "নাজিরাবাজার রয়্যালটি",
        perkTitle: "নবাবি লাক",
        perkDescription: "ভাগ্য-রোলে +১৫% বেশি চান্স আর আড্ডা/খাবারে +৫% শান্তি।",
        drawbackDescription: "আপ্যায়ন ট্যাক্স: খাবার ও আড্ডায় ২০% বেশি খরচ।",
      },
      expat: {
        characterName: "জায়ান",
        name: "প্রবাসী রিটার্নি",
        subtitle: "বিদেশ ফেরত ঢাকাইয়া",
        perkTitle: "ডলার সেভিংস",
        perkDescription: "শুরুতেই ৳৩২,০০০ ও কাজের কার্ডে +৳১,২০০ কনসাল্টিং বোনাস।",
        drawbackDescription: "ট্যুরিস্ট ট্যাক্স: স্ক্যাম, যাতায়াত ও খাবারে ৩০% বেশি খরচ!",
      },
      vlogger: {
        characterName: "সাদিয়া",
        name: "ফুড ভ্লগার",
        subtitle: "পুরান ঢাকা ফুড রিভিউয়ার",
        perkTitle: "স্পন্সরড বাইট",
        perkDescription: "খাবারের কার্ডে +৮% এনার্জি ও ৪০% চান্সে +৳১,০০০ টিপ!",
        drawbackDescription: "ফুড কোমা: যাতায়াত ও আবহাওয়ায় অতিরিক্ত -৪% এনার্জি।",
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
