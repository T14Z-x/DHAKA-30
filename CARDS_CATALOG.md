# DHAKA 30: SURVIVAL SIMULATOR — Complete Card Catalog (214 Cards)

Generated from the live game deck (`src/data/events*.ts` & `src/data/events*Bn.ts`).

## Summary

| Pack | Cards | Description |
|---|---:|---|
| **PACK 6** | 6 | Recurring NPCs and neighborhood favors |
| **NEW (PACK 5)** | 56 | Pack 5 — NEW Expansion (Scams, Commute, Housing & Culture) |
| **BASE** | 65 | Base Deck (Core Dhaka 30 + Bosses & Living Bills) |
| **PACK 2** | 39 | Pack 2 — Urban Chaos & Hustle Expansion |
| **PACK 3** | 20 | Pack 3 — Character Storylines & Extra Chains |
| **PACK 4** | 28 | Pack 4 — New 6 Characters Exclusive Stories & Deep Lore |
| **TOTAL** | **214** | All unique bilingual cards (EN + BN) |
---

## Pack 6 — Recurring Neighbors (6 Cards)

| ID | Title (EN) | শিরোনাম (BN) | Phase | Category | Role |
|---|---|---|---|---|---|
| `npc_tea_vendor_meet` | A Familiar Face at the Tea Stall | চায়ের দোকানে পরিচিত মুখ | early | social | Day 5 encounter; choice schedules a follow-up |
| `npc_tea_vendor_returns_favor` | Anwar Keeps His Word | আনোয়ার কথা রেখেছে | early | chain | Follow-up for helping Anwar |
| `npc_tea_vendor_remembers` | Anwar Has a Small Lead | আনোয়ারের ছোট্ট খবর | early | chain | Follow-up for moving on |
| `npc_rickshaw_driver_meet` | Rafi's Rickshaw Has a Flat | রাফির রিকশার চাকা পাংচার | mid | commute | Day 17 encounter; choice schedules a follow-up |
| `npc_rafi_repays_help` | Rafi Comes Through | রাফি কথা রাখল | mid | chain | Follow-up for helping Rafi |
| `npc_rafi_crosses_paths` | Rafi Still Helps Out | রাফি তবু সাহায্য করল | mid | chain | Follow-up for moving on |

Neighborhood route choices at the start of each ten-day stretch also nudge the event categories that appear during that stretch.

