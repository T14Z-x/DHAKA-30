"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bus, ShieldAlert, Zap } from "lucide-react";
import { NpcComicPortrait } from "@/components/ComicPortraits";
import { formatNum, toBengaliDigits } from "@/data/i18n";
import { soundEngine } from "@/lib/sound";
import { Language, MiniGameType, ResourceDelta } from "@/types/game";

export interface MiniGameResult {
  won: boolean;
  delta: ResourceDelta;
  punchline: string;
  isScamDodged?: boolean;
}

interface MiniGameCardProps {
  type: MiniGameType;
  day: number;
  lang: Language;
  onComplete: (result: MiniGameResult) => void;
}

const SCAM_PAIRS = [
  {
    real: {
      sender: "bKash",
      body: "You have received Tk 2,500.00 from 01711XXXXXX. Fee Tk 0.00. Balance Tk 4,250.00. TrxID 9K8L7M6N5P.",
    },
    fake: {
      sender: "01798-441209",
      body: "Cash-ln Tk 2,500.00 successful from 01798441209. Pls refund urgent to this number. TrxID BK001.",
    },
  },
  {
    real: {
      sender: "Nagad",
      body: "Money Received. Amount: Tk 1,800.00. Sender: 01819XXXXXX. TxnID: 72AB91CD. Balance: Tk 3,120.00.",
    },
    fake: {
      sender: "Nagad-Alert",
      body: "Your Nagad a/c will be BLOCKED! Click nagad-verify-bd.xyz and enter PIN to keep active.",
    },
  },
  {
    real: {
      sender: "bKash",
      body: "Payment Tk 450.00 to Shwapno successful. Ref: 102. Balance Tk 2,890.00. TrxID 8P2Q4R6S1T.",
    },
    fake: {
      sender: "bKahs",
      body: "Congrats! You won Tk 15,000 Eid Bonus! Send Tk 200 processing fee to 01922XXXXXX now.",
    },
  },
];

