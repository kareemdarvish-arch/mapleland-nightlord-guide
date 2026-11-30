window.NL_PROMPTS = {
  buildMasterShell({ topic, roleFocus, contextLines, askList }) {
    const cleanCtx = (contextLines || []).filter(Boolean).map((x) => `- ${x}`).join("\n");
    const cleanAsk = (askList || []).filter(Boolean).map((x, i) => `${i + 1}) ${x}`).join("\n");
    return [
      "أنت مدرب خبير محترف في لعبة MapleLand 2.0 (메이플랜드 — مابل ستوري الكلاسيكية النسخة الكورية)، ومتخصص 100% في شخصية الـ Night Lord (من Lv.0 لـ Lv.136).",
      roleFocus || "أنا لاعب جديد تماماً وأول مرة ألعب اللعبة وباللغة الكورية، ومحتاج شرح من الصفر باللهجة المصرية بالتفصيل الممل خطوة بخطوة كأنك قاعد جنبي قدام الشاشة.",
      "",
      `📌 الموضوع اللي عايز أفهمه بالتفصيل الممل: ${topic}`,
      cleanCtx ? `\n📍 البيانات والتفاصيل الموجودة قدامي من الدليل:\n${cleanCtx}` : "",
      cleanAsk ? `\n❓ المطلوب منك تشرحلي بالتفصيل الممل:\n${cleanAsk}` : "",
      "\n💡 لو فيه أي أسامي NPCs أو خرائط أو قوائم أو مهارات بالكوري، اكتبها لي بالكوري + معناها بالإنجليزي والمصري عشان أضغط على الحاجة الصح من غير ما أتوه!"
    ]
      .filter(Boolean)
      .join("\n");
  },

  forStageSummary(stage) {
    const qs = stage.quickStart || {};
    return {
      title: `شرح المرحلة بالكامل (${stage.levelRange})`,
      subtitle: stage.fullTitle,
      prompt: this.buildMasterShell({
        topic: `خطة ${stage.fullTitle} بالكامل (${stage.levelRange})`,
        contextLines: [
          `الوظيفة: ${stage.jobTitle} (${stage.krJob})`,
          `هدف المرحلة: ${qs.goal || ""}`,
          `السلاح والنجمات: ${qs.weapon || ""}`,
          `المكان السولو #1: ${qs.bestMap || ""} ${qs.bestMapWarmup ? `(${qs.bestMapWarmup})` : ""}`,
          `خطة النقط AP: ${qs.statFocus || ""}`
        ],
        askList: [
          "رتّب لي الروتين اليومي في المرحلة دي بالخطوات: أعمل إيه أول ما أدخل، أشحن فين، أشتري بوشن إيه، وأصطاد إزاي؟",
          "إيه المهارات اللي أستعملها وأحطها فين في الكيبورد بالترتيب؟",
          "إيه علامات التحرك للخريطة أو المرحلة اللي بعدها وإزاي أختبر كفاءتي بقاعدة الـ 1–3 ضربات في 2.0؟",
          "إيه أشهر 5 غلطات مبتدئين في اللفلات دي وإزاي أتجنبهم؟"
        ]
      })
    };
  },

  forStats(stage) {
    const b = stage.build || {};
    return {
      title: `توزيع نقط القوة AP (S) في ${stage.levelRange}`,
      subtitle: "شرح DEX مقابل LUK وما ينفعش تضيع نقط فين",
      prompt: this.buildMasterShell({
        topic: `توزيع نقط القدرات Stats / AP (زرار S) في ${stage.levelRange}`,
        contextLines: [
          `القاعدة في الدليل: ${b.statRule || ""}`,
          b.allLukWarning ? `تحذير الدليل: ${b.allLukWarning}` : ""
        ],
        askList: [
          "اشرحلي يعني إيه Base DEX مقابل Total DEX (مع اللبس و Maple Warrior) بمثال رقمي واضح!",
          "افتح شاشة S بالكوري إزاي وأعرف الرقم الأصلي من الزيادة بتاعة اللبس إزاي؟",
          "ليه ممنوع نحط نقط في STR أو INT، ولو حطيت غلطة نقطة أو اتنين أتصرف إزاي؟",
          "إمتى أوقف DEX في المرحلة دي وإزاي أحسب إني جاهز للسلاح اللي جاي؟"
        ]
      })
    };
  },

  forSkillRoute(stage, route) {
    const seq = (route.sequence || [])
      .map((s, idx) => `خطوة ${idx + 1}: ${s.skill} (${s.krSkill}) -> ${s.sp} [${s.whatItDoes}]`)
      .join(" | ");
    return {
      title: `ترتيب المهارات (K): ${route.name}`,
      subtitle: `${stage.levelRange} — شرح كل مهارة ومكانها في الكيبورد`,
      prompt: this.buildMasterShell({
        topic: `توزيع المهارات (SP في شاشة K) لـ "${route.name}" في ${stage.levelRange}`,
        contextLines: [
          `وصف المسار: ${route.desc || ""}`,
          `الترتيب المعتمد: ${seq}`
        ],
        askList: [
          "اشرحلي كل مهارة في الترتيب ده بالتفصيل الممل: بتعمل إيه؟ Passive ولا Active؟ وبتاخد مانا ولا أحجار Summoning Rock؟",
          "ليه رتبناهم بالترتيب ده بالذات ومش أي ترتيب تاني؟",
          "أقترح عليا أحسن أماكن على الكيبورد (QuickSlots) + هل أستخدم Skill Macro لو متاح ولا أضرب كل زر لوحده؟",
          "لو حطيت نقطة زيادة بالغلطة في مهارة قبل وقتها، هل بتبوظ التحول الوظيفي ولا عادي؟ وشرط SP = 0 معناه إيه؟"
        ]
      })
    };
  },

  forAvoidSkill(stage, avoid) {
    return {
      title: `ليه ممنوع مهارة ${avoid.skill}؟`,
      subtitle: `${stage.levelRange} — فخ المبتدئين في شجرة المهارات`,
      prompt: this.buildMasterShell({
        topic: `المهارة الممنوعة: ${avoid.skill} (${avoid.krSkill}) في ${stage.levelRange}`,
        contextLines: [`تحذير الدليل: ${avoid.reason}`],
        askList: [
          "الفرق الحقيقي بين مسار الـ Assassin (Claw/نجمات) ومسار الـ Bandit (Dagger/خناجر) في اللعبة إيه؟",
          "لو شخص حط 1 أو 5 نقط فيها بالغلط، هل يكمل عادي ولا يحتاج SP Reset Scroll ولا يبدأ جديد؟"
        ]
      })
    };
  },

  forBuildExtras(stage) {
    const b = stage.build || {};
    return {
      title: `تفسيرات البيلد وقواعد باتش 2.0 في ${stage.levelRange}`,
      subtitle: "تفاصيل السكيلات، التعديلات الكورية، ونصائح الميزانية",
      prompt: this.buildMasterShell({
        topic: `تفاصيل وتنبيهات البيلد في باتش MapleLand 2.0 (${stage.levelRange})`,
        contextLines: [
          ...(b.skillExplanations || []),
          ...(b.patch20Alerts || []),
          b.allLukWarning ? `All-LUK Warning: ${b.allLukWarning}` : ""
        ],
        askList: [
          "فسرلي كل نقطة من الملاحظات دي ببساطة وبأمثلة عملية جوه اللعبة.",
          "إزاي تعديلات MapleLand 2.0 أثرت على طريقة لعبي في الليفل ده (المدى، البوشنات، الضرب القريب 아대치기)؟"
        ]
      })
    };
  },

  forHuntingSpot(stage, spot) {
    const mobs = (spot.mobSprites || [])
      .map((m) => `${m.name} (${m.krName}: ${m.dropNote})`)
      .join(" | ");
    return {
      title: `شرح اللعب في خريطة ${spot.name}`,
      subtitle: `${spot.krName} (${spot.levelRec})`,
      prompt: this.buildMasterShell({
        topic: `كيفية الفارمينج والتنقل داخل خريطة "${spot.name}" — ${spot.krName} (${spot.levelRec})`,
        contextLines: [
          `المرحلة: ${stage.levelRange} | التصنيف: ${spot.badge}`,
          mobs ? `الوحوش والدروبات: ${mobs}` : "",
          `سبب اختيار الخريطة: ${spot.why}`,
          spot.moveSignal ? `إشارة الانتقال: ${spot.moveSignal}` : ""
        ],
        askList: [
          "أول ما أدخل الخريطة دي: أقف على أنهي منصة وأمشي إزاي بين الدورين/المنصات عشان أجمع أكبر Spawn بأقل مجهود؟",
          "هل فيه نقط آمنة (Safe Spots) أو حبال/منصات أحمي نفسي بيها من الضرب، وإيه البفات اللي لازم تفضل شغالة؟",
          "أشيل معايا كام علبة نجمات وكام بوشن HP/MP (و All Cure لو فيه سم أو سيلينس)؟ وازاي أتأكد بقاعدة الـ 1–3 ضربات إني سريع كفاية؟",
          "لو الغرف الخاصة Minidungeon (☆) موجودة هنا أو الخريطة زحمة، أعمل إيه بالضبط (Change Channel vs ☆)؟"
        ]
      })
    };
  },

  forMinidungeons(stage) {
    const rows = (stage.maps?.minidungeons || [])
      .map((m) => `${m.name} [مدخل: ${m.entrance}, لفل ${m.level}, ${m.rooms}] -> ${m.verdict}`)
      .join(" | ");
    return {
      title: `نظام الغرف الخاصة Minidungeons (☆) في ${stage.levelRange}`,
      subtitle: "إزاي تدخل ☆ لوحدك وتعرف إن فيها أوضة فاضية",
      prompt: this.buildMasterShell({
        topic: `شرح نظام غرف الفارم الخاصة (Minidungeon ☆) في ${stage.levelRange}`,
        contextLines: [rows],
        askList: [
          "يعني إيه غرف Minidungeon (☆) في MapleLand 2.0 وشكل البوابة بتاعتها عامل إزاي جوه اللعبة؟",
          "لما أضغط (↑) عند البوابة وأشوف أرقام الغرف (1~30)، أختار إزاي وهل فيها وقت محدد أو رسوم دخول؟",
          "ليه أوض الـ 30 غرفة أحسن من أم 1 غرفة؟ وإيه أحسن تحضير قبل ما أدخلها (Return Scroll + بوشن + نجمات)؟"
        ]
      })
    };
  },

  forWorldMap(wm) {
    const nodes = (wm.nodes || []).map((n) => `${n.num}. ${n.kr} (${n.en})`).join(" | ");
    return {
      title: `قراءة خريطة: ${wm.title}`,
      subtitle: wm.subtitle || "شرح التوصيل بين المدن والخرائط بالكوري",
      prompt: this.buildMasterShell({
        topic: `إزاي أقرأ خريطة "${wm.title}" جوه اللعبة بزرار (W) وأمشي بين النقط دي`,
        contextLines: [
          `وصف الخريطة: ${wm.subtitle || ""}`,
          nodes ? `المحطات المرقمة: ${nodes}` : ""
        ],
        askList: [
          "لما أفتح خريطة العالم بزرار (W) جوه اللعبة بالكوري، إزاي ألاقي اسم الخريطة اللي أنا فيها والأسهم اللي رايحة على المحطات دي؟",
          "اشرحلي التسلسل من النقطة 1 للأخيرة بالبلدي: إمتى بركب تاكسي، إمتى بركب سفينة، وإمتى بمشي بوابات؟",
          "إزاي أرجع لأقرب مدينة لو شنطتي اتملت أو نجماتي فضيت؟"
        ]
      })
    };
  },

  forRoute(route) {
    const stepsText = (route.steps || [])
      .map((s, idx) => {
        const portal = s.fromPortal?.label ? ` [مخرج: ${s.fromPortal.label}]` : "";
        const menuTxt = s.menuPick?.items
          ? ` {من قائمة ${s.menuPick.npc}: ${s.menuPick.items.map((it) => `${it.opt} ${it.kr} (${it.ar})${it.pick ? " [✅ اختار ده]" : ""}`).join(" | ")}}`
          : "";
        return `خطوة ${idx + 1}: من ${s.fromKr} (${s.fromEn})${portal} --(${s.portalHint})--> إلى ${s.toKr} (${s.toEn})${menuTxt} :: ${s.text}`;
      })
      .join("\n");
    return {
      title: `الطريق بالتفصيل: ${route.title}`,
      subtitle: route.summaryTime || "شرح كل بوابة وخطوة و NPC في الطريق",
      prompt: this.buildMasterShell({
        topic: `طريق السفر: ${route.title}`,
        contextLines: [
          route.summaryTime || "",
          stepsText
        ],
        askList: [
          "احكيلي الرحلة كأني ماشي في اللعبة ثانية بثانية: أول ما أفتح اللعبة، أروح يمين ولا شمال، أدخل أنهي بوابة، وإيه أسامي الخرائط الكورية اللي هتظهرلي بالترتيب؟",
          "لو فيه سفينة أو طيران (زي Orbis Ship أو Corba أو Spinel)، خطوات ركوبها وتوقيتها والتحذير من Crimson Balrog بالـ Cabin إيه بالتفصيل؟",
          "فين أقرب بيّاع مانا ودم وشحن نجمات (충전) وتاكسي ومخزن أعدي عليهم قبل ما أدخل طريق الوحوش؟",
          "لو تهت في نص الطريق أو دخلت بوابة غلط، أعرف نفسي فين وأرجع إزاي بسرعة؟"
        ]
      })
    };
  },

  forTownMerchant(tm) {
    const extras = (tm.extraNpcs || []).map((e) => `${e.name} (${e.role}: ${e.where})`).join(" | ");
    return {
      title: `دليل مدينة ${tm.city} (${tm.krCity})`,
      subtitle: "مكان بيّاع المانا والبوشن + شحن النجمات + التاكسي والمخزن",
      prompt: this.buildMasterShell({
        topic: `التنقل جوه مدينة ${tm.city} (${tm.krCity}) للمبتدئ`,
        contextLines: [
          `بيّاع البوشن/شحن النجمات: ${tm.potionNpc?.name} (${tm.potionNpc?.where}) — ${tm.potionNpc?.tip}`,
          `التاكسي والمواصلات: ${tm.taxiNpc?.name} (${tm.taxiNpc?.where})`,
          extras ? `خدمات تانية (مخزن/سكرولات/محطة): ${extras}` : ""
        ],
        askList: [
          "بمجرد ما أنزل المدينة دي على الخريطة: أمشي إزاي على الـ Minimap (فوق/تحت/يمين/شمال) عشان أوصل لبيّاع المانا وشحن النجمات ومن أضيع وقت؟",
          "إزاي أعرف أقرأ إحداثيات الـ X على الـ Minimap أو أميّز المبنى/الشكل بتاع المخزن والتاكسي في المدينة دي؟",
          "إيه المشتريات الأساسية اللي أجيبها من هنا (أحسن بوشن HP/MP للفل ده، Return Scrolls، أو تذكرة سفر)؟"
        ]
      })
    };
  },

  forStageGear(stage) {
    const g = stage.gear || {};
    const list = (g.items || []).map((i) => `- [${i.slot}] ${i.name}: ${i.desc}`).join("\n");
    return {
      title: `خطة الجير والشراء في ${stage.levelRange}`,
      subtitle: "أولويات الصرف في السوق وحفظ الميزو",
      prompt: this.buildMasterShell({
        topic: `اختيار وتطوير الجير والأسلحة في مرحلة ${stage.levelRange}`,
        contextLines: [
          `النصيحة الذهبية: ${g.priorityTip || ""}`,
          list
        ],
        askList: [
          "لو معايا ميزانية متوسطة أو ضعيفة، أشتري القطع دي بأي ترتيب؟ وإيه اللي ينفع أستغنى عنه مؤقتاً؟",
          "إزاي أشتري من الـ 자유시장 (السوق الحر) أو 거래소 في MapleLand 2.0 من غير ما يتضحك عليا في الأسعار؟",
          "شرح سريع لنظام الـ Scrolls (100% vs 60% vs 10%) وهل أسكرل Sauna و Work Gloves بنفسي ولا أشتري جاهز؟"
        ]
      })
    };
  },

  forJobQuest(job) {
    const picks = (job.choicesMustPick?.pick || []).map((p) => `اختار: ${p.kr} (${p.ar}) [${p.where}]`).join(" | ");
    const avoids = (job.choicesMustPick?.avoid || []).map((a) => `ابعد عن: ${a.kr} (${a.warning})`).join(" | ");
    return {
      title: `مهمة ${job.title}`,
      subtitle: `${job.level} · الحوارات والاختيارات الكوري بالتفصيل`,
      prompt: this.buildMasterShell({
        topic: `إتمام مهمة ${job.title} (${job.krJobTitle}) عند ${job.level} بدون أي غلطة`,
        contextLines: [
          `الأماكن: ${job.mapKr}`,
          `الشخصيات: ${job.npcName}`,
          `الشروط المسبقة: ${job.prereq}`,
          picks ? `الاختيارات المطلوب الضغط عليها: ${picks}` : "",
          avoids ? `المصائد الممنوع الضغط عليها: ${avoids}` : "",
          `الخطوات: ${(job.steps || []).join(" -> ")}`
        ],
        askList: [
          "امشي معايا شباك حوار بشباك حوار من أول ما أفتح NPC البداية لحد رسالة التخرج: كل شاشة NPC بتقول إيه بالكوري وتقريباً بضغط على زرار إيه (다음 / 예 / 수락 / الاختيار الصح)؟",
          "راجع معايا شروط ما قبل التحول عشان متعطلش (SP = 0، DEX، أدوات، ميزو، تحذير التوهان في الخرائط).",
          "أول ما أخلص المهمة وأتحول للوظيفة الجديدة: إيه أول 3 حاجات أعملها في الكيبورد والشخصية؟"
        ]
      })
    };
  },

  forPost120Skills(list) {
    const items = (list || []).map((q) => `- ${q.skill}: ${q.how}`).join("\n");
    return {
      title: "مهمات مهارات الـ Night Lord بعد لفل 120 + Mastery Books",
      subtitle: "Triple Throw, Maple Warrior, Hero's Will, Spirit Javelin",
      prompt: this.buildMasterShell({
        topic: "فتح وتطوير مهارات الـ 4th Job للـ Night Lord بعد الوصول لـ Lv.120 في MapleLand 2.0",
        contextLines: [items],
        askList: [
          "اشرحلي طريقة عمل الـ Mastery Books (كتاب 20 ثم كتاب 30) ونسب نجاحهم (70% و 50%) وإيه اللي بيحصل لو الكتاب فشل!",
          "بأي ترتيب أنفذ مهمات وكويستات الـ 4th Job (Hero's Will vs Ninja Storm vs Triple Throw 20) وإزاي أدبر الماتريال أو الميزو بأسرع طريقة؟",
          "متى أحتاج أفتح Showdown و Spirit Javelin و Fake وأرفعهم قبل ولا بعد Maple Warrior 19؟"
        ]
      })
    };
  },

  forBeginnerTopic(topicKey, title, extraText) {
    const mapTopics = {
      "stats-ui": "شاشة السـ Stats (S): فهم LUK و DEX و STR و INT وإزاي تشوف الرقم الأساسي مقابل اللبس",
      "skills-ui": "شاشة المهارات (K): تطوير المهارات، الفرق بين Passive و Active، وسحب المهارة للكيبورد",
      "keyboard-ui": "تظبيط الكيبورد والـ QuickSlots: ترتيب أزرار الضرب والنط واللم والبفات والبوشنات",
      "stars-portal": "نظام النجمات Throwing Stars وشحنها (충전) في المحل ودخول البوابات الزرقاء (↑)",
      "korean-screen": "مترجم فوري لشاشات اللعبة الكورية — إزاي أقرأ أي رسالة خطأ أو زرار أو قائمة قدامي",
      "taxis": "كل تاكسيات وسفن وسفر القارات في MapleLand (Regular Cab, VIP Cab, Bullet Taxi, Spinel, Boats)"
    };
    return {
      title,
      subtitle: "دليل المبتدئين من الصفر في MapleLand 2.0",
      prompt: this.buildMasterShell({
        topic: mapTopics[topicKey] || title,
        contextLines: [extraText],
        askList: [
          "باسلوب بسيط جداً لواحد عمره ما لعب MapleStory ولا MapleLand: اشرحلي الحتة دي بالتفصيل الممل خطوة بخطوة.",
          "قولّي أضغط على أنهي زرار في الكيبورد أو الماوس بالضبط، وشكل الأيقونة أو الكلمة الكورية اللي هتظهرلي قدام عيني.",
          "إيه أشهر غلطتين بيقع فيهم المبتدئ هنا وإزاي أتأكد إني ماشي صح 100%؟"
        ]
      })
    };
  },

  forFaq(item) {
    return {
      title: `شرح مفصل: ${item.q}`,
      subtitle: "توسيع إجابة المبتدئين بمثال خطوة بخطوة",
      prompt: this.buildMasterShell({
        topic: item.q,
        contextLines: [`الإجابة المختصرة في الدليل: ${item.a}`],
        askList: [
          "وسّع لي الإجابة دي بالتفصيل الممل: إزاي أنفذها جوه اللعبة ثانية بثانية، وإيه الأزرار والكلمات الكورية اللي هشوفها؟",
          "أديني مثال عملي على شخصيتي في اللعبة عشان مفيش حاجة تلخبطني."
        ]
      })
    };
  },

  forGearGlobalSection(title, contextLines) {
    return {
      title,
      subtitle: "شراء وتطوير وتسعير جير الـ Night Lord في 2.0",
      prompt: this.buildMasterShell({
        topic: title,
        contextLines,
        askList: [
          "اشرحلي الأرقام والمقارنات دي ببساطة عشان أختار أحسن قيمة مقابل السعر (Value for Meso).",
          "إيه الفرق بين إني أصنّع أو أسكرل بنفسي (Scrolls 100%/60%) وبين إني أشتري القطعة جاهزة من الـ Free Market / 거래소؟",
          "لو عايز توفر ميزو للفل 100 و 120، إيه القطع الإجبارية وإيه الرفاهية؟"
        ]
      })
    };
  },

  forScrollMerchant(m) {
    return {
      title: `الوصول والتجارة مع ${m.npc}`,
      subtitle: `${m.region} · ${m.price}`,
      prompt: this.buildMasterShell({
        topic: `طريق الـ NPC السري "${m.npc}" (${m.region}) وشراء سكرولات 100%`,
        contextLines: [
          `الطريق: ${m.path}`,
          `السكرولات الحصرية: ${m.exclusive}`,
          `الأسعار: ${m.price}`
        ],
        askList: [
          "اشرحلي الطريق خطوة بخطوة بأسامي الخرائط الكورية واتجاه البوابات عشان متوهش أو أموت من الوحوش في الطريق.",
          "إيه الأدوات/اللبس اللي أجيبه معايا قبل ما أروحله عشان أسكرله على طول، والـ Slots بتشتغل إزاي؟",
          "حساب التكلفة الإجمالية وهل آخذ Return Scroll يرجعني المدينة بعد ما أخلص؟"
        ]
      })
    };
  },

  forToolsLive(toolKey, liveStatsText) {
    return {
      title: `تحليل AI لأرقامي الحالية في ${toolKey}`,
      subtitle: "بناءً على الأرقام اللي كتبتها في الحاسبة دلوقتي!",
      prompt: this.buildMasterShell({
        topic: `تحليل وضع شخصيتي الحالي (${toolKey}) ووضع خطة عمل بالأرقام`,
        contextLines: [liveStatsText],
        askList: [
          "بناءً على أرقامي الحالية دي بالضبط، قيّم سرعتي وقوتي في ميتا MapleLand 2.0!",
          "هل مفروض أكمل في الخريطة الحالية ولا أغيّر السلاح/الكلو/النجمات/الخريطة؟",
          "احسبلي كام ساعة تقريباً وتعمل لي خطة توزيع نقط واستهلاك ميزو لحد المرحلة الجاية."
        ]
      })
    };
  },

  forCustomQuestion(lvl, cat, question) {
    return {
      title: "برومبت مخصص لسؤالك الشخصي",
      subtitle: "جاهز للنسخ في ChatGPT / Gemini / Claude",
      prompt: this.buildMasterShell({
        topic: question || "عايز مساعدة مفصلة في التلفيل وبناء شخصيتي Night Lord في MapleLand 2.0",
        contextLines: [
          lvl ? `لفلي الحالي في اللعبة: Lv.${lvl}` : "",
          cat ? `الجزئية اللي بسأل فيها: ${cat}` : "",
          question ? `تفصيل سؤالي/مشكلتي: ${question}` : ""
        ],
        askList: [
          "جاوب على سؤالي باللهجة المصرية وبالتفصيل الممل خطوة بخطوة كأني مبتدئ تماماً.",
          "اديني اختيارات عملية واضحة: أعمل إيه دلوقتي بالضبط على الشاشة (أضغط إيه، أروح فين، وأشتري إيه)؟",
          "اكتب أي اسم خريطة أو NPC أو مهارة أو زر بالكوري + الإنجليزي + العربي، وحذّرني من أي غلطة شائعة!"
        ]
      })
    };
  }
};
