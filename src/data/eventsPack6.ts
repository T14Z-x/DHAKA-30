import { GameEvent } from "@/types/game";

export const NPC_ENCOUNTER_BY_DAY: Record<number, string> = {
  6: "night_sergeant_papers",
  14: "night_1am_checkpost",
  23: "pack6_atm_cash_stuck",
};

/**
 * Expansion Pack 6 (55 New Cards):
 * - 10 Weather, Load-Shedding & Monsoon Chaos
 * - 10 Dhaka Food, Tea Stalls & Midnight Cravings
 * - 10 Modern Dhaka Tech, Subscriptions & Everyday Traps
 * - 6 Exclusive Secret Hero Cards (Zayan + Sadia) + 4 Story Chains
 * - 15 Late-Night Dhaka, Police Checkpost & Habit Cards (+2 Story Chains)
 */
export const EVENTS_PACK_6: GameEvent[] = [
  // ============================================================================
  // CATEGORY 1: WEATHER, LOAD-SHEDDING & MONSOON CHAOS (10 Cards)
  // ============================================================================
  {
    id: "pack6_kalboishakhi_laundry",
    title: "Kalboishakhi Storm vs. Rooftop Laundry",
    location: "Rooftop · 5 PM",
    phase: "early",
    category: "weather",
    description:
      "Pitch-black clouds and fierce Kalboishakhi winds strike while your entire week's clean shirts are hanging on the 6th-floor rooftop!",
    choices: [
      {
        id: "sprint_rooftop",
        label: "Sprint up 6 floors in slippers to rescue them",
        delta: { energy: -10, peace: 10, streetSmarts: 4 },
        outcome: "Caught your favorite shirt mid-flight like a Dhaka superhero!",
      },
      {
        id: "buy_new_shirt",
        label: "Let nature win & buy a replacement shirt (৳900)",
        delta: { wallet: -900, peace: -4, streetSmarts: 6 },
        outcome: "Your shirt is now flying somewhere over Hatirjheel.",
      },
    ],
  },
  {
    id: "pack6_rickshaw_polythene",
    title: "Rickshaw Plastic Rain-Cover Sauna",
    location: "Dhanmondi 27",
    phase: "mid",
    category: "weather",
    description:
      "Heavy downpour! Mama pulls down the leaky blue plastic hood—zero oxygen, 100% humidity, and rain dripping right onto your knee.",
    choices: [
      {
        id: "endure_sauna",
        label: "Endure the plastic sauna for ৳80",
        delta: { wallet: -80, energy: -8, peace: -8 },
        outcome: "Arrived half-steamed, half-soaked, 100% authentic Dhaka.",
      },
      {
        id: "bail_cafe_coffee",
        label: "Bail into a café for hot coffee till rain stops (৳380)",
        delta: { wallet: -380, energy: 6, peace: 12 },
        outcome: "Warm cappuccino watching the rain beat the window. Worth it.",
      },
    ],
  },
  {
    id: "pack6_cricket_loadshedding",
    title: "Power Cut on Bangladesh's Last Over!",
    location: "Living Room · 9 PM",
    phase: "mid",
    category: "weather",
    description:
      "Bangladesh needs 6 runs off 2 balls—and DESCO cuts the power! Your mobile data freezes on the buffering wheel.",
    choices: [
      {
        id: "sprint_tong_tv",
        label: "Sprint to the street tea stall's generator TV",
        delta: { energy: -6, peace: 14, streetSmarts: 4 },
        outcome: "50 strangers hugged when the winning six sailed over the ropes!",
      },
      {
        id: "buy_4g_booster",
        label: "Buy an emergency ৳99 4G data pack",
        delta: { wallet: -99, peace: 10 },
        outcome: "Stream loaded just in time for the winning roar!",
      },
    ],
  },
  {
    id: "pack6_dengue_fogger",
    title: "City Corp Dengue Fogging Cloud",
    location: "Neighborhood Lane",
    phase: "early",
    category: "weather",
    description:
      "A roaring mosquito-fogging machine blankets your lane in thick white diesel smoke right as you step out in fresh clothes.",
    choices: [
      {
        id: "sprint_smoke",
        label: "Hold your breath & sprint through the cloud",
        delta: { energy: -8, peace: -8 },
        outcome: "Zero mosquitoes near you—because you smell like kerosene now.",
      },
      {
        id: "wait_odomos",
        label: "Wait 15 mins at pharmacy & grab Odomos (৳250)",
        delta: { wallet: -250, peace: 8, streetSmarts: 6 },
        outcome: "Clean clothes preserved and dengue protection upgraded!",
      },
    ],
  },
  {
    id: "pack6_ac_compressor_42c",
    title: "42°C Heatwave AC Breakdown",
    location: "Bedroom · 2 PM",
    phase: "late",
    category: "weather",
    description:
      "It's 42°C outside and your AC just groaned and blew hot air. The official technician quotes ৳3,500 for gas + capacitor!",
    choices: [
      {
        id: "pay_official_ac",
        label: "Pay ৳3,500 for instant official repair",
        delta: { wallet: -3500, energy: 14, peace: 14 },
        outcome: "Arctic breeze restored within the hour. Wallet wept softly.",
      },
      {
        id: "local_mechanic_gamble",
        label: "Call local mechanic for ৳1,800 (65% Gamble)",
        delta: { wallet: -1800, peace: 8 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: -1800, energy: 12, peace: 10, streetSmarts: 6 },
          successOutcome: "Local ustaad fixed it in 20 minutes for half price!",
          failDelta: { wallet: -2400, energy: -8, peace: -10 },
          failOutcome: "Leaked gas again by midnight—had to pay extra to redo it!",
        },
        outcome: "AC mechanic gamble!",
      },
      {
        id: "fan_and_shower",
        label: "Survive on ceiling fan + cold showers (৳0)",
        delta: { energy: -10, peace: -8, streetSmarts: 4 },
        outcome: "Saved ৳3,500 on pure Bangladeshi heat-tolerance.",
      },
    ],
  },
  {
    id: "pack6_mirpur_drain_wave",
    title: "Knee-Deep Drain Water + Bus Splash",
    location: "Mirpur 11 Road",
    phase: "mid",
    category: "weather",
    description:
      "You're carefully wading through knee-deep rainwater—and a speeding local bus sends a brown tidal wave straight at you!",
    choices: [
      {
        id: "leap_shop_step",
        label: "Leap onto a shop's concrete step (60% Gamble)",
        delta: { peace: 10, streetSmarts: 8 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { energy: -4, peace: 12, streetSmarts: 8 },
          successOutcome: "Parkour jump! Not a single drop touched your jeans!",
          failDelta: { wallet: -450, energy: -8, peace: -10 },
          failOutcome: "Slipped—full muddy splash! Had to buy new sandals & rickshaw.",
        },
        outcome: "Monsoon parkour!",
      },
      {
        id: "take_splash_rickshaw",
        label: "Take the hit & grab dry sandals + rickshaw (৳450)",
        delta: { wallet: -450, peace: -6 },
        outcome: "Wet ankles, intact dignity.",
      },
    ],
  },
  {
    id: "pack6_umbrella_inverted",
    title: "৳250 Footpath Umbrella Flips Inside-Out",
    location: "Farmgate Footpath",
    phase: "early",
    category: "weather",
    description:
      "One gust of monsoon wind bends your ৳250 footpath umbrella backwards into a modern art sculpture.",
    choices: [
      {
        id: "buy_windproof",
        label: "Invest in a sturdy ৳650 windproof umbrella",
        delta: { wallet: -650, peace: 10, streetSmarts: 6 },
        outcome: "Built like a tank—survived the whole walk dry!",
      },
      {
        id: "walk_soaked_hero",
        label: "Toss it & walk soaked like a cinema hero (৳0)",
        delta: { energy: -10, peace: 6 },
        outcome: "Dramatic slow-motion rain walk. Definitely caught a mild sniffle.",
      },
    ],
  },
  {
    id: "pack6_winter_pitha_fog",
    title: "Chilly 12°C Dhaka Morning Pitha Trap",
    location: "Street Corner · 8 AM",
    phase: "late",
    category: "weather",
    description:
      "Rare freezing Dhaka morning! Fragrant steam rises from a roadside bhapa & chitoi pitha stall—and your bus is 3 mins away.",
    choices: [
      {
        id: "grab_pitha_sprint",
        label: "Grab 3 hot pithas & sprint for the bus (৳120)",
        delta: { wallet: -120, energy: 12, peace: 12 },
        outcome: "Warm coconut-jaggery pitha in Dhaka winter fog—pure bliss!",
      },
      {
        id: "skip_pitha_bus",
        label: "Skip breakfast & catch a window seat early",
        delta: { energy: -6, streetSmarts: 6 },
        outcome: "Made it on time, though your stomach grumbled till noon.",
      },
    ],
  },
  {
    id: "pack6_lightning_router",
    title: "Lightning Fries Your Wi-Fi Router!",
    location: "Study Desk",
    phase: "late",
    category: "weather",
    description:
      "CRACK! A monsoon thunderbolt shakes the building and your Wi-Fi router emits a tiny puff of burnt-toast smoke.",
    choices: [
      {
        id: "buy_new_router",
        label: "Buy a new dual-band router (৳2,200)",
        delta: { wallet: -2200, peace: 12 },
        outcome: "Blazing Wi-Fi back online before your next deadline!",
      },
      {
        id: "phone_hotspot_week",
        label: "Survive on mobile hotspot data packs (৳450)",
        delta: { wallet: -450, peace: -8, streetSmarts: 4 },
        outcome: "Phone ran hot all week, but you saved ৳1,750!",
      },
    ],
  },
  {
    id: "pack6_sunstroke_hatirjheel",
    title: "3 PM Sunstroke on Hatirjheel Walk",
    location: "Hatirjheel",
    phase: "mid",
    category: "weather",
    description:
      "Midday Dhaka sun hits like a laser beam while waiting 25 minutes for the circular bus with zero shade.",
    choices: [
      {
        id: "iced_lemon_shorbot",
        label: "Down 2 iced roadside lemon shorbots (৳80)",
        delta: { wallet: -80, energy: 8, peace: 6 },
        isStreetFood: true,
        outcome: "Instant icy brain-freeze relief!",
      },
      {
        id: "ac_rideshare_now",
        label: "Book an AC ride-share immediately (৳320)",
        delta: { wallet: -320, energy: 10, peace: 10 },
        outcome: "AC blast saved you from full heat exhaustion.",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 2: DHAKA FOOD, TEA STALLS & MIDNIGHT CRAVINGS (10 Cards)
  // ============================================================================
  {
    id: "pack6_star_kabab_3am",
    title: "3 AM Star Kabab Leg Roast Mission",
    location: "Dhanmondi 2",
    phase: "late",
    category: "food",
    description:
      "Sleepless friends honk downstairs: 'Bro, leg roast + nan + borhani at Star Kabab right now—no excuses!'",
    choices: [
      {
        id: "full_feast_mode",
        label: "Go full 3 AM leg-roast feast mode (৳750)",
        delta: { wallet: -750, energy: 14, peace: 16 },
        outcome: "Best 3 AM meal of the month. Zero regrets till morning.",
      },
      {
        id: "just_tea_hangout",
        label: "Order plain cha & enjoy the adda (৳60)",
        delta: { wallet: -60, energy: -4, peace: 10, streetSmarts: 4 },
        outcome: "All the laughs, none of the ৳750 damage!",
      },
    ],
  },
  {
    id: "pack6_rainy_khichuri",
    title: "Rainy Day Khichuri & Beef Bhuna",
    location: "Mess / Home Kitchen",
    phase: "early",
    category: "food",
    description:
      "Monsoon rain is drumming on the window! Roommates are pooling cash for hot beef bhuna khichuri, achar, and fried eggs.",
    choices: [
      {
        id: "beef_khichuri_pot",
        label: "Chip in ৳350 for the beef khichuri feast",
        delta: { wallet: -350, energy: 16, peace: 14 },
        outcome: "Rain + beef khichuri + mango achar = peak Dhaka happiness!",
      },
      {
        id: "cook_egg_khichuri",
        label: "Cook simple dim-khichuri yourself (৳120)",
        delta: { wallet: -120, energy: 10, peace: 8, streetSmarts: 4 },
        outcome: "Budget-friendly comfort food that still slapped!",
      },
    ],
  },
  {
    id: "pack6_payday_treat_ambush",
    title: "Office 'Treat De!' Payday Ambush",
    location: "Office Cafeteria",
    phase: "early",
    category: "food",
    description:
      "Colleagues hear your salary SMS chime and instantly surround your desk chanting 'Treat! Treat!' expecting kacchi boxes.",
    choices: [
      {
        id: "kacchi_boxes_boss",
        label: "Order ৳1,600 kacchi boxes like a boss",
        delta: { wallet: -1600, peace: 14 },
        outcome: "Office legend for 24 hours—wallet lost a chunk on Day 2.",
      },
      {
        id: "singara_cha_disarm",
        label: "Disarm them with ৳350 hot singara & cha",
        delta: { wallet: -350, peace: 10, streetSmarts: 8 },
        outcome: "Hot singaras won everyone over for a quarter of the price!",
      },
    ],
  },
  {
    id: "pack6_banani_matcha_regret",
    title: "৳650 Banani Iced Matcha Regret",
    location: "Banani Road 11",
    phase: "mid",
    category: "food",
    description:
      "Trendy café peer pressure! Your aesthetic iced matcha latte is 90% ice, tastes like lawn grass, and costs ৳650 + VAT!",
    choices: [
      {
        id: "pay_post_story",
        label: "Smile, post the Instagram Story & pay ৳750",
        delta: { wallet: -750, peace: 8 },
        outcome: "48 likes on your Story—cost ৳15 per like.",
      },
      {
        id: "normal_cold_coffee",
        label: "Skip the hype & grab a ৳180 cold coffee",
        delta: { wallet: -180, energy: 6, streetSmarts: 6 },
        outcome: "Tasted 10x better and saved ৳570!",
      },
    ],
  },
  {
    id: "pack6_foodpanda_rain_delay",
    title: "Foodpanda Order Stuck 90 Mins in Rain",
    location: "App Tracking Screen",
    phase: "mid",
    category: "food",
    description:
      "You're starving, it's pouring outside, and your poor rider is trapped in waterlogged traffic for 90 minutes.",
    choices: [
      {
        id: "wait_tip_rider",
        label: "Wait patiently & tip the soaked rider ৳100",
        delta: { wallet: -100, energy: 10, peace: 14 },
        outcome: "Warm food and genuine gratitude from a hardworking rider.",
      },
      {
        id: "boil_instant_noodles",
        label: "Cancel & boil instant noodles at home (৳0)",
        delta: { energy: 6, peace: -6 },
        outcome: "Hot noodles in 3 minutes—not glamorous, but gets the job done.",
      },
    ],
  },
  {
    id: "pack6_tsc_cha_adda",
    title: "Legendary TSC ৳15 Cha & Guitar Adda",
    location: "TSC, Dhaka University",
    phase: "early",
    category: "food",
    description:
      "Golden evening breeze, acoustic guitar circle, and endless ৳15 lebu cha with old friends on the TSC steps.",
    choices: [
      {
        id: "treat_circle_stay",
        label: "Stay 3 hours & treat the whole circle (৳250)",
        delta: { wallet: -250, peace: 20 },
        outcome: "Core Dhaka memory unlocked—stress evaporated completely!",
      },
      {
        id: "one_cup_early_home",
        label: "Sip one cup & beat rush hour home (৳30)",
        delta: { wallet: -30, peace: 10, streetSmarts: 6 },
        outcome: "Sweet reset without getting trapped in 8 PM traffic.",
      },
    ],
  },
  {
    id: "pack6_chotpoti_vs_fuchka",
    title: "The Great Fuchka vs. Chotpoti Debate",
    location: "Bailey Road",
    phase: "mid",
    category: "food",
    description:
      "Friends argue fiercely over which Dhaka street snack is king—and dare you to eat a full plate of both!",
    choices: [
      {
        id: "eat_both_extra_tok",
        label: "Devour both plates with extra tok! (৳160)",
        delta: { wallet: -160, energy: -6, peace: 16 },
        isStreetFood: true,
        outcome: "Glorious tamarind overload! Officially crowned snack royalty.",
      },
      {
        id: "split_one_chotpoti",
        label: "Split one warm chotpoti & play it safe (৳80)",
        delta: { wallet: -80, energy: 8, peace: 10 },
        outcome: "Balanced flavor, happy stomach, cheap bill.",
      },
    ],
  },
  {
    id: "pack6_mess_hilsa_feast",
    title: "Surprise Mess 'Ilish Polao' Day",
    location: "Bachelor Mess",
    phase: "late",
    category: "food",
    description:
      "The mess manager scored fresh Padma Hilsa at Karwan Bazar—special Ilish Polao dinner is ৳420 extra per seat!",
    choices: [
      {
        id: "opt_in_ilish",
        label: "Opt in immediately—Padma Ilish is sacred! (৳420)",
        delta: { wallet: -420, energy: 18, peace: 16 },
        outcome: "One bite of mustard-glazed Ilish healed 20 days of Dhaka trauma!",
      },
      {
        id: "stick_dal_dim",
        label: "Stick to regular dal-dim to guard cash",
        delta: { peace: -6, streetSmarts: 6 },
        outcome: "Tough discipline while the whole flat smelled like heaven.",
      },
    ],
  },
  {
    id: "pack6_midnight_biryani_trap",
    title: "'50% Off' Midnight Cloud-Kitchen Biryani",
    location: "Delivery App · 12 AM",
    phase: "mid",
    category: "food",
    description:
      "A sketchy 3.1-star cloud kitchen offers 'Royal Mutton Kacchi' for ৳180 at midnight. Tempting or toxic?",
    choices: [
      {
        id: "risk_midnight_kacchi",
        label: "Order it! (55% Gamble for cheap feast)",
        delta: { wallet: -180, energy: 10 },
        gamble: {
          chance: 0.55,
          smartsBonus: true,
          successDelta: { wallet: -180, energy: 14, peace: 12 },
          successOutcome: "Surprisingly legit! Best ৳180 midnight deal ever!",
          failDelta: { wallet: -180, energy: -10, peace: -8 },
          failOutcome: "Tasted suspiciously tangy... your stomach looks nervous.",
          failTriggersChain: { eventId: "chain_midnight_food_poison", delayDays: 2 },
        },
        outcome: "Midnight kacchi gamble!",
      },
      {
        id: "skip_leftover_rice",
        label: "Skip the red flag & eat leftover rice (৳0)",
        delta: { energy: 4, streetSmarts: 8 },
        outcome: "3.1 stars at midnight is never a blessing. Smart pass!",
      },
    ],
  },
  {
    id: "pack6_cha_mama_credit",
    title: "Tong Mama's Monthly 'Baki' Notebook",
    location: "Corner Tea Stall",
    phase: "late",
    category: "food",
    description:
      "Month-end shock! Tea-stall Mama pulls out his worn red notebook—your daily 'just ৳15 cha & bun' totals ৳1,150!",
    choices: [
      {
        id: "clear_full_baki",
        label: "Clear the full ৳1,150 like an honest regular",
        delta: { wallet: -1150, peace: 10, streetSmarts: 6 },
        outcome: "Mama beams and pours you a free extra-malai cup!",
      },
      {
        id: "pay_half_baki",
        label: "Pay ৳600 now & clear the rest after payday",
        delta: { wallet: -600, peace: -6 },
        outcome: "Mama nods politely, keeping your page bookmarked.",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 3: MODERN DHAKA TECH, SUBSCRIPTIONS & EVERYDAY TRAPS (10 Cards)
  // ============================================================================
  {
    id: "pack6_netflix_password_kick",
    title: "Kicked Out of Shared Netflix Account!",
    location: "Bedroom TV",
    phase: "early",
    category: "social",
    description:
      "Your cousin's friend changed the Netflix password right on the finale! A sketchy FB page offers a '৳199 lifetime screen.'",
    choices: [
      {
        id: "buy_fb_screen",
        label: "Risk the ৳199 FB screen (50% Gamble)",
        delta: { wallet: -199, peace: 6 },
        gamble: {
          chance: 0.5,
          smartsBonus: true,
          successDelta: { wallet: -199, peace: 12 },
          successOutcome: "Somehow worked all month without getting kicked!",
          failDelta: { wallet: -199, peace: -8, streetSmarts: 6 },
          failOutcome: "Password changed in 18 hours and the page blocked you!",
        },
        outcome: "FB subscription gamble!",
      },
      {
        id: "split_legit_plan",
        label: "Split a legit family plan cleanly (৳450)",
        delta: { wallet: -450, peace: 12 },
        outcome: "Zero interruptions, crisp 4K binge night.",
      },
      {
        id: "free_youtube_natok",
        label: "Switch to free Bangla YouTube natoks (৳0)",
        delta: { peace: 8, streetSmarts: 6 },
        outcome: "Saved money and laughed harder anyway!",
      },
    ],
  },
  {
    id: "pack6_isp_fiber_cut_zoom",
    title: "ISP 'Fiber Cut' 5 Mins Before Interview!",
    location: "Home Desk",
    phase: "mid",
    category: "work",
    description:
      "Your big remote interview starts in 5 minutes—and your local ISP texts: 'Main fiber cut at Moghbazar, back in 4 hours!'",
    choices: [
      {
        id: "instant_4g_pack",
        label: "Buy an instant ৳299 mobile hotspot pack",
        delta: { wallet: -299, peace: 10, streetSmarts: 8 },
        outcome: "Joined on time with crystal-clear video and crushed the interview!",
      },
      {
        id: "sprint_cowork_cafe",
        label: "Sprint to the nearest Wi-Fi café (৳450)",
        delta: { wallet: -450, energy: -8, peace: 6 },
        outcome: "Sweaty entrance, solid Wi-Fi, saved the call!",
      },
    ],
  },
  {
    id: "pack6_master_copy_airpods",
    title: "Bashundhara 'Master Copy' AirPods Deal",
    location: "Bashundhara City",
    phase: "early",
    category: "social",
    description:
      "Shopkeeper whispers: 'Bhai, 100% Dubai Master Copy ANC AirPods—exact pop-up animation, only ৳1,600!'",
    choices: [
      {
        id: "buy_master_copy",
        label: "Buy the ৳1,600 Master Copy earbuds",
        delta: { wallet: -1600, peace: 8 },
        triggersChain: { eventId: "chain_airpods_one_side_dead", delayDays: 3 },
        outcome: "Pop-up worked in the shop! Let's see how long they last...",
      },
      {
        id: "buy_wired_legit",
        label: "Skip fakes—buy legit wired earphones (৳550)",
        delta: { wallet: -550, peace: 6, streetSmarts: 10 },
        outcome: "Zero battery anxiety and crisp sound for a third of the price!",
      },
    ],
  },
  {
    id: "pack6_gym_membership_guilt",
    title: "3-Month Gym Promo vs. Couch Gravity",
    location: "Dhanmondi Gym",
    phase: "early",
    category: "social",
    description:
      "A shiny new gym offers a 3-month transformation promo for ৳3,000. 'New Me Starts Monday!'—will you actually go?",
    choices: [
      {
        id: "pay_commit_gym",
        label: "Pay ৳3,000 & lock in your workout streak",
        delta: { wallet: -3000, energy: 10, peace: 10 },
        triggersChain: { eventId: "chain_gym_discipline_payoff", delayDays: 4 },
        outcome: "Day 1 chest workout felt amazing! Keep the streak alive!",
      },
      {
        id: "free_ramna_walk",
        label: "Jog at Ramna Park / Lake for free (৳0)",
        delta: { energy: 10, peace: 8, streetSmarts: 6 },
        outcome: "Fresh morning air and ৳3,000 safely in your pocket!",
      },
    ],
  },
  {
    id: "pack6_phone_screen_crack",
    title: "Phone Drops Face-Down on Concrete!",
    location: "Footpath",
    phase: "mid",
    category: "housing",
    description:
      "Heart stops for 3 seconds—spiderweb crack across your screen! Motaleb Plaza quotes ৳2,800 original vs ৳1,200 copy glass.",
    choices: [
      {
        id: "fit_original_glass",
        label: "Fit original display at Motaleb Plaza (৳2,800)",
        delta: { wallet: -2800, peace: 12 },
        outcome: "Smooth as brand-new. Wallet definitely felt that drop.",
      },
      {
        id: "fit_copy_glass",
        label: "Fit budget copy glass (৳1,200)",
        delta: { wallet: -1200, peace: -4 },
        outcome: "Slightly dimmer colors, but saved ৳1,600!",
      },
      {
        id: "tempered_glass_pray",
        label: "Slap a ৳100 protector over the cracks & pray",
        delta: { wallet: -100, streetSmarts: 8 },
        outcome: "True Dhaka survival aesthetic. Thumb only snags twice a day.",
      },
    ],
  },
  {
    id: "pack6_delivery_wrong_item",
    title: "Online Order Delivered Wrong Size!",
    location: "Apartment Gate",
    phase: "mid",
    category: "social",
    description:
      "Your ৳1,400 online sneaker order arrived two sizes too small and the page replies: 'Sorry bhai, no return after opening!'",
    choices: [
      {
        id: "unboxing_video_fight",
        label: "Send unboxing video & fight for refund (65% Gamble)",
        delta: { peace: 8, streetSmarts: 8 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 1400, peace: 12, streetSmarts: 10 },
          successOutcome: "Unboxing video won! Full ৳1,400 bKash refund landed!",
          failDelta: { wallet: -1400, peace: -10 },
          failOutcome: "Page ghosted your messages. Expensive online shopping lesson.",
        },
        outcome: "Refund dispute!",
      },
      {
        id: "sell_to_cousin",
        label: "Flip them to your younger cousin for ৳900 (-৳500)",
        delta: { wallet: -500, peace: 4, streetSmarts: 8 },
        outcome: "Cut your losses cleanly and made your cousin's day!",
      },
    ],
  },
  {
    id: "pack6_atm_cash_stuck",
    title: "ATM Debited ৳5,000, Zero Cash Dispensed!",
    location: "Gulshan ATM Booth",
    phase: "late",
    category: "scam",
    isDanger: true,
    description:
      "The ATM whirrs, freezes, sends '৳5,000 debited' SMS—and spits out ZERO cash! The guard shrugs.",
    choices: [
      {
        id: "call_hotline_dispute",
        label: "Call bank hotline immediately & save slip",
        delta: { wallet: -5000, peace: -8, streetSmarts: 10 },
        triggersChain: { eventId: "chain_atm_reversal_sms", delayDays: 3 },
        outcome: "Dispute ticket logged! Bank says reversal takes 72 hours...",
      },
      {
        id: "withdraw_elsewhere",
        label: "Panic & withdraw ৳3,000 from another booth",
        delta: { wallet: -3000, peace: -12 },
        outcome: "Got emergency cash, though your heart rate is still at 140 BPM.",
      },
    ],
  },
  {
    id: "pack6_printer_jam_nilkhet",
    title: "Urgent Printout Before 9 AM Deadline",
    location: "Nilkhet Print Shop",
    phase: "early",
    category: "work",
    description:
      "You need 40 pages printed and spiral-bound in 15 minutes—the front shop asks ৳400 'urgent rate.'",
    choices: [
      {
        id: "pay_urgent_400",
        label: "Pay ৳400 & make the 9 AM deadline",
        delta: { wallet: -400, peace: 10 },
        outcome: "Clean binding, zero tardiness!",
      },
      {
        id: "walk_inner_alley",
        label: "Walk 2 alleys deeper for ৳120 normal rate",
        delta: { wallet: -120, energy: -6, streetSmarts: 8 },
        outcome: "Exact same print quality for ৳280 less!",
      },
    ],
  },
  {
    id: "pack6_powerbank_swollen",
    title: "Swollen Power Bank About to Pop!",
    location: "Desk Drawer",
    phase: "mid",
    category: "housing",
    description:
      "You open your drawer and your 3-year-old power bank has inflated into a spicy lithium pillow!",
    choices: [
      {
        id: "dispose_buy_legit",
        label: "Dispose safely & buy a legit ৳1,500 one",
        delta: { wallet: -1500, peace: 10, streetSmarts: 8 },
        outcome: "Room stayed fire-free and fast-charging is back!",
      },
      {
        id: "keep_using_risk",
        label: "Use it one more week (50% Gamble)",
        delta: { peace: -6 },
        gamble: {
          chance: 0.5,
          smartsBonus: false,
          successDelta: { peace: 4, streetSmarts: 4 },
          successOutcome: "Miraculously survived the week without sparking!",
          failDelta: { wallet: -1800, energy: -6, peace: -14 },
          failOutcome: "Smoked up your desk mat! Had to replace both!",
        },
        outcome: "Spicy pillow gamble!",
      },
    ],
  },
  {
    id: "pack6_office_secret_santa",
    title: "Mandatory Office 'Secret Santa' (৳1,000)",
    location: "Banani Office",
    phase: "late",
    category: "work",
    description:
      "HR announces a mandatory ৳1,000 minimum gift exchange—last year you spent ৳1,200 and received a free bank mug!",
    choices: [
      {
        id: "buy_classy_plant",
        label: "Buy a classy ৳1,000 desk plant",
        delta: { wallet: -1000, peace: 10 },
        outcome: "Everyone loved your gift—good office karma earned.",
      },
      {
        id: "regift_perfume",
        label: "Re-wrap an unopened gift perfume cleanly (৳0)",
        delta: { peace: 8, streetSmarts: 10 },
        outcome: "Looked like a ৳2,500 gift. Peak corporate efficiency!",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 4: SECRET HERO DEPTH (ZAYAN + SADIA) & 4 NEW CHAINS (10 Cards)
  // ============================================================================
  {
    id: "expat_rickshaw_accent",
    title: "Speaking Bangla with a Foreign Accent",
    location: "Gulshan 1 Lane",
    phase: "early",
    category: "commute",
    exclusiveTo: "expat",
    description:
      "You asked 'Mama, Gulshan jabe?' with a slight Toronto accent—the rickshaw fare instantly jumped from ৳60 to ৳250!",
    choices: [
      {
        id: "switch_mirpur_slang",
        label: "Switch to pure Mirpur slang & pay ৳60!",
        delta: { wallet: -60, peace: 12, streetSmarts: 12 },
        requiresStreetSmarts: 25,
        outcome: "Mama blinked in respect: 'Sorry bhai, local bhara-i den!'",
      },
      {
        id: "laugh_pay_200",
        label: "Laugh it off & pay ৳200",
        delta: { wallet: -200, peace: 6, streetSmarts: 10 },
        outcome: "Accents are expensive in Dhaka—lesson learned!",
      },
    ],
  },
  {
    id: "expat_bkash_pin_confusion",
    title: "First Time Using a bKash Agent Register",
    location: "Banani Corner Shop",
    phase: "mid",
    category: "social",
    exclusiveTo: "expat",
    description:
      "You're used to Apple Pay—now you're staring at a bKash agent's handwritten ledger wondering about the ৳18.50/1k cash-out fee.",
    choices: [
      {
        id: "learn_bkash_app",
        label: "Set up official bKash app & learn local rates",
        delta: { peace: 8, streetSmarts: 14 },
        outcome: "Unlocked instant QR payments like a true Dhaka resident!",
      },
      {
        id: "mall_atm_cash",
        label: "Stick to foreign card ATM withdrawal (-৳500 fee)",
        delta: { wallet: -500, energy: 4, peace: 6 },
        outcome: "Smooth transaction, spicy international bank fee.",
      },
    ],
  },
  {
    id: "expat_dhaka_wedding_protocol",
    title: "Invited to 3 Dhaka Weddings in 1 Week!",
    location: "Convention Center",
    phase: "late",
    category: "social",
    exclusiveTo: "expat",
    description:
      "Every distant uncle insists you attend Holud, Biye, AND Bou-Bhaat—and each expects a crisp gift envelope!",
    choices: [
      {
        id: "attend_all_three",
        label: "Attend all 3 & feast on royal kacchi (৳4,500)",
        delta: { wallet: -4500, energy: 12, peace: 16 },
        outcome: "You're now the favorite cousin in 3 separate families!",
      },
      {
        id: "pick_one_wedding",
        label: "Attend 1 & send polite gifts to the others (৳1,500)",
        delta: { wallet: -1500, peace: 8, streetSmarts: 10 },
        outcome: "Balanced hospitality without blowing your whole budget!",
      },
    ],
  },
  {
    id: "vlogger_secret_spice_mama",
    title: "Old Dhaka Halim Mama's Secret Recipe",
    location: "Chawkbazar",
    phase: "early",
    category: "food",
    exclusiveTo: "vlogger",
    description:
      "Famous Chawkbazar Halim Mama invites you behind the counter for an exclusive reel—if you shoot it during the 6 PM rush!",
    choices: [
      {
        id: "shoot_4k_reel",
        label: "Shoot a cinematic 4K reel & monetize (+৳2,800)",
        delta: { wallet: 2800, energy: -10, peace: 14, streetSmarts: 6 },
        outcome: "300K views in 12 hours! Sponsor DMs flooding in!",
      },
      {
        id: "free_bowl_chat",
        label: "Skip filming—enjoy a free bowl & chat",
        delta: { energy: 14, peace: 16 },
        outcome: "Warmest conversation and best Shahi Halim in Old Dhaka.",
      },
    ],
  },
  {
    id: "vlogger_troll_comment_wave",
    title: "'Overpriced!' Viral Comment Section War",
    location: "Instagram Reels",
    phase: "mid",
    category: "social",
    exclusiveTo: "vlogger",
    description:
      "Your ৳950 gourmet burger review went viral—500 commenters are roasting the price and calling you out-of-touch!",
    choices: [
      {
        id: "street_food_redemption",
        label: "Film a witty ৳50 street-food redemption vlog (+৳2,200)",
        delta: { wallet: 2200, energy: -8, peace: 14, streetSmarts: 10 },
        outcome: "Audience flipped from roasting to cheering—brilliant PR move!",
      },
      {
        id: "mute_touch_grass",
        label: "Mute notifications & enjoy a quiet evening",
        delta: { energy: 8, peace: 12 },
        outcome: "Mental peace protected. Internet forgets in 48 hours anyway.",
      },
    ],
  },
  {
    id: "vlogger_ramadan_iftar_shoot",
    title: "Chawkbazar Iftar Bazaar 5 PM Crowd",
    location: "Chawkbazar Shahi Mosque",
    phase: "late",
    category: "food",
    exclusiveTo: "vlogger",
    description:
      "Shoulder-to-shoulder crowd! One close-up Shahi Jilapi shot will hit 1M views, but your gimbal could get crushed!",
    choices: [
      {
        id: "dive_crowd_shot",
        label: "Dive into the crowd for the viral shot (65% Gamble)",
        delta: { wallet: 3000, peace: 10 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 4200, energy: -10, peace: 16, streetSmarts: 8 },
          successOutcome: "1.2 MILLION views! Highest ad-revenue vlog of the year!",
          failDelta: { wallet: -1200, energy: -12, peace: -8 },
          failOutcome: "Elbowed in the rush—gimbal snapped and cost ৳1,200 to fix!",
        },
        outcome: "Chawkbazar viral shoot!",
      },
      {
        id: "balcony_safe_shot",
        label: "Film safely from a 2nd-floor balcony (+৳1,600)",
        delta: { wallet: 1600, peace: 12 },
        outcome: "Gorgeous aerial view and zero broken gear!",
      },
    ],
  },
  {
    id: "chain_midnight_food_poison",
    title: "CONSEQUENCE: 4 AM Biryani Regret!",
    location: "Bedroom · 4 AM",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    isDanger: true,
    description:
      "That 3.1-star ৳180 midnight kacchi struck back with full vengeance at 4 AM!",
    choices: [
      {
        id: "grab_orsaline_meds",
        label: "Grab Orsaline & pharmacy meds (৳350)",
        delta: { wallet: -350, energy: -10, streetSmarts: 8 },
        outcome: "Recovered by noon—never trusting a 3.1-star midnight kitchen again.",
      },
      {
        id: "lemon_water_endure",
        label: "Tough it out with warm lemon water (৳0)",
        delta: { energy: -18, peace: -8, streetSmarts: 6 },
        outcome: "Brutal morning, though your wallet survived untouched.",
      },
    ],
  },
  {
    id: "chain_airpods_one_side_dead",
    title: "CONSEQUENCE: Left AirPod Died in 3 Days!",
    location: "Commute Bus",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your '100% Dubai Master Copy' left earbud now only plays static and loud 'Bloo-toos Connected!' voice alerts.",
    choices: [
      {
        id: "buy_real_wired",
        label: "Toss them & buy legit wired earphones (৳600)",
        delta: { wallet: -600, peace: 6, streetSmarts: 10 },
        outcome: "Lesson learned: 'Master Copy' means 72-hour warranty.",
      },
      {
        id: "argue_bashundhara",
        label: "Go argue with the Bashundhara shopkeeper",
        delta: { energy: -10, peace: -6, streetSmarts: 10 },
        outcome: "He swapped them for another pair that works... mostly.",
      },
    ],
  },
  {
    id: "chain_gym_discipline_payoff",
    title: "KARMA: Gym Habit Unlocked Beast Mode!",
    location: "Dhanmondi Gym",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "You actually showed up 4 days straight! Six flights of stairs feel effortless and Dhaka stress melted away!",
    choices: [
      {
        id: "protein_grill_treat",
        label: "Celebrate with a healthy chicken grill (৳350)",
        delta: { wallet: -350, energy: 22, peace: 16 },
        outcome: "Peak stamina & unstoppable confidence!",
      },
      {
        id: "keep_streak_free",
        label: "Keep the discipline rolling for free",
        delta: { energy: 16, peace: 14, streetSmarts: 6 },
        outcome: "Stronger body, sharper mind, zero extra spend!",
      },
    ],
  },
  {
    id: "chain_atm_reversal_sms",
    title: "KARMA: Bank Reversed Your ৳5,000!",
    location: "Bank SMS Alert",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    description:
      "DING! Official Bank SMS: 'Your disputed ATM transaction of ৳5,000 has been credited back to your account!'",
    choices: [
      {
        id: "celebrate_kacchi_reversal",
        label: "Celebrate with hot kacchi (+৳4,500 net)",
        delta: { wallet: 4500, energy: 10, peace: 18 },
        outcome: "Sweetest relief in Dhaka banking history!",
      },
      {
        id: "lock_full_5000",
        label: "Lock all ৳5,000 safely for month-end bills",
        delta: { wallet: 5000, peace: 14, streetSmarts: 6 },
        outcome: "Full ৳5,000 restored! Breathing easy again.",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 5: DHAKA POLICE CHECKPOSTS & LATE-NIGHT HABITS (15 Cards)
  // ============================================================================
  {
    id: "night_sergeant_papers",
    title: "Traffic Sergeant 'Papers & Helmet' Stop",
    location: "Bijoy Sarani Signal",
    phase: "early",
    category: "commute",
    isDanger: true,
    description:
      "A sharp-eyed Traffic Sergeant waves your bike over—your pillion forgot a helmet and the tax token expired yesterday!",
    choices: [
      {
        id: "pay_epos_case",
        label: "Accept the official ৳1,500 e-POS traffic case",
        delta: { wallet: -1500, peace: -8, streetSmarts: 8 },
        outcome: "Printed slip in hand—clean, legal, and painful.",
      },
      {
        id: "polite_apology_gamble",
        label: "Apologize politely & show valid NID/license (60% Gamble)",
        delta: { wallet: -500, peace: 4 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { peace: 8, streetSmarts: 10 },
          successOutcome: "Sergeant let you off with a stern helmet warning! ৳0 paid!",
          failDelta: { wallet: -2000, peace: -12 },
          failOutcome: "Full ৳2,000 double-violation e-POS case issued!",
        },
        outcome: "Traffic stop negotiation!",
      },
    ],
  },
  {
    id: "night_1am_checkpost",
    title: "1:30 AM Police Checkpost Bag & ID Check",
    location: "Dhanmondi 27 Checkpost",
    phase: "mid",
    category: "commute",
    isDanger: true,
    description:
      "Returning late from adda, police stop your rickshaw at a midnight checkpost asking for NID, office ID, and why you're out so late.",
    choices: [
      {
        id: "calm_show_ids",
        label: "Stay calm & show NID + office/student ID cleanly",
        delta: { peace: -4, streetSmarts: 10 },
        outcome: "Verified in 2 minutes and waved politely on your way.",
      },
      {
        id: "argue_checkpost",
        label: "Get defensive & argue loudly at 1:30 AM",
        delta: { energy: -8, peace: -12 },
        triggersChain: { eventId: "chain_thana_delay", delayDays: 2 },
        outcome: "Wrong time to debate—officer asked you to step aside for verification...",
      },
    ],
  },
  {
    id: "night_wrong_way_trap",
    title: "Caught Taking a 'Wrong-Way' Shortcut",
    location: "Panthapath Signal",
    phase: "mid",
    category: "commute",
    description:
      "Your ride-share bike ducked 20 meters down the wrong lane to beat a jam—straight into a traffic police ambush!",
    choices: [
      {
        id: "split_spot_fine",
        label: "Help cover ৳1,000 fine to save time",
        delta: { wallet: -1000, peace: -8 },
        outcome: "Expensive 20-meter shortcut.",
      },
      {
        id: "walk_away_clean",
        label: "Pay your fare & walk—it's the rider's violation",
        delta: { energy: -6, streetSmarts: 8 },
        outcome: "Walked 10 minutes past the jam and saved ৳1,000!",
      },
    ],
  },
  {
    id: "night_rooftop_noise_police",
    title: "2 AM Rooftop Party — Police at the Gate!",
    location: "Banani Rooftop",
    phase: "late",
    category: "social",
    isDanger: true,
    description:
      "An angry neighbor called 999 over your Bluetooth speaker! Two patrol officers are talking to the caretaker downstairs.",
    choices: [
      {
        id: "cut_music_apologize",
        label: "Kill the music immediately, apologize & clear guests",
        delta: { peace: -6, streetSmarts: 10 },
        outcome: "Handled maturely—officers left after a polite noise warning.",
      },
      {
        id: "venue_settlement_split",
        label: "Split a ৳2,500 building fine with friends",
        delta: { wallet: -2500, peace: -8 },
        outcome: "Expensive midnight playlist. Caretaker is glaring.",
      },
    ],
  },
  {
    id: "night_thana_lost_nid",
    title: "Filing a GD at the Local Thana",
    location: "Local Police Station",
    phase: "early",
    category: "housing",
    description:
      "Your NID card slipped out on a crowded bus—you need a General Diary (GD) slip before applying for a replacement.",
    choices: [
      {
        id: "file_online_gd",
        label: "File official Online GD from your phone (৳0)",
        delta: { peace: 10, streetSmarts: 12 },
        requiresStreetSmarts: 55,
        outcome: "Digital Bangladesh win! Verified GD PDF downloaded in 10 mins!",
      },
      {
        id: "wait_thana_desk",
        label: "Wait 3 hours at Thana & pay typing shop (৳300)",
        delta: { wallet: -300, energy: -12, peace: -6 },
        outcome: "Got the stamped GD copy after an exhausting afternoon.",
      },
    ],
  },
  {
    id: "night_tinted_glass_check",
    title: "Late-Night Tinted-Glass Car Checkpost",
    location: "Gulshan 2 Circle",
    phase: "mid",
    category: "commute",
    description:
      "Patrol flags down your friend's tinted-glass car at 2 AM and asks everyone to step out with IDs.",
    choices: [
      {
        id: "cooperate_inspect",
        label: "Cooperate politely & let them check IDs",
        delta: { energy: -6, streetSmarts: 8 },
        outcome: "Routine 4-minute check—zero drama, smooth drive home.",
      },
      {
        id: "namedrop_boro_bhai",
        label: "Try name-dropping a 'Boro Bhai' (50% Gamble)",
        delta: { peace: 6 },
        gamble: {
          chance: 0.5,
          smartsBonus: true,
          successDelta: { peace: 10, streetSmarts: 8 },
          successOutcome: "Officer chuckled and waved you through immediately!",
          failDelta: { energy: -12, peace: -12 },
          failOutcome: "Backfired—earned a 45-minute roadside civic-duty lecture!",
        },
        outcome: "Checkpost name-drop!",
      },
    ],
  },
  {
    id: "night_park_curfew_patrol",
    title: "Hatirjheel Midnight Patrol Whistle",
    location: "Hatirjheel Bridge",
    phase: "early",
    category: "social",
    description:
      "Chilling by the lakeside breeze at 12:30 AM when a patrol van flashes blue lights and whistles everyone off the bridge.",
    choices: [
      {
        id: "pack_leave_politely",
        label: "Pack your tea cups & head home politely",
        delta: { peace: -2, streetSmarts: 8 },
        outcome: "Zero hassle, clean exit before the late-night fare surge.",
      },
      {
        id: "linger_side_bench",
        label: "Duck behind a side bench for 10 mins",
        delta: { energy: -6, peace: -8 },
        outcome: "Flashlight found you anyway—awkward walk of shame home!",
      },
    ],
  },
  {
    id: "chain_thana_delay",
    title: "CONSEQUENCE: 3 Hours Stuck at Checkpost!",
    location: "Checkpost · 4:30 AM",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    isDanger: true,
    description:
      "Arguing at 1:30 AM backfired—they verified your address and called your guardian/office before clearing you at 4:30 AM!",
    choices: [
      {
        id: "collapse_exhausted",
        label: "Collapse into bed completely drained",
        delta: { energy: -18, peace: -12, streetSmarts: 10 },
        outcome: "Note to self: always stay polite and carry NID after midnight.",
      },
      {
        id: "morning_tea_push",
        label: "Grab hot morning cha & push straight to work (৳150)",
        delta: { wallet: -150, energy: -12, peace: -6, streetSmarts: 10 },
        outcome: "Zombie mode at your desk, but you didn't miss attendance.",
      },
    ],
  },
  {
    id: "habit_benson_price_hike",
    title: "Budget Day Cigarette Price Hike!",
    location: "Neighborhood Tong",
    phase: "early",
    category: "social",
    archetypeBias: "rony",
    description:
      "Right after the national budget speech, your usual cigarette pack jumped by ৳40 overnight—and Mama won't budge!",
    choices: [
      {
        id: "pay_hiked_pack",
        label: "Pay the new hiked price (৳450)",
        delta: { wallet: -450, energy: -6, peace: 6 },
        outcome: "Budget speech hit your pocket faster than inflation.",
      },
      {
        id: "cut_half_lebu_cha",
        label: "Cut back & switch to hot lebu cha (৳100)",
        delta: { wallet: -100, energy: 8, peace: 4, streetSmarts: 8 },
        outcome: "Lungs and wallet both gave you a standing ovation!",
      },
    ],
  },
  {
    id: "habit_2am_smoke_run",
    title: "2 AM Rainy Walk Just for One Stick",
    location: "Shut Down Alley · 2 AM",
    phase: "mid",
    category: "weather",
    archetypeBias: "rony",
    description:
      "Every nearby tong is shuttered and it's drizzling outside—your 2 AM craving is louder than the thunder!",
    choices: [
      {
        id: "walk_highway_stand",
        label: "Walk 15 mins in rain to the 24h highway stand (৳120)",
        delta: { wallet: -120, energy: -10, peace: 8 },
        outcome: "Wet slippers, tiny moment of quiet under the tin roof.",
      },
      {
        id: "cold_water_sleep",
        label: "Drink cold water & force yourself to sleep (৳0)",
        delta: { energy: 10, peace: -4, streetSmarts: 8 },
        outcome: "Woke up feeling weirdly proud and well-rested!",
      },
    ],
  },
  {
    id: "habit_banani_lounge_bill",
    title: "Surprise 'VAT + Service Charge' Lounge Bill",
    location: "Banani Rooftop Lounge",
    phase: "mid",
    category: "social",
    archetypeBias: "kabir",
    description:
      "Fun Friday night with music and drinks—until the bill lands with 25% hidden VAT + Service Charge: ৳4,800 per head!",
    choices: [
      {
        id: "split_pay_4800",
        label: "Split evenly & pay ৳4,800 quietly",
        delta: { wallet: -4800, peace: 6 },
        outcome: "Great night, brutal Saturday morning bank SMS.",
      },
      {
        id: "audit_lounge_bill",
        label: "Audit the receipt & catch 2 bogus items (৳2,900)",
        delta: { wallet: -2900, peace: 8, streetSmarts: 10 },
        requiresStreetSmarts: 55,
        outcome: "Caught two phantom items they snuck onto the tab—saved ৳1,900!",
      },
    ],
  },
  {
    id: "habit_saturday_hangover",
    title: "Brutal Hangover + 9 AM Zoom Call!",
    location: "Bedroom · 8:50 AM",
    phase: "late",
    category: "work",
    archetypeBias: "kabir",
    description:
      "Your head is pounding like a Mirpur construction drill and your boss just pinged: 'Join Zoom camera-on in 10 mins!'",
    choices: [
      {
        id: "orsaline_black_coffee",
        label: "Chug Orsaline + black coffee & power through (৳150)",
        delta: { wallet: -150, energy: -14, streetSmarts: 6 },
        outcome: "Survived the meeting on sunglasses-indoors willpower.",
      },
      {
        id: "call_in_sick_cut",
        label: "Take unpaid sick leave & sleep it off (-৳1,500)",
        delta: { wallet: -1500, energy: 14, peace: 8 },
        outcome: "Lost a day's pay, but your brain finally stopped spinning.",
      },
    ],
  },
  {
    id: "habit_sketchy_bottle_scam",
    title: "'Imported Bottle' Telegram Dealer Trap",
    location: "Telegram Chat",
    phase: "mid",
    category: "scam",
    isDanger: true,
    archetypeBias: "kabir",
    description:
      "A friend forwards a '100% legit duty-free' Telegram dealer demanding ৳3,500 bKash advance before sending a rider!",
    choices: [
      {
        id: "send_dealer_bkash",
        label: "Send ৳3,500 bKash advance & wait",
        delta: { wallet: -3500, peace: -16, streetSmarts: 10 },
        isHaggleOrScamLoss: true,
        outcome: "Chat deleted in 4 seconds! Classic Telegram advance-pay scam.",
      },
      {
        id: "spot_block_dealer",
        label: "Spot the advance-pay scam & block immediately",
        delta: { peace: 6, streetSmarts: 10 },
        outcome: "Zero taka lost—warned your whole group chat too!",
      },
    ],
  },
  {
    id: "habit_landlord_smoke_warning",
    title: "Caretaker Catches Smoke Smell on Balcony",
    location: "Apartment Door",
    phase: "late",
    category: "housing",
    archetypeBias: "rony",
    description:
      "The caretaker bangs on your door: 'Family building! Next time I smell smoke on the balcony, landlord keeps your advance!'",
    choices: [
      {
        id: "apologize_zero_smoke",
        label: "Apologize & promise zero smoking in the flat",
        delta: { peace: 4, streetSmarts: 8 },
        outcome: "Kept your advance safe and saved money on cigarettes too.",
      },
      {
        id: "slip_500_tea_money",
        label: "Slip him ৳500 'tea money' to stay quiet",
        delta: { wallet: -500, peace: -6 },
        triggersChain: { eventId: "chain_caretaker_extort", delayDays: 3 },
        outcome: "He pocketed the ৳500 with a very suspicious grin...",
      },
    ],
  },
  {
    id: "chain_caretaker_extort",
    title: "CONSEQUENCE: Caretaker Wants Monthly 'Tea Money'!",
    location: "Apartment Stairwell",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    isDanger: true,
    description:
      "Ever since you slipped him ৳500, the caretaker now knocks every week hinting for 'chai-nasta' money!",
    choices: [
      {
        id: "refuse_firmly_clean",
        label: "Firmly refuse & keep your balcony spotless",
        delta: { peace: -6, streetSmarts: 12 },
        outcome: "Cut the blackmail dead in its tracks!",
      },
      {
        id: "pay_1000_peace",
        label: "Pay ৳1,000 just to keep quiet till month-end",
        delta: { wallet: -1000, peace: -10 },
        outcome: "Expensive mistake—never bribe the building caretaker.",
      },
    ],
  },
];