## Pack 5 — NEW Expansion (Scams, Commute, Housing & Culture) (56 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Category | Location | Tags |
|---:|---|---|---|---|---|---|---|
| 1 | `pack5_fb_advance_scam` | Facebook Page '৳200 Advance' Hoodie | ফেসবুক পেজের '৳২০০ অ্যাডভান্স' জ্যাকেট | early | scam | Facebook Marketplace | ⚠️ Danger · ➡️ Triggers: `chain_fb_page_blocked`, `chain_scam_awareness_viral` |
| 2 | `pack5_visa_ielts_fraud` | 'Guaranteed Canada Visa' Agency | '১০০% কানাডা ভিসা গ্যারান্টি' এজেন্সি | mid | scam | Banani Side Office | ⚠️ Danger |
| 3 | `pack5_fake_db_call` | Fake Police / DB 'Brother Arrested' Call | ভুয়া ডিবি পুলিশ: 'ভাই আটক হয়েছে!' | mid | scam | Unknown Caller · 9 PM | ⚠️ Danger |
| 4 | `pack5_qr_bkash_trap` | Swapped Restaurant QR Code Sticker | রেস্টুরেন্টে বদলে রাখা বিকাশ QR! | early | scam | Dhanmondi Food Court | ⚠️ Danger |
| 5 | `pack5_flat_advance_scam` | Too-Good-To-Be-True To-Let Flat | অবিশ্বাস্য সস্তা ফার্নিশড টু-লেট! | early | scam | Bashundhara R/A | ⚠️ Danger · ➡️ Triggers: `chain_cyber_gd_recovery` |
| 6 | `pack5_fake_sim_swap` | Fake Telecom 'SIM Block' KYC Call | ভুয়া অপারেটর 'সিম বন্ধ' কল | late | scam | Phone Call | ⚠️ Danger |
| 7 | `pack5_fake_charity_street` | The 'Lost Wallet' Bus-Ticket Con | 'মানিব্যাগ হারিয়েছে' বাস-টিকিট ফাঁদ | early | scam | Farmgate Footpath | ⚠️ Danger |
| 8 | `pack5_fake_daraz_job` | WhatsApp '৳500/hr Video-Like' Task | হোয়াটসঅ্যাপে 'ভিডিও লাইকে ৳৫০০' টাস্ক | mid | scam | WhatsApp Message | ⚠️ Danger · ➡️ Triggers: `chain_task_scam_bait` |
| 9 | `pack5_counterfeit_note` | Suspicious Smooth ৳1,000 Note | সন্দেহজনক মসৃণ ৳১,০০০ নোট | late | scam | Dimly Lit Grocery Shop | ⚠️ Danger |
| 10 | `pack5_parking_extortion` | Fake 'Parking Slip' Hustler | ভুয়া 'পার্কিং স্লিপ' চাঁদাবাজ | mid | scam | Dhanmondi Satmasjid Rd | ⚠️ Danger |
| 11 | `chain_fb_page_blocked` | CONSEQUENCE: Page Blocked You! | পরিণতি: ফেসবুক পেজ আপনাকে ব্লক করেছে! | early | chain | Messenger Chat | 🔗 Chain Follow-up |
| 12 | `chain_cyber_gd_recovery` | CONSEQUENCE: Cyber-Crime GD Update | পরিণতি: সাইবার ক্রাইম জিডির আপডেট | mid | chain | Police Cyber Desk | 🔗 Chain Follow-up |
| 13 | `chain_task_scam_bait` | CONSEQUENCE: 'Pay ৳5,000 to Unlock!' | পরিণতি: 'আনলক করতে ৳৫,০০০ দিন!' | mid | chain | Telegram Scam Group | ⚠️ Danger · 🔗 Chain Follow-up |
| 14 | `chain_scam_awareness_viral` | KARMA: Your Scam-Bust Post Went Viral! | কর্মফল: আপনার স্ক্যাম-সতর্কতা ভাইরাল! | mid | chain | Facebook Feed | 🔗 Chain Follow-up |
| 15 | `pack5_mrt_card_lost` | Missing Rapid Pass at MRT Gate | মেট্রো গেটে র‍্যাপিড পাস গায়েব! | early | commute | Mirpur 11 Metro Station |  |
| 16 | `pack5_expressway_jam` | Elevated Expressway Exit Bottleneck | এলিভেটেড এক্সপ্রেসওয়ে এক্সিট জ্যাম | mid | commute | Farmgate Ramp |  |
| 17 | `pack5_gabtoli_1am` | Stranded Near Gabtoli at 1 AM | রাত ১টায় গাবতলীতে আটকা! | late | commute | Gabtoli Bus Terminal · 1 AM | ⚠️ Danger |
| 18 | `pack5_badda_u_loop` | Badda Link Road U-Loop Standstill | বাড্ডা ইউ-লুপে মহাজ্যাম | mid | commute | Merul Badda |  |
| 19 | `pack5_uttara_fog` | Dense Winter Fog on Airport Road | এয়ারপোর্ট রোডে ঘন শীতের কুয়াশা | late | weather | Uttara Jasimuddin |  |
| 20 | `pack5_mohammadpur_jam` | Bosila Bridge Rush-Hour Jam | বসিলা ব্রিজে বিকেলের জ্যাম | early | commute | Mohammadpur Bosila |  |
| 21 | `pack5_rain_rickshaw_hood` | The Leaking Rickshaw Hood Drip | রিকশার ফুটা হুড দিয়ে ঘাড়ে পানি! | mid | weather | Panthapath | ➡️ Triggers: `chain_cold_flu_check` |
| 22 | `chain_cold_flu_check` | CONSEQUENCE: Monsoon Chills Hit! | পরিণতি: বৃষ্টিতে ভিজে ঠান্ডা-জ্বর! | mid | chain | Your Bed · 8 AM | 🔗 Chain Follow-up |
| 23 | `pack5_11pm_gate_lock` | Strict 11 PM Main Gate Lock | রাত ১১টার কড়া মেইন গেট তালা | early | housing | Apartment Iron Gate · 11:08 PM |  |
| 24 | `pack5_lift_card_fee` | Sudden 'Lift Access Card' Fee | হঠাৎ 'লিফট কার্ড' ৳১,০০০ ফি! | mid | housing | Building Notice Board |  |
| 25 | `pack5_sparking_switch` | Sparking Bedroom Switchboard | বেডরুমের সুইচবোর্ডে নীল স্পার্ক! | early | housing | Bedroom Wall | ➡️ Triggers: `chain_switchboard_blowout` |
| 26 | `pack5_guest_ban` | Sudden 'No Friends Visiting' Rule | হঠাৎ 'ব্যাচেলর গেস্ট নিষেধ' নিয়ম! | mid | housing | Building Lobby |  |
| 27 | `pack5_sublet_windfall` | WINDFALL: 5-Day Guest Sublet Offer! | বোনাস: ৫ দিনের গেস্ট সাবলেট অফার! | mid | housing | Friend's Group Chat |  |
| 28 | `pack5_deposit_refund` | WINDFALL: Old Flat Deposit Arrives! | বোনাস: পুরোনো বাসার অ্যাডভান্স ফেরত! | late | housing | bKash Notification |  |
| 29 | `pack5_ac_leak` | AC Dripping Straight Onto Bed | এসি থেকে সোজা বিছানায় পানি! | mid | housing | Bedroom | ➡️ Triggers: `chain_ac_mold` |
| 30 | `chain_switchboard_blowout` | CONSEQUENCE: Switchboard Short-Circuit! | পরিণতি: সুইচবোর্ডে শর্ট-সার্কিট! | mid | chain | Dark Bedroom | ⚠️ Danger · 🔗 Chain Follow-up |
| 31 | `chain_ac_mold` | CONSEQUENCE: Bucket Overflowed at 4 AM! | পরিণতি: ভোর ৪টায় বালতি উপচে বন্যা! | late | chain | Flooded Bedroom Floor | 🔗 Chain Follow-up |
| 32 | `pack5_bihari_camp_chap` | Bihari Camp Midnight Beef Chap | বিহারী ক্যাম্পে রাত ১০:৩০-এর বিফ চাপ | early | food | Mohammadpur Geneva Camp |  |
| 33 | `pack5_khilgaon_taltola` | Khilgaon Taltola Food-Street Trap | খিলগাঁও তালতলা ফুড-স্ট্রিট ফাঁদ | mid | food | Khilgaon Taltola |  |
| 34 | `pack5_concert_blackmarket` | Sold-Out Dhaka Rock Concert Ticket | সোল্ড-আউট রক কনসার্টের ব্ল্যাক টিকিট | late | scam | ICCB Gate · 5 PM | ⚠️ Danger |
| 35 | `pack5_eid_salami_ambush` | Little Cousins' Treat Ambush | ছোট কাজিনদের আইসক্রিম ট্রিট অ্যামবুশ! | late | social | Family Dawat |  |
| 36 | `pack5_thrift_bongo` | Dhaka Thrift Jacket Treasure Hunt | ঢাকা থ্রিফট জ্যাকেট ট্রেজার হান্ট | early | social | New Market / Mirpur Thrift |  |
| 37 | `pack5_cafe_reel_drama` | Café 'Minimum Order' Standoff | ক্যাফেতে 'মিনিমাম অর্ডার' ইশারা | mid | social | Dhanmondi 27 Café |  |
| 38 | `pack5_tehari_ghar` | Narinda Midnight Tehari Detour | রাত ১১:৩০-এ নারিন্দা তেহারি ঘর ট্রিপ | late | food | Old Dhaka |  |
| 39 | `pack5_relative_job_advice` | Uncle's 'Join Govt Bank' Lecture | চাচার 'সরকারি ব্যাংকে ঢোকো' লেকচার | early | social | Family Tea Table | ➡️ Triggers: `chain_uncle_referral` |
| 40 | `chain_uncle_referral` | KARMA: Uncle Sent a Paid Project! | কর্মফল: চাচা পেইড প্রজেক্ট পাঠিয়েছেন! | mid | chain | WhatsApp Message | 🔗 Chain Follow-up |
| 41 | `pack5_emi_iphone_bashundhara` | Bashundhara City '0% EMI' iPhone Pitch | বসুন্ধরা সিটির '০% ইএমআই' আইফোন অফার | early | social | Bashundhara City Level 5 | ➡️ Triggers: `chain_emi_billing_shock` |
| 42 | `pack5_emi_friend_card_favor` | Friend Wants Laptop on YOUR Card EMI | আপনার কার্ডে বন্ধুর ল্যাপটপ EMI আবদার! | early | social | Dhanmondi Tea Stall | ⚠️ Danger · ➡️ Triggers: `chain_emi_friend_ghosted` |
| 43 | `pack5_emi_credit_min_due` | Credit Card 'Minimum Due' Trap | ক্রেডিট কার্ডের 'মিনিমাম ডিউ' ফাঁদ | mid | housing | Banking App Notification | ⚠️ Danger · ➡️ Triggers: `chain_emi_interest_snowball` |
| 44 | `pack5_emi_ac_heatwave` | 41°C Heatwave 'Zero-Downpayment' AC EMI | ৪১° গরমে 'জিরো ডাউনপেমেন্ট' এসি EMI | mid | weather | Mirpur Electronics Showroom | ➡️ Triggers: `chain_emi_billing_shock` |
| 45 | `pack5_emi_bike_kisti` | Motorcycle Monthly Kisti (EMI) Deadline | মোটরসাইকেলের মাসিক কিস্তির (EMI) শেষ দিন | mid | commute | SMS Alert · 5 PM Cutoff | ⭐ Bias: rider |
| 46 | `pack5_emi_fake_card_upgrade` | Fake Bank '0% EMI & Limit Upgrade' Call | ভুয়া ব্যাংক '০% EMI ও লিমিট আপগ্রেড' কল | late | scam | Unknown 018 Caller | ⚠️ Danger |
| 47 | `pack5_emi_midnight_bnpl` | 11:59 PM '0% EMI' Flash Sale Temptation | রাত ১১:৫৯ '০% EMI' ফ্ল্যাশ সেল লোভ | early | work | Online Shopping App |  |
| 48 | `chain_emi_billing_shock` | CONSEQUENCE: First EMI Auto-Debit Hits! | পরিণতি: প্রথম EMI অটো-ডেবিট কেটেছে! | mid | chain | Bank SMS · 9:02 AM | ⚠️ Danger · 🔗 Chain Follow-up |
| 49 | `chain_emi_friend_ghosted` | CONSEQUENCE: Friend Ghosted Your EMI! | পরিণতি: বন্ধু কিস্তির আগে গায়েব! | mid | chain | Messenger · 'Delivered' | ⚠️ Danger · 🔗 Chain Follow-up |
| 50 | `chain_emi_interest_snowball` | CONSEQUENCE: 27% Interest Snowball! | পরিণতি: ২৭% চক্রবৃদ্ধি সুদের ধাক্কা! | late | chain | Credit Card Statement | ⚠️ Danger · 🔗 Chain Follow-up |
| 51 | `expat_airport_taxi_quote` | Hazrat Shahjalal 'Foreigner Fare' | হযরত শাহজালাল বিমানবন্দরে 'বিদেশি ভাড়া' | early | commute | Airport Arrival Gate | 👤 Only: expat |
| 52 | `expat_relatives_chocolate_tax` | Suitcase Full of Duty-Free Chocolates | স্যুটকেস ভর্তি ডিউটি-ফ্রি চকলেট আবদার | mid | social | Gulshan Family Gathering | 👤 Only: expat |
| 53 | `expat_dhaka_tap_water` | The Street Fuchka Immunity Test | রাস্তার ফুচকা ইমিউনিটি পরীক্ষা! | late | food | TSC / Dhanmondi Lake | 👤 Only: expat |
| 54 | `vlogger_viral_kacchi_review` | Honest Review vs. Paid Kacchi Hype | সত্যিকারের রিভিউ নাকি পেইড কাচ্চি হাইপ? | early | food | Nazirabazar Flagship Restaurant | 👤 Only: vlogger |
| 55 | `vlogger_midnight_mama_tea` | Hidden Gem 2 AM Malai Cha Discovery | রাত ২টার গোপন কয়লার মালাই চা! | mid | food | Tantibazar Alley | 👤 Only: vlogger |
| 56 | `vlogger_copyright_strike_scare` | Rival Vlogger's Fake Copyright Strike | প্রতিদ্বন্দ্বী ভ্লগারের ভুয়া কপিরাইট স্ট্রাইক! | late | work | YouTube Studio Alert | 👤 Only: vlogger |

