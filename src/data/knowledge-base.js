// src/data/knowledge-base.js
// ─────────────────────────────────────────────────────────────────────────────
// DROPZONE AI — LOCAL KNOWLEDGE BASE
// No API. No internet. Pure data. The bot reads ONLY from this file.
// To add knowledge: add a new entry to the correct section below.
// Each entry has: keywords[] (what triggers it) + response (what the bot says)
// ─────────────────────────────────────────────────────────────────────────────

export const KB = [

  // ── PUBG: ASSAULT RIFLES ─────────────────────────────────────────────────
  {
    id: "m416",
    keywords: ["m416", "m4", "416"],
    topic: "PUBG Weapon",
    title: "M416 — The Meta King",
    response: `The M416 is the most consistent AR in PUBG — and for good reason. 🔥

📌 STATS
• Ammo: 5.56mm | Damage: 41 | Mag: 30
• Recoil: Low-Medium | Fire Rate: High

🔧 BEST ATTACHMENTS
• Compensator (reduces recoil most)
• Vertical Foregrip
• Extended Quickdraw Mag
• 4x or 6x Scope

⚡ PRO TIPS
• Full auto within 100m — single tap beyond that
• With compensator it's practically a laser at 150m
• Pair with AKM: M416 for mid range, AKM for close
• ALWAYS priority loot if you see it — don't leave it behind

The M416 is your Chicken Dinner weapon. Master it first. 🍗`
  },
  {
    id: "akm",
    keywords: ["akm", "ak", "7.62"],
    topic: "PUBG Weapon",
    title: "AKM — The Beast",
    response: `AKM hits DIFFERENT. Hardest slapper in the AR class. 💥

📌 STATS
• Ammo: 7.62mm | Damage: 47 | Mag: 30
• Recoil: HIGH | Fire Rate: Medium

🔧 BEST ATTACHMENTS
• Compensator — MANDATORY, don't use anything else
• Vertical or Angled Foregrip
• Extended Quickdraw Mag

⚡ PRO TIPS
• One-shots level 1 helmet with a headshot
• Destroys level 2 armor FAST
• Keep fights within 80-100m — it gets wild beyond that
• Pull your mouse DOWN hard while firing to control recoil
• Spray in short 4-5 bullet bursts at medium range

COMBO: AKM (close) + M416 (mid) = unstoppable loadout. 👑`
  },
  {
    id: "groza",
    keywords: ["groza"],
    topic: "PUBG Weapon",
    title: "Groza — Airdrop Monster",
    response: `Groza is BROKEN. If you find one — drop everything and grab it. 🚁

📌 STATS
• Ammo: 7.62mm | Damage: 49 | Fire Rate: INSANE
• Source: AIR DROP ONLY

⚡ PRO TIPS
• Highest DPS of any AR in the game
• Deletes players in under 0.3 seconds at close range
• No muzzle attachment slot — it's just raw power
• Pair with a sniper for the perfect loadout
• If you hear a crate drop nearby — ROTATE. This gun wins games.

Warning: Other squads WILL third-party you for this gun. Play smart after looting a crate. 🎯`
  },
  {
    id: "m762",
    keywords: ["m762", "beryl", "762 ar"],
    topic: "PUBG Weapon",
    title: "M762 / Beryl — High Risk High Reward",
    response: `The M762 (Beryl) is for players who want MAXIMUM damage and don't fear recoil. 🔥

📌 STATS
• Ammo: 7.62mm | Damage: 46 | Fire Rate: High
• Recoil: VERY HIGH (pulls left then right)

🔧 BEST ATTACHMENTS
• Compensator (essential)
• Angled Foregrip
• Extended Quickdraw Mag

⚡ PRO TIPS
• Recoil pattern: UP → LEFT → RIGHT. Learn it in training mode.
• Short bursts (3-4 bullets) at medium range
• In close range full-auto — the DPS is insane
• Underrated by beginners, LOVED by pros
• Practice the recoil pattern on a wall for 10 mins — game changer

High skill ceiling = high reward. One of the deadliest guns in the right hands. 💪`
  },
  {
    id: "scar",
    keywords: ["scar", "scar-l", "scarl"],
    topic: "PUBG Weapon",
    title: "SCAR-L — The Reliable One",
    response: `SCAR-L is the most beginner-friendly AR in PUBG. Not flashy, just solid. ✅

📌 STATS
• Ammo: 5.56mm | Damage: 40 | Mag: 30
• Recoil: VERY LOW | Fire Rate: High

⚡ PRO TIPS
• Easiest AR to control in the game
• Great when you're still learning spray control
• Use it until you find an M416 — then upgrade
• Takes all the same attachments as M416
• Reliable in all situations — the 'never let you down' gun

Perfect starter AR. Zero excuses with this in your hands. 🎮`
  },

  // ── PUBG: SNIPERS ────────────────────────────────────────────────────────
  {
    id: "awm",
    keywords: ["awm", "magnum", ".300"],
    topic: "PUBG Sniper",
    title: "AWM — The God Sniper",
    response: `AWM is the ONLY gun that one-shots a level 3 helmet. It's a game-ender. 👑

📌 STATS
• Ammo: .300 Magnum (CRATE ONLY — very limited)
• Damage: 105 base
• Source: AIR DROP ONLY

⚡ PRO TIPS
• One-shot ANY helmet including level 3 = instant kill
• Carry MAX 20 bullets — ammo is extremely rare
• NEVER spray. Every shot is precious.
• 8x scope is the perfect pairing
• If you have AWM in final circle, you CONTROL the game
• Other players will rush you for it — stay hidden after shots

With AWM in your hands, you're not playing PUBG — you're playing a different game. 🎯`
  },
  {
    id: "kar98",
    keywords: ["kar98", "kar", "karabiner", "k98"],
    topic: "PUBG Sniper",
    title: "Kar98k — The Icon",
    response: `The Kar98k is THE most iconic gun in PUBG. A Kar98 headshot is peak satisfaction. 🎯

📌 STATS
• Ammo: 7.62mm | Damage: 75
• One-shots: Level 1 & 2 helmets

🔧 BEST ATTACHMENTS
• 4x or 6x Scope
• Cheekpad (stability)
• Suppressor if you find it

⚡ PRO TIPS
• At 100m — aim slightly above head
• At 300m — aim about 3 mildots ABOVE the target (bullet drop!)
• Bolt-action = one shot, then you're vulnerable — make it count
• Best used from cover — peek, shoot, hide
• The Kar98 carries more skill expression than any gun in PUBG

Nothing in this game sounds better than a Kar98 headshot. Go learn it. 🔥`
  },
  {
    id: "mini14",
    keywords: ["mini14", "mini 14", "mini-14"],
    topic: "PUBG Sniper",
    title: "Mini-14 — The Silent Suppressor",
    response: `Mini-14 is the DMR that punishes enemies from 200-400m without them knowing where you are. 👻

📌 STATS
• Ammo: 5.56mm | Damage: 46 | Semi-auto
• Fire Rate: HIGH for a sniper

🔧 BEST COMBO
• 8x Scope + Suppressor + Extended Mag = SILENT BEAST

⚡ PRO TIPS
• Low recoil = fast follow-up shots
• Suppressor hides muzzle flash — enemies don't know your position
• Great for zone suppression — keep enemies pinned while team rotates
• Not a one-shot weapon — aim for body + follow-up headshot
• Pairs perfectly with an AR for a complete loadout`
  },

  // ── PUBG: SMGs ───────────────────────────────────────────────────────────
  {
    id: "vector",
    keywords: ["vector"],
    topic: "PUBG Weapon",
    title: "Vector — The Close Range Shredder",
    response: `The Vector has the HIGHEST fire rate in PUBG. It's a human blender at close range. ⚡

📌 STATS
• Ammo: .45 ACP | Damage: 31 | Mag: 13 (tiny!)
• Fire Rate: EXTREMELY HIGH

🔧 CRITICAL ATTACHMENT
• Extended Mag — MANDATORY. Default 13 bullets is not enough.
• Suppressor for sneaky plays

⚡ PRO TIPS
• Destroys enemies in under 0.5 seconds within 30m
• Useless beyond 50m — don't even try
• Always have an AR as your secondary
• Good for hot drops and close-quarters buildings
• Catch enemies reloading with this — they won't survive

If someone pushes you in a building and you have a Vector — they're dead. 💀`
  },
  {
    id: "ump",
    keywords: ["ump", "ump45", "ump9"],
    topic: "PUBG Weapon",
    title: "UMP45 — The Beginner's Best Friend",
    response: `UMP45 is the most forgiving gun in PUBG. Low recoil, decent damage, easy to use. ✅

📌 STATS
• Ammo: .45 ACP | Damage: 39 | Recoil: VERY LOW

⚡ PRO TIPS
• Perfect early game weapon while you search for an AR
• Great for close-medium range (within 80m)
• Takes most SMG attachments — add a suppressor if you can
• Don't overthink it — point and shoot
• Underrated in final circles for close-range surprises`
  },

  // ── PUBG: MAPS ───────────────────────────────────────────────────────────
  {
    id: "erangel",
    keywords: ["erangel", "georgopol", "pochinki", "school", "military base", "rozhok"],
    topic: "PUBG Map",
    title: "Erangel — The Classic",
    response: `Erangel is the OG PUBG map. Know it better than your home. 🗺️

📍 HOT DROPS (high loot, high risk)
• Pochinki — Center of the map, always contested
• School — Small area, intense fights, great loot
• Military Base (south island) — Best loot on the map, hardest fights
• Rozhok — Mid-map, always someone landing there

📍 SAFE DROPS (chill loot, less action)
• Gatka, Primorsk, Mylta Power

⚡ STRATEGY TIPS
• Erangel is HUGE — use vehicles or you'll miss the zone
• Always park vehicles BEHIND buildings — not in the open
• Hills = king. High ground wins 80% of final circles here
• Center of map = danger. Edges = safer rotation
• Final circle loves the hills near Georgopol or central fields

Master Erangel first. It's the most balanced map for learning the game. 🏆`
  },
  {
    id: "miramar",
    keywords: ["miramar", "desert", "pecado", "los leones", "hacienda"],
    topic: "PUBG Map",
    title: "Miramar — Desert Sniper's Paradise",
    response: `Miramar is the sniper map. Long sightlines. Open terrain. Vehicles are life. 🏜️

📍 HOT DROPS
• Pecado — Casino area. Always people here.
• Los Leones — Biggest city. Great loot, lots of buildings.
• Hacienda del Patron — The castle. Incredible loot but EVERYONE goes there.
• El Pozo — Decent loot, consistent fights.

⚡ STRATEGY TIPS
• Kar98 + Mini-14 is the MIRAMAR META
• Vehicles are MANDATORY — distances between towns are massive
• Use rocks and hills for cover during rotation
• Never run in the open — you're a free kill
• The terrain itself is cover — use every boulder and ridge
• Hacienda loot is worth it IF you land confidently

If you can't snipe, Miramar will punish you. Practice your Kar98. 🎯`
  },
  {
    id: "sanhok",
    keywords: ["sanhok", "bootcamp", "ruins", "cave", "paradise resort"],
    topic: "PUBG Map",
    title: "Sanhok — Non-Stop Action",
    response: `Sanhok is CHAOS. Small map, 100 players, constant fights. Buckle up. 🌴

📍 HOT DROPS
• Bootcamp — Hardest drop in PUBG. Military compound. 10+ enemies guaranteed.
• Ruins — Always people here. Great early loot.
• Cave — Central location. High risk but solid loot.
• Paradise Resort — Consistent fights, good buildings.

⚡ STRATEGY TIPS
• Zone closes MUCH FASTER on Sanhok — always watch the timer
• ARs and SMGs dominate here — snipers are less useful
• The map is jungle — use trees for cover when rotating
• You WILL encounter enemies every 2 minutes. Stay ready.
• Don't camp — the zone will force you to move constantly
• Bootcamp only if you're confident. It's a bloodbath.

Sanhok is the best map for practice. Every game = 10 fights. 🔥`
  },
  {
    id: "karakin",
    keywords: ["karakin", "sticky", "explosive"],
    topic: "PUBG Map",
    title: "Karakin — 15 Minutes of Pure War",
    response: `Karakin is the most intense map in PUBG. 64 players. 2x2km. 15-minute games. ⚡

📍 KEY INFO
• Smallest map. Zone closes EXTREMELY fast.
• Only 64 players (not 100) but same intensity
• Special mechanic: Sticky Bombs can destroy walls — no hiding!

⚡ STRATEGY TIPS
• Don't land far from action — the zone catches up instantly
• Loot fast, fight fast, move fast
• No time for camping — you'll die to zone
• Great map for practicing aggressive play
• Buildings are NOT safe cover — walls can be blown up

Play Karakin when you want to practice fighting, not surviving. Pure combat. 💥`
  },

  // ── FREE FIRE: WEAPONS ───────────────────────────────────────────────────
  {
    id: "m1887",
    keywords: ["m1887", "1887", "shotgun ff", "double barrel"],
    topic: "Free Fire Weapon",
    title: "M1887 — Free Fire's Most Feared Gun",
    response: `The M1887 has been terrorizing Free Fire lobbies for years. Two shots = dead. 💀

📌 STATS
• Type: Shotgun | Range: SHORT (15m max)
• Damage: EXTREMELY HIGH

⚡ PRO TIPS
• Two-shot kill within 10m
• ONE SHOT with a headshot at point blank
• Double M1887 loadout = the most aggressive strategy in FF
• Absolutely useless beyond 15m — don't even aim
• Best for: hot drops, building fights, rushing enemies
• Land, grab M1887, be the most feared player in that area

The M1887 punishes players who don't respect close range. Master it. 👑`
  },
  {
    id: "mp40-ff",
    keywords: ["mp40", "mp 40"],
    topic: "Free Fire Weapon",
    title: "MP40 — The Free Fire Icon",
    response: `The MP40 IS Free Fire. Most iconic gun in the game. 🔥

📌 STATS
• Type: SMG | Damage: 48 | Fire Rate: EXTREMELY HIGH
• Range: Short — best within 25m

⚡ PRO TIPS
• Highest fire rate in Free Fire
• Point blank absolute MENACE
• Pair with SCAR: MP40 for close, SCAR for mid — the classic combo
• Great for rushing buildings and ambushes
• Hip fire is surprisingly accurate at very close range

If you see someone with MP40 rushing you in a building — panic is the correct response. 💥`
  },
  {
    id: "xm8",
    keywords: ["xm8", "xm 8"],
    topic: "Free Fire Weapon",
    title: "XM8 — The Smart AR",
    response: `XM8 is the most beginner-friendly AR in Free Fire. It practically aims itself. 🎯

📌 STATS
• Type: AR | Ammo: 5.56mm | Damage: 53
• Special: Built-in scope that AUTO-DETECTS enemy distance

⚡ PRO TIPS
• The built-in scope is genuinely useful — don't underestimate it
• Low recoil = easy to use for new players
• Good at medium range, decent at close
• Works in all situations — versatile and reliable
• Great pairing with MP40 for close-range backup

If you're new to Free Fire — start with XM8. It teaches you good habits. ✅`
  },
  {
    id: "scar-ff",
    keywords: ["scar ff", "scar free fire"],
    topic: "Free Fire Weapon",
    title: "SCAR (Free Fire) — The All-Rounder",
    response: `SCAR in Free Fire is the definition of reliable. Works everywhere, never lets you down. 💪

📌 STATS
• Type: AR | Damage: 55 | Range: Medium-High | Recoil: LOW

⚡ PRO TIPS
• Best all-round AR in Free Fire
• Low recoil = beginner friendly but also pro-approved
• Great for mid-range fights (30-80m)
• Classic combo: SCAR + MP40 = the most balanced FF loadout
• Works on every map in every situation

The SCAR is your Swiss Army knife. Never a bad choice. 🔥`
  },
  {
    id: "awm-ff",
    keywords: ["awm ff", "awm free fire", "ff sniper"],
    topic: "Free Fire Weapon",
    title: "AWM (Free Fire) — Instant Elimination",
    response: `AWM in Free Fire = headshot = game over for your enemy. 🎯

📌 STATS
• Type: Sniper | Damage: 90 | Source: AIRDROP ONLY

⚡ PRO TIPS
• Headshot with AWM = INSTANT KILL regardless of helmet
• Hardest gun to use — high skill ceiling
• Most satisfying gun to land a kill with
• Ammo is limited — don't spray
• Pair with SCAR or MP40 for close-range backup
• Control the high ground with AWM and you control the match

Few things in gaming feel better than an AWM headshot in final circle. 🏆`
  },

  // ── FREE FIRE: CHARACTERS ────────────────────────────────────────────────
  {
    id: "alok",
    keywords: ["alok", "dj alok", "drop the beat"],
    topic: "Free Fire Character",
    title: "DJ Alok — S-Tier Character",
    response: `DJ Alok is the best overall character in Free Fire. Period. 👑

🎮 ABILITY: Drop the Beat
• Creates an aura: +10% movement speed + restores 5HP/second for 5 seconds
• Works in solo, duo, AND squad

⚡ WHY HE'S BROKEN
• Movement speed = harder to hit + faster rotation
• Constant healing = surviving fights others would die in
• No situational requirements — always useful
• Upgradeable ability gets even stronger

🔗 BEST COMBINATION
• Alok + Kelly = movement speed stack (Kelly gives sprint boost)
• Alok + Jota = healing stack (insane sustain)

If you only invest in one character — make it Alok. Nothing else comes close for general play. 🏆`
  },
  {
    id: "jai",
    keywords: ["jai", "raging reload"],
    topic: "Free Fire Character",
    title: "Jai — The Chain Kill Machine",
    response: `Jai is built for aggressive players who chain kills and never want to reload. ⚡

🎮 ABILITY: Raging Reload
• Auto-reloads 30% of your magazine when you KNOCK DOWN an enemy

⚡ WHY IT'S INSANE
• Chain 3 kills without ever manually reloading
• Pairs perfectly with M1887 (shotgun) — knock, reload, knock again
• Never caught with empty mag after a kill
• Makes aggressive pushes way safer

🔗 BEST FOR
• Aggressive close-range players
• Shotgun + SMG users
• Players who like to 1v4 squads

Kill one, your mag refills. Kill another, refills again. They never end. 🔥`
  },
  {
    id: "kelly",
    keywords: ["kelly", "skulking"],
    topic: "Free Fire Character",
    title: "Kelly — Speed Demon",
    response: `Kelly is built for rushing enemies before they can react. Fast feet = first shots. ⚡

🎮 ABILITY: Skulking on the Run
• Increases sprint speed
• AWAKENED version: First bullet after sprinting deals +12% bonus damage

⚡ PRO TIPS
• Sprint toward enemy → stop → first shot does bonus damage
• Pairs with Alok for maximum movement speed
• Great for flanking — arrive before enemies expect you
• The awakened bonus damage stacks with headshots for big bursts
• Best for shotgun/SMG aggressive builds

Kelly turns rotation into an attack. You arrive faster AND hit harder. 💥`
  },
  {
    id: "moco",
    keywords: ["moco", "hacker", "tag"],
    topic: "Free Fire Character",
    title: "Moco — The Intel Queen",
    response: `Moco is the best squad support character in Free Fire. Information wins games. 👁️

🎮 ABILITY: Hacker's Eye
• Enemies you shoot get TAGGED for 5 seconds
• Your ENTIRE SQUAD can see the tagged enemy's position

⚡ WHY IT'S POWERFUL
• Your team knows exactly where enemies are after you hit them
• Works through walls and terrain — no hiding
• Forces enemies to move or die predictably
• Coordinate squad pushes around tagged positions

🔗 BEST FOR
• Squad play (useless in solo)
• IGLs who call strategies
• Support players who set up kills for teammates

Tag them. Your squad hunts them down. GG. 🎯`
  },

  // ── FREE FIRE: MAPS ──────────────────────────────────────────────────────
  {
    id: "bermuda",
    keywords: ["bermuda", "clock tower", "peak ff", "mill", "ff map"],
    topic: "Free Fire Map",
    title: "Bermuda — The Classic FF Map",
    response: `Bermuda is Free Fire's home map. Most played, most competitive, must-know. 🗺️

📍 HOT DROPS
• Clock Tower — Most contested spot. Expect 8+ enemies. Best loot.
• Peak — High ground over entire center map. Sniper heaven.
• Mill — Consistent fights, solid loot
• Pochinki — Always someone landing here

⚡ STRATEGY TIPS
• Clock Tower only if you're confident in early gunfights
• Peak = high ground advantage — worth contesting
• Gloo Walls are ESSENTIAL on Bermuda — open areas everywhere
• Use vehicles between towns — map is medium-large size
• Final circles often land near the center — position early

You can't play Free Fire without knowing Bermuda. Learn every corner. 🏆`
  },
  {
    id: "kalahari",
    keywords: ["kalahari", "ark", "purgatory ff"],
    topic: "Free Fire Map",
    title: "Kalahari — Sniper's Desert",
    response: `Kalahari is the most open map in Free Fire. If you can't shoot far, you'll struggle here. 🏜️

📍 HOT DROPS
• The Ark — Unique structure, great loot
• Purgatory — High traffic, consistent fights

⚡ STRATEGY TIPS
• Vehicles are MANDATORY — distances are huge
• Snipers and DMRs dominate this map
• AWM or SCAR with 4x scope is the Kalahari meta
• Use dunes and rock formations as cover
• Gloo Wall is extra important here — open terrain everywhere
• Without a sniper on this map, you're playing at a major disadvantage

Grab a sniper, find high ground, pick enemies off. That's the Kalahari formula. 🎯`
  },

  // ── FREE FIRE: GLOO WALL ─────────────────────────────────────────────────
  {
    id: "gloo-wall",
    keywords: ["gloo", "gloo wall", "wall", "grenade wall"],
    topic: "Free Fire Mechanic",
    title: "Gloo Wall — Free Fire's Most Important Mechanic",
    response: `The Gloo Wall is what separates good Free Fire players from great ones. LEARN IT. 🧱

🎮 WHAT IT IS
A throwable grenade that creates an instant ice wall when it lands.

⚡ HOW TO USE IT
• 🛡️ DEFENSIVE: Throw in front of you when taking fire = instant cover
• 🏰 FORT MODE: Stack 2 Gloo Walls in a circle = 360° protection
• 💊 REVIVING: Gloo Wall around downed teammate = safe revive
• 🏃 ROTATION: Throw walls while running = mobile barrier
• 🎯 OFFENSIVE: Throw at enemy feet to block their aim while you flank
• 🔫 TRICK SHOT: Peek over your Gloo Wall — enemies can't predict your angle

🔥 PRO TRICKS
• Pre-place Gloo Walls before pushing a building
• Always carry 3-5 Gloo Wall grenades minimum
• Combine with Alok's ability: heal behind your own wall

The player who uses Gloo Walls better almost always wins the fight. Practice it every game. 🏆`
  },

  // ── SHARED: STRATEGIES ───────────────────────────────────────────────────
  {
    id: "recoil",
    keywords: ["recoil", "spray control", "recoil control", "accuracy", "aim"],
    topic: "Combat Skill",
    title: "Recoil Control — How to Actually Aim",
    response: `Recoil control is the #1 skill that separates beginners from good players. Here's how to fix it. 🎯

📚 THE BASICS
• Every gun pulls UPWARD when you fire — you must pull DOWN to compensate
• Each gun has a UNIQUE pattern — learn them one by one
• Don't try to learn all guns at once — master 2-3 first

🔧 HOW TO PRACTICE
1. Open Training Mode / Practice Range
2. Stand 50m from a wall
3. Spray full mag — see the bullet pattern
4. Now counter it: pull mouse DOWN and slightly left/right
5. Repeat until your spray is a vertical line

🔫 RECOIL TIPS BY GUN (PUBG)
• M416: Mild upward pull — easy to control
• AKM: Heavy upward pull — compensator is essential
• M762: Up then left-right zigzag — hardest AR to control
• Vector: Almost no recoil — just point and shoot

📱 MOBILE TIP (Free Fire)
• Use gyroscope for micro-adjustments
• Lower sensitivity = easier recoil control
• Sensitivity setting: try 65-70% for scope, 80% for general

Spend 10 mins in training mode before ranked. Your KD will thank you. 💪`
  },
  {
    id: "final-circle",
    keywords: ["final circle", "final zone", "endgame", "end game", "last zone", "last circle", "zone strategy"],
    topic: "Strategy",
    title: "Final Circle — How to Win the Endgame",
    response: `Final circle is where Chicken Dinners are won or thrown. Here's how to not throw it. 🍗

🏆 GOLDEN RULES
1. GET HIGH GROUND early — high ground = huge shooting advantage
2. NEVER be last to enter the circle — zone damage kills dreams
3. COUNT enemies — know how many are left before pushing
4. GRENADES WIN GAMES — a well-placed frag in final circle is worth 3 kills

🎯 POSITIONING
• Enter the circle from behind cover — never sprint across open ground
• Prone reduces your hitbox significantly
• Use smoke grenades to rotate if caught in the open (PUBG)
• Gloo Wall up immediately in Free Fire when circle shrinks

⚡ COMBAT TIPS
• Adrenaline/Painkillers/Energy Drinks — STACK THEM before final circle
• Full HP + boost before any engagement
• Patience > aggression in final 5 players
• Let others fight each other, then third-party the winner

🧠 MENTAL GAME
• Don't panic when you're the last one — slow your breathing
• One fight at a time. Focus on the nearest threat only.

The best final circle player isn't the best aimer — it's the best thinker. 🧠`
  },
  {
    id: "landing",
    keywords: ["landing", "drop", "where to land", "hot drop", "loot", "where to drop", "loot spots"],
    topic: "Strategy",
    title: "Landing Strategy — Start Every Game Right",
    response: `Where you land decides your entire game. Don't wing it. 🪂

🔥 HOT DROP (High Risk, High Loot)
• Best loot in the game
• 5-10 enemies landing with you
• For: players who want fights and fast loot
• Tip: Sprint to a building, loot top-to-bottom, first gun wins

🌿 SAFE DROP (Low Risk, Decent Loot)
• Land on the edge of the flight path
• Fewer enemies, more time to loot
• For: ranked survival, beginners, late-game strategy
• Tip: Still loot efficiently — you'll meet enemies at mid-game

📍 HOW TO LAND FASTER
• Aim diagonally down (45°) while parachuting for max speed
• Target the rooftop of a building — loot top floor first
• NEVER land in an open field — land ON a building

⚡ LOOT PRIORITY (first 60 seconds)
1. Any gun (anything beats fists)
2. Ammo matching your gun
3. Helmet (level 2+ priority)
4. Vest (level 2+ priority)
5. Backpack
6. Meds

Landing right = surviving to midgame. Master this first. ✅`
  },
  {
    id: "headshots",
    keywords: ["headshot", "head", "aim head", "helmet"],
    topic: "Combat Skill",
    title: "Headshot Guide — Double Your Damage",
    response: `Headshots deal 2x damage in both PUBG and Free Fire. This changes everything. 🎯

📊 THE MATH
• Body shot with M416: ~41 damage
• Headshot with M416: ~82 damage (through level 2 helmet)
• That's the difference between 3 hits to kill vs 1-2 hits

🔧 HOW TO HIT MORE HEADSHOTS
• Set your crosshair at HEAD LEVEL at all times — never look at the ground
• When you spot an enemy, your crosshair is already at the right height
• Flick UP to head level — not DOWN (most beginners aim at chest)
• Crouch enemies = aim lower, don't forget to adjust

📱 MOBILE TIP
• Enable "Aim Assist" for practice (but turn it off for ranked later)
• Practice flicking to head level in training mode
• The gyroscope helps with small head-level adjustments

🏆 THE HABIT
Every time you pre-aim a corner or doorway — ask yourself: "Is my crosshair at head height?" If not, adjust it. Do this every single time until it's automatic.

Headshots aren't luck. They're a habit. Build it. 💪`
  },
  {
    id: "sound",
    keywords: ["sound", "footstep", "hearing", "headphones", "audio"],
    topic: "Strategy",
    title: "Sound — The Hidden Weapon",
    response: `90% of players ignore sound. The top 10% use it like a radar. 🎧

👂 WHAT SOUND TELLS YOU
• Footsteps = exact direction and distance of enemies
• Reload sounds = enemy is vulnerable RIGHT NOW — push!
• Door opening = someone's entering/exiting a building
• Vehicle = enemies rotating — intercept or avoid
• Gunfire direction = third-party opportunity

🔊 PUBG SOUND TIPS
• Footsteps audible through floors and walls up to 20m
• Crouching reduces YOUR footstep sound significantly
• Prone = nearly silent movement
• Use crouch-walk when approaching buildings

🔊 FREE FIRE SOUND TIPS
• Footsteps are louder on hard surfaces (concrete) vs grass
• Gloo Wall placement makes a sound enemies can hear
• Use headphones — the directional audio is night-and-day vs speakers

🎧 SETUP TIP
• Any headphones > phone speakers for gaming
• Even cheap earphones give you massive directional audio advantage
• Turn off music in game settings — it drowns out footsteps

Sound is free information. Players who listen win more fights than players who just aim better. 👑`
  },
  {
    id: "ranked",
    keywords: ["ranked", "rank up", "rank", "diamond", "heroic", "grandmaster", "conqueror", "ace"],
    topic: "Strategy",
    title: "Ranked Strategy — How to Actually Rank Up",
    response: `Ranked is not about kills. It's about SURVIVAL POINTS + placement. Different game entirely. 🏆

📊 HOW RANKING WORKS
• You earn points from: kills + placement (top 10, top 5, winner)
• Dying early = LOSING points
• Getting kills but dying at rank 20 = barely breaking even

🧠 RANKED MINDSET (vs casual)
• Casual: Play aggressive, die for clips, it's fine
• Ranked: Every death costs you. Play SMART, not just hard.

⚡ RANKED TIPS
• Safe drop — Don't hot drop in ranked unless you KNOW you'll win
• Rotate EARLY — Before the zone forces you, not after
• Third-party smart — Let two squads fight, then push the winner (low HP)
• Don't chase kills into unknown situations
• Survival > kills until top 10. Then play aggressive.
• Use vehicles for rotation but PARK them far from your position

📈 RANK TIERS (PUBG Mobile / Free Fire)
• Bronze → Silver → Gold → Platinum → Diamond → Master/Heroic → Conqueror/Grandmaster

🔑 THE SECRET
Most players rank up by being patient, not by being the best aimer. Position beats mechanics at Diamond+.

Slow down. Think two steps ahead. Rank up. 🎯`
  },
  {
    id: "squad",
    keywords: ["squad", "team", "duo", "4v4", "squadmates", "communication", "callout"],
    topic: "Strategy",
    title: "Squad Play — How to Actually Work as a Team",
    response: `Solo skills get you kills. Squad coordination wins Chicken Dinners. 🐔

👥 THE 4 ROLES
• 🎯 IGL (In-Game Leader): Calls rotations, spots enemies, makes decisions
• 💥 Fragger: Best aim in squad, goes first in pushes, leads fights
• 💊 Support: Heals downed teammates, extra Gloo Walls, covers flanks
• 🔭 Sniper/Scout: Holds long angles, covers team rotation, zone awareness

📢 CALLOUTS (say these to your squad)
• "One pushing from north" — direction first
• "Two in the building, top floor" — number + location
• "Low HP, need revive" — be specific
• "Rotating east, follow me" — tell the plan
• "Third party coming from behind" — warn early

⚡ SQUAD RULES
• Never split up in final circles — stay within 20m of each other
• Revive IMMEDIATELY when safe — downed teammate with a Gloo Wall = survivable
• Share ammo and meds — don't hoard
• When one engages, ALL engage — don't let your fragger 1v4
• Call the IGL role before the game, not during a fight

🏆 THE WINNING FORMULA
Communicate early → Loot efficiently → Rotate together → Fight as one unit → Win

A coordinated average squad beats a team of solo stars. Every time. 💪`
  },
  {
    id: "settings",
    keywords: ["settings", "sensitivity", "graphics", "fps", "lag", "ping", "controls", "config"],
    topic: "Settings",
    title: "Optimal Settings — Setup to Win",
    response: `Your settings are holding you back more than your aim is. Fix these first. ⚙️

🖥️ GRAPHICS
• LOW graphics = HIGHER FPS = smoother gameplay = competitive advantage
• Beauty mode is for screenshots. Competitive mode is for wins.
• Turn OFF shadows — they eat FPS and hide enemies
• Target 60 FPS minimum. 90+ FPS is the goal.

📶 PING / SERVER
• PUBG: Under 40ms = competitive | 60-80ms = playable | 100ms+ = disadvantage
• Free Fire: Under 50ms ideal
• ALWAYS select nearest server to you
• Close background apps eating bandwidth while gaming

📱 MOBILE SENSITIVITY (Free Fire starting point)
• General: 80-85%
• Red Dot: 70-75%
• 2x Scope: 65-70%
• 4x Scope: 50-55%
• Sniper: 40-45%
• Adjust ±5% based on your feel — these are starting points

🔧 CONTROLS TIP
• Enable GYROSCOPE for micro-adjustments (turn off for vehicles)
• 4-finger claw > 2-finger for faster reaction time
• Customize button layout — defaults are not optimized for competitive play

Fix your settings ONCE. Then forget about them and focus on skill. ✅`
  },

  // ── GREETINGS & META ─────────────────────────────────────────────────────
  {
    id: "hello",
    keywords: ["hi", "hello", "hey", "sup", "what's up", "yo", "hiya", "greetings"],
    topic: "General",
    title: "Welcome to DROPZONE",
    response: `YO! Welcome to DROPZONE AI! 🔥

I'm your personal PUBG & Free Fire coach. Ask me ANYTHING about:

🔫 Weapons — M416, AKM, Kar98, M1887, MP40, AWM...
🗺️ Maps — Erangel, Miramar, Sanhok, Bermuda, Kalahari...
🎮 Characters — DJ Alok, Jai, Kelly, Moco...
🧠 Strategy — Ranked tips, final circle, landing spots...
💥 Mechanics — Recoil control, Gloo Wall, sound, squad play...

What do you want to master first? Drop your question! 🚀`
  },
  {
    id: "help",
    keywords: ["help", "what can you do", "topics", "what do you know", "menu", "options"],
    topic: "General",
    title: "What DROPZONE Knows",
    response: `Here's everything I can help you with: 📋

🔫 PUBG WEAPONS
M416, AKM, Groza, M762/Beryl, SCAR-L, AWM, Kar98k, Mini-14, Vector, UMP45

🗺️ PUBG MAPS
Erangel, Miramar, Sanhok, Karakin

🔫 FREE FIRE WEAPONS
M1887, MP40, XM8, SCAR, AWM (FF)

👤 FREE FIRE CHARACTERS
DJ Alok, Jai, Kelly, Moco

🗺️ FREE FIRE MAPS
Bermuda, Kalahari

🧠 STRATEGIES & SKILLS
Recoil control, Final circle, Landing strategy, Headshots, Sound usage, Ranked tips, Squad play, Settings

Just ask anything from the list above and I'll break it down for you! 🎯`
  },
  {
    id: "losing",
    keywords: ["losing", "can't win", "always die", "bad at", "improve", "get better", "trash", "noob", "suck"],
    topic: "Motivation",
    title: "How to Stop Losing — Real Talk",
    response: `Every pro player you watch was once exactly where you are. Real talk. 💪

🧠 WHY MOST PLAYERS STAY STUCK
• They play the same way every game expecting different results
• They blame lag, teammates, and luck instead of reviewing mistakes
• They skip the fundamentals (settings, landing, recoil)

🔧 THE ACTUAL FIX PLAN
1. Fix your settings first (graphics, sensitivity, controls)
2. Practice recoil on 2 guns ONLY in training mode — 10 mins before ranked
3. Land the same spot 10 games in a row — learn it perfectly
4. Watch ONE pro player on YouTube — not for clips, for decision-making
5. After each death, ask: "What could I have done differently?"

📈 QUICK WINS (do these today)
• Lower your graphics for better FPS
• Stop hot dropping in ranked — survive longer = more rank points
• Carry Gloo Walls in Free Fire at all times
• Use headphones for sound cues

🏆 MINDSET
You're not bad. You're early. Every death is a free lesson.
The players who improve fastest are the ones who lose and THINK, not just lose and rage.

What specific situation keeps getting you killed? Tell me and I'll fix it. 🎯`
  },
  {
    id: "best-gun",
    keywords: ["best gun", "best weapon", "op gun", "op weapon", "strongest gun", "strongest weapon", "top weapon", "meta"],
    topic: "Strategy",
    title: "Best Guns in the Meta",
    response: `The meta weapons right now across both games: 👑

🏆 PUBG TIER LIST
• S-Tier: M416, AWM (crate), Groza (crate), Kar98k
• A-Tier: AKM, M762, Mini-14, Vector
• B-Tier: SCAR-L, SKS, UMP45

🏆 FREE FIRE TIER LIST
• S-Tier: M1887, DJ Alok + SCAR combo, AWM (crate)
• A-Tier: MP40, XM8, AK
• B-Tier: SCAR solo, Vector (FF)

🔑 THE HONEST ANSWER
The "best gun" is the one YOU control well. An M416 in skilled hands beats a Groza in shaky hands.

Master one weapon completely before chasing meta guns.

What gun do you want to master? I'll break it down for you. 🎯`
  },
  {
    id: "practice",
    keywords: ["practice", "training", "training mode", "improve aim", "aim training", "warmup"],
    topic: "Strategy",
    title: "Practice Routine — Get Better Every Day",
    response: `This is the routine that actually works. Do it before every ranked session. 📋

⏱️ 20-MINUTE WARMUP ROUTINE

Phase 1 — Recoil Training (10 mins)
• Go to Training Mode / Practice Range
• Pick your 2 main guns
• Spray full mag at a wall from 50m
• Watch the pattern, then counter it
• Repeat until you can keep bullets in a 1-meter circle

Phase 2 — Movement Shooting (5 mins)
• Shoot at moving targets OR move yourself while shooting
• Practice strafing left-right while firing
• Hardest skill but the highest impact on survival

Phase 3 — Casual Warm-up Match (1 game)
• Play one casual match — no pressure
• Focus on mechanics only, not winning
• THEN go to ranked

📈 WEEKLY HABITS
• Day 1-2: Master one gun's recoil pattern completely
• Day 3-4: Focus on landing and early game decisions
• Day 5-6: Focus on final circle positioning
• Day 7: Review one of your games and spot mistakes

The players who practice with PURPOSE improve 3x faster than those who just play games. 🏆`
  },
  {
    id: "pubg-vs-ff",
    keywords: ["pubg vs free fire", "which is better", "pubg or free fire", "difference between"],
    topic: "General",
    title: "PUBG vs Free Fire — The Breakdown",
    response: `Both games are great — but they're very different. Here's the honest comparison. ⚡

🎮 FREE FIRE
• 50 players | ~15-20 min games | Smaller maps
• More casual-friendly, faster pace
• Unique mechanics: Gloo Wall, Characters with abilities
• Better for mobile (lower specs needed)
• Great for quick gaming sessions

🔫 PUBG
• 100 players | ~30 min games | Massive maps
• More realistic, tactical, slower pace
• Higher skill ceiling — mechanics matter more
• Better graphics, more immersive
• Great for players who want depth

🏆 WHICH TO PLAY?
• Want fast action + character builds? → Free Fire
• Want realistic tactics + deep mechanics? → PUBG Mobile
• Have a good phone/PC? → PUBG
• Limited device? → Free Fire

The best players I know play BOTH — skills transfer between them.

What matters is mastering whichever you choose. I can help with both! 💪`
  },
  {
    id: "vehicle",
    keywords: ["vehicle", "car", "buggy", "motorcycle", "boat", "driving", "transport", "rotate"],
    topic: "Strategy",
    title: "Vehicle Strategy — Ride Smart or Die Fast",
    response: `Vehicles are your best friend AND your biggest liability. Use them right. 🚗

🚗 WHEN TO USE VEHICLES
• Rotating to the zone — distance too far to run
• Escaping the blue zone (you waited too long)
• Repositioning after a fight
• Running over enemies in open fields (valid strategy early game 😂)

⛔ WHEN NOT TO USE VEHICLES
• Driving INTO a fight — you're a giant target
• Near buildings where enemies are — they hear you 500m away
• Final circles — park it and walk

🅿️ PARKING TIPS
• Always park BEHIND a building, not next to it
• Never leave your vehicle in an open field — it marks your position
• Park it pointed OUTWARD so you can escape fast if needed

🔊 SOUND WARNING
• Vehicles are heard from 500m+ away
• Smart enemies track your vehicle sounds and predict your path
• Turn engine off early when approaching contested areas

🏍️ BEST VEHICLES (PUBG)
• Motorcycle: Fast, small, risky
• UAZ: Best armor, slower
• Buggy: Good balance
• Boat: Only for water crossings

Drive fast. Park smart. Walk in silent. 👑`
  },
];

// ─── SEARCH ENGINE ────────────────────────────────────────────────────────────
// Finds the best matching KB entry for a user question
export function findAnswer(query) {
  const q = query.toLowerCase().trim();
  const words = q.split(/\s+/);

  let bestMatch = null;
  let bestScore = 0;

  for (const entry of KB) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) {
        score += kw.split(" ").length * 2; // multi-word keywords score higher
      }
      for (const word of words) {
        if (kw.includes(word) && word.length > 2) {
          score += 1;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  // Only return if we're reasonably confident
  if (bestScore >= 2) return bestMatch;

  // Try partial fallback
  if (bestScore >= 1) return bestMatch;

  return null;
}

export default KB;