export function MiniGameCard({
  type,
  day,
  lang,
  onComplete,
}: MiniGameCardProps) {
  const finishedRef = useRef(false);

  // -------------------------------------------------------------------------
  // 1. BUS JUMP (One-Tap Timing Bar)
  // -------------------------------------------------------------------------
  const [markerPos, setMarkerPos] = useState(10);
  const posRef = useRef(10);
  const dirRef = useRef(1);

  useEffect(() => {
    if (type !== "bus_jump") return;
    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(40, now - lastTime) / 1000;
      lastTime = now;
      // Comfortable readable speed across 0..100
      let next = posRef.current + dirRef.current * dt * 98;
      if (next >= 100) {
        next = 100;
        dirRef.current = -1;
      } else if (next <= 0) {
        next = 0;
        dirRef.current = 1;
      }
      posRef.current = next;
      setMarkerPos(next);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [type]);

  const handleBusJumpTap = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const pos = posRef.current;
    // Green sweet spot: 37..63
    const hit = pos >= 37 && pos <= 63;
    if (hit) {
      soundEngine.playCashGain();
      onComplete({
        won: true,
        delta: { wallet: -20, peace: 6, streetSmarts: 8 },
        punchline:
          lang === "bn"
            ? "পারফেক্ট লাফ! মাত্র ৳২০-এ সিট পেয়ে গেলেন!"
            : "Perfect leap! Caught the moving bus for ৳20 like a Mirpur pro!",
      });
    } else {
      soundEngine.playCashLoss();
      onComplete({
        won: false,
        delta: { wallet: -150, energy: -12, peace: -10 },
        punchline:
          lang === "bn"
            ? "মিস! বাস চলে গেল, কাদাপানি ছিটে জামা নষ্ট!"
            : "Missed the footboard! Splashed by a puddle and forced to take a rickshaw.",
      });
    }
  }, [lang, onComplete]);

  // -------------------------------------------------------------------------
  // 2. RICKSHAW HAGGLE (5.5-Second Tap-Fast Tug-of-War)
  // -------------------------------------------------------------------------
  const [fare, setFare] = useState(240);
  const [haggleTime, setHaggleTime] = useState(5.5);
  const fareRef = useRef(240);

  useEffect(() => {
    if (type !== "rickshaw_haggle") return;
    const start = performance.now();
    const interval = setInterval(() => {
      if (finishedRef.current) return;
      const elapsed = (performance.now() - start) / 1000;
      const left = Math.max(0, 5.5 - elapsed);
      setHaggleTime(left);

      // Mama pushes fare back up steadily!
      fareRef.current = Math.min(260, fareRef.current + 2.0);
      setFare(Math.round(fareRef.current));

      if (left <= 0) {
        finishedRef.current = true;
        clearInterval(interval);
        const finalFare = Math.round(fareRef.current);
        const won = finalFare <= 115;
        if (won) {
          soundEngine.playCashGain();
          onComplete({
            won: true,
            delta: { wallet: -80, peace: 6, streetSmarts: 10 },
            punchline:
              lang === "bn"
                ? "দামাদামির রাজা! মামা শেষমেশ ৳৮০-তেই রাজি!"
                : "Haggle legend! Mama surrendered and agreed to ৳80 flat!",
          });
        } else {
          soundEngine.playCashLoss();
          onComplete({
            won: false,
            delta: { wallet: -220, peace: -8 },
            punchline:
              lang === "bn"
                ? "মামা জিতে গেল! গজগজ করতে করতে ৳২২০ দিলেন।"
                : "Mama stood his ground! Paid ৳220 while he smirked.",
          });
        }
      }
    }, 60);

    return () => clearInterval(interval);
  }, [lang, onComplete, type]);

  const handleHaggleTap = useCallback(() => {
    if (finishedRef.current) return;
    soundEngine.playClick();
    fareRef.current = Math.max(70, fareRef.current - 18);
    setFare(Math.round(fareRef.current));
    if (fareRef.current <= 80) {
      finishedRef.current = true;
      soundEngine.playCashGain();
      onComplete({
        won: true,
        delta: { wallet: -80, peace: 8, streetSmarts: 10 },
        punchline:
          lang === "bn"
            ? "নকআউট দামাদামি! মামা ৳৮০ শুনেই হাসিমুখে বলল 'উঠেন'!"
            : "Knockout haggle! Mama laughed and agreed to ৳80 on the spot!",
      });
    }
  }, [lang, onComplete]);

  // -------------------------------------------------------------------------
  // 3. SPOT THE FAKE BKASH SMS (7-Second Speed Test for comfortable reading)
  // -------------------------------------------------------------------------
  const [scamPairIdx] = useState(() => day % SCAM_PAIRS.length);
  const [fakeOnLeft] = useState(() => (day * 7) % 2 === 0);
  const [scamTime, setScamTime] = useState(7.0);

  const handleScamPick = useCallback(
    (pickedFake: boolean, timedOut = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      if (pickedFake && !timedOut) {
        soundEngine.playCashGain();
        onComplete({
          won: true,
          isScamDodged: true,
          delta: { peace: 8, streetSmarts: 10 },
          punchline:
            lang === "bn"
              ? "বাজপাখির চোখ! ভুয়া SMS ধরে স্ক্যামারকে ব্লক করলেন!"
              : "Eagle eyes! Spotted the fake sender and blocked the scammer!",
        });
      } else {
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { wallet: -1800, peace: -12 },
          punchline: timedOut
            ? lang === "bn"
              ? "সময় শেষ! বিভ্রান্ত হয়ে ৳১,৮০০ গচ্চা গেল!"
              : "Time ran out! Panicked and lost ৳1,800 to the spoof!"
            : lang === "bn"
            ? "আহ! আসল SMS-টা বাদ দিয়ে ভুয়াটায় বিশ্বাস করলেন (-৳১,৮০০)!"
            : "Oof! Trusted the scam SMS instead of the real one (-৳1,800)!",
        });
      }
    },
    [lang, onComplete]
  );

  useEffect(() => {
    if (type !== "spot_scam") return;
    const start = performance.now();
    const interval = setInterval(() => {
      if (finishedRef.current) return;
      const left = Math.max(0, 7.0 - (performance.now() - start) / 1000);
      setScamTime(left);
      if (left <= 0) {
        clearInterval(interval);
        handleScamPick(false, true);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [handleScamPick, type]);

  // -------------------------------------------------------------------------
  // 4. MIDNIGHT MOSQUITO SWAT (Tap 5 buzzing mosquitoes in 6.0s)
  // -------------------------------------------------------------------------
  const [mosquitoes, setMosquitoes] = useState<
    { id: number; x: number; y: number; swatted: boolean }[]
  >(() => [
    { id: 0, x: 16, y: 24, swatted: false },
    { id: 1, x: 74, y: 20, swatted: false },
    { id: 2, x: 46, y: 52, swatted: false },
    { id: 3, x: 22, y: 74, swatted: false },
    { id: 4, x: 78, y: 70, swatted: false },
  ]);
  const [swatTime, setSwatTime] = useState(6.0);

  useEffect(() => {
    if (type !== "mosquito_swat") return;
    const start = performance.now();
    const interval = setInterval(() => {
      if (finishedRef.current) return;
      const left = Math.max(0, 6.0 - (performance.now() - start) / 1000);
      setSwatTime(left);
      // Slight buzzing jitter every 240ms
      if (Math.floor(left * 10) % 2 === 0) {
        setMosquitoes((prev) =>
          prev.map((m) =>
            m.swatted
              ? m
              : {
                  ...m,
                  x: Math.min(84, Math.max(12, m.x + (Math.random() * 14 - 7))),
                  y: Math.min(78, Math.max(16, m.y + (Math.random() * 14 - 7))),
                }
          )
        );
      }
      if (left <= 0) {
        finishedRef.current = true;
        clearInterval(interval);
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { energy: -12, peace: -10 },
          punchline:
            lang === "bn"
              ? "মশারা জিতে গেল! সারারাত কানের কাছে গুনগুন!"
              : "The mosquitoes won! Sleepless night of itching and buzzing.",
        });
      }
    }, 100);
    return () => clearInterval(interval);
  }, [lang, onComplete, type]);

  const handleSwat = useCallback(
    (id: number) => {
      if (finishedRef.current) return;
      soundEngine.playClick();
      setMosquitoes((prev) => {
        const next = prev.map((m) => (m.id === id ? { ...m, swatted: true } : m));
        if (next.every((m) => m.swatted)) {
          finishedRef.current = true;
          soundEngine.playCashGain();
          setTimeout(() => {
            onComplete({
              won: true,
              delta: { energy: 10, peace: 8, streetSmarts: 6 },
              punchline:
                lang === "bn"
                  ? "৫টা মশাই খতম! আজকে আরামের ঘুম নিশ্চিত!"
                  : "All 5 swatted! Peaceful mosquito-free sleep secured!",
            });
          }, 120);
        }
        return next;
      });
    },
    [lang, onComplete]
  );

  // -------------------------------------------------------------------------
  // 5. 2 AM DESCO TOKEN PUNCH (Enter 4-digit code in 6.5s)
  // -------------------------------------------------------------------------
  const [targetCode] = useState<string[]>(() => {
    const seed = (day * 137 + 41) % 9999;
    const digits: string[] = [];
    for (let i = 0; i < 4; i++) {
      digits.push(String(((seed + i * 31) % 9) + 1));
    }
    return digits;
  });
  const [enteredCode, setEnteredCode] = useState<string[]>([]);
  const [descoTime, setDescoTime] = useState(6.5);

  const handleDescoDigit = useCallback(
    (digit: string) => {
      if (finishedRef.current) return;
      soundEngine.playClick();
      setEnteredCode((prev) => {
        const expected = targetCode[prev.length];
        if (digit !== expected) {
          // Wrong digit resets current progress with a subtle buzz
          soundEngine.playCashLoss();
          return [];
        }
        const next = [...prev, digit];
        if (next.length === targetCode.length) {
          finishedRef.current = true;
          soundEngine.playCashGain();
          setTimeout(() => {
            onComplete({
              won: true,
              delta: { wallet: -300, peace: 10, streetSmarts: 8 },
              punchline:
                lang === "bn"
                  ? "টোকেন ঢুকে গেছে! সিলিং ফ্যান আবার গর্জে উঠল!"
                  : "Token accepted! The ceiling fan roars back to life at 2 AM!",
            });
          }, 120);
        }
        return next;
      });
    },
    [lang, onComplete, targetCode]
  );

  useEffect(() => {
    if (type !== "desco_punch") return;
    const start = performance.now();
    const interval = setInterval(() => {
      if (finishedRef.current) return;
      const left = Math.max(0, 6.5 - (performance.now() - start) / 1000);
      setDescoTime(left);
      if (left <= 0) {
        finishedRef.current = true;
        clearInterval(interval);
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { energy: -14, peace: -12 },
          punchline:
            lang === "bn"
              ? "সময় শেষ! কারেন্ট চলে গেল, ভ্যাপসা গরমে ঘুম শেষ!"
              : "Too slow! Meter cut out—sweating in pitch dark at 2 AM.",
        });
      }
    }, 60);
    return () => clearInterval(interval);
  }, [lang, onComplete, type]);

  // -------------------------------------------------------------------------
  // 6. MALAI CHA POUR (Hold & Release in the 74%-92% Golden Rim Zone)
  // -------------------------------------------------------------------------
  const [chaFill, setChaFill] = useState(0);
  const [isPouring, setIsPouring] = useState(false);
  const pouringRef = useRef(false);
  const chaFillRef = useRef(0);

  const finishChaPour = useCallback(
    (finalLevel: number) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      pouringRef.current = false;
      setIsPouring(false);

      if (finalLevel >= 70 && finalLevel <= 92) {
        soundEngine.playCashGain();
        onComplete({
          won: true,
          delta: { wallet: -25, energy: 12, peace: 12, streetSmarts: 6 },
          punchline:
            lang === "bn"
              ? "পারফেক্ট মালাই চা! এক ফোঁটাও পড়েনি—স্বর্গীয় চুমুক!"
              : "Perfect malai cha pour! Thick foam right to the rim—pure bliss!",
        });
      } else if (finalLevel > 92) {
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { wallet: -40, energy: -4, peace: -8 },
          punchline:
            lang === "bn"
              ? "উপচে পড়ল! গরম চা হাতে লেগে গেল (-৳৪০)!"
              : "Overflowed! Scalding hot tea spilled all over your fingers!",
        });
      } else {
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { wallet: -25, peace: -6 },
          punchline:
            lang === "bn"
              ? "অর্ধেক কাপ! মামা অবাক হয়ে তাকিয়ে রইল।"
              : "Barely half a cup! Tong mama stared at you in disappointment.",
        });
      }
    },
    [lang, onComplete]
  );

  useEffect(() => {
    if (type !== "cha_pour") return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      if (pouringRef.current) {
        chaFillRef.current = Math.min(100, chaFillRef.current + dt * 46);
        setChaFill(chaFillRef.current);
        if (chaFillRef.current >= 100) {
          finishChaPour(100);
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finishChaPour, type]);

  const handleTogglePour = useCallback(() => {
    if (finishedRef.current) return;
    if (!pouringRef.current) {
      pouringRef.current = true;
      setIsPouring(true);
      soundEngine.playClick();
    } else {
      finishChaPour(chaFillRef.current);
    }
  }, [finishChaPour]);

  // -------------------------------------------------------------------------
  // 7. FARMGATE ROAD CROSSING (Dodge 3 lanes of traffic in 6.5s)
  // -------------------------------------------------------------------------
  const [playerLane, setPlayerLane] = useState(0); // 0 = curb, 1..3 = road lanes, 4 = safe!
  const [vehicles, setVehicles] = useState([
    { lane: 1, x: 15, speed: 68, dir: 1 },
    { lane: 2, x: 82, speed: 84, dir: -1 },
    { lane: 3, x: 35, speed: 74, dir: 1 },
  ]);
  const [crossTime, setCrossTime] = useState(6.5);
  const vehiclesRef = useRef(vehicles);
  const playerLaneRef = useRef(0);

  useEffect(() => {
    if (type !== "road_cross") return;
    const start = performance.now();
    let rafId = 0;
    let last = start;
    const loop = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      const left = Math.max(0, 6.5 - (now - start) / 1000);
      setCrossTime(left);

      const nextVehicles = vehiclesRef.current.map((v) => {
        let nx = v.x + v.dir * v.speed * dt;
        if (nx > 108) nx = -12;
        if (nx < -12) nx = 108;
        return { ...v, x: nx };
      });
      vehiclesRef.current = nextVehicles;
      setVehicles(nextVehicles);

      if (left <= 0) {
        finishedRef.current = true;
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { energy: -8, peace: -10 },
          punchline:
            lang === "bn"
              ? "সিগন্যাল ছেড়ে দিল! রাস্তার এপারেই আটকে রইলেন!"
              : "Traffic surged! Stranded on the wrong side of Farmgate!",
        });
        return;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [lang, onComplete, type]);

  const handleStepForward = useCallback(() => {
    if (finishedRef.current) return;
    const nextLane = playerLaneRef.current + 1;
    soundEngine.playClick();

    // Check collision with vehicle in target lane (player stands at x = 50)
    const hitVehicle = vehiclesRef.current.find(
      (v) => v.lane === nextLane && Math.abs(v.x - 50) < 15
    );
    if (hitVehicle) {
      finishedRef.current = true;
      soundEngine.playCashLoss();
      onComplete({
        won: false,
        delta: { energy: -10, peace: -12 },
        punchline:
          lang === "bn"
            ? "ব্রেক! মিরপুর বাস হর্ন মেরে থামাল—অল্পের জন্য বাঁচলেন!"
            : "SCREECH! A Mirpur bus honked you right back to the curb!",
      });
      return;
    }

    playerLaneRef.current = nextLane;
    setPlayerLane(nextLane);

    if (nextLane >= 4) {
      finishedRef.current = true;
      soundEngine.playCashGain();
      onComplete({
        won: true,
        delta: { peace: 8, streetSmarts: 10 },
        punchline:
          lang === "bn"
            ? "হাত তুলেই ফার্মগেট পার! খাঁটি ঢাকাইয়া ক্রসিং!"
            : "Raised one hand and stopped Dhaka traffic! Elite street crossing!",
      });
    }
  }, [lang, onComplete]);

  // -------------------------------------------------------------------------
  // 8. EID TRAIN TICKET SERVER RUSH (Tap 4 Green Seats in 5.5s)
  // -------------------------------------------------------------------------
  const [ticketSeats, setTicketSeats] = useState<
    { id: number; label: string; status: "open" | "sold" | "booked" }[]
  >(() => {
    const labels = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4", "C1", "C2", "C3", "C4"];
    const openIndices = new Set<number>();
    let seed = (day * 37 + 13) % 12;
    while (openIndices.size < 4) {
      openIndices.add(seed);
      seed = (seed + 5) % 12;
    }
    return labels.map((label, idx) => ({
      id: idx,
      label,
      status: openIndices.has(idx) ? "open" : "sold",
    }));
  });
  const [ticketTime, setTicketTime] = useState(5.5);
  const ticketPenaltyRef = useRef(0);

  useEffect(() => {
    if (type !== "eid_ticket") return;
    const start = performance.now();
    let rafId = 0;
    const loop = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = (now - start) / 1000 + ticketPenaltyRef.current;
      const left = Math.max(0, 5.5 - elapsed);
      setTicketTime(left);
      if (left <= 0) {
        finishedRef.current = true;
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { wallet: -900, peace: -10 },
          punchline:
            lang === "bn"
              ? "৫০৪ সার্ভার ক্র্যাশ! সব ঈদ টিকিট শেষ—ব্ল্যাকে ৳৯০০ বেশি লাগবে!"
              : "504 Server Crash! All Eid tickets sold out—paid ৳900 scalper markup!",
        });
        return;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [lang, onComplete, type]);

  const handleSeatTap = (seatId: number) => {
    if (finishedRef.current) return;
    const seat = ticketSeats.find((s) => s.id === seatId);
    if (!seat || seat.status === "booked") return;
    if (seat.status === "sold") {
      soundEngine.playCashLoss();
      ticketPenaltyRef.current += 0.5;
      return;
    }
    soundEngine.playClick();
    const next = ticketSeats.map((s) =>
      s.id === seatId ? { ...s, status: "booked" as const } : s
    );
    setTicketSeats(next);
    const remaining = next.filter((s) => s.status === "open").length;
    if (remaining === 0) {
      finishedRef.current = true;
      soundEngine.playCashGain();
      onComplete({
        won: true,
        delta: { wallet: 1200, peace: 12, streetSmarts: 8 },
        punchline:
          lang === "bn"
            ? "বুম! সার্ভার ক্র্যাশের আগেই ৪টি ঈদ টিকিট কনফার্ম! ৳১,২০০ বাঁচল!"
            : "BOOM! Snagged all 4 Eid seats before server crash! Saved ৳1,200!",
      });
    }
  };

  // -------------------------------------------------------------------------
  // 9. 3-LANE DHAKA TRAFFIC DODGE (Survive 5.5s!)
  // -------------------------------------------------------------------------
  const [dodgeLane, setDodgeLane] = useState(1); // 0 = left, 1 = mid, 2 = right
  const dodgeLaneRef = useRef(1);
  const [dodgeTime, setDodgeTime] = useState(5.5);
  const [obstacles, setObstacles] = useState<
    { id: number; lane: number; y: number; kind: "CNG" | "RICK" }[]
  >([
    { id: 1, lane: 0, y: -15, kind: "CNG" },
    { id: 2, lane: 2, y: -55, kind: "RICK" },
    { id: 3, lane: 1, y: -95, kind: "CNG" },
  ]);
  const obstaclesRef = useRef(obstacles);

  useEffect(() => {
    if (type !== "traffic_dodge") return;
    const start = performance.now();
    let last = start;
    let rafId = 0;
    let spawnCounter = 4;

    const loop = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      const left = Math.max(0, 5.5 - (now - start) / 1000);
      setDodgeTime(left);

      const moved = obstaclesRef.current.map((o) => {
        const ny = o.y + 68 * dt;
        if (ny > 112) {
          spawnCounter++;
          const nextLane = (spawnCounter * 7 + day) % 3;
          return {
            id: spawnCounter,
            lane: nextLane,
            y: -14,
            kind: (spawnCounter % 2 === 0 ? "CNG" : "RICK") as "CNG" | "RICK",
          };
        }
        return { ...o, y: ny };
      });
      obstaclesRef.current = moved;
      setObstacles(moved);

      // Collision check: player sits at y = 80..92
      const hit = moved.find(
        (o) => o.lane === dodgeLaneRef.current && o.y >= 72 && o.y <= 93
      );
      if (hit) {
        finishedRef.current = true;
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { wallet: -550, energy: -10, peace: -8 },
          punchline:
            lang === "bn"
              ? "ধাক্কা! উল্টোপথের রিকশা বাম্পার ঘষে দিল—৳৫৫০ জরিমানা!"
              : "BUMP! A wrong-way rickshaw scraped your ride—৳550 repair hit!",
        });
        return;
      }

      if (left <= 0) {
        finishedRef.current = true;
        soundEngine.playCashGain();
        onComplete({
          won: true,
          delta: { wallet: 350, peace: 8, streetSmarts: 8 },
          punchline:
            lang === "bn"
              ? "নিখুঁত লেন-কাট! জ্যাম কাটিয়ে ৳৩৫০ ও ৩০ মিনিট বাঁচালেন!"
              : "Silky Dhaka lane weaving! Dodged every CNG and saved ৳350!",
        });
        return;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [day, lang, onComplete, type]);

  const moveDodgeLane = useCallback((next: number) => {
    if (finishedRef.current) return;
    const clamped = Math.max(0, Math.min(2, next));
    if (clamped !== dodgeLaneRef.current) {
      soundEngine.playClick();
      dodgeLaneRef.current = clamped;
      setDodgeLane(clamped);
    }
  }, []);

  // -------------------------------------------------------------------------
  // 10. KACHA-BAZAR HAGGLE METER (Stop Needle in Fair Price Sweet Spot!)
  // -------------------------------------------------------------------------
  const [bazarNeedle, setBazarNeedle] = useState(12); // 0..100 -> ৳200..৳600
  const bazarNeedleRef = useRef(12);
  const bazarDirRef = useRef(1);
  const [bazarTime, setBazarTime] = useState(5.5);

  useEffect(() => {
    if (type !== "bazar_haggle") return;
    const start = performance.now();
    let last = start;
    let rafId = 0;

    const loop = (now: number) => {
      if (finishedRef.current) return;
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      const left = Math.max(0, 5.5 - (now - start) / 1000);
      setBazarTime(left);

      let next = bazarNeedleRef.current + bazarDirRef.current * dt * 112;
      if (next >= 100) {
        next = 100;
        bazarDirRef.current = -1;
      } else if (next <= 0) {
        next = 0;
        bazarDirRef.current = 1;
      }
      bazarNeedleRef.current = next;
      setBazarNeedle(next);

      if (left <= 0) {
        finishedRef.current = true;
        soundEngine.playCashLoss();
        onComplete({
          won: false,
          delta: { wallet: -600, peace: -6 },
          punchline:
            lang === "bn"
              ? "দাম বলতে দেরি! মামা পুরো ৳৬০০-ই রেখে দিল!"
              : "Too slow! The vendor locked you into full ৳600 tourist price!",
        });
        return;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [lang, onComplete, type]);

  const handleBazarLock = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const pos = bazarNeedleRef.current;
    // Sweet spot: 35..60 (৳340..৳440)
    if (pos >= 35 && pos <= 60) {
      soundEngine.playCashGain();
      onComplete({
        won: true,
        delta: { wallet: -350, energy: 8, peace: 10, streetSmarts: 8 },
        punchline:
          lang === "bn"
            ? "সেরা দরদাম! ৳৬০০-এর বাজার মাত্র ৳৩৫০-এ নামিয়ে আনলেন!"
            : "Master haggle! Dropped a ৳600 Karwan Bazar quote down to ৳350!",
      });
    } else if (pos < 35) {
      soundEngine.playCashLoss();
      onComplete({
        won: false,
        delta: { wallet: -550, peace: -8 },
        punchline:
          lang === "bn"
            ? "'যান ভাই, হবে না!'—অপমানিত হয়ে পাশের দোকানে ৳৫৫০ দিলেন!"
            : "'Jaan bhai, hobe na!' Vendor shooed you away; paid ৳550 next door!",
      });
    } else {
      soundEngine.playCashLoss();
      onComplete({
        won: false,
        delta: { wallet: -600, peace: -6 },
        punchline:
          lang === "bn"
            ? "বেশি দামেই রাজি হয়ে গেলেন! মামা হাসিমুখে ৳৬০০ নিল!"
            : "Overpaid! Vendor happily bagged your full ৳600!",
      });
    }
  }, [lang, onComplete]);

  // Keyboard shortcuts for Bus Jump, Rickshaw Haggle, DESCO Keypad, Cha Pour, Road Cross, Traffic Dodge & Bazar Haggle
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (type === "desco_punch" && /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        handleDescoDigit(e.key);
        return;
      }
      if (type === "traffic_dodge") {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          e.preventDefault();
          moveDodgeLane(dodgeLaneRef.current - 1);
          return;
        }
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          e.preventDefault();
          moveDodgeLane(dodgeLaneRef.current + 1);
          return;
        }
      }
      if (e.key === " " || e.key === "Enter") {
        if (type === "bus_jump") {
          e.preventDefault();
          handleBusJumpTap();
        } else if (type === "rickshaw_haggle") {
          e.preventDefault();
          handleHaggleTap();
        } else if (type === "cha_pour" && !e.repeat) {
          e.preventDefault();
          handleTogglePour();
        } else if (type === "road_cross") {
          e.preventDefault();
          handleStepForward();
        } else if (type === "bazar_haggle") {
          e.preventDefault();
          handleBazarLock();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    handleBazarLock,
    handleBusJumpTap,
    handleDescoDigit,
    handleHaggleTap,
    handleStepForward,
    handleTogglePour,
    moveDodgeLane,
    type,
  ]);

  const pair = SCAM_PAIRS[scamPairIdx];
  const leftMsg = fakeOnLeft ? { ...pair.fake, isFake: true } : { ...pair.real, isFake: false };
  const rightMsg = fakeOnLeft ? { ...pair.real, isFake: false } : { ...pair.fake, isFake: true };

  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 py-2 flex-1 min-h-0 overflow-y-auto flex flex-col">
      <motion.div
        key={`minigame-${day}-${type}`}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="my-auto w-full rounded-2xl bg-[#121215] border-2 border-amber-400 shadow-[4px_4px_0px_#000,5px_5px_0px_rgba(250,204,21,0.35)] p-3.5 sm:p-6 select-none"
      >
        {/* Top Action Badge */}
        <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-zinc-800">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-400 text-zinc-950 border-2 border-zinc-950 font-display text-[11px] font-black uppercase tracking-wider">
            <Zap className="h-3.5 w-3.5" />
            {lang === "bn" ? "৫-সেকেন্ড অ্যাকশন কার্ড!" : "5-SECOND ACTION CARD!"}
          </span>

          {type === "rickshaw_haggle" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(haggleTime.toFixed(1))} সে.`
                : `${haggleTime.toFixed(1)}s`}
            </span>
          )}
          {type === "spot_scam" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(scamTime.toFixed(1))} সে.`
                : `${scamTime.toFixed(1)}s`}
            </span>
          )}
          {type === "mosquito_swat" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(swatTime.toFixed(1))} সে.`
                : `${swatTime.toFixed(1)}s`}
            </span>
          )}
          {type === "desco_punch" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(descoTime.toFixed(1))} সে.`
                : `${descoTime.toFixed(1)}s`}
            </span>
          )}
          {type === "road_cross" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(crossTime.toFixed(1))} সে.`
                : `${crossTime.toFixed(1)}s`}
            </span>
          )}
          {type === "eid_ticket" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(ticketTime.toFixed(1))} সে.`
                : `${ticketTime.toFixed(1)}s`}
            </span>
          )}
          {type === "traffic_dodge" && (
            <span className="font-display text-sm font-black text-emerald-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(dodgeTime.toFixed(1))} সে.`
                : `${dodgeTime.toFixed(1)}s`}
            </span>
          )}
          {type === "bazar_haggle" && (
            <span className="font-display text-sm font-black text-rose-400 tabular-nums">
              {lang === "bn"
                ? `${toBengaliDigits(bazarTime.toFixed(1))} সে.`
                : `${bazarTime.toFixed(1)}s`}
            </span>
          )}
        </div>

        {/* MINI-GAME 1: BUS JUMP */}
        {type === "bus_jump" && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 rounded-xl overflow-hidden border-2 border-amber-400 shadow-[3px_3px_0px_#000]">
                <NpcComicPortrait category="commute" className="w-14 h-14 sm:w-16 sm:h-16" />
              </div>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-zinc-50 leading-tight">
                  {lang === "bn"
                    ? "চলন্ত মিরপুর বাসে লাফ দিন!"
                    : "Leap Onto the Moving Bus!"}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "কাঁটাটি সবুজ জোনে থাকতেই ট্যাপ বা স্পেস চাপুন!"
                    : "Tap or press Space the instant the needle hits the green zone!"}
                </p>
              </div>
            </div>

            {/* Timing Bar */}
            <div className="relative h-12 rounded-xl bg-[#09090B] border-2 border-zinc-700 overflow-hidden mb-4">
              {/* Green Sweet Spot (37% to 63%) */}
              <div
                className="absolute top-0 bottom-0 bg-emerald-400/30 border-x-2 border-emerald-400"
                style={{ left: "37%", width: "26%" }}
              />
              {/* Moving Needle */}
              <div
                className="absolute top-0 bottom-0 w-2.5 bg-amber-400 border-x border-zinc-950 shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                style={{ left: `calc(${markerPos}% - 5px)` }}
              />
            </div>

            <button
              type="button"
              onClick={handleBusJumpTap}
              className="w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-base tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px]"
            >
              <Bus className="h-5 w-5" />
              <span>{lang === "bn" ? "এখনই লাফ দিন! (SPACE)" : "JUMP NOW! (SPACE)"}</span>
            </button>
          </div>
        )}

        {/* MINI-GAME 2: RICKSHAW HAGGLE */}
        {type === "rickshaw_haggle" && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="shrink-0 rounded-xl overflow-hidden border-2 border-amber-400 shadow-[3px_3px_0px_#000]">
                <NpcComicPortrait category="commute" className="w-14 h-14 sm:w-16 sm:h-16" />
              </div>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-zinc-50 leading-tight">
                  {lang === "bn"
                    ? "মামার সাথে ভাড়া কমান!"
                    : "Haggle Down Rickshaw Mama!"}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "দ্রুত ট্যাপ করে ভাড়া ৳১১৫-এর নিচে নামান!"
                    : "Tap fast (or mash Space) to push the fare under ৳115!"}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#09090B] border-2 border-zinc-800 p-3.5 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-400">
                  {lang === "bn" ? "লক্ষ্য: ৳৮০" : "TARGET: ৳80"}
                </span>
                <span
                  className={`font-display text-2xl font-black tabular-nums ${
                    fare <= 115 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  ৳{formatNum(fare, lang)}
                </span>
              </div>

              <div className="h-4 w-full rounded bg-zinc-900 border border-zinc-700 overflow-hidden">
                <div
                  className={`h-full transition-all duration-75 ${
                    fare <= 115 ? "bg-emerald-400" : "bg-rose-500"
                  }`}
                  style={{ width: `${Math.min(100, ((fare - 70) / 190) * 100)}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleHaggleTap}
              className="w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-base tracking-wide flex items-center justify-center gap-2 border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px]"
            >
              <span>
                {lang === "bn"
                  ? "মামা ৳৮০-এ চলেন! (দ্রুত ট্যাপ)"
                  : "MAMA ৳80 CHOLEN! (TAP FAST)"}
              </span>
            </button>
          </div>
        )}

        {/* MINI-GAME 3: SPOT THE FAKE BKASH SMS */}
        {type === "spot_scam" && (
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <h2 className="font-display text-base sm:text-lg font-extrabold text-zinc-50 leading-tight">
                  {lang === "bn"
                    ? "ভুয়া স্ক্যাম SMS-টি চিহ্নিত করুন!"
                    : "Tap the FAKE Scam SMS Fast!"}
                </h2>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  {lang === "bn"
                    ? "সেন্ডার আইডি আর বানান দেখে ভুয়াটায় ট্যাপ করুন"
                    : "Check sender ID & spelling—tap the SCAM before time runs out"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[leftMsg, rightMsg].map((msg, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleScamPick(msg.isFake)}
                  className="text-left rounded-xl bg-[#09090B] comic-btn hover:border-amber-400 p-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5 pb-1 border-b border-zinc-800">
                    <span className="font-display text-xs font-extrabold text-zinc-200">
                      {msg.sender}
                    </span>
                    <span className="text-[10px] text-zinc-500">SMS · now</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300 font-sans">
                    {msg.body}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MINI-GAME 4: MIDNIGHT MOSQUITO SWAT */}
        {type === "mosquito_swat" && (
          <div>
            <div className="mb-3">
              <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "৫টা নিনজা মশা মারুন!"
                  : "Swat All 5 Midnight Mosquitoes!"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "সময় শেষ হওয়ার আগে প্রতিটি মশায় ট্যাপ করুন"
                  : "Tap every buzzing mosquito before time runs out"}
              </p>
            </div>

            <div className="relative h-44 rounded-xl bg-[#09090B] border-2 border-zinc-800 overflow-hidden">
              {mosquitoes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  disabled={m.swatted}
                  onClick={() => handleSwat(m.id)}
                  style={{ left: `${m.x}%`, top: `${m.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full flex items-center justify-center transition-all duration-150 ${
                    m.swatted
                      ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-400 scale-75 opacity-50"
                      : "bg-rose-500/20 border-2 border-rose-400 hover:scale-110 active:scale-90 text-zinc-100 shadow-[0_0_12px_rgba(244,63,94,0.4)] cursor-pointer"
                  }`}
                >
                  {m.swatted ? (
                    <span className="font-display text-xs font-black">✓</span>
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                      <ellipse cx="12" cy="13" rx="3" ry="5" fill="#FAFAFA" />
                      <path d="M9 11L3 7M15 11L21 7" stroke="#F43F5E" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M12 8V4" stroke="#FAFAFA" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MINI-GAME 5: 2 AM DESCO TOKEN PUNCH */}
        {type === "desco_punch" && (
          <div>
            <div className="mb-3">
              <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "রাত ২টায় ডেসকো টোকেন চাপুন!"
                  : "Punch the 2 AM DESCO Token!"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "কারেন্ট যাওয়ার আগে ৪ ডিজিটের কোডটি চাপুন (ট্যাপ বা কীবোর্ড)"
                  : "Enter the 4-digit code before the fan dies (tap or keys 1–9)"}
              </p>
            </div>

            {/* Target Code Display */}
            <div className="flex items-center justify-center gap-2 mb-3 py-2 rounded-xl bg-[#09090B] border-2 border-zinc-800">
              {targetCode.map((digit, i) => {
                const done = i < enteredCode.length;
                return (
                  <span
                    key={i}
                    className={`h-10 w-10 rounded-lg font-display text-xl font-black flex items-center justify-center border-2 ${
                      done
                        ? "bg-emerald-400 border-zinc-950 text-zinc-950"
                        : "bg-[#121215] border-amber-400 text-amber-400"
                    }`}
                  >
                    {lang === "bn" ? toBengaliDigits(digit) : digit}
                  </span>
                );
              })}
            </div>

            {/* 3x3 Keypad */}
            <div className="grid grid-cols-3 gap-2">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDescoDigit(d)}
                  className="h-10 rounded-lg bg-[#09090B] comic-btn hover:border-amber-400 hover:text-amber-400 font-display text-base font-extrabold text-zinc-100"
                >
                  {lang === "bn" ? toBengaliDigits(d) : d}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MINI-GAME 6: MALAI CHA POUR (1-Tap Start, 1-Tap Stop!) */}
        {type === "cha_pour" && (() => {
          const inZone = chaFill >= 70 && chaFill <= 92;
          return (
            <div>
              <div className="mb-3">
                <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                  {lang === "bn"
                    ? "পারফেক্ট মালাই চা ঢালুন!"
                    : "Pour the Perfect Malai Cha!"}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "১ বার ট্যাপে ঢালা শুরু করুন, সবুজ জোনে এলে আবার ট্যাপ করে থামান!"
                    : "Tap once to start pouring, tap again inside the green zone to stop!"}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center mb-4">
                {/* Pouring Tea Stream above the cup */}
                <div className="h-5 flex items-center justify-center">
                  {isPouring && (
                    <div className="w-2 h-5 bg-gradient-to-b from-amber-300 to-amber-500 rounded-full animate-pulse" />
                  )}
                </div>

                {/* Glass Cup */}
                <div
                  className={`relative w-28 h-36 rounded-b-2xl rounded-t-md bg-[#09090B] border-2 overflow-hidden transition-colors ${
                    inZone ? "border-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.45)]" : "border-zinc-400"
                  }`}
                >
                  {/* Green Sweet Spot (70% to 92%) */}
                  <div
                    className="absolute left-0 right-0 bg-emerald-400/25 border-y-2 border-emerald-400 z-10 flex items-center justify-center"
                    style={{ bottom: "70%", height: "22%" }}
                  >
                    <span className="text-[9px] font-black uppercase tracking-wider text-emerald-300">
                      {lang === "bn" ? "পারফেক্ট" : "STOP ZONE"}
                    </span>
                  </div>
                  {/* Instant 60fps Rising Malai Cha Liquid (Zero CSS lag!) */}
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-800 via-amber-500 to-amber-200"
                    style={{ height: `${chaFill}%` }}
                  />
                  {/* Creamy Foam Top */}
                  {chaFill > 4 && (
                    <div
                      className="absolute left-0 right-0 h-2 bg-amber-100/90"
                      style={{ bottom: `calc(${chaFill}% - 2px)` }}
                    />
                  )}
                  <div className="absolute inset-0 flex items-end justify-center pb-2 z-20 font-display text-lg font-black text-zinc-50 drop-shadow">
                    {formatNum(Math.round(chaFill), lang)}%
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleTogglePour}
                className={`w-full h-12 rounded-xl font-display font-black text-base tracking-wide border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-colors ${
                  inZone
                    ? "bg-emerald-400 text-zinc-950"
                    : isPouring
                    ? "bg-rose-500 text-zinc-50"
                    : "bg-amber-400 hover:bg-amber-300 text-zinc-950"
                }`}
              >
                {!isPouring
                  ? lang === "bn"
                    ? "চা ঢালা শুরু করুন (ট্যাপ / SPACE)"
                    : "START POURING (TAP / SPACE)"
                  : inZone
                  ? lang === "bn"
                    ? "এখনই থামান! (ট্যাপ / SPACE)"
                    : "STOP NOW! (TAP / SPACE)"
                  : lang === "bn"
                  ? "ঢালা হচ্ছে... সবুজ জোনে থামান!"
                  : "POURING... STOP IN GREEN!"}
              </button>
            </div>
          );
        })()}

        {/* MINI-GAME 7: FARMGATE ROAD CROSSING */}
        {type === "road_cross" && (
          <div>
            <div className="mb-3">
              <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "ফার্মগেট রাস্তা পার হোন!"
                  : "Cross Farmgate Road!"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "গাড়ি ফাঁকা থাকতেই সামনে পা বাড়ান (৩টি লেন)"
                  : "Step forward when the next lane is clear (3 lanes)"}
              </p>
            </div>

            <div className="rounded-xl bg-[#09090B] border-2 border-zinc-800 p-2 mb-3 space-y-1.5">
              {[3, 2, 1].map((laneNum) => {
                const v = vehicles.find((item) => item.lane === laneNum);
                const isPlayerHere = playerLane === laneNum;
                return (
                  <div
                    key={laneNum}
                    className="relative h-9 rounded bg-zinc-900 border border-dashed border-zinc-700 overflow-hidden"
                  >
                    {v && (
                      <div
                        style={{ left: `${v.x}%` }}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-rose-500 border border-zinc-950 font-display text-[10px] font-black text-zinc-50 whitespace-nowrap"
                      >
                        {laneNum === 2 ? "BUS" : "CNG"}
                      </div>
                    )}
                    {isPlayerHere && (
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-emerald-400 border-2 border-zinc-950 flex items-center justify-center font-display text-[10px] font-black text-zinc-950">
                        YOU
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleStepForward}
              className="w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-display font-black text-base tracking-wide border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px]"
            >
              {lang === "bn"
                ? `সামনে পা বাড়ান (${toBengaliDigits(playerLane)}/৩) · SPACE`
                : `STEP FORWARD (${playerLane}/3) · SPACE`}
            </button>
          </div>
        )}

        {/* MINI-GAME 8: EID TRAIN TICKET SERVER RUSH */}
        {type === "eid_ticket" && (
          <div>
            <div className="mb-3">
              <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "ঈদের ট্রেন টিকিট বুক করুন!"
                  : "Eid Train Ticket Server Rush!"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "সার্ভার ক্র্যাশের আগেই সব ৪টি সবুজ সিট ট্যাপ করুন!"
                  : "Tap all 4 green open seats before the 504 server crash!"}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 p-3 rounded-xl bg-[#09090B] border-2 border-zinc-800 mb-2">
              {ticketSeats.map((seat) => (
                <button
                  key={seat.id}
                  type="button"
                  onClick={() => handleSeatTap(seat.id)}
                  className={`h-12 rounded-lg font-display font-black text-xs border-2 transition-transform active:scale-95 ${
                    seat.status === "booked"
                      ? "bg-amber-400 text-zinc-950 border-zinc-950"
                      : seat.status === "open"
                      ? "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 border-zinc-950 shadow-[2px_2px_0px_#000]"
                      : "bg-zinc-900 text-zinc-600 border-zinc-800"
                  }`}
                >
                  <div>{seat.label}</div>
                  <div className="text-[9px] font-bold">
                    {seat.status === "booked"
                      ? "✓"
                      : seat.status === "open"
                      ? lang === "bn"
                        ? "খালি"
                        : "OPEN"
                      : lang === "bn"
                      ? "বুকড"
                      : "SOLD"}
                  </div>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-center text-zinc-500">
              {lang === "bn"
                ? `বাকি সবুজ সিট: ${formatNum(ticketSeats.filter((s) => s.status === "open").length, lang)}টি`
                : `Open seats left: ${ticketSeats.filter((s) => s.status === "open").length}`}
            </p>
          </div>
        )}

        {/* MINI-GAME 9: 3-LANE DHAKA TRAFFIC DODGE */}
        {type === "traffic_dodge" && (
          <div>
            <div className="mb-3">
              <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "৩-লেনের ঢাকা জ্যাম কাটান!"
                  : "3-Lane Dhaka Traffic Dodge!"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "লেনে ট্যাপ করে বা তীর বাটনে উল্টোপথের রিকশা-সিএনজি এড়ান!"
                  : "Tap any lane (or ← →) to dodge incoming CNGs & rickshaws!"}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-1.5 h-44 rounded-xl bg-[#09090B] border-2 border-zinc-800 p-2 mb-3">
              {[0, 1, 2].map((laneIdx) => (
                <button
                  key={laneIdx}
                  type="button"
                  onClick={() => moveDodgeLane(laneIdx)}
                  className={`relative h-full rounded-lg border border-dashed overflow-hidden transition-colors ${
                    dodgeLane === laneIdx
                      ? "bg-zinc-900 border-emerald-500/60"
                      : "bg-zinc-950 border-zinc-800 hover:bg-zinc-900/60"
                  }`}
                >
                  {obstacles
                    .filter((o) => o.lane === laneIdx)
                    .map((o) => (
                      <div
                        key={o.id}
                        style={{ top: `${o.y}%` }}
                        className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded border-2 border-zinc-950 font-display text-[10px] font-black text-zinc-50 ${
                          o.kind === "CNG" ? "bg-rose-500" : "bg-amber-500 text-zinc-950"
                        }`}
                      >
                        {o.kind === "CNG" ? "CNG" : "RICK"}
                      </div>
                    ))}
                  {dodgeLane === laneIdx && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-emerald-400 border-2 border-zinc-950 font-display text-[10px] font-black text-zinc-950 shadow-[2px_2px_0px_#000]">
                      {lang === "bn" ? "আপনি" : "YOU"}
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => moveDodgeLane(dodgeLane - 1)}
                className="h-11 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-display font-black text-sm border-2 border-zinc-950 shadow-[3px_3px_0px_#000] active:translate-y-[2px]"
              >
                ← {lang === "bn" ? "বাম লেন" : "LEFT LANE"}
              </button>
              <button
                type="button"
                onClick={() => moveDodgeLane(dodgeLane + 1)}
                className="h-11 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-display font-black text-sm border-2 border-zinc-950 shadow-[3px_3px_0px_#000] active:translate-y-[2px]"
              >
                {lang === "bn" ? "ডান লেন" : "RIGHT LANE"} →
              </button>
            </div>
          </div>
        )}

        {/* MINI-GAME 10: KACHA-BAZAR HAGGLE METER */}
        {type === "bazar_haggle" && (
          <div>
            <div className="mb-3">
              <h2 className="font-display text-lg font-extrabold text-zinc-50 leading-tight">
                {lang === "bn"
                  ? "কাঁচাবাজারে দরদাম করুন!"
                  : "Kacha-Bazar Haggle Meter!"}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "দোকানি ৳৬০০ চাইছে! সবুজ 'ন্যায্য দাম' জোনে কাঁটা থামান!"
                  : "Vendor asks ৳600! Stop the needle inside the green Fair Price zone!"}
              </p>
            </div>

            <div className="rounded-xl bg-[#09090B] border-2 border-zinc-800 p-4 mb-3">
              <div className="flex justify-between text-[10px] font-display font-bold mb-1.5">
                <span className="text-rose-400">
                  {lang === "bn" ? "৳২০০ (তাড়িয়ে দেবে!)" : "৳200 (Too Low!)"}
                </span>
                <span className="text-emerald-400">
                  {lang === "bn" ? "৳৩৫০–৳৪৪০ (সেরা দাম!)" : "৳350–৳440 (SWEET SPOT)"}
                </span>
                <span className="text-amber-400">
                  {lang === "bn" ? "৳৬০০ (ঠকবেন!)" : "৳600 (Overpay)"}
                </span>
              </div>

              <div className="relative h-10 rounded-lg bg-zinc-900 border-2 border-zinc-700 overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 bg-emerald-500/35 border-x-2 border-emerald-400"
                  style={{ left: "35%", width: "25%" }}
                />
                <div
                  style={{ left: `${bazarNeedle}%` }}
                  className="absolute top-0 bottom-0 w-2 -translate-x-1/2 bg-amber-300 border border-zinc-950 shadow-[0_0_10px_rgba(250,204,21,0.9)]"
                />
              </div>

              <div className="mt-2 text-center font-display text-base font-black text-zinc-100 tabular-nums">
                {lang === "bn"
                  ? `আপনার অফার: ৳${formatNum(Math.round(200 + bazarNeedle * 4), lang)}`
                  : `YOUR OFFER: ৳${Math.round(200 + bazarNeedle * 4)}`}
              </div>
            </div>

            <button
              type="button"
              onClick={handleBazarLock}
              className="w-full h-12 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-display font-black text-base tracking-wide border-2 border-zinc-950 shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px]"
            >
              {lang === "bn"
                ? "দাম ফিক্স করুন! (ট্যাপ / SPACE)"
                : "LOCK FAIR PRICE! (TAP / SPACE)"}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
