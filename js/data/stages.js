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
      bestRouteId: "rt-0-amherst",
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
          routeId: "rt-0-amherst",
          name: "حقول Amherst وطريق الميناء لـ Southperry",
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
          why: "أسهل وحوش بدون أي خطورة وبتديك EXP سريع للوصول للفل 10 وانت بتتحرك دايماً ناحية اليمين في اتجاه الميناء.",
          moveSignal: "أول ما تشوف إنك بقيت Lv.10 والـ DEX = 25، اقف من الفارمينج واطلع على ميناء Southperry فوراً!"
        }
      ],
      minidungeons: []
    },
    travel: {
      relevantTowns: ["amherst", "lith", "kerning"],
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
          id: "rt-0-amherst",
          title: "الطريق بالتفصيل: من بداية اللعبة (Mushroom Town) ← حقول Amherst ← ميناء Southperry ← مدينة Kerning City",
          summaryTime: "🚩 تبدأ منين؟ أول ما تنزل اللعبة في Mushroom Town | 🎯 رايح فين؟ حقول التلفيل Lv.1–10 ثم الميناء ثم مدينة Kerning City للتحول الأول",
          steps: [
            {
              fromKr: "버섯마을 (البداية)", fromEn: "Mushroom Town → Snail Field",
              fromMinimap: "assets/maps/maple_amherst_minimap.png",
              toMinimap: "assets/maps/maple_southperry_minimap.png",
              fromPortal: { w: 175, h: 66, x: 152, y: 49, label: "أقصى اليمين ↓" },
              portalHint: "امشي أقصى اليمين واضغط (↑)",
              toKr: "암허스트 (قرية Amherst)", toEn: "Amherst",
              npcImg: "assets/npcs/heena.png", npcName: "Heena (히나) في أول خريطة",
              text: "📍 مكانك الحالي: بداية اللعبة قدام البنت Heena. ◀ 1) خلّص كلامها وامشي ناحية اليمين خالص (أقصى يمين الشاشة تحت) عند الدائرة المضيئة واضغط سهم لفوق (↑). 2) هتدخل حقول الحلزون — افضل ماشي دايماً ناحية اليمين واضرب الحلزونات لحد ما توصل قرية Amherst وهدفك توصل لفل 10 (معاك DEX 25)."
            },
            {
              fromKr: "암허스트 (Amherst)", fromEn: "Amherst → Southperry",
              fromMinimap: "assets/maps/maple_amherst_minimap.png",
              toMinimap: "assets/maps/maple_southperry_minimap.png",
              fromPortal: { w: 175, h: 66, x: 152, y: 49, label: "أقصى اليمين تحت ↑" },
              portalHint: "أقصى اليمين تحت ← كمل يمين للميناء",
              toKr: "사우스페리 (الميناء)", toEn: "Southperry",
              npcImg: "assets/npcs/shanks.png", npcName: "الكابتن Shanks يمين الميناء",
              text: "📍 مكانك الحالي: جوه قرية Amherst. ◀ 1) انزل للأرض تحت وامشي لأقصى اليمين خالص (عند البوابة المحددة بالدائرة الحمراء على الـ Minimap واضغط ↑). 2) كمل ماشي ناحية اليمين في الخريطتين الجايين واضرب Red Snail لحد ما توصل ميناء Southperry (هتلاقي البحر وسفينة كبيرة على يمين الميناء). 3) لما تبقى Lv.10 + DEX 25 كلّم القبطان Shanks (على المنصة اليمين عند السفينة) واختار Victoria Island (리스항구)."
            },
            {
              fromKr: "리스항구 (Lith Harbor)", fromEn: "Lith Harbor → Kerning City",
              fromMinimap: "assets/maps/lith_harbor_minimap.png",
              toMinimap: "assets/maps/kerning_city_minimap.png",
              fromPortal: { w: 398, h: 128, x: 228, y: 52, label: "التاكسي في النص ↑ (أو بوابة أقصى اليمين 384,102)" },
              toPortal: { w: 344, h: 125, x: 249, y: 87, label: "مقر الحرامية يمين تحت ↑" },
              portalHint: "التاكسي في وسط المدينة (أو بوابة أقصى اليمين تحت للمشي)",
              toKr: "커닝시티 (Kerning City)", toEn: "Kerning City",
              npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (في نص Lith Harbor X=228)",
              extraNpcs: [
                { img: "assets/npcs/npc_mina.png", name: "Mina (بياعة المانا والبوشن يمين تحت X=321)", note: "في Lith Dept Store" },
                { img: "assets/npcs/npc_dr_faymus.png", name: "Dr. Faymus (صيدلية Kerning X=224)", note: "بيشحن النجمات ويبيع مانا!" }
              ],
              text: "📍 مكانك الحالي: نزلت من السفينة في ميناء Lith Harbor! ◀ الطريقة السريعة: اطلع المنصة الوسطانية في نص المدينة بالظبط هتلاقي التاكسي الأصفر (Regular Cab — عليه العلامة الحمراء فوق عند X=228) كلّمه واختار Kerning City (커닝시티) — للمبتدئين التاكسي رخيص جداً (خصم 90%) وبيوصّلك في ثانية! ◀ لما توصل Kerning: لو احتجت بوشن دم أو مانا أو شحن نجمات أدخل الصيدلية (Kerning Pharmacy في النص يمين عند X=224 عند Dr. Faymus)، ومقر التحول الأول يمين تحت (X=249) والتاكسي يمين تحت (X=273). ◀ لو عايز تمشي من Lith ببلاش: امشي في Lith أقصى اليمين تحت (X=384) ← 3-Way Road ← أقصى الشمال فوق للوصول لـ Kerning City."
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
      bestRouteId: "rt-1-sahel",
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
          routeId: "rt-1-hen-pig",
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
          routeId: "rt-1-caution",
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
          routeId: "rt-1-sahel",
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
          routeId: "rt-1-ant",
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
      relevantTowns: ["kerning", "henesys", "ellinia", "sleepywood", "ariant"],
      overview: "هنا الشرح المفصل خطوة بخطوة لكل خريطة في المرحلة الأولى — تبدأ منين، مكان التاكسي وبيّاع المانا والشحن بالظبط في كل مدينة، وعلامات البوابات مرسومة على الـ Minimap:",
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
            { num: 1, x: 96, y: 184, kr: "커닝시티", en: "Kerning City (التحول + أقصى الشمال تحت للـ Construction)", color: "#a855f7", dx: -10, dy: -28 },
            { num: 2, x: 119, y: 221, kr: "추락주의", en: "Caution Falling (Lv.15–23)", color: "#a855f7", dx: -25, dy: 28 },
            { num: 3, x: 292, y: 377, kr: "헤네시스", en: "Henesys (HHG1 أقصى الشمال / Pig Farm ☆ يمين)", color: "#f59e0b", dx: -40, dy: 30 },
            { num: 4, x: 273, y: 261, kr: "슬리피우드/개미굴", en: "Sleepywood / Ant Tunnel (VIP تاكسي 10k)", color: "#10b981", dx: 10, dy: -26 },
            { num: 5, x: 444, y: 255, kr: "엘리니아", en: "Ellinia (التاكسي في النص)", color: "#38bdf8", dx: -15, dy: -24 },
            { num: 6, x: 506, y: 224, kr: "엘리니아 정거장", en: "Ellinia Station (يمين فوق للسفينة لـ Orbis!)", color: "#38bdf8", dx: 10, dy: -28 }
          ]
        },
        {
          title: "خريطة 2: الطريق لـ Sahel 2 (مقر تلفيل Lv.20–30 بعد النزول في Ariant)",
          subtitle: "تنزل من سفينة Orbis في Ariant ← تخرج من بوابة أقصى اليمين تحت (اسمها North Entrance لكن مكانها يمين!) ← كمل يمين لحد Sahel 2!",
          image: "assets/worldmaps/WorldMap070.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[133, 237], [162, 275], [99, 193], [134, 160], [189, 165], [245, 168], [284, 139], [322, 106], [368, 97]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (اخرج من أقصى اليمين تحت!)", color: "#f59e0b", dx: -5, dy: 30 },
            { num: 2, x: 99, y: 193, kr: "아리안트 북쪽 입구", en: "Outside Ariant Gate (تمشي يمين على طول)", color: "#38bdf8", dx: 0, dy: -25 },
            { num: 3, x: 245, y: 168, kr: "붉은 모래 사막", en: "Red Sand Desert (كمل يمين كل بوابة)", color: "#a855f7", dx: 0, dy: 25 },
            { num: 4, x: 368, y: 97, kr: "사헬지대 2", en: "Sahel 2 + Hill of Sandstorms ☆ (في النص فوق)", color: "#10b981", dx: 0, dy: -26 }
          ]
        }
      ],
      routes: [
        {
          id: "rt-1-hen-pig",
          title: "1. الطريق إلى ساحات Henesys (HHG1) ومزرعة الخنازير (Pig Farm ☆) — Lv.10–18",
          summaryTime: "🚩 تبدأ منين؟ مدينة Kerning City (بعد التحول Rogue) | 🎯 رايح فين؟ ساحات Henesys HHG1 أو مزرعة الخنازير Pig Farm ☆ (30 غرفة)",
          steps: [
            {
              fromKr: "커닝시티", fromEn: "Kerning City → Henesys",
              fromMinimap: "assets/maps/kerning_city_minimap.png",
              toMinimap: "assets/maps/henesys_minimap.png",
              toPortal: { w: 465, h: 86, x: 9, y: 58, label: "HHG1 أقصى الشمال ↓" },
              portalHint: "كـلّـم التاكسي الأصفر في نص Kerning ← اختار Henesys",
              toKr: "헤네시스 (사냥터 1)", toEn: "Henesys & HHG1",
              npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (في Kerning يمين تحت X=273 ← يوصلك Henesys أقصى الشمال X=76)",
              extraNpcs: [
                { img: "assets/npcs/npc_dr_faymus.png", name: "Dr. Faymus (صيدلية Kerning X=224)", note: "بوشن وشحن نجمات" },
                { img: "assets/npcs/npc_luna.png", name: "Luna (متجر Henesys Market X=256)", note: "مانا و HP في Henesys" }
              ],
              text: "📍 مكانك الحالي: مدينة Kerning City. ◀ 1) قبل ما تتحرك لو نجماتك فاضية أو عايز مانا وHP، ادخل الصيدلية عند Dr. Faymus (فوق يمين مقر البار X=224). بعدها امشي «يمين تحت في الشارع (X=273)» واضغط على التاكسي الأصفر (Regular Cab) واختار Henesys (헤네시스). 2) التاكسي هينزلك في أقصى شمال Henesys (عند X=76)! لو عايز HHG1 امشي علطول لأقصى الشمال تحت (X=9) واضغط (↑). ولو عايز تشتري مانا في Henesys ادخل باب Henesys Market في النص تحت (X=256 ← Dept Store عند Luna)!"
            },
            {
              fromKr: "헤네시스 → 동쪽 풀숲", fromEn: "Henesys → East Grass → Pig Farm ☆",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/pig_beach_minimap.png",
              fromPortal: { w: 465, h: 86, x: 436, y: 70, label: "أقصى اليمين تحت ↑" },
              portalHint: "من Henesys أقصى اليمين تحت ← كمل خريطتين يمين ← اطلع في النص فوق لبوابة ☆",
              toKr: "돼지 농장 (☆)", toEn: "Henesys Pig Farm ☆",
              text: "📍 مكانك الحالي: جوه مدينة Henesys (وعايز تروح مزرعة الخنازير ☆ لو HHG1 زحمة). ◀ 1) امشي في Henesys على الأرض تحت لأقصى اليمين خالص (عند البوابة X=436 المحددة بالأحمر) واضغط (↑) ← تخرج على East Hill. 2) كمل كمان لأقصى اليمين تحت واضغط (↑) ← توصل خريطة The Rain-Forest East of Henesys (헤네시스 동쪽 풀숲). 3) نط على المنصات لفوق في النص بالظبط تلاقي البوابة المضيئة عليها ☆ (عند وسط الـ Minimap فوق) — اضغط (↑) تدخل Pig Farm (30 غرفة خاصة ليك لوحدك)!"
            }
          ]
        },
        {
          id: "rt-1-caution",
          title: "2. الطريق إلى خريطة المنصات فوق Kerning (Caution Falling Down 추락주의) — Lv.15–23",
          summaryTime: "🚩 تبدأ منين؟ وسط مدينة Kerning City | 🎯 رايح فين؟ Construction Site ثم البوابة السرية شمال فوق إلى Caution Falling Down (추락주의)",
          steps: [
            {
              fromKr: "커닝시티", fromEn: "Kerning City → Construction Site",
              fromMinimap: "assets/maps/kerning_city_minimap.png",
              toMinimap: "assets/maps/kerning_construction_minimap.png",
              fromPortal: { w: 344, h: 125, x: 19, y: 87, label: "أقصى الشمال تحت ↑ (Construction)" },
              toPortal: { w: 291, h: 138, x: 74, y: 26, label: "بوابة Caution شمال فوق ↑" },
              portalHint: "امشي في Kerning أقصى الشمال تحت (يدك الشمال تحت) ← اطلع المنصات شمال فوق!",
              toKr: "공사장 → 추락주의", toEn: "Construction Site → Caution Falling Down",
              npcImg: "assets/npcs/npc_dr_faymus.png", npcName: "Dr. Faymus (صيدلية Kerning X=224)",
              extraNpcs: [
                { img: "assets/npcs/regular_cab.png", name: "Regular Cab (يمين تحت X=273)", note: "تاكسي Kerning" },
                { img: "assets/npcs/npc_mr_hong.png", name: "Mr. Hong (أقصى الشمال تحت X=51)", note: "المخزن (Storage)" }
              ],
              text: "📍 مكانك الحالي: وسط مدينة Kerning City (لو عايز بوشن أو تشحن نجمات عدّي على صيدلية Dr. Faymus X=224 الأول!). ◀ 1) امشي ناحية الشمال خالص على الأرض تحت (هتعدي على المخزن Mr. Hong X=51 لحد آخر الشارع عند X=19 المحدد بالأحمر على الـ Minimap) — هتلاقي بوابة مضيئة واضغط (↑) تدخل Construction Site (커닝시티 공사장). 2) جوه Construction Site اطلع المنصات لفوق واتجه ناحية الشمال فوق (تحت الدائرة الحمراء التانية X=74, Y=26 — عند يافطة المثلث الأصفر Caution) واضغط (↑) تدخل Caution Falling Down (추락주의)!"
            },
            {
              fromKr: "추락주의", fromEn: "Caution Falling Down (وصلت!)",
              fromMinimap: "assets/maps/caution_falling_minimap.png",
              toMinimap: "assets/maps/caution_falling_minimap.png",
              fromPortal: { w: 88, h: 79, x: 76, y: 9, label: "مخرج الرجوع فوق يمين" },
              portalHint: "اقف على المنصات الوسطانية واضرب Octopus تحتك",
              toKr: "추락주의 (أرض التلفيل)", toEn: "Safe Platforms Shooting!",
              text: "📍 مكانك الحالي: وصلت جوه Caution Falling Down! ◀ المنصات الوسطانية والعالية بتسمحلك تضرب الـ Octopus والـ Blue Mushroom تحتك بالـ Lucky Seven بأمان تام. ولما تحب ترجع Kerning City اطلع أعلى منصة أقصى اليمين فوق (X=76, Y=9) واضغط (↑)."
            }
          ]
        },
        {
          id: "rt-1-sahel",
          title: "3. الطريق بالتفصيل إلى صحراء Sahel 2 و تل العواصف (☆) — Lv.20–30 (الأهم!)",
          summaryTime: "🚩 تبدأ منين؟ مدينة Henesys أو Kerning City | 🎯 رايح فين؟ Ellinia ← سفينة Orbis ← سفينة Ariant ← صحراء Sahel 2 و Minidungeon ☆",
          steps: [
            {
              fromKr: "헤네시스 / 커닝시티", fromEn: "Henesys أو Kerning → Ellinia",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/ellinia_minimap.png",
              toPortal: { w: 179, h: 321, x: 131, y: 99, label: "الرصيف يمين فوق ↑" },
              portalHint: "التاكسي الأصفر ← اختر Ellinia ← اطلع يمين فوق",
              toKr: "엘리니아 정거장", toEn: "Ellinia → Ellinia Station",
              npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (التاكسي في النص)",
              text: "📍 مكانك الحالي: في Henesys أو Kerning City. ◀ 1) كلم التاكسي الأصفر في نص المدينة واختار Ellinia (엘리니아). 2) أول ما تنزل Ellinia اطلع لفوق عن طريق السلالم/المنصات وامشي ناحية اليمين في الجزء اللي فوق (عند العلامة الحمراء X=131, Y=99) وادخل البوابة المضيئة تدخل رصيف المحطة (Ellinia Station)."
            },
            {
              fromKr: "엘리니아 정거장", fromEn: "Ellinia Station → Orbis Ship",
              fromMinimap: "assets/maps/ellinia_station_minimap.png",
              toMinimap: "assets/maps/orbis_station_minimap.png",
              portalHint: "تذكرة <To Orbis> + استخبى في الـ Cabin!",
              toKr: "오르비스 정거장", toEn: "Orbis Station",
              npcImg: "assets/mobs/crimson_balrog.png", npcName: "تحذير السفينة: ادخل الـ Cabin!",
              text: "📍 مكانك الحالي: رصيف Ellinia Station. ◀ 1) اشترِ تذكرة <To Orbis / 오르비스행> من الموظف اللي في المحطة واستنى السفينة تيجي وكلّم البواب تدخل. 2) تحذير مهم جداً للمبتدئ: أول ما السفينة تتحرك في السماء انزل الباب اللي في نص السفينة (الـ Cabin المقفول) واقعد جواه لحد ما توصل عشان وحوش Crimson Balrog متقتلكش على السطح!"
            },
            {
              fromKr: "오르비스 정거장", fromEn: "Orbis Station → Ariant Ship",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/ariant_minimap.png",
              toPortal: { w: 367, h: 57, x: 302, y: 39, label: "بوابة الصحراء أقصى اليمين تحت ↑" },
              portalHint: "رصيف <아리안트행 / To Ariant> جوه نفس المحطة",
              toKr: "아리안트", toEn: "Ariant City",
              text: "📍 مكانك الحالي: نزلت في Orbis Station (محطة السفر المركزية). ◀ متخرجش من المحطة للمدينة! خليك جوه ودور على الرصيف التاني المكتوب عليه <To Ariant / 아리안트행> ← اشترِ التذكرة وادخل السفينة (الرحلة آمنة وسريعة لمدينة الصحراء Ariant)."
            },
            {
              fromKr: "아리안트 → 사헬지대 2", fromEn: "Ariant (أقصى اليمين تحت!) → Sahel 2 ☆",
              fromMinimap: "assets/maps/ariant_minimap.png",
              toMinimap: "assets/maps/sahel_2_minimap.png",
              fromPortal: { w: 367, h: 57, x: 302, y: 39, label: "أقصى اليمين تحت ↑ (مخرج الصحراء!)" },
              toPortal: { w: 124, h: 77, x: 59, y: 20, label: "بوابة ☆ في النص فوق ↑" },
              portalHint: "أقصى اليمين تحت في Ariant ← ثم كمل يمين لحد Sahel 3 ← أقصى اليمين تحت توصل Sahel 2!",
              toKr: "사헬지대 2 (모래바람 부는 언덕 ☆)", toEn: "Sahel 2 & Hill of Sandstorms ☆",
              npcImg: "assets/npcs/npc_sagat.png", npcName: "SagaT (بياع المانا والدم بره يمين Ariant X=290!)",
              extraNpcs: [
                { img: "assets/npcs/npc_ahmad.png", name: "Ahmad (المخزن أقصى الشمال X=42)", note: "تخزين الأغراض في Ariant" }
              ],
              text: "📍 مكانك الحالي: مدينة الصحراء Ariant (ركز هنا عشان اسم البوابة خادع!). ◀ 1) امشي في Ariant لأقصى اليمين تحت (يدك اليمين بعد القصر) — وانت خارج هتلاقي قدامك مباشرة بياع المانا والدم «SagaT (X=290)» تقدر تشتري منه HP/MP وتشحن نجماتك من غير ما تدخل أي باب! 2) بعديه بكام خطوة عند الحارس (X=302, Y=39 — اسمه North Entrance لكن مكانه يمين المدينة!) اضغط (↑) تخرج للصحراء. 3) كمل كل بوابة أقصى اليمين لحد Sahel 3 ← أقصى اليمين تحت توصل Sahel 2! 4) جوه Sahel 2 نط لفوق في نص الخريطة (X=59, Y=20) تلاقي بوابة ☆ الخاصة بـ 35 أوضة لوحدك!"
            }
          ]
        },
        {
          id: "rt-1-ant",
          title: "4. الطريق إلى كهف النمل Ant Tunnel 1·2 (بديل بارتي Lv.21–30 فقط)",
          summaryTime: "🚩 تبدأ منين؟ مدينة Ellinia أو Lith Harbor | 🎯 رايح فين؟ Ant Tunnel Park ← Ant Tunnel 1 ← Ant Tunnel 2",
          screenshot: "assets/blog/1160_1.jpg",
          screenshotCaption: "الفرق بين التاكسي الأسود VIP بـ 10,000 ميزو والمشي 9 خرائط جوه Sleepywood",
          steps: [
            {
              fromKr: "리스항구 / 엘리니아", fromEn: "Lith Harbor أو Ellinia (VIP Cab)",
              fromMinimap: "assets/maps/lith_harbor_minimap.png",
              toMinimap: "assets/maps/ant_park_minimap.png",
              fromPortal: { w: 398, h: 128, x: 178, y: 57, label: "VIP Cab الأسود شمال الوسط" },
              toPortal: { w: 244, h: 187, x: 20, y: 82, label: "بوابة Ant Tunnel II أقصى الشمال" },
              portalHint: "VIP Cab الأسود بـ 10k ← ينزلك في Ant Tunnel Park!",
              toKr: "개미굴 광장 → 개미굴 1·2", toEn: "Ant Tunnel Park & 1/2",
              npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab (الأسود بـ 10k: Lith X=178 · Ellinia يمين فوق X=126)",
              extraNpcs: [
                { img: "assets/npcs/npc_mobile_store.png", name: "24 Hr Mobile Store (عربة البوشن جوه Ant Tunnel Park!)", note: "بوشن وشحن نجمات جوه الكهف" },
                { img: "assets/npcs/npc_mr_oh.png", name: "Mr. Oh (المخزن في Sleepywood X=59)", note: "واقف بره شمال تحت" }
              ],
              text: "📍 مكانك الحالي: Ellinia (واقف يمين فوق X=126 قرب المحطة) أو Lith Harbor (واقف شمال وسط الشارع X=178). ◀ 1) كلم التاكسي الأسود (VIP Cab) وادفع 10,000 ميزو هينزلك جوه Ant Tunnel Park (개미굴 광장) وسط الكهف! 2) ميزة رهيبة جوه Ant Tunnel Park: هتلاقي قدامك عربة الأكل (24 Hr Mobile Store) تبيعلك بوشن دم ومانا وتشحن النجمات من غير ما تطلع للمدينة! 3) بوابة Ant Tunnel II في أقصى الشمال فوق شوية (X=20, Y=82)."
            },
            {
              fromKr: "슬리피우드", fromEn: "Sleepywood (لو جاي مشي ببلاش)",
              fromMinimap: "assets/maps/sleepywood_minimap.png",
              toMinimap: "assets/maps/ant_tunnel_1_minimap.png",
              fromPortal: { w: 196, h: 102, x: 142, y: 85, label: "بوابة يمين تحت ↑" },
              toPortal: { w: 205, h: 172, x: 194, y: 131, label: "كمّل أقصى اليمين تحت ← 2" },
              portalHint: "أقصى اليمين تحت في Sleepywood",
              toKr: "개미굴 1 → 2", toEn: "Ant Tunnel 1 → 2",
              text: "📍 مكانك الحالي: لو جاي مشي ووصلت مدينة Sleepywood (مركز الجزيرة). ◀ امشي في Sleepywood ناحية اليمين تحت (عند العلامة الحمراء X=142, Y=85) واضغط (↑) ← تدخل Ant Tunnel I. ولو عايز Ant Tunnel II كمل جوه Ant Tunnel I لأقصى اليمين تحت (X=194, Y=131)."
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
      bestRouteId: "rt-2-eos94",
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
          routeId: "rt-2-eos94",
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
          routeId: "rt-2-pathtime",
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
      relevantTowns: ["orbis", "ludibrium"],
      overview: "التنقل في المرحلة التانية بسيط جداً: من Orbis تركب القطار لـ Ludibrium ← جوه Ludibrium: عشان برج Eos (94F) امشي أقصى الشمال تحت، وعشان Path of Time (1·4) ادخل البرج اللي في النص تحت — ومرفق تحت مكان صيدلية المانا والتاكسي!",
      annotatedMaps: [
        {
          title: "خريطة 1: مدينة Ludibrium وبرج Eos Tower وممر الزمن (Path of Time)",
          subtitle: "عشان برج Eos 94F اتجه أقصى الشمال تحت (يدك الشمال)، وعشان Path of Time 1·4 انزل من نص المدينة لتحت!",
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
            { num: 3, x: 96, y: 127, kr: "에오스 탑 100층", en: "Eos 100F (أقصى الشمال تحت)", color: "#10b981", dx: 20, dy: -22 },
            { num: 4, x: 97, y: 184, kr: "에오스 탑 94층 / 76~90층", en: "Eos 94F & Bunny ☆ (Lv.30–40)", color: "#10b981", dx: 70, dy: 0 },
            { num: 5, x: 99, y: 239, kr: "에오스 탑 44층", en: "Eos 44F (Mirgel سكرول 34k/69k!)", color: "#a855f7", dx: 70, dy: 0 },
            { num: 6, x: 319, y: 267, kr: "시간의 갈림길", en: "Crossroad of Time (يسار 1 / يمين 4)", color: "#38bdf8", dx: 0, dy: 28 },
            { num: 7, x: 214, y: 254, kr: "시간의 길 1 · 4", en: "Path of Time 1 & 4 (Lv.40–52)", color: "#38bdf8", dx: -50, dy: 28 }
          ]
        }
      ],
      routes: [
        {
          id: "rt-2-eos94",
          title: "1. الطريق بالتفصيل إلى برج Eos الدور 94 والأرانب الخاصة (76~90F ☆) — Lv.30–40",
          summaryTime: "🚩 تبدأ منين؟ محطة Orbis Station (أو وسط Ludibrium) | 🎯 رايح فين؟ أقصى شمال Ludibrium ← برج Eos 100F ← النزول لحد 94F أو 76~90F ☆",
          steps: [
            {
              fromKr: "오르비스 정거장", fromEn: "Orbis Station → Ludibrium",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/ludibrium_minimap.png",
              toPortal: { w: 403, h: 101, x: 10, y: 85, label: "باب Eos أقصى الشمال تحت ↑" },
              portalHint: "رصيف <루디브리엄행 / To Ludibrium>",
              toKr: "루디브리엄", toEn: "Ludibrium Village",
              text: "📍 مكانك الحالي: داخل Orbis Station (أو في مدينة Orbis وطلعّت أقصى اليمين فوق للمحطة). ◀ روح للرصيف المكتوب عليه <To Ludibrium / 루디브리엄행> ← اشترِ التذكرة وادخل السفينة/القطار (الرحلة أمان وبدون بالروج) عشان تنزل في مدينة الألعاب Ludibrium."
            },
            {
              fromKr: "루디브리엄", fromEn: "Ludibrium → Eos Tower 100F → 94F",
              fromMinimap: "assets/maps/ludibrium_minimap.png",
              toMinimap: "assets/maps/eos_100_minimap.png",
              fromPortal: { w: 403, h: 101, x: 10, y: 85, label: "باب البرج أقصى الشمال تحت ↑" },
              toPortal: { w: 68, h: 165, x: 31, y: 156, label: "البوابات تحت للنزول ↓" },
              portalHint: "امشي في Ludibrium لأقصى الشمال تحت ← ادخل البرج وانزل 6 أدوار بالبوابات تحت!",
              toKr: "에오스 탑 94층 / 76~90층 ☆", toEn: "Eos 94F & Drumming Bunny ☆",
              npcImg: "assets/npcs/npc_misky.png", npcName: "Misky (صيدلية Ludibrium يمين فوق X=287)",
              extraNpcs: [
                { img: "assets/npcs/danger_taxi.png", name: "Danger Zone Taxi (شمال تحت X=108)", note: "واقف جنب برج Eos" },
                { img: "assets/npcs/npc_seppy.png", name: "Seppy (المخزن يمين تحت X=265)", note: "تخزين الأغراض في Ludi" }
              ],
              text: "📍 مكانك الحالي: مدينة Ludibrium (لو احتجت مانا وبوشن وشحن نجمات اطلع يمين فوق لباب الصيدلية X=287 عند «Misky»، والمخزن عند Seppy X=265). ◀ 1) امشي ناحية الشمال خالص على الأرض تحت (هتعدي جنب التاكسي Danger Taxi X=108 لحد آخر الخريطة تحت عند X=10) وادخل البوابة المضيئة ← تلاقي نفسك في برج Eos 100F. 2) انزل تحت خالص لصف البوابات اللي في أرضية الدور ← وهكذا انزل 6 أدوار تحت لحد ما تقرأ فوق اسم الدور 94층 (Black Ratz)، أو انزل لحد 76F~90F لبوابات ☆ الأرانب الخاصة!"
            }
          ]
        },
        {
          id: "rt-2-pathtime",
          title: "2. الطريق بالتفصيل إلى ممرات الزمن Path of Time 1·4 أو Orbis Cloud Park IV·VI — Lv.40–52",
          summaryTime: "🚩 تبدأ منين؟ وسط مدينة Ludibrium (أو وسط Orbis للبديل) | 🎯 رايح فين؟ مدخل برج الساعة في النص تحت ← Crossroad of Time ← Path of Time 1 & 4",
          steps: [
            {
              fromKr: "루디브리엄 (중앙 탑)", fromEn: "Ludibrium Clocktower → Path of Time 1 & 4",
              fromMinimap: "assets/maps/ludibrium_minimap.png",
              toMinimap: "assets/maps/time_path_1_minimap.png",
              fromPortal: { w: 403, h: 101, x: 222, y: 80, label: "برج الساعة في النص تحت ↑" },
              toPortal: { w: 116, h: 88, x: 108, y: 12, label: "أقصى اليمين فوق ← 2 و 4" },
              portalHint: "في نص Ludibrium تحت ← انزل للمفترق ← الشمال Path 1 | اليمين Path 4",
              toKr: "시간의 길 1 · 4", toEn: "Path of Time 1 & 4 (Chronos)",
              text: "📍 مكانك الحالي: مدينة Ludibrium. ◀ 1) روح في نص المدينة بالظبط تحت برج الساعة (عند العلامة الحمراء X=222 على الـ Minimap) وانزل من البوابة لتحت ← تدخل Terrace Hall. 2) افضل انزل عبر البوابات اللي تحت أو يمين تحت: Sky Terrace ← Cloud Terrace ← Toy Factory Main Process 1 & 2 ← Crossroad of Time (시간의 갈림길). 3) في Crossroad of Time: البوابة اللي على «الشمال» في النص تدخلك Path of Time 1 & 2 (Platoon Chronos — GFA 60%)، والبوابة اللي على «أقصى اليمين تحت» تدخلك Path of Time 3 & 4 (Master Chronos)."
            },
            {
              fromKr: "오르비스 (대안 맵)", fromEn: "Orbis Town → Cloud Park IV & VI (البديل)",
              fromMinimap: "assets/maps/orbis_minimap.png",
              toMinimap: "assets/maps/cloud_park_4_minimap.png",
              fromPortal: { w: 331, h: 146, x: 312, y: 98, label: "مخرج Cloud Park أقصى اليمين ↑" },
              portalHint: "من وسط Orbis امشي أقصى اليمين ← كمل عبر السحاب",
              toKr: "구름공원 4 · 6", toEn: "Orbis Cloud Park IV & VI (Pixies)",
              text: "📍 مكانك الحالي: لو في مدينة Orbis وعايز بديل هادي عن Ludi: ◀ امشي في وسط Orbis لأقصى اليمين عند البوابة الوسطى (X=312, Y=98) واضغط (↑) ← تدخل Cloud Park 1 ← كمل يمين/فوق عبر Cloud Park 2 & 3 و Stairway to the Sky لحد Cloud Park IV (Lunar Pixie) أو VI (Luster Pixie)!"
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
      mapKr: "커닝시티 공사장 꼭대기 ← قاعة الاختبار",
      prereq: "Lv.30 + كل نقط الـ SP بتاعة الـ Rogue متصرفة (المتبقي = 0!)",
      steps: [
        "1) تأكد إن باقي الـ SP بتاعك = 0. انزل مقر البار يمين تحت في Kerning City وكلم Dark Lord هيديك خطاب التوصية.",
        "2) اخرج من Kerning City من البوابة اللي في «أقصى الشمال تحت (يدك الشمال آخر الشارع)» تدخل Construction Site ← اطلع الحبال والمنصات لفوق خالص عند أعلى قمة في الخريطة (هتلاقي NPC مدرّب الحرامية واقف فوق!).",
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
      bestRouteId: "rt-3-magatia",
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
          routeId: "rt-3-magatia",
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
          routeId: "rt-3-rednose",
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
          routeId: "rt-3-golem-deadtrees",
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
      relevantTowns: ["ariant", "magatia", "herb-town", "sleepywood", "el-nath"],
      overview: "هنا طريق كل خريطة في المرحلة التالتة بالظبط: معامل Magatia (ومكان Jerry بتاع المانا بره في الشارع!)، كهوف القراصنة Red-Nose في Herb Town (مع Lan Ming والدولفين)، وقلعة الـ Golem ☆ / Dead Trees:",
      annotatedMaps: [
        {
          title: "خريطة 1: من صحراء Ariant ← Camel Cab ← Magatia والمعامل (C-2 و 201 و 202)",
          subtitle: "Magatia في أقصى اليمين فوق في خريطة العالم — أول ما تدخل المدينة: المبنى اللي عاليمين Alcadno (C-1/C-2) والمبنى اللي أقصى الشمال Zenumist (201/202)",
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
            { num: 3, x: 530, y: 280, kr: "알카드노 C-2", en: "Lab C-2 (المبنى اليمين!)", color: "#10b981", dx: 15, dy: -24 },
            { num: 4, x: 390, y: 384, kr: "제뉴미스트 201호", en: "Lab 201 (المبنى اللي أقصى الشمال!)", color: "#38bdf8", dx: -50, dy: -22 },
            { num: 5, x: 438, y: 424, kr: "제뉴미스트 202호", en: "Lab 202 (نفس الدور التاني)", color: "#38bdf8", dx: 55, dy: 16 }
          ]
        },
        {
          title: "خريطة 2: Mu Lung و Herb Town ← كهوف القراصنة Red-Nose 1·2·3",
          subtitle: "تنزل عند Herb Town ← تخرج من بوابة أقصى اليمين تحت للمزارع، وتلف لحد Old Swamp فوق شمال عشان تدخل Red-Nose 1→2→3!",
          image: "assets/worldmaps/WorldMap060.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[458, 134], [498, 360], [339, 371], [238, 351], [173, 414], [143, 406], [118, 390]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 458, y: 134, kr: "무릉", en: "Mu Lung (بالون من Orbis ← أقصى الشمال تحت لـ Herb Town)", color: "#f59e0b", dx: 0, dy: -26 },
            { num: 2, x: 498, y: 360, kr: "백초마을", en: "Herb Town (تخرج أقصى اليمين تحت مش شمال!)", color: "#38bdf8", dx: 20, dy: 28 },
            { num: 3, x: 143, y: 406, kr: "빨간코 해적단 소굴 2", en: "Red-Nose 2 (+ Treasure ☆)", color: "#10b981", dx: 60, dy: -26 },
            { num: 4, x: 118, y: 390, kr: "빨간코 해적단 소굴 3", en: "Red-Nose 3 (12 Captain!)", color: "#10b981", dx: -10, dy: -26 }
          ]
        }
      ],
      routes: [
        {
          id: "rt-3-magatia",
          title: "1. الطريق إلى معامل Magatia (C-2 و 201 و 202) — Lv.55–70",
          summaryTime: "🚩 تبدأ منين؟ صحراء Sahel 2 أو مدينة Ariant | 🎯 رايح فين؟ مدينة Magatia ← المبنى اليمين Alcadno (C-2) أو المبنى أقصى الشمال Zenumist (201/202)",
          steps: [
            {
              fromKr: "사헬지대 2 → 사헬지대 1", fromEn: "Sahel 2 → Sahel 1 (Camel Cab)",
              fromMinimap: "assets/maps/sahel_2_minimap.png",
              toMinimap: "assets/maps/sahel_1_minimap.png",
              fromPortal: { w: 124, h: 77, x: 116, y: 59, label: "أقصى اليمين تحت ← Sahel 1" },
              toPortal: { w: 107, h: 58, x: 99, y: 40, label: "أقصى اليمين تحت ← Magatia (أو الجمل 79,21)" },
              portalHint: "من Sahel 2 امشي أقصى اليمين تحت ← في Sahel 1 كمل أقصى اليمين تحت (أو الجمل فوق يمين)",
              toKr: "마가티아 (المدينة)", toEn: "Magatia Town",
              npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (الجمل بـ 1,500 ميزو)",
              text: "📍 مكانك الحالي: صحراء Sahel 2. ◀ 1) امشي في Sahel 2 لأقصى اليمين خالص تحت (X=116) واضغط (↑) ← تدخل Sahel 1. 2) في Sahel 1 يا إما تكمل أقصى اليمين تحت (X=99) تدخل Magatia مشي، أو تنط فوق يمين تكلّم الجمل Camel Cab (X=79, Y=21) ينقلك جوه مدينة Magatia في ثانية."
            },
            {
              fromKr: "마가티아", fromEn: "Magatia Town → Lab C-2 / 201 / 202",
              fromMinimap: "assets/maps/magatia_town_minimap.png",
              toMinimap: "assets/maps/magatia_c2_minimap.png",
              fromPortal: { w: 456, h: 88, x: 368, y: 57, label: "Alcadno يمين المدينة (و Zenumist أقصى الشمال 28,57)" },
              toPortal: { w: 157, h: 52, x: 72, y: 25, label: "في النص وسط" },
              portalHint: "يمين المدينة (X=368) = Alcadno (C-2) | أقصى الشمال (X=28) = Zenumist (201/202)",
              toKr: "연구소 C-2 / 201호 · 202호", toEn: "Lab C-2 أو Lab 201/202",
              npcImg: "assets/npcs/npc_jerry.png", npcName: "Jerry (بياع المانا والدم بره يمين تحت X=286!)",
              extraNpcs: [
                { img: "assets/npcs/npc_rosen.png", name: "Rosen (المخزن في النص X=186)", note: "واقف بره في الشارع" }
              ],
              text: "📍 مكانك الحالي: جوه مدينة Magatia (وأسهل حاجة هنا إن بياع البوشن والمانا وشحن النجمات «Jerry» واقف بره في الشارع يمين تحت X=286 مباشرة في طريقك!). ◀ 1) لو عايز المعمل الأشهر C-2: امشي يمين بعد Jerry لحد المبنى التاني (Alcadno X=368) وادخل (↑) ← انزل من البوابة الوسطانية اللي تحت لـ Lab - Center Gate ← من نص الخريطة تحت اضغط (↑) تدخل C-2 فوراً (أو امشي أقصى اليمين B-3/C-1)! ◀ 2) لو عايز 201/202: امشي في مدينة Magatia لأقصى الشمال (X=28) ادخل مبنى Zenumist ← ثم الممر للدور التاني في النص تحت ← هتلاقي بوابات 201 و 202!"
            }
          ]
        },
        {
          id: "rt-3-rednose",
          title: "2. الطريق إلى كهوف القراصنة الحمراء في Herb Town (Red-Nose 2·3 ☆) — Lv.60–75",
          summaryTime: "🚩 تبدأ منين؟ Orbis (Crane) أو Aquarium (Dolphin) | 🎯 رايح فين؟ Herb Town ← الخروج من أقصى اليمين تحت للمزارع ← Old Swamp فوق شمال ← Red-Nose 2·3",
          steps: [
            {
              fromKr: "오르비스 / 아쿠아리움", fromEn: "Orbis → Mu Lung أو Aquarium → Herb Town",
              fromMinimap: "assets/maps/mu_lung_minimap.png",
              toMinimap: "assets/maps/herb_town_minimap.png",
              fromPortal: { w: 447, h: 96, x: 14, y: 68, label: "أقصى الشمال تحت ← طريق Herb Town" },
              toPortal: { w: 274, h: 72, x: 222, y: 57, label: "مخرج المزارع والكهوف يمين تحت ↑" },
              portalHint: "من Mu Lung أقصى الشمال تحت لـ Herb Town (أو Dolphin من Aquarium بـ 10k)",
              toKr: "백초마을 (مخرج يمين تحت)", toEn: "Herb Town",
              npcImg: "assets/npcs/npc_crane.png", npcName: "Crane (الطائر فوق X=116 بين Orbis و Mu Lung و Herb Town)",
              extraNpcs: [
                { img: "assets/npcs/npc_dolphin.png", name: "Dolphin (الدولفين في الرصيف X=9)", note: "ينقلك من Aquarium بـ 10k" }
              ],
              text: "📍 مكانك الحالي: Orbis Station أو Aquarium. ◀ طريقتين للوصول: (A) من Orbis اركب الطائر Crane لقرية Mu Lung ← ومن قرية Mu Lung امشي لأقصى الشمال تحت (X=14) تخرج لطريق الغابة وتكمل لحد Herb Town (أو كلّم Crane جوه Herb Town فوق الخشب X=116 عند الرجوع!). (B) من Aquarium كلم الدولفين تحت في الميه وادفع 10,000 ميزو ينزلك فوراً في رصيف Herb Town (أقصى شمال القرية)!"
            },
            {
              fromKr: "백초마을 → 빨간코 소굴 2·3", fromEn: "Herb Town (أقصى اليمين تحت!) → Red-Nose 2 & 3",
              fromMinimap: "assets/maps/herb_town_minimap.png",
              toMinimap: "assets/maps/red_nose_2_minimap.png",
              fromPortal: { w: 274, h: 72, x: 222, y: 57, label: "أقصى اليمين تحت ↑ (10-Yr Herb!)" },
              toPortal: { w: 130, h: 79, x: 124, y: 61, label: "أقصى اليمين تحت ← Red-Nose 3" },
              portalHint: "انتبه: مخرج المزارع في Herb Town عاليمين تحت (مش الشمال)! وبعدين كمل يمين لـ Old Swamp ← فوق شمال!",
              toKr: "빨간코 해적단 소굴 2·3", toEn: "Red-Nose Pirates 2 & 3 (+ Treasure ☆)",
              npcImg: "assets/npcs/npc_lan_ming.png", npcName: "Lan Ming (بياع المانا والدم في نص Herb Town X=135)",
              extraNpcs: [
                { img: "assets/npcs/npc_mr_gong.png", name: "Mr. Gong (المخزن يمين تحت X=188)", note: "في طريقك قبل البوابة" }
              ],
              text: "📍 مكانك الحالي: وسط قرية Herb Town (أوعى تتلخبط وتمشي شمال!). ◀ 1) قبل ما تخرج، كلّم بياع البوشن «Lan Ming» واقف بره في النص تحت (X=135) تجيب مانا وتشحن نجمات، وقدامه شوية المخزن «Mr. Gong» (X=188). 2) من وسط Herb Town امشي لأقصى اليمين تحت (عند العلامة الحمراء X=222) واضغط (↑) ← تخرج على 10-Year Herb Garden (لأن البوابة اللي في أقصى الشمال دي رصيف الدولفين!). 3) امشي يمين في المزارع: 10-Year → 50-Year → 100-Year → Bellflower → Old Swamp. 4) جوه Old Swamp اطلع المنصات اللي «فوق على أقصى الشمال» (يدك الشمال فوق X=25, Y=28) واضغط (↑) تدخل Red-Nose Den 1 ← كمل يمين تحت مرتين توصل Den 2 (فيها ☆ Treasure Island) ثم Den 3!"
            }
          ]
        },
        {
          id: "rt-3-golem-deadtrees",
          title: "3. الطريق إلى قلعة الـ Golem (☆ 40 غرفة) أو Dead Trees 2·4 في El Nath — Lv.52–70",
          summaryTime: "🚩 تبدأ منين؟ Ellinia / Lith (لـ Golem ☆) أو El Nath (لـ Dead Trees) | 🎯 رايح فين؟ Ant Tunnel Park → Sleepy Dungeon 4 ☆ أو Ice Valley 2 → Dead Trees 2·4",
          steps: [
            {
              fromKr: "개미굴 광장 → 골렘 성터 ☆", fromEn: "Ant Tunnel Park → Collapsed Golem Castle ☆",
              fromMinimap: "assets/maps/ant_park_minimap.png",
              toMinimap: "assets/maps/golem_ruins_minimap.png",
              fromPortal: { w: 244, h: 187, x: 11, y: 145, label: "أقصى الشمال تحت ↑ (Sleepy Dungeons)" },
              portalHint: "VIP Cab (10k) لـ Ant Tunnel Park ← أقصى الشمال تحت حتى Dungeon 4 ← بوابة ☆!",
              toKr: "무너진 골렘의 성터 (☆)", toEn: "Golem's Castle Ruins ☆ (40 غرفة)",
              npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab (التاكسي الأسود بـ 10k)",
              text: "📍 مكانك الحالي: Ellinia أو Lith Harbor (و عايز Golem ☆). ◀ 1) كلم التاكسي الأسود VIP Cab ينزلك جوه Ant Tunnel Park (개미굴 광장). 2) امشي أقصى الشمال تحت خالص (عند X=11, Y=145 — البوابة السفلية الشمال، مش الفوقانية!) وادخل من خريطة للتانية لحد Sleepy Dungeon 4. 3) جواها تلاقي البوابة المضيئة عليها ☆ تدخلك قلعة الجولم (40 أوضة فاضية لوحدك!)."
            },
            {
              fromKr: "엘나스 → 죽은 나무의 숲 2·4", fromEn: "El Nath → Bullet Taxi → Dead Trees 2 & 4",
              fromMinimap: "assets/maps/el_nath_minimap.png",
              toMinimap: "assets/maps/dead_trees_2_minimap.png",
              fromPortal: { w: 377, h: 113, x: 346, y: 94, label: "تاكسي 45k أقصى اليمين تحت" },
              toPortal: { w: 169, h: 83, x: 144, y: 66, label: "أقصى اليمين تحت ← 3 و 4" },
              portalHint: "أقصى يمين El Nath (Bullet Taxi 45k لـ Ice Valley 2) ← Jeff ← طريق الأشجار الميتة تحت يمين",
              toKr: "죽은 나무의 숲 2 · 4", toEn: "Forest of Dead Trees 2 & 4",
              npcImg: "assets/npcs/danger_taxi.png", npcName: "Bullet Taxi (45,000 ميزو أقصى يمين El Nath)",
              text: "📍 مكانك الحالي: مدينة El Nath الثلجية. ◀ 1) امشي لأقصى اليمين خالص في الشارع تحت (عند X=346) كلّم التاكسي الأسود بـ 45k يوديك Ice Valley 2. 2) اطلع الحبل اللي في أقصى الشمال فوق عند Jeff وادخل لبوابة Sharp Cliff 1 ← في Sharp Cliff 1 و 2 اسلك البوابة اللي تحت/يمين تدخل Forest of Dead Trees 1 ← امشي يمين تحت توصل Dead Trees 2 → 3 → 4!"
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
      bestRouteId: "rt-4-malaysia",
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
          routeId: "rt-4-losttime",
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
          routeId: "rt-4-malaysia",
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
          routeId: "rt-4-leafre-mid",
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
      relevantTowns: ["el-nath", "ludibrium", "magatia", "malaysia", "leafre"],
      overview: "التنقل في المرحلة الرابعة: (1) بدايات 70–82 في Ludi Clocktower (مع صيدلية Misky) أو Magatia 201، (2) السفر لماليزيا مع Spinel بـ 3k (مع بياع المانا Ali في Kampung)، (3) السفر لقارة Leafre عبر بوابة أقصى الشمال تحت في المدينة!",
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
            { num: 2, x: 381, y: 113, kr: "진흙강 1·2·3", en: "Muddy Banks (كمل يمين تحت)", color: "#38bdf8", dx: 0, dy: -24 },
            { num: 3, x: 512, y: 128, kr: "캄풍 마을", en: "Kampung Village (اخرج أقصى اليمين تحت!)", color: "#a855f7", dx: -40, dy: -22 },
            { num: 4, x: 340, y: 307, kr: "판타지 테마파크 3", en: "Theme Park 3 (Baichrola — Ilbi!)", color: "#10b981", dx: -75, dy: 24 },
            { num: 5, x: 399, y: 355, kr: "스푸키 월드 입구", en: "Spooky World Ent. (يمين Theme Park 3!)", color: "#10b981", dx: 70, dy: 26 }
          ]
        },
        {
          title: "خريطة 2: خريطة El Nath — طريق التاكسي السريع و Sharp Cliff 2 للتحول التالت",
          subtitle: "اركب Bullet Taxi بـ 45k من أقصى يمين El Nath تحت ينزلك عند Ice Valley 2، ومنها لـ Sharp Cliff 2!",
          image: "assets/worldmaps/WorldMap021.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[99, 111], [124, 132]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 99, y: 111, kr: "날카로운 절벽 1", en: "Sharp Cliff 1 (بعد حبل Jeff فوق شمال)", color: "#38bdf8", dx: 95, dy: -16 },
            { num: 2, x: 124, y: 132, kr: "날카로운 절벽 2 (설원의 성지)", en: "Sharp Cliff 2 → الباب الخشبي فوق يمين (↑)!", color: "#10b981", dx: 125, dy: 24 }
          ]
        },
        {
          title: "خريطة 3: قارة Leafre (خرائط التلفيل Lv.82–102 في المرحلة التالتة)",
          subtitle: "من Orbis تركب سفينة Leafre ← في قرية Leafre تخرج من أقصى الشمال تحت (يدك الشمال تحت!) لحد Crossroad أو Kentaurus ☆",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [364, 238], [368, 297], [357, 354]], color: "#f59e0b", dashed: false },
            { points: [[352, 173], [454, 155]], color: "#10b981", dashed: true }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (اخرج أقصى الشمال تحت!)", color: "#f59e0b", dx: -30, dy: -24 },
            { num: 2, x: 454, y: 155, kr: "불과 물의 전장", en: "Fire & Water → بوابة ☆ يمين تحت!", color: "#10b981", dx: 45, dy: -22 },
            { num: 3, x: 357, y: 354, kr: "숲의 갈림길", en: "Forest: Crossroad (أرض مسطحة 85–102!)", color: "#f59e0b", dx: -25, dy: 26 }
          ]
        }
      ],
      routes: [
        {
          id: "rt-4-losttime",
          title: "1. الطريق إلى خرائط Lv.70–82 (Lost Time / Saitgil في Ludi و Magatia 201)",
          summaryTime: "🚩 تبدأ منين؟ وسط Ludibrium أو مدينة Magatia | 🎯 رايح فين؟ برج الساعة في نص Ludi ← Whirlpool / Path of Time ← Lost Time و Saitgil (أو شمال Magatia ← 201)",
          steps: [
            {
              fromKr: "루디브리엄 (중앙 탑)", fromEn: "Ludibrium Clocktower → Whirlpool / Path of Time",
              fromMinimap: "assets/maps/ludibrium_minimap.png",
              toMinimap: "assets/maps/lost_time_minimap.png",
              fromPortal: { w: 403, h: 101, x: 222, y: 80, label: "برج الساعة في النص تحت ↑" },
              portalHint: "انزل برج الساعة في نص Ludi ← إلى Whirlpool of Time ← ثم Path of Time",
              toKr: "사라진 시간 / 사잇길 (듀얼 파이렛)", toEn: "Lost Time & Saitgil (Lv.70–82)",
              text: "📍 مكانك الحالي: مدينة Ludibrium. ◀ 1) ادخل برج الساعة من البوابة اللي في النص تحت (X=222) وانزل للـ Terrace ثم Crossroad of Time ← انزل البوابة اللي في النص تحت (Y=79) لحد Whirlpool of Time. 2) من Whirlpool: البوابة في الشمال خالص أو اليمين خالص توديك Lost Time <1>/<2> (사라진 시간). ولو عايز Saitgil (듀얼 파이렛): انزل من قاع Whirlpool لـ Path of Time ← اخرج من البوابة اللي «أقصى اليمين تحت» (Forgotten Path 1→4) ← جوه Forgotten Path 4 ادخل البوابة السفلية عاليمين توصل Forbidden Time (Saitgil)!"
            },
            {
              fromKr: "마가티아 (201호)", fromEn: "Magatia Town → Lab 201 (لو عايز سولو أهدى)",
              fromMinimap: "assets/maps/magatia_town_minimap.png",
              toMinimap: "assets/maps/magatia_201_minimap.png",
              fromPortal: { w: 456, h: 88, x: 28, y: 57, label: "Zenumist أقصى الشمال ↑" },
              portalHint: "أقصى شمال مدينة Magatia (X=28) ← Zenumist 2F ← 201",
              toKr: "제뉴미스트 연구소 201호", toEn: "Lab Unit 201 (Saitie & Homunculus)",
              text: "📍 مكانك الحالي: مدينة Magatia. ◀ امشي لأقصى الشمال في المدينة (يدك الشمال X=28) وادخل مبنى Zenumist ← ثم البوابة في نص الدور الأول للدور التاني ← اختار غرفة 201 (Saitie)."
            }
          ]
        },
        {
          id: "rt-4-malaysia",
          title: "2. الطريق بالتفصيل إلى ماليزيا (Theme Park 3 Ilbi & Spooky World Ent. GFA 60%) — Lv.82–100",
          summaryTime: "🚩 تبدأ منين؟ أي مدينة رئيسية (عند Spinel) | 🎯 رايح فين؟ Trend Zone ← كمل يمين لـ Kampung ← أقصى اليمين تحت لـ Theme Park 3 ← أقصى اليمين تحت لـ Spooky Ent.",
          screenshot: "assets/blog/1610_3.png",
          screenshotCaption: "شكل مرشدة السفر Spinel (스피넬) جوه اللعبة وبوابة السفر الزرقاء بجانبها",
          steps: [
            {
              fromKr: "أي مدينة رئيسية", fromEn: "Henesys / Kerning / Orbis / Ludi",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/malaysia_trend_minimap.png",
              toPortal: { w: 306, h: 89, x: 299, y: 73, label: "أقصى اليمين تحت ← Muddy Banks" },
              portalHint: "كـلّـم Spinel (بـ 3,000 ميزو) ← اختار ماليزيا (말레이시아)",
              toKr: "트렌드 존 메트로폴리스", toEn: "Trend Zone Metropolis (Malaysia)",
              npcImg: "assets/npcs/spinel.png", npcName: "Spinel (بـ 3,000 ميزو)",
              text: "📍 مكانك الحالي: أي مدينة رئيسية (Henesys, Kerning, Orbis, Ludi). ◀ كلّم البنت Spinel وادفع 3,000 ميزو واختار ماليزيا (말레이시아) هتلاقي نفسك نزلت في Trend Zone. من هنا امشي أقصى اليمين تحت (X=299) وادخل كل بوابة يمين: Outskirts → Muddy Banks 1 → 2 → 3 → قرية Kampung Village!"
            },
            {
              fromKr: "캄풍 마을 → 테마파크 3 → 스푸키", fromEn: "Kampung Village → Theme Park 3 → Spooky Ent.",
              fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
              toMinimap: "assets/maps/malaysia_fantasy_3_minimap.png",
              fromPortal: { w: 153, h: 87, x: 143, y: 70, label: "Kampung أقصى اليمين تحت ↑" },
              toPortal: { w: 138, h: 79, x: 130, y: 62, label: "Theme Park 3 أقصى اليمين تحت ← Spooky Ent." },
              portalHint: "من Kampung أقصى اليمين تحت (Hibiscus 1→2) ← Theme Park 1→2→3 ← ثم أقصى اليمين تحت لـ Spooky Ent.!",
              toKr: "판타지 테마파크 3 / 스푸키 월드 입구", toEn: "Fantasy Theme Park 3 & Spooky World Ent.",
              npcImg: "assets/npcs/npc_ali.png", npcName: "Ali (بياع المانا والبوشن في Kampung شمال تحت X=33)",
              extraNpcs: [
                { img: "assets/npcs/npc_chiang.png", name: "Chiang (متجر Trend Zone يمين تحت X=199)", note: "أول ما تنزل عند Spinel" }
              ],
              text: "📍 مكانك الحالي: وصلت قرية Kampung Village (لو احتجت مانا وبوشن وشحن نجمات كلّم التاجر «Ali» واقف بره شمال تحت X=33 من غير ما تدخل أي باب!). ◀ 1) من Kampung امشي لأقصى اليمين تحت (عند العلامة الحمراء X=143) واضغط (↑) ← تدخل Hibiscus Road 1 ← 2 ← ثم تلف لـ Fantasy Theme Park 1 → 2 → 3 (هنا وحوش Baichrola Lv.87 بتوقع نجمات Ilbi!). 2) لما توصل 90+ وعايز Gallopera: في Theme Park 3 امشي «لأقصى اليمين تحت» (عند X=130 المحددة بالأحمر) واضغط (↑) تدخل Spooky World Entrance!"
            }
          ]
        },
        {
          id: "rt-4-leafre-mid",
          title: "3. الطريق بالتفصيل إلى قارة Leafre (الطاولة المستديرة Kentaurus ☆ و Forest: Crossroad) — Lv.82–102",
          summaryTime: "🚩 تبدأ منين؟ Orbis Station أو قرية Leafre | 🎯 رايح فين؟ أقصى الشمال تحت في Leafre ← Minar West ← Crossroad أو Battlefield ☆ (30 غرفة)",
          steps: [
            {
              fromKr: "오르비스 → 리프레", fromEn: "Orbis Station → Leafre Town",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/leafre_minimap.png",
              toPortal: { w: 336, h: 102, x: 11, y: 80, label: "مخرج الغابة أقصى الشمال تحت ↑!" },
              portalHint: "سفينة <To Leafre> ← في قرية Leafre امشي لأقصى الشمال تحت (X=11)",
              toKr: "리프레 (أقصى الشمال تحت)", toEn: "Leafre → West Leafre Forest",
              npcImg: "assets/npcs/npc_sly.png", npcName: "Sly (متجر المانا والبوشن شمال تحت Leafre X=110)",
              extraNpcs: [
                { img: "assets/npcs/danger_taxi.png", name: "Danger Zone Taxi (يمين وسط Leafre X=266)", note: "تاكسي مناطق الغابة" },
                { img: "assets/npcs/npc_koscu.png", name: "Koscu (المخزن في النص تحت X=138)", note: "تخزين الأغراض في Leafre" }
              ],
              text: "📍 مكانك الحالي: محطة Orbis Station (اركب سفينة To Leafre / 리프레행). ◀ لما تنزل قرية Leafre: إوعى تروح يمين (يمين ده للـ Station و Corba فقط)! ◀ 1) لو عايز بوشنات مانا أو تشحن نجمات الأول، ادخل باب Department Store (شمال تحت في القرية X=110 عند «Sly»). 2) بعدها امشي لأقصى «الشمال تحت» (يدك الشمال آخر القرية عند X=11 المحدد بالأحمر) واضغط (↑) تدخل West Leafre Forest ← ثم كمل شمال لـ Minar Forest: West Border!"
            },
            {
              fromKr: "미나르 서쪽 경계", fromEn: "Minar West → Round Table ☆ أو Crossroad",
              fromMinimap: "assets/maps/round_table_minimap.png",
              toMinimap: "assets/maps/forest_crossroad_minimap.png",
              fromPortal: { w: 131, h: 112, x: 113, y: 75, label: "بوابة ☆ يمين تحت (Kentaurus 30 غرفة!)" },
              toPortal: { w: 130, h: 100, x: 15, y: 86, label: "Canyon أقصى الشمال تحت / Antelope فوق يمين" },
              portalHint: "من Minar West فوق يمين لـ Battlefield of Fire & Water (بوابة ☆) | أو تحت شمال لـ Crossroad",
              toKr: "켄타우로스의 원탁 ☆ / 숲의 갈림길", toEn: "Round Table ☆ & Forest: Crossroad",
              text: "📍 مكانك الحالي: خريطة Minar Forest: West Border. ◀ 1) لو عايز الطاولة المستديرة ☆ (Lv.82–100): اتجه من البوابة العلوية اليمين لحد Red/Blue Kentaurus ← Battlefield of Fire and Water ← عند المنصة اليمين تحت (X=113, Y=75 المحددة بالأحمر) تلاقي بوابة ☆ الخاصة بالـ Round Table (30 أوضة). 2) لو عايز Forest: Crossroad (Birk Lv.85): امشي في Minar West للبوابة اللي عالشمال ← Steep Hill ← توصل Forest: Crossroad!"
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
        "1) روح مدينة El Nath الجليدية (تحت برج Orbis 1F) ← ادخل مبنى عمدة القرية (Chief's Residence في يمين وسط المدينة) كلّم Arec (아레크) يفتحلك المهمة.",
        "2) ارجع Kerning City كلّم Dark Lord ← انزل أنبوبة المجاري الوسطانية (في النص شمال تحت) ← Swamp 1 ← كمل يمين لحد Dangerous Croco 2 (위험한 크로코 2) ← في أقصى الشمال فوق (يدك الشمال فوق خالص) فيه حبل نباتات مخفي اطلعه ← Monkey Swamp 1 ← Monkey Swamp 2! ادخل البوابة المضيئة هناك (Dimension Door) واقتل Dark Lord's Clone (120k HP, Lv.80 — معاك بوشن علاج من السيلينس!) وخد Black Charm وارجع لـ Dark Lord يديك قلادة القوة!",
        "3) ارجع El Nath (Arec) ← بعدين روح أقصى يمين مدينة El Nath تحت اركب Danger Zone Bullet Taxi (45,000 ميزو) يوديك Ice Valley 2! اطلع الحبل اللي في «أقصى الشمال فوق» كلّم Jeff (제프) ← امشي أقصى اليمين فوق لـ Sharp Cliff 1 ← ثم Sharp Cliff 2 ← الباب الخشبي أقصى اليمين فوق اضغط (↑) تنزل قاع 설원의 성지 عند الصخرة الكبيرة!",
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
      bestRouteId: "rt-5-squids",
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
          routeId: "rt-5-squids",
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
          routeId: "rt-5-newts",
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
          routeId: "rt-5-tot-entry",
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
      relevantTowns: ["aquarium", "leafre", "herb-town"],
      overview: "هنا الشرح المفصل لكل طرق المرحلة الخامسة: النزول تحت البحر لـ Squids (مع متجر Oannes و الدولفين)، دخول أعماق التنانين في Leafre لـ Newts ☆ و Skelegons ☆، والطيران مع Corba لـ Temple of Time:",
      annotatedMaps: [
        {
          title: "خريطة 1: قاع المحيط Aqua Road — الطريق من Aquarium لـ Dangerous Sea Gorge 2 (Squids)",
          subtitle: "من مدينة Aquarium تخرج من أقصى اليمين تحت ← East Sea ← تنزل الأعماق يمين تحت لحد Gorge 2",
          image: "assets/worldmaps/WorldMap040.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[319, 188], [476, 179], [516, 251], [439, 249], [437, 319]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 319, y: 188, kr: "아쿠아리움", en: "Aquarium (تنزل تحت برج Orbis 1F ← B1 ← الميه)", color: "#f59e0b", dx: -30, dy: -26 },
            { num: 2, x: 476, y: 179, kr: "동쪽 바다 갈림길", en: "East Sea Forked Road (يمين ← ثم تحت يمين)", color: "#38bdf8", dx: 20, dy: -22 },
            { num: 3, x: 439, y: 249, kr: "위험한 바다 협곡 1", en: "Dangerous Sea Gorge 1 (البوابة اللي تحت يمين)", color: "#a855f7", dx: -65, dy: -16 },
            { num: 4, x: 437, y: 319, kr: "위험한 바다 협곡 2 (스퀴드!)", en: "Dangerous Sea Gorge 2 (خريطة الحبار!)", color: "#10b981", dx: -55, dy: 28 }
          ]
        },
        {
          title: "خريطة 2: أعماق Leafre — طريق عشاش التنانين Newts ☆ و Skelegons ☆",
          subtitle: "تخرج من Leafre أقصى الشمال تحت ← Crossroad أقصى الشمال تحت ← Canyon ← Destroyed / Left Behind Nest!",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [364, 238], [368, 297], [357, 354], [312, 377], [203, 396], [146, 384], [57, 373], [65, 280], [137, 284], [92, 194], [172, 167]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (أقصى الشمال تحت للـ Canyon / يمين فوق للـ Corba)", color: "#f59e0b", dx: -25, dy: -24 },
            { num: 2, x: 146, y: 384, kr: "협곡의 갈림길", en: "Canyon: Crossroad", color: "#38bdf8", dx: 10, dy: 28 },
            { num: 3, x: 65, y: 280, kr: "용의 둥지 입구", en: "Entrance to Dragon Nest (شمال Newts / يمين Dead Dragon)", color: "#a855f7", dx: 45, dy: -20 },
            { num: 4, x: 137, y: 284, kr: "망가진 용의 둥지", en: "Destroyed Nest → Newt Zone ☆!", color: "#10b981", dx: 85, dy: 26 },
            { num: 5, x: 172, y: 167, kr: "남겨진 용의 둥지", en: "Left Behind → Restoring Memory ☆!", color: "#10b981", dx: 70, dy: -24 }
          ]
        }
      ],
      routes: [
        {
          id: "rt-5-squids",
          title: "1. الطريق إلى الحبار في أعماق البحار: Dangerous Sea Gorge 2 (Squids) — Lv.100–125",
          summaryTime: "🚩 تبدأ منين؟ Orbis Tower 20F (أو رصيف Herb Town بالدولفين) | 🎯 رايح فين؟ مدينة Aquarium ← البوابة أقصى اليمين تحت ← أعماق البحار حتى Gorge 2",
          steps: [
            {
              fromKr: "오르비스 탑 / 백초마을", fromEn: "Orbis Tower B1 أو Herb Town → Aquarium",
              fromMinimap: "assets/maps/orbis_minimap.png",
              toMinimap: "assets/maps/aquarium_minimap.png",
              fromPortal: { w: 331, h: 146, x: 319, y: 126, label: "برج Orbis أقصى اليمين تحت ↑" },
              toPortal: { w: 197, h: 94, x: 189, y: 73, label: "مخرج أقصى اليمين تحت ← East Sea" },
              portalHint: "من Orbis أقصى اليمين تحت انزل قاع البرج للميه (أو بالدولفين من Herb Town) ← في Aquarium أقصى اليمين تحت!",
              toKr: "아쿠아리움 → 동쪽 바다", toEn: "Aquarium Town → East Sea",
              npcImg: "assets/npcs/npc_oannes.png", npcName: "Oannes (متجر المانا والبوشن في نص Aquarium X=80)",
              extraNpcs: [
                { img: "assets/npcs/npc_dolphin.png", name: "Dolphin (الدولفين شمال وسط X=75)", note: "سفر بـ 10k بين Herb Town و Aqua" },
                { img: "assets/npcs/npc_gerrard.png", name: "Gerrard (المخزن جوه المتجر X=80)", note: "تخزين الميزو والأسلحة" }
              ],
              text: "📍 مكانك الحالي: مدينة Orbis (أو Herb Town). ◀ 1) من Orbis امشي أقصى اليمين تحت وادخل برج Orbis Tower ← انزل لأدنى طابق B1/B2 هتدخل البحر وتعوم لمدينة Aquarium (أو من رصيف أقصى شمال Herb Town ادفع 10k للدولفين يوصّلك Aquarium فوراً). 2) في نص Aquarium بالظبط (X=80, Y=44) فيه باب المتجر تلاقي جواه بياع البوشن والمانا وشحن النجمات «Oannes» والمخزن «Gerrard»! 3) لما تجهز، امشي في Aquarium لأقصى اليمين تحت (X=189 المحدد بالأحمر) واضغط (↑) تخرج لبحر East Sea."
            },
            {
              fromKr: "아쿠아리움 동쪽 바다", fromEn: "East Sea → Dangerous Sea Gorge 1 → 2 (Squids)",
              fromMinimap: "assets/maps/aquarium_minimap.png",
              toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
              fromPortal: { w: 197, h: 94, x: 189, y: 73, label: "أقصى اليمين تحت ←" },
              toPortal: { w: 74, h: 199, x: 56, y: 27, label: "الدخول من أعلى اليمين (Gorge 1 ↓)" },
              portalHint: "يمين لـ Deep Sea Gorge ← انزل تحت يمين Gorge 1 ← تحت يمين Gorge 2!",
              toKr: "위험한 바다 협곡 2", toEn: "Dangerous Sea Gorge 2 (Squids!)",
              text: "📍 مكانك الحالي: خارج Aquarium في الميه. ◀ امشي ناحية اليمين لحد Forked Road: East Sea ← بعدين انزل للخرائط العميقة من البوابة اللي «تحت على اليمين»: Deep Sea Gorge 1 ← Deep Sea Gorge 2 ← Dangerous Sea Gorge 1 ← البوابة السفلية يمين (under00) تنزلك في Dangerous Sea Gorge 2 (مقر Squids & Risell Squids)!"
            }
          ]
        },
        {
          id: "rt-5-newts",
          title: "2. الطريق إلى عشاش التنانين في Leafre: Newt Zone ☆ و Restoring Memory ☆ — Lv.105–130",
          summaryTime: "🚩 تبدأ منين؟ وسط قرية Leafre | 🎯 رايح فين؟ أقصى الشمال تحت في Leafre ← Crossroad أقصى الشمال تحت ← Dragon Nest Entrance (شمال Newts ☆ / يمين Left Behind ☆)",
          steps: [
            {
              fromKr: "리프레 → 숲의 갈림길", fromEn: "Leafre (أقصى الشمال تحت) → Forest Crossroad → Dragon Forest",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/forest_crossroad_minimap.png",
              fromPortal: { w: 336, h: 102, x: 11, y: 80, label: "أقصى الشمال تحت ↑ (West Leafre)" },
              toPortal: { w: 130, h: 100, x: 15, y: 86, label: "أقصى الشمال تحت ↑ (Dragon Canyon!)" },
              portalHint: "من Leafre أقصى الشمال تحت (X=11) ← ثم في Crossroad أقصى الشمال تحت تاني (X=15)!",
              toKr: "용의 숲 입구", toEn: "Entrance to Dragon Forest",
              npcImg: "assets/npcs/npc_sly.png", npcName: "Sly (متجر البوشن شمال تحت Leafre X=110)",
              extraNpcs: [
                { img: "assets/npcs/danger_taxi.png", name: "Danger Zone Taxi (يمين وسط Leafre X=266)", note: "واقف جوه القرية" }
              ],
              text: "📍 مكانك الحالي: وسط قرية Leafre (هات احتياجك من المانا والبوشن وشحن النجمات من «Sly» جوه Department Store شمال تحت X=110 الأول!). ◀ 1) امشي في قرية Leafre لـ «أقصى الشمال تحت» (يدك الشمال آخر القرية عند X=11 المحدد بالأحمر) واضغط (↑) ← تخرج على West Leafre Forest. 2) كمل شمال عبر Minar West و Steep Hill لحد Forest: Crossroad. 3) في Crossroad: «سيب البوابة العلوية اللي فوق يمين» واطلع عند الأرض اللي «أقصى الشمال تحت» (عند X=15, Y=86 المحددة بالأحمر) واضغط (↑) تدخل Dragon Forest / Canyon!"
            },
            {
              fromKr: "용의 둥지 입구", fromEn: "Entrance to Dragon Nest → Newt ☆ & Left Behind ☆",
              fromMinimap: "assets/maps/destroyed_nest_minimap.png",
              toMinimap: "assets/maps/left_behind_minimap.png",
              fromPortal: { w: 106, h: 94, x: 9, y: 74, label: "مخرج أقصى الشمال تحت" },
              toPortal: { w: 106, h: 114, x: 98, y: 56, label: "يمين وسط (وبوابة ☆ للـ Restoring Memory)" },
              portalHint: "من Dragon Nest Ent.: أقصى الشمال = Destroyed Nest (Newts ☆) | أقصى اليمين = Nest of Dead Dragon → فوق يمين = Left Behind (Restoring Memory ☆)",
              toKr: "뉴트 ☆ / 부활하는 기억 ☆", toEn: "Newt Secured Zone ☆ & Restoring Memory ☆",
              text: "📍 مكانك الحالي: دخلت Dragon Canyon ← امشي عبر Canyon Crossroad → Wyvern Canyon ← Entrance to Dragon Nest: ◀ «لو عايز Newt Secured Zone ☆»: ادخل البوابة اللي «أقصى الشمال» تدخل Destroyed Dragon Nest ← جواها بوابة ☆ لـ 30 غرفة! ◀ «لو عايز Skelegons / Restoring Memory ☆»: ادخل البوابة اللي «أقصى اليمين» تدخل Nest of Dead Dragon ← اطلع أقصى اليمين فوق (X=97, Y=10) توصل Dragon Nest Left Behind وفيها بوابة ☆ الخاصة بيك!"
            }
          ]
        },
        {
          id: "rt-5-tot-entry",
          title: "3. الطريق إلى معبد الزمن Temple of Time (عند Lv.90+ لتجهيز الـ 999 وحش)",
          summaryTime: "🚩 تبدأ منين؟ قرية Leafre ← رصيف المحطة أقصى اليمين فوق | 🎯 رايح فين؟ Corba التنين الطائر ← Three Doors ← بوابة Memory Lane في النص تحت",
          steps: [
            {
              fromKr: "리프레 (أقصى اليمين فوق — Station)", fromEn: "Leafre → Corba → Time Lane: Three Doors",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/tot_three_doors_minimap.png",
              fromPortal: { w: 336, h: 102, x: 322, y: 31, label: "رصيف Leafre أقصى اليمين فوق ↑" },
              toPortal: { w: 281, h: 59, x: 166, y: 47, label: "بوابة Memory في النص تحت ↑" },
              portalHint: "أقصى اليمين فوق في Leafre Station ← كلّم Corba (Lv.90+) ← ثم Three Doors في النص تحت!",
              toKr: "세 개의 문 → 추억의 길 1", toEn: "Three Doors → Memory Lane 1",
              npcImg: "assets/npcs/corba.png", npcName: "Corba (أقصى يمين محطة Leafre)",
              text: "📍 مكانك الحالي: قرية Leafre (ولا تنسى إن Corba في يمين القرية، عكس طريق التنانين اللي شمال!). ◀ 1) امشي في Leafre لأقصى اليمين فوق (X=322, Y=31 المحددة بالأحمر) وادخل رصيف Leafre Station. 2) امشي لأقصى يمين الرصيف كلّم NPC Corba يحولك تنين ويطيرك في السماء ناحية معبد الزمن Temple of Time. 3) جوه Three Doors اضغط (↑) عند البوابة الضوئية اللي في النص تحت (X=166) تبدأ Memory Lane 1!"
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
      bestRouteId: "rt-6-oblivion4",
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
          routeId: "rt-6-regrets-obliv1",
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
          routeId: "rt-6-oblivion4",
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
      relevantTowns: ["el-nath", "ludibrium", "leafre"],
      overview: "دي الخريطة الكاملة لمعبد الزمن Temple of Time (WorldMap080) مع علامات البوابات السرية جوه الخرائط، وطريق غابة الكهنة للتحول الرابع في Leafre (ومكان متجر Sly والتاكسي و Mirgel و Arec):",
      annotatedMaps: [
        {
          title: "خريطة 1: Temple of Time الرسمية (من البداية Three Doors لحد Oblivion 4 و Beyond Memory ☆)",
          subtitle: "لازم تمشي بالترتيب من الشمال لليمين فوق — كل خريطة تطلب 999 قتل لتفتح البوابة اللي بعدها في أقصى اليمين",
          image: "assets/worldmaps/WorldMap080.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[61, 400], [149, 320], [281, 274], [512, 275], [459, 255], [390, 238], [175, 187], [229, 113], [315, 134], [449, 167]], color: "#f59e0b", dashed: false }
          ],
          nodes: [
            { num: 1, x: 61, y: 400, kr: "시간의 신전 입구", en: "Entrance (من Corba يمين Leafre)", color: "#f59e0b", dx: 65, dy: -16 },
            { num: 2, x: 149, y: 320, kr: "세 개의 문", en: "Three Doors (في النص تحت)", color: "#38bdf8", dx: -35, dy: -26 },
            { num: 3, x: 281, y: 274, kr: "추억의 길 1~5", en: "Memory Lane 1→5", color: "#a855f7", dx: 0, dy: 28 },
            { num: 4, x: 390, y: 238, kr: "후회의 길 2~4", en: "Regrets 2→4 (Red Craven!)", color: "#a855f7", dx: 25, dy: -26 },
            { num: 5, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2 (فارمينج سريع 1F)", color: "#10b981", dx: -25, dy: -28 },
            { num: 6, x: 449, y: 167, kr: "망각의 길 4 / 기억이 닿지 않는 곳 ☆", en: "Oblivion 4 & Beyond Memory ☆!", color: "#10b981", dx: 35, dy: 28 }
          ]
        },
        {
          title: "خريطة 2: Leafre — طريق غابة الكهنة للتحول الرابع (Valley of Antelope → Forest of the Priest)",
          subtitle: "ممنوع تروح Leafre قبل ما تكلم Arec في El Nath! وبعدين اخرج من Leafre أقصى الشمال تحت ← Crossroad ← فوق يمين لنقطة 3",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [364, 238], [368, 297], [357, 354], [428, 394]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (اخرج أقصى الشمال تحت! + العمدة Tatamo)", color: "#f59e0b", dx: -30, dy: -24 },
            { num: 2, x: 357, y: 354, kr: "숲의 갈림길", en: "Forest: Crossroad (اطلع فوق يمين!)", color: "#38bdf8", dx: -35, dy: 24 },
            { num: 3, x: 428, y: 394, kr: "산양의 골짜기 → 사제의 숲", en: "Valley of Antelope (فتحة الشجرة أقصى اليمين فوق!)", color: "#10b981", dx: 45, dy: -24 }
          ]
        }
      ],
      routes: [
        {
          id: "rt-6-regrets-obliv1",
          title: "1. الطريق إلى خرائط الندم والنسيان الأولى (Regrets 2–4 & Oblivion 1–2) — Lv.120–132",
          summaryTime: "🚩 تبدأ منين؟ Corba أقصى يمين Leafre ← Three Doors | 🎯 رايح فين؟ Memory 1→5 ← بوابة أقصى اليمين في كل خريطة ← Regrets 2–4 ← Oblivion 1–2",
          steps: [
            {
              fromKr: "세 개의 문 → 후회의 길 2~4", fromEn: "Three Doors → Memory 1..5 → Regrets 2..4",
              fromMinimap: "assets/maps/tot_three_doors_minimap.png",
              toMinimap: "assets/maps/tot_regrets_2_minimap.png",
              fromPortal: { w: 281, h: 59, x: 166, y: 47, label: "بوابة الدخول في النص تحت ↑" },
              toPortal: { w: 156, h: 113, x: 78, y: 100, label: "بوابة صعود مخفية في النص تحت ↑" },
              portalHint: "من Three Doors في النص تحت ← كل خريطة تقتل 999 وحش وتعدّي من البوابة أقصى اليمين للي بعدها",
              toKr: "후회의 길 2~4 / 망각의 길 1~2", toEn: "Regrets 2–4 & Oblivion 1–2",
              npcImg: "assets/npcs/npc_temple_keeper.png", npcName: "Temple Keeper (حارس معبد الزمن في Three Doors X=40)",
              extraNpcs: [
                { img: "assets/npcs/npc_sly.png", name: "Sly (متجر Leafre لشحن النجمات X=110)", note: "استعمل Return Scroll للرجوع" }
              ],
              text: "📍 مكانك الحالي: داخل معبد الزمن Three Doors (على شمالك تحت X=40 واقف الـ «Temple Keeper»، وتذكّر إن مفيش بياع مانا جوه المعبد فلازم تشتري بوشناتك وتعمل شحن النجمات من «Sly» في Leafre X=110 الأول!). ◀ 1) ادخل البوابة في النص تحت (X=166) على Memory Lane 1 ← وبعد ما تقتل 999 وحش في كل خريطة وتكلم الحارس عند البوابة، كمل من البوابة الموجودة في أقصى اليمين تحت/فوق لـ Memory 5 → استراحة Three Doors → ثم بوابة Regrets 1→4 (Red Craven بيقع في Regrets 4!) ثم Oblivion 1–2!"
            }
          ]
        },
        {
          id: "rt-6-oblivion4",
          title: "2. الطريق إلى نهاية اللعبة: Oblivion 4 والـ Minidungeon الخاص (☆ Beyond Memory) + البوابات المخفية — Lv.131–136+",
          summaryTime: "🚩 تبدأ منين؟ Oblivion 1–2 أو خرائط ToT الكبيرة | 🎯 رايح فين؟ Oblivion 4 → بوابة Beyond Memory ☆ واستخدام البوابات السرية بين الأدوار!",
          steps: [
            {
              fromKr: "망각의 길 1~2 → 망각의 길 4 ☆", fromEn: "Oblivion 1–2 → Oblivion 4 & Beyond Memory ☆",
              fromMinimap: "assets/maps/tot_oblivion_2_minimap.png",
              toMinimap: "assets/maps/tot_oblivion_4_minimap.png",
              fromPortal: { w: 156, h: 113, x: 78, y: 100, label: "بوابة مخفية نص الدور التحتاني ↑" },
              toPortal: { w: 156, h: 113, x: 77, y: 53, label: "بوابة مخفية نص الدور التالت ↓" },
              portalHint: "كمّل أقصى اليمين لـ Oblivion 4 ← بوابة ☆ جواها | واستخدم علامات النص (X=78) للصعود والنزول الفوري!",
              toKr: "망각의 길 4 / 기억이 닿지 않는 곳 ☆", toEn: "Oblivion 4 & Beyond Memory ☆",
              text: "📍 مكانك الحالي: خرائط Oblivion 1 أو 2. ◀ 1) كمل للأمام حتى توصل Road to Oblivion 4 ← جوه Oblivion 4 هتلاقي البوابة الزرقاء المضيئة الخاصة بالـ Minidungeon Beyond Memory (기억이 닿지 않는 곳 ☆) للبارتي الخاص بيك! 2) سرّ الحركة في خرائط ToT: كل خريطة 4 أدوار عالية، لو وقفت في منتصف الدور التحتاني خالص (X=78, Y=100) أو منتصف الدور الوسطاني/التالت (X=78, Y=53) وضغطت سهم لفوق (↑) بتنتقل فوراً للدور اللي قصاده عشان متفوتش أي Spawn!"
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
        "1) غلطة شائعة أوعى تعملها: متروحش Leafre الأول! لازم عند لفل 120 تروح El Nath Chief's Residence (يمين وسط المدينة) وتكلم Arec (아레크) الأول يديك خطاب التوصية!",
        "2) بعد ما تاخد الخطاب، سافر Leafre ← اخرج من قرية Leafre من «أقصى الشمال تحت» (يدك الشمال آخر القرية تحت ← West Leafre Forest) لحد Forest: Crossroad ← في Crossroad اطلع «أقصى اليمين فوق» تدخل Valley of the Antelope (산양의 골짜기) ← اطلع المنصات الخشبية في الشجرة اللي «أقصى اليمين فوق» (زي الصورة) واضغط (↑) عند الفتحة عشان تدخل Forest of the Priest!",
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
