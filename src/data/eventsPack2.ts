import { GameEvent } from "@/types/game";

/**
 * Expansion Pack 2: "Relatives, Culture & Dhaka Murphy's Law"
 * 39 unique events (34 base + 5 new consequential story chains)
 * Brings total game deck to 102 unique cards!
 */
export const EVENTS_PACK_2: GameEvent[] = [
  // ============================================================================
  // EARLY PHASE (+11 Cards)
  // ============================================================================
  {
    id: "pack2_aunty_biye",
    title: "Aunty's Marriage Ambush",
    location: "Family Dinner, Uttara",
    phase: "early",
    category: "social",
    description:
      "Mid-bite into mutton rezala, your distant aunty loudly asks the whole table: 'Biyer boyosh toh hoye gelo, salary koto ekhon?'",
    choices: [
      {
        id: "dodge_politely",
        label: "Smile, say 'Next year' & change topic",
        delta: { peace: -6, streetSmarts: 6 },
        triggersChain: { eventId: "chain_aunty_biodata", delayDays: 3 },
        outcome: "Survived dinner, though Aunty's eyes gleamed with matchmaking intent.",
      },
      {
        id: "eat_and_vanish",
        label: "Finish rezala in 90 seconds & fake a call",
        delta: { energy: 10, peace: 6, streetSmarts: 8 },
        outcome: "Legendary tactical retreat with a full stomach.",
      },
    ],
  },
  {
    id: "pack2_tsc_charger",
    title: "Stranded Student at TSC",
    location: "TSC, Dhaka University",
    phase: "early",
    category: "social",
    description:
      "A stressed student next to you has 1% battery and needs to submit an urgent scholarship form. He asks to borrow your power bank for 15 minutes.",
    choices: [
      {
        id: "lend_charger",
        label: "Lend it & chat over ৳30 lemon tea",
        delta: { wallet: -30, peace: 10, streetSmarts: 4 },
        triggersChain: { eventId: "chain_tsc_referral", delayDays: 4 },
        outcome: "Form submitted with 2 minutes left. Good karma banked.",
      },
      {
        id: "decline_careful",
        label: "Politely decline—your battery is low too",
        delta: { peace: 2, streetSmarts: 4 },
        outcome: "Safe choice, zero risk of losing your charger.",
      },
    ],
  },
  {
    id: "pack2_jeans_monsoon",
    title: "Your Only Clean Jeans vs. Rain",
    location: "Balcony Clothesline",
    phase: "early",
    category: "weather",
    description:
      "You washed your only crisp office jeans. Ten minutes later, dark clouds swallow the Dhaka sky and thunder rattles the window.",
    choices: [
      {
        id: "sprint_balcony",
        label: "Sprint & iron-dry them for 30 minutes",
        delta: { energy: -8, peace: 4 },
        outcome: "Slightly warm knees, 100% dry outfit. Crisis averted.",
      },
      {
        id: "buy_backup",
        label: "Grab a ৳900 backup pair at New Market",
        delta: { wallet: -900, peace: 8 },
        outcome: "Lighter wallet, upgraded wardrobe rotation.",
      },
    ],
  },
  {
    id: "pack2_rickshaw_chain",
    title: "Rickshaw Chain Snaps Mid-Road",
    location: "Bijoy Sarani Signal",
    phase: "early",
    category: "commute",
    description:
      "Right as the signal turns green, your rickshaw's chain snaps with a loud CLANK. Twenty impatient drivers behind you unleash their horns.",
    choices: [
      {
        id: "help_push_walk",
        label: "Help mama push aside & walk the rest",
        delta: { wallet: -30, energy: -10, peace: 6, streetSmarts: 6 },
        outcome: "Mama blesses you warmly. Good cardio too.",
      },
      {
        id: "hop_cng",
        label: "Pay ৳30 and jump into the next CNG",
        delta: { wallet: -210, peace: 4 },
        outcome: "Smooth escape from the symphony of horns.",
      },
    ],
  },
  {
    id: "pack2_atomic_habits",
    title: "Traffic Jam Book Hawker",
    location: "Mohakhali Signal",
    phase: "early",
    category: "commute",
    description:
      "Stuck in traffic, a smiling hawker taps your window holding pirated 'Atomic Habits' and 'Rich Dad Poor Dad' for ৳180 each.",
    choices: [
      {
        id: "buy_book",
        label: "Haggle down to ৳120 & read in traffic",
        delta: { wallet: -120, peace: 10, streetSmarts: 6 },
        outcome: "Page 42 is printed upside down, still surprisingly motivating.",
      },
      {
        id: "decline_scroll",
        label: "Pass and keep doomscrolling Reels",
        delta: { peace: -4 },
        outcome: "Saved ৳120, lost 25 minutes of brain cells.",
      },
    ],
  },
  {
    id: "pack2_barber_massage",
    title: "The Surprise Barber Head Massage",
    location: "Mirpur 11 Salon",
    phase: "early",
    category: "social",
    description:
      "You asked for a simple ৳120 haircut. Suddenly the barber cracks your neck like a glowstick and slaps mystery cooling oil on your head.",
    choices: [
      {
        id: "enjoy_pay",
        label: "Relax & pay the surprise ৳350 bill",
        delta: { wallet: -350, energy: 10, peace: 14 },
        outcome: "Your soul floated out of your skull in pure bliss. Worth it.",
      },
      {
        id: "stop_early",
        label: "Stop him fast & pay exact ৳120",
        delta: { wallet: -120, peace: 2, streetSmarts: 6 },
        outcome: "Saved ৳230 and kept your cervical spine intact.",
      },
    ],
  },
  {
    id: "pack2_gas_pressure",
    title: "Zero Gas Pressure at Breakfast",
    location: "Mess Kitchen",
    phase: "early",
    category: "housing",
    description:
      "You crack two eggs into the pan, turn the stove knob, and get a tiny candle-sized blue flame. Titas gas has vanished until 3 PM.",
    choices: [
      {
        id: "hotel_paratha",
        label: "Hit the corner hotel for paratha-dal (৳80)",
        delta: { wallet: -80, energy: 8, peace: 8 },
        isStreetFood: true,
        outcome: "Crispy paratha and unlimited dal. Best backup plan in Dhaka.",
      },
      {
        id: "wait_raw",
        label: "Wait 40 minutes for lukewarm eggs",
        delta: { energy: -8, peace: -8 },
        outcome: "Late for work and emotionally defeated by a stove.",
      },
    ],
  },
  {
    id: "pack2_street_cat",
    title: "Gatekeeper Ginger Cat",
    location: "Apartment Entrance",
    phase: "early",
    category: "social",
    description:
      "A dramatic ginger street cat blocks your apartment stairs and meows like it owns the building. The grocery shop sells ৳50 cat treats.",
    choices: [
      {
        id: "feed_cat",
        label: "Buy ৳50 treats & earn a loyal guardian",
        delta: { wallet: -50, peace: 14 },
        outcome: "Purring therapy resets your entire Dhaka stress meter.",
      },
      {
        id: "step_over",
        label: "Give it a quick head-pat and hurry up",
        delta: { peace: 4 },
        outcome: "It judges you softly, but lets you pass.",
      },
    ],
  },
  {
    id: "pack2_bank_lunch",
    title: "The 1:15 PM Bank 'Lunch Break'",
    location: "Motijheel Bank Branch",
    phase: "early",
    category: "work",
    description:
      "You rushed across town to clear a cheque. At 1:15 PM sharp, the counter clerk slides a 'LUNCH BREAK — BACK AT 2:30' sign in your face.",
    choices: [
      {
        id: "wait_ac",
        label: "Nap in the bank AC for an hour",
        delta: { energy: 8, peace: -6 },
        outcome: "Free air conditioning, mild bureaucratic trauma.",
      },
      {
        id: "use_digital",
        label: "Figure out the app transfer instead",
        delta: { peace: 6, streetSmarts: 8 },
        outcome: "Done in 3 minutes from your phone. Never queuing again.",
      },
    ],
  },
  {
    id: "pack2_fuchka_naga",
    title: "Extra Naga Morich Fuchka Dare",
    location: "Bailey Road",
    phase: "early",
    category: "food",
    description:
      "Friends dare you to eat a plate of extra-spicy naga morich fuchka. If you finish without tearing up, they cover the whole ৳300 bill!",
    choices: [
      {
        id: "accept_naga",
        label: "Accept the naga dare (65% Gamble)",
        delta: { energy: -6, peace: 12 },
        isStreetFood: true,
        gamble: {
          chance: 0.65,
          smartsBonus: true,
          successDelta: { peace: 16, streetSmarts: 6 },
          successOutcome: "Sweating bullets, zero tears! Free fuchka & eternal respect!",
          failDelta: { wallet: -300, energy: -14, peace: -8 },
          failOutcome: "Breathed fire on bite four. Paid ৳300 plus two bottles of water.",
        },
        outcome: "Spicy glory!",
      },
      {
        id: "mild_plate",
        label: "Order normal medium-spice plate (৳80)",
        delta: { wallet: -80, energy: 4, peace: 8 },
        isStreetFood: true,
        outcome: "Delicious, civilized, and stomach-approved.",
      },
    ],
  },
  {
    id: "pack2_mosquito_racket",
    title: "1 AM Mosquito Racket Dies",
    location: "Bedroom",
    phase: "early",
    category: "housing",
    description:
      "One lone ninja mosquito is buzzing directly in your left ear at 1 AM—and your electric racket's red LED just faded to zero.",
    choices: [
      {
        id: "set_moshari",
        label: "Surrender and hang the moshari net",
        delta: { energy: 10, peace: 8 },
        outcome: "Took 4 minutes to tie, delivered 7 hours of fortress sleep.",
      },
      {
        id: "slap_dark",
        label: "Hunt it bare-handed in the dark",
        delta: { energy: -12, peace: -10 },
        outcome: "Slapped your own forehead twice. Mosquito survived.",
      },
    ],
  },

  // ============================================================================
  // MID PHASE (+11 Cards)
  // ============================================================================
  {
    id: "pack2_flash_sale",
    title: "11.11 Midnight Flash Sale Trap",
    location: "Shopping App · 12:01 AM",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A '90% OFF' smartwatch flashes on your screen for ৳1,200 with a 60-second countdown timer. Reviews look suspiciously copy-pasted.",
    choices: [
      {
        id: "impulse_buy",
        label: "Smash 'Buy Now' before timer hits 0",
        delta: { wallet: -1200, peace: 6 },
        triggersChain: { eventId: "chain_smartwatch_verdict", delayDays: 3 },
        outcome: "Dopamine hit! Let's see what actually arrives in the box.",
      },
      {
        id: "close_app",
        label: "Close the app and go to sleep",
        delta: { energy: 6, peace: 6, streetSmarts: 6 },
        outcome: "Saved ৳1,200 from midnight FOMO marketing.",
      },
    ],
  },
  {
    id: "pack2_cloud_kitchen",
    title: "Friend's Overpriced Cloud Kitchen",
    location: "Instagram DM",
    phase: "mid",
    category: "social",
    description:
      "An old friend launched a 'gourmet smash burger' cloud kitchen and begs you to order a ৳680 combo + post an honest review.",
    choices: [
      {
        id: "support_friend",
        label: "Order the ৳680 combo & give real feedback",
        delta: { wallet: -680, energy: 8, peace: 10 },
        triggersChain: { eventId: "chain_cloud_kitchen_boom", delayDays: 4 },
        outcome: "Surprisingly juicy! You gave him 3 killer packaging tips.",
      },
      {
        id: "share_story_only",
        label: "Share his poster on your story for free",
        delta: { peace: 4, streetSmarts: 4 },
        outcome: "Supported the hustle without draining your wallet.",
      },
    ],
  },
  {
    id: "pack2_wobbly_fan",
    title: "The 3 AM Wobbly Ceiling Fan",
    location: "Bedroom Ceiling",
    phase: "mid",
    category: "housing",
    description:
      "Your ceiling fan starts making a rhythmic 'CLACK-CLACK' wobble at full speed, looking one bolt away from becoming a helicopter.",
    choices: [
      {
        id: "call_electrician",
        label: "Book an electrician for ৳350 tomorrow",
        delta: { wallet: -350, peace: 8 },
        triggersChain: { eventId: "chain_fan_electrician", delayDays: 3 },
        outcome: "Slept on Speed 2 safely. Electrician promised 'morning sharp.'",
      },
      {
        id: "trust_gravity",
        label: "Drop to Speed 2 and trust engineering",
        delta: { energy: -8, peace: -8 },
        outcome: "Humid night staring nervously at the ceiling.",
      },
    ],
  },
  {
    id: "pack2_wrong_flyover",
    title: "Pathao Takes the Wrong Flyover",
    location: "Elevated Expressway Ramp",
    phase: "mid",
    category: "commute",
    description:
      "Your rider misses the Banani exit and zooms straight onto the toll expressway—adding 25 minutes and a ৳100 toll dispute.",
    choices: [
      {
        id: "split_toll",
        label: "Split the ৳50 toll & enjoy the breeze",
        delta: { wallet: -180, peace: 6 },
        outcome: "Zero traffic up here! Scenic sunset over Dhaka.",
      },
      {
        id: "argue_fare",
        label: "Refuse extra fare & report route in app",
        delta: { wallet: -120, peace: -8, streetSmarts: 6 },
        outcome: "Saved ৳60 after a tense five-minute sidewalk debate.",
      },
    ],
  },
  {
    id: "pack2_canada_uncle",
    title: "Uncle's 'Son in Canada' Lecture",
    location: "Drawing Room",
    phase: "mid",
    category: "social",
    description:
      "Visiting uncle spends 40 minutes bragging that his son earns $120k in Toronto while asking why you don't 'just move abroad.'",
    choices: [
      {
        id: "nod_tea",
        label: "Nod politely & refill his tea cup",
        delta: { peace: -10, streetSmarts: 4 },
        outcome: "Survived with zero family drama, mild psychic damage.",
      },
      {
        id: "talk_taxes",
        label: "Ask about Toronto rent & snow shoveling",
        delta: { peace: 10, streetSmarts: 8 },
        requiresStreetSmarts: 55,
        outcome: "He went suddenly quiet and switched to cricket news. Checkmate.",
      },
    ],
  },
  {
    id: "pack2_gym_scam",
    title: "Shady '70% Off' Gym Promo",
    location: "Dhanmondi 27",
    phase: "mid",
    category: "scam",
    isDanger: true,
    description:
      "A slick promoter offers a 1-year luxury gym pass for ৳3,000 cash today only—but the gym is 'still under renovation upstairs.'",
    choices: [
      {
        id: "pay_gym",
        label: "Lock in the ৳3,000 'early bird' deal",
        delta: { wallet: -3000, peace: -16, streetSmarts: 8 },
        isHaggleOrScamLoss: true,
        outcome: "The banner came down next week. Classic ghost-gym con.",
      },
      {
        id: "walk_lake",
        label: "Skip it & jog Dhanmondi Lake for free",
        delta: { energy: 10, peace: 10, streetSmarts: 6 },
        outcome: "Free lake breeze, zero scammed taka.",
      },
    ],
  },
  {
    id: "pack2_fridge_biryani",
    title: "The Stolen Fridge Biryani",
    location: "Shared Mess Fridge",
    phase: "mid",
    category: "housing",
    archetypeBias: "bachelor",
    description:
      "You saved half a box of Sultan's Dine kacchi for tonight. You open the fridge—only an empty foil box and one lone potato remain.",
    choices: [
      {
        id: "investigate_mess",
        label: "Interrogate roommates & tax the culprit ৳300",
        delta: { wallet: 300, peace: 8, streetSmarts: 6 },
        outcome: "Spotted saffron on Arif's fingers. Justice served!",
      },
      {
        id: "eat_potato",
        label: "Sigh deeply and eat the lone kacchi alu",
        delta: { energy: -4, peace: -10 },
        outcome: "That single potato carried the weight of betrayal.",
      },
    ],
  },
  {
    id: "pack2_office_lift",
    title: "Stuck in the Office Elevator",
    location: "Banani Tower · Floor 6",
    phase: "mid",
    category: "work",
    archetypeBias: "corporate",
    description:
      "Power flickers and the packed elevator freezes between floors 6 and 7 for twelve humid minutes before the generator kicks in.",
    choices: [
      {
        id: "crack_joke",
        label: "Crack a Dhaka traffic joke to calm everyone",
        delta: { peace: 10, streetSmarts: 6 },
        outcome: "Even the grumpy Finance Director laughed. Instant office rep.",
      },
      {
        id: "take_stairs",
        label: "Swear off lifts & climb 9 floors all week",
        delta: { energy: -12, peace: 4 },
        outcome: "Calves of steel, zero claustrophobia.",
      },
    ],
  },
  {
    id: "pack2_next_uber",
    title: "The 'Next Uber' Tong Pitch",
    location: "BUET / DU Area",
    phase: "mid",
    category: "work",
    description:
      "A hyped college friend pitches his 'AI-powered rickshaw app' and wants you to build the prototype for 5% equity and zero cash.",
    choices: [
      {
        id: "ask_cash",
        label: "Counter with ৳2,000 upfront for a wireframe",
        delta: { wallet: 2000, energy: -8, peace: 6, streetSmarts: 8 },
        outcome: "He actually paid! Never work purely for 'exposure.'",
      },
      {
        id: "free_tea_pass",
        label: "Drink his free cha & wish him luck",
        delta: { energy: 4, peace: 6 },
        outcome: "Saved 40 unpaid hours and kept the friendship intact.",
      },
    ],
  },
  {
    id: "pack2_couple_photo",
    title: "'Bhai, Ekta Chobi Tule Den'",
    location: "Hatirjheel Bridge",
    phase: "mid",
    category: "social",
    description:
      "You're rushing home when a stylish couple hands you their iPhone and begs for 'just one sunset photo'—which turns into 18 poses.",
    choices: [
      {
        id: "nail_angles",
        label: "Channel your inner DSLR pro for 5 mins",
        delta: { energy: -4, peace: 10 },
        outcome: "They loved the shots so much they bought you a ৳40 iced lemon.",
      },
      {
        id: "quick_snap",
        label: "Snap 2 quick photos and sprint off",
        delta: { peace: 2 },
        outcome: "Polite, fast, and caught your bus on time.",
      },
    ],
  },
  {
    id: "pack2_power_surge",
    title: "Voltage Surge Fries Charger",
    location: "Desk Socket",
    phase: "mid",
    category: "housing",
    description:
      "Electricity snaps back after load-shedding with a loud POP! Your laptop adapter smells faintly like burnt popcorn.",
    choices: [
      {
        id: "buy_original",
        label: "Buy a proper surge-safe adapter (৳1,400)",
        delta: { wallet: -1400, peace: 8 },
        outcome: "Expensive day, but your laptop motherboard is safe.",
      },
      {
        id: "idb_repair",
        label: "Get it repaired at IDB Bhaban (৳450 Gamble)",
        delta: { wallet: -450, energy: -6 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: -450, peace: 8, streetSmarts: 6 },
          successOutcome: "IDB wizard replaced one fuse in 15 minutes! Saved ৳950!",
          failDelta: { wallet: -1650, energy: -8, peace: -10 },
          failOutcome: "Repair failed after an hour—had to buy a new one anyway.",
        },
        outcome: "IDB magic!",
      },
    ],
  },

  // ============================================================================
  // LATE PHASE (+12 Cards)
  // ============================================================================
  {
    id: "pack2_street_dogs",
    title: "Midnight Lane Dog Patrol",
    location: "Quiet Goli · 12:30 AM",
    phase: "late",
    category: "commute",
    description:
      "Six territorial street dogs stare you down in your dark residential lane. One lets out a low warning bark.",
    choices: [
      {
        id: "biscuit_diplomacy",
        label: "Toss ৳20 Lexux biscuits from the corner shop",
        delta: { wallet: -20, peace: 12, streetSmarts: 8 },
        outcome: "Instant tail wags! You now have a 6-dog escort to your gate.",
      },
      {
        id: "confident_walk",
        label: "Walk calmly without making eye contact",
        delta: { energy: -4, peace: -4, streetSmarts: 6 },
        outcome: "Heart at 140 BPM, made it to the gate unscathed.",
      },
    ],
  },
  {
    id: "pack2_friend_debt",
    title: "The 'Returning Thursday' Debt",
    location: "bKash Request",
    phase: "late",
    category: "social",
    description:
      "Three weeks ago a friend borrowed ৳1,500 'till Thursday.' Now he's posting Cox's Bazar beach stories while your wallet is gasping.",
    choices: [
      {
        id: "send_reminder",
        label: "Reply to his beach story asking for ৳1,500",
        delta: { wallet: 1500, peace: 10, streetSmarts: 8 },
        gamble: {
          chance: 0.7,
          smartsBonus: true,
          successDelta: { wallet: 1500, peace: 12, streetSmarts: 8 },
          successOutcome: "Guilt worked! He sent ৳1,500 bKash within 4 minutes!",
          failDelta: { peace: -10, streetSmarts: 4 },
          failOutcome: "'Seen' at 9:14 PM. No reply. Lesson learned.",
        },
        outcome: "Debt recovered!",
      },
      {
        id: "let_it_go",
        label: "Stay silent to avoid awkwardness",
        delta: { peace: -8 },
        outcome: "You kept the peace, he kept your ৳1,500.",
      },
    ],
  },
  {
    id: "pack2_fun_friday",
    title: "HR's 'Mandatory Fun' 7 AM Cricket",
    location: "Gulshan Park",
    phase: "late",
    category: "work",
    archetypeBias: "corporate",
    description:
      "HR schedules a 'team-bonding cricket match' at 7 AM on your precious Friday off. Skipping gets side-eye; going kills your sleep.",
    choices: [
      {
        id: "show_up_breakfast",
        label: "Show up, hit one four & eat free breakfast",
        delta: { wallet: 300, energy: -10, peace: 10 },
        outcome: "Free khichuri, viral catch, and boss's approval.",
      },
      {
        id: "fake_migraine",
        label: "Send a polite fever text & sleep till noon",
        delta: { energy: 16, peace: 10 },
        outcome: "Ten uninterrupted hours of Friday bliss.",
      },
    ],
  },
  {
    id: "pack2_star_falooda",
    title: "Midnight Star Kabab Craving",
    location: "Dhanmondi 2",
    phase: "late",
    category: "food",
    description:
      "Month-end exhaustion hits hard. Nothing fixes a bruised Dhaka soul quite like cold Star Kabab falooda and a chicken leg roast.",
    choices: [
      {
        id: "treat_self",
        label: "Treat yourself to falooda & roast (৳420)",
        delta: { wallet: -420, energy: 12, peace: 16 },
        outcome: "Pure serotonin in a tall glass. Ready for the final days.",
      },
      {
        id: "drink_water",
        label: "Drink cold water & guard your last cash",
        delta: { peace: -4 },
        outcome: "Iron willpower, slightly sad taste buds.",
      },
    ],
  },
  {
    id: "pack2_tong_shelter",
    title: "15 Strangers Under One Tong Awning",
    location: "Shahbagh Corner",
    phase: "late",
    category: "weather",
    description:
      "A surprise cloudburst traps you and fourteen strangers under a tiny plastic awning. Someone starts singing a 90s band classic.",
    choices: [
      {
        id: "buy_singara_round",
        label: "Buy ৳60 tea & join the rain chorus",
        delta: { wallet: -60, energy: 6, peace: 16 },
        outcome: "Peak Dhaka core memory. Rain feels magical tonight.",
      },
      {
        id: "check_watch",
        label: "Stare at your watch in silent impatience",
        delta: { peace: -6 },
        outcome: "Rain didn't care about your schedule anyway.",
      },
    ],
  },
  {
    id: "pack2_cng_meter",
    title: "The 'Meter Noshto' CNG Standoff",
    location: "Uttara House Building",
    phase: "late",
    category: "commute",
    description:
      "Every CNG driver refuses the meter and quotes ৳350 flat. A traffic police box is just thirty meters away.",
    choices: [
      {
        id: "bluff_sergeant",
        label: "Glance toward the police box & offer ৳180",
        delta: { wallet: -180, peace: 6, streetSmarts: 8 },
        requiresStreetSmarts: 55,
        outcome: "He instantly drops to ৳180. Pure Dhaka psychology.",
      },
      {
        id: "take_bus_save",
        label: "Board the Airport-Road bus for ৳30",
        delta: { wallet: -30, energy: -10, peace: -4 },
        outcome: "Standing room only, ৳320 saved for payday.",
      },
    ],
  },
  {
    id: "pack2_water_overflow",
    title: "Rooftop Tank Waterfall",
    location: "Stairwell",
    phase: "late",
    category: "housing",
    description:
      "The caretaker forgot to switch off the water pump. Your apartment staircase is now Niagara Falls right as you head out.",
    choices: [
      {
        id: "flip_switch",
        label: "Flip the ground-floor breaker & warn guard",
        delta: { energy: -4, peace: 8, streetSmarts: 6 },
        outcome: "Saved the building's electricity bill. Neighbor hero.",
      },
      {
        id: "tiptoe_slip",
        label: "Tiptoe down in your good shoes",
        delta: { energy: -6, peace: -8 },
        outcome: "Wet socks for the next six hours. Misery.",
      },
    ],
  },
  {
    id: "pack2_broken_bus_seat",
    title: "The Spring-Loaded Bus Seat",
    location: "Mirpur Road",
    phase: "late",
    category: "commute",
    description:
      "You finally snag a seat on a packed bus—only to discover a rusty coil spring poking straight into your spine on every speed bump.",
    choices: [
      {
        id: "stand_proud",
        label: "Give the seat up & stand near the door",
        delta: { energy: -8, peace: 4 },
        outcome: "Fresh breeze by the door and zero spinal punctures.",
      },
      {
        id: "bag_cushion",
        label: "Use your backpack as tactical seat armor",
        delta: { peace: 6, streetSmarts: 6 },
        outcome: "Dhaka engineering at its finest.",
      },
    ],
  },
  {
    id: "pack2_mystery_meds",
    title: "Pharmacy 'Same Formula' Pitch",
    location: "Local Pharmacy",
    phase: "late",
    category: "food",
    description:
      "You have a pounding headache. The pharmacy guy doesn't have your usual brand and pushes a shiny unbranded 'extra strong' strip.",
    choices: [
      {
        id: "walk_next_shop",
        label: "Walk 200m to a trusted chain pharmacy (৳60)",
        delta: { wallet: -60, energy: 8, peace: 6, streetSmarts: 4 },
        outcome: "Real medicine, headache gone in 20 minutes.",
      },
      {
        id: "take_mystery",
        label: "Take the mystery pill for ৳20",
        delta: { wallet: -20, energy: -10, peace: -6 },
        outcome: "Made you weirdly drowsy for four hours straight.",
      },
    ],
  },
  {
    id: "pack2_creative_omelette",
    title: "Day-28 Empty Fridge Alchemy",
    location: "Mess Kitchen",
    phase: "late",
    category: "food",
    description:
      "Wallet is thin. All you have left are two eggs, half an onion, a packet of Maggi masala, and pure month-end determination.",
    choices: [
      {
        id: "cook_masterpiece",
        label: "Chef up a legendary Masala Omelette",
        delta: { energy: 12, peace: 10, streetSmarts: 4 },
        outcome: "Michelin-star struggle meal. Cost: ৳0.",
      },
      {
        id: "order_splurge",
        label: "Give up & order ৳380 fried rice",
        delta: { wallet: -380, energy: 10, peace: 8 },
        outcome: "Delicious, though your wallet sighed audibly.",
      },
    ],
  },
  {
    id: "pack2_uber_folk",
    title: "90s Heartbreak Folk at Max Volume",
    location: "Late-Night Ride",
    phase: "late",
    category: "commute",
    description:
      "Your ride-share driver is blasting tragic 90s Bangla breakup songs while staring dramatically at the rain-streaked windshield.",
    choices: [
      {
        id: "vibe_along",
        label: "Roll down the window & vibe with him",
        delta: { wallet: -180, peace: 14 },
        outcome: "Unexpectedly therapeutic. He even gave you a 5-star rider rating.",
      },
      {
        id: "put_earbuds",
        label: "Pop in earbuds & zone out",
        delta: { wallet: -180, energy: 6, peace: 4 },
        outcome: "Quiet ride home, energy recovered.",
      },
    ],
  },
  {
    id: "pack2_balcony_spy",
    title: "The CCTV Neighbor Aunty",
    location: "Opposite Balcony",
    phase: "late",
    category: "housing",
    description:
      "You come home at 11:30 PM carrying a pizza box. The neighbor aunty across the lane is watching from her dark balcony like a security camera.",
    choices: [
      {
        id: "wave_cheerfully",
        label: "Wave cheerfully & shout 'Assalamu Alaikum!'",
        delta: { peace: 10, streetSmarts: 8 },
        outcome: "She panicked and ducked inside instantly. Total victory.",
      },
      {
        id: "duck_fast",
        label: "Speed-walk inside avoiding eye contact",
        delta: { peace: -4 },
        outcome: "Your pizza arrival will definitely be discussed tomorrow morning.",
      },
    ],
  },

  // ============================================================================
  // 5 NEW CONSEQUENTIAL STORY CHAINS (Triggered by Pack 2 Events)
  // ============================================================================
  {
    id: "chain_aunty_biodata",
    title: "CONSEQUENCE: Aunty's Bio-Data Drop!",
    location: "WhatsApp PDF · 4.2 MB",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "Remember dodging Aunty's marriage question? She just sent a laminated bio-data AND called your mom saying you're 'ready to meet this Friday!'",
    choices: [
      {
        id: "free_dinner_play",
        label: "Go for the free gourmet dinner & be polite",
        delta: { energy: 10, peace: 6, streetSmarts: 6 },
        outcome: "Incredible biryani, surprisingly chill conversation, zero pressure.",
      },
      {
        id: "blame_deadline",
        label: "Blame an 'urgent international client deadline'",
        delta: { peace: 8, streetSmarts: 6 },
        outcome: "Bought yourself six more months of bachelor freedom.",
      },
    ],
  },
  {
    id: "chain_tsc_referral",
    title: "KARMA: TSC Student's Surprise Call!",
    location: "Phone Call",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The student you lent your power bank to at TSC just won that scholarship AND referred you to his senior's agency for a quick ৳3,500 gig!",
    choices: [
      {
        id: "accept_karma_gig",
        label: "Take the quick gig for ৳3,500 cash!",
        delta: { wallet: 3500, energy: -6, peace: 14 },
        outcome: "That ৳30 lemon tea just paid a 11,000% return!",
      },
      {
        id: "grab_celebration_tea",
        label: "Take the gig & treat him to biryani (৳500)",
        delta: { wallet: 3000, energy: 8, peace: 18, streetSmarts: 6 },
        outcome: "Cash in hand and a lifelong Dhaka friend.",
      },
    ],
  },
  {
    id: "chain_smartwatch_verdict",
    title: "CONSEQUENCE: The 11.11 Smartwatch Arrives",
    location: "Apartment Gate",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "Your ৳1,200 midnight flash-sale parcel just arrived! Time to unbox and see if you got a hidden gem or an e-waste brick.",
    choices: [
      {
        id: "unbox_gamble",
        label: "Open the box & test it (55% Gamble)",
        delta: { peace: 10 },
        gamble: {
          chance: 0.55,
          smartsBonus: true,
          successDelta: { wallet: 1800, peace: 14, streetSmarts: 6 },
          successOutcome: "Shockingly clean AMOLED! Sold it to a friend for ৳3,000 (+৳1,800 profit)!",
          failDelta: { peace: -14, streetSmarts: 8 },
          failOutcome: "It's a plastic toy with a printed sticker screen. Classic 11.11.",
        },
        outcome: "Unboxing moment of truth!",
      },
      {
        id: "return_unopened",
        label: "Refuse/return it for a ৳1,000 refund",
        delta: { wallet: 1000, peace: 4, streetSmarts: 6 },
        outcome: "Smart exit! Only lost ৳200 in delivery fees.",
      },
    ],
  },
  {
    id: "chain_cloud_kitchen_boom",
    title: "KARMA: Friend's Burger Goes Viral!",
    location: "Doorstep Delivery",
    phase: "late",
    category: "chain",
    isChainOnly: true,
    description:
      "Your packaging tips helped your friend's cloud kitchen blow up on TikTok! He just sent a FREE VIP burger & fries feast to your door.",
    choices: [
      {
        id: "devour_feast",
        label: "Feast like royalty for ৳0!",
        delta: { energy: 18, peace: 18 },
        outcome: "Double smash burger, curly fries, zero taka spent. Pure bliss!",
      },
      {
        id: "share_flatmates",
        label: "Share with flatmates & earn ৳500 meal credit",
        delta: { wallet: 500, energy: 12, peace: 16 },
        outcome: "Everyone's happy and your wallet got a surprise boost.",
      },
    ],
  },
  {
    id: "chain_fan_electrician",
    title: "CONSEQUENCE: Electrician During Zoom Call",
    location: "Your Room · 11:00 AM",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "The electrician you booked shows up right in the middle of your big video call, banging a hammer loudly on your ceiling fan capacitor.",
    choices: [
      {
        id: "mute_finish",
        label: "Hit mute, let him finish in 10 mins",
        delta: { peace: 10, streetSmarts: 6 },
        outcome: "Silent, smooth ceiling fan restored. Worth the awkward wave on camera.",
      },
      {
        id: "reschedule_him",
        label: "Ask him to wait outside with ৳30 tea",
        delta: { wallet: -30, peace: 6 },
        outcome: "Professional call saved and fan fixed right after.",
      },
    ],
  },
];
