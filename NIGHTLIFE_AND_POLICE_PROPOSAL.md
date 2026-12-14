# DHAKA 30 — Late-Night Dhaka, Characters & Police Encounters Proposal

> **Tone:** Authentic, satirical, street-smart Dhaka survival humor — showing the real **Wallet, Energy, and Mental Peace** tradeoffs of late-night habits, party bills, and everyday Dhaka traffic-sergeant / checkpost encounters.

---

## 1. Two New Playable Characters (Roster: 11 → 13 Heroes)

### Character #12: **Rony — The Tong Regular / Chain-Smoker (`টং-এর দার্শনিক রনি`)**
- **Subtitle:** *2 AM Tea Stall & Smoke Regular* (`রাত ২টার টং ও ধোঁয়া`)
- **Starting Stats:** Wallet `৳12,500` · Energy `65%` · Peace `80%` · Street Smarts `75%`
- **⚡ Special Ability — Tong Intel (`টং নেটওয়ার্ক`):** Knows every rumor, scam, and shortcut in the neighborhood — starts with `75%` Street Smarts and gains `+10%` extra Peace on Social/Adda cards.
- **⚠ Catch — Smoke Tax (`সিগারেট খরচ`):** Every Work or Stressful turn costs an extra `-৳150` cash and `-2%` Energy (reflecting the real daily cost & stamina hit of chain-smoking).
- **2D Look & PFP:** Messy hair, dark graphic tee + unbuttoned flannel shirt, tired cool eyes, holding a steaming tong tea cup (with subtle comic smoke-puff motif).

### Character #13: **Kabir — The Banani Nightlife Regular (`নাইটলাইফ কবির`)**
- **Subtitle:** *Rooftop Parties & 3 AM Checkposts* (`রুফটপ পার্টি ও রাত ৩টার চেকপোস্ট`)
- **Starting Stats:** Wallet `৳24,000` · Energy `60%` · Peace `85%` · Street Smarts `55%`
- **⚡ Special Ability — VIP Connections (`ভিআইপি কানেকশন`):** Social & Lifestyle cards give `+10%` extra Peace and unlock special smooth-talk choices at checkposts & venues.
- **⚠ Catch — Hangover & Checkpost Heat (`হ্যাংওভার ও খরচ`):** High-spend nightlife costs `+25%` extra cash on Social cards, and late-night commute cards drain `-5%` extra Energy.
- **2D Look & PFP:** Sharp black bomber jacket over dark shirt, stylish shades pushed up on hair, wristwatch, holding car/bike keys.

---

## 2. Proposed Cards: Dhaka Police, Traffic Sergeants & Late-Night Habits (15 Bilingual Cards)

