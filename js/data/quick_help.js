window.NL_QUICK_HELP = (() => {
  "use strict";

  const TABS = [
    { id: "messages", label: "🇰🇷 ترجمة الرسايل" },
    { id: "cities", label: "🏙️ المدن والمحلات" },
    { id: "recharge", label: "⚡ شحن النجوم" },
    { id: "channel", label: "🔄 تغيير القناة" },
    { id: "keyboard", label: "⌨️ الكيبورد" },
    { id: "market", label: "🛒 السوق" }
  ];

  const KOREAN_MESSAGES = [
    {
      kr: "인벤토리가 가득 찼습니다",
      pron: "إنبنتوريجا جادوك تشاتسومنيدا",
      ar: "الشنطة مليانة!",
      action: "افتح الشنطة (I) ← تاب (기타) وبِع غنايم الوحوش في المحل أو ارمي الحاجات الرخيصة.",
      level: "warn"
    },
    {
      kr: "표창이 부족합니다",
      pron: "بيوتشانجي بوجوك هامنيدا",
      ar: "النجوم خلصت!",
      action: "استعمل لفة الرجوع (마을 귀환 주문서) ← كلّم بيّاع البوشن ← تاب (소비) ← اضغط زرار «충전».",
      level: "danger"
    },
    {
      kr: "메소가 부족합니다",
      pron: "ميسوجا بوجوك هامنيدا",
      ar: "الميزو مش كفاية!",
      action: "بيع الدروبز اللي في تاب (기타) أو لبسك القديم في تاب (장비) عشان تكمّل السعر.",
      level: "warn"
    },
    {
      kr: "장착할 수 없습니다",
      pron: "جانجتشاك هال سو أوبسومنيدا",
      ar: "مينفعش تلبس السلاح أو القطعة دي",
      action: "غالبًا لفلك أو الـ DEX / LUK أقل من المكتوب على القطعة — دوس [S] وشوف الرقم المطلوب.",
      level: "danger"
    },
    {
      kr: "레벨이 부족합니다",
      pron: "ريبلي بوجوك هامنيدا",
      ar: "لفلك لسه أقل من المطلوب",
      action: "ارفع لفلك شوية الأول قبل ما تدخل المهمة أو الخريطة دي.",
      level: "warn"
    },
    {
      kr: "사망했습니다",
      pron: "سامانج هيتسومنيدا",
      ar: "الشخصية ماتت!",
      action: "بتخسر نسبة خبرة وترجع أقرب مدينة — حط بوشن دم على زرار قريب (Del) واشربه بدري!",
      level: "danger"
    },
    {
      kr: "스킬을 사용할 수 없습니다",
      pron: "سيكيرول سايونج هال سو أوبسومنيدا",
      ar: "المهارة مش شغالة دلوقتي",
      action: "اتأكد إن معاك مانا (MP) أو حجر التوأم (소환의 돌) أو إنك لابس مخلب (아대).",
      level: "warn"
    },
    {
      kr: "자리 / 자리요 / ㅈㄹ",
      pron: "جاري / جاري يو",
      ar: "اللاعب الكوري بيقولك: المكان ده بتاعي!",
      action: "اكتبله 죄송합니다 (آسف) ودوس ESC ← 채널 변경 وادخل قناة فاضية فوراً عشان متاخدش ريبورت.",
      level: "danger"
    },
    {
      kr: "거래를 신청했습니다",
      pron: "جوريرول شينتشونج هيتسومنيدا",
      ar: "حد بعتلك طلب تجارة / تبديل",
      action: "اضغط 수락 لو موافق أو 거절 لو مش عايز — وتأكد من السعر قبل ما تضغط تأكيد!",
      level: "info"
    },
    {
      kr: "파티에 초대했습니다",
      pron: "باتي إيه تشوديه هيتسومنيدا",
      ar: "حد بعتلك دعوة جروب (Party)",
      action: "اضغط 수락 للقبول أو 거절 لو حابب تكمل سولو لوحدك.",
      level: "info"
    }
  ];

  const RECHARGE_RULES = [
    {
      badge: "✅ الصح (충전)",
      cls: "is-good",
      title: "اشحن النجوم من التاب التاني (소비)",
      text: "لما النجمة توصل (0개) إوعى ترميها! افتح أي بياع بوشن ← 소비 ← اضغط الزرار الأصفر «충전» جنبها."
    },
    {
      badge: "🚫 غلط (팔기)",
      cls: "is-bad",
      title: "إوعى تبيع النجوم أو السكرولات للمحل",
      text: "ماتضغطش «팔기» أو دبل كليك على نجمة (표창) أو سكرول (주문서) جوه المحل — بتخسر ملايين ميزو!"
    },
    {
      badge: "🧹 تنظيف الشنطة",
      cls: "is-info",
      title: "إيه اللي يتباع لما الشنطة تتملي؟",
      text: "بيع اللبس القديم في (장비) وغنايم الوحوش في (기타)، وخليك محتفظ بالنجوم والسكرولات والبوشنات ولفات الرجوع في (소비)."
    }
  ];

  const CHANNEL_STEPS = [
    { num: "1", title: "دوس ESC", text: "اضغط زرار ESC في الكيبورد (أو زرار القائمة تحت يمين)." },
    { num: "2", title: "اختار 채널 변경", text: "الاختيار التاني في القائمة — يعني: تغيير القناة." },
    { num: "3", title: "اختار قناة خضرا", text: "اضغط على أي قناة فاضية/خفيفة ودوس 확인." }
  ];

  const KEYBOARD_PRESETS = {
    job1: {
      label: "التخصص 1 (Lv.10–29)",
      keys: [
        { key: "A", tone: "green", img: "assets/skills/lucky_seven.png", ar: "لاكي سيفن (الضربة الأساسية)", kr: "럭키 세븐" },
        { key: "D", tone: "blue", img: "assets/skills/dark_sight.png", ar: "الاختفاء (للمرور بأمان)", kr: "다크 사이트" },
        { key: "Alt", tone: "", img: "assets/skills/nimble_body.png", ar: "نط عادي (افتراضي)", kr: "점프" },
        { key: "Z", tone: "", img: "assets/items/potion_white.png", ar: "لمّ الميزو والدروبز", kr: "줍기" },
        { key: "Del", tone: "purple", img: "assets/items/potion_red.png", ar: "بوشن دم (HP)", kr: "소비 탭" },
        { key: "End", tone: "purple", img: "assets/items/potion_blue.png", ar: "بوشن مانا (MP)", kr: "소비 탭" }
      ]
    },
    job2: {
      label: "التخصص 2 (Lv.30–69)",
      keys: [
        { key: "A", tone: "green", img: "assets/skills/lucky_seven.png", ar: "لاكي سيفن (الضربة الأساسية)", kr: "럭키 세븐" },
        { key: "Shift", tone: "blue", img: "assets/skills/haste.png", ar: "سرعة الجري والنط (Haste)", kr: "헤이스트" },
        { key: "PgUp", tone: "purple", img: "assets/skills/claw_booster.png", ar: "بوستر سرعة الرمي", kr: "자벨린 부스터" },
        { key: "D", tone: "blue", img: "assets/skills/dark_sight.png", ar: "الاختفاء", kr: "다크 사이트" },
        { key: "S", tone: "green", img: "assets/skills/drain.png", ar: "درين (امتصاص دم)", kr: "드레인" },
        { key: "Del", tone: "purple", img: "assets/items/potion_orange.png", ar: "بوشن دم (HP)", kr: "소비 탭" },
        { key: "End", tone: "purple", img: "assets/items/potion_mana_elixir.png", ar: "بوشن مانا (MP)", kr: "소비 탭" }
      ]
    },
    job3: {
      label: "التخصص 3 (Lv.70–119)",
      keys: [
        { key: "A", tone: "green", img: "assets/skills/lucky_seven.png", ar: "لاكي سيفن (هدف واحد)", kr: "럭키 세븐" },
        { key: "S", tone: "green", img: "assets/skills/avenger.png", ar: "أفينجر (ضرب جماعي)", kr: "어벤져" },
        { key: "C", tone: "blue", img: "assets/skills/flash_jump.png", ar: "القفزة الطائرة (Flash Jump)", kr: "플래시 점프" },
        { key: "Shift", tone: "blue", img: "assets/skills/haste.png", ar: "سرعة الجري والنط", kr: "헤이스트" },
        { key: "Home", tone: "purple", img: "assets/skills/shadow_partner.png", ar: "التوأم الخفي (مضاعفة الضرب)", kr: "쉐도우 파트너" },
        { key: "PgUp", tone: "purple", img: "assets/skills/claw_booster.png", ar: "بوستر سرعة الرمي", kr: "자벨린 부스터" },
        { key: "Del", tone: "purple", img: "assets/items/potion_white.png", ar: "بوشن دم (HP)", kr: "소비 탭" },
        { key: "End", tone: "purple", img: "assets/items/potion_mana_elixir.png", ar: "بوشن مانا (MP)", kr: "소비 탭" }
      ]
    },
    job4: {
      label: "التخصص 4 (Lv.120+)",
      keys: [
        { key: "A", tone: "green", img: "assets/skills/triple_throw.png", ar: "تريبل ثرو (3 نجمات!)", kr: "트리플 스로우" },
        { key: "S", tone: "green", img: "assets/skills/avenger.png", ar: "أفينجر (جماعي)", kr: "어벤져" },
        { key: "C", tone: "blue", img: "assets/skills/flash_jump.png", ar: "القفزة الطائرة", kr: "플래시 점프" },
        { key: "Shift", tone: "blue", img: "assets/skills/haste.png", ar: "سرعة الجري والنط", kr: "헤이스트" },
        { key: "Home", tone: "purple", img: "assets/skills/shadow_partner.png", ar: "التوأم الخفي", kr: "쉐도우 파트너" },
        { key: "PgUp", tone: "purple", img: "assets/skills/claw_booster.png", ar: "بوستر سرعة الرمي", kr: "자벨린 부스터" },
        { key: "PgDn", tone: "purple", img: "assets/skills/maple_warrior.png", ar: "مابل واريور (بوف)", kr: "메이플 용사" },
        { key: "Del", tone: "purple", img: "assets/items/potion_elixir.png", ar: "إلكسير (دم + مانا)", kr: "파워 엘릭서" }
      ]
    }
  };

  const MARKET_GLOSSARY = [
    { kr: "팝니다", ar: "ببيع (Sell)", note: "لما تشوفها في الشات يعني صاحب الرسالة بيعرض حاجة للبيع" },
    { kr: "삽니다", ar: "بشتري (Buy)", note: "يعني اللاعب عايز يشتري الحاجة دي" },
    { kr: "시세", ar: "سعر السوق العادل", note: "دايماً شيك على السعر قبل ما تشتري عشان محدش يغلّي عليك" },
    { kr: "흥정", ar: "فصال / تفاوض في السعر", note: "لو حابب تعرض سعر أقل شوية بأدب" },
    { kr: "교환", ar: "تبديل آيتم بآيتم", note: "راجع القطعة كويس قبل ما تضغط موافق" },
    { kr: "직거래", ar: "تسليم يد بيد", note: "بتتقابل مع اللاعب في نفس القناة والخريطة للتبادل" }
  ];

  return {
    TABS,
    KOREAN_MESSAGES,
    RECHARGE_RULES,
    CHANNEL_STEPS,
    KEYBOARD_PRESETS,
    MARKET_GLOSSARY
  };
})();
