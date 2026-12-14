"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { DHAKA_AREAS, DhakaAreaDef } from "@/data/dhakaAreas";
import { Language } from "@/types/game";

interface RouteSelectProps {
  day: number;
  offers: DhakaAreaDef[];
  lang: Language;
  onChoose: (areaId: DhakaAreaDef["id"]) => void;
}

export function RouteSelect({ day, offers, lang, onChoose }: RouteSelectProps) {
  const isBangla = lang === "bn";

  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 py-2 flex-1 min-h-0 overflow-y-auto flex flex-col">
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="my-auto rounded-2xl bg-[#121215] comic-panel p-4 sm:p-6"
      >
        <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-amber-400 text-zinc-950 border-2 border-zinc-950 text-[11px] font-extrabold uppercase tracking-wider">
          <MapPin className="h-3.5 w-3.5" />
          {isBangla ? `দিন ${day} · নতুন রুট` : `DAY ${day} · PICK A ROUTE`}
        </div>
        <h1 className="mt-3 font-display text-xl sm:text-2xl font-black text-zinc-50">
          {isBangla ? "পরের কয়েক দিন কোথায়?" : "Where to for the next stretch?"}
        </h1>
        <p className="mt-1.5 mb-4 text-xs sm:text-sm text-zinc-400">
          {isBangla
            ? "এলাকা বেছে নিন—সেখানে মানানসই ঘটনা সামনে আসার সম্ভাবনা একটু বেশি।"
            : "Pick a neighborhood. Events that fit the area will be a little more likely."}
        </p>

        <div className="grid gap-2">
          {offers.map((area, index) => (
            <motion.button
              key={area.id}
              type="button"
              initial={{ opacity: 0, x: index % 2 === 0 ? -8 : 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => onChoose(area.id)}
              className="comic-btn w-full rounded-xl bg-[#09090B] hover:bg-zinc-900 p-3.5 text-left flex items-center justify-between gap-3"
            >
              <span className="min-w-0">
                <span className="block font-display text-sm sm:text-base font-extrabold text-zinc-50">
                  {area.name[lang]}
                </span>
                <span className="block mt-0.5 text-[11px] sm:text-xs text-zinc-400">
                  {area.routeHint[lang]}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-amber-400" />
            </motion.button>
          ))}
        </div>
        <p className="mt-3 text-center text-[10px] text-zinc-500">
          {isBangla
            ? `ঢাকা এলাকার তথ্য · ${DHAKA_AREAS.length}টি এলাকা`
            : `Neighborhood influence is subtle · ${DHAKA_AREAS.length} areas in Dhaka`}
        </p>
      </motion.section>
    </div>
  );
}
