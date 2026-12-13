"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, PlusCircle, Sparkles, X } from "lucide-react";
import { saveCommunityCard } from "@/lib/persistence";
import { EventCategory, GameEvent, Language } from "@/types/game";

interface SubmitCardModalProps {
  lang: Language;
  onCardAdded: (card: GameEvent) => void;
  onClose: () => void;
}

export function SubmitCardModal({
  lang,
  onCardAdded,
  onClose,
}: SubmitCardModalProps) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState(lang === "bn" ? "মিরপুর ১০" : "Mirpur 10");
  const [category, setCategory] = useState<EventCategory>("scam");
  const [description, setDescription] = useState("");
  const [choiceA, setChoiceA] = useState("");
  const [choiceB, setChoiceB] = useState("");
  const [handle, setHandle] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const canSubmit =
    title.trim().length >= 3 &&
    description.trim().length >= 10 &&
    choiceA.trim().length >= 2 &&
    choiceB.trim().length >= 2;

  const buildCard = (): GameEvent => {
    const cleanHandle = handle.trim().replace(/^@/, "");
    const locSuffix = cleanHandle ? ` · by @${cleanHandle}` : "";
    return {
      id: `community_${Date.now()}`,
      title: title.trim(),
      location: `${location.trim() || "Dhaka"}${locSuffix}`,
      phase: "mid",
      category,
      isDanger: category === "scam",
      description: description.trim(),
      choices: [
        {
          id: "community_opt_a",
          label: choiceA.trim(),
          delta: { wallet: -500, peace: 10, streetSmarts: 6 },
          outcome:
            lang === "bn"
              ? "কমিউনিটি কার্ড! ঢাকায় এরকম অভিজ্ঞতা সবারই আছে!"
              : "Community card! Every Dhakaiya has lived through this exact moment!",
        },
        {
          id: "community_opt_b",
          label: choiceB.trim(),
          delta: { wallet: 400, energy: -8, streetSmarts: 8 },
          outcome:
            lang === "bn"
              ? "বুদ্ধি খাটিয়ে সামলে নিলেন—খাঁটি ঢাকাইয়া মুভ!"
              : "Handled it with pure Dhaka street smarts!",
        },
      ],
    };
  };

  const handleSaveToGame = () => {
    if (!canSubmit) return;
    const card = buildCard();
    saveCommunityCard(card);
    onCardAdded(card);
    setSaved(true);
  };

  const handleCopyForDev = async () => {
    if (!canSubmit) return;
    const card = buildCard();
    const text = `🏙️ DHAKA 30 COMMUNITY CARD SUBMISSION\nTitle: ${card.title}\nLocation: ${card.location}\nCategory: ${card.category}\nStory: ${card.description}\nChoice 1: ${card.choices[0].label}\nChoice 2: ${card.choices[1].label}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#121215] comic-panel p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-zinc-800">
          <div>
            <h2 className="font-display text-base sm:text-lg font-black text-zinc-50 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" />
              {lang === "bn" ? "আপনার ঢাকার কার্ড বানান!" : "Create a Dhaka Card!"}
            </h2>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              {lang === "bn"
                ? "আপনার বাস্তব অভিজ্ঞতা এখনই গেমে যোগ করুন বা আমাদের পাঠান!"
                : "Add your own Dhaka trauma straight into your game deck!"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-md bg-zinc-900 border border-zinc-700 text-zinc-300 flex items-center justify-center shrink-0"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {saved ? (
          <div className="py-6 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-emerald-400/20 border-2 border-emerald-400 text-emerald-300 flex items-center justify-center mx-auto">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-black text-zinc-50">
              {lang === "bn" ? "আপনার কার্ড গেমে যোগ হয়েছে!" : "Card Added to Your Deck!"}
            </h3>
            <p className="text-xs text-zinc-400">
              {lang === "bn"
                ? "পরের রানেই আপনার বানানো কার্ডটি গেমে চলে আসবে! চাইলে কপি করে আমাদেরও পাঠাতে পারেন।"
                : "Your custom card will now appear in your runs! You can also copy it to submit to the official deck."}
            </p>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={handleCopyForDev}
                className="flex-1 h-10 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-100 font-display text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Copy className="h-3.5 w-3.5 text-amber-400" />
                {copied
                  ? lang === "bn"
                    ? "কপি হয়েছে!"
                    : "Copied!"
                  : lang === "bn"
                  ? "টেক্সট কপি করুন"
                  : "Copy Submission"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 rounded-xl bg-amber-400 text-zinc-950 font-display text-xs font-black border-2 border-zinc-950"
              >
                {lang === "bn" ? "ঠিক আছে" : "Done"}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div>
              <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                {lang === "bn" ? "কার্ডের শিরোনাম *" : "Card Title *"}
              </label>
              <input
                type="text"
                maxLength={48}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "যেমন: রিকশাওয়ালার সাথে ১০ টাকা নিয়ে তর্ক"
                    : "e.g. Rickshaw Mama's ৳10 Change Drama"
                }
                className="w-full h-9 px-3 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                  {lang === "bn" ? "এলাকা" : "Location"}
                </label>
                <input
                  type="text"
                  maxLength={24}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                  {lang === "bn" ? "ক্যাটাগরি" : "Category"}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventCategory)}
                  className="w-full h-9 px-2.5 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="scam">{lang === "bn" ? "স্ক্যাম" : "Scam"}</option>
                  <option value="commute">{lang === "bn" ? "যাতায়াত" : "Commute"}</option>
                  <option value="housing">{lang === "bn" ? "বাসা / বিল" : "Housing"}</option>
                  <option value="food">{lang === "bn" ? "খাবার" : "Food"}</option>
                  <option value="social">{lang === "bn" ? "আড্ডা / আত্মীয়" : "Social"}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                {lang === "bn" ? "ঘটনা (১–২ লাইন) *" : "Situation (1–2 sentences) *"}
              </label>
              <textarea
                rows={2}
                maxLength={150}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "কী হয়েছিল লিখুন..."
                    : "Describe the authentic Dhaka moment..."
                }
                className="w-full p-2.5 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                  {lang === "bn" ? "অপশন ১ *" : "Choice 1 *"}
                </label>
                <input
                  type="text"
                  maxLength={42}
                  value={choiceA}
                  onChange={(e) => setChoiceA(e.target.value)}
                  placeholder={lang === "bn" ? "টাকা দিয়ে ঝামেলা মেটান" : "Pay & walk away"}
                  className="w-full h-9 px-2.5 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                  {lang === "bn" ? "অপশন ২ *" : "Choice 2 *"}
                </label>
                <input
                  type="text"
                  maxLength={42}
                  value={choiceB}
                  onChange={(e) => setChoiceB(e.target.value)}
                  placeholder={lang === "bn" ? "দামাদামি করে জিতুন" : "Haggle like a pro"}
                  className="w-full h-9 px-2.5 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                {lang === "bn" ? "আপনার নাম / @হ্যান্ডেল (ঐচ্ছিক)" : "Your @handle (Optional)"}
              </label>
              <input
                type="text"
                maxLength={20}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@dhaka_survivor"
                className="w-full h-9 px-3 rounded-lg bg-[#09090B] border border-zinc-700 text-zinc-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleSaveToGame}
              className={`w-full h-11 rounded-xl font-display font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 border-2 border-zinc-950 transition-all mt-1 ${
                canSubmit
                  ? "bg-amber-400 hover:bg-amber-300 text-zinc-950 shadow-[3px_3px_0px_#000]"
                  : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
              }`}
            >
              <PlusCircle className="h-4 w-4" />
              {lang === "bn"
                ? "আমার গেমে কার্ডটি যোগ করুন!"
                : "ADD CARD TO MY GAME DECK!"}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
