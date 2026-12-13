import { GameEvent } from "@/types/game";

/**
 * Expansion Pack 5: Mega Dhaka Scams, Commute, Housing & Culture Pack
 * 40 unique cards (32 base + 8 new consequential story chains)
 * Brings total game deck to 192 unique bilingual cards & 34 story chains!
 */
export const EVENTS_PACK_5: GameEvent[] = [
  // ============================================================================
  // CATEGORY 1: DHAKA SCAMS & CYBER TRAPS (10 Base + 4 Chains)
  // ============================================================================
  {
    id: "pack5_fb_advance_scam",
    title: "Facebook Page '৳200 Advance' Hoodie",
    location: "Facebook Marketplace",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "A sponsored page offers a luxury winter jacket for ৳1,100—just send ৳250 'delivery advance' to a personal bKash number first. Comments are turned off.",
    choices: [
      {
        id: "send_fb_advance",
        label: "Send ৳1,100 full advance for 'free delivery'",
        delta: { wallet: -1100, peace: -10, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        triggersChain: { eventId: "chain_fb_page_blocked", delayDays: 2 },
        outcome: "They sent a thumbs-up emoji. Let's hope the parcel actually ships.",
      },
      {
        id: "demand_cod_only",
        label: "Insist on zero-advance Cash on Delivery",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "Page left you on 'Seen' immediately. Classic advance-fee scam dodged!",
      },
      {
        id: "expose_comment_check",
        label: "Check Page Transparency & report fraud",
        delta: { peace: 10, streetSmarts: 10 },
        requiresStreetSmarts: 65,
        freelancerAutoUnlock: true,
        triggersChain: { eventId: "chain_scam_awareness_viral", delayDays: 3 },
        outcome: "Page changed names 6 times this month! You exposed it publicly.",
      },
    ],
  },
  {
    id: "pack5_visa_ielts_fraud",
    title: "'Guaranteed Canada Visa' Agency",
    location: "Banani Side Office",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A slick consultant claims 'No IELTS needed, 100% Canada work permit'—just pay ৳4,000 cash today for 'file opening & embassy booking.'",
    choices: [
      {
        id: "pay_visa_fee",
        label: "Pay ৳4,000 hoping for a shortcut abroad",
        delta: { wallet: -4000, peace: -18, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "Fake rubber-stamped receipt. Office phone was switched off by Sunday.",
      },
      {
        id: "verify_bmet",
        label: "Ask for their official BMET license number",
        delta: { peace: 8, streetSmarts: 10 },
        outcome: "Consultant suddenly remembered an 'urgent meeting' and escorted you out.",
      },
    ],
  },
  {
    id: "pack5_fake_db_call",
    title: "Fake Police / DB 'Brother Arrested' Call",
    location: "Unknown Caller · 9 PM",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A harsh voice claims to be a DB Inspector: 'Your brother was caught in a raid! Send ৳4,500 bKash in 5 minutes or we file a case!'",
    choices: [
      {
        id: "panic_send_db",
        label: "Panic and send ৳4,500 to 'settle' it",
        delta: { wallet: -4500, peace: -20, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "Your brother was peacefully eating biryani at home. Brutal voice-scam!",
      },
      {
        id: "call_family_first",
        label: "Hang up & call your brother directly",
        delta: { peace: 8, streetSmarts: 10 },
        outcome: "He answered on ring two! Never pay a stranger over a panic call.",
      },
      {
        id: "troll_fake_inspector",
        label: "Ask for his BP number & Thana landline",
        delta: { peace: 14, streetSmarts: 12 },
        requiresStreetSmarts: 65,
        freelancerAutoUnlock: true,
        outcome: "He stammered, cursed, and killed the call in 3 seconds. Boss move!",
      },
    ],
  },
  {
    id: "pack5_qr_bkash_trap",
    title: "Swapped Restaurant QR Code Sticker",
    location: "Dhanmondi Food Court",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "You scan the counter's bKash QR to pay a ৳1,200 dinner bill—but the app shows a random personal name instead of the restaurant's merchant name!",
    choices: [
      {
        id: "pay_blindly",
        label: "Tap confirm quickly without reading name",
        delta: { wallet: -2400, peace: -14, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        outcome: "You paid a scammer's pasted sticker—and still had to pay the restaurant!",
      },
      {
        id: "alert_cashier",
        label: "Stop & show the cashier the fake QR sticker",
        delta: { wallet: -1000, peace: 12, streetSmarts: 10 },
        outcome: "Cashier peeled off the fake sticker and gave you ৳200 off in gratitude!",
      },
    ],
  },
  {
    id: "pack5_flat_advance_scam",
    title: "Too-Good-To-Be-True To-Let Flat",
    location: "Bashundhara R/A",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "A gorgeous furnished studio is listed for ৳8,000/month. The 'owner' says he's out of town and asks for ৳3,500 bKash to 'hold the keys.'",
    choices: [
      {
        id: "send_booking_money",
        label: "Send ৳3,500 fast before someone else takes it",
        delta: { wallet: -3500, peace: -18, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        triggersChain: { eventId: "chain_cyber_gd_recovery", delayDays: 4 },
        outcome: "Photos were stolen from an Airbnb in Malaysia. Number blocked you!",
      },
      {
        id: "visit_in_person",
        label: "Refuse advance—insist on seeing the flat first",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "He vanished the second you asked for the caretaker's number.",
      },
    ],
  },
  {
    id: "pack5_fake_sim_swap",
    title: "Fake Telecom 'SIM Block' KYC Call",
    location: "Phone Call",
    phase: "late",
    category: "scam",
    isDanger: true,
    description:
      "Caller claims your SIM biometric expired and will shut down in 1 hour unless you read back your NID number and a 4-digit verification code.",
    choices: [
      {
        id: "give_kyc_otp",
        label: "Read NID & code to keep your number alive",
        delta: { wallet: -3500, peace: -18, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "That code was your MFS password reset! Classic social-engineering hit.",
      },
      {
        id: "visit_customer_care",
        label: "Hang up—check official telecom app instead",
        delta: { peace: 8, streetSmarts: 8 },
        outcome: "App shows 100% verified. Clean dodge!",
      },
    ],
  },
  {
    id: "pack5_fake_charity_street",
    title: "The 'Lost Wallet' Bus-Ticket Con",
    location: "Farmgate Footpath",
    phase: "early",
    category: "scam",
    isDanger: true,
    description:
      "A neatly dressed man approaches in tears: 'Bhai, pickpockets took my wallet! Just lend me ৳800 for a Chattogram ticket, I'll bKash you tonight.'",
    choices: [
      {
        id: "give_800_cash",
        label: "Hand over ৳800 cash to help him out",
        delta: { wallet: -800, peace: -4, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        outcome: "You saw him tell the exact same story at the next bus stop 10 minutes later.",
      },
      {
        id: "offer_buy_ticket",
        label: "Offer to walk him to the ticket counter instead",
        delta: { peace: 8, streetSmarts: 10 },
        outcome: "He suddenly mumbled an excuse and speed-walked away. Pro move!",
      },
    ],
  },
  {
    id: "pack5_fake_daraz_job",
    title: "WhatsApp '৳500/hr Video-Like' Task",
    location: "WhatsApp Message",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A random recruiter pays you ৳300 for liking 3 YouTube videos—then invites you to a 'VIP Task' where depositing ৳3,000 pays back ৳4,500!",
    choices: [
      {
        id: "deposit_vip_task",
        label: "Deposit ৳3,000 since the first ৳300 was real",
        delta: { wallet: -3000, peace: -16, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        triggersChain: { eventId: "chain_task_scam_bait", delayDays: 2 },
        outcome: "Classic pig-butchering trap! Your ৳3,000 is now 'frozen' in their app.",
      },
      {
        id: "pocket_300_block",
        label: "Pocket the ৳300 bait & block them instantly!",
        delta: { wallet: 300, peace: 12, streetSmarts: 10 },
        requiresStreetSmarts: 60,
        freelancerAutoUnlock: true,
        outcome: "Free ৳300 biryani courtesy of a failed scammer! Legendary reverse-heist.",
      },
      {
        id: "block_immediately",
        label: "Don't even engage—block & report spam",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Zero risk, zero stress.",
      },
    ],
  },
  {
    id: "pack5_counterfeit_note",
    title: "Suspicious Smooth ৳1,000 Note",
    location: "Dimly Lit Grocery Shop",
    phase: "late",
    category: "scam",
    isDanger: true,
    description:
      "A busy cashier hands you a ৳1,000 note as change, but the paper feels weirdly waxy and the security thread doesn't shimmer.",
    choices: [
      {
        id: "pocket_without_check",
        label: "Pocket it fast & rush home",
        delta: { wallet: -1000, peace: -10, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        outcome: "Next morning the pharmacy rejected it on sight. Fake note!",
      },
      {
        id: "check_watermark",
        label: "Hold it up to the light & ask for ৳500 notes",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "He nervously swapped it for two crisp ৳500s without a word.",
      },
    ],
  },
  {
    id: "pack5_parking_extortion",
    title: "Fake 'Parking Slip' Hustler",
    location: "Dhanmondi Satmasjid Rd",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "You stop briefly on a public side street and a guy in a random neon vest slaps a photocopied slip demanding ৳100 'city parking fee.'",
    choices: [
      {
        id: "pay_100_slip",
        label: "Pay ৳100 to avoid an argument",
        delta: { wallet: -100, peace: -6 },
        isHaggleOrScamLoss: true,
        outcome: "He pocketed it and didn't even watch the street.",
      },
      {
        id: "call_bluff_slip",
        label: "Ask for official DNCC receipt & drive on",
        delta: { peace: 8, streetSmarts: 8 },
        outcome: "He backed off immediately. Saved ৳100 and your pride.",
      },
    ],
  },

  // 4 SCAM FOLLOW-UP CHAINS
  {
    id: "chain_fb_page_blocked",
    title: "CONSEQUENCE: Page Blocked You!",
    location: "Messenger Chat",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "The jacket page blocked you after taking your ৳1,100! You can file a quick online DNCRP consumer complaint with your bKash TrxID.",
    choices: [
      {
        id: "file_dncrp",
        label: "File DNCRP complaint with TrxID (65% Gamble)",
        delta: { wallet: 1100, peace: 10 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 1100, peace: 14, streetSmarts: 10 },
          successOutcome: "Consumer Rights called them! Full ৳1,100 refunded in 24 hours!",
          failDelta: { peace: -6, streetSmarts: 6 },
          failOutcome: "Account was a mule SIM, no refund—at least you got them flagged.",
        },
        outcome: "Justice served!",
      },
      {
        id: "move_on_lesson",
        label: "Take the L and never pay advance again",
        delta: { peace: 2, streetSmarts: 8 },
        outcome: "Permanent armor unlocked against shady Facebook pages.",
      },
    ],
  },
  {
    id: "chain_cyber_gd_recovery",
    title: "CONSEQUENCE: Cyber-Crime GD Update",
    location: "Police Cyber Desk",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The cyber-crime desk flagged the fake To-Let scammer's MFS account after multiple victims reported him! You can submit your TrxID for partial recovery.",
    choices: [
      {
        id: "submit_trxid_claim",
        label: "Submit TrxID & recover ৳2,000 from frozen fund",
        delta: { wallet: 2000, energy: -6, peace: 12, streetSmarts: 8 },
        outcome: "Got ৳2,000 back! Reporting scams actually pays off.",
      },
      {
        id: "skip_paperwork",
        label: "Skip the station visit to save Energy",
        delta: { energy: 6, peace: -4 },
        outcome: "Kept your afternoon free, kissed the cash goodbye.",
      },
    ],
  },
  {
    id: "chain_task_scam_bait",
    title: "CONSEQUENCE: 'Pay ৳5,000 to Unlock!'",
    location: "Telegram Scam Group",
    phase: "mid",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "The fake job app now claims your ৳3,000 + bonus is ready to withdraw—ONLY if you deposit another ৳5,000 'verification tax'!",
    choices: [
      {
        id: "cut_losses_now",
        label: "Cut losses immediately, screenshot & block",
        delta: { peace: 6, streetSmarts: 12 },
        outcome: "Stopped the sunk-cost trap cold. Never send good money after bad!",
      },
      {
        id: "send_5k_sunk",
        label: "Pay ৳5,000 desperate to recover your ৳3,000",
        delta: { wallet: -5000, peace: -22 },
        outcome: "They instantly asked for ৳12,000 more. Devastating sunk-cost lesson.",
      },
    ],
  },
  {
    id: "chain_scam_awareness_viral",
    title: "KARMA: Your Scam-Bust Post Went Viral!",
    location: "Facebook Feed",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your screenshot exposing the fake Facebook page hit 15,000 shares! A Dhaka tech blog wants to pay ৳1,500 to feature your scam-safety guide.",
    choices: [
      {
        id: "feature_guide",
        label: "Share your guide & collect ৳1,500!",
        delta: { wallet: 1500, peace: 16, streetSmarts: 8 },
        outcome: "Saved hundreds of Dhaka shoppers and got paid for it!",
      },
      {
        id: "keep_anonymous",
        label: "Stay anonymous & enjoy the good karma",
        delta: { peace: 14, streetSmarts: 6 },
        outcome: "Silent guardian of Dhaka's online shoppers.",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 2: COMMUTE, MRT, FLYOVER & LATE-NIGHT CHAOS (7 Base + 1 Chain)
  // ============================================================================
  {
    id: "pack5_mrt_card_lost",
    title: "Missing Rapid Pass at MRT Gate",
    location: "Mirpur 11 Metro Station",
    phase: "early",
    category: "commute",
    description:
      "You're at the turnstile with 20 commuters behind you—and your Rapid Pass isn't in your wallet! The single-journey ticket queue is massive.",
    choices: [
      {
        id: "recheck_bag_calm",
        label: "Step aside, check jacket pocket calmly",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Found it tucked behind your ID card! Caught the very next train.",
      },
      {
        id: "buy_single_ticket",
        label: "Queue for a single ticket (৳80) & rush",
        delta: { wallet: -80, energy: -8, peace: -6 },
        outcome: "Sweaty sprint up the escalator, barely beat the closing doors.",
      },
    ],
  },
  {
    id: "pack5_expressway_jam",
    title: "Elevated Expressway Exit Bottleneck",
    location: "Farmgate Ramp",
    phase: "mid",
    category: "commute",
    description:
      "You cruised from Airport in 12 minutes—only to hit a 35-minute standstill right on the Farmgate exit ramp while the Uber meter ticks up.",
    choices: [
      {
        id: "stay_ac_pay",
        label: "Stay in AC & pay the extra ৳250 wait fare",
        delta: { wallet: -250, peace: 4 },
        outcome: "Cool cabin, lighter wallet, zero dust.",
      },
      {
        id: "hop_out_walk",
        label: "Pay at the bottom & walk 10 mins fast",
        delta: { wallet: -120, energy: -8, peace: 6, streetSmarts: 6 },
        outcome: "Saved ৳130 and beat the car by fifteen minutes!",
      },
    ],
  },
  {
    id: "pack5_gabtoli_1am",
    title: "Stranded Near Gabtoli at 1 AM",
    location: "Gabtoli Bus Terminal · 1 AM",
    phase: "late",
    category: "commute",
    isDanger: true,
    description:
      "Your highway coach dropped you at 1 AM with 4% battery. A sketchy unlicensed CNG offers a cheap ride; a well-lit app cab costs ৳650.",
    choices: [
      {
        id: "book_tracked_cab",
        label: "Book tracked app cab (৳650) & share live pin",
        delta: { wallet: -650, peace: 12, streetSmarts: 8 },
        outcome: "Home safe and sound in 20 minutes. Safety always beats saving ৳300.",
      },
      {
        id: "risk_sketchy_cng",
        label: "Take the sketchy ৳250 CNG (50% Gamble)",
        delta: { wallet: -250, peace: -8 },
        gamble: {
          chance: 0.5,
          smartsBonus: true,
          successDelta: { wallet: -250, peace: -4, streetSmarts: 6 },
          successOutcome: "Tense ride, made it home safely for ৳250.",
          failDelta: { wallet: -1800, peace: -18 },
          failOutcome: "Driver stopped in a dark lane and demanded ৳1,800 'night fare'!",
        },
        outcome: "Late-night gamble!",
      },
    ],
  },
  {
    id: "pack5_badda_u_loop",
    title: "Badda Link Road U-Loop Standstill",
    location: "Merul Badda",
    phase: "mid",
    category: "commute",
    description:
      "Traffic is frozen solid at the U-loop. A local biker offers a ৳180 shortcut through narrow Badda alleys; the main road looks hopeless.",
    choices: [
      {
        id: "alley_biker_gamble",
        label: "Take the alley shortcut (65% Gamble)",
        delta: { wallet: -180, peace: 8 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: -180, peace: 10, streetSmarts: 6 },
          successOutcome: "Popped out at Gulshan 1 in 9 minutes flat! Wizardry.",
          failDelta: { wallet: -220, energy: -10, peace: -10 },
          failOutcome: "Alley was dug up by WASA! Had to backtrack in dust.",
        },
        outcome: "Badda navigation!",
      },
      {
        id: "wait_bus_podcast",
        label: "Stay on the bus (৳30) & listen to a podcast",
        delta: { wallet: -30, energy: -6, peace: 2 },
        outcome: "Slow, cheap, and surprisingly zen.",
      },
    ],
  },
  {
    id: "pack5_uttara_fog",
    title: "Dense Winter Fog on Airport Road",
    location: "Uttara Jasimuddin",
    phase: "late",
    category: "weather",
    description:
      "Thick 7 AM winter fog drops visibility to ten feet. Commute fares jump and your fingers are freezing without a jacket.",
    choices: [
      {
        id: "hot_tea_jacket",
        label: "Grab ৳30 ginger tea & ride closed CNG (৳300)",
        delta: { wallet: -330, energy: 8, peace: 10 },
        outcome: "Warm hands, cozy ride, arrived on time.",
      },
      {
        id: "brave_cold_bus",
        label: "Shiver on the local bus for ৳35",
        delta: { wallet: -35, energy: -12, peace: -6 },
        outcome: "Saved ৳295, traded away feeling in your toes.",
      },
    ],
  },
  {
    id: "pack5_mohammadpur_jam",
    title: "Bosila Bridge Rush-Hour Jam",
    location: "Mohammadpur Bosila",
    phase: "early",
    category: "commute",
    description:
      "A broken-down truck blocks half of Bosila Bridge. Rickshaws are locked bumper-to-bumper under blazing afternoon sun.",
    choices: [
      {
        id: "walk_bridge",
        label: "Pay ৳30 and brisk-walk across the bridge",
        delta: { wallet: -30, energy: -10, peace: 6, streetSmarts: 6 },
        outcome: "Sweaty brow, beat the jam by 40 minutes!",
      },
      {
        id: "wait_shade_lemon",
        label: "Drink ৳20 lebur shorbot & wait it out",
        delta: { wallet: -50, energy: 4, peace: 6 },
        outcome: "Cool lime water saved your mood while the truck moved.",
      },
    ],
  },
  {
    id: "pack5_rain_rickshaw_hood",
    title: "The Leaking Rickshaw Hood Drip",
    location: "Panthapath",
    phase: "mid",
    category: "weather",
    description:
      "Halfway through a downpour, a tiny hole in the rickshaw hood starts dripping ice-cold rainwater straight onto your neck.",
    choices: [
      {
        id: "endure_drip",
        label: "Hunch forward & endure it to save ৳200",
        delta: { wallet: -60, energy: -10, peace: -8 },
        triggersChain: { eventId: "chain_cold_flu_check", delayDays: 2 },
        outcome: "Made it home shivering. Hopefully you didn't catch a cold.",
      },
      {
        id: "switch_cng_dry",
        label: "Hop into a dry CNG at the signal (৳260)",
        delta: { wallet: -260, energy: 4, peace: 8 },
        outcome: "Dry clothes and warm toes. Zero regrets.",
      },
    ],
  },
  {
    id: "chain_cold_flu_check",
    title: "CONSEQUENCE: Monsoon Chills Hit!",
    location: "Your Bed · 8 AM",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "That leaking rickshaw drip gave you a nasty sore throat and sneezes! Time to choose recovery or stubbornness.",
    choices: [
      {
        id: "ginger_soup_rest",
        label: "Hot soup, honey-ginger cha & meds (৳320)",
        delta: { wallet: -320, energy: 14, peace: 10 },
        outcome: "Knocked the cold out in one cozy evening!",
      },
      {
        id: "ignore_sneeze",
        label: "Ignore it and commute sneezing all day",
        delta: { energy: -14, peace: -10 },
        outcome: "Everyone on the bus gave you a 5-foot radius.",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 3: HOUSING, LANDLORD POWER-TRIPS & WINDFALLS (7 Base + 2 Chains)
  // ============================================================================
  {
    id: "pack5_11pm_gate_lock",
    title: "Strict 11 PM Main Gate Lock",
    location: "Apartment Iron Gate · 11:08 PM",
    phase: "early",
    category: "housing",
    description:
      "You're 8 minutes past the building's 11 PM curfew. The sleepy guard stares through the bars waiting for either a 'tea tip' or a landlord call.",
    choices: [
      {
        id: "tip_guard_100",
        label: "Slip him ৳100 'cha-nasta' politely",
        delta: { wallet: -100, peace: 8, streetSmarts: 6 },
        outcome: "Gate swung open silently in two seconds. Smooth diplomacy.",
      },
      {
        id: "wake_landlord",
        label: "Refuse tip & ring the landlord's intercom",
        delta: { peace: -12, streetSmarts: 4 },
        outcome: "Got in for ৳0, endured a 10-minute lecture about 'decency.'",
      },
    ],
  },
  {
    id: "pack5_lift_card_fee",
    title: "Sudden 'Lift Access Card' Fee",
    location: "Building Notice Board",
    phase: "mid",
    category: "housing",
    description:
      "The flat-owners committee suddenly installs an RFID scanner in the elevator and demands ৳1,000 per tenant for a plastic keycard.",
    choices: [
      {
        id: "pay_lift_card",
        label: "Pay ৳1,000 to keep riding the elevator",
        delta: { wallet: -1000, energy: 6, peace: 4 },
        outcome: "Expensive plastic card, saved your knees from 7 floors daily.",
      },
      {
        id: "stairs_cardio",
        label: "Refuse the scam & take the stairs all month",
        delta: { energy: -14, peace: 6, streetSmarts: 6 },
        outcome: "Saved ৳1,000 and unlocked Olympic-level leg muscles.",
      },
    ],
  },
  {
    id: "pack5_sparking_switch",
    title: "Sparking Bedroom Switchboard",
    location: "Bedroom Wall",
    phase: "early",
    category: "housing",
    description:
      "Your fan switch pops with a tiny blue spark every time you flick it! Proper electrician repair is ৳500; electrical tape is ৳20.",
    choices: [
      {
        id: "fix_switch_proper",
        label: "Replace the board safely for ৳500",
        delta: { wallet: -500, peace: 10 },
        outcome: "Zero fire hazard, crisp clicky switches.",
      },
      {
        id: "tape_it_jugaad",
        label: "Slap ৳20 black tape on it & pray",
        delta: { wallet: -20, peace: -4 },
        triggersChain: { eventId: "chain_switchboard_blowout", delayDays: 3 },
        outcome: "Holds for tonight, though it still smells faintly like ozone.",
      },
    ],
  },
  {
    id: "pack5_guest_ban",
    title: "Sudden 'No Friends Visiting' Rule",
    location: "Building Lobby",
    phase: "mid",
    category: "housing",
    description:
      "The caretaker stops your college friend at the gate citing a brand-new 'no bachelor guests' rule—while your friend is holding hot biryani!",
    choices: [
      {
        id: "meet_rooftop_cafe",
        label: "Move the hangout to a nearby rooftop (৳350)",
        delta: { wallet: -350, energy: 8, peace: 14 },
        outcome: "Better breeze, zero caretaker drama, legendary biryani night.",
      },
      {
        id: "calm_landlord_call",
        label: "Call landlord politely & introduce your friend",
        delta: { energy: 6, peace: 8, streetSmarts: 8 },
        outcome: "Landlord approved once he heard it's your university classmate!",
      },
    ],
  },
  {
    id: "pack5_sublet_windfall",
    title: "WINDFALL: 5-Day Guest Sublet Offer!",
    location: "Friend's Group Chat",
    phase: "mid",
    category: "housing",
    description:
      "A trusted friend from Sylhet needs a clean desk & spare mattress for 5 days during a workshop and offers ৳2,800 cash upfront!",
    choices: [
      {
        id: "accept_sublet",
        label: "Host him & pocket ৳2,800 cash!",
        delta: { wallet: 2800, energy: -6, peace: 8 },
        outcome: "Easiest ৳2,800 of the month plus great late-night chats!",
      },
      {
        id: "keep_privacy",
        label: "Decline politely & enjoy solo peace",
        delta: { energy: 10, peace: 12 },
        outcome: "Silent room, full battery recharge.",
      },
    ],
  },
  {
    id: "pack5_deposit_refund",
    title: "WINDFALL: Old Flat Deposit Arrives!",
    location: "bKash Notification",
    phase: "late",
    category: "housing",
    description:
      "Miracle of miracles! Your previous landlord actually kept his word and just sent back your ৳2,400 utility security deposit!",
    choices: [
      {
        id: "save_deposit",
        label: "Lock the full ৳2,400 into your survival fund",
        delta: { wallet: 2400, peace: 12 },
        outcome: "Month-end runway just got a massive boost!",
      },
      {
        id: "treat_self_deposit",
        label: "Bank ৳1,900 & get a proper celebratory meal",
        delta: { wallet: 1900, energy: 12, peace: 16 },
        outcome: "Cash up, morale maxed out!",
      },
    ],
  },
  {
    id: "pack5_ac_leak",
    title: "AC Dripping Straight Onto Bed",
    location: "Bedroom",
    phase: "mid",
    category: "housing",
    description:
      "Your room's AC drain pipe clogged and starts dripping steadily onto the corner of your mattress. Servicing costs ৳650.",
    choices: [
      {
        id: "service_ac",
        label: "Get it serviced cleanly for ৳650",
        delta: { wallet: -650, energy: 8, peace: 10 },
        outcome: "Ice-cold airflow and a bone-dry bed!",
      },
      {
        id: "bucket_jugaad",
        label: "Place a plastic bucket under it & sleep",
        delta: { peace: -4 },
        triggersChain: { eventId: "chain_ac_mold", delayDays: 3 },
        outcome: "Plink... plink... plink... all night long.",
      },
    ],
  },
  {
    id: "chain_switchboard_blowout",
    title: "CONSEQUENCE: Switchboard Short-Circuit!",
    location: "Dark Bedroom",
    phase: "mid",
    category: "chain",
    isDanger: true,
    isChainOnly: true,
    description:
      "That taped switchboard finally popped with a loud BANG and tripped your whole room's breaker! Emergency night electrician wants ৳1,300.",
    choices: [
      {
        id: "pay_emergency_elec",
        label: "Pay ৳1,300 emergency repair immediately",
        delta: { wallet: -1300, peace: 4, streetSmarts: 8 },
        outcome: "Power back on. Next time, fix electrical sparks on Day 1!",
      },
      {
        id: "sleep_no_power",
        label: "Wait till morning for regular ৳600 rate",
        delta: { wallet: -600, energy: -14, peace: -10 },
        outcome: "Brutal humid night, saved ৳700.",
      },
    ],
  },
  {
    id: "chain_ac_mold",
    title: "CONSEQUENCE: Bucket Overflowed at 4 AM!",
    location: "Flooded Bedroom Floor",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    description:
      "The plastic bucket under your leaking AC overflowed overnight—soaking your rug and forcing a proper ৳900 flush anyway!",
    choices: [
      {
        id: "fix_and_mop",
        label: "Mop up & pay ৳900 for full drain cleaning",
        delta: { wallet: -900, energy: -10, peace: -6 },
        outcome: "Lesson learned: Dhaka bucket-jugaad always expires at 4 AM.",
      },
      {
        id: "turn_off_ac",
        label: "Switch off AC & rely on ceiling fan till payday",
        delta: { energy: -8, peace: -8, streetSmarts: 6 },
        outcome: "Saved ৳900, embraced authentic Dhaka humidity.",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 4: RELATIVES, ICONIC DHAKA FOOD & GEN-Z CULTURE (8 Base + 1 Chain)
  // ============================================================================
  {
    id: "pack5_bihari_camp_chap",
    title: "Bihari Camp Midnight Beef Chap",
    location: "Mohammadpur Geneva Camp",
    phase: "early",
    category: "food",
    description:
      "It's 10:30 PM and the smoky aroma of sizzling beef chap and puffy luchi pulls you in like gravity. Only ৳160 per plate!",
    choices: [
      {
        id: "eat_chap_luchi",
        label: "Feast on smoky chap & luchi (৳180)",
        delta: { wallet: -180, energy: 10, peace: 14 },
        isStreetFood: true,
        outcome: "Absolute Dhaka street-food perfection. Zero regrets!",
      },
      {
        id: "skip_home_rice",
        label: "Resist the smoke & eat plain rice at home",
        delta: { energy: 4, peace: -4 },
        outcome: "Saved ৳180, dreamed about beef chap all night.",
      },
    ],
  },
  {
    id: "pack5_khilgaon_taltola",
    title: "Khilgaon Taltola Food-Street Trap",
    location: "Khilgaon Taltola",
    phase: "mid",
    category: "food",
    description:
      "You only came to Khilgaon for one errand, yet ten neon food carts are hawking momos, cold coffee, and loaded fries right in your path.",
    choices: [
      {
        id: "momo_coffee_combo",
        label: "Grab momos & cold coffee (৳320)",
        delta: { wallet: -320, energy: 10, peace: 14 },
        outcome: "Instant serotonin boost on a chaotic Dhaka evening.",
      },
      {
        id: "just_30_tea",
        label: "Stick to one ৳30 lemon tea & escape",
        delta: { wallet: -30, peace: 4, streetSmarts: 6 },
        outcome: "Iron self-control! Wallet stayed safe.",
      },
    ],
  },
  {
    id: "pack5_concert_blackmarket",
    title: "Sold-Out Dhaka Rock Concert Ticket",
    location: "ICCB Gate · 5 PM",
    phase: "late",
    category: "scam",
    isDanger: true,
    description:
      "Your favorite Bangladeshi rock band is headlining tonight! A guy outside the gate whispers he has a spare pass for ৳1,200 cash.",
    choices: [
      {
        id: "buy_scalper_ticket",
        label: "Risk ৳1,200 on the gate pass (55% Gamble)",
        delta: { wallet: -1200, peace: 16 },
        gamble: {
          chance: 0.55,
          smartsBonus: true,
          successDelta: { wallet: -1200, energy: 8, peace: 24 },
          successOutcome: "IT SCANNED GREEN! Best mosh pit & live chorus of the year!",
          failDelta: { wallet: -1200, peace: -16 },
          failOutcome: "Barcode already used! Security waved you away while the scalper vanished.",
        },
        outcome: "Concert gate gamble!",
      },
      {
        id: "skip_watch_clips",
        label: "Skip the scalper & watch clips at home",
        delta: { energy: 8, peace: 2, streetSmarts: 6 },
        outcome: "Saved ৳1,200 and avoided fake-ticket heartbreak.",
      },
    ],
  },
  {
    id: "pack5_eid_salami_ambush",
    title: "Little Cousins' Treat Ambush",
    location: "Family Dawat",
    phase: "late",
    category: "social",
    description:
      "Six younger cousins surround you chanting 'Bhaiya / Apu ice-cream treat!' while all the elders watch smiling.",
    choices: [
      {
        id: "buy_choco_bars",
        label: "Buy everyone ৳40 ice-creams (৳280)",
        delta: { wallet: -280, peace: 16 },
        outcome: "Instant hero of the entire family for under ৳300!",
      },
      {
        id: "give_crisp_notes",
        label: "Hand out crisp ৳100 notes like a boss (৳600)",
        delta: { wallet: -600, peace: 20 },
        outcome: "Legendary status achieved. Wallet gently wept.",
      },
    ],
  },
  {
    id: "pack5_thrift_bongo",
    title: "Dhaka Thrift Jacket Treasure Hunt",
    location: "New Market / Mirpur Thrift",
    phase: "early",
    category: "social",
    description:
      "Deep in a thrift pile you spot a mint vintage denim jacket for ৳550. You could wear it—or flip it on an Instagram thrift page!",
    choices: [
      {
        id: "flip_thrift_gamble",
        label: "Buy & flip online (65% Gamble for ৳1,800)",
        delta: { wallet: 1200, peace: 10 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 1350, peace: 12, streetSmarts: 8 },
          successOutcome: "Sold in 4 hours for ৳1,900! Pure ৳1,350 Dhaka thrift profit!",
          failDelta: { wallet: -550, peace: 6 },
          failOutcome: "Nobody bit online—at least you got a fire jacket for ৳550.",
        },
        outcome: "Thrift flip!",
      },
      {
        id: "haggle_keep",
        label: "Haggle down to ৳350 & rock it yourself",
        delta: { wallet: -350, peace: 10, streetSmarts: 6 },
        outcome: "Instant street-style upgrade on a student budget.",
      },
    ],
  },
  {
    id: "pack5_cafe_reel_drama",
    title: "Café 'Minimum Order' Standoff",
    location: "Dhanmondi 27 Café",
    phase: "mid",
    category: "social",
    description:
      "You've been working on one ৳280 coffee for 3 hours. The waiter politely hints you need another ৳400 order to keep the table.",
    choices: [
      {
        id: "order_brownie",
        label: "Order a ৳400 brownie & finish your work",
        delta: { wallet: -400, energy: 8, peace: 8 },
        outcome: "Warm chocolate brownie powered your final sprint.",
      },
      {
        id: "pack_up_gracefully",
        label: "Thank him & finish at home on hotspot",
        delta: { peace: 4, streetSmarts: 6 },
        outcome: "Saved ৳400 with zero awkwardness.",
      },
    ],
  },
  {
    id: "pack5_tehari_ghar",
    title: "Narinda Midnight Tehari Detour",
    location: "Old Dhaka",
    phase: "late",
    category: "food",
    description:
      "After a long week, friends offer a bike ride to Old Dhaka for steaming mustard-oil tehari and borhani at 11:30 PM.",
    choices: [
      {
        id: "go_tehari_ghar",
        label: "Go for the ৳280 plate & borhani",
        delta: { wallet: -280, energy: 12, peace: 16 },
        isStreetFood: true,
        outcome: "Old Dhaka spice healed two weeks of traffic trauma.",
      },
      {
        id: "sleep_early_win",
        label: "Pass and lock in 9 hours of deep sleep",
        delta: { energy: 16, peace: 6 },
        outcome: "Woke up feeling superhuman.",
      },
    ],
  },
  {
    id: "pack5_relative_job_advice",
    title: "Uncle's 'Join Govt Bank' Lecture",
    location: "Family Tea Table",
    phase: "early",
    category: "social",
    description:
      "Your uncle spends 25 minutes lecturing that your career isn't 'stable' and you should apply to government banks immediately.",
    choices: [
      {
        id: "listen_respectfully",
        label: "Listen calmly & ask about his banking friends",
        delta: { peace: -6, streetSmarts: 8 },
        triggersChain: { eventId: "chain_uncle_referral", delayDays: 4 },
        outcome: "Turns out he actually has useful contacts under all that lecturing!",
      },
      {
        id: "politely_excuse",
        label: "Smile, finish your singara & slip away",
        delta: { energy: 4, peace: 6 },
        outcome: "Protected your sanity with minimal family friction.",
      },
    ],
  },
  {
    id: "chain_uncle_referral",
    title: "KARMA: Uncle Sent a Paid Project!",
    location: "WhatsApp Message",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The uncle whose lecture you listened to politely just connected you with his bank colleague who needs a quick 3-hour presentation & report fix for ৳3,000!",
    choices: [
      {
        id: "take_uncle_gig",
        label: "Deliver it cleanly & collect ৳3,000!",
        delta: { wallet: 3000, energy: -8, peace: 14 },
        outcome: "Patience at family tea just paid ৳1,000/hour!",
      },
      {
        id: "discount_build_rep",
        label: "Do it for ৳2,200 & earn a loyal family ally",
        delta: { wallet: 2200, peace: 18, streetSmarts: 6 },
        outcome: "Now Uncle brags about YOU at every family dinner!",
      },
    ],
  },

  // ============================================================================
  // CATEGORY 5: DHAKA EMI & CREDIT CARD TRAPS (10 Cards: 7 Base + 3 Chains)
  // ============================================================================
  {
    id: "pack5_emi_iphone_bashundhara",
    title: "Bashundhara City '0% EMI' iPhone Pitch",
    location: "Bashundhara City Level 5",
    phase: "early",
    category: "social",
    description:
      "A shiny showroom rep smiles: 'Bhai, take the new flagship phone on 12-month 0% EMI—only ৳11,500/month!' Your 3-year-old phone still works fine.",
    choices: [
      {
        id: "swipe_emi_iphone",
        label: "Swipe card & pay ৳1,800 processing fee",
        delta: { wallet: -1800, peace: 14 },
        triggersChain: { eventId: "chain_emi_billing_shock", delayDays: 4 },
        outcome: "Mirror selfie looks elite. Your future bank statement does not.",
      },
      {
        id: "walk_out_android",
        label: "Walk out & keep your trusty old phone",
        delta: { peace: -2, streetSmarts: 8 },
        outcome: "Zero EMI anxiety. The salesman watches your freedom walk away.",
      },
      {
        id: "expose_hidden_emi_fee",
        label: "Spot the hidden 1.5% card fee & walk",
        delta: { peace: 8, streetSmarts: 10 },
        requiresStreetSmarts: 60,
        outcome: "Turns out '0% EMI' had a ৳3,200 hidden card surcharge!",
      },
    ],
  },
  {
    id: "pack5_emi_friend_card_favor",
    title: "Friend Wants Laptop on YOUR Card EMI",
    location: "Dhanmondi Tea Stall",
    phase: "early",
    category: "social",
    isDanger: true,
    description:
      "Your close friend begs to buy a ৳65,000 gaming laptop on YOUR credit card EMI. 'Bhai, I swear I'll bKash you on the 1st of every month!'",
    choices: [
      {
        id: "swipe_for_friend",
        label: "Trust friendship & swipe your card",
        delta: { peace: 10 },
        triggersChain: { eventId: "chain_emi_friend_ghosted", delayDays: 4 },
        outcome: "He hugs you like a brother. The bank only knows YOUR name.",
      },
      {
        id: "say_limit_maxed",
        label: "Politely lie that your card limit is full",
        delta: { peace: -4, streetSmarts: 8 },
        outcome: "Awkward 5-minute silence, followed by 12 months of peaceful sleep.",
      },
      {
        id: "demand_two_month_advance",
        label: "Ask for 2 months' advance cash first",
        delta: { wallet: 2500, peace: 2, streetSmarts: 10 },
        requiresStreetSmarts: 65,
        outcome: "He magically decides he'll wait till next month. Smart boundary!",
      },
    ],
  },
  {
    id: "pack5_emi_credit_min_due",
    title: "Credit Card 'Minimum Due' Trap",
    location: "Banking App Notification",
    phase: "mid",
    category: "housing",
    isDanger: true,
    description:
      "Your credit card bill drops: Total Due ৳18,000, but Minimum Due is only ৳1,800! Payday is still 10 days away.",
    choices: [
      {
        id: "pay_only_min_due",
        label: "Pay just ৳1,800 Minimum Due for now",
        delta: { wallet: -1800, peace: 6 },
        triggersChain: { eventId: "chain_emi_interest_snowball", delayDays: 3 },
        outcome: "Saved cash today—but you just woke up the 27% interest monster.",
      },
      {
        id: "pay_heavy_chunk",
        label: "Pay a painful ৳6,500 chunk right now",
        delta: { wallet: -6500, peace: -4, streetSmarts: 8 },
        outcome: "Wallet stings, but you crushed the revolving interest trap.",
      },
      {
        id: "convert_bank_emi",
        label: "Call bank & convert to clean 6-month EMI (৳2,800)",
        delta: { wallet: -2800, peace: 6, streetSmarts: 8 },
        requiresStreetSmarts: 55,
        outcome: "Locked a manageable installment without getting shredded by interest.",
      },
    ],
  },
  {
    id: "pack5_emi_ac_heatwave",
    title: "41°C Heatwave 'Zero-Downpayment' AC EMI",
    location: "Mirpur Electronics Showroom",
    phase: "mid",
    category: "weather",
    description:
      "Your room feels like a tandoor oven at 41°C. The showroom downstairs offers a 1.5-ton AC on Zero-Downpayment EMI—just ৳2,200 installation today!",
    choices: [
      {
        id: "sign_ac_emi",
        label: "Sign the AC EMI & sleep like royalty (৳2,200)",
        delta: { wallet: -2200, energy: 20, peace: 16 },
        triggersChain: { eventId: "chain_emi_billing_shock", delayDays: 3 },
        outcome: "18°C arctic bliss! Both the EMI and DESCO meter will speak soon.",
      },
      {
        id: "buy_rechargeable_fan",
        label: "Buy a ৳1,200 rechargeable table fan in cash",
        delta: { wallet: -1200, energy: 8, peace: 4 },
        outcome: "Not arctic, but survives load-shedding with zero monthly kisti.",
      },
      {
        id: "wet_towel_endure",
        label: "Cold shower + wet towel on forehead (৳0)",
        delta: { energy: -6, peace: -4, streetSmarts: 4 },
        outcome: "Old-school Dhaka grit. Wallet stays untouched.",
      },
    ],
  },
  {
    id: "pack5_emi_bike_kisti",
    title: "Motorcycle Monthly Kisti (EMI) Deadline",
    location: "SMS Alert · 5 PM Cutoff",
    phase: "mid",
    category: "commute",
    archetypeBias: "rider",
    description:
      "Showroom SMS buzzes: 'Your monthly bike EMI of ৳4,200 is due by 5 PM today! Late payment adds ৳1,500 fine & recovery call.'",
    choices: [
      {
        id: "pay_bike_kisti_ontime",
        label: "Clear the ৳4,200 kisti on time",
        delta: { wallet: -4200, peace: 8, streetSmarts: 4 },
        outcome: "Receipt SMS arrives. Zero late fines, zero awkward calls.",
      },
      {
        id: "overtime_split_kisti",
        label: "Grind extra night shifts to offset half (-৳2,100)",
        delta: { wallet: -2100, energy: -14, peace: -4, streetSmarts: 6 },
        outcome: "Exhausting night hustle, but you cut the wallet hit in half!",
      },
      {
        id: "miss_kisti_eat_fine",
        label: "Delay & eat the ৳1,500 late fee",
        delta: { wallet: -1500, peace: -12 },
        outcome: "Late fee slapped and the recovery desk now knows your ringtone.",
      },
    ],
  },
  {
    id: "pack5_emi_fake_card_upgrade",
    title: "Fake Bank '0% EMI & Limit Upgrade' Call",
    location: "Unknown 018 Caller",
    phase: "late",
    category: "scam",
    isDanger: true,
    description:
      "A smooth caller from 'Head Office Card Division' offers to double your credit limit & waive all EMI fees—just read out the 6-digit OTP!",
    choices: [
      {
        id: "share_card_otp",
        label: "Read the 6-digit OTP for the free upgrade",
        delta: { wallet: -5500, peace: -18, streetSmarts: 10 },
        isHaggleOrScamLoss: true,
        outcome: "৳5,500 vanished into an online wallet in 8 seconds! Classic OTP con.",
      },
      {
        id: "hangup_call_back",
        label: "Hang up & call the number on your card",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "Real bank confirms it was a scam. Card stays 100% safe!",
      },
      {
        id: "troll_fake_card_officer",
        label: "Feed him fake OTPs for 10 minutes",
        delta: { peace: 12, streetSmarts: 10 },
        requiresStreetSmarts: 60,
        freelancerAutoUnlock: true,
        outcome: "He rage-hung-up after '4-2-0-6-9-0' failed three times!",
      },
    ],
  },
  {
    id: "pack5_emi_midnight_bnpl",
    title: "11:59 PM '0% EMI' Flash Sale Temptation",
    location: "Online Shopping App",
    phase: "early",
    category: "work",
    description:
      "Midnight flash sale! An ergonomic chair & air fryer bundle is on 6-month 0% EMI—only ৳1,600/month. Countdown timer has 90 seconds left!",
    choices: [
      {
        id: "checkout_bnpl_emi",
        label: "Grab the 6-month EMI bundle (৳1,600 now)",
        delta: { wallet: -1600, energy: 10, peace: 10 },
        outcome: "Back pain relieved and crispy fries unlocked—just remember next month!",
      },
      {
        id: "close_app_sleep",
        label: "Close the app & sleep on it (৳0)",
        delta: { energy: 6, peace: 4, streetSmarts: 6 },
        outcome: "By morning you forgot you even wanted an air fryer. ৳1,600 saved!",
      },
      {
        id: "buy_cash_cushion",
        label: "Skip EMI—buy just a ৳650 back cushion in cash",
        delta: { wallet: -650, energy: 6, peace: 4 },
        outcome: "Smart compromise: comfy back, zero monthly installments.",
      },
    ],
  },
  {
    id: "chain_emi_billing_shock",
    title: "CONSEQUENCE: First EMI Auto-Debit Hits!",
    location: "Bank SMS · 9:02 AM",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    isDanger: true,
    description:
      "Your 0% EMI honeymoon is over! Bank SMS chimes: First monthly installment + VAT + hidden processing fee just auto-debited!",
    choices: [
      {
        id: "absorb_emi_debit",
        label: "Swallow the ৳3,800 EMI auto-debit",
        delta: { wallet: -3800, peace: -10, streetSmarts: 6 },
        outcome: "That shiny EMI purchase suddenly feels way heavier.",
      },
      {
        id: "cut_food_offset_emi",
        label: "Eat plain dal-bhaat all week to offset (-৳2,400)",
        delta: { wallet: -2400, energy: -10, peace: -6, streetSmarts: 6 },
        outcome: "Survived the EMI bill on sheer discipline and mashed potato.",
      },
    ],
  },
  {
    id: "chain_emi_friend_ghosted",
    title: "CONSEQUENCE: Friend Ghosted Your EMI!",
    location: "Messenger · 'Delivered'",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    isDanger: true,
    description:
      "The laptop EMI due date is tomorrow! Your 'brother-for-life' switched off his SIM and hasn't opened your Messenger texts in 4 days.",
    choices: [
      {
        id: "pay_friend_emi_self",
        label: "Pay his ৳4,500 EMI yourself to save your CIB",
        delta: { wallet: -4500, peace: -14, streetSmarts: 10 },
        outcome: "Expensive life lesson: never lend your credit card limit.",
      },
      {
        id: "confront_friend_mess",
        label: "Show up at his mess & recover half (-৳2,200)",
        delta: { wallet: -2200, energy: -10, peace: -6, streetSmarts: 10 },
        outcome: "Awkward showdown, but you walked out with half the cash!",
      },
    ],
  },
  {
    id: "chain_emi_interest_snowball",
    title: "CONSEQUENCE: 27% Interest Snowball!",
    location: "Credit Card Statement",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    isDanger: true,
    description:
      "Because you paid only the Minimum Due, the bank charged 27% annual interest + VAT on the ENTIRE original bill!",
    choices: [
      {
        id: "clear_interest_hit",
        label: "Pay ৳4,800 now & swear off Minimum Due",
        delta: { wallet: -4800, peace: -12, streetSmarts: 12 },
        outcome: "Painful financial education—you will never fall for Minimum Due again.",
      },
      {
        id: "borrow_colleague_clear",
        label: "Borrow from a trusted colleague to stop interest (-৳3,200)",
        delta: { wallet: -3200, peace: -14, streetSmarts: 8 },
        outcome: "Stopped the bank's compounding bleed before it doubled.",
      },
    ],
  },

  // ============================================================================
  // EXCLUSIVE CARDS FOR NEW SECRET HEROES (EXPAT + FOOD VLOGGER — 6 Cards)
  // ============================================================================
  {
    id: "expat_airport_taxi_quote",
    title: "Hazrat Shahjalal 'Foreigner Fare'",
    location: "Airport Arrival Gate",
    phase: "early",
    category: "commute",
    exclusiveTo: "expat",
    description:
      "You spoke one English sentence and the airport taxi driver's eyes lit up: 'Sir, Uttara to Gulshan ৳4,500 fixed—VIP AC car!'",
    choices: [
      {
        id: "pay_expat_taxi",
        label: "Too jet-lagged—pay ৳4,500 & collapse",
        delta: { wallet: -4500, energy: 8, peace: 4, streetSmarts: 6 },
        outcome: "Driver bought his whole family kacchi tonight.",
      },
      {
        id: "book_uber_airport",
        label: "Open ride-share app for ৳850 instead",
        delta: { wallet: -850, energy: -4, peace: 8, streetSmarts: 12 },
        outcome: "Welcome back to Dhaka! You just unlocked your first street-smarts badge.",
      },
    ],
  },
  {
    id: "expat_relatives_chocolate_tax",
    title: "Suitcase Full of Duty-Free Chocolates",
    location: "Gulshan Family Gathering",
    phase: "mid",
    category: "social",
    exclusiveTo: "expat",
    description:
      "Eighteen relatives show up expecting Toblerone, perfumes, and iPhones from your suitcase. You only packed two boxes of chocolates!",
    choices: [
      {
        id: "buy_gulshan_gifts",
        label: "Emergency Unimart gift run (৳4,200)",
        delta: { wallet: -4200, peace: 14 },
        outcome: "Every auntie left smiling. Nobody noticed the local barcode!",
      },
      {
        id: "share_chocolates_laugh",
        label: "Split the 2 boxes & laugh off the drama",
        delta: { peace: -6, streetSmarts: 10 },
        outcome: "Three cousins sighed loudly, but your wallet survived!",
      },
    ],
  },
  {
    id: "expat_dhaka_tap_water",
    title: "The Street Fuchka Immunity Test",
    location: "TSC / Dhanmondi Lake",
    phase: "late",
    category: "food",
    exclusiveTo: "expat",
    description:
      "Your Dhaka friends dare you to eat roadside fuchka with full tamarind tok. 'Come on, bro, you've been abroad 4 years—prove you're still Deshi!'",
    choices: [
      {
        id: "eat_full_tok",
        label: "Eat the whole plate with extra tok! (৳100)",
        delta: { wallet: -100, energy: -16, peace: 18, streetSmarts: 10 },
        isStreetFood: true,
        outcome: "Heavenly taste! Stomach filed a formal protest at 3 AM.",
      },
      {
        id: "bottled_water_fuchka",
        label: "Ask for mineral-water tok politely (৳150)",
        delta: { wallet: -150, energy: 6, peace: 8, streetSmarts: 6 },
        outcome: "Friends roasted you mercilessly, but your stomach thanked you.",
      },
    ],
  },
  {
    id: "vlogger_viral_kacchi_review",
    title: "Honest Review vs. Paid Kacchi Hype",
    location: "Nazirabazar Flagship Restaurant",
    phase: "early",
    category: "food",
    exclusiveTo: "vlogger",
    description:
      "A famous kacchi owner slides ৳5,000 across the table: 'Apu, say our mutton melts in the mouth!'—but the meat is literally rubbery.",
    choices: [
      {
        id: "take_paid_kacchi",
        label: "Take ৳5,000 & hype it on Reels",
        delta: { wallet: 5000, peace: -10, streetSmarts: 4 },
        outcome: "Cash secured, though comments are full of 'Paid review!'",
      },
      {
        id: "post_honest_roast",
        label: "Refuse cash & drop a brutally honest review",
        delta: { wallet: 1500, peace: 16, streetSmarts: 10 },
        outcome: "500K organic views overnight! Ad revenue & audience trust skyrocketed!",
      },
    ],
  },
  {
    id: "vlogger_midnight_mama_tea",
    title: "Hidden Gem 2 AM Malai Cha Discovery",
    location: "Tantibazar Alley",
    phase: "mid",
    category: "food",
    exclusiveTo: "vlogger",
    description:
      "You discover an 80-year-old tea stall serving charcoal-smoked Malai Cha for ৳30. One viral reel will bring 200 influencers here tomorrow!",
    choices: [
      {
        id: "feature_mama_respectfully",
        label: "Film a warm story & tip Mama ৳500",
        delta: { wallet: -500, energy: 14, peace: 20, streetSmarts: 8 },
        outcome: "Heartwarming viral video! Mama's business tripled overnight!",
      },
      {
        id: "keep_secret_spot",
        label: "Sip in peace & keep the gem secret (৳60)",
        delta: { wallet: -60, energy: 12, peace: 14 },
        outcome: "Best quiet cup of cha in all of Dhaka. Priceless.",
      },
    ],
  },
  {
    id: "vlogger_copyright_strike_scare",
    title: "Rival Vlogger's Fake Copyright Strike",
    location: "YouTube Studio Alert",
    phase: "late",
    category: "work",
    exclusiveTo: "vlogger",
    description:
      "A jealous rival channel slapped a bogus copyright claim on your 1M-view Puran Dhaka street-food vlog right before payout day!",
    choices: [
      {
        id: "file_counter_notice",
        label: "Submit raw camera footage & win dispute",
        delta: { wallet: 3800, energy: -8, peace: 14, streetSmarts: 10 },
        outcome: "Claim dismissed in 24 hours! Full ৳3,800 ad payout landed!",
      },
      {
        id: "reedit_reupload",
        label: "Trim the clip & re-upload cleanly",
        delta: { wallet: 1600, energy: -10, peace: 4 },
        outcome: "Lost some momentum, but kept the channel strike-free.",
      },
    ],
  },
];
