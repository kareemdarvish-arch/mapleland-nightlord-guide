window.NL_GEAR_DATA = {
  upgradePriority: [
    { step: 1, goal: "استمرار التلفيل", item: "2–3+ مجموعات Throwing Stars + بوشنات", rule: "أهم حاجة في الأول عدد شنط النجمات عشان متفضلش ترجع المدينة كل شوية." },
    { step: 2, goal: "تقليل الضربات لـ 3 أو أقل", item: "تغيير الـ Claw (아대)", rule: "لو بتضرب الوحش في 4 ضربات أو أكتر، غيّر الـ Claw الأول قبل ما تفكر في نجمات غالية!" },
    { step: 3, goal: "قوة الضرب الأساسية", item: "قفازات هجوم (Attack Work Gloves)", rule: "ابدأ بـ Work Gloves +5 ATT من السوق (أو دروب GFA 60% من Platoon Chronos / Neo Huroid / Gallopera)." },
    { step: 4, goal: "لبس الأسلحة الأعلى", item: "DEX من اللبس (Sauna Robe DEX 100%)", rule: "اشترِ Sauna Robe وسكرلها 10x Overall DEX 100% عند Tulkas بـ 350k ميزو عشان تاخد +10 DEX مضمونة طول اللعبة!" },
    { step: 5, goal: "تطوير النجمات", item: "Ilbi Throwing-Stars (뇌전 +25 ATT)", rule: "بعد ما تظبط الـ Claw والـ Gloves. في 2.0 سعر الـ Ilbi نزل لـ 400k–860k، فاشترِها جاهزة!" },
    { step: 6, goal: "الـ End-Game", item: "Zakum Helm / Targa / Pink Cape / Earrings", rule: "قارن تكلفة التصنيع مع الجاهز (+5% ضريبة 거래소). ومتصرفش كل فلوسك على النجمات قبل Lv.120 عشان تحجز ميزانية Triple Throw 20!" }
  ],

  claws: [
    { level: 10, name: "Garnier (가르니아)", icon: "assets/items/claw_garnier.png", reqDex: "25 DEX", source: "شراء من متجر أسلحة Kerning City أو هدية 1st Job", note: "البدء الأساسي من لفل 10 لـ 15." },
    { level: 15, name: "Meba (메바)", icon: "assets/items/claw_meba.png", reqDex: "40 DEX", source: "متجر Kerning City / Free Market", note: "أسرع Attack Speed! ناس كتير بتحتفظ بيها لحد Lv.35 عشان سرعتها عالية." },
    { level: 25, name: "Bronze / Dark Guardian (가디언)", icon: "assets/items/claw_bronze_guardian.png", reqDex: "55 DEX", source: "متجر / دروب / تصنيع", note: "غيّر لها فقط لو مش قادر تجيب 2–3 ضربات بـ Meba." },
    { level: 35, name: "Maple Claw (메이플 클로)", icon: "assets/items/claw_maple.png", reqDex: "0 DEX (ميزة LUK-only!)", source: "Free Market / دروب", note: "أساسي لو ماشي All-LUK أو لسه مرفعتش DEX عالي، أو استخدم 35/40제 Claw مسكرلة 100% (7x = +7 ATT) عند Tulkas/Mirgel." },
    { level: 43, name: "Maple Kandayo (메이플 칸다요)", icon: "assets/items/claw_kandayo.png", reqDex: "0 DEX", source: "Free Market / 3rd Anniv", note: "ممتازة جداً من Lv.43 لـ 60+ خصوصاً لو مسكرلة ATT." },
    { level: 50, name: "Steel / Dark Slain (슬레인)", icon: "assets/items/claw_dark_slain.png", reqDex: "90 DEX", source: "Malady (Sapphire Slain) / السوق", note: "للـ Normal DEX Assassin في مرحلة Lv.50–60." },
    { level: 60, name: "Black Scarab / Maple Skanda (Lv.64)", icon: "assets/items/claw_maple_skanda.png", reqDex: "Scarab: 100 DEX | Skanda: 0 DEX", source: "السوق / إيفنت", note: "Skanda بتشيل عنك هم الـ DEX تماماً، و Black Scarab ممتازة للـ Normal DEX." },
    { level: 70, name: "Shinobi Bracer / Casters (Lv.70–80)", icon: "assets/items/claw_shinobi.png", reqDex: "Shinobi Bracer: 110 DEX", source: "السوق / دروب", note: "Casters & Shinobi Bracer نقلة ضخمة في فترة Hermit Lv.70–100." },
    { level: 100, name: "Red Craven (레드 크리븐)", icon: "assets/items/claw_red_craven.png", reqDex: "140 DEX", source: "Road of Regrets 4 (후회의 길4) / السوق", note: "الـ Claw الأساسية عند الدخول للـ Night Lord Lv.100–120+!" },
    { level: 120, name: "Reverse Lampion (리버스 람피온)", icon: "assets/items/claw_reverse_lampion.png", reqDex: "160 DEX (مرتفع!)", source: "تصنيع Piece of Time في Temple of Time", note: "سلاح الـ End-Game في MapleLand 2.0 — اعمل حساب DEX 160 من بدري!" }
  ],

  stars: [
    { level: 10, name: "Subi Throwing-Stars (수비)", att: "+15 ATT", icon: "assets/items/star_subi.png", advice: "اشتري 2–3 مجموعات في بداية Lv.10 من متجر Kerning City عشان الشحن." },
    { level: 10, name: "Wolbi / Mokbi / Kumbi", att: "+17 / +19 / +21 ATT", icon: "assets/items/star_kumbi.png", advice: "اترقّى لـ Kumbi (+21) أول ما ميزوك يسمح — رخيصة وبتفضل معاك كتير." },
    { level: 40, name: "Tobi Throwing-Stars (토비)", att: "+23 ATT", icon: "assets/items/star_tobi.png", advice: "الاختيار العملي في Lv.40–70 لو ميزانية الـ Ilbi لسه مش جاهزة." },
    { level: 50, name: "Steely Throwing-Knives (스틸리)", att: "+25 ATT", icon: "assets/items/star_steely.png", advice: "نفس هجوم Ilbi (+25) بس بسعة أقل شوية." },
    { level: 70, name: "Ilbi Throwing-Stars (뇌전 수리검)", att: "+25 ATT", icon: "assets/items/star_ilbi.png", advice: "سعرها نزل في نوفمبر 2026 لـ 400k–860k بسبب باتش ماليزيا (Baichrola). اشتريها جاهزة من السوق بس بعد ما تظبط الـ Claw والـ Work Gloves!" },
    { level: 70, name: "Hwabi Throwing-Stars (화비)", att: "+27 ATT", icon: "assets/items/star_hwabi.png", advice: "للـ End-Game Night Lord بس غالية جداً — متشتريهاش على حساب Triple Throw 20/30 أو Red Craven!" }
  ],

  scrollMerchants: [
    {
      npc: "Tulkas (툴카스)",
      region: "Victoria — Kerning City (커닝시티)",
      path: "في وسط Kerning City اتجه شمال شوية ثم انزل أنبوبة المجاري اللي في الشارع تحت (بين الوسط والشمال تحت — واضغط ↑) ← 방황의 늪1 ← 방황의 늪2 امشي لأقصى اليمين فوق الأنبوبة اضغط (↑) ← Swamp Hut",
      exclusive: "يحتكر Overall for DEX 100% (전민 100% — بـ 35,000 ميزو)! ومعاه كل أسلحة Warrior & Thief (Claw & Dagger 70k).",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_1.png",
      caption: "بوابة أنبوبة المجاري في Kerning City + مكان Tulkas أقصى يمين 방황의 늪2"
    },
    {
      npc: "Elmos (엘모스)",
      region: "Victoria — Ellinia (엘리니아)",
      path: "من وسط Ellinia اطلع المنصات لفوق ثم اتجه لأقصى الشمال (يدك الشمال فوق شوية — بوابة The Field Up North of Ellinia) ← Tree Dungeon ← 솟아오른나무 1 ← 2 ← 3 أقصى القمة فوق في فتحة الشجرة اضغط (↑)",
      exclusive: "يبيع Earring INT 100% (귀지), Wand/Staff 100%, Bow/Crossbow 100%, Shoes Avoid 100%.",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_2.png",
      caption: "خريطة Ellinia High Tree 3 ومكان فتحة الشجرة المؤدية لـ Elmos"
    },
    {
      npc: "Barun (바른)",
      region: "Ossyria — Orbis Tower 14F (오르비스탑 14층)",
      path: "من Orbis انزل مدخل البرج يمين تحت (20F) ← انزل 6 أدوار لحد 14F على المنصة اليمين تحت.",
      exclusive: "Glove DEX 100% (장민 — Accuracy +1), Shield/Cape DEF 100%, كل أسلحة الوظائف مجتمعة!",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_3.png",
      caption: "مكان Barun في Orbis Tower 14F (خلي معاك Orbis Return Scroll للرجوع السريع)"
    },
    {
      npc: "Mirgel (미르겔) — الأرخص!",
      region: "Ludibrium — Eos Tower 44F (에오스탑 44층)",
      path: "من وسط Ludibrium امشي لأقصى الشمال (يدك الشمال تحت) وادخل Eos Tower 100F ← انزل الأدوار لحد 44F (استخدم Activation Scrolls عند 71F/41F للوصول في دقيقة!). تحذير: الدور الحقيقي 44F مش 66F!",
      exclusive: "Shoes Speed 100% (신이속 — 34k!), كل الأسلحة 69k، واحتكار Secret Spell Scroll (비밀의 주술서 للـ 4th Job) بـ 10,000,000 ميزو!",
      price: "Armor 34,000 | Weapon 69,000 (خصم 1,000 ميزو على كل سكرول!)",
      image: "assets/blog/868_4.png",
      caption: "خريطة Eos Tower 44F ومكان Mirgel (أرخص تاجر سكرولات في اللعبة)"
    },
    {
      npc: "Norman (노만)",
      region: "Minar Forest — Leafre: Entrance of Sky Nest (하늘둥지 입구)",
      path: "من وسط Leafre امشي أقصى الشمال تحت (البوابة اللي على يدك الشمال تحت ← West Leafre Forest) ← كمل شمال عبر Minar Forest West Border و Steep Hill ← Crossroad من البوابة أقصى اليمين فوق ← Valley of the Antelope ← بوابة أقصى اليمين تحت توديك Entrance of Sky Nest (منصة خشب فوق عالشمال).",
      exclusive: "Shoes Speed 100% (신이속), Earring INT 100%, وجميع أسلحة ودروع الـ 100% للـ High-Level.",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_5.png",
      caption: "Norman في Sky Nest Entrance (انتبه لضربات Harps وانت طالع الحبل)"
    }
  ],

  dropTables: {
    hats: [
      { level: "10–30", item: "متجر Kerning (Bandana/Hood/Guise)", monsters: "شراء أفضل من التضييع في الدروب", source: "Kerning Armor Shop (900–30k)" },
      { level: "35", item: "Dark / Blue / Brown Burgler (버글러)", monsters: "Block Golem (0.01%), Jr. Pepe, Iron Hog", source: "El Nath / Ludibrium Shop (100k)" },
      { level: "40", item: "Dark / Green Pilfer (필퍼)", monsters: "Stumpy (0.07%), Luster Pixie (0.01%), Nependeath", source: "Dark = LUK, Green = DEX" },
      { level: "50", item: "Zakum Helmet (자쿰의 투구) / Dark Identity", monsters: "Zakum (الأساسية لحد Lv.90+) / Croco / Dark Stone Golem", source: "لو ناوي تجيب Zakum Helm ماتصرفش على الخوذ قبلها!" },
      { level: "60", item: "Dark / Silver / Bronze Hidehood (하이드후드)", monsters: "Dark Stone Golem (0.007%), Master Soul Teddy (0.008%), Coolie Zombie (0.006%)", source: "White Hidehood تصنيع Fiona فقط" },
      { level: "70", item: "Purple / Blood / Blue Rook (루크)", monsters: "Tauromacis (0.007%), Nine-Tailed Fox (0.09%), Lycanthrope (0.01%)", source: "Blood Rook فرصة دروب عالية عند الثعلب" },
      { level: "80", item: "Brown / Green Pirate Hat (피레타햇)", monsters: "Viking (0.008%), Death Teddy (0.007%), Taurospear", source: "تستخدم لو معكش Zakum/Targa" },
      { level: "90+", item: "Targa Hat (LUK) / Scarlion Hat (DEX) / Canal Hood (Lv.100)", monsters: "Targa/Scarlion Boss (ماليزيا) | Skelegon / Oblivion Priest (Lv.100)", source: "Targa/Scarlion أقوى من Zakum Helm!" }
    ],
    gloves: [
      { level: "10–20", item: "Work Gloves (노가다 목장갑) / Bronze Steal Line", monsters: "Crow (0.006%)", source: "Work Gloves (+5 ATT+) من السوق، أو Bronze Steal Line من كويست Nella Lv.20!" },
      { level: "30–35", item: "Steel Sylvia / Steel Arbion", monsters: "Ligator (0.008%), Jr. Wraith (0.008%), Jr. Cellion", source: "تصنيع JM (Kerning) / Jiroken (Ludi)" },
      { level: "40", item: "Dark / Gold / Red Cleave (클리브)", monsters: "Stumpy (0.07% Dark!), Rolonay, Stone Golem, Hector", source: "Dark Cleave خيار ممتاز بـ LUK في Lv.40" },
      { level: "50", item: "Yellow / Red / Blue Moonlight (황월 장갑)", monsters: "Mix Golem (0.01% Yellow!), Red Drake, Skeleton Officer", source: "Yellow Moonlight (황월) مشهور جداً" },
      { level: "60", item: "Steel / Bronze / Gold Pau (파우)", monsters: "Malady (0.006%), Croco (0.006%), King Clang (0.07%), Buffy (0.008%)", source: "تصنيع Nebu (Orbis) / JM (Kerning)" },
      { level: "70", item: "Gold / Bronze / Silver Wyvern (와이어스)", monsters: "Nine-Tailed Fox (0.09% Gold!), Ice Drake (0.005%), Firedog (0.01%)", source: "Gold Wyvern سهل جداً يقع من 구미호" },
      { level: "80", item: "Green / Purple Rover (로버)", monsters: "Tauromacis (0.006%), Birk (0.01%)", source: "أو استمر بـ ATT Work Gloves (أهم بكتير من الدفاع!)" },
      { level: "90–100", item: "Mystra (90) / Anelin (100)", monsters: "Shark/Death Teddy (90) | Dark Cornian / Skelegon (100)", source: "المعيار الحقيقي هو +ATT على القفازات!" }
    ],
    shoes: [
      { level: "10–30", item: "متجر Kerning / Iron Chain Shoes (Lv.30)", monsters: "Wild Boar (0.007% Chain)", source: "أو Ponla's Slippers من كويست تايلاند Lv.25" },
      { level: "35–40", item: "Eisen (아이젠) / Snowshoes + 5–7x Speed 100%", monsters: "تُشترى من El Nath / السوق", source: "سعر التسكيرل عند Mirgel (44F): 170k (5x) أو 238k (7x) — يمنع الزحلقة في El Nath!" },
      { level: "40–50", item: "Green/Yellow Half Shoes (40) | Purple/Blue Goni Shoes (50)", monsters: "Coolie Zombie, Stumpy (0.07%), Lioner, Luster Pixie", source: "اختار اللي فيه Speed أو LUK/DEX" },
      { level: "60", item: "Blood / Gold / Dark Moss Boots (모스부츠)", monsters: "Lucidas/Lucinel (0.01%), Dark Jr. Yeti (0.007%), King Clang (0.07%)", source: "تصنيع Gordon في El Nath" },
      { level: "70–80", item: "Purple Ruteed Shoes (70) / Green Pirate Boots (80)", monsters: "Dark Pepe, Red Drake | Lycanthrope (0.007%), Firedog (0.008%)", source: "تصنيع Gordon (El Nath)" },
      { level: "90–100", item: "Shadow Boots (90) / Gatina Boots (100)", monsters: "Firedog (0.08%!) | Papulatus (4%) / Skelegon (0.005%)", source: "Gatina Boots أفضل بوت لفل 100" }
    ],
    overallsAndSets: [
      { level: "20–50", item: "Blue / Red Sauna Robe (가운) + 10x Overall DEX 100%", monsters: "كويست Sleepywood Sauna (Lv.30) أو السوق (~100k)", source: "التسكيرل بـ 10 سكرولات من Tulkas = +10 DEX، يفضل معاك لـ Lv.70+ وبيتباع بنفس سعره!" },
      { level: "40 (M/F)", item: "Dark / Purple / Marine Shadow Top & Bottom", monsters: "Stone Golem, Dark Stone Golem, Red Drake, Cold Eye", source: "للرجالة والبنات مشترك" },
      { level: "50 (M/F)", item: "Blue/Red Il (M: 청일/적일) | Yellow/Red Moon (F: 황월/적월)", monsters: "Wild Cargo, Ice Drake, Mix Golem, Croco", source: "تحقق من الـ DEX/LUK في كل لون" },
      { level: "60 (M/F)", item: "Dark/Light Scorpio (M) | Light Mantis (F)", monsters: "Red Drake (0.007%), Tauromacis (0.008%) | Mix Golem / Dark Pepe (0.008%)", source: "بداية الـ Sets القوية قبل Lv.70" },
      { level: "70 (M/F)", item: "Brown/Blue Stud (M: 브라운 스타드) | Red/Purple Ruteed (F)", monsters: "Coolie Zombie (0.005%), Lucinel (0.008%) | Nine-Tailed Fox (0.09%)", source: "Brown Stud مشهور ورخيص في السوق بسبب Coolie Zombie!" },
      { level: "80 (M/F)", item: "Green Pirate (M: 그린 피라티드) | Green Pirate (F: 그린 피라테)", monsters: "Werewolf (0.006%) | Firedog (0.008%), Lucinel (0.006%)", source: "بديل ممتاز لحد لفل 100" }
    ],
    capesAndEarrings: [
      { level: "20–30", item: "Gold Ring / Lightning / Emerald Earrings", monsters: "Alex's Request Quest (Lv.20) أو السوق", source: "وبلو مون Lv.40 من كويست Fairy's Horn (Lisa في Orbis)" },
      { level: "42", item: "Icarus Cape (이카루스의 망토)", monsters: "كويست Icarus Lv.42 (Kerning Swamp Witchgrass)", source: "أفضل خيار هو +10 Speed (33.3%)" },
      { level: "50–75", item: "Pink Adventurer Cape / Holly Crossring (55) / Pink Flower (60)", monsters: "Moon Bunny / Dalcom & Fox (0.07%) / Zombie Mushmom (0.06%)", source: "Pink Adventurer Cape (PAC) مع LUK/ATT للـ Funding الأعلى" },
      { level: "80–90", item: "Metal Heart (80) / Strawberry (85) / Rose Earrings (90)", monsters: "Dual Pirate (0.008%), Dual Birk/Cold Shark (0.01%), Shark/Firedog (0.008%)", source: "ابحث عن اللبس اللي فيه DEX/LUK Scrolls" }
    ]
  }
};
