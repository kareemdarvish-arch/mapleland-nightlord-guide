(() => {
  "use strict";

  const winterEvent = {
    id: "winter-2026-happyville",
    theme: "winter",
    icon: "❄️🎁",
    shortBadgeAr: "القرية السعيدة",
    minLevel: 13,
    stripSubAr: "دورة الساعتين (كتّافة + 4 لفات 60% + ساعة 2x) + 41 كوبون",
    openBtnAr: "🎟️ تفاصيل الكوبونات",
    titleAr: "إيفنت القرية السعيدة والشتاء (كتّافة +13 + 41 كوبون 2x!)",
    titleKr: "행복한 마을의 크리스마스",
    officialUrl: "https://maple.land/board/events/o2n8rme35zch7jvkc26dv3qn",
    strategyUrl: "https://tamagotch.tistory.com/1144",
    startsAtIso: "2026-12-10T00:00:00+09:00",
    endsAtIso: "2027-01-07T00:00:00+09:00",
    endTextAr: "ينتهي رسمياً 7 يناير 2027 الساعة 00:00 بتوقيت كوريا (6 يناير 5:00 مساءً بتوقيت مصر)",
    bannerImg: "assets/events/winter26_banner.png",
    happyvilleImg: "assets/events/winter26_happyville.png",
    howToGoAr: "في أي مدينة رئيسية (كيرنينج / هينيسيس / إلينيا) دوس مرتين على الشخصية «루피» (بتظهر أحياناً باسم «루니» في بعض الملاحظات) ينقلك فوراً لقرية الثلج «행복한 마을»! ومهام الـ NPC كاساندرا وكليف بتتفتح من أيقونة النجمة الصفرا عالشمال «이벤트 알리미». الإيفنت شغّال لكل شخصية لوحدها!",
    howToUseCouponAr: "⚠️ مهم جداً: كل كوبون خبرة 2x (경험치 2배 쿠폰 15분) صلاحيته 7 أيام فقط من لحظة استلامه (إجمالي الـ 41 كوبون = 10 ساعات و15 دقيقة!). إياك تستلمهم كلهم مرة واحدة — استلم دفعة لفلك بس وافتح الكوبون من شنطتك (I ← تاب 소비) أول ما توصل خريطة الصيد (أو جوه أوضة المعبد الذهبي!) مش جوه المدينة!",
    deadlines: [
      {
        badge: "🔴 الأهم والأقرب",
        dateAr: "7 يناير 2027 (00:00 كوريا / 6 يناير 5:00م مصر)",
        itemsAr: "انتهاء الإيفنت + اختفاء لفات تطوير الكتّافة 60% (혼돈의 주문서) + إغلاق غابة الثلج! لازم تخلص تطوير كتّافتك قبل الموعد ده."
      },
      {
        badge: "🟡 بعد الإيفنت بشهر",
        dateAr: "1 فبراير 2027 (00:00 كوريا)",
        itemsAr: "انتهاء صلاحية كتّافة الكريسماس (크리스마스 견장) وحبة الصودا الخاصة (특제 소다 알약) — الكتّافة شغالة معاك شهر كامل بعد الإيفنت!"
      },
      {
        badge: "🟢 من لحظة الاستلام",
        dateAr: "7 أيام بالظبط لكل كوبون",
        itemsAr: "صلاحية كوبون الخبرة 2x (15 دقيقة) — متسحبش الـ 41 كوبون مع بعض عشان متضطرش تلعب 10 ساعات وربع في أسبوع!"
      }
    ],
    routine2h: [
      {
        step: "1",
        titleAr: "أول ما تفتح اللعبة (قبل الصيد):",
        bodyAr: "افتح النجمة الصفرا عالشمال [이벤트 알리미] واقبل «카산드라의 슬러쉬» (إياك تقفل اللعبة قبل 60 دقيقة وإلا «이상한 물약» هيختفي! بعد ساعة يتحول لـ «슬러쉬» ويفضل لحد 12 بالليل كوريا حتى لو قفلت اللعبة ← سلمه قبل نص الليل تاخد ساعة كاملة خبرة 2x!). ولو لفلك 30+ اقبل كمان «산타 카밀라의 특제 소다 만들기» (حبة الصودا +15 هجوم/سحر/دفاع 15 دقيقة)."
      },
      {
        step: "2",
        titleAr: "أول ما تبدأ ضرب في خريطتك:",
        bodyAr: "شغّل مهمتين مع بعض: «클리프의 부탁» (كل ساعتين 200 وحش في نطاق ±10 لفل، ومن لفل 80+ أي وحش لفل 70+ ← كتّافة مجانية) + «토르는 어디에?» (كل 30 دقيقة، كمية البودرة اتخفضت للنص في باتش 18 ديسمبر ← لفة تطوير 60%)."
      },
      {
        step: "3",
        titleAr: "كل ساعتين = كتّافة (4 خانات) + 4 لفات 60%:",
        bodyAr: "طوّر الكتّافة فوراً! كل لفة ناجحة تزوّد +0 إلى +2 ومش بتنقص أبداً لو فشلت! كتّافة DEX بتبدأ +5 وتوصل لحد +13 DEX مجاناً (نسبة نجاح 2–3 لفات = 69.1% و4/4 = 12.96%) فبتوفرلك نقط تحطها في LUK (أو قارنها بكتّافة 공격력 في شاشة الاختيار الأول قبل ما تختار!)."
      },
      {
        step: "4",
        titleAr: "استلم الكوبونات على مراحل + فعالية الويك إند:",
        bodyAr: "استلم دفعة كوبونات 2x الخاصة بلفلك فقط عشان صلاحية الـ 7 أيام، وادخل فعالية السبت والأحد الساعة 2:00 ظهراً بتوقيت مصر (21:00 كوريا) — المواعيد المتبقية: 26–27 ديسمبر و2–3 يناير!"
      }
    ],
    shoulderOdds: [
      { hits: "0 من 4", chance: "2.56%", dexRange: "DEX 5 (الأساسي)" },
      { hits: "1 من 4", chance: "15.36%", dexRange: "DEX 5 ~ 7" },
      { hits: "2 من 4", chance: "34.56%", dexRange: "DEX 5 ~ 9 (الأكثر شيوعاً)" },
      { hits: "3 من 4", chance: "34.56%", dexRange: "DEX 5 ~ 11 (الأكثر شيوعاً)" },
      { hits: "4 من 4", chance: "12.96%", dexRange: "DEX 5 ~ 13 (ماكس!)" }
    ],
    commonMistakes: [
      "استلام الـ 41 كوبون مرة واحدة ← هتضطر تلعب 10 ساعات وربع خلال 7 أيام بس وإلا هيضيعوا!",
      "قفل اللعبة قبل ما السلاش يتجمد (60 دقيقة) أو نسيان تسليمه قبل الساعة 12 بالليل بتوقيت كوريا.",
      "تحويش لفات تطوير الكتّافة (혼돈의 주문서 60%) لبعد 7 يناير ← كلها بتختفي يوم 7 يناير 00:00 كوريا!",
      "اختيار نوع الكتّافة عشوائياً ← الاختيار مبيترجعش ومينفعش تتباع (교환 불가)؛ اتأكد من الرقم في نافذة الاختيار الأول.",
      "محاولة شراء الكتّافة أو لفاتها من السوق (거래소) ← الاتنين غير قابلين للتجارة! بس ألواح السنوبورد (스노우보드 — 7 أنواع) هي اللي بتتباع.",
      "ضرب وحش غابة الثلج (Lv.68 아이스 스파커) وانت لفل 79+ ← مبيتحسبش في الـ 200 وحش لأنه أقل من لفل 70!"
    ],
    dailyPerks: [
      {
        minLvl: 13,
        img: "assets/events/winter26_buff_slush.png",
        titleAr: "ساعة كاملة خبرة 2x يومياً (السلاش)",
        kr: "카산드라의 슬러쉬",
        howAr: "استلمه من [이벤트 알리미] وخليك فاتح اللعبة 60 دقيقة متواصلة لحد ما يتجمد (بعدها حتى لو فصلت هيفضل لنص الليل كوريا ← سلمه قبل 12 بالليل!)."
      },
      {
        minLvl: 13,
        img: "assets/events/winter26_shoulder.png",
        titleAr: "كتّافة الكريسماس المجانية (كل ساعتين)",
        kr: "클리프의 부탁 → 크리스마스 견장",
        howAr: "اقتل 200 وحش في نطاق لفلك (±10 لفل، ومن 80+ أي وحش 70+) ← لفل 0 لكل التخصصات؛ DEX بتبدأ +5 وتوصل +13 مع 4 لفات!"
      },
      {
        minLvl: 13,
        img: "assets/events/winter26_chaos_scroll.png",
        titleAr: "لفة تطوير 60% بدون نقصان (كل 30 دقيقة)",
        kr: "토르는 어디에? → 혼돈의 주문서 60%",
        howAr: "كل نص ساعة (كمية البودرة اتخفضت للنص يوم 18 ديسمبر!) — كل لفة ناجحة ترفع +0~2 ومستحيل تنقص لو فشلت! تنتهي 7 يناير."
      },
      {
        minLvl: 30,
        img: "assets/events/winter26_exp_coupon.png",
        titleAr: "حبة الصودا (لفل 30+) + فعالية الويك إند",
        kr: "산타 카밀라의 특제 소다 · 26–27/12 و 2–3/1",
        howAr: "حبة الصودا الخاصة شغالة لحد 1 فبراير (+15 هجوم/سحر/دفاع 15 دقيقة)، ودعوة الويك إند بتيجي السبت والأحد 2:00 ظهراً بتوقيت مصر (21:00 كوريا)!"
      }
    ],
    couponQuests: [
      {
        minLvl: 13, count: 5, npcKr: "토르 (جوه 행복한 마을)", questKr: "토르의 뿔",
        ar: "أسرع 5 كوبونات خبرة 2x (15 دقيقة) من أول لفل 13!",
        whereAr: "قرن ثور (토르의 뿔) بيتباع بـ 1 ميزو في الكاش شوب (캐시샵) — اشتريه بـ 1 ميزو وكلم «루피» (أو «루니») ادخل 행복한 마을 وسلمه لـ «토르» تاخد 5 كوبونات 2x فوراً!"
      },
      {
        minLvl: 27, count: 3, npcKr: "산타 피아", questKr: "산타 피아의 반짝이는 별",
        ar: "3 كوبونات 2x + خبرة عند لفل 27+",
        whereAr: "جوه القرية السعيدة (행복한 마을) كلّم «산타 피아» وجيب الطلب البسيط بتاعها."
      },
      {
        minLvl: 33, count: 9, npcKr: "산타 피아 + 산타 카밀라", questKr: "하늘 구경 / 특제 소다 원액 / 시원한 특제 소다",
        ar: "9 كوبونات 2x (3 لكل مهمة — 3 مهمات بتتفتح عند لفل 33!)",
        whereAr: "جوه القرية السعيدة (행복한 마을) خلّص الـ 3 مهمات عند «산타 피아» و«산타 카밀라»."
      },
      {
        minLvl: 67, count: 3, npcKr: "북극곰 푸치", questKr: "친구를 걱정하는 푸치",
        ar: "3 كوبونات 2x عند لفل 67+",
        whereAr: "جوه القرية السعيدة (행복한 마을) كلّم الدب الأبيض «북극곰 푸치» واقتل الوحوش المطلوبة."
      },
      {
        minLvl: 68, count: 6, npcKr: "산타 카밀라", questKr: "특제 소다 나눔 + 화해 선물",
        ar: "6 كوبونات 2x + حلق أزرق وحلق أحمر هدية!",
        whereAr: "جوه القرية السعيدة (행복한 마을) كلّم «산타 카밀라» وسلّم المهمتين."
      },
      {
        minLvl: 75, count: 9, npcKr: "산타 카밀라 + 산타 피아", questKr: "썰매 만들기 + 하늘로 가는 사다리 1·2",
        ar: "9 كوبونات 2x ممتازة مع التوأم الخفي عند لفل 75!",
        whereAr: "جوه القرية السعيدة (행복한 마을) خلّص الـ 3 مهمات عند «산타 카밀라» و«산타 피아»."
      },
      {
        minLvl: 82, count: 3, npcKr: "북극곰 푸치 + 산타 카밀라", questKr: "푸치와 산타 카밀라의 겨울 쉼터",
        ar: "3 كوبونات 2x عند لفل 82+",
        whereAr: "جوه القرية السعيدة (행복한 마을) كلّم «북극곰 푸치» و«산타 카밀라»."
      },
      {
        minLvl: 89, count: 3, npcKr: "산타 카밀라", questKr: "산타 카밀라의 작은 휴식",
        ar: "3 كوبونات 2x عند لفل 89+",
        whereAr: "جوه القرية السعيدة (행복한 마을) كلّم «산타 카밀라» واستلم آخر 3 كوبونات."
      }
    ],
    getInlinePlanForLevel(rawLvl) {
      const lvl = Number(rawLvl) || 0;
      if (lvl < 13) return null;

      const allQuests = this.couponQuests || [];
      const unlockedTotal = allQuests
        .filter((q) => lvl >= q.minLvl)
        .reduce((sum, q) => sum + (q.count || 0), 0);

      let targetQuests = [];
      let stageLabel = "";
      if (lvl <= 26) {
        targetQuests = allQuests.filter((q) => q.minLvl === 13);
        stageLabel = "مهمة الكوبونات المتاحة في لفلك دلوقتي (لفل 13+):";
      } else if (lvl <= 29) {
        targetQuests = allQuests.filter((q) => q.minLvl === 27);
        stageLabel = "مهمة جديدة اتفتحت في لفل 27+:";
      } else if (lvl <= 32) {
        targetQuests = allQuests.filter((q) => q.minLvl <= 27);
        stageLabel = "مهمات الكوبونات اللي مفتوحة ليك (+ مهمة الصودا اليومية لفل 30+ عند 산타 카밀라):";
      } else if (lvl <= 66) {
        targetQuests = allQuests.filter((q) => q.minLvl === 33);
        stageLabel = "أقوى دفعة كوبونات لفل 33+ (9 كوبونات 2x!):";
      } else if (lvl <= 74) {
        targetQuests = allQuests.filter((q) => q.minLvl === 67 || q.minLvl === 68);
        stageLabel = "مهمات لفل 67–68 (9 كوبونات 2x + حلقين هدية!):";
      } else if (lvl <= 81) {
        targetQuests = allQuests.filter((q) => q.minLvl === 75);
        stageLabel = "مهمات لفل 75+ (9 كوبونات 2x ممتازة مع التوأم الخفي!):";
      } else if (lvl <= 88) {
        targetQuests = allQuests.filter((q) => q.minLvl === 82);
        stageLabel = "مهمة لفل 82+ (3 كوبونات 2x!):";
      } else {
        targetQuests = allQuests.filter((q) => q.minLvl === 89);
        stageLabel = "مهمة لفل 89+ (3 كوبونات 2x!):";
      }

      let huntingTipAr = "";
      if ((lvl >= 13 && lvl <= 21) || (lvl >= 49 && lvl <= 57)) {
        huntingTipAr = `💡 خريطة الصيد في لفلك (${lvl}): مفيش وحوش في غابة الثلج في نطاق ±10 لفل — كمّل في خريطتنا العادية فوق وهتتحسبلك عادي في الـ 200 وحش بتوع الكتّافة!`;
      } else if (lvl >= 79) {
        huntingTipAr = "⚠️ تنبيه لفل 79+: وحش غابة الثلج (Lv.68 아이스 스파커) مبيتحسبش في مهمة الـ 200 وحش! كمّل في خريطتنا العادية (لفل 70+) عشان يتحسبولك علطول!";
      } else {
        huntingTipAr = "✅ خريطتنا العادية فوق بتحسبلك الـ 200 وحش بتوع كتّافة الكريسماس (نطاق ±10 لفل) وانت بتلفّل عادي — وممكن كمان تجرب غابة الثلج (눈 덮인 숲) لو حبيت!";
      }

      return {
        step1Daily: "افتح النجمة الصفرا عالشمال «이벤트 알리미» واقبل السلاش «카산드라의 슬러쉬» (متقفلش اللعبة قبل 60 دقيقة! بعد ساعة يتجمد ← سلمه قبل 12 بالليل كوريا لساعة كاملة 2x). وأول ما تبدأ ضرب شغّل «클리프의 부탁» (200 وحش كل ساعتين ← كتّافة) + «토르는 어디에?» (كل 30 دقيقة ← لفة 60% مش بتنقص لو فشلت؛ خلّص لفاتك قبل 7 يناير!).",
        huntingTipAr,
        statSynergyAr: "🎯 توفير نقط [S]: كتّافة الكريسماس (DEX +5 ← +13 مجانية للفل 0!) بتغطي جزء كبير من شرط سلاحك فبتحط النقط اللي وفّرتها في LUK لضرر أعلى!",
        step2Label: stageLabel,
        step2Quests: targetQuests,
        unlockedTotal,
        step3HowToActivate: "استلم الكوبونات على مراحل مش كلهم مرة واحدة (صلاحيتهم 7 أيام بس من الاستلام!). افتح شنطتك (I ← تاب 소비) ودبل كليك على «경험치 2배 쿠폰(15분)» أول ما توصل خريطة الصيد (أو جوه أوضة المعبد الذهبي!) بس مش جوه المدينة!",
        weekendNote: "السبت والأحد الساعة 2:00 ظهراً بتوقيت مصر (21:00 كوريا) — المواعيد المتبقية: 26–27 ديسمبر و 2–3 يناير!"
      };
    }
  };

  const goldenTempleEvent = {
    id: "golden-temple-2026",
    theme: "golden",
    icon: "🏛️🎫",
    shortBadgeAr: "المعبد الذهبي",
    minLevel: 15,
    stripSubAr: "أوضة تلفيل سولو خاصة من لفل 15+ · تذكرتين يومياً (골든 티켓)",
    openBtnAr: "🏛️ شرح المعبد بالصور",
    titleAr: "إيفنت المعبد الذهبي (أوضة تلفيل سولو خاصة من لفل 15+!)",
    titleKr: "황금사원으로의 초대",
    officialUrl: "https://maple.land/board/events/agphah8s33r2bfm0aqdsnk9w",
    startsAtIso: "2026-12-24T12:00:00+09:00",
    endsAtIso: "2027-02-01T00:00:00+09:00",
    endTextAr: "ينتهي رسمياً 1 فبراير 2027 الساعة 00:00 بتوقيت كوريا (31 يناير 5:00 مساءً بتوقيت مصر)",
    bannerImg: "assets/events/golden26_banner.png",
    viewImg: "assets/events/golden26_temple_view.png",
    ticketImg: "assets/events/golden26_ticket.png",
    shardImg: "assets/events/golden26_shard.png",
    alertIconImg: "assets/events/golden26_alert_icon.png",
    howToGoAr: "من لفل 15+: دوس على أيقونة اللمبة/المهمة عالشمال «퀘스트 알림이» أو كلّم «카산드라» في أي مدينة رئيسية ← اقبل مهمة «황금사원의 관광객 유치» وتوصلك مباشرة لقرية المعبد الذهبي «황금사원»!",
    synergyComboAr: "🔥 كومبو التلفيل الخارق (المعبد الذهبي × القرية السعيدة!): لو إيفنت القرية السعيدة لسه شغّال، شغّل كوبون 2x (15 دقيقة) أو ساعة السلاش بعد ما تدخل أوضة المعبد الذهبي السولو مباشرة — مفيش أي لاعب يشاركك الوحوش فتلم خبرة مضاعفة بسرعة جنونية!",
    dailyTickets: [
      {
        badge: "تذكرة يومية #1 (مضمونة مجاناً)",
        questKr: "황금사원의 관광객 유치",
        npcKr: "카산드라 / 유스",
        rewardAr: "1× 골든 티켓 (صلاحية 12 ساعة من لحظة الاستلام!)",
        howAr: "من لفل 15+: افتح أيقونة المهمة عالشمال (퀘스트 알림이) أو كلّم «카산드라» في أي مدينة مرة واحدة يومياً ← تستلم تذكرة ذهبية مجاناً من «유스»."
      },
      {
        badge: "تذكرة يومية #2 (من الوحوش)",
        questKr: "재활용 골든 티켓",
        npcKr: "유스 (جوه 황금사원)",
        rewardAr: "1× 골든 티켓 (صلاحية 12 ساعة من لحظة الاستلام!)",
        howAr: "اصطاد أي وحش عادي في اللعبة (아무 몬스터) واجمع 10 قطع من «골든 티켓의 조각» ← سلّمهم لـ «유스» جوه المعبد الذهبي مرة يومياً تاخد تذكرة تانية!"
      }
    ],
    dungeons: [
      { npc: "다오", opt: "#1", kr: "원숭이 사원1", mobKr: "Lv.15 사나운 원숭이", minLvl: 15, maxLvl: 20, mobExp: 32, killsPerMin: 62, expPer30Min: 60000, expPerHr: 120000, expPerHr2x: 240000, ar: "معبد القرود 1 — الأفضل لـ Lv.15–20 (سولو فقط!)" },
      { npc: "다오", opt: "#2", kr: "원숭이 사원2", mobKr: "Lv.21 어미 원숭이", minLvl: 21, maxLvl: 26, mobExp: 46, killsPerMin: 58, expPer30Min: 80000, expPerHr: 160000, expPerHr2x: 320000, ar: "معبد القرود 2 — ممتاز لـ Lv.21–26 (سولو فقط!)" },
      { npc: "다오", opt: "#3", kr: "원숭이 사원3", mobKr: "Lv.27 흰털 아기 원숭이", minLvl: 27, maxLvl: 33, mobExp: 68, killsPerMin: 56, expPer30Min: 114000, expPerHr: 228000, expPerHr2x: 456000, ar: "معبد القرود 3 — ممتاز لـ Lv.27–33 (سولو فقط!)" },
      { npc: "다오", opt: "#4", kr: "원숭이 사원4", mobKr: "Lv.34 흰털 어미 원숭이", minLvl: 34, maxLvl: 42, mobExp: 95, killsPerMin: 55, expPer30Min: 157000, expPerHr: 314000, expPerHr2x: 628000, ar: "معبد القرود 4 — ممتاز لـ Lv.34–42 (سولو فقط!)" },
      { npc: "찬", opt: "#1", kr: "도깨비 동굴1", mobKr: "Lv.43 파란 도깨비", minLvl: 43, maxLvl: 53, mobExp: 185, killsPerMin: 44, expPer30Min: 244000, expPerHr: 488000, expPerHr2x: 976000, ar: "كهف العفاريت 1 — ممتاز لـ Lv.43–53 (سولو فقط!)" },
      { npc: "찬", opt: "#2", kr: "도깨비 동굴2", mobKr: "Lv.54 빨간 도깨비", minLvl: 54, maxLvl: 65, mobExp: 260, killsPerMin: 42, expPer30Min: 328000, expPerHr: 655000, expPerHr2x: 1310000, ar: "كهف العفاريت 2 — ممتاز لـ Lv.54–65 (سولو فقط!)" },
      { npc: "찬", opt: "#3", kr: "도깨비 동굴3", mobKr: "Lv.66 돌 도깨비", minLvl: 66, maxLvl: 81, mobExp: 420, killsPerMin: 52, expPer30Min: 655000, expPerHr: 1310000, expPerHr2x: 2620000, ar: "كهف العفاريت 3 — ممتاز لـ Lv.66–81 (سولو فقط!)" }
    ],
    dialogGallery: [
      {
        src: "assets/events/golden26_npc_dao.png",
        caption: "الـ NPC «다오»: دخول معابد القرود 1–4 (Lv.15 ~ Lv.34) — سولو فقط!"
      },
      {
        src: "assets/events/golden26_npc_chan.png",
        caption: "الحارس «찬» (يمين القرية جنب البوابة): كهوف العفاريت 1–3 (Lv.43 ~ Lv.66) — سولو فقط!"
      },
      {
        src: "assets/events/golden26_quest_cass1.png",
        caption: "1) بداية المهمة من أيقونة اللمبة عالشمال أو «카산드라» في المدينة"
      },
      {
        src: "assets/events/golden26_quest_cass2.png",
        caption: "2) استلام «골든 티켓» من «유스» — صالحة 12 ساعة من لحظة الاستلام!"
      },
      {
        src: "assets/events/golden26_quest_yuse1.png",
        caption: "3) مهمة التذكرة التانية «재활용 골든 티켓»: اجمع 10 قطع «골든 티켓의 조각» من أي وحش"
      },
      {
        src: "assets/events/golden26_quest_yuse2.png",
        caption: "4) تأكيد الموعد الرسمي: يومياً لحد 1 فبراير 2027 الساعة 00:00 بتوقيت كوريا"
      },
      {
        src: "assets/events/golden26_quest_yuse3.png",
        caption: "5) شكل مكافأة استلام التذكرة الذهبية «골든 티켓 1개» في شنطتك!"
      }
    ],
    commonMistakes: [
      "استلام «골든 티켓» وانت مش فاضي تصطاد ← التذكرة بتختفي بعد 12 ساعة بالظبط من لحظة الاستلام!",
      "محاولة الدخول مع جروب (بارتي) ← المعبد الذهبي سولو 100% وممنوع الدخول الجماعي!",
      "دخول المعبد من غير بوشنات أو علب نجوم كافية ← جهّز علبك وبوشناتك الأول قبل ما تستهلك التذكرة عشان متضطرش تخرج بدري!",
      "رمي التذكرة أو القطع من الشنطة ← أي عنصر إيفنت بيترمي مش بيرجع تاني ومفيش استرجاع!",
      "نسيان تسليم الـ 10 قطع «골든 티켓의 조각» لـ «유스» قبل منتصف الليل كوريا (يضيع عليك تذكرة يومية إضافية!)."
    ],
    getGoldenStatsForLevel(rawLvl) {
      if (Date.now() >= Date.parse(this.endsAtIso)) return null;
      const lvl = Number(rawLvl) || 0;
      if (lvl < 15 || lvl > 81) return null;
      const list = this.dungeons || [];
      const d = list.find((r) => lvl >= r.minLvl && lvl <= r.maxLvl) || list[list.length - 1];
      if (!d) return null;
      const daysLeft = Math.max(1, Math.floor((Date.parse(this.endsAtIso) - Date.now()) / 86400000));
      return {
        roomKr: d.kr,
        mobKr: d.mobKr,
        npc: d.npc,
        opt: d.opt,
        mobExp: d.mobExp,
        killsPerMin: d.killsPerMin,
        expPerMin: d.mobExp * d.killsPerMin,
        expPer30Min: d.expPer30Min,
        expPerHr: d.expPerHr,
        expPerHr2x: d.expPerHr2x,
        expPer30MinFmt: d.expPer30Min.toLocaleString("en-US"),
        expPerHrFmt: d.expPerHr.toLocaleString("en-US"),
        expPerHr2xFmt: d.expPerHr2x.toLocaleString("en-US"),
        daysLeft
      };
    },
    getInlinePlanForLevel(rawLvl) {
      const lvl = Number(rawLvl) || 0;
      if (lvl < 15) return null;

      const list = this.dungeons || [];
      const matched = list.find((r) => lvl >= r.minLvl && lvl <= r.maxLvl) || list[list.length - 1];
      const roomNpc = matched ? matched.npc : "다오";
      const roomOpt = matched ? matched.opt : "#1";
      const roomKr = matched ? matched.kr : "원숭이 사원1";
      const mobKr = matched ? matched.mobKr : "Lv.15 사나운 원숭이";
      let verdictAr = "ممتاز جداً لتفجير التلفيل السولو يومياً بدون زحمة!";
      if (lvl >= 82) {
        verdictAr = "خريطتك الحالية في ماليزيا/ليفري أعلى من أقصى أوضة هنا (도깨비 동굴3 = 1,310,000 EXP/ساعة) — ادخله بس لتجميع قطع التذكرة.";
      }

      return {
        roomNpc,
        roomOpt,
        roomKr,
        mobKr,
        verdictAr,
        expPer30MinFmt: matched ? matched.expPer30Min.toLocaleString("en-US") : "0",
        expPerHrFmt: matched ? matched.expPerHr.toLocaleString("en-US") : "0",
        expPerHr2xFmt: matched ? matched.expPerHr2x.toLocaleString("en-US") : "0",
        comboTipAr: "استعمل كوبون خبرة 2x (أو ساعة السلاش) جوه أوضة المعبد الذهبي لوحدك عشان أسرع تلفيل يومي بدون أي زحمة!",
        ticketTipAr: "خد تذكرتين يومياً: #1 مجاناً من «카산드라 / 유스» (صالحة 12 ساعة) + #2 سلّم 10 قطع «골든 티켓의 조각» من أي وحش لـ «유스»."
      };
    }
  };

  window.NL_ACTIVE_EVENTS = [winterEvent, goldenTempleEvent];
  window.NL_ACTIVE_EVENT = winterEvent;
})();
