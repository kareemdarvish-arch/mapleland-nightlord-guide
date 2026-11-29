window.NL_QUESTS = [
  // STAGE 0
  {
    id: "q-maple-island-start",
    stageId: "stage-0",
    level: "Lv.1–10",
    title: "كويستات البداية على جزيرة المبتدئين (Maple Island)",
    krTitle: "튜토리얼 · 초보자 퀘스트",
    npc: "Hina (히나) وباقي NPCs أمهرست وساوث بيري",
    location: "Mushroom Village → Amherst → Southperry",
    priority: "إجباري للبداية",
    priorityType: "must",
    materials: ["بدون متطلبات شراء — كلها من وحوش الجزيرة (Snail, Blue Snail, Shroom)"],
    rewards: ["EXP سريع يوصلك لفل 10 في دقائق", "بوشنات ومعدات مبتدئين"],
    image: "assets/worldmaps/WorldMap000.png",
    imageCaption: "خريطة جزيرة المبتدئين (Maple Island) — من Amherst لحد ميناء Southperry",
    steps: [
      "أول ما تبدأ الشخصية بتقابل Hina (히나) — كمّل كلامها وخد مهمات التوتوريال.",
      "وانت بتلفّل بالضرب العادي، وزّع الـ AP بحيث توصل DEX 25 عند لفل 10 (عشان تقدر تاخد وظيفة الـ Rogue / 도적) والباقي في STR لحد 4 أو LUK.",
      "اتحرك يمين من Mushroom Village لحد مدينة Amherst (암허스트) وخد المهمات الخفيفة هناك، وبعدها كمل لحد ميناء Southperry (사우스페리).",
      "عند لفل 10 (أو قريب منه ومظبّط DEX 25)، ركب السفينة من Southperry لـ Lith Harbor (리스항구) في قارة Victoria Island."
    ]
  },

  // STAGE 1
  {
    id: "q-1st-job-rogue",
    stageId: "stage-1",
    level: "Lv.10",
    title: "التحول للوظيفة الأولى: Rogue (الحرامي)",
    krTitle: "1차 전직 · 도적 (다크로드)",
    npc: "Dark Lord (다크로드)",
    location: "Kerning City → Thieves' Hideout (도둑의 아지트)",
    priority: "إجباري (تحول وظيفة)",
    priorityType: "must",
    materials: ["الوصول لـ Lv.10", "تكون رافع DEX لـ 25 على الأقل (شرط أساسي!)"],
    rewards: ["التحول لوظيفة Rogue (도적)", "Garnier (아대) + Subi Throwing-Stars", "SP للبدء في Lucky Seven & Keen Eyes"],
    image: "assets/blog/1014_1.png",
    imageCaption: "مدينة Kerning City ومقر الـ Thieves' Hideout (اسمه الرسمي 도둑의 아지트 مش 도적의 아지트!)",
    steps: [
      "أول ما تنزل من السفينة في Lith Harbor، اركب التاكسي العادي (또는 امشي شمال/فوق) لحد Kerning City (커닝시티).",
      "في وسط Kerning City هتلاقي مبنى/مدخل الـ Jazz Bar (البار) — انزل من البوابة بتاعته هتلاقي نفسك جوه Thieves' Hideout (도둑의 아지트).",
      "كلّم Dark Lord (다크로드) ووافق على التحول لـ Rogue. خلي بالك: اسم الخريطة في امتحان الوظيفة التالتة بيجي فيها خدعة (도둑의 아지트 مش 도적의 아지트!)."
    ]
  },
  {
    id: "q-thai-guard",
    stageId: "stage-1",
    level: "Lv.10+",
    title: "الانضمام لحرس السوق العائم (تايلاند — Fame +3 مجاناً)",
    krTitle: "플로팅마켓 수호대 가입하기",
    npc: "Chai (차이)",
    location: "Thailand: Floating Market (عبر Spinel بـ 3,000 ميزو)",
    priority: "مهم جداً (Fame +3 بدون قتال)",
    priorityType: "must",
    materials: ["3,000 ميزو تذكرة السفر من Spinel (بترجعلك 3,000 ميزو مكافأة!)"],
    rewards: ["Fame +3 (인기도 +3)", "EXP مجاني للبدء", "3,000 ميزو"],
    image: "assets/blog/1610_1.png",
    imageCaption: "مرشدة السفر العالمي Spinel (스피넬) الموجودة في المدن الرئيسية للسفر لتايلاند وشنغهاي وماليزيا",
    steps: [
      "كلّم Spinel (스피넬) الموجودة في أي مدينة رئيسية وسافر على تايلاند (Floating Market).",
      "المهمة دي مفيش فيها ضرب خالص! بس خد معاك شوية HP Potions عشان وحوش الطريق.",
      "كلّم الـ 5 عملاء بالترتيب ده: Chai (차이) ← Kid (키드) ← Pon (폰) ← Lung Tup (룽 툽) ← Phuyai Lee (푸야이 리) ← Zit (지트) ← ارجع لـ Chai.",
      "أول 3 موجودين جوه Floating Market نفسها، و Phuyai Lee و Zit في الخريطة اللي عاليمين."
    ]
  },
  {
    id: "q-moon-bunny-pq",
    stageId: "stage-1",
    level: "Lv.10–20",
    title: "بارتي كويست أرنب القمر (Moon Bunny PQ)",
    krTitle: "월묘 파티 퀘스트",
    npc: "Tory (토리)",
    location: "Henesys Park (헤네시스 공원)",
    priority: "اختياري للتلفيل مع بارتي",
    priorityType: "opt",
    materials: ["بارتي من 3 إلى 6 أفراد (يفضّل 4–6) لفل 10+"],
    rewards: ["1,600 EXP في كل Run (تتكرر في 10 دقايق)"],
    image: "assets/blog/1156_3.png",
    imageCaption: "خريطة Moon Bunny PQ — حماية الأرنب وتجميع 10 كعكات الأرز للـ NPC 어흥이",
    steps: [
      "اعمل بارتي 4–6 لاعبين في Henesys Park وخلّي الليدر يكلم Tory للدخول.",
      "المرحلة 1: اضربوا النباتات اللي تحت بالـ Basic Attack (평타) عشان تجمعوا 6 ألوان بذور (أزرق، أخضر فاتح، بنفسجي، فوشيا، بني، أصفر).",
      "المرحلة 2: ارمي كل بذرة في مكانها بالساعة من 11 مع عقارب الساعة بالترتيب المحفوظ: 11 أزرق (파) ← 1 أخضر فاتح (연) ← 3 بنفسجي (보) ← 5 فوشيا (자) ← 7 بني (갈) ← 9 أصفر (노).",
      "المرحلة 3 و 4: احموا أرنب القمر من الوحوش وخلّي الليدر بس يلم الـ 10 Rice Cakes ويسلمهم لـ Heung-i (어흥이) تحت يمين. (تنبيه 2026: خريطة البونص بتاعة الخنازير مقفولة في MapleLand!)."
    ]
  },
  {
    id: "q-nella-gloves",
    stageId: "stage-1",
    level: "Lv.20",
    title: "كويست Nella — أول قفازات مجانية (Bronze Steal Line)",
    krTitle: "넬라의 의뢰 (20제 도적 장갑)",
    npc: "Nella (넬라)",
    location: "Kerning City (커닝시티)",
    priority: "مهم للـ Gear المجاني",
    priorityType: "must",
    materials: ["ماتريالات وحوش فيكتوريا (مثل Jr. Necki / Bubbling / Evil Eye Tail اللي بتقع وانت بتلفل)"],
    rewards: ["Bronze Steal Line (Lv.20 Thief Gloves)", "توفير ميزو الشراء لحد ما تجيب Work Gloves بـ ATT"],
    steps: [
      "كلّم Nella في Kerning City وخلص سلسلتها عشان تاخد قفازات لفل 20 ببلاش بدل ما تصرف ميزو عليها.",
      "احتفظ بكل Evil Eye Tails (이블아이의 꼬리) اللي بتقعلك لأنك هتحتاجها في كويستات Alex و Nella و Stan."
    ]
  },
  {
    id: "q-pia-blue-mushroom",
    stageId: "stage-1",
    level: "Lv.20",
    title: "Pia والمشروم الأزرق (أول Scroll هدية)",
    krTitle: "피아와 파란버섯",
    npc: "Pia (피아)",
    location: "Henesys (헤네시스)",
    priority: "كويست ميزو بداية",
    priorityType: "opt",
    materials: ["60 Green Mushroom Caps", "60 Blue Mushroom Caps (تجمعهم وانت بتلفّل في غابة المشروم الأزرق)"],
    rewards: ["Scroll for Helmet for DEF (10% / 60% / 100% عشوائي)"],
    steps: [
      "وانت بتلفل في Lv.20 عند Blue Mushroom Forest (파란버섯의 숲)، جمع 60 قبعة خضرا و60 زرقا.",
      "سلّمهم لـ Pia في Henesys وخد السكرول وبعه في السوق لو جالك 60% أو 10%."
    ]
  },
  {
    id: "q-alex-earrings",
    stageId: "stage-1",
    level: "Lv.20",
    title: "طلب Alex — أول Earrings مضمونة (Lv.25/30)",
    krTitle: "알렉스의 부탁 → 어머님의 금시계",
    npc: "Alex (알렉스) → Chief Stan (장로 스탄)",
    location: "Kerning City ←→ Henesys",
    priority: "أسرع طريقة تجيب Earrings",
    priorityType: "must",
    materials: ["100 Pig's Ribbon (돼지의 리본)", "50 Evil Eye's Tail (이블아이의 꼬리) — الأفضل تشتريهم من السوق لو معاك ميزو أو تجمعهم من Evil Eye 99"],
    rewards: ["واحدة عشوائية من 4 Earrings: Gold Ring (25), Red Cross (25), Lightning (30), Emerald (30)"],
    steps: [
      "كلّم Alex (الولد الهربان فوق عمارة/سكة في Kerning City) عشان تبدأ سلسلة 'طلب Alex'.",
      "اجمع 100 Pig's Ribbon و 50 Evil Eye's Tail (بتقع بسهولة وانت بتعمل كويست Evil Eye 99!).",
      "روح لـ Chief Stan في Henesys وسلمه الحاجة عشان يقنعلك ويرجعلك ساعة أمه الذهبية (금시계).",
      "ارجع لـ Alex هيديك Earring لفل 25 أو 30 مضمونة!"
    ]
  },
  {
    id: "q-jane-wildboar",
    stageId: "stage-1",
    level: "Lv.25",
    title: "Jane والـ Wild Boar (مقدمة كويست الـ GFA!)",
    krTitle: "제인과 와일드보어",
    npc: "Jane (제인)",
    location: "Lith Harbor (리스항구)",
    priority: "إجباري (مفتاح كويست GFA لفل 40!)",
    priorityType: "must",
    materials: ["100 Wild Boar's Tooth (와일드보어의 송곳니)", "120 Horny Mushroom's Cap (뿔버섯의 갓)"],
    rewards: ["Random Weapon ATT Scroll 60% (ممكن يطلع Claw ATT 60%!)", "2,500 EXP", "فتح سلسلة Alchemist Jane في لفل 40"],
    steps: [
      "وانت بتلفل من Lv.20–30 في Ant Tunnel و Land of Wild Boar، حوّش 120 قبعة Horny Mushroom و 100 ناب Wild Boar ومتبعهمش للـ NPC!",
      "عند لفل 25 روح Lith Harbor وكلّم Jane — هتاخد سكرول Weapon ATT 60% عشوائي وساعات بيعمل ثروة صغيرة في البداية."
    ]
  },
  {
    id: "q-evileye-99",
    stageId: "stage-1",
    level: "Lv.25–27",
    title: "لوحة إعلانات Evil Eye (99 واحدة بس — متعملش 999!)",
    krTitle: "오염된 던전! 1-이블아이 (99마리)",
    npc: "Signpost (표지판) → The Rememberer (기억하고 있는 자)",
    location: "Evil Eye's Cave 1 (이블아이의 굴1) → Sleepywood",
    priority: "مهم لـ 100 Mana Elixir + 6,000 EXP",
    priorityType: "must",
    materials: ["10,000 ميزو للتاكسي VIP من Ellinia/Lith Harbor لـ Ant Tunnel Park", "حفظ بوشن HP + Return Scroll لـ Sleepywood", "ملاحظة: يفضّل تكون Lv.27 عشان متجيبش MISS (محتاج 37 Accuracy!)"],
    rewards: ["6,000 EXP (+ 4,950 EXP من الضرب = 10,950 EXP)", "100 Mana Elixirs!", "Evil Eye Tails لكويست Alex"],
    image: "assets/blog/1160_1.jpg",
    imageCaption: "الطريق من Ant Tunnel Park لبوابة الساعة 7 ثم Evil Eye's Cave 1 (اللوحة في النص) والضرب في Cave 2 (41 وحش!)",
    steps: [
      "اركب التاكسي VIP من Ellinia أو Lith Harbor بـ 10,000 ميزو ينزلك مباشرة في Ant Tunnel Park (بدل ما تمشي 9 خرائط!).",
      "ادخل البوابة اللي تحت عالشمال (اتجاه الساعة 7) هتلاقي Evil Eye's Cave 1 — اضغط على اللوحة (표지판) في نص الخريطة وخد كويست الـ 99 وحش.",
      "ادخل على Evil Eye's Cave 2 (فيها 41 وحش بدل 19 في Cave 1) واقتل 99 Evil Eye ولم الذيول (40% دروب).",
      "مهم جداً: التسليم مش عند اللوحة! استعمل Return Scroll لـ Sleepywood وسلّم للـ NPC 'The Rememberer' (기억하고 있는 자) في القرية! متعملش تكرار الـ 999 عشان كفاءتها النص."
    ]
  },
  {
    id: "q-ponla-slippers",
    stageId: "stage-1",
    level: "Lv.25+",
    title: "حذاء Ponla (تايلاند — حذاء ممتاز لو لسه معكش Eisen)",
    krTitle: "예뻐지고 싶은 폰라 → 파티에 가고 싶은 폰라",
    npc: "Ponla (폰라)",
    location: "Thailand Floating Market ←→ Orbis (Lisa & Hughes)",
    priority: "اختياري (محتاج ماتريال Orbis الأول)",
    priorityType: "opt",
    materials: [
      "30 Stoneball Fragment / 30 Ice Stoneball / 30 Fire Stoneball",
      "5 Fairy's Tentacle (من Orbis Cloud Park)",
      "قتل 50 Toads + Glass Shoe من Ligators في تايلاند"
    ],
    rewards: ["Ponla's Slippers (حذاء لجميع الوظائف)"],
    steps: [
      "اجمع ماتريالات Orbis (أو اشتريها) قبل ما تسافر تايلاند عشان متروحش وترجع على الفاضي.",
      "ادخل Orbis Tower B2 (غرفة Hughes السرية) بعد ما تكلم Lisa، وبعدها كمل كويستات Ponla و Phuyai Lee في تايلاند."
    ]
  },
  {
    id: "q-icarus-pre",
    stageId: "stage-1",
    level: "Lv.10–32",
    title: "تجهيز سلسلة Icarus (قبل لفل 42 عشان Icarus Cape)",
    krTitle: "심심해요 1·2 / 숙제 좀 도와줘 / 이카루스의 행글라이더",
    npc: "Icarus (이카루스)",
    location: "Kerning City (فوق السطح / قريب من المترو)",
    priority: "مهم تمهد لـ Icarus Cape",
    priorityType: "must",
    materials: [
      "Lv.10: إجمالي 70 Tree Branch + 70 Squishy Liquid + 10 Slime's Bubble",
      "Lv.32: 10 Processed Wood (من 100 Branch أو 50 Firewood) + 50 Stirge Wing + 50 Stiff Feather"
    ],
    rewards: ["تجهيز كويست Icarus Lv.42 اللي بيدّي Icarus Cape (+10 Speed!)"],
    steps: [
      "وانت لفل 10–20 في Slime Tree و Henesys، لم 70 Tree Branch و 70 Squishy Liquid و 10 Slime Bubbles وخلص أول كويستين لـ Icarus.",
      "وانت في المترو لفل 20–30، لم 50 Stirge Wing لكويست Lv.32 (Icarus's Hang Glider)."
    ]
  },

  // STAGE 2
  {
    id: "q-2nd-job-assassin",
    stageId: "stage-2",
    level: "Lv.30",
    title: "التحول للوظيفة الثانية: Assassin (أهم خطوة في لفل 30)",
    krTitle: "2차 전직 · 어쌔신 (북쪽공사장)",
    npc: "Dark Lord (다크로드) → Thief Job Instructor",
    location: "Kerning Thieves' Hideout → Construction Site North of Kerning City",
    priority: "إجباري (تحول وظيفة)",
    priorityType: "must",
    materials: [
      "صرف كل SP الوظيفة الأولى تماماً (لازم الباقي = 0!!)",
      "فراغ خانتين في ETC Inventory",
      "100+ HP/MP Potions + 2–3 Return Scrolls"
    ],
    rewards: ["التحول لـ Assassin (어쌔신)", "فتح Haste, Critical Throw, Claw Mastery, Claw Booster"],
    image: "assets/blog/1014_1.png",
    imageCaption: "موقع مدرب الـ Thief في Construction Site North of Kerning City (فوق أعلى عمود كهرباء في نص الخريطة)",
    steps: [
      "اتأكد إن باقي نقاط الـ SP في 1st Job = صفر! مفيش لمبة هتظهر فوق راسك — لازم تروح بنفسك.",
      "روح Thieves' Hideout في Kerning City وكلم Dark Lord وخد الرسالة (추천서).",
      "اخرج من بوابة Kerning City اليمين ← Sunset Sky ← Construction Site North of Kerning City (북쪽공사장).",
      "اطلع السلالم والسقالات الحديد اللي في نص الخريطة لحد أعلى قمة فوق عمود الكهرباء — هتلاقي الـ Instructor، كلمه وادخل قاعة الامتحان.",
      "اضرب Cold Eye & Blue Mushroom واجمع 30 Dark Marbles (검은 구슬 — دروب 30–40%)، سلمهم للـ Instructor جوه عشان تاخد Proof of Hero، واستعمل Return Scroll لـ Kerning City وسلمه لـ Dark Lord واختار Assassin!"
    ]
  },
  {
    id: "q-hoon-toothache",
    stageId: "stage-2",
    level: "Lv.31",
    title: "وجع أسنان Hoon (3 سكرولات Pet Speed 60% مضمونة)",
    krTitle: "훈이의 이 통증",
    npc: "Hoon (훈이)",
    location: "Omega Sector: Roswell Meadow 3 (로스웰초원3)",
    priority: "اربطه مع كويست Dr. Kim Lv.35!",
    priorityType: "opt",
    materials: ["1 Pain Reliever (통증 완화제) — اشتريه بـ 1,200 ميزو من Pepper في Omega HQ Door #3 قبل ما تخرج!"],
    rewards: ["6,500 EXP", "3x Scroll for Pet Equip. for Speed 60%", "Fame +2 (مضمن مع السلسلة)"],
    image: "assets/blog/1445_4.jpg",
    imageCaption: "مكان Hoon أقصى شمال هضبة Roswell Meadow 3 ومكان Gun أعلى هضبة Roswell Meadow 5",
    steps: [
      "ماتروحش على لفل 31 لوحدها — استنى لحد Lv.35 عشان تدمجها مع Dr. Kim's Message في رحلة واحدة!",
      "لما تنزل Omega Sector، ادخل HQ Door #3 واشترى Pain Reliever من Pepper بـ 1,200 ميزو قبل ما تطلع للبراري."
    ]
  },
  {
    id: "q-dolls-house-claw60",
    stageId: "stage-2",
    level: "Lv.33",
    title: "بيت الدمى + التوصيل للبعد المفقود (اختار Claw ATT 60%!)",
    krTitle: "장난감 병정의 호두 → 인형의 집 → 버려진 공간으로의 배달",
    npc: "Delv (델브) → Olson (올슨) → Grandfather Clock (괘종시계)",
    location: "Eos Tower 100F → Lost Time <1>",
    priority: "مهم جداً (Claw ATT 60% اختياري مضمون!)",
    priorityType: "must",
    materials: [
      "Lv.25 Pre-quest: 20 Tasty Walnuts (맛있는 호두 — مش 단단한 호두!) من Black Ratz في Eos Tower 94–98F",
      "Lv.33 Follow-up: 1 Universal Clockwork Spring (만능 시계 태엽) من Tick-Tock في Whirlpool of Time"
    ],
    rewards: [
      "حذاء لفل 30 من Delv + 2,400 EXP و 100 Blue Potion Pills من Mark",
      "اختيار Scroll لـ Weapon ATT 60% لوظيفتك (اختار Claw ATT 60% — 아대 공격력 주문서 60%!)"
    ],
    image: "assets/blog/957_5.png",
    imageCaption: "اختيار سكرول السلاح 60% من Toy Soldier Olson بعد تسليم البندول والـ Spring",
    steps: [
      "في Eos Tower 100F خد كويست Delv واجمع 20 Tasty Walnut من Black Ratz (94–96F)، وسلمها.",
      "ادخل Doll's House عن طريق Olson: ركّز على أوكرة الباب بس! البيت الحقيقي أوكرته مدورة ومكعّبة ولمعتها واضحة (البيوت المزيفة أوكرتها مبطّطة — لو ضربت مزيف هيطردك بره!). اضرب الحقيقي بالـ Basic Attack، لم البندول، وسلمه لـ Mark جوه.",
      "عند Lv.33 خد كويست التوصيل من Olson: امشي Ludibrium → Terrace Hall → Main Assembly → Crossroad of Time → Whirlpool of Time → البوابة الشمال → Lost Time <1>.",
      "اطلع لـ Whirlpool of Time تاني اقتل Tick-Tock لحد ما يقع Universal Clockwork Spring، سلمه لـ Grandfather Clock في Lost Time <1>، وارجع لـ Olson في Eos 100F واختار Claw ATT 60%!"
    ]
  },
  {
    id: "q-dr-kim-message",
    stageId: "stage-2",
    level: "Lv.35",
    title: "رسالة دكتور Kim في Omega Sector (Fame +2 و 6 Warp Capsules)",
    krTitle: "장로 스탄의 편지 → 김박사의 전언",
    npc: "Chief Stan (Henesys) → Dr. Kim (Omega HQ)",
    location: "Henesys → Eos Tower 1F → Omega Sector",
    priority: "مهم جداً (Fame +2 + Capsules)",
    priorityType: "must",
    materials: [
      "تنبيه 2026: الكويست مكتوب Lv.30 بس الـ Pre-quest بتاع Chief Stan بيفتح Lv.35 فعلياً!",
      "جهّز 2+ Eos Tower Activation Scrolls + Town Return Scroll للرجوع",
      "1,200 ميزو لـ Pain Reliever من Pepper (عشان كويست Hoon في نفس السكة)"
    ],
    rewards: ["إجمالي 12,600 EXP (ومع Hoon & Gray يوصل ~28,300 EXP)", "Fame +2", "12,000 + 7,500 ميزو", "6 Warp Capsules فاضلة لمقر Omega"],
    image: "assets/blog/1445_2.jpg",
    imageCaption: "مداخل مقر Omega Sector: الباب الشمال للـ Command Room، باب 1 لـ Chul (فوق)، باب 3 لـ Pepper (تحت)",
    steps: [
      "عند Lv.35 روح Henesys وخد Sealed Letter من Chief Stan وانزل Eos Tower لحد 1F → Safe Zone → Omega Sector.",
      "ادخل المقر (اليمين من Maester)، ادخل الباب الشمال للـ Command Room، سلم الرسالة لـ Dr. Kim وخد المخطط (설계도).",
      "ارجع المقر وادخل Door #1 اطلع فوق لـ Chul (철이) ← بعدين انزل Door #3 اشترى Pain Reliever من Pepper.",
      "اخرج شمال Omega لـ Control Zone ← البوابة اللي تحت لـ Kulan Field 1: خد كويست Gray Elimination من Mesoranger Black واجمع 20 Space Food من Barnard Gray (드롭 50% — متوقع ~40–48 قتلة).",
      "ارجع Control Zone ← فوق لـ Roswell 1→2→3: سلم Hoon (أقصى الشمال) خد Laser Gun + خلّص وجع أسنانه ← امشي يمين لـ Roswell 5 فوق: سلم Gun وخد 7 Capsules ← استعمل Capsule للرجوع لـ Dr. Kim!"
    ]
  },
  {
    id: "q-subani-gfa60",
    stageId: "stage-2",
    level: "Lv.36",
    title: "تراث Subani: الاكتشاف (أول وأسهل GFA 60% مضمونة 100%!)",
    krTitle: "수바니의 유산: 발견 (장공 60% 확정)",
    npc: "John Barricade (존 바리케이드)",
    location: "New Leaf City (NLC)",
    priority: "أهم كويست ميزو في اللعبة (ربح ~5M–6.5M!)",
    priorityType: "must",
    materials: ["صفر ميزو تكلفة! مجرد قتل وحوش (50 Killa Bee, 30 Mighty Maple Eater, 40 Fire Tusk)"],
    rewards: ["Gloves for ATT 60% (مضمونة 100%!)", "8,500 EXP", "Fame +2 (السلسلة فيها +2 من الاكتشاف)"],
    steps: [
      "أول ما توصل Lv.36 سافر New Leaf City (NLC) من Kerning Subway (Kerning Metro → NLC) وكلم John Barricade.",
      "خد المرحلة الأولى بس ('수바니의 유산: 발견') — كلها في خريطة Room of Gods (신의 방) واللي ناقص من Fire Tusk كمله في Room of Fire (불의 방).",
      "ارجع سلمها هتاخد Gloves for ATT 60% مضمونة 100% ومكسب صافي 5M–6.5M ميزو! (تقدر تبيعها أو تستعملها بحذر على Work Gloves)."
    ]
  },
  {
    id: "q-jane-gfa",
    stageId: "stage-2",
    level: "Lv.40",
    title: "الكيميائية Jane 1–3 (GFA 10% أو 60% + فتح متجر Elixir!)",
    krTitle: "연금술사 제인 1~3",
    npc: "Jane (제인)",
    location: "Lith Harbor (بعد إنهاء كويست Lv.25)",
    priority: "إجباري (ربح 1.8M–6M + متجر Elixir)",
    priorityType: "must",
    materials: [
      "مرحلة 1: 30 Strange Medicine + 20 Malady's Experimental Frog + 1 Pure Water (من سونا Sleepywood بـ 1,650 ميزو)",
      "مرحلة 2: 100 Strange Medicine + 30 Malady's Frog + 3 Drake's Blood (تشتريهم أرخص لو موقعتش)",
      "مرحلة 3: 1 Mushmom's Spore + 20 Dragon Skin + 10 Ancient Tree Sap + 1 Moon Rock (اروين من 7 معادن + 10k)"
    ],
    rewards: ["10 Elixir + 15 Power Elixir + 15,800 EXP", "Gloves for ATT 10% أو 60%!", "فتح شوب Jane الدائم لـ Elixir & Power Elixir بسعر رخيص!"],
    image: "assets/blog/552_7.png",
    imageCaption: "خريطة Evil Energy Forest 1 (사악한 기운의 숲1) مكان Malady لجمع 50 Experimental Frogs",
    steps: [
      "جمع 130 Strange Medicine من Wraiths في Kerning Subway Line 1 Area 4، و50 Experimental Frogs من Malady في Ellinia Hidden Street (شوف أطلس التنقل للوصول السريع).",
      "Mushmom Spore و Moon Rock و Drake's Blood لو موقعتش اشتريهم من السوق (إجمالي التكلفة ~350k–450k، وأوحش جائزة GFA 10% بتتباع بـ 2M يعني كسبان مليون ونص على الأقل!).",
      "سلم الـ 3 مراحل ورا بعض في Lith Harbor وخد السكرول وافتح شوب البوشن!"
    ]
  },
  {
    id: "q-marcel-gfa",
    stageId: "stage-2",
    level: "Lv.40",
    title: "سلام برج Eos — Marcel (Weapon ATT 60% + GFA 10%/60%)",
    krTitle: "에오스탑 청소 연계 → 에오스탑의 평화",
    npc: "Marcel (마르셀)",
    location: "Ludibrium (جنب متجر البوشنات) → Eos Tower 100F→8F",
    priority: "إجباري (مكسب مزدوج + 0 تكلفة!)",
    priorityType: "must",
    materials: ["20+ Eos Tower Activation Scrolls عشان تلف البرج في طلعة واحدة من غير تعب!"],
    rewards: [
      "مرحلة 3 (Lv.35): Random Weapon ATT 60% + 7,000 EXP",
      "مرحلة 4 النهائية (Lv.40): Gloves for ATT 10% أو 60% + 10,500 EXP"
    ],
    steps: [
      "خد الكويست من Marcel في Ludibrium وانت نازل Eos Tower من 100F: 50 Ratz ← 50 Trickster + 50 Black Ratz (في 94F).",
      "كمّل نزول لـ 57–59F اقتل 30 Tweeter + 30 Pink Saber ← انزل من 3F لفوق لـ 25 Block Golem + 15 King Block Golem (بتاخد Weapon ATT 60%).",
      "عند Lv.40 ادخل Eos Tower 8F Hidden Portal في النص (Hidden Tower) واقتل 1 Rombard (لو مش موجود غيّر Channel!) — ارجع لـ Marcel وخد GFA 10% أو 60%!"
    ]
  },
  {
    id: "q-icarus-cape-42",
    stageId: "stage-2",
    level: "Lv.42",
    title: "عباءة Icarus (Icarus Cape — سرعة +10 أو تفادي +15!)",
    krTitle: "이카루스와 하늘을 나는 약 (마녀풀의 잎사귀 20개)",
    npc: "Icarus (Kerning City) ←→ Fairy Wing (Ellinia)",
    location: "Kerning City Swamp 1 (بوابة المجاري وسط المدينة تحت) & Subway",
    priority: "مهم جداً (أفضل Cape مجانية بـ Speed +10!)",
    priorityType: "must",
    materials: [
      "Lv.37 Icarus Hot Air Balloon: 100 Tablecloth (Jr. Wraith) + 10 Alligator Pouch (Ligator)",
      "Lv.42: 50 Strange Medicine (Wraith) + 20 Witchgrass Leaf (마녀풀의 잎사귀 — لا تُشترى في اللعبة غالباً، تتجمع بالإيد!)"
    ],
    rewards: ["13,200 EXP", "Icarus Cape (عشوائي 33.3%: Speed +10 أو Avoid +15 أو Jump +5)"],
    image: "assets/blog/611_1.png",
    imageCaption: "تنبيه باتش 2024–2026: Witchgrass Leaf لا يقع من Ligator/Croco! لازم تقف على يمين الوردة البنفسجية وتضرب للشمال بالضرب العادي!",
    steps: [
      "أولاً خلص Lv.37 (100 Tablecloth من Jr. Wraith + 10 Alligator Pouch من Ligators).",
      "عند Lv.42 كلم Icarus ← روح Ellinia كلم Fairy Wing ← ارجع Kerning City وانزل من بوابة أنبوبة المجاري اللي في وسط المدينة تحت (مش بوابة Construction Site اليمين!) لـ Swamp 1 (방황의늪1).",
      "سر 2.0 الحاسم: في 4 وردات بنفسجية (마녀풀) في Swamp 1. اقف على يمين الوردة ووشك للشمال واضرب Basic Attack (평타 — مش Lucky Seven!). لو ضربت من الشمال لليمين مش هتتحسب! الوردة بترسبن كل دقيقة ونص، لف الـ 4 أماكن وغيّر Channel لحد ما تجمع 20 ورقة.",
      "رجعهم لـ Fairy Wing في Ellinia خد الإكسير ← رجعه لـ Icarus ومبروك العباءة!"
    ]
  },
  {
    id: "q-sakura-gfa10",
    stageId: "stage-2",
    level: "Lv.45",
    title: "Sakura ودمى الفقمة (GFA 10% مضمونة 100%!)",
    krTitle: "사쿠라와 물개 인형 (장공 10% 확정)",
    npc: "Sakura (사쿠라)",
    location: "Showa Town (쇼와마을 — عبر Spinel لـ Zipangu/Mushroom Shrine)",
    priority: "مهم للميزو المضمون (~1.9M–2.3M)",
    priorityType: "must",
    materials: [
      "200 Baby Seal Dolls (아기 물개 인형 — من Jr. Seal في Aqua Road أو اشتريهم من السوق بـ ~200–300k)",
      "اختياري في نفس الرحلة: 300 Fried Chicken + 1 Pet Food لكويست القطة (Shoe Jump 60%) و 50 Bear Cotton (من Brown Teddy) لكويست الدبدوب!"
    ],
    rewards: ["Gloves for ATT 10% مضمونة 100% (بيعها في السوق بـ ~2M، متجربهاش بنفسك إلا لو غني!)"],
    steps: [
      "اجمع أو اشتري 200 Baby Seal Dolls (+ 300 Fried Chicken و 50 Brown Teddy Cotton لو حابب تخلص كويستاتها التانية في نفس السفرة).",
      "كلم Spinel وسافر لـ Zipangu/Showa، وسلمهم لـ Sakura وخد الـ GFA 10% المضمونة."
    ]
  },
  {
    id: "q-ilbi-china-45",
    stageId: "stage-2",
    level: "Lv.45+",
    title: "كويست الـ Ilbi في الصين (تحليل 2026: اجمع بـ 0 ميزو ولا تشتريها جاهزة؟)",
    krTitle: "난폭해진 가축 → 대왕지네 퇴치",
    npc: "Uncle Yang (양씨 아저씨) → Chief Zhou (경찰처장 주씨)",
    location: "Shanghai (عبر Spinel بـ 3,000 ميزو)",
    priority: "تحذير اقتصادي 2026! (نسبة Ilbi فقط 3.7%)",
    priorityType: "warn",
    materials: ["100 Wool + 100 White Horn + 100 Black Horn + 100 Nose Ring + 50 Black Wool (جوه الـ Instance)", "بوس Giant Centipede Lv.50 (18,000 HP, 320 Touch DMG, 150 Accuracy)"],
    rewards: ["إجمالي 39,500 EXP", "جائزة عشوائية واحدة: 86.38% سكرول 60% من 14 نوع، 2.47% GFA 60%، 3.7% فقط Ilbi Throwing-Stars!"],
    image: "assets/blog/1144_3.png",
    imageCaption: "خريطة لغز البوابات السرية في ممر الصين: اضغط سهم لفوق (↑) بالترتيب 1 ← 2 ← 3 ← 4 ← 5 ← 6",
    steps: [
      "تحليل نوفمبر 2026: شراء الـ 450 ماتريال من السوق بيكلف ~863k ميزو بينما سعر الـ Ilbi الجاهزة في السوق نزل لـ 400k–860k! يعني لو عايز Ilbi اشتريها جاهزة، ولو هتعمل الكويست عشان الـ 39.5k EXP + سكرول 60% اجمع الماتريال بنفسك ببلاش!",
      "الترتيب الأسرع لو جمعتهم: Central Mountain 2 (중원 산악지대2) الأول عشان Black Horn (أندر حاجة) + White Horn + Wool ← ارجع West Plains 1/2 عشان Nose Ring.",
      "بعد تسليم الـ 400 ماتريال لـ Yang و Zhou، روح لـ Lim ← Jeong (اجمع 50 Black Wool) ← ادخل الممر واضغط سهم لفوق (↑) عند البوابات السرية 1←2←3←4←5←6 (زي الصورة).",
      "اقتِل Giant Centipede من بعيد ولم الـ Red Bead (지네의 붉은 구슬 — متخرجش من غير ما تلمّها!) واخرج من Kang وسلم لـ Chief Zhou."
    ]
  },

  // STAGE 3
  {
    id: "q-mulung-combo",
    stageId: "stage-3",
    level: "Lv.45–60",
    title: "باقة كويستات Mu Lung (بوشنات +8 ATT وبونص EXP)",
    krTitle: "사미인탕 · 노공의 가르침 · 도공의 가르침 · 신선탕",
    npc: "No Gong / Do Gong / Tae Sang",
    location: "Mu Lung (من Orbis على طائر Crane، أو من Aquarium بـ Dolphin 10k لـ Herb Town)",
    priority: "مفيد لـ EXP وبوشنات ATT +8",
    priorityType: "opt",
    materials: ["16 Snake Skin + 14 Bear Foot + 35 Old Paper + 10 Broken Deer Horn + 10 Bellflower (100yr) + 10 Ginseng Boiled Water"],
    rewards: ["Samintang (사미인탕 — ATT +8 لمدة 15 دقيقة!)", "مئات الآلاف من الـ EXP في Lv.55–60", "Cheongungtang (Accuracy +10)"],
    steps: [
      "استنى توصل Lv.55 عشان تقبل كويستات Do Gong (116,800 EXP + 30 Melting Cheese) و Bear Foot مع بعض في رحلة واحدة!",
      "متبعش Snake Skins أو Bear Foots عشان تحتاجهم في Samintang و Shinsuntang."
    ]
  },
  {
    id: "q-perion-alligator",
    stageId: "stage-3",
    level: "Lv.52",
    title: "تماسيح المستنقعات 1–2 (اختيار سلاح 10% أو عباءة 60%)",
    krTitle: "늪지대의 악어 1·2",
    npc: "Manji / Perion NPC",
    location: "Perion (페리온)",
    priority: "مهم للميزو الاختياري",
    priorityType: "opt",
    materials: ["قتل Ligators / Crocos في Kerning Swamp"],
    rewards: ["اختيار Weapon ATT 10% أو Cape Scroll 60%"],
    steps: [
      "عند لفل 52 افتح الكويست في Perion، كمل مطلوبات المستنقع واختار السكرول الأعلى سعراً في السوق."
    ]
  },
  {
    id: "q-alcaster-book",
    stageId: "stage-3",
    level: "Lv.55–60",
    title: "كتاب Alcaster القديم (إجباري للـ Hermit لفتح متجر Summoning Rocks!)",
    krTitle: "알케스터 고대의 책 + 어둠의 크리스탈 (상점 해금)",
    npc: "Alcaster (알케스터)",
    location: "El Nath Market (엘나스 시장) ←→ Orbis & Victoria",
    priority: "إجباري تماماً لـ Shadow Partner!",
    priorityType: "must",
    materials: [
      "100 Star Pixie Star Piece + 50 Lunar Pixie Moon Piece + 30 Luster Pixie Sun Piece",
      "100 Hector Tail + 100 White Fang Tail + 3 Werewolf Toenails (اشتريهم من السوق أسهل)",
      "2 Power Crystal + 2 Wisdom Crystal + 2 DEX Crystal + 2 LUK Crystal (مصقولين — مش Raw Ores!)",
      "عند Lv.60 (لفتح المتجر!): 1 Refined Dark Crystal + 1 Star Rock (9 أنواع جواهر × 10 مصقولة عند Arwen)",
      "Magic Rock Activation Scrolls + El Nath & Orbis Return Scrolls"
    ],
    rewards: [
      "فتح متجر Alcaster النادر: شراء Summoning Rock (소환의 돌 — لتشغيل Shadow Partner!), All Cure Potions, Holy Water, Magic Rocks بسعر NPC ثابت!"
    ],
    image: "assets/blog/775_8.png",
    imageCaption: "خطوة 7: فحص القبر الصغير (작은 무덤) في Wolf Territory 1 (늑대의 영역1) للحصول على الخاتم القديم",
    steps: [
      "نصيحة ذهبية: استنى لفل 60 واجمع كل الحاجات اللي فوق في الـ Inventory قبل ما تبدأ عشان تقلل المشاوير للنص!",
      "1) كلم Alcaster في El Nath ← روح Elma في Orbis Park (اختار اختيار Hella) ← راسل Jade في El Nath وارجع لـ Elma لحد ما توجهك لـ Spiruna.",
      "2) روح Cloud Park 4 (البوابة التحتانية لبيت Spiruna) ← انزل El Nath Ice Valley 1 اضغط على الصخرة المغطاة بالثلج (مش وحوش!) خد Broken Black Crystal ← ارجع لـ Spiruna وكلم Hella (المساعدة).",
      "3) روح Orbis Potion Shop لـ Fairy Kriel سلم قطع الـ Pixie الـ 3 خد Fairy Dust ← ارجع لـ Spiruna ← خد Hella's Pendant واديه لـ Jade.",
      "4) ادخل Wolf Territory 1 (늑대의 영역1) اضغط القبر الصغير خد Old Ring ← وديه لـ Alcaster ← هيبعتك لـ Scadur (سلم 100 Hector Tail + 100 White Fang Tail).",
      "5) روح Victoria سلم الـ 4 Crystals المصقولين للـ 4 مدربين الأوائل (Warrior/Mage/Bowman/Thief) خد 4 قطع خريطة ← ارجع لـ Alcaster ← روح Cloud Park 6 لـ Corporal Easy سلم 3 Werewolf Nails ← افحص التمثال في Orbis Tower 8F خد Ancient Book وسلمه لـ Alcaster.",
      "6) عند Lv.60 كلم Alcaster تاني وسلم 1 Dark Crystal + 1 Star Rock — مبروك فتح متجر Summoning Rocks & All Cures للأبد!"
    ]
  },
  {
    id: "q-shammos-resurrection",
    stageId: "stage-3",
    level: "Lv.55+",
    title: "التحضير للبعث — Shammos (سكرول أحذية عشوائي — تحذير: Fame -2!)",
    krTitle: "샤모스의 부탁 → 부활을 위한 준비",
    npc: "Shammos (샤모스) → Manji (만지)",
    location: "El Nath Chief's Residence (تحت في البدروم) → Perion → Forest of Dead Trees",
    priority: "تحذير: بينقّص Fame -2! (اعملها بعد جير الـ Fame)",
    priorityType: "warn",
    materials: ["1 Contract of Darkness (어둠의 계약서 — دروب ~1% من Coolie Zombie و Miner Zombie في 죽은나무의숲، مش Hector/White Fang!)"],
    rewards: ["1 Shoe Scroll عشوائي من 6 أنواع (Jump 10% بـ 1.65M ميزو! والباقي 370k–470k)", "عقاب: Fame -2 عند التسليم!"],
    image: "assets/blog/519_1.png",
    imageCaption: "تسليم Contract of Darkness لـ Shammos تحت مبنى الـ Chief's Residence (خد بالك من -2 Fame!)",
    steps: [
      "لو لسه محتاج Fame لجير أو كويستات، خلّي التسليم بعدين! (ممكن تدمج مشوار Manji في Perion مع الـ 3rd Job!).",
      "1) كلم Shammos في بدروم Chief's Residence في El Nath.",
      "2) روح Perion لـ Manji — مهم جداً: اختار الاختيار التاني ('عرفت بالصدفة أثناء السفر')! لو اخترت الأول الكويست هتقف ومش هيقعلك العقد!",
      "3) ارجع El Nath (ممكن Bullet Taxi لـ Dead Trees 4) واقتل Coolie/Miner Zombies لحد ما يقع Contract of Darkness (1%).",
      "4) ارجع سلمه لـ Shammos وخد السكرول!"
    ]
  },
  {
    id: "q-charlie-exchange",
    stageId: "stage-3",
    level: "Lv.50+",
    title: "تبادلات Sergeant Charlie في Orbis (رمي الـ ETC بـ EXP + فرصة GFA 10%!)",
    krTitle: "찰리중사 교환품목 25종",
    npc: "Sergeant Charlie (찰리중사)",
    location: "Orbis (شمال القرية فوق متجر الأسلحة)",
    priority: "مفيد لتفريغ الـ ETC وتلفيل الشخصيات الفرعية",
    priorityType: "opt",
    materials: ["100 قطعة من نفس نوع الـ ETC (زي Werewolf Toenails لـ GFA 10%، أو Hector Tails لـ Overall DEX 10%، أو Nependeath Seeds لـ Earring INT 10%)"],
    rewards: ["500 EXP ثابت في كل تبديلة + 1 جائزة عشوائية (نسبة السكرولات ~1% غير رسمية)"],
    steps: [
      "قبل ما تبيع ETC Orbis و El Nath للـ NPC أو ترميهم، بص في جدول التبديل في تاب الجير/المهمات.",
      "لو سعر الـ 100 قطعة في السوق غالي (زي Werewolf Nails)، بيعهم للمستخدمين أضمن من المقامرة على نسبة ~1%."
    ]
  },

  // STAGE 4
  {
    id: "q-3rd-job-hermit",
    stageId: "stage-4",
    level: "Lv.70",
    title: "التحول للوظيفة الثالثة: Hermit (الـ Clone + كويز الـ 60 سؤال!)",
    krTitle: "3차 전직 · 허밋 (원숭이의늪2 & 성스러운 돌)",
    npc: "Arec (아레크) → Dark Lord → Holy Stone",
    location: "El Nath Chief's Residence → Kerning Monkey Swamp 2 → Holy Ground at Snowfield",
    priority: "إجباري (تحول وظيفة)",
    priorityType: "must",
    materials: [
      "صفر SP فاضلة في 1st و 2nd Job تماماً!!",
      "2x Refined Dark Crystal (제련된 어둠의 크리스탈 — احتياطي لو غلطت في سؤال!)",
      "20+ All Cure Potions (عشان فك الـ Skill Seal من الـ Clone!)",
      "Return Scrolls + ~100k ميزو للتاكسي والتنقل"
    ],
    rewards: ["التحول لـ Hermit (허밋)", "5 AP + 1 SP", "فتح Shadow Partner, Avenger, Flash Jump, Meso Up, Alchemist"],
    image: "assets/blog/775_5.png",
    imageCaption: "طريق El Nath: تاكسي لـ Ice Valley 2 ← Jeff ← Sharp Cliff 2 الباب الخشبي فوق يمين ← Holy Ground",
    steps: [
      "1) اتأكد إن باقي SP في 1st & 2nd = 0. روح El Nath Chief's Residence كلم Arec (مدرب الحرامية).",
      "2) ارجع Victoria لـ Dark Lord في Kerning City، وبعدها ادخل المجاري لحد Dangerous Croco 2 (위험한크로코2) — فوق أقصى الشمال في حبل مخفي (Hidden Rope) اطلعه عشان تدخل Monkey Swamp 1 ← ومنها لـ Monkey Swamp 2 (원숭이의늪2) عند الـ Dimension Door.",
      "3) جوه قاتل Dark Lord Clone Lv.80 (120k HP): تجنّب الـ Tauromacis اللي بيستدعيهم، فك الـ Seal فوراً بـ All Cure، ولم الـ Black Charm (검은 부적) من الأرض قبل ما تخرج! سلمها لـ Dark Lord وخد Necklace of Strength.",
      "4) ارجع El Nath سلم القلادة لـ Arec، بعدين اركب Bullet Taxi (45k) لـ Ice Valley 2 ← كلم Jeff ← اطلع Sharp Cliff 1 → Sharp Cliff 2 فوق يمين عند الباب الخشبي المخفي اضغط (↑) ← انزل تحت خالص لـ Holy Stone.",
      "5) قدّم 1 Refined Dark Crystal وافتح أداة البحث السريع (Quiz Solver) في موقعنا هنا عشان تحل الـ 5 أسئلة صح 100% وتاخد Necklace of Wisdom ← ارجع لـ Arec ومبروك الـ Hermit!"
    ]
  },
  {
    id: "q-kenta-mount",
    stageId: "stage-4",
    level: "Lv.70+",
    title: "كويست الـ Mount (الركوب — الخنزير البري)",
    krTitle: "라이딩 퀘스트 (멧돼지)",
    npc: "Kenta (켄타)",
    location: "Aquarium Zoo (아쿠아리움 동물원)",
    priority: "مفيد للتنقل السريع (بجانب Flash Jump)",
    priorityType: "opt",
    materials: ["رسوم وتنقل لـ Aquarium بعد تمام Lv.70 والـ 3rd Job"],
    rewards: ["مهارة الركوب (Monster Riding) وتسهل المشاوير الطويلة"],
    steps: [
      "بعد ما تخلص التحول التالت عند لفل 70، انزل من Orbis Tower 1F لـ Aquarium وكلم Kenta لبدء كويست الـ Riding."
    ]
  },
  {
    id: "q-mulung-70-fame",
    stageId: "stage-4",
    level: "Lv.70–77",
    title: "كويستات Mu Lung العالية (Glove DEX 60% + Fame +32!)",
    krTitle: "빨간코 해적단 소탕(70) · 잊혀진 선인(71, +15) · 요괴선사 퇴치(77, +17)",
    npc: "Tae Sang / Mu Lung NPCs",
    location: "Mu Lung & Herb Town",
    priority: "ممتازة للـ EXP والـ Fame (+32!)",
    priorityType: "opt",
    materials: [
      "Lv.70: 20 Hook Hands من Captain في Red-Nose Pirates",
      "Lv.71: 10 Old Paper + 10 Broken Deer Horn + 50 Peach Seed + قتل Tae Roon",
      "Lv.77: 100 Cat Doll (من Miaoxian) + قتل Ghost Priest"
    ],
    rewards: ["Lv.70: 40k EXP + Glove DEX 60%", "Lv.71: 218.3k EXP + Fame +15", "Lv.77: 281.7k EXP + Fame +17"],
    steps: [
      "لو لسه محتاج Fame بعد الشوبينج، الكويستين دول في Mu Lung لوحدهم بيدوك +32 Fame ونص مليون EXP!"
    ]
  },
  {
    id: "q-malaysia-targa",
    stageId: "stage-4",
    level: "Lv.90+ (بداية مسبقة في Lv.85+)",
    title: "سلسلة ماليزيا وبوس Targa / Scarlion (خوذة أقوى من Zakum!)",
    krTitle: "람의 퀘스트 5종 → 판타지 테마파크로 (타르가/스칼리온)",
    npc: "Ram (람) → Aldol (알돌)",
    location: "Malaysia: Kampung Village (من Spinel بـ 3,000 ميزو)",
    priority: "مهم جداً (خوذة Targa/Scarlion + Chaotic Scroll)",
    priorityType: "must",
    materials: [
      "1) 100 Lucky Bus Ticket (من Yabber Doo في Theme Park 2)",
      "2) 200 Baichrola + 200 Helmet (Theme Park 3 — كمان بيدّي Ilbi!)",
      "3) 200 Booper Scarlion + 100 Toy Plane (Theme Park 2)",
      "4) 200 Gallopera + 200 Wooden Pony Tail (Spooky World Ent. — بيدّي GFA 60%!)",
      "5) Lv.90+: 10 Rodeo's Tamer (Hibiscus Road 1)"
    ],
    rewards: ["Fantasy Theme Park Soul (تسمح بدخول بوس Targa/Scarlion الأسبوعي في بارتي 6+)", "Targa Hat (LUK!) أو Scarlion Hat (DEX!) — أفضل من Zakum Helm!", "احتمال دروب Chaos Scroll"],
    image: "assets/blog/1610_1.png",
    imageCaption: "Kampung Village في ماليزيا — Spinel عالشمال و Ram عند البيت اليمين لبدء سلسلة الـ 5 كويستات",
    steps: [
      "كلم Spinel وسافر ماليزيا (Trend Zone Metropolis) وامشي يمين على طول لحد Kampung Village.",
      "كلم Ram أقصى يمين القرية وابدأ الـ 5 مراحل بالترتيب (هتلفّل جامد جداً وانت بتضرب Baichrola Lv.87 و Gallopera Lv.94!).",
      "لما توصل Lv.90 وتخلص الـ 5 مراحل وتسلم لـ Aldol عند مدخل Spooky World، هتفتح بوس Targa/Scarlion الأسبوعي (مرة كل 7 أيام)."
    ]
  },
  {
    id: "q-nanuk-gfa10",
    stageId: "stage-4",
    level: "Lv.95",
    title: "مكونات طبخ Nanuk (GFA 10% مضمونة في Aquarium!)",
    krTitle: "나누크의 요리재료 (장공 10% 확정)",
    npc: "Nanuk (나누크)",
    location: "Aquarium (Kenta / Whale House)",
    priority: "كويست GFA 10% مضمون",
    priorityType: "must",
    materials: ["150 Inkwell (먹물병 — من Squid) + 80 Frozen Shark Fin (냉동포장 샥스핀 — من Shark)"],
    rewards: ["Gloves for ATT 10% مضمونة 100% (~2M–2.4M ميزو)"],
    steps: [
      "وانت بتلفّل في Dangerous Sea Gorge 2 (عند الـ Squids) في Lv.95–110، اجمع 150 Inkwell و 80 Shark Fin وسلمهم لـ Nanuk في Aquarium وخد GFA 10% مضمونة!"
    ]
  },

  // STAGE 5
  {
    id: "q-tot-roadclear",
    stageId: "stage-5",
    level: "Lv.90–120+",
    title: "كويستات فتح طريق Temple of Time (999마리 길뚫 — إجباري للوصول لـ Oblivion!)",
    krTitle: "시간의 신전 999마리 길뚫 퀘스트",
    npc: "Temple Keeper / Dodo / Lillynouch / Lyka",
    location: "Leafre → Corba (코르바) → Temple of Time (시간의 신전)",
    priority: "إجباري لفتح طريق Lv.120–136!",
    priorityType: "must",
    materials: ["Lv.90+ للعبور عبر Corba", "قتل 999 وحش من كل خريطة بالترتيب (Memory Lane 1–5 ثم Road of Regrets 1–5 ثم Road to Oblivion 1–5)"],
    rewards: ["فتح البوابات المتقدمة لحد Road to Oblivion 4 (Lv.131+)", "دروبات عالية زي Faker 30 و 100 Gear"],
    image: "assets/worldmaps/WorldMap090.png",
    imageCaption: "خريطة Temple of Time (시간의 신전) — لازم تخلص كل كويست 999 عشان البوابة اللي بعدها والـ Tele Rock يشتغلوا",
    steps: [
      "تنبيه 2.0 مهم: لو مخلصتش كويستات الـ 999 في Temple of Time، لا High-Efficiency Tele Rock ولا Mystic Door هيعرفوا يدخلوك الخريطة!",
      "ابدأ الطريق في بارتي أو لما توصل لفل أعلى شوية (Lv.100–115) عشان تخلّص الـ 999 وحش في Memory Lane 1–5 و Regrets أسرع من غير حرق بوشنات."
    ]
  },
  {
    id: "q-kaede-gfa",
    stageId: "stage-5",
    level: "Lv.100",
    title: "زهرة الظل تحت القلعة (Kaede Castle — GFA 10% أو 60%)",
    krTitle: "성 아래에 핀 그림자 꽃",
    npc: "Kaede Castle NPC",
    location: "Zipangu: Kaede Castle",
    priority: "مكسب ~1.5M–5.5M (لو ماترياله معقول)",
    priorityType: "opt",
    materials: ["100 Broken Deer Horn + 50 Kunoichi Throwing-Star + بوس Comb"],
    rewards: ["Gloves for ATT 10% أو 60%"],
    steps: [
      "راجع سعر الماتريالات في السوق الأول عشان البوس بيحتاج مجهود/بارتي، ولو تمام اعملها عند Lv.100."
    ]
  },
  {
    id: "q-malaysia-95-115",
    stageId: "stage-5",
    level: "Lv.95–115",
    title: "كويستات ماليزيا الفرعية (ملايين EXP + Power Elixirs!)",
    krTitle: "말레이시아 지역 퀘스트 (머디뱅크스 ~ 캄풍 빌리지)",
    npc: "Malek / Cheewee / Nuri / Haliza",
    location: "Muddy Banks & Hibiscus Road & Kampung Village",
    priority: "مهم جداً للتلفيل في 100–115!",
    priorityType: "opt",
    materials: ["قتل وحوش ماليزيا من Chlorotrap لحد Proschola وتجميع دروباتهم"],
    rewards: ["حوالي 330,000+ EXP متفرقة + 75 Power Elixirs + 50 Ginger Ales + 20 All Cures + Mystery Scroll!"],
    steps: [
      "من Lv.95 لـ 115 كل ما تفتح لفل جديد كلم Malek في Muddy Banks، Cheewee في Muddy Banks 1، Nuri في Hibiscus 2، و Haliza في Kampung."
    ]
  },
  {
    id: "q-papulatus-fame",
    stageId: "stage-5",
    level: "Lv.100–120",
    title: "سلسلة بوس Papulatus (+30 Fame أكبر مكافأة Fame في اللعبة!)",
    krTitle: "파풀라투스 연계 (최종 완료 인기도 +30)",
    npc: "Ludibrium Clocktower Lower Floor NPCs",
    location: "Ludibrium Clocktower Lowest Floor (시계탑 최하층)",
    priority: "مهم جداً لو محتاج Fame (+30)",
    priorityType: "opt",
    materials: ["Tachyon + Mysterious Powder + Piece of Cracked Dimension + Medal of Ludibrium + قتل Papulatus"],
    rewards: ["Fame +30 عند تسليم المهمة النهائية تماماً (مش مجرد خطوة Piece of Time!)"],
    steps: [
      "ابدأ السلسلة في الطابق السفلي لـ Ludibrium Clocktower. اتأكد إنك تقتل Papulatus وتسلم آخر خطوة بالكامل عشان ينزلك الـ +30 Fame."
    ]
  },

  // STAGE 6
  {
    id: "q-4th-job-nightlord",
    stageId: "stage-6",
    level: "Lv.120",
    title: "التحول للوظيفة الرابعة: Night Lord! (الترتيب الصحيح عشان متتعلقش)",
    krTitle: "4차 전직 · 나이트로드 (비밀의 주술서 vs 마뇽·그리프)",
    npc: "Arec (El Nath) → Hellin (Forest of the Priest) → Tatamo (Leafre)",
    location: "El Nath Chief's Residence → Leafre Valley of the Antelope → Forest of the Priest",
    priority: "إجباري (تحول الوظيفة الرابعة!)",
    priorityType: "must",
    materials: [
      "1) ابدأ من El Nath (Arec) الأول قبل ما تروح Leafre!",
      "الاختيار A (توفير 10M): قتل Manon (Heroic Pentagon) و Griffey (Heroic Star)",
      "الاختيار B (توفير وقت): 10,000,000 ميزو لشراء Secret Spell Scroll (비밀의 주술서) من Mirgel في Eos Tower 44F!"
    ],
    rewards: ["التحول لـ Night Lord (나이트로드)", "فتح 4th Job Skills (Triple Throw, Spirit Javelin, Venom, Maple Warrior, Fake, Showdown)"],
    image: "assets/blog/1375_2.png",
    imageCaption: "طريق Forest of the Priest: في Leafre روح Valley of the Antelope ← اطلع أعلى الشجرة فوق على اليمين ادخل البوابة السرية!",
    steps: [
      "1) غلطة قاتلة بتحصل لناس كتير: متروحش Leafre الأول! لازم تبدأ عند Lv.120 في El Nath Chief's Residence وتكلم Arec (아레크) عشان يديك خطاب التوصية!",
      "2) روح Leafre ← امشي لـ Valley of the Antelope (산양의 골짜기) ← اطلع الشجرة الخشبية اللي فوق يمين (زي الصورة) ادخل البوابة السرية لـ Forest of the Priest (사제의 숲).",
      "3) جوه كلم Hellin (헬린 — مدربة الـ Thief) وافتح كويست Hero's Potential (영웅의 자질).",
      "4) الاختيار B السريع (الأضمن لو معاك ميزو): روح Eos Tower 44F (مش 66F!) اشترى Secret Spell Scroll بـ 10M من Mirgel ← ارجع Leafre كلم العمدة Tatamo (타타모) بدّل السكرول بـ Heroic Pentagon + Heroic Star ← ارجع لـ Hellin في Forest of the Priest سلمهم ومبروك بقيت Night Lord!",
      "5) الاختيار A (لو عايز توفر الـ 10M): روح Blue Kentaurus Area ← Manon's Forest اقتل Manon عشان Heroic Pentagon، و Battlefield of Fire & Darkness ← Griffey's Forest اقتل Griffey عشان Heroic Star (يفضّل في بارتي عند لفل 120)."
    ]
  },
  {
    id: "q-4th-skillbooks",
    stageId: "stage-6",
    level: "Lv.120–136",
    title: "فتح Skill Books & Mastery Books للـ Night Lord",
    krTitle: "트리플 스로우 · 스피릿 자벨린 · 메이플 용사 · 페이크",
    npc: "Hellin / Quest / Monster Drops",
    location: "Leafre / Zakum / Horntail / Temple of Time",
    priority: "أساسي لتفعيل قوة الـ 4th Job",
    priorityType: "must",
    materials: [
      "Triple Throw 20 Book (دروب من Zakum أو من السوق — أولوية قصوى!)",
      "Triple Throw 30 Book (Horntail — أجّلها لو ميزوك قليل!)",
      "Spirit Javelin 20 Book (Brexton)",
      "Maple Warrior 20/30 Book (Horntail / Chaos Zakum)",
      "Fake 30 Book (Dodo في Memory Lane 5)"
    ],
    rewards: ["رفع حد Triple Throw لـ 20 (140%) وبعدين 30 (150%)", "تفعيل Spirit Javelin لتوفير النجمات"],
    steps: [
      "أول ما تتحول Lv.120، اشتري/افتح Triple Throw الأول (على الأقل حط 1 SP في Triple Throw و 1 Spirit Javelin و 1 Venom).",
      "هدفك الأول: Triple Throw 20 ثم Maple Warrior 19 (بيدّيك +10% Stats زي Lv.20 بالظبط وبيوفر 11 SP!)."
    ]
  }
];

