"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import { CustomAvatarPortrait } from "@/components/ComicPortraits";
import { ARCHETYPES } from "@/data/archetypes";
import { formatNum, UI_STRINGS } from "@/data/i18n";
import { getCustomHeroResources } from "@/lib/gameEngine";
import {
  ArchetypeId,
  CustomAvatarConfig,
  CustomHeroConfig,
  Language,
} from "@/types/game";

interface CustomHeroBuilderProps {
  customHero: CustomHeroConfig;
  onChange: (next: CustomHeroConfig) => void;
  unlockedSecretHero: boolean;
  lang: Language;
}

const TOTAL_POINTS = 10;
const OUTFIT_COLORS = ["#F59E0B", "#38BDF8", "#10B981", "#EC4899", "#A78BFA"];
const SKIN_TONES = ["#EBBF99", "#DFB18B", "#CFA07A", "#B8835A"];

export function CustomHeroBuilder({
  customHero,
  onChange,
  unlockedSecretHero,
  lang,
}: CustomHeroBuilderProps) {
  const t = UI_STRINGS[lang];
  const usedPoints =
    customHero.walletPoints +
    customHero.energyPoints +
    customHero.peacePoints +
    customHero.smartsPoints;
  const remaining = TOTAL_POINTS - usedPoints;
  const previewRes = getCustomHeroResources(customHero);

  const availablePerks = ARCHETYPES.filter(
    (a) => !a.isSecret || unlockedSecretHero
  );

  const updateAvatar = (patch: Partial<CustomAvatarConfig>) => {
    onChange({
      ...customHero,
      avatar: { ...customHero.avatar, ...patch },
    });
  };

  const adjustStat = (
    field: "walletPoints" | "energyPoints" | "peacePoints" | "smartsPoints",
    delta: number
  ) => {
    const curr = customHero[field];
    const next = curr + delta;
    if (next < 0 || next > 5) return;
    if (delta > 0 && remaining <= 0) return;
    onChange({ ...customHero, [field]: next });
  };

  const statRows: {
    field: "walletPoints" | "energyPoints" | "peacePoints" | "smartsPoints";
    label: string;
    display: string;
  }[] = [
    {
      field: "walletPoints",
      label: t.meters.wallet,
      display: `৳${formatNum(previewRes.wallet, lang)}`,
    },
    {
      field: "energyPoints",
      label: t.meters.energy,
      display: `${formatNum(previewRes.energy, lang)}%`,
    },
    {
      field: "peacePoints",
      label: t.meters.peace,
      display: `${formatNum(previewRes.peace, lang)}%`,
    },
    {
      field: "smartsPoints",
      label: t.meters.streetSmarts,
      display: `${formatNum(previewRes.streetSmarts, lang)}%`,
    },
  ];

  return (
    <div className="rounded-2xl bg-[#121215] comic-panel p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
      {/* Left: Avatar & Name */}
      <div className="flex flex-col justify-between gap-2.5">
        <div className="flex items-center gap-3">
          <div className="shrink-0 rounded-xl overflow-hidden border-2 border-amber-400 shadow-[3px_3px_0px_#000]">
            <CustomAvatarPortrait
              avatar={customHero.avatar}
              mood="hyped"
              className="w-14 h-14 sm:w-16 sm:h-16"
            />
          </div>
          <div className="flex-1 min-w-0">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
              {lang === "bn" ? "আপনার নাম" : "HERO NAME"}
            </label>
            <input
              type="text"
              maxLength={16}
              value={customHero.name}
              onChange={(e) => onChange({ ...customHero, name: e.target.value })}
              placeholder={lang === "bn" ? "নাম লিখুন..." : "Enter name..."}
              className="w-full h-8 px-2.5 rounded-lg bg-[#09090B] border-2 border-zinc-700 focus:border-amber-400 outline-none font-display text-xs sm:text-sm font-bold text-zinc-50"
            />
          </div>
        </div>

        {/* Hair & Eyewear */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
              {lang === "bn" ? "চুল / ক্যাপ" : "HAIR / CAP"}
            </div>
            <div className="grid grid-cols-2 gap-1">
              {(["messy", "parted", "long", "cap"] as const).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => updateAvatar({ hairStyle: h })}
                  className={`h-6 rounded text-[10px] font-bold capitalize border ${
                    customHero.avatar.hairStyle === h
                      ? "bg-amber-400 border-zinc-950 text-zinc-950"
                      : "bg-[#09090B] border-zinc-800 text-zinc-400"
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
              {lang === "bn" ? "চশমা" : "EYEWEAR"}
            </div>
            <div className="grid grid-cols-3 gap-1 mb-1.5">
              {(["none", "glasses", "shades"] as const).map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => updateAvatar({ eyewear: e })}
                  className={`h-6 rounded text-[9px] font-bold capitalize border truncate px-0.5 ${
                    customHero.avatar.eyewear === e
                      ? "bg-amber-400 border-zinc-950 text-zinc-950"
                      : "bg-[#09090B] border-zinc-800 text-zinc-400"
                  }`}
                >
                  {e === "none" ? "Off" : e === "glasses" ? "Spec" : "Cool"}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-1">
              {OUTFIT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateAvatar({ outfitColor: c })}
                  style={{ backgroundColor: c }}
                  aria-label={`Outfit color ${c}`}
                  className={`h-5 w-5 rounded-full border-2 ${
                    customHero.avatar.outfitColor === c
                      ? "border-white scale-110"
                      : "border-zinc-900"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Skin Tone Swatches */}
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
            {lang === "bn" ? "স্কিন:" : "TONE:"}
          </span>
          <div className="flex items-center gap-1.5">
            {SKIN_TONES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => updateAvatar({ skinTone: s })}
                style={{ backgroundColor: s }}
                aria-label={`Skin tone ${s}`}
                className={`h-4 w-4 rounded-full border-2 ${
                  customHero.avatar.skinTone === s
                    ? "border-amber-400 scale-110"
                    : "border-zinc-800"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right: Stat Points + Perk Selector */}
      <div className="flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              {lang === "bn" ? "স্ট্যাট পয়েন্ট ভাগ করুন" : "ALLOCATE STAT POINTS"}
            </span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                remaining > 0
                  ? "bg-amber-400 text-zinc-950"
                  : "bg-emerald-500/20 text-emerald-400"
              }`}
            >
              {formatNum(remaining, lang)} {lang === "bn" ? "বাকি" : "LEFT"}
            </span>
          </div>

          <div className="space-y-1">
            {statRows.map((row) => (
              <div
                key={row.field}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#09090B] border border-zinc-800 px-2 py-1"
              >
                <span className="text-[11px] font-semibold text-zinc-300 w-16 truncate">
                  {row.label}
                </span>
                <span className="font-display text-xs font-extrabold text-zinc-50 tabular-nums">
                  {row.display}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => adjustStat(row.field, -1)}
                    disabled={customHero[row.field] <= 0}
                    className="h-5 w-5 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-35 flex items-center justify-center text-zinc-200"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustStat(row.field, 1)}
                    disabled={remaining <= 0 || customHero[row.field] >= 5}
                    className="h-5 w-5 rounded bg-zinc-800 hover:bg-amber-400 hover:text-zinc-950 disabled:opacity-35 flex items-center justify-center text-zinc-200"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pick 1 Perk */}
        <div>
          <label className="block text-[9px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
            {lang === "bn" ? "স্পেশাল পার্ক (১টি বাছুন)" : "PICK 1 SPECIAL PERK"}
          </label>
          <select
            value={customHero.perkSourceId}
            onChange={(e) =>
              onChange({
                ...customHero,
                perkSourceId: e.target.value as ArchetypeId,
              })
            }
            className="w-full h-8 px-2 rounded-lg bg-[#09090B] border-2 border-zinc-700 focus:border-amber-400 outline-none text-xs font-bold text-emerald-400"
          >
            {availablePerks.map((a) => (
              <option key={a.id} value={a.id} className="bg-[#121215] text-zinc-100">
                {t.archetypes[a.id].perkTitle} ({t.archetypes[a.id].characterName})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
