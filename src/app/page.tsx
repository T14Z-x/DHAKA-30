import type { Metadata } from "next";
import { DhakaGame } from "@/components/DhakaGame";

interface PageProps {
  searchParams: Promise<{ beat?: string }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const beat = params?.beat;

  if (!beat) {
    return {
      title: "DHAKA 30: SURVIVAL SIMULATOR",
      description:
        "Can you survive 30 days in Dhaka without going broke, burning out, or rage-quitting on a night coach? Play in Bangla & English!",
      openGraph: {
        title: "DHAKA 30: SURVIVAL SIMULATOR",
        description:
          "208+ authentic Dhaka scenarios, 10 mini-games, 11 heroes & Rickshaw-Art Cinema Posters. Can you survive 30 days?",
        images: ["/api/og"],
      },
      twitter: {
        card: "summary_large_image",
        title: "DHAKA 30: SURVIVAL SIMULATOR",
        images: ["/api/og"],
      },
    };
  }

  const parts = beat.split("-");
  const name = decodeURIComponent(parts[0] || "Survivor").slice(0, 18);
  const day = parts[1] || "30";
  const cash = parts[2] || "0";
  const grade = parts[3] || "A";
  const ogUrl = `/api/og?name=${encodeURIComponent(name)}&day=${encodeURIComponent(
    day
  )}&cash=${encodeURIComponent(cash)}&grade=${encodeURIComponent(grade)}`;

  const title = `⚔️ Beat ${name}'s Day ${day} Score (Grade ${grade}) — DHAKA 30`;
  const description = `${name} survived ${day}/30 days in Dhaka with ৳${Number(
    cash
  ).toLocaleString("en-IN")} left! Tap to challenge them now.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [ogUrl],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogUrl],
    },
  };
}

export default function HomePage() {
  // Hybrid Intro (v2) is now the default; set INTRO_VARIANT=v1 to fall back to the original trailer.
  const introVariant = process.env.INTRO_VARIANT === "v1" ? "v1" : "v2";
  return <DhakaGame introVariant={introVariant} />;
}
