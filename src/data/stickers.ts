import { StickerDef } from "@/types/game";

export const STICKERS: StickerDef[] = [
  {
    id: "first_survivor",
    title: { en: "Day 30 Veteran", bn: "৩০ দিনের যোদ্ধা" },
    description: {
      en: "Survive all 30 days in Dhaka.",
      bn: "ঢাকায় টানা ৩০ দিন টিকে থাকুন।",
    },
    tone: "emerald",
  },
  {
    id: "scam_buster",
    title: { en: "Scam Buster", bn: "স্ক্যাম বাস্টার" },
    description: {
      en: "Dodge 4 or more Dhaka scams in a single run.",
      bn: "এক খেলায় ৪ বা তার বেশি স্ক্যাম এড়িয়ে যান।",
    },
    tone: "amber",
  },
  {
    id: "broke_week_one",
    title: { en: "Broke in Week 1", bn: "১ম সপ্তাহেই ফকির" },
    description: {
      en: "Hit ৳0 before Day 10. Painfully iconic.",
      bn: "১০ দিনের আগেই পকেট ৳০ হয়ে গেছে।",
    },
    tone: "rose",
  },
  {
    id: "gulshan_whale",
    title: { en: "Gulshan Liquidity", bn: "গুলশান ক্যাশ কিং" },
    description: {
      en: "Finish Day 30 with ৳15,000 or more.",
      bn: "হাতে ৳১৫,০০০+ রেখে ৩০ দিন শেষ করুন।",
    },
    tone: "emerald",
  },
  {
    id: "clutch_taka",
    title: { en: "Clutch ৳500 Survivor", bn: "শেষ টাকার হিরো" },
    description: {
      en: "Win Day 30 with less than ৳1,000 left.",
      bn: "৳১,০০০-এর কম টাকা নিয়েও ৩০ দিন জিতুন।",
    },
    tone: "amber",
  },
  {
    id: "sprint_champ",
    title: { en: "Salary-Week Clutch", bn: "মাসশেষ চ্যাম্পিয়ন" },
    description: {
      en: "Beat the 10-Day Salary Sprint starting with ৳3,500.",
      bn: "৳৩,৫০০ নিয়ে মাসশেষ স্প্রিন্ট জিতুন।",
    },
    tone: "violet",
  },
  {
    id: "daily_warrior",
    title: { en: "Daily Challenger", bn: "ডেইলি চ্যালেঞ্জার" },
    description: {
      en: "Complete a Daily Seeded Challenge run.",
      bn: "একটি ডেইলি সিড চ্যালেঞ্জ সম্পূর্ণ করুন।",
    },
    tone: "amber",
  },
  {
    id: "lucky_gambler",
    title: { en: "Dhaka Daredevil", bn: "কপাল ভালো!" },
    description: {
      en: "Win 2 Press-Your-Luck gamble rolls in one run.",
      bn: "এক খেলায় ২টি ঝুঁকিপূর্ণ ভাগ্য-রোল জিতুন।",
    },
    tone: "violet",
  },
  {
    id: "singara_immortal",
    title: { en: "Singara Immortal", bn: "সিঙ্গারা অমর" },
    description: {
      en: "Survive after eating street food or using Orsaline.",
      bn: "স্ট্রিট ফুড বা ওরস্যালাইন নিয়েও টিকে থাকুন।",
    },
    tone: "emerald",
  },
  {
    id: "night_coach",
    title: { en: "Night-Coach Ticket", bn: "নাইট-কোচ টিকিট" },
    description: {
      en: "Hit 0% Mental Peace and rage-quit Dhaka.",
      bn: "শান্তি ০% হয়ে রাতের কোচে বাড়ি ফিরুন।",
    },
    tone: "rose",
  },
  {
    id: "story_weaver",
    title: { en: "Karma Collector", bn: "কর্মফল সংগ্রাহক" },
    description: {
      en: "Experience 2 or more chained consequences in one run.",
      bn: "এক খেলায় ২+ চেইন পরিণতির মুখোমুখি হোন।",
    },
    tone: "violet",
  },
  {
    id: "flow_master",
    title: { en: "Dhaka Flow State", bn: "ঢাকাইয়া ফ্লো" },
    description: {
      en: "Trigger the Dhaka Flow streak buff during a run.",
      bn: "খেলার মাঝে ঢাকাইয়া ফ্লো বাফ চালু করুন।",
    },
    tone: "amber",
  },
];

export const STICKER_MAP = Object.fromEntries(
  STICKERS.map((s) => [s.id, s])
);
