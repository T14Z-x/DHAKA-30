import { EVENTS_PACK_2 } from "@/data/eventsPack2";
import { EVENTS_PACK_3 } from "@/data/eventsPack3";
import { EVENTS_PACK_4 } from "@/data/eventsPack4";
import { EVENTS_PACK_5 } from "@/data/eventsPack5";
import { EVENTS_PACK_6 } from "@/data/eventsPack6";
import { GameEvent } from "@/types/game";

const BASE_EVENTS: GameEvent[] = [
  // ============================================================================
  // EARLY PHASE (DAYS 1–10) — 16 Cards
  // ============================================================================
  {
    id: "early_bkash_mistake",
    title: "The 'Mistaken' bKash SMS",
    location: "Mirpur 10",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "A frantic caller claims he accidentally sent ৳4,500 to your bKash. An SMS just arrived from a normal 017 number looking like a Cash-In receipt.",
    choices: [
      {
        id: "refund_fast",
        label: "Send ৳4,500 back to help him",
        delta: { wallet: -4500, peace: -18, streetSmarts: 8 },
        outcome: "Balance never increased. You just funded a scammer's biryani.",
        isHaggleOrScamLoss: true,
      },
      {
        id: "check_app",
        label: "Check official bKash app balance first",
        delta: { peace: -4, streetSmarts: 6 },
        outcome: "Zero balance change. He hangs up the second you ask for the TrxID.",
      },
      {
        id: "bait_scammer",
        label: "Mock his 017 sender ID & report",
        delta: { peace: 8, streetSmarts: 10 },
        requiresStreetSmarts: 60,
        freelancerAutoUnlock: true,
        triggersChain: { eventId: "chain_scammer_revenge", delayDays: 3 },
        outcome: "He curses in panic and disconnects. He won't forget your number.",
      },
    ],
  },
  {
    id: "early_cheap_phone",
    title: "Suspiciously Cheap Flagship",
    location: "Bashundhara City Basement",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "A guy outside the mobile market offers a mint-condition flagship phone for ৳6,500, no box, 'urgent cash needed for mother's clinic.'",
    choices: [
      {
        id: "buy_phone",
        label: "Grab the steal for ৳6,500 cash",
        delta: { wallet: -6500, peace: 10, streetSmarts: -5 },
        outcome: "Feels like a steal today. Hopefully nobody misses this IMEI.",
        triggersChain: { eventId: "chain_imei_trace", delayDays: 3 },
      },
      {
        id: "walk_away",
        label: "Decline and keep walking fast",
        delta: { peace: 2, streetSmarts: 6 },
        outcome: "Too good to be true in Dhaka usually means a police station visit.",
      },
      {
        id: "check_imei",
        label: "Demand NID copy & IMEI check",
        delta: { peace: 5, streetSmarts: 10 },
        requiresStreetSmarts: 60,
        outcome: "He vanishes into the Panthapath crowd before you finish the sentence.",
      },
    ],
  },
  {
    id: "early_farmgate_gridlock",
    title: "Farmgate Rush-Hour Standstill",
    location: "Farmgate Overbridge",
    phase: "early",
    category: "commute",
    description:
      "Your local bus hasn't moved ten feet in forty minutes. Diesel fumes pour through the broken window while your phone hits 11% battery.",
    choices: [
      {
        id: "walk_kawran",
        label: "Jump off and walk to Karwan Bazar",
        delta: { energy: -14, peace: 4, streetSmarts: 4 },
        outcome: "Sweat-drenched shirt, but you beat the bus by thirty minutes.",
      },
      {
        id: "stay_bus",
        label: "Endure the sweat and stay seated",
        delta: { wallet: -30, energy: -8, peace: -12 },
        outcome: "Two hours for three kilometers. Your soul partially leaves your body.",
      },
      {
        id: "bike_share",
        label: "Book a Pathao bike through alleys",
        delta: { wallet: -220, energy: -4, peace: 6 },
        outcome: "Weaving between bumpers at 50 km/h wakes you right up.",
      },
    ],
  },
  {
    id: "early_mrt_vs_bus",
    title: "MRT Line 6 vs. Local Bus",
    location: "Agargaon Station",
    phase: "early",
    category: "commute",
    description:
      "The MRT queue stretches down the stairs, and your Rapid Pass is empty. Meanwhile, a battered Mirpur Super Link bus honks at the curb.",
    choices: [
      {
        id: "take_mrt",
        label: "Wait, top up Rapid Pass, ride AC",
        delta: { wallet: -180, energy: 4, peace: 10 },
        outcome: "Crisp air conditioning and 14 minutes to Motijheel. Pure luxury.",
      },
      {
        id: "take_local_bus",
        label: "Hang on the local bus footboard",
        delta: { wallet: -25, energy: -12, peace: -8, streetSmarts: 4 },
        outcome: "Saved ৳155, traded away your personal space and one shoe scuff.",
      },
    ],
  },
  {
    id: "early_singara_gamble",
    title: "The 5 PM Singara & Cha Gamble",
    location: "Nilkhet Mor",
    phase: "early",
    category: "food",
    description:
      "You haven't eaten since morning. A roadside mama pulls piping hot kolija singara from suspiciously dark oil alongside thick malai cha.",
    choices: [
      {
        id: "eat_street",
        label: "Devour 3 singaras & cha (৳60 Gamble)",
        delta: { wallet: -60, energy: 8, peace: 10 },
        isStreetFood: true,
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: -60, energy: 10, peace: 12 },
          successOutcome: "Fresh batch! Heavenly crunch and zero stomach drama.",
          failDelta: { wallet: -60, energy: -16, peace: -6 },
          failOutcome: "Reheated oil ambush! Midnight gastric negotiations ahead.",
        },
        outcome: "Heavenly crunch now, mild gastric negotiations at midnight.",
      },
      {
        id: "proper_cafe",
        label: "Buy a proper sandwich at a cafe",
        delta: { wallet: -340, energy: 12, peace: 6 },
        outcome: "Clean stomach, lighter wallet. Your gut sends a thank-you note.",
      },
      {
        id: "just_cha",
        label: "Stick to one plain red tea (৳15)",
        delta: { wallet: -15, energy: -4, peace: 2 },
        outcome: "Cheap caffeine buys you two more hours of survival.",
      },
    ],
  },
  {
    id: "early_mess_bazar",
    title: "Mess Bazar Turn Ambush",
    location: "Mohammadpur Tajmahal Rd",
    phase: "early",
    category: "housing",
    archetypeBias: "bachelor",
    description:
      "The mess manager claims the meal rate jumped to ৳85 and hands you the 6 AM raw-market bazar list. Half the roommates haven't paid yet.",
    choices: [
      {
        id: "do_bazar",
        label: "Wake up at 6 AM and haggle hard",
        delta: { wallet: -200, energy: -14, peace: -4, streetSmarts: 8 },
        outcome: "You fought the fish seller over ৳20 and won respect in the mess.",
      },
      {
        id: "pay_extra",
        label: "Pay ৳400 extra to skip bazar duty",
        delta: { wallet: -400, energy: 8, peace: 4 },
        outcome: "Sleep preserved, though the manager smirks at your soft hands.",
      },
      {
        id: "audit_ledger",
        label: "Audit his bazar khata in front of all",
        delta: { peace: -6, streetSmarts: 8 },
        requiresStreetSmarts: 55,
        outcome: "Found ৳1,200 in 'miscellaneous oil'. Tension rises in the flat.",
        triggersChain: { eventId: "chain_mess_revolt", delayDays: 3 },
      },
    ],
  },
  {
    id: "early_ivac_phishing",
    title: "৳10 Courier Micro-Fee Link",
    location: "Dhanmondi 15",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "An SMS claims your parcel is stuck at Dhaka customs and needs a ৳10 redelivery fee via a sketchy 'bdpost-track.xyz' card payment link.",
    choices: [
      {
        id: "pay_10_taka",
        label: "Enter debit card to pay the ৳10",
        delta: { wallet: -5200, peace: -20, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        outcome: "That ৳10 link drained ৳5,200 in international OTP charges.",
      },
      {
        id: "ignore_sms",
        label: "Delete SMS and block the sender",
        delta: { peace: 2, streetSmarts: 6 },
        outcome: "You didn't even order anything from abroad. Crisis effortlessly dodged.",
      },
      {
        id: "warn_group",
        label: "Inspect domain & warn family WhatsApp",
        delta: { peace: 6, streetSmarts: 8 },
        requiresStreetSmarts: 60,
        freelancerAutoUnlock: true,
        outcome: "Saved your uncle from clicking the exact same link ten minutes later.",
      },
    ],
  },
  {
    id: "early_office_sync",
    title: "The 5:55 PM 'Quick Sync'",
    location: "Gulshan 2",
    phase: "early",
    category: "work",
    archetypeBias: "corporate",
    description:
      "Five minutes before logoff, your manager drops a 'quick 15-minute alignment' invite. Everyone knows it will drag past 8 PM.",
    choices: [
      {
        id: "stay_late",
        label: "Stay late and absorb the rework",
        delta: { wallet: 500, energy: -16, peace: -12 },
        triggersChain: { eventId: "chain_boss_appraisal", delayDays: 4 },
        outcome: "Got a ৳500 dinner allowance—and the boss noticed your hustle.",
      },
      {
        id: "push_tomorrow",
        label: "Politely move it to 10 AM tomorrow",
        delta: { energy: 6, peace: 8, streetSmarts: 4 },
        outcome: "He sighed, but you caught the sunset bus home intact.",
      },
    ],
  },
  {
    id: "early_rickshaw_elevation",
    title: "Rickshaw Mama's Monsoon Math",
    location: "Dhanmondi 27",
    phase: "early",
    category: "commute",
    description:
      "After a 10-minute ride on a completely flat road, the rickshaw puller demands ৳100 instead of the agreed ৳50 because 'the road had slight slope.'",
    choices: [
      {
        id: "pay_100",
        label: "Pay ৳100 generously and smile",
        delta: { wallet: -100, peace: 2 },
        isHaggleOrScamLoss: true,
        triggersChain: { eventId: "chain_rickshaw_rescue", delayDays: 5 },
        outcome: "He beams with gratitude and remembers your face.",
      },
      {
        id: "stand_firm",
        label: "Hand over ৳60 firmly and walk off",
        delta: { wallet: -60, peace: -2, streetSmarts: 6 },
        outcome: "He mutters for ten seconds, pockets the note, and pedals away.",
      },
    ],
  },
  {
    id: "early_client_rush",
    title: "Midnight Client Revision",
    location: "Uttara Sector 7",
    phase: "early",
    category: "work",
    archetypeBias: "freelancer",
    description:
      "Your overseas client messages at 1:30 AM demanding a full landing-page redesign by morning. Pay is solid, but your eyes are already burning.",
    choices: [
      {
        id: "pull_allnighter",
        label: "Brew black coffee & pull an all-nighter",
        delta: { wallet: 3500, energy: -22, peace: -8 },
        outcome: "Delivered at 6:40 AM. Your eyelids feel like sandpaper.",
        triggersChain: { eventId: "chain_client_bonus", delayDays: 3 },
      },
      {
        id: "negotiate_deadline",
        label: "Negotiate a 24-hour buffer calmly",
        delta: { wallet: 1800, energy: -6, peace: 6, streetSmarts: 5 },
        outcome: "Client agreed without fuss. Boundaries actually work sometimes.",
      },
    ],
  },
  {
    id: "early_bus_change",
    title: "The ৳500 Note Standoff",
    location: "Shahbagh",
    phase: "early",
    category: "commute",
    description:
      "You hand the bus helper a crisp ৳500 note for a ৳20 fare. He glares like you insulted his ancestors and says he has zero change.",
    choices: [
      {
        id: "let_keep_50",
        label: "Tell him to keep ৳50 just to exit",
        delta: { wallet: -50, peace: -4 },
        outcome: "Expensive exit, but at least you didn't miss your stop.",
      },
      {
        id: "buy_water_change",
        label: "Break the note with a hawker's water",
        delta: { wallet: -40, energy: 4, streetSmarts: 5 },
        outcome: "Cold water, exact fare, and zero shouting matches.",
      },
    ],
  },
  {
    id: "early_found_gold",
    title: "The 'Found Gold' Rickshaw Con",
    location: "Motijheel Shapla Chattar",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "A stranger beside you 'drops' a gleaming gold-wrapped chain, then whispers to split its value with you if you give him ৳2,000 cash now.",
    choices: [
      {
        id: "take_bait",
        label: "Pay ৳2,000 and pocket the 'gold'",
        delta: { wallet: -2000, peace: -16, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "Brass painted yellow. Oldest trick in Dhaka and it still works.",
      },
      {
        id: "ignore_walk",
        label: "Keep walking without breaking stride",
        delta: { peace: 4, streetSmarts: 6 },
        outcome: "Never stop for shiny objects near Motijheel. Textbook defense.",
      },
    ],
  },
  {
    id: "early_broadband_cut",
    title: "Excavator Cuts Your Fiber",
    location: "Banasree",
    phase: "early",
    category: "housing",
    description:
      "City road-diggers sliced the neighborhood broadband cable right before your deadline. Your ISP says '20 minutes, bhai' for the third hour.",
    choices: [
      {
        id: "buy_mobile_data",
        label: "Buy a ৳299 mobile data pack",
        delta: { wallet: -299, peace: 4 },
        outcome: "4G hotspot saves the day, though your phone doubles as a toaster.",
      },
      {
        id: "work_cafe",
        label: "Move to a Banani coffee shop",
        delta: { wallet: -650, energy: -4, peace: 10 },
        outcome: "Fast WiFi, overpriced latte, surprisingly productive afternoon.",
      },
    ],
  },
  {
    id: "early_wasa_water",
    title: "Suspicious WASA Tap Water",
    location: "Lalmatia",
    phase: "early",
    category: "housing",
    description:
      "Your kitchen tap sputters out faintly metallic water. Boiling it takes forever in this heat, and the 20L jar delivery guy isn't answering.",
    choices: [
      {
        id: "buy_bottled",
        label: "Haul two 5L mineral bottles home",
        delta: { wallet: -220, energy: -6, peace: 6 },
        outcome: "Arms sore from the stairs, stomach completely safe.",
      },
      {
        id: "risk_boil",
        label: "Quick-boil it and hope for the best",
        delta: { energy: -10, peace: -6 },
        isStreetFood: true,
        outcome: "Tastes faintly like old coins. Tomorrow's stomach is nervous.",
      },
    ],
  },
  {
    id: "early_nilkhet_books",
    title: "Nilkhet Book & Print Hustle",
    location: "Nilkhet Book Market",
    phase: "early",
    category: "social",
    description:
      "You need a technical book urgently. The shopkeeper quotes ৳950 for a photocopied edition with slightly tilted margins.",
    choices: [
      {
        id: "pay_asked",
        label: "Pay ৳950 and escape the crowd",
        delta: { wallet: -950, peace: 2 },
        isHaggleOrScamLoss: true,
        outcome: "The shopkeeper beams—he started at triple the real price.",
      },
      {
        id: "hard_haggle",
        label: "Counter with ৳320 and start walking",
        delta: { wallet: -350, energy: -4, peace: 6, streetSmarts: 8 },
        outcome: "He calls you back at step four. Classic Nilkhet choreography.",
      },
    ],
  },
  {
    id: "early_gulistan_crowd",
    title: "Gulistan Bus-Door Squeeze",
    location: "Gulistan Zero Point",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "Three men aggressively jostle you while boarding a crowded bus. You feel a light tug near your front jeans pocket.",
    choices: [
      {
        id: "freeze_push",
        label: "Focus on getting a window seat",
        delta: { wallet: -1800, peace: -16, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "You got the seat. Your cash pocket is mysteriously lighter.",
      },
      {
        id: "guard_pocket",
        label: "Clamp hand on pocket & step back",
        delta: { energy: -4, peace: 4, streetSmarts: 8 },
        outcome: "The trio melts back into the crowd immediately. Nice reflexes.",
      },
    ],
  },

  // ============================================================================
  // MID PHASE (DAYS 11–20) — 16 Cards
  // ============================================================================
  {
    id: "mid_rampura_flood",
    title: "Rampura Monsoon Waterlogging",
    location: "Rampura Bridge",
    phase: "mid",
    category: "weather",
    description:
      "Knee-deep rainwater turns the road into a canal. CNG drivers laugh at ৳150 and demand ৳450 for a three-kilometer hop.",
    choices: [
      {
        id: "pay_cng_surge",
        label: "Swallow pride and pay ৳450 CNG",
        delta: { wallet: -450, energy: 4, peace: 6 },
        isHaggleOrScamLoss: true,
        outcome: "Dry socks, wet bank account. Monsoon capitalism wins again.",
      },
      {
        id: "wade_water",
        label: "Roll trousers & wade (60% Gamble)",
        delta: { wallet: -40, energy: -16, peace: -10, streetSmarts: 6 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { wallet: -40, energy: -6, peace: 4, streetSmarts: 8 },
          successOutcome: "Dodged every manhole and saved ৳410 like a Dhaka pro!",
          failDelta: { wallet: -1200, energy: -18, peace: -14, streetSmarts: 4 },
          failOutcome: "Splash! Slipped near a curb and ruined your phone charging port.",
        },
        outcome: "Dodged two open manholes. Your shoes may never recover.",
      },
      {
        id: "wait_tong",
        label: "Wait out the rain at a tea stall",
        delta: { wallet: -80, energy: 6, peace: 8 },
        outcome: "Two cups of ginger tea and an hour later, the fare drops to ৳150.",
      },
    ],
  },
  {
    id: "mid_hacked_messenger",
    title: "Hacked Friend's Emergency Loan",
    location: "Messenger Inbox",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "Your university friend texts: 'Bhai urgent hospital bill, send ৳3,000 to this Nagad number, returning tonight.' Oddly, he called you 'apni.'",
    choices: [
      {
        id: "send_nagad",
        label: "Send ৳3,000 immediately to help",
        delta: { wallet: -3000, peace: -18, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "Ten minutes later he posts 'My ID was hacked!' from his sister's account.",
      },
      {
        id: "voice_call",
        label: "Call his actual SIM number first",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "He's calmly eating khichuri at home. You just saved ৳3,000.",
      },
      {
        id: "test_question",
        label: "Ask a fake inside-joke trap question",
        delta: { peace: 10, streetSmarts: 10 },
        requiresStreetSmarts: 60,
        freelancerAutoUnlock: true,
        outcome: "The hacker agrees he misses 'Professor Pikachu.' Instant block & report.",
      },
    ],
  },
  {
    id: "mid_caretaker_hike",
    title: "Mid-Month Generator Charge Hike",
    location: "Mirpur DOHS Gate",
    phase: "mid",
    category: "housing",
    description:
      "The building caretaker slides a handwritten notice under your door: 'Diesel price up. Pay ৳1,200 extra service charge by Friday.'",
    choices: [
      {
        id: "pay_quietly",
        label: "Pay ৳1,200 to keep the landlord happy",
        delta: { wallet: -1200, peace: -8 },
        outcome: "Paid up, even though the generator died twice last night.",
      },
      {
        id: "unite_tenants",
        label: "Rally floor neighbors to push back",
        delta: { wallet: -500, energy: -8, peace: 6, streetSmarts: 8 },
        triggersChain: { eventId: "chain_caretaker_cutoff", delayDays: 3 },
        outcome: "United front forced him down to ৳500—he glares daggers at you.",
      },
    ],
  },
  {
    id: "mid_bikroy_laptop",
    title: "Bikroy Underpriced Laptop Meetup",
    location: "Elephant Road Alley",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A Bikroy seller lists a MacBook at half market value, but insists on meeting inside a dimly lit side alley instead of a public mall.",
    choices: [
      {
        id: "go_alone",
        label: "Go alone with ৳4,000 advance cash",
        delta: { wallet: -2500, energy: -10, peace: -16 },
        outcome: "Sketchy vibe immediately. You barely negotiate out with half your cash.",
        triggersChain: { eventId: "chain_bikroy_alley", delayDays: 2 },
      },
      {
        id: "insist_public",
        label: "Refuse alley; demand Multiplan food court",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "Seller ghosts you instantly. Best confirmation you could ask for.",
      },
    ],
  },
  {
    id: "mid_desco_beep",
    title: "DESCO Prepaid Meter at 2 AM",
    location: "Khilgaon",
    phase: "mid",
    category: "housing",
    description:
      "The dreaded high-pitched prepaid meter alarm pierces the 2 AM silence. Only ৳12 credit left, and the room is a humid sauna.",
    choices: [
      {
        id: "recharge_mfs",
        label: "Recharge ৳1,000 via bKash right now",
        delta: { wallet: -1000, energy: 4, peace: 8 },
        outcome: "Token punches in on the second try. The ceiling fan roars back to life.",
      },
      {
        id: "emergency_credit",
        label: "Punch emergency credit code & sleep",
        delta: { wallet: -200, energy: -6, peace: -2, streetSmarts: 6 },
        outcome: "Bought 24 hours of airflow before the debt catches up.",
      },
    ],
  },
  {
    id: "mid_job_agency",
    title: "Fake Job Agency Registration Fee",
    location: "Panthapath",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A flashy 'multinational recruitment firm' texts that you're shortlisted for a ৳65k role—just bring ৳1,500 cash for 'ID verification.'",
    choices: [
      {
        id: "pay_agency",
        label: "Pay ৳1,500 hoping it's your big break",
        delta: { wallet: -1500, energy: -8, peace: -14, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "They handed you a fake receipt and closed the office next Tuesday.",
      },
      {
        id: "skip_scam",
        label: "Real employers never charge—ignore it",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Zero taka wasted on a rented room with two plastic chairs.",
      },
    ],
  },
  {
    id: "mid_rideshare_loop",
    title: "Late-Night Ride Cancellation Loop",
    location: "Banani 11",
    phase: "mid",
    category: "commute",
    description:
      "It's 11:15 PM. Four Uber and Pathao drivers accepted, asked 'Kothay jaben?' and cancelled the moment you said Mirpur.",
    choices: [
      {
        id: "contract_cng",
        label: "Take a contract CNG for ৳400",
        delta: { wallet: -400, energy: 4, peace: 6 },
        outcome: "Overpriced, but you're in bed within twenty-five minutes.",
      },
      {
        id: "keep_retrying",
        label: "Keep retrying apps for 40 minutes",
        delta: { wallet: -220, energy: -14, peace: -12 },
        outcome: "Fifth driver finally agreed—for a ৳50 'night tip' on top.",
      },
      {
        id: "shared_leguna",
        label: "Catch a late-night shared ride to Farmgate",
        delta: { wallet: -90, energy: -8, peace: -4, streetSmarts: 6 },
        outcome: "Bumpy, loud, and brutally efficient on the wallet.",
      },
    ],
  },
  {
    id: "mid_banani_lunch",
    title: "The Banani Bill-Split Trap",
    location: "Banani Road 11",
    phase: "mid",
    category: "social",
    archetypeBias: "corporate",
    description:
      "Colleagues drag you to a trendy rooftop bistro. You ordered a ৳350 pasta, they ordered steaks and mocktails—then someone says 'Let's split evenly!'",
    choices: [
      {
        id: "split_even",
        label: "Smile awkwardly and pay ৳1,450",
        delta: { wallet: -1450, peace: -10 },
        outcome: "Your pasta just became the most expensive noodles in Bangladesh.",
      },
      {
        id: "pay_own",
        label: "Politely pay your exact ৳420 share",
        delta: { wallet: -420, peace: 4, streetSmarts: 6 },
        outcome: "Two seconds of awkwardness, ৳1,030 saved. Worth every second.",
      },
    ],
  },
  {
    id: "mid_khala_quits",
    title: "Mess Khala Quits Mid-Month",
    location: "Green Road",
    phase: "mid",
    category: "housing",
    archetypeBias: "bachelor",
    description:
      "Your cooking khala announces she's leaving for her village tonight. Six hungry bachelors stare helplessly at an empty rice cooker.",
    choices: [
      {
        id: "order_foodpanda",
        label: "Survive on delivery apps for 3 days",
        delta: { wallet: -1350, energy: 6, peace: 6 },
        outcome: "Crispy chicken delivered, bank balance gently weeping.",
      },
      {
        id: "cook_khichuri",
        label: "Team up and cook giant pot of khichuri",
        delta: { wallet: -320, energy: -10, peace: 10, streetSmarts: 4 },
        outcome: "Slightly mushy, aggressively salty, weirdly wholesome.",
      },
    ],
  },
  {
    id: "mid_dengue_scare",
    title: "Sudden 102°F Fever Scare",
    location: "Dhanmondi 8",
    phase: "mid",
    category: "food",
    description:
      "You wake up aching with a high fever during peak mosquito season. A private clinic NS1 dengue test costs ৳1,200.",
    choices: [
      {
        id: "get_tested",
        label: "Pay ৳1,200 for NS1 test & proper rest",
        delta: { wallet: -1200, energy: 14, peace: 10 },
        outcome: "Negative—just viral exhaustion. Hydration and peace of mind restored.",
      },
      {
        id: "pop_napa",
        label: "Pop two ৳3 paracetamols & push through",
        delta: { wallet: -20, energy: -14, peace: -6 },
        outcome: "You made it through the day, though your joints still feel suspicious.",
        triggersChain: { eventId: "chain_dengue_recovery", delayDays: 3 },
      },
    ],
  },
  {
    id: "mid_payoneer_delay",
    title: "Payoneer Payout Stuck in Review",
    location: "Home Desk",
    phase: "mid",
    category: "work",
    archetypeBias: "freelancer",
    description:
      "Your ৳28,000 freelance invoice is 'under compliance review' for 5 business days. Rent is looming and your local bank has dust in it.",
    choices: [
      {
        id: "take_quick_gig",
        label: "Grab a quick local bug-fix gig (৳3,000)",
        delta: { wallet: 3000, energy: -14, peace: -4 },
        outcome: "Fixed a messy WordPress site in 4 hours. Instant bKash relief.",
      },
      {
        id: "borrow_friend",
        label: "Borrow ৳2,500 interest-free from a friend",
        delta: { wallet: 2500, peace: -8 },
        outcome: "Cash secured, though now you must avoid posting cafe stories.",
      },
    ],
  },
  {
    id: "mid_wedding_dawat",
    title: "Surprise Holud & Wedding Dawat",
    location: "Sena Malancha",
    phase: "mid",
    category: "social",
    description:
      "A college friend invites you to his wedding tonight. Free kacchi and borhani await, but showing up without a ৳1,000 gift envelope is social suicide.",
    choices: [
      {
        id: "attend_gift",
        label: "Drop ৳1,000 envelope & feast on kacchi",
        delta: { wallet: -1000, energy: 12, peace: 12 },
        triggersChain: { eventId: "chain_friend_lifeline", delayDays: 4 },
        outcome: "Two plates of mutton kacchi—and your friend owes you one.",
      },
      {
        id: "send_excuse",
        label: "Fake a sudden work trip and stay home",
        delta: { energy: 6, peace: -4 },
        outcome: "Saved ৳1,000, missed legendary roast chicken. Bittersweet.",
      },
    ],
  },
  {
    id: "mid_daraz_cod",
    title: "Mystery Cash-on-Delivery Parcel",
    location: "Apartment Gate",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A delivery rider calls from the gate with a ৳980 COD parcel addressed to your exact name and phone. You don't remember ordering anything.",
    choices: [
      {
        id: "pay_cod",
        label: "Pay ৳980 assuming you forgot an order",
        delta: { wallet: -980, peace: -12, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        outcome: "Inside the box: one ৳40 plastic comb. Classic COD brushing scam.",
      },
      {
        id: "refuse_parcel",
        label: "Check order history & refuse the box",
        delta: { peace: 4, streetSmarts: 8 },
        outcome: "Rider shrugs and leaves. Your leaked phone number didn't cost you today.",
      },
    ],
  },
  {
    id: "mid_kalboishakhi",
    title: "Sudden Kalboishakhi Squall",
    location: "Karwan Bazar",
    phase: "mid",
    category: "weather",
    description:
      "The sky turns pitch black at 4 PM. Tin sheets rattle overhead and dusty wind blasts the street while you're half a kilometer from shelter.",
    choices: [
      {
        id: "duck_bakery",
        label: "Duck into a bakery & wait it out",
        delta: { wallet: -180, energy: 6, peace: 8 },
        outcome: "Hot chicken patty while watching plastic chairs fly past the glass.",
      },
      {
        id: "sprint_home",
        label: "Sprint through the storm to catch a bus",
        delta: { wallet: -30, energy: -14, peace: -8 },
        outcome: "Soaked to the bone, umbrella inverted, somehow still alive.",
      },
    ],
  },
  {
    id: "mid_sergeant_stop",
    title: "Bijoy Sarani Traffic Check",
    location: "Bijoy Sarani",
    phase: "mid",
    category: "commute",
    description:
      "Your ride-share biker forgets to give you a strapped helmet and gets waved over by a traffic sergeant. You're already 20 minutes late.",
    choices: [
      {
        id: "ditch_walk",
        label: "Pay the rider ৳80 and grab a rickshaw",
        delta: { wallet: -160, peace: 4, streetSmarts: 5 },
        outcome: "Clean getaway before the paperwork even starts.",
      },
      {
        id: "wait_argument",
        label: "Wait while the rider pleads for mercy",
        delta: { wallet: -120, energy: -6, peace: -12 },
        outcome: "Twenty-five minutes lost to roadside theater.",
      },
    ],
  },
  {
    id: "mid_telegram_crypto",
    title: "College Senior's 'VIP Trading' Pitch",
    location: "Dhanmondi Lake",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A senior you haven't spoken to in four years buys you coffee and pitches a 'guaranteed 30% weekly ROI' Telegram investment bot.",
    choices: [
      {
        id: "invest_5k",
        label: "Put in ৳4,000 to test the waters",
        delta: { wallet: -4000, peace: -18, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "The Telegram group vanished by Sunday. At least the coffee was free.",
      },
      {
        id: "drink_decline",
        label: "Finish the free coffee & politely pass",
        delta: { energy: 6, peace: 8, streetSmarts: 8 },
        outcome: "Free cappuccino, zero Ponzi exposure. Masterclass.",
      },
    ],
  },

  // ============================================================================
  // LATE PHASE (DAYS 21–30) — 16 Cards
  // ============================================================================
  {
    id: "late_kacchi_invite",
    title: "Midnight Kacchi & Burger Hangout",
    location: "Dhanmondi Satmasjid Rd",
    phase: "late",
    category: "social",
    description:
      "Your broke-month discipline is tested: the squad demands a midnight kacchi & cold coffee hangout. Wallet is thin, morale is thinner.",
    choices: [
      {
        id: "join_feast",
        label: "Live a little—join for ৳750",
        delta: { wallet: -750, energy: 8, peace: 16 },
        outcome: "Wallet took a bruise, but laughing till 1 AM saved your sanity.",
      },
      {
        id: "suggest_tong",
        label: "Counter-propose ৳60 tong cha instead",
        delta: { wallet: -60, energy: 2, peace: 10, streetSmarts: 6 },
        outcome: "Turns out everyone else was secretly broke too. Instant hero.",
      },
      {
        id: "skip_sleep",
        label: "Stay in and eat instant noodles",
        delta: { wallet: -45, energy: 6, peace: -6 },
        outcome: "Financially responsible, emotionally beige.",
      },
    ],
  },
  {
    id: "late_atm_empty",
    title: "Empty ATM Before Weekend",
    location: "Gulshan Circle 1",
    phase: "late",
    category: "commute",
    description:
      "You need cash for rent and rickshaws, but three ATMs in a row flash 'Out of Service.' A sketchy booth across the street charges ৳50 fee.",
    choices: [
      {
        id: "pay_atm_fee",
        label: "Use the cross-bank ATM (৳50 fee)",
        delta: { wallet: -50, energy: -4, peace: 4 },
        outcome: "Crisp notes secured before the Friday rush.",
      },
      {
        id: "bkash_agent",
        label: "Cash out via local bKash agent",
        delta: { wallet: -95, peace: 2 },
        outcome: "The 1.85% cash-out fee hurts, yet convenience wins.",
      },
    ],
  },
  {
    id: "late_loadshedding_heat",
    title: "38°C Load-Shedding Without IPS",
    location: "Mirpur 12",
    phase: "late",
    category: "weather",
    description:
      "Power cuts out at 10 PM in suffocating humidity. Your laptop is at 14% and mosquitoes are launching coordinated airstrikes.",
    choices: [
      {
        id: "buy_coil_fan",
        label: "Buy a mini USB fan & coils (৳450)",
        delta: { wallet: -450, energy: 8, peace: 10 },
        outcome: "Tiny breeze, zero bites. Best ৳450 spent this month.",
      },
      {
        id: "rooftop_breeze",
        label: "Camp on the rooftop until power returns",
        delta: { energy: -8, peace: 6, streetSmarts: 4 },
        outcome: "Cool breeze up top, plus a deep 2 AM chat with the night guard.",
      },
    ],
  },
  {
    id: "late_cousin_tour",
    title: "Cousin Visits Dhaka Unannounced",
    location: "Hatirjheel",
    phase: "late",
    category: "social",
    description:
      "Your cousin arrives from Sylhet with zero warning and wants a full Hatirjheel water-taxi & street-food tour. You're expected to host.",
    choices: [
      {
        id: "full_host",
        label: "Host water-taxi & fuchka tour (৳850)",
        delta: { wallet: -850, energy: -8, peace: 12 },
        outcome: "He's thrilled and tells your whole family you're 'doing great in Dhaka.'",
      },
      {
        id: "budget_walk",
        label: "Do a scenic lake walk & ৳120 cha",
        delta: { wallet: -120, energy: -6, peace: 6, streetSmarts: 5 },
        outcome: "Great sunset views, budget completely intact.",
      },
    ],
  },
  {
    id: "late_landlord_paint",
    title: "Landlord's Sudden 'Paint' Demand",
    location: "Uttara Sector 11",
    phase: "late",
    category: "housing",
    description:
      "On Day 25, the landlord calls demanding ৳2,000 extra for 'stairwell repainting'—even though the stairs haven't seen paint since 2016.",
    choices: [
      {
        id: "pay_landlord",
        label: "Pay ৳2,000 to avoid eviction threats",
        delta: { wallet: -2000, peace: -12 },
        isHaggleOrScamLoss: true,
        outcome: "He pockets it happily. The stairwell remains proudly grey.",
      },
      {
        id: "cite_agreement",
        label: "Show your signed lease & refuse calmly",
        delta: { peace: 6, streetSmarts: 8 },
        requiresStreetSmarts: 60,
        outcome: "He backs down immediately once he sees you kept the original copy.",
      },
      {
        id: "split_half",
        label: "Negotiate down to ৳800 next month",
        delta: { wallet: -800, peace: -2, streetSmarts: 4 },
        outcome: "Annoying compromise, but you kept ৳1,200 in your pocket.",
      },
    ],
  },
  {
    id: "late_old_dhaka_tehari",
    title: "Midnight Old Dhaka Tehari Run",
    location: "Nazirabazar",
    phase: "late",
    category: "food",
    description:
      "Month-end burnout is real. A friend offers a lift to Nazirabazar for mustard-oil beef tehari and cold matha at midnight.",
    choices: [
      {
        id: "go_tehari",
        label: "Go for full plate & matha (৳320)",
        delta: { wallet: -320, energy: 10, peace: 14 },
        isStreetFood: true,
        outcome: "Mustard oil magic resets your entire nervous system.",
      },
      {
        id: "stay_rest",
        label: "Pass and get 8 full hours of sleep",
        delta: { energy: 14, peace: 4 },
        outcome: "Woke up refreshed while your friend fought 3 AM acidity.",
      },
    ],
  },
  {
    id: "late_salary_delay",
    title: "HR Emails: 'Salary Delayed 4 Days'",
    location: "Motijheel",
    phase: "late",
    category: "work",
    archetypeBias: "corporate",
    description:
      "HR casually blames 'banking holidays' for pushing payday back four days. Your wallet is running on fumes and pure optimism.",
    choices: [
      {
        id: "austerity_mode",
        label: "Activate strict dal-bhat austerity mode",
        delta: { energy: -8, peace: -8, streetSmarts: 6 },
        outcome: "Egg curry and walking to the bus stop. Lean survival.",
      },
      {
        id: "sell_unused",
        label: "Sell your dusty old headphones online",
        delta: { wallet: 1800, energy: -4, peace: 8, streetSmarts: 6 },
        outcome: "Sold in three hours for ৳1,800 cash. Instant runway extension.",
      },
    ],
  },
  {
    id: "late_uber_surge",
    title: "3.2x Rainstorm Surge Pricing",
    location: "Mohakhali Flyover",
    phase: "late",
    category: "weather",
    description:
      "A downpour hits right at 6:30 PM. Ride apps quote ৳850 for a trip that normally costs ৳260, and the bus stop is a sea of umbrellas.",
    choices: [
      {
        id: "pay_surge",
        label: "Pay the ৳850 surge to get home dry",
        delta: { wallet: -850, energy: 6, peace: 6 },
        outcome: "Painful receipt, dry clothes, AC blasting.",
      },
      {
        id: "share_cng",
        label: "Split a CNG with 2 stranded commuters",
        delta: { wallet: -180, energy: -4, peace: 6, streetSmarts: 8 },
        outcome: "Instant Dhaka camaraderie and ৳670 saved.",
      },
    ],
  },
  {
    id: "late_phishing_bank",
    title: "Fake 'Card Blocked' Bank Call",
    location: "Phone Call",
    phase: "late",
    category: "scam",
    isDanger: true,
    description:
      "A smooth-talking caller claims to be from your bank's head office: 'Your debit card is frozen. Read me the 6-digit OTP to reactivate.'",
    choices: [
      {
        id: "read_otp",
        label: "Read the OTP quickly to unfreeze card",
        delta: { wallet: -3800, peace: -20, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "He thanked you warmly and emptied your last savings.",
      },
      {
        id: "hang_up",
        label: "Hang up—banks never ask for OTPs",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Clean hang-up. Your remaining taka live to fight another day.",
      },
      {
        id: "feed_fake_otp",
        label: "Feed him fake digits to waste his time",
        delta: { peace: 12, streetSmarts: 10 },
        requiresStreetSmarts: 65,
        freelancerAutoUnlock: true,
        outcome: "Ten minutes of 'Try 420690 again, bhai.' He rage-quit the call.",
      },
    ],
  },
  {
    id: "late_side_hustle",
    title: "Weekend Emergency Design Gig",
    location: "Shyamoli",
    phase: "late",
    category: "work",
    description:
      "A friend's startup needs a pitch deck fixed before Sunday morning. They offer ৳2,500 instant bKash, but your energy bar is flashing red.",
    choices: [
      {
        id: "take_gig",
        label: "Grind through it for ৳2,500 cash",
        delta: { wallet: 2500, energy: -16, peace: -6 },
        triggersChain: { eventId: "chain_startup_equity", delayDays: 3 },
        outcome: "Cash hits bKash at 2 AM—and the founder wants to talk next week.",
      },
      {
        id: "decline_rest",
        label: "Decline and recharge your battery",
        delta: { energy: 16, peace: 10 },
        outcome: "You chose health over hustle. Tomorrow's commute won't break you.",
      },
    ],
  },
  {
    id: "late_rooftop_bbq",
    title: "Building Rooftop BBQ Tax",
    location: "Bashundhara R/A",
    phase: "late",
    category: "social",
    description:
      "Flatmates organize a winter rooftop chicken BBQ and ask everyone for ৳600. You're exhausted, but the smoky aroma is already drifting downstairs.",
    choices: [
      {
        id: "pay_bbq",
        label: "Pitch in ৳600 and enjoy the night",
        delta: { wallet: -600, energy: 8, peace: 14 },
        outcome: "Charred chicken, acoustic guitar, cool breeze. Worth every taka.",
      },
      {
        id: "skip_bbq",
        label: "Politely skip and guard your wallet",
        delta: { energy: 6, peace: -4 },
        outcome: "Saved ৳600, though the laughter upstairs gave mild FOMO.",
      },
    ],
  },
  {
    id: "late_new_market_shoes",
    title: "Sole Split at New Market",
    location: "New Market Gate 2",
    phase: "late",
    category: "commute",
    description:
      "Your only office shoe's sole flaps open mid-stride. A cobbler offers a ৳120 stitch job; a nearby stall hawks new loafers for ৳1,400.",
    choices: [
      {
        id: "cobbler_fix",
        label: "Get the cobbler to stitch & glue (৳120)",
        delta: { wallet: -120, peace: 4, streetSmarts: 6 },
        outcome: "Stitched stronger than the factory original. Dhaka ingenuity.",
      },
      {
        id: "buy_new_shoes",
        label: "Buy fresh loafers for ৳1,400",
        delta: { wallet: -1400, energy: 4, peace: 10 },
        outcome: "Fresh kicks, instant confidence boost, lighter pocket.",
      },
    ],
  },
  {
    id: "late_tong_debate",
    title: "Tong-er-Cha Cricket & Politics",
    location: "TSC, Dhaka University",
    phase: "late",
    category: "social",
    description:
      "You stop for a ৳15 lemon tea at TSC and get pulled into a heated debate about Bangladesh's middle-order batting collapse.",
    choices: [
      {
        id: "join_debate",
        label: "Drop a hot take & order a round (৳90)",
        delta: { wallet: -90, energy: 4, peace: 12 },
        outcome: "Thirty minutes of pure Dhaka therapy. Stress evaporates.",
      },
      {
        id: "sip_silently",
        label: "Sip your ৳15 tea quietly and head home",
        delta: { wallet: -15, energy: 6, peace: 6 },
        outcome: "Cheap peace of mind and zero vocal cord strain.",
      },
    ],
  },
  {
    id: "late_pharmacy_bill",
    title: "Sudden Dust-Allergy Attack",
    location: "Moghbazar Flyover",
    phase: "late",
    category: "weather",
    description:
      "Dhaka's AQI hits 290 and construction dust wrecks your sinuses. You can barely breathe without coughing.",
    choices: [
      {
        id: "buy_n95_meds",
        label: "Buy N95 masks & antihistamines (৳380)",
        delta: { wallet: -380, energy: 10, peace: 8 },
        outcome: "Clear airways and a proper mask for the rest of the month.",
      },
      {
        id: "tough_it_out",
        label: "Tie a handkerchief and tough it out",
        delta: { energy: -14, peace: -8 },
        outcome: "You survived the dust cloud, sounding like a 1998 diesel truck.",
      },
    ],
  },
  {
    id: "late_wifi_hog",
    title: "Mess WiFi Torrent Crisis",
    location: "Kalabagan",
    phase: "late",
    category: "housing",
    archetypeBias: "freelancer",
    description:
      "Your Zoom call freezes because a roommate is downloading 90GB of games on the shared 15 Mbps line. The router is locked in his room.",
    choices: [
      {
        id: "buy_hotspot",
        label: "Switch to ৳199 mobile data booster",
        delta: { wallet: -199, peace: 6 },
        outcome: "Call saved without starting World War III in the flat.",
      },
      {
        id: "confront_roomie",
        label: "Knock firmly & set QoS speed limits",
        delta: { energy: -4, peace: 4, streetSmarts: 8 },
        outcome: "Capped him at 5 Mbps. Your calls are silky smooth again.",
      },
    ],
  },
  {
    id: "late_final_sprint_bonus",
    title: "Month-End Cashback Surprise",
    location: "bKash / Nagad App",
    phase: "late",
    category: "work",
    description:
      "A forgotten freelance rebate and a utility cashback promo just hit your wallet—or you can spend half of it treating yourself to proper rest.",
    choices: [
      {
        id: "pocket_all",
        label: "Pocket the full ৳1,500 for survival",
        delta: { wallet: 1500, peace: 6 },
        outcome: "Every last taka locked in for the final stretch to Day 30.",
      },
      {
        id: "split_treat",
        label: "Save ৳1,000 and get a proper dinner",
        delta: { wallet: 1000, energy: 12, peace: 12 },
        outcome: "Balanced reserves and a full stomach. Ready for payday.",
      },
    ],
  },

  // ============================================================================
  // CHAINED FOLLOW-UP EVENTS (5 Cards — Triggered 2–4 Days Later)
  // ============================================================================
  {
    id: "chain_imei_trace",
    title: "CONSEQUENCE: The Cheap Phone",
    location: "Kalabagan Thana Call",
    phase: "early",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "That ৳6,500 'bargain' phone just died—and a local sub-inspector calls saying its IMEI matches a snatched device from Uttara.",
    choices: [
      {
        id: "surrender_phone",
        label: "Hand over phone & lose your ৳6,500",
        delta: { energy: -10, peace: -16, streetSmarts: 12 },
        outcome: "Cleared your name after 3 hours of paperwork. Never again.",
      },
      {
        id: "repair_lawyer",
        label: "Pay ৳2,000 for paperwork & backup phone",
        delta: { wallet: -2000, peace: -10, streetSmarts: 10 },
        outcome: "Expensive lesson in why 'no box, urgent cash' is always a trap.",
      },
    ],
  },
  {
    id: "chain_bikroy_alley",
    title: "CONSEQUENCE: Bikroy Follow-Up",
    location: "Phone & Bank Alert",
    phase: "mid",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "The sketchy Bikroy seller from the alley now texts threats from an unknown number, claiming you owe him 'transport compensation.'",
    choices: [
      {
        id: "block_ignore",
        label: "Block, screenshot & file online GD",
        delta: { peace: 6, streetSmarts: 10 },
        outcome: "Mentioning a General Diary made him vanish permanently.",
      },
      {
        id: "stress_out",
        label: "Lose sleep arguing back over SMS",
        delta: { energy: -10, peace: -14 },
        outcome: "Never argue with a scammer at 1 AM. Pure peace drain.",
      },
    ],
  },
  {
    id: "chain_client_bonus",
    title: "CONSEQUENCE: Client Tip Arrives!",
    location: "Payoneer Notification",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "The overseas client loved your all-nighter redesign so much they just wired a surprise $40 bonus (৳4,500) plus a 5-star review.",
    choices: [
      {
        id: "save_bonus",
        label: "Stash the ৳4,500 into your survival fund",
        delta: { wallet: 4500, peace: 12 },
        outcome: "Sleep deprivation finally paid dividends. Massive cushion!",
      },
      {
        id: "celebrate_rest",
        label: "Bank ৳3,500 & take a full recovery day",
        delta: { wallet: 3500, energy: 18, peace: 14 },
        outcome: "Cash up, energy restored. Peak freelancing arc.",
      },
    ],
  },
  {
    id: "chain_mess_revolt",
    title: "CONSEQUENCE: Mess Audit Fallout",
    location: "Mohammadpur Mess",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "After your bazar ledger audit exposed the ৳1,200 discrepancy, the old manager resigned—and everyone voted YOU the new mess manager.",
    choices: [
      {
        id: "accept_manager",
        label: "Run it cleanly & save ৳900 on meals",
        delta: { wallet: 900, energy: -8, peace: 8, streetSmarts: 8 },
        outcome: "Meal rate dropped to ৳62. You are now a Mohammadpur legend.",
      },
      {
        id: "decline_role",
        label: "Decline politely and split duties fairly",
        delta: { wallet: 400, peace: 10, streetSmarts: 4 },
        outcome: "Transparent system set up without sacrificing your free time.",
      },
    ],
  },
  {
    id: "chain_dengue_recovery",
    title: "CONSEQUENCE: Lingering Fever",
    location: "Square Hospital Lab",
    phase: "mid",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "Pushing through that fever backfired. You feel dizzy on the stairs and finally need a proper CBC platelet check and IV saline.",
    choices: [
      {
        id: "proper_clinic",
        label: "Get proper clinic care & saline (৳1,800)",
        delta: { wallet: -1800, energy: 16, peace: 6 },
        outcome: "Platelets stable, fever broken. Never gamble with Dhaka monsoon fevers.",
      },
      {
        id: "pharmacy_ors",
        label: "Chug ORS saline & stay in bed all day",
        delta: { wallet: -250, energy: -8, peace: -8 },
        outcome: "Rough 24 hours, barely scraped through without a hospital bill.",
      },
    ],
  },

  // ============================================================================
  // NEW DEEP CONSEQUENTIAL STORY CHAINS (7 Cards — Karma, Rivalry & 3-Step Arcs)
  // ============================================================================
  {
    id: "chain_scammer_revenge",
    title: "CONSEQUENCE: The Scammer Returns",
    location: "Caller ID Spoof",
    phase: "early",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "The bKash scammer you mocked is back with a spoofed '16247' call knowing your real name! He's trying a social-engineering ambush.",
    choices: [
      {
        id: "record_expose",
        label: "Record call & tip cyber-crime desk",
        delta: { wallet: 1200, peace: 12, streetSmarts: 12 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: 1500, peace: 14, streetSmarts: 12 },
          successOutcome: "Viral audio clip! A tech page pays ৳1,500 to feature your scam bust.",
          failDelta: { peace: -10, streetSmarts: 8 },
          failOutcome: "He hung up before you hit record, leaving your pulse racing.",
        },
        outcome: "You outplayed him twice in one week.",
      },
      {
        id: "silent_block",
        label: "Hang up instantly and block the range",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Zero drama, zero taka lost. Clean discipline.",
      },
    ],
  },
  {
    id: "chain_rickshaw_rescue",
    title: "KARMA: The Rickshaw Mama Remembers!",
    location: "Dhanmondi Rainstorm",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Stranded in a sudden downpour with zero rides available, the same rickshaw mama you paid generously stops right beside you: 'Uthen mama, aajke bhara lagbe na!'",
    choices: [
      {
        id: "accept_karma_ride",
        label: "Hop on & buy him hot cha at the stop",
        delta: { wallet: -40, energy: 14, peace: 18, streetSmarts: 6 },
        outcome: "Shortcut through dry alleys. Dhaka kindness hits different!",
      },
      {
        id: "insist_pay_fair",
        label: "Take the ride & slip ৳100 in his pocket",
        delta: { wallet: -100, energy: 12, peace: 20, streetSmarts: 8 },
        grantsItem: "orsaline",
        outcome: "He hands you a dry Orsaline packet from his seat box. Pure gold.",
      },
    ],
  },
  {
    id: "chain_boss_appraisal",
    title: "CONSEQUENCE: Boss Noticed Your Hustle",
    location: "Gulshan Corner Office",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Because you stayed late on that 5:55 PM sync, your boss offers a ৳4,000 spot bonus—IF you lead this weekend's urgent client pitch.",
    choices: [
      {
        id: "lead_pitch",
        label: "Take the pitch & chase the ৳4,000 bonus",
        delta: { wallet: 2000, energy: -18, peace: -8 },
        triggersChain: { eventId: "chain_burnout_payoff", delayDays: 3 },
        outcome: "Half paid upfront, weekend gone. Let's see if the pitch lands.",
      },
      {
        id: "take_comp_day",
        label: "Decline weekend work; ask for Monday off",
        delta: { energy: 14, peace: 12, streetSmarts: 4 },
        outcome: "Boss respects the boundary. You got a rare three-day weekend.",
      },
    ],
  },
  {
    id: "chain_burnout_payoff",
    title: "ARC FINALE: Pitch Day Verdict",
    location: "Boardroom 4B",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your weekend pitch goes live in front of the VP. Exhaustion is hitting hard, but a strong close means a massive payout.",
    choices: [
      {
        id: "all_in_pitch",
        label: "Deliver the bold pitch (70% Gamble)",
        delta: { wallet: 4500, peace: 14 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: 5000, peace: 16, streetSmarts: 8 },
          successOutcome: "Standing ovation! Instant ৳5,000 bonus hits your account.",
          failDelta: { wallet: 1000, energy: -10, peace: -12 },
          failOutcome: "Voice cracked on slide 4. Small ৳1,000 stipend, brutal fatigue.",
        },
        outcome: "You nailed the pitch and secured the bonus!",
      },
      {
        id: "play_safe_slides",
        label: "Keep it safe & collect the ৳2,000 remainder",
        delta: { wallet: 2000, energy: -4, peace: 8 },
        outcome: "Solid delivery, guaranteed ৳2,000, zero heart attack.",
      },
    ],
  },
  {
    id: "chain_caretaker_cutoff",
    title: "CONSEQUENCE: Caretaker's Petty Revenge",
    location: "6th Floor Bathroom",
    phase: "mid",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "Ever since you rallied tenants against the generator hike, your floor's water pump 'mysteriously' shuts off right at 8 AM.",
    choices: [
      {
        id: "call_landlord_direct",
        label: "Call the landlord directly with video proof",
        delta: { peace: 8, streetSmarts: 10 },
        outcome: "Landlord scolded him in 3 minutes. Water roars back on!",
      },
      {
        id: "bribe_peace",
        label: "Slip caretaker ৳300 for 'pump maintenance'",
        delta: { wallet: -300, energy: -4, peace: 2 },
        outcome: "Annoying tax, yet the shower works before your meeting.",
      },
    ],
  },
  {
    id: "chain_friend_lifeline",
    title: "KARMA: Your Friend's Payback",
    location: "WhatsApp Voice Note",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    description:
      "The friend whose wedding you attended just landed a corporate agency deal and refers YOU for a quick 2-hour consulting call.",
    choices: [
      {
        id: "take_referral",
        label: "Do the 2-hour call for ৳3,200 cash",
        delta: { wallet: 3200, energy: -8, peace: 10 },
        outcome: "Good karma pays better interest than any bank in Dhaka.",
      },
      {
        id: "referral_and_coffee",
        label: "Do the call & grab free lunch with him",
        delta: { wallet: 2600, energy: 10, peace: 14 },
        outcome: "Cash, free biryani, and a loyal Dhaka ally.",
      },
    ],
  },
  {
    id: "chain_startup_equity",
    title: "CONSEQUENCE: Startup Launch Day",
    location: "Banani Co-working",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    description:
      "The pitch deck you fixed at 2 AM helped the startup close seed funding! The founder offers ৳2,500 guaranteed OR a risky launch-bonus gamble.",
    choices: [
      {
        id: "gamble_launch_bonus",
        label: "Bet on launch bonus (60% for ৳6,000)",
        delta: { wallet: 6000, peace: 15 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { wallet: 6000, peace: 16, streetSmarts: 8 },
          successOutcome: "Investor signed! ৳6,000 wired straight to your wallet!",
          failDelta: { wallet: 500, peace: -10 },
          failOutcome: "Deal delayed to next quarter. Only got a ৳500 coffee voucher.",
        },
        outcome: "Huge startup payday!",
      },
      {
        id: "take_safe_2500",
        label: "Take guaranteed ৳2,500 cash right now",
        delta: { wallet: 2500, peace: 8 },
        outcome: "Bird in hand beats startup promises every single time.",
      },
    ],
  },

  // ============================================================================
  // GUARANTEED BOSS DAYS (DAY 10, DAY 20, DAY 30)
  // ============================================================================
  {
    id: "boss_day10_rent",
    title: "BOSS DAY 10: Rent & Utility Reckoning",
    location: "Landlord's Ground Floor",
    phase: "early",
    category: "housing",
    isBoss: true,
    bossDay: 10,
    isDanger: true,
    description:
      "The 10th is here. Rent, gas, water, and service charges are due today—and the landlord is tapping his pen impatiently at the gate.",
    choices: [
      {
        id: "pay_full_rent",
        label: "Pay the full ৳4,500 bill cleanly",
        delta: { wallet: -4500, peace: 8 },
        outcome: "Big dent in the wallet, but your roof is 100% secure.",
      },
      {
        id: "negotiate_split",
        label: "Negotiate half now, half later (60% Gamble)",
        delta: { wallet: -2400, peace: -6 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { wallet: -2400, peace: 2, streetSmarts: 8 },
          successOutcome: "Smooth talk worked! He agreed to take ৳2,400 for now.",
          failDelta: { wallet: -4500, peace: -14 },
          failOutcome: "He lectured you for 20 minutes and still took the full ৳4,500.",
        },
        outcome: "Bought breathing room for the mid-month stretch.",
      },
      {
        id: "borrow_short_term",
        label: "Pay ৳2,800 & hustle a brutal night shift",
        delta: { wallet: -2800, energy: -16, peace: -8, streetSmarts: 6 },
        outcome: "Exhausting evening, yet you preserved ৳1,700 of liquidity.",
      },
    ],
  },
  {
    id: "boss_day15_living",
    title: "DAY 15: Mid-Month Bazar & Bills",
    location: "Karwan Bazar & Utility App",
    phase: "mid",
    category: "housing",
    bossDay: 15,
    description:
      "Halfway through the month! Groceries, internet, gas, and daily transport costs have piled up. Choose your living budget for the next 10 days.",
    choices: [
      {
        id: "living_austerity",
        label: "Strict Dal-Bhat & Bus budget (৳1,100)",
        delta: { wallet: -1100, energy: -10, peace: -8 },
        outcome: "Lean survival mode. Wallet breathes easier, stomach grumbles.",
      },
      {
        id: "living_balanced",
        label: "Balanced groceries & utilities (৳2,200)",
        delta: { wallet: -2200, energy: 6, peace: 4 },
        outcome: "Proper meals and paid WiFi. Solid mid-month footing.",
      },
      {
        id: "living_comfort",
        label: "Full comfort: AC, good food & cabs (৳3,400)",
        delta: { wallet: -3400, energy: 16, peace: 14 },
        outcome: "Felt like a Gulshan millionaire for a week. Wallet took a hit.",
      },
    ],
  },
  {
    id: "boss_day25_living",
    title: "DAY 25: Month-End Living Reckoning",
    location: "Mess / Flat Account",
    phase: "late",
    category: "housing",
    bossDay: 25,
    description:
      "Five days to payday! Meal bills, water jars, laundry, and mobile data are due right now. How hard are you tightening the belt?",
    choices: [
      {
        id: "late_austerity",
        label: "Survival eggs & walking everywhere (৳950)",
        delta: { wallet: -950, energy: -12, peace: -8 },
        outcome: "Brutal five-day stretch ahead, but your wallet stays alive.",
      },
      {
        id: "late_balanced",
        label: "Pay standard mess & data bills (৳1,900)",
        delta: { wallet: -1900, energy: 6, peace: 6 },
        outcome: "All dues cleared cleanly. Final sprint to Day 30 begins!",
      },
    ],
  },
  {
    id: "boss_day20_crisis",
    title: "BOSS DAY 20: The Great Dhaka Gridlock",
    location: "Mohakhali to Mirpur",
    phase: "mid",
    category: "weather",
    isBoss: true,
    bossDay: 20,
    isDanger: true,
    description:
      "Monsoon cloudburst, VIP roadblock, and a 4-hour citywide standstill hit at once. Every street is waist-deep and surge fares are 4x.",
    choices: [
      {
        id: "premium_escape",
        label: "Pay ৳2,200 private carpool out of chaos",
        delta: { wallet: -2200, energy: 4, peace: 10 },
        outcome: "Brutally expensive escape, but you stayed dry and sane.",
      },
      {
        id: "alley_dash",
        label: "Navigate flooded alleys on foot (55% Gamble)",
        delta: { wallet: -200, energy: -18, peace: -8 },
        gamble: {
          chance: 0.55,
          smartsBonus: true,
          successDelta: { wallet: -200, energy: -10, peace: 8, streetSmarts: 10 },
          successOutcome: "Found a dry shortcut through Tejgaon! True Dhaka navigator.",
          failDelta: { wallet: -1000, energy: -24, peace: -16 },
          failOutcome: "Dead-end alley, ruined shoes, soaked phone, and bruised ankle.",
        },
        outcome: "Brutal trek, survived the worst night of the month.",
      },
      {
        id: "camp_friends_place",
        label: "Crash at a friend's flat & split dinner (৳950)",
        delta: { wallet: -950, energy: 6, peace: 10 },
        outcome: "Khichuri, dry towels, and waiting out the storm like a pro.",
      },
    ],
  },
  {
    id: "boss_day30_payday",
    title: "BOSS DAY 30: The Final Payday Hurdle",
    location: "Dhaka City · 11:00 PM",
    phase: "late",
    category: "work",
    isBoss: true,
    bossDay: 30,
    description:
      "Payday SMS lands at midnight! One final Dhaka test stands in your way: a sudden emergency home-utility top-up vs. a celebratory night out.",
    choices: [
      {
        id: "play_smart_finish",
        label: "Pay ৳900 utility, lock doors & wait for midnight",
        delta: { wallet: -900, energy: 4, peace: 10 },
        outcome: "12:00 AM! 'Salary Credited' SMS chimes. YOU SURVIVED DHAKA!",
      },
      {
        id: "bold_celebration",
        label: "Treat yourself to victory kacchi (৳1,500)",
        delta: { wallet: -1500, energy: 14, peace: 20 },
        outcome: "Mutton kacchi at midnight as the salary alert lights up your screen!",
      },
      {
        id: "zero_spend_clutch",
        label: "Spend ৳0 and endure the heat till midnight",
        delta: { energy: -14, peace: -8, streetSmarts: 8 },
        outcome: "Pure survival grit. Not a single extra taka left your pocket!",
      },
    ],
  },
];

export const EVENTS: GameEvent[] = [
  ...BASE_EVENTS,
  ...EVENTS_PACK_2,
  ...EVENTS_PACK_3,
  ...EVENTS_PACK_4,
  ...EVENTS_PACK_5,
  ...EVENTS_PACK_6,
];
