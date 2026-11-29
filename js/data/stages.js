window.NL_STAGES = [
  // =========================================================================
  // STAGE 0: Lv.0 - Lv.10
  // =========================================================================
  {
    id: "stage-0",
    levelRange: "Lv.0 – Lv.10",
    minLevel: 0,
    maxLevel: 10,
    shortTitle: "المرحلة 0: جزيرة المبتدئين",
    fullTitle: "من لفل 0 لحد لفل 10 — بداية الشخصية على Maple Island والتحول لـ Rogue",
    jobTitle: "Beginner (초보자)",
    krJob: "초보자 → 1차 전직 준비",
    icon: "assets/items/star_subi.png",
    kpis: [
      { label: "أهم رقم مطلوب", val: "DEX 25 عند Lv.10" },
      { label: "مكان البداية", val: "Maple Island → Southperry" },
      { label: "وجهة التحول", val: "Kerning City (다크로드)" }
    ],
    build: {
      statRule: "لما تبدأ الشخصية من لفل 0، هدفك الوحيد قبل ما توصل لفل 10 إن الـ DEX الأساسي بتاعك يكون 25 (شرط إجباري في اللعبة عشان Dark Lord يقبل يحولك لـ Rogue!). ارفع الـ DEX لحد 25 الأول، وسيب الـ STR على 4 أو 5، وأي نقطة زيادة حطها في LUK.",
      allLukWarning: "خلي بالك: في سؤال مشهور في امتحان الـ 3rd Job بيسأل على شرط التحول الأول للـ Rogue — الجواب الصح هو DEX 25+ مش LUK 20!",
      skillRoutes: [
        {
          name: "سكيلات الـ Beginner (Lv.1–10)",
          desc: "توزيعة سريعة تخلص بيها الجزيرة من غير ما تصرف بوشنات:",
          sequence: [
            { skill: "Nimble Feet / Recovery", sp: "اختياري" },
            { skill: "Three Snails", sp: "3 (لو حابب مساعدة في الضرب)" }
          ]
        }
      ],
      skillExplanations: [
        "نقط الـ SP بتاعة الـ Beginner (6 نقاط فقط لحد لفل 7) منفصلة تماماً ومبتروحش للـ Rogue، يعني وزّعها زي ما تحب.",
        "حافظ على الـ AP كويس جداً: وصل DEX 25 بالظبط بحلول لفل 10 عشان أول ما تنزل من السفينة تتحول فوراً من غير ما تفضل تلفّل كـ Beginner."
      ],
      patch20Alerts: [
        "في MapleLand 2.0 الـ EXP لـ Lv.1→10 سريع جداً: Lv.1→2 محتاج 15 EXP بس، وLv.9→10 محتاج 1,242 EXP!",
        "تقدر تجمع أصداف Snail وتكمل كويستات أمهرست (Amherst) وانت بتتحرك ناحية ميناء Southperry عشان تطلع لفل 9–10 في أسرع وقت."
      ]
    },
    maps: {
      moveRuleSummary: "خريطة جزيرة المبتدئين صغيرة جداً: اقتل Snails و Blue Snails و Spores في طريقك لـ Amherst و Southperry، وأول ما تجيب لفل 10 اركب السفينة فوراً.",
      huntingSpots: [
        {
          name: "حقول Amherst و غرب Southperry",
          krName: "암허스트 / 사우스페리 서쪽 필드",
          levelRec: "Lv.1 – Lv.10",
          badge: "أساسي",
          badgeType: "primary",
          render: "assets/maps/maple_southperry_render.png",
          minimap: "assets/maps/maple_amherst_minimap.png",
          mobs: "Snail (Lv.1), Blue Snail (Lv.2), Shroom (Lv.3), Red Snail (Lv.4)",
          why: "أسرع وحوش للوصول للفل 10 من غير خسارة HP، كمان Red Snails في فيكتوريا بعدين بتوقع Overall DEX 10%.",
          moveSignal: "أول ما تجيب Lv.10 + DEX 25 متضيعش ثانية زيادة على الجزيرة — اركب السفينة!"
        }
      ],
      minidungeons: []
    },
    travel: {
      overview: "رحلة البداية من قرية الفطر (Mushroom Village) لميناء Southperry، وبعدين ركوب السفينة لقارة Victoria Island ثم التوجه لمدينة الحرامية Kerning City.",
      worldMap: "assets/worldmaps/WorldMap000.png",
      worldMapCaption: "خريطة جزيرة المبتدئين (Maple Island) — اتحرك دايماً لليمين لحد الميناء",
      routes: [
        {
          title: "من جزيرة المبتدئين → Kerning City للتحول الأول",
          steps: [
            "اتحرك دايماً ناحية اليمين: Mushroom Village → Amherst (암허스트) → The Field West of Southperry → Southperry (사우스페리).",
            "في ميناء Southperry كلّم الكابتن على المرسى عشان تركب السفينة لـ Lith Harbor (리스항구) في قارة Victoria Island.",
            "أول ما توصل Lith Harbor، عندك حلين: إما تدفع للتاكسي العادي عشان يوديك Kerning City (커닝시티) علطول، أو تمشي ببلاش: بوابة الشمال فوق → Three-Way Road → طريق Kerning City.",
            "جوه Kerning City ادخل بوابة الـ Jazz Bar في نص المدينة عشان تنزل للـ Thieves' Hideout (도둑의 아지트) عند Dark Lord."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "ماتشتريش أي جير غالي في المرحلة دي — أسلحة ومعدات التوتوريال كفاية لحد ما تتحول Rogue في لفل 10 وتاخد أول Claw ونجمات مجانية.",
      items: [
        { slot: "سلاح البداية", name: "معدات المبتدئين → Garnier (عند Lv.10)", icon: "assets/items/claw_garnier.png", desc: "أول ما تتحول Rogue هتبدأ تستعمل Garnier + نجمات Subi." }
      ]
    },
    questIds: ["q-maple-island-start"]
  },

  // =========================================================================
  // STAGE 1: Lv.10 - Lv.30 (1st Job: Rogue)
  // =========================================================================
  {
    id: "stage-1",
    levelRange: "Lv.10 – Lv.30",
    minLevel: 10,
    maxLevel: 30,
    shortTitle: "المرحلة 1: Rogue (1st Job)",
    fullTitle: "من لفل 10 لحد لفل 30 — 1st Job Rogue وتأسيس الـ Lucky Seven والـ Minidungeons",
    jobTitle: "Rogue (도적)",
    krJob: "1차 전직 도적",
    icon: "assets/items/claw_meba.png",
    kpis: [
      { label: "الضربة الأساسية", val: "Lucky Seven Lv.20 + Keen Eyes Lv.8" },
      { label: "الـ Build", val: "Normal DEX (الـ Claw الجاية فقط)" },
      { label: "أهم كويستات", val: "Jane 25 + Alex 20 + Evil Eye 99" }
    ],
    build: {
      statRule: "قاعدة الـ Normal DEX (정석 표도) اللي ماشي بيها موقع tamagotch: إوعى ترفع DEX بزيادة أو بحفظ أرقام قديمة! احسب الـ DEX المطلوبة للـ Claw الجاية واطرح منها الـ DEX اللي جايالك من الجير (زي Sauna Robe +10 DEX)، والفرق بس هو اللي تحطه AP في الـ DEX، والباقي كله LUK!",
      allLukWarning: "تحذير الـ All-LUK (올럭): إوعى تعمل All-LUK وانت أول شخصية معكش فلوس وجير DEX جاهز! لو معرفتش تلبس الـ Claw الجاية هتخسر Weapon ATT أكتر بكتير من مكسب الـ LUK.",
      skillRoutes: [
        {
          name: "الترتيب القياسي المضمون (1st Job SP — لحد Lv.30)",
          desc: "أهم حاجة تمكس Keen Eyes الأول قبل Lucky Seven عشان تتجنب الـ Claw-Bonk (الضرب القريب باليد):",
          sequence: [
            { skill: "Lucky Seven", sp: "1" },
            { skill: "Keen Eyes", sp: "8 (MAX)" },
            { skill: "Lucky Seven", sp: "20 (MAX)" },
            { skill: "Disorder", sp: "3" },
            { skill: "Dark Sight", sp: "10 أو 20" },
            { skill: "Nimble Body", sp: "20 أو 10" }
          ]
        }
      ],
      skillExplanations: [
        "ليه Keen Eyes 8 قبل ما تمكس Lucky Seven؟ في 2.0 مدى Lucky Seven اتظبط لمدى 1.0، ولو مداه قصير الوحوش هتلزق فيك وهتضربها بالـ Claw نفسها (아대치기) وتستهلك بوشنات على الفاضي!",
        "تحديث MapleLand 2.0 المهم في Dark Sight: دلوقتي تقدر تشرب بوشنات وانت مشغل Dark Sight، وعند Lv.20 مفيش أي بطء في الحركة (0% Speed Penalty)! تقدر تختار بين: (A) Dark Sight 20 للبقاء والكويستات و Nimble Body 10، أو (B) Nimble Body 20 عشان Accuracy & Avoid أعلى و Dark Sight 10.",
        "ممنوع تماماً تحط أي نقطة في Double Stab — دي للـ Bandit/Shadower بس! ولازم تصرف كل نقط الـ SP بتاعة الـ 1st Job (الباقي = 0) قبل ما توصل Lv.30."
      ],
      patch20Alerts: [
        "شيل دايماً 2–3 مجموعات Throwing Stars + 30–50 بوشن عشان متضيعش وقت في الرجوع للمدينة.",
        "لو بتلعب في Lv.20–30 وبتدور على Wild Boars، احتفظ بـ 100 Wild Boar Tooth + 120 Horny Mushroom Cap لكويست Jane Lv.25 (بيدي Random Weapon ATT 60%)."
      ]
    },
    maps: {
      moveRuleSummary: "من 10–20 هدفك تموت في 1–2 ضربة بأقل صرف، ومن 20–30 لو Ant Tunnel زحمة أو معكش بارتي 6 أفراد سريع، روح فوراً Sahel 2 أو Caution Falling Down أو Hill of Sandstorms ☆ (Minidungeon بـ 35 غرفة).",
      huntingSpots: [
        {
          name: "Lv.10–20: Henesys Hunting Ground 1 & East Grass & Slime Tree",
          krName: "헤네시스 사냥터1 / 동쪽 풀숲 / 슬라임굴",
          levelRec: "Lv.10 – Lv.20",
          badge: "أساسي Lv.10–20",
          badgeType: "primary",
          render: "assets/maps/hhg1_render.png",
          minimap: "assets/maps/slime_tree_minimap.png",
          mobs: "Red Snail, Slime, Orange Mushroom, Pig, Ribbon Pig",
          why: "قريبة جداً من الكويستات: Red Snail يقع منه Overall DEX 10%، Slime يقع منه Cape DEX 100%، و Ribbon Pig تجيب منه 100 Ribbons لكويست Alex! وكمان جوه Slime Tree تلم 70 Squishy Liquid لكويست Icarus.",
          moveSignal: "أول ما تموتهم كلهم بـ 1 ضربة وتبدأ تستنى الـ Respawn، انقل لـ East Rocky Mountain أو لفلات 20."
        },
        {
          name: "Lv.10–20 Minidungeon: Henesys Pig Farm (☆)",
          krName: "헤네시스 돼지 농장 (미니던전 ☆ — 30 غرفة!)",
          levelRec: "Lv.10 – Lv.20",
          badge: "Minidungeon 30 غرفة",
          badgeType: "mini",
          render: "assets/maps/pig_beach_render.png",
          minimap: "assets/maps/pig_beach_minimap.png",
          mobs: "Pig (Lv.7), Ribbon Pig (Lv.10)",
          why: "غرفة خاصة من 30 غرفة (تدخلها من Henesys East Grass) — من غير زحمة خالص، ولم منها Pig's Head و Mithril Ore و Ribbons للبيع أو كويست Alex.",
          moveSignal: "لو فاضية في وقت الذروة، أحسن بكتير من انتظار القنوات."
        },
        {
          name: "Lv.15–25: Caution Falling Down / Blue Mushroom Forest",
          krName: "추락주의 / 파란버섯의 숲",
          levelRec: "Lv.15 – Lv.25",
          badge: "سولو مريح",
          badgeType: "primary",
          render: "assets/maps/caution_falling_render.png",
          minimap: "assets/maps/caution_falling_minimap.png",
          mobs: "Octopus (Lv.12), Blue Mushroom (Lv.20)",
          why: "خرائط منصات (Platforms) مريحة جداً للـ Rogue عشان تضرب من فوق من غير ما الوحوش تلزق فيك، وبتجمع 60 قبعة مشروم أزرق لكويست Pia.",
          moveSignal: "لما توصل Lv.20–21 تقدر تدخل Sahel أو Ant Tunnel."
        },
        {
          name: "Lv.20–30: Sahel 1–3 & Hill of Sandstorms (☆) — الأفضل في 2.0!",
          krName: "사헬지대 1·2·3 / 모래바람 부는 언덕 (☆ — 35 غرفة!)",
          levelRec: "Lv.20 – Lv.30",
          badge: "الأفضل سولو في 2.0",
          badgeType: "mini",
          render: "assets/maps/sahel_2_render.png",
          minimap: "assets/maps/sand_hills_minimap.png",
          mobs: "Sand Rat (Lv.24), Scorpion (Lv.29)",
          why: "حسب مقالة 670 و 596: Sahel 2 خط مستقيم سهل والـ Minidungeon بتاعها (Hill of Sandstorms ☆ — 35 غرفة!) فيه أماكن وقوف آمنة في الدور التاني (2층 낚시 자리) تخلي الـ Night Lord يضرب من غير خسارة بوشنات! أحسن للـ Rogue من Mushroom Growing Cave الضيقة.",
          moveSignal: "ممتازة جداً من Lv.20 لحد Lv.30 علطول!"
        },
        {
          name: "Lv.21–30: Ant Tunnel 1·2 & Kerning PQ & Wild Boar 2",
          krName: "개미굴 1·2 / 버섯이 자라는 굴(☆) / 커닝 파퀘 / 와보땅2",
          levelRec: "Lv.21 – Lv.30",
          badge: "بارتي أو ماتريال",
          badgeType: "party",
          render: "assets/maps/ant_tunnel_1_render.png",
          minimap: "assets/maps/wild_boar_2_minimap.png",
          mobs: "Horny Mushroom (Lv.22), Zombie Mushroom (Lv.24), Wild Boar (Lv.25)",
          why: "Ant Tunnel 1 ينفع لو لقيت بارتي 6 أفراد في ثانية، لكن لو اتأخرت في التجميع أو الوحوش بتلزق فيك (في Mushroom Cave ☆)، روح Sahel / Hill of Sandstorms ☆ أحسن. واعمل لفة في Wild Boar 2 لجمع 100 Wild Boar Tooth لكويست Jane Lv.25.",
          moveSignal: "لو معكش بارتي سريع في Kerning PQ أو Ant Tunnel متستناش أكتر من 5–10 دقايق."
        }
      ],
      minidungeons: [
        { name: "Henesys Pig Farm (돼지 농장 ☆)", entrance: "Henesys East Grass", level: "7 / 10", rooms: "30 غرفة", verdict: "ممتاز من Lv.10–18" },
        { name: "Mushroom Growing Cave (버섯이 자라는 굴 ☆)", entrance: "Ant Tunnel 2", level: "22 / 24", rooms: "30 غرفة", verdict: "الزومبي بيتجمع تحت، أحسن للـ Warrior/Thief-Dagger، للـ Rogue روح Sandstorms أحسن" },
        { name: "Hill of Sandstorms (모래바람 부는 언덕 ☆)", entrance: "Sahel 2", level: "24 / 29", rooms: "35 غرفة", verdict: "الأفضل للـ Rogue في Lv.20–30 بفضل الـ 2F Safe Spots!" }
      ]
    },
    travel: {
      overview: "ازاي تتحرك بين خرائط Victoria و Ariant/Sahel بسهولة في Lv.10–30:",
      worldMap: "assets/worldmaps/WorldMap010.png",
      worldMapCaption: "Victoria Island: Kerning City عالشمال، Henesys تحت، Ellinia عاليمين، Ant Tunnel في النص",
      routes: [
        {
          title: "السفر إلى Sahel 2 (ARIANT) — من Orbis",
          steps: [
            "من Ellinia اركب السفينة لـ Orbis (اقعد جوه الـ Cabin لو خايف من Crimson Balrog!).",
            "من Orbis Station اختار رصيف <To Ariant> واركب السفينة لـ Ariant.",
            "اخرج من Ariant لـ Sunset Road ← Sahel 1 ← Sahel 2. جوه Sahel 2 هتلاقي البوابة بتاعة Minidungeon Hill of Sandstorms (☆)!"
          ]
        },
        {
          title: "طريق Evil Eye Cave 1 & Ant Tunnel (10k تاكسي vs 9 خرائط)",
          steps: [
            "توفير وقت: التاكسي VIP الأسود في Ellinia أو Lith Harbor بـ 10,000 ميزو ينزلك Ant Tunnel Park (ومنها بوابة الساعة 7 لـ Evil Eye Cave 1 للـ 99 kill).",
            "المشي ببلاش: Sleepywood ← Ant Tunnel 1 ← Ant Tunnel 2 (فيها مدخل Mushroom Growing Cave ☆) ← كمل لحد Ant Tunnel Park."
          ]
        },
        {
          title: "طريق Tulkas (전민 100%) لشراء سكرولات الـ Sauna Robe",
          steps: [
            "انزل أنبوبة المجاري الوسطانية تحت Kerning City ← Swamp 1 ← Swamp 2 لأقصى اليمين فوق الأنبوبة واضغط سهم لفوق (↑) تدخل Swamp Hut."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.10–30 متضيعش فلوسك على لبس غالي بيتغيّر بسرعة! اشتري أو البس اللي يقعلك، وركز على Meba (Lv.15) و 2–3 مجموعات نجمات، وابدأ جهّز Blue/Red Sauna Robe بـ 10x Overall DEX 100% من Tulkas (بـ 350k + سعر الروب).",
      items: [
        { slot: "Claw Lv.10", name: "Garnier (가르니아)", icon: "assets/items/claw_garnier.png", desc: "أول Claw (25 DEX) — تشتريها من متجر Kerning City." },
        { slot: "Claw Lv.15", name: "Meba (메바)", icon: "assets/items/claw_meba.png", desc: "مطلوب 40 DEX — أسرع Claw في الفئة دي وتفضل معاك لحد Lv.35!" },
        { slot: "Claw Lv.25", name: "Bronze / Dark Guardian", icon: "assets/items/claw_bronze_guardian.png", desc: "55 DEX — استعملها بس لو Meba مش كافية تجيب 2–3 ضربات." },
        { slot: "Throwing Stars", name: "Subi → Kumbi (+21 ATT)", icon: "assets/items/star_kumbi.png", desc: "شيل 2–3 مجموعات على الأقل عشان الشحن." },
        { slot: "Overall Lv.20/30", name: "Sauna Robe + 10x DEX 100%", icon: "assets/items/robe_blue_sauna.png", desc: "تُشترى من السوق أو كويست Sleepywood وتسكرلها عند Tulkas بـ 350k → +10 DEX!" },
        { slot: "Gloves Lv.20", name: "Bronze Steal Line (كويست Nella)", icon: "assets/items/gloves_work.png", desc: "مضمونة ببلاش من Nella في Kerning، أو Work Gloves +ATT لو معاك ميزو." },
        { slot: "Earrings Lv.20–30", name: "كويست Alex (Red Cross / Lightning)", icon: "assets/items/ear_lightning.png", desc: "أسرع حل تاخد Earrings مضمونة في Lv.20." }
      ]
    },
    questIds: ["q-1st-job-rogue", "q-thai-guard", "q-moon-bunny-pq", "q-nella-gloves", "q-pia-blue-mushroom", "q-alex-earrings", "q-jane-wildboar", "q-evileye-99", "q-ponla-slippers", "q-icarus-pre"]
  },

  // =========================================================================
  // STAGE 2: Lv.30 - Lv.50 (2nd Job: Assassin + Golden Quests)
  // =========================================================================
  {
    id: "stage-2",
    levelRange: "Lv.30 – Lv.50",
    minLevel: 30,
    maxLevel: 50,
    shortTitle: "المرحلة 2: Assassin + كويستات الـ GFA",
    fullTitle: "من لفل 30 لحد لفل 50 — 2nd Job Assassin، الـ Haste & Critical، وموسم الكويستات الذهبية",
    jobTitle: "Assassin (어쌔신)",
    krJob: "2차 전직 어쌔신",
    icon: "assets/items/claw_kandayo.png",
    kpis: [
      { label: "أرباح الكويستات", val: "+10M~18M ميزو من 4 كويستات GFA!" },
      { label: "الـ Build (اختيار)", val: "Critical 30 (سولو) أو Haste 20 (بارتي)" },
      { label: "أهم 2.0 تغيير", val: "Poisonous Mist PQ من Lv.45 (70k EXP)" }
    ],
    build: {
      statRule: "كمّل على قاعدة الـ Normal DEX: كل ما تفتح Claw جديدة (Lv.35, 40, 50) احسب الـ DEX اللي ناقصاك بعد طرح DEX الـ Sauna Robe (+10) وبقية اللبس. لو لابس Maple Claw (Lv.35 — 0 DEX!) أو Maple Kandayo (Lv.43 — 0 DEX!) تقدر توفر نقط DEX كتير وتصبها في LUK!",
      allLukWarning: "لو حوّلت لـ Maple Claw / Kandayo حافظ على تخطيط الـ Claw لـ Lv.50/60 عشان متلاقيش نفسك محبوس لما تيجي تلبس Dark Slain (90 DEX) أو Red Craven (140 DEX) إلا لو معاك AP Reset من إيفنت 3rd Anniv.",
      skillRoutes: [
        {
          name: "المسار A — للسولو والسرعة الهجومية (Critical First)",
          desc: "ممتاز لو بتلفّل سولو أغلب الوقت أو معاك Meba/Kandayo:",
          sequence: [
            { skill: "Claw Mastery", sp: "3" },
            { skill: "Critical Throw", sp: "30 (MAX)" },
            { skill: "Claw Mastery", sp: "5" },
            { skill: "Claw Booster", sp: "6" },
            { skill: "Haste", sp: "20 (MAX)" },
            { skill: "Drain", sp: "15–30" },
            { skill: "Claw Mastery", sp: "20 (MAX)" }
          ]
        },
        {
          name: "المسار B — لـ Ludi PQ والحركة السريعة (Haste First)",
          desc: "لو بتلعب Ludibrium PQ كتير عشان يقبلوك في البارتي بسرعة:",
          sequence: [
            { skill: "Claw Mastery", sp: "3" },
            { skill: "Haste", sp: "20 (MAX)" },
            { skill: "Critical Throw", sp: "30 (MAX)" },
            { skill: "Claw Mastery", sp: "5" },
            { skill: "Claw Booster", sp: "6" },
            { skill: "Drain → Mastery", sp: "20 (MAX)" }
          ]
        }
      ],
      skillExplanations: [
        "ليه بنأخر Claw Mastery 20 للأخر؟ عشان Lucky Seven ليها Mastery داخلي ثابت، فرفع Claw Mastery فوق 5 مش بيزوّد ثبات ضرر Lucky Seven! بناخد 3 و 5 بس عشان نفتح Booster و Drain.",
        "لو بتستعمل Meba (سرعتها عالية أصلاً)، تقدر تأخر Booster 6 لبعد Critical؛ لكن لو معاك Claw أبطأ خد Mastery 5 ← Booster 6 بدري.",
        "Drain هيريّحك في مصاريف الـ HP Potions جداً في أواخر المرحلة التانية أول ما ضررك يعلى."
      ],
      patch20Alerts: [
        "أكبر كنز في المرحلة دي: ما بين Lv.33 و Lv.45 بتاخد Claw ATT 60% + 4 سكرولات Gloves for ATT (Subani 60%, Jane 10/60%, Marcel 10/60%, Sakura 10%) + عباءة Icarus! ده اللي بيأسس ميزانية شخصيتك للأبد.",
        "عند Lv.45 تقدر تبدأ Poisonous Mist Forest PQ (독안개의 숲) — بيدي 70,000 EXP في المرة + شظايا Altaire Earrings!"
      ]
    },
    maps: {
      moveRuleSummary: "من 30–40 خليك في خرائط سهلة بـ 1–2 ضربة زي Eos Tower 94F (فيها مكان آمن ممتاز للـ Assassin) أو Drumming Bunny ☆ أو Wild Boar 2. من 40–50 روح Path of Time 1/4 أو Cloud Park 4/6 أو Poisonous Mist PQ.",
      huntingSpots: [
        {
          name: "Lv.30–40: Eos Tower 94F & 100F & Drumming Bunny (☆)",
          krName: "에오스탑 94층·100층 / 북치는 토끼의 은신처 (☆ — 25 غرفة)",
          levelRec: "Lv.30 – Lv.40",
          badge: "الأفضل Lv.30–40",
          badgeType: "primary",
          render: "assets/maps/eos_94_render.png",
          minimap: "assets/maps/eos_100_minimap.png",
          mobs: "Trickster & Black Ratz (94F), Blockpus (100F), Drumming Bunny (76–90F ☆)",
          why: "في 94F تقدر تثبت Trickster على الدور الوسطاني وتضرب Black Ratz بأمان بأقل استهلاك بوشنات (وكمان تخلّص كويست Marcel و 20 Walnuts!). ولو زحمة ادخل Minidungeon Drumming Bunny (25 غرفة — بينزل Chaos Scroll 60%!).",
          moveSignal: "أول ما Haste/Critical يعلى وتوصل Lv.35–40 تقدر تدخل Ludi PQ أو Path of Time."
        },
        {
          name: "Lv.40–52: Path of Time 1 & 4 (시길) / Cloud Park 4 & 6",
          krName: "시간의 길 1·4 / 구름공원 4·6 / 오르비스 산책로 2",
          levelRec: "Lv.40 – Lv.52",
          badge: "دروبات GFA & Elixirs",
          badgeType: "primary",
          render: "assets/maps/time_path_1_render.png",
          minimap: "assets/maps/cloud_park_4_minimap.png",
          mobs: "Platoon Chronos (Lv.41 — GFA 60%!), Master Chronos (Lv.46 — Elixirs), Lunar/Luster Pixies",
          why: "Platoon Chronos في Path of Time 1 بينزل Gloves for ATT 60% (0.004%) وكمان Master Chronos في 시길 4 بينزل Elixirs كتير. ولو زحمة، Walkway 2 و Cloud Park 4/6 ممتازين جداً كبديل (Plann B).",
          moveSignal: "من باتش 2.0 لو وصلت Lv.45، barتي كويست Poisonous Mist Forest (독안개의 숲) أسرع من قعدة 시길 4!"
        },
        {
          name: "Lv.45–70: Poisonous Mist Forest PQ (독안개의 숲 — نجم 2.0!)",
          krName: "엘린숲 파티 퀘스트 · 독안개의 숲",
          levelRec: "Lv.45 – Lv.70",
          badge: "بارتي ميتا 2.0",
          badgeType: "party",
          render: "assets/maps/forest_golem_render.png",
          minimap: "assets/maps/forest_golem_minimap.png",
          mobs: "بارتي 3–6 أفراد (محتاجين شخصية عندها Knockback/Pull لمرحلة 3 + Mage)",
          why: "بيدي 70,000 EXP كل مرة + شظايا Altaire (20 شظية = Altaire Earrings، 30 = Shining Altaire Earrings). في MapleLand 2.0 الكويست ده سحب الزحمة كلها من 시길 4 و 죽숲!",
          moveSignal: "تقدر تكمله لحد Lv.50 لما يفتحلك Monster Park Returns!"
        }
      ],
      minidungeons: [
        { name: "Drumming Bunny Hideout (북치는 토끼의 은신처 ☆)", entrance: "Eos Tower 76–90F", level: "30", rooms: "25 غرفة", verdict: "ممتاز لو 94F زحمة + فرصة Chaos Scroll 60%" }
      ]
    },
    travel: {
      overview: "رحلات المرحلة دي بتركّز على Ludibrium (Eos Tower + Clocktower + Omega Sector)، New Leaf City (NLC)، وشواطئ العالم (Showa & Shanghai) لكويستات الـ GFA:",
      worldMap: "assets/worldmaps/WorldMap030.png",
      worldMapCaption: "Ludus Lake: من Orbis بالقطار ← Ludibrium ← انزل Eos Tower (الشمال) أو Clocktower (الجنوب)",
      routes: [
        {
          title: "السفر لـ Ludibrium & Mirgel (44F) & Rombard (8F Hidden Tower)",
          steps: [
            "من Orbis Station رصيف Ludibrium ← توصل المدينة ← اشترِ 20 Eos Tower Activation Scrolls (أو اعمل اليومي عند مدخل 3F الخارجي).",
            "المتجر الأرخص Mirgel موجود في 44F (تقدر توصله في دقيقة باستخدام حجارة 71F و 41F).",
            "لمهمة Marcel النهائية: انزل لـ Eos Tower 8F واضغط سهم لفوق (↑) عند المدخل في النص تدخل Hidden Tower وتلاقي Rombard."
          ]
        },
        {
          title: "السفر لـ NLC (لمهمة Subani GFA 60% في Lv.36)",
          steps: [
            "في Kerning City انزل محطة المترو (Subway Ticketing Booth) ← اشترى تذكرة NLC ← اركب القطار توصل New Leaf City فوراً عند John Barricade."
          ]
        },
        {
          title: "طريق Malady (Experimental Frogs) و Witchgrass (Icarus)",
          steps: [
            "Malady: Ellinia (تحت شمال) → South Field → Forest of Wisdom (شجرة النص ↑ 3 مرات ← حبل ← فتحة فوق شمال) → Monkey Forest 1 → 2 → Evil Energy Forest 1/2.",
            "Witchgrass: Kerning City أنبوبة المجاري الوسطانية ← Swamp 1 ← اقف على يمين الوردة البنفسجية واضرب للشمال بالضرب العادي (4 أماكن في الخريطة)."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "استخدم فلوس كويستات الـ GFA بعقل: متجربش الـ 10% على قفازات غالية — بيعها في السوق بـ ~2M واشتري Work Gloves مسكرلة جاهزة أو اعمل واحدة بـ 60% لو تكلفتها أرخص من الجاهز (+5% ضريبة 거래소). ومتنساش تسكرل Eisen بـ 5x–7x Shoes Speed 100% عند Mirgel (34k للواحدة)!",
      items: [
        { slot: "Claw Lv.35", name: "Maple Claw / 35제 Claw (7x 100%)", icon: "assets/items/claw_maple.png", desc: "Maple Claw مش محتاجة DEX! أو أي Claw لفل 35 مسكرلة +7 ATT عند Mirgel (69k للواحدة)." },
        { slot: "Claw Lv.43", name: "Maple Kandayo (칸다요)", icon: "assets/items/claw_kandayo.png", desc: "أفضل Claw من Lv.43 لـ 60+ وسرعتها ممتازة و 0 DEX!" },
        { slot: "Stars Lv.40", name: "Tobi Throwing-Stars (+23 ATT)", icon: "assets/items/star_tobi.png", desc: "ترقية رخيصة وممتازة عن Kumbi." },
        { slot: "Gloves", name: "Work Gloves (+6~8 ATT)", icon: "assets/items/gloves_work.png", desc: "اربطها بميزانية كويستات Subani/Jane/Marcel أو Dark Cleave (Lv.40)." },
        { slot: "Shoes Lv.35–40", name: "Eisen + 5x Speed 100% (떡아이젠)", icon: "assets/items/shoes_red_snowshoes.png", desc: "بـ 170k عند Mirgel (44F) — بتزود سرعتك وتمنع الزحلقة في El Nath!" },
        { slot: "Cape Lv.42", name: "Icarus Cape (+10 Speed / +15 Avoid)", icon: "assets/items/cape_icarus.png", desc: "مضمونة من كويست Lv.42 في Kerning City." },
        { slot: "Earrings Lv.40", name: "Blue Moon (كويست Orbis Lisa)", icon: "assets/items/ear_blue_moon.png", desc: "20 M.DEF مضمونة من كويست Fairy's Horn في Orbis." }
      ]
    },
    questIds: ["q-2nd-job-assassin", "q-hoon-toothache", "q-dolls-house-claw60", "q-dr-kim-message", "q-subani-gfa60", "q-jane-gfa", "q-marcel-gfa", "q-icarus-cape-42", "q-sakura-gfa10", "q-ilbi-china-45"]
  },

  // =========================================================================
  // STAGE 3: Lv.50 - Lv.70 (Late Assassin & Monster Park / Magatia)
  // =========================================================================
  {
    id: "stage-3",
    levelRange: "Lv.50 – Lv.70",
    minLevel: 50,
    maxLevel: 70,
    shortTitle: "المرحلة 3: Late Assassin (50–70)",
    fullTitle: "من لفل 50 لحد لفل 70 — طفرة Monster Park و Magatia وكويست Alcaster الإجباري",
    jobTitle: "Assassin (أواخر 2nd Job)",
    krJob: "어쌔신 후반 · 3차 준비",
    icon: "assets/items/summoning_rock.png",
    kpis: [
      { label: "Monster Park (50–70)", val: "~418,000 EXP / Run (تذكرتين يومياً)" },
      { label: "أهم خريطة سولو", val: "Magatia Area C-2 & 201/202" },
      { label: "أهم كويست", val: "Alcaster Lv.55–60 (Summoning Rocks!)" }
    ],
    build: {
      statRule: "في Lv.50–70 لو ناوي تجيب Zakum Helmet (Lv.50 — بيدي +15 All Stats، أو التزم بمراقبة الـ DEX اللي فيه!) هتقدر تقلل نقط الـ DEX الأساسية وتصب في الـ LUK. خلّي هدفك بعد لفل 60 تجهيز LUK عالي وجمع فلوس الـ 2x Refined Dark Crystals للـ 3rd Job.",
      allLukWarning: "لو وصلت لفل 57: لأول مرة بتعدي حاجز المليون EXP للفل الواحد (1,031,036 EXP)! هنا بيفرق جداً إنك ما تضربش في 4–6 ضربات.",
      skillRoutes: [
        {
          name: "استكمال 2nd Job SP قبل Lv.70",
          desc: "تأكد قبل Lv.70 إن كل الـ 121 نقطة SP في 2nd Job اتوزعت بالكامل (Remaining SP = 0):",
          sequence: [
            { skill: "Critical Throw", sp: "30" },
            { skill: "Haste", sp: "20" },
            { skill: "Claw Booster", sp: "6–20" },
            { skill: "Drain", sp: "باقي النقط (مهم جداً للتوفير!)" },
            { skill: "Claw Mastery", sp: "20" }
          ]
        }
      ],
      skillExplanations: [
        "قبل لفل 70، ركّز على Drain عشان تخفف استهلاك البوشنات في Magatia و Dead Trees.",
        "لو فاضلك نقط في آخر لفلين متنساش تصرفهم كلهم — أي نقطة باقية في 1st أو 2nd Job بتمنع Arec من فتح مهمة الـ 3rd Job!"
      ],
      patch20Alerts: [
        "في 2.0 (نوفمبر 2026): Monster Park Returns Beginner (50–70) عند NPC Mary بيدي 418,000 EXP في الـ Run (الوحوش جوه مبتديش EXP لكن البوابة الأخيرة بتديه كله دفعة واحدة — خد بالك متخرجش أو تموت في النص!).",
        "إضافة 13 نوفمبر 2026: Monster Carnival 2 فتح لفل 51–70 (أقصى حد 6 مرات/اليوم لكل خريطة، وممنوع فيه مهارات الـ 3rd Job).",
        "كويست Poisonous Mist Forest PQ (45–70) و Red-Nose Pirates 2·3 خلّوا قعدة Forest of Dead Trees (죽숲) أو Cold Field (차벌) مجرد بديل مش إجباري!"
      ]
    },
    maps: {
      moveRuleSummary: "الأولوية: خلّص تذكرتين Monster Park يومياً (مفيش زحمة وبـ 418k للـ Run!) ← بعدها ادخل Poisonous Mist PQ أو Magatia C-2 / 201 / 202 (أو Red-Nose Pirates 2·3 / Treasure Island ☆ عند Lv.65+).",
      huntingSpots: [
        {
          name: "Monster Park Returns (Beginner Lv.50–70)",
          krName: "몬스터파크 리턴즈 초급 (까막산 고개)",
          levelRec: "Lv.50 – Lv.70",
          badge: "أسرع EXP يومي",
          badgeType: "primary",
          render: "assets/maps/mu_lung_minimap.png",
          minimap: "assets/maps/mu_lung_minimap.png",
          mobs: "تسلم 20 Ticket Pieces لـ Mary تاخد تذكرتين في اليوم (الوحوش جوه مبتديش EXP — الجائزة في النهاية!)",
          why: "الـ Run الواحدة بتدي حوالي 418,000 EXP! خد معاك بارتي 6 أفراد وبوشنات كفاية عشان لو موتت قبل البوابة الأخيرة الـ EXP بيضيع. ملاحظة: الـ Run بتطلعك حد أقصى لفلين والباقي بيطير.",
          moveSignal: "التذاكر بتختفي 23:59 في نفس اليوم — العبهم كل يوم!"
        },
        {
          name: "Lv.55–70: Magatia Area C-1 / C-2 & Lab Unit 201 / 202",
          krName: "마가티아 C-1 · C-2 · 201호 · 202호 (الـ National Spots!)",
          levelRec: "Lv.55 – Lv.70",
          badge: "الأفضل سولو في Magatia",
          badgeType: "primary",
          render: "assets/maps/magatia_c2_render.png",
          minimap: "assets/maps/magatia_202_minimap.png",
          mobs: "Roid (Lv.54), Neo Huroid (Lv.58 — GFA 60%!), Homunculus (Lv.65 — Helm INT 60%!), Saitie (Lv.68)",
          why: "C-2 أرض مسطحة تماماً ومستقيمة مثالية للـ Assassin؛ C-1 فيها أماكن وقوف فوق وبيدخلها Minidungeon Fatal Error (☆ — غرفة واحدة)؛ و 201/202 فيهم Homunculus (201 فيها Saitie كمان ومفيش وحوش Anti-Macro، و 202 فيها Helm INT 60% وساعات بينزل وحش Anti-Macro).",
          moveSignal: "انتبه: نسبة دروب الـ Equip في Magatia أقل شوية، فاختار C-2 و 202 عشان السكرولات."
        },
        {
          name: "Lv.60–70+: Red-Nose Pirate Den 2·3 & Treasure Island (☆)",
          krName: "빨간코 해적단 소굴 2·3 / 보물섬의 약탈 (☆)",
          levelRec: "Lv.60 – Lv.75",
          badge: "Chaos Scroll + EXP",
          badgeType: "party",
          render: "assets/maps/red_nose_2_render.png",
          minimap: "assets/maps/red_nose_3_minimap.png",
          mobs: "Kruv (Lv.68 — Dagger ATT 10%), Captain (Lv.70 — Chaos Scroll!)",
          why: "الخريطة 2 فيها 12 Kruv و 9 Captain، و الخريطة 3 فيها 12 Captain و 6 Kruv. في Minidungeon Treasure Island ☆ بتلاقي Captains لوحدهم فلو مش عايز زحمة ادخله عشان تدور على Chaos Scroll.",
          moveSignal: "عند Lv.68–70 هتكون جاهز تنقل لـ 3rd Job و Saitgil / 201!"
        },
        {
          name: "بدائل 52–70: Forest of Golem (골숲) & Dead Trees 2·4 (죽숲)",
          krName: "골렘의 숲 / 무너진 골렘의 성터(☆ 40 غرفة) / 죽은나무의숲 2·4",
          levelRec: "Lv.52 – Lv.70",
          badge: "بديل + GFA 60%",
          badgeType: "mini",
          render: "assets/maps/dead_trees_2_render.png",
          minimap: "assets/maps/golem_ruins_minimap.png",
          mobs: "Dark Stone Golem, Mix Golem (GFA 60%!), Coolie Zombie (Lv.57 — Dark Contract 1%!)",
          why: "Mix Golem بينزل GFA 60% و Dark Hidehood، والـ Minidungeon بتاعته (Collapsed Golem Castle ☆) فيها 40 غرفة فاضية! و Dead Trees 2/4 فيها Coolie Zombies بتعمل معاهم كويست Shammos (بس خد بالك من -2 Fame).",
          moveSignal: "لو انت في Dead Trees 1/2/4 اتأكد إنك بتجيب 2–3 ضربات ومش بتخسر ميزو."
        }
      ],
      minidungeons: [
        { name: "Collapsed Golem Castle (무너진 골렘의 성터 ☆)", entrance: "Sleepy Dungeon 4", level: "55 / 59", rooms: "40 غرفة", verdict: "واسعة وفاضية دايماً وممتازة لدروبات الـ Golem" },
        { name: "Fatal Error (치명적 오류 ☆)", entrance: "Magatia Area C-1", level: "54", rooms: "1 غرفة", verdict: "غرفة واحدة بس — لو فاضية ممتازة، لو مليانة ارجع C-2" },
        { name: "Plunder of Treasure Island (보물섬의 약탈 ☆)", entrance: "Red-Nose Pirate Den 2", level: "70", rooms: "1 غرفة", verdict: "Captains فقط لفرصة Chaos Scroll" }
      ]
    },
    travel: {
      overview: "ازاي توصل Magatia، Herb Town (Red-Nose Pirates)، و El Nath في المرحلة دي:",
      worldMap: "assets/worldmaps/WorldMap070.png",
      worldMapCaption: "Nihal Desert: Ariant ← Sahel ← Magatia (Zenumist عالشمال، Alcadno عاليمين)",
      routes: [
        {
          title: "طريق Magatia (C-1, C-2, 201, 202)",
          steps: [
            "من Orbis اركب سفينة Ariant ← اخرج من Ariant لـ Camel Cab أو امشي عبر الصحراء لحد Magatia.",
            "جوه Magatia: مبنى Zenumist عالشمال فيه Labs 201 و 202؛ ومبنى Alcadno عاليمين فيه B-1, C-1 (Fatal Error ☆), و C-2."
          ]
        },
        {
          title: "طريق Red-Nose Pirates (Herb Town) & Mu Lung",
          steps: [
            "من Orbis اركب Crane لـ Mu Lung ← انزل Herb Town؛ أو من Aquarium ادفع 10,000 ميزو للـ Dolphin يوصّلك رصيف Herb Town فوراً.",
            "من Herb Town امشي يمين على طول توصل Red-Nose Pirate Den 1 → 2 → 3."
          ]
        },
        {
          title: "طريق Alcaster & Shammos في El Nath (توفير الوقت)",
          steps: [
            "انزل Orbis Tower 1F ← El Nath. اشتري Magic Rock Activation Scrolls عشان تنط أدوار Orbis Tower بسرعة أثناء كويست Alcaster!",
            "لو رايح Dead Trees للـ Contract of Darkness، تقدر تاخد Dangerous Area Bullet Taxi من يمين El Nath لـ Dead Trees 4."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.50–60 أهم حاجة: اشتري أو ركّب Zakum Helmet (Lv.50) لو معاك ميزو أو بارتي، أو استخدم Dark Identity / Dark Hidehood (Lv.60) + Dark/Yellow Moonlight Gloves (Lv.50) أو Attack Work Gloves + Kandayo/Slain.",
      items: [
        { slot: "Claw Lv.43–64", name: "Maple Kandayo → Black Scarab / Maple Skanda", icon: "assets/items/claw_maple_skanda.png", desc: "Skanda (Lv.64 — 0 DEX!) رهيبة جداً وتوصل بيك لـ Lv.70–80 بسهولة." },
        { slot: "Hat Lv.50 / 60", name: "Zakum Helmet / Dark Identity (Hidehood)", icon: "assets/items/hat_zakum.png", desc: "Zakum Helm (+15 All Stats) بيريحك لحد Lv.90+. البديل المجاني: Dark Hidehood من Dark Stone Golem." },
        { slot: "Armor Lv.60", name: "Dark Scorpio (M) / Light Mantis (F)", icon: "assets/items/top_dark_scorpio.png", desc: "أو كمّل بـ Sauna Robe DEX +10 لو محتاج DEX أعلى." },
        { slot: "Gloves Lv.50–60", name: "Yellow Moonlight / Steal Pau + ATT", icon: "assets/items/gloves_steal_pow.png", desc: "أو Work Gloves +6~8 ATT (أهم حاجة هجوم القفازات!)." },
        { slot: "Shoes Lv.60", name: "Blood / Gold Moss Boots / Eisen", icon: "assets/items/shoes_red_snowshoes.png", desc: "Eisen السريع يفضل أساسي في El Nath." },
        { slot: "Quest Item", name: "Summoning Rocks (من Alcaster!)", icon: "assets/items/summoning_rock.png", desc: "لازم تفتح شوب Alcaster عند Lv.60 عشان تشتريهم بسهولة لـ Shadow Partner في Lv.70!" }
      ]
    },
    questIds: ["q-mulung-combo", "q-perion-alligator", "q-alcaster-book", "q-shammos-resurrection", "q-charlie-exchange"]
  },

  // =========================================================================
  // STAGE 4: Lv.70 - Lv.100 (3rd Job: Hermit)
  // =========================================================================
  {
    id: "stage-4",
    levelRange: "Lv.70 – Lv.100",
    minLevel: 70,
    maxLevel: 100,
    shortTitle: "المرحلة 4: Hermit (3rd Job)",
    fullTitle: "من لفل 70 لحد لفل 100 — 3rd Job Hermit، الـ Shadow Partner، ماليزيا، و Leafre!",
    jobTitle: "Hermit (허밋)",
    krJob: "3차 전직 허밋",
    icon: "assets/items/claw_shinobi.png",
    kpis: [
      { label: "نقطة التحول", val: "Shadow Partner Lv.21 (180 ثانية!)" },
      { label: "Monster Park (71–100)", val: "~2,898,000 EXP / Run!" },
      { label: "نجم باتش 2026", val: "Baichrola Lv.87 & Round Table ☆" }
    ],
    build: {
      statRule: "في المرحلة التالتة كل AP زيادة بيروح في LUK ما عدا اللي تحتاجه بس عشان توصل للـ DEX بتاع Shinobi Bracer (110 DEX) أو Casters/Red Craven القادم (140 DEX عند Lv.100). احسب DEX الجير الأول!",
      allLukWarning: "تحذير ما بعد Lv.70: لو اول ما تتحول Hermit هتلاحظ إن Shadow Partner ضعيف ومدته 60 ثانية بس، متتسرعش وتسيب خرائطك القديمة — استنى لحد ما ترفعه Lv.21 (180 ثانية)!",
      skillRoutes: [
        {
          name: "الـ Build الشامل الأفضل (Shadow Partner + Meso Up)",
          desc: "تبدأ بـ 1 نقطة في التلاتة الأساسيين ثم توصل Shadow Partner 21 (أول محطة = 180 ثانية):",
          sequence: [
            { skill: "Shadow Partner", sp: "1" },
            { skill: "Avenger", sp: "5 (شرط Flash Jump!)" },
            { skill: "Flash Jump", sp: "1 (بتغيّر حركتك فوراً!)" },
            { skill: "Shadow Partner", sp: "21 (180 ثانية!)" },
            { skill: "Meso Up", sp: "20 (MAX للميزو) أو Avenger 30" },
            { skill: "Shadow Partner", sp: "30 (MAX)" },
            { skill: "Alchemist", sp: "20 (MAX — توفير البوشن!)" },
            { skill: "Avenger", sp: "30 (MAX)" }
          ]
        }
      ],
      skillExplanations: [
        "مدة Shadow Partner: من Lv.1–10 مدته 60 ثانية، من Lv.11–20 مدته 120 ثانية، ومن Lv.21–30 بيبقى 180 ثانية (3 دقايق كاملة!). عشان كده بنوقفه عند 21 الأول ثم نجيب Meso Up أو Avenger.",
        "خد بالك في الترتيب: Flash Jump مش بيفتح من لفل 70 علطول! لازم تحط 5 نقاط في Avenger الأول عشان يفتح!",
        "تعديل 2.0 على Alchemist: المهارة بتزود كفاءة البوشنات بنسبة كبيرة، لكنها في MapleLand 2.0 مبقتش تطبق على الـ Egg Buffs في خريطة Dragon Nest!"
      ],
      patch20Alerts: [
        "تحذير Monster Park Intermediate (71–100): بيدي 2,898,000 EXP في الـ Run الواحدة! بس لأن الحد الأقصى في الـ Run لفلين، في لفلات 71–82 (اللي فيها الـ EXP صغير)، العب Run واحدة ← اخرج لفّل 1 لفل في الفيلد ← وبعدين العب التانية عشان الـ EXP ميتحرقش!",
        "تغيير ضخم في 8 أكتوبر 2026 (ماليزيا): Baichrola (Lv.87) في Fantasy Theme Park 3 بقى بديل أفضل من Dual Pirates (نسبة HP/EXP أحسن بكتير وبيوقع Ilbi Throwing-Stars!)، و Gallopera (Lv.94) في Spooky World Ent. بتوقع GFA 60%!",
        "عند Lv.90 بيفتحلك مدخل Temple of Time من Corba في Leafre — متنساش تبدأ كويست الـ 999!"
      ]
    },
    maps: {
      moveRuleSummary: "من 70–82: خليك في 201 أو Lost Time (사라진 시간) أو Saitgil 1 (الدور الـ 3 للـ Thief) أو Goblin Forest 2 / Kaede Castle. من 82–100: Round Table of Kentaurus (☆ — 30 غرفة!) أو Forest of Crossroad (숲갈) أو ماليزيا (Baichrola / Gallopera).",
      huntingSpots: [
        {
          name: "Monster Park Returns (Intermediate Lv.71–100)",
          krName: "몬스터파크 리턴즈 중급 (자동 경비 구역)",
          levelRec: "Lv.71 – Lv.100",
          badge: "2.89M EXP / Run",
          badgeType: "primary",
          render: "assets/maps/magatia_201_minimap.png",
          minimap: "assets/maps/magatia_201_minimap.png",
          mobs: "مطلوب بارتي قوي وبوشنات كفاية عشان متموتش قبل التخرج",
          why: "أسرع مصدر EXP على الإطلاق في الفئة دي (2.898 مليون في الـ Run!). احرص على قاعدة اللفلين في 71–82.",
          moveSignal: "أول ما توصل Lv.101 بتنتقل للمرحلة المتقدمة (Advanced — 6.28M!)."
        },
        {
          name: "Lv.70–82: Saitgil 1 (3F) / Lab 201 / Lost Time / Goblin Forest 2",
          krName: "사잇길 1 (3층) / 201호 / 사라진 시간 / 요괴숲 2 / 카에데 성",
          levelRec: "Lv.70 – Lv.82",
          badge: "بداية Hermit",
          badgeType: "primary",
          render: "assets/maps/lost_time_render.png",
          minimap: "assets/maps/magatia_201_minimap.png",
          mobs: "Homunculus (Lv.65), Saitie (Lv.68), Dual Pirate (Lv.87 في Lost Time), Ninja (Kaede)",
          why: "في Saitgil 1 الدور التالت (3층) مخصص للـ Thief/NL وبيجيب 800k–1M EXP/ساعة، ولو البارتي اتأخر روح 201 أو Goblin Forest 2 (بتنزل Armor ATT 10% & Earring INT 60%) أو Lost Time (900k–1.45M EXP/ساعة لما البارتي يثبت).",
          moveSignal: "لو انتظار البارتي في Saitgil أكتر من 10 دقايق، انقل فوراً!"
        },
        {
          name: "Lv.82–100: Round Table of Kentaurus (☆) & Forest of Crossroad",
          krName: "켄타우로스의 원탁 (☆ — 30 غرفة) / 숲의 갈림길 (숲갈)",
          levelRec: "Lv.82 – Lv.102",
          badge: "الميتا الرئيسي 82–100",
          badgeType: "mini",
          render: "assets/maps/round_table_render.png",
          minimap: "assets/maps/forest_crossroad_minimap.png",
          mobs: "Red/Black/Blue Kentaurus (Lv.88 — 1,600 EXP), Birk & Dual Birk",
          why: "Round Table (☆ — 30 غرفة!) الدور الأول (1층) ممتاز لـ 3 Ranged 3rd Job من غير زحمة خالص (تأكد بس إن الدور التاني فيه حد بيضرب Blue Kentaurus!). و Forest of Crossroad (숲갈) أرض مسطحة تماماً من غير عوائق بتديك 1.6M–2.45M EXP/ساعة (الـ NL يمسك الدور الـ 3!).",
          moveSignal: "أول ما تقدر تجيب 2–3 ضربات في ماليزيا أو الـ Squids انت جاهز لمرحلة 100."
        },
        {
          name: "Lv.85–100+: Malaysia — Fantasy Theme Park 3 & Spooky World Ent.",
          krName: "말레이시아: 판타지 테마파크 3 (바이크롤라) / 스푸키 월드 입구 (갤러페라)",
          levelRec: "Lv.85 – Lv.110",
          badge: "باتش أكتوبر 2026!",
          badgeType: "party",
          render: "assets/maps/malaysia_fantasy_3_render.png",
          minimap: "assets/maps/malaysia_spooky_ent_minimap.png",
          mobs: "Baichrola (Lv.87 — HP 36k, EXP 2,000, Ilbi!), Gallopera (Lv.94 — HP 43k, EXP 2,500, GFA 60%!)",
          why: "أقوى إضافة في أكتوبر 2026: Baichrola أسهل وأعلى EXP/HP من Dual Pirates وبتوقع Ilbi! و Gallopera فيها نقط وقوف آمنة عاليمين والشمال في الدور الأول (낚시 포인트) وبتوقع Gloves for ATT 60%!",
          moveSignal: "اعمل كويستات Ram الـ 5 هنا وانت بتلفّل عشان تفتح بوس Targa/Scarlion عند Lv.90!"
        }
      ],
      minidungeons: [
        { name: "The Round Table of Kentaurus (켄타우로스의 원탁 ☆)", entrance: "Battlefield of Fire & Water", level: "88", rooms: "30 غرفة", verdict: "ممتاز لبارتي 83–100 (الـ NL في 1F!)" }
      ]
    },
    travel: {
      overview: "التنقل في Lv.70–100 بيشمل التحول التالت (El Nath ↔ Kerning Monkey Swamp 2 ↔ Sharp Cliff 2) ثم قارة Leafre وماليزيا:",
      worldMap: "assets/worldmaps/WorldMap050.png",
      worldMapCaption: "Minar Forest (Leafre): يمين للقرية و Sky Nest، شمال/تحت للـ Crossroad و Kentaurus و Dragon Nest",
      routes: [
        {
          title: "طريق الـ 3rd Job الكامل (الـ Clone + Holy Stone)",
          steps: [
            "1) El Nath Chief's Residence (Arec) ← ارجع Kerning (Dark Lord) ← المجاري ← Dangerous Croco 2 ← حبل النباتات المخفي فوق شمال ← Monkey Swamp 1 ← Monkey Swamp 2 (اقتل Clone Lv.80 ولم Black Charm!).",
            "2) ارجع لـ Dark Lord (خد قلادة القوة) ← ارجع El Nath (Arec).",
            "3) اركب Bullet Taxi (45k) لـ Ice Valley 2 ← كلّم Jeff ← Sharp Cliff 1 ← Sharp Cliff 2 الباب الخشبي فوق يمين اضغط (↑) ← انزل قاع Holy Ground بالـ Dark Crystals + أداة الكويز في موقعنا!"
          ]
        },
        {
          title: "السفر لـ Leafre (Crossroad & Kentaurus) وماليزيا",
          steps: [
            "Leafre: من Orbis Station اختار <To Leafre>. جوه Leafre اخرج شمال/تحت لـ Forest: Crossroad و Battlefield of Fire & Water (مدخل Round Table ☆).",
            "Malaysia: من أي مدينة كلّم Spinel بـ 3,000 ميزو ← Trend Zone Metropolis ← يمين لـ Kampung Village ← Theme Park 3 ← Spooky World Ent."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.70–100 سعر الـ Ilbi (+25 ATT) بقى رخيص جداً (~400k–860k) — ده وقتها المثالي بس بشرط يكون معاك Claw قوية (Maple Skanda / Shinobi Bracer / Casters) وقفازات ATT محترمة الأول!",
      items: [
        { slot: "Claw Lv.64–80", name: "Maple Skanda / Shinobi Bracer / Casters", icon: "assets/items/claw_casters.png", desc: "Shinobi Bracer (110 DEX) و Casters هما نقلة الـ Hermit الأساسية." },
        { slot: "Stars Lv.70", name: "Ilbi Throwing-Stars (+25 ATT)", icon: "assets/items/star_ilbi.png", desc: "سعرها في 2026 ممتاز جداً — هاتلك كذا مجموعة للشحن." },
        { slot: "Armor Lv.70–80", name: "Brown Stud (M) / Red Ruteed (F) / Green Pirate", icon: "assets/items/top_brown_stud.png", desc: "Brown Stud مشهور ورخيص نسبياً؛ و Green Pirate عند Lv.80." },
        { slot: "Hat Lv.50 / 90+", name: "Zakum Helm → Targa / Scarlion Hat", icon: "assets/items/hat_targa.png", desc: "عند Lv.90+ تقدر تدخل بوس Targa (LUK) أو Scarlion (DEX) من كويست ماليزيا!" },
        { slot: "Gloves Lv.70+", name: "Work Gloves (+7~10 ATT) / Gold Wyvern", icon: "assets/items/gloves_gold_rover.png", desc: "كل ما تعلي الـ ATT في القفازات كل ما ضربة الـ Avenger و Lucky Seven تقلّل الضربات." },
        { slot: "Cape & Earrings", name: "Pink Adventurer Cape + Rose/Metal Heart", icon: "assets/items/cape_pink_adv.png", desc: "Rose Earrings (Lv.90) و Pink Cape بـ LUK/ATT." }
      ]
    },
    questIds: ["q-3rd-job-hermit", "q-kenta-mount", "q-mulung-70-fame", "q-malaysia-targa", "q-nanuk-gfa10"]
  },

  // =========================================================================
  // STAGE 5: Lv.100 - Lv.120 (Pre-4th Job: Squids, Newts, Skelegons & Budget)
  // =========================================================================
  {
    id: "stage-5",
    levelRange: "Lv.100 – Lv.120",
    minLevel: 100,
    maxLevel: 120,
    shortTitle: "المرحلة 5: تحضير الـ 4th Job (100–120)",
    fullTitle: "من لفل 100 لحد لفل 120 — الـ Squids، خرائط التنانين Newts & Skelegons، وتجهيز ميزانية الـ Night Lord",
    jobTitle: "Hermit (تأهيل 4th Job)",
    krJob: "허밋 후반 · 4차 예산 준비",
    icon: "assets/items/claw_red_craven.png",
    kpis: [
      { label: "Monster Park (101–129)", val: "~6,289,000 EXP / Run!" },
      { label: "أهم 3 خرائط", val: "Squids / Newt ☆ / Restoring Memory ☆" },
      { label: "ميزانية Lv.120", val: "10M Secret Scroll + TT 20 Book!" }
    ],
    build: {
      statRule: "عند Lv.100 بتلبس Red Craven (محتاج 140 DEX)، وافتكر إن بعد لفل 120 لو ناوي على Reverse Lampion هتحتاج 160 DEX! احسب DEX الـ Zakum/Targa واللبس الأول عشان متهدرش نقط من الـ LUK.",
      allLukWarning: "أخطر غلطة في المرحلة دي (تحذير مقالة 492 و 435): إوعى تصرف كل الميزو بتاعك على نجمات Hwabi أو شوية Ilbi زيادة وتوصل لفل 120 معكش فلوس لـ Triple Throw 20 Book و Spirit Javelin Book والـ 10,000,000 ميزو بتاعة Secret Spell Scroll!",
      skillRoutes: [
        {
          name: "استكمال باقي SP الـ 3rd Job (Lv.100–120)",
          desc: "أنهي المهارات الداعمة اللي بتخدمك لحد لفل 200:",
          sequence: [
            { skill: "Shadow Partner", sp: "30 (لو لسه مكمّلش)" },
            { skill: "Meso Up", sp: "20" },
            { skill: "Alchemist", sp: "20" },
            { skill: "Avenger", sp: "30" },
            { skill: "Flash Jump", sp: "20 (MAX للحركة في Temple of Time!)" },
            { skill: "Shadow Web / Drain", sp: "باقي النقط (الباقي = 0 قبل Lv.120)" }
          ]
        }
      ],
      skillExplanations: [
        "Flash Jump لما بتمكسه في أواخر الـ 3rd Job بيخلي حركتك في خرائط Temple of Time الكبيرة جداً (4 أدوار!) أسهل بكتير من أغلب الوظائف التانية.",
        "حافظ على الميزو الصافي (순메소): لو خريطة بتخسرك بوشنات ونجمات، ارجع فوراً Squids أو Kentaurus."
      ],
      patch20Alerts: [
        "في 2.0: خرائط التنانين في Leafre بقى ليها Minidungeons خاصة بـ 30 غرفة! Newt Secured Zone (뉴트 보호구역 ☆) بتبدل Destroyed Dragon Nest، و Restoring Memory (부활하는 기억 ☆) بتبدل Dragon Nest Left Behind — من غير خناقات الأماكن ولا أسعار حجز الخريطة!",
        "Monster Park Advanced (Lv.101–129 — Dragon's Nest) بيدي حوالي 6,289,000 EXP في الـ Run الواحدة — استغله في كل لفل!"
      ]
    },
    maps: {
      moveRuleSummary: "اختبر بالـ 5 قايمات: تقدر تموت في 2–3 ضربات من غير MISS وتطلع بمكسب ميزو صافي بعد البوشن والنجمات؟ استمر في Dangerous Sea Gorge 2 (Squids) ← ثم ادخل Newt Secured Zone ☆ أو Restoring Memory ☆ ← وابدأ تفتح Memory Lane 1–5 في Temple of Time!",
      huntingSpots: [
        {
          name: "Monster Park Returns (Advanced Lv.101–129)",
          krName: "몬스터파크 리턴즈 고급 (용의 둥지)",
          levelRec: "Lv.101 – Lv.129",
          badge: "6.28M EXP / Run",
          badgeType: "primary",
          render: "assets/maps/left_behind_minimap.png",
          minimap: "assets/maps/destroyed_nest_minimap.png",
          mobs: "تذكرتين يومياً من Mary (انتبه للـ 2-level cap لو لسه 101)",
          why: "أعلى EXP مضمون بدون أي خسارة مكان لحد ما توصل Lv.129!",
          moveSignal: "بيكمل معاك حتى بعد ما تتحول Night Lord لحد Lv.129!"
        },
        {
          name: "Lv.100–120: Dangerous Sea Gorge 2 (Squids!)",
          krName: "위험한 바다 협곡 2 (스퀴드 · 리셀스퀴드)",
          levelRec: "Lv.100 – Lv.125",
          badge: "الأكثر أماناً ومكسب",
          badgeType: "primary",
          render: "assets/maps/dangerous_gorge_2_render.png",
          minimap: "assets/maps/dangerous_gorge_2_minimap.png",
          mobs: "Squid, Risel Squid (Lv.97 — GFA 60% & Inkwells!)",
          why: "ضرباتها السحرية ضعيفة، الـ HP مقابل الـ EXP ممتاز، ومصاريف البوشن قليلة جداً، وكمان بتقع GFA 60% و Inkwells (كويست Nanuk Lv.95). مثالية لجمع ميزانية الـ 4th Job!",
          moveSignal: "خد بالك من خبطة الجسم تحت الماء (Touch DMG)، وجمّع فيها ميزانية الـ TT 20!"
        },
        {
          name: "Lv.105–120+: Newt Secured Zone (☆) & Restoring Memory (☆)",
          krName: "뉴트 보호구역 (☆ 30 غرفة) / 부활하는 기억 (☆ 30 غرفة)",
          levelRec: "Lv.105 – Lv.135+",
          badge: "Minidungeons 30 غرفة",
          badgeType: "mini",
          render: "assets/maps/newt_zone_render.png",
          minimap: "assets/maps/restoring_memory_render.png",
          mobs: "Jr. Newt (100/105), Nest Golem (110) | Skelegon (110), Skelos (113 — GFA 10% & 100 Gear!)",
          why: "بديل 2.0 المضمون لـ 망용둥 و 남둥! في Newt ☆ تقدر تعمل بارتي 4 أو Egg-Farming (تذكّر Alchemist مش شغال على الـ Egg Buffs في 2.0)، وفي Restoring Memory ☆ بينزل GFA 10%, Rose Earrings, ولبس Lv.100.",
          moveSignal: "لو بتضرب في 4–6 ضربات، ارجع للـ Squids لحد ما تقوّي الـ Claw أو تتحول Night Lord."
        },
        {
          name: "Lv.100–120: Temple of Time (Memory Lane & Road of Regrets 999)",
          krName: "시간의 신전: 추억의 길 1~5 · 후회의 길 1~4",
          levelRec: "Lv.90 – Lv.125",
          badge: "تمهيد الـ End-Game",
          badgeType: "party",
          render: "assets/maps/tot_memory_1_minimap.png",
          minimap: "assets/maps/tot_regrets_2_minimap.png",
          mobs: "Memory Priest/Guardian (Lv.91–101), Dodo | Regret Priest/Guardian (Lv.106–116 — Fake 30 & Red Craven!)",
          why: "في Memory Lane 1 بينزل Dagger ATT 60% & Earring LUK 60%؛ وفي Memory 5 بيطلع Dodo (دروب Fake 30!)؛ وفي Road of Regrets 2 بينزل Earring DEX 60% & Fake 30؛ وفي Regrets 4 بينزل Red Craven (Lv.100 Claw)!",
          moveSignal: "اعملهم عشان تخلص كويستات الـ 999 وتفتح طريق Road to Oblivion لما تتحول Night Lord!"
        }
      ],
      minidungeons: [
        { name: "Newt Secured Zone (뉴트 보호구역 ☆)", entrance: "Destroyed Dragon Nest", level: "100 / 105 / 110", rooms: "30 غرفة", verdict: "ممتاز للـ Ranged في 105–125" },
        { name: "The Restoring Memory (부활하는 기억 ☆)", entrance: "Dragon Nest Left Behind", level: "110 / 113", rooms: "30 غرفة", verdict: "Skelegons & GFA 10% من غير خناقات الأماكن" }
      ]
    },
    travel: {
      overview: "التنقل في Lv.100–120 بين Aqua Road (Squids)، أعماق Leafre (Dragon Nests)، و Temple of Time (Corba):",
      worldMap: "assets/worldmaps/WorldMap040.png",
      worldMapCaption: "طريق Squids في Aqua Road (تحت يمين Aquarium) وطريق Temple of Time من Leafre (عبر Corba)",
      routes: [
        {
          title: "طريق Dangerous Sea Gorge 2 (Squids)",
          steps: [
            "انزل قاع Orbis Tower 1F ← أو اركب من Herb Town بالـ Dolphin بـ 10k لـ Aquarium.",
            "من Aquarium امشي يمين/تحت لحد Deep Sea Gorge 1→2 ← Dangerous Sea Gorge 1 ← Dangerous Sea Gorge 2."
          ]
        },
        {
          title: "طريق Newts & Skelegons في Leafre",
          steps: [
            "من Leafre امشي ناحية Canyon : Crossroad ← Entrance to Dragon Nest ← Destroyed Dragon Nest (جواها Newt Secured Zone ☆) ← The Dragon Nest Left Behind (جواها Restoring Memory ☆)."
          ]
        },
        {
          title: "الدخول إلى Temple of Time",
          steps: [
            "عند Lv.90+ كلّم Corba (코르바) في Leafre عشان تتحول وتطير لـ Temple of Time Entrance.",
            "ملحوظة: لازم تخلّص كويست 999 في كل خريطة عشان تفتح البوابة اللي بعدها وبتوع التليبورت (Tele Rock / Mystic Door) يشتغلوا."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "عند Lv.100 بتركّب Red Craven (140 DEX) وبتركّز على تجميع Zakum/Targa + 60%/10% Gloves + حفظ 10M ميزو للـ Secret Spell Scroll وفلوس الـ Triple Throw 20 Book قبل ما تفتح Lv.120!",
      items: [
        { slot: "Claw Lv.100", name: "Red Craven (레드 크리븐)", icon: "assets/items/claw_red_craven.png", desc: "مطلوب 140 DEX — السلاح الأساسي قبل Reverse Lampion (تقع في Regrets 4 أو من السوق)." },
        { slot: "Hat Lv.90–100", name: "Targa / Scarlion Hat / Canal Hood", icon: "assets/items/hat_dark_canal.png", desc: "Targa Hat (LUK) أو Scarlion Hat (DEX) أحسن من Zakum Helm! و Canal Hood (Lv.100) بتقع من Skelegons & Oblivion." },
        { slot: "Gloves Lv.100", name: "Work Gloves (+8~12 ATT) / Dark Anelin", icon: "assets/items/gloves_dark_aneline.png", desc: "Dark Anelin (Lv.100) بتقع من Skelegons و Dark Cornians." },
        { slot: "Shoes Lv.100", name: "Gatina Boots (가티나부츠)", icon: "assets/items/shoes_katina.png", desc: "بتقع من Papulatus (4%) و Skelos (0.005%)." },
        { slot: "Stars", name: "Ilbi (+25) + حجز ميزانية لـ TT 20", icon: "assets/items/star_ilbi.png", desc: "أهم نصيحة: ماتصرفش فلوس كتاب Triple Throw 20 في نجمات زيادة دلوقتي!" }
      ]
    },
    questIds: ["q-tot-roadclear", "q-kaede-gfa", "q-malaysia-95-115", "q-papulatus-fame"]
  },

  // =========================================================================
  // STAGE 6: Lv.120 - Lv.136 (4th Job: Night Lord)
  // =========================================================================
  {
    id: "stage-6",
    levelRange: "Lv.120 – Lv.136",
    minLevel: 120,
    maxLevel: 136,
    shortTitle: "المرحلة 6: Night Lord (120→136)",
    fullTitle: "من لفل 120 لحد لفل 136 — 4th Job Night Lord، الـ Triple Throw، ودخول Time Temple Oblivion!",
    jobTitle: "Night Lord (나이트로드)",
    krJob: "4차 전직 나이트로드",
    icon: "assets/items/claw_reverse_lampion.png",
    kpis: [
      { label: "البداية الذهبية", val: "TT 20 (140%) → MW 19 (+10%)" },
      { label: "سر 120–136", val: "استمر في Squids/Newts لحد ما تظبط الـ SE!" },
      { label: "الهدف Lv.131+", val: "Oblivion 4 & Beyond Memory (☆)" }
    ],
    build: {
      statRule: "في المرحلة الرابعة، لو ناوي تلبس Reverse Lampion (Lv.120 — أعلى سلاح في اللعبة)، اعمل حسابك على 160 DEX إجمالي بالجير والـ MW! وبقية الـ AP كله LUK لأن Triple Throw بيتضاعف أثره مع الـ LUK ومع Maple Warrior 19.",
      allLukWarning: "تحذير 120–150 الواقعي (مذكور صراحة في 492 و 435): المرحلة دي من Lv.120 لـ 150 بتبقى صعبة شوية لو دخلت خرائط Oblivion 2 أو Dragon Nest بدري وانت لسه معكش Triple Throw 20 ومعكش Sharp Eyes (SE) في البارتي! لو لقيت نفسك بتضرب 4–6 ضربات، ارجع فوراً لـ Squids أو Newt ☆ أو Restoring Memory ☆!",
      skillRoutes: [
        {
          name: "نقطة الانطلاق المشتركة (Lv.120+ Base Build)",
          desc: "أفضل توزيعة في MapleLand 2.0 بناءً على حساب الكفاءة في مقالة 1612 و 435:",
          sequence: [
            { skill: "Triple Throw", sp: "1" },
            { skill: "Spirit Javelin", sp: "1 (توفير النجمات!)" },
            { skill: "Venom", sp: "1 (نقطة واحدة بتدي ضرر سم ممتاز!)" },
            { skill: "Triple Throw", sp: "20 (140% — وقف هنا مؤقتاً!)" },
            { skill: "Maple Warrior", sp: "19 (+10% Stats، بتوفر 11 SP!)" }
          ]
        },
        {
          name: "التفريعة بعد TT 20 + MW 19 (اختار حسب لعبك)",
          desc: "تكمل من بعد TT 20 & MW 19 على حسب هدفك حتى لفل 136+:",
          sequence: [
            { skill: "للسولو والتلفيل", sp: "Venom 20/30 → Spirit Javelin → Fake" },
            { skill: "للبارتي والـ 2.0 Farming", sp: "Fake 10 → Showdown 30 (6 وحوش!) → Spirit Javelin" },
            { skill: "للبوسات والضرر الأقصى", sp: "Spirit Javelin → Venom → Fake → Triple Throw 30" }
          ]
        }
      ],
      skillExplanations: [
        "ليه نوقف Triple Throw عند 20 (140%) ومش نجري على 30 (150%)؟ من 1–20 كل لفل بيزود +2%، من 21–30 بيزود +1% بس! ولما تاخد Sharp Eyes 30 في البارتي، الفرق الحقيقي بين TT 20 و TT 30 بيكون ~3% ضرر بس! فلو ميزوك محدود، فلوس كتاب TT 30 (من Horntail) استثمرها في Claw و Gloves ATT أحسن الأول!",
        "ليه Maple Warrior 19 ومش 20؟ لأن Lv.19 و Lv.20 الاتنين بيدوا +10% All Stats بالظبط والفرق بس 30 ثانية مدة (570 ث مقابل 600 ث) — فوقف عند 19 بتوفر 11 SP كاملة!",
        "تعديل 2.0 على Showdown: بقى يضرب 6 وحوش ويزود الـ EXP & Drop، بس افتكر إنه بيزوّد دفاع الوحش فاضرب بيه قبل الـ Last Hit مع Avenger!"
      ],
      patch20Alerts: [
        "في 2.0: وحوش Temple of Time بقى دمهم أعلى (+65% HP) والخرائط واسعة جداً وعايزة حركة سريعة (Flash Jump!). هنا الـ Night Lord المتظبّط في بارتي مع Sharp Eyes بيعتبر Tier A في الصدارة!",
        "تقدر لسه تستفيد من Monster Park Advanced (Dragon's Nest — 6.28M EXP/Run) من Lv.120 لحد Lv.129 يومياً!"
      ]
    },
    maps: {
      moveRuleSummary: "أول ما تتحول Lv.120 كمل Monster Park لـ 129، ولفّل في Squids / Newt Secured Zone (☆) / Restoring Memory (☆) لحد ما تفتح TT 20. لما تجيب TT 20 + Barتي SE، اطلع على Temple of Time: Road of Regrets 2–4 ثم Road to Oblivion 1–4 (و Beyond Memory ☆ عند 131+!).",
      huntingSpots: [
        {
          name: "Lv.120–129: Monster Park Advanced + Squids / Newt ☆ / Restoring Memory ☆",
          krName: "몬스터파크 고급(101~129) / 깊바협2 / 뉴트 보호구역(☆) / 부활하는 기억(☆)",
          levelRec: "Lv.120 – Lv.130",
          badge: "مرحلة التأقلم (آمن)",
          badgeType: "primary",
          render: "assets/maps/restoring_memory_render.png",
          minimap: "assets/maps/newt_zone_minimap.png",
          mobs: "Risel Squid, Jr. Newt, Nest Golem, Skelegon, Skelos",
          why: "أضمن مكان تكبر فيه TT 20 و MW 19 وتجيب Reverse Lampion / Red Craven قوي من غير ما تدخل Namdung/Oblivion بدري وتخسر بوشنات! خد بالك: في الـ Left Behind/Destroyed Nests، Minidungeon الـ 30 غرفة أحسن من الخرائط العادية.",
          moveSignal: "لو معاك TT 20 + طقم كويس + بارتي فيه Sharp Eyes، انطلق لـ Temple of Time!"
        },
        {
          name: "Lv.120–136: Temple of Time — Road of Regrets 2–4 & Road to Oblivion 1–2",
          krName: "시간의 신전: 후회의 길 2~4 / 망각의 길 1~2",
          levelRec: "Lv.120 – Lv.136",
          badge: "End-Game Temple of Time",
          badgeType: "party",
          render: "assets/maps/tot_oblivion_2_render.png",
          minimap: "assets/maps/tot_regrets_2_minimap.png",
          mobs: "Regret Guardian (113), Regret Chief (116 — Red Craven!), Oblivion Monk (121), Oblivion Priest (124 — Cape LUK 60%!)",
          why: "Oblivion 1 و 2 فيهم أعداد وحوش ضخمة جداً (أعلى Respawn) وضررهم أقل نسبياً من Oblivion 4! خصوصاً الدور الأول في Oblivion 2 مشهور للـ Night Lord لما يكون معاه Sharp Eyes! (تذكّر: استخدم الـ Hidden Portal اللي بينقل بين نص الدور 1 و 3 في الخرائط الكبيرة!).",
          moveSignal: "انتبه من ضربة الـ Guardian السحرية واسعة المدى لو معاك Buff Mule في الخريطة."
        },
        {
          name: "Lv.131–136+: Road to Oblivion 4 & Beyond Memory (☆ Minidungeon!)",
          krName: "망각의 길 4 / 기억이 닿지 않는 곳 (☆ 미니던전!)",
          levelRec: "Lv.131 – Lv.136+",
          badge: "أقوى خريطة Lv.131–136+",
          badgeType: "mini",
          render: "assets/maps/tot_oblivion_4_render.png",
          minimap: "assets/maps/tot_oblivion_4_minimap.png",
          mobs: "Chief Oblivion Guardian (Lv.131) — & Lyka Boss في Oblivion 5 (Chaos Scroll 60%!)",
          why: "نهاية الطريق من Lv.131 لحد Lv.136 وما بعدها! وبفضل تحديث 2.0 اتضاف لها Minidungeon خاصة اسمها Beyond Memory (기억이 닿지 않는 곳 ☆) بتدخلها من Oblivion 4 عشان تلعب بارتي أو تلفّل من غير زحمة خالص!",
          moveSignal: "في الخرائط دي Fake + Showdown (6 وحوش) + Flash Jump بيخلوا الـ Night Lord طيارة!"
        }
      ],
      minidungeons: [
        { name: "Beyond Memory (기억이 닿지 않는 곳 ☆)", entrance: "Road to Oblivion 4", level: "128 / 131", rooms: "Instance خاص", verdict: "المقر النهائي لـ Lv.131–136+ من غير منافسة!" }
      ]
    },
    travel: {
      overview: "ازاي تتحول 4th Job وتتنقل في Leafre و Temple of Time من Lv.120 لـ Lv.136:",
      worldMap: "assets/worldmaps/WorldMap090.png",
      worldMapCaption: "Temple of Time: Memory Lane 1–5 → Road of Regrets 1–4 → Road to Oblivion 1–5",
      routes: [
        {
          title: "طريق التحول الرابع (El Nath → Forest of the Priest → Mirgel/Tatamo)",
          steps: [
            "1) لازم تبدأ من El Nath Chief's Residence وتكلم Arec الأول (لو روحت Leafre علطول الكويست مش هتفتح!).",
            "2) سافر Leafre ← Valley of the Antelope (산양의 골짜기) ← اطلع الشجرة فوق يمين ادخل البوابة السرية لـ Forest of the Priest ← كلّم Hellin (헬린).",
            "3) الحل السريع: روح Ludibrium Eos Tower 44F اشترى Secret Spell Scroll من Mirgel بـ 10,000,000 ميزو ← ارجع Leafre بدّله عند Tatamo بـ Heroic Pentagon + Heroic Star ← رجعهم لـ Hellin!",
            "4) الحل المجاني (لو معاك بارتي): Manon في Blue Kentaurus Area → Manon's Forest، و Griffey في Battlefield of Fire & Darkness → Griffey's Forest."
          ]
        },
        {
          title: "اختصار الحركة جوه خرائط Temple of Time الكبيرة",
          steps: [
            "خرائط Temple of Time كلها 4 أدوار وواسعة جداً — استخدم الـ Hidden Portals الموجودة في نص الدور 1 و 3 عشان تتنقل فوراً، واضرب Flash Jump عشان تحافظ على الـ Spawn!",
            "اتأكد إنك مخلص كويستات الـ 999 لكل خريطة قبل ما تحاول تدخل Oblivion 4 أو تستعمل Tele Rock."
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.120–136، أولوية الصرف هي: (1) Triple Throw 20 Book ← (2) Red Craven / Reverse Lampion قوي وقفازات +10 ATT فأكتر ← (3) Targa/Scarlion Hat أو Zakum ← (4) Triple Throw 30 و Hwabi لما باقي الجير يكتمل!",
      items: [
        { slot: "Claw Lv.100–120", name: "Red Craven → Reverse Lampion (160 DEX)", icon: "assets/items/claw_reverse_lampion.png", desc: "Reverse Lampion هو سلاح الـ End-Game (محتاج 160 DEX)، وقبله Red Craven +ATT عالي." },
        { slot: "Stars", name: "Ilbi (+25) → Hwabi (+27 ATT)", icon: "assets/items/star_hwabi.png", desc: "Spirit Javelin Lv.1 بيخليك تشيل نجمات أقل، و Hwabi للـ End-Game بعد TT 20." },
        { slot: "Hat", name: "Targa Hat (LUK) / Canal Hood (100)", icon: "assets/items/hat_targa.png", desc: "Targa/Scarlion أقوى خوذة لـ Lv.90–136+، والبديل Canal Hood من Skelegon/Oblivion." },
        { slot: "Gloves & Shoes", name: "Work Gloves / Dark Anelin + Gatina Boots", icon: "assets/items/shoes_katina.png", desc: "Gatina Boots (Lv.100) + قفازات ATT عالية." },
        { slot: "Cape & Scrolls", name: "Pink Adventurer Cape + Mastery Books", icon: "assets/items/cape_pink_adv.png", desc: "لازم دايماً تعمل حساب ضريبة 5% في 거래소 لما تبيع وتشتري كتب المهارات." }
      ]
    },
    questIds: ["q-4th-job-nightlord", "q-4th-skillbooks"]
  }
];
