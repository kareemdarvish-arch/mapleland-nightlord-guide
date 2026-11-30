window.NL_ALL_JOBS = {
  intro: {
    title: "كل مهمات التخصصات الـ 4 للـ Night Lord + الاختيار الصح بالكوري في كل حوار",
    desc: "اللعبة كلها فارمينج بدون مهمات جانبية، لكن دول الـ 4 مهمات الإجبارية فقط عشان تفتح مهارات كل وظيفة. اتأكد هنا من الشروط + الخطوات + الزرار/الاختيار الكوري الصح اللي لازم تضغطه!"
  },
  quests: [
    {
      id: "job-1",
      order: 1,
      stageId: "stage-0",
      level: "Lv.10",
      badge: "التخصص الأول · 1차 전직",
      title: "التحول للوظيفة الأولى: Rogue (도적 · 로그)",
      krJobTitle: "1차 전직: 도적 (로그 / Rogue)",
      npcImg: "assets/npcs/dark_lord.png",
      npcName: "Dark Lord (다크로드)",
      mapKr: "빅토리아 아일랜드 · 커닝시티 · 도둑의 아지트 (مقر البار في وسط المدينة)",
      prereq: "Lv.10 + الأساسي DEX = 25 (إجباري! افتح S واتأكد إن DEX الأساسي 25، والـ AP اللي تصرفها خلاص).",
      choicesMustPick: {
        summary: "عند Dark Lord (다크로드) هيحكيلك عن حياة الحرامية ويسألك لو متأكد أو حابب تشوف وظيفة تانية — ركّز على اختيار القبول:",
        pick: [
          {
            kr: "네 / 도적이 되겠습니다 / 동참하겠습니다",
            ar: "نعم / سأصبح حرامياً (Rogue)",
            where: "أول ما Dark Lord يسألك «도적의 길에 동참하겠나?» — اضغط القبول!"
          },
          {
            kr: "예 / 확인 (كلام تاني للتحول)",
            ar: "موافق (التأكيد النهائي)",
            where: "هيقولك كلّمني تاني عشان أحوّلك رسمياً ← اضغط عليه واضغط موافق فتتحول فوراً!"
          }
        ],
        avoid: [
          {
            kr: "다른 길을 알아보겠습니다 (전사 / 마법사 / 궁수 / 해적)",
            ar: "اختيار وظائف تانية (محارب / ساحر / رامي / قرصان)",
            warning: "لو ضغطت استكشاف طرق تانية، هيحاول يبعتك لمدربين مدن تانية (주먹펴고 일어서 أو 하인즈)! ارفض واختار 도적 فقط."
          }
        ]
      },
      steps: [
        "وصل لفلك Lv.10 على جزيرة المبتدئين واركب السفينة من Southperry (كلّم الكابتن 샹크스 واختار #1 «예 / 리스항구로 간다») لجزيرة Victoria Island (ميناء Lith Harbor).",
        "من وسط Lith Harbor كلّم التاكسي الأصفر (중형택시 — Regular Cab X=228) واختار مدينة الحرامية «커닝시티» (الاختيار #3 في قائمة: 1. 헤네시스 · 2. 엘리니아 · 3. 커닝시티 · 4. 페리온 — وطابق الحروف 커닝시티).",,
        "اتأكد إن الـ DEX بتاعك وصل 25 على الأقل في قايمة Stats (زرار S) وإن مهارات الـ Beginner اتصرفت.",
        "في وسط Kerning City دور على مبنى Jazz Bar (عليه يافطة Bar واضحة زي الصورة) ← انزل من الباب بتاعه هتلاقي نفسك جوه المقر السري Thieves' Hideout (도둑의 아지트).",
        "كلّم Dark Lord (다크로드) ← اختار «네 / 도적이 되겠습니다» ← كلمه تاني للتأكيد عشان تاخد وظيفة Rogue + الـ Claw البدائي + توسيع الشنطة!",
        "قبل ما تطلع تصطاد: اشتري من محل أسلحة Kerning City سلاح Garnier (25 DEX — بـ 2,500 ميزو تقريباً) ومن صيدلية Dr. Faymus (X=224) اشترِ 2–3 علب نجمات Subi!"
      ],
      screenshot: "assets/blog/1014_1.png",
      screenshotCaption: "مدخل مقر الحرامية Thieves' Hideout (도둑의 아지트) عند البار في وسط Kerning City",
      afterTip: "بمجرد التحول افتح شاشة K، حط أول 1 SP في Lucky Seven واسحبها عالكيبورد، وبعدها مكس Keen Eyes لـ 8!"
    },
    {
      id: "job-2",
      order: 2,
      stageId: "stage-2",
      level: "Lv.30",
      badge: "التخصص الثاني · 2차 전직",
      title: "التحول للوظيفة الثانية: Assassin (어쌔신 — مسار النجمات)",
      krJobTitle: "2차 전직: 어쌔신 (Assassin · 표도)",
      npcImg: "assets/npcs/dark_lord.png",
      npcName: "Dark Lord (다크로드) ← 도적 전직교관 (مدرب الـ 2nd Job)",
      mapKr: "커닝시티 (도둑의 아지트) ← 커닝시티 북쪽공사장 (أقصى قمة الخريطة فوق) ← 시험장",
      prereq: "Lv.30 + الشرط القاتل: كل نقط الـ SP بتاعة الوظيفة الأولى = 0 بالظبط (남은 SP: 0)! + شيل بوشنات دم كافية جوه غرفة الامتحان.",
      choicesMustPick: {
        summary: "⚠️ أهم اختيار في اللعبة كلها! في الـ 2nd Job لما ترجع بـ 영웅의 증거 لازم تختار Assassin مش Bandit:",
        pick: [
          {
            kr: "퀘스트 수락 / 예 (أخد خطاب Dark Lord)",
            ar: "قبول رسالة التوصية (다크로드의 편지)",
            where: "في البداية عند Dark Lord في مقر البار."
          },
          {
            kr: "시험장으로 들어간다 / 예",
            ar: "دخول أوضة الامتحان (لـ 30 검은 구슬)",
            where: "عند مدرّب الحرامية (도적 전직교관) فوق أقصى قمة 커닝시티 북쪽공사장."
          },
          {
            kr: "어쌔신 (Assassin — 표창 / نجمات & Claw)",
            ar: "✅ المسار الصحيح: Assassin!",
            where: "⚠️ لما ترجع لـ Dark Lord ومعاك 영웅의 증거 ويسألك عايز تبقى إيه!"
          }
        ],
        avoid: [
          {
            kr: "시프 (Bandit / 시프 — 단검 / خنجر)",
            ar: "🚫 مصيدة مدمرة: Bandit (سلاح خناجر)",
            warning: "لو ضغطت 시프 بالغلطة شخصيتك بتتحول حرامي خناجر (Bandit → Shadower) ومش هتقدر تبقى Night Lord أبداً!"
          }
        ]
      },
      steps: [
        "قبل أي حركة: افتح قايمة المهارات (K) واتأكد إن باقي الـ SP بتاع 1차 도적 = 0 تماماً (حافظ إنك متكونش شايل نقط احتياطي).",
        "ارجع وسط Kerning City ← انزل البار لـ Dark Lord (다크로드) وكلمه ← اختار استلام خطاب التوصية للتحول التاني.",
        "اخرج من Kerning City عبر البوابة اللي على أقصى الشمال تحت (X=19, Y=87 في الـ Minimap) ← اطلع لمنطقة البناء الشمالية 커닝시티 북쪽공사장 / 공사장.",
        "اتسلق المنصات والحبال لفوق خالص لحد أعلى نقطة في الخريطة (قمة المبنى فوق) هتلاقي NPC مدرّب الحرامية (도적 전직교관) واقف لوحده فوق.",
        "كلمه ووافق تدخل غرفة الامتحان (시험장) ← جواها اقتل Blue Mushrooms و Cold Eyes لحد ما يقع لك 30 كورة سوداء (검은 구슬 30개).",
        "لما تجمع 30 كورة، كلم المدرّب جوه الغرفة وسلمهم له هيديك شهادة البطل (영웅의 증거) ويطلعك بره.",
        "ارجع للبار عند Dark Lord (다크로드) ← اختار الاختيار الأول: «어쌔신 (Assassin)» وأكّد الموافقة! مبروك بقيت Assassin وفتحت Haste و Shadow Partner لاحقاً!"
      ],
      afterTip: "أول ما تتحول: افتح تبويب (2차 어쌔신) في شاشة K، حط 5 Claw Mastery ← 6 Claw Booster ← ثم مكس Claw Mastery 20 & Critical Throw 30!"
    },
    {
      id: "job-3",
      order: 3,
      stageId: "stage-4",
      level: "Lv.70",
      badge: "التخصص الثالث · 3차 전직",
      title: "التحول للوظيفة الثالثة: Hermit (허밋 — التوأم والأفنجر)",
      krJobTitle: "3차 전직: 허밋 (Hermit)",
      npcImg: "assets/npcs/arec.png",
      npcName: "Arec (아레크) ← Dark Lord ← Clone ← Holy Stone",
      mapKr: "엘나스 장로의 관저 → 커닝시티 원숭이의 늪 2 (차원의 문) → 날카로운 절벽 2 → 설원의 성지",
      prereq: "Lv.70 + كل الـ SP بتاع 1st & 2nd Job = 0 + 1~2 Refined Dark Crystals (어둠의 크리스탈 — خد 2 احتياطاً!) + All Cure (علاج سيلينس) + 45,000 ميزو للتاكسي.",
      extraNpcs: [
        { img: "assets/npcs/arec.png", name: "1. Arec (عمدة/مدرب El Nath)" },
        { img: "assets/npcs/dark_lord.png", name: "2. Dark Lord & Clone" },
        { img: "assets/npcs/jeff.png", name: "3. Jeff (حارس الجرف)" },
        { img: "assets/items/dark_crystal.png", name: "2x Dark Crystal (احتياطي)" }
      ],
      choicesMustPick: {
        summary: "الـ 3rd Job فيه جزئين (اختبار القوة + اختبار الذكاء 5 أسئلة بالكوري). دي الاختيارات الصح:",
        pick: [
          {
            kr: "네, 3차 전직에 도전하겠습니다 / 예",
            ar: "نعم، سأخوض تحدي التحول التالت",
            where: "عند Arec (아레크) في قصر الحكماء بـ El Nath (يمين وسط المدينة)."
          },
          {
            kr: "힘의 시험 (قتال 분신 في 차원의 문)",
            ar: "تسليم 검은 부적 لـ Dark Lord وأخذ 강인함의 목걸이",
            where: "بعد ما تقتل Clone في Monkey Swamp 2 ارجع لـ Dark Lord تاخد القلادة الأولى ← وديها لـ Arec."
          },
          {
            kr: "지혜의 시험 (أول كلمة من كل سؤال في Quiz 60 بموقعنا!)",
            ar: "حل الـ 5 أسئلة عند الصخرة بـ 어둠의 크리스탈 1 قطعة",
            where: "في 설원의 성지 ← افتح تبويب (🧮 أدوات + Quiz 60) واكتب أول كلمة كورية!"
          },
          {
            kr: "허밋 (Hermit) · 전직하겠습니다",
            ar: "✅ التأكيد النهائي عند Arec بعد القلادتين!",
            where: "هياخد القلادتين ويحوّلك فوراً لـ Hermit!"
          }
        ],
        avoid: [
          {
            kr: "التخمين العشوائي عند 성스러운 돌 / مصيدة 도적의아지트 بدون مسافة",
            ar: "🚫 التخمين في الـ 5 أسئلة بيضيّع Dark Crystal!",
            warning: "من أشهر الفخاخ: اسم مقر دارك لورد الصح «도둑의 아지트» (بمسافة و 도둑 مش 도적)، والجملة الغلط في شروط التحول هي «도적-LUK 20 이상»! لو غلطت بتاخد منك الكريستالة وتعيد."
          }
        ]
      },
      steps: [
        "روح مدينة El Nath الجليدية (تحت برج Orbis 1F) ← ادخل مبنى الحكماء (장로의 관저 يمين وسط المدينة) وكلم Arec (아레크) يفتحلك المهمة.",
        "سافر Victoria Island لمدينة Kerning City وكلم Dark Lord (هيفتحلك بوابة 차원의 문 لقتال نسخته).",
        "انزل المجاري الوسطانية تحت Kerning ← Swamp 1 → 2 → 3 → Croco 1 → Croco 2 ← اطلع حبل النباتات المخفي «أقصى الشمال فوق» (X=23, Y=16) ← Monkey Swamp 1 ← Monkey Swamp 2.",
        "ادخل Dimension Door (차원의 문) واقتل Dark Lord's Clone (120k HP — خلي بوشن علاج Silence معاك!) وخد Black Charm (검은 부적) ← ارجع لـ Dark Lord يديك Necklace of Strength (강인함의 목걸이).",
        "ارجع El Nath سلم القلادة لـ Arec (هيبدأ معاك الجزء التاني ويفهمك تروح بالـ Refined Dark Crystal عند الصخرة).",
        "امشي في El Nath أقصى اليمين تحت (X=346) اركب التاكسي الأسود 총알택시 ← اختار #1 «엘나스 산맥 : 얼음골짜기2 (45,000 메소)» يوديك Ice Valley 2 ← اطلع حبل أقصى الشمال فوق عند Jeff ← Sharp Cliff 1 ← Sharp Cliff 2 ← الباب الخشبي فوق أقصى اليمين (X=62, Y=22 زي الصورة تحت) تدخل 설원의 성지.",
        "كلّم Holy Stone (성스러운 돌) وقدّم 1 Refined Dark Crystal ← افتح تبويب (🧮 أدوات + Quiz 60) في موقعنا واكتب كلمة من كل سؤال وجاوب الـ 5 أسئلة صح تاخد 지혜의 목걸이 ← ارجع لـ Arec ومبروك بقيت Hermit!"
      ],
      screenshot: "assets/blog/1445_2.jpg",
      screenshotCaption: "البوابة المخفية في Sharp Cliff 2 (أعلى اليمين) المؤدية لقاعة Holy Stone (설원의 성지)",
      afterTip: "أول ما تتحول Hermit: حط 1 SP في Shadow Partner و 1 SP في Avenger و 1 SP في Flash Jump في لحظتها! واستمتع بالتلفيل الجديد."
    },
    {
      id: "job-4",
      order: 4,
      stageId: "stage-6",
      level: "Lv.120",
      badge: "التخصص الرابع · 4차 전직",
      title: "التحول للوظيفة الرابعة: Night Lord! (나이트로드 — بدون أخطاء!)",
      krJobTitle: "4차 전직: 나이트로드 (Night Lord)",
      npcImg: "assets/npcs/hellin.png",
      npcName: "Arec (El Nath) → Hellin (Leafre) → Tatamo + Mirgel (10M) أو Manon/Griffey",
      mapKr: "엘나스 장로의 관저 → 리프레 산양의 골짜기 (사제의 숲) → 에오스탑 44층 (أو زعامات ليفري)",
      prereq: "Lv.120 + كل نقط الـ SP بتاع 1st و 2nd و 3rd = 0! + 10,000,000 ميزو (للحل السريع المضمون) أو بارتي قوي لـ Manon & Griffey.",
      extraNpcs: [
        { img: "assets/npcs/arec.png", name: "1. Arec (El Nath الأول!)" },
        { img: "assets/npcs/hellin.png", name: "2. Hellin (غابة الكهنة)" },
        { img: "assets/npcs/tatamo.png", name: "3. Tatamo (عمدة Leafre)" },
        { img: "assets/npcs/npc_mirgel.png", name: "4. Mirgel (Eos 44F — 10M)" }
      ],
      choicesMustPick: {
        summary: "مفيش 퀴즈 ولا أختيارات فخاخ هنا — المهم تمشي بالترتيب الصح وتختار الحل السريع عند Tatamo:",
        pick: [
          {
            kr: "아레크의 소개장 (تبدأ من El Nath الأول!)",
            ar: "الحصول على خطاب التوصية من Arec قبل السفر",
            where: "لو روحت لـ Hellin من غير الخطاب ده مش هتبدأ الكويست!"
          },
          {
            kr: "네 / 전직 퀘스트를 수락하겠습니다 (عند Hellin)",
            ar: "قبول مهمة 영웅의 펜타곤 و 영웅의 별",
            where: "في غابة 사제의 숲 (فوق شجرة 산양의 골짜기 يمين فوق)."
          },
          {
            kr: "✅ الحل السريع (الموصى به): 타타모 ← 구매 비밀의 주술서 بـ 10M من 미르겔 (44F)",
            ar: "تشتري لفة واحدة بـ 10M ← وتاخد الـ Pentagon والـ Star من Tatamo مع بعض!",
            where: "روح للـ عمدة Tatamo في وسط Leafre الأول، وبعدين Mirgel في Eos 44F، وارجع لـ Tatamo!"
          },
          {
            kr: "나이트로드 (Night Lord) · 전직한다",
            ar: "تسليم القطعتين لـ Hellin والتحول النهائي لـ Night Lord!",
            where: "هيديك فوراً Maple Warrior 10 مع وظيفة الـ Night Lord!"
          }
        ],
        avoid: [
          {
            kr: "السفر لـ Leafre قبل زيارة Arec / أو النزول الدور 66 في Eos",
            ar: "🚫 تضييع وقت في الطريق أو النزول لدور غلط!",
            warning: "المعلم Mirgel في Eos Tower 44F (مش 66F!)، ومينفعش تروح Hellin قبل ما تاخد خطاب التوصية من Arec في El Nath."
          }
        ]
      },
      steps: [
        "غلطة الكل بيقع فيها أوعى تعملها: أول ما تبقى Lv.120 وتصرف باقي SP (يبقى = 0)، لازم تروح El Nath أولاً (장로의 관저) وتكلم Arec يديك خطاب التوصية (아레크의 소개장)!",
        "سافر Leafre: في مطار Orbis (오르비스 정거장) كلّم الموظف 이프 ← #1 다른 지역으로 이동하고 싶습니다 ← اختار الاختيار رقم #4 리프레 (Leafre)! ولما تنزل Leafre اخرج من القرية من «أقصى الشمال تحت» (يدك الشمال آخر القرية X=11) وكمل حتى مفترق Forest: Crossroad.",
        "في Crossroad اطلع البوابة «أقصى اليمين فوق» تدخل Valley of the Antelope (산양의 골짜기) ← اطلع المنصات فوق يمين لأعلى فتحة في الشجرة (زي الصورة تحت) واضغط (↑) تدخل Forest of the Priest (사제의 숲).",
        "كّلم Hellin (헬린) ووافق تبدأ الاختبار ← هتطلب حاجتين: Heroic Pentagon (영웅의 펜타곤) و Heroic Star (영웅의 별).",
        "الحل السريع المعتمد: ارجع وسط Leafre كلّم العمدة Tatamo (촌장 타타모) عن طريقة بديلة (비밀의 주술서) ← روح Eos Tower 44F اشتري Secret Spell Scroll (واحدة فقط!) من Mirgel بـ 10,000,000 ميزو ← ارجع لـ Tatamo سلمها له يديك الـ Pentagon و Star في ثانية!",
        "أو الحل المجاني: اقتل بنفسك أو مع بارتي التنين Manon في Manon's Forest (يديك Pentagon) والنسر Griffey في Griffey's Forest (يديك Star).",
        "ارجع تاني لـ Hellin في 사제의 숲 وسلّمها القطعتين ← اضغط الموافقة ومبروك بقيت Night Lord رسمياً!"
      ],
      screenshot: "assets/blog/1375_2.png",
      screenshotCaption: "المدخل السري لغابة الكهنة Forest of the Priest (사제의 숲) أعلى الشجرة يمين فوق في Valley of the Antelope",
      afterTip: "خليك في Newts ☆ لحد ما تجيب وتنجح كتاب Triple Throw 20 (ومن الزعماء تفتح Baics & Mastery Books تحت)! أول نقاطك في 4th Job حطهم في Triple Throw (10 ← 20 ← 30) ثم Shadow Shifter (Fake) و Venom و Maple Warrior!",
      post120Quests: [
        {
          skill: "Triple Throw (트리플 스로우 — الضربة الملكية)",
          icon: "assets/skills/triple_throw.png",
          how: "كتاب 10 مع التحول/الزعامة، Mastery Book 20 بيقع من Zakum (تشتريه من السوق ~مهم جداً تفتح بيه لفل 20 الأول!)، و Mastery Book 30 من Horntail."
        },
        {
          skill: "Maple Warrior (메이플 용사 — بف الكل +Stats)",
          icon: "assets/skills/maple_warrior.png",
          how: "بتاخده فوراً مع التحول الرابع (Lv.10). كتب 20 و 30 بتقع من Horntail — في البداية Lv.9 أو 19 ممتاز جداً لـ +5%~10% ستاتس."
        },
        {
          skill: "Hero's Will (용사의 의지 — فك السحر والتنويم)",
          icon: "assets/skills/heros_will.png",
          how: "مهمة 4th Job العامة (للبوسات زي Horntail/Pink Bean): بتجمع Pianus Miniature 1x (من بوس البحر Pianus) + 10x Refined Mithril وتسلمهم لـ Hellin."
        },
        {
          skill: "Spirit Javelin (스피릿 자벨린 — توفير النجمات) & Fake (페이크 — التفادي)",
          icon: "assets/skills/spirit_javelin.png",
          how: "Spirit Javelin بتضرب من غير ما النجمات تخلص (20 من Brexton و 30 من Papulatus)؛ و Fake بيلغي الضربات (20 من Dark Wyvern و 30 من Leviathan)."
        },
        {
          skill: "Showdown (쇼다운 — تجميع + EXP إضافي) & Ninja Storm",
          icon: "assets/skills/showdown.png",
          how: "Showdown في 2.0 بيضرب 6 وحوش ويزود الـ EXP والدروب (كتاب 20 من Nest Golem / Manon)، و Ninja Storm من سلسلة كويست 어둠의 추적자."
        }
      ]
    }
  ]
};