## Base Deck (Core Dhaka 30 + Bosses & Living Bills) (65 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Category | Location | Tags |
|---:|---|---|---|---|---|---|---|
| 57 | `early_bkash_mistake` | The 'Mistaken' bKash SMS | ভুল করে বিকাশ ক্যাশ-ইন SMS | early | scam | Mirpur 10 | ⚠️ Danger · ➡️ Triggers: `chain_scammer_revenge` |
| 58 | `early_cheap_phone` | Suspiciously Cheap Flagship | অস্বাভাবিক সস্তায় ফ্ল্যাগশিপ ফোন | early | scam | Bashundhara City Basement | ⚠️ Danger · ➡️ Triggers: `chain_imei_trace` |
| 59 | `early_farmgate_gridlock` | Farmgate Rush-Hour Standstill | ফার্মগেট অফিস-টাইম জ্যাম | early | commute | Farmgate Overbridge |  |
| 60 | `early_mrt_vs_bus` | MRT Line 6 vs. Local Bus | মেট্রোরেল বনাম লোকাল বাস | early | commute | Agargaon Station |  |
| 61 | `early_singara_gamble` | The 5 PM Singara & Cha Gamble | বিকেল ৫টার সিঙ্গারা ও চা জুয়া | early | food | Nilkhet Mor |  |
| 62 | `early_mess_bazar` | Mess Bazar Turn Ambush | মেসের বাজার ও মিল-রেট ড্রামা | early | housing | Mohammadpur Tajmahal Rd | ➡️ Triggers: `chain_mess_revolt` · ⭐ Bias: bachelor |
| 63 | `early_ivac_phishing` | ৳10 Courier Micro-Fee Link | ৳১০ কুরিয়ার ফি ফিশিং লিংক | early | scam | Dhanmondi 15 | ⚠️ Danger |
| 64 | `early_office_sync` | The 5:55 PM 'Quick Sync' | বিকেল ৫:৫৫-এর 'কুইক সিঙ্ক' | early | work | Gulshan 2 | ➡️ Triggers: `chain_boss_appraisal` · ⭐ Bias: corporate |
| 65 | `early_rickshaw_elevation` | Rickshaw Mama's Monsoon Math | রিকশা মামার 'রাস্তা উঁচু' হিসাব | early | commute | Dhanmondi 27 | ➡️ Triggers: `chain_rickshaw_rescue` |
| 66 | `early_client_rush` | Midnight Client Revision | রাত ১:৩০-এ ক্লায়েন্টের রিভিশন | early | work | Uttara Sector 7 | ➡️ Triggers: `chain_client_bonus` · ⭐ Bias: freelancer |
| 67 | `early_bus_change` | The ৳500 Note Standoff | ৳২০ ভাড়ায় ৳৫০০ নোটের যুদ্ধ | early | commute | Shahbagh |  |
| 68 | `early_found_gold` | The 'Found Gold' Rickshaw Con | রাস্তায় 'সোনা কুড়িয়ে পাওয়ার' ফাঁদ | early | scam | Motijheel Shapla Chattar | ⚠️ Danger |
| 69 | `early_broadband_cut` | Excavator Cuts Your Fiber | রাস্তা খোঁড়াখুঁড়িতে ফাইবার কাটা | early | housing | Banasree |  |
| 70 | `early_wasa_water` | Suspicious WASA Tap Water | ওয়াসার পানিতে অদ্ভুত গন্ধ | early | housing | Lalmatia |  |
| 71 | `early_nilkhet_books` | Nilkhet Book & Print Hustle | নীলক্ষেতে বইয়ের দামাদামি | early | social | Nilkhet Book Market |  |
| 72 | `early_gulistan_crowd` | Gulistan Bus-Door Squeeze | গুলিস্তান বাসে ওঠার ধাক্কাধাক্কি | early | scam | Gulistan Zero Point | ⚠️ Danger |
| 73 | `mid_rampura_flood` | Rampura Monsoon Waterlogging | রামপুরা ব্রিজে কোমর পানি | mid | weather | Rampura Bridge |  |
| 74 | `mid_hacked_messenger` | Hacked Friend's Emergency Loan | বন্ধুর হ্যাকড মেসেঞ্জার থেকে ধার | mid | scam | Messenger Inbox | ⚠️ Danger |
| 75 | `mid_caretaker_hike` | Mid-Month Generator Charge Hike | মাসের মাঝে জেনারেটর বিল বৃদ্ধি | mid | housing | Mirpur DOHS Gate | ➡️ Triggers: `chain_caretaker_cutoff` |
| 76 | `mid_bikroy_laptop` | Bikroy Underpriced Laptop Meetup | বিক্রয়.কমে সস্তা ল্যাপটপ মিটআপ | mid | scam | Elephant Road Alley | ⚠️ Danger · ➡️ Triggers: `chain_bikroy_alley` |
| 77 | `mid_desco_beep` | DESCO Prepaid Meter at 2 AM | রাত ২টায় ডেসকো মিটারের বিপ বিপ | mid | housing | Khilgaon |  |
| 78 | `mid_job_agency` | Fake Job Agency Registration Fee | ভুয়া জব এজেন্সির রেজিস্ট্রেশন ফি | mid | scam | Panthapath | ⚠️ Danger |
| 79 | `mid_rideshare_loop` | Late-Night Ride Cancellation Loop | রাত ১১টায় রাইড ক্যান্সেল লুপ | mid | commute | Banani 11 |  |
| 80 | `mid_banani_lunch` | The Banani Bill-Split Trap | বনানী রোড ১১-এ বিল ভাগের ফাঁদ | mid | social | Banani Road 11 | ⭐ Bias: corporate |
| 81 | `mid_khala_quits` | Mess Khala Quits Mid-Month | মাসের মাঝেই বুয়া-খালা চলে গেলেন | mid | housing | Green Road | ⭐ Bias: bachelor |
| 82 | `mid_dengue_scare` | Sudden 102°F Fever Scare | হঠাৎ ১০২° জ্বর ও ডেঙ্গু আতঙ্ক | mid | food | Dhanmondi 8 | ➡️ Triggers: `chain_dengue_recovery` |
| 83 | `mid_payoneer_delay` | Payoneer Payout Stuck in Review | পেওনিয়ার পেমেন্ট রিভিউতে আটকে | mid | work | Home Desk | ⭐ Bias: freelancer |
| 84 | `mid_wedding_dawat` | Surprise Holud & Wedding Dawat | হঠাৎ বিয়ের দাওয়াত ও খাম | mid | social | Sena Malancha | ➡️ Triggers: `chain_friend_lifeline` |
| 85 | `mid_daraz_cod` | Mystery Cash-on-Delivery Parcel | অজানা ক্যাশ-অন-ডেলিভারি পার্সেল | mid | scam | Apartment Gate | ⚠️ Danger |
| 86 | `mid_kalboishakhi` | Sudden Kalboishakhi Squall | হঠাৎ কালবৈশাখী ঝড় | mid | weather | Karwan Bazar |  |
| 87 | `mid_sergeant_stop` | Bijoy Sarani Traffic Check | বিজয় সরণিতে ট্রাফিক চেক | mid | commute | Bijoy Sarani |  |
| 88 | `mid_telegram_crypto` | College Senior's 'VIP Trading' Pitch | বড় ভাইয়ের 'ভিআইপি ট্রেডিং' পিচ | mid | scam | Dhanmondi Lake | ⚠️ Danger |
| 89 | `late_kacchi_invite` | Midnight Kacchi & Burger Hangout | রাত ১২টায় কাচ্চি-বার্গার আড্ডা | late | social | Dhanmondi Satmasjid Rd |  |
| 90 | `late_atm_empty` | Empty ATM Before Weekend | সপ্তাহান্তের আগে এটিএম ফাঁকা | late | commute | Gulshan Circle 1 |  |
| 91 | `late_loadshedding_heat` | 38°C Load-Shedding Without IPS | আইপিএস ছাড়া ৩৮° গরমে লোডশেডিং | late | weather | Mirpur 12 |  |
| 92 | `late_cousin_tour` | Cousin Visits Dhaka Unannounced | না জানিয়ে কাজিনের ঢাকা ভ্রমণ | late | social | Hatirjheel |  |
| 93 | `late_landlord_paint` | Landlord's Sudden 'Paint' Demand | বাড়িওয়ালার হঠাৎ 'সিঁড়ি রঙের' চাঁদা | late | housing | Uttara Sector 11 |  |
| 94 | `late_old_dhaka_tehari` | Midnight Old Dhaka Tehari Run | মাঝরাতে পুরান ঢাকার তেহারি ট্রিপ | late | food | Nazirabazar |  |
| 95 | `late_salary_delay` | HR Emails: 'Salary Delayed 4 Days' | এইচআর মেইল: 'বেতন ৪ দিন দেরি হবে' | late | work | Motijheel | ⭐ Bias: corporate |
| 96 | `late_uber_surge` | 3.2x Rainstorm Surge Pricing | বৃষ্টিতে ৩.২ গুণ রাইড সার্জ | late | weather | Mohakhali Flyover |  |
| 97 | `late_phishing_bank` | Fake 'Card Blocked' Bank Call | ভুয়া 'কার্ড ব্লক' ব্যাংক কল | late | scam | Phone Call | ⚠️ Danger |
| 98 | `late_side_hustle` | Weekend Emergency Design Gig | সাপ্তাহিক ছুটিতে জরুরি ডিজাইন গিগ | late | work | Shyamoli | ➡️ Triggers: `chain_startup_equity` |
| 99 | `late_rooftop_bbq` | Building Rooftop BBQ Tax | ছাদে শীতের বারবিকিউ চাঁদা | late | social | Bashundhara R/A |  |
| 100 | `late_new_market_shoes` | Sole Split at New Market | নিউ মার্কেটে জুতার তলা খুলে গেল | late | commute | New Market Gate 2 |  |
| 101 | `late_tong_debate` | Tong-er-Cha Cricket & Politics | টিএসসিতে টং-এর চা ও ক্রিকেট তর্ক | late | social | TSC, Dhaka University |  |
| 102 | `late_pharmacy_bill` | Sudden Dust-Allergy Attack | হঠাৎ ধুলা-অ্যালার্জির আক্রমণ | late | weather | Moghbazar Flyover |  |
| 103 | `late_wifi_hog` | Mess WiFi Torrent Crisis | মেসের ওয়াইফাইয়ে টরেন্ট ক্রাইসিস | late | housing | Kalabagan | ⭐ Bias: freelancer |
| 104 | `late_final_sprint_bonus` | Month-End Cashback Surprise | মাসশেষের ক্যাশব্যাক সারপ্রাইজ | late | work | bKash / Nagad App |  |
| 105 | `chain_imei_trace` | CONSEQUENCE: The Cheap Phone | পরিণতি: সেই সস্তা ফোন! | early | chain | Kalabagan Thana Call | ⚠️ Danger · 🔗 Chain Follow-up |
| 106 | `chain_bikroy_alley` | CONSEQUENCE: Bikroy Follow-Up | পরিণতি: বিক্রয় গলির ফলো-আপ | mid | chain | Phone & Bank Alert | ⚠️ Danger · 🔗 Chain Follow-up |
| 107 | `chain_client_bonus` | CONSEQUENCE: Client Tip Arrives! | পরিণতি: ক্লায়েন্টের বোনাস এল! | early | chain | Payoneer Notification | 🔗 Chain Follow-up |
| 108 | `chain_mess_revolt` | CONSEQUENCE: Mess Audit Fallout | পরিণতি: মেস অডিটের ফলাফল | early | chain | Mohammadpur Mess | 🔗 Chain Follow-up |
| 109 | `chain_dengue_recovery` | CONSEQUENCE: Lingering Fever | পরিণতি: না কমা জ্বরের ধাক্কা | mid | chain | Square Hospital Lab | ⚠️ Danger · 🔗 Chain Follow-up |
| 110 | `chain_scammer_revenge` | CONSEQUENCE: The Scammer Returns | পরিণতি: সেই প্রতারক আবার ফিরেছে! | early | chain | Caller ID Spoof | ⚠️ Danger · 🔗 Chain Follow-up |
| 111 | `chain_rickshaw_rescue` | KARMA: The Rickshaw Mama Remembers! | কর্মফল: রিকশা মামা আপনাকে চিনেছে! | mid | chain | Dhanmondi Rainstorm | 🔗 Chain Follow-up |
| 112 | `chain_boss_appraisal` | CONSEQUENCE: Boss Noticed Your Hustle | পরিণতি: বস আপনার পরিশ্রম দেখেছে | mid | chain | Gulshan Corner Office | 🔗 Chain Follow-up · ➡️ Triggers: `chain_burnout_payoff` |
| 113 | `chain_burnout_payoff` | ARC FINALE: Pitch Day Verdict | চূড়ান্ত পর্ব: পিচ ডে রায়! | mid | chain | Boardroom 4B | 🔗 Chain Follow-up |
| 114 | `chain_caretaker_cutoff` | CONSEQUENCE: Caretaker's Petty Revenge | পরিণতি: কেয়ারটেকারের প্রতিশোধ | mid | chain | 6th Floor Bathroom | ⚠️ Danger · 🔗 Chain Follow-up |
| 115 | `chain_friend_lifeline` | KARMA: Your Friend's Payback | কর্মফল: বন্ধুর দারুণ প্রতিদান | late | chain | WhatsApp Voice Note | 🔗 Chain Follow-up |
| 116 | `chain_startup_equity` | CONSEQUENCE: Startup Launch Day | পরিণতি: স্টার্টআপ লঞ্চ ডে | late | chain | Banani Co-working | 🔗 Chain Follow-up |
| 117 | `boss_day10_rent` | BOSS DAY 10: Rent & Utility Reckoning | বস ডে ১০: বাড়িভাড়া ও বিল দিবস | early | housing | Landlord's Ground Floor | ⚠️ Danger |
| 118 | `boss_day15_living` | DAY 15: Mid-Month Bazar & Bills | দিন ১৫: মাসের মাঝের বাজার ও বিল | mid | housing | Karwan Bazar & Utility App |  |
| 119 | `boss_day25_living` | DAY 25: Month-End Living Reckoning | দিন ২৫: মাসশেষের খরচ ও মিল বিল | late | housing | Mess / Flat Account |  |
| 120 | `boss_day20_crisis` | BOSS DAY 20: The Great Dhaka Gridlock | বস ডে ২০: মহা-জ্যাম ও বর্ষা ক্রাইসিস | mid | weather | Mohakhali to Mirpur | ⚠️ Danger |
| 121 | `boss_day30_payday` | BOSS DAY 30: The Final Payday Hurdle | বস ডে ৩০: বেতনের শেষ ধাপ! | late | work | Dhaka City · 11:00 PM |  |

