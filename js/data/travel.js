window.NL_TRAVEL_ATLAS = [
  {
    id: "tr-maple-to-victoria",
    region: "1. من جزيرة المبتدئين (Maple Island) لقارة Victoria Island",
    krRegion: "메이플 아일랜드 → 빅토리아 아일랜드 (리스항구 → 커닝시티)",
    worldMap: "assets/worldmaps/WorldMap000.png",
    worldMapCaption: "خريطة جزيرة المبتدئين: Mushroom Village ← Amherst ← Southperry",
    extraImages: [
      { src: "assets/worldmaps/WorldMap010.png", caption: "خريطة قارة Victoria Island كاملة (Lith Harbor تحت شمال ← Kerning City فوق شمال)" },
      { src: "assets/maps/kerning_city_minimap.png", caption: "خريطة مدينة Kerning City (커닝시티) — مقر الـ Thieves' Hideout ومتجر الأسلحة والـ Metro" }
    ],
    routes: [
      {
        title: "السفر من Southperry لـ Kerning City (أول رحلة لـ Lv.10)",
        steps: [
          "من قرية Amherst امشي يمين على طول لحد ما توصل ميناء Southperry (사우스페리).",
          "قبل ما تركب السفينة اتأكد إن معاك 25 DEX عشان تتحول Rogue، وبعدين كلّم القبطان واركب السفينة لـ Lith Harbor (리스항구).",
          "في Lith Harbor هتلاقي تاكسي عادي (Regular Cab) أو امشي من البوابة الشمال فوق: Lith Harbor → Three-Way Road → Henesys/Kerning → لحد Kerning City.",
          "جوه Kerning City، البوابة بتاعة الـ Jazz Bar في نص المدينة بتنزلّك لـ Thieves' Hideout (도둑의 아지트) عند Dark Lord."
        ]
      }
    ]
  },
  {
    id: "tr-victoria-dungeons",
    region: "2. تنقلات Victoria Island السرية (Slime Tree, Ant Tunnel, Tulkas, Malady, Monkey Swamp)",
    krRegion: "빅토리아 주요 사냥터 및 히든스트리트",
    worldMap: "assets/worldmaps/WorldMap010.png",
    worldMapCaption: "Victoria Island: Sleepywood في النص، Kerning عالشمال، Henesys تحت، Ellinia عاليمين، Perion فوق",
    extraImages: [
      { src: "assets/blog/868_1.png", caption: "مدخل المجاري (الأمبوبة الوسطانية تحت Kerning City) ← Swamp 2 ← Tulkas" },
      { src: "assets/blog/1160_1.jpg", caption: "الطريق لـ Ant Tunnel Park و Evil Eye Cave 1 (تاكسي VIP بـ 10k مقابل 9 خرائط مشي)" },
      { src: "assets/blog/552_4.png", caption: "شجرة Forest of Wisdom السرية في Ellinia: اضغط (↑) 3 مرات ← اطلع الحبل ← ادخل فوق شمال لـ Monkey Forest 1" },
      { src: "assets/blog/552_8.png", caption: "تكملة طريق Malady & 3rd Job Mage: Monkey Forest 1 → 2 → Evil Energy Forest 1 → 2" }
    ],
    routes: [
      {
        title: "طريق Tulkas (전민 100%) و Swamp 1 للـ Witchgrass (Icarus Lv.42)",
        steps: [
          "في Kerning City متمشيش من بوابة Construction Site اليمين! انزل عند أنبوبة المجاري الموجودة وسط المدينة تحت (تحت Icarus و Lakeris — 3 أنابيب جنب بعض، ادخل اللي في النص).",
          "أول ما تدخل انت في 방황의 늪1 (Swamp of Despair 1) — هنا بتلاقي الـ 4 وردات بنفسجية للـ Witchgrass Leaf.",
          "كمّل من البوابة اليمين لـ 방황의 늪2 (Swamp 2) وامشي لأقصى اليمين خالص فوق الأنبوبة الخشب واضغط سهم لفوق (↑) عشان تدخل Swamp Hut عند Tulkas!"
        ]
      },
      {
        title: "طريق Ant Tunnel (개미굴 1·2) و Ant Tunnel Park و Evil Eye Cave 1",
        steps: [
          "الطريقة السريعة: كلّم التاكسي VIP الأسود في Ellinia أو Lith Harbor وادفع 10,000 ميزو — هينزلك مباشرة في Ant Tunnel Park (개미굴 광장)!",
          "المشي ببلاش (9 خرائط): Sleepywood (بوابة يمين) ← Ant Tunnel 1 ← 2 (فيها مدخل Mushroom Growing Cave ☆ Minidungeon!) ← 3 ← 4 ← Dark Passage ← Dangerous Steam ← Deep Ant Tunnel 1 ← 2 ← Ant Tunnel Park.",
          "من Ant Tunnel Park انزل البوابة اللي تحت عالشمال (الساعة 7) عشان تدخل Evil Eye Cave 1 (لوحة إعلانات 99 Evil Eye)."
        ]
      },
      {
        title: "طريق Monkey Swamp 2 (التحول التالت 3rd Job — Lv.70)",
        steps: [
          "انزل مجاري Kerning City ← Swamp 1 ← كمل لـ Dangerous Croco 2 (위험한크로코2).",
          "في Dangerous Croco 2 اطلع لأعلى الشمال خالص: في حبل نباتات مخفي (Hidden Vine Rope) اطلعه عشان توصل خريطة Monkey Swamp 1 (원숭이의늪1 — خريطة الأكواخ الخشب).",
          "كمّل للبوابة اللي بعدها عشان توصل Monkey Swamp 2 (원숭이의늪2) مكان الـ Dimension Door لقتال الـ Clone!"
        ]
      },
      {
        title: "طريق Malady في Ellinia (جمع 50 Experimental Frogs لـ Jane Lv.40)",
        steps: [
          "من Ellinia ادخل البوابة الشمال تحت (اتجاه الساعة 5) لـ Ellinia South Field ← ومنها برضه شمال تحت لـ Forest of Wisdom (지혜의 숲).",
          "اقف في فتحة الشجرة الكبيرة اللي في نص Forest of Wisdom واضغط سهم لفوق (↑) 3 مرات عشان تطلع جوه الشجرة ← اطلع الحبل وادخل الفتحة اللي فوق شمال لـ Monkey Forest 1.",
          "في Monkey Forest 1 خد البوابة اليمين فوق لـ Monkey Forest 2 ← وفي 2 خد البوابة اليمين لأخرها عشان تدخل Evil Energy Forest 1 (사악한 기운의 숲1 — فيها 21 Malady) ← ومن الشجرة فوق يمين ادخل Forest 2 (فيها 27 Malady)."
        ]
      },
      {
        title: "طريق Slime Tree و Pig Beach و NLC",
        steps: [
          "Slime Tree (남쪽숲 나무던전 1): اخرج شمال Ellinia ← امشي لفوق/شمال عند Tree Dungeon Forest Up North 1.",
          "Henesys East Grass (동쪽 풀숲) & Pig Farm (☆): اخرج من بوابة Henesys اليمين فوق، وجوه East Grass هتلاقي مدخل Pig Farm Minidungeon (30 غرفة).",
          "New Leaf City (NLC — لكويست Subani Lv.36 GFA 60%): انزل Kerning Subway Ticketing Booth واشترى تذكرة NLC من الجهاز/الـ NPC واركب المترو!"
        ]
      }
    ]
  },
  {
    id: "tr-orbis-elnath",
    region: "3. قارة Ossyria: السفر من Ellinia لـ Orbis و El Nath و Dead Mine",
    krRegion: "엘리니아 배 → 오르비스 → 오르비스탑 → 엘나스 → 죽은나무의숲",
    worldMap: "assets/worldmaps/WorldMap020.png",
    worldMapCaption: "خريطة Orbis و El Nath Mts.: Orbis فوق على السحاب ← Orbis Tower (20 دور) ← El Nath ← Dead Mine",
    extraImages: [
      { src: "assets/blog/868_3.png", caption: "Orbis Tower 14F مكان التاجر Barun" },
      { src: "assets/blog/775_5.png", caption: "خريطة جبال El Nath: من القرية لـ Ice Valley 1/2 و Sharp Cliff و Dead Mine" },
      { src: "assets/blog/775_4.png", caption: "مدخل بيت Spiruna السري تحت خريطة Cloud Park 4 (구름공원4)" },
      { src: "assets/blog/775_8.png", caption: "Wolf Territory 1 (늑대의 영역1) ومكان القبر الصغير" }
    ],
    routes: [
      {
        title: "السفينة من Ellinia إلى Orbis (تحذير Crimson Balrog!)",
        steps: [
          "من أعلى يمين Ellinia ادخل محطة السفينة (Orbis Station) واشترى تذكرة من الـ NPC وادخل صالة الانتظار قبل الإقلاع.",
          "تحذير مهم: أثناء الرحلة في الجو ممكن يهجم Crimson Balrog (Lv.100)! لو لفلك أقل من 70 أو ممعكش HP عالي، ادخل جوّه الكابينة (Cabin) فوراً أول ما المركب تطلع واقعد هناك لحد ما توصل Orbis بسلام!"
        ]
      },
      {
        title: "النزول من Orbis لـ El Nath عبر Orbis Tower",
        steps: [
          "في Orbis ادخل البرج من البوابة اليمين تحت (Orbis Tower 20F) وانزل لحد 1F (وعند 14F بتلاقي Barun بتاع سكرولات الـ 100%).",
          "لما ترجع أو تتردد بين Orbis و El Nath في كويستات Alcaster أو Shammos، اشتري Magic Rock Activation Scrolls عشان تستخدم الـ Magic Stones وتنط أدوار البرج من غير ما تنزل الـ 20 دور كل مرة!",
          "من El Nath تقدر تاخد Dangerous Area Bullet Taxi (45,000 ميزو لـ Ice Valley 2 للـ 3rd Job أو ~90,000 لـ Forest of Dead Trees 4!)."
        ]
      }
    ]
  },
  {
    id: "tr-ludibrium-omega",
    region: "4. قارة Ludus Lake: من Orbis إلى Ludibrium، برج Eos، برج Helios، و Omega Sector",
    krRegion: "오르비스 배 → 루디브리엄 → 에오스탑(100층~1층) → 지구방위본부",
    worldMap: "assets/worldmaps/WorldMap030.png",
    worldMapCaption: "خريطة Ludus Lake: Ludibrium في النص، Eos Tower عالشمال ← Omega Sector، و Helios Tower عاليمين ← Korean Folk Town & Aqua",
    extraImages: [
      { src: "assets/blog/868_4.png", caption: "Eos Tower 44F مكان Mirgel (44F وليس 66F!)" },
      { src: "assets/blog/1445_2.jpg", caption: "بوابات مقر Omega Sector (1، 3، والشمال)" },
      { src: "assets/blog/1445_4.jpg", caption: "Roswell Meadow 3 (Hoon) & Roswell Meadow 5 (Gun)" },
      { src: "assets/blog/492_2.jpg", caption: "مدخل Minidungeon Drumming Bunny (북치는 토끼의 은신처) من Eos 76–90F" }
    ],
    routes: [
      {
        title: "من Orbis إلى Ludibrium + Eos Tower & Clocktower",
        steps: [
          "من Orbis Station اختار رصيف <To Ludibrium>، اشترى التذكرة واركب القطار الطائر.",
          "Eos Tower (شمال Ludibrium من 100F لتحت): استعمل Eos Activation Scrolls عند الحجارة السحرية (في 100F، 71F، 41F، 1F) عشان تتحرك في دقيقة بدل المشي! كويست يومي في 3F بره بيدي 20 Scroll.",
          "Clocktower (وسط/جنوب Ludibrium): Ludibrium → Terrace Hall → Path of Time 1–4 → Main Assembly → Crossroad of Time → Whirlpool of Time (الشمال يوديك Lost Time <1> لكويست Olsson و Dual Pirates!) → وتحت لـ Forgotten/Warped Path of Time."
        ]
      },
      {
        title: "الوصول إلى Omega Sector والرجوع السريع",
        steps: [
          "انزل Eos Tower من 100F لحد 1F ← Safe Zone ← Omega Sector.",
          "أزمة الرجوع: الطلوع على رجليك من 1F لـ 100F متعب جداً! استعمل Eos Activation Scrolls مرتين تطلعك حوالى 70F، ومن هناك اضرب Town Return Scroll هيرجّعك مدينة Ludibrium فوراً! (ومع كويست Dr. Kim بتاخد Warp Capsules بتنزلك الـ Command Room من أي حتة جوه Ludibrium)."
        ]
      }
    ]
  },
  {
    id: "tr-aqua-mulung-nihal",
    region: "5. قارات Aqua Road و Mu Lung / Herb Town و Ariant / Magatia",
    krRegion: "아쿠아로드 → 백초마을(돌고래 10,000) → 무릉 / 아리안트 → 마가티아",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "خريطة Aqua Road (من أسفل Orbis Tower 1F ← Aquarium ← Dangerous Sea Gorge 2)",
    extraImages: [
      { src: "assets/worldmaps/WorldMap060.png", caption: "خريطة Mu Lung & Herb Town (تروحها بالـ Crane من Orbis أو بالـ Dolphin بـ 10k من Aquarium)" },
      { src: "assets/worldmaps/WorldMap070.png", caption: "خريطة Nihal Desert: Ariant ← Sahel 1/2/3 ← Magatia (C-1, C-2, 201, 202)" },
      { src: "assets/maps/sahel_2_render.png", caption: "خريطة Sahel 2 (사헬지대2) — وفيها مدخل Hill of Sandstorms ☆" },
      { src: "assets/maps/magatia_c2_render.png", caption: "خريطة Magatia Area C-2 المستقيمة (وطريق C-1 / 201 / 202)" }
    ],
    routes: [
      {
        title: "دخول Aqua Road (Squids & Dangerous Sea Gorge 2)",
        steps: [
          "من El Nath انزل قاع Orbis Tower تحت 1F هتدخل البحر مباشرة (Aqua Road).",
          "امشي لحد مدينة Aquarium (فيها Kenta للـ Mount و Nanuk لكويست GFA 10% Lv.95). ومن البوابة اليمين/أسفل توصل لـ Deep Sea Gorge ← Dangerous Sea Gorge 1 & 2 (خريطة Squids Lv.100–120!)."
        ]
      },
      {
        title: "السفر لـ Mu Lung و Herb Town (Red-Nose Pirates)",
        steps: [
          "الطريقة 1 (من Orbis): روح Orbis Station البوابة اليمين لمحطة Mu Lung وكلم الطائر Crane (학) يوديك Mu Lung مباشرة.",
          "الطريقة 2 (من Aquarium): كلم الـ Dolphin (돌고래) وادفع 10,000 ميزو يوصّلك رصيف Herb Town (백초마을) فوراً! ومن يمين Herb Town تمشي لـ Red-Nose Pirate Den 1–3 (وفي 2 مدخل Minidungeon Treasure Island ☆)."
        ]
      },
      {
        title: "السفر لـ Ariant و Sahel 2 و Magatia (C-1, C-2, 201, 202)",
        steps: [
          "من Orbis Station اختار رصيف <To Ariant> واركب السفينة لـ Ariant.",
          "من بوابة Ariant الشمال/خارج المدينة روح على Sunset Road ← Sahel 1 ← Sahel 2 (مدخل Minidungeon Hill of Sandstorms ☆ للـ Lv.20–30!).",
          "لـ Magatia (لـ Lv.55–80): من Sahel أو بوابة Ariant كلم الـ Camel Cab (الجمل) أو امشي لـ Magatia. جوه Magatia: مبنى Zenumist عالشمال فيه Labs 201 & 202، ومبنى Alcadno عاليمين فيه Labs B-1, C-1 (Fatal Error ☆), و C-2!"
        ]
      }
    ]
  },
  {
    id: "tr-worldtour-spinel",
    region: "6. السفر العالمي عبر Spinel (ماليزيا، شنغهاي، تايلاند، و Showa Town)",
    krRegion: "세계여행 가이드 스피넬 (말레이시아 · 상해 · 태국 · 쇼와마을)",
    worldMap: "assets/worldmaps/WorldMap140.png",
    worldMapCaption: "خريطة ماليزيا (باتش 8 أكتوبر 2026): Trend Zone Metropolis → Muddy Banks → Kampung → Fantasy Theme Park 3 → Spooky World",
    extraImages: [
      { src: "assets/worldmaps/WorldMap100.png", caption: "خريطة Zipangu: Mushroom Shrine → Showa Town (Sakura GFA 10%) & Kaede Castle" },
      { src: "assets/blog/1144_2.png", caption: "خريطة شنغهاي (Shanghai) — أماكن Yang و Zhou و Central Mountain 2 و West Plains 2" },
      { src: "assets/blog/1610_1.png", caption: "Kampung Village في ماليزيا —Spinle و Ram" }
    ],
    routes: [
      {
        title: "استخدام مرشدة السفر Spinel (스피넬) في المدن بـ 3,000 ميزو",
        steps: [
          "تلاقي Spinel في أي مدينة رئيسية (Henesys, Kerning, Ellinia, Orbis, Ludi, إلخ) — بتنقلك بـ 3,000 ميزو لأي بلد سياحي وبترجّعك تاني!",
          "ماليزيا (الأهم في 2026): توصل عند Trend Zone Metropolis ← امشي يمين على طول لحد Kampung Village ← كمل يمين لـ Fantasy Theme Park 1→2→3 (Baichrola Lv.87!) ← Spooky World Entrance (Gallopera Lv.94!).",
          "الصين (Shanghai): توصل عند Shanghai Bund ← شمال لـ West Crossroads (Yang) ← فوق يمين مرتين لـ Central Mountain 2 (Black Horns) أو فوق شمال لـ West Plains 1·2 (Nose Rings).",
          "اليابان (Zipangu / Showa): اختار Zipangu توصل عند Mushroom Shrine ← امشي يمين عبر الغابة لحد Showa Town (Sakura) أو من المرشدة جوه لـ Kaede Castle.",
          "تايلاند (Floating Market): اختار Thailand توصل السوق العائم مباشرة (Chai & Ponla ويمين للـ Jungle)."
        ]
      }
    ]
  },
  {
    id: "tr-leafre-tot",
    region: "7. قارة Minar Forest (Leafre) وطريق Temple of Time (Lv.85 → Lv.136)",
    krRegion: "리프레 · 켄타우로스 원탁 · 남둥/망둥 · 사제의 숲 · 시간의 신전",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "خريطة Minar Forest (Leafre): يمين للـ Valley of the Antelope & Sky Nest، وشمال للـ Kentaurus و Dragon Nest",
    extraImages: [
      { src: "assets/worldmaps/WorldMap090.png", caption: "خريطة Temple of Time: Memory Lane (1–5) → Road of Regrets (1–5) → Road to Oblivion (1–5)" },
      { src: "assets/blog/1375_2.png", caption: "البوابة السرية للـ 4th Job (Forest of the Priest) أعلى شجرة Valley of the Antelope" },
      { src: "assets/blog/868_5.png", caption: "Sky Nest Entrance ومكان تاجر السكرولات Norman (أعلى شمال)" }
    ],
    routes: [
      {
        title: "السفر من Orbis إلى Leafre وطريق Norman و 4th Job",
        steps: [
          "من Orbis Station اختار رصيف <To Leafre> واركب السفينة لمدينة Leafre (리프레).",
          "للـ 4th Job (Forest of the Priest): اخرج من Leafre البوابة اليمين ← Minar Forest ← امشي لـ Valley of the Antelope (산양의 골짜기) ← اطلع الشجرة الخشب اللي فوق يمين (زي الصورة) واضغط (↑) عند الباب الخشبي تدخل لـ Hellin!",
          "لـ Norman: من مدخل Leafre اليمين فوق لحد Entrance of Sky Nest (اتجاه الساعة 11)."
        ]
      },
      {
        title: "خرائط التلفيل في Leafre (Crossroad, Kentaurus, Newts, Skelegons)",
        steps: [
          "اخرج من Leafre شمال/تحت لـ Forest : Crossroad (숲의 갈림길 — Lv.85–102!).",
          "كمل ناحية المناطق المحترقة/المجمدة: Battlefield of Fire & Water (فيها مدخل Minidungeon Round Table of Kentaurus ☆ بـ 30 غرفة!) و Battlefield of Fire & Darkness (وفيها بوابة Griffey للـ 4th Job)، و Blue Kentaurus Area (فيها بوابة Manon).",
          "في عمق Canyon توصل لـ Destroyed Dragon Nest (망둥 — جواه Minidungeon Newt Secured Zone ☆ بـ 30 غرفة!) و Dragon Nest Left Behind (남둥 — جواه Minidungeon Restoring Memory ☆ بـ 30 غرفة!)."
        ]
      },
      {
        title: "الدخول لـ Temple of Time (시간의 신전 — من Lv.90+)",
        steps: [
          "من يمين/تحت Leafre (أو Station) كلّم Corba (코르바) عند لفل 90+ عشان يطيرك لـ Temple of Time Entrance.",
          "لازم تمشي بالترتيب وتخلص كويست 999 وحش في كل خريطة عشان يتفتحلك الباب اللي بعده: Memory Lane 1–5 ← Road of Regrets 1–4 ← Road to Oblivion 1–4 (ومن Oblivion 4 بتدخل Minidungeon Beyond Memory ☆!)."
        ]
      }
    ]
  }
];
