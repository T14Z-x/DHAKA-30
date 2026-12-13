"use client";

import React from "react";
import { NpcComicPortrait } from "@/components/ComicPortraits";
import { GameEvent } from "@/types/game";

type SceneKey =
  | "bkash_phone"
  | "mrt_train"
  | "traffic_bus"
  | "rickshaw_scene"
  | "flood_cng"
  | "desco_meter"
  | "singara_cha"
  | "kacchi_feast"
  | "landlord_rent"
  | "hospital_ward"
  | "laptop_hustle"
  | "office_desk"
  | "books_study"
  | "bike_rider"
  | "creator_studio"
  | "shakrain_kites"
  | "aunty_relatives"
  | "street_animals"
  | "mosquito_night"
  | "atm_cash"
  | "police_imei"
  | "wardrobe_fix"
  | "fallback";

export function resolveSceneKey(event: GameEvent): SceneKey {
  const hay = `${event.id} ${event.title} ${event.location}`.toLowerCase();

  if (hay.includes("imei") || hay.includes("thana")) return "police_imei";
  if (
    hay.includes("bkash") ||
    hay.includes("phishing") ||
    hay.includes("ivac") ||
    hay.includes("messenger") ||
    hay.includes("scammer") ||
    hay.includes("otp") ||
    hay.includes("telegram")
  )
    return "bkash_phone";
  if (hay.includes("mrt") || hay.includes("metro")) return "mrt_train";
  if (
    hay.includes("rampura") ||
    hay.includes("flood") ||
    hay.includes("kalboishakhi") ||
    hay.includes("boss_day20") ||
    hay.includes("uber_surge") ||
    hay.includes("tong_shelter") ||
    hay.includes("rain_surge") ||
    hay.includes("cng")
  )
    return "flood_cng";
  if (hay.includes("rickshaw")) return "rickshaw_scene";
  if (
    hay.includes("bus") ||
    hay.includes("farmgate") ||
    hay.includes("gulistan") ||
    hay.includes("gridlock")
  )
    return "traffic_bus";
  if (
    hay.includes("desco") ||
    hay.includes("loadshedding") ||
    hay.includes("power_surge") ||
    hay.includes("fan")
  )
    return "desco_meter";
  if (
    hay.includes("doc_") ||
    hay.includes("doctor") ||
    hay.includes("dengue") ||
    hay.includes("fever") ||
    hay.includes("pharmacy") ||
    hay.includes("meds") ||
    hay.includes("stethoscope") ||
    hay.includes("ward")
  )
    return "hospital_ward";
  if (
    hay.includes("rider") ||
    hay.includes("flyover") ||
    hay.includes("pathao") ||
    hay.includes("sergeant") ||
    hay.includes("helmet") ||
    hay.includes("clutch") ||
    hay.includes("fuel") ||
    hay.includes("rideshare")
  )
    return "bike_rider";
  if (
    hay.includes("creator") ||
    hay.includes("reel") ||
    hay.includes("tripod") ||
    hay.includes("hater") ||
    hay.includes("copyright") ||
    hay.includes("couple_photo") ||
    hay.includes("flash_sale") ||
    hay.includes("smartwatch")
  )
    return "creator_studio";
  if (
    hay.includes("shakrain") ||
    hay.includes("puran") ||
    hay.includes("chawkbazar") ||
    hay.includes("shankhari")
  )
    return "shakrain_kites";
  if (
    hay.includes("kacchi") ||
    hay.includes("tehari") ||
    hay.includes("biryani") ||
    hay.includes("wedding") ||
    hay.includes("falooda") ||
    hay.includes("cloud_kitchen") ||
    hay.includes("omelette") ||
    hay.includes("khala") ||
    hay.includes("bbq") ||
    hay.includes("canteen")
  )
    return "kacchi_feast";
  if (
    hay.includes("singara") ||
    hay.includes("tong") ||
    hay.includes("fuchka") ||
    hay.includes("bakarkhani") ||
    hay.includes("gas_pressure")
  )
    return "singara_cha";
  if (
    hay.includes("bcs") ||
    hay.includes("nilkhet") ||
    hay.includes("exam") ||
    hay.includes("library") ||
    hay.includes("tuition") ||
    hay.includes("atomic_habits")
  )
    return "books_study";
  if (
    hay.includes("aunty") ||
    hay.includes("biye") ||
    hay.includes("biodata") ||
    hay.includes("canada") ||
    hay.includes("cousin") ||
    hay.includes("balcony")
  )
    return "aunty_relatives";
  if (hay.includes("mosquito")) return "mosquito_night";
  if (hay.includes("dog") || hay.includes("cat")) return "street_animals";
  if (hay.includes("shoes") || hay.includes("jeans") || hay.includes("barber"))
    return "wardrobe_fix";
  if (
    hay.includes("boss_day10") ||
    hay.includes("landlord") ||
    hay.includes("caretaker") ||
    hay.includes("mess") ||
    hay.includes("water_overflow") ||
    hay.includes("wasa")
  )
    return "landlord_rent";
  if (
    hay.includes("office") ||
    hay.includes("corp_") ||
    hay.includes("salary") ||
    hay.includes("kpi") ||
    hay.includes("biometric") ||
    hay.includes("linkedin") ||
    hay.includes("lift") ||
    hay.includes("fun_friday") ||
    hay.includes("boss_appraisal") ||
    hay.includes("burnout") ||
    hay.includes("banani_lunch")
  )
    return "office_desk";
  if (
    hay.includes("client") ||
    hay.includes("payoneer") ||
    hay.includes("wifi") ||
    hay.includes("broadband") ||
    hay.includes("free_") ||
    hay.includes("retainer") ||
    hay.includes("founder") ||
    hay.includes("startup") ||
    hay.includes("side_hustle") ||
    hay.includes("next_uber") ||
    hay.includes("bikroy") ||
    hay.includes("tsc_charger") ||
    hay.includes("tsc_referral")
  )
    return "laptop_hustle";
  if (
    hay.includes("atm") ||
    hay.includes("bank") ||
    hay.includes("boss_day30") ||
    hay.includes("cashback") ||
    hay.includes("debt") ||
    hay.includes("lifeline") ||
    hay.includes("gold") ||
    hay.includes("job_agency") ||
    hay.includes("gym_scam") ||
    hay.includes("cheap_phone") ||
    hay.includes("daraz")
  )
    return "atm_cash";

  return "fallback";
}

