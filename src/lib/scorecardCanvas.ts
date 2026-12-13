import { DHAKA_AREA_MAP } from "@/data/dhakaAreas";
import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import {
  Language,
  RunSummary,
  ShareCardFormat,
  ShareCardStyle,
} from "@/types/game";

export function computeSurvivalGrade(summary: RunSummary): {
  grade: "S+" | "S" | "A" | "B" | "C" | "F";
  color: string;
} {
  if (summary.isGoldFoil || (summary.isEndless && summary.daysSurvived >= 40)) {
    return { grade: "S+", color: "#FACC15" };
  }
  if (
    summary.won &&
    summary.finalResources.wallet >= 12000 &&
    summary.finalResources.energy >= 55 &&
    summary.finalResources.peace >= 55
  ) {
    return { grade: "S", color: "#34D399" };
  }
  if (summary.won) {
    if (
      summary.finalResources.wallet < 2500 ||
      summary.finalResources.energy < 25
    ) {
      return { grade: "B", color: "#38BDF8" };
    }
    return { grade: "A", color: "#34D399" };
  }
  if (summary.daysSurvived >= 20) return { grade: "B", color: "#38BDF8" };
  if (summary.daysSurvived >= 11) return { grade: "C", color: "#F59E0B" };
  return { grade: "F", color: "#F43F5E" };
}

export function buildMoviePosterCopy(
  summary: RunSummary,
  lang: Language
): { title: string; tagline: string; dialogue: string } {
  if (summary.won) {
    if (summary.finalResources.wallet >= 12000) {
      return lang === "bn"
        ? {
            title: "টাকার কুমির!",
            tagline: "সুপারহিট মেগা-অ্যাকশন · মাসশেষেও পকেট গরম!",
            dialogue: "“মামা, চেঞ্জ লাগবে না—পুরা ঢাকাটাই আজ আমার!”",
          }
        : {
            title: "DON OF GULSHAN!",
            tagline: "BLOCKBUSTER ACTION · STILL RICH ON DAY 30!",
            dialogue: "“Keep the change, Mama—I own Dhaka traffic now!”",
          };
    }
    if (summary.finalResources.wallet < 2000) {
      return lang === "bn"
        ? {
            title: "পকেট ফাঁকা, মন বড়!",
            tagline: "বাম্পার হিট কমেডি · শেষ কটা টাকায় ৩০ দিন পার!",
            dialogue: "“ভাড়া কিন্তু ২০ টাকার এক পয়সাও বেশি দিমু না!”",
          }
        : {
            title: "BROKE BUT UNBROKEN!",
            tagline: "MEGA HIT COMEDY · SURVIVED ON POCKET CHANGE!",
            dialogue: "“Not a single taka more than ৳20, Rickshaw Mama!”",
          };
    }
    return lang === "bn"
      ? {
          title: "আমিই ঢাকার নায়ক!",
          tagline: "অ্যাকশন · রোমান্স · ডেসকো মিটার · হাউসফুল!",
          dialogue: "“জ্যাম, বৃষ্টি আর ভুয়া বিকাশ—কেউ থামাতে পারেনি!”",
        }
      : {
          title: "KING OF DHAKA!",
          tagline: "ACTION · DRAMA · 2 AM DESCO METER · HOUSEFULL!",
          dialogue: "“Gridlock, monsoon & fake bKash—nothing stopped me!”",
        };
  }

  if (summary.finalResources.wallet <= 0) {
    return lang === "bn"
      ? {
          title: "মাসশেষের কান্না!",
          tagline: "হৃদয়বিদারক ট্র্যাজেডি · বেতনের আগেই পকেট ফাঁকা!",
          dialogue: "“দোস্ত, ৫০০ টাকা বিকাশ কর—বেতন পেলেই ফেরত!”",
        }
      : {
          title: "BROKE BEFORE PAYDAY!",
          tagline: "EMOTIONAL TRAGEDY · ZERO TAKA, MAXIMUM DRAMA!",
          dialogue: "“Bro please bKash me ৳500—I swear I'll pay on the 1st!”",
        };
  }

  if (summary.finalResources.energy <= 0) {
    return lang === "bn"
      ? {
          title: "সিঙ্গারায় কাবু!",
          tagline: "সুপার-থ্রিলার · রাস্তার খাবার বনাম লোহার পেট!",
          dialogue: "“একটা এক্সট্রা ওরস্যালাইন আনো রে ভাই!”",
        }
      : {
          title: "KO'D BY STREET FOOD!",
          tagline: "THRILLER · DHAKA SINGARA VS. HUMAN STOMACH!",
          dialogue: "“Quick, someone bring me two packets of Orsaline!”",
        };
  }

  return lang === "bn"
    ? {
        title: "নাইট-কোচে পলায়ন!",
        tagline: "ব্লকবাস্টার ড্রামা · ঢাকার জ্যামে ধৈর্য শেষ!",
        dialogue: "“থাক তোদের ঢাকা—আমি গাবতলীর রাতের বাসে!”",
      }
    : {
        title: "THE NIGHT-COACH ESCAPE!",
        tagline: "BLOCKBUSTER DRAMA · ZERO PEACE LEFT IN DHAKA!",
        dialogue: "“Keep your traffic—I'm boarding the 11 PM bus home!”",
      };
}

