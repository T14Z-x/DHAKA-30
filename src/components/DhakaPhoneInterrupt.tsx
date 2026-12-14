"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, PhoneOff, ShieldAlert } from "lucide-react";
import { MiniGameResult } from "@/components/MiniGameCard";
import { soundEngine } from "@/lib/sound";
import { Language } from "@/types/game";

export type PhoneInterruptKind = "ammu_call" | "scam_call" | "messenger_kacchi";

interface DhakaPhoneInterruptProps {
  kind: PhoneInterruptKind;
  lang: Language;
  onComplete: (result: MiniGameResult) => void;
}

export function DhakaPhoneInterrupt({
  kind,
  lang,
  onComplete,
}: DhakaPhoneInterruptProps) {
  useEffect(() => {
    if (kind === "ammu_call" || kind === "scam_call") {
      soundEngine.playDangerAlert();
    } else {
      soundEngine.playCardDeal();
    }
  }, [kind]);

  if (kind === "messenger_kacchi") {
    return (
      <div className="w-full max-w-md mx-auto px-3 sm:px-4 py-2 flex-1 min-h-0 overflow-y-auto flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="my-auto w-full rounded-[26px] bg-[#0C0D12] border-[3px] border-zinc-700 shadow-[0_14px_40px_rgba(0,0,0,0.65)] overflow-hidden"
        >
          {/* Phone Top Notch + Messenger Header */}
          <div className="bg-[#181A22] px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-black text-zinc-50 leading-tight">
                  {lang === "bn" ? "ঢাকা বয়েজ / গ্যাং 💬" : "Dhaka Gang Group 💬"}
                </div>
                <div className="text-[10px] text-emerald-400 font-bold">
                  ● {lang === "bn" ? "৪ জন অ্যাক্টিভ" : "4 active now"}
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-[9px] font-display font-black text-blue-300">
              {lang === "bn" ? "লাইভ চ্যাট" : "LIVE CHAT"}
            </span>
          </div>

          {/* Realistic Chat Bubbles */}
          <div className="p-4 space-y-2.5 bg-[#09090B]">
            <div className="flex flex-col items-start">
              <span className="text-[10px] text-zinc-500 ml-2 mb-0.5">
                {lang === "bn" ? "সাকিব" : "Sakib"}
              </span>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-zinc-800 px-3.5 py-2 text-xs sm:text-sm text-zinc-100">
                {lang === "bn"
                  ? "ভাই রাত ১০টায় ধানমন্ডি কাচ্চি প্ল্যান!! সবাই আসতেছে 🔥"
                  : "Bro 10 PM Dhanmondi Kacchi plan!! Everyone is coming 🔥"}
              </div>
            </div>

            <div className="flex flex-col items-start">
              <span className="text-[10px] text-zinc-500 ml-2 mb-0.5">
                {lang === "bn" ? "মাহি" : "Mahi"}
              </span>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-zinc-800 px-3.5 py-2 text-xs sm:text-sm text-zinc-100">
                {lang === "bn"
                  ? "তুই না আসলে গ্রুপ থেকে রিমুভ! কী করবি বল?"
                  : "Skip today and you're kicked from the group! You in?"}
              </div>
            </div>

            {/* Quick Reply Chips */}
            <div className="pt-3 border-t border-zinc-800/80 space-y-1.5">
              <div className="text-[10px] font-display font-bold text-zinc-500 uppercase tracking-wider mb-1">
                {lang === "bn" ? "রিপ্লাই ট্যাপ করুন:" : "TAP A REPLY:"}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playCashGain();
                  onComplete({
                    won: true,
                    delta: { wallet: -650, energy: 12, peace: 16 },
                    punchline:
                      lang === "bn"
                        ? "কাচ্চি আর আড্ডায় মন পুরো ফ্রেশ! পকেট থেকে ৳৬৫০ গেল।"
                        : "Legendary kacchi night with the squad! Paid ৳650, gained huge Peace.",
                  });
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-display text-xs sm:text-sm font-extrabold transition-colors"
              >
                {lang === "bn"
                  ? "➤ \"আসতেছি ভাই! প্লেট রেডি রাখ!\" (-৳৬৫০ · +শান্তি)"
                  : "➤ \"On my way! Save me a plate!\" (-৳650 · +Peace)"}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onComplete({
                    won: true,
                    delta: { peace: 4, streetSmarts: 8 },
                    punchline:
                      lang === "bn"
                        ? "\"মাসশেষ, টাকা নাই\" বলায় ওরা হেসে মাফ করে দিল! ৳৬৫০ বাঁচল।"
                        : "Honest 'broke before payday' reply respected! Saved ৳650.",
                  });
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 font-display text-xs sm:text-sm font-bold transition-colors"
              >
                {lang === "bn"
                  ? "➤ \"দোস্ত পকেট ফাঁকা, বেতনের পর খাওয়াবো!\" (৳০)"
                  : "➤ \"Broke till payday bro, next week!\" (৳0)"}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onComplete({
                    won: true,
                    delta: { energy: 8, peace: -4 },
                    punchline:
                      lang === "bn"
                        ? "Seen করে ফোন সাইলেন্ট! শান্তিতে ঘুমালেন, বন্ধুরা একটু রাগল।"
                        : "Left them on Seen & slept early! +8% Energy, mild group-chat guilt.",
                  });
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 font-display text-xs sm:text-sm font-bold transition-colors"
              >
                {lang === "bn"
                  ? "➤ Seen করে চুপচাপ ঘুমিয়ে পড়ুন (+এনার্জি)"
                  : "➤ Leave on Seen & sleep early (+Energy)"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Incoming Call UI (Ammu OR Fake bKash Scammer!)
  const isScam = kind === "scam_call";

  return (
    <div className="w-full max-w-sm mx-auto px-3 sm:px-4 py-2 flex-1 min-h-0 overflow-y-auto flex flex-col">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className={`my-auto w-full rounded-[32px] p-6 text-center border-[3px] shadow-[0_18px_50px_rgba(0,0,0,0.7)] ${
          isScam
            ? "bg-gradient-to-b from-[#2A0A12] via-[#14090D] to-[#09090B] border-rose-500/70"
            : "bg-gradient-to-b from-[#0C261E] via-[#0B1412] to-[#09090B] border-emerald-400/60"
        }`}
      >
        <div className="text-[10px] font-display font-black uppercase tracking-[0.2em] text-zinc-400 mb-4">
          {lang === "bn" ? "ইনকামিং কল · ঢাকা মোবাইল" : "INCOMING CALL · DHAKA MOBILE"}
        </div>

        {/* Pulsing Caller Avatar */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.1, repeat: Infinity }}
          className={`h-20 w-20 mx-auto rounded-full border-4 flex items-center justify-center mb-4 shadow-lg ${
            isScam
              ? "bg-rose-500/20 border-rose-400 text-rose-300"
              : "bg-emerald-500/20 border-emerald-400 text-emerald-300"
          }`}
        >
          {isScam ? (
            <ShieldAlert className="h-9 w-9" />
          ) : (
            <span className="text-3xl">❤️</span>
          )}
        </motion.div>

        <h2 className="font-display text-2xl font-black text-zinc-50 leading-tight">
          {isScam
            ? "01798-441209"
            : lang === "bn"
            ? "আম্মু ❤️"
            : "Ammu ❤️"}
        </h2>
        <p className="text-xs font-semibold text-zinc-400 mt-1 mb-7">
          {isScam
            ? lang === "bn"
              ? "সন্দেহজনক কলার · বলছে 'বিকাশ হেড অফিস'"
              : "Unknown Caller · Claims 'bKash Head Office'"
            : lang === "bn"
            ? "বাসা থেকে কল আসছে · রিসিভ করবেন?"
            : "Calling from home · Pick up?"}
        </p>

        {/* Realistic Accept / Decline Circular Phone Buttons */}
        <div className="flex items-center justify-around gap-4 pt-2">
          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (isScam) {
                  soundEngine.playJackpotWin();
                  onComplete({
                    won: true,
                    isScamDodged: true,
                    delta: { peace: 8, streetSmarts: 10 },
                    punchline:
                      lang === "bn"
                        ? "ব্লক! ভুয়া ০১৭ বিকাশ কলারকে এক চাপে উড়িয়ে দিলেন!"
                        : "BLOCKED! Shut down a fake 017 bKash scammer in 1 tap!",
                  });
                } else {
                  soundEngine.playCashLoss();
                  onComplete({
                    won: false,
                    delta: { peace: -8, streetSmarts: 4 },
                    punchline:
                      lang === "bn"
                        ? "আম্মুর কল কেটে দিয়ে মনটা খারাপ হলো—পরে কল ব্যাক করতে হবে!"
                        : "Declined Ammu's call—instant guilt hit (-8% Peace)!",
                  });
                }
              }}
              className="h-16 w-16 rounded-full bg-rose-500 hover:bg-rose-400 text-white flex items-center justify-center border-2 border-zinc-950 shadow-[0_6px_20px_rgba(244,63,94,0.45)] active:scale-95 transition-transform"
              aria-label="Decline call"
            >
              <PhoneOff className="h-7 w-7" />
            </button>
            <span className="font-display text-[11px] font-extrabold text-rose-300">
              {isScam
                ? lang === "bn"
                  ? "ব্লক করুন"
                  : "Block"
                : lang === "bn"
                ? "কাটুন"
                : "Decline"}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (isScam) {
                  soundEngine.playCashLoss();
                  onComplete({
                    won: false,
                    delta: { wallet: -1800, peace: -12, streetSmarts: 8 },
                    punchline:
                      lang === "bn"
                        ? "ফাঁদে পা! কথায় ভুলিয়ে ৳১,৮০০ হাতিয়ে নিল প্রতারক!"
                        : "TRAPPED! Smooth-talking scammer drained ৳1,800!",
                  });
                } else {
                  soundEngine.playJackpotWin();
                  onComplete({
                    won: true,
                    delta: { wallet: 1500, energy: 8, peace: 16 },
                    punchline:
                      lang === "bn"
                        ? "আম্মু ভালোমন্দ জেনে ৳১,৫০০ বিকাশ করে দিলেন! মনটা ভরে গেল ❤️"
                        : "Ammu checked if you ate & bKashed ৳1,500 emergency pocket money! ❤️",
                  });
                }
              }}
              className="h-16 w-16 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center justify-center border-2 border-zinc-950 shadow-[0_6px_20px_rgba(16,185,129,0.45)] active:scale-95 transition-transform"
              aria-label="Accept call"
            >
              <Phone className="h-7 w-7" />
            </button>
            <span className="font-display text-[11px] font-extrabold text-emerald-300">
              {lang === "bn" ? "রিসিভ করুন" : "Accept"}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