## Pack 2 — Urban Chaos & Hustle Expansion (39 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Category | Location | Tags |
|---:|---|---|---|---|---|---|---|
| 122 | `pack2_aunty_biye` | Aunty's Marriage Ambush | আন্টির 'বিয়ের বয়স' অ্যামবুশ | early | social | Family Dinner, Uttara | ➡️ Triggers: `chain_aunty_biodata` |
| 123 | `pack2_tsc_charger` | Stranded Student at TSC | টিএসসিতে চার্জহীন ছাত্র | early | social | TSC, Dhaka University | ➡️ Triggers: `chain_tsc_referral` |
| 124 | `pack2_jeans_monsoon` | Your Only Clean Jeans vs. Rain | একমাত্র পরিষ্কার জিন্স বনাম বৃষ্টি | early | weather | Balcony Clothesline |  |
| 125 | `pack2_rickshaw_chain` | Rickshaw Chain Snaps Mid-Road | রাস্তার মাঝে রিকশার চেইন ছিঁড়ল | early | commute | Bijoy Sarani Signal |  |
| 126 | `pack2_atomic_habits` | Traffic Jam Book Hawker | জ্যামে বই হকারের অফার | early | commute | Mohakhali Signal |  |
| 127 | `pack2_barber_massage` | The Surprise Barber Head Massage | সেলুনে সারপ্রাইজ হেড ম্যাসাজ | early | social | Mirpur 11 Salon |  |
| 128 | `pack2_gas_pressure` | Zero Gas Pressure at Breakfast | সকালের নাস্তায় গ্যাস গায়েব | early | housing | Mess Kitchen |  |
| 129 | `pack2_street_cat` | Gatekeeper Ginger Cat | সিঁড়ির দারোয়ান কমলা বিড়াল | early | social | Apartment Entrance |  |
| 130 | `pack2_bank_lunch` | The 1:15 PM Bank 'Lunch Break' | দুপুর ১:১৫-এ ব্যাংকের 'লাঞ্চ ব্রেক' | early | work | Motijheel Bank Branch |  |
| 131 | `pack2_fuchka_naga` | Extra Naga Morich Fuchka Dare | এক্সট্রা নাগা মরিচ ফুচকা চ্যালেঞ্জ | early | food | Bailey Road |  |
| 132 | `pack2_mosquito_racket` | 1 AM Mosquito Racket Dies | রাত ১টায় মশার র‍্যাকেটের চার্জ শেষ | early | housing | Bedroom |  |
| 133 | `pack2_flash_sale` | 11.11 Midnight Flash Sale Trap | ১১.১১ মধ্যরাতের ফ্ল্যাশ সেল ফাঁদ | mid | scam | Shopping App · 12:01 AM | ⚠️ Danger · ➡️ Triggers: `chain_smartwatch_verdict` |
| 134 | `pack2_cloud_kitchen` | Friend's Overpriced Cloud Kitchen | বন্ধুর দামি ক্লাউড কিচেন | mid | social | Instagram DM | ➡️ Triggers: `chain_cloud_kitchen_boom` |
| 135 | `pack2_wobbly_fan` | The 3 AM Wobbly Ceiling Fan | রাত ৩টায় নড়বড়ে সিলিং ফ্যান | mid | housing | Bedroom Ceiling | ➡️ Triggers: `chain_fan_electrician` |
| 136 | `pack2_wrong_flyover` | Pathao Takes the Wrong Flyover | ভুল ফ্লাইওভারে উঠে গেল পাঠাও! | mid | commute | Elevated Expressway Ramp |  |
| 137 | `pack2_canada_uncle` | Uncle's 'Son in Canada' Lecture | চাচার 'কানাডায় থাকা ছেলে' লেকচার | mid | social | Drawing Room |  |
| 138 | `pack2_gym_scam` | Shady '70% Off' Gym Promo | সন্দেহজনক '৭০% ছাড়' জিম অফার | mid | scam | Dhanmondi 27 | ⚠️ Danger |
| 139 | `pack2_fridge_biryani` | The Stolen Fridge Biryani | ফ্রিজ থেকে কাচ্চি চুরি! | mid | housing | Shared Mess Fridge | ⭐ Bias: bachelor |
| 140 | `pack2_office_lift` | Stuck in the Office Elevator | অফিসের লিফটে ১২ মিনিট আটকা! | mid | work | Banani Tower · Floor 6 | ⭐ Bias: corporate |
| 141 | `pack2_next_uber` | The 'Next Uber' Tong Pitch | টং দোকানে 'নেক্সট উবার' পিচ | mid | work | BUET / DU Area |  |
| 142 | `pack2_couple_photo` | 'Bhai, Ekta Chobi Tule Den' | 'ভাই, একটা ছবি তুলে দেন' | mid | social | Hatirjheel Bridge |  |
| 143 | `pack2_power_surge` | Voltage Surge Fries Charger | ভোল্টেজ সার্জে চার্জার পুড়ল! | mid | housing | Desk Socket |  |
| 144 | `pack2_street_dogs` | Midnight Lane Dog Patrol | মাঝরাতে গলির কুকুর পাহারা | late | commute | Quiet Goli · 12:30 AM |  |
| 145 | `pack2_friend_debt` | The 'Returning Thursday' Debt | 'বৃহস্পতিবার দিচ্ছি' সেই ধার | late | social | bKash Request |  |
| 146 | `pack2_fun_friday` | HR's 'Mandatory Fun' 7 AM Cricket | এইচআরের 'বাধ্যতামূলক' সকাল ৭টার ক্রিকেট | late | work | Gulshan Park | ⭐ Bias: corporate |
| 147 | `pack2_star_falooda` | Midnight Star Kabab Craving | মাঝরাতে স্টার কাবাব ফালুদার নেশা | late | food | Dhanmondi 2 |  |
| 148 | `pack2_tong_shelter` | 15 Strangers Under One Tong Awning | এক টং-এর নিচে ১৫ জন অচেনা মানুষ | late | weather | Shahbagh Corner |  |
| 149 | `pack2_cng_meter` | The 'Meter Noshto' CNG Standoff | 'মিটার নষ্ট' সিএনজি যুদ্ধ | late | commute | Uttara House Building |  |
| 150 | `pack2_water_overflow` | Rooftop Tank Waterfall | ছাদের ট্যাংক উপচে সিঁড়িতে ঝরনা | late | housing | Stairwell |  |
| 151 | `pack2_broken_bus_seat` | The Spring-Loaded Bus Seat | ভাঙা স্প্রিংওয়ালা বাসের সিট | late | commute | Mirpur Road |  |
| 152 | `pack2_mystery_meds` | Pharmacy 'Same Formula' Pitch | ফার্মেসির 'একই ফর্মুলা' ওষুধ | late | food | Local Pharmacy |  |
| 153 | `pack2_creative_omelette` | Day-28 Empty Fridge Alchemy | ২৮ তারিখের খালি ফ্রিজের জাদু | late | food | Mess Kitchen |  |
| 154 | `pack2_uber_folk` | 90s Heartbreak Folk at Max Volume | ফুল ভলিউমে ৯০ দশকের বিরহের গান | late | commute | Late-Night Ride |  |
| 155 | `pack2_balcony_spy` | The CCTV Neighbor Aunty | সিসিটিভি প্রতিবেশী আন্টি | late | housing | Opposite Balcony |  |
| 156 | `chain_aunty_biodata` | CONSEQUENCE: Aunty's Bio-Data Drop! | পরিণতি: আন্টির বায়োডাটা ড্রপ! | early | chain | WhatsApp PDF · 4.2 MB | 🔗 Chain Follow-up |
| 157 | `chain_tsc_referral` | KARMA: TSC Student's Surprise Call! | কর্মফল: টিএসসির সেই ছাত্রের কল! | mid | chain | Phone Call | 🔗 Chain Follow-up |
| 158 | `chain_smartwatch_verdict` | CONSEQUENCE: The 11.11 Smartwatch Arrives | পরিণতি: ১১.১১ স্মার্টওয়াচ চলে এল! | mid | chain | Apartment Gate | 🔗 Chain Follow-up |
| 159 | `chain_cloud_kitchen_boom` | KARMA: Friend's Burger Goes Viral! | কর্মফল: বন্ধুর বার্গার ভাইরাল! | late | chain | Doorstep Delivery | 🔗 Chain Follow-up |
| 160 | `chain_fan_electrician` | CONSEQUENCE: Electrician During Zoom Call | পরিণতি: জুম কলের মাঝে ইলেকট্রিশিয়ান! | mid | chain | Your Room · 11:00 AM | 🔗 Chain Follow-up |

