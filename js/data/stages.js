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
      verifiedNote: "متأكد من بيانات MapleLand 2.0: أسرع مسار سولو من لفل 1 لـ 10 بدون كويستات جانبية — تمشي دايماً ناحية اليمين في اتجاه ميناء Southperry وتضرب الحلزونات والفطر.",
      moveRuleSummary: "خليك ماشي دايماً ناحية اليمين في الجزيرة واضرب الحلزونات والفطر الصغير (Snail, Blue Snail, Shroom, Red Snail) وانت في طريقك لـ Amherst وميناء Southperry. أول ما توصل Lv.10 + DEX 25 اركب السفينة فوراً!",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "الخطوة الوحيدة (Lv.1 → Lv.10)",
          routeId: "rt-0-amherst",
          name: "حقول Amherst وطريق الميناء لـ Southperry",
          krName: "달팽이 사냥터 · 암허스트 서쪽",
          enName: "Amherst & Field West of Southperry",
          levelRec: "Lv.1 – Lv.10",
          badge: "🥇 السولو الأساسي #1",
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
      minidungeons: [],
      extras: [
        "اختياري تماماً (تحت خالص): أول 3 دقايق تقدر تكلّم الـ NPCs الأوائل (Heena و Sera) وتاخد منهم EXP يرفعك لفل 3–4 بسرعة لو حابب، لكن الفارمينج بالضرب يوصلك لفل 10 في ~15 دقيقة من غير ما تقف عند أي كويست."
      ]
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
              fromMinimap: "assets/maps/snail_field_minimap.png",
              toMinimap: "assets/maps/maple_amherst_minimap.png",
              fromPortal: { w: 111, h: 93, x: 96, y: 74, label: "أقصى اليمين ↑" },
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
              portalHint: "أقصى اليمين تحت ← القبطان 샹크스 ← #1 예 (리스항구 150메소)",
              toKr: "사우스페리 (الميناء)", toEn: "Southperry",
              npcImg: "assets/npcs/shanks.png", npcName: "الكابتن Shanks (샹크스) يمين الميناء",
              menuPick: {
                npc: "الكابتن Shanks (샹크스 — ميناء Southperry)",
                items: [
                  { opt: "#1", kr: "예 (빅토리아 아일랜드 / 리스항구 150메소)", ar: "موافق أركب السفينة لـ Lith Harbor", pick: true },
                  { opt: "#2", kr: "아니오", ar: "لا، خليك في الجزيرة", pick: false }
                ]
              },
              text: "📍 مكانك الحالي: جوه قرية Amherst. ◀ 1) انزل للأرض تحت وامشي لأقصى اليمين خالص (عند البوابة المحددة بالدائرة الحمراء على الـ Minimap واضغط ↑). 2) كمل ماشي ناحية اليمين في الخريطتين الجايين واضرب Red Snail لحد ما توصل ميناء Southperry (هتلاقي البحر وسفينة كبيرة على يمين الميناء). 3) لما تبقى Lv.10 + DEX 25 كلّم القبطان Shanks (샹크스) واختار الاختيار #1 «예 (موافق — 150 메소)» عشان ينقلك لـ Victoria Island (리스항구 / Lith Harbor)."
            },
            {
              fromKr: "리스항구 (Lith Harbor)", fromEn: "Lith Harbor → Kerning City",
              fromMinimap: "assets/maps/lith_harbor_minimap.png",
              toMinimap: "assets/maps/kerning_city_minimap.png",
              fromPortal: { w: 398, h: 128, x: 228, y: 52, label: "التاكسي في النص ↑ (أو بوابة أقصى اليمين 384,102)" },
              toPortal: { w: 344, h: 125, x: 249, y: 87, label: "مقر الحرامية يمين تحت ↑" },
              portalHint: "التاكسي في وسط المدينة ← اختار #4 커닝시티 (الأخير قبل 노틸러스!)",
              toKr: "커닝시티 (Kerning City)", toEn: "Kerning City",
              npcImg: "assets/npcs/regular_cab.png", npcName: "التاكسي الأبيض العادي (빅토리아 중형택시 في نص Lith X=228)",
              menuPick: {
                npc: "التاكسي الأبيض في ليث هاربر (중형택시 — بـ 100 ميزو للمبتدئ)",
                items: [
                  { opt: "#1", kr: "헤네시스", ar: "Henesys", pick: false },
                  { opt: "#2", kr: "엘리니아", ar: "Ellinia", pick: false },
                  { opt: "#3", kr: "페리온", ar: "Perion", pick: false },
                  { opt: "#4", kr: "커닝시티", ar: "✅ Kerning City (الاختيار الأخير قبل 노틸러스!)", pick: true }
                ],
                note: "ملاحظة: لأنك واقف في 리스항구 (Lith) فمش بتظهر في القائمة — طابق الحروف «커닝시티» (الرابع / الأخير قبل 노틸러스) واضغط #1 «예»! وإوعى تركب التاكسي الأسود (모범택시) اللي جنبه!"
              },
              extraNpcs: [
                { img: "assets/npcs/npc_mina.png", name: "Mina (بياعة المانا والبوشن يمين تحت X=321)", note: "في Lith Dept Store" },
                { img: "assets/npcs/npc_dr_faymus.png", name: "Dr. Faymus (صيدلية Kerning X=224)", note: "بيشحن النجمات ويبيع مانا!" }
              ],
              text: "📍 مكانك الحالي: نزلت من السفينة في ميناء Lith Harbor! ◀ الطريقة السريعة: اطلع المنصة الوسطانية في نص المدينة بالظبط هتلاقي عربية التاكسي البيضا (중형택시 — عليها علامة TAXI خضرا عند X=228، وإوعى تركب العربية السودا اللي جنبها!) كلّم التاكسي الأبيض واختار «커닝시티 (Kerning City)» (الاختيار #4 / الأخير قبل 노틸러스 — طابق الحروف 커닝시티 ثم اضغط 예)! التذكرة بـ 1,000 ميزو (و 100 ميزو بس خصم للمبتدئ قبل التحول). ◀ لما توصل Kerning: لو احتجت بوشن دم أو مانا أو شحن نجمات أدخل الصيدلية (X=224 عند Dr. Faymus)، ومقر التحول الأول يمين تحت (X=249) والتاكسي الأبيض يمين تحت (X=273)."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "وانت من لفل 0 لـ 10 متشتريش أي سلاح أو درع خالص — البس اللي بتلاقيه أو اللي بيبدأ معاك، وحوش كل الفلوس عشان تشترى أول نجمات و Claw في لفل 10!",
      items: [
        { slot: "سلاح Lv.0–9", name: "الضرب اليدوي / Three Snails", icon: "assets/mobs/snail.png", desc: "اضرب الحلزونات عادي (Ctrl) لحد Lv.10، وأول ما تتحول بتلبس Garnier." },
        { slot: "أول Claw عند Lv.10", name: "Garnier (가니어 — 0 DEX للسلاح / التحول 25)", icon: "assets/items/claw_garnier.png", desc: "تشتريها من محل أسلحة Kerning City بـ 2,500 ميزو." }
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
      goal: "تتعود على رمي النجمات وتلفّل من 10 لـ 30 في جزيرة فيكتوريا بس (بدون أي مراكب مضيعة للوقت!) بأعلى خبرة/ساعة.",
      weapon: "Garnier (Lv.10) ← Steel Titans (Lv.15 — 30 DEX) ← Igor (Lv.20) ← Meba (Lv.25 — 50 DEX!).",
      bestMap: "돼지 농장 ☆ (15→22) → 와일드보어의 땅 2 (22→30)",
      bestMapWarmup: "البداية (10–14): 헤네시스 사냥터 1 (ون شوت!)",
      bestRouteId: "rt-1-wildboar",
      statFocus: "وصّل DEX لـ 30 لـ Steel Titans (15)، و40 لـ Igor (20)، و50 لـ Meba (25)، والباقي كله LUK!"
    },
    build: {
      statRule: "قاعدة الـ DEX ببساطة: في لفل 15 هتعوز Steel Titans (30 DEX)، وفي 20 Igor (40 DEX)، وفي 25 أهم سلاح اقتصادي Meba (50 DEX — سرعة Very Fast 3!). أول ما توصل شرط السلاح وقف DEX وحط كل نقطك في LUK!",
      allLukWarning: "تحذير مهم جداً للمبتدئ: إوعى تمشي ورا كلام قديم وتعمل All-LUK (تسيب الـ DEX على 25) وانت لسه جديد ومعكش فلوس — ساعتها مش هتقدر تلبس الأسلحة القوية وهتبقى أضعف بكتير!",
      skillRoutes: [
        {
          name: "الترتيب السولو الأساسي للـ Rogue (اضغط K وحطهم بالترتيب ده)",
          desc: "ترتيب واحد واضح يمشي معاك طول المرحلة بدون تشتيت:",
          sequence: [
            { skill: "Lucky Seven (럭키 세븐)", krSkill: "럭키 세븐", icon: "assets/skills/lucky_seven.png", sp: "1 نقطة أولاً", whatItDoes: "ضربتك الرئيسية: بترمي نجمتين في ضربة واحدة بناءً على قوة الـ LUK! اسحبها على زرار سهل زي Ctrl أو A." },
            { skill: "Nimble Body (님블 바디)", krSkill: "님블 바디", icon: "assets/skills/nimble_body.png", sp: "3 نقط أولاً (شرط!)", whatItDoes: "⚠️ شرط إجباري في MapleLand: لازم تحط 3 نقط هنا الأول عشان مهارة تطويل المسافة (킨 아이즈) تفتح معاك!" },
            { skill: "Keen Eyes (킨 아이즈)", krSkill: "킨 아이즈", icon: "assets/skills/keen_eyes.png", sp: "8 (MAX!)", whatItDoes: "بتطوّل مسافة رمي النجمات! لازم تمكسها الأول قبل ما تزود Lucky Seven عشان تضرب الوحش من بعيد بأمان." },
            { skill: "Lucky Seven (럭키 세븐)", krSkill: "럭키 세븐", icon: "assets/skills/lucky_seven.png", sp: "20 (MAX!)", whatItDoes: "كملها لـ 20 عشان ضررك يتضاعف وتموت الوحوش في 1–3 ضربات." },
            { skill: "Disorder (디스오더)", krSkill: "디스오더", icon: "assets/skills/disorder.png", sp: "3 فقط", whatItDoes: "مطلوبة بس بـ 3 نقط عشان تفتح مهارة الاختفاء (Dark Sight)!" },
            { skill: "Dark Sight (다크 사이트)", krSkill: "다크 사이트", icon: "assets/skills/dark_sight.png", sp: "20 (MAX!)", whatItDoes: "في 2.0 عند Lv.20 مش بتبطّئ مشيك خالص وتقدر تشرب بوشن وانت مختفي! بتعديك في أي طريق خطر بأمان." },
            { skill: "Nimble Body (님블 바디)", krSkill: "님블 바디", icon: "assets/skills/nimble_body.png", sp: "10 (باقي النقط)", whatItDoes: "كمّلها بباقي الـ 7 نقط لحد ما توصل 10 ويكون 남은 SP = 0 عند لفل 30." }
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
        "شرط إجباري قبل لفل 30: لازم تصرف كل نقط الـ SP بتاعة الـ Rogue بحيث الباقي يكون 0 بالظبط عشان تقدر تتحول Assassin.",
        "لو حبيت ترفع Nimble Body لـ 20 و Dark Sight لـ 10 الاتنين ينفعوا، لكن في 2.0 الماكس لـ Dark Sight 20 أريح بكتير في الطرق الصعبة."
      ],
      patch20Alerts: [
        "شيل معاك 2–3 علب نجمات Subi/Kumbi في الشنطة. ولما تفضى روح شحنها (충전) في أي محل — مترميهاش!",
        "إضافي لو معاك 350k: تقدر تجيب Red/Blue Sauna Robe وتعمله 10x Overall DEX 100% عند Tulkas في Kerning — بيدّيك +10 DEX مضمونة طول اللعب!"
      ]
    },
    maps: {
      verifiedNote: "مبني على قاعدة الون شوت (원킬!) وتوفير وقت السفر: من 10→14 HHG1، من 15→21 Pig Farm ☆ (ون شوت 30 أوضة)، ومن 22→29 أرض الخنازير البرية 2 في بيري온 (صفر مراكب قبل لفل 30 + تجميع 100 ناب لمهمة جوانتي الهجوم 60%!).",
      moveRuleSummary: "خطوة 1 (Lv.10→14): 헤네시스 사냥터 1. خطوة 2 (Lv.15→21): 돼지 농장 ☆ (ون شوت!). خطوة 3 (Lv.22→29): 와일드보어의 땅 2 (تاكسي أبيض لبيري온 بدون أي مراكب!).",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "الخطوة 1: من لفل 10 إلى 21 (ون شوت!)",
          routeId: "rt-1-hen-pig",
          name: "ساحات Henesys HHG1 (10–14) ← مزرعة الخنازير الخاصة Pig Farm ☆ (15–21)",
          krName: "헤네시스 사냥터 1 → 돼지 농장 (☆ 30 غرفة خاصة)",
          enName: "Henesys Hunting Ground 1 → Pig Farm ☆",
          levelRec: "Lv.10 – Lv.21",
          badge: "🥇 السولو #1 (10→21)",
          badgeType: "primary",
          render: "assets/maps/hhg1_render.png",
          minimap: "assets/maps/pig_farm_minimap.png",
          mobSprites: [
            { name: "Slime", krName: "슬라임 (Lv.6)", img: "assets/mobs/slime.png", dropNote: "ون شوت من لفل 10" },
            { name: "Orange Mushroom", krName: "주황버섯 (Lv.8)", img: "assets/mobs/orange_mushroom.png", dropNote: "40k–65k EXP/ساعة" },
            { name: "Pig", krName: "돼지 (Lv.7)", img: "assets/mobs/pig.png", dropNote: "بوفرة في Pig Farm ☆" },
            { name: "Ribbon Pig", krName: "리본돼지 (Lv.10)", img: "assets/mobs/ribbon_pig.png", dropNote: "65k–100k EXP/ساعة!" }
          ],
          why: "أعلى خبرة/ساعة في البداية لأن الوحوش بتموت في ضربة واحدة (원킬!) في 30 أوضة خاصة بدون أي زحمة أو تضييع وقت!",
          moveSignal: "أول ما تبقى Lv.22 اركب التاكسي الأبيض لبيري온 (와일드보어의 땅 2)!"
        },
        {
          tier: "solo",
          stepLabel: "الخطوة 2 (بدون أي مراكب!): من لفل 22 إلى 29",
          routeId: "rt-1-wildboar",
          name: "أرض الخنازير البرية 2 (Wild Boar Land 2 — في جزيرة فيكتوريا!)",
          krName: "페리온: 와일드보어의 땅 2",
          enName: "The Land of Wild Boar II (Perion)",
          levelRec: "Lv.22 – Lv.29",
          badge: "🥇 السولو #1 (22→29)",
          badgeType: "primary",
          render: "assets/maps/wild_boar_2_render.png",
          minimap: "assets/maps/wild_boar_2_minimap.png",
          mobSprites: [
            { name: "Wild Boar", krName: "와일드보어 (Lv.25)", img: "assets/mobs/wild_boar.png", dropNote: "100k–160k EXP/ساعة + أنياب الجوانتي!" }
          ],
          why: "بتوصلك لفل 30 من غير ما تضيع ساعة في مركب أورابيس ذهاب وعودة! وكمان بتجمّع 100 ناب خنزير لمهمة Jane (جوانتي هجوم 60%). ولو ضربتك لسه ضعيفة مؤقتاً، انزل خريطة المنصات (추락주의) شمال كيرنينج!",
          moveSignal: "عند لفل 30 بالظبط ارجع كيرنينج اعمل التخصص التاني (어쌔신) وبعدها سافر مرة واحدة لساهيل 2!"
        },
        {
          tier: "alt",
          stepLabel: "خريطة ساهيل 2 (الموعد الصح ليها لفل 30–47!)",
          routeId: "rt-1-sahel",
          name: "صحراء Sahel 2 و Minidungeon تل العواصف (رحلة واحدة بعد لفل 30!)",
          krName: "사헬지대 2 / 모래바람 부는 언덕 (☆ 35 غرفة خاصة)",
          enName: "Sahel 2 & Minidungeon: Hill of Sandstorms ☆",
          levelRec: "Lv.30 – Lv.47",
          badge: "🚀 الأفضل بعد لفل 30!",
          badgeType: "mini",
          render: "assets/maps/sahel_2_render.png",
          minimap: "assets/maps/sand_hills_minimap.png",
          mobSprites: [
            { name: "Sand Rat", krName: "모래두지 (Lv.24)", img: "assets/mobs/sand_rat.png", dropNote: "HP 600 / 55 EXP — 체경비 10.9!" },
            { name: "Scorpion", krName: "스콜피온 (Lv.29)", img: "assets/mobs/scorpion.png", dropNote: "180k–300k+ EXP/ساعة!" }
          ],
          why: "بنؤجل السفر لصحراء ساهيل لحد بعد التخصص التاني (لفل 30) عشان متسافرش رايح جاي مرتين! ساعتها هتقعد فيها من 30 لـ 47 ون شوت!",
          moveSignal: "تستحق السفر من لفل 30 لحد 47!"
        },
        {
          tier: "party",
          stepLabel: "خيار جروب (تحت السولو)",
          routeId: "rt-1-ant",
          name: "جروب من 21 لـ 30 — كهف النمل Ant Tunnel 1·2 (أو Kerning PQ)",
          krName: "개미굴 1 · 개미굴 2 (بارتي 6 أفراد) / 커닝 파티퀘스트",
          enName: "Ant Tunnel 1 & 2 Party / Kerning PQ",
          levelRec: "Lv.21 – Lv.30",
          badge: "👥 جروب / بارتي فقط",
          badgeType: "party",
          render: "assets/maps/ant_tunnel_1_render.png",
          minimap: "assets/maps/ant_tunnel_1_minimap.png",
          mobSprites: [
            { name: "Horny Mushroom", krName: "뿔버섯 (Lv.22)", img: "assets/mobs/horny_mushroom.png", dropNote: "عدد كبير" },
            { name: "Zombie Mushroom", krName: "좀비버섯 (Lv.24)", img: "assets/mobs/zombie_mushroom.png", dropNote: "EXP ممتاز في بارتي 6" }
          ],
          why: "تنفع فقط لو لقيت بارتي 6 أفراد جاهز في أقل من 3 دقايق أو لو بتحب تلعب Kerning PQ مع صحابك. للعب السولو، Sahel 2 والـ ☆ فوق أسرع وأكسب بكتير ومفيهوش زنقة الوحوش من الناحيتين!",
          moveSignal: "لو هتستنى أكتر من 10 دقايق تدور على بارتي، روح Sahel 2 أحسن فوراً!"
        },
        {
          tier: "alt",
          stepLabel: "خيار بديل لو مش عايز تسافر بالسفينة بدري",
          routeId: "rt-1-caution",
          name: "بديل 15–23: خريطة المنصات فوق Kerning (Caution Falling Down)",
          krName: "추락주의 (커닝시티 공사장) / 파란버섯의 숲",
          enName: "Caution Falling Down & Blue Mushroom Forest",
          levelRec: "Lv.15 – Lv.23",
          badge: "🔀 بديل بدون سفينة",
          badgeType: "mini",
          render: "assets/maps/caution_falling_render.png",
          minimap: "assets/maps/caution_falling_minimap.png",
          mobSprites: [
            { name: "Octopus", krName: "옥토퍼스 (Lv.12)", img: "assets/mobs/octopus.png", dropNote: "منصات سهلة" },
            { name: "Blue Mushroom", krName: "파란버섯 (Lv.20)", img: "assets/mobs/blue_mushroom.png", dropNote: "ممتاز للفل 18–23" }
          ],
          why: "أرضية الخريطة منصات عالية متدرجة (Platforms) تخليك واقف فوق تضرب Octopus و Blue Mushroom بـ Lucky Seven بأمان تام لو مكسّل تسافر Ariant لسه.",
          moveSignal: "عند لفل 22–23 سافر Ariant (Sahel 2) عشان النقلة الكبيرة."
        }
      ],
      minidungeons: [
        { name: "돼지 농장 (Henesys Pig Farm ☆)", entrance: "من Henesys East Grass (동쪽 풀숲)", level: "7 / 10", rooms: "30 غرفة", verdict: "الأفضل لـ Lv.10–20 لو الحقول زحمة" },
        { name: "모래바람 부는 언덕 (Hill of Sandstorms ☆)", entrance: "من وسط Sahel 2 (사헬지대 2)", level: "24 / 29", rooms: "35 غرفة", verdict: "الأفضل للـ Rogue من Lv.20 لـ 30 — أرضية آمنة في 2F!" }
      ],
      extras: [
        "حاجات إضافية (تحت خالص): لو بتلم Wild Boar Fangs أو حابب تعمل كويستات جوائز جانبية، كويست Alex (Lv.20) بيدي حلق، وكويست Jane (Lv.25→40) بيدي Gloves ATT 60% — بس كل دي اختيارية ومش مطلوبة للتلفيل."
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
          tier: "solo",
          title: "1. الطريق السولو (Lv.10–21): ساحات Henesys (HHG1) ومزرعة الخنازير (Pig Farm ☆)",
          summaryTime: "🚩 تبدأ منين؟ مدينة Kerning City (بعد التحول Rogue) | 🎯 رايح فين؟ ساحات Henesys HHG1 أو مزرعة الخنازير Pig Farm ☆ (30 غرفة)",
          steps: [
            {
              fromKr: "커닝시티", fromEn: "Kerning City → Henesys (White Taxi)",
              fromMinimap: "assets/maps/kerning_city_minimap.png",
              toMinimap: "assets/maps/henesys_minimap.png",
              fromPortal: { w: 344, h: 125, x: 273, y: 87, label: "التاكسي الأبيض يمين تحت (X=273)" },
              toPortal: { w: 465, h: 86, x: 9, y: 58, label: "HHG1 أقصى الشمال ↓" },
              portalHint: "كـلّـم التاكسي الأبيض في Kerning ← اختار #2 헤네시스 (بعد #1 리스항구!)",
              toKr: "헤네시스", toEn: "Henesys",
              npcImg: "assets/npcs/regular_cab.png", npcName: "التاكسي الأبيض 중형택시 (في Kerning يمين تحت X=273 ← يوصلك Henesys أقصى الشمال X=76)",
              extraNpcs: [
                { img: "assets/npcs/npc_dr_faymus.png", name: "Dr. Faymus (صيدلية Kerning X=224)", note: "بوشن وشحن نجمات" },
                { img: "assets/npcs/npc_luna.png", name: "Luna (متجر Henesys Market X=256)", note: "مانا و HP في Henesys" }
              ],
              text: "📍 مكانك الحالي: مدينة Kerning City. ◀ 1) قبل ما تتحرك لو نجماتك فاضية أو عايز مانا وHP، ادخل الصيدلية عند Dr. Faymus (فوق يمين مقر البار X=224). بعدها امشي «يمين تحت في الشارع (X=273)» واضغط على عربية التاكسي البيضا (중형택시 — بـ 1,000 ميزو)، ومن القائمة اختار #2 헤네시스 (بعد #1 리스항구 — طابق كلمة 헤네시스!) ثم 예 (موافق).",
              menuPick: {
                npc: "قائمة التاكسي الأبيض (중형택시) وانت في 커닝시티",
                items: [
                  { opt: "#1", kr: "리스항구", ar: "Lith Harbor", pick: false },
                  { opt: "#2", kr: "헤네시스", ar: "✅ Henesys — اضغط ده!", pick: true },
                  { opt: "#3", kr: "엘리니아", ar: "Ellinia", pick: false },
                  { opt: "#4", kr: "페리온", ar: "Perion", pick: false }
                ],
                note: "ملاحظة: دائماً طابق نفس الحروف الكوري: 헤네시스."
              }
            },
            {
              fromKr: "헤네시스 → 헤네시스 사냥터 1", fromEn: "Henesys (X=9) → HHG1",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/hhg1_minimap.png",
              fromPortal: { w: 465, h: 86, x: 9, y: 58, label: "بوابة HHG1 أقصى الشمال ↑" },
              portalHint: "امشي شمال خالص في Henesys (X=9) واضغط (↑)",
              toKr: "헤네시스 사냥터 1", toEn: "Henesys Hunting Ground 1",
              text: "📍 مكانك الحالي: نزلت من التاكسي الأبيض شمال مدينة هينيسيس! ◀ امشي على الأرض ناحية الشمال خالص لآخر الشاشة (X=9) ودوس سهم فوق (↑) جوه النور — وصلت ساحة الصيد 1 (헤네시스 사냥터 1)!"
            },
            {
              fromKr: "헤네시스 → 헤네시스 동쪽언덕", fromEn: "Henesys → East Hill of Henesys",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/henesys_east_hill_minimap.png",
              fromPortal: { w: 465, h: 86, x: 436, y: 70, label: "بوابة اليمين تحت (X=436) ↑" },
              toPortal: { w: 172, h: 97, x: 160, y: 76, label: "بوابة اليمين تحت ↑" },
              portalHint: "امشي أقصى اليمين تحت في Henesys (X=436) واضغط (↑)",
              toKr: "헤네시스 동쪽언덕", toEn: "The Hill East of Henesys",
              text: "📍 مكانك الحالي: جوه مدينة هينيسيس! ◀ امشي على الأرض تحت لأقصى اليمين خالص (عند X=436 المحددة بالأحمر) ودوس سهم فوق (↑) تدخل (헤네시스 동쪽언덕)!"
            },
            {
              fromKr: "헤네시스 동쪽언덕 → 헤네시스 동쪽풀숲", fromEn: "East Hill → Rain-Forest East of Henesys",
              fromMinimap: "assets/maps/henesys_east_hill_minimap.png",
              toMinimap: "assets/maps/henesys_east_grass_minimap.png",
              fromPortal: { w: 172, h: 97, x: 160, y: 76, label: "بوابة اليمين تحت ↑" },
              toPortal: { w: 151, h: 69, x: 95, y: 20, label: "بوابة النجمة الصفرا ☆ فوق في النص ↑" },
              portalHint: "امشي أقصى اليمين تحت في التل واضغط (↑)",
              toKr: "헤네시스 동쪽풀숲", toEn: "The Rain-Forest East of Henesys",
              text: "📍 مكانك الحالي: خريطة (헤네시스 동쪽언덕)! ◀ انزل على الأرض وامشي لأقصى اليمين خالص (X=160, Y=76) ودوس سهم فوق (↑) تدخل (헤네시스 동쪽풀숲)!"
            },
            {
              fromKr: "헤네시스 동쪽풀숲 → 돼지 농장 ☆", fromEn: "East Grass → Pig Farm ☆",
              fromMinimap: "assets/maps/henesys_east_grass_minimap.png",
              toMinimap: "assets/maps/pig_farm_minimap.png",
              fromPortal: { w: 151, h: 69, x: 95, y: 20, label: "بوابة النجمة الصفرا ☆ فوق في النص ↑" },
              portalHint: "نط فوق في النص عند بوابة النجمة ☆ واضغط (↑)",
              toKr: "돼지 농장 (☆)", toEn: "Henesys Pig Farm ☆",
              text: "📍 مكانك الحالي: خريطة (헤네시스 동쪽풀숲)! ◀ نط بـ (Alt) على المنصات لفوق عند البوابة المنوّرة فوقها نجمة صفرا (☆ عند X=95, Y=20) ودوس (↑) تدخل مزرعة الخنازير الخاصة (30 أوضة ليك لوحدك)!"
            }
          ]
        },
        {
          id: "rt-1-wildboar",
          tier: "solo",
          title: "2. الطريق السولو بدون مراكب (Lv.22–29): أرض الخنازير البرية 2 (Wild Boar Land 2)",
          summaryTime: "🚩 تبدأ منين؟ مدينة Henesys | 🎯 رايح فين؟ التاكسي الأبيض لبيري온 ← كل خريطة بصورتها لحد البوابة السرية في 페리온 동쪽령 ← 와일드보어의 땅 2",
          steps: [
            {
              fromKr: "헤네시스 → 페리온", fromEn: "Henesys → Perion (White Taxi)",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/perion_town_minimap.png",
              fromPortal: { w: 465, h: 86, x: 76, y: 58, label: "التاكسي الأبيض شمال وسط (X=76)" },
              toPortal: { w: 211, h: 184, x: 180, y: 124, label: "مخرج يمين بيري온 ↑" },
              portalHint: "اركب التاكسي الأبيض (중형택시 — 1,000 ميزو) ← اختار #3 페리온!",
              toKr: "페리온 (المدينة)", toEn: "Perion Town",
              npcImg: "assets/npcs/regular_cab.png", npcName: "التاكسي الأبيض (중형택시 — بـ 1,000 ميزو)",
              menuPick: {
                npc: "قائمة التاكسي الأبيض وانت في 헤네시스",
                items: [
                  { opt: "#1", kr: "리스항구", ar: "Lith Harbor", pick: false },
                  { opt: "#2", kr: "엘리니아", ar: "Ellinia", pick: false },
                  { opt: "#3", kr: "페리온", ar: "✅ Perion (هدفك — أقصر كلمة 3 حروف!)", pick: true },
                  { opt: "#4", kr: "커닝시티", ar: "Kerning City (الأخير قبل 노틸러스)", pick: false }
                ]
              },
              text: "📍 مكانك الحالي: مدينة Henesys. ◀ اركب التاكسي الأبيض (بـ 1,000 ميزو فقط — من غير أي مركب!) واختار #3 «페리온» (أقصر كلمة 3 حروف!)."
            },
            {
              fromKr: "페리온 → 페리온 동쪽길목", fromEn: "Perion → Perion Street Corner",
              fromMinimap: "assets/maps/perion_town_minimap.png",
              toMinimap: "assets/maps/perion_street_corner_minimap.png",
              fromPortal: { w: 211, h: 184, x: 180, y: 124, label: "مخرج يمين بيري온 ↑" },
              toPortal: { w: 250, h: 95, x: 230, y: 24, label: "بوابة يمين فوق ↑" },
              portalHint: "من يمين مدينة بيري온 (X=180, Y=124) اضغط (↑)",
              toKr: "페리온 동쪽길목", toEn: "Perion Street Corner",
              text: "📍 مكانك الحالي: مدينة بيري온! ◀ امشي يمين على المنصة الوسطانية لحد البوابة (X=180, Y=124) واضغط (↑) تدخل (페리온 동쪽길목)."
            },
            {
              fromKr: "페리온 동쪽길목 → 동쪽바위산 1", fromEn: "Street Corner → East Rocky Mountain I",
              fromMinimap: "assets/maps/perion_street_corner_minimap.png",
              toMinimap: "assets/maps/perion_east_rocky_1_minimap.png",
              fromPortal: { w: 250, h: 95, x: 230, y: 24, label: "أقصى اليمين فوق ↑" },
              toPortal: { w: 131, h: 145, x: 100, y: 76, label: "بوابة يمين وسط ↑" },
              portalHint: "اطلع يمين فوق في 동쪽길목 (X=230, Y=24) واضغط (↑)",
              toKr: "동쪽바위산 1", toEn: "East Rocky Mountain I",
              text: "📍 مكانك الحالي: (페리온 동쪽길목)! ◀ اطلع الحبال والمنصات لليمين فوق خالص (X=230, Y=24) واضغط (↑) تدخل (동쪽바위산 1)."
            },
            {
              fromKr: "동쪽바위산 1 → 바위길 1", fromEn: "East Rocky Mountain I → Rocky Road I",
              fromMinimap: "assets/maps/perion_east_rocky_1_minimap.png",
              toMinimap: "assets/maps/perion_rocky_road_1_minimap.png",
              fromPortal: { w: 131, h: 145, x: 100, y: 76, label: "بوابة يمين وسط ↑" },
              toPortal: { w: 137, h: 119, x: 103, y: 58, label: "بوابة يمين وسط ↑" },
              portalHint: "امشي يمين وسط في 동쪽바위산 1 (X=100, Y=76) واضغط (↑)",
              toKr: "바위길 1", toEn: "Rocky Road I",
              text: "📍 مكانك الحالي: (동쪽바위산 1)! ◀ اقف عند البوابة اليمين وسط (X=100, Y=76) واضغط (↑) تدخل (바위길 1)."
            },
            {
              fromKr: "바위길 1 → 바위길 2", fromEn: "Rocky Road I → Rocky Road II",
              fromMinimap: "assets/maps/perion_rocky_road_1_minimap.png",
              toMinimap: "assets/maps/perion_rocky_road_2_minimap.png",
              fromPortal: { w: 137, h: 119, x: 103, y: 58, label: "بوابة يمين وسط ↑" },
              toPortal: { w: 137, h: 115, x: 103, y: 54, label: "بوابة يمين وسط ↑" },
              portalHint: "امشي يمين وسط في 바위길 1 (X=103, Y=58) واضغط (↑)",
              toKr: "바위길 2", toEn: "Rocky Road II",
              text: "📍 مكانك الحالي: (바위길 1)! ◀ نط للمنصة اليمين وسط عند البوابة (X=103, Y=58) واضغط (↑) تدخل (바위길 2)."
            },
            {
              fromKr: "바위길 2 → 바위길 3", fromEn: "Rocky Road II → Rocky Road III",
              fromMinimap: "assets/maps/perion_rocky_road_2_minimap.png",
              toMinimap: "assets/maps/perion_rocky_road_3_minimap.png",
              fromPortal: { w: 137, h: 115, x: 103, y: 54, label: "بوابة يمين وسط ↑" },
              toPortal: { w: 137, h: 111, x: 100, y: 52, label: "بوابة يمين وسط ↑" },
              portalHint: "امشي يمين وسط في 바위길 2 (X=103, Y=54) واضغط (↑)",
              toKr: "바위길 3", toEn: "Rocky Road III",
              text: "📍 مكانك الحالي: (바위길 2)! ◀ نط للمنصة اليمين وسط عند البوابة (X=103, Y=54) واضغط (↑) تدخل (바위길 3)."
            },
            {
              fromKr: "바위길 3 → 페리온 동쪽령", fromEn: "Rocky Road III → East Domain of Perion",
              fromMinimap: "assets/maps/perion_rocky_road_3_minimap.png",
              toMinimap: "assets/maps/perion_east_domain_minimap.png",
              fromPortal: { w: 137, h: 111, x: 100, y: 52, label: "بوابة اليمين عند اللافتة ↑" },
              toPortal: { w: 146, h: 170, x: 130, y: 54, label: "البوابة السرية يمين فوق عند الرمح ↑" },
              portalHint: "امشي للمنصة اليمين عند اللافتة (X=100, Y=52) واضغط (↑)",
              toKr: "페리온 동쪽령", toEn: "East Domain of Perion",
              text: "📍 مكانك الحالي: (바위길 3)! ◀ اطلع للمنصة اليمين عند اللافتة/البوابة (X=100, Y=52) واضغط (↑) تدخل (페리온 동쪽령)."
            },
            {
              fromKr: "페리온 동쪽령 → 와일드보어의 땅 2", fromEn: "Hidden Street Portal → Wild Boar Land 2",
              fromMinimap: "assets/maps/perion_east_domain_minimap.png",
              toMinimap: "assets/maps/wild_boar_2_minimap.png",
              fromPortal: { w: 146, h: 170, x: 130, y: 54, label: "البوابة السرية يمين فوق عند الرمح ↑" },
              portalHint: "نط يمين فوق عند علامة الرمح/اليافطة ودوس سهم فوق (↑)!",
              toKr: "와일드보어의 땅 2", toEn: "The Land of Wild Boar II",
              text: "📍 مكانك الحالي: خريطة (페리온 동쪽령). ◀ نط لفوق لأعلى منصة عاليمين (X=130, Y=54) عند علامة اليافطة/الرمح ودوس سهم فوق (↑) — دي بوابة سرية تدخّلك (와일드보어의 땅 2) مباشرة، وتلمّ فيها 100 ناب خنزير لمهمة جوانتي الهجوم 60% لحد لفل 30!"
            }
          ]
        },
        {
          id: "rt-1-caution",
          tier: "alt",
          title: "بديل: الطريق إلى خريطة المنصات فوق Kerning (Caution Falling Down 추락주의) — Lv.15–23",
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
                { img: "assets/npcs/regular_cab.png", name: "التاكسي الأبيض (중형택시 يمين تحت X=273)", note: "تاكسي Kerning للمدن" },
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
          tier: "solo",
          title: "2. الطريق السولو الأساسي (Lv.30–47): صحراء Sahel 2 و تل العواصف (☆)",
          summaryTime: "🚩 تبدأ منين؟ Henesys أو Kerning | 🎯 رايح فين؟ Ellinia ← مركب Orbis ← مركب Ariant ← كل شاشة صحراء بصورتها لحد Sahel 2 ☆",
          steps: [
            {
              fromKr: "헤네시스 / 커닝시티 → 엘리니아", fromEn: "Henesys / Kerning → Ellinia (White Taxi)",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/ellinia_minimap.png",
              fromPortal: { w: 465, h: 86, x: 76, y: 58, label: "التاكسي الأبيض شمال وسط (X=76)" },
              toPortal: { w: 179, h: 321, x: 131, y: 99, label: "يافطة SIXTOPIA يمين فوق ↑" },
              portalHint: "التاكسي الأبيض ← طابق كلمة 엘리니아 (#2 من هينيسيس / #3 من كيرنينج)",
              toKr: "엘리니아", toEn: "Ellinia Town",
              npcImg: "assets/npcs/regular_cab.png", npcName: "التاكسي الأبيض 중형택시 (بـ 1,000 ميزو)",
              text: "📍 مكانك الحالي: في Henesys أو Kerning City. ◀ دوس مرتين على التاكسي الأبيض (중형택시) وطابق كلمة «엘리니아» (#2 لو انت في Henesys بعد #1 리스항구، أو #3 لو في Kerning بعد #1 리스항구 و #2 헤네시스) ثم 예 (1,000 ميزو).",
              menuPick: {
                npc: "قائمة التاكسي الأبيض (중형택시) للذهاب لـ 엘리니아",
                items: [
                  { opt: "#2 (من Henesys)", kr: "엘리니아", ar: "تاني خيار لو انت في Henesys (بعد #1 리스항구)!", pick: true },
                  { opt: "#3 (من Kerning)", kr: "엘리니아", ar: "تالت خيار لو في Kerning (بعد #1 리스항구 و #2 헤네시스)", pick: true },
                  { opt: "باقي المدن", kr: "페리온 / 커닝시티 / 리스항구", ar: "Perion / Kerning / Lith" }
                ]
              }
            },
            {
              fromKr: "엘리니아 → 엘리니아 정거장", fromEn: "Ellinia → Ellinia Station",
              fromMinimap: "assets/maps/ellinia_minimap.png",
              toMinimap: "assets/maps/ellinia_station_minimap.png",
              fromPortal: { w: 179, h: 321, x: 131, y: 99, label: "بوابة SIXTOPIA يمين فوق ↑" },
              toPortal: { w: 138, h: 65, x: 60, y: 40, label: "موظف التذاكر Joel (X=60)" },
              portalHint: "اطلع السلالم لفوق يمين عند يافطة (SIXTOPIA) واضغط (↑)",
              toKr: "엘리니아 정거장", toEn: "Ellinia Station",
              text: "📍 مكانك الحالي: مدينة إلينيا! ◀ اطلع السلالم لفوق خالص وامشي يمين عند البوابة اللي فوقيها يافطة (SIXTOPIA — عند X=131, Y=99) واضغط (↑) تدخل رصيف المحطة."
            },
            {
              fromKr: "엘리니아 정거장 → 오르비스 정거장", fromEn: "Ellinia Station → Orbis Ship",
              fromMinimap: "assets/maps/ellinia_station_minimap.png",
              toMinimap: "assets/maps/orbis_station_minimap.png",
              fromPortal: { w: 138, h: 65, x: 60, y: 40, label: "Joel (죠엘) ثم Cherry (체리)" },
              portalHint: "Joel (죠엘 X=60) ← #1 오르비스행 티켓 | ثم Cherry (체리 X=129) ← #1 예!",
              toKr: "오르비스 정거장", toEn: "Orbis Station",
              npcImg: "assets/mobs/crimson_balrog.png", npcName: "تحذير السفينة: ادخل الـ Cabin (선실)!",
              text: "📍 مكانك الحالي: رصيف Ellinia Station. ◀ اشترِ التذكرة بـ 20,000 ميزو من (죠엘 #1)، واركب من عند (체리 #1). أول ما السفينة تتحرك انزل باب الكابينة في النص (선실) عشان وحوش بالروج متقتلكش!",
              menuPick: {
                npc: "محطة 엘리니아 정거장 (Ellinia Station)",
                items: [
                  { opt: "Joel #1", kr: "오르비스행 티켓 (20,000 메소)", ar: "شراء تذكرة السفر لـ Orbis", pick: true },
                  { opt: "Cherry #1", kr: "예 / 탑승하겠습니다", ar: "ركوب السفينة لما تيجي" }
                ]
              }
            },
            {
              fromKr: "오르비스 정거장 → 아리안트", fromEn: "Orbis Station → Ariant Ship",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/ariant_minimap.png",
              fromPortal: { w: 292, h: 58, x: 104, y: 38, label: "شباك 이프 (X=104) ثم الرصيف يمين" },
              toPortal: { w: 367, h: 57, x: 302, y: 39, label: "بوابة الحارس يمين (X=302) ↑" },
              portalHint: "شباك 이프 (تذكرة 6,000 ميزو #3 아리안트) ← ثم الرصيف يمين!",
              toKr: "아리안트", toEn: "Ariant City",
              npcImg: "assets/npcs/npc_orbis_ticket.png", npcName: "موظفة التذاكر 이프 (تذكرة #3 아리안트)",
              text: "📍 مكانك الحالي: مطار أورابيس (오르비스 정거장)! ◀ متخرجش للمدينة — اشترِ تذكرة #3 «아리안트행 티켓» بـ 6,000 ميزو من «이프» وادخل بوابة الرصيف عاليمين (بتطلع كل 10 دقايق وآمنة تماماً).",
              menuPick: {
                npc: "مطار Orbis — موظف التذاكر 이프 (X=104)",
                items: [
                  { opt: "#1", kr: "루디브리엄", ar: "Ludibrium" },
                  { opt: "#2", kr: "엘리니아", ar: "Ellinia" },
                  { opt: "#3", kr: "아리안트", ar: "Ariant — اضغط #3 للسفر للصحراء!", pick: true },
                  { opt: "#4", kr: "리프레", ar: "Leafre" },
                  { opt: "#5", kr: "무릉", ar: "Mu Lung" }
                ]
              }
            },
            {
              fromKr: "아리안트 → 아리안트 북쪽 입구", fromEn: "Ariant → Outside North Entrance",
              fromMinimap: "assets/maps/ariant_minimap.png",
              toMinimap: "assets/maps/ariant_north_ent_minimap.png",
              fromPortal: { w: 367, h: 57, x: 302, y: 39, label: "بوابة الحارس يمين (X=302 — قبل آخر الطرف!)" },
              toPortal: { w: 164, h: 60, x: 155, y: 42, label: "أقصى اليمين تحت ↑" },
              portalHint: "بعد بياع البوشن SagaT امشي عند الحارس (X=302) واضغط (↑)",
              toKr: "아리안트 북쪽 입구", toEn: "Outside North Entrance of Ariant",
              npcImg: "assets/npcs/npc_sagat.png", npcName: "SagaT (بياع المانا والدم بره يمين Ariant X=290!)",
              extraNpcs: [
                { img: "assets/npcs/npc_ahmad.png", name: "Ahmad (المخزن أقصى الشمال X=42)", note: "تخزين الأغراض في Ariant" }
              ],
              text: "📍 مكانك الحالي: مدينة الصحراء أريانت! ◀ امشي يمين (عدّي على بياع المانا «SagaT X=290») واقف عند البوابة اللي عند الحارس (X=302, Y=39 — قبل آخر الطرف اليمين!) واضغط (↑)."
            },
            {
              fromKr: "아리안트 북쪽 입구 → 북쪽 사막길 1", fromEn: "North Entrance → North Desert Road 1",
              fromMinimap: "assets/maps/ariant_north_ent_minimap.png",
              toMinimap: "assets/maps/ariant_north_road_1_minimap.png",
              fromPortal: { w: 164, h: 60, x: 155, y: 42, label: "أقصى اليمين ↑" },
              toPortal: { w: 163, h: 64, x: 155, y: 46, label: "أقصى اليمين ↑" },
              portalHint: "امشي أقصى اليمين (X=155) واضغط (↑)",
              toKr: "북쪽 사막길 1", toEn: "North Desert Road 1",
              text: "📍 مكانك الحالي: (아리안트 북쪽 입구)! ◀ امشي يمين لآخر الشاشة (X=155) واضغط (↑) تدخل (북쪽 사막길 1)."
            },
            {
              fromKr: "북쪽 사막길 1 → 북쪽 사막길 2", fromEn: "North Desert Road 1 → Road 2",
              fromMinimap: "assets/maps/ariant_north_road_1_minimap.png",
              toMinimap: "assets/maps/ariant_north_road_2_minimap.png",
              fromPortal: { w: 163, h: 64, x: 155, y: 46, label: "أقصى اليمين ↑" },
              toPortal: { w: 157, h: 51, x: 150, y: 33, label: "أقصى اليمين ↑" },
              portalHint: "امشي أقصى اليمين (X=155) واضغط (↑)",
              toKr: "북쪽 사막길 2", toEn: "North Desert Road 2",
              text: "📍 مكانك الحالي: (북쪽 사막길 1)! ◀ امشي يمين لآخر الشاشة (X=155) واضغط (↑) تدخل (북쪽 사막길 2)."
            },
            {
              fromKr: "북쪽 사막길 2 → 붉은 모래 사막", fromEn: "North Desert Road 2 → Desert of Red Sand",
              fromMinimap: "assets/maps/ariant_north_road_2_minimap.png",
              toMinimap: "assets/maps/ariant_red_sand_minimap.png",
              fromPortal: { w: 157, h: 51, x: 150, y: 33, label: "أقصى اليمين ↑" },
              toPortal: { w: 157, h: 64, x: 150, y: 46, label: "أقصى اليمين ↑" },
              portalHint: "امشي أقصى اليمين (X=150) واضغط (↑)",
              toKr: "붉은 모래 사막", toEn: "The Desert of Red Sand",
              text: "📍 مكانك الحالي: (북쪽 사막길 2)! ◀ امشي يمين لآخر الشاشة (X=150) واضغط (↑) تدخل (붉은 모래 사막)."
            },
            {
              fromKr: "붉은 모래 사막 → 유랑단의 텐트", fromEn: "Red Sand → Ruins of Desert Nomads",
              fromMinimap: "assets/maps/ariant_red_sand_minimap.png",
              toMinimap: "assets/maps/ariant_nomad_ruins_minimap.png",
              fromPortal: { w: 157, h: 64, x: 150, y: 46, label: "أقصى اليمين ↑" },
              toPortal: { w: 157, h: 60, x: 148, y: 38, label: "أقصى اليمين ↑" },
              portalHint: "امشي أقصى اليمين (X=150) واضغط (↑)",
              toKr: "유랑단의 텐트", toEn: "The Ruins of Desert Nomads",
              text: "📍 مكانك الحالي: (붉은 모래 사막)! ◀ امشي يمين لآخر الشاشة (X=150) واضغط (↑) تدخل (유랑단의 텐트)."
            },
            {
              fromKr: "유랑단의 텐트 → 사헬지대 3", fromEn: "Nomad Ruins → Sahel 3",
              fromMinimap: "assets/maps/ariant_nomad_ruins_minimap.png",
              toMinimap: "assets/maps/sahel_3_minimap.png",
              fromPortal: { w: 157, h: 60, x: 148, y: 38, label: "أقصى اليمين ↑" },
              toPortal: { w: 118, h: 55, x: 110, y: 37, label: "أقصى اليمين ↑" },
              portalHint: "امشي أقصى اليمين (X=148) واضغط (↑)",
              toKr: "사헬지대 3", toEn: "Sahel 3",
              text: "📍 مكانك الحالي: (유랑단의 텐트)! ◀ امشي يمين لآخر الشاشة (X=148) واضغط (↑) تدخل (사헬지대 3)."
            },
            {
              fromKr: "사헬지대 3 → 사헬지대 2", fromEn: "Sahel 3 → Sahel 2 ☆",
              fromMinimap: "assets/maps/sahel_3_minimap.png",
              toMinimap: "assets/maps/sahel_2_minimap.png",
              fromPortal: { w: 118, h: 55, x: 110, y: 37, label: "أقصى اليمين ↑" },
              toPortal: { w: 124, h: 77, x: 59, y: 20, label: "بوابة ☆ في النص فوق ↑" },
              portalHint: "امشي أقصى اليمين في Sahel 3 (X=110) واضغط (↑)",
              toKr: "사헬지대 2 (모래바람 부는 언덕 ☆)", toEn: "Sahel 2 & Hill of Sandstorms ☆",
              text: "📍 مكانك الحالي: (사헬지대 3)! ◀ امشي يمين لآخر الشاشة (X=110) واضغط (↑) — وصلت صحراء (사헬지대 2)! ولو زحمة نط لفوق في النص (X=59, Y=20) لبوابة ☆ الخاصة."
            },
            {
              fromKr: "사헬지대 2 (مكانك الحالي!)", fromEn: "Sahel 2 Stay (Lv.40–47 — Zero Travel!)",
              fromMinimap: "assets/maps/sahel_2_minimap.png",
              toMinimap: "assets/maps/sand_hills_minimap.png",
              fromPortal: { w: 124, h: 77, x: 59, y: 20, label: "بوابة ☆ في النص فوق ↑" },
              portalHint: "مفيش سفر! كمّل ون شوت في Sahel 2 أو بوابة ☆ في النص فوق!",
              toKr: "모래바람 부는 언덕 ☆", toEn: "Hill of Sandstorms ☆ (35 Private Rooms)",
              text: "📍 مكانك الحالي: إنت بالفعل جوه صحراء ساهيل 2 (사헬지대 2)! ◀ مفيش أي سفر في لفل 40–47 — كمّل ضرب ون شوت على الأرض المسطحة، ولو زحمة نط لفوق في النص (X=59, Y=20) ودوس (↑) تدخل أوضتك الخاصة (모래바람 부는 언덕 ☆)!"
            }
          ]
        },
        {
          id: "rt-1-ant",
          tier: "party",
          title: "بارتي: الطريق إلى كهف النمل Ant Tunnel 1·2 (جروب Lv.21–30 تحت السولو)",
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
              portalHint: "VIP Cab الأسود (10k) ← #1 개미굴 광장 (Ant Tunnel Park) ← #1 예",
              toKr: "개미굴 광장 → 개미굴 1·2", toEn: "Ant Tunnel Park & 1/2",
              npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab (الأسود بـ 10k: Lith X=178 · Ellinia يمين فوق X=126)",
              extraNpcs: [
                { img: "assets/npcs/npc_mobile_store.png", name: "24 Hr Mobile Store (عربة البوشن جوه Ant Tunnel Park!)", note: "بوشن وشحن نجمات جوه الكهف" },
                { img: "assets/npcs/npc_mr_oh.png", name: "Mr. Oh (المخزن في Sleepywood X=59)", note: "واقف بره شمال تحت" }
              ],
              text: "📍 مكانك الحالي: Ellinia (واقف يمين فوق X=126 قرب المحطة) أو Lith Harbor (واقف شمال وسط الشارع X=178). ◀ 1) كلم التاكسي الأسود (VIP Cab) واختار #1 개미굴 광장 (Ant Tunnel Park — 10,000 ميزو) ← ثم #1 예، هينزلك جوه Ant Tunnel Park وسط الكهف! 2) ميزة رهيبة جوه Ant Tunnel Park: هتلاقي قدامك عربة الأكل (24 Hr Mobile Store) تبيعلك بوشن دم ومانا وتشحن النجمات من غير ما تطلع للمدينة! 3) بوابة Ant Tunnel II في أقصى الشمال فوق شوية (X=20, Y=82).",
              menuPick: {
                npc: "التاكسي الأسود VIP Cab (빅토리아 모범택시)",
                items: [
                  { opt: "#1", kr: "개미굴 광장 (10,000 메소)", ar: "ساحة كهف النمل Ant Tunnel Park", pick: true },
                  { opt: "تأكيد", kr: "예", ar: "موافق — توصيل فوري جوه الكهف" }
                ]
              }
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
      priorityTip: "في المرحلة دي أهم استثمار ليك: سلاح Steel Titans عند Lv.15 ثم Meba عند Lv.25 (أسرع Claw!) + تشيل 2–3 علب نجمات عشان الشحن. ومتصرفش فلوس على خوذ أو دروع غالية لأنك بتطير من الليفلات دي بسرعة!",
      items: [
        { slot: "سلاح Lv.10", name: "Garnier (가니어 — 0 DEX للسلاح / التحول 25)", icon: "assets/items/claw_garnier.png", desc: "من متجر أسلحة Kerning City أول ما تتحول Rogue." },
        { slot: "سلاح Lv.15", name: "Steel Titans (스틸 티탄즈 — 30 DEX)", icon: "assets/items/claw_titans.png", desc: "سلاح لفل 15 الصحيح (هجوم 12 · سرعة Fast 4)." },
        { slot: "سلاح Lv.25 (الأهم!)", name: "Meba (메바 — 50 DEX · Very Fast!)", icon: "assets/items/claw_meba.png", desc: "أسرع Attack Speed (3) في اللعبة — تقدر تكمل بيها من 25 لحد لفل 40–50!", extra: true },
        { slot: "النجمات", name: "Subi → Wolbi / Kumbi (+21 ATT)", icon: "assets/items/star_kumbi.png", desc: "ابدأ بـ Subi، ولما تجمع شوية فلوس هات 2–3 مجموعات Kumbi (+21 ATT)." },
        { slot: "أفرول DEX للمستقبل", name: "Sauna Robe + 10x DEX 100% (اختياري)", icon: "assets/items/robe_blue_sauna.png", desc: "تقدر تجيب 10 سكرولات Overall DEX 100% من Tulkas بـ 350k ميزو يدوك +10 DEX مضمونة طول اللعبة!", extra: true }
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
      goal: "بعد التحول Assassin عند 30، سافر مرة واحدة بس لصحراء ساهيل 2 واقعد ون شوت لحد لفل 47 ← ثم توصيلة جمل 5 ثواني لماجاتيا C-1!",
      weapon: "Meba (Lv.25) أو 메이플 스론즈 (Lv.35 · 0 DEX) ← 메이플 칸데오 (Lv.43) + 3 علب Tobi.",
      bestMap: "사헬지대 2 · 모래바람 부는 언덕 ☆ (Lv.30–47)",
      bestMapWarmup: "من لفل 48: توصيلة جمل 5 ثواني لمعمل ماجاتيا C-1!",
      bestRouteId: "rt-1-sahel",
      statFocus: "ارفع DEX بس على قد الـ Claw الجاية (والباقي كله LUK!)."
    },
    build: {
      statRule: "كمّل بـ Normal DEX: إذا لبست 메이플 스론즈 (Lv.35) أو 메이플 칸데오 (Lv.43) اللي شرطهم 0 DEX هترتاح شوية وتقدر تحط أكتر في LUK، بس افتكر تخلي عندك DEX كافي لو ناوي تلبس Slain في Lv.50 (90 DEX) أو تجهّز Sauna/جير DEX!",
      allLukWarning: "لو استغنيت عن الـ DEX ولبست 메이플 스론즈 / 칸데오 بدون ما تحسب للفل 50–100، ممكن تلاقي نفسك عاجز عن لبس Slain / 갑충 / Red Craven بعدين!",
      partyRouteNote: "تعديل مهارات البارتي (لو هتلعب Ludi PQ كتير في 35–50): تقدر تبدأ بـ Haste 20 الأول ثم Claw Mastery 5 ← Booster 6 ← Critical Throw 30 عشان بارتيات Ludi PQ بتطلب Haste ماكس في الأول.",
      skillRoutes: [
        {
          name: "الترتيب السولو الأساسي للـ Assassin (Critical أولاً ثم Haste)",
          desc: "أفضل ترتيب في 2.0 للفارمينج الفردي السولو — تمشي عليه بالترتيب:",
          sequence: [
            { skill: "Claw Mastery (자벨린 마스터리)", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "3 فقط الأول", whatItDoes: "شرط عشان تفتح الضربة الحرجة والـ Booster + بتزود استيعاب النجمات!" },
            { skill: "Critical Throw (크리티컬 스로우)", krSkill: "크리티컬 스로우", icon: "assets/skills/critical_throw.png", sp: "30 (MAX!)", whatItDoes: "أهم مهارة في الـ 2nd Job! بتخلي 50% من ضرباتك Critical بضعف الضرر (أرقام حمراء كبيرة!)." },
            { skill: "Claw Mastery (자벨린 마스터리)", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "5", whatItDoes: "تفتح ليك Claw Booster و Drain." },
            { skill: "Claw Booster (자벨린 부스터)", krSkill: "자벨린 부스터", icon: "assets/skills/claw_booster.png", sp: "6 الأول", whatItDoes: "بتضاعف سرعة رميك للنجمات! (اسحبها على زرار وجددها كل ما تخلص)." },
            { skill: "Haste (헤이스트)", krSkill: "헤이스트", icon: "assets/skills/haste.png", sp: "20 (MAX!)", whatItDoes: "بتخليك تجري وتنط بسرعة صاروخية (+40 Speed / +20 Jump) في الخريطة." },
            { skill: "Claw Mastery (자벨린 마스터리)", krSkill: "자벨린 마스터리", icon: "assets/skills/claw_mastery.png", sp: "20 (MAX!)", whatItDoes: "كمّلها لـ 20 الأول عشان تثبّت أقل ضرر وتخلي علب النجوم تشيل 200 طلقة زيادة!" },
            { skill: "Claw Booster (자벨린 부스터)", krSkill: "자벨린 부스터", icon: "assets/skills/claw_booster.png", sp: "20 (MAX!)", whatItDoes: "تطويل مدة سرعة الضرب لـ 200 ثانية عشان تريّح إيدك في الفارم الطويل." },
            { skill: "Drain (드레인)", krSkill: "드레인", icon: "assets/skills/drain.png", sp: "28 (بعد 인듀어 3)", whatItDoes: "حط 3 نقط في 인듀어 عشان تفتحها، وبعدها بتسرق دم من الوحوش فتوفّر بوشنات! (الإجمالي 121 SP)" }
          ]
        }
      ],
      skillExplanations: [
        "ملحوظة ذكية ليه مابنمكسش Claw Mastery من البداية: مهارة Lucky Seven ليها دمج ثابت ومش بتعتمد على Mastery، فأحسن حاجه تجيب Critical 30 و Booster و Haste الأول!"
      ],
      patch20Alerts: [
        "من Lv.45 تقدر تدخل Poisonous Mist Forest PQ (독안개의 숲) لو معاك بارتي 3–6 أفراد بيدي 70,000 EXP سريع — موجود تفاصيلها تحت خيار الجروب."
      ]
    },
    maps: {
      verifiedNote: "متأكد من بيانات الخبرة/الساعة وقاعدة الون شوت: ساهيل 2 (30–47 بـ 180k–300k+/ساعة، خلد الرمال 체경비 10.9!) ثم الجمل 5 ثواني لـ C-1 (48+) أسرع بكتير من برج لوديبريوم وبتوفّر أكتر من 45 دقيقة سفر!",
      moveRuleSummary: "السولو #1 (Lv.30→47): خليك في صحراء ساهيل 2 ☆ (1-Shot!). وعند Lv.48: توصيلة الجمل 5 ثواني لمعمل ماجاتيا C-1! (برج الألعاب وممرات الزمن تحت كبديل اختياري).",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "المقر السولو #1: من لفل 30 إلى 47 (ون شوت + صفر سفر!)",
          routeId: "rt-1-sahel",
          name: "صحراء ساهيل 2 وتل العواصف الخاص ☆ (180k–300k+ خبرة/ساعة!)",
          krName: "사헬지대 2 · 모래바람 부는 언덕 ☆ (35 غرفة خاصة)",
          enName: "Sahel 2 & Hill of Sandstorms ☆",
          levelRec: "Lv.30 – Lv.47",
          badge: "🥇 السولو #1 (30→47)",
          badgeType: "primary",
          render: "assets/maps/sahel_2_render.png",
          minimap: "assets/maps/sand_hills_minimap.png",
          mobSprites: [
            { name: "Sand Rat", krName: "모래두더지 (Lv.24)", img: "assets/mobs/sand_rat.png", dropNote: "HP 600 / 55 EXP — ون شوت!" },
            { name: "Scorpion", krName: "스콜피온 (Lv.29)", img: "assets/mobs/scorpion.png", dropNote: "220k–300k+ EXP/ساعة!" }
          ],
          why: "أسرع طريق سولو على الإطلاق بعد الترقية التانية: بتسافر مركب واحد وتفضل في قارة نيهال لحد لفل 82! مع Critical 30 و Booster 6 و Haste 20 بتمسح الخريطة بضربة واحدة وتوفر 45+ دقيقة سفر!",
          moveSignal: "عند Lv.48 امشي شاشة يمين واركب الجمل (#1 마가티아) لمعمل C-1!"
        },
        {
          tier: "alt",
          stepLabel: "بديل اختياري 1 (30–40): برج Eos الدور 94",
          routeId: "rt-2-eos94",
          name: "بديل: برج Eos الدور 94 (Eos Tower 94F)",
          krName: "에오스탑 94층 (루디브리엄)",
          enName: "Eos Tower 94F",
          levelRec: "Lv.30 – Lv.40",
          badge: "🔀 بديل في لوديبريوم",
          badgeType: "mini",
          render: "assets/maps/eos_94_render.png",
          minimap: "assets/maps/eos_94_minimap.png",
          mobSprites: [
            { name: "Black Ratz", krName: "블랙 라츠 (Lv.34)", img: "assets/mobs/black_ratz.png", dropNote: "120k–200k EXP/ساعة" }
          ],
          why: "بديل فقط لو بتحب لوديبريوم أو هتلعب بارتي Ludi PQ — أبطأ من ساهيل 2 لأن تنقّل الأدوار كتير.",
          moveSignal: "الأفضل ساهيل 2 سولو!"
        },
        {
          tier: "alt",
          stepLabel: "بديل اختياري 2 (40–52): ممرات الزمن 1 و 4",
          routeId: "rt-2-pathtime",
          name: "بديل: ممرات الزمن Path of Time 1 ثم 4 (دروب GFA 60%!)",
          krName: "시간의 길 1 → 시간의 길 4 (루디브리엄)",
          enName: "Path of Time 1 & 4 (Ludibrium Clocktower)",
          levelRec: "Lv.40 – Lv.52",
          badge: "🔀 بديل لدروب GFA 60%",
          badgeType: "mini",
          render: "assets/maps/time_path_1_render.png",
          minimap: "assets/maps/time_path_4_minimap.png",
          mobSprites: [
            { name: "Platoon Chronos", krName: "플래툰 크로노스 (Lv.41)", img: "assets/mobs/platoon_chronos.png", dropNote: "دروب Gloves ATT 60%" },
            { name: "Master Chronos", krName: "마스터 크로노스 (Lv.46)", img: "assets/mobs/master_chronos.png", dropNote: "دروب Elixirs" }
          ],
          why: "ممتاز لو عايز تصطاد لفات GFA 60% في لوديبريوم — لكنه أبطأ في الخبرة الصافية والسفر من ون شوت ساهيل 2!",
          moveSignal: "عند 48 سافر C-1 في ماجاتيا!"
        },
        {
          tier: "party",
          stepLabel: "خيارات الجروب / البارتي (تحت السولو)",
          routeId: "rt-2-pathtime",
          name: "جروب 35–52: Ludi PQ / Poisonous Mist Forest PQ (독안개의 숲) / Carnival",
          krName: "루디브리엄 파티퀘스트 (35~50) · 독안개의 숲 (45~70)",
          enName: "Ludibrium PQ & Poisonous Mist Forest PQ",
          levelRec: "Lv.35 – Lv.52",
          badge: "👥 جروب / بارتي",
          badgeType: "party",
          render: "assets/maps/time_path_4_render.png",
          minimap: "assets/maps/ludibrium_minimap.png",
          mobSprites: [
            { name: "Master Chronos", krName: "시간의 길 4 بارتي/سم-تسل", img: "assets/mobs/master_chronos.png", dropNote: "مشاركة الأدوار في Path 4" }
          ],
          why: "من Lv.35 لـ 50 بارتيات Ludi PQ (Eos 101F) و Monster Carnival كويسة لو معاك صحاب، ومن Lv.45 بارتي كويست Poisonous Mist Forest (독안개의 숲) بيدي 70,000 EXP في الجولة — بس محتاج بارتي سريع (<3 دقايق تجميع) وشخصية عندها Knockback. لو لوحدك، Path of Time 1 & 4 سولو أسرع من انتظار البارتي!",
          moveSignal: "لو البارتي مش بيتجمع في 3–5 دقايق، كمل Path of Time سولو!"
        },
        {
          tier: "alt",
          stepLabel: "بديل 1 (30–40): الأرانب الخاصة 25 أوضة ☆",
          routeId: "rt-2-eos94",
          name: "بديل 30–40: مخبأ الأرانب الخاصة (Drumming Bunny ☆ — 25 غرفة)",
          krName: "북치는 토끼의 은신처 (☆ 에오스탑 76~90층)",
          enName: "Drumming Bunny Hideout ☆ (Eos 76~90F)",
          levelRec: "Lv.30 – Lv.40",
          badge: "🔀 بديل 25 غرفة ☆",
          badgeType: "mini",
          render: "assets/maps/eos_94_render.png",
          minimap: "assets/maps/eos_100_minimap.png",
          mobSprites: [
            { name: "Drumming Bunny", krName: "북치는 토끼 (Lv.30)", img: "assets/mobs/drumming_bunny.png", dropNote: "فرصة نادرة لـ Chaos Scroll 60%!" }
          ],
          why: "تنزل من 94F للدور 76~90F وتدخل بوابة ☆ — أوضة مقفولة ليك لو 94F زحمة، وفيها أمل نادر لـ Chaos Scroll 60%.",
          moveSignal: "عند 40 انزل Path of Time 1."
        },
        {
          tier: "alt",
          stepLabel: "بديل 2 (40–52): حدائق السحاب Orbis",
          routeId: "rt-2-pathtime",
          name: "بديل 40–52: حدائق السحاب في Orbis (Cloud Park IV & VI — 904/906)",
          krName: "구름공원 4 · 구름공원 6 (오르비스)",
          enName: "Orbis Cloud Park IV & VI (Pixies)",
          levelRec: "Lv.40 – Lv.52",
          badge: "🔀 بديل هادي في Orbis",
          badgeType: "mini",
          render: "assets/maps/time_path_1_render.png",
          minimap: "assets/maps/cloud_park_4_minimap.png",
          mobSprites: [
            { name: "Lunar Pixie", krName: "루나 픽시 (Lv.45)", img: "assets/mobs/lunar_pixie.png", dropNote: "Cloud Park 4" },
            { name: "Luster Pixie", krName: "러스터 픽시 (Lv.52)", img: "assets/mobs/luster_pixie.png", dropNote: "Cloud Park 6 (906) لـ Lv.50" }
          ],
          why: "أهدى ماب بديل لو برج Ludibrium كله زحمة ومليان لاعيبة.",
          moveSignal: "انقل عند Lv.54 إلى Magatia C-2."
        }
      ],
      minidungeons: [
        { name: "북치는 토끼의 은신처 (Drumming Bunny ☆)", entrance: "جوه Eos Tower 76~90F", level: "30", rooms: "25 غرفة", verdict: "غرفة خاصة فاضية لو 94F زحمة + أمل Chaos Scroll 60%" }
      ],
      extras: [
        "حاجة إضافية في طريقك: وانت في برج Eos، انزل الدور 44F عند Mirgel واشترِ سكرولات Shoes Speed 100% بـ 34k للواحدة على شوز Eisen عشان تمشي أسرع وتمنع الزحلقة.",
        "كويستات اختيارية لفل 36–45 بتدي Gloves ATT 60% مضمونة (لو حابب ميزو إضافي): Subani (Lv.36)، Jane (Lv.40)، Marcel (Lv.40) في Ludi."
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
          tier: "solo",
          title: "1. الطريق السولو (30–40): برج Eos الدور 94 والأرانب الخاصة (76~90F ☆)",
          summaryTime: "🚩 تبدأ منين؟ محطة Orbis Station (أو وسط Ludibrium) | 🎯 رايح فين؟ أقصى شمال Ludibrium ← برج Eos 100F ← النزول لحد 94F أو 76~90F ☆",
          steps: [
            {
              fromKr: "오르비스 정거장", fromEn: "Orbis Station → Ludibrium",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/ludibrium_minimap.png",
              toPortal: { w: 403, h: 101, x: 10, y: 85, label: "باب Eos أقصى الشمال تحت ↑" },
              portalHint: "شباك 이프 (تذكرة 6,000 ميزو #1 루디브리엄) ← ثم ادخل بوابة الرصيف عاليمين!",
              toKr: "루디브리엄", toEn: "Ludibrium Village",
              npcImg: "assets/npcs/npc_orbis_ticket.png", npcName: "موظفة التذاكر 이프 (تشتري التذكرة ثم تركب من الرصيف يمين)",
              text: "📍 مكانك الحالي: داخل مطار أورابيس (오르비스 정거장) — أو لو في مدينة Orbis اطلع للمطار أقصى اليمين فوق. ◀ 1) كلّم موظفة شباك التذاكر «이프» (X=104) واشترِ تذكرة #1 «루디브리엄행 티켓» بـ 6,000 ميزو. 2) امشي يمين وادخل بوابة الرصيف وكلّم موظف البوابة للركوب (السفينة بتتحرك كل 10 دقايق بالظبط :00 و :10 و :20... والرحلة 5 دقايق أمان 100% بدون وحوش) تنزلك في مدينة الألعاب Ludibrium.",
              menuPick: {
                npc: "مطار Orbis — شباك التذاكر 이프 (6,000 메소)",
                items: [
                  { opt: "#1", kr: "루디브리엄행 티켓 (6,000 메소)", ar: "تذكرة لوديبريوم — اشترِ دي ثم ادخل الرصيف عاليمين!", pick: true },
                  { opt: "#2", kr: "엘리니아행 티켓", ar: "إلينيا" },
                  { opt: "#3", kr: "아리안트행 티켓", ar: "الصحراء أريانت" },
                  { opt: "#4", kr: "리프레행 티켓", ar: "الغابة ليفري" }
                ]
              }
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
          tier: "solo",
          title: "2. الطريق السولو (40–52): ممرات الزمن Path of Time 1·4 (والبديل Orbis Cloud Park)",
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
      priorityTip: "لو معكش DEX عالي، اشترِ 메이플 스론즈 (Lv.35) أو 메이플 칸데오 (Lv.43) من الـ 거래소 (0 DEX!). ومتنساش تروح Mirgel في Eos 44F تجيب Shoes Speed 100% بـ 34k للواحدة!",
      items: [
        { slot: "سلاح Lv.35", name: "메이플 스론즈 (0 DEX) أو 다크 가디언 (70 DEX)", icon: "assets/items/claw_maple.png", desc: "لو عامل 0 DEX، 메이플 스론즈 هي الحل الأسهل في السوق." },
        { slot: "سلاح Lv.43 (رائع!)", name: "메이플 칸데오 (0 DEX)", icon: "assets/items/claw_kandayo.png", desc: "أسرع وأقوى Claw تفضل معاك من Lv.43 لحد Lv.60+!" },
        { slot: "نجمات Lv.40", name: "Tobi Throwing-Stars (토비 +23 ATT)", icon: "assets/items/star_tobi.png", desc: "ترقية ممتازة وسعرها حلو بين Kumbi و Ilbi." },
        { slot: "قفازات هجوم", name: "Work Gloves (+5~7 ATT)", icon: "assets/items/gloves_work.png", desc: "قفازات فيها +ATT بتزود ضرب كل نجمة بشكل ملحوظ." },
        { slot: "شوز السرعة", name: "Eisen + Shoes Speed 100% (عند Mirgel 44F)", icon: "assets/items/shoes_red_snowshoes.png", desc: "بـ 34k للسكرول في Eos 44F بتمنع زحلقة التلج وتسرّع مشيك!", extra: true }
      ]
    },
    jobAdvance: {
      hasJobChange: true,
      level: "عند Lv.30",
      title: "التحول للوظيفة الثانية: Assassin (어쌔신 — مسار النجمات)",
      npcImg: "assets/npcs/dark_lord.png",
      npcName: "Dark Lord (커닝시티) ← مدرّب الامتحان (도적 전직교관)",
      mapKr: "커닝시티 도둑의 아지트 ← 커닝시티 북쪽공사장 (أعلى قمة الخريطة) ← 시험장",
      prereq: "Lv.30 + كل نقط الـ SP بتاعة الـ Rogue متصرفة (المتبقي = 0!)",
      steps: [
        "1) تأكد إن باقي الـ SP بتاعك = 0. انزل مقر البار (도둑의 아지트) في وسط Kerning City وكلم Dark Lord هيديك خطاب التوصية (다크로드의 편지).",
        "2) اخرج من Kerning City من البوابة اللي في «أقصى الشمال تحت (X=19, Y=87)» تدخل منطقة البناء (커닝시티 북쪽공사장) ← اطلع الحبال والمنصات لفوق خالص عند أعلى قمة في الخريطة (هتلاقي NPC مدرّب الحرامية 도적 전직교관 واقف فوق!).",
        "3) كلّمه يدخّلك أوضة الاختبار (시험장) ← اقتل وحوش الأوضة لحد ما يقع لك 30 كورة سوداء (Dark Marbles / 검은 구슬 30개) ← سلّمهم له جوه الغرفة تاخد Proof of Hero (영웅의 증거) ← ارجع لـ Dark Lord واختار إجباري: «어쌔신 (Assassin)» (إياك تختار 시프 Bandit)!"
      ]
    }
  },

  // =========================================================================
  // STAGE 3: Lv.50 - Lv.70 (Late Assassin — Pure Solo Magatia & Red-Nose)
  // =========================================================================
  {
    id: "stage-3",
    levelRange: "Lv.50 – Lv.70",
    minLevel: 50,
    maxLevel: 70,
    shortTitle: "المرحلة 3: Magatia (50 → 70)",
    fullTitle: "من لفل 50 لحد لفل 70 — معامل Magatia المسطحة (المسار السولو الأسرع للـ Assassin)",
    jobTitle: "Assassin (أواخر 2nd Job)",
    krJob: "어쌔신 후반 · 순수 사냥",
    icon: "assets/mobs/roid.png",
    quickStart: {
      goal: "تلفّل سولو بسرعة وثبات في معامل Magatia C-1 (48–57) ← C-2 (58–69) من غير أي مراكب وتجهّز نفسك للتحول التالت عند Lv.70.",
      weapon: "Slain (Lv.50 · 90 DEX) ← Dark Gigantic (Lv.60 · 100 DEX) أو Maple Skanda (64 — 0 DEX!) + Tobi.",
      bestMap: "마가티아: 알카드노 연구소 C-1 → C-2",
      bestMapWarmup: "الانتقال من ساهيل 2: توصيلة جمل 5 ثواني فقط!",
      bestRouteId: "rt-3-magatia",
      statFocus: "اجمع LUK على قد ما تقدر وحط DEX بس لو بتجهّز لـ Slain (90) / Gigantic (100) / 갑충 (110)."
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
            { skill: "Haste", krSkill: "헤이스트", icon: "assets/skills/haste.png", sp: "20 (مكتمل)", whatItDoes: "تخليك أسرع في الحركة وجمع الدروب في Magatia." },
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
        "معامل ماجاتيا (알카드노 C-2 و 제뉴미스트 201호) شغالة طول السنة سولو 100% ومبتحتاجش تستنى لا هيلر ولا جروب، وبيّاع المانا والشحن (제리) واقف قدامك بره في الشارع مباشرة!"
      ]
    },
    maps: {
      verifiedNote: "متأكد من قاعدة 1–2 ضربة: C-1 (48–57 بـ 280k–400k/ساعة) ثم C-2 (58–69 بـ 400k–650k+/ساعة ودروب GFA 60%) أسرع بكتير من 201/202 قبل فتح التوأم الخفي عند لفل 70!",
      moveRuleSummary: "خطوة واحدة بدون سفر: معمل C-1 (48→57) ← بوابة واحدة يمين لمعمل C-2 (58→69) — ونأجل 202/201 لما بعد التوأم الخفي في لفل 70!",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "المسار السولو الأساسي #1 (Lv.48 → Lv.69)",
          routeId: "rt-3-magatia",
          name: "معامل Magatia المسطحة: C-1 (48–57) ثم C-2 (58–69 — السولو #1!)",
          krName: "마가티아: 알카드노 C-1 (48~57) → C-2 (58~69)",
          enName: "Magatia: Lab Area C-1 → Lab Area C-2",
          levelRec: "Lv.48 – Lv.69",
          badge: "🥇 السولو #1 (48→69)",
          badgeType: "primary",
          render: "assets/maps/magatia_c2_render.png",
          minimap: "assets/maps/magatia_c2_minimap.png",
          mobSprites: [
            { name: "Roid", krName: "로이드 (Lv.54)", img: "assets/mobs/roid.png", dropNote: "HP 4,400 / دقة 86 — في C-1 و C-2" },
            { name: "Neo Huroid", krName: "네오 휴로이드 (Lv.58)", img: "assets/mobs/neo_huroid.png", dropNote: "HP 5,600 / GFA 60% — 400k–650k+/ساعة!" }
          ],
          why: "أسرع وأريح مسار سولو قبل التوأم الخفي: 1–2 ضربة بسطر واحد مسطح وبدون سفر! البقاء في C-2 لحد 70 أسرع فعلياً من ضرب هومونكولوس (HP 15,500)!",
          moveSignal: "عند Lv.70 روح فوراً El Nath للتحول التالت Hermit — وبعدها ادخل 202/201 بالتوأم الخفي!"
        },
        {
          tier: "party",
          stepLabel: "خيارات الجروب / البارتي (تحت السولو)",
          routeId: "rt-3-golem-deadtrees",
          name: "جروب 45–70: Poisonous Mist Forest PQ / Carnival 2 / Dead Trees 2·4 (죽숲)",
          krName: "독안개의 숲 (45~70) · 몬스터 카니발 2 (51~70) · 죽은 나무의 숲 2·4",
          enName: "Poisonous Mist Forest PQ, Monster Carnival 2 & Dead Trees 2/4",
          levelRec: "Lv.50 – Lv.70",
          badge: "👥 جروب / بارتي فقط",
          badgeType: "party",
          render: "assets/maps/dead_trees_2_render.png",
          minimap: "assets/maps/dead_trees_2_minimap.png",
          mobSprites: [
            { name: "Coolie Zombie", krName: "쿨리 좀비 (Lv.57)", img: "assets/mobs/coolie_zombie.png", dropNote: "Dead Trees 2·4 مع Priest HS" }
          ],
          why: "لو بتلعب مع صحابك (اختياري): غابة الضباب (독안개의 숲 — 70,000 خبرة للجولة) أو الكرنفال 2 أو أشجار الزومبي الميتة ممتازين للجروب. لكن لو بتلعب لوحدك، معامل ماجاتيا (C-2 و 201호) أسرع وأكسب بكتير من انتظار أي جروب!",
          moveSignal: "ما تضيعش وقت في انتظار بارتي — Magatia C-2 شغالة لوحدك في أي وقت."
        },
        {
          tier: "alt",
          stepLabel: "بديل 1 (Lv.62–75): كهوف القراصنة الحمراء",
          routeId: "rt-3-rednose",
          name: "بديل سولو 62–75: كهوف القراصنة الحمراء في Herb Town (Red-Nose 2·3 ☆)",
          krName: "백초마을: 빨간코 해적단 소굴 2 · 3 / 보물섬의 약탈 (☆)",
          enName: "Red-Nose Pirate Den 2 & 3 & Treasure Island ☆",
          levelRec: "Lv.62 – Lv.75",
          badge: "🔀 بديل EXP + Chaos Scroll",
          badgeType: "mini",
          render: "assets/maps/red_nose_2_render.png",
          minimap: "assets/maps/red_nose_3_minimap.png",
          mobSprites: [
            { name: "Kru", krName: "크루 (Lv.68)", img: "assets/mobs/kru.png", dropNote: "دروب Dagger ATT 10%" },
            { name: "Captain", krName: "캡틴 (Lv.70)", img: "assets/mobs/captain.png", dropNote: "دروب Chaos Scroll الغالي جداً!" }
          ],
          why: "Den 2 فيها 12 Kru و 9 Captain، و Den 3 فيها 12 Captain و 6 Kru — ممتازة لو عايز تصطاد Chaos Scroll غالي بس الوحوش بتضرب أقوى من Magatia وبتحتاج دقة أعلى.",
          moveSignal: "لو بتاخد أكتر من 3 ضربات في الوحش، ارجع Magatia C-2 أو 201."
        },
        {
          tier: "alt",
          stepLabel: "بديل 2 (40 غرفة خاصة ☆): قلعة الجولم",
          routeId: "rt-3-golem-deadtrees",
          name: "بديل 52–65: قلعة الـ Golem الخاصة (Collapsed Golem Castle ☆ — 40 غرفة)",
          krName: "무너진 골렘의 성터 (☆ 40 غرفة خاصة!)",
          enName: "Collapsed Golem Castle ☆ (Sleepy Dungeon 4)",
          levelRec: "Lv.52 – Lv.65",
          badge: "🔀 بديل 40 غرفة ☆",
          badgeType: "mini",
          render: "assets/maps/dead_trees_2_render.png",
          minimap: "assets/maps/golem_ruins_minimap.png",
          mobSprites: [
            { name: "Dark Stone Golem", krName: "다크 스톤골렘 (Lv.58)", img: "assets/mobs/dark_stone_golem.png", dropNote: "دروب دروع Lv.60 + Mix Golem (GFA 60%)" }
          ],
          why: "لو C-2 و 201 زحمة جداً، قلعة الجولم ☆ فيها 40 غرفة فاضية دايماً وبينزل منها GFA 60%!",
          moveSignal: "انقل عند 63 لـ 201 أو عند 70 للتحول."
        }
      ],
      minidungeons: [
        { name: "무너진 골렘의 성터 (Collapsed Golem Castle ☆)", entrance: "Sleepy Dungeon 4", level: "55 / 59", rooms: "40 غرفة", verdict: "واسعة وفاضية وبتنزل GFA 60%!" },
        { name: "보물섬의 약탈 (Plunder of Treasure Island ☆)", entrance: "Red-Nose Pirate Den 2", level: "70", rooms: "1 غرفة", verdict: "غرفة واحدة بس — ادخلها لو فاضية لـ Chaos Scroll" },
        { name: "치명적 오류 (Fatal Error ☆)", entrance: "Magatia Area C-1", level: "54", rooms: "1 غرفة", verdict: "غرفة واحدة — لو مشغولة خليك في C-2 العادية" }
      ],
      extras: [
        "مهمات اختيارية للميزو فقط (تحت خالص): عند Lv.36–45 في 4 كويستات بتدي Gloves ATT 60%/10% (Subani، Jane، Marcel، Sakura) لو حابب فلوس زيادة لجيرك — لكن التلفيل الصافي في Magatia أسرع.",
        "جهّز شوية Summoning Rocks (أو ميزانية ليها) قبل ما توصل Lv.70 عشان تشغّل بيها Shadow Partner أول ما تتحول Hermit."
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
          tier: "solo",
          title: "1. الطريق السولو #1 (Lv.48–69): معامل Magatia (C-1 ثم C-2)",
          summaryTime: "🚩 تبدأ منين؟ صحراء Sahel 2 | 🎯 رايح فين؟ كل خريطة بصورتها لحد معمل Alcadno B-1 → C-1 → C-2!",
          steps: [
            {
              fromKr: "사헬지대 2 → 사헬지대 1", fromEn: "Sahel 2 → Sahel 1",
              fromMinimap: "assets/maps/sahel_2_minimap.png",
              toMinimap: "assets/maps/sahel_1_minimap.png",
              fromPortal: { w: 124, h: 77, x: 116, y: 59, label: "أقصى اليمين تحت ← Sahel 1" },
              toPortal: { w: 107, h: 58, x: 79, y: 21, label: "الجمل Camel Cab يمين فوق ↑" },
              portalHint: "من Sahel 2 أقصى اليمين تحت (X=116) ← شاشة واحدة يمين توصل Sahel 1!",
              toKr: "사헬지대 1 (낙타 택시)", toEn: "Sahel 1 (Camel Cab)",
              text: "📍 مكانك الحالي: صحراء Sahel 2. ◀ امشي لأقصى اليمين خالص تحت (X=116) واضغط (↑) ← تدخل Sahel 1 وتلاقي الجمل فوق يمين!"
            },
            {
              fromKr: "사헬지대 1 (낙타 택시) → 마가티아", fromEn: "Sahel 1 Camel Cab → Magatia Town",
              fromMinimap: "assets/maps/sahel_1_minimap.png",
              toMinimap: "assets/maps/magatia_town_minimap.png",
              fromPortal: { w: 107, h: 58, x: 79, y: 21, label: "الجمل 낙타 택시 يمين فوق ↑" },
              toPortal: { w: 456, h: 88, x: 368, y: 57, label: "مبنى Alcadno يمين المدينة ↑" },
              portalHint: "كلّم الجمل (낙타 택시) ← #1 마가티아 (1,500 메소) ← 예!",
              toKr: "마가티아 (المدينة)", toEn: "Magatia Town",
              npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (낙타 택시 — بـ 1,500 ميزو)",
              menuPick: {
                npc: "Camel Cab (낙타 택시 — في Sahel 1 فوق يمين X=79)",
                items: [
                  { opt: "#1", kr: "마가티아 (1,500 메소) → 예", ar: "Magatia — يدخلك المدينة فوراً!", pick: true },
                  { opt: "عند الرجوع", kr: "아리안트 (1,500 메소)", ar: "Ariant (ترجع للصحراء)" }
                ]
              },
              text: "📍 مكانك الحالي: Sahel 1. ◀ نط فوق يمين تكلّم الجمل Camel Cab (낙타 택시 عند X=79, Y=21) واختار #1 «마가티아 (1,500 메소)» ← 예 ينقلك جوه مدينة Magatia في ثانية!"
            },
            {
              fromKr: "마가티아 → 알카드노 협회", fromEn: "Magatia → Alcadno Society",
              fromMinimap: "assets/maps/magatia_town_minimap.png",
              toMinimap: "assets/maps/magatia_alcadno_minimap.png",
              fromPortal: { w: 456, h: 88, x: 368, y: 57, label: "مبنى Alcadno يمين المدينة ↑" },
              toPortal: { w: 90, h: 52, x: 72, y: 37, label: "الباب اليمين المنوّر ↑" },
              portalHint: "امشي يمين بعد بياع البوشن Jerry ← ادخل مبنى Alcadno (X=368)",
              toKr: "알카드노 협회", toEn: "Alcadno Society",
              npcImg: "assets/npcs/npc_jerry.png", npcName: "Jerry (بياع المانا والدم بره يمين تحت X=286!)",
              extraNpcs: [
                { img: "assets/npcs/npc_rosen.png", name: "Rosen (المخزن في النص X=186)", note: "واقف بره في الشارع" }
              ],
              text: "📍 مكانك الحالي: مدينة Magatia (بياع البوشن «Jerry» واقف بره X=286). ◀ امشي يمين بعد Jerry وادخل باب مبنى Alcadno (X=368, Y=57) واضغط (↑)."
            },
            {
              fromKr: "알카드노 협회 → 연구소 중앙게이트", fromEn: "Alcadno Society → Lab Center Gate",
              fromMinimap: "assets/maps/magatia_alcadno_minimap.png",
              toMinimap: "assets/maps/magatia_center_gate_minimap.png",
              fromPortal: { w: 90, h: 52, x: 72, y: 37, label: "الباب اليمين المنوّر ↑" },
              toPortal: { w: 106, h: 50, x: 9, y: 36, label: "بوابة أقصى الشمال ↑" },
              portalHint: "ادخل الباب اليمين المنوّر (X=72, Y=37) واضغط (↑)",
              toKr: "연구소 중앙게이트", toEn: "Lab - Center Gate",
              text: "📍 مكانك الحالي: جوه صالة (알카드노 협회)! ◀ امشي يمين عند الباب الأبيض المنوّر (X=72, Y=37) واضغط (↑) تدخل (연구소 중앙게이트)."
            },
            {
              fromKr: "연구소 중앙게이트 → 연구소 B-1 구역", fromEn: "Center Gate → Lab Area B-1",
              fromMinimap: "assets/maps/magatia_center_gate_minimap.png",
              toMinimap: "assets/maps/magatia_b1_minimap.png",
              fromPortal: { w: 106, h: 50, x: 9, y: 36, label: "بوابة أقصى الشمال ↑" },
              toPortal: { w: 131, h: 52, x: 60, y: 39, label: "البوابة اللي في النص تحت ↑" },
              portalHint: "امشي أقصى الشمال في Center Gate (X=9, Y=36) واضغط (↑)",
              toKr: "연구소 B-1 구역", toEn: "Lab - Area B-1",
              text: "📍 مكانك الحالي: (연구소 중앙게이트)! ◀ امشي شمال خالص (X=9, Y=36) واضغط (↑) تدخل (연구소 B-1 구역)."
            },
            {
              fromKr: "연구소 B-1 구역 → 연구소 C-1 구역", fromEn: "Lab Area B-1 → Lab Area C-1",
              fromMinimap: "assets/maps/magatia_b1_minimap.png",
              toMinimap: "assets/maps/magatia_c1_minimap.png",
              fromPortal: { w: 131, h: 52, x: 60, y: 39, label: "البوابة اللي في النص تحت ↑" },
              toPortal: { w: 106, h: 52, x: 98, y: 30, label: "أقصى اليمين ← C-2" },
              portalHint: "انزل البوابة اللي في النص تحت (X=60, Y=39) واضغط (↑)",
              toKr: "연구소 C-1 구역", toEn: "Lab - Area C-1 (Roid)",
              text: "📍 مكانك الحالي: (연구소 B-1 구역)! ◀ اقف عند البوابة اللي في النص تحت (X=60, Y=39) واضغط (↑) — وصلت معمل (연구소 C-1 구역)!"
            },
            {
              fromKr: "연구소 C-1 구역 → 연구소 C-2 구역", fromEn: "Lab Area C-1 → Lab Area C-2",
              fromMinimap: "assets/maps/magatia_c1_minimap.png",
              toMinimap: "assets/maps/magatia_c2_minimap.png",
              fromPortal: { w: 106, h: 52, x: 98, y: 30, label: "بوابة أقصى اليمين (X=98) ↑" },
              toPortal: { w: 157, h: 52, x: 72, y: 25, label: "في النص وسط (C-2)" },
              portalHint: "امشي أقصى اليمين في C-1 (X=98, Y=30) واضغط (↑)",
              toKr: "연구소 C-2 구역", toEn: "Lab - Area C-2 (Roid & Neo Huroid)",
              text: "📍 مكانك الحالي: معمل ألكادنو C-1. ◀ بوابة واحدة يمين! امشي لأقصى اليمين (X=98, Y=30) واضغط (↑) تدخل (연구소 C-2 구역) مباشرة!"
            }
          ]
        },
        {
          id: "rt-3-rednose",
          tier: "alt",
          title: "بديل: الطريق إلى كهوف القراصنة الحمراء في Herb Town (Red-Nose 2·3 ☆) — Lv.60–75",
          summaryTime: "🚩 تبدأ منين؟ Orbis (Crane) أو Aquarium (Dolphin) | 🎯 رايح فين؟ Herb Town ← الخروج من أقصى اليمين تحت للمزارع ← Old Swamp فوق شمال ← Red-Nose 2·3",
          steps: [
            {
              fromKr: "오르비스 / 아쿠아리움", fromEn: "Orbis → Mu Lung أو Aquarium → Herb Town",
              fromMinimap: "assets/maps/mu_lung_minimap.png",
              toMinimap: "assets/maps/herb_town_minimap.png",
              fromPortal: { w: 447, h: 96, x: 14, y: 68, label: "أقصى الشمال تحت ← طريق Herb Town" },
              toPortal: { w: 274, h: 72, x: 222, y: 57, label: "مخرج المزارع والكهوف يمين تحت ↑" },
              portalHint: "من مطار Orbis كلّم الطائر الأبيض (학) لـ 무릉 (6k فوري!) ← ثم 백초마을 (1.5k) | أو الدولفين #1 백초마을 (10k)",
              toKr: "백초마을 (مخرج يمين تحت)", toEn: "Herb Town",
              npcImg: "assets/npcs/npc_crane.png", npcName: "الطائر الأبيض Crane (학 فوق X=116 — سفر فوري لـ Mu Lung و Herb Town)",
              extraNpcs: [
                { img: "assets/npcs/npc_dolphin.png", name: "Dolphin (الدولفين 돌고래 في الرصيف X=9)", note: "ينقلك من Aquarium بـ #1 백초마을" }
              ],
              text: "📍 مكانك الحالي: مطار Orbis Station أو Aquarium. ◀ طريقتين للوصول في ثانية: (A) من مطار Orbis: كلّم الطائر الأبيض الكبير «학» (واقف في المطار بدون تذكرة ولا انتظار!) واختار «무릉 (6,000 메소)» يطيّرك في ثانية لـ Mu Lung، ولما تنزل كلّم الطائر «학» تاني واختار «백초마을 (1,500 메소)»! (B) من Aquarium: كلّم الدولفين (돌고래) واختار #1 백초마을 (10,000 ميزو) ← #1 예 ينزلك فوراً في رصيف Herb Town (أقصى شمال القرية)!",
              menuPick: {
                npc: "خيارات الطائر الأبيض (학) أو الدولفين (돌고래)",
                items: [
                  { opt: "في مطار Orbis (학)", kr: "무릉 (6,000 메소 — طيران فوري)", ar: "من Orbis إلى Mu Lung بدون انتظار سفينة!", pick: true },
                  { opt: "في Mu Lung (학)", kr: "백초마을 (1,500 메소)", ar: "من Mu Lung إلى Herb Town", pick: true },
                  { opt: "من Aquarium (돌고래 #1)", kr: "백초마을 (10,000 메소) → 예", ar: "توصيل فوري تحت الماء لـ Herb Town!", pick: true }
                ]
              }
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
          tier: "party",
          title: "بارتي وبديل ☆: الطريق إلى قلعة الـ Golem (☆ 40 غرفة) أو Dead Trees 2·4 في El Nath",
          summaryTime: "🚩 تبدأ منين؟ Ellinia / Lith (لـ Golem ☆) أو El Nath (لـ Dead Trees) | 🎯 رايح فين؟ Ant Tunnel Park → Sleepy Dungeon 4 ☆ أو Ice Valley 2 → Dead Trees 2·4",
          steps: [
            {
              fromKr: "개미굴 광장 → 골렘 성터 ☆", fromEn: "Ant Tunnel Park → Collapsed Golem Castle ☆",
              fromMinimap: "assets/maps/ant_park_minimap.png",
              toMinimap: "assets/maps/golem_ruins_minimap.png",
              fromPortal: { w: 244, h: 187, x: 11, y: 145, label: "أقصى الشمال تحت ↑ (Sleepy Dungeons)" },
              portalHint: "VIP Cab (10k) ← #1 개미굴 광장 → أقصى الشمال تحت حتى Dungeon 4 ☆",
              toKr: "무너진 골렘의 성터 (☆)", toEn: "Golem's Castle Ruins ☆ (40 غرفة)",
              npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab (التاكسي الأسود بـ 10k)",
              text: "📍 مكانك الحالي: Ellinia أو Lith Harbor (و عايز Golem ☆). ◀ 1) كلم التاكسي الأسود VIP Cab واختار #1 개미굴 광장 (Ant Tunnel Park — 10,000 ميزو) ← #1 예. 2) من هناك امشي أقصى الشمال تحت خالص (عند X=11, Y=145 — البوابة السفلية الشمال، مش الفوقانية!) وادخل من خريطة للتانية لحد Sleepy Dungeon 4. 3) جواها تلاقي البوابة المضيئة عليها ☆ تدخلك قلعة الجولم (40 أوضة فاضية لوحدك!).",
              menuPick: {
                npc: "VIP Cab (빅토리아 모범택시 — 10k)",
                items: [
                  { opt: "#1", kr: "개미굴 광장 (10,000 메소) → 예", ar: "Ant Tunnel Park — ثم امشي أقصى الشمال تحت!", pick: true }
                ]
              }
            },
            {
              fromKr: "엘나스 → 죽은 나무의 숲 2·4", fromEn: "El Nath → Bullet Taxi → Dead Trees 2 & 4",
              fromMinimap: "assets/maps/el_nath_minimap.png",
              toMinimap: "assets/maps/dead_trees_2_minimap.png",
              fromPortal: { w: 377, h: 113, x: 346, y: 94, label: "تاكسي 45k أقصى اليمين تحت" },
              toPortal: { w: 169, h: 83, x: 144, y: 66, label: "أقصى اليمين تحت ← 3 و 4" },
              portalHint: "Bullet Taxi El Nath (45k) ← #1 엘나스 산맥 : 얼음골짜기2 ← Jeff",
              toKr: "죽은 나무의 숲 2 · 4", toEn: "Forest of Dead Trees 2 & 4",
              npcImg: "assets/npcs/danger_taxi.png", npcName: "Bullet Taxi (위험지역 총알택시 — 45k أقصى يمين El Nath)",
              text: "📍 مكانك الحالي: مدينة El Nath الثلجية. ◀ 1) امشي لأقصى اليمين خالص في الشارع تحت (عند X=346) كلّم التاكسي الأسود واختار #1 엘나스 산맥 : 얼음골짜기2 (Ice Valley 2 بـ 45,000 ميزو) ← #1 예. 2) اطلع الحبل اللي في أقصى الشمال فوق عند Jeff وادخل لبوابة Sharp Cliff 1 ← في Sharp Cliff 1 و 2 اسلك البوابة اللي تحت/يمين تدخل Forest of Dead Trees 1 ← امشي يمين تحت توصل Dead Trees 2 → 3 → 4!",
              menuPick: {
                npc: "Bullet Taxi في El Nath (위험지역 총알택시)",
                items: [
                  { opt: "#1", kr: "엘나스 산맥 : 얼음골짜기2 (45,000 메소) → 예", ar: "Ice Valley 2 (بوابة Jeff على الحبل فوق شمال)", pick: true }
                ]
              }
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "أول ما توصل Lv.64 تقدر تلبس Maple Skanda (0 DEX!) لو لقيتها بسعر حلو، أو تكمل بـ Kandayo + قفازات ATT! وجهّز 2 Refined Dark Crystals للتحول التالت عند لفل 70!",
      items: [
        { slot: "سلاح Lv.43–64", name: "메이플 칸데오 → 메이플 스칸다 (0 DEX!)", icon: "assets/items/claw_maple_skanda.png", desc: "Skanda عند لفل 64 بتديك هجوم عالي ومن غير أي شرط DEX!" },
        { slot: "سلاح Lv.50–60 (بـ DEX)", name: "Dark Slain (90 DEX) / Dark Gigantic (100 DEX)", icon: "assets/items/claw_gigantic.png", desc: "للـ Normal DEX لو جاهز بمعدات DEX كافية.", extra: true },
        { slot: "الخوذة", name: "Dark Identity / Dark Hidehood (أو Zakum Helm)", icon: "assets/items/hat_zakum.png", desc: "Dark Hidehood بتقع من Dark Stone Golem؛ أو لو اشتريت Zakum Helm بـ DEX/LUK.", extra: true },
        { slot: "قفازات الهجوم", name: "Work Gloves (+6~8 ATT) / Moonlight", icon: "assets/items/gloves_steal_pow.png", desc: "أهم قطعة بترفع الضرب في Magatia." },
        { slot: "شوز", name: "Eisen المسكرل Speed (أو Moss Boots Lv.60)", icon: "assets/items/shoes_red_snowshoes.png", desc: "السرعة على Eisen مفيدة جداً خصوصاً لما تروح El Nath في لفل 70.", extra: true },
        { slot: "مهم جداً قبل Lv.70!", name: "Summoning Rocks (للـ Shadow Partner!)", icon: "assets/items/summoning_rock.png", desc: "مهارة الظل في Lv.70 بتستهلك الحجر ده كل مرة — تقدر تشتريهم جاهزين من السوق (거래소) أو تفتح شوب Alcaster في El Nath لاحقاً." }
      ]
    },
    jobAdvance: {
      hasJobChange: false,
      note: "مفيش تحول وظيفي ما بين 50 لـ 70 — ركّز 100% في معامل Magatia (C-2 ثم 201/202)، وحافظ على إن باقي الـ SP بتاعك = 0 لما توصل لفل 70!"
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
      goal: "تتحول Hermit عند 70، وتفتح Flash Jump وتوصل Shadow Partner Lv.21، وتلفّل صاروخ في ماليزيا!",
      weapon: "Scarab 갑충 (Lv.70 · 110 DEX) ← Black Mamba 코브라스티어 (Lv.80 · 120 DEX) ← Casters 캐스터스 (Lv.90 · 130 DEX) + Ilbi!",
      bestMap: "말레이시아: 판타지 테마파크 3 → 스푸키 월드 입구",
      bestMapWarmup: "البداية (70–82): 마가티아 연구소 201호 لحد ما Shadow Partner يوصل Lv.21",
      bestRouteId: "rt-4-malaysia",
      statFocus: "ارفع DEX لحد شرط 갑충/코브라스티어/캐스터스 (110 → 120 → 130 ثم 140 عند Lv.100) والباقي كله LUK!"
    },
    build: {
      statRule: "في المرحلة التالتة كل نقطك رايحة LUK ما عدا اللي محتاجه بس توصل لـ 110 DEX (لـ 갑충) ثم 120 (코브라스티어) و130 (캐스터스) و140 عند لفل 100 (لـ Red Craven)!",
      allLukWarning: "خدعة مهمة في بدايات Lv.70: أول ما تتحول، Shadow Partner لفل 1 بيدوم 60 ثانية بس وضعيف — كمل في Magatia 201 لحد ما توصله Lv.21 (بيبقى 180 ثانية = 3 دقايق كاملة!).",
      partyRouteNote: "تعديل للبارتي (لو هتلعب أغلب وقتك بارتي مجمّع وحوش كتير): تقدر ترفع Avenger لـ 30 بعد Shadow Partner 21 وقبل Meso Up عشان تضرب مجاميع أسرع.",
      skillRoutes: [
        {
          name: "الترتيب السولو الأساسي للـ Hermit (أسرع طريق للـ Flash Jump و Shadow Partner 21)",
          desc: "امشي على الأرقام دي بالحرف بدون ما تشتت نقطك:",
          sequence: [
            { skill: "Shadow Partner (쉐도우 파트너)", krSkill: "쉐도우 파트너", icon: "assets/skills/shadow_partner.png", sp: "1 نقطة أولاً", whatItDoes: "بيطلع نسخة ظل وراك بترمي نجمات إضافية مع كل ضربة! (محتاجة 1 Summoning Rock لكل تفعيل)." },
            { skill: "Avenger (어벤져)", krSkill: "어벤져", icon: "assets/skills/avenger.png", sp: "5 نقط أولاً", whatItDoes: "شوريكن عملاقة بتخبط كذا وحش سوا — ولازم 5 نقط فيها عشان يفتحلك Flash Jump!" },
            { skill: "Flash Jump (플래시 점프)", krSkill: "플래시 점프", icon: "assets/skills/flash_jump.png", sp: "1 فوراً (ثم 20 لاحقاً)", whatItDoes: "قفزة مزدوجة في الهواء! نقطة واحدة بس بتفتحلك الطيران وسط الخريطة في ثانية." },
            { skill: "Shadow Partner (쉐도우 파트너)", krSkill: "쉐도우 파트너", icon: "assets/skills/shadow_partner.png", sp: "21 ثم 30 (MAX)", whatItDoes: "وقّفها عند 21 الأول عشان توصل مدتها لـ 180 ثانية ودمجها يعلى جداً، وبعدين مكسها 30!" },
            { skill: "Avenger (어벤져)", krSkill: "어벤져", icon: "assets/skills/avenger.png", sp: "30 (MAX)", whatItDoes: "تمكسه لتجميع الوحوش وضرب المجموعات بقوة في ملاهي ماليزيا بجانب Lucky Seven." },
            { skill: "Alchemist (알케미스트)", krSkill: "알케미스트", icon: "assets/skills/alchemist.png", sp: "20 (MAX)", whatItDoes: "بيزود فعالية البوشنات لـ 150% ويمدد وقت البفات (توفير فلوس رهيب!)." },
            { skill: "Meso Up (메소 업)", krSkill: "메소 업", icon: "assets/skills/meso_up.png", sp: "20 (MAX)", whatItDoes: "بيدبّل الميزو اللي بيقعلك +50% + بيخلي كل بارتي يطلبك معاه!" },
            { skill: "Flash Jump (플래시 점프)", krSkill: "플래시 점프", icon: "assets/skills/flash_jump.png", sp: "20 (MAX)", whatItDoes: "تمكسها لتطويل مسافة الطيران في الهواء لأقصى حد." }
          ]
        }
      ],
      skillExplanations: [
        "ملحوظة للمبتدئ: Flash Jump مقفول في أول ثانية عند Lv.70 — لازم تحط 5 SP في Avenger عشان ينوّر وتفتحه!",
        "تعديل 2.0: Alchemist مش بيطوّل مدة الـ Buff بتاعة بيض الـ Dragon Nest (بس شغال تمام على كل البوشنات والمشروبات التانية)."
      ],
      patch20Alerts: [
        "في ملاهي ماليزيا (판타지 테마파크 3) وحوش (바이크롤라 Lv.87) أسهل بكتير من قراصنة برج الساعة وبتوقع نجوم الرعد القوية (뇌전 수리검 +25 هجوم) — وتقدر تصطادها لوحدك سولو 100%!"
      ]
    },
    maps: {
      verifiedNote: "متأكد من بيانات ديسمبر 2026: من Lv.70–81 في 202·201호 (بعد رفع خبرة هومونكولوس لـ 488 وسايتي لـ 409!)، ومن 82–93 ملاهي ماليزيا 3 (바이크롤라 36k HP + دروب إلبي)، ومن 94–104 الطاولة المستديرة ☆ (30 أوضة خاصة — تتخطى جالوبيرا 49k HP ودروبه المنخفض 10 ديسمبر!).",
      moveRuleSummary: "خطوة 1 (Lv.70→81): ماجاتيا 202·201호. خطوة 2 (Lv.82→93): توصيلة سبينيل الفورية لماليزيا Theme Park 3! خطوة 3 (Lv.94→104): آخر مركب في حياتك لليفري (الطاولة المستديرة ☆).",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "الخطوة 1: من لفل 70 إلى 81",
          routeId: "rt-4-magatia201",
          name: "معمل Magatia 202 و 201 (700k–1.2M+ خبرة/ساعة!)",
          krName: "마가티아: 제뉴미스트 연구소 202호 · 201호",
          enName: "Magatia: Lab Unit 202 / 201 (Solo Bridge)",
          levelRec: "Lv.70 – Lv.81",
          badge: "🥇 السولو #1 (70→81)",
          badgeType: "primary",
          render: "assets/maps/magatia_202_render.png",
          minimap: "assets/maps/magatia_201_minimap.png",
          mobSprites: [
            { name: "Homunculus", krName: "호문쿨루 (Lv.73)", img: "assets/mobs/homunculus.png", dropNote: "488 خبرة بعد الباتش!" },
            { name: "Saitie", krName: "사이티 (Lv.68)", img: "assets/mobs/saitie.png", dropNote: "409 خبرة + Chaos 60%" }
          ],
          why: "أول ما تتحول Hermit عند 70، طوّر Shadow Partner لـ 21 في 202·201호 (لو بتاخد 4+ ضربات قبل Shadow Partner 15، ارجع C-2 لفلين!).",
          moveSignal: "أول ما توصل Lv.82 وتفتح Shadow Partner 21، سافر علطول مع Spinel إلى ماليزيا!"
        },
        {
          tier: "solo",
          stepLabel: "الخطوة 2: من لفل 82 إلى 93 (توصيلة فورية 3,000 ميزو!)",
          routeId: "rt-4-malaysia",
          name: "ماليزيا: Fantasy Theme Park 3 (1.5M–2.5M+ خبرة/ساعة + Ilbi!)",
          krName: "말레이시아: 판타지 테마파크 3 (바이크롤라)",
          enName: "Malaysia: Fantasy Theme Park 3",
          levelRec: "Lv.82 – Lv.93",
          badge: "🥇 السولو #1 (82→93)",
          badgeType: "primary",
          render: "assets/maps/malaysia_fantasy_3_render.png",
          minimap: "assets/maps/malaysia_fantasy_3_minimap.png",
          mobSprites: [
            { name: "Baichrola", krName: "바이크롤라 (Lv.87)", img: "assets/mobs/vikerola.png", dropNote: "HP 36k / خريطة U مضغوطة + Ilbi!" }
          ],
          why: "توصيلة فورية مع Spinel بـ 3,000 ميزو! خريطة U من 3 أدوار بـ Baichrola (HP 36k) وأمل دروب نجوم Ilbi — وبنتخطى Gallopera (49k HP ودروبه اتقلل في 10 ديسمبر!).",
          moveSignal: "عند Lv.94 سافر آخر مركب في الدليل لليفري (الطاولة المستديرة ☆)."
        },
        {
          tier: "solo",
          stepLabel: "الخطوة 3: من لفل 94 إلى 104 (30 غرفة خاصة ☆!)",
          routeId: "rt-4-leafre-mid",
          name: "قارة Leafre — الطاولة المستديرة للـ Kentaurus ☆ (2.2M–3.5M+/ساعة!)",
          krName: "리프레: 켄타우로스의 원탁 (☆ 30 غرفة خاصة!)",
          enName: "Leafre: Round Table of Kentaurus ☆",
          levelRec: "Lv.94 – Lv.104",
          badge: "🥇 السولو #1 (94→104)",
          badgeType: "primary",
          render: "assets/maps/round_table_render.png",
          minimap: "assets/maps/round_table_minimap.png",
          mobSprites: [
            { name: "Red Kentaurus", krName: "붉은 켄타우로스 (Lv.88)", img: "assets/mobs/red_kentaurus.png", dropNote: "30 أوضة خاصة بدون زحمة" },
            { name: "Blue Kentaurus", krName: "푸른 켄타우로스 (Lv.88)", img: "assets/mobs/blue_kentaurus.png", dropNote: "أ벤져 30 مثالي!" },
            { name: "Black Kentaurus", krName: "검은 켄타우로스 (Lv.88)", img: "assets/mobs/black_kentaurus.png", dropNote: "آخر قارة لحد لفل 136!" }
          ],
          why: "آخر رحلة مركب ليك في الدليل كله وتفضل في ليفري لحد 136! 30 أوضة خاصة ليك لوحدك من غير ما تستنى أي بارتي.",
          moveSignal: "عند Lv.105 ادخل عش التنانين المحمي (Newt Zone ☆)!"
        },
        {
          tier: "party",
          stepLabel: "خيارات الجروب / البارتي (تحت السولو)",
          routeId: "rt-4-clocktower-party",
          name: "جروب 72–100: Saitgil 1 / Lost Time / Twisted Time (듀파) / Crossroad (숲갈)",
          krName: "사잇길 1 · 사라진 시간 (마데테) · 삐뚤어진 시간 (듀파) · 숲의 갈림길",
          enName: "Clocktower Parties, Taiwan Saitgil 1 & Forest Crossroad",
          levelRec: "Lv.72 – Lv.102",
          badge: "👥 جروب / بارتي",
          badgeType: "party",
          render: "assets/maps/lost_time_render.png",
          minimap: "assets/maps/lost_time_minimap.png",
          mobSprites: [
            { name: "Dual Ghost Pirate", krName: "듀얼 파이렛 (Lv.87 — 뒤틀린 시간)", img: "assets/mobs/dual_pirate.png", dropNote: "يحتاج 160 دقة في بارتي Ludi" },
            { name: "Birk", krName: "버크 (Lv.85 — 숲의 갈림길)", img: "assets/mobs/birk.png", dropNote: "1.6M–2.45M EXP/hr في بارتي" }
          ],
          why: "تنفع فقط في بارتي متقسم الأدوار: في تايوان Saitgil 1 الدور التالت بيجيب 800k–1M EXP/ساعة، و Lost Time (마데테) أو Twisted Time (Dual Ghost Pirate) للبارتيات، أو Forest Crossroad (숲갈) مع 6 أفراد في Leafre — لكن لو بتلعب سولو أو البارتي هيتأخر >10 دقايق، ماليزيا فوق أسرع وأكسب!",
          moveSignal: "لو البارتي مش جاهز حالاً، خليك في ماليزيا Theme Park 3 أو Round Table ☆."
        },
        {
          tier: "alt",
          stepLabel: "البديل السولو المضمون (30 غرفة خاصة ☆)",
          routeId: "rt-4-leafre-mid",
          name: "بديل 82–100: قارة Leafre — الطاولة المستديرة للـ Kentaurus (☆ 30 غرفة!)",
          krName: "리프레: 켄타우로스의 원탁 (☆ 30 غرفة خاصة!)",
          enName: "Leafre: Round Table of Kentaurus ☆",
          levelRec: "Lv.82 – Lv.100",
          badge: "🔀 بديل 30 غرفة ☆",
          badgeType: "mini",
          render: "assets/maps/round_table_render.png",
          minimap: "assets/maps/round_table_minimap.png",
          mobSprites: [
            { name: "Red Kentaurus", krName: "붉은 켄타우로스 (Lv.88)", img: "assets/mobs/red_kentaurus.png", dropNote: "1,600 EXP" },
            { name: "Blue Kentaurus", krName: "푸른 켄타우로스 (Lv.88)", img: "assets/mobs/blue_kentaurus.png", dropNote: "1,600 EXP" },
            { name: "Black Kentaurus", krName: "검은 켄타우로스 (Lv.88)", img: "assets/mobs/black_kentaurus.png", dropNote: "1,600 EXP" }
          ],
          why: "أحسن بديل لو ماليزيا زحمة وعايز 30 غرفة خاصة لوحدك! الدور الأول في Round Table ☆ مناسب جداً لرمي النجمات بأمان.",
          moveSignal: "عند Lv.100 البس Red Craven وجهّز نفسك للـ Newts ☆."
        }
      ],
      minidungeons: [
        { name: "켄타우로스의 원탁 (Round Table of Kentaurus ☆)", entrance: "Battlefield of Fire & Water (Leafre)", level: "88", rooms: "30 غرفة", verdict: "أفضل بديل بـ 30 أوضة خاصة لـ Lv.82–100 لو ماليزيا زحمة" }
      ],
      extras: [
        "بديل سولو إضافي للفل 70–82 لو مش في Magatia: خريطة Moonlit Bamboo Forest 3 (월하죽림 3) أو Red-Nose Pirate Den 2·3 في Herb Town.",
        "حاجة اختيارية مفيدة جداً لـ Lv.70+: تقدر تعمل كويست Alcaster's Ancient Book (عجوز El Nath) عشان تشتري منه Summoning Rocks بـ 5k بدل ما تغلى عليك في السوق!"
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
          id: "rt-4-magatia201",
          tier: "solo",
          title: "1. الطريق السولو #1 (Lv.70–81): معمل Magatia غرفة 202 و 201",
          summaryTime: "🚩 تبدأ منين؟ مدينة Magatia | 🎯 رايح فين؟ مبنى Zenumist أقصى الشمال ← كل شاشة بصورتها لحد 202·201!",
          steps: [
            {
              fromKr: "마가티아 → 제뉴미스트 협회", fromEn: "Magatia Town → Zenumist Society",
              fromMinimap: "assets/maps/magatia_town_minimap.png",
              toMinimap: "assets/maps/magatia_zenumist_minimap.png",
              fromPortal: { w: 456, h: 88, x: 28, y: 57, label: "مبنى Zenumist أقصى الشمال ↑" },
              toPortal: { w: 240, h: 181, x: 86, y: 142, label: "الباب تحت الكريستالة ↑" },
              portalHint: "امشي لأقصى شمال مدينة Magatia (X=28, Y=57) واضغط (↑)",
              toKr: "제뉴미스트 협회", toEn: "Zenumist Society",
              npcImg: "assets/npcs/npc_jerry.png", npcName: "Jerry (بياع المانا والبوشن بره يمين تحت X=286!)",
              extraNpcs: [
                { img: "assets/npcs/npc_rosen.png", name: "Rosen (المخزن في النص X=186)", note: "تخزين الأغراض في Magatia" }
              ],
              text: "📍 مكانك الحالي: مدينة Magatia (هات المانا وشحن النجمات من Jerry الأول). ◀ امشي لأقصى الشمال في الشارع (X=28, Y=57) وادخل مبنى Zenumist!"
            },
            {
              fromKr: "제뉴미스트 협회 → 연구소 1층 복도", fromEn: "Zenumist Society → Lab 1st Floor Hallway",
              fromMinimap: "assets/maps/magatia_zenumist_minimap.png",
              toMinimap: "assets/maps/magatia_1f_hall_minimap.png",
              fromPortal: { w: 240, h: 181, x: 86, y: 142, label: "الباب تحت الكريستالة ↑" },
              toPortal: { w: 145, h: 37, x: 106, y: 26, label: "بوابة يمين وسط ↑ (2F)" },
              portalHint: "ادخل الباب اللي تحت الكريستالة الزرقا واضغط (↑)",
              toKr: "연구소 1층 복도", toEn: "Lab - 1st Floor Hallway",
              text: "📍 مكانك الحالي: صالة (제뉴미스트 협회)! ◀ اقف تحت الكريستالة الزرقا الكبيرة (عند القوس في النص تحت X=86, Y=142) واضغط (↑) تدخل ممر الدور الأول!"
            },
            {
              fromKr: "연구소 1층 복도 → 연구소 2층 복도", fromEn: "1st Floor Hallway → 2nd Floor Hallway",
              fromMinimap: "assets/maps/magatia_1f_hall_minimap.png",
              toMinimap: "assets/maps/magatia_2f_hall_minimap.png",
              fromPortal: { w: 145, h: 37, x: 106, y: 26, label: "البوابة يمين الممر (X=106) ↑" },
              toPortal: { w: 144, h: 37, x: 52, y: 24, label: "باب غرفة 202 / 201 ↑" },
              portalHint: "امشي يمين في ممر الدور الأول (X=106, Y=26) واضغط (↑)",
              toKr: "연구소 2층 복도", toEn: "Lab - 2nd Floor Hallway",
              text: "📍 مكانك الحالي: ممر الدور الأول (연구소 1층 복도)! ◀ امشي يمين للبوابة (X=106, Y=26) واضغط (↑) تطلع ممر الدور التاني!"
            },
            {
              fromKr: "연구소 2층 복도 → 연구소 202호 · 201호", fromEn: "2nd Floor Hallway → Lab Unit 202 / 201",
              fromMinimap: "assets/maps/magatia_2f_hall_minimap.png",
              toMinimap: "assets/maps/magatia_202_minimap.png",
              fromPortal: { w: 144, h: 37, x: 52, y: 24, label: "باب غرفة 202 / 201 ↑" },
              portalHint: "ادخل باب غرفة 202 (X=52) أو 201 واضغط (↑)",
              toKr: "제뉴미스트 연구소 202호 · 201호", toEn: "Lab Unit 202 & 201 (Saitie & Homunculus)",
              text: "📍 مكانك الحالي: ممر الدور التاني (연구소 2층 복도)! ◀ ادخل باب غرفة 202 أو 201 جنب بعض بـ (↑) — أرض مسطحة سطر واحد مع التوأم الخفي!"
            }
          ]
        },
        {
          id: "rt-4-malaysia",
          tier: "solo",
          title: "2. الطريق السولو #1 في 2026 (Lv.82–93): ماليزيا Fantasy Theme Park 3 (كل خريطة بصورتها)",
          summaryTime: "🚩 تبدأ منين؟ أي مدينة عند Spinel | 🎯 رايح فين؟ Trend Zone ← Outskirts ← Muddy Banks 1–3 ← Kampung ← Hibiscus 1–2 ← FTP 1–3",
          screenshot: "assets/blog/1610_3.png",
          screenshotCaption: "شكل مرشدة السفر Spinel (스피넬) جوه اللعبة وبوابة السفر الزرقاء بجانبها",
          steps: [
            {
              fromKr: "أي مدينة (스피넬) → 트렌드 존 메트로폴리스", fromEn: "Spinel → Trend Zone Metropolis",
              fromMinimap: "assets/maps/henesys_minimap.png",
              toMinimap: "assets/maps/malaysia_trend_minimap.png",
              toPortal: { w: 306, h: 89, x: 298, y: 73, label: "أقصى اليمين تحت (X=298) ↑" },
              portalHint: "كـلّـم Spinel (스피넬) ← #1 예 ← طابق كلمة «말레이시아» ← #1 예 (3k)",
              toKr: "트렌드 존 메트로폴리스", toEn: "Trend Zone Metropolis (Malaysia)",
              npcImg: "assets/npcs/spinel.png", npcName: "Spinel (스피넬 — بـ 3,000 ميزو)",
              text: "📍 مكانك الحالي: أي مدينة رئيسية. ◀ كلّم Spinel (스피넬) ← #1 예 ← طابق كلمة «말레이시아» (4 حروف تبدأ بـ 말) ← #1 예 (3,000 ميزو) تنزل Trend Zone!",
              menuPick: {
                npc: "Spinel World Tour (스피넬 — سفر ماليزيا 3,000 ميزو)",
                items: [
                  { opt: "#1", kr: "버섯신사 / 일본", ar: "اليابان" },
                  { opt: "#2", kr: "쇼와마을", ar: "Showa" },
                  { opt: "#3", kr: "말레이시아 (3,000 메소)", ar: "ماليزيا — طابق كلمة 말레이시아!", pick: true },
                  { opt: "#4", kr: "대만", ar: "تايوان" },
                  { opt: "#5", kr: "중국", ar: "الصين" }
                ]
              }
            },
            {
              fromKr: "트렌드 존 메트로폴리스 → 메트로폴리스 외곽", fromEn: "Trend Zone → Outskirts of Muddy Banks",
              fromMinimap: "assets/maps/malaysia_trend_minimap.png",
              toMinimap: "assets/maps/malaysia_outskirts_minimap.png",
              fromPortal: { w: 306, h: 89, x: 298, y: 73, label: "أقصى اليمين تحت (X=298) ↑" },
              toPortal: { w: 144, h: 95, x: 135, y: 80, label: "أقصى اليمين تحت ↑" },
              portalHint: "امشي أقصى اليمين تحت في Trend Zone (X=298) واضغط (↑)",
              toKr: "메트로폴리스 외곽", toEn: "Outskirts of Muddy Banks",
              npcImg: "assets/npcs/npc_chiang.png", npcName: "Chiang (متجر Trend Zone يمين تحت X=199)",
              text: "📍 مكانك الحالي: مدينة Trend Zone! ◀ امشي أقصى اليمين تحت (X=298, Y=73) واضغط (↑) تدخل (메트로폴리스 외곽)."
            },
            {
              fromKr: "메트로폴리스 외곽 → 진흙강 1", fromEn: "Outskirts → Muddy Banks 1",
              fromMinimap: "assets/maps/malaysia_outskirts_minimap.png",
              toMinimap: "assets/maps/malaysia_muddy_1_minimap.png",
              fromPortal: { w: 144, h: 95, x: 135, y: 80, label: "أقصى اليمين تحت ↑" },
              toPortal: { w: 149, h: 94, x: 137, y: 33, label: "أقصى اليمين فوق ↑" },
              portalHint: "امشي أقصى اليمين تحت (X=135, Y=80) واضغط (↑)",
              toKr: "진흙강 1", toEn: "Muddy Banks 1",
              text: "📍 مكانك الحالي: (메트로폴리스 외곽)! ◀ امشي أقصى اليمين تحت (X=135, Y=80) واضغط (↑) تدخل (진흙강 1)."
            },
            {
              fromKr: "진흙강 1 → 진흙강 2", fromEn: "Muddy Banks 1 → Muddy Banks 2",
              fromMinimap: "assets/maps/malaysia_muddy_1_minimap.png",
              toMinimap: "assets/maps/malaysia_muddy_2_minimap.png",
              fromPortal: { w: 149, h: 94, x: 137, y: 33, label: "أقصى اليمين فوق (X=137) ↑" },
              toPortal: { w: 127, h: 71, x: 119, y: 53, label: "أقصى اليمين تحت ↑" },
              portalHint: "اطلع المنصة أقصى اليمين فوق (X=137, Y=33) واضغط (↑)",
              toKr: "진흙강 2", toEn: "Muddy Banks 2",
              text: "📍 مكانك الحالي: (진흙강 1)! ◀ اطلع الحبل والمنصة العلوية أقصى اليمين فوق (X=137, Y=33) واضغط (↑) تدخل (진흙강 2)."
            },
            {
              fromKr: "진흙강 2 → 진흙강 3", fromEn: "Muddy Banks 2 → Muddy Banks 3",
              fromMinimap: "assets/maps/malaysia_muddy_2_minimap.png",
              toMinimap: "assets/maps/malaysia_muddy_3_minimap.png",
              fromPortal: { w: 127, h: 71, x: 119, y: 53, label: "أقصى اليمين تحت ↑" },
              toPortal: { w: 134, h: 66, x: 127, y: 30, label: "أقصى اليمين فوق ↑" },
              portalHint: "امشي أقصى اليمين تحت (X=119, Y=53) واضغط (↑)",
              toKr: "진흙강 3", toEn: "Muddy Banks 3",
              text: "📍 مكانك الحالي: (진흙강 2)! ◀ امشي أقصى اليمين تحت (X=119, Y=53) واضغط (↑) تدخل (진흙강 3)."
            },
            {
              fromKr: "진흙강 3 → 캄풍 마을", fromEn: "Muddy Banks 3 → Kampung Village",
              fromMinimap: "assets/maps/malaysia_muddy_3_minimap.png",
              toMinimap: "assets/maps/malaysia_kampung_minimap.png",
              fromPortal: { w: 134, h: 66, x: 127, y: 30, label: "أقصى اليمين فوق ↑" },
              toPortal: { w: 153, h: 87, x: 143, y: 70, label: "أقصى اليمين تحت ↑" },
              portalHint: "اطلع أقصى اليمين فوق (X=127, Y=30) واضغط (↑)",
              toKr: "캄풍 마을", toEn: "Kampung Village",
              npcImg: "assets/npcs/npc_ali.png", npcName: "Ali (بياع المانا والبوشن شمال تحت X=33)",
              text: "📍 مكانك الحالي: (진흙강 3)! ◀ اطلع أقصى اليمين فوق (X=127, Y=30) واضغط (↑) توصل قرية (캄풍 마을) — التاجر Ali واقف شمال تحت يشحنلك نجومك!"
            },
            {
              fromKr: "캄풍 마을 → 히비스커스 길 1", fromEn: "Kampung Village → Hibiscus Road 1",
              fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
              toMinimap: "assets/maps/malaysia_hibiscus_1_minimap.png",
              fromPortal: { w: 153, h: 87, x: 143, y: 70, label: "أقصى اليمين تحت (X=143) ↑" },
              toPortal: { w: 138, h: 69, x: 120, y: 40, label: "أقصى اليمين وسط ↑" },
              portalHint: "اخرج من Kampung أقصى اليمين تحت (X=143, Y=70) واضغط (↑)",
              toKr: "히비스커스 길 1", toEn: "Hibiscus Road 1",
              text: "📍 مكانك الحالي: قرية (캄풍 마을)! ◀ امشي أقصى اليمين تحت (X=143, Y=70) واضغط (↑) تدخل (히비스커스 길 1)."
            },
            {
              fromKr: "히비스커스 길 1 → 히비스커스 길 2", fromEn: "Hibiscus Road 1 → Hibiscus Road 2",
              fromMinimap: "assets/maps/malaysia_hibiscus_1_minimap.png",
              toMinimap: "assets/maps/malaysia_hibiscus_2_minimap.png",
              fromPortal: { w: 138, h: 69, x: 120, y: 40, label: "أقصى اليمين وسط ↑" },
              toPortal: { w: 138, h: 119, x: 132, y: 42, label: "أقصى اليمين فوق ↑" },
              portalHint: "امشي أقصى اليمين وسط (X=120, Y=40) واضغط (↑)",
              toKr: "히비스커스 길 2", toEn: "Hibiscus Road 2",
              text: "📍 مكانك الحالي: (히비스커스 길 1)! ◀ امشي أقصى اليمين وسط (X=120, Y=40) واضغط (↑) تدخل (히비스커스 길 2)."
            },
            {
              fromKr: "히비스커스 길 2 → 판타지 테마파크 1", fromEn: "Hibiscus Road 2 → Fantasy Theme Park 1",
              fromMinimap: "assets/maps/malaysia_hibiscus_2_minimap.png",
              toMinimap: "assets/maps/malaysia_ftp_1_minimap.png",
              fromPortal: { w: 138, h: 119, x: 132, y: 42, label: "أقصى اليمين فوق (X=132) ↑" },
              toPortal: { w: 145, h: 111, x: 139, y: 94, label: "أقصى اليمين تحت ↑" },
              portalHint: "اطلع أقصى اليمين فوق (X=132, Y=42) واضغط (↑)",
              toKr: "판타지 테마파크 1", toEn: "Fantasy Theme Park 1",
              text: "📍 مكانك الحالي: (히비스커스 길 2)! ◀ اطلع المنصة أقصى اليمين فوق (X=132, Y=42) واضغط (↑) تدخل (판타지 테마파크 1)."
            },
            {
              fromKr: "판타지 테마파크 1 → 판타지 테마파크 2", fromEn: "Fantasy Theme Park 1 → Theme Park 2",
              fromMinimap: "assets/maps/malaysia_ftp_1_minimap.png",
              toMinimap: "assets/maps/malaysia_ftp_2_minimap.png",
              fromPortal: { w: 145, h: 111, x: 139, y: 94, label: "أقصى اليمين تحت ↑" },
              toPortal: { w: 104, h: 94, x: 98, y: 77, label: "أقصى اليمين تحت ↑" },
              portalHint: "امشي أقصى اليمين تحت (X=139, Y=94) واضغط (↑)",
              toKr: "판타지 테마파크 2", toEn: "Fantasy Theme Park 2",
              text: "📍 مكانك الحالي: (판타지 테마파크 1)! ◀ انزل على الأرض وامشي أقصى اليمين تحت (X=139, Y=94) واضغط (↑) تدخل (판타지 테마파크 2)."
            },
            {
              fromKr: "판타지 테마파크 2 → 판타지 테마파크 3", fromEn: "Fantasy Theme Park 2 → Theme Park 3",
              fromMinimap: "assets/maps/malaysia_ftp_2_minimap.png",
              toMinimap: "assets/maps/malaysia_fantasy_3_minimap.png",
              fromPortal: { w: 104, h: 94, x: 98, y: 77, label: "أقصى اليمين تحت ↑" },
              toPortal: { w: 138, h: 79, x: 130, y: 62, label: "بوابة Spooky يمين تحت (لفل 92+)" },
              portalHint: "امشي أقصى اليمين تحت (X=98, Y=77) واضغط (↑)",
              toKr: "판타지 테마파크 3", toEn: "Fantasy Theme Park 3",
              text: "📍 مكانك الحالي: (판타지 테마파크 2)! ◀ امشي أقصى اليمين تحت (X=98, Y=77) واضغط (↑) — وصلت ملاهي 3 (판타지 테마파크 3) مكان صيد لفل 82–93!"
            }
          ]
        },
        {
          id: "rt-4-clocktower-party",
          tier: "party",
          title: "3. طريق الجروب (برج ساعة Ludi): Lost Time & Twisted Time (Dual Pirates) — للبارتي فقط",
          summaryTime: "🚩 تبدأ منين؟ وسط Ludibrium | 🎯 رايح فين؟ برج الساعة في النص تحت ← Whirlpool of Time (Lost Time) ثم Path of Time → Forgotten Path 4 (Dual Ghost Pirates)",
          steps: [
            {
              fromKr: "루디브리엄 (중앙 탑)", fromEn: "Ludibrium Clocktower → Whirlpool / Twisted Time",
              fromMinimap: "assets/maps/ludibrium_minimap.png",
              toMinimap: "assets/maps/lost_time_minimap.png",
              fromPortal: { w: 403, h: 101, x: 222, y: 80, label: "برج الساعة في النص تحت ↑" },
              portalHint: "انزل برج الساعة في نص Ludi ← Whirlpool of Time ← Forgotten Path 4",
              toKr: "사라진 시간 / 삐뚤어진 시간", toEn: "Lost Time & Twisted Time (Party Only)",
              text: "📍 مكانك الحالي: مدينة Ludibrium (فقط لو رايح مع بارتي!). ◀ 1) ادخل برج الساعة من البوابة اللي في النص تحت (X=222) وانزل للـ Terrace ثم Crossroad of Time ← انزل البوابة اللي في النص تحت لحد Whirlpool of Time. 2) البوابة شمال أو يمين في Whirlpool توديك Lost Time (사라진 시간)، ولـ Dual Pirates (삐뚤어진 시간): انزل من قاع Whirlpool لـ Path of Time ← اخرج أقصى اليمين تحت (Forgotten Path 1→4) ← ادخل البوابة السفلية يمين. (وللـ بارتي الأشهر Saitgil 1 فموجود في تايوان Night Market عبر Spinel #4 대만)."
            }
          ]
        },
        {
          id: "rt-4-leafre-mid",
          tier: "alt",
          title: "4. الطريق السولو (Lv.94–104): Leafre → الطاولة المستديرة (Kentaurus Round Table ☆)",
          summaryTime: "🚩 تبدأ منين؟ Orbis Station | 🎯 رايح فين؟ كل خريطة بصورتها من Leafre شمال لحد 켄타우로스의 원탁 ☆ (30 غرفة)",
          steps: [
            {
              fromKr: "오르비스 정거장 → 리프레", fromEn: "Orbis Station → Leafre Town",
              fromMinimap: "assets/maps/orbis_station_minimap.png",
              toMinimap: "assets/maps/leafre_minimap.png",
              fromPortal: { w: 292, h: 58, x: 104, y: 38, label: "شباك 이프 (X=104) ثم الرصيف يمين" },
              toPortal: { w: 336, h: 102, x: 11, y: 80, label: "مخرج الغابة أقصى الشمال تحت ↑!" },
              portalHint: "شباك 이프 (تذكرة 6,000 ميزو #4 리프레) ← الرصيف يمين",
              toKr: "리프레", toEn: "Leafre Town",
              npcImg: "assets/npcs/npc_sly.png", npcName: "Sly (متجر المانا والبوشن شمال تحت Leafre X=110)",
              extraNpcs: [
                { img: "assets/npcs/npc_orbis_ticket.png", name: "موظفة التذاكر 이프 (في مطار Orbis)", note: "تذكرة #4 리프레 بـ 6,000 ميزو" },
                { img: "assets/npcs/npc_koscu.png", name: "Koscu (المخزن في النص تحت X=138)", note: "تخزين الأغراض في Leafre" }
              ],
              text: "📍 مكانك الحالي: مطار أورابيس! ◀ اشترِ تذكرة #4 «리프레행 티켓» بـ 6,000 ميزو من «이프» واركب من الرصيف عاليمين لقرية ليفري!",
              menuPick: {
                npc: "مطار Orbis — شباك التذاكر 이프 (6,000 메소)",
                items: [
                  { opt: "#1", kr: "루디브리엄행 티켓", ar: "لوديبريوم" },
                  { opt: "#2", kr: "엘리니아행 티켓", ar: "إلينيا" },
                  { opt: "#3", kr: "아리안트행 티켓", ar: "الصحراء أريانت" },
                  { opt: "#4", kr: "리프레행 티켓 (6,000 메소)", ar: "الغابة ليفري — اشترِ دي!", pick: true }
                ]
              }
            },
            {
              fromKr: "리프레 → 리프레 서쪽 숲", fromEn: "Leafre → West Leafre Forest",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/leafre_west_forest_minimap.png",
              fromPortal: { w: 336, h: 102, x: 11, y: 80, label: "أقصى الشمال تحت (X=11) ↑" },
              toPortal: { w: 149, h: 92, x: 10, y: 66, label: "أقصى الشمال تحت ↑" },
              portalHint: "امشي أقصى الشمال تحت في Leafre (X=11, Y=80) واضغط (↑)",
              toKr: "리프레 서쪽 숲", toEn: "West Leafre Forest",
              text: "📍 مكانك الحالي: قرية ليفري! ◀ هات بوشناتك من Sly (X=110) وامشي أقصى الشمال تحت (X=11, Y=80) واضغط (↑) تدخل (리프레 서쪽 숲)."
            },
            {
              fromKr: "리프레 서쪽 숲 → 미나르숲 서쪽 경계", fromEn: "West Leafre Forest → West Border",
              fromMinimap: "assets/maps/leafre_west_forest_minimap.png",
              toMinimap: "assets/maps/leafre_west_border_minimap.png",
              fromPortal: { w: 149, h: 92, x: 10, y: 66, label: "أقصى الشمال تحت ↑" },
              toPortal: { w: 195, h: 113, x: 10, y: 87, label: "أقصى الشمال تحت ↑" },
              portalHint: "امشي أقصى الشمال (X=10, Y=66) واضغط (↑)",
              toKr: "미나르숲 서쪽 경계", toEn: "Minar Forest: West Border",
              text: "📍 مكانك الحالي: (리프레 서쪽 숲)! ◀ امشي أقصى الشمال (X=10, Y=66) واضغط (↑) تدخل (미나르숲 서쪽 경계)."
            },
            {
              fromKr: "미나르숲 서쪽 경계 → 털복숭이의 숲", fromEn: "West Border → Cranky Forest",
              fromMinimap: "assets/maps/leafre_west_border_minimap.png",
              toMinimap: "assets/maps/leafre_cranky_forest_minimap.png",
              fromPortal: { w: 195, h: 113, x: 10, y: 87, label: "أقصى الشمال تحت ↑" },
              toPortal: { w: 182, h: 92, x: 92, y: 77, label: "البوابة في النص تحت ↑" },
              portalHint: "امشي أقصى الشمال (X=10, Y=87) واضغط (↑)",
              toKr: "털복숭이의 숲", toEn: "Cranky Forest",
              text: "📍 مكانك الحالي: (미나르숲 서쪽 경계)! ◀ امشي أقصى الشمال (X=10, Y=87) واضغط (↑) تدخل (털복숭이의 숲)."
            },
            {
              fromKr: "털복숭이의 숲 → 붉은 켄타우로스의 영역", fromEn: "Cranky Forest → Area of Red Kentaurus",
              fromMinimap: "assets/maps/leafre_cranky_forest_minimap.png",
              toMinimap: "assets/maps/leafre_red_centaur_minimap.png",
              fromPortal: { w: 182, h: 92, x: 92, y: 77, label: "البوابة في النص تحت (X=92) ↑" },
              toPortal: { w: 134, h: 121, x: 124, y: 35, label: "أقصى اليمين فوق ↑" },
              portalHint: "ادخل البوابة اللي في النص تحت (X=92, Y=77) واضغط (↑)",
              toKr: "붉은 켄타우로스의 영역", toEn: "The Area of Red Kentaurus",
              text: "📍 مكانك الحالي: (털복숭이의 숲)! ◀ اقف في نص الشاشة تحت (X=92, Y=77) واضغط (↑) تدخل (붉은 켄타우로스의 영역)."
            },
            {
              fromKr: "붉은 켄타우로스의 영역 → 불과 물의 전장", fromEn: "Red Kentaurus → Battlefield of Fire & Water",
              fromMinimap: "assets/maps/leafre_red_centaur_minimap.png",
              toMinimap: "assets/maps/leafre_fire_water_minimap.png",
              fromPortal: { w: 134, h: 121, x: 124, y: 35, label: "البوابة العلوية يمين فوق (X=124) ↑" },
              toPortal: { w: 131, h: 112, x: 112, y: 62, label: "بوابة ☆ يمين وسط ↑" },
              portalHint: "اطلع أقصى اليمين فوق (X=124, Y=35) واضغط (↑)",
              toKr: "불과 물의 전장", toEn: "Battlefield of Fire and Water",
              text: "📍 مكانك الحالي: (붉은 켄타우로스의 영역)! ◀ اطلع الحبال لفوق يمين عند البوابة العلوية (X=124, Y=35) واضغط (↑) تدخل (불과 물의 전장)."
            },
            {
              fromKr: "불과 물의 전장 → 켄타우로스의 원탁 ☆", fromEn: "Battlefield → Kentaurus Round Table ☆",
              fromMinimap: "assets/maps/leafre_fire_water_minimap.png",
              toMinimap: "assets/maps/round_table_minimap.png",
              fromPortal: { w: 131, h: 112, x: 112, y: 62, label: "بوابة ☆ المنوّرة يمين وسط ↑" },
              portalHint: "ادخل بوابة النجمة ☆ يمين وسط (X=112, Y=62) واضغط (↑)",
              toKr: "켄타우로스의 원탁 ☆", toEn: "Kentaurus Round Table ☆ (30 Private Rooms)",
              text: "📍 مكانك الحالي: (불과 물의 전장)! ◀ اقف عند البوابة المنوّرة يمين وسط (X=112, Y=62) واضغط (↑) تدخل الطاولة المستديرة (30 أوضة خاصة)!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في المرحلة دي سعر نجمات Ilbi (+25 ATT) رخص وبقى ~400k–860k بفضل ماليزيا! اشترِها جاهزة من السوق، بس الأول ظبّط الـ Claw (흑갑충/청갑충 عند 70 ← 코브라스티어 عند 80 ← 캐스터스 عند 90) وقفازات هجوم (+7~10 ATT)!",
      items: [
        { slot: "Claw Lv.70–90", name: "흑갑충/청갑충 (110 DEX) ← 코브라스티어 (120) ← 캐스터스 (130)", icon: "assets/items/claw_scarab.png", desc: "أقوى تسلسل أسلحة للـ Hermit من لفل 70 لـ 99." },
        { slot: "نجمات Lv.55–70 (ميتا 2026)", name: "نجوم الرعد (뇌전 수리검 +25 ATT) ← ثم إلبي (일비 표창 +27 ATT)", icon: "assets/items/star_steely.png", desc: "رخصت 뇌전 수리검 في السوق بسبب Baichrola — اشتريها جاهزة من السوق ثم رقّي لـ 일비 표창!" },
        { slot: "اللبس Lv.70–80", name: "Brown Stud (M) / Red Ruteed (F) / Green Pirate", icon: "assets/items/top_brown_stud.png", desc: "Brown Stud رخيص ومتوفر بكثرة في السوق.", extra: true },
        { slot: "القبعة", name: "Zakum Helm (50) → Targa Hat (LUK) / Scarlion (DEX)", icon: "assets/items/hat_targa.png", desc: "Zakum يكفي، أو عند Lv.90+ تقدر تجيب Targa/Scarlion.", extra: true },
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
    shortTitle: "المرحلة 5: Newts & Squids (100 → 120)",
    fullTitle: "من لفل 100 لحد لفل 120 — عش التنانين المحمي ☆ (السولو #1 في 2.0) وتحويش ميزانية الـ Night Lord",
    jobTitle: "Hermit (تأهيل 4th Job)",
    krJob: "허밋 후반 · 4차 준비",
    icon: "assets/items/claw_red_craven.png",
    quickStart: {
      goal: "توصل لفل 120 في أسرع مسار سولو (Newt Secured Zone ☆) وتحوّش 10M + فلوس كتاب Triple Throw 20!",
      weapon: "Red Craven (Lv.100 — 140 DEX!) + نجمات Ilbi (+25 ATT).",
      bestMap: "리프레: 뉴트 보호구역 (☆ 30 غرفة خاصة)",
      bestMapWarmup: "البداية (100–105): كمل مع Gallopera في 스푸키 월드 입구 بأمان",
      bestRouteId: "rt-5-newts",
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
            { skill: "Alchemist & Avenger", krSkill: "알케미스트 · 어벤져", icon: "assets/skills/alchemist.png", sp: "20 / 30", whatItDoes: "توفير بوشنات في الـ Newts و Gallopera." },
            { skill: "Shadow Web (쉐도우 웹)", krSkill: "쉐도우 웹", icon: "assets/skills/shadow_web.png", sp: "11 (أو Drain — الباقي 0)", whatItDoes: "تقدر تثبت بيها الوحوش أو تكمل Drain — المهم الباقي = 0 SP قبل Lv.120." }
          ]
        }
      ],
      skillExplanations: [
        "Flash Jump لما بيبقى Lv.20 بيخليك تلف الخرائط الواسعة في Leafre و Temple of Time أسرع من كل الوظائف التانية تقريباً!"
      ],
      patch20Alerts: [
        "ميزة ذهبية للعب الفردي: بدل الخناق على خرائط التنانين، تقدر تدخل البوابة اللي عليها نجمة صفرا (☆) جوه (망가진 용의 둥지) تدخّلك أوضة خاصة مقفولة ليك لوحدك من ضمن 30 أوضة (뉴트 보호구역 ☆)!"
      ]
    },
    maps: {
      verifiedNote: "متأكد من بيانات الإنترنت (namu.wiki و Tamagotch): Squids (위바협 2) هي #1 للـ 5-player Party (3.7M–4.5M/ساعة مع SE+HS) لكن سولو كفاءتها بتقل بسبب السباحة وكبر الخريطة. للسولو الصافي، كمل لـ Lv.105 في Spooky World Ent. (Safe Spots + GFA 60%) ثم انقل لـ Newt Secured Zone ☆ (30 غرفة خاصة)!",
      moveRuleSummary: "خطوة 1 (Lv.100→105): البس Red Craven وكمل سولو بأمان مع Gallopera في Spooky World Ent. خطوة 2 (Lv.105→120 — السولو #1): انقل على عش التنانين المحمي في Leafre (뉴트 보호구역 ☆ — 30 غرفة خاصة!).",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "الخطوة 1: من لفل 100 إلى 105",
          routeId: "rt-5-spooky",
          name: "ماليزيا: Spooky World Entrance (استمرار آمن بـ Red Craven لـ 105)",
          krName: "말레이시아: 스푸키 월드 입구 (갤러페라 Lv.94)",
          enName: "Malaysia: Spooky World Entrance (Gallopera)",
          levelRec: "Lv.100 – Lv.105",
          badge: "🥇 السولو #1 (100→105)",
          badgeType: "primary",
          render: "assets/maps/malaysia_fantasy_3_render.png",
          minimap: "assets/maps/malaysia_spooky_ent_minimap.png",
          mobSprites: [
            { name: "Gallopera", krName: "갤러페라 (Lv.94)", img: "assets/mobs/gallopera.png", dropNote: "HP 43k / EXP 2,500 + GFA 60%!" }
          ],
          why: "أول ما تركّب Red Craven عند Lv.100، Gallopera بتحتاج 139 دقة بس، وبتقدر تقف في النقط الآمنة (Safe Spots) في الدور الأول يمين وشمال وتحصد EXP ممتاز + دروب GFA 60% تحوّش بيه للـ 120 من غير أي خسارة بوشنات!",
          moveSignal: "أول ما توصل Lv.105 وتلاقي نفسك بتموّت الـ Newts في 2–3 ضربات، انقل فوراً لـ Leafre (Newt Secured Zone ☆)!"
        },
        {
          tier: "solo",
          stepLabel: "الخطوة 2 (السولو #1 في 2.0): من لفل 105 إلى 120",
          routeId: "rt-5-newts",
          name: "عش التنانين المحمي في Leafre (Newt Secured Zone ☆ — 30 غرفة خاصة!)",
          krName: "리프레: 뉴트 보호구역 (☆ 30 غرفة خاصة!)",
          enName: "Leafre: Newt Secured Zone ☆ (30 Rooms)",
          levelRec: "Lv.105 – Lv.120+",
          badge: "🥇 السولو #1 (105→120)",
          badgeType: "primary",
          render: "assets/maps/newt_zone_render.png",
          minimap: "assets/maps/newt_zone_minimap.png",
          mobSprites: [
            { name: "Jr. Newtie", krName: "주니어 뉴트 (Lv.105)", img: "assets/mobs/jr_newtie.png", dropNote: "الهدف الأساسي 105–120" },
            { name: "Nest Golem", krName: "네스트 골렘 (Lv.110)", img: "assets/mobs/nest_golem.png", dropNote: "دور عالٍ + Blue Arna / Helm HP 60%" }
          ],
          why: "متأكد من بيانات الإنترنت: ده رقم 1 للسولو للـ Hermit من 105 لـ 120 في MapleLand 2.0! عندك 30 غرفة خاصة مقفولة بدون حجز ولا خناقات، منصات قريبة ومناسبة جداً للـ Flash Jump والضرب من بعيد، وبدون تبطيء العوم اللي في البحر.",
          moveSignal: "كمل هنا لحد ما توصل Lv.120 (وبعد الـ 120 لحد ما تفتح TT 20 كمان!)."
        },
        {
          tier: "party",
          stepLabel: "خيارات الجروب / البارتي (تحت السولو — أعلى EXP لو بارتي 4–6 جاهز!)",
          routeId: "rt-5-squids",
          name: "جروب 100–120: الحبار بارتي Squids (원양어선 — 4M/hr!) / Restoring Memory ☆ (부기)",
          krName: "위험한 바다 협곡 2 (원양어선 بارتي) / 부활하는 기억 ☆ (스켈레곤)",
          enName: "Dangerous Sea Gorge 2 (Squids Party) & Restoring Memory ☆",
          levelRec: "Lv.100 – Lv.125",
          badge: "👥 جروب / بارتي #1",
          badgeType: "party",
          render: "assets/maps/dangerous_gorge_2_render.png",
          minimap: "assets/maps/dangerous_gorge_2_minimap.png",
          mobSprites: [
            { name: "Squid", krName: "스퀴드 (Lv.94)", img: "assets/mobs/squid.png", dropNote: "طبقة 3 في بارتي أو سولو هادي" },
            { name: "Risell Squid", krName: "리셀 스퀴드 (Lv.97)", img: "assets/mobs/risell_squid.png", dropNote: "دروب Gloves for ATT 60%!" },
            { name: "Skelegon", krName: "스켈레곤 (Lv.110 — 부기 ☆)", img: "assets/mobs/skelegon.png", dropNote: "دروب GFA 10% في Restoring Memory ☆" }
          ],
          why: "لو لقيت بارتي «원양어선 / 오징어» فيه Sharp Eyes + Priest، خريطة Squids بتديك 3.7M–4.5M EXP/ساعة (أعلى بكتير من السولو) + دروب GFA 60%! إنما لو بتلعب لوحدك فالعوم وتوزيع الـ 5 أدوار بيقلل سرعتك و Newts ☆ سولو أسرع وأكسب. وكمان Restoring Memory ☆ (Skelegon) هايلة في بارتي.",
          moveSignal: "لو معاك بارتي في Aqua/Restoring Memory امسك الدور بتاعك؛ ولوحدك ارجع Newts ☆."
        },
        {
          tier: "alt",
          stepLabel: "بديل + تحضير مهم قبل 120: طريق الـ 999 في Temple of Time",
          routeId: "rt-5-tot-entry",
          name: "بديل / تمهيد (Lv.95–120): معبد الزمن Memory 1–5 & Regrets 1–4 (كويستات 999 وحش)",
          krName: "시간의 신전: 추억의 길 1~5 · 후회의 길 1~4 (فتح بوابات 120)",
          enName: "Temple of Time: Memory 1–5 & Regrets 1–4 (Unlock)",
          levelRec: "Lv.95 – Lv.125",
          badge: "🔀 تمهيد إجباري للـ 120+",
          badgeType: "mini",
          render: "assets/maps/tot_oblivion_2_render.png",
          minimap: "assets/maps/tot_memory_1_minimap.png",
          mobSprites: [
            { name: "Memory Monk", krName: "추억의 사제 (Lv.91)", img: "assets/mobs/memory_monk.png", dropNote: "Memory 1 (Earring LUK 60%)" },
            { name: "Chief Memory Guardian", krName: "추억의 수호대장 (Lv.101)", img: "assets/mobs/chief_memory_guardian.png", dropNote: "Memory 5" },
            { name: "Qualm / Regret Monk", krName: "후회의 사제 (Lv.106)", img: "assets/mobs/qualm_monk.png", dropNote: "Regrets 1–2" },
            { name: "Chief Regret Guardian", krName: "후회의 수호대장 (Lv.116)", img: "assets/mobs/chief_qualm_guardian.png", dropNote: "Regrets 4 (دروب Red Craven!)" }
          ],
          why: "عشان تدخل خرائط Oblivion في المرحلة السادسة، لازم تخلص قتل 999 وحش في كل خريطة من Memory 1 لـ Regrets 4 — فلو زهقت من Newts ☆، تعال هنا خلّصهم وانت بتلفّل لـ 120 (ويمكن يقعلك Red Craven في Regrets 4!).",
          moveSignal: "خلصهم على مهلك من Lv.110 لـ 125."
        }
      ],
      minidungeons: [
        { name: "뉴트 보호구역 (Newt Secured Zone ☆)", entrance: "Destroyed Dragon Nest (Leafre)", level: "105 / 110", rooms: "30 غرفة", verdict: "الأفضل سولو للـ Hermit من 105–125+" },
        { name: "부활하는 기억 (Restoring Memory ☆)", entrance: "Dragon Nest Left Behind (Leafre)", level: "110 / 113", rooms: "30 غرفة", verdict: "Skelegons & GFA 10% (الأفضل في بارتي)" }
      ],
      extras: [
        "نصيحة مهمة قبل لفل 120 (تحت خالص): لا تضيع فلوسك على نجمات Hwabi (+27 ATT) دلوقتي — Ilbi بـ 400k–860k ممتازة، وخلي الـ 10M ميزو + فلوس كتاب Triple Throw 20 في جيبك جاهزين لفل 120!"
      ]
    },
    travel: {
      relevantTowns: ["malaysia", "leafre", "aquarium", "herb-town"],
      overview: "هنا طريق المسار السولو الأساسي (Spooky Ent. ثم عش التنانين Newt Secured Zone ☆ في Leafre)، وتحتهم طرق البارتي والبدائل (Squids في قاع البحر وطيران Corba لـ Temple of Time):",
      annotatedMaps: [
        {
          title: "خريطة 1: أعماق Leafre — طريق عش التنانين المحمي Newt Secured Zone ☆ (السولو #1 105–120)",
          subtitle: "تخرج من Leafre أقصى الشمال تحت ← Crossroad أقصى الشمال تحت ← Canyon ← Destroyed Nest (Newts ☆)!",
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
        },
        {
          title: "خريطة 2: قاع المحيط Aqua Road — طريق بارتي الحبار Squids (Dangerous Sea Gorge 2)",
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
        }
      ],
      routes: [
        {
          id: "rt-5-spooky",
          tier: "solo",
          title: "1. الطريق السولو (100–105): ماليزيا Spooky World Entrance (من Spinel / Theme Park 3)",
          summaryTime: "🚩 تبدأ منين؟ أي مدينة (Spinel بـ 3k) أو Theme Park 3 | 🎯 رايح فين؟ Kampung ← Theme Park 3 أقصى اليمين تحت ← Spooky World Ent.",
          steps: [
            {
              fromKr: "캄풍 마을 → 테마파크 3 → 스푸키", fromEn: "Kampung Village → Theme Park 3 → Spooky World Ent.",
              fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
              toMinimap: "assets/maps/malaysia_fantasy_3_minimap.png",
              fromPortal: { w: 153, h: 87, x: 143, y: 70, label: "Kampung أقصى اليمين تحت ↑" },
              toPortal: { w: 138, h: 79, x: 130, y: 62, label: "أقصى اليمين تحت في TP3 ← Spooky Ent." },
              portalHint: "Spinel (#3 말레이시아) ← ثم من Kampung أقصى اليمين تحت لـ Theme Park 3 → Spooky Ent.",
              toKr: "스푸키 월드 입구 (갤러페라)", toEn: "Spooky World Entrance (Gallopera)",
              npcImg: "assets/npcs/spinel.png", npcName: "Spinel (스피넬 — توصلك ماليزيا بـ 3,000 ميزو)",
              extraNpcs: [
                { img: "assets/npcs/npc_ali.png", name: "Ali (بياع المانا وشحن النجمات في Kampung X=33)", note: "واقف بره شمال تحت" }
              ],
              text: "📍 مكانك الحالي: مدينة Kampung في ماليزيا (أو لو جاي من بره كلّم Spinel ← #1 예 ← #3 말레이시아 ← #1 예 بـ 3,000 ميزو). ◀ 1) اشترِ بوشن وشحن من التاجر Ali (شمال تحت في Kampung X=33). 2) امشي في Kampung أقصى اليمين تحت (X=143) ← Hibiscus 1→2 ← Theme Park 1→2→3 ← وفي Theme Park 3 امشي أقصى اليمين تحت (X=130) واضغط (↑) تدخل Spooky World Entrance!",
              menuPick: {
                npc: "Spinel World Tour (스피넬 — سفر ماليزيا 3,000 ميزو)",
                items: [
                  { opt: "#1", kr: "버섯신사 / 일본", ar: "اليابان" },
                  { opt: "#2", kr: "쇼와마을", ar: "Showa" },
                  { opt: "#3", kr: "말레이시아 (3,000 메소)", ar: "ماليزيا — اضغط #3!", pick: true },
                  { opt: "#4 / #5", kr: "대만 / 중국", ar: "تايوان / الصين" }
                ]
              }
            }
          ]
        },
        {
          id: "rt-5-newts",
          tier: "solo",
          title: "2. الطريق السولو #1 (105–128): عش التنانين المحمي في Leafre (Newt Secured Zone ☆)",
          summaryTime: "🚩 تبدأ منين؟ قرية Leafre (التاكسي الأسود بـ 55k) | 🎯 رايح فين؟ كل خريطة بصورتها لحد 뉴트 보호구역 ☆!",
          steps: [
            {
              fromKr: "리프레 → 용의 숲 입구", fromEn: "Leafre → Bullet Taxi (55k) → Dragon Forest Ent.",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/dragon_forest_ent_minimap.png",
              fromPortal: { w: 336, h: 102, x: 266, y: 70, label: "التاكسي الأسود يمين وسط (X=266)" },
              toPortal: { w: 194, h: 111, x: 187, y: 92, label: "أقصى اليمين تحت ↑" },
              portalHint: "التاكسي الأسود (X=266): #1 미나르숲 : 용의 숲 입구 (55,000 ميزو)",
              toKr: "용의 숲 입구", toEn: "Entrance to Dragon Forest",
              npcImg: "assets/npcs/npc_sly.png", npcName: "Sly (متجر البوشن شمال تحت Leafre X=110)",
              extraNpcs: [
                { img: "assets/npcs/danger_taxi.png", name: "تاكسي المناطق الخطرة (يمين وسط Leafre X=266)", note: "#1 용의 숲 입구 بـ 55,000 ميزو" }
              ],
              text: "📍 مكانك الحالي: قرية الغابة (리프레 — هات بوشناتك واشحن نجومك من Sly X=110 الأول!). ◀ كلّم التاكسي الأسود (X=266) واختار #1 «미나르숲 : 용의 숲 입구 (55,000 메소)» ← 예 ينزّلك عند مدخل غابة التنانين!",
              menuPick: {
                npc: "تاكسي المناطق الخطرة في قرية الغابة (위험지역 총알택시 X=266)",
                items: [
                  { opt: "#1", kr: "미나르숲 : 용의 숲 입구 (55,000 메소) → 예", ar: "الوجهة الوحيدة في MapleLand — تختصر نص الغابة!", pick: true }
                ]
              }
            },
            {
              fromKr: "용의 숲 입구 → 용의 숲 1", fromEn: "Dragon Forest Ent. → Dragon Forest I",
              fromMinimap: "assets/maps/dragon_forest_ent_minimap.png",
              toMinimap: "assets/maps/dragon_forest_1_minimap.png",
              fromPortal: { w: 194, h: 111, x: 187, y: 92, label: "أقصى اليمين تحت ↑" },
              toPortal: { w: 227, h: 127, x: 217, y: 64, label: "أقصى اليمين وسط ↑" },
              portalHint: "امشي أقصى اليمين تحت (X=187, Y=92) واضغط (↑)",
              toKr: "용의 숲 1", toEn: "Dragon Forest I",
              text: "📍 مكانك الحالي: (용의 숲 입구)! ◀ امشي أقصى اليمين تحت (X=187, Y=92) واضغط (↑) تدخل (용의 숲 1)."
            },
            {
              fromKr: "용의 숲 1 → 용의 숲 2", fromEn: "Dragon Forest I → Dragon Forest II",
              fromMinimap: "assets/maps/dragon_forest_1_minimap.png",
              toMinimap: "assets/maps/dragon_forest_2_minimap.png",
              fromPortal: { w: 227, h: 127, x: 217, y: 64, label: "أقصى اليمين وسط ↑" },
              toPortal: { w: 194, h: 107, x: 183, y: 68, label: "أقصى اليمين وسط ↑" },
              portalHint: "امشي أقصى اليمين وسط (X=217, Y=64) واضغط (↑)",
              toKr: "용의 숲 2", toEn: "Dragon Forest II",
              text: "📍 مكانك الحالي: (용의 숲 1)! ◀ امشي أقصى اليمين وسط (X=217, Y=64) واضغط (↑) تدخل (용의 숲 2)."
            },
            {
              fromKr: "용의 숲 2 → 용의 숲 3", fromEn: "Dragon Forest II → Dragon Forest III",
              fromMinimap: "assets/maps/dragon_forest_2_minimap.png",
              toMinimap: "assets/maps/dragon_forest_3_minimap.png",
              fromPortal: { w: 194, h: 107, x: 183, y: 68, label: "أقصى اليمين وسط ↑" },
              toPortal: { w: 192, h: 92, x: 184, y: 74, label: "أقصى اليمين تحت ↑" },
              portalHint: "امشي أقصى اليمين وسط (X=183, Y=68) واضغط (↑)",
              toKr: "용의 숲 3", toEn: "Dragon Forest III",
              text: "📍 مكانك الحالي: (용의 숲 2)! ◀ امشي أقصى اليمين وسط (X=183, Y=68) واضغط (↑) تدخل (용의 숲 3)."
            },
            {
              fromKr: "용의 숲 3 → 용의 협곡", fromEn: "Dragon Forest III → The Dragon Canyon",
              fromMinimap: "assets/maps/dragon_forest_3_minimap.png",
              toMinimap: "assets/maps/dragon_canyon_minimap.png",
              fromPortal: { w: 192, h: 92, x: 184, y: 74, label: "أقصى اليمين تحت ↑" },
              toPortal: { w: 62, h: 154, x: 31, y: 142, label: "انزل لتحت خالص في القاع ↑" },
              portalHint: "امشي أقصى اليمين تحت (X=184, Y=74) واضغط (↑)",
              toKr: "용의 협곡", toEn: "The Dragon Canyon",
              text: "📍 مكانك الحالي: (용의 숲 3)! ◀ امشي أقصى اليمين تحت (X=184, Y=74) واضغط (↑) تدخل (용의 협곡)."
            },
            {
              fromKr: "용의 협곡 → 협곡의 갈림길", fromEn: "Dragon Canyon → Canyon: Crossroad",
              fromMinimap: "assets/maps/dragon_canyon_minimap.png",
              toMinimap: "assets/maps/canyon_crossroad_minimap.png",
              fromPortal: { w: 62, h: 154, x: 31, y: 142, label: "انزل لتحت خالص في القاع ↑" },
              toPortal: { w: 62, h: 162, x: 13, y: 142, label: "البوابة شمال تحت ↑" },
              portalHint: "انزل المنصات لتحت خالص في القاع (X=31, Y=142) واضغط (↑)",
              toKr: "협곡의 갈림길", toEn: "Canyon: Crossroad",
              text: "📍 مكانك الحالي: (용의 협곡)! ◀ انزل المنصات لتحت خالص عند قاع الوادي (X=31, Y=142) واضغط (↑) تدخل (협곡의 갈림길)."
            },
            {
              fromKr: "협곡의 갈림길 → 협곡의 서쪽길", fromEn: "Crossroad → Canyon: West Road",
              fromMinimap: "assets/maps/canyon_crossroad_minimap.png",
              toMinimap: "assets/maps/canyon_west_road_minimap.png",
              fromPortal: { w: 62, h: 162, x: 13, y: 142, label: "البوابة شمال تحت (X=13) ↑" },
              toPortal: { w: 62, h: 152, x: 11, y: 125, label: "البوابة شمال تحت ↑" },
              portalHint: "انزل البوابة شمال تحت (X=13, Y=142) واضغط (↑)",
              toKr: "협곡의 서쪽길", toEn: "Canyon: West Road",
              text: "📍 مكانك الحالي: (협곡의 갈림길)! ◀ انزل لتحت وادخل البوابة اللي شمال تحت (X=13, Y=142) تدخل (협곡의 서쪽길)."
            },
            {
              fromKr: "협곡의 서쪽길 → 와이번의 협곡", fromEn: "West Road → Wyvern Canyon",
              fromMinimap: "assets/maps/canyon_west_road_minimap.png",
              toMinimap: "assets/maps/wyvern_canyon_minimap.png",
              fromPortal: { w: 62, h: 152, x: 11, y: 125, label: "البوابة شمال تحت (X=11) ↑" },
              toPortal: { w: 66, h: 136, x: 50, y: 87, label: "البوابة يمين تحت وسط ↑" },
              portalHint: "انزل البوابة شمال تحت (X=11, Y=125) واضغط (↑)",
              toKr: "와이번의 협곡", toEn: "Wyvern Canyon",
              text: "📍 مكانك الحالي: (협곡의 서쪽길)! ◀ انزل لتحت وادخل البوابة شمال تحت (X=11, Y=125) تدخل (와이번의 협곡)."
            },
            {
              fromKr: "와이번의 협곡 → 용의 둥지 입구", fromEn: "Wyvern Canyon → Entrance to Dragon Nest",
              fromMinimap: "assets/maps/wyvern_canyon_minimap.png",
              toMinimap: "assets/maps/dragon_nest_ent_minimap.png",
              fromPortal: { w: 66, h: 136, x: 50, y: 87, label: "البوابة يمين تحت وسط ↑" },
              toPortal: { w: 106, h: 75, x: 92, y: 22, label: "البوابة اليمين فوق ↑" },
              portalHint: "اقف عند البوابة يمين (X=50, Y=87) واضغط (↑)",
              toKr: "용의 둥지 입구", toEn: "Entrance to Dragon Nest",
              text: "📍 مكانك الحالي: (와이번의 협곡)! ◀ اقف عند البوابة اليمين (X=50, Y=87) واضغط (↑) تدخل (용의 둥지 입구)."
            },
            {
              fromKr: "용의 둥지 입구 → 망가진 용의 둥지", fromEn: "Dragon Nest Ent. → Destroyed Dragon Nest",
              fromMinimap: "assets/maps/dragon_nest_ent_minimap.png",
              toMinimap: "assets/maps/destroyed_nest_minimap.png",
              fromPortal: { w: 106, h: 75, x: 92, y: 22, label: "البوابة اليمين فوق (X=92) ↑" },
              toPortal: { w: 106, h: 94, x: 53, y: 48, label: "بوابة ☆ في النص ↑" },
              portalHint: "اطلع البوابة اليمين فوق (X=92, Y=22) واضغط (↑)",
              toKr: "망가진 용의 둥지", toEn: "Destroyed Dragon Nest",
              text: "📍 مكانك الحالي: (용의 둥지 입구)! ◀ اطلع الحبل والمنصة اليمين فوق (X=92, Y=22) واضغط (↑) تدخل (망가진 용의 둥지)."
            },
            {
              fromKr: "망가진 용의 둥지 → 뉴트 보호구역 ☆", fromEn: "Destroyed Nest → Newt Secured Zone ☆",
              fromMinimap: "assets/maps/destroyed_nest_minimap.png",
              toMinimap: "assets/maps/newt_zone_minimap.png",
              fromPortal: { w: 106, h: 94, x: 53, y: 48, label: "بوابة النجمة الصفرا ☆ في النص ↑" },
              portalHint: "اقف عند بوابة النجمة الصفرا ☆ واضغط (↑)",
              toKr: "뉴트 보호구역 ☆", toEn: "Newt Secured Zone ☆ (السولو #1)",
              text: "📍 مكانك الحالي: (망가진 용의 둥지)! ◀ اقف عند بوابة النجمة الصفرا (☆ في النص X=53, Y=48) واضغط (↑) تدخل أوضتك الخاصة (뉴트 보호구역 ☆ — 30 غرفة فاضية)!"
            }
          ]
        },
        {
          id: "rt-5-squids",
          tier: "party",
          title: "3. طريق الجروب (100–120): الحبار بارتي Squids في أعماق البحار (Dangerous Sea Gorge 2)",
          summaryTime: "🚩 تبدأ منين؟ Orbis Tower 20F (أو رصيف Herb Town بالدولفين) | 🎯 رايح فين؟ مدينة Aquarium ← البوابة أقصى اليمين تحت ← أعماق البحار حتى Gorge 2",
          steps: [
            {
              fromKr: "오르비스 탑 / 백초마을", fromEn: "Orbis Tower B1 أو Herb Town → Aquarium",
              fromMinimap: "assets/maps/orbis_minimap.png",
              toMinimap: "assets/maps/aquarium_minimap.png",
              fromPortal: { w: 331, h: 146, x: 319, y: 126, label: "برج Orbis أقصى اليمين تحت ↑" },
              toPortal: { w: 197, h: 94, x: 189, y: 73, label: "مخرج أقصى اليمين تحت ← East Sea" },
              portalHint: "برج Orbis B1 (ببلاش) | أو Dolphin من Herb Town: #1 아쿠아리움 (10,000 ميزو)",
              toKr: "아쿠아리움 → 동쪽 바다", toEn: "Aquarium Town → East Sea",
              npcImg: "assets/npcs/npc_oannes.png", npcName: "Oannes (متجر المانا والبوشن في نص Aquarium X=80)",
              extraNpcs: [
                { img: "assets/npcs/npc_dolphin.png", name: "Dolphin (الدولفين 돌고래 X=75)", note: "#1 아쿠아리움 بـ 10k" },
                { img: "assets/npcs/npc_gerrard.png", name: "Gerrard (المخزن جوه المتجر X=80)", note: "تخزين الميزو والأسلحة" }
              ],
              text: "📍 مكانك الحالي: مدينة Orbis (أو Herb Town). ◀ 1) من Orbis (بعد ما تيجي لمطار Orbis عند 이프) امشي أقصى اليمين تحت وادخل برج Orbis Tower ← انزل لأدنى طابق B1/B2 هتدخل البحر وتعوم لمدينة Aquarium؛ أو من رصيف أقصى شمال Herb Town كلّم الدولفين (돌고래) واختار #1 아쿠아리움 (10,000 ميزو) ← #1 예 يوصّلك Aquarium فوراً! 2) في نص Aquarium بالظبط (X=80, Y=44) فيه باب المتجر تلاقي جواه بياع البوشن والمانا وشحن النجمات «Oannes» والمخزن «Gerrard»! 3) لما تجهز، امشي في Aquarium لأقصى اليمين تحت (X=189) واضغط (↑) تخرج لبحر East Sea.",
              menuPick: {
                npc: "Dolphin (돌고래 — في رصيف Herb Town X=9)",
                items: [
                  { opt: "#1", kr: "아쿠아리움 (10,000 메소) → 예", ar: "Aquarium — توصيل فوري من Herb Town!", pick: true }
                ]
              }
            },
            {
              fromKr: "아쿠아리움 동쪽 바다", fromEn: "East Sea → Dangerous Sea Gorge 1 → 2 (Squids)",
              fromMinimap: "assets/maps/aquarium_minimap.png",
              toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
              fromPortal: { w: 197, h: 94, x: 189, y: 73, label: "أقصى اليمين تحت ←" },
              toPortal: { w: 74, h: 199, x: 56, y: 27, label: "الدخول من أعلى اليمين (Gorge 1 ↓)" },
              portalHint: "يمين لـ Deep Sea Gorge ← انزل تحت يمين Gorge 1 ← تحت يمين Gorge 2!",
              toKr: "위험한 바다 협곡 2", toEn: "Dangerous Sea Gorge 2 (Squids!)",
              text: "📍 مكانك الحالي: خارج Aquarium في الميه. ◀ امشي ناحية اليمين لحد Forked Road: East Sea ← بعدين انزل للخرائط العميقة من البوابة اللي «تحت على اليمين»: Deep Sea Gorge 1 ← Deep Sea Gorge 2 ← Dangerous Sea Gorge 1 ← البوابة السفلية يمين (under00) تنزلك في Dangerous Sea Gorge 2 (مقر بارتي الحبار Squids)!"
            }
          ]
        },
        {
          id: "rt-5-tot-entry",
          tier: "alt",
          title: "4. الطريق إلى معبد الزمن Temple of Time (بديل / تمهيد الـ 999 وحش قبل 120)",
          summaryTime: "🚩 تبدأ منين؟ قرية Leafre ← رصيف المحطة أقصى اليمين فوق | 🎯 رايح فين؟ Corba التنين الطائر ← Three Doors ← بوابة Memory Lane في النص تحت",
          steps: [
            {
              fromKr: "리프레 (أقصى اليمين فوق — Station)", fromEn: "Leafre → Corba → Time Lane: Three Doors",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/tot_three_doors_minimap.png",
              fromPortal: { w: 336, h: 102, x: 322, y: 31, label: "رصيف Leafre أقصى اليمين فوق ↑" },
              toPortal: { w: 281, h: 59, x: 166, y: 47, label: "بوابة Memory في النص تحت ↑" },
              portalHint: "أقصى اليمين فوق في Leafre Station ← 코르바 (Corba): #1 예 / 변신!",
              toKr: "세 개의 문 → 추억의 길 1", toEn: "Three Doors → Memory Lane 1",
              npcImg: "assets/npcs/corba.png", npcName: "Corba (코르바 — أقصى يمين محطة Leafre)",
              text: "📍 مكانك الحالي: قرية Leafre (ولا تنسى إن Corba في يمين القرية، عكس طريق التنانين اللي شمال!). ◀ 1) امشي في Leafre لأقصى اليمين فوق (X=322, Y=31 المحددة بالأحمر) وادخل رصيف Leafre Station. 2) امشي لأقصى يمين الرصيف كلّم NPC Corba (코르바) واختار #1 예 / 변신 يحولك تنين ويطيرك في السماء ناحية معبد الزمن Temple of Time. 3) جوه Three Doors اضغط (↑) عند البوابة الضوئية اللي في النص تحت (X=166) تبدأ Memory Lane 1!",
              menuPick: {
                npc: "Corba (코르바 — أقصى يمين محطة Leafre)",
                items: [
                  { opt: "#1", kr: "예 / 변신한다 (التحويل لتنين)", ar: "اطير نحو معبد الزمن Temple of Time!", pick: true }
                ]
              }
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "عند Lv.100 بتركّب Red Craven (140 DEX)! أهم قرار مالي: احجز على جنب 10M للتحول الرابع (أو هتقتل Manon و Griffey مع بارتي) + فلوس كتاب Triple Throw 20 Book!",
      items: [
        { slot: "Claw Lv.100", name: "Red Craven (레드 크리븐 — 140 DEX)", icon: "assets/items/claw_red_craven.png", desc: "سلاح المرحلة الأهم (بيقع من Road of Regrets 4 أو اشتريه مسكرل)." },
        { slot: "Claw Lv.110", name: "Dragon Purple/Green Sleve (드래곤 퍼플 슬레브 — 150 DEX)", icon: "assets/items/claw_dragon_sleve.png", desc: "ترقية هجوم 50 أساسي قبل ريفيرس لامبيون (120)!" },
        { slot: "Gloves Lv.100", name: "Work Gloves (+8~12 ATT) / Dark Anelin", icon: "assets/items/gloves_dark_aneline.png", desc: "قفازات هجوم عالية تقلل الضربات في الـ Newts." },
        { slot: "ميزانية Lv.120!", name: "10M Secret Scroll + TT 20 Book", icon: "assets/items/star_ilbi.png", desc: "ماتبعترش فلوسك على Hwabi قبل ما تضمن الـ TT 20!" },
        { slot: "Hat Lv.90–100", name: "Targa / Scarlion Hat / Canal Hood", icon: "assets/items/hat_dark_canal.png", desc: "Targa (LUK) أو Scarlion (DEX) من ماليزيا أقوى من Zakum Helm.", extra: true },
        { slot: "Shoes Lv.100", name: "Gatina Boots (가티나부츠)", icon: "assets/items/shoes_katina.png", desc: "أحسن بوت لفل 100 (بيقع من Skelosaurus و Papulatus).", extra: true }
      ]
    },
    jobAdvance: {
      hasJobChange: false,
      note: "مفيش تحول بين 100 و 120 — كمل فارمينج سولو في Spooky Ent. ثم Newts ☆ لحد لفل 120 عشان أهم يوم في اللعبة!"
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
      goal: "تتحول Night Lord بالترتيب الصح (El Nath أولاً ثم Leafre!) وتفتح Triple Throw 20 & Maple Warrior 19 وتكمل للـ 136!",
      weapon: "Red Craven (100) ← Reverse Lampion (Lv.120 — 160 DEX!) + Ilbi / Hwabi.",
      bestMap: "시간의 신전: 후회의 길 4 → 망각의 길 1~2",
      bestMapWarmup: "أول ما توصل 120: كمل في 뉴트 보호구역 ☆ لحد ما تفتح TT 20 + MW 19 (وبعدها Oblivion 1·2!)",
      bestRouteId: "rt-6-regrets-obliv1",
      statFocus: "وصّل الـ DEX بالإجمالي (مع الـ MW 19!) لـ 160 لو معاك Reverse Lampion، وكل الباقي LUK!"
    },
    build: {
      statRule: "في الـ 4th Job بتحسب الـ DEX مع بونص Maple Warrior Lv.19 (+10% على Base Stats!) عشان تلبس Reverse Lampion (160 DEX) بأقل هدر نقط، والباقي كله LUK!",
      allLukWarning: "تحذير 120–150 الواقعي من دليل 2.0: أول ما توصل Lv.120 متدخلش Oblivion 2 ولا Oblivion 4 وانت لسه معكش Triple Throw 20! خليك في Newt Secured Zone ☆ لحد ما تفتح TT 20 وتنهي كويستات Regrets!",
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
          isContinuation: true,
          desc: "كمّل الترتيب الأساسي خطوة ورا خطوة:",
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
        "وحوش معبد الزمن دمهم عالي، عشان كده كمّل سولو في الأوض الخاصة لعش التنانين (뉴트 보호구역 ☆) بمهارات التخصص الرابع لحد ما تظبط سلاحك وضربتك وبعدها ادخل (후회의 길 4) و (망각의 길 1·2)!"
      ]
    },
    maps: {
      verifiedNote: "متأكد من بيانات 2.0 (Tamagotch): وحوش معبد الزمن خدت +65% HP في 2.0 و Oblivion 4 بتطلب دقة 172، فأحسن مسار سولو هو: Newts ☆ لحد ما تفتح TT 20، بعدها Oblivion 1·2 سولو بالبوابات السرية، وتخلي Oblivion 4 / Beyond Memory ☆ للبارتي تحت السولو!",
      moveRuleSummary: "خطوة 1 (Lv.120→129): كمل في عش التنانين Newt Secured Zone ☆ لحد ما تفتح TT 20 + MW 19 وتخلص الـ 999 في Regrets. خطوة 2 (Lv.129→136+): ادخل Road of Regrets 4 ← Oblivion 1·2 سولو عبر البوابات السرية!",
      huntingSpots: [
        {
          tier: "solo",
          stepLabel: "الخطوة 1: من لفل 120 إلى 129 (لحد ما تفتح TT 20)",
          routeId: "rt-6-newts",
          name: "عش التنانين المحمي Newt Secured Zone ☆ (تأمين قبل Oblivion)",
          krName: "리프레: 뉴트 보호구역 (☆ 30 غرفة خاصة!)",
          enName: "Leafre: Newt Secured Zone ☆ (While unlocking TT 20)",
          levelRec: "Lv.120 – Lv.129",
          badge: "🥇 السولو #1 (120→129)",
          badgeType: "primary",
          render: "assets/maps/newt_zone_render.png",
          minimap: "assets/maps/newt_zone_minimap.png",
          mobSprites: [
            { name: "Jr. Newtie", krName: "주니어 뉴트 (Lv.105)", img: "assets/mobs/jr_newtie.png", dropNote: "ضمان 2–3 ضربات بدون خسائر" },
            { name: "Nest Golem", krName: "네스트 골렘 (Lv.110)", img: "assets/mobs/nest_golem.png", dropNote: "تجميع فلوس TT 20" }
          ],
          why: "أهم تحذير من دليل MapleLand 2.0: وحوش Temple of Time دمهم عالي جداً (+65% HP) لو دخلت قبل TT 20 هتضرب 5–6 ضربات وتخسر بوشنات. اقعد في 30 أوضة الخاصة لحد ما تفتح Triple Throw 20!",
          moveSignal: "أول ما تفتح TT 20 + MW 19 وتنهي كويستات Regrets 1–4، ادخل معبد الزمن!"
        },
        {
          tier: "solo",
          stepLabel: "الخطوة 2 (سولو End-Game): من لفل 129 إلى 136+",
          routeId: "rt-6-regrets-obliv1",
          name: "معبد الزمن: Road of Regrets 4 → Road to Oblivion 1·2",
          krName: "시간의 신전: 후회의 길 4 → 망각의 길 1~2",
          enName: "Temple of Time: Regrets 4 → Oblivion 1–2",
          levelRec: "Lv.129 – Lv.136+",
          badge: "🥇 السولو #1 (129→136+)",
          badgeType: "primary",
          render: "assets/maps/tot_oblivion_2_render.png",
          minimap: "assets/maps/tot_regrets_2_minimap.png",
          mobSprites: [
            { name: "Chief Regret Guardian", krName: "후회의 수호대장 (Lv.116)", img: "assets/mobs/chief_qualm_guardian.png", dropNote: "Regrets 4 — دروب Red Craven!" },
            { name: "Oblivion Monk", krName: "망각의 사제 (Lv.121)", img: "assets/mobs/oblivion_monk.png", dropNote: "أعلى Respawn سولو في Oblivion 1–2" }
          ],
          why: "Oblivion 1 و 2 فيهم أعداد وحوش رهيبة وضربتهم أخف بكتير من Oblivion 4 ومش محتاجين دقة 172، وبالذات الدور الأول في Oblivion 2 مع Showdown + Flash Jump والبوابات المخفية في نص الدور 1 و 3 يودّوك لفوق وتحت في ثانية!",
          moveSignal: "لو معاك جير End-Game عالي ودخلت بارتي Sharp Eyes + Bishop تقدر تجرّب Oblivion 4 تحته!"
        },
        {
          tier: "party",
          stepLabel: "خيارات الجروب / البارتي (تحت السولو — قمة End-Game مع Sharp Eyes)",
          routeId: "rt-6-oblivion4",
          name: "جروب 131–136+: Oblivion 4 & Beyond Memory ☆ / Restoring Memory ☆",
          krName: "망각의 길 4 · 기억이 닿지 않는 곳 (☆) · 부활하는 기억 (☆)",
          enName: "Road to Oblivion 4, Beyond Memory ☆ & Restoring Memory ☆ Party",
          levelRec: "Lv.125 – Lv.136+",
          badge: "👥 جروب / بارتي End-Game",
          badgeType: "party",
          render: "assets/maps/tot_oblivion_4_render.png",
          minimap: "assets/maps/tot_oblivion_4_minimap.png",
          mobSprites: [
            { name: "Oblivion Guardian", krName: "망각의 수호병 (Lv.128)", img: "assets/mobs/oblivion_guardian.png", dropNote: "أمام بوابة Beyond Memory" },
            { name: "Chief Oblivion Guardian", krName: "망각의 수호대장 (Lv.131)", img: "assets/mobs/chief_oblivion_guardian.png", dropNote: "يحتاج 172 Acc + SE Party" },
            { name: "Skelegon", krName: "스켈레곤 (Lv.110 — 부기 ☆)", img: "assets/mobs/skelegon.png", dropNote: "Restoring Memory ☆ في بارتي!" }
          ],
          why: "دي قمة الـ EXP للـ Night Lord لما يكون معاك بارتي فيها Sharp Eyes + Bishop، وجوه Oblivion 4 ضافوا Minidungeon خاصة اسمها Beyond Memory (기억이 닿지 않는 곳 ☆) عشان البارتي يلعب من غير منافسة! (تحتاج 172 Accuracy في Oblivion 4).",
          moveSignal: "أنت كده في قمة الـ End-Game في MapleLand 2.0!"
        },
        {
          tier: "alt",
          stepLabel: "بديل لو لسه محتاج فلوس أو Oblivion 4 صعبة عليك",
          routeId: "rt-6-oblivion4",
          name: "بديل سولو: Road to Oblivion 4 سولو (للجير العالي جداً) أو Regrets 3–4",
          krName: "망각의 길 4 (سولو عالية جداً) / 후회의 길 3·4",
          enName: "High-Gear Solo Oblivion 4 or Regrets 3–4",
          levelRec: "Lv.131 – Lv.136+",
          badge: "🔀 بديل للجير العالي أو الفارمينج",
          badgeType: "mini",
          render: "assets/maps/tot_oblivion_4_render.png",
          minimap: "assets/maps/restoring_memory_minimap.png",
          mobSprites: [
            { name: "Chief Oblivion Guardian", krName: "망각의 수호대장 (Lv.131)", img: "assets/mobs/chief_oblivion_guardian.png", dropNote: "فيلم Time Piece + دروب عالي" }
          ],
          why: "لو جيرك قوي جداً ومعاك دقة 172+ و Fake 20+ وتضرب 2–3 ضربات تقدر تسولو Oblivion 4؛ وإلا خليك في Oblivion 1–2 أو Regrets 4 (دروب Red Craven!).",
          moveSignal: "جرب 5–10 دقايق ولو بتاخد 5 ضربات ارجع Oblivion 1–2 أو Newts ☆."
        }
      ],
      minidungeons: [
        { name: "기억이 닿지 않는 곳 (Beyond Memory ☆)", entrance: "من جوه Road to Oblivion 4", level: "128 / 131", rooms: "خريطة خاصة", verdict: "المقر النهائي للبارتي في Lv.131–136+!" },
        { name: "뉴트 보호구역 (Newt Secured Zone ☆)", entrance: "Destroyed Dragon Nest (Leafre)", level: "105 / 110", rooms: "30 غرفة", verdict: "أأمن ماب سولو من 120–129 قبل TT 20" }
      ],
      extras: [
        "ترتيب الشراء النهائي (تحت خالص): 1) كتاب Triple Throw 20 ← 2) Red Craven أو Reverse Lampion + قفازات 10+ ATT ← 3) Targa/Scarlion Hat ← 4) في الآخر خالص Triple Throw 30 ونجمات Hwabi."
      ]
    },
    travel: {
      relevantTowns: ["el-nath", "ludibrium", "leafre"],
      overview: "دي الخريطة الكاملة لمعبد الزمن Temple of Time (WorldMap080) مع علامات البوابات السرية، وطريق العودة لـ Newt Secured Zone ☆ (للفل 120–129)، وطريق غابة الكهنة للتحول الرابع في Leafre:",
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
            { num: 5, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2 (السولو #1 1F)", color: "#10b981", dx: -25, dy: -28 },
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
          id: "rt-6-newts",
          tier: "solo",
          title: "1. الطريق السولو (Lv.120–129 قبل TT 20): عش التنانين المحمي Newt Secured Zone ☆",
          summaryTime: "🚩 تبدأ منين؟ قرية Leafre | 🎯 رايح فين؟ أقصى الشمال تحت في Leafre ← Crossroad أقصى الشمال تحت ← Destroyed Nest (Newts ☆)",
          steps: [
            {
              fromKr: "리프레 → 뉴트 보호구역 ☆", fromEn: "Leafre → Dragon Nest Ent. → Newt Secured Zone ☆",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/destroyed_nest_minimap.png",
              fromPortal: { w: 336, h: 102, x: 11, y: 80, label: "أقصى الشمال تحت في Leafre ↑" },
              toPortal: { w: 106, h: 94, x: 9, y: 74, label: "بوابة الخروج أقصى الشمال تحت" },
              portalHint: "التاكسي الأسود في Leafre (X=266): #1 미나르숲 : 용의 숲 입구 (55,000 ميزو) ← ثم 3 شاشات لعش التنانين",
              toKr: "뉴트 보호구역 (☆ 30 غرفة)", toEn: "Newt Secured Zone ☆",
              npcImg: "assets/npcs/npc_sly.png", npcName: "Sly (متجر البوشن وشحن النجمات شمال تحت X=110)",
              extraNpcs: [
                { img: "assets/npcs/danger_taxi.png", name: "تاكسي المناطق الخطرة (يمين وسط Leafre X=266)", note: "#1 용의 숲 입구 (55,000 ميزو)" }
              ],
              text: "📍 مكانك الحالي: قرية الغابة (리프레 — هات بوشنات وشحن من Sly X=110 أولاً). ◀ 1) للاختصار: كلّم التاكسي الأسود (X=266) واختار #1 «미나르숲 : 용의 숲 입구 (55,000 메소)»، ومن هناك كمّل يمين/شمال عبر (용의 협곡 → 와이번의 협곡 → 용의 둥지 입구) ← ثم البوابة الشمال لـ (망가진 용의 둥지) وجواها بوابة النجمة الصفرا (☆) لـ 30 أوضة خاصة!",
              menuPick: {
                npc: "تاكسي المناطق الخطرة في قرية الغابة (위험지역 총알택시 X=266)",
                items: [
                  { opt: "#1", kr: "미나르숲 : 용의 숲 입구 (55,000 메소) → 예", ar: "مدخل غابة التنانين — يختصر نص الطريق!", pick: true }
                ]
              }
            }
          ]
        },
        {
          id: "rt-6-regrets-obliv1",
          tier: "solo",
          title: "2. الطريق السولو #1 (Lv.129–136+): معبد الزمن — كل خريطة بصورتها لحد Oblivion 2",
          summaryTime: "🚩 تبدأ منين؟ قرية Leafre | 🎯 رايح فين؟ Corba ← Three Doors ← Memory 1→5 ← Regrets 1→5 ← Oblivion 1→2",
          steps: [
            {
              fromKr: "리프레 → 리프레 정거장", fromEn: "Leafre Town → Leafre Station",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/leafre_station_minimap.png",
              fromPortal: { w: 336, h: 102, x: 322, y: 20, label: "محطة الطيران يمين فوق ↑" },
              toPortal: { w: 153, h: 112, x: 140, y: 95, label: "التنين العجوز 코르바 (أقصى اليمين)" },
              portalHint: "اطلع أقصى اليمين فوق في Leafre (X=322, Y=20) واضغط (↑)",
              toKr: "리프레 정거장", toEn: "Leafre Station",
              npcImg: "assets/npcs/npc_sly.png", npcName: "Sly (اشترِ بوشناتك وشحن نجومك الأول X=110!)",
              text: "📍 مكانك الحالي: قرية ليفري! ◀ اشتري بوشنات كتير واشحن كل نجومك من Sly الأول (مفيش محل بوشنات جوه المعبد)، وبعدها اطلع أقصى اليمين فوق (X=322, Y=20) للمحطة."
            },
            {
              fromKr: "리프레 정거장 (코르바) → 세 개의 문", fromEn: "Corba (#1) → Three Doors",
              fromMinimap: "assets/maps/leafre_station_minimap.png",
              toMinimap: "assets/maps/tot_three_doors_minimap.png",
              fromPortal: { w: 153, h: 112, x: 140, y: 95, label: "كلّم 코르바 أقصى اليمين ↑" },
              toPortal: { w: 281, h: 59, x: 166, y: 47, label: "بوابة الدخول في النص تحت ↑" },
              portalHint: "امشي لآخر الرصيف يمين ← كلّم 코르바 (#1 예 / 변신)",
              toKr: "세 개의 문", toEn: "Temple of Time: Three Doors",
              npcImg: "assets/npcs/corba.png", npcName: "Corba (코르바 محطة Leafre يمين)",
              extraNpcs: [{ img: "assets/npcs/npc_temple_keeper.png", name: "Temple Keeper (في Three Doors X=40)", note: "حارس المعبد" }],
              menuPick: { npc: "Corba (코르바)", items: [{ opt: "#1", kr: "예 / 변신한다", ar: "تحويل لتنين والطيران لـ Three Doors!", pick: true }] },
              text: "📍 مكانك الحالي: محطة (리프레 정거장)! ◀ امشي لآخر الرصيف يمين كلّم (코르바) واختار #1 «예 / 변신» يطيرك لـ Three Doors!"
            },
            {
              fromKr: "세 개의 문 → 추억의 길 1", fromEn: "Three Doors → Memory Lane 1",
              fromMinimap: "assets/maps/tot_three_doors_minimap.png",
              toMinimap: "assets/maps/tot_memory_1_minimap.png",
              fromPortal: { w: 281, h: 59, x: 166, y: 47, label: "البوابة في النص تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "ادخل البوابة في النص تحت (X=166, Y=47) واضغط (↑)",
              toKr: "추억의 길 1", toEn: "Memory Lane 1",
              text: "📍 مكانك الحالي: (세 개의 문)! ◀ ادخل البوابة في النص تحت (X=166, Y=47) واضغط (↑) تبدأ (추억의 길 1)."
            },
            {
              fromKr: "추억의 길 1 → 추억의 길 2", fromEn: "Memory Lane 1 → Memory Lane 2",
              fromMinimap: "assets/maps/tot_memory_1_minimap.png",
              toMinimap: "assets/maps/tot_memory_2_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑ (بعد 999 وحش)" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد 999 وحش وكلام الحارس: يمين تحت (X=140, Y=100) ↑",
              toKr: "추억의 길 2", toEn: "Memory Lane 2",
              text: "📍 مكانك الحالي: (추억의 길 1)! ◀ اقتل 999 وحش وكلّم الحارس ثم ادخل البوابة يمين تحت (X=140, Y=100) توصل (추억의 길 2)."
            },
            {
              fromKr: "추억의 길 2 → 추억의 길 3", fromEn: "Memory Lane 2 → Memory Lane 3",
              fromMinimap: "assets/maps/tot_memory_2_minimap.png",
              toMinimap: "assets/maps/tot_memory_3_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "추억의 길 3", toEn: "Memory Lane 3",
              text: "📍 مكانك الحالي: (추억의 길 2)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (추억의 길 3)."
            },
            {
              fromKr: "추억의 길 3 → 추억의 길 4", fromEn: "Memory Lane 3 → Memory Lane 4",
              fromMinimap: "assets/maps/tot_memory_3_minimap.png",
              toMinimap: "assets/maps/tot_memory_4_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "추억의 길 4", toEn: "Memory Lane 4",
              text: "📍 مكانك الحالي: (추억의 길 3)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (추억의 길 4)."
            },
            {
              fromKr: "추억의 길 4 → 추억의 길 5", fromEn: "Memory Lane 4 → Memory Lane 5",
              fromMinimap: "assets/maps/tot_memory_4_minimap.png",
              toMinimap: "assets/maps/tot_memory_5_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "추억의 길 5", toEn: "Memory Lane 5",
              text: "📍 مكانك الحالي: (추억의 길 4)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (추억의 길 5)."
            },
            {
              fromKr: "추억의 길 5 → 후회의 길 1", fromEn: "Memory Lane 5 → Road of Regrets 1",
              fromMinimap: "assets/maps/tot_memory_5_minimap.png",
              toMinimap: "assets/maps/tot_regrets_1_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 157, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "후회의 길 1", toEn: "Road of Regrets 1",
              text: "📍 مكانك الحالي: (추억의 길 5)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) تدخل منطقة الندم (후회의 길 1)."
            },
            {
              fromKr: "후회의 길 1 → 후회의 길 2", fromEn: "Road of Regrets 1 → Regrets 2",
              fromMinimap: "assets/maps/tot_regrets_1_minimap.png",
              toMinimap: "assets/maps/tot_regrets_2_minimap.png",
              fromPortal: { w: 157, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "후회의 길 2", toEn: "Road of Regrets 2",
              text: "📍 مكانك الحالي: (후회의 길 1)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (후회의 길 2)."
            },
            {
              fromKr: "후회의 길 2 → 후회의 길 3", fromEn: "Road of Regrets 2 → Regrets 3",
              fromMinimap: "assets/maps/tot_regrets_2_minimap.png",
              toMinimap: "assets/maps/tot_regrets_3_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "후회의 길 3", toEn: "Road of Regrets 3",
              text: "📍 مكانك الحالي: (후회의 길 2)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (후회의 길 3)."
            },
            {
              fromKr: "후회의 길 3 → 후회의 길 4", fromEn: "Road of Regrets 3 → Regrets 4 (Red Craven)",
              fromMinimap: "assets/maps/tot_regrets_3_minimap.png",
              toMinimap: "assets/maps/tot_regrets_4_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "후회의 길 4", toEn: "Road of Regrets 4",
              text: "📍 مكانك الحالي: (후회의 길 3)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (후회의 길 4 — بيقع منه Red Craven!)."
            },
            {
              fromKr: "후회의 길 4 → 후회의 길 5", fromEn: "Road of Regrets 4 → Regrets 5",
              fromMinimap: "assets/maps/tot_regrets_4_minimap.png",
              toMinimap: "assets/maps/tot_regrets_5_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 157, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "후회의 길 5", toEn: "Road of Regrets 5",
              text: "📍 مكانك الحالي: (후회의 길 4)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) توصل (후회의 길 5)."
            },
            {
              fromKr: "후회의 길 5 → 망각의 길 1", fromEn: "Road of Regrets 5 → Oblivion 1",
              fromMinimap: "assets/maps/tot_regrets_5_minimap.png",
              toMinimap: "assets/maps/tot_oblivion_1_minimap.png",
              fromPortal: { w: 157, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "망각의 길 1", toEn: "Road to Oblivion 1",
              text: "📍 مكانك الحالي: (후회의 길 5)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) تدخل طريق النسيان (망각의 길 1)."
            },
            {
              fromKr: "망각의 길 1 → 망각의 길 2", fromEn: "Road to Oblivion 1 → Oblivion 2",
              fromMinimap: "assets/maps/tot_oblivion_1_minimap.png",
              toMinimap: "assets/maps/tot_oblivion_2_minimap.png",
              fromPortal: { w: 156, h: 113, x: 140, y: 100, label: "البوابة يمين تحت ↑" },
              toPortal: { w: 156, h: 113, x: 77, y: 53, label: "بوابة مخفية نص الدور التالت ↑" },
              portalHint: "بعد المهمة: يمين تحت (X=140, Y=100) ↑",
              toKr: "망각의 길 2", toEn: "Road to Oblivion 2",
              text: "📍 مكانك الحالي: (망각의 길 1)! ◀ ادخل البوابة يمين تحت (X=140, Y=100) — وصلت طريق النسيان (망각의 길 2)!"
            }
          ]
        },
        {
          id: "rt-6-oblivion4",
          tier: "party",
          title: "3. طريق الجروب والبديل: Oblivion 4 و Minidungeon ☆ Beyond Memory + البوابات المخفية",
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
        { slot: "الخوذة", name: "Targa / Scarlion Hat / Canal Hood (100)", icon: "assets/items/hat_dark_canal.png", desc: "أعلى ستات للرأس.", extra: true },
        { slot: "الأحذية", name: "Gatina Boots (Lv.100)", icon: "assets/items/shoes_katina.png", desc: "أفضل بوت لـ Lv.100–136+.", extra: true },
        { slot: "العباءة", name: "이카루스의 망토 (+10 سرعة مطوّر LUK/DEX) أو 검은색 모험가의 망토 / 가이아의 망토", icon: "assets/items/cape_icarus.png", desc: "أفضل كيب فعلي في MapleLand للنايت لورد (الكيب الوردي غير نازل في MapleLand) — اختار كيب مطوّر LUK/DEX عالي!", extra: true }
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
