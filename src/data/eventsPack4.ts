import { GameEvent } from "@/types/game";

/**
 * Expansion Pack 4: Role-Exclusive Career Cards & Personal Chains for All 9 Heroes
 * 28 unique events (24 exclusive career events + 4 new personal story chains)
 * Brings total deck to 150 unique bilingual cards & 26 story chains!
 */
export const EVENTS_PACK_4: GameEvent[] = [
  // ============================================================================
  // RAFI — MESS BACHELOR (+3 Exclusive Cards + 1 Chain)
  // ============================================================================
  {
    id: "excl_bachelor_tuition",
    title: "Tuition Aunty's Fee Negotiation",
    location: "Dhanmondi 9/A",
    phase: "early",
    category: "work",
    exclusiveTo: "bachelor",
    description:
      "Your SSC tuition student's mom asks if you can add 2 extra days a week before mock exams—for the same ৳5,000 monthly fee.",
    choices: [
      {
        id: "accept_extra_days",
        label: "Agree warmly to prove your dedication",
        delta: { energy: -14, peace: -4, streetSmarts: 6 },
        triggersChain: { eventId: "chain_tuition_bonus", delayDays: 4 },
        outcome: "Extra hours drained you, but the student actually aced the mock!",
      },
      {
        id: "ask_extra_1500",
        label: "Politely ask for ৳1,500 extra for the extra days",
        delta: { wallet: 1500, peace: 6, streetSmarts: 8 },
        outcome: "She hesitated for two seconds, then agreed. Clean boundary!",
      },
    ],
  },
  {
    id: "excl_bachelor_exam_night",
    title: "Semester Final All-Nighter",
    location: "Mess Study Table · 3 AM",
    phase: "mid",
    category: "work",
    exclusiveTo: "bachelor",
    description:
      "Your 9 AM semester final covers 14 chapters and you've read three. Roommates are brewing lethal 3-in-1 black coffee.",
    choices: [
      {
        id: "grind_past_papers",
        label: "Study past 5 years' questions till dawn",
        delta: { energy: -16, peace: 6, streetSmarts: 10 },
        outcome: "Four out of five questions came straight from 2023! Legend.",
      },
      {
        id: "sleep_wing_it",
        label: "Sleep 5 hours & rely on pure vibes",
        delta: { energy: 10, peace: -6 },
        outcome: "Woke up fresh, wrote creative essays on Question 4.",
      },
    ],
  },
  {
    id: "excl_bachelor_roommate_cousins",
    title: "Roommate's 4 Surprise Village Cousins",
    location: "Shared Mess Room",
    phase: "late",
    category: "housing",
    exclusiveTo: "bachelor",
    description:
      "Your roommate brings four cousins for an admission test—they're sleeping on your floor and eating from the mess pot all weekend.",
    choices: [
      {
        id: "host_cheerfully",
        label: "Welcome them & share a big ৳300 khichuri pot",
        delta: { wallet: -300, energy: -8, peace: 12 },
        outcome: "Crowded room, heartwarming stories, and fresh mango pickle from home.",
      },
      {
        id: "split_guest_meal",
        label: "Politely put their meals on roommate's ledger",
        delta: { peace: 4, streetSmarts: 6 },
        outcome: "Fair mess math kept your budget completely untouched.",
      },
    ],
  },
  {
    id: "chain_tuition_bonus",
    title: "KARMA: Student Aces Mock Exam!",
    location: "Dhanmondi 9/A",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your tuition student scored 96 in Math! His thrilled parents hand you a crisp ৳2,500 bonus envelope plus a giant box of Roshmalai.",
    choices: [
      {
        id: "pocket_bonus_sweets",
        label: "Accept the ৳2,500 bonus & share Roshmalai",
        delta: { wallet: 2500, energy: 10, peace: 16 },
        outcome: "Sweetest payday of the semester!",
      },
      {
        id: "ask_referral_too",
        label: "Take ৳2,500 & ask to refer his cousin (+৳1,000)",
        delta: { wallet: 3500, peace: 12, streetSmarts: 8 },
        outcome: "Two tuition batches lined up for next month!",
      },
    ],
  },

  // ============================================================================
  // TANVIR — CORPORATE JUNIOR (+3 Exclusive Cards + 1 Chain)
  // ============================================================================
  {
    id: "excl_corp_kpi_review",
    title: "Quarterly KPI Self-Review",
    location: "Gulshan Glass Cabin",
    phase: "early",
    category: "work",
    exclusiveTo: "corporate",
    description:
      "HR wants your quarterly KPI deck by 5 PM. You can play humble or boldly list every late-night save you pulled off this quarter.",
    choices: [
      {
        id: "bold_kpi_pitch",
        label: "Present hard metrics & ask for a spot raise",
        delta: { energy: -8, peace: 6, streetSmarts: 8 },
        triggersChain: { eventId: "chain_corporate_promo", delayDays: 4 },
        outcome: "Your Director actually took notes! Review verdict lands this week.",
      },
      {
        id: "humble_copy_paste",
        label: "Submit a safe, standard KPI form",
        delta: { peace: 4 },
        outcome: "Zero risk, zero spotlight, on time for the 6 PM bus.",
      },
    ],
  },
  {
    id: "excl_corp_biometric",
    title: "9:01 AM Biometric Punch Panic",
    location: "Office Lobby",
    phase: "mid",
    category: "work",
    exclusiveTo: "corporate",
    description:
      "Three late punches mean a 1-day salary cut! It's 8:59 AM, the lift queue is 30 people deep, and your floor is on the 11th.",
    choices: [
      {
        id: "sprint_11_floors",
        label: "Sprint up 11 flights of stairs right now!",
        delta: { energy: -16, peace: 8, streetSmarts: 6 },
        outcome: "Punched in at 9:00:48 AM! Lungs on fire, salary 100% saved!",
      },
      {
        id: "wait_lift_cut",
        label: "Wait for the lift & eat the ৳1,000 late cut",
        delta: { wallet: -1000, peace: -10 },
        outcome: "HR's automated 'Late Attendance' email hits at 9:03 AM sharp.",
      },
    ],
  },
  {
    id: "excl_corp_linkedin",
    title: "Boss's 'Mandatory' LinkedIn Essay",
    location: "Office Slack",
    phase: "late",
    category: "work",
    exclusiveTo: "corporate",
    description:
      "Your VP just posted a 600-word 'Hustle Culture' LinkedIn essay and dropped the link in the team group saying 'Thoughts, team?'",
    choices: [
      {
        id: "insightful_comment",
        label: "Drop a crisp 'Great insights, Sir!' comment",
        delta: { peace: -4, streetSmarts: 6 },
        outcome: "Corporate diplomacy level 99. He replied with a thumbs-up.",
      },
      {
        id: "ignore_mute",
        label: "Ignore it & finish your actual client deck",
        delta: { peace: 8 },
        outcome: "Protected your dignity and shipped real work.",
      },
    ],
  },
  {
    id: "chain_corporate_promo",
    title: "CONSEQUENCE: KPI Review Verdict!",
    location: "HR Conference Room",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your bold KPI presentation worked! Management offers either an immediate ৳4,500 performance bonus OR a 'Senior' title with zero cash today.",
    choices: [
      {
        id: "take_cash_bonus",
        label: "Take the ৳4,500 cash bonus immediately!",
        delta: { wallet: 4500, peace: 14 },
        outcome: "Cash pays Dhaka rent—titles don't. Smartest move in the office!",
      },
      {
        id: "take_title_pizza",
        label: "Take the Senior title & free team lunch",
        delta: { energy: 10, peace: 12, streetSmarts: 10 },
        outcome: "Shiny LinkedIn update and a full stomach.",
      },
    ],
  },

  // ============================================================================
  // NABILA — NIGHT OWL FREELANCER (+3 Exclusive Cards + 1 Chain)
  // ============================================================================
  {
    id: "excl_free_top_rated",
    title: "Upwork Top-Rated Badge Unlocked!",
    location: "Freelance Dashboard",
    phase: "early",
    category: "work",
    exclusiveTo: "freelancer",
    description:
      "You just hit 100% Job Success! A US SaaS founder invites you to a ৳4,000 paid trial sprint—due in 36 hours.",
    choices: [
      {
        id: "accept_trial_sprint",
        label: "Accept the sprint & deliver pixel-perfect work",
        delta: { wallet: 4000, energy: -16, peace: 8 },
        triggersChain: { eventId: "chain_retainer_offer", delayDays: 4 },
        outcome: "Client was blown away! They want to discuss a monthly retainer.",
      },
      {
        id: "pass_protect_sleep",
        label: "Decline politely to protect your sleep cycle",
        delta: { energy: 12, peace: 8 },
        outcome: "Healthy boundaries keep freelancing sustainable.",
      },
    ],
  },
  {
    id: "excl_free_scope_creep",
    title: "'One Tiny Free Logo Tweak'",
    location: "Upwork Chat",
    phase: "mid",
    category: "work",
    exclusiveTo: "freelancer",
    description:
      "After approving your final files, a client asks for 'just 6 small color variations and a dark-mode version' for free.",
    choices: [
      {
        id: "send_milestone",
        label: "Send a polite ৳2,200 add-on milestone",
        delta: { wallet: 2200, peace: 8, streetSmarts: 8 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: 2200, peace: 10, streetSmarts: 8 },
          successOutcome: "Client funded the milestone in 5 minutes! Respect earned.",
          failDelta: { peace: 2, streetSmarts: 6 },
          failOutcome: "Client said 'never mind, original is fine!' Zero wasted hours.",
        },
        outcome: "Professional scope defense!",
      },
      {
        id: "do_it_free",
        label: "Do it free to keep the 5-star review",
        delta: { energy: -12, peace: -10 },
        outcome: "Five stars earned, three hours of midnight sanity donated.",
      },
    ],
  },
  {
    id: "excl_free_usd_rate",
    title: "Dollar Exchange Rate Spike",
    location: "Bank Remittance App",
    phase: "late",
    category: "work",
    exclusiveTo: "freelancer",
    description:
      "The USD-to-BDT remittance rate just jumped +৳3 with a 2.5% incentive! You can withdraw now or hold hoping it rises further.",
    choices: [
      {
        id: "withdraw_now",
        label: "Withdraw now & pocket +৳2,400 bonus!",
        delta: { wallet: 2400, peace: 10 },
        outcome: "Clean legal remittance + 2.5% incentive locked in!",
      },
      {
        id: "hold_gamble",
        label: "Hold 24h for a bigger rate (60% Gamble)",
        delta: { wallet: 3600, peace: 12 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { wallet: 3800, peace: 14, streetSmarts: 6 },
          successOutcome: "Rate spiked again! Extra ৳3,800 landed cleanly!",
          failDelta: { wallet: 1200, peace: -6 },
          failOutcome: "Rate dipped overnight. Still cleared ৳1,200.",
        },
        outcome: "Forex timing!",
      },
    ],
  },
  {
    id: "chain_retainer_offer",
    title: "CONSEQUENCE: US Monthly Retainer!",
    location: "Zoom Offer Call",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The US SaaS founder loved your trial sprint! They offer a ৳6,500 upfront deposit to lock you in for the rest of the month.",
    choices: [
      {
        id: "sign_retainer",
        label: "Sign retainer & bank ৳6,500 deposit!",
        delta: { wallet: 6500, energy: -10, peace: 18 },
        outcome: "Rent, bills, and midnight coffee sorted for the entire month!",
      },
      {
        id: "part_time_retainer",
        label: "Take half-hours for ৳3,800 & keep balance",
        delta: { wallet: 3800, energy: 6, peace: 16 },
        outcome: "Dream work-life balance AND healthy cashflow!",
      },
    ],
  },

  // ============================================================================
  // TARIQ — PURAN DHAKA HEIR (+5 Exclusive Puran Dhaka Cards + 1 Chain)
  // ============================================================================
  {
    id: "excl_puran_chawkbazar",
    title: "Chawkbazar Family Shop Rent",
    location: "Chawkbazar Wholesale Lane",
    phase: "early",
    category: "work",
    exclusiveTo: "puran_dhaka",
    description:
      "Your uncle asks you to collect the monthly shop rent in crowded Chawkbazar. The tenant offers a partial payment plus rare wholesale spice boxes.",
    choices: [
      {
        id: "collect_with_charm",
        label: "Share borhani & negotiate full ৳3,000",
        delta: { wallet: 3000, peace: 10, streetSmarts: 6 },
        triggersChain: { eventId: "chain_puran_festival", delayDays: 4 },
        outcome: "Old Dhaka diplomacy works better than any lawyer!",
      },
      {
        id: "give_grace_week",
        label: "Give him a grace week & take ৳1,200 now",
        delta: { wallet: 1200, peace: 14 },
        outcome: "Generosity builds legendary neighborhood goodwill.",
      },
    ],
  },
  {
    id: "excl_puran_bakarkhani",
    title: "6 AM Bakarkhani & Nihari Run",
    location: "Nawabpur Road",
    phase: "early",
    category: "food",
    exclusiveTo: "puran_dhaka",
    description:
      "Nothing beats fresh oven-baked bakarkhani and slow-cooked nihari at dawn—and the whole cousin squad expects you to pick up the tab.",
    choices: [
      {
        id: "host_nawab_breakfast",
        label: "Host the whole squad like royalty (৳950)",
        delta: { wallet: -950, energy: 18, peace: 20 },
        outcome: "Warm nihari, flaky bakarkhani, peak Puran Dhaka mornings!",
      },
      {
        id: "solo_plate",
        label: "Go solo for a quiet ৳220 plate",
        delta: { wallet: -220, energy: 14, peace: 12 },
        outcome: "Rich flavors, peaceful morning, wallet happy.",
      },
    ],
  },
  {
    id: "excl_puran_shakrain",
    title: "Shakrain Rooftop Kite Battle!",
    location: "Laxmibazar Rooftop",
    phase: "mid",
    category: "social",
    exclusiveTo: "puran_dhaka",
    description:
      "Rooftops are packed with kites and music! A rival rooftop challenges your squad to a high-stakes kite-cutting duel with a ৳2,000 prize pot.",
    choices: [
      {
        id: "enter_kite_duel",
        label: "Enter with glass-coated manja (70% Gamble)",
        delta: { wallet: 2000, peace: 16 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: 2000, peace: 20, streetSmarts: 8 },
          successOutcome: "BOKKATA! Cut three rival kites in a row and won ৳2,000!",
          failDelta: { wallet: -600, peace: -6 },
          failOutcome: "Wind shifted at the last second—lost your best kite!",
        },
        outcome: "BOKKATA!",
      },
      {
        id: "enjoy_music_pitha",
        label: "Skip the bet, eat pitha & enjoy the fireworks",
        delta: { wallet: -250, energy: 10, peace: 16 },
        outcome: "Lanterns lighting up Old Dhaka's sky—unforgettable night.",
      },
    ],
  },
  {
    id: "excl_puran_shankhari",
    title: "Shankhari Bazar Antique Find",
    location: "Shankhari Bazar",
    phase: "late",
    category: "social",
    exclusiveTo: "puran_dhaka",
    description:
      "An old shopkeeper shows you a vintage 1960s brass pocket watch for ৳1,500. Could be a collector's treasure worth triple—or a clever replica.",
    choices: [
      {
        id: "buy_antique",
        label: "Inspect & buy for ৳1,500 (65% Gamble)",
        delta: { wallet: 2500, peace: 10 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 2800, peace: 16, streetSmarts: 10 },
          successOutcome: "Genuine Swiss movement! Collector bought it for ৳4,300 (+৳2,800 net)!",
          failDelta: { wallet: -1500, peace: -8 },
          failOutcome: "Modern brass replica. Still looks cool on your desk though.",
        },
        outcome: "Collector's eye!",
      },
      {
        id: "pass_politely",
        label: "Compliment the craftsmanship & walk on",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Zero risk, warm chat with an Old Dhaka artisan.",
      },
    ],
  },
  {
    id: "excl_puran_bakshish",
    title: "Friday Jummah Cousin Bakshish",
    location: "Lalbagh Family House",
    phase: "late",
    category: "social",
    exclusiveTo: "puran_dhaka",
    description:
      "After Jummah prayers, five younger cousins line up grinning for their traditional Nawab-bhai 'salami / bakshish' pocket money.",
    choices: [
      {
        id: "give_crisp_notes",
        label: "Hand out crisp ৳100 notes like a boss (৳500)",
        delta: { wallet: -500, peace: 18 },
        outcome: "Instant favorite cousin status for the rest of the year!",
      },
      {
        id: "treat_icecream",
        label: "Buy everyone ৳200 kulfi-malai instead",
        delta: { wallet: -200, energy: 6, peace: 14, streetSmarts: 6 },
        outcome: "Cold kulfi-malai won the crowd for less than half the cost!",
      },
    ],
  },
  {
    id: "chain_puran_festival",
    title: "KARMA: Chawkbazar Merchant Feast!",
    location: "Chawkbazar",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The Chawkbazar merchants appreciated your fair negotiation so much they invite you as guest of honor to their annual Morog Polao feast + gift hamper!",
    choices: [
      {
        id: "attend_feast_gift",
        label: "Join the feast & bring home gourmet gifts (+৳1,500)",
        delta: { wallet: 1500, energy: 16, peace: 20 },
        outcome: "True Nawab hospitality comes back tenfold!",
      },
      {
        id: "donate_hamper",
        label: "Feast & share the hamper with local rickshaw pullers",
        delta: { energy: 14, peace: 25, streetSmarts: 6 },
        outcome: "Pure Old Dhaka heart. Unmatched mental peace.",
      },
    ],
  },

  // ============================================================================
  // EXTRA EXCLUSIVE CARDS FOR THE 5 NEW HEROES (+2 Each = 10 Cards)
  // ============================================================================
  {
    id: "excl_bcs_library",
    title: "7 AM Public Library Seat Sprint",
    location: "Shahbagh Public Library",
    phase: "mid",
    category: "work",
    exclusiveTo: "bcs",
    description:
      "The gate opens at 8 AM sharp. Fifty BCS hopefuls are poised like Olympic sprinters for the AC reading-room corner seats.",
    choices: [
      {
        id: "sprint_ac_seat",
        label: "Sprint in & lock down the AC corner seat",
        delta: { energy: -8, peace: 10, streetSmarts: 8 },
        outcome: "Eight hours of laser focus in crisp AC for ৳0.",
      },
      {
        id: "study_home_quiet",
        label: "Skip the stampede & study quietly in your room",
        delta: { energy: 6, peace: 6 },
        outcome: "Saved commute fare and kept your morning calm.",
      },
    ],
  },
  {
    id: "excl_bcs_tea_gk",
    title: "Tong-Stall Current Affairs Quiz",
    location: "Nilkhet Tea Stall",
    phase: "late",
    category: "social",
    exclusiveTo: "bcs",
    description:
      "Seniors challenge you to a rapid-fire Bangladesh Affairs quiz over tea—winner gets free dinner and ৳500 book credit!",
    choices: [
      {
        id: "crush_quiz",
        label: "Accept & sweep all 10 questions",
        delta: { wallet: 500, energy: 6, peace: 12, streetSmarts: 8 },
        outcome: "10/10! You even corrected the senior's 1972 date!",
      },
      {
        id: "just_listen",
        label: "Sip ৳15 tea & quietly absorb the trivia",
        delta: { wallet: -15, peace: 6, streetSmarts: 4 },
        outcome: "Effortless revision with zero pressure.",
      },
    ],
  },
  {
    id: "excl_doc_stethoscope",
    title: "Missing Stethoscope on Ward 4",
    location: "Medicine Ward 4",
    phase: "early",
    category: "work",
    exclusiveTo: "doctor",
    description:
      "Your prized Littmann stethoscope vanished from the nurses' station right before Professor's round!",
    choices: [
      {
        id: "search_fast",
        label: "Trace back 3 beds & check the duty tray",
        delta: { energy: -6, peace: 12, streetSmarts: 8 },
        outcome: "Found it under a patient chart just 30 seconds before round!",
      },
      {
        id: "buy_backup_steth",
        label: "Grab a ৳900 backup from Shahbagh surgical",
        delta: { wallet: -900, peace: 6 },
        outcome: "Saved the round, though your wallet felt the sting.",
      },
    ],
  },
  {
    id: "excl_doc_prof_viva",
    title: "Professor's Surprise Bedside Viva",
    location: "Hospital Ward",
    phase: "late",
    category: "work",
    exclusiveTo: "doctor",
    description:
      "The strictest Head of Medicine suddenly points at you in front of 20 students and asks for the exact differential diagnosis.",
    choices: [
      {
        id: "nail_diagnosis",
        label: "Stay calm & deliver textbook diagnosis",
        delta: { peace: 14, streetSmarts: 10 },
        outcome: "He actually nodded in approval! Rare hospital legend moment.",
      },
      {
        id: "honest_check",
        label: "Give top 2 causes & admit you'll check labs",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Honesty won respect—never bluff a senior professor.",
      },
    ],
  },
  {
    id: "excl_rider_rain_surge",
    title: "3.5x Rainstorm Surge Jackpot",
    location: "Gulshan to Uttara",
    phase: "mid",
    category: "weather",
    exclusiveTo: "rider",
    description:
      "Heavy rain triggers a massive 3.5x surge! One brave trip to Uttara pays ৳1,600 cash, but the road is slick and pouring.",
    choices: [
      {
        id: "ride_rain_surge",
        label: "Put on raincoat & grab the ৳1,600 surge!",
        delta: { wallet: 1600, energy: -14, peace: 6 },
        outcome: "Soaked boots, dry cash in your pocket. Massive shift!",
      },
      {
        id: "wait_dry_shed",
        label: "Park under flyover & sip hot cha till it clears",
        delta: { wallet: -40, energy: 8, peace: 10 },
        outcome: "Safe tires, warm tea, zero hydroplaning risk.",
      },
    ],
  },
  {
    id: "excl_rider_helmet",
    title: "Passenger Refuses Helmet",
    location: "Farmgate Checkpoint",
    phase: "late",
    category: "commute",
    exclusiveTo: "rider",
    description:
      "Your passenger refuses to wear the spare helmet ('it'll ruin my hair!') right before a known traffic sergeant checkpoint.",
    choices: [
      {
        id: "insist_helmet",
        label: "Insist politely: no helmet, no ride",
        delta: { peace: 8, streetSmarts: 8 },
        outcome: "He grumbled, wore it, and you sailed right past the sergeant!",
      },
      {
        id: "risk_fine",
        label: "Risk it & take the side lane (55% Gamble)",
        delta: { wallet: 300 },
        gamble: {
          chance: 0.55,
          smartsBonus: true,
          successDelta: { wallet: 350, peace: 4, streetSmarts: 6 },
          successOutcome: "Slipped past cleanly and got a 5-star tip!",
          failDelta: { wallet: -1000, peace: -12 },
          failOutcome: "Sergeant waved you over immediately. ৳1,000 helmet fine!",
        },
        outcome: "Checkpoint gamble!",
      },
    ],
  },
  {
    id: "excl_creator_tripod",
    title: "Tripod Snaps Mid-Livestream!",
    location: "Home Studio",
    phase: "early",
    category: "work",
    exclusiveTo: "creator",
    description:
      "Right in the middle of a 1,200-viewer Q&A live, your ring-light tripod snaps and your phone tumbles onto a pillow!",
    choices: [
      {
        id: "laugh_it_off",
        label: "Laugh it off & prop phone on a rice cooker",
        delta: { peace: 14, streetSmarts: 8 },
        outcome: "Viewers LOVED the realness—clips hit 120k views!",
      },
      {
        id: "buy_pro_rig",
        label: "End live & order a ৳1,200 metal tripod",
        delta: { wallet: -1200, peace: 6 },
        outcome: "Rock-solid studio upgrade for future brand shoots.",
      },
    ],
  },
  {
    id: "excl_creator_copyright",
    title: "Trending Audio Copyright Claim",
    location: "Creator Studio Alert",
    phase: "late",
    category: "work",
    exclusiveTo: "creator",
    description:
      "Your best Reel of the month got muted over a trending song right before a sponsor checks your analytics!",
    choices: [
      {
        id: "reedit_voiceover",
        label: "Swap in a witty Bangla voiceover fast",
        delta: { energy: -8, peace: 10, streetSmarts: 8 },
        outcome: "Voiceover version performed even better! Sponsor thrilled.",
      },
      {
        id: "license_track",
        label: "Pay ৳600 for a royalty-free music pack",
        delta: { wallet: -600, peace: 8 },
        outcome: "Clean audio library unlocked for good.",
      },
    ],
  },
  {
    id: "excl_founder_staging_db",
    title: "Intern Drops the Staging DB!",
    location: "Slack #engineering",
    phase: "early",
    category: "work",
    exclusiveTo: "founder",
    description:
      "Two hours before an investor demo, your new intern accidentally wipes the demo database. He looks ready to cry.",
    choices: [
      {
        id: "restore_calmly",
        label: "Calm him down & restore last night's backup",
        delta: { energy: -10, peace: 12, streetSmarts: 8 },
        outcome: "Demo saved in 20 minutes—and you earned a fiercely loyal engineer.",
      },
      {
        id: "fake_mock_data",
        label: "Seed fresh dummy data & wing the demo",
        delta: { energy: -6, peace: 4, streetSmarts: 6 },
        outcome: "Investors never noticed a thing. Classic startup agility.",
      },
    ],
  },
  {
    id: "excl_founder_pitch_comp",
    title: "Dhaka Startup Pitch Night",
    location: "ICT Tower, Agargaon",
    phase: "late",
    category: "work",
    exclusiveTo: "founder",
    description:
      "You're in the final 3 of a Dhaka startup pitch competition! The grand prize is ৳6,000 cash—one bold live demo decides it.",
    choices: [
      {
        id: "live_demo_gamble",
        label: "Run a live product demo on stage (65% Gamble)",
        delta: { wallet: 6000, peace: 16 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 6000, peace: 18, streetSmarts: 10 },
          successOutcome: "ZERO BUGS! Judges awarded you 1st Place & ৳6,000 cash!",
          failDelta: { wallet: 1000, peace: -10 },
          failOutcome: "WiFi hiccuped mid-demo! Took 3rd place & ৳1,000.",
        },
        outcome: "Pitch Night!",
      },
      {
        id: "recorded_video",
        label: "Play safe pre-recorded demo for 2nd place (৳2,500)",
        delta: { wallet: 2500, peace: 10 },
        outcome: "Zero demo-god disasters. Guaranteed ৳2,500 trophy!",
      },
    ],
  },
];