window.NL_CHARLIE_TABLE = [
  { item: "Werewolf's Toenail (웨어울프의 발톱)", targetScroll: "Gloves for ATT 10% (장공 10%)", region: "El Nath", note: "الأغلى — قارن سعر الـ 100 ضفر في السوق قبل التبديل!" },
  { item: "Nependeath's Seed (네펜데스의 씨앗)", targetScroll: "Earring for INT 10% (귀지 10%)", region: "Orbis", note: "سعره حلو للطلب العالي من السحرة" },
  { item: "Jr. Bulldog's Fang (주니어 불독의 송곳니)", targetScroll: "Earring for INT 10% (귀지 10%)", region: "El Nath", note: "بيدّي كمان All Cure 15 أحياناً" },
  { item: "Luster Pixie's Sun Piece (러스터픽시의 태양조각)", targetScroll: "Cape for INT 60% (망지 60%)", region: "Orbis", note: "مفيد للسحرة" },
  { item: "Hector's Tail (헥터의 꼬리)", targetScroll: "Overall for DEX 10% (전민 10%)", region: "El Nath", note: "ممتاز للـ Thief و Bowman!" },
  { item: "Firebomb's Flame / Dark Pepe's Beak", targetScroll: "Shoes for Jump 10% (신점 10%)", region: "El Nath", note: "شوز جامب 10% غالي جداً!" },
  { item: "Bulldog's Fang (불독의 송곳니)", targetScroll: "Cape for LUK 10% (망행 10%)", region: "El Nath", note: "خاص بـ Cape LUK 10%" },
  { item: "Lycanthrope's Claw (라이칸스로프의 발톱)", targetScroll: "Cape for DEX 10% (망민 10%)", region: "El Nath", note: "خاص بـ Cape DEX 10%" },
  { item: "Pepe's Beak (페페의 부리)", targetScroll: "Shoes for Speed/Avoid 10%", region: "El Nath", note: "ممكن يطلع Raw Ores" },
  { item: "Yeti's Horn (예티의 뿔)", targetScroll: "Shoes for Speed 10% (신이속 10%)", region: "El Nath", note: "بيدّي Ores و Mana Elixirs" },
  { item: "Dark Yeti's Horn (다크 예티의 뿔)", targetScroll: "Gloves for DEX 10% (장민 10%)", region: "El Nath", note: "بيدّي Dark Crystal Ores" },
  { item: "Firedog's Necklace (파이어독의 목걸이)", targetScroll: "Cape HP 10% / Maple Throwing-Star", region: "El Nath", note: "احتمال ضعيف لنجمة Maple" }
];

