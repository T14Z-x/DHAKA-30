import { formatNum, toBengaliDigits, UI_STRINGS } from "@/data/i18n";
import { Language, RunSummary } from "@/types/game";

/**
 * Renders a crisp, comic-panel "Dhaka Survival Certificate"
 * directly onto an HTML5 Canvas and triggers a PNG download.
 */
export function downloadScorecardPng(
  summary: RunSummary,
  lang: Language = "en"
): void {
  const t = UI_STRINGS[lang];
  const charLoc = t.archetypes[summary.archetype.id];
  const width = 1080;
  const height = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background
  ctx.fillStyle = "#09090B";
  ctx.fillRect(0, 0, width, height);

  // Subtle comic halftone dots
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  for (let x = 20; x < width; x += 28) {
    for (let y = 20; y < height; y += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Hard Comic Offset Shadow
  const pad = 64;
  ctx.fillStyle = "#000000";
  roundRect(ctx, pad + 14, pad + 14, width - pad * 2, height - pad * 2, 24);
  ctx.fill();

  // Main Card Container
  ctx.fillStyle = "#121215";
  ctx.strokeStyle = "#E4E4E7";
  ctx.lineWidth = 4;
  roundRect(ctx, pad, pad, width - pad * 2, height - pad * 2, 24);
  ctx.fill();
  ctx.stroke();

  // Top Accent Bar
  const accent = summary.won ? "#34D399" : "#F43F5E";
  ctx.fillStyle = "#FACC15";
  ctx.fillRect(pad + 48, pad + 48, 84, 8);

  // Header
  ctx.fillStyle = "#FACC15";
  ctx.font = "700 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(t.certificateHeader, pad + 48, pad + 102);

  // Status Badge
  const statusText = summary.won ? t.statusWon : t.statusLost;
  ctx.fillStyle = accent;
  roundRect(ctx, width - pad - 240, pad + 64, 192, 48, 8);
  ctx.fill();
  ctx.fillStyle = summary.won ? "#09090B" : "#FAFAFA";
  ctx.font = "800 20px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(statusText, width - pad - 144, pad + 95);
  ctx.textAlign = "left";

  // Rank Title
  ctx.fillStyle = "#FAFAFA";
  ctx.font = "800 52px system-ui, -apple-system, sans-serif";
  wrapText(ctx, summary.rankTitle, pad + 48, pad + 195, width - pad * 2 - 96, 64);

  // Cause / Highlight
  ctx.fillStyle = "#A1A1AA";
  ctx.font = "500 26px system-ui, -apple-system, sans-serif";
  wrapText(
    ctx,
    summary.causeOrHighlight,
    pad + 48,
    pad + 315,
    width - pad * 2 - 96,
    38
  );

  // Divider
  ctx.strokeStyle = "#27272A";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pad + 48, pad + 420);
  ctx.lineTo(width - pad - 48, pad + 420);
  ctx.stroke();

  // 2x2 Stats Grid
  const modeLabel =
    summary.mode === "daily"
      ? `${t.modes.daily.label} (${
          lang === "bn"
            ? toBengaliDigits(summary.dateSeed ?? "")
            : summary.dateSeed ?? ""
        })`
      : t.modes[summary.mode].label;

  const stats = [
    {
      label: t.daysSurvived.toUpperCase(),
      value: `${formatNum(summary.daysSurvived, lang)} / ${formatNum(summary.totalDays, lang)}`,
    },
    {
      label: t.finalWallet.toUpperCase(),
      value: `৳${formatNum(summary.finalResources.wallet, lang)}`,
    },
    {
      label: t.archetypeLabel.toUpperCase(),
      value: `${charLoc.characterName} · ${charLoc.name}`,
    },
    {
      label: t.modeLabel.toUpperCase(),
      value: modeLabel,
    },
  ];

  const colW = (width - pad * 2 - 120) / 2;
  stats.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = pad + 48 + col * (colW + 24);
    const y = pad + 465 + row * 140;

    ctx.fillStyle = "#09090B";
    ctx.strokeStyle = "#27272A";
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, y, colW, 116, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#71717A";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.fillText(item.label, x + 24, y + 40);

    ctx.fillStyle = "#FAFAFA";
    ctx.font = "700 30px system-ui, -apple-system, sans-serif";
    ctx.fillText(item.value, x + 24, y + 86);
  });

  // Resource Summary Strip
  const stripY = pad + 775;
  const meters = [
    { label: "ENERGY", val: `${summary.finalResources.energy}%` },
    { label: "MENTAL PEACE", val: `${summary.finalResources.peace}%` },
    { label: "STREET SMARTS", val: `${summary.finalResources.streetSmarts}%` },
  ];
  const mW = (width - pad * 2 - 144) / 3;
  meters.forEach((m, i) => {
    const x = pad + 48 + i * (mW + 24);
    ctx.fillStyle = "#18181B";
    roundRect(ctx, x, stripY, mW, 84, 12);
    ctx.fill();

    ctx.fillStyle = "#71717A";
    ctx.font = "600 16px system-ui, -apple-system, sans-serif";
    ctx.fillText(m.label, x + 20, stripY + 32);

    ctx.fillStyle = "#E4E4E7";
    ctx.font = "700 26px system-ui, -apple-system, sans-serif";
    ctx.fillText(m.val, x + 20, stripY + 66);
  });

  // Footer
  ctx.fillStyle = "#52525B";
  ctx.font = "500 18px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    "DHAKA 30: SURVIVAL SIMULATOR · CAN YOU MAKE IT TO PAYDAY?",
    pad + 48,
    height - pad - 36
  );

  // Download PNG
  const link = document.createElement("a");
  link.download = `dhaka30-certificate-day${summary.daysSurvived}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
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
