import { GameEvent } from "@/types/game";

/**
 * Expansion Pack 3: Character-Specific Stories & Consequential Arcs
 * 20 unique events (3 base + 1 dedicated story chain for each of the 5 new heroes)
 * Brings total game deck to 122 unique cards & 22 story chains!
 */
export const EVENTS_PACK_3: GameEvent[] = [
  // ============================================================================
  // SAJJAD — THE BCS ASPIRANT (4 Cards)
  // ============================================================================
  {
    id: "char_bcs_nilkhet_guides",
    title: "Nilkhet BCS Digest Frenzy",
    location: "Nilkhet Book Market",
    phase: "early",
    category: "work",
    archetypeBias: "bcs",
    description:
      "A senior swears the new 900-page '47th BCS Super Digest' has 80% common questions. It costs ৳650, or you can split a photocopy with a study buddy.",
    choices: [
      {
        id: "buy_digest_grind",
        label: "Buy it & grind 14 hours for mock test",
        delta: { wallet: -650, energy: -14, streetSmarts: 10 },
        triggersChain: { eventId: "chain_bcs_mock_rank", delayDays: 4 },
        outcome: "Highlighted 300 pages in neon yellow. Ready for the coaching mock!",
      },
      {
        id: "split_photocopy",
        label: "Split a ৳220 photocopy & save cash",
        delta: { wallet: -220, energy: -6, peace: 4, streetSmarts: 6 },
        outcome: "Budget intact, slightly blurry maps, solid notes.",
      },
    ],
  },
  {
    id: "char_bcs_viva_coaching",
    title: "The 'Guaranteed Viva' Coaching Pitch",
    location: "Farmgate Coaching Hub",
    phase: "mid",
    category: "scam",
    isDanger: true,
    archetypeBias: "bcs",
    description:
      "A flashy coaching banner promises '100% Cadre Suggestion Sheet' for ৳2,500 cash today. Three nervous students are already lining up.",
    choices: [
      {
        id: "pay_coaching",
        label: "Pay ৳2,500 out of exam anxiety",
        delta: { wallet: -2500, peace: -14, streetSmarts: 6 },
        isHaggleOrScamLoss: true,
        outcome: "The 'secret sheet' was just Wikipedia printed in Arial 14.",
      },
      {
        id: "trust_prep",
        label: "Skip the hype & stick to past papers",
        delta: { peace: 8, streetSmarts: 8 },
        outcome: "Saved ৳2,500 and stayed sharper than the entire coaching batch.",
      },
    ],
  },
  {
    id: "char_bcs_relatives_cadre",
    title: "'BCS Result Koto Dur?' Ambush",
    location: "Chacha's Drawing Room",
    phase: "late",
    category: "social",
    archetypeBias: "bcs",
    description:
      "At a family gathering, three uncles corner you asking why you haven't landed Admin Cadre yet while comparing you to a cousin in a bank.",
    choices: [
      {
        id: "recite_gk",
        label: "Drop obscure Constitution articles till they stop",
        delta: { peace: 12, streetSmarts: 8 },
        requiresStreetSmarts: 70,
        outcome: "By Article 118, all three uncles quietly retreated to the dining table.",
      },
      {
        id: "smile_endure",
        label: "Smile politely & sip lukewarm tea",
        delta: { peace: -10 },
        outcome: "Zero conflict, heavy emotional damage.",
      },
    ],
  },
  {
    id: "chain_bcs_mock_rank",
    title: "CONSEQUENCE: Top 5 in BCS Mock Test!",
    location: "Farmgate Notice Board",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "Your 14-hour Nilkhet grind paid off! You ranked #3 out of 400 students—the coaching center offers a ৳3,000 scholarship OR a paid tutoring shift.",
    choices: [
      {
        id: "take_scholarship",
        label: "Claim the ৳3,000 merit prize proudly",
        delta: { wallet: 3000, peace: 16, streetSmarts: 6 },
        outcome: "Cash in hand and confidence through the roof!",
      },
      {
        id: "tutor_batch",
        label: "Take prize + teach a GK batch (৳4,500 total)",
        delta: { wallet: 4500, energy: -12, peace: 10 },
        outcome: "Tired voice, fat wallet, instant Farmgate celebrity.",
      },
    ],
  },

  // ============================================================================
  // DR. MIM — THE INTERN DOCTOR (4 Cards)
  // ============================================================================
  {
    id: "char_doc_ward_shift",
    title: "36-Hour Emergency Ward Double Shift",
    location: "Hospital Emergency Ward",
    phase: "early",
    category: "work",
    archetypeBias: "doctor",
    description:
      "Your co-intern fell sick right before night duty. The ward is packed with monsoon fever patients and the senior registrar looks desperate.",
    choices: [
      {
        id: "cover_ward",
        label: "Drink black tea & cover the night ward",
        delta: { wallet: 1200, energy: -18, peace: 10 },
        triggersChain: { eventId: "chain_doctor_grateful_patient", delayDays: 4 },
        outcome: "Saved three critical cases before dawn. Exhausted, yet proud.",
      },
      {
        id: "split_shift",
        label: "Coordinate a 6-hour split with seniors",
        delta: { energy: -6, peace: 6, streetSmarts: 6 },
        outcome: "Smart triage kept everyone standing without burning out.",
      },
    ],
  },
  {
    id: "char_doc_canteen_2am",
    title: "2 AM Hospital Canteen Run",
    location: "Medical Canteen",
    phase: "mid",
    category: "food",
    archetypeBias: "doctor",
    description:
      "Between rounds at 2 AM, you're starving. The canteen mama has lukewarm khichuri & egg for ৳70, or you can order hot delivery for ৳420.",
    choices: [
      {
        id: "canteen_khichuri",
        label: "Grab ৳70 canteen khichuri & malai cha",
        delta: { wallet: -70, energy: 12, peace: 8 },
        isStreetFood: true,
        outcome: "Pure intern fuel. Back on the ward in ten minutes flat.",
      },
      {
        id: "order_hot_meal",
        label: "Order a proper ৳420 hot meal",
        delta: { wallet: -420, energy: 18, peace: 12 },
        outcome: "Hot soup and rice feel like a five-star spa at 2 AM.",
      },
    ],
  },
  {
    id: "char_doc_night_chamber",
    title: "Private Clinic Night-Duty Offer",
    location: "Panthapath Clinic",
    phase: "late",
    category: "work",
    archetypeBias: "doctor",
    description:
      "A Panthapath clinic needs an emergency medical officer tonight for ৳3,500 cash—great money, brutal hit to your remaining Energy.",
    choices: [
      {
        id: "take_night_duty",
        label: "Take the night shift for ৳3,500 cash",
        delta: { wallet: 3500, energy: -20, peace: -4 },
        outcome: "Wallet topped up for the month, eyes barely staying open.",
      },
      {
        id: "rest_home",
        label: "Decline & sleep 10 uninterrupted hours",
        delta: { energy: 22, peace: 12 },
        outcome: "You finally feel human again.",
      },
    ],
  },
  {
    id: "chain_doctor_grateful_patient",
    title: "KARMA: Patient's Family Returns!",
    location: "Hospital Corridor",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The family of the patient you stabilized during your 36-hour shift brings a huge box of homemade Old Dhaka tehari AND recommends you for a paid clinic slot!",
    choices: [
      {
        id: "accept_tehari_slot",
        label: "Accept the tehari & weekend clinic slot (+৳3,000)",
        delta: { wallet: 3000, energy: 16, peace: 20 },
        outcome: "Homemade tehari and genuine gratitude—why you became a doctor.",
      },
      {
        id: "share_nurses",
        label: "Share the tehari with ward nurses & staff",
        delta: { energy: 14, peace: 24, streetSmarts: 6 },
        outcome: "Best morale boost on the entire floor all month!",
      },
    ],
  },

  // ============================================================================
  // KAMAL — THE RIDE-SHARE HUSTLER (4 Cards)
  // ============================================================================
  {
    id: "char_rider_vip_airport",
    title: "Airport Rush: '25 Mins or Miss Flight!'",
    location: "Mirpur 10 to HSIA",
    phase: "early",
    category: "commute",
    archetypeBias: "rider",
    description:
      "A panicked businessman promises a ৳1,500 bonus if you weave him through Kalshi back-alleys to Dhaka Airport in 25 minutes.",
    choices: [
      {
        id: "take_shortcuts",
        label: "Hit secret Kalshi alleys (70% Gamble)",
        delta: { wallet: 1500, energy: -10, peace: 10 },
        triggersChain: { eventId: "chain_rider_regular_client", delayDays: 4 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: 1800, energy: -8, peace: 12, streetSmarts: 8 },
          successOutcome: "Reached Terminal 1 with 4 minutes to spare! ৳1,800 cash tip!",
          failDelta: { wallet: 300, energy: -14, peace: -10 },
          failOutcome: "Blocked by a wedding procession in the alley. Base fare only.",
        },
        outcome: "Legendary Dhaka navigation!",
      },
      {
        id: "main_road_safe",
        label: "Stick to main road safely for ৳550",
        delta: { wallet: 550, energy: -4, peace: 4 },
        outcome: "Safe ride, steady cash, zero tickets.",
      },
    ],
  },
  {
    id: "char_rider_fuel_queue",
    title: "1-Hour Octane Pump Queue",
    location: "Mohakhali Filling Station",
    phase: "mid",
    category: "commute",
    archetypeBias: "rider",
    description:
      "Your tank is blinking red and the octane line wraps around the block right during peak surge hour.",
    choices: [
      {
        id: "wait_full_tank",
        label: "Wait it out & fill a full tank (৳700)",
        delta: { wallet: -700, energy: -8, peace: 6 },
        outcome: "Full tank secured for the next 5 days of hustling.",
      },
      {
        id: "roadside_bottle",
        label: "Buy 1L roadside bottle to catch surge (৳200)",
        delta: { wallet: 600, energy: -6, streetSmarts: 6 },
        outcome: "Back on the road in 3 minutes and caught a 2.5x Banani surge!",
      },
    ],
  },
  {
    id: "char_rider_clutch_snap",
    title: "Clutch Cable Snaps on Flyover",
    location: "Mohakhali Flyover",
    phase: "late",
    category: "commute",
    archetypeBias: "rider",
    description:
      "Your bike's clutch cable snaps mid-ride! A roadside mechanic offers a quick ৳450 fix; genuine service center costs ৳1,100.",
    choices: [
      {
        id: "roadside_jugaad",
        label: "Get the ৳450 roadside jugaad fix",
        delta: { wallet: -450, energy: -6, streetSmarts: 8 },
        outcome: "Back riding in 12 minutes. Dhaka mechanics are wizards.",
      },
      {
        id: "genuine_service",
        label: "Full genuine replacement & tune-up (৳1,100)",
        delta: { wallet: -1100, energy: 6, peace: 10 },
        outcome: "Bike runs silky smooth like day one.",
      },
    ],
  },
  {
    id: "chain_rider_regular_client",
    title: "KARMA: VIP Wants Daily Office Drops!",
    location: "WhatsApp Message",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The businessman you rushed to the airport is back in Dhaka and offers ৳3,500 upfront for guaranteed morning drops all week—zero app commission!",
    choices: [
      {
        id: "accept_vip_contract",
        label: "Lock in the ৳3,500 direct contract!",
        delta: { wallet: 3500, energy: -8, peace: 14 },
        outcome: "Zero 25% app cut! Pure profit and a loyal VIP client.",
      },
      {
        id: "ask_fuel_bonus",
        label: "Negotiate ৳4,000 including fuel",
        delta: { wallet: 4000, energy: -8, peace: 12, streetSmarts: 8 },
        requiresStreetSmarts: 65,
        outcome: "He didn't even blink—sent ৳4,000 bKash immediately!",
      },
    ],
  },

  // ============================================================================
  // FARHANA — THE CONTENT CREATOR (4 Cards)
  // ============================================================================
  {
    id: "char_creator_banani_reel",
    title: "Banani 11 Viral Matcha Reel",
    location: "Banani Road 11 Café",
    phase: "early",
    category: "social",
    archetypeBias: "creator",
    description:
      "Golden hour hits perfectly at a trendy Banani café. Buying an aesthetic ৳650 iced matcha could make your Reel blow up—or flop.",
    choices: [
      {
        id: "shoot_viral_reel",
        label: "Buy ৳650 matcha & shoot the Reel!",
        delta: { wallet: -650, peace: 10, streetSmarts: 6 },
        triggersChain: { eventId: "chain_creator_brand_deal", delayDays: 4 },
        outcome: "Crisp B-roll, 40k views overnight! Brands are peeking at your DMs.",
      },
      {
        id: "street_cha_reel",
        label: "Film a funny ৳20 tong-cha skit instead",
        delta: { wallet: -20, peace: 12, streetSmarts: 8 },
        outcome: "Relatable comedy hits 85k views for twenty taka!",
      },
    ],
  },
  {
    id: "char_creator_hater_storm",
    title: "Comment Section Troll Wave",
    location: "Instagram Notifications",
    phase: "mid",
    category: "social",
    archetypeBias: "creator",
    description:
      "Your latest Dhaka lifestyle Reel went semi-viral—and 200 keyboard warriors are debating your accent in the comments.",
    choices: [
      {
        id: "pin_funny_reply",
        label: "Pin a witty Bangla clapback & mute app",
        delta: { peace: 12, streetSmarts: 8 },
        outcome: "Your clapback got 4,000 likes and doubled your engagement!",
      },
      {
        id: "read_every_comment",
        label: "Read all 200 angry comments at 1 AM",
        delta: { energy: -10, peace: -16 },
        outcome: "Never read the comment section past midnight.",
      },
    ],
  },
  {
    id: "char_creator_barter_trap",
    title: "'Free Burger for 3 Reels' Barter",
    location: "Dhanmondi Restaurant DM",
    phase: "late",
    category: "work",
    archetypeBias: "creator",
    description:
      "A restaurant owner asks for 3 edited Reels + 5 Stories in exchange for one ৳450 burger—'great exposure for your page!'",
    choices: [
      {
        id: "quote_rate_card",
        label: "Send your rate card: ৳3,000 cash minimum",
        delta: { wallet: 3000, peace: 10, streetSmarts: 8 },
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { wallet: 3000, peace: 12, streetSmarts: 8 },
          successOutcome: "They respected your professionalism and paid ৳3,000!",
          failDelta: { peace: 4, streetSmarts: 6 },
          failOutcome: "They ghosted—saving you 8 hours of unpaid editing.",
        },
        outcome: "Know your worth!",
      },
      {
        id: "take_free_burger",
        label: "Take the free burger & post 1 quick Story",
        delta: { energy: 10, peace: 6 },
        outcome: "Fair trade: 15 seconds of filming for a hot dinner.",
      },
    ],
  },
  {
    id: "chain_creator_brand_deal",
    title: "CONSEQUENCE: Skincare Brand Collab!",
    location: "Email Inbox",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your Banani café Reel caught a local skincare brand's eye! They offer ৳5,000 for one 30-second sponsored Reel by tomorrow.",
    choices: [
      {
        id: "shoot_sponsored",
        label: "Film, edit & collect ৳5,000 cash!",
        delta: { wallet: 5000, energy: -12, peace: 14 },
        outcome: "Clean aesthetic, instant bKash invoice cleared! Creator life!",
      },
      {
        id: "bundle_story",
        label: "Upsell 2 extra Stories for ৳6,200 total",
        delta: { wallet: 6200, energy: -16, peace: 12, streetSmarts: 8 },
        requiresStreetSmarts: 60,
        outcome: "Brand manager loved the bundle. Biggest payday of the month!",
      },
    ],
  },

  // ============================================================================
  // ARNOB — THE STARTUP FOUNDER (4 Cards)
  // ============================================================================
  {
    id: "char_founder_angel_coffee",
    title: "Angel Investor Coffee at Gulshan 2",
    location: "North End, Gulshan 2",
    phase: "early",
    category: "work",
    archetypeBias: "founder",
    description:
      "A prominent Dhaka angel investor gives you 15 minutes over espresso to pitch your SaaS MVP. Picking up the ৳950 coffee tab looks sharp.",
    choices: [
      {
        id: "pitch_hard",
        label: "Cover the ৳950 tab & pitch your vision",
        delta: { wallet: -950, energy: -6, peace: 8 },
        triggersChain: { eventId: "chain_founder_term_sheet", delayDays: 4 },
        outcome: "He actually put down his phone and asked for your deck!",
      },
      {
        id: "dutch_casual",
        label: "Keep it casual & demo live on your phone",
        delta: { wallet: -350, peace: 6, streetSmarts: 6 },
        outcome: "Live demo impressed him without burning extra cash.",
      },
    ],
  },
  {
    id: "char_founder_aws_bill",
    title: "AWS Bill Hits Your Dollar Card",
    location: "Bank SMS Alert",
    phase: "mid",
    category: "work",
    archetypeBias: "founder",
    description:
      "You forgot to turn off a test GPU server—a surprise $35 (৳4,200) cloud bill just tried to charge your dual-currency card!",
    choices: [
      {
        id: "beg_aws_support",
        label: "Email AWS support for startup credit (70% Gamble)",
        delta: { peace: 6 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { peace: 12, streetSmarts: 10 },
          successOutcome: "Support waived the entire ৳4,200 bill! Founder miracle!",
          failDelta: { wallet: -4200, peace: -14 },
          failOutcome: "No waiver. Paid ৳4,200 and set 5 billing alarms.",
        },
        outcome: "Cloud billing drama!",
      },
      {
        id: "pay_migrate",
        label: "Pay ৳2,200 & migrate to a cheap VPS",
        delta: { wallet: -2200, energy: -10, streetSmarts: 8 },
        outcome: "Cut monthly burn by 80% in one late-night migration.",
      },
    ],
  },
  {
    id: "char_founder_cofounder",
    title: "Co-Founder Burnout Crisis",
    location: "Banani Rooftop",
    phase: "late",
    category: "social",
    archetypeBias: "founder",
    description:
      "Three days before Demo Day, your technical co-founder says he's tempted to take a safe bank job unless you take a real breather tonight.",
    choices: [
      {
        id: "kacchi_pep_talk",
        label: "Treat him to ৳900 kacchi & real heart-to-heart",
        delta: { wallet: -900, energy: 8, peace: 16 },
        outcome: "Morale restored. Both of you are locked in for Demo Day!",
      },
      {
        id: "push_harder",
        label: "Give a Steve Jobs speech & push all-nighter",
        delta: { energy: -14, peace: -12 },
        outcome: "Code shipped, though the room is freezing cold.",
      },
    ],
  },
  {
    id: "chain_founder_term_sheet",
    title: "CONSEQUENCE: Angel Bridge Grant!",
    location: "Gulshan Boardroom",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The Gulshan angel loved your deck! He offers a ৳5,000 prototype grant right now—or pitch his syndicate for a risky ৳10,000 check.",
    choices: [
      {
        id: "pitch_syndicate",
        label: "Pitch the syndicate (60% for ৳10,000!)",
        delta: { wallet: 10000, peace: 14 },
        gamble: {
          chance: 0.6,
          smartsBonus: true,
          successDelta: { wallet: 10000, peace: 18, streetSmarts: 10 },
          successOutcome: "TERM SHEET SIGNED! ৳10,000 bridge check clears immediately!",
          failDelta: { wallet: 1500, peace: -10 },
          failOutcome: "Syndicate wants 'more traction.' Still got a ৳1,500 stipend.",
        },
        outcome: "Huge founder win!",
      },
      {
        id: "take_5k_grant",
        label: "Take guaranteed ৳5,000 grant & keep building",
        delta: { wallet: 5000, peace: 12 },
        outcome: "Clean runway secured. Back to shipping!",
      },
    ],
  },
];