## Pack 3 — Character Storylines & Extra Chains (20 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Category | Location | Tags |
|---:|---|---|---|---|---|---|---|
| 161 | `char_bcs_nilkhet_guides` | Nilkhet BCS Digest Frenzy | নীলক্ষেতে বিসিএস ডাইজেস্ট ঝড় | early | work | Nilkhet Book Market | ➡️ Triggers: `chain_bcs_mock_rank` · ⭐ Bias: bcs |
| 162 | `char_bcs_viva_coaching` | The 'Guaranteed Viva' Coaching Pitch | '১০০% কমন ক্যাডার সাজেশন' কোচিং | mid | scam | Farmgate Coaching Hub | ⚠️ Danger · ⭐ Bias: bcs |
| 163 | `char_bcs_relatives_cadre` | 'BCS Result Koto Dur?' Ambush | 'বিসিএস রেজাল্ট কতদূর?' জেরা | late | social | Chacha's Drawing Room | ⭐ Bias: bcs |
| 164 | `chain_bcs_mock_rank` | CONSEQUENCE: Top 5 in BCS Mock Test! | পরিণতি: বিসিএস মক টেস্টে টপ ৫! | early | chain | Farmgate Notice Board | 🔗 Chain Follow-up |
| 165 | `char_doc_ward_shift` | 36-Hour Emergency Ward Double Shift | ৩৬ ঘণ্টার ইমারজেন্সি ডাবল শিফট | early | work | Hospital Emergency Ward | ➡️ Triggers: `chain_doctor_grateful_patient` · ⭐ Bias: doctor |
| 166 | `char_doc_canteen_2am` | 2 AM Hospital Canteen Run | রাত ২টায় মেডিকেল ক্যান্টিন | mid | food | Medical Canteen | ⭐ Bias: doctor |
| 167 | `char_doc_night_chamber` | Private Clinic Night-Duty Offer | প্রাইভেট ক্লিনিকে নাইট ডিউটি অফার | late | work | Panthapath Clinic | ⭐ Bias: doctor |
| 168 | `chain_doctor_grateful_patient` | KARMA: Patient's Family Returns! | কর্মফল: রোগীর পরিবার ফিরে এসেছে! | mid | chain | Hospital Corridor | 🔗 Chain Follow-up |
| 169 | `char_rider_vip_airport` | Airport Rush: '25 Mins or Miss Flight!' | এয়ারপোর্ট রাশ: '২৫ মিনিটে ফ্লাইট!' | early | commute | Mirpur 10 to HSIA | ➡️ Triggers: `chain_rider_regular_client` · ⭐ Bias: rider |
| 170 | `char_rider_fuel_queue` | 1-Hour Octane Pump Queue | পাম্পে অকটেনের ১ ঘণ্টার লাইন | mid | commute | Mohakhali Filling Station | ⭐ Bias: rider |
| 171 | `char_rider_clutch_snap` | Clutch Cable Snaps on Flyover | ফ্লাইওভারে ক্লাচ ক্যাবল ছিঁড়ল! | late | commute | Mohakhali Flyover | ⭐ Bias: rider |
| 172 | `chain_rider_regular_client` | KARMA: VIP Wants Daily Office Drops! | কর্মফল: ভিআইপি-র ডেইলি কন্ট্রাক্ট! | mid | chain | WhatsApp Message | 🔗 Chain Follow-up |
| 173 | `char_creator_banani_reel` | Banani 11 Viral Matcha Reel | বনানী ১১ ভাইরাল ম্যাচা রিল | early | social | Banani Road 11 Café | ➡️ Triggers: `chain_creator_brand_deal` · ⭐ Bias: creator |
| 174 | `char_creator_hater_storm` | Comment Section Troll Wave | কমেন্ট বক্সে ট্রল ঝড় | mid | social | Instagram Notifications | ⭐ Bias: creator |
| 175 | `char_creator_barter_trap` | 'Free Burger for 3 Reels' Barter | '১ বার্গারে ৩ রিল' বার্টার অফার | late | work | Dhanmondi Restaurant DM | ⭐ Bias: creator |
| 176 | `chain_creator_brand_deal` | CONSEQUENCE: Skincare Brand Collab! | পরিণতি: স্কিনকেয়ার ব্র্যান্ড কোলাব! | mid | chain | Email Inbox | 🔗 Chain Follow-up |
| 177 | `char_founder_angel_coffee` | Angel Investor Coffee at Gulshan 2 | গুলশান ২-এ অ্যাঞ্জেল ইনভেস্টর কফি | early | work | North End, Gulshan 2 | ➡️ Triggers: `chain_founder_term_sheet` · ⭐ Bias: founder |
| 178 | `char_founder_aws_bill` | AWS Bill Hits Your Dollar Card | ডলার কার্ডে AWS ক্লাউড বিল! | mid | work | Bank SMS Alert | ⭐ Bias: founder |
| 179 | `char_founder_cofounder` | Co-Founder Burnout Crisis | কো-ফাউন্ডারের বার্নআউট ক্রাইসিস | late | social | Banani Rooftop | ⭐ Bias: founder |
| 180 | `chain_founder_term_sheet` | CONSEQUENCE: Angel Bridge Grant! | পরিণতি: অ্যাঞ্জেল ব্রিজ গ্রান্ট! | mid | chain | Gulshan Boardroom | 🔗 Chain Follow-up |

