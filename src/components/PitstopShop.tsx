"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Package, ShoppingBag } from "lucide-react";
import { formatNum, UI_STRINGS } from "@/data/i18n";
import { POCKET_ITEM_MAP } from "@/data/items";
import { Language, PocketItemId } from "@/types/game";

interface PitstopShopProps {
  offers: PocketItemId[];
  ownedItems: PocketItemId[];
  wallet: number;
  lang: Language;
  onBuy: (itemId: PocketItemId) => void;
  onSkip: () => void;
}

export function PitstopShop({
  offers,
  ownedItems,
  wallet,
  lang,
  onBuy,
  onSkip,
}: PitstopShopProps) {
  const t = UI_STRINGS[lang];
  const isFull = ownedItems.length >= 3;

  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 py-2 flex-1 min-h-0 overflow-y-auto flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="my-auto rounded-2xl bg-[#121215] comic-panel p-3.5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b-2 border-zinc-800">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-400 text-zinc-950 border-2 border-zinc-950 text-[11px] font-extrabold uppercase tracking-wider">
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{t.pitstopTitle}</span>
          </div>
          <span className="font-display text-xs font-bold text-zinc-400">
            {ownedItems.length} / 3
          </span>
        </div>

        <p className="text-xs sm:text-sm text-zinc-300 mb-3.5">
          {t.pitstopSubtitle}
        </p>

        <div className="flex flex-col gap-2 mb-4">
          {offers.map((id) => {
            const item = POCKET_ITEM_MAP[id];
            const alreadyOwned = ownedItems.includes(id);
            const canAfford = wallet >= item.cost;
            const disabled = alreadyOwned || isFull || !canAfford;

            return (
              <button
                key={id}
                type="button"
                disabled={disabled}
                onClick={() => onBuy(id)}
                className={`w-full text-left rounded-xl p-3 flex items-center justify-between gap-3 ${
                  disabled
                    ? "border-2 border-zinc-800/70 bg-[#09090B]/50 opacity-60 cursor-not-allowed"
                    : "comic-btn bg-[#09090B] hover:bg-zinc-900 hover:border-amber-400"
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="shrink-0 h-8 w-8 rounded-lg bg-[#18181B] border-2 border-zinc-700 flex items-center justify-center text-amber-400">
                    <Package className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-extrabold text-zinc-50 leading-tight">
                      {item.name[lang]}
                    </div>
                    <p className="text-[11px] sm:text-xs text-zinc-400 leading-snug mt-0.5">
                      {item.shortDesc[lang]}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 px-2.5 py-1 rounded-md font-display text-xs font-extrabold border-2 tabular-nums ${
                    alreadyOwned
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                      : isFull
                      ? "bg-zinc-900 border-zinc-700 text-zinc-500"
                      : canAfford
                      ? "bg-amber-400 border-zinc-950 text-zinc-950"
                      : "bg-zinc-900 border-zinc-800 text-rose-400"
                  }`}
                >
                  {alreadyOwned
                    ? t.pitstopOwned
                    : isFull
                    ? t.pitstopFull
                    : `৳${formatNum(item.cost, lang)}`}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="w-full h-10 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-display font-extrabold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-1.5 border-2 border-zinc-950 shadow-[3px_3px_0px_#000] active:translate-x-[1px] active:translate-y-[1px]"
        >
          <span>{t.pitstopSkip}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    </div>
  );
}