export function buildNewsHeadline(summary: RunSummary, lang: Language): string {
  const t = UI_STRINGS[lang];
  const hero = summary.customHero
    ? summary.customHero.name.trim() || (lang === "bn" ? "কাস্টম হিরো" : "Custom Hero")
    : t.archetypes[summary.archetype.id].characterName;
  const walletStr = `৳${formatNum(summary.finalResources.wallet, lang)}`;
  const daysStr = formatNum(summary.daysSurvived, lang);

  if (summary.won) {
    return lang === "bn"
      ? `${hero} হাতে ${walletStr} নিয়ে ঢাকায় টানা ${daysStr} দিন পার করলেন!`
      : `${hero.toUpperCase()} SURVIVES ${daysStr} DAYS IN DHAKA WITH ${walletStr} LEFT!`;
  }
  return lang === "bn"
    ? `${daysStr} দিনেই হার মানলেন ${hero}: "${summary.causeOrHighlight}"`
    : `${hero.toUpperCase()} KNOCKED OUT ON DAY ${daysStr}: ${summary.causeOrHighlight.toUpperCase()}!`;
}

/**
 * Rasterizes an in-DOM comic SVG portrait into an HTMLImageElement so we can
 * draw the exact hero (or custom Free Run avatar!) sharply onto the PNG canvas.
 */
function svgElementToImage(svgEl: SVGSVGElement | null): Promise<HTMLImageElement | null> {
  if (!svgEl) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const clone = svgEl.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", "240");
      clone.setAttribute("height", "240");
      const svgStr = new XMLSerializer().serializeToString(clone);
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    } catch {
      resolve(null);
    }
  });
}

/**
 * Renders 3 viral social-media PNG poster styles:
 * - "id_card"   : Satirical Dhaka Survival Smart ID Card
 * - "newspaper" : The Daily Dhaka Breaking News Front Page
 * - "receipt"   : Monthly Dhaka Survival Thermal Receipt (Receiptify style)
 * Supports both 4:5 Feed (1080x1350) and 9:16 Insta/WhatsApp Story (1080x1920).
 */
function getCanvasFontFamily(): string {
  if (typeof window === "undefined") return "system-ui, sans-serif";
  const rootStyle = getComputedStyle(document.documentElement);
  const display = rootStyle.getPropertyValue("--font-space-grotesk").trim();
  const bnNum = rootStyle.getPropertyValue("--font-bangla-num").trim();
  const bn = rootStyle.getPropertyValue("--font-bangla").trim();
  const parts = [display, bnNum, bn, "system-ui", "sans-serif"].filter(Boolean);
  return parts.join(", ");
}

function getCanvasMonoFamily(): string {
  if (typeof window === "undefined") return "monospace";
  const rootStyle = getComputedStyle(document.documentElement);
  const bnNum = rootStyle.getPropertyValue("--font-bangla-num").trim();
  const parts = ["ui-monospace", "SFMono-Regular", "Menlo", bnNum, "monospace"].filter(Boolean);
  return parts.join(", ");
}

