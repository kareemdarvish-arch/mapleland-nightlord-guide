window.NL_TRAVEL_ATLAS = [
  {
    id: "tr-world-overview",
    region: "1. النظرة الشاملة: خريطة عالم MapleLand كلها (إزاي القارات متصلة ببعض؟)",
    krRegion: "메이플 월드 전체 지도 · 대륙 간 이동 흐름",
    annotatedMaps: [
      {
        title: "خريطة العالم الرئيسية (WorldMap) — من الجزيرة لـ Temple of Time",
        subtitle: "كل سفينة أو تاكسي بين القارات بياخدك بين المحطات الرئيسية دي (افتح W جوه اللعبة عشان تقارن)",
        image: "assets/worldmaps/WorldMap.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[142, 66], [90, 168], [116, 142], [405, 207], [269, 242]], color: "#f59e0b", dashed: false },
          { points: [[405, 207], [315, 410], [417, 346]], color: "#38bdf8", dashed: true },
          { points: [[405, 207], [208, 404], [52, 356]], color: "#10b981", dashed: false }
        ],
        nodes: [
          { num: 1, x: 142, y: 66, kr: "메이플 아일랜드", en: "Maple Island (Lv.0–10)", color: "#f59e0b", dx: 25, dy: -22 },
          { num: 2, x: 47, y: 136, kr: "커닝시티", en: "Kerning (التحول 1 & 2)", color: "#a855f7", dx: 45, dy: -20 },
          { num: 3, x: 116, y: 142, kr: "엘리니아 → 오르비스", en: "Ellinia (سفينة Orbis)", color: "#38bdf8", dx: 55, dy: 24 },
          { num: 4, x: 405, y: 207, kr: "엘나스 / 오르비스", en: "El Nath & Orbis (المركز)", color: "#f59e0b", dx: 15, dy: -28 },
          { num: 5, x: 269, y: 242, kr: "루디브리엄", en: "Ludibrium (30–50 + Eos 44F)", color: "#a855f7", dx: -40, dy: -26 },
          { num: 6, x: 315, y: 410, kr: "아리안트 / 마가티아", en: "Ariant & Magatia (20–75)", color: "#38bdf8", dx: 25, dy: 26 },
          { num: 7, x: 208, y: 404, kr: "리프레", en: "Leafre (82–125 + 4th Job)", color: "#10b981", dx: 0, dy: 28 },
          { num: 8, x: 52, y: 356, kr: "시간의 신전", en: "Temple of Time (120–136+)", color: "#10b981", dx: 65, dy: -22 }
        ]
      }
    ],
    extraImages: [],
    routes: [
      {
        title: "فكرة السفر الرئيسية للمبتدئ (عشان متتوهش بين القارات!)",
        steps: [
          { fromKr: "메이플 아일랜드", fromEn: "Maple Island (0→10)", portalHint: "سفينة Southperry", toKr: "빅토리아 아일랜드", toEn: "Victoria Island", text: "بتبدأ على جزيرة البداية لحد Lv.10 ← سفينة تنزلك Victoria Island (فيها Kerning City و Henesys و Ellinia)." },
          { fromKr: "엘리니아", fromEn: "Ellinia (ساحل Victoria)", portalHint: "سفينة Orbis (المحور المركزي!)", toKr: "오르비스 정거장", toEn: "Orbis Hub", text: "من محطة Ellinia تركب سفينة توديك Orbis (أرض السحاب) — ومن Orbis بيتفرع كل العالم: قطار Ludibrium، سفينة Ariant، بالون Mu Lung، سفينة Leafre، ونزول برج Orbis لـ El Nath و Aquarium!" },
          { fromKr: "أي مدينة رئيسية", fromEn: "Spinel السفر السريع", portalHint: "3,000 ميزو فقط", toKr: "말레이시아 (ماليزيا)", toEn: "Malaysia (Lv.85–110)", text: "ماليزيا مش بتروحلها بسفينة — بتكلّم البنت Spinel (스피넬) في أي مدينة بـ 3,000 ميزو تنقلك هناك وترجعك!" }
        ]
      }
    ]
  },
  {
    id: "tr-victoria-dungeons",
    region: "2. قارة Victoria Island + أنبوبة المجاري السرية + Ant Tunnel Park",
    krRegion: "빅토리아 아일랜드 · 커닝시티 하수구 · 개미굴 광장 · 원숭이의 늪",
    annotatedMaps: [
      {
        title: "خريطة Victoria Island (الأماكن السرية: المجاري + Monkey Swamp + Sleepywood)",
        subtitle: "كل المدن متصلة بالتاكسي العادي، والمجاري في نص Kerning City بتوصّلك لـ Tulkas و Monkey Swamp 2",
        image: "assets/worldmaps/WorldMap010.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[101, 375], [186, 294], [96, 184]], color: "#f59e0b", dashed: false },
          { points: [[96, 184], [143, 187], [169, 192], [189, 219], [197, 244], [217, 259]], color: "#a855f7", dashed: false },
          { points: [[292, 377], [444, 255], [506, 224]], color: "#38bdf8", dashed: true }
        ],
        nodes: [
          { num: 1, x: 101, y: 375, kr: "리스항구", en: "Lith Harbor (السفينة + VIP Cab 10k)", color: "#f59e0b", dx: 45, dy: 26 },
          { num: 2, x: 96, y: 184, kr: "커닝시티", en: "Kerning (Dark Lord + الأنبوبة الوسطانية)", color: "#a855f7", dx: 0, dy: -28 },
          { num: 3, x: 169, y: 192, kr: "방황의 늪 2", en: "Swamp 2 (أقصى يمين Tulkas 100% DEX!)", color: "#a855f7", dx: 65, dy: -24 },
          { num: 4, x: 217, y: 259, kr: "위험한 크로코 2", en: "Croco 2 (حبل أقصى الشمال فوق → Monkey Swamp 2!)", color: "#10b981", dx: -55, dy: 28 },
          { num: 5, x: 292, y: 377, kr: "헤네시스", en: "Henesys (HHG1 & Pig Farm ☆)", color: "#f59e0b", dx: 0, dy: 28 },
          { num: 6, x: 506, y: 224, kr: "엘리니아 정거장", en: "Ellinia Station (سفينة Orbis)", color: "#38bdf8", dx: 0, dy: -26 }
        ]
      },
      {
        title: "خريطة كهف Sleepywood & Ant Tunnel (المشي 9 خرائط مقابل التاكسي الأسود 10k)",
        subtitle: "التاكسي الأسود VIP في Lith/Ellinia بينزلك مباشرة عند نقطة رقم 2 (Ant Tunnel Park)!",
        image: "assets/worldmaps/WorldMap012.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[216, 141], [214, 243], [234, 255], [245, 271], [236, 288], [261, 339], [277, 356], [302, 363]], color: "#f59e0b", dashed: false }
        ],
        nodes: [
          { num: 1, x: 216, y: 141, kr: "슬리피우드", en: "Sleepywood (مركز الجزيرة)", color: "#f59e0b", dx: 50, dy: -16 },
          { num: 2, x: 234, y: 255, kr: "개미굴 2", en: "Ant Tunnel 2 (Mushroom Cave ☆)", color: "#38bdf8", dx: 85, dy: -14 },
          { num: 3, x: 302, y: 363, kr: "개미굴 광장", en: "Ant Tunnel Park (موقف VIP Cab!)", color: "#10b981", dx: 55, dy: 26 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/868_1.png", caption: "شكل أنبوبة المجاري الوسطانية تحت Kerning City ومكان Tulkas (Overall DEX 100%)" },
      { src: "assets/blog/1160_1.jpg", caption: "VIP Cab (10,000 ميزو) مقابل المشي 9 خرائط من Sleepywood" }
    ],
    routes: [
      {
        title: "طريق Tulkas (전민 100%) و طريق Monkey Swamp 2 (التحول التالت Clone)",
        steps: [
          { fromKr: "커닝시티", fromEn: "Kerning City", fromMinimap: "assets/maps/kerning_city_minimap.png", toMinimap: "assets/maps/swamp_2_minimap.png", fromPortal: { w: 344, h: 125, x: 108, y: 101, label: "الأنبوبة الوسطانية شمال تحت ↑" }, toPortal: { w: 240, h: 79, x: 176, y: 47, label: "تاجر Tulkas يمين فوق" }, portalHint: "انزل الشارع تحت نص المدينة (يمين الـ Construction) عند الـ 3 أنابيب ← الأنبوبة اللي في النص", toKr: "방황의 늪 1 · 2", toEn: "Swamp of Despair 1 & 2", text: "تحت الخريطة في Kerning City (جهة الشمال تحت عند X=108) فيه 3 أنابيب مجاري: ادخل الأنبوبة الوسطانية تدخلك Swamp 1! امشي يمين تحت لـ Swamp 2 ← أقصى اليمين فوق أنبوبة اضغط (↑) تدخل أوضة Tulkas بتاع Overall DEX 100% (بـ 35,000 ميزو)." },
          { fromKr: "위험한 크로코 2", fromEn: "Dangerous Croco 2 (بعد Swamp 3)", fromMinimap: "assets/maps/croco_2_minimap.png", toMinimap: "assets/maps/monkey_swamp_2_minimap.png", fromPortal: { w: 226, h: 99, x: 23, y: 16, label: "حبل النباتات أقصى الشمال فوق ↑" }, portalHint: "اطلع أقصى الشمال فوق خالص (يدك الشمال فوق) ← حبل نباتات مخفي!", toKr: "원숭이의 늪 1 · 2", toEn: "Monkey Swamp 2 (3rd Job Dimension Door)", text: "كمل من Swamp 1 ← 2 ← 3 ← Croco 1 ← Croco 2. في أقصى الشمال فوق خالص في Croco 2 (يدك الشمال فوق عند X=23, Y=16) فيه حبل متداري وسط النباتات — اطلعه يدخلك خريطة أكواخ Monkey Swamp 1 ← كمل يمين للخريطة اللي بعدها توصل Monkey Swamp 2 مكان بوابة قتال Clone التحول التالت!" }
        ]
      }
    ]
  },
  {
    id: "tr-malaysia",
    region: "3. دولة ماليزيا (Malaysia — ميتا أكتوبر 2026: دروب Ilbi & GFA 60% لـ Lv.85–110)",
    krRegion: "말레이시아 · 스피넬 3,000메소 · 바이크롤라 & 갤러페라",
    annotatedMaps: [
      {
        title: "خريطة ماليزيا كاملة (WorldMap166) — كل خطوة من لحظة وصولك عبر Spinel",
        subtitle: "اتبع الخط: يمين 5 خرائط لحد قرية Kampung ← ثم اخرج من أقصى اليمين تحت لـ Theme Park 3 ← ثم أقصى اليمين تحت لـ Spooky World Ent.",
        image: "assets/worldmaps/WorldMap166.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[102, 246], [344, 136], [381, 113], [423, 108], [469, 110], [512, 128], [538, 161], [529, 253], [477, 271], [389, 275], [340, 307], [399, 355]], color: "#f59e0b", dashed: false }
        ],
        nodes: [
          { num: 1, x: 102, y: 246, kr: "트렌드 존 메트로폴리스", en: "Trend Zone (وصول Spinel 3k!)", color: "#f59e0b", dx: 45, dy: -26 },
          { num: 2, x: 423, y: 108, kr: "진흙강 1·2·3", en: "Muddy Banks 1→3", color: "#38bdf8", dx: -20, dy: -24 },
          { num: 3, x: 512, y: 128, kr: "캄풍 마을", en: "Kampung Village (نقطة التحول يمين تحت)", color: "#a855f7", dx: 0, dy: -24 },
          { num: 4, x: 340, y: 307, kr: "판타지 테마파크 3", en: "Theme Park 3 (Baichrola — Ilbi!)", color: "#10b981", dx: -75, dy: 24 },
          { num: 5, x: 399, y: 355, kr: "스푸키 월드 입구", en: "Spooky World Ent. (Gallopera — GFA 60%!)", color: "#10b981", dx: 80, dy: 26 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/1610_3.png", caption: "شكل مرشدة السفر العالمي Spinel (스피넬) جوه اللعبة وبوابة السفر بجانبها" },
      { src: "assets/blog/1610_1.png", caption: "واجهة الحوار بتاعة Spinel (بـ 3,000 ميزو ذهاب وعودة)" }
    ],
    routes: [
      {
        title: "الطريق بالتفصيل لـ Baichrola Lv.87 و Gallopera Lv.94",
        steps: [
          {
            fromKr: "أي مدينة", fromEn: "Henesys / Kerning / Orbis / Ludi", fromMinimap: "assets/maps/henesys_minimap.png", toMinimap: "assets/maps/malaysia_trend_minimap.png", toPortal: { w: 306, h: 89, x: 299, y: 73, label: "أقصى اليمين تحت ← Muddy Banks" }, portalHint: "كلّم Spinel ← #1 예 ← #3 말레이시아 (Malaysia) ← #1 예 (3k)", toKr: "트렌드 존 메트로폴리스", toEn: "Trend Zone Metropolis", npcImg: "assets/npcs/spinel.png", npcName: "Spinel (بـ 3,000 ميزو)",
            menuPick: {
              npc: "قائمة مرشدة السفر Spinel (스피넬)",
              items: [
                { opt: "#1", kr: "버섯신사 (일본)", ar: "اليابان", pick: false },
                { opt: "#2", kr: "쇼와마을", ar: "شوا", pick: false },
                { opt: "#3", kr: "말레이시아", ar: "ماليزيا (اختار ده!)", pick: true },
                { opt: "#4", kr: "대만", ar: "تايوان", pick: false },
                { opt: "#5", kr: "중국", ar: "الصين", pick: false }
              ],
              note: "أول ما تكلّم 스피넬 اضغط #1 «예»، ثم اختار #3 «말레이시아» (طابق الحروف!) ثم أكد بـ #1 «예»."
            },
            text: "اقف عند Spinel (스피넬) في أي مدينة رئيسية: اضغط #1 «예» ← اختار #3 «말레이시아 (Malaysia)» (ولو القائمة مترتبة أبجدي طابق حروف 말레이시아) ← ثم أكد الدفع #1 «예 (3,000 메소)» تلاقي نفسك فوراً في أول خريطة لماليزيا (Trend Zone ← اخرج أقصى اليمين تحت)."
          },
          { fromKr: "트렌드 존 → 캄풍 마을", fromEn: "Trend Zone → Kampung Village", fromMinimap: "assets/maps/malaysia_kampung_minimap.png", toMinimap: "assets/maps/malaysia_fantasy_3_minimap.png", fromPortal: { w: 153, h: 87, x: 143, y: 70, label: "Kampung أقصى اليمين تحت ↑" }, toPortal: { w: 138, h: 79, x: 130, y: 62, label: "Theme Park 3 أقصى اليمين تحت ← Spooky Ent." }, portalHint: "أقصى اليمين تحت من Kampung (Hibiscus 1→2) ← Theme Park 1→2→3 ← أقصى اليمين تحت لـ Spooky Ent.", toKr: "테마파크 3 / 스푸키 월드 입구", toEn: "Theme Park 3 / Spooky World Ent.", text: "امشي أقصى اليمين تحت في كل خريطة: Outskirts → Muddy Banks 1 → 2 → 3 → Kampung Village. في قرية Kampung اخرج من أقصى اليمين تحت (X=143 → Hibiscus Road 1 → 2) ← ثم ادخل Fantasy Theme Park 1 → 2 → 3 (Baichrola Lv.87). ولو عايز Gallopera: في Theme Park 3 امشي «أقصى اليمين تحت» (X=130) تدخل Spooky World Ent.!" }
        ]
      }
    ]
  },
  {
    id: "tr-nihal-desert",
    region: "4. صحراء Ariant: Sahel 2 ☆ (Lv.20–30) و معامل Magatia (Lv.55–75)",
    krRegion: "아리안트 · 사헬지대 2 (모래바람 부는 언덕 ☆) · 마가티아 (C-2 / 201 / 202)",
    annotatedMaps: [
      {
        title: "خريطة Nihal Desert كاملة (WorldMap070) — الخط الأصفر لـ Sahel 2 والأزرق والأخضر للمعامل",
        subtitle: "Camel Cab (الجمل) بيختصر الصحراء كلها ويوديك Magatia فوراً!",
        image: "assets/worldmaps/WorldMap070.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[162, 275], [99, 193], [134, 160], [189, 165], [245, 168], [284, 139], [322, 106], [368, 97], [424, 92], [511, 94]], color: "#f59e0b", dashed: false },
          { points: [[511, 94], [481, 280], [530, 280]], color: "#10b981", dashed: false },
          { points: [[511, 94], [438, 345], [390, 384], [438, 424]], color: "#38bdf8", dashed: true }
        ],
        nodes: [
          { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (سفينة Orbis)", color: "#f59e0b", dx: 0, dy: 28 },
          { num: 2, x: 99, y: 193, kr: "아리안트 북쪽 입구", en: "Outside Ariant Gate (تخرج أقصى اليمين تحت!)", color: "#38bdf8", dx: 0, dy: -22 },
          { num: 3, x: 368, y: 97, kr: "사헬지대 2", en: "Sahel 2 (Hill of Sandstorms ☆ Lv.20–30)", color: "#f59e0b", dx: -25, dy: -26 },
          { num: 4, x: 511, y: 94, kr: "마가티아", en: "Magatia (بالـ Camel Cab أو يمين Sahel 1)", color: "#10b981", dx: 10, dy: -26 },
          { num: 5, x: 530, y: 280, kr: "알카드노 C-2", en: "Lab C-2 (المبنى اليمين في Magatia!)", color: "#10b981", dx: 10, dy: -22 },
          { num: 6, x: 390, y: 384, kr: "제뉴미스트 201 · 202", en: "Lab 201 / 202 (أقصى الشمال في Magatia!)", color: "#38bdf8", dx: -55, dy: 24 }
        ]
      }
    ],
    extraImages: [],
    routes: [
      {
        title: "من Ariant لـ Sahel 2 وللمعامل C-2 و 201/202",
        steps: [
          { fromKr: "오르비스 → 아리안트", fromEn: "Orbis → Ariant", fromMinimap: "assets/maps/ariant_minimap.png", toMinimap: "assets/maps/sahel_2_minimap.png", fromPortal: { w: 367, h: 57, x: 302, y: 39, label: "مخرج الصحراء يمين تحت ↑" }, toPortal: { w: 124, h: 77, x: 59, y: 20, label: "بوابة ☆ في النص فوق ↑" }, portalHint: "في مطار Orbis: تذكرة 이프 بـ 6,000 (#3 아리안트) ← ثم بوابة الرصيف يمين", toKr: "사헬지대 2", toEn: "Sahel 2", text: "من مطار Orbis (오르비스 정거장): اشترِ تذكرة #3 «아리안트행 티켓 (6,000 메소)» من شباك الموظفة 이프 (X=104) ← ثم ادخل بوابة الرصيف عاليمين واركب (بتطلع كل 10 دقايق)! جوه مدينة Ariant امشي لأقصى اليمين تحت (X=302) واضغط (↑) ← ثم كمل يمين على طول توصل Sahel 3 ← Sahel 2 (فوسطها فوق بوابة Hill of Sandstorms ☆!).", menuPick: { npc: "مطار Orbis — شباك التذاكر 이프 (6,000 ميزو) + الرصيف", items: [{ opt: "#1", kr: "루디브리엄행 티켓", ar: "Ludibrium (6,000 ميزو)" }, { opt: "#2", kr: "엘리니아행 티켓", ar: "Ellinia / Victoria" }, { opt: "#3", kr: "아리안트행 티켓 (6,000 메소)", ar: "Ariant — اشترِ التذكرة ثم اركب من الرصيف يمين!", pick: true }, { opt: "#4", kr: "리프레행 티켓", ar: "Leafre (6,000 ميزو)" }, { opt: "طائر فوري", kr: "학 → 무릉 (6,000 메소)", ar: "Mu Lung (الطائر الأبيض عاليمين)" }] } },
          { fromKr: "사헬지대 2 / 아리안트", fromEn: "Sahel / Ariant", fromMinimap: "assets/maps/sahel_1_minimap.png", toMinimap: "assets/maps/magatia_town_minimap.png", fromPortal: { w: 107, h: 58, x: 99, y: 40, label: "أقصى اليمين تحت ← Magatia (والجمل 79,21)" }, toPortal: { w: 456, h: 88, x: 368, y: 57, label: "Alcadno يمين (و Zenumist أقصى الشمال 28,57)" }, portalHint: "Camel Cab (الجمل): #1 마가티아 (Magatia — 1,500 ميزو)", toKr: "마가티아 C-2 / 201호", toEn: "Magatia Labs", npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (낙타 택시)", text: "للمعامل (Lv.55–75): لو هتركب الجمل في Sahel 1 (X=79) اختار #1 마가티아 (Magatia — 1,500 ميزو) ← #1 예! وللرجوع من Magatia اختار #1 아리안트 (Ariant). جوه Magatia: المبنى اللي عاليمين Alcadno (X=368) يدخلك Center Gate ومن النص تحت مباشرة C-2! والمبنى اللي في أقصى الشمال Zenumist (X=28) يدخلك الدور التاني ← 201 & 202!", menuPick: { npc: "Camel Cab (낙타 택시 — Sahel 1 ↔ Magatia)", items: [{ opt: "#1", kr: "마가티아 (1,500 메소)", ar: "Magatia — من Sahel 1 ← #1 예", pick: true }, { opt: "رجوع", kr: "아리안트 (1,500 메소)", ar: "Ariant — للرجوع من Magatia" }] } }
        ]
      }
    ]
  },
  {
    id: "tr-orbis-elnath",
    region: "5. Orbis البرج + El Nath الثلجية + طريق Sharp Cliff 2 للتحول التالت",
    krRegion: "오르비스 · 오르비스 탑 (14층 바른) · 엘나스 · 날카로운 절벽 2 (설원의 성지)",
    annotatedMaps: [
      {
        title: "خريطة 1: Orbis والسحاب والبرج لحد El Nath و Ice Valley 2 (WorldMap020)",
        subtitle: "النزول من Orbis Tower 20F لـ B1 ثم الخروج للثلج لحد El Nath ومنها بالتاكسي بـ 45k!",
        image: "assets/worldmaps/WorldMap020.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[172, 58], [127, 94], [133, 161], [133, 235], [133, 296], [132, 361], [163, 334], [230, 355]], color: "#f59e0b", dashed: false },
          { points: [[230, 355], [506, 347], [565, 330]], color: "#10b981", dashed: true },
          { points: [[127, 94], [237, 97], [378, 227], [529, 201]], color: "#38bdf8", dashed: true }
        ],
        nodes: [
          { num: 1, x: 172, y: 58, kr: "오르비스 정거장", en: "Orbis Station (كل القارات)", color: "#f59e0b", dx: 55, dy: -16 },
          { num: 2, x: 127, y: 94, kr: "오르비스", en: "Orbis Town", color: "#f59e0b", dx: -40, dy: 18 },
          { num: 3, x: 133, y: 235, kr: "오르비스 탑 14층 (바른)", en: "Orbis Tower (Barun 14F)", color: "#a855f7", dx: 65, dy: -10 },
          { num: 4, x: 230, y: 355, kr: "엘나스", en: "El Nath (Arec + تاكسي 45k!)", color: "#10b981", dx: 0, dy: -26 },
          { num: 5, x: 506, y: 347, kr: "얼음골짜기 2 (제프)", en: "Ice Valley 2 (موقف التاكسي + Jeff!)", color: "#10b981", dx: -30, dy: 28 },
          { num: 6, x: 529, y: 201, kr: "구름공원 4·6", en: "Cloud Park 4–6 (Pixies)", color: "#38bdf8", dx: -40, dy: -24 }
        ]
      },
      {
        title: "خريطة 2: الجرف الجليدي — Sharp Cliff 2 (설원의 성지) و غابة الأشجار الميتة (Dead Trees)",
        subtitle: "Sharp Cliff 2 (فوق يمين): الباب الخشبي فوق يمين (↑) يدخلك Holy Ground للـ 3rd Job!",
        image: "assets/worldmaps/WorldMap021.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[99, 111], [124, 132]], color: "#10b981", dashed: false },
          { points: [[150, 378], [199, 400], [240, 431], [300, 416]], color: "#a855f7", dashed: true }
        ],
        nodes: [
          { num: 1, x: 99, y: 111, kr: "날카로운 절벽 1", en: "Sharp Cliff 1 (بعد ما تعدي Jeff)", color: "#38bdf8", dx: 95, dy: -16 },
          { num: 2, x: 124, y: 132, kr: "날카로운 절벽 2 (설원의 성지)", en: "Sharp Cliff 2 → الباب الخشبي فوق يمين!", color: "#10b981", dx: 125, dy: 24 },
          { num: 3, x: 199, y: 400, kr: "죽은 나무의 숲 2·4", en: "Forest of Dead Trees 2–4 (Zombies)", color: "#a855f7", dx: 70, dy: -20 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/868_3.png", caption: "Barun في Orbis Tower 14F (Glove DEX 100%)" },
      { src: "assets/blog/775_8.png", caption: "أسرع طريق من Sharp Cliff 2 لباب 설원의 성지" }
    ],
    routes: [
      {
        title: "طريق الـ Danger Zone Bullet Taxi لـ Holy Ground (التحول التالت)",
        steps: [
          { fromKr: "엘나스", fromEn: "El Nath (أقصى اليمين تحت في المدينة)", fromMinimap: "assets/maps/el_nath_minimap.png", toMinimap: "assets/maps/ice_valley_2_minimap.png", fromPortal: { w: 377, h: 113, x: 346, y: 94, label: "تاكسي 45k أقصى اليمين تحت" }, toPortal: { w: 73, h: 201, x: 21, y: 33, label: "حبل Jeff أقصى الشمال فوق ↑" }, portalHint: "Bullet Taxi (El Nath X=346): #1 엘나스 산맥 : 얼음골짜기2 (45k) ← #1 예", toKr: "얼음골짜기 2 (제프)", toEn: "Ice Valley 2", npcImg: "assets/npcs/danger_taxi.png", npcName: "Danger Zone Bullet Taxi (위험지역 총알택시 — 45k)", text: "أقصى يمين مدينة El Nath تحت (X=346) كلّم التاكسي الأسود واختار #1 엘나스 산맥 : 얼음골짜기2 (Ice Valley 2 بـ 45,000 ميزو) ← #1 예، هينزلك في Ice Valley 2! اطلع الحبل اللي في أقصى الشمال فوق (يدك الشمال فوق عند X=21, Y=33) وكلّم Jeff (제프) ← يعديك لـ Sharp Cliff 1!", menuPick: { npc: "위험지역 총알택시 (Bullet Taxi في El Nath)", items: [{ opt: "#1", kr: "엘나스 산맥 : 얼음골짜기2 (45,000 메소)", ar: "Ice Valley 2 — الطريق السريع!", pick: true }, { opt: "تأكيد", kr: "예", ar: "موافق والدفع 45k" }] } },
          { fromKr: "날카로운 절벽 1 → 2", fromEn: "Sharp Cliff 1 → 2", fromMinimap: "assets/maps/sharp_cliff_1_minimap.png", toMinimap: "assets/maps/sharp_cliff_2_minimap.png", fromPortal: { w: 68, h: 169, x: 63, y: 15, label: "أقصى اليمين فوق ↑" }, toPortal: { w: 69, h: 145, x: 62, y: 22, label: "الباب السري أقصى اليمين فوق ↑" }, portalHint: "اطلع أقصى اليمين فوق ← ثم باب خشب/حجر أقصى اليمين فوق اضغط (↑)", toKr: "설원의 성지 (성스러운 돌)", toEn: "Holy Ground", npcImg: "assets/npcs/jeff.png", npcName: "Jeff + نصيحة Eisen Speed", text: "البس Eisen عشان متزحلقش، اطلع أقصى اليمين فوق لحد Sharp Cliff 2، وفوق أقصى اليمين خالص (X=62, Y=22) هتلاقي بوابة سرية عند شجرة/باب خشب اضغط (↑) ← تنزل للقاع عند الصخرة الكبيرة بالـ 2x Refined Dark Crystals!" }
        ]
      }
    ]
  },
  {
    id: "tr-ludibrium-aqua-mulung",
    region: "6. Ludibrium (Eos 44F + Lost Time) + Aquarium (Squids) + Mu Lung (Pirates)",
    krRegion: "루디브리엄 · 에오스탑 44층 · 아쿠아리움 스퀴드 · 무릉/백초마을",
    annotatedMaps: [
      {
        title: "خريطة 1: Ludibrium برج الساعة (Warped Path 4 / Lost Time / Saitgil)",
        subtitle: "للتلفيل في 70–82 انزل تحت تحت من نص برج الساعة ← Whirlpool لـ Lost Time | أو أقصى اليمين تحت في Path of Time لـ Forgotten Path → Saitgil",
        image: "assets/worldmaps/WorldMap031.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[321, 74], [93, 75], [94, 183], [93, 291], [92, 397]], color: "#a855f7", dashed: false }
        ],
        nodes: [
          { num: 1, x: 321, y: 74, kr: "시간의 길 (من نص Ludi تحت)", en: "Path of Time (النزول من Ludi)", color: "#f59e0b", dx: 0, dy: 28 },
          { num: 2, x: 93, y: 75, kr: "뒤틀린/잊혀진 시간의 길", en: "Whirlpool (Lost Time) & أقصى اليمين تحت (Saitgil)", color: "#38bdf8", dx: 85, dy: 0 },
          { num: 3, x: 92, y: 397, kr: "사라진 시간 / 사잇길 (Dual Pirates)", en: "Lost Time / Saitgil (Lv.70–82!)", color: "#10b981", dx: 115, dy: -10 }
        ]
      },
      {
        title: "خريطة 2: Aquarium قاع البحر (طريق الحبار Dangerous Sea Gorge 2)",
        subtitle: "اخرج من Aquarium يمين تحت ← East Sea ← انزل الأعماق لحد Gorge 2!",
        image: "assets/worldmaps/WorldMap040.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[319, 188], [476, 179], [516, 251], [439, 249], [437, 319]], color: "#38bdf8", dashed: false }
        ],
        nodes: [
          { num: 1, x: 319, y: 188, kr: "아쿠아리움", en: "Aquarium Town", color: "#f59e0b", dx: 0, dy: -26 },
          { num: 2, x: 439, y: 249, kr: "위험한 바다 협곡 1", en: "Dangerous Sea Gorge 1", color: "#a855f7", dx: -65, dy: -16 },
          { num: 3, x: 437, y: 319, kr: "위험한 바다 협곡 2 (스퀴드!)", en: "Dangerous Sea Gorge 2 (Squids 100–120!)", color: "#10b981", dx: -55, dy: 28 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/868_4.png", caption: "Mirgel في Eos Tower 44F — أرخص سكرول 100% + Secret Spell Scroll بـ 10M" }
    ],
    routes: [
      {
        title: "اختصارات السفر السريع جوه Ludibrium و Aquarium",
        steps: [
          { fromKr: "루디브리엄", fromEn: "Eos Tower 100F → 44F", fromMinimap: "assets/maps/ludibrium_minimap.png", toMinimap: "assets/maps/eos_44_minimap.png", fromPortal: { w: 403, h: 101, x: 10, y: 85, label: "برج Eos أقصى الشمال تحت ↑" }, portalHint: "امشي أقصى الشمال تحت في Ludi ← استعمل أحجار الاختصار عند 71F & 41F!", toKr: "에오스 탑 44층 (미르겔)", toEn: "Eos Tower 44F (Mirgel)", text: "من وسط Ludibrium امشي لأقصى الشمال تحت (يدك الشمال X=10) وادخل برج Eos 100F! لما تنزل لـ Mirgel (في 44F — خد بالك مش 66F!)، استخدم أحجار الاختصار عند الدور 71 و 41 عشان توصل في دقيقة واحدة! هناك Shoes Speed 100% بـ 34k و الأسلحة بـ 69k و Secret Spell Scroll بـ 10M." },
          { fromKr: "아쿠아리움 ↔ 백초마을", fromEn: "Aquarium ↔ Herb Town", fromMinimap: "assets/maps/aquarium_minimap.png", toMinimap: "assets/maps/herb_town_minimap.png", fromPortal: { w: 197, h: 94, x: 189, y: 73, label: "أقصى اليمين تحت ← طريق الحبار" }, toPortal: { w: 274, h: 72, x: 222, y: 57, label: "Herb Town أقصى اليمين تحت ← Red-Nose!" }, portalHint: "الدولفين (돌고래): #1 백초마을 / #1 아쿠아리움 (10,000 ميزو)", toKr: "الانتقال الفوري بين القاعتين", toEn: "Fast Dolphin", text: "من Aquarium للدخول إلى Herb Town كلّم الدولفين (돌고래) واختار #1 백초마을 (Herb Town — 10k) ← #1 예. وللرجوع من رصيف Herb Town (أقصى الشمال X=9) كلّم الدولفين واختار #1 아쿠아리움 (Aquarium — 10k)! ولو انت جوه Herb Town رايح Red-Nose امشي أقصى اليمين تحت (X=222).", menuPick: { npc: "Dolphin (돌고래 — Aquarium ↔ Herb Town)", items: [{ opt: "من Aqua #1", kr: "백초마을 (10,000 메소)", ar: "Herb Town", pick: true }, { opt: "من Aqua #2", kr: "뾰족한 사각지대 (1,000 메소)", ar: "منطقة الصيد في القاع" }, { opt: "من Herb #1", kr: "아쿠아리움 (10,000 메소)", ar: "Aquarium (للرجوع / Hbar)", pick: true }] } }
        ]
      }
    ]
  },
  {
    id: "tr-leafre-tot",
    region: "7. غابات Leafre (التحول الرابع & Newts & Skelegons) + Temple of Time!",
    krRegion: "리프레 · 사제의 숲 · 켄타우로스 원탁 ☆ · 뉴트 ☆ · 시간의 신전 (Oblivion)",
    annotatedMaps: [
      {
        title: "خريطة 1: Minar Forest / Leafre (WorldMap050) — 4th Job + Kentaurus ☆ + Newts ☆ + Skelegons ☆",
        subtitle: "كل مناطق التلفيل والـ 4th Job تخرج لها من قرية Leafre أقصى الشمال تحت (يدك الشمال تحت)! أما أقصى اليمين فوق يوديك محطة Corba فقط",
        image: "assets/worldmaps/WorldMap050.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[477, 75], [369, 100], [352, 173], [454, 155]], color: "#a855f7", dashed: false },
          { points: [[352, 173], [364, 238], [368, 297], [357, 354], [428, 394]], color: "#10b981", dashed: false },
          { points: [[357, 354], [312, 377], [203, 396], [146, 384], [57, 373], [65, 280], [137, 284], [92, 194], [172, 167]], color: "#f59e0b", dashed: true }
        ],
        nodes: [
          { num: 1, x: 477, y: 75, kr: "리프레", en: "Leafre (Tatamo + Corba للـ ToT)", color: "#f59e0b", dx: -30, dy: -24 },
          { num: 2, x: 454, y: 155, kr: "불과 물의 전장 (원탁 ☆)", en: "Fire & Water → Round Table ☆ (82–100)", color: "#a855f7", dx: 40, dy: -20 },
          { num: 3, x: 357, y: 354, kr: "숲의 갈림길", en: "Forest: Crossroad (Lv.85–102)", color: "#10b981", dx: -25, dy: 26 },
          { num: 4, x: 428, y: 394, kr: "산양의 골짜기 → 사제의 숲", en: "Valley Antelope → 4th Job Hellin!", color: "#10b981", dx: 55, dy: -24 },
          { num: 5, x: 137, y: 284, kr: "망가진 용의 둥지 (뉴트 ☆)", en: "Destroyed Nest → Newt Zone ☆!", color: "#f59e0b", dx: 70, dy: 24 },
          { num: 6, x: 172, y: 167, kr: "남겨진 용의 둥지 (부활 ☆)", en: "Left Behind → Restoring Memory ☆!", color: "#f59e0b", dx: 65, dy: -22 }
        ]
      },
      {
        title: "خريطة 2: Temple of Time الرسمية (WorldMap080) — Memory Lane → Regrets → Oblivion 4!",
        subtitle: "كل خريطة بتطلب 999 وحش لحد ما توصل Oblivion 4 و الـ Minidungeon الخاص Beyond Memory ☆",
        image: "assets/worldmaps/WorldMap080.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[61, 400], [149, 320], [281, 274], [346, 286], [410, 289], [468, 317], [512, 275], [459, 255], [390, 238], [263, 193], [175, 187], [164, 143], [229, 113], [315, 134], [396, 141], [449, 167]], color: "#f59e0b", dashed: false }
        ],
        nodes: [
          { num: 1, x: 61, y: 400, kr: "시간의 신전 입구", en: "Entrance (من Corba)", color: "#f59e0b", dx: 65, dy: -16 },
          { num: 2, x: 149, y: 320, kr: "세 개의 문", en: "Three Doors", color: "#38bdf8", dx: -35, dy: -26 },
          { num: 3, x: 346, y: 286, kr: "추억의 길 1~5", en: "Memory Lane 1→5", color: "#a855f7", dx: 0, dy: 28 },
          { num: 4, x: 390, y: 238, kr: "후회의 길 2~4", en: "Regrets 2→4 (Red Craven)", color: "#a855f7", dx: 0, dy: -26 },
          { num: 5, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2", color: "#10b981", dx: -30, dy: -26 },
          { num: 6, x: 449, y: 167, kr: "망각의 길 4 (기억이 닿지 않는 곳 ☆)", en: "Oblivion 4 & Beyond Memory ☆ (131–136+)", color: "#10b981", dx: 35, dy: 28 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/1375_2.png", caption: "فتحة الشجرة السرية في Valley of the Antelope المؤدية لغابة الكهنة (Hellin — 4th Job)" },
      { src: "assets/blog/1377_1.png", caption: "أماكن Manon (마뇽의 숲) و Griffey (그리프의 숲) على خريطة Leafre" },
      { src: "assets/blog/1377_4.png", caption: "عمدة Leafre Tatamo بيطلب Secret Spell Scroll (بديل قتل التنين والنسر)" },
      { src: "assets/blog/868_5.png", caption: "Norman في Sky Nest Entrance (المنصة الخشبية اللي فوق على يدك الشمال)" }
    ],
    routes: [
      {
        title: "دخول Leafre والطيران مع Corba لـ Temple of Time",
        steps: [
          { fromKr: "오르비스 정거장", fromEn: "Orbis Station", fromMinimap: "assets/maps/orbis_station_minimap.png", toMinimap: "assets/maps/leafre_minimap.png", toPortal: { w: 336, h: 102, x: 11, y: 80, label: "أقصى الشمال تحت ↑ (للـ 4th Job / Newts)" }, portalHint: "مطار Orbis: تذكرة 이프 بـ 6,000 (#4 리프레) ← ثم بوابة الرصيف يمين", toKr: "리프레", toEn: "Leafre", text: "في مطار Orbis (오르비스 정거장): اشترِ تذكرة #4 «리프레행 티켓 (6,000 메소)» من الموظفة 이프 ← ثم ادخل بوابة الرصيف عاليمين واركب (كل 10 دقايق)! وللتحول الرابع افتكر تبدأ عند Arec في El Nath الأول! لما تنزل قرية Leafre: كل خرائط الغابة والـ Crossroad والـ 4th Job تخرجلها من «أقصى الشمال تحت (X=11)».", menuPick: { npc: "مطار Orbis — شباك التذاكر 이프 (6,000 ميزو) + الرصيف", items: [{ opt: "#1", kr: "루디브리엄행 티켓", ar: "Ludibrium" }, { opt: "#2", kr: "엘리니아행 티켓", ar: "Ellinia" }, { opt: "#3", kr: "아리안트행 티켓", ar: "Ariant" }, { opt: "#4", kr: "리프레행 티켓 (6,000 메소)", ar: "Leafre — اشترِ التذكرة ثم اركب من الرصيف!", pick: true }, { opt: "طائر فوري", kr: "학 → 무릉 (6,000 메소)", ar: "Mu Lung" }] } },
          { fromKr: "리프레 (정거장)", fromEn: "Leafre Station (أقصى اليمين فوق — Corba)", fromMinimap: "assets/maps/leafre_minimap.png", toMinimap: "assets/maps/tot_three_doors_minimap.png", fromPortal: { w: 336, h: 102, x: 322, y: 31, label: "رصيف Corba أقصى اليمين فوق ↑" }, toPortal: { w: 281, h: 59, x: 166, y: 47, label: "بوابة Memory في النص تحت ↑" }, portalHint: "أقصى يمين Leafre Station ← 코르바 (Corba): #1 예 / 변신!", toKr: "시간의 신전", toEn: "Temple of Time", npcImg: "assets/npcs/corba.png", npcName: "Corba (코르바 — التحول للتنين)", text: "أقصى اليمين فوق في Leafre (X=322) ادخل المحطة وكلّم Corba (코르바 من Lv.90+) واضغط #1 «예 / 변신» عشان يحوّلك لتنين ويطيرك لمدخل Temple of Time! ومن Three Doors اضغط (↑) في النص تحت (X=166)، وجوه الخرائط استخدم البوابات السرية في نص الدور 1 و 3 لتختصر الحركة!", menuPick: { npc: "Corba (코르바 — محطة Leafre يمين المحطة)", items: [{ opt: "#1", kr: "예 / 변신한다 (تحويل لتنين طائر)", ar: "اطير إلى معبد الزمن Temple of Time!", pick: true }] } }
        ]
      }
    ]
  }
];
