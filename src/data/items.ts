import { PocketItem, PocketItemId } from "@/types/game";

export const POCKET_ITEMS: PocketItem[] = [
  {
    id: "orsaline",
    cost: 250,
    consumable: true,
    name: { en: "Orsaline-N", bn: "ওরস্যালাইন" },
    shortDesc: {
      en: "Tap anytime for +25% Energy, or auto-revives at 0%!",
      bn: "ট্যাপ করলে +২৫% এনার্জি, বা ০% হলে অটো বাঁচায়!",
    },
  },
  {
    id: "rapid_pass",
    cost: 550,
    consumable: false,
    name: { en: "Rapid Pass", bn: "র‍্যাপিড পাস" },
    shortDesc: {
      en: "Cuts all Commute cash costs by 50% for the whole run.",
      bn: "পুরো খেলায় যাতায়াতের খরচ ৫০% কমিয়ে দেয়।",
    },
  },
  {
    id: "power_bank",
    cost: 650,
    consumable: false,
    name: { en: "Power Bank", bn: "পাওয়ার ব্যাংক" },
    shortDesc: {
      en: "Cuts Peace loss by 40% on Commute, Work & Weather cards.",
      bn: "যাতায়াত, কাজ ও আবহাওয়ায় শান্তির ক্ষতি ৪০% কমায়।",
    },
  },
  {
    id: "n95_mask",
    cost: 350,
    consumable: false,
    name: { en: "N95 Mask", bn: "এন৯৫ মাস্ক" },
    shortDesc: {
      en: "Cuts Energy loss by 45% on Weather & Commute cards.",
      bn: "আবহাওয়া ও জ্যামে এনার্জির ক্ষতি ৪৫% কমায়।",
    },
  },
  {
    id: "boro_bhai",
    cost: 900,
    consumable: true,
    name: { en: "Boro Bhai Card", bn: "বড় ভাই রেফারেন্স" },
    shortDesc: {
      en: "Tap on a Scam/Boss card to skip it free, or auto-saves at ৳0!",
      bn: "স্ক্যাম/বস কার্ডে ট্যাপ করে স্কিপ করুন, বা ৳০ হলে অটো বাঁচায়!",
    },
  },
  {
    id: "umbrella",
    cost: 600,
    consumable: false,
    name: { en: "Dhaka Umbrella", bn: "ঢাকার ছাতা" },
    shortDesc: {
      en: "Cuts all Weather & Monsoon cash and Energy hits by 50%.",
      bn: "বৃষ্টি ও আবহাওয়ার টাকা ও এনার্জির ক্ষতি ৫০% কমিয়ে দেয়।",
    },
  },
  {
    id: "malai_cha",
    cost: 400,
    consumable: true,
    name: { en: "Special Malai Cha", bn: "স্পেশাল মালাই চা" },
    shortDesc: {
      en: "Tap in HUD anytime for instant +25% Peace & +10% Energy!",
      bn: "ট্যাপ করলেই তাৎক্ষণিক +২৫% শান্তি ও +১০% এনার্জি!",
    },
  },
];

export const POCKET_ITEM_MAP: Record<PocketItemId, PocketItem> =
  Object.fromEntries(POCKET_ITEMS.map((item) => [item.id, item])) as Record<
    PocketItemId,
    PocketItem
  >;
