"use client";

import React from "react";
import { ArchetypeId, EventCategory } from "@/types/game";

export type PortraitMood = "normal" | "stressed" | "hyped";

interface PlayerPortraitProps {
  archetypeId: ArchetypeId;
  mood?: PortraitMood;
  className?: string;
}

/**
 * Bold noir comic-book SVG portraits for the 3 playable Dhaka protagonists.
 * Thick ink outlines, cel shading, halftone backdrops, and reactive moods.
 */
export function PlayerPortrait({
  archetypeId,
  mood = "normal",
  className = "w-14 h-14",
}: PlayerPortraitProps) {
  const accent =
    mood === "stressed"
      ? "#F43F5E"
      : mood === "hyped"
      ? "#10B981"
      : archetypeId === "bachelor"
      ? "#F59E0B"
      : archetypeId === "corporate"
      ? "#38BDF8"
      : "#A78BFA";

  if (archetypeId === "bachelor") {
    // Rafi: Tousled messy hair, square glasses, backpack strap, streetwise smirk
    return (
      <svg
        viewBox="0 0 96 96"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Rafi - The Mess Bachelor"
      >
        <rect width="96" height="96" rx="10" fill="#18181B" />
        {/* Comic speed/halftone rays */}
        <path d="M0 72L96 52V96H0V72Z" fill={accent} fillOpacity="0.18" />
        <circle cx="16" cy="18" r="2" fill={accent} fillOpacity="0.45" />
        <circle cx="24" cy="14" r="1.5" fill={accent} fillOpacity="0.45" />
        <circle cx="80" cy="20" r="2" fill={accent} fillOpacity="0.45" />

        {/* Shoulders & hoodie/tee + backpack straps */}
        <path
          d="M16 96C18 76 30 68 48 68C66 68 78 76 80 96H16Z"
          fill="#27272A"
          stroke="#09090B"
          strokeWidth="3.5"
        />
        <path d="M27 72L24 96" stroke={accent} strokeWidth="5" strokeLinecap="round" />
        <path d="M69 72L72 96" stroke={accent} strokeWidth="5" strokeLinecap="round" />

        {/* Neck */}
        <rect x="41" y="58" width="14" height="14" rx="4" fill="#D4A373" stroke="#09090B" strokeWidth="3" />

        {/* Head */}
        <path
          d="M28 42C28 28 36 20 48 20C60 20 68 28 68 42C68 55 59 64 48 64C37 64 28 55 28 42Z"
          fill="#E5B88B"
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* Cel shadow */}
        <path
          d="M52 22C62 24 67 32 67 42C67 54 58 63 48 63C55 58 59 50 59 40C59 31 56 25 52 22Z"
          fill="#09090B"
          fillOpacity="0.14"
        />

        {/* Tousled Comic Hair */}
        <path
          d="M25 38C23 24 33 13 48 13C62 13 73 22 71 38C68 30 62 25 56 26L59 20L47 25L49 18L36 26C31 27 28 32 25 38Z"
          fill="#09090B"
          stroke="#09090B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Square Glasses */}
        <rect x="31" y="37" width="14" height="10" rx="2" fill="#FAFAFA" fillOpacity="0.18" stroke="#09090B" strokeWidth="2.8" />
        <rect x="51" y="37" width="14" height="10" rx="2" fill="#FAFAFA" fillOpacity="0.18" stroke="#09090B" strokeWidth="2.8" />
        <path d="M45 41H51" stroke="#09090B" strokeWidth="2.8" />

        {/* Eyes */}
        <circle cx="38" cy="42" r="2.2" fill="#09090B" />
        <circle cx="58" cy="42" r="2.2" fill="#09090B" />

        {/* Mouth by mood */}
        {mood === "stressed" ? (
          <>
            <path d="M41 55C44 52 52 52 55 55" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
            {/* Sweat drop */}
            <path d="M74 28C74 28 78 34 78 37C78 39.2 76.2 41 74 41C71.8 41 70 39.2 70 37C70 34 74 28 74 28Z" fill="#38BDF8" stroke="#09090B" strokeWidth="2" />
          </>
        ) : mood === "hyped" ? (
          <path d="M40 52C44 58 52 58 56 52" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        ) : (
          <path d="M42 54C46 56 51 55 55 52" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        )}
      </svg>
    );
  }

  if (archetypeId === "corporate") {
    // Tanvir: Crisp shirt, loose tie, ID lanyard, tired comic eye bags
    return (
      <svg
        viewBox="0 0 96 96"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Tanvir - The Corporate Junior"
      >
        <rect width="96" height="96" rx="10" fill="#18181B" />
        <path d="M0 64L96 76V96H0V64Z" fill={accent} fillOpacity="0.16" />

        {/* Suit / Shirt */}
        <path
          d="M14 96C16 76 29 68 48 68C67 68 80 76 82 96H14Z"
          fill="#E4E4E7"
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* Jacket lapels */}
        <path d="M14 96C16 77 28 69 38 69L44 96H14Z" fill="#27272A" stroke="#09090B" strokeWidth="3" />
        <path d="M82 96C80 77 68 69 58 69L52 96H82Z" fill="#27272A" stroke="#09090B" strokeWidth="3" />
        {/* Tie */}
        <path d="M45 71H51L53 92L48 96L43 92L45 71Z" fill={accent} stroke="#09090B" strokeWidth="2.5" />

        {/* Neck */}
        <rect x="41" y="58" width="14" height="13" rx="4" fill="#CFA07A" stroke="#09090B" strokeWidth="3" />

        {/* Head */}
        <path
          d="M29 41C29 27 37 19 48 19C59 19 67 27 67 41C67 54 59 63 48 63C37 63 29 54 29 41Z"
          fill="#DFB18B"
          stroke="#09090B"
          strokeWidth="3.5"
        />

        {/* Side-parted corporate hair */}
        <path
          d="M27 37C26 23 35 14 49 14C63 14 70 23 69 37C65 28 57 25 46 25C38 25 31 28 27 37Z"
          fill="#09090B"
          stroke="#09090B"
          strokeWidth="2.5"
        />

        {/* Brows & Eyes */}
        <path d="M34 36L43 38" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M62 36L53 38" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="39" cy="42" r="2.2" fill="#09090B" />
        <circle cx="57" cy="42" r="2.2" fill="#09090B" />
        {/* Tired comic under-eye marks */}
        <path d="M36 46H42" stroke="#09090B" strokeWidth="1.5" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M54 46H60" stroke="#09090B" strokeWidth="1.5" strokeOpacity="0.45" strokeLinecap="round" />

        {mood === "stressed" ? (
          <>
            <path d="M41 55C44 51 52 51 55 55" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M74 26L78 34H72L75 41" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : mood === "hyped" ? (
          <path d="M41 52C45 57 51 57 55 52" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        ) : (
          <path d="M42 54H54" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        )}
      </svg>
    );
  }

  // Freelancer — Nabila: Oversized headphones, dark hoodie, sharp confident eyes
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Nabila - The Night Owl Freelancer"
    >
      <rect width="96" height="96" rx="10" fill="#18181B" />
      <path d="M0 70L96 46V96H0V70Z" fill={accent} fillOpacity="0.18" />

      {/* Hoodie */}
      <path
        d="M15 96C18 75 30 68 48 68C66 68 78 75 81 96H15Z"
        fill="#27272A"
        stroke="#09090B"
        strokeWidth="3.5"
      />
      <path d="M41 72V86" stroke="#FAFAFA" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M55 72V86" stroke="#FAFAFA" strokeWidth="2.2" strokeLinecap="round" />

      {/* Back Hair */}
      <path
        d="M24 38C22 52 24 68 30 74H66C72 68 74 52 72 38C70 20 60 14 48 14C36 14 26 20 24 38Z"
        fill="#09090B"
      />

      {/* Headphone Band */}
      <path
        d="M23 44C23 25 34 14 48 14C62 14 73 25 73 44"
        stroke={accent}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Neck & Face */}
      <rect x="42" y="57" width="12" height="13" rx="4" fill="#DDA97E" stroke="#09090B" strokeWidth="3" />
      <path
        d="M30 42C30 28 38 21 48 21C58 21 66 28 66 42C66 54 58 62 48 62C38 62 30 54 30 42Z"
        fill="#E9BA94"
        stroke="#09090B"
        strokeWidth="3.5"
      />

      {/* Swept Bangs */}
      <path
        d="M29 37C30 24 39 18 49 18C60 18 67 25 67 36C61 29 53 26 42 29C36 30 32 33 29 37Z"
        fill="#09090B"
      />

      {/* Headphone Ear Cups */}
      <rect x="20" y="36" width="9" height="17" rx="4" fill={accent} stroke="#09090B" strokeWidth="2.8" />
      <rect x="67" y="36" width="9" height="17" rx="4" fill={accent} stroke="#09090B" strokeWidth="2.8" />

      {/* Sharp Eyes */}
      <circle cx="40" cy="42" r="2.2" fill="#09090B" />
      <circle cx="56" cy="42" r="2.2" fill="#09090B" />
      <path d="M35 37L43 38.5" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M61 37L53 38.5" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />

      {mood === "stressed" ? (
        <path d="M42 54C45 51 51 51 54 54" stroke="#09090B" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <path d="M42 52C46 56 52 55 55 51" stroke="#09090B" strokeWidth="2.6" strokeLinecap="round" />
      )}
    </svg>
  );
}