interface ComicScenePanelProps {
  event: GameEvent;
  className?: string;
}

export function ComicScenePanel({
  event,
  className = "w-20 h-20 sm:w-24 sm:h-24",
}: ComicScenePanelProps) {
  const scene = resolveSceneKey(event);

  if (scene === "fallback") {
    return (
      <NpcComicPortrait
        category={event.category}
        isDanger={event.isDanger}
        className={className}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 112 96"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={event.title}
    >
      {/* 1. FAKE BKASH / PHISHING PHONE */}
      {scene === "bkash_phone" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1C1214" />
          <path d="M0 0L112 36V0H0Z" fill="#F43F5E" fillOpacity="0.2" />
          {/* Vibrating phone */}
          <rect x="34" y="14" width="44" height="68" rx="7" fill="#09090B" stroke="#E4E4E7" strokeWidth="3" />
          <rect x="39" y="22" width="34" height="48" rx="3" fill="#18181B" />
          {/* Fake SMS Bubble */}
          <rect x="42" y="28" width="28" height="16" rx="3" fill="#E11D48" />
          <path d="M46 34H66M46 39H60" stroke="#FAFAFA" strokeWidth="2.2" strokeLinecap="round" />
          <text x="56" y="61" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="900">
            017?!
          </text>
          {/* Comic vibration lines */}
          <path d="M24 30C20 38 20 50 24 58" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
          <path d="M88 30C92 38 92 50 88 58" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
        </>
      )}

      {/* 2. DHAKA METRO RAIL (MRT LINE 6) */}
      {scene === "mrt_train" && (
        <>
          <rect width="112" height="96" rx="10" fill="#0F172A" />
          <rect x="0" y="66" width="112" height="30" fill="#1E293B" />
          {/* Elevated Viaduct Pillar */}
          <rect x="48" y="68" width="16" height="28" fill="#334155" stroke="#09090B" strokeWidth="2.5" />
          {/* Sleek MRT Train */}
          <path d="M8 34H90C100 34 106 42 106 54V64H8V34Z" fill="#E4E4E7" stroke="#09090B" strokeWidth="3" />
          <path d="M8 52H106" stroke="#10B981" strokeWidth="5" />
          <rect x="18" y="40" width="16" height="10" rx="2" fill="#0EA5E9" stroke="#09090B" strokeWidth="2" />
          <rect x="40" y="40" width="16" height="10" rx="2" fill="#0EA5E9" stroke="#09090B" strokeWidth="2" />
          <rect x="62" y="40" width="16" height="10" rx="2" fill="#0EA5E9" stroke="#09090B" strokeWidth="2" />
          <path d="M84 40H96L101 49H84V40Z" fill="#09090B" />
          {/* Speed lines */}
          <path d="M12 22H44M26 15H54" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </>
      )}

      {/* 3. LOCAL MIRPUR BUS / FARMGATE GRIDLOCK */}
      {scene === "traffic_bus" && (
        <>
          <rect width="112" height="96" rx="10" fill="#18181B" />
          <rect x="0" y="72" width="112" height="24" fill="#27272A" />
          {/* Iconic battered Dhaka Local Bus */}
          <rect x="14" y="24" width="84" height="46" rx="6" fill="#0284C7" stroke="#09090B" strokeWidth="3" />
          <rect x="14" y="48" width="84" height="10" fill="#FACC15" />
          <rect x="22" y="31" width="16" height="13" rx="2" fill="#E0F2FE" stroke="#09090B" strokeWidth="2" />
          <rect x="43" y="31" width="16" height="13" rx="2" fill="#E0F2FE" stroke="#09090B" strokeWidth="2" />
          <rect x="64" y="31" width="16" height="13" rx="2" fill="#E0F2FE" stroke="#09090B" strokeWidth="2" />
          <rect x="85" y="31" width="10" height="26" rx="1.5" fill="#1E293B" stroke="#09090B" strokeWidth="2" />
          <circle cx="32" cy="72" r="9" fill="#09090B" stroke="#A1A1AA" strokeWidth="2.5" />
          <circle cx="80" cy="72" r="9" fill="#09090B" stroke="#A1A1AA" strokeWidth="2.5" />
          {/* Exhaust puff */}
          <circle cx="8" cy="64" r="5" fill="#71717A" opacity="0.7" className="animate-pulse" />
        </>
      )}

      {/* 4. DHAKA RICKSHAW */}
      {scene === "rickshaw_scene" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1C1518" />
          <rect x="0" y="74" width="112" height="22" fill="#27272A" />
          {/* Colorful Rickshaw Hood */}
          <path d="M22 58V28C22 20 34 16 48 16L62 34V58H22Z" fill="#E11D48" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 44H62" stroke="#FACC15" strokeWidth="4" />
          {/* Frame & Handle */}
          <path d="M62 54L88 46L94 68" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 36L92 38" stroke="#FAFAFA" strokeWidth="3" strokeLinecap="round" />
          {/* Spoked Wheels */}
          <circle cx="36" cy="68" r="14" fill="#18181B" stroke="#FACC15" strokeWidth="3" />
          <circle cx="36" cy="68" r="3" fill="#FAFAFA" />
          <circle cx="92" cy="68" r="12" fill="#18181B" stroke="#FACC15" strokeWidth="3" />
          <circle cx="92" cy="68" r="3" fill="#FAFAFA" />
        </>
      )}

      {/* 5. FLOODED RAMPURA / GREEN CNG IN MONSOON */}
      {scene === "flood_cng" && (
        <>
          <rect width="112" height="96" rx="10" fill="#0C1929" />
          {/* Rain streaks */}
          <path d="M18 10L12 24M44 8L38 22M74 12L68 26M98 10L92 24" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          {/* Green Dhaka CNG */}
          <path d="M24 66V40C24 30 34 26 52 26H74L88 44V66H24Z" fill="#10B981" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="34" y="34" width="22" height="14" rx="2" fill="#09090B" />
          <path d="M62 34H74L82 46H62V34Z" fill="#38BDF8" stroke="#09090B" strokeWidth="2" />
          <circle cx="36" cy="66" r="7" fill="#09090B" />
          <circle cx="76" cy="66" r="7" fill="#09090B" />
          {/* Knee-deep Monsoon Water Waves */}
          <path d="M0 70Q14 64 28 70T56 70T84 70T112 70V96H0V70Z" fill="#0284C7" fillOpacity="0.85" />
          <path d="M8 80Q22 76 36 80T64 80T96 80" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {/* 6. 2 AM DESCO PREPAID METER */}
      {scene === "desco_meter" && (
        <>
          <rect width="112" height="96" rx="10" fill="#141418" />
          <rect x="26" y="14" width="60" height="68" rx="6" fill="#27272A" stroke="#E4E4E7" strokeWidth="3" />
          {/* Glowing LCD */}
          <rect x="34" y="22" width="44" height="20" rx="3" fill="#09090B" stroke="#52525B" strokeWidth="2" />
          <text x="56" y="36" textAnchor="middle" fill="#F43F5E" fontSize="12" fontWeight="900" className="animate-pulse">
            ৳12!
          </text>
          {/* Blinking Red Alarm LED */}
          <circle cx="74" cy="50" r="4" fill="#F43F5E" className="animate-pulse" />
          {/* Keypad dots */}
          <rect x="36" y="48" width="8" height="6" rx="1" fill="#52525B" />
          <rect x="48" y="48" width="8" height="6" rx="1" fill="#52525B" />
          <rect x="60" y="48" width="8" height="6" rx="1" fill="#52525B" />
          <rect x="36" y="58" width="8" height="6" rx="1" fill="#52525B" />
          <rect x="48" y="58" width="8" height="6" rx="1" fill="#52525B" />
          <rect x="60" y="58" width="8" height="6" rx="1" fill="#F59E0B" />
          {/* Beep Waves */}
          <path d="M16 24C12 30 12 38 16 44M96 24C100 30 100 38 96 44" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
        </>
      )}

      {/* 7. SINGARA & MALAI CHA */}
      {scene === "singara_cha" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1C1712" />
          {/* Steaming Cha Glass */}
          <path d="M22 44H54L50 78H26L22 44Z" fill="#FAFAFA" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M25 54H51L48 75H28L25 54Z" fill="#D97706" />
          {/* Crispy Singara Triangles */}
          <path d="M60 76L76 48L94 76H60Z" fill="#F59E0B" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M72 76L86 56L100 76H72Z" fill="#D97706" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          {/* Rising Steam */}
          <path d="M32 36C30 28 36 24 34 16M44 36C42 28 48 24 46 16" stroke="#FAFAFA" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
        </>
      )}

      {/* 8. KACCHI / TEHARI / BIRYANI FEAST */}
      {scene === "kacchi_feast" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1C1410" />
          {/* Plate */}
          <ellipse cx="56" cy="64" rx="44" ry="18" fill="#E4E4E7" stroke="#09090B" strokeWidth="3" />
          {/* Saffron Rice Mound */}
          <path d="M20 62C24 38 88 38 92 62C76 70 36 70 20 62Z" fill="#FACC15" stroke="#09090B" strokeWidth="3" />
          {/* Mutton piece & Boiled Egg */}
          <ellipse cx="46" cy="54" rx="10" ry="6" fill="#92400E" stroke="#09090B" strokeWidth="2.5" />
          <ellipse cx="70" cy="54" rx="9" ry="6" fill="#FAFAFA" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="70" cy="54" r="3" fill="#F59E0B" />
          {/* Steam */}
          <path d="M40 32C38 24 44 20 42 12M56 28C54 20 60 16 58 8M72 32C70 24 76 20 74 12" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
        </>
      )}

      {/* 9. LANDLORD / RENT DUE NOTICE */}
      {scene === "landlord_rent" && (
        <>
          <rect width="112" height="96" rx="10" fill="#18181B" />
          {/* Official Notice Paper */}
          <rect x="24" y="12" width="64" height="72" rx="4" fill="#FAFAFA" stroke="#09090B" strokeWidth="3" />
          <rect x="32" y="22" width="48" height="14" rx="2" fill="#F43F5E" />
          <text x="56" y="32" textAnchor="middle" fill="#FAFAFA" fontSize="9" fontWeight="900">
            BILL DUE
          </text>
          <path d="M34 46H78M34 54H70M34 62H76" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
          <text x="56" y="76" textAnchor="middle" fill="#09090B" fontSize="11" fontWeight="900">
            ৳৳৳
          </text>
        </>
      )}

      {/* 10. HOSPITAL WARD / MEDICAL */}
      {scene === "hospital_ward" && (
        <>
          <rect width="112" height="96" rx="10" fill="#101B24" />
          {/* Red Cross Med Badge */}
          <rect x="30" y="18" width="52" height="52" rx="10" fill="#FAFAFA" stroke="#09090B" strokeWidth="3" />
          <rect x="50" y="28" width="12" height="32" rx="2" fill="#E11D48" />
          <rect x="40" y="38" width="32" height="12" rx="2" fill="#E11D48" />
          {/* ECG Pulse Line */}
          <path d="M8 82H34L42 70L50 88L58 76L66 82H104" stroke="#34D399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
        </>
      )}

      {/* 11. NIGHT-OWL LAPTOP / FREELANCE / STARTUP */}
      {scene === "laptop_hustle" && (
        <>
          <rect width="112" height="96" rx="10" fill="#0F172A" />
          {/* Screen */}
          <rect x="20" y="18" width="72" height="48" rx="5" fill="#1E293B" stroke="#E4E4E7" strokeWidth="3" />
          <rect x="26" y="24" width="60" height="36" rx="2" fill="#09090B" />
          <path d="M32 34H54M32 42H72M32 50H60" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="76" cy="34" r="4" fill="#10B981" className="animate-pulse" />
          {/* Keyboard Base */}
          <path d="M10 66H102L96 78H16L10 66Z" fill="#94A3B8" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
        </>
      )}

      {/* 12. CORPORATE OFFICE / 5:55 PM CLOCK */}
      {scene === "office_desk" && (
        <>
          <rect width="112" height="96" rx="10" fill="#131924" />
          {/* Glass Tower */}
          <rect x="14" y="22" width="44" height="66" rx="3" fill="#1E293B" stroke="#09090B" strokeWidth="3" />
          <rect x="22" y="30" width="10" height="10" fill="#38BDF8" />
          <rect x="38" y="30" width="10" height="10" fill="#38BDF8" />
          <rect x="22" y="46" width="10" height="10" fill="#FACC15" />
          <rect x="38" y="46" width="10" height="10" fill="#38BDF8" />
          <rect x="22" y="62" width="10" height="10" fill="#38BDF8" />
          <rect x="38" y="62" width="10" height="10" fill="#38BDF8" />
          {/* Urgent 5:55 PM Clock */}
          <circle cx="80" cy="48" r="22" fill="#FAFAFA" stroke="#09090B" strokeWidth="3.5" />
          <path d="M80 48V34M80 48L90 54" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="80" cy="48" r="3" fill="#09090B" />
        </>
      )}

      {/* 13. NILKHET / BCS BOOKS */}
      {scene === "books_study" && (
        <>
          <rect width="112" height="96" rx="10" fill="#141A16" />
          {/* Stacked Guidebooks */}
          <rect x="18" y="60" width="76" height="16" rx="3" fill="#10B981" stroke="#09090B" strokeWidth="3" />
          <rect x="24" y="44" width="66" height="16" rx="3" fill="#F59E0B" stroke="#09090B" strokeWidth="3" />
          <rect x="20" y="28" width="70" height="16" rx="3" fill="#38BDF8" stroke="#09090B" strokeWidth="3" />
          <path d="M30 36H72M34 52H68M28 68H78" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
          <text x="56" y="21" textAnchor="middle" fill="#FACC15" fontSize="11" fontWeight="900">
            BCS / EXAM
          </text>
        </>
      )}

      {/* 14. BIKE RIDER / FLYOVER */}
      {scene === "bike_rider" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1C1510" />
          <rect x="0" y="72" width="112" height="24" fill="#27272A" />
          {/* Motorcycle Silhouette */}
          <circle cx="30" cy="68" r="13" fill="#09090B" stroke="#FB923C" strokeWidth="3" />
          <circle cx="82" cy="68" r="13" fill="#09090B" stroke="#FB923C" strokeWidth="3" />
          <path d="M30 68L48 44H70L82 68M58 44L72 30H82" stroke="#FAFAFA" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="40" width="22" height="10" rx="4" fill="#FB923C" stroke="#09090B" strokeWidth="2.5" />
          {/* Speed lines */}
          <path d="M10 34H34M6 46H26" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {/* 15. CONTENT CREATOR RING LIGHT / REEL */}
      {scene === "creator_studio" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1C1220" />
          {/* Ring Light */}
          <circle cx="56" cy="40" r="26" stroke="#E879F9" strokeWidth="5" className="animate-pulse" />
          <rect x="46" y="24" width="20" height="32" rx="4" fill="#09090B" stroke="#FAFAFA" strokeWidth="2.5" />
          <path d="M56 66V88M42 88L56 76L70 88" stroke="#A1A1AA" strokeWidth="3" strokeLinecap="round" />
          {/* Floating Likes */}
          <circle cx="92" cy="24" r="6" fill="#F43F5E" />
          <circle cx="20" cy="28" r="5" fill="#FACC15" />
        </>
      )}

      {/* 16. SHAKRAIN KITES / PURAN DHAKA */}
      {scene === "shakrain_kites" && (
        <>
          <rect width="112" height="96" rx="10" fill="#18122B" />
          {/* Colorful Diamond Kites */}
          <path d="M36 16L54 34L36 52L18 34L36 16Z" fill="#FACC15" stroke="#09090B" strokeWidth="3" />
          <path d="M36 16V52M18 34H54" stroke="#09090B" strokeWidth="2" />
          <path d="M78 24L96 42L78 60L60 42L78 24Z" fill="#F43F5E" stroke="#09090B" strokeWidth="3" />
          <path d="M78 24V60M60 42H96" stroke="#09090B" strokeWidth="2" />
          {/* Kite strings */}
          <path d="M36 52C30 68 44 78 38 92M78 60C84 74 70 82 76 92" stroke="#FAFAFA" strokeWidth="2" strokeDasharray="3 3" />
        </>
      )}

      {/* 17. AUNTY / RELATIVES / BIO-DATA */}
      {scene === "aunty_relatives" && (
        <>
          <rect width="112" height="96" rx="10" fill="#1E161A" />
          {/* Speech Bubble */}
          <rect x="14" y="14" width="84" height="44" rx="10" fill="#FAFAFA" stroke="#09090B" strokeWidth="3" />
          <path d="M40 58L32 72L54 58" fill="#FAFAFA" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          <text x="56" y="34" textAnchor="middle" fill="#09090B" fontSize="11" fontWeight="900">
            BIYE KOBE?!
          </text>
          <text x="56" y="48" textAnchor="middle" fill="#E11D48" fontSize="10" fontWeight="800">
            SALARY KOTO?
          </text>
        </>
      )}

      {/* 18. MIDNIGHT STREET DOGS / CAT */}
      {scene === "street_animals" && (
        <>
          <rect width="112" height="96" rx="10" fill="#0B0C14" />
          {/* Moon */}
          <circle cx="88" cy="22" r="10" fill="#FDE68A" />
          {/* Glowing eyes in dark lane */}
          <circle cx="28" cy="54" r="3.5" fill="#FACC15" className="animate-pulse" />
          <circle cx="40" cy="54" r="3.5" fill="#FACC15" className="animate-pulse" />
          <circle cx="66" cy="60" r="3.5" fill="#FACC15" className="animate-pulse" />
          <circle cx="78" cy="60" r="3.5" fill="#FACC15" className="animate-pulse" />
          <path d="M22 44L28 36L34 44M60 50L66 42L72 50" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* 19. MIDNIGHT MOSQUITO */}
      {scene === "mosquito_night" && (
        <>
          <rect width="112" height="96" rx="10" fill="#120E14" />
          <ellipse cx="56" cy="52" rx="8" ry="16" fill="#FAFAFA" stroke="#09090B" strokeWidth="2.5" />
          <path d="M48 44L20 26M64 44L92 26" stroke="#F43F5E" strokeWidth="3.5" strokeLinecap="round" className="animate-pulse" />
          <path d="M56 36V20" stroke="#FAFAFA" strokeWidth="2.5" strokeLinecap="round" />
          <text x="56" y="84" textAnchor="middle" fill="#F43F5E" fontSize="11" fontWeight="900">
            BZZZZZ!
          </text>
        </>
      )}

      {/* 20. ATM / CASH / PAYDAY */}
      {scene === "atm_cash" && (
        <>
          <rect width="112" height="96" rx="10" fill="#0F1B16" />
          {/* Crisp Taka Banknote */}
          <rect x="14" y="24" width="84" height="48" rx="6" fill="#10B981" stroke="#09090B" strokeWidth="3" />
          <rect x="22" y="32" width="68" height="32" rx="3" fill="#059669" stroke="#34D399" strokeWidth="1.5" />
          <text x="56" y="55" textAnchor="middle" fill="#FAFAFA" fontSize="22" fontWeight="900">
            ৳
          </text>
        </>
      )}

      {/* 21. POLICE / IMEI TRACE */}
      {scene === "police_imei" && (
        <>
          <rect width="112" height="96" rx="10" fill="#12121A" />
          {/* Flashing Red & Blue Siren */}
          <rect x="20" y="34" width="36" height="28" rx="6" fill="#EF4444" stroke="#09090B" strokeWidth="3" className="animate-pulse" />
          <rect x="56" y="34" width="36" height="28" rx="6" fill="#3B82F6" stroke="#09090B" strokeWidth="3" className="animate-pulse" />
          <rect x="14" y="62" width="84" height="10" rx="3" fill="#27272A" stroke="#09090B" strokeWidth="2.5" />
          <text x="56" y="24" textAnchor="middle" fill="#FACC15" fontSize="11" fontWeight="900">
            IMEI ALERT!
          </text>
        </>
      )}

      {/* 22. WARDROBE / SHOES / JEANS / BARBER */}
      {scene === "wardrobe_fix" && (
        <>
          <rect width="112" height="96" rx="10" fill="#18181B" />
          <path d="M12 22H100" stroke="#A1A1AA" strokeWidth="3" strokeLinecap="round" />
          {/* Hanging Jeans */}
          <path d="M36 22H76L72 80H58L56 50L54 80H40L36 22Z" fill="#2563EB" stroke="#09090B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M20 44L14 58M92 44L86 58" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