## Pack 4 — New 6 Characters Exclusive Stories & Deep Lore (28 Cards)

| # | ID | Title (EN) | শিরোনাম (BN) | Phase | Category | Location | Tags |
|---:|---|---|---|---|---|---|---|
| 181 | `excl_bachelor_tuition` | Tuition Aunty's Fee Negotiation | টিউশন আন্টির বেতন দরদাম | early | work | Dhanmondi 9/A | ➡️ Triggers: `chain_tuition_bonus` · 👤 Only: bachelor |
| 182 | `excl_bachelor_exam_night` | Semester Final All-Nighter | সেমিস্টার ফাইনালের সারারাত পড়া | mid | work | Mess Study Table · 3 AM | 👤 Only: bachelor |
| 183 | `excl_bachelor_roommate_cousins` | Roommate's 4 Surprise Village Cousins | রুমমেটের ৪ জন কাজিন হঠাৎ হাজির | late | housing | Shared Mess Room | 👤 Only: bachelor |
| 184 | `chain_tuition_bonus` | KARMA: Student Aces Mock Exam! | কর্মফল: ছাত্র মক টেস্টে ফাটিয়েছে! | mid | chain | Dhanmondi 9/A | 🔗 Chain Follow-up |
| 185 | `excl_corp_kpi_review` | Quarterly KPI Self-Review | কোয়ার্টারলি KPI সেল্ফ-রিভিউ | early | work | Gulshan Glass Cabin | ➡️ Triggers: `chain_corporate_promo` · 👤 Only: corporate |
| 186 | `excl_corp_biometric` | 9:01 AM Biometric Punch Panic | সকাল ৯:০১ বায়োমেট্রিক পাঞ্চ আতঙ্ক! | mid | work | Office Lobby | 👤 Only: corporate |
| 187 | `excl_corp_linkedin` | Boss's 'Mandatory' LinkedIn Essay | বসের 'বাধ্যতামূলক' লিংকডইন পোস্ট | late | work | Office Slack | 👤 Only: corporate |
| 188 | `chain_corporate_promo` | CONSEQUENCE: KPI Review Verdict! | পরিণতি: KPI রিভিউয়ের রায়! | mid | chain | HR Conference Room | 🔗 Chain Follow-up |
| 189 | `excl_free_top_rated` | Upwork Top-Rated Badge Unlocked! | আপওয়ার্ক টপ-রেটেড ব্যাজ আনলক! | early | work | Freelance Dashboard | ➡️ Triggers: `chain_retainer_offer` · 👤 Only: freelancer |
| 190 | `excl_free_scope_creep` | 'One Tiny Free Logo Tweak' | 'ছোট্ট একটু ফ্রি লোগো টুইক' | mid | work | Upwork Chat | 👤 Only: freelancer |
| 191 | `excl_free_usd_rate` | Dollar Exchange Rate Spike | ডলার রেট হঠাৎ বেড়েছে! | late | work | Bank Remittance App | 👤 Only: freelancer |
| 192 | `chain_retainer_offer` | CONSEQUENCE: US Monthly Retainer! | পরিণতি: আমেরিকান মাসিক রিটেইনার! | mid | chain | Zoom Offer Call | 🔗 Chain Follow-up |
| 193 | `excl_puran_chawkbazar` | Chawkbazar Family Shop Rent | চকবাজারে পারিবারিক দোকানের ভাড়া | early | work | Chawkbazar Wholesale Lane | ➡️ Triggers: `chain_puran_festival` · 👤 Only: puran_dhaka |
| 194 | `excl_puran_bakarkhani` | 6 AM Bakarkhani & Nihari Run | ভোর ৬টায় বাকরখানি ও নিহারি | early | food | Nawabpur Road | 👤 Only: puran_dhaka |
| 195 | `excl_puran_shakrain` | Shakrain Rooftop Kite Battle! | সাকরাইনে ছাদে ঘুড়ি কাটার যুদ্ধ! | mid | social | Laxmibazar Rooftop | 👤 Only: puran_dhaka |
| 196 | `excl_puran_shankhari` | Shankhari Bazar Antique Find | শাঁখারীবাজারে অ্যান্টিক পকেট ঘড়ি | late | social | Shankhari Bazar | 👤 Only: puran_dhaka |
| 197 | `excl_puran_bakshish` | Friday Jummah Cousin Bakshish | জুমার পর কাজিনদের সালামি লাইন | late | social | Lalbagh Family House | 👤 Only: puran_dhaka |
| 198 | `chain_puran_festival` | KARMA: Chawkbazar Merchant Feast! | কর্মফল: চকবাজার ব্যবসায়ীদের দাওয়াত! | mid | chain | Chawkbazar | 🔗 Chain Follow-up |
| 199 | `excl_bcs_library` | 7 AM Public Library Seat Sprint | সকাল ৭টায় পাবলিক লাইব্রেরি সিট দৌড় | mid | work | Shahbagh Public Library | 👤 Only: bcs |
| 200 | `excl_bcs_tea_gk` | Tong-Stall Current Affairs Quiz | টং দোকানে সাধারণ জ্ঞান কুইজ | late | social | Nilkhet Tea Stall | 👤 Only: bcs |
| 201 | `excl_doc_stethoscope` | Missing Stethoscope on Ward 4 | ওয়ার্ড ৪-এ স্টেথোস্কোপ গায়েব! | early | work | Medicine Ward 4 | 👤 Only: doctor |
| 202 | `excl_doc_prof_viva` | Professor's Surprise Bedside Viva | প্রফেসরের সারপ্রাইজ বেডসাইড ভাইভা | late | work | Hospital Ward | 👤 Only: doctor |
| 203 | `excl_rider_rain_surge` | 3.5x Rainstorm Surge Jackpot | বৃষ্টিতে ৩.৫ গুণ সার্জ জ্যাকপট! | mid | weather | Gulshan to Uttara | 👤 Only: rider |
| 204 | `excl_rider_helmet` | Passenger Refuses Helmet | যাত্রী হেলমেট পরতে নারাজ! | late | commute | Farmgate Checkpoint | 👤 Only: rider |
| 205 | `excl_creator_tripod` | Tripod Snaps Mid-Livestream! | লাইভের মাঝে ট্রাইপড ভেঙে গেল! | early | work | Home Studio | 👤 Only: creator |
| 206 | `excl_creator_copyright` | Trending Audio Copyright Claim | ট্রেন্ডিং গানে কপিরাইট স্ট্রাইক! | late | work | Creator Studio Alert | 👤 Only: creator |
| 207 | `excl_founder_staging_db` | Intern Drops the Staging DB! | ইন্টার্ন স্টেজিং ডাটাবেজ ডিলিট করেছে! | early | work | Slack #engineering | 👤 Only: founder |
| 208 | `excl_founder_pitch_comp` | Dhaka Startup Pitch Night | ঢাকা স্টার্টআপ পিচ নাইট | late | work | ICT Tower, Agargaon | 👤 Only: founder |

