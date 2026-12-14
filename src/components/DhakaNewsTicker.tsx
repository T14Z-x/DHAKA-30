"use client";

import React from "react";
import { motion } from "framer-motion";
import { Language } from "@/types/game";

interface DhakaNewsTickerProps {
  headlines: string[];
  lang: Language;
}

export function DhakaNewsTicker({ headlines, lang }: DhakaNewsTickerProps) {
  const joined =
    headlines.length > 0
      ? headlines.join("   ★   ")
      : lang === "bn"
      ? "ফার্মগেটে জ্যাম স্বাভাবিক · মিরপুরে রিকশাভাড়া ঊর্ধ্বমুখী · রাত ২টায় ডেসকো মিটার চেক করুন!"
      : "Farmgate gridlock steady · Mirpur rickshaw fares surging · Check your DESCO meter before 2 AM!";

  return (
    <div className="w-full h-7 bg-[#09090B]/95 border-t border-zinc-800 flex items-center overflow-hidden shrink-0 select-none z-20">
      <div className="h-full px-2.5 bg-rose-600 text-zinc-50 font-display text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shrink-0 z-10 shadow-[4px_0_12px_rgba(0,0,0,0.8)]">
        <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        <span>{lang === "bn" ? "ব্রেকিং" : "LIVE"}</span>
      </div>
      <div className="flex-1 overflow-hidden whitespace-nowrap">
        <motion.div
          key={joined}
          initial={{ x: "100%" }}
          animate={{ x: "-100%" }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="inline-block font-display text-[11px] font-bold text-zinc-300 pr-12"
        >
          {joined}
        </motion.div>
      </div>
    </div>
  );
}
