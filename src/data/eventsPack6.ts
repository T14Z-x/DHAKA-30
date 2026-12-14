import { GameEvent } from "@/types/game";

export const NPC_ENCOUNTER_BY_DAY: Record<number, string> = {
  5: "npc_tea_vendor_meet",
  17: "npc_rickshaw_driver_meet",
};

export const EVENTS_PACK_6: GameEvent[] = [
  {
    id: "npc_tea_vendor_meet",
    title: "A Familiar Face at the Tea Stall",
    location: "Mirpur 10",
    phase: "early",
    category: "social",
    description:
      "Anwar, the tea seller who remembers everyone's order, is short on cash after a supplier's mistake. He has kept your usual seat open anyway.",
    choices: [
      {
        id: "spot_anwar_cash",
        label: "Cover ৳300 until tomorrow",
        delta: { wallet: -300, peace: 2 },
        outcome: "Anwar insists it is a loan, not charity. He promises to remember it.",
        triggersChain: { eventId: "npc_tea_vendor_returns_favor", delayDays: 3 },
      },
      {
        id: "wish_anwar_luck",
        label: "Wish him luck and move on",
        delta: { peace: -2, streetSmarts: 2 },
        outcome: "You keep your cash. Anwar gives you a tired nod and gets back to work.",
        triggersChain: { eventId: "npc_tea_vendor_remembers", delayDays: 3 },
      },
    ],
  },
  {
    id: "npc_tea_vendor_returns_favor",
    title: "Anwar Keeps His Word",
    location: "Mirpur 10 Tea Stall",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "Anwar spots you in the crowd and waves you over. The supplier finally paid up, and your old seat comes with a little thank-you.",
    choices: [
      {
        id: "accept_anwar_tea",
        label: "Take the tea and catch up",
        delta: { wallet: 250, peace: 8 },
        outcome: "A warm cup, a useful neighborhood tip, and most of your loan back.",
      },
    ],
  },
  {
    id: "npc_tea_vendor_remembers",
    title: "Anwar Has a Small Lead",
    location: "Mirpur 10 Tea Stall",
    phase: "early",
    category: "chain",
    isChainOnly: true,
    description:
      "Anwar remembers you from the other day and points out a nearby job notice before the crowd covers it.",
    choices: [
      {
        id: "thank_anwar_tip",
        label: "Thank him for the heads-up",
        delta: { peace: 5, streetSmarts: 3 },
        outcome: "No hard feelings. In this neighborhood, small tips travel both ways.",
      },
    ],
  },
  {
    id: "npc_rickshaw_driver_meet",
    title: "Rafi's Rickshaw Has a Flat",
    location: "Dhanmondi 27",
    phase: "mid",
    category: "commute",
    description:
      "Rafi, a rickshaw driver who helped you through a downpour last month, has a puncture and is about to miss his evening queue.",
    choices: [
      {
        id: "help_rafi_tire",
        label: "Pay ৳200 for the patch",
        delta: { wallet: -200, peace: 3 },
        outcome: "Rafi gets rolling again and tells you to call if you ever need a ride.",
        triggersChain: { eventId: "npc_rafi_repays_help", delayDays: 2 },
      },
      {
        id: "leave_rafi_tire",
        label: "Keep moving; you're late",
        delta: { energy: -2, streetSmarts: 2 },
        outcome: "You make your appointment, but Rafi's empty rickshaw sticks in your mind.",
        triggersChain: { eventId: "npc_rafi_crosses_paths", delayDays: 2 },
      },
    ],
  },
  {
    id: "npc_rafi_repays_help",
    title: "Rafi Comes Through",
    location: "Dhanmondi",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "A sudden shower turns the road into a mess. Rafi recognizes you, gets you across the jam, and refuses your full fare.",
    choices: [
      {
        id: "take_rafi_ride",
        label: "Accept the quick ride",
        delta: { wallet: 150, energy: 5, peace: 4 },
        outcome: "A favor returned at exactly the right time. Dhaka can be kind, briefly.",
      },
    ],
  },
  {
    id: "npc_rafi_crosses_paths",
    title: "Rafi Still Helps Out",
    location: "Dhanmondi",
    phase: "mid",
    category: "chain",
    isChainOnly: true,
    description:
      "You spot Rafi again near the bus stop. He remembers your rushed goodbye but still points you toward a quicker way through the traffic.",
    choices: [
      {
        id: "thank_rafi_route",
        label: "Take the shortcut he suggests",
        delta: { energy: 3, peace: 2 },
        outcome: "He didn't owe you the tip. You make a mental note to return the kindness.",
      },
    ],
  },
];