interface NpcPortraitProps {
  category: EventCategory;
  isDanger?: boolean;
  className?: string;
}

/**
 * Expressive Dhaka Comic NPC / Scene Panels displayed on each EventCard.
 */
export function NpcComicPortrait({
  category,
  isDanger,
  className = "w-16 h-16 sm:w-20 sm:h-20",
}: NpcPortraitProps) {
  if (category === "scam") {
    // Shady Scammer in hoodie & dark shades with glowing phone
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#1C1410" />
        <path d="M0 0L96 36V0H0Z" fill="#F59E0B" fillOpacity="0.22" />
        {/* Hood silhouette */}
        <path
          d="M16 96C18 68 24 20 48 20C72 20 78 68 80 96H16Z"
          fill="#27272A"
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* Face inside hood */}
        <ellipse cx="48" cy="48" rx="17" ry="19" fill="#D4A373" stroke="#09090B" strokeWidth="3" />
        {/* Shady sunglasses */}
        <rect x="33" y="40" width="13" height="8" rx="2" fill="#09090B" />
        <rect x="50" y="40" width="13" height="8" rx="2" fill="#09090B" />
        <path d="M46 43H50" stroke="#09090B" strokeWidth="2.5" />
        <path d="M35 42L40 46" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M52 42L57 46" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        {/* Sly grin */}
        <path d="M41 56C46 59 53 58 56 54" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        {/* Warning exclamation */}
        <circle cx="80" cy="18" r="10" fill="#F59E0B" stroke="#09090B" strokeWidth="2.5" />
        <path d="M80 13V19" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="80" cy="23" r="1.5" fill="#09090B" />
      </svg>
    );
  }

  if (category === "commute") {
    // Rickshaw / CNG Mama with gamcha & intense haggling mustache
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#13191D" />
        <path d="M0 70L96 52V96H0V70Z" fill="#10B981" fillOpacity="0.2" />
        {/* Shirt & iconic red-check gamcha */}
        <path d="M16 96C19 76 31 68 48 68C65 68 77 76 80 96H16Z" fill="#3F3F46" stroke="#09090B" strokeWidth="3.5" />
        <path d="M30 70C36 80 60 80 66 70L70 96H26L30 70Z" fill="#E11D48" stroke="#09090B" strokeWidth="3" />
        <path d="M35 76H61M33 84H63" stroke="#FAFAFA" strokeWidth="2" strokeDasharray="4 4" />
        {/* Head */}
        <circle cx="48" cy="43" r="19" fill="#C68E5E" stroke="#09090B" strokeWidth="3.5" />
        {/* Hair */}
        <path d="M29 39C29 25 38 19 48 19C58 19 67 25 67 39C62 31 55 29 48 29C41 29 34 31 29 39Z" fill="#09090B" />
        {/* Intense Eyes */}
        <circle cx="41" cy="42" r="2.3" fill="#09090B" />
        <circle cx="55" cy="42" r="2.3" fill="#09090B" />
        <path d="M35 37L44 39" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M61 37L52 39" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Iconic Mustache */}
        <path d="M37 52C41 48 46 50 48 52C50 50 55 48 59 52" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "housing") {
    // Stern Bariwala / Caretaker with spectacles & panjabi
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#18181B" />
        <path d="M0 0H96V34L0 52V0Z" fill="#71717A" fillOpacity="0.18" />
        {/* Panjabi */}
        <path d="M16 96C18 76 30 68 48 68C66 68 78 76 80 96H16Z" fill="#D4D4D8" stroke="#09090B" strokeWidth="3.5" />
        <path d="M48 68V92" stroke="#09090B" strokeWidth="2.5" />
        <circle cx="48" cy="76" r="1.5" fill="#09090B" />
        <circle cx="48" cy="83" r="1.5" fill="#09090B" />
        {/* Head */}
        <ellipse cx="48" cy="43" rx="18" ry="20" fill="#CFA07A" stroke="#09090B" strokeWidth="3.5" />
        {/* Receding grey-streaked hair */}
        <path d="M29 37C30 28 34 25 36 27V36H29Z" fill="#27272A" />
        <path d="M67 37C66 28 62 25 60 27V36H67Z" fill="#27272A" />
        {/* Round glasses */}
        <circle cx="40" cy="42" r="5.5" stroke="#09090B" strokeWidth="2.5" fill="#FAFAFA" fillOpacity="0.15" />
        <circle cx="56" cy="42" r="5.5" stroke="#09090B" strokeWidth="2.5" fill="#FAFAFA" fillOpacity="0.15" />
        <path d="M45.5 42H50.5" stroke="#09090B" strokeWidth="2.5" />
        <circle cx="40" cy="42" r="1.8" fill="#09090B" />
        <circle cx="56" cy="42" r="1.8" fill="#09090B" />
        {/* Stern frown */}
        <path d="M40 55C44 51 52 51 56 55" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "food") {
    // Tong / Street Food Mama with steaming tea cup
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#1C1917" />
        <circle cx="48" cy="48" r="38" fill="#F59E0B" fillOpacity="0.12" />
        {/* Steaming Cha Cup */}
        <path d="M26 46H66L61 78H31L26 46Z" fill="#FAFAFA" stroke="#09090B" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M65 52H73C76 52 78 55 78 59C78 63 75 66 71 66H63" stroke="#FAFAFA" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M29 54H63L60 75H32L29 54Z" fill="#D97706" />
        {/* Comic Steam */}
        <path d="M38 38C36 32 42 28 40 20" stroke="#FAFAFA" strokeWidth="3" strokeLinecap="round" />
        <path d="M48 36C46 28 53 24 50 15" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        <path d="M58 38C56 32 62 28 60 20" stroke="#FAFAFA" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "weather") {
    // Dramatic Dhaka Monsoon Lightning & Rain
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#0F172A" />
        {/* Cloud */}
        <path
          d="M24 50C17 50 12 45 12 38C12 32 17 27 23 27C25 19 33 14 42 14C53 14 62 21 64 31C72 31 78 36 78 43C78 48 74 50 68 50H24Z"
          fill="#334155"
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* Lightning Bolt */}
        <path
          d="M50 42L38 62H49L44 82L64 56H52L58 42H50Z"
          fill="#FACC15"
          stroke="#09090B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Comic rain slashes */}
        <path d="M24 58L18 72" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <path d="M32 68L26 82" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <path d="M72 58L66 72" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "work") {
    // Corporate Boss / Urgent Client
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#18181B" />
        <path d="M0 0L96 42V0H0Z" fill="#38BDF8" fillOpacity="0.16" />
        <path d="M15 96C18 76 30 68 48 68C66 68 78 76 81 96H15Z" fill="#1E293B" stroke="#09090B" strokeWidth="3.5" />
        <path d="M44 70H52L50 96H46L44 70Z" fill="#F43F5E" stroke="#09090B" strokeWidth="2.5" />
        <ellipse cx="48" cy="43" rx="17" ry="19" fill="#E0B18B" stroke="#09090B" strokeWidth="3.5" />
        <path d="M30 38C30 24 38 18 49 18C60 18 66 25 66 38C60 30 52 28 43 29C37 30 33 33 30 38Z" fill="#09090B" />
        <circle cx="41" cy="43" r="2.2" fill="#09090B" />
        <circle cx="55" cy="43" r="2.2" fill="#09090B" />
        <path d="M36 38H45M51 38H60" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M42 54H54" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
        {/* Clock badge */}
        <circle cx="77" cy="21" r="10" fill="#FAFAFA" stroke="#09090B" strokeWidth="2.5" />
        <path d="M77 16V21L81 23" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "social") {
    // Dhaka Friend / Squad Hangout
    return (
      <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="96" height="96" rx="10" fill="#18181B" />
        <path d="M0 68L96 44V96H0V68Z" fill="#10B981" fillOpacity="0.18" />
        <path d="M16 96C19 76 31 68 48 68C65 68 77 76 80 96H16Z" fill="#10B981" stroke="#09090B" strokeWidth="3.5" />
        <ellipse cx="48" cy="43" rx="18" ry="19" fill="#E5B88B" stroke="#09090B" strokeWidth="3.5" />
        <path d="M28 38C28 22 37 15 49 15C61 15 68 23 68 38C63 29 55 27 46 27C38 27 32 31 28 38Z" fill="#09090B" />
        <circle cx="41" cy="42" r="2.2" fill="#09090B" />
        <circle cx="55" cy="42" r="2.2" fill="#09090B" />
        {/* Big friendly grin */}
        <path d="M39 51C43 58 53 58 57 51Z" fill="#FAFAFA" stroke="#09090B" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    );
  }

  // Chain / Consequence — Dramatic Noir Impact Panel
  return (
    <svg viewBox="0 0 96 96" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="96" height="96" rx="10" fill={isDanger ? "#1F1215" : "#121C18"} />
      {/* Comic starburst */}
      <path
        d="M48 10L56 30L78 22L66 42L86 52L65 60L74 82L53 70L44 88L38 67L16 74L28 54L10 42L31 36L24 14L44 28L48 10Z"
        fill={isDanger ? "#F43F5E" : "#10B981"}
        stroke="#09090B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <text
        x="48"
        y="57"
        textAnchor="middle"
        fill="#09090B"
        fontWeight="900"
        fontSize="28"
        fontFamily="system-ui, sans-serif"
      >
        {isDanger ? "!" : "★"}
      </text>
    </svg>
  );
}
