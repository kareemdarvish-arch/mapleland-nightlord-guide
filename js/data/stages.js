window.NL_STAGES = [
  // =========================================================================
  // STAGE 0: Lv.0 - Lv.10 (Beginner on Maple Island)
  // =========================================================================
  {
    id: "stage-0",
    levelRange: "Lv.0 – Lv.10",
    minLevel: 0,
    maxLevel: 10,
    shortTitle: "المرحلة 0: البداية (0 → 10)",
    fullTitle: "من لفل 0 لحد لفل 10 — بداية اللعبة على جزيرة المبتدئين لحد ما تتحول Rogue",
    jobTitle: "Beginner (초보자)",
    krJob: "초보자 → 1차 전직 준비",
    icon: "assets/mobs/snail.png",
    quickStart: {
      goal: "تطلع لفل 10 بأسرع طريقة وتوصّل الـ DEX لـ 25 وتتحول Rogue (الحرامي).",
      weapon: "السلاح العادي في البداية لحد لفل 10 (لسه مفيش نجمات!).",
      bestMap: "달팽이 사냥터 · 암허스트 (Amherst & Snail Fields)",
      statFocus: "ارفع DEX لـ 25 الأول، وسيب STR/INT زي ما هما، والباقي في LUK."
    },
    build: {
      statRule: "لما تضغط زرار (S) وتاخد نقط مع كل لفل: حط كل نقطك في DEX لحد ما يوصل الرقم الأساسي (25) — ده الشرط الإجباري عشان مدرب الحرامية في لفل 10 يوافق يحوّلك Rogue! أي نقطة زيادة فوق الـ 25 حطها في LUK. ومتحطش ولا نقطة في STR أو INT.",
      allLukWarning: "لو أول مرة تلعب: ركز على شرط DEX 25 عند لفل 10 عشان أول ما توصل السفينة وتنزل المدينة تتحول فوراً من غير عطلة.",
      skillRoutes: [
        {
          name: "مهارات البداية (مؤقتة لجزيرة المبتدئين فقط)",
          desc: "بتاخد 6 نقط بس هنا — وزعهم بالترتيب ده يسهلوا عليك الحركة والضرب بالصدف:",
          sequence: [
            { skill: "Three Snails (달팽이 세 마리)", krSkill: "달팽이 세 마리", icon: "assets/mobs/snail.png", sp: "Lv.3", whatItDoes: "بيرمي أصداف Snail بضرر ثابت عشان تموّت الوحوش الصغيرة في ضربة من بعيد." },
            { skill: "Recovery (회복)", krSkill: "회복", icon: "assets/items/all_cure.png", sp: "Lv.2", whatItDoes: "بيعوّض شوية HP وانت واقف عشان ماتصرفش بوشنات." },
            { skill: "Nimble Feet (민첩한 몸놀림)", krSkill: "민첩한 몸놀림", icon: "assets/items/shoes_red_snowshoes.png", sp: "Lv.1", whatItDoes: "بيزود سرعتك في المشي وانت رايح من قرية لقرة لحد الميناء." }
          ]
        }
      ],
      skillExplanations: [
        "نقط الـ Beginner منفصلة تماماً ومبتروحش منك لما تتحول Rogue عند لفل 10 — يعني اصرفهم براحتك.",
        "لو مش عارف تسحب المهارة، افتح قايمة المهارات بزرار (K) وامسك الأيقونة بالماوس واسحبها على زرار سهل زي (A) أو (S)."
      ],
      patch20Alerts: [
        "في MapleLand 2.0 أول 10 لفلات سريعة جداً (Lv.1→2 محتاج 15 EXP بس، وLv.9→10 محتاج 1,242 EXP). اضرب الحلزونات وانت ماشي ناحية اليمين لحد الميناء!"
      ]
    },
    maps: {
      moveRuleSummary: "خليك ماشي دايماً ناحية اليمين في الجزيرة واضرب الحلزونات والفطر الصغير (Snail, Blue Snail, Shroom, Red Snail) وانت في طريقك لـ Amherst و ميناء Southperry. أول ما توصل Lv.10 + DEX 25 اركب السفينة فوراً!",
      huntingSpots: [
        {
          name: "حقول Amherst وغرب Southperry",
          krName: "달팽이 사냥터 · 암허스트 서쪽",
          enName: "Amherst & Field West of Southperry",
          levelRec: "Lv.1 – Lv.10",
          badge: "فارمينج البداية",
          badgeType: "primary",
          render: "assets/maps/maple_southperry_render.png",
          minimap: "assets/maps/maple_amherst_minimap.png",
          mobSprites: [
            { name: "Snail", krName: "달팽이 (Lv.1)", img: "assets/mobs/snail.png", dropNote: "أسهل وحش في البداية" },
            { name: "Blue Snail", krName: "파란달팽이 (Lv.2)", img: "assets/mobs/blue_snail.png", dropNote: "ضربتين وينتهي" },
            { name: "Shroom", krName: "스포아 (Lv.3)", img: "assets/mobs/shroom.png", dropNote: "EXP حلو من Lv.3–6" },
            { name: "Red Snail", krName: "빨간달팽이 (Lv.4)", img: "assets/mobs/red_snail.png", dropNote: "من Lv.6 لحد 10" }
          ],
          why: "أسهل وحوش بدون أي خطورة وبتديك EXP سريع للوصول للفل 10 وانت بتتحرك شرقاً ناحية الميناء.",
          moveSignal: "أول ما تشوف إنك بقيت Lv.10 والـ DEX = 25، اقف من الفارمينج واطلع على ميناء Southperry فوراً!"
        }
      ],
      minidungeons: []
    },
    travel: {
      overview: "ازاي تتحرك على جزيرة البداية من أول ثانية لحد ما توصل ميناء Southperry وتركب السفينة لقارة Victoria Island ثم تروح مدينة الحرامية Kerning City:",
      annotatedMaps: [
        {
          title: "خريطة 1: رحلتك على جزيرة المبتدئين (Maple Island)",
          subtitle: "اتحرك دايماً ناحية البوابة اليمين في كل خريطة لحد ما توصل الميناء",
          image: "assets/worldmaps/WorldMap000.png",
          width: 640,
          height: 452,
          paths: [
            { points: [[140, 146], [189, 137], [301, 220], [370, 263], [396, 300]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 140, y: 146, kr: "버섯마을", en: "Mushroom Town (البداية)", color: "#f59e0b", dx: 45, dy: -26 },
            { num: 2, x: 189, y: 137, kr: "달팽이 사냥터", en: "Snail Fields (تلفيل 1–5)", color: "#38bdf8", dx: 70, dy: -16 },
            { num: 3, x: 301, y: 220, kr: "암허스트", en: "Amherst (وسط الجزيرة)", color: "#a855f7", dx: -10, dy: -32 },
            { num: 4, x: 396, y: 300, kr: "사우스페리", en: "Southperry Port (السفينة)", color: "#10b981", dx: 20, dy: 28 }
          ]
        }
      ],
      routes: [
        {
          title: "الطريق بالتفصيل: من بداية اللعبة ← ميناء السفينة ← مدينة Kerning City",
          summaryTime: "تتحرك لليمين دايماً في الجزيرة — ولما تنزل Victoria تاخد التاكسي أو تمشي شمال",
          steps: [
            {
              fromKr: "버섯마을", fromEn: "Mushroom Town",
              fromMinimap: "assets/maps/maple_amherst_minimap.png",
              toMinimap: "assets/maps/maple_southperry_minimap.png",
              portalHint: "البوابة اليمين",
              toKr: "암허스트", toEn: "Amherst",
              npcImg: "assets/npcs/heena.png", npcName: "Heena (히나) في البداية",
              text: "أول ما تفتح اللعبة هتلاقي Hina قدامك. بعد ما تخلص كلامها، امشي يمين واضغط (↑) عند البوابة الضوئية عشان تخرج للغابة وتضرب الحلزونات وانت ماشي يمين لحد قرية Amherst."
            },
            {
              fromKr: "암허스트", fromEn: "Amherst",
              fromMinimap: "assets/maps/maple_amherst_minimap.png",
              toMinimap: "assets/maps/maple_southperry_minimap.png",
              portalHint: "البوابة اليمين",
              toKr: "사우스페리", toEn: "Southperry",
              npcImg: "assets/npcs/shanks.png", npcName: "الكابتن Shanks على الميناء",
              text: "كمل برضه في البوابات اليمين من Amherst لحد ما توصل ميناء Southperry (هتلاقي سفينة خشبية كبيرة على البحر). لما توصل Lv.10 + DEX 25 كلّم القبطان (Shanks) واختار السفر لـ Victoria Island (리스항구)."
            },
            {
              fromKr: "리스항구", fromEn: "Lith Harbor",
              fromMinimap: "assets/maps/lith_harbor_minimap.png",
              toMinimap: "assets/maps/kerning_city_minimap.png",
              portalHint: "التاكسي في نص الميناء",
              toKr: "커닝시티", toEn: "Kerning City",
              npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (التاكسي العادي)",
              text: "أول ما تنزل من السفينة في Lith Harbor: كلّم التاكسي (Regular Cab) اللي في وسط المدينة واختار Kerning City (커닝시티) — للمبتدئين التاكسي رخيص جداً وبيوديك في ثانية! (أو امشي ببلاش: بوابة فوق شمال → 3-Way Road → شمال غرب لحد Kerning City)."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "وانت من لفل 0 لـ 10 متشتريش أي سلاح أو درع خالص — البس اللي بتلاقيه أو اللي بيبدأ معاك، وحوش كل الفلوس عشان تشترى أول نجمات و Claw في لفل 10!",
      items: [
        { slot: "سلاح Lv.0–9", name: "الضرب اليدوي / Three Snails", icon: "assets/mobs/snail.png", desc: "اضرب الحلزونات عادي (Ctrl) لحد Lv.10، وأول ما تتحول بتلبس Garnier." },
        { slot: "أول Claw عند Lv.10", name: "Garnier (가르니아 — 25 DEX)", icon: "assets/items/claw_garnier.png", desc: "تشتريها من محل أسلحة Kerning City أو تاخدها مع التحول الأول." }
      ]
    },
    jobAdvance: {
      hasJobChange: true,
      level: "عند Lv.10",
      title: "التحول للوظيفة الأولى: Rogue (도적 — الحرامي)",
      npcImg: "assets/npcs/dark_lord.png",
      npcName: "Dark Lord (다크로드)",
      mapKr: "도둑의 아지트 (في وسط Kerning City)",
      prereq: "Lv.10 + الأساسي DEX = 25 (إجباري!)",
      screenshot: "assets/blog/1014_1.png",
      screenshotCaption: "مكان مقر Thieves' Hideout (도둑의 아지트) جوه مدينة Kerning City عند مدخل البار",
      steps: [
        "لما توصل Kerning City (커닝시티) اتأكد إن لفلك 10 وإن الـ DEX الأساسي وصل 25.",
        "امشي في وسط المدينة هتلاقي مبنى عليه يافطة Bar / Jazz Bar — انزل جوه البوابة بتاعته عشان تدخل مقر الحرامية: Thieves' Hideout (도둑의 아지트).",
        "كلّم Dark Lord (다크로드 — الصورة عاليمين) واضغط موافقة عشان تتحول رسمياً لـ Rogue! وبعدها اشتري من محل أسلحة Kerning City الـ Claw (Garnier) و 2–3 علب نجمات Subi (수비)!"
      ]
    }
  },

  // =========================================================================
  // STAGE 1: Lv.10 - Lv.30 (1st Job: Rogue — Pure Farming)
  // =========================================================================
  {
    id: "stage-1",
    levelRange: "Lv.10 – Lv.30",
    minLevel: 10,
    maxLevel: 30,
    shortTitle: "المرحلة 1: Rogue (10 → 30)",
    fullTitle: "من لفل 10 لحد لفل 30 — 1st Job Rogue: بداية رمي النجمات وأحسن خرائط الفارمينج",
    jobTitle: "Rogue (도적)",
    krJob: "1차 전직 도적",
    icon: "assets/skills/lucky_seven.png",
    quickStart: {
      goal: "تتعود على رمي النجمات بالـ Lucky Seven وتلفّل من 10 لـ 30 في خرائط سهلة بدون أي مهمة.",
      weapon: "Garnier (Lv.10) ← Meba (Lv.15 — 40 DEX!) + 2–3 علب Subi/Kumbi.",
      bestMap: "헤네시스 사냥터 1 / 사헬지대 2 / 모래바람 부는 언덕 ☆",
      statFocus: "وصّل DEX لـ 40 (لسلاح Meba)، والباقي كله LUK! ولو لفل 25 معاك 55 DEX."
    },
    build: {
      statRule: "قاعدة الـ Normal DEX بالبساطة الكاملة: في لفل 15 هتعوز سلاح Meba (شرطه 40 DEX)، وفي لفل 25 لو احتجت سلاح Guardian شرطه 55 DEX. بص على رقم الـ DEX بتاعك (الأصلي + اللبس)، أول ما توصل شرط السلاح وقف DEX فوراً وحط كل نقطك في LUK!",
      allLukWarning: "تحذير مهم جداً للمبتدئ: إوعى تمشي ورا كلام قديم وتعمل All-LUK (تسيب الـ DEX على 25) وانت لسه جديد ومعكش فلوس — ساعتها مش هتقدر تلبس الأسلحة القوية وهتبقى أضعف بكتير!",
      skillRoutes: [
        {
          name: "ترتيب مهارات الـ Rogue (اضغط K وحطهم بالترتيب ده)",
          desc: "لازم ترفع Keen Eyes الأول عشان متضطرش تقف قدام وش الوحش وتضيع بوشنات:",
          sequence: [
            { skill: "Lucky Seven (럭키 세븐)", krSkill: "럭키 세븐", icon: "assets/skills/lucky_seven.png", sp: "1 نقطة أولاً", whatItDoes: "ضربتك الرئيسية: بترمي نجمتين في ضربة واحدة بناءً على قوة الـ LUK! اسحبها على زرار سهل زي Ctrl أو A." },
            { skill: "Keen Eyes (킨 아이즈)", krSkill: "킨 아이즈", icon: "assets/skills/keen_eyes.png", sp: "8 (MAX!)", whatItDoes: "بتطوّل مسافة رمي النجمات! لازم تمكسها الأول قبل ما تزود Lucky Seven عشان تضرب الوحش من بعيد بأمان." },
            { skill: "Lucky Seven (럭키 세븐)", krSkill: "럭키 세븐", icon: "assets/skills/lucky_seven.png", sp: "20 (MAX!)", whatItDoes: "كملها لـ 20 عشان ضررك يتضاعف وتموت الوحوش في ضربة أو اتنين." },
            { skill: "Disorder (디스오더)", krSkill: "디스오더", icon: "assets/skills/disorder.png", sp: "3 فقط", whatItDoes: "مطلوبة بس بـ 3 نقط عشان تفتح مهارة الاختفاء (Dark Sight)!" },
            { skill: "Dark Sight (다크 사이트)", krSkill: "다크 사이트", icon: "assets/skills/dark_sight.png", sp: "10 أو 20", whatItDoes: "بتخليك تختفي وتعدّي وسط الوحوش القوية وانت ماشي في الطرق الخطرة! في 2.0 عند Lv.20 مش بتبطّئ مشيك خالص وتقدر تشرب بوشن وانت مختفي!" },
            { skill: "Nimble Body (님블 바디)", krSkill: "님블 바디", icon: "assets/skills/nimble_body.png", sp: "20 أو 10", whatItDoes: "بتزود الدقة (Accuracy) وتفادي الضربات (Avoid) تلقائياً." }
          ]
        }
      ],
      avoidSkill: {
        skill: "Double Stab (더블 스탭)",
        krSkill: "더블 스탭",
        icon: "assets/skills/double_stab.png",
        reason: "ممنوع تحط فيه ولا نقطة! ده سلاح للـ Dagger (الخنجر) مش الـ Night Lord بتاع النجمات!"
      },
      skillExplanations: [
        "ليه نرفع Keen Eyes لـ 8 الأول؟ لأن في MapleLand 2.0 مدى الضرب القريب اتقلل، ولو مدّك قصير شخصيتك هتضرب الوحش ضرب يدوي ضعيف بالـ Claw (아대치기) بدل ما ترمي نجمات!",
        "شرط إجباري قبل لفل 30: لازم تصرف كل نقط الـ SP بتاعة الـ Rogue بحيث الباقي يكون 0 بالظبط عشان تقدر تتحول Assassin."
      ],
      patch20Alerts: [
        "شيل معاك 2–3 علب نجمات Subi/Kumbi في الشنطة. ولما تفضى روح شحنها (충전) في أي محل — مترميهاش!",
        "تقدر تجيب Red/Blue Sauna Robe وتعمله 10x Overall DEX 100% عند Tulkas في Kerning لو معاك 350k — بيدّيك +10 DEX مضمونة طول اللعب!"
      ]
    },
    maps: {
      moveRuleSummary: "من Lv.10–20 العب في ساحات Henesys و East Grass (أو Minidungeon 돼지 농장 لو زحمة) أو Caution Falling Down. ومن Lv.20–30 أحسن فارمينج سولو في MapleLand 2.0 هو Sahel 2 و Minidungeon Hill of Sandstorms ☆ (35 غرفة خاصة وبدون زحمة!).",
      huntingSpots: [
        {
          name: "من لفل 10 إلى 18 — ساحات Henesys و مزرعة الخنازير الخاصة",
          krName: "헤네시스 사냥터 1 / 헤네시스 동쪽 풀숲 / 돼지 농장 (☆)",
          enName: "Henesys Hunting Ground 1 & East Grass & Pig Farm ☆",
          levelRec: "Lv.10 – Lv.20",
          badge: "أسهل بداية Lv.10–18",
          badgeType: "primary",
          render: "assets/maps/hhg1_render.png",
          minimap: "assets/maps/pig_beach_minimap.png",
          mobSprites: [
            { name: "Slime", krName: "슬라임 (Lv.6)", img: "assets/mobs/slime.png", dropNote: "سريع وخفيف جداً" },
            { name: "Orange Mushroom", krName: "주황버섯 (Lv.8)", img: "assets/mobs/orange_mushroom.png", dropNote: "EXP ممتاز لبداية 10" },
            { name: "Pig", krName: "돼지 (Lv.7)", img: "assets/mobs/pig.png", dropNote: "بوفرة في Pig Farm ☆" },
            { name: "Ribbon Pig", krName: "리본돼지 (Lv.10)", img: "assets/mobs/ribbon_pig.png", dropNote: "بيوقع معدن وميزو حلو" }
          ],
          why: "الوحوش هنا ضعيفة وبتموت في 1–2 نجمة بأقل استهلاك بوشنات! ولو HHG1 زحمة ادخل بوابة ☆ بتاعة Pig Farm (من Henesys East Grass) تديك 30 أوضة خاصة ليك لوحدك.",
          moveSignal: "أول ما تلاقي الوحوش بتموت من ضربة واحدة وبقيت Lv.17–20، انقل فوراً للمرحلة الجاية."
        },
        {
          name: "من لفل 15 إلى 23 — خريطة المنصات فوق Kerning (مريحة جداً للنجمات!)",
          krName: "추락주의 (커닝시티 공사장) / 파란버섯의 숲",
          enName: "Caution Falling Down & Blue Mushroom Forest",
          levelRec: "Lv.15 – Lv.23",
          badge: "ضرب من فوق المنصات",
          badgeType: "primary",
          render: "assets/maps/caution_falling_render.png",
          minimap: "assets/maps/caution_falling_minimap.png",
          mobSprites: [
            { name: "Octopus", krName: "옥토퍼스 (Lv.12)", img: "assets/mobs/octopus.png", dropNote: "منصات سهلة" },
            { name: "Blue Mushroom", krName: "파란버섯 (Lv.20)", img: "assets/mobs/blue_mushroom.png", dropNote: "ممتاز للفل 18–23" }
          ],
          why: "أرضية الخريطة منصات عالية متدرجة (Platforms) تخليك واقف فوق تضرب Octopus و Blue Mushroom بـ Lucky Seven من غير ما الوحوش تلمسك!",
          moveSignal: "عند لفل 20–21 سافر فوراً على صحراء Ariant (Sahel 2) عشان النقلة الكبيرة!"
        },
        {
          name: "من لفل 20 إلى 30 — صحراء Sahel 2 و Minidungeon تل العواصف (الأقوى في 2.0!)",
          krName: "사헬지대 2 / 모래바람 부는 언덕 (☆ 미니던전 35 غرفة!)",
          enName: "Sahel 2 & Minidungeon: Hill of Sandstorms ☆",
          levelRec: "Lv.20 – Lv.30",
          badge: "رقم 1 سولو Lv.20–30",
          badgeType: "mini",
          render: "assets/maps/sahel_2_render.png",
          minimap: "assets/maps/sand_hills_minimap.png",
          mobSprites: [
            { name: "Sand Rat", krName: "모래두지 (Lv.24)", img: "assets/mobs/sand_rat.png", dropNote: "سهل وسريع عالأرض المسطحة" },
            { name: "Scorpion", krName: "스콜피온 (Lv.29)", img: "assets/mobs/scorpion.png", dropNote: "EXP ممتاز لحد 30" }
          ],
          why: "الأرض مسطحة تماماً زي المسطرة مفيش حفر ولا تضييع وقت! وجوه الـ Minidungeon (모래바람 부는 언덕 ☆ — 35 غرفة خاصة!) فيها أماكن وقوف آمنة في الدور التاني تضرب منها من غير خسارة HP خالص! أحسن بكتير من Ant Tunnel لو بتلعب سولو.",
          moveSignal: "هتفضل هنا ومستمتع جداً لحد ما تجيب لفل 30!"
        },
        {
          name: "بديل بارتي من 21 لـ 30 — كهف النمل Ant Tunnel 1·2",
          krName: "개미굴 1 · 개미굴 2 / 버섯이 자라는 굴 (☆)",
          enName: "Ant Tunnel 1 & 2 (Victoria Dungeon)",
          levelRec: "Lv.21 – Lv.30",
          badge: "بديل بارتي فقط",
          badgeType: "party",
          render: "assets/maps/ant_tunnel_1_render.png",
          minimap: "assets/maps/ant_tunnel_1_minimap.png",
          mobSprites: [
            { name: "Horny Mushroom", krName: "뿔버섯 (Lv.22)", img: "assets/mobs/horny_mushroom.png", dropNote: "عدد كبير" },
            { name: "Zombie Mushroom", krName: "좀비버섯 (Lv.24)", img: "assets/mobs/zombie_mushroom.png", dropNote: "EXP ممتاز في بارتي 6" }
          ],
          why: "تنفع لو لقيت بارتي 6 أفراد جاهز حالاً في ثانية أو مش عايز تسافر بالمركب لـ Ariant — لكن للعب الفردي الـ Rogue بيتبهدل في المساحات الضيقة تحت، و Sahel 2 أسرع وأريح بكتير.",
          moveSignal: "لو هتستنى أكتر من 10 دقايق تدور على بارتي، ارجع سافر Sahel 2 أحسن!"
        }
      ],
      minidungeons: [
        { name: "돼지 농장 (Henesys Pig Farm ☆)", entrance: "من Henesys East Grass (동쪽 풀숲)", level: "7 / 10", rooms: "30 غرفة", verdict: "ممتاز لو الحقول زحمة (Lv.10–18)" },
        { name: "모래바람 부는 언덕 (Hill of Sandstorms ☆)", entrance: "من وسط Sahel 2 (사헬지대 2)", level: "24 / 29", rooms: "35 غرفة", verdict: "الأفضل للـ Rogue من Lv.20 لـ 30 — أرضية آمنة جداً!" }
      ]
    },
    travel: {
      overview: "هنا الشرح المفصل جداً للطريقين الأساسيين في المرحلة الأولى: ازاي تروح من Kerning City لـ Henesys / Caution Falling Down، وإزاي تسافر صح من Ellinia ← Orbis ← Ariant ← Sahel 2!",
      annotatedMaps: [
        {
          title: "خريطة 1: طرق Victoria Island (Kerning ↔ Henesys ↔ Ellinia ↔ Ant Tunnel)",
          subtitle: "اضغط على الخريطة للتكبير وشوف كل نقطة برقمها",
          image: "assets/worldmaps/WorldMap010.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[96, 184], [119, 221]], color: "#a855f7", dashed: false },
            { points: [[96, 184], [186, 294], [292, 377], [342, 376]], color: "#f59e0b", dashed: true },
            { points: [[292, 377], [444, 255], [506, 224]], color: "#38bdf8", dashed: false },
            { points: [[444, 255], [273, 261]], color: "#10b981", dashed: true }
          ],
          nodes: [
            { num: 1, x: 96, y: 184, kr: "커닝시티", en: "Kerning City (التحول + المترو)", color: "#a855f7", dx: -10, dy: -28 },
            { num: 2, x: 119, y: 221, kr: "추락주의", en: "Caution Falling (Lv.15–23)", color: "#a855f7", dx: -25, dy: 28 },
            { num: 3, x: 292, y: 377, kr: "헤네시스", en: "Henesys (HHG1 شمال / Pig Farm شرق)", color: "#f59e0b", dx: -40, dy: 30 },
            { num: 4, x: 273, y: 261, kr: "슬리피우드/개미굴", en: "Sleepywood / Ant Tunnel (VIP تاكسي 10k)", color: "#10b981", dx: 10, dy: -26 },
            { num: 5, x: 444, y: 255, kr: "엘리니아", en: "Ellinia (التاكسي أو المشي)", color: "#38bdf8", dx: -15, dy: -24 },
            { num: 6, x: 506, y: 224, kr: "엘리니아 정거장", en: "Ellinia Station (السفينة لـ Orbis!)", color: "#38bdf8", dx: 10, dy: -28 }
          ]
        },
        {
          title: "خريطة 2: الطريق لـ Sahel 2 (مقر تلفيل Lv.20–30 بعد النزول في Ariant)",
          subtitle: "لما تنزل من سفينة Orbis في Ariant تمشي من شمال غرب المدينة لحد Sahel 2",
          image: "assets/worldmaps/WorldMap070.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[133, 237], [162, 275], [99, 193], [134, 160], [189, 165], [245, 168], [284, 139], [322, 106], [368, 97]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (محطة الوصول)", color: "#f59e0b", dx: -5, dy: 30 },
            { num: 2, x: 99, y: 193, kr: "아리안트 북쪽 입구", en: "North Entrance (اطلع شمال)", color: "#38bdf8", dx: 0, dy: -25 },
            { num: 3, x: 245, y: 168, kr: "붉은 모래 사막", en: "Red Sand Desert (كمل يمين)", color: "#a855f7", dx: 0, dy: 25 },
            { num: 4, x: 368, y: 97, kr: "사헬지대 2", en: "Sahel 2 + Hill of Sandstorms ☆", color: "#10b981", dx: 0, dy: -26 }
          ]
        }
      ],
      routes: [
        {
          title: "أولاً: الطريق بالتفصيل الممل لـ Sahel 2 (عبر Ellinia ← Orbis ← Ariant)",
          summaryTime: "تجهز معاك مصاريف بسيطة وتذكرة سفينة عشان تسافر وتوصل لأقوى خريطة سولو",
          steps: [
            {
              fromKr: "헤네시스 / 커닝시티", fromEn: "Henesys أو Kerning",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/ellinia_minimap.png",
              portalHint: "كـلّـم التاكسي العادي",
              toKr: "엘리니아", toEn: "Ellinia",
              npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (في نص المدينة)",
              text: "كلّم التاكسي العادي الأصفر في نص المدينة واختار Ellinia (엘리니아) عشان توصل لغابة السحرة على اليمين في ثانية."
            },
            {
              fromKr: "엘리니아", fromEn: "Ellinia",
              fromMinimap: "assets/maps/ellinia_station_minimap.png",
              toMinimap: "assets/maps/orbis_station_minimap.png",
              portalHint: "أعلى يمين المدينة ← رصيف Orbis",
              toKr: "오르비스 정거장", toEn: "Orbis Station",
              npcImg: "assets/mobs/crimson_balrog.png", npcName: "تنبيه السفينة: استخبى جوه الكابينة!",
              text: "في Ellinia اطلع لأقصى اليمين فوق وادخل البوابة اللي بتطلعك رصيف السفينة (Station). اشتري تذكرة <To Orbis> واستنى السفينة تتحرك. مهم جداً للمبتدئ: أول ما السفينة تتحرك ادخل باب الـ Cabin (الأوضة المقفولة في السفينة) واقعد جوه لحد ما توصل عشان متضربكش وحوش Crimson Balrog الطائرة وتموتك!"
            },
            {
              fromKr: "오르비스 정거장", fromEn: "Orbis Station",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/ariant_minimap.png",
              portalHint: "رصيف <아리안트행 / To Ariant>",
              toKr: "아리안트", toEn: "Ariant",
              text: "أول ما تنزل في Orbis Station: روح للرصيف التاني الخاص بالصحراء المكتوب عليه <To Ariant / 아리안트> واشتري التذكرة واركب السفينة لـ Ariant (الرحلة قصيرة وأمان)."
            },
            {
              fromKr: "아리안트", fromEn: "Ariant",
              fromMinimap: "assets/maps/ariant_minimap.png",
              toMinimap: "assets/maps/sahel_2_minimap.png",
              portalHint: "تخرج من البوابة الشمال لـ Sunset Road ← يمين على طول",
              toKr: "사헬지대 2", toEn: "Sahel 2 (모래바람 부는 언덕 ☆)",
              text: "في مدينة Ariant امشي لأقصى الشمال (فوق يسار) واضغط (↑) عند الحارس عشان تخرج للصحراء (Outside North Entrance). وبعدين كمل يمين على طول: Sunset Road 1 ← Desert of Red Sand ← Nomads ← Sahel 3 ← Sahel 2! في وسط Sahel 2 هتلاقي بوابة نجمة ☆ للـ Minidungeon الخاص بيك!"
            }
          ]
        },
        {
          title: "ثانياً: لو عايز توصل Caution Falling Down أو Pig Farm جوه Victoria",
          summaryTime: "مسافات قصيرة جداً جوه قارة البداية",
          steps: [
            {
              fromKr: "커닝시티", fromEn: "Kerning City",
              fromMinimap: "assets/maps/kerning_city_minimap.png",
              toMinimap: "assets/maps/caution_falling_minimap.png",
              portalHint: "اطلع البوابة اللي في أقصى اليمين",
              toKr: "추락주의", toEn: "Caution Falling Down",
              text: "من وسط Kerning City امشي ناحية اليمين خالص هتلاقي بوابة Construction Site — ادخلها تلاقي نفسك في خريطة طويلة، اطلع المنصات اللي فوق أو البوابة العلوية اللي عالشمال شوية توصل Caution Falling Down (추락주의)."
            },
            {
              fromKr: "헤네시스", fromEn: "Henesys",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/pig_beach_minimap.png",
              portalHint: "البوابة اليمين → East Grass",
              toKr: "돼지 농장 (☆)", toEn: "Henesys Pig Farm ☆",
              text: "اخرج من بوابة Henesys اليمين لخريطة East Grass (동쪽 풀숲) ← في الخريطة دي هتلاقي البوابة المضيئة عليها ☆ للـ Pig Farm، أو اطلع من أقصى الشمال في Henesys لـ HHG1 (헤네시스 사냥터 1)."
            }
          ]
        },
        {
          title: "ثالثاً: طريق كهف Ant Tunnel (التاكسي بـ 10k مقابل 9 خرائط مشي)",
          summaryTime: "لو رايح تلعب بارتي في Ant Tunnel 1",
          screenshot: "assets/blog/1160_1.jpg",
          screenshotCaption: "الفرق بين التاكسي الأسود VIP بـ 10,000 ميزو والمشي 9 خرائط جوه Ant Tunnel",
          steps: [
            {
              fromKr: "리스항구 / 엘리니아", fromEn: "Lith Harbor أو Ellinia",
              fromMinimap: "assets/maps/sleepywood_minimap.png",
              toMinimap: "assets/maps/ant_park_minimap.png",
              portalHint: "كلم VIP Cab الأسود",
              toKr: "개미굴 광장", toEn: "Ant Tunnel Park (→ Ant Tunnel 1/2)",
              npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab (التاكسي الأسود بـ 10,000 ميزو)",
              text: "كلّم التاكسي الأسود في Ellinia أو Lith Harbor وادفع 10,000 ميزو هينزلك مباشرة جوه Ant Tunnel Park (개미굴 광장) — ولو حابب تمشي ببلاش روح وسط الخريطة (Sleepywood) وادخل البوابة اليمين لـ Ant Tunnel 1."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في المرحلة دي أهم استثمار ليك: سلاح Meba عند Lv.15 (سريع جداً!) + تشيل 2–3 علب نجمات عشان الشحن. ومتصرفش فلوس على خوذ أو دروع غالية لأنك بتطير من الليفلات دي بسرعة!",
      items: [
        { slot: "سلاح Lv.10", name: "Garnier (가르니아 — 25 DEX)", icon: "assets/items/claw_garnier.png", desc: "من متجر أسلحة Kerning City أول ما تتحول Rogue." },
        { slot: "سلاح Lv.15 (الأهم!)", name: "Meba (메바 — 40 DEX)", icon: "assets/items/claw_meba.png", desc: "أسرع Attack Speed في الفئة دي — تقدر تكمل بيها من 15 لحد لفل 35!" },
        { slot: "سلاح Lv.25 (اختياري)", name: "Bronze / Dark Guardian (55 DEX)", icon: "assets/items/claw_bronze_guardian.png", desc: "اشترِه بس لو حسيت إنك بتضرب الوحش في 4 ضربات بـ Meba." },
        { slot: "النجمات", name: "Subi → Wolbi / Kumbi (+21 ATT)", icon: "assets/items/star_kumbi.png", desc: "ابدأ بـ Subi، ولما تجمع شوية فلوس هات 2–3 مجموعات Kumbi (+21 ATT)." },
        { slot: "أفرول DEX للمستقبل", name: "Sauna Robe + 10x DEX 100% (اختياري)", icon: "assets/items/robe_blue_sauna.png", desc: "تقدر تجيب 10 سكرولات Overall DEX 100% من Tulkas بـ 350k ميزو يدوك +10 DEX مضمونة طول اللعبة!" }
      ]
    },
    jobAdvance: {
      hasJobChange: false,
      note: "التحول الأول تم في بداية المرحلة دي عند Lv.10 — باقي الطريق من Lv.10 لـ Lv.30 كله فارمينج صافي 100%!"
    }
  },

  // =========================================================================
  // STAGE 2: Lv.30 - Lv.50 (2nd Job: Assassin — Pure Farming)
  // =========================================================================
  {
    id: "stage-2",
    levelRange: "Lv.30 – Lv.50",
    minLevel: 30,
    maxLevel: 50,
    shortTitle: "المرحلة 2: Assassin (30 → 50)",
    fullTitle: "من لفل 30 لحد لفل 50 — 2nd Job Assassin: سرعة Haste والضربات الحرجة (Critical)",
    jobTitle: "Assassin (어쌔신)",
    krJob: "2차 전직 어쌔신",
    icon: "assets/skills/haste.png",
    quickStart: {
      goal: "تتحول Assassin عند لفل 30، وتاخد سرعة الجري والقفز (Haste) والضربات الحرجة (Critical)، وتلفّل في برج Ludibrium.",
      weapon: "Meba (أو Maple Claw Lv.35 لو 0 DEX) ← Maple Kandayo (Lv.43) + نجمات Kumbi / Tobi.",
      bestMap: "에오스탑 94층 / 북치는 토끼 ☆ / 시간의 길 1·4",
      statFocus: "ارفع DEX بس على قد الـ Claw الجاية (لو لابس Maple Claw / Kandayo 0 DEX كل النقط تروح LUK مع التخطيط للفل 50+)."
    },
    build: {
      statRule: "كمّل بـ Normal DEX: إذا لبست Maple Claw (Lv.35) أو Maple Kandayo (Lv.43) اللي شرطهم 0 DEX هترتاح شوية وتقدر تحط أكتر في LUK، بس افتكر تخلي عندك DEX كافي لو ناوي تلبس Slain في Lv.50 (90 DEX) أو تجهّز Sauna/جير DEX!",
      allLukWarning: "لو استغنيت عن الـ DEX ولبست Maple Claw/Kandayo بدون ما تحسب للفل 50–100، ممكن تلاقي نفسك عاجز عن لبس Slain / Shinobi / Red Craven بعدين — فدايماً احسب بأداتنا فوق (حاسبة DEX)!",
      skillRoutes: [
        {
          name: "ترتيب مهارات الـ Assassin للسولو (Critical أولاً ثم Haste)",
          desc: "أفضل ترتيب في 2.0 للفارمينج الفردي:",
          sequence: [
            { skill: "Claw Mastery (자벨린 마스터리)", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "3 فقط الأول", whatItDoes: "شرط عشان تفتح الضربة الحرجة والـ Booster + بتزود استيعاب النجمات!" },
            { skill: "Critical Throw (크리티컬 스로우)", krSkill: "크리티컬 스로우", icon: "assets/skills/critical_throw.png", sp: "30 (MAX!)", whatItDoes: "أهم مهارة في الـ 2nd Job! بتخلي 50% من ضرباتك Critical بضعف الضرر (أرقام حمراء كبيرة!)." },
            { skill: "Claw Mastery (자벨린 마스터리)", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "5", whatItDoes: "تفتح ليك Claw Booster و Drain." },
            { skill: "Claw Booster (자벨린 부스터)", krSkill: "자벨린 부스터", icon: "assets/skills/claw_booster.png", sp: "6 الأول", whatItDoes: "بتضاعف سرعة رميك للنجمات! (اسحبها على زرار وجددها كل ما تخلص)." },
            { skill: "Haste (헤이스트)", krSkill: "헤이스트", icon: "assets/skills/haste.png", sp: "20 (MAX!)", whatItDoes: "بتخليك تجري وتنط بسرعة صاروخية (+40 Speed / +20 Jump) في الخريطة." },
            { skill: "Drain (드레인)", krSkill: "드레인", icon: "assets/skills/drain.png", sp: "15–30", whatItDoes: "بتسرق HP من كل ضربة فمبتصرفش فلوس كتير على بوشنات الدم!" },
            { skill: "Claw Mastery (자벨린 마스터리)", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "20 (MAX!)", whatItDoes: "كمّلها لـ 20 في الآخر عشان النجمات تشيل طلقات أكتر." }
          ]
        }
      ],
      skillExplanations: [
        "ملحوظة ذكية ليه مابنمكسش Claw Mastery من البداية: مهارة Lucky Seven ليها دمج ثابت ومش بتعتمد على Mastery، فأحسن حاجه تجيب Critical 30 و Booster و Haste الأول!",
        "لو بتحب تتحرك أسرع بدري (أو بتلعب Ludi PQ من Lv.35) تقدر تبدّل وتمكس Haste 20 قبل Critical، الاتنين ممتازين."
      ],
      patch20Alerts: [
        "من Lv.45 تقدر تدخل Poisonous Mist Forest PQ (독안개의 숲) في बारتي 3–6 أفراد بيدي 70,000 EXP سريع لو معاك بارتي، أو تكمل فارمينج هادي في Path of Time 1·4!"
      ]
    },
    maps: {
      moveRuleSummary: "أول ما تتحول عند Lv.30 اطلع على برج Ludibrium (에오스 탑 94층) أو Minidungeon الأرانب (북치는 토끼 ☆). ومن Lv.40–50 انزل لـ Path of Time 1·4 أو Cloud Park 4·6 في Orbis.",
      huntingSpots: [
        {
          name: "من لفل 30 إلى 40 — برج Eos الدور 94 و الأرانب الخاصة (☆)",
          krName: "에오스탑 94층 / 북치는 토끼의 은신처 (☆ — 25 غرفة)",
          enName: "Eos Tower 94F & Drumming Bunny Hideout ☆",
          levelRec: "Lv.30 – Lv.40",
          badge: "الأفضل سولو 30–40",
          badgeType: "primary",
          render: "assets/maps/eos_94_render.png",
          minimap: "assets/maps/eos_100_minimap.png",
          mobSprites: [
            { name: "Black Ratz", krName: "블랙 라츠 (Lv.34)", img: "assets/mobs/black_ratz.png", dropNote: "تحت على اليسار بأمان" },
            { name: "Drumming Bunny", krName: "북치는 토끼 (Lv.30)", img: "assets/mobs/drumming_bunny.png", dropNote: "في Minidungeon 76–90F ☆" }
          ],
          why: "في 94F تقدر تقف فوق المنصة وتضرب Black Ratz بأمان وتوفّر بوشنات كتير. ولو زحمة انزل لحد 76–90F وادخل الـ Minidungeon ☆ (25 أوضة خاصة بينزل فيها Chaos Scroll 60% كدروب نادر!).",
          moveSignal: "لما توصل Lv.38–40 وحسك إنك بتموّت أسرع من ظهور الوحوش، انزل تحت لـ Path of Time!"
        },
        {
          name: "من لفل 40 إلى 50+ — ممرات الزمن (سيجيل 1 و 4) أو حدائق السحاب Orbis",
          krName: "시간의 길 1 · 시간의 길 4 (루디브리엄) / 구름공원 4 · 6 (오르비스)",
          enName: "Path of Time 1 & 4 (Ludibrium) / Cloud Park 4 & 6 (Orbis)",
          levelRec: "Lv.40 – Lv.52",
          badge: "أعلى EXP + دروب GFA 60%",
          badgeType: "primary",
          render: "assets/maps/time_path_1_render.png",
          minimap: "assets/maps/cloud_park_4_minimap.png",
          mobSprites: [
            { name: "Platoon Chronos", krName: "플래툰 크로노스 (Lv.41)", img: "assets/mobs/platoon_chronos.png", dropNote: "دروب Gloves ATT 60%!" },
            { name: "Master Chronos", krName: "마스터 크로노스 (Lv.46)", img: "assets/mobs/master_chronos.png", dropNote: "دروب Elixirs كتير!" },
            { name: "Lunar Pixie", krName: "루나 픽시 (Lv.45)", img: "assets/mobs/lunar_pixie.png", dropNote: "بديل ممتاز في Cloud Park 4" },
            { name: "Luster Pixie", krName: "러스터 픽시 (Lv.52)", img: "assets/mobs/luster_pixie.png", dropNote: "في Cloud Park 6 لـ Lv.50" }
          ],
          why: "Platoon Chronos في Path of Time 1 (시간의 길 1) بيوقع سكرول Gloves for ATT 60% الغالي، و Master Chronos في 4 بيوقع Elixirs وفيرة. ولو زحمة روح Orbis Cloud Park 4 و 6 أو Path of Time في Ludibrium!",
          moveSignal: "عند لفل 50 بيفتحلك Monster Park Beginners وصحراء Magatia!"
        }
      ],
      minidungeons: [
        { name: "북치는 토끼의 은신처 (Drumming Bunny ☆)", entrance: "جوه Eos Tower 76~90F", level: "30", rooms: "25 غرفة", verdict: "غرفة خاصة فاضية لو 94F زحمة + أمل Chaos Scroll 60%" }
      ]
    },
    travel: {
      overview: "التنقل الأساسي في المرحلة التانية هو السفر من Orbis لـ Ludibrium، والنزول جوه برج Eos للشمال أو دخول Clocktower للوصول لـ Path of Time 1 & 4:",
      annotatedMaps: [
        {
          title: "خريطة 1: مدينة Ludibrium وبرج Eos Tower وممر الزمن (Path of Time)",
          subtitle: "عشان 94F اتجه شمال المدينة، وعشان Path of Time 1·4 انزل من نص المدينة لتحت!",
          image: "assets/worldmaps/WorldMap030.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[373, 109], [319, 121], [194, 122], [96, 127], [97, 184], [99, 239]], color: "#f59e0b", dashed: false },
            { points: [[319, 121], [319, 188], [318, 215], [319, 242], [319, 267], [214, 254], [412, 256]], color: "#38bdf8", dashed: true }
          ],
          nodes: [
            { num: 1, x: 373, y: 109, kr: "매표소 (오르비스행)", en: "Ludi Station (القطار من Orbis)", color: "#f59e0b", dx: 45, dy: -22 },
            { num: 2, x: 319, y: 121, kr: "루디브리엄", en: "Ludibrium (المدينة الرئيسية)", color: "#f59e0b", dx: 0, dy: -28 },
            { num: 3, x: 96, y: 127, kr: "에오스 탑 100층", en: "Eos 100F (أول البرج)", color: "#10b981", dx: 20, dy: -22 },
            { num: 4, x: 97, y: 184, kr: "에오스 탑 94층 / 76~90층", en: "Eos 94F & Bunny ☆ (Lv.30–40)", color: "#10b981", dx: 70, dy: 0 },
            { num: 5, x: 99, y: 239, kr: "에오스 탑 44층", en: "Eos 44F (Mirgel سكرول 34k/69k!)", color: "#a855f7", dx: 70, dy: 0 },
            { num: 6, x: 319, y: 267, kr: "시간의 갈림길", en: "Crossroad of Time", color: "#38bdf8", dx: 0, dy: 28 },
            { num: 7, x: 214, y: 254, kr: "시간의 길 1 (북/서)", en: "Path of Time 1 & 4 (Lv.40–52)", color: "#38bdf8", dx: -50, dy: 28 }
          ]
        }
      ],
      routes: [
        {
          title: "الطريق بالتفصيل: من Orbis → Ludibrium → Eos Tower 94F & Path of Time 1·4",
          summaryTime: "تروح Orbis Station وتركب القطار لـ Ludibrium",
          steps: [
            {
              fromKr: "오르비스 정거장", fromEn: "Orbis Station",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/ludibrium_minimap.png",
              portalHint: "رصيف <루디브리엄행 / To Ludibrium>",
              toKr: "루디브리엄", toEn: "Ludibrium",
              text: "في Orbis Station روح رصيف القطار (أو السفينة) المكتوب عليه <To Ludibrium / 루디브리엄> ← اركبه توصل مدينة الألعاب."
            },
            {
              fromKr: "루디브리엄", fromEn: "Ludibrium",
              fromMinimap: "assets/maps/ludibrium_minimap.png",
              toMinimap: "assets/maps/eos_94_minimap.png",
              portalHint: "امشي أقصى الشمال (يسار) لحد باب البرج",
              toKr: "에오스 탑 94층 / 76~90층", toEn: "Eos 94F / Drumming Bunny ☆",
              text: "من وسط مدينة Ludibrium امشي شمال على طول ← ادخل Eos Tower 100F ← انزل 6 أدوار بالبوابة اللي تحت في كل دور لحد ما توصل 94F (أو انزل لحد 76–90F لبوابة Minidungeon ☆)."
            },
            {
              fromKr: "루디브리엄", fromEn: "Ludibrium",
              fromMinimap: "assets/maps/ludibrium_minimap.png",
              toMinimap: "assets/maps/time_path_1_minimap.png",
              portalHint: "البوابة اللي تحت في نص المدينة (تحت برج الساعة)",
              toKr: "시간의 길 1 · 4", toEn: "Path of Time 1 & 4",
              text: "عشان تنزل لـ Chronos (Lv.40–50): ادخل مدخل البرج اللي في نص Ludibrium ← انزل عبر Sky/Cloud Terrace ← Main Process ← Crossroad of Time! من Crossroad of Time اتجه شمال توصل Path of Time 1 (시간의 길 1)، واليمين يوصلك Path of Time 4."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "لو معكش DEX عالي، اشترِ Maple Claw (Lv.35) أو Maple Kandayo (Lv.43) من الـ 거래소 (0 DEX!). ومتنساش تروح Mirgel في Eos 44F تجيب Shoes Speed 100% بـ 34k للواحدة!",
      items: [
        { slot: "سلاح Lv.35", name: "Maple Claw (0 DEX) أو سلاح 35 مسكرل", icon: "assets/items/claw_maple.png", desc: "لو عامل 0 DEX، Maple Claw هي الحل الأسهل في السوق." },
        { slot: "سلاح Lv.43 (رائع!)", name: "Maple Kandayo (칸다요 — 0 DEX)", icon: "assets/items/claw_kandayo.png", desc: "أسرع وأقوى Claw تفضل معاك من Lv.43 لحد Lv.60+!" },
        { slot: "نجمات Lv.40", name: "Tobi Throwing-Stars (토비 +23 ATT)", icon: "assets/items/star_tobi.png", desc: "ترقية ممتازة وسعرها حلو بين Kumbi و Ilbi." },
        { slot: "قفازات هجوم", name: "Work Gloves (+5~7 ATT)", icon: "assets/items/gloves_work.png", desc: "قفازات فيها +ATT بتزود ضرب كل نجمة بشكل ملحوظ." },
        { slot: "شوز السرعة", name: "Eisen + Shoes Speed 100% (عند Mirgel 44F)", icon: "assets/items/shoes_red_snowshoes.png", desc: "بـ 34k للسكرول في Eos 44F بتمنع زحلقة التلج وتسرّع مشيك!" }
      ]
    },
    jobAdvance: {
      hasJobChange: true,
      level: "عند Lv.30",
      title: "التحول للوظيفة الثانية: Assassin (어쌔신)",
      npcImg: "assets/npcs/dark_lord.png",
      npcName: "Dark Lord (커닝시티) ← مدرّب الامتحان",
      mapKr: "커닝시티 북쪽 공사장 꼭대기 ← قاعة الاختبار",
      prereq: "Lv.30 + كل نقط الـ SP بتاعة الـ Rogue متصرفة (المتبقي = 0!)",
      steps: [
        "1) تأكد إن باقي الـ SP بتاعك = 0. انزل الـ Bar في Kerning City وكلم Dark Lord هيديك خطاب.",
        "2) اخرج من Kerning City للبوابة اليمين (Construction Site) ← اطلع بالحبال لحد أعلى منصة فوق خالص في الخريطة (هتلاقي NPC مدرّب الحرامية).",
        "3) كلّمه يدخّلك أوضة الاختبار ← اقتل وحوش الأوضة لحد ما يقع لك 30 كورة سوداء (Dark Marbles / 검은 구슬) ← سلّمهم له تاخد Proof of Hero (영웅의 증거) ← ارجع لـ Dark Lord واختار: Assassin (어쌔신)!"
      ]
    }
  },

  // =========================================================================
  // STAGE 3: Lv.50 - Lv.70 (Late Assassin — Monster Park & Magatia & Red-Nose)
  // =========================================================================
  {
    id: "stage-3",
    levelRange: "Lv.50 – Lv.70",
    minLevel: 50,
    maxLevel: 70,
    shortTitle: "المرحلة 3: Monster Park & Magatia (50 → 70)",
    fullTitle: "من لفل 50 لحد لفل 70 — طفرة Monster Park و معامل Magatia و القراصنة الحمراء",
    jobTitle: "Assassin (أواخر 2nd Job)",
    krJob: "어쌔신 후반 · 순수 사냥",
    icon: "assets/mobs/roid.png",
    quickStart: {
      goal: "تلعب Monster Park يومياً (418k EXP!) وتلفّل سولو بسرعة في معامل Magatia أو Red-Nose Pirates لحد 70.",
      weapon: "Maple Kandayo (43) ← Black Scarab (60) أو Maple Skanda (64 — 0 DEX!) + Tobi.",
      bestMap: "마가티아 C-2 · 201호 · 202호 / 빨간코 해적단 소굴 2·3",
      statFocus: "اجمع LUK على قد ما تقدر وحط DEX بس لو بتجهّز لـ Slain (90) / Scarab (100) / Shinobi (110)."
    },
    build: {
      statRule: "لو وصلت لفل 57 هتلاحظ لأول مرة إن اللفل الواحد عدّى المليون EXP (1,031,036)! متقلقش، كل المطلوب تموت الوحوش في 2–3 ضربات بالـ Critical & Booster. احسب الـ DEX المطلوب لأسلحة لفل 60–70 عشان متعطلش لما توصل 70.",
      allLukWarning: "لو جبت Maple Skanda (Lv.64 — 0 DEX!) تقدر توفر كمية DEX مهولة لحد لفل 75–80، بس افتكر تحتفظ بميزانية للتحول التالت عند Lv.70!",
      skillRoutes: [
        {
          name: "استكمال نقط الـ Assassin قبل التحول التالت (Lv.50 → Lv.70)",
          desc: "تأكد إنك صرفت الـ 121 نقطة بتاعة الـ 2nd Job كلها بحيث يفضل 0 SP عند لفل 70!",
          sequence: [
            { skill: "Critical Throw", krSkill: "크리티컬 스로우", icon: "assets/skills/critical_throw.png", sp: "30 (مكتمل)", whatItDoes: "العمود الفقري للضرر في المرحلة دي." },
            { skill: "Haste", krSkill: "헤이스트", icon: "assets/skills/haste.png", sp: "20 (مكتمل)", whatItDoes: "تخليك أسرع في لم الـ Monster Park والـ Magatia." },
            { skill: "Drain (드레인)", krSkill: "드레인", icon: "assets/skills/drain.png", sp: "30 (MAX)", whatItDoes: "بتعوضلك دم باستمرار فتوفّر آلاف الميزو على بوشنات HP." },
            { skill: "Claw Mastery", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "20 (MAX)", whatItDoes: "زيادة سعة النجمات + شوية دقة." },
            { skill: "Claw Booster", krSkill: "자벨린 부스터", icon: "assets/skills/claw_booster.png", sp: "باقي النقط (20)", whatItDoes: "تطول مدة السرعة لحد 200 ثانية بدل ما تضغطها كل شوية." }
          ]
        }
      ],
      skillExplanations: [
        "أهم حاجة قبل لفل 70: اصرف آخر نقطة SP في قايمة 2nd Job! لو نسيت 1 SP بس، مدرب التحول التالت Arec مش هيرضى يكلمك عند Lv.70!"
      ],
      patch20Alerts: [
        "في MapleLand 2.0 (نوفمبر 2026): Monster Park Returns (Lv.50–70) عند NPC Mary بيدي 418,000 EXP في الـ Run (تذكرتين في اليوم لو جمعت 20 قصاصة تذكرة وانت بتضرب!). انتبه: الوحوش جواه مبتديش EXP — الـ EXP كله بيجيلك لما تخرج من البوابة الأخيرة، فمتخرجش بدري ومتخليش دمك يخلص!",
        "خرائط Magatia و Red-Nose Pirates (2·3) في 2.0 لغوا الملل القديم بتاع Dead Trees (죽숲) وخلوا التلفيل أسرع وأكتر مكسباً."
      ]
    },
    maps: {
      moveRuleSummary: "خلص تذكرتين Monster Park يومياً (مجاناً وبيدوك قفزة رهيبة في اللفل!) ← وبعدها اقعد سولو في Magatia C-2 أو 201/202 من Lv.55 لـ 70 ← وعند Lv.62–70 انقل لـ Red-Nose Pirate Den 2·3 عشان Chaos Scroll + EXP!",
      huntingSpots: [
        {
          name: "من لفل 55 إلى 70 — معامل Magatia المربعة والمسطحة (أشهر خريطة سولو!)",
          krName: "마가티아: 알카드노 연구소 C-2 / 제뉴미스트 연구소 201호 · 202호",
          enName: "Magatia: Lab Area C-2 & Lab Unit 201 / 202",
          levelRec: "Lv.55 – Lv.70",
          badge: "أرضية مسطحة مثالية",
          badgeType: "primary",
          render: "assets/maps/magatia_c2_render.png",
          minimap: "assets/maps/magatia_202_minimap.png",
          mobSprites: [
            { name: "Roid", krName: "로이드 (Lv.54)", img: "assets/mobs/roid.png", dropNote: "في C-1 و C-2" },
            { name: "Neo Huroid", krName: "네오 휴로이드 (Lv.58)", img: "assets/mobs/neo_huroid.png", dropNote: "بيوقع GFA 60%!" },
            { name: "Homunculus", krName: "호문쿨루 (Lv.65)", img: "assets/mobs/homunculus.png", dropNote: "في 201/202 — Helm INT 60%!" },
            { name: "Saitie", krName: "사이티 (Lv.68)", img: "assets/mobs/saitie.png", dropNote: "في 201 لحد Lv.72" }
          ],
          why: "C-2 أرض مستوية تماماً (سطر واحد طويل) بتجمع فيها الوحوش وتضرب براحتك بأسرع Spawn! و 201/202 فيهم Homunculus و Saitie ممتازين جداً لحد ما تكمل للفل 70. (ولو C-1 فاضية جواها Minidungeon Fatal Error ☆).",
          moveSignal: "لو C-2 و 201 مليانين ناس، أو وصلت لفل 63+ وعايز Chaos Scroll، انقل على Red-Nose Pirates!"
        },
        {
          name: "من لفل 60 إلى 75 — كهوف القراصنة الحمراء في Herb Town (كنز الميزو والـ Chaos!)",
          krName: "백초마을: 빨간코 해적단 소굴 2 · 3 / 보물섬의 약탈 (☆)",
          enName: "Red-Nose Pirate Den 2 & 3 & Treasure Island ☆",
          levelRec: "Lv.60 – Lv.75",
          badge: "EXP + Chaos Scroll",
          badgeType: "party",
          render: "assets/maps/red_nose_2_render.png",
          minimap: "assets/maps/red_nose_3_minimap.png",
          mobSprites: [
            { name: "Kru", krName: "크루 (Lv.68)", img: "assets/mobs/kru.png", dropNote: "دروب Dagger ATT 10%" },
            { name: "Captain", krName: "캡틴 (Lv.70)", img: "assets/mobs/captain.png", dropNote: "دروب Chaos Scroll الغالي جداً!" }
          ],
          why: "الخريطة 2 فيها 12 Kru و 9 Captain، والخريطة 3 فيها 12 Captain و 6 Kru! وكمان جوه Den 2 فيه Minidungeon Treasure Island ☆ بتدخلك مع Captains لوحدهم عشان تطارد دروب الـ Chaos Scroll!",
          moveSignal: "أول ما تجيب Lv.70 ارجع El Nath للتحول التالت Hermit!"
        },
        {
          name: "بديل 52–70 — قلعة الـ Golem الخاصة (40 غرفة) أو Dead Trees 2·4",
          krName: "무너진 골렘의 성터 (☆ 40 غرفة!) / 죽은 나무의 숲 2 · 4 (죽숲)",
          enName: "Collapsed Golem Castle ☆ & Forest of Dead Trees 2/4",
          levelRec: "Lv.52 – Lv.70",
          badge: "40 غرفة فاضية ☆",
          badgeType: "mini",
          render: "assets/maps/dead_trees_2_render.png",
          minimap: "assets/maps/golem_ruins_minimap.png",
          mobSprites: [
            { name: "Dark Stone Golem", krName: "다크 스톤골렘 (Lv.58)", img: "assets/mobs/dark_stone_golem.png", dropNote: "دروب دروع Lv.60" },
            { name: "Coolie Zombie", krName: "쿨리 좀비 (Lv.57)", img: "assets/mobs/coolie_zombie.png", dropNote: "في Dead Trees 2·4" }
          ],
          why: "الـ Minidungeon بتاعة Sleepy Dungeon 4 (무너진 골렘의 성터 ☆) فيها 40 أوضة فاضية دايماً وبينزل GFA 60% من Mix Golem! و Dead Trees 2·4 خيار كلاسيكي لو بتستعمل Bullet Taxi في El Nath.",
          moveSignal: "اختار أي خريطة فيهم بتاخد فيها 2–3 ضربات بالكتير."
        }
      ],
      minidungeons: [
        { name: "무너진 골렘의 성터 (Collapsed Golem Castle ☆)", entrance: "Sleepy Dungeon 4", level: "55 / 59", rooms: "40 غرفة", verdict: "واسعة وفاضية وبتنزل GFA 60%!" },
        { name: "보물섬의 약탈 (Plunder of Treasure Island ☆)", entrance: "Red-Nose Pirate Den 2", level: "70", rooms: "1 غرفة", verdict: "Captains فقط لفرصة Chaos Scroll" },
        { name: "치명적 오류 (Fatal Error ☆)", entrance: "Magatia Area C-1", level: "54", rooms: "1 غرفة", verdict: "ادخلها لو فاضية بس، وإلا خليك في C-2" }
      ]
    },
    travel: {
      overview: "ازاي توصل لمعامل Magatia جوه المدينة، وإزاي توصل كهوف القراصنة Red-Nose في Herb Town، وازاي تستخدم تاكسي El Nath:",
      annotatedMaps: [
        {
          title: "خريطة 1: من صحراء Ariant ← Camel Cab ← Magatia والمعامل (C-2 و 201 و 202)",
          subtitle: "Magatia في أقصى يمين الصحراء فوق، والمعامل متقسمة: يمين (Alcadno C-1/C-2) وشمال (Zenumist 201/202)",
          image: "assets/worldmaps/WorldMap070.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[162, 275], [368, 97], [424, 92], [511, 94]], color: "#f59e0b", dashed: true },
            { points: [[511, 94], [481, 280], [530, 280]], color: "#10b981", dashed: false },
            { points: [[511, 94], [438, 345], [390, 384], [438, 424]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (أو من Sahel 2 بالـ Camel Cab)", color: "#f59e0b", dx: 0, dy: 28 },
            { num: 2, x: 511, y: 94, kr: "마가티아", en: "Magatia (المدينة)", color: "#f59e0b", dx: -35, dy: -26 },
            { num: 3, x: 530, y: 280, kr: "알카드노 C-2", en: "Lab C-2 (يمين المدينة!)", color: "#10b981", dx: 15, dy: -24 },
            { num: 4, x: 390, y: 384, kr: "제뉴미스트 201호", en: "Lab 201 (شمال المدينة!)", color: "#38bdf8", dx: -50, dy: -22 },
            { num: 5, x: 438, y: 424, kr: "제뉴미스트 202호", en: "Lab 202", color: "#38bdf8", dx: 55, dy: 16 }
          ]
        },
        {
          title: "خريطة 2: Mu Lung و Herb Town ← كهوف القراصنة Red-Nose 1·2·3",
          subtitle: "تنزل عند Herb Town (تحت يمين) وتمشي يسار على طول لحد آخر الكهوف",
          image: "assets/worldmaps/WorldMap060.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[458, 134], [498, 360], [339, 371], [238, 351], [173, 414], [143, 406], [118, 390]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 458, y: 134, kr: "무릉", en: "Mu Lung (بالون من Orbis)", color: "#f59e0b", dx: 0, dy: -26 },
            { num: 2, x: 498, y: 360, kr: "백초마을", en: "Herb Town (أو Dolphin بـ 10k من Aqua!)", color: "#38bdf8", dx: 20, dy: 28 },
            { num: 3, x: 143, y: 406, kr: "빨간코 해적단 소굴 2", en: "Red-Nose 2 (+ Treasure ☆)", color: "#10b981", dx: 60, dy: -26 },
            { num: 4, x: 118, y: 390, kr: "빨간코 해적단 소굴 3", en: "Red-Nose 3 (12 Captain!)", color: "#10b981", dx: -10, dy: -26 }
          ]
        }
      ],
      routes: [
        {
          title: "طريق 1: الوصول لمعامل Magatia (C-2 و 201 و 202) من غير لف",
          summaryTime: "تطلع من Sahel 2 يمين ← Sahel 1 ← Camel Cab أو تمشي لـ Magatia",
          steps: [
            {
              fromKr: "아리안트 / 사헬지대 2", fromEn: "Ariant أو Sahel 2",
              fromMinimap: "assets/maps/sahel_1_minimap.png",
              toMinimap: "assets/maps/magatia_town_minimap.png",
              portalHint: "كلّم Camel Cab (تاكسي الجمل)",
              toKr: "마가티아", toEn: "Magatia",
              npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (الجمل في الصحراء)",
              text: "وانت في Ariant أو Sahel تقدر تكلم الجمل (Camel Cab) ينقلك فوراً لمدينة Magatia — أو امشي من Sahel 2 يمين لحد Sahel 1 وكمل يمين تدخل Magatia."
            },
            {
              fromKr: "마가티아", fromEn: "Magatia",
              fromMinimap: "assets/maps/magatia_town_minimap.png",
              toMinimap: "assets/maps/magatia_c2_minimap.png",
              portalHint: "اليمين = Alcadno (C-2) | الشمال = Zenumist (201/202)",
              toKr: "연구소 C-2 / 201호 · 202호", toEn: "Lab C-2 أو Lab 201/202",
              text: "جوه مدينة Magatia متتلخبطش: المبنى اللي عاليمين خالص اسمه Alcadno (ادخل B-1 ← C-1 ← C-2). المبنى اللي عالشمال خالص اسمه Zenumist (ادخل الممر للدور التاني ← 201 أو 202)!"
            }
          ]
        },
        {
          title: "طريق 2: الوصول لكهوف القراصنة Red-Nose 2·3 في Herb Town",
          summaryTime: "أسرع طريق من Aquarium أو Mu Lung",
          steps: [
            {
              fromKr: "오르비스 / 아쿠아리움", fromEn: "Orbis أو Aquarium",
              fromMinimap: "assets/maps/mu_lung_minimap.png",
              toMinimap: "assets/maps/herb_town_minimap.png",
              portalHint: "طائر Crane من Orbis لـ Mu Lung / أو Dolphin من Aqua",
              toKr: "백초마을", toEn: "Herb Town",
              text: "طريقتين: (A) من Orbis اركب الـ Crane لـ Mu Lung ثم انزل لبوابة Herb Town (أو تاكسي أبيض هناك). (B) من Aquarium كلّم الدولفين وادفع 10,000 ميزو يطيرك فوراً لرصيف Herb Town!"
            },
            {
              fromKr: "백초마을", fromEn: "Herb Town",
              fromMinimap: "assets/maps/herb_town_minimap.png",
              toMinimap: "assets/maps/red_nose_3_minimap.png",
              portalHint: "البوابة الشمال (يسار المدينة) ← كمّل يسار 6 خرائط",
              toKr: "빨간코 해적단 소굴 2·3", toEn: "Red-Nose Pirates 2 & 3",
              text: "اخرج من بوابة Herb Town الشمال (يسار): 10-Year Herb → 50-Year → 100-Year → Bellflower → Old Swamp ← ادخل البوابة اللي تحت عالشمال في Old Swamp توصل Red-Nose Pirate Den 1 ← 2 ← 3!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "أول ما توصل Lv.64 تقدر تلبس Maple Skanda (0 DEX!) لو لقيتها بسعر حلو، أو تكمل بـ Kandayo + قفازات ATT! وجهّز 2 Refined Dark Crystals للتحول التالت عند لفل 70!",
      items: [
        { slot: "سلاح Lv.43–64", name: "Maple Kandayo → Maple Skanda (0 DEX!)", icon: "assets/items/claw_maple_skanda.png", desc: "Skanda عند لفل 64 بتديك هجوم عالي ومن غير أي شرط DEX!" },
        { slot: "سلاح Lv.50–60 (بـ DEX)", name: "Steel/Dark Slain (90 DEX) / Black Scarab (100 DEX)", icon: "assets/items/claw_dark_slain.png", desc: "للـ Normal DEX لو جاهز بمعدات DEX كافية." },
        { slot: "الخوذة", name: "Dark Identity / Dark Hidehood (أو Zakum Helm)", icon: "assets/items/hat_zakum.png", desc: "Dark Hidehood بتقع من Dark Stone Golem؛ أو لو اشتريت Zakum Helm بـ DEX/LUK." },
        { slot: "قفازات الهجوم", name: "Work Gloves (+6~8 ATT) / Moonlight", icon: "assets/items/gloves_steal_pow.png", desc: "أهم قطعة بترفع الضرب في Magatia." },
        { slot: "شوز", name: "Eisen المسكرل Speed (أو Moss Boots Lv.60)", icon: "assets/items/shoes_red_snowshoes.png", desc: "السرعة على Eisen مفيدة جداً خصوصاً لما تروح El Nath في لفل 70." },
        { slot: "مهم جداً قبل Lv.70!", name: "Summoning Rocks (للـ Shadow Partner!)", icon: "assets/items/summoning_rock.png", desc: "مهارة الظل في Lv.70 بتستهلك الحجر ده كل مرة — تقدر تشتريهم جاهزين من السوق (거래소) أو تفتح شوب Alcaster في El Nath لاحقاً." }
      ]
    },
    jobAdvance: {
      hasJobChange: false,
      note: "مفيش تحول وظيفي ما بين 50 لـ 70 — ركّز 100% في Monster Park و Magatia و Red-Nose Pirates، وحافظ على إن باقي الـ SP بتاعك = 0 لما توصل لفل 70!"
    }
  },

  // =========================================================================
  // STAGE 4: Lv.70 - Lv.100 (3rd Job: Hermit — Malaysia 2026 & Leafre!)
  // =========================================================================
  {
    id: "stage-4",
    levelRange: "Lv.70 – Lv.100",
    minLevel: 70,
    maxLevel: 100,
    shortTitle: "المرحلة 4: Hermit (70 → 100)",
    fullTitle: "من لفل 70 لحد لفل 100 — 3rd Job Hermit: التوأم الخفي (Shadow Partner) والـ Flash Jump وماليزيا!",
    jobTitle: "Hermit (허밋)",
    krJob: "3차 전직 허밋",
    icon: "assets/skills/shadow_partner.png",
    quickStart: {
      goal: "تتحول Hermit عند 70، وتفتح Flash Jump وتوصل Shadow Partner Lv.21، وتلفّل صاروخ في ماليزيا و Leafre!",
      weapon: "Maple Skanda (64) ← Shinobi Bracer (Lv.70 — 110 DEX) / Casters + نجمات Ilbi (+25 ATT!).",
      bestMap: "말레이시아 판타지 테마파크 3 / 켄타우로스의 원탁 ☆ / 숲의 갈림길",
      statFocus: "ارفع DEX لحد شرط Shinobi/Red Craven القادم (110 ثم 140 عند Lv.100) والباقي كله LUK!"
    },
    build: {
      statRule: "في المرحلة التالتة كل نقطك رايحة LUK ما عدا اللي محتاجه بس توصل لـ 110 DEX (لـ Shinobi Bracer) ثم تخطط لـ 140 DEX عند لفل 100 (لـ Red Craven)! استخدم حاسبة الـ DEX عندنا عشان تطرح DEX اللبس متغلطش.",
      allLukWarning: "خدعة مهمة في بدايات Lv.70: أول ما تتحول، Shadow Partner لفل 1 بيدوم 60 ثانية بس وضعيف — كمل في Magatia 201 أو Saitgil لحد ما توصله Lv.21 (بيبقى 180 ثانية = 3 دقايق كاملة!).",
      skillRoutes: [
        {
          name: "ترتيب مهارات الـ Hermit (أسرع طريق للـ Flash Jump و Shadow Partner 21)",
          desc: "امشي على الأرقام دي بالحرف:",
          sequence: [
            { skill: "Shadow Partner (쉐도우 파트너)", krSkill: "쉐도우 파트너", icon: "assets/skills/shadow_partner.png", sp: "1 نقطة أولاً", whatItDoes: "بيطلع نسخة ظل وراك بترمي نجمات إضافية مع كل ضربة! (محتاجة 1 Summoning Rock لكل تفعيل)." },
            { skill: "Avenger (어벤져)", krSkill: "어벤져", icon: "assets/skills/avenger.png", sp: "5 نقط أولاً", whatItDoes: "شوريكن عملاقة بتخبط كذا وحش سوا — ولازم 5 نقط فيها عشان يفتحلك Flash Jump!" },
            { skill: "Flash Jump (플래시 점프)", krSkill: "플래시 점프", icon: "assets/skills/flash_jump.png", sp: "1–20", whatItDoes: "قفزة مزدوجة في الهواء! أمتع مهارة في اللعبة بتخليك تطير وسط الخريطة في ثانية." },
            { skill: "Shadow Partner (쉐도우 파트너)", krSkill: "쉐도우 파트너", icon: "assets/skills/shadow_partner.png", sp: "21 ثم 30", whatItDoes: "وقّفها عند 21 الأول عشان توصل مدتها لـ 180 ثانية ودمجها يعلى جداً، وبعدين مكسها 30!" },
            { skill: "Meso Up (메소 업)", krSkill: "메소 업", icon: "assets/skills/meso_up.png", sp: "20 (MAX)", whatItDoes: "بيدبّل الميزو اللي بيقعلك + بيبقوا كل البارتي يطلبوك معاهم!" },
            { skill: "Alchemist (알케미스트)", krSkill: "알케미스트", icon: "assets/skills/alchemist.png", sp: "20 (MAX)", whatItDoes: "بيزود فعالية البوشنات لـ 150% ويمدد وقت البفات (توفير فلوس رهيب!)." },
            { skill: "Avenger (어벤져)", krSkill: "어벤져", icon: "assets/skills/avenger.png", sp: "30 (MAX)", whatItDoes: "تمكسه لتجميع الوحوش أو ضرب المجموعات بجانب Lucky Seven." }
          ]
        }
      ],
      skillExplanations: [
        "ملحوظة للمبتدئ: Flash Jump مقفول في أول ثانية عند Lv.70 — لازم تحط 5 SP في Avenger عشان ينوّر وتفتحه!",
        "تعديل 2.0: Alchemist مش بيطوّل مدة الـ Buff بتاعة بيض الـ Dragon Nest (بس شغال تمام على كل البوشنات والمشروبات التانية)."
      ],
      patch20Alerts: [
        "Monster Park Intermediate (Lv.71–100) بيدي ~2,898,000 EXP في الـ Run! لو انت ما بين 71–82 (اللفل الصغير)، العب Run واحدة ← اخرج لفّل 1 لفل بره ← وبعدين العب التانية عشان الحد الأقصى في الـ Run لفلين والباقي ميضيعش!",
        "أهم باتش في 2026 (ماليزيا 8 أكتوبر): خريطة Fantasy Theme Park 3 فيها وحوش Baichrola (Lv.87) أسهل من Dual Pirates وبتوقع نجمات Ilbi (+25 ATT) مباشرة — وده اللي رخص سعر الـ Ilbi في السوق لـ 400k–860k!"
      ]
    },
    maps: {
      moveRuleSummary: "من 70–82: خليك في Magatia 201 أو Saitgil 1 (3F) أو Lost Time. ومن 82–100: سافر بالبنت Spinel لـ ماليزيا (Theme Park 3 & Spooky World) أو اطلع Leafre على Round Table of Kentaurus (☆ 30 غرفة!) و Forest of Crossroad.",
      huntingSpots: [
        {
          name: "من لفل 70 إلى 82 — بداية الـ Hermit (Lost Time / 201 / Saitgil)",
          krName: "사라진 시간 / 마가티아 201호 / 사잇길 1 (3층) / 요괴숲 2",
          enName: "Lost Time & Lab 201 & Saitgil 1 (3F)",
          levelRec: "Lv.70 – Lv.82",
          badge: "بداية Lv.70–82",
          badgeType: "primary",
          render: "assets/maps/lost_time_render.png",
          minimap: "assets/maps/magatia_201_minimap.png",
          mobSprites: [
            { name: "Saitie", krName: "사이티 (Lv.68)", img: "assets/mobs/saitie.png", dropNote: "سولو ممتاز في 201" },
            { name: "Dual Ghost Pirate", krName: "듀얼 파이렛 (Lv.87)", img: "assets/mobs/dual_pirate.png", dropNote: "في Lost Time (Saitgil)" }
          ],
          why: "أول ما تتحول وتقوّي Shadow Partner، في Saitgil 1 الدور التالت (3층) للـ NL بيجيب 800k–1M EXP/ساعة، أو خليك في 201 سولو هادي من غير استنى بارتي. ولو بارتي Saitgil مطوّل أكتر من 10 دقايق متستناش!",
          moveSignal: "من لفل 82–85 انقل فوراً على ماليزيا (Baichrola) أو Leafre (Kentaurus)!"
        },
        {
          name: "من لفل 82 إلى 100 — ماليزيا (باتش أكتوبر 2026: دروب Ilbi & GFA 60%!)",
          krName: "말레이시아: 판타지 테마파크 3 (바이크롤라) / 스푸키 월드 입구 (갤러페라)",
          enName: "Malaysia: Fantasy Theme Park 3 & Spooky World Ent.",
          levelRec: "Lv.85 – Lv.110",
          badge: "أشهر ماب 2026 + Ilbi!",
          badgeType: "party",
          render: "assets/maps/malaysia_fantasy_3_render.png",
          minimap: "assets/maps/malaysia_spooky_ent_minimap.png",
          mobSprites: [
            { name: "Baichrola", krName: "바이크롤라 (Lv.87)", img: "assets/mobs/vikerola.png", dropNote: "HP 36k / EXP 2,000 — يوقع نجمات Ilbi!" },
            { name: "Gallopera", krName: "갤러페라 (Lv.94)", img: "assets/mobs/gallopera.png", dropNote: "HP 43k / EXP 2,500 — يوقع GFA 60%!" }
          ],
          why: "أقوى خريطة في ميتا 2026! Baichrola بيدي EXP رهيب مقارنة بدمه وبيوقع نجمات Ilbi (+25 ATT)! و Gallopera فيه نقطة وقوف آمنة (Safe Spot) يمين وشمال الدور الأول وبتوقع GFA 60%!",
          moveSignal: "السفر ليها رخيص جداً (3,000 ميزو عند Spinel في أي مدينة)."
        },
        {
          name: "من لفل 82 إلى 102 — قارة Leafre: الطاولة المستديرة ☆ ومفترق الغابة",
          krName: "리프레: 켄타우로스의 원탁 (☆ 30 غرفة!) / 숲의 갈림길 (숲갈)",
          enName: "Leafre: Round Table of Kentaurus ☆ & Forest: Crossroad",
          levelRec: "Lv.82 – Lv.102",
          badge: "30 غرفة خاصة + بارتي",
          badgeType: "mini",
          render: "assets/maps/round_table_render.png",
          minimap: "assets/maps/forest_crossroad_minimap.png",
          mobSprites: [
            { name: "Red Kentaurus", krName: "붉은 켄타우로스 (Lv.88)", img: "assets/mobs/red_kentaurus.png", dropNote: "1,600 EXP" },
            { name: "Blue Kentaurus", krName: "푸른 켄타우로스 (Lv.88)", img: "assets/mobs/blue_kentaurus.png", dropNote: "1,600 EXP" },
            { name: "Black Kentaurus", krName: "검은 켄타우로스 (Lv.88)", img: "assets/mobs/black_kentaurus.png", dropNote: "1,600 EXP" },
            { name: "Birk", krName: "버크 (Lv.85)", img: "assets/mobs/birk.png", dropNote: "أرض مسطحة في Crossroad" }
          ],
          why: "جوه Battlefield of Fire & Water في بوابة Minidungeon ☆ اسمها 켄타우로스의 원탁 (30 غرفة!) فيها الدور الأول مخصص للاعبي النجمات والقوس. و Forest: Crossroad أرض مسطحة تماماً بدون أي عوائق لحد لفل 102!",
          moveSignal: "عند Lv.100 بتلبس Red Craven وتقدر تدخل Squids في Aqua Road!"
        }
      ],
      minidungeons: [
        { name: "켄타우로스의 원탁 (Round Table of Kentaurus ☆)", entrance: "Battlefield of Fire & Water (Leafre)", level: "88", rooms: "30 غرفة", verdict: "ممتاز لـ Lv.82–100 من غير زحمة" }
      ]
    },
    travel: {
      overview: "ازاي توصل ماليزيا (في 10 ثواني!)، وازاي تروح قارة Leafre، وازاي تمشي طريق التحول التالت (3rd Job) الصعب بالظبط من غير ما تضيع الكريستالة!",
      annotatedMaps: [
        {
          title: "خريطة 1: رحلة ماليزيا الرسمية (من النزول لحد Baichrola Lv.87 و Gallopera Lv.94!)",
          subtitle: "من أي مدينة كلّم البنت Spinel بـ 3,000 ميزو واختار ماليزيا (말레이시아) هتلاقي نفسك عند نقطة 1!",
          image: "assets/worldmaps/WorldMap166.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[102, 246], [344, 136], [381, 113], [423, 108], [469, 110], [512, 128], [538, 161], [529, 253], [477, 271], [389, 275], [340, 307], [399, 355]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 102, y: 246, kr: "트렌드 존 메트로폴리스", en: "Trend Zone (وصول Spinel 3k!)", color: "#f59e0b", dx: 40, dy: -26 },
            { num: 2, x: 381, y: 113, kr: "진흙강 1·2·3", en: "Muddy Banks (امشي يمين)", color: "#38bdf8", dx: 0, dy: -24 },
            { num: 3, x: 512, y: 128, kr: "캄풍 마을", en: "Kampung Village (انزل تحت)", color: "#a855f7", dx: -40, dy: -22 },
            { num: 4, x: 340, y: 307, kr: "판타지 테마파크 3", en: "Theme Park 3 (Baichrola Lv.87 — Ilbi!)", color: "#10b981", dx: -75, dy: 24 },
            { num: 5, x: 399, y: 355, kr: "스푸키 월드 입구", en: "Spooky World Ent. (Gallopera Lv.94 — GFA 60%!)", color: "#10b981", dx: 70, dy: 26 }
          ]
        },
        {
          title: "خريطة 2: خريطة El Nath — طريق التاكسي السريع و Sharp Cliff 2 للتحول التالت",
          subtitle: "اركب Bullet Taxi بـ 45k من يمين El Nath ينزلك عند Ice Valley 2، ومنها لـ Sharp Cliff 2!",
          image: "assets/worldmaps/WorldMap021.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[99, 111], [124, 132]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 99, y: 111, kr: "날카로운 절벽 1", en: "Sharp Cliff 1 (بعد ما تكلم Jeff في Ice Valley 2)", color: "#38bdf8", dx: 95, dy: -16 },
            { num: 2, x: 124, y: 132, kr: "날카로운 절벽 2 (설원의 성지)", en: "Sharp Cliff 2 → الباب الخشبي فوق يمين (↑)!", color: "#10b981", dx: 125, dy: 24 }
          ]
        },
        {
          title: "خريطة 3: قارة Leafre (خرائط التلفيل Lv.82–102 في المرحلة التالتة)",
          subtitle: "من Orbis تركب سفينة Leafre ← تنزل هنا وتخرج لـ Crossroad أو Kentaurus ☆",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [364, 238], [368, 297], [357, 354]], color: "#f59e0b", dashed: false },
            { points: [[352, 173], [454, 155]], color: "#10b981", dashed: true }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (وصول السفينة من Orbis)", color: "#f59e0b", dx: -30, dy: -24 },
            { num: 2, x: 454, y: 155, kr: "불과 물의 전장", en: "Fire & Water → Round Table ☆ (30 غرفة!)", color: "#10b981", dx: 45, dy: -22 },
            { num: 3, x: 357, y: 354, kr: "숲의 갈림길", en: "Forest: Crossroad (أرض مسطحة 85–102!)", color: "#f59e0b", dx: -25, dy: 26 }
          ]
        }
      ],
      routes: [
        {
          title: "الطريق بالتفصيل: السفر لماليزيا (Baichrola Lv.87 & Gallopera Lv.94)",
          summaryTime: "أسرع طريق في اللعبة — بتدفع 3,000 ميزو لـ Spinel فقط!",
          screenshot: "assets/blog/1610_3.png",
          screenshotCaption: "شكل مرشدة السفر Spinel (스피넬) جوه اللعبة وبوابة السفر الزرقاء بجانبها",
          steps: [
            {
              fromKr: "أي مدينة رئيسية", fromEn: "Henesys / Kerning / Orbis / Ludi",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/malaysia_trend_minimap.png",
              portalHint: "كـلّـم Spinel (مرشدة السفر العالمي)",
              toKr: "트렌드 존 메트로폴리스", toEn: "Trend Zone Metropolis (Malaysia)",
              npcImg: "assets/npcs/spinel.png", npcName: "Spinel (بـ 3,000 ميزو)",
              text: "كلّم Spinel في أي مدينة رئيسية ← اختار ماليزيا (말레이시아) ← بـ 3,000 ميزو بتنزل فوراً في Trend Zone Metropolis."
            },
            {
              fromKr: "트렌드 존 메트로폴리스", fromEn: "Trend Zone",
              fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
              toMinimap: "assets/maps/malaysia_fantasy_3_minimap.png",
              portalHint: "امشي يمين على طول (6 خرائط) لـ Kampung ← انزل تحت يسار لـ Theme Park 3",
              toKr: "판타지 테마파크 3 / 스푸키 월드 입구", toEn: "Fantasy Theme Park 3 / Spooky World Ent.",
              text: "امشي يمين: Outskirts → Muddy Banks 1 → 2 → 3 → Kampung Village. من قرية Kampung انزل البوابة اليمين تحت (Hibiscus Road 1→2) ← Theme Park 1 → 2 → 3 (Baichrola Lv.87!) ← كمل شمال تلاقي Spooky World Entrance (Gallopera Lv.94!)."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في المرحلة دي سعر نجمات Ilbi (+25 ATT) رخص في 2026 وبقى ~400k–860k بفضل ماليزيا! اشترِها جاهزة من السوق بدل ما تتعب نفسك، بس الأول ظبّط الـ Claw (Skanda أو Shinobi Bracer) وقفازات هجوم (+7~10 ATT)!",
      items: [
        { slot: "Claw Lv.64–80", name: "Maple Skanda (0 DEX) / Shinobi Bracer (110 DEX) / Casters", icon: "assets/items/claw_shinobi.png", desc: "Shinobi Bracer & Casters أقوى أسلحة للـ Hermit في 70–99." },
        { slot: "نجمات Lv.70 (ميتا 2026)", name: "Ilbi Throwing-Stars (뇌전 수리검 +25 ATT)", icon: "assets/items/star_ilbi.png", desc: "رخصت في باتش أكتوبر 2026 بسبب Baichrola — اشتريها جاهزة من السوق!" },
        { slot: "اللبس Lv.70–80", name: "Brown Stud (M) / Red Ruteed (F) / Green Pirate", icon: "assets/items/top_brown_stud.png", desc: "Brown Stud رخيص ومتوفر بكثرة في السوق." },
        { slot: "القبعة", name: "Zakum Helm (50) → Targa Hat (LUK) / Scarlion (DEX)", icon: "assets/items/hat_targa.png", desc: "Zakum يكفي، أو عند Lv.90+ تقدر تجيب Targa/Scarlion." },
        { slot: "القفازات", name: "Work Gloves (+7~10 ATT) / Gold Wyvern", icon: "assets/items/gloves_gold_rover.png", desc: "Gold Wyvern سهل يقع، لكن الـ +ATT هو الأهم." }
      ]
    },
    jobAdvance: {
      hasJobChange: true,
      level: "عند Lv.70",
      title: "التحول للوظيفة الثالثة: Hermit (허밋)",
      npcImg: "assets/npcs/arec.png",
      npcName: "Arec (El Nath) ← Dark Lord Clone ← Jeff ← Holy Stone",
      mapKr: "엘나스 장로의 관저 → 원숭이의 늪 2 → 날카로운 절벽 2 → 설원의 성지",
      prereq: "Lv.70 + كل الـ SP بتاع 1st & 2nd Job = 0 + 2x Refined Dark Crystal (تحسباً لغلط في الكويز!) + 45,000 للتاكسي",
      steps: [
        "1) روح مدينة El Nath الجليدية (تحت برج Orbis 1F) ← ادخل مبنى عمدة القرية (Chief's Residence) كلّم Arec (아레크) يفتحلك المهمة.",
        "2) ارجع Kerning City كلّم Dark Lord ← انزل أنبوبة المجاري الوسطانية ← Swamp 1 ← كمل لحد Dangerous Croco 2 (위험한 크로코 2) ← في أقصى الشمال فوق فيه حبل نباتات مخفي اطلعه ← Monkey Swamp 1 ← Monkey Swamp 2! ادخل البوابة المضيئة هناك (Dimension Door) واقتل Dark Lord's Clone (120k HP, Lv.80 — معاك بوشن علاج من السيلينس!) وخد Black Charm وارجع لـ Dark Lord يديك قلادة القوة!",
        "3) ارجع El Nath (Arec) ← بعدين روح يمين مدينة El Nath اركب Danger Zone Bullet Taxi (45,000 ميزو) يوديك Ice Valley 2! اطلع الحبل فوق يسار كلّم Jeff (제프) ← امشي Sharp Cliff 1 ← Sharp Cliff 2 ← الباب الخشبي فوق يمين اضغط (↑) تنزل قاع 설원의 성지 عند الصخرة الكبيرة!",
        "4) تحذير خطير: الصخرة هتسألك 5 أسئلة بالكوري، لو غلطت في سؤال واحد الكريستالة بتضيع! افتح تبويب (🧮 أدوات + Quiz 60) في موقعنا واكتب كلمة من السؤال تلاقي الإجابة الصح في ثانية!"
      ]
    }
  },

  // =========================================================================
  // STAGE 5: Lv.100 - Lv.120 (Late Hermit — Squids, Newts, Skelegons)
  // =========================================================================
  {
    id: "stage-5",
    levelRange: "Lv.100 – Lv.120",
    minLevel: 100,
    maxLevel: 120,
    shortTitle: "المرحلة 5: قبل الرابع (100 → 120)",
    fullTitle: "من لفل 100 لحد لفل 120 — مملكة الماء Squids، عشاش التنانين ☆، وتحويش ميزانية الـ Night Lord",
    jobTitle: "Hermit (تأهيل 4th Job)",
    krJob: "허밋 후반 · 4차 준비",
    icon: "assets/items/claw_red_craven.png",
    quickStart: {
      goal: "توصل لفل 120 بأعلى ربح ميزو (Squids / Newts ☆) وتحوّش 10M + فلوس كتاب Triple Throw 20!",
      weapon: "Red Craven (Lv.100 — 140 DEX!) + نجمات Ilbi (+25 ATT).",
      bestMap: "위험한 바다 협곡 2 (Squids) / 뉴트 보호구역 ☆ / 부활하는 기억 ☆",
      statFocus: "توصل إجمالي الـ DEX لـ 140 لـ Red Craven، ولو ناوي على Reverse Lampion عند Lv.120 جهّز لـ 160 DEX!"
    },
    build: {
      statRule: "عند Lv.100 بتلبس سلاح Red Craven الأسطوري (شرطه 140 DEX) وتقدر من دلوقتي تخطط للـ 160 DEX لو عايز Reverse Lampion في لفل 120! الباقي كله LUK.",
      allLukWarning: "تحذير مالي قاتل في المرحلة دي: إوعى تضيع فلوسك على شوية نجمات Hwabi غالية أو تجميل جير قبل Lv.120! لازم تحوّش: (1) 10,000,000 ميزو للـ Secret Spell Scroll أو بارتي Manon/Griffey، و (2) فلوس كتاب Triple Throw 20 (أهم حاجة في الـ 4th Job!).",
      skillRoutes: [
        {
          name: "تقفيل مهارات الـ Hermit قبل لفل 120",
          desc: "تأكد إنك تمكس Flash Jump و باقي المهارات الداعمة (والمتبقي = 0 SP عند 120):",
          sequence: [
            { skill: "Flash Jump (플래시 점프)", krSkill: "플래시 점프", icon: "assets/skills/flash_jump.png", sp: "20 (MAX!)", whatItDoes: "أساسي في خرائط Temple of Time الضخمة جداً (4 أدوار) اللي هتدخلها بعد شوية." },
            { skill: "Shadow Partner & Meso Up", krSkill: "쉐도우 파트너 · 메소 업", icon: "assets/skills/meso_up.png", sp: "30 / 20", whatItDoes: "تمكيس الضرر والميزو." },
            { skill: "Alchemist & Avenger", krSkill: "알케미스트 · 어벤져", icon: "assets/skills/alchemist.png", sp: "20 / 30", whatItDoes: "توفير بوشنات في الـ Squids و Newts." },
            { skill: "Shadow Web (쉐도우 웹)", krSkill: "쉐도우 웹", icon: "assets/skills/shadow_web.png", sp: "باقي النقط (أو Drain)", whatItDoes: "شبكة بتثبّت الوحوش مكانها لو زنقتك (الباقي = 0 قبل 120)." }
          ]
        }
      ],
      skillExplanations: [
        "Flash Jump لما بيبقى Lv.20 بيخليك تلف الخرائط الواسعة في Leafre و Temple of Time أسرع من كل الوظائف التانية تقريباً!"
      ],
      patch20Alerts: [
        "Monster Park Advanced (Lv.101–129 — 용의 둥지) بيدي 6,289,000 EXP في الـ Run الواحدة — استغله يومياً لحد لفل 129!",
        "تطوير خرافي في 2.0: بدال ما تدفع ملايين عشان تحجز خريطة Namdung/Mangdung أو تتخانق على الأماكن، ضافوا 2 Minidungeons لكل منهم بـ 30 أوضة خاصة: Newt Secured Zone ☆ و Restoring Memory ☆!"
      ]
    },
    maps: {
      moveRuleSummary: "أأمن خريطة وأعلى مكسب ميزو صافي من 100–120 هي Squids (위험한 바다 협곡 2 في قاع البحر). وللتلفيل الأعلى مع بارتي أو لما تجيب Red Craven قوي انقل لـ Newt Secured Zone ☆ و Restoring Memory ☆ في Leafre!",
      huntingSpots: [
        {
          name: "من لفل 100 إلى 122 — أعماق البحار: الحبار (أأمن فلوس + GFA 60%!)",
          krName: "아쿠아리움: 위험한 바다 협곡 2 (스퀴드 · 리셀 스퀴드)",
          enName: "Aqua Road: Dangerous Sea Gorge 2 (Squids!)",
          levelRec: "Lv.100 – Lv.125",
          badge: "أفضل مكسب + أمان تام",
          badgeType: "primary",
          render: "assets/maps/dangerous_gorge_2_render.png",
          minimap: "assets/maps/dangerous_gorge_2_minimap.png",
          mobSprites: [
            { name: "Squid", krName: "스퀴드 (Lv.94)", img: "assets/mobs/squid.png", dropNote: "ضرباتها خفيفة جداً" },
            { name: "Risell Squid", krName: "리셀 스퀴드 (Lv.97)", img: "assets/mobs/risell_squid.png", dropNote: "بتوقع Gloves for ATT 60%!" }
          ],
          why: "أهم ميزة: سحر الحبار ضعيف جداً على الـ Night Lord، مصاريف البوشن شبه صفر، الـ EXP مقابل الـ HP رائع، وبتطلع بربح ميزو عالي تحوّش منه لفل 120 + دروب GFA 60%!",
          moveSignal: "أول ما تقدر تموت الـ Newts أو Skelegons في 2–3 ضربات تقدر تروحهم."
        },
        {
          name: "من لفل 105 إلى 130 — عشاش التنانين الخاصة في Leafre (30 غرفة ☆!)",
          krName: "뉴트 보호구역 (☆ 30 غرفة) / 부활하는 기억 (☆ 30 غرفة)",
          enName: "Newt Secured Zone ☆ & Restoring Memory ☆",
          levelRec: "Lv.105 – Lv.135+",
          badge: "Minidungeons 30 غرفة",
          badgeType: "mini",
          render: "assets/maps/newt_zone_render.png",
          minimap: "assets/maps/restoring_memory_render.png",
          mobSprites: [
            { name: "Jr. Newtie", krName: "주니어 뉴트 (Lv.105)", img: "assets/mobs/jr_newtie.png", dropNote: "في Newt Zone ☆" },
            { name: "Nest Golem", krName: "네스트 골렘 (Lv.110)", img: "assets/mobs/nest_golem.png", dropNote: "دور عالٍ + Egg Buff" },
            { name: "Skelegon", krName: "스켈레곤 (Lv.110)", img: "assets/mobs/skelegon.png", dropNote: "في Restoring Memory ☆ — GFA 10%!" },
            { name: "Skelosaurus", krName: "스켈로스 (Lv.113)", img: "assets/mobs/skelosaurus.png", dropNote: "دروب لبس Lv.100 و Gatina!" }
          ],
          why: "بديل 2.0 الرسمي عشان محدش يحجز عليك الخريطة! Skelegons بتنزل GFA 10% ومعدات لفل 100 الغالية. بس افتكر القاعدة: لو لقيت نفسك بتضرب 5–6 ضربات وتخسر بوشنات، ارجع فوراً الـ Squids!",
          moveSignal: "من لفل 115+ تقدر تبدأ تفتح خرائط Temple of Time (Memory Lane & Regrets) عشان تجهّزها للفل 120."
        },
        {
          name: "بوابة 90+ — معبد الزمن Temple of Time (طريق الـ 999 وحش لفتح الخرائط)",
          krName: "시간의 신전: 추억의 길 1~5 · 후회의 길 1~4",
          enName: "Temple of Time: Memory Lane 1–5 & Road of Regrets 1–4",
          levelRec: "Lv.95 – Lv.125",
          badge: "تمهيد للـ 4th Job End-Game",
          badgeType: "party",
          render: "assets/maps/tot_memory_1_minimap.png",
          minimap: "assets/maps/tot_regrets_2_minimap.png",
          mobSprites: [
            { name: "Memory Monk", krName: "추억의 사제 (Lv.91)", img: "assets/mobs/memory_monk.png", dropNote: "Memory 1 (Earring LUK 60%)" },
            { name: "Chief Memory Guardian", krName: "추억의 수호대장 (Lv.101)", img: "assets/mobs/chief_memory_guardian.png", dropNote: "Memory 5" },
            { name: "Qualm / Regret Monk", krName: "후회의 사제 (Lv.106)", img: "assets/mobs/qualm_monk.png", dropNote: "Regrets 1–2" },
            { name: "Chief Regret Guardian", krName: "후회의 수호대장 (Lv.116)", img: "assets/mobs/chief_qualm_guardian.png", dropNote: "Regrets 4 (دروب Red Craven!)" }
          ],
          why: "عشان تعدّي من بوابة كل خريطة في Temple of Time، لازم تاخد إشارة الدخول من الحارس وتقتل 999 وحش فيها عشان يفتحلك الخريطة اللي بعدها لحد ما توصل Road of Regrets 4 (اللي بينزل منها سلاح Red Craven!).",
          moveSignal: "خلص الـ 999 بتوع Memory و Regrets وانت بتلفّل لـ 120 عشان تكون جاهز لـ Oblivion."
        }
      ],
      minidungeons: [
        { name: "뉴트 보호구역 (Newt Secured Zone ☆)", entrance: "Destroyed Dragon Nest (Leafre)", level: "105 / 110", rooms: "30 غرفة", verdict: "ممتاز للرمي بعيد المدى 105–125" },
        { name: "부활하는 기억 (Restoring Memory ☆)", entrance: "Dragon Nest Left Behind (Leafre)", level: "110 / 113", rooms: "30 غرفة", verdict: "Skelegons & GFA 10% من غير حجز أو زحمة" }
      ]
    },
    travel: {
      overview: "ازاي تنزل للـ Squids جوه قاع Aquarium، وازاي تدخل أعماق التنانين في Leafre (Destroyed / Left Behind Dragon Nest):",
      annotatedMaps: [
        {
          title: "خريطة 1: قاع المحيط Aqua Road — الطريق من Aquarium لـ Dangerous Sea Gorge 2 (Squids)",
          subtitle: "من مدينة Aquarium تمشي من البوابة اللي تحت يمين وتنزل الأعماق لحد Gorge 2",
          image: "assets/worldmaps/WorldMap040.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[319, 188], [476, 179], [516, 251], [439, 249], [437, 319]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 319, y: 188, kr: "아쿠아리움", en: "Aquarium (تنزل تحت برج Orbis 1F ← B1 ← البحر)", color: "#f59e0b", dx: -30, dy: -26 },
            { num: 2, x: 476, y: 179, kr: "동쪽 바다 갈림길", en: "East Sea Forked Road", color: "#38bdf8", dx: 20, dy: -22 },
            { num: 3, x: 439, y: 249, kr: "위험한 바다 협곡 1", en: "Dangerous Sea Gorge 1 (البوابة اللي تحت)", color: "#a855f7", dx: -65, dy: -16 },
            { num: 4, x: 437, y: 319, kr: "위험한 바다 협곡 2 (스퀴드!)", en: "Dangerous Sea Gorge 2 (خريطة الحبار!)", color: "#10b981", dx: -55, dy: 28 }
          ]
        },
        {
          title: "خريطة 2: أعماق Leafre — طريق عشاش التنانين Newts ☆ و Skelegons ☆",
          subtitle: "تخرج من Leafre جنوب غرب ثم تلف جوه Canyon لحد Dragon Nest Left Behind",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [357, 354], [312, 377], [203, 396], [146, 384], [57, 373], [65, 280], [137, 284], [92, 194], [172, 167]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (و Corba للـ Temple of Time)", color: "#f59e0b", dx: -25, dy: -24 },
            { num: 2, x: 146, y: 384, kr: "협곡의 갈림길", en: "Canyon: Crossroad", color: "#38bdf8", dx: 10, dy: 28 },
            { num: 3, x: 65, y: 280, kr: "용의 둥지 입구", en: "Entrance to Dragon Nest", color: "#a855f7", dx: 45, dy: -20 },
            { num: 4, x: 137, y: 284, kr: "망가진 용의 둥지", en: "Destroyed Nest → Newt Zone ☆!", color: "#10b981", dx: 85, dy: 26 },
            { num: 5, x: 172, y: 167, kr: "남겨진 용의 둥지", en: "Left Behind → Restoring Memory ☆!", color: "#10b981", dx: 70, dy: -24 }
          ]
        }
      ],
      routes: [
        {
          title: "طريق 1: الوصول لـ Squids (Dangerous Sea Gorge 2) من Orbis في دقيقتين",
          summaryTime: "أو بالدولفين من Herb Town",
          steps: [
            {
              fromKr: "오르비스 탑 / 백초마을", fromEn: "Orbis Tower 1F أو Herb Town",
              fromMinimap: "assets/maps/aquarium_minimap.png",
              toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
              portalHint: "انزل قاع Orbis Tower لحد الميه ← امشي تحت يمين",
              toKr: "위험한 바다 협곡 2", toEn: "Dangerous Sea Gorge 2 (Squids)",
              text: "من Orbis انزل لأرضية Orbis Tower B1 → B2 لحد ما تطلع في الميه (أو من Aquarium امشي يمين لـ East Sea ← انزل تحت على طول لحد Dangerous Sea Gorge 1 ← 2!)."
            }
          ]
        },
        {
          title: "طريق 2: الدخول لمعبد الزمن Temple of Time (عند Lv.90+)",
          summaryTime: "تحتاج تكلم التنين الطائر في Leafre Station!",
          steps: [
            {
              fromKr: "리프레 (코르바)", fromEn: "Leafre Station (أو بوابة السفر)",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/tot_three_doors_minimap.png",
              portalHint: "كلّم Corba يطيرك فوراً",
              toKr: "시간의 신전", toEn: "Temple of Time Entrance",
              npcImg: "assets/npcs/corba.png", npcName: "Corba (코르바 — للتحول لتنين الطيران)",
              text: "في أقصى يمين رصيف Leafre كلّم NPC Corba (لو لفلك 90+) هيحوّلك تنين ويطيرك لمدخل Temple of Time! وكل خريطة هناك فيها بوابة للي بعدها بتفتح لما تخلص الـ 999 وحش."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "عند Lv.100 بتركّب Red Craven (140 DEX)! أهم قرار مالي: احجز على جنب 10M للتحول الرابع (أو هتقتل Manon و Griffey مع بارتي) + فلوس كتاب Triple Throw 20 Book!",
      items: [
        { slot: "Claw Lv.100", name: "Red Craven (레드 크리븐 — 140 DEX)", icon: "assets/items/claw_red_craven.png", desc: "سلاح المرحلة الأهم (بيقع من Road of Regrets 4 أو اشتريه مسكرل)." },
        { slot: "Hat Lv.90–100", name: "Targa / Scarlion Hat / Canal Hood", icon: "assets/items/hat_dark_canal.png", desc: "Targa (LUK) أو Scarlion (DEX) من ماليزيا أقوى من Zakum Helm." },
        { slot: "Gloves Lv.100", name: "Work Gloves (+8~12 ATT) / Dark Anelin", icon: "assets/items/gloves_dark_aneline.png", desc: "قفازات هجوم عالية تقلل الضربات في الـ Newts." },
        { slot: "Shoes Lv.100", name: "Gatina Boots (가티나부츠)", icon: "assets/items/shoes_katina.png", desc: "أحسن بوت لفل 100 (بيقع من Skelosaurus و Papulatus)." },
        { slot: "ميزانية Lv.120!", name: "10M Secret Scroll + TT 20 Book", icon: "assets/items/star_ilbi.png", desc: "ماتبعترش فلوسك على Hwabi قبل ما تضمن الـ TT 20!" }
      ]
    },
    jobAdvance: {
      hasJobChange: false,
      note: "مفيش تحول بين 100 و 120 — كمل فارمينج Squids / Newts / Restoring Memory لحد لفل 120 عشان أهم يوم في اللعبة!"
    }
  },

  // =========================================================================
  // STAGE 6: Lv.120 - Lv.136 (4th Job: Night Lord — Temple of Time End-Game!)
  // =========================================================================
  {
    id: "stage-6",
    levelRange: "Lv.120 – Lv.136",
    minLevel: 120,
    maxLevel: 136,
    shortTitle: "المرحلة 6: Night Lord! (120 → 136)",
    fullTitle: "من لفل 120 لحد لفل 136 — 4th Job Night Lord: رمي الـ Triple Throw ودخول خرائط النسيان!",
    jobTitle: "Night Lord (나이트로드)",
    krJob: "4차 전직 나이트로드",
    icon: "assets/skills/triple_throw.png",
    quickStart: {
      goal: "تتحول Night Lord بالترتيب الصح (El Nath أولاً ثم Leafre!) وتفتح Triple Throw 20 & Maple Warrior 19 وتلعب في Oblivion!",
      weapon: "Red Craven (100) ← Reverse Lampion (Lv.120 — 160 DEX!) + Ilbi / Hwabi.",
      bestMap: "망각의 길 1·2 / 망각의 길 4 & 기억이 닿지 않는 곳 (☆)",
      statFocus: "وصّل الـ DEX بالإجمالي (مع الـ MW 19!) لـ 160 لو معاك Reverse Lampion، وكل الباقي LUK!"
    },
    build: {
      statRule: "في الـ 4th Job بتحسب الـ DEX مع بونص Maple Warrior Lv.19 (+10% على Base Stats!) عشان تلبس Reverse Lampion (160 DEX) بأقل هدر نقط، والباقي كله LUK!",
      allLukWarning: "تحذير 120–150 الواقعي من دليل 2.0: أول ما توصل Lv.120 متدخلش Oblivion 2 ولا Oblivion 4 وانت معكش Triple Throw 20 ومعكش Sharp Eyes (SE) في البارتي! لو لقيت نفسك بتضرب 5 ضربات وتخسر بوشنات، خليك في Squids أو Newt ☆ أو Restoring Memory ☆ لحد ما TT 20 يتفتح!",
      skillRoutes: [
        {
          name: "بداية الـ Night Lord الذهبية في 2.0 (نقط البداية لكل الناس)",
          desc: "امشي بالترتيب ده عشان تعلّي الضرر بأقل تكلفة كتب:",
          sequence: [
            { skill: "Triple Throw (트리플 스로우)", krSkill: "트리플 스로우", icon: "assets/skills/triple_throw.png", sp: "1 نقطة أولاً", whatItDoes: "هجومك النهائي: 3 نجمات في الرمية الواحدة!" },
            { skill: "Spirit Javelin (스피릿 자벨린)", krSkill: "스피릿 자벨린", icon: "assets/skills/spirit_javelin.png", sp: "1 نقطة أولاً", whatItDoes: "تضرب من غير ما يخلص من الشنطة غير سعة الشحن الكبيرة — وبتخليك ترمي نجمات باستمرار!" },
            { skill: "Venom (베놈)", krSkill: "베놈", icon: "assets/skills/venom.png", sp: "1 نقطة أولاً", whatItDoes: "سم بيشتغل مع الضرب — نقطة واحدة أولاً ممتازة!" },
            { skill: "Triple Throw (트리플 스로우)", krSkill: "트리플 스로우", icon: "assets/skills/triple_throw.png", sp: "20 (وقّف هنا الأول!)", whatItDoes: "يرفع الضربة لـ 140% (الفرق بين TT 20 و TT 30 مع Sharp Eyes في البارتي ~3% بس، فأجّل كتاب الـ 30 لما تجيب السلاح والقفازات الأول!)." },
            { skill: "Maple Warrior (메이플 용사)", krSkill: "메이플 용사", icon: "assets/skills/maple_warrior.png", sp: "19 (وقّف عند 19!)", whatItDoes: "بيدي +10% كل الـ Stats عند 19 و 20 بالظبط (الفرق 30 ثانية مدة بس) — فوقف عند 19 بيوفّرلك 11 SP كاملة!" }
          ]
        },
        {
          name: "تكملة الـ Build بعد TT 20 + MW 19 (لحد Lv.136+)",
          desc: "كمل حسب نوع لعبك:",
          sequence: [
            { skill: "Showdown (쇼다운)", krSkill: "쇼다운", icon: "assets/skills/showdown.png", sp: "10–30 (في 2.0 بيضرب 6 وحوش!)", whatItDoes: "في 2.0 بقى يضرب 6 وحوش سوا ويزود الـ EXP & Drop! (بس بيزود دفاع الوحوش فاضربه قبل الفينيش مع Avenger)." },
            { skill: "Fake / Shadow Shifter (페이크)", krSkill: "페이크", icon: "assets/skills/fake.png", sp: "10–30", whatItDoes: "نسبة تفادي تلقائي للضربات القوية في Oblivion والبوسات." },
            { skill: "Venom & Spirit Javelin", krSkill: "베놈 · 스피릿 자벨린", icon: "assets/skills/venom.png", sp: "20–30", whatItDoes: "مضاعفة السم وتقليل رحلات شحن النجمات، ثم TT 30 لما الميزو يكفي." }
          ]
        }
      ],
      skillExplanations: [
        "ليه نوقف Maple Warrior عند 19 بدل 20؟ لأن Lv.19 بيدي +10% All Stats لمدة 570 ثانية، و Lv.20 بيدي +10% لمدة 600 ثانية — فوقفك على 19 بيوفر 11 SP تصرفهم في Showdown أو Venom أو Fake!",
        "إوعى تفتكر تقدر تتجاوز TT 20 بكتاب TT 30: لازم تعدي على Mastery Book 20 الأول."
      ],
      patch20Alerts: [
        "في MapleLand 2.0 وحوش Temple of Time بقى دمهم أعلى (+65% HP) لكن بفضل Flash Jump + Fake + Showdown (6 وحوش) + بارتي مع Sharp Eyes، الـ Night Lord بيتربع في Tier A للـ End-Game!",
        "تقدر لسه تستغل تذكرتين Monster Park Advanced (Lv.101–129) يومياً لحد ما تتم Lv.129!"
      ]
    },
    maps: {
      moveRuleSummary: "من 120–129: كمل Monster Park + Squids / Newt ☆ / Restoring Memory ☆ لحد ما تفتح TT 20! ومن لما تجيب TT 20 + بارتي Sharp Eyes، اطلع على Road of Regrets 4 و Oblivion 1·2 ثم Oblivion 4 و Minidungeon Beyond Memory (☆) عند Lv.131–136+!",
      huntingSpots: [
        {
          name: "من لفل 120 إلى 130 — خرائط الندم والنسيان الأولى (Regrets 2–4 & Oblivion 1–2)",
          krName: "시간의 신전: 후회의 길 2~4 / 망각의 길 1~2",
          enName: "Road of Regrets 2–4 & Road to Oblivion 1–2",
          levelRec: "Lv.120 – Lv.132",
          badge: "أعلى Spawn + Red Craven",
          badgeType: "primary",
          render: "assets/maps/tot_oblivion_2_render.png",
          minimap: "assets/maps/tot_regrets_2_minimap.png",
          mobSprites: [
            { name: "Chief Regret Guardian", krName: "후회의 수호대장 (Lv.116)", img: "assets/mobs/chief_qualm_guardian.png", dropNote: "Regrets 4 (Red Craven!)" },
            { name: "Oblivion Monk", krName: "망각의 사제 (Lv.121)", img: "assets/mobs/oblivion_monk.png", dropNote: "أعلى Respawn في Oblivion 1–2" }
          ],
          why: "Oblivion 1 و 2 فيهم أعداد وحوش رهيبة وضربتهم أخف من Oblivion 4 — الدور الأول في Oblivion 2 بالذات ممتاز جداً للـ Night Lord لما يبقى معاه Sharp Eyes! (تذكّر: في بوابات سرية Hidden Portals في نص الدور 1 و 3 تنقلك فوراً!).",
          moveSignal: "أول ما تفتح Oblivion 4 وتكبر Lv.131+ وتجيب SE، انقل لـ Beyond Memory ☆!"
        },
        {
          name: "من لفل 131 إلى 136+ — نهاية الطريق: Oblivion 4 والـ Minidungeon الخاص (☆)",
          krName: "망각의 길 4 / 기억이 닿지 않는 곳 (☆ 미니던전!)",
          enName: "Road to Oblivion 4 & Beyond Memory ☆",
          levelRec: "Lv.131 – Lv.136+",
          badge: "قمة الـ End-Game في 2.0",
          badgeType: "mini",
          render: "assets/maps/tot_oblivion_4_render.png",
          minimap: "assets/maps/tot_oblivion_4_minimap.png",
          mobSprites: [
            { name: "Oblivion Guardian", krName: "망각의 수호병 (Lv.128)", img: "assets/mobs/oblivion_guardian.png", dropNote: "أمام بوابة Beyond Memory" },
            { name: "Chief Oblivion Guardian", krName: "망각의 수호대장 (Lv.131)", img: "assets/mobs/chief_oblivion_guardian.png", dropNote: "EXP الضخم في Lv.131–136+" }
          ],
          why: "قمة خرائط التلفيل للـ Night Lord لحد Lv.136+! في تحديث 2.0 ضافوا لها Minidungeon خاصة اسمها Beyond Memory (기억이 닿지 않는 곳 ☆) بتدخلها من Oblivion 4 عشان تلعب بارتي 2–6 من غير ما حد يشاركك الخريطة!",
          moveSignal: "أنت كده في قمة الـ Night Lord End-Game في MapleLand 2.0!"
        }
      ],
      minidungeons: [
        { name: "기억이 닿지 않는 곳 (Beyond Memory ☆)", entrance: "من جوه Road to Oblivion 4", level: "128 / 131", rooms: "خريطة خاصة", verdict: "المقر النهائي للـ Night Lord Lv.131–136+!" }
      ]
    },
    travel: {
      overview: "دي الخريطة الحقيقية الكاملة لمعبد الزمن Temple of Time (WorldMap080) وخريطة غابة الكهنة السرية في Leafre للتحول الرابع (4th Job)!",
      annotatedMaps: [
        {
          title: "خريطة 1: Temple of Time الرسمية (من البداية Three Doors لحد Oblivion 4 و Beyond Memory ☆)",
          subtitle: "لازم تمشي بالترتيب من اليسار لليمين فوق — كل خريطة تطلب 999 قتل لتفتح اللي بعدها",
          image: "assets/worldmaps/WorldMap080.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[61, 400], [149, 320], [281, 274], [512, 275], [459, 255], [390, 238], [175, 187], [229, 113], [315, 134], [449, 167]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 61, y: 400, kr: "시간의 신전 입구", en: "Entrance (من Corba في Leafre)", color: "#f59e0b", dx: 65, dy: -16 },
            { num: 2, x: 149, y: 320, kr: "세 개의 문", en: "Three Doors", color: "#38bdf8", dx: -35, dy: -26 },
            { num: 3, x: 281, y: 274, kr: "추억의 길 1~5", en: "Memory Lane 1→5", color: "#a855f7", dx: 0, dy: 28 },
            { num: 4, x: 390, y: 238, kr: "후회의 길 2~4", en: "Regrets 2→4 (Red Craven!)", color: "#a855f7", dx: 25, dy: -26 },
            { num: 5, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2 (فارمينج سريع 1F)", color: "#10b981", dx: -25, dy: -28 },
            { num: 6, x: 449, y: 167, kr: "망각의 길 4 / 기억이 닿지 않는 곳 ☆", en: "Oblivion 4 & Beyond Memory ☆!", color: "#10b981", dx: 35, dy: 28 }
          ]
        },
        {
          title: "خريطة 2: Leafre — طريق غابة الكهنة للتحول الرابع (Valley of Antelope → Forest of the Priest)",
          subtitle: "ممنوع تروح Leafre قبل ما تكلم Arec في El Nath! وبعدين اطلع يمين من Leafre لحد نقطة 2",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [364, 238], [368, 297], [357, 354], [428, 394]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (و العمدة Tatamo)", color: "#f59e0b", dx: -30, dy: -24 },
            { num: 2, x: 357, y: 354, kr: "숲의 갈림길", en: "Forest: Crossroad", color: "#38bdf8", dx: -35, dy: 24 },
            { num: 3, x: 428, y: 394, kr: "산양의 골짜기 → 사제의 숲", en: "Valley of the Antelope (الشجرة السرية فوق يمين!)", color: "#10b981", dx: 45, dy: -24 }
          ]
        }
      ],
      routes: [
        {
          title: "طريق الـ Hidden Portals جوه خرائط Temple of Time الكبيرة",
          summaryTime: "اختصارات توفرلك دقايق في كل لفة!",
          steps: [
            {
              fromKr: "후회 / 망각의 길", fromEn: "خرائط Regrets و Oblivion",
              fromMinimap: "assets/maps/tot_regrets_2_minimap.png",
              toMinimap: "assets/maps/tot_oblivion_4_minimap.png",
              portalHint: "بوابات مخفية في نص الدور الأول والتالت",
              toKr: "الأدوار العليا والسفلى فوراً", toEn: "Instant Up/Down Warp",
              text: "خرائط Temple of Time كلها 4 أدوار واسعة. جوه الخريطة فيه بوابات مخفية في منتصف الدور 1 و 3 لما تضغط عندها (↑) بتنط فوراً بين الدور الأول والتالت عشان متقطعش الـ Spawn!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "ترتيب الصرف في الـ 4th Job: (1) كتاب Triple Throw 20 ← (2) سلاح Red Craven أو Reverse Lampion + قفازات 10+ ATT ← (3) Targa/Scarlion Hat ← (4) في الآخر خالص Triple Throw 30 و نجمات Hwabi!",
      items: [
        { slot: "سلاح Lv.120 End-Game", name: "Reverse Lampion (160 DEX) / Red Craven", icon: "assets/items/claw_reverse_lampion.png", desc: "أعلى سلاح Night Lord (محتاج 160 DEX مع الـ MW)." },
        { slot: "النجمات", name: "Ilbi (+25) → Hwabi (+27 ATT)", icon: "assets/items/star_hwabi.png", desc: "استنى لـ Hwabi بعد ما تضمن TT 20 الأول." },
        { slot: "الخوذة", name: "Targa / Scarlion Hat / Canal Hood (100)", icon: "assets/items/hat_dark_canal.png", desc: "أعلى ستات للرأس." },
        { slot: "الأحذية", name: "Gatina Boots (Lv.100)", icon: "assets/items/shoes_katina.png", desc: "أفضل بوت لـ Lv.100–136+." },
        { slot: "العباءة", name: "Pink Adventurer Cape (+LUK / ATT)", icon: "assets/items/cape_pink_adv.png", desc: "بيفرق جداً مع مضاعف Triple Throw." }
      ]
    },
    jobAdvance: {
      hasJobChange: true,
      level: "عند Lv.120",
      title: "التحول للوظيفة الرابعة: Night Lord! (나이트로드 — بدون أخطاء!)",
      npcImg: "assets/npcs/hellin.png",
      npcName: "Arec (El Nath) → Hellin (Leafre) → Mirgel/Tatamo",
      mapKr: "엘나스 → 리프레 산양의 골짜기 (사제의 숲) → 에오스탑 44층",
      prereq: "Lv.120 + SP = 0 + تبدأ من El Nath الأول + (اختيار سريع: 10,000,000 ميزو بدل قتل Manon/Griffey)",
      screenshot: "assets/blog/1375_2.png",
      screenshotCaption: "المدخل السري لغابة الكهنة Forest of the Priest (사제의 숲): أعلى الشجرة اللي فوق على اليمين في Valley of the Antelope!",
      steps: [
        "1) غلطة شائعة أوعى تعملها: متروحش Leafre الأول! لازم عند لفل 120 تروح El Nath Chief's Residence وتكلم Arec (아레크) الأول يديك خطاب التوصية!",
        "2) بعد ما تاخد الخطاب، سافر Leafre ← امشي لـ Forest: Crossroad ← كمل يمين لـ Valley of the Antelope (산양의 골짜기) ← اطلع المنصات الخشبية في الشجرة اللي فوق يمين (زي الصورة) واضغط (↑) عند الفتحة عشان تدخل Forest of the Priest!",
        "3) جوه كلّم Hellin (헬린) هتفتحلك التحول الرابع وتطلب حاجتين: Heroic Pentagon و Heroic Star.",
        "4) الحل السريع بالفلوس (اللي أغلب الناس بتعمله): روح Ludibrium → Eos Tower 44F (مش 66F!) اشتري Secret Spell Scroll من Mirgel بـ 10,000,000 ميزو ← ارجع Leafre كلّم العمدة Tatamo يديك الـ Pentagon و Star فوراً ← رجعهم لـ Hellin ومبروك بقيت Night Lord!",
        "5) أو الحل المجاني (لو معاك بارتي في Lv.120): اقتل التنين Manon في Manon's Forest و النسر Griffey في Griffey's Forest يوقعوهم لك!"
      ],
      extraNpcs: [
        { img: "assets/npcs/arec.png", name: "1. Arec (El Nath الأول)" },
        { img: "assets/npcs/tatamo.png", name: "3. Tatamo (عمدة Leafre)" },
        { img: "assets/mobs/manon.png", name: "أو Manon (Pentagon)" },
        { img: "assets/mobs/griffey.png", name: "أو Griffey (Star)" }
      ]
    }
  }
];