### A. Dhaka Police Checkpost & Traffic Sergeant Encounters (8 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Location | Situation & Choices |
|---:|---|---|---|---|---|---|
| 1 | `night_sergeant_papers` | Traffic Sergeant 'Papers & Helmet' Stop | ট্রাফিক সার্জেন্টের 'কাগজপত্র' চেক! | early | Bijoy Sarani Signal | A sharp-eyed Traffic Sergeant waves you over—your pillion rider forgot a helmet and your tax token expired yesterday! **A)** Accept the official `৳1,500` e-POS traffic case (`-৳1,500, +Smarts, -Peace`) **B)** Politely apologize & show valid license/NID (`60% Gamble` → warning OR `৳2,000` fine!) |
| 2 | `night_1am_checkpost` | 1:30 AM Police Checkpost Bag & Phone Check | রাত ১:৩০-এ পুলিশ চেকপোস্টে তল্লাশি! | mid | Dhanmondi 27 Checkpost | ⚠️ **Danger!** Returning late from adda, police stop your rickshaw at a midnight checkpost asking for NID, office ID, and why you're out so late. **A)** Stay calm, show NID & office/student ID cleanly (`+Smarts +8, -Peace`) **B)** Get defensive & argue about your rights (`-Peace -14, -Energy -10`, **triggers `chain_thana_delay`**!) |
| 3 | `night_wrong_way_trap` | Caught Taking a 'Wrong-Way' Shortcut | উল্টোপথে শর্টকাট নিতে গিয়ে ধরা! | mid | Panthapath Signal | Your rider ducked 20 meters down the wrong lane to beat a jam—straight into a traffic police ambush! **A)** Pay the spot fine & take the bus (`-৳1,000, -Peace`) **B)** Walk away cleanly—it's the rider's bike (`-Energy -6, +Smarts +6`) |
| 4 | `night_rooftop_noise_police` | 2 AM Rooftop Party — Police at the Gate! | রাত ২টায় রুফটপ পার্টিতে পুলিশ হাজির! | late | Banani Rooftop | Neighbor called 999 over your loud speaker! Two patrol officers are talking to the caretaker downstairs. **A)** Turn off music immediately, apologize & clear guests (`-Peace -8, +Smarts +8`) **B)** Split a `৳2,500` "venue settlement" with friends (`-৳2,500, -Peace -6`) |
| 5 | `night_thana_lost_nid` | Filing a GD at the Local Thana | হারিয়ে যাওয়া এনআইডি-র জন্য থানায় জিডি | early | Local Police Station | Your wallet/NID went missing on a crowded bus—you need a General Diary (GD) slip before applying for a replacement. **A)** File online GD from your phone in 10 mins (`Smarts > 55%` → `৳0, +Peace +8, +Smarts +10!`) **B)** Wait 3 hours at the Thana desk & pay typing shop `৳300` (`-৳300, -Energy -12, -Peace -6`) |
| 6 | `night_tinted_glass_check` | Late-Night Ride-Share Car Checkpost | গভীর রাতে গাড়ির কালো গ্লাস চেক! | mid | Gulshan 2 Circle | Patrol flags down your friend's tinted-glass car at 2 AM and asks everyone to step out with IDs. **A)** Cooperate politely & let them inspect the trunk (`+Smarts +6, -Energy -6`) **B)** Name-drop your "Boro Bhai" (`50% Gamble` → waved through OR 1-hour lecture!) |
| 7 | `night_park_curfew_patrol` | Hatirjheel Late-Night Patrol Whistle | হাতিরঝিলে রাত ১২টার পুলিশ হুইসেল! | early | Hatirjheel Bridge | Hanging out by the lake at midnight when a patrol van flashes blue lights and whistles everyone off the bridge. **A)** Pack up your tea cups & leave politely (`+Smarts +6, -Peace -4`) **B)** Hide behind the bench for 5 mins (`-Energy -8, -Peace -8`) |
| 8 | `chain_thana_delay` | CONSEQUENCE: 3 Hours Stuck at Checkpost! | পরিণতি: চেকপোস্টে ৩ ঘণ্টা আটকে! | mid | 🔗 Chain (from #2) | Arguing at 1:30 AM backfired—they verified your address and called your guardian/office before letting you go at 4:30 AM! **A)** Collapse into bed exhausted (`-Energy -18, -Peace -12, +Smarts +10`) **B)** Grab hot morning tea & head straight to work (`-৳150, -Energy -12, +Smarts +10`) |

### B. Smoking, Drinking & Late-Night Dhaka Habit Cards (7 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Owner / Category | Situation & Choices |
|---:|---|---|---|---|---|---|
| 9 | `habit_benson_price_hike` | Budget Day Cigarette Price Hike! | বাজেটের পরদিনই সিগারেটের দাম বাড়ল! | early | `social` (Bias: **Rony**) | Your usual pack just jumped by `৳40` overnight after the national budget speech! **A)** Pay the new price—stress is too high (`-৳450, +Peace +6, -Energy -6`) **B)** Cut down to half & switch to extra lebu cha (`-৳100, +Energy +8, +Smarts +8`) |
| 10 | `habit_2am_smoke_run` | 2 AM Rainy Walk Just for One Stick | রাত ২টায় বৃষ্টিতে এক শলাকার খোঁজ! | mid | `weather` (Bias: **Rony**) | Every nearby tong is shuttered and it's drizzling—your craving is screaming! **A)** Walk 15 mins to the 24-hour highway stand (`-৳120, -Energy -10, +Peace +8`) **B)** Drink cold water & force yourself to sleep (`+Energy +10, +Smarts +8, -Peace -4`) |
| 11 | `habit_banani_lounge_bill` | Surprise 'Service Charge + VAT' Lounge Bill | বনানী লাউঞ্জে 'ভ্যাট + সার্ভিস চার্জ' ধাক্কা! | mid | `social` (Bias: **Kabir**) | Fun Friday night with drinks & music—until the bill lands with 25% hidden VAT + Service Charge: `৳4,800` per head! **A)** Split evenly & pay `৳4,800` quietly (`-৳4,800, +Peace +6`) **B)** Audit the receipt & catch 2 extra items they added (`Smarts > 55%` → `-৳2,900, +Smarts +10!`) |
| 12 | `habit_saturday_hangover` | Brutal Morning Hangover + 9 AM Meeting | ভয়াবহ হ্যাংওভার আর সকাল ৯টার মিটিং! | late | `work` (Bias: **Kabir**) | Your head is pounding like a Mirpur construction drill and your boss just pinged *"Join Zoom in 10 mins!"* **A)** Chug Orsaline + black coffee & power through (`-৳150, -Energy -14, +Smarts +6`) **B)** Call in sick & lose `৳1,500` freelance/leave deduction (`-৳1,500, +Energy +14, +Peace +8`) |
| 13 | `habit_sketchy_bottle_scam` | 'Imported Bottle' Telegram Dealer Trap | টেলিগ্রামে 'ইমপোর্টেড বোতল' অ্যাডভান্স স্ক্যাম! | mid | ⚠️ `scam` (Bias: **Kabir**) | A friend forwards a "100% legit duty-free" Telegram dealer asking for `৳3,500` bKash advance before delivery! **A)** Send `৳3,500` bKash advance (`-৳3,500, -Peace -16`, scam loss!) **B)** Spot the classic advance-pay scam & block (`+Smarts +10, +Peace +6`) |
| 14 | `habit_landlord_smoke_warning` | Caretaker Catches Smoke Smell on Balcony | বারান্দায় ধোঁয়ার গন্ধে কেয়ারটেকারের নোটিশ! | late | `housing` (Bias: **Rony**) | The caretaker bangs on your door: *"Family building! Next time I smell smoke, landlord keeps your advance!"* **A)** Apologize & promise zero smoking in the flat (`+Peace +4, +Smarts +8`) **B)** Slip him `৳500` tea money to stay quiet (`-৳500, -Peace -6`, **triggers `chain_caretaker_extort`**!) |
| 15 | `chain_caretaker_extort` | CONSEQUENCE: Caretaker Wants Monthly 'Tea Money'! | পরিণতি: কেয়ারটেকার এখন প্রতি মাসে 'চা-নাস্তা' চায়! | late | 🔗 Chain (from #14) | Once you paid him `৳500`, he now knocks every week hinting for more! **A)** Firmly refuse & clean up your balcony (`-Peace -6, +Smarts +12`) **B)** Pay `৳1,000` to keep the peace till month-end (`-৳1,000, -Peace -10`) |

---

### Summary If Approved
- **New Characters:** **Rony** (Tong Regular / Chain-Smoker) + **Kabir** (Banani Nightlife Regular) → **13 Total Characters** (with matching PFPs + waving 2D full-body avatars!)
- **New Cards:** **15 bilingual cards** (8 Dhaka Police/Checkpost encounters + 7 Smoking/Drinking/Nightlife cards including 2 consequential story chains)
- Combined with **Pack 6 (40 cards)** → **`269` Total Bilingual Cards!**