window.NL_FAME_SUMMARY = [
  { region: "Victoria Island", total: "+18", highlights: "Fairy Rowen & Cursed Dolls 1–5 (+9), Shumi Lost Coin/Money/Sack (+3), Sabitrama 1–2 (+3), Alex/Dance with Balrog (+2), Alphonse (+1)" },
  { region: "Orbis & El Nath", total: "+9", highlights: "Lisa's Special Medicine (+5 + Pet Scroll!), Alpha Platoon (+1), Bongdal 3 (+1), Spiruna Food (+1), Nero (+1)" },
  { region: "Ludibrium & Omega Sector", total: "+47", highlights: "Papulatus Full Chain (+30!), Sleepyhead Boswell 2 (+3), Eos 60F Bunny (+3), Eos 21F Repair (+3), Dr. Kim (+2), Hoon (+2), Antidote (+1), Shuri (+1), Lost Time 1 (+1), Factory (+1)" },
  { region: "Aquarium", total: "+5", highlights: "Sea Castaway Palm Island (+2), Hughes' New Research (+3)" },
  { region: "Ariant & Magatia", total: "+6", highlights: "Jano's Request — Dew Boss (+6)" },
  { region: "New Leaf City", total: "+7", highlights: "Subani's Legacy (+2), Wolf Spider Hunt (+5)" },
  { region: "Mu Lung (إضافة مقالة Mu Lung)", total: "+32", highlights: "Forgotten Hermit Lv.71 (+15), Ghost Priest Lv.77 (+17)" }
];