export async function downloadScorecardPng(
  summary: RunSummary,
  lang: Language = "bn",
  style: ShareCardStyle = "id_card",
  format: ShareCardFormat = "feed",
  portraitSvg: SVGSVGElement | null = null
): Promise<void> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness errors
    }
  }
  const sansFont = getCanvasFontFamily();
  const monoFont = getCanvasMonoFamily();
  const portraitImg = await svgElementToImage(portraitSvg);
  const width = 1080;
  const height = format === "story" ? 1920 : 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Outer backdrop
  ctx.fillStyle = "#09090B";
  ctx.fillRect(0, 0, width, height);

  // Subtle halftone dots across whole canvas
  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  for (let x = 22; x < width; x += 28) {
    for (let y = 22; y < height; y += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Card frame geometry (centered vertically in 9:16 story!)
  const cardW = 972;
  const cardH = 1242;
  const ox = (width - cardW) / 2;
  const oy = format === "story" ? 210 : 54;

  // Story top header & bottom CTA sticker space
  if (format === "story") {
    ctx.fillStyle = "#FACC15";
    ctx.font = `900 34px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.fillText("DHAKA 30 : SURVIVAL SIMULATOR", width / 2, 118);
    ctx.fillStyle = "#A1A1AA";
    ctx.font = `600 22px ${sansFont}`;
    ctx.fillText(
      lang === "bn"
        ? "তুমি কি ঢাকায় ৩০ দিন টিকে থাকতে পারবে?"
        : "CAN YOU SURVIVE 30 DAYS IN DHAKA?",
      width / 2,
      158
    );
    ctx.textAlign = "left";
  }

  if (style === "newspaper") {
    drawNewspaperCard(ctx, summary, lang, ox, oy, cardW, cardH, portraitImg, sansFont);
  } else if (style === "receipt") {
    drawReceiptCard(ctx, summary, lang, ox, oy, cardW, cardH, portraitImg, sansFont, monoFont);
  } else if (style === "poster") {
    drawPosterCard(ctx, summary, lang, ox, oy, cardW, cardH, portraitImg, sansFont);
  } else {
    drawIdCard(ctx, summary, lang, ox, oy, cardW, cardH, portraitImg, sansFont, monoFont);
  }

  // 9:16 Story Bottom Link-Sticker Callout
  if (format === "story") {
    const ctaY = oy + cardH + 74;
    ctx.fillStyle = "#121215";
    ctx.strokeStyle = "#FACC15";
    ctx.lineWidth = 4;
    roundRect(ctx, 180, ctaY, width - 360, 126, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FACC15";
    ctx.font = `900 28px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "bn" ? "⚔️ আমার স্কোর হারাও!" : "⚔️ BEAT MY SCORE!",
      width / 2,
      ctaY + 54
    );
    ctx.fillStyle = "#A1A1AA";
    ctx.font = `600 22px ${sansFont}`;
    ctx.fillText(
      lang === "bn"
        ? "লিংকে ট্যাপ করে আজই খেলো · DHAKA 30"
        : "TAP LINK STICKER TO PLAY · DHAKA 30",
      width / 2,
      ctaY + 96
    );
    ctx.textAlign = "left";
  }

  const { grade } = computeSurvivalGrade(summary);
  const link = document.createElement("a");
  link.download = `dhaka30-${style}-${format}-grade-${grade}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

// ============================================================================
// STYLE 1: SATIRICAL DHAKA SURVIVAL SMART ID CARD
// ============================================================================
function drawIdCard(
  ctx: CanvasRenderingContext2D,
  summary: RunSummary,
  lang: Language,
  ox: number,
  oy: number,
  w: number,
  h: number,
  portraitImg: HTMLImageElement | null,
  sansFont: string,
  monoFont: string
) {
  const t = UI_STRINGS[lang];
  const charLoc = t.archetypes[summary.archetype.id];
  const { grade, color: gradeColor } = computeSurvivalGrade(summary);
  const isGold = summary.isGoldFoil;
  const heroName = summary.customHero
    ? summary.customHero.name.trim() || "Custom Hero"
    : `${charLoc.characterName} · ${charLoc.name}`;

  // Hard Comic Shadow
  ctx.fillStyle = "#000000";
  roundRect(ctx, ox + 16, oy + 16, w, h, 28);
  ctx.fill();

  // Main Slab
  ctx.fillStyle = isGold ? "#1A160B" : "#121215";
  ctx.strokeStyle = isGold ? "#FACC15" : "#E4E4E7";
  ctx.lineWidth = isGold ? 7 : 5;
  roundRect(ctx, ox, oy, w, h, 28);
  ctx.fill();
  ctx.stroke();

  // Official Green/Gold Smart-ID Top Band
  ctx.fillStyle = isGold ? "#FACC15" : "#10B981";
  roundRect(ctx, ox + 36, oy + 36, w - 72, 74, 14);
  ctx.fill();
  ctx.fillStyle = "#09090B";
  ctx.font = `900 24px ${sansFont}`;
  ctx.fillText(
    lang === "bn"
      ? "ঢাকা সারভাইভাল স্মার্ট আইডি কার্ড"
      : "DHAKA RESIDENT SURVIVAL SMART ID",
    ox + 60,
    oy + 81
  );

  const serial = `#DHK-${summary.daysSurvived}${String(summary.finalResources.wallet % 1000).padStart(3, "0")}`;
  ctx.font = `800 20px ${monoFont}`;
  ctx.textAlign = "right";
  ctx.fillText(serial, ox + w - 60, oy + 81);
  ctx.textAlign = "left";

  // Tilted Grade Badge (Top Right)
  ctx.save();
  ctx.translate(ox + w - 115, oy + 215);
  ctx.rotate(0.1);
  ctx.fillStyle = "#000000";
  roundRect(ctx, -62 + 6, -62 + 6, 124, 124, 20);
  ctx.fill();
  ctx.fillStyle = gradeColor;
  ctx.strokeStyle = "#09090B";
  ctx.lineWidth = 5;
  roundRect(ctx, -62, -62, 124, 124, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#09090B";
  ctx.font = "900 17px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("GRADE", 0, -26);
  ctx.font = "900 64px system-ui, sans-serif";
  ctx.fillText(grade, 0, 36);
  ctx.restore();
  ctx.textAlign = "left";

  // Framed Comic Character Portrait (Top Left of ID Card)
  const photoX = ox + 44;
  const photoY = oy + 144;
  const photoSize = 156;
  if (portraitImg) {
    ctx.save();
    ctx.fillStyle = "#000000";
    roundRect(ctx, photoX + 6, photoY + 6, photoSize, photoSize, 18);
    ctx.fill();
    roundRect(ctx, photoX, photoY, photoSize, photoSize, 18);
    ctx.clip();
    ctx.drawImage(portraitImg, photoX, photoY, photoSize, photoSize);
    ctx.restore();
    ctx.strokeStyle = isGold ? "#FACC15" : "#E4E4E7";
    ctx.lineWidth = 4;
    roundRect(ctx, photoX, photoY, photoSize, photoSize, 18);
    ctx.stroke();
  }

  // Identity Info (shifted right beside character photo)
  const infoX = portraitImg ? photoX + photoSize + 28 : ox + 44;
  const maxNameW = w - (infoX - ox) - 195;
  ctx.fillStyle = "#71717A";
  ctx.font = `700 18px ${sansFont}`;
  ctx.fillText(lang === "bn" ? "নাগরিকের নাম" : "CITIZEN NAME", infoX, oy + 168);
  ctx.fillStyle = "#FAFAFA";
  let nameFontSize = 34;
  ctx.font = `800 ${nameFontSize}px ${sansFont}`;
  while (ctx.measureText(heroName).width > maxNameW && nameFontSize > 22) {
    nameFontSize -= 2;
    ctx.font = `800 ${nameFontSize}px ${sansFont}`;
  }
  ctx.fillText(heroName, infoX, oy + 214, maxNameW);

  ctx.fillStyle = "#FACC15";
  ctx.font = `800 26px ${sansFont}`;
  wrapText(ctx, summary.rankTitle, infoX, oy + 260, maxNameW, 36);

  // Blood Group + Status Chips
  const chipY = oy + 335;
  ctx.fillStyle = "rgba(244, 63, 94, 0.16)";
  roundRect(ctx, ox + 44, chipY, 220, 44, 10);
  ctx.fill();
  ctx.fillStyle = "#FB7185";
  ctx.font = `800 20px ${sansFont}`;
  ctx.fillText(
    `${lang === "bn" ? "রক্ত:" : "BLOOD:"} ${summary.bloodGroup}`,
    ox + 62,
    chipY + 29
  );

  ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
  roundRect(ctx, ox + 280, chipY, 270, 44, 10);
  ctx.fill();
  ctx.fillStyle = "#34D399";
  ctx.fillText(
    `${lang === "bn" ? "স্ক্যাম ব্যর্থ:" : "SCAMS DODGED:"} ${formatNum(summary.scamsDodged, lang)}`,
    ox + 298,
    chipY + 29
  );

  // Personality Roast Box
  ctx.fillStyle = "#09090B";
  ctx.strokeStyle = "#FACC15";
  ctx.lineWidth = 2.5;
  roundRect(ctx, ox + 44, oy + 408, w - 88, 122, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FACC15";
  ctx.font = `800 17px ${sansFont}`;
  ctx.fillText(
    lang === "bn" ? "ঢাকাইয়া ব্যক্তিত্ব রিপোর্ট" : "DHAKAIYA PERSONALITY VERDICT",
    ox + 68,
    oy + 442
  );
  ctx.fillStyle = "#FAFAFA";
  ctx.font = `700 26px ${sansFont}`;
  wrapText(ctx, `"${summary.personalityRoast}"`, ox + 68, oy + 482, w - 136, 36);

  // 3-Line Run Highlights Box
  ctx.fillStyle = "#09090B";
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 2;
  roundRect(ctx, ox + 44, oy + 556, w - 88, 286, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#A1A1AA";
  ctx.font = `800 18px ${sansFont}`;
  ctx.fillText(
    lang === "bn" ? "এই মাসের ৩টি সেরা মুহূর্ত" : "TOP 3 MOMENTS OF YOUR RUN",
    ox + 68,
    oy + 592
  );

  const highlights = summary.highlights.slice(0, 3);
  if (highlights.length === 0) {
    ctx.fillStyle = "#D4D4D8";
    ctx.font = `600 24px ${sansFont}`;
    wrapText(ctx, summary.causeOrHighlight, ox + 68, oy + 645, w - 136, 36);
  } else {
    highlights.forEach((hl, i) => {
      const hy = oy + 642 + i * 74;
      ctx.fillStyle = "#FACC15";
      roundRect(ctx, ox + 68, hy - 24, 96, 34, 6);
      ctx.fill();
      ctx.fillStyle = "#09090B";
      ctx.font = `800 17px ${sansFont}`;
      ctx.textAlign = "center";
      ctx.fillText(
        `${t.dayLabel} ${formatNum(hl.day, lang)}`,
        ox + 116,
        hy - 1
      );
      ctx.textAlign = "left";
      ctx.fillStyle = "#E4E4E7";
      ctx.font = `600 22px ${sansFont}`;
      wrapText(ctx, hl.text, ox + 180, hy - 1, w - 256, 30);
    });
  }

  // Bottom Stats Strip
  const statY = oy + 872;
  const cols = [
    {
      label: t.daysSurvived,
      val: `${formatNum(summary.daysSurvived, lang)} / ${summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)}`,
      col: "#FAFAFA",
    },
    {
      label: t.finalWallet,
      val: `৳${formatNum(summary.finalResources.wallet, lang)}`,
      col: "#34D399",
    },
    {
      label: `${t.meters.energy} / ${t.meters.peace}`,
      val: `${formatNum(summary.finalResources.energy, lang)}% · ${formatNum(summary.finalResources.peace, lang)}%`,
      col: "#38BDF8",
    },
  ];
  const cw = (w - 128) / 3;
  cols.forEach((c, i) => {
    const cx = ox + 44 + i * (cw + 20);
    ctx.fillStyle = "#18181B";
    roundRect(ctx, cx, statY, cw, 118, 14);
    ctx.fill();
    ctx.fillStyle = "#71717A";
    ctx.font = `700 16px ${sansFont}`;
    ctx.fillText(c.label.toUpperCase(), cx + 20, statY + 38);
    ctx.fillStyle = c.col;
    ctx.font = `800 28px ${sansFont}`;
    ctx.fillText(c.val, cx + 20, statY + 86);
  });

  // Official Tilted Stamp
  ctx.save();
  ctx.translate(ox + w - 185, oy + h - 108);
  ctx.rotate(-0.14);
  ctx.strokeStyle = summary.won ? "#34D399" : "#F43F5E";
  ctx.lineWidth = 6;
  roundRect(ctx, -135, -36, 270, 72, 10);
  ctx.stroke();
  ctx.fillStyle = summary.won ? "#34D399" : "#F43F5E";
  ctx.font = `800 22px ${sansFont}`;
  ctx.textAlign = "center";
  ctx.fillText(
    summary.won
      ? lang === "bn"
        ? "সার্টিফাইড ঢাকাইয়া ✓"
        : "CERTIFIED DHAKAIYA ✓"
      : lang === "bn"
      ? "ঢাকা জিতে গেছে ✗"
      : "DHAKA WON ✗",
    0,
    8
  );
  ctx.restore();
  ctx.textAlign = "left";

  ctx.fillStyle = "#FACC15";
  ctx.font = `800 24px ${sansFont}`;
  ctx.fillText("DHAKA 30 · SURVIVAL SIMULATOR", ox + 44, oy + h - 110);
  ctx.fillStyle = "#71717A";
  ctx.font = `600 19px ${sansFont}`;
  ctx.fillText(
    lang === "bn"
      ? "তুমি কি ঢাকায় ৩০ দিন টিকে থাকতে পারবে?"
      : "CAN YOU SURVIVE 30 DAYS IN DHAKA?",
    ox + 44,
    oy + h - 74
  );
}

// ============================================================================
// STYLE 2: THE DAILY DHAKA — BREAKING NEWS FRONT PAGE
// ============================================================================
function drawNewspaperCard(
  ctx: CanvasRenderingContext2D,
  summary: RunSummary,
  lang: Language,
  ox: number,
  oy: number,
  w: number,
  h: number,
  portraitImg: HTMLImageElement | null,
  sansFont: string
) {
  const t = UI_STRINGS[lang];
  const { grade } = computeSurvivalGrade(summary);
  const headline = buildNewsHeadline(summary, lang);

  // Hard shadow
  ctx.fillStyle = "#000000";
  roundRect(ctx, ox + 16, oy + 16, w, h, 16);
  ctx.fill();

  // Warm Newsprint Paper Background
  ctx.fillStyle = "#F4EFE6";
  ctx.strokeStyle = "#18181B";
  ctx.lineWidth = 6;
  roundRect(ctx, ox, oy, w, h, 16);
  ctx.fill();
  ctx.stroke();

  // Masthead
  ctx.fillStyle = "#09090B";
  ctx.font = "900 58px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(
    lang === "bn" ? "দৈনিক ঢাকা ৩০" : "THE DAILY DHAKA",
    ox + w / 2,
    oy + 96
  );

  // Double Newspaper Rule
  ctx.fillRect(ox + 42, oy + 116, w - 84, 5);
  ctx.fillRect(ox + 42, oy + 126, w - 84, 2);

  // Date & Price Strip
  ctx.fillStyle = "#3F3F46";
  ctx.font = `700 18px ${sansFont}`;
  ctx.textAlign = "left";
  ctx.fillText(
    lang === "bn" ? "বিশেষ সংস্করণ · ঢাকা, বাংলাদেশ" : "SPECIAL EDITION · DHAKA, BANGLADESH",
    ox + 44,
    oy + 156
  );
  ctx.textAlign = "right";
  ctx.fillText(
    `${lang === "bn" ? "গ্রেড:" : "GRADE:"} ${grade}`,
    ox + w - 44,
    oy + 156
  );
  ctx.textAlign = "left";

  // Red Breaking Banner
  ctx.fillStyle = summary.won ? "#059669" : "#DC2626";
  ctx.fillRect(ox + 42, oy + 178, w - 84, 54);
  ctx.fillStyle = "#FAFAFA";
  ctx.font = `800 24px ${sansFont}`;
  ctx.textAlign = "center";
  ctx.fillText(
    summary.won
      ? lang === "bn"
        ? "★ ব্রেকিং নিউজ: ঢাকায় ৩০ দিন জয়! ★"
        : "★ BREAKING NEWS: 30 DAYS IN DHAKA CLEARED! ★"
      : lang === "bn"
      ? "⚠ ব্রেকিং নিউজ: ঢাকার কাছে হার! ⚠"
      : "⚠ BREAKING NEWS: ANOTHER VICTIM OF DHAKA! ⚠",
    ox + w / 2,
    oy + 213
  );
  ctx.textAlign = "left";

  // Giant Front-Page Headline + Framed Press Photo on Right
  if (portraitImg) {
    const px = ox + w - 224;
    const py = oy + 258;
    const ps = 180;
    ctx.save();
    ctx.fillStyle = "#09090B";
    ctx.fillRect(px + 6, py + 6, ps, ps);
    ctx.drawImage(portraitImg, px, py, ps, ps);
    ctx.strokeStyle = "#09090B";
    ctx.lineWidth = 4;
    ctx.strokeRect(px, py, ps, ps);
    ctx.restore();
  }

  ctx.fillStyle = "#09090B";
  ctx.font = `800 44px ${sansFont}`;
  wrapText(
    ctx,
    headline,
    ox + 44,
    oy + 305,
    portraitImg ? w - 296 : w - 88,
    56
  );

  // Sub-quote Roast
  ctx.fillStyle = "#27272A";
  ctx.fillRect(ox + 42, oy + 492, w - 84, 3);
  ctx.fillStyle = "#52525B";
  ctx.font = `italic 700 26px ${sansFont}`;
  wrapText(ctx, `"${summary.personalityRoast}"`, ox + 44, oy + 540, w - 88, 36);

  // Front-Page Column: Top 3 Stories
  ctx.fillStyle = "#EAE3D5";
  ctx.strokeStyle = "#18181B";
  ctx.lineWidth = 3;
  roundRect(ctx, ox + 42, oy + 626, w - 84, 328, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#DC2626";
  ctx.font = `800 20px ${sansFont}`;
  ctx.fillText(
    lang === "bn" ? "মাসের প্রধান ঘটনাবলি:" : "FRONT-PAGE HIGHLIGHTS:",
    ox + 68,
    oy + 668
  );

  const highlights = summary.highlights.slice(0, 3);
  highlights.forEach((hl, i) => {
    const hy = oy + 722 + i * 74;
    ctx.fillStyle = "#09090B";
    ctx.font = `700 22px ${sansFont}`;
    wrapText(
      ctx,
      `• ${t.dayLabel} ${formatNum(hl.day, lang)}: ${hl.text}`,
      ox + 68,
      hy,
      w - 136,
      30
    );
  });

  // Bottom Newspaper Stats Box
  ctx.fillStyle = "#09090B";
  roundRect(ctx, ox + 42, oy + 986, w - 88, 128, 12);
  ctx.fill();

  const items = [
    `${t.daysSurvived}: ${formatNum(summary.daysSurvived, lang)}/${summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)}`,
    `${t.finalWallet}: ৳${formatNum(summary.finalResources.wallet, lang)}`,
    `${lang === "bn" ? "স্ক্যাম ব্যর্থ" : "Scams"}: ${formatNum(summary.scamsDodged, lang)}`,
  ];
  ctx.fillStyle = "#FACC15";
  ctx.font = `800 26px ${sansFont}`;
  ctx.textAlign = "center";
  ctx.fillText(items.join("   |   "), ox + w / 2, oy + 1058);

  ctx.fillStyle = "#3F3F46";
  ctx.font = `800 20px ${sansFont}`;
  ctx.fillText(
    "PLAY DHAKA 30: SURVIVAL SIMULATOR",
    ox + w / 2,
    oy + h - 46
  );
  ctx.textAlign = "left";
}

// ============================================================================
// STYLE 3: MONTHLY DHAKA SURVIVAL RECEIPT (RECEIPTIFY STYLE)
// ============================================================================
function drawReceiptCard(
  ctx: CanvasRenderingContext2D,
  summary: RunSummary,
  lang: Language,
  ox: number,
  oy: number,
  w: number,
  h: number,
  portraitImg: HTMLImageElement | null,
  sansFont: string,
  monoFont: string
) {
  const t = UI_STRINGS[lang];
  const charLoc = t.archetypes[summary.archetype.id];
  const { grade } = computeSurvivalGrade(summary);
  const heroName = summary.customHero
    ? summary.customHero.name.trim() || "Custom Hero"
    : charLoc.characterName;

  // Hard shadow
  ctx.fillStyle = "#000000";
  roundRect(ctx, ox + 16, oy + 16, w, h, 14);
  ctx.fill();

  // Crisp Thermal Receipt Paper
  ctx.fillStyle = "#FAF9F5";
  ctx.strokeStyle = "#18181B";
  ctx.lineWidth = 5;
  roundRect(ctx, ox, oy, w, h, 14);
  ctx.fill();
  ctx.stroke();

  // Receipt Header + Small Character Stamp Avatar
  if (portraitImg) {
    const rx = ox + 58;
    const ry = oy + 46;
    ctx.save();
    roundRect(ctx, rx, ry, 96, 96, 14);
    ctx.clip();
    ctx.drawImage(portraitImg, rx, ry, 96, 96);
    ctx.restore();
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 3;
    roundRect(ctx, rx, ry, 96, 96, 14);
    ctx.stroke();
  }

  ctx.fillStyle = "#09090B";
  ctx.textAlign = "center";
  ctx.font = `900 42px ${monoFont}`;
  ctx.fillText("DHAKA 30 RECEIPT", ox + w / 2 + (portraitImg ? 36 : 0), oy + 92);
  ctx.font = `700 20px ${sansFont}`;
  ctx.fillStyle = "#52525B";
  ctx.fillText(
    `${lang === "bn" ? "মাসিক টিকে থাকার বিল" : "MONTHLY SURVIVAL STATEMENT"} · ${heroName.toUpperCase()}`,
    ox + w / 2 + (portraitImg ? 36 : 0),
    oy + 132
  );

  // Dashed divider helper
  const drawDash = (y: number) => {
    ctx.strokeStyle = "#A1A1AA";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(ox + 56, y);
    ctx.lineTo(ox + w - 56, y);
    ctx.stroke();
    ctx.setLineDash([]);
  };

  drawDash(oy + 174);

  // Receipt Line Items
  const rows = [
    {
      k: lang === "bn" ? "শুরুর টাকা (STARTING)" : "STARTING WALLET",
      v: `৳${formatNum(summary.startingWallet, lang)}`,
    },
    {
      k: lang === "bn" ? "সর্বোচ্চ আয় (BIGGEST WIN)" : "BIGGEST HUSTLE",
      v: `+৳${formatNum(summary.biggestWin, lang)}`,
    },
    {
      k: lang === "bn" ? "সবচেয়ে বড় ক্ষতি (BIGGEST HIT)" : "BIGGEST HIT",
      v: `-৳${formatNum(summary.biggestLoss, lang)}`,
    },
    {
      k: lang === "bn" ? "স্ক্যাম এড়িয়েছি (SCAMS)" : "SCAMS DODGED",
      v: `${formatNum(summary.scamsDodged, lang)}x`,
    },
    {
      k: lang === "bn" ? "টিকে থাকা দিন (DAYS)" : "DAYS SURVIVED",
      v: `${formatNum(summary.daysSurvived, lang)}/${summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)}`,
    },
    {
      k: lang === "bn" ? "রক্তের গ্রুপ (BLOOD)" : "BLOOD GROUP",
      v: summary.bloodGroup,
    },
  ];

  rows.forEach((r, i) => {
    const ry = oy + 236 + i * 64;
    ctx.textAlign = "left";
    ctx.fillStyle = "#27272A";
    ctx.font = `700 24px ${sansFont}`;
    ctx.fillText(r.k, ox + 64, ry);
    ctx.textAlign = "right";
    ctx.fillStyle = "#09090B";
    ctx.font = `800 26px ${sansFont}`;
    ctx.fillText(r.v, ox + w - 64, ry);
  });

  drawDash(oy + 634);

  // TOTAL BALANCE + GRADE
  ctx.textAlign = "left";
  ctx.fillStyle = "#09090B";
  ctx.font = `800 34px ${sansFont}`;
  ctx.fillText(lang === "bn" ? "শেষ ব্যালেন্স" : "FINAL BALANCE", ox + 64, oy + 700);
  ctx.textAlign = "right";
  ctx.fillStyle = summary.won ? "#059669" : "#DC2626";
  ctx.fillText(`৳${formatNum(summary.finalResources.wallet, lang)}`, ox + w - 64, oy + 700);

  ctx.textAlign = "left";
  ctx.fillStyle = "#52525B";
  ctx.font = `800 24px ${sansFont}`;
  ctx.fillText(`GRADE: ${grade}  ·  ${summary.rankTitle}`, ox + 64, oy + 752);

  drawDash(oy + 794);

  // Personality Roast
  ctx.textAlign = "center";
  ctx.fillStyle = "#18181B";
  ctx.font = `700 25px ${sansFont}`;
  wrapText(ctx, `"${summary.personalityRoast}"`, ox + w / 2, oy + 858, w - 140, 36);

  // Crisp Vector Barcode at bottom
  const bcY = oy + 986;
  const bcStart = ox + 160;
  const bcW = w - 320;
  ctx.fillStyle = "#09090B";
  let cursor = bcStart;
  let seed = summary.daysSurvived * 31 + summary.finalResources.wallet + 7;
  while (cursor < bcStart + bcW) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const barW = (seed % 4) * 3 + 3;
    const gapW = ((seed >> 3) % 3) * 3 + 4;
    if (cursor + barW <= bcStart + bcW) {
      ctx.fillRect(cursor, bcY, barW, 110);
    }
    cursor += barW + gapW;
  }

  ctx.fillStyle = "#52525B";
  ctx.font = "700 20px monospace";
  ctx.fillText(
    "THANK YOU FOR SURVIVING DHAKA · DHAKA 30",
    ox + w / 2,
    oy + h - 56
  );
  ctx.textAlign = "left";
}

// ============================================================================
// STYLE 4: RICKSHAW-ART / DHALLYWOOD BANGLA MOVIE POSTER
// ============================================================================
function drawPosterCard(
  ctx: CanvasRenderingContext2D,
  summary: RunSummary,
  lang: Language,
  ox: number,
  oy: number,
  w: number,
  h: number,
  portraitImg: HTMLImageElement | null,
  sansFont: string
) {
  const t = UI_STRINGS[lang];
  const charLoc = t.archetypes[summary.archetype.id];
  const { grade } = computeSurvivalGrade(summary);
  const heroName = summary.customHero
    ? summary.customHero.name.trim() || "Custom Hero"
    : `${charLoc.characterName} (${charLoc.name})`;
  const poster = buildMoviePosterCopy(summary, lang);

  // Hard Comic Shadow
  ctx.fillStyle = "#000000";
  roundRect(ctx, ox + 16, oy + 16, w, h, 24);
  ctx.fill();

  // Vibrant Rickshaw-Art Crimson-to-Deep-Magenta Gradient Poster Background
  const grad = ctx.createLinearGradient(ox, oy, ox, oy + h);
  grad.addColorStop(0, "#7F1D1D");
  grad.addColorStop(0.45, "#4C0519");
  grad.addColorStop(1, "#18051C");
  ctx.fillStyle = grad;
  roundRect(ctx, ox, oy, w, h, 24);
  ctx.fill();

  // Rickshaw-Art Sunburst Rays behind Portrait
  ctx.save();
  roundRect(ctx, ox, oy, w, h, 24);
  ctx.clip();
  const cx = ox + w / 2;
  const cy = oy + 465;
  for (let i = 0; i < 16; i++) {
    const a1 = (i * Math.PI * 2) / 16;
    const a2 = a1 + Math.PI / 16;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a1) * 760, cy + Math.sin(a1) * 760);
    ctx.lineTo(cx + Math.cos(a2) * 760, cy + Math.sin(a2) * 760);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? "rgba(250, 204, 21, 0.14)" : "rgba(34, 211, 238, 0.08)";
    ctx.fill();
  }
  ctx.restore();

  // Ornate Rickshaw-Art Double Border (Hot Pink Outer + Cyan/Yellow Inner)
  ctx.strokeStyle = "#EC4899";
  ctx.lineWidth = 10;
  roundRect(ctx, ox, oy, w, h, 24);
  ctx.stroke();

  ctx.strokeStyle = "#FACC15";
  ctx.lineWidth = 5;
  roundRect(ctx, ox + 18, oy + 18, w - 36, h - 36, 16);
  ctx.stroke();

  ctx.strokeStyle = "#22D3EE";
  ctx.lineWidth = 2.5;
  roundRect(ctx, ox + 30, oy + 30, w - 60, h - 60, 12);
  ctx.stroke();

  // Decorative Rickshaw Flower Dots in 4 Corners
  const corners = [
    [ox + 56, oy + 56],
    [ox + w - 56, oy + 56],
    [ox + 56, oy + h - 56],
    [ox + w - 56, oy + h - 56],
  ];
  corners.forEach(([fx, fy]) => {
    ctx.fillStyle = "#EC4899";
    ctx.beginPath();
    ctx.arc(fx, fy, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FACC15";
    ctx.beginPath();
    ctx.arc(fx, fy, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top Banner: Dhallywood Presents + Area Pride
  const areaPride = DHAKA_AREA_MAP[summary.dhakaArea ?? "mirpur"].pride[lang];
  ctx.textAlign = "center";
  ctx.fillStyle = "#22D3EE";
  ctx.font = `800 22px ${sansFont}`;
  ctx.fillText(
    lang === "bn"
      ? `★ ${areaPride} · ঢাকা-৩০ ফিল্মস নিবেদিত ★`
      : `★ ${areaPride.toUpperCase()} · DHAKA-30 FILMS PRESENTS ★`,
    cx,
    oy + 88
  );

  // Giant Blockbuster Movie Title with Double 3D Rickshaw Drop Shadow!
  ctx.font = `900 72px ${sansFont}`;
  ctx.fillStyle = "#09090B";
  ctx.fillText(poster.title, cx + 6, oy + 182, w - 120);
  ctx.fillStyle = "#EC4899";
  ctx.fillText(poster.title, cx + 3, oy + 179, w - 120);
  ctx.fillStyle = "#FACC15";
  ctx.fillText(poster.title, cx, oy + 175, w - 120);

  // Tagline Ribbon
  ctx.fillStyle = "#10B981";
  roundRect(ctx, ox + 110, oy + 206, w - 220, 44, 22);
  ctx.fill();
  ctx.strokeStyle = "#09090B";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#09090B";
  ctx.font = `800 20px ${sansFont}`;
  ctx.fillText(poster.tagline, cx, oy + 235, w - 250);

  // Center Framed Hero Star Portrait
  const pSize = 270;
  const px = cx - pSize / 2;
  const py = oy + 286;
  ctx.fillStyle = "#09090B";
  roundRect(ctx, px + 10, py + 10, pSize, pSize, 26);
  ctx.fill();
  if (portraitImg) {
    ctx.save();
    roundRect(ctx, px, py, pSize, pSize, 26);
    ctx.clip();
    ctx.drawImage(portraitImg, px, py, pSize, pSize);
    ctx.restore();
  }
  ctx.strokeStyle = "#FACC15";
  ctx.lineWidth = 8;
  roundRect(ctx, px, py, pSize, pSize, 26);
  ctx.stroke();

  // Tilted "Censor Certified Grade" Starburst Seal (Top Right of Portrait)
  ctx.save();
  ctx.translate(px + pSize + 24, py + 44);
  ctx.rotate(0.18);
  ctx.fillStyle = "#22D3EE";
  ctx.strokeStyle = "#09090B";
  ctx.lineWidth = 5;
  roundRect(ctx, -68, -48, 136, 96, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#09090B";
  ctx.font = `900 15px ${sansFont}`;
  ctx.fillText(lang === "bn" ? "সেন্সর গ্রেড" : "BOX OFFICE", 0, -16);
  ctx.font = `900 44px ${sansFont}`;
  ctx.fillText(grade, 0, 32);
  ctx.restore();

  // Starring Nameplate
  ctx.fillStyle = "#FAFAFA";
  ctx.font = `800 20px ${sansFont}`;
  ctx.fillText(
    lang === "bn" ? "নাম ভূমিকায় (STARRING)" : "STARRING IN THE LEAD ROLE",
    cx,
    oy + 604
  );
  ctx.fillStyle = "#FACC15";
  ctx.font = `900 38px ${sansFont}`;
  ctx.fillText(heroName, cx, oy + 652, w - 120);

  // Dramatic Comic Dialogue Box
  ctx.fillStyle = "#FFFBEB";
  ctx.strokeStyle = "#09090B";
  ctx.lineWidth = 5;
  roundRect(ctx, ox + 64, oy + 686, w - 128, 108, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#9F1239";
  ctx.font = `800 28px ${sansFont}`;
  wrapText(ctx, poster.dialogue, cx, oy + 736, w - 176, 36);

  // Hilarious Movie Poster Billing Block (Cast & Crew)
  ctx.fillStyle = "rgba(9, 9, 11, 0.72)";
  ctx.strokeStyle = "#EC4899";
  ctx.lineWidth = 3;
  roundRect(ctx, ox + 64, oy + 824, w - 128, 260, 18);
  ctx.fill();
  ctx.stroke();

  const credits = [
    {
      label: lang === "bn" ? "পরিচালনায়:" : "DIRECTED BY:",
      val:
        lang === "bn"
          ? "ফার্মগেটের জ্যাম ও বাড়িওয়ালা"
          : "Farmgate Gridlock & The Landlord",
    },
    {
      label: lang === "bn" ? "প্রধান খলনায়ক:" : "MAIN VILLAIN:",
      val:
        lang === "bn"
          ? `ভুয়া বিকাশ কল (স্ক্যাম ব্যর্থ: ${formatNum(summary.scamsDodged, lang)} বার)`
          : `Fake bKash Scammers (Dodged: ${summary.scamsDodged}x)`,
    },
    {
      label: lang === "bn" ? "বক্স অফিস কালেকশন:" : "BOX OFFICE:",
      val:
        lang === "bn"
          ? `৳${formatNum(summary.finalResources.wallet, lang)} · ${formatNum(summary.daysSurvived, lang)}/${summary.isEndless ? "∞" : formatNum(summary.totalDays, lang)} দিন হাউসফুল!`
          : `৳${formatNum(summary.finalResources.wallet, lang)} · ${summary.daysSurvived}/${summary.isEndless ? "∞" : summary.totalDays} Days Housefull!`,
    },
    {
      label: lang === "bn" ? "আবহ সঙ্গীত:" : "MUSIC BY:",
      val:
        lang === "bn"
          ? "সিএনজির হর্ন ও রাত ২টার ডেসকো বিপ"
          : "CNG Horns & 2 AM DESCO Meter Beeps",
    },
  ];

  credits.forEach((c, idx) => {
    const cyRow = oy + 876 + idx * 54;
    ctx.textAlign = "left";
    ctx.fillStyle = "#22D3EE";
    ctx.font = `800 22px ${sansFont}`;
    ctx.fillText(c.label, ox + 96, cyRow);
    ctx.fillStyle = "#FAFAFA";
    ctx.font = `700 22px ${sansFont}`;
    ctx.fillText(c.val, ox + 320, cyRow, w - 416);
  });

  // Footer Now Showing Ribbon
  ctx.textAlign = "center";
  ctx.fillStyle = "#FACC15";
  ctx.font = `900 24px ${sansFont}`;
  ctx.fillText(
    lang === "bn"
      ? "চলছে আপনার কাছের প্রতিটি চায়ের দোকানে! · DHAKA 30"
      : "NOW SHOWING AT EVERY DHAKA TEA STALL! · DHAKA 30",
    cx,
    oy + h - 78
  );
  ctx.textAlign = "left";
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + " ";
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
}
