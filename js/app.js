(() => {
  "use strict";

  const STORAGE_UI_KEY = "nl_ml20_ui_v4";
  const ASSET_VER = "hd9";

  function assetSrc(src) {
    if (!src || typeof src !== "string") return "";
    if (!src.startsWith("assets/") || src.includes("?")) return src;
    return `${src}?v=${ASSET_VER}`;
  }

  const META_20 = window.NL_META_20 || [];
  const BEGINNER = window.NL_BEGINNER_GUIDE || {};
  const ALL_JOBS = window.NL_ALL_JOBS || { quests: [] };
  const PROMPTS = window.NL_PROMPTS || null;
  const STAGES = window.NL_STAGES || [];
  const TRAVEL_ATLAS = window.NL_TRAVEL_ATLAS || [];
  const GEAR_DATA = window.NL_GEAR_DATA || {};
  const TOOLS_DATA = window.NL_TOOLS_DATA || {};
  const LEVEL_GUIDE = window.NL_LEVEL_GUIDE || null;
  const ONBOARDING = window.NL_ONBOARDING || { STEPS: [], SAMPLE_KOREAN_NAMES: [] };
  const QUICK_HELP = window.NL_QUICK_HELP || null;
  const ACTIVE_EVENTS_FALLBACK = window.NL_ACTIVE_EVENTS || (window.NL_ACTIVE_EVENT ? [window.NL_ACTIVE_EVENT] : []);
  let eventTimerHandle = null;
  let activeModalEventId = "";
  let lastActiveEventSig = "";

  function getActiveEvents() {
    const rawList = Array.isArray(window.NL_ACTIVE_EVENTS)
      ? window.NL_ACTIVE_EVENTS
      : window.NL_ACTIVE_EVENT
      ? [window.NL_ACTIVE_EVENT]
      : ACTIVE_EVENTS_FALLBACK;
    const now = Date.now();
    return rawList.filter((ev) => {
      if (!ev || !ev.endsAtIso) return false;
      const endMs = Date.parse(ev.endsAtIso);
      return !Number.isNaN(endMs) && now < endMs;
    });
  }

  function getActiveEventById(id) {
    const list = getActiveEvents();
    if (!list.length) return null;
    if (id) {
      const found = list.find((ev) => ev.id === id);
      if (found) return found;
    }
    return list[0];
  }

  function getActiveEvent() {
    return getActiveEventById(activeModalEventId);
  }

  function formatCountdownAr(msLeft) {
    const totalSec = Math.max(0, Math.floor(msLeft / 1000));
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    if (days > 0) {
      return `${days} يوم · ${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    }
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }

  function closeEventModal() {
    const modal = document.getElementById("eventModal");
    if (!modal) return;
    modal.hidden = true;
    activeModalEventId = "";
    document.body.style.overflow = "";
  }

  function renderEventModalSwitcher(activeList, currentId) {
    if (!activeList || activeList.length <= 1) return "";
    return `
      <div class="event-modal-switcher" role="tablist" aria-label="التبديل بين الإيفنتات الحالية">
        ${activeList
          .map(
            (item) => `
          <button type="button" class="event-switch-pill ${item.theme === "golden" ? "is-golden" : ""} ${item.id === currentId ? "active" : ""}" data-switch-event-id="${esc(item.id)}">
            ${esc(item.icon || "🎁")} ${esc(item.shortBadgeAr || item.titleKr)}
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function buildWinterEventModalHtml(ev, curLvl, msLeft, switcherHtml) {
    const perksHtml = (ev.dailyPerks || [])
      .map(
        (p) => `
      <div class="event-perk-card">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
          <img src="${esc(p.img)}" alt="${esc(p.titleAr)}" class="pixel-art" style="width:42px;height:42px;object-fit:contain;" />
          <div>
            <strong style="display:block;color:#fef08a;font-size:0.9rem;">${esc(p.titleAr)}</strong>
            <span class="kr-tag" style="font-size:0.74rem;">${esc(p.kr)}</span>
          </div>
        </div>
        <p style="margin:0;font-size:0.82rem;color:#cbd5e1;line-height:1.55;">${esc(p.howAr)}</p>
      </div>
    `
      )
      .join("");

    const questsHtml = (ev.couponQuests || [])
      .map((q) => {
        const unlocked = curLvl >= q.minLvl;
        return `
          <div class="event-quest-row ${unlocked ? "is-unlocked" : ""}">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <span class="screen-num-pill">${unlocked ? `✅ متاح لـ Lv.${curLvl}` : `🔒 يفتح Lv.${q.minLvl}`}</span>
              <strong style="color:#ffffff;font-size:0.9rem;">${esc(q.count)}× كوبون 2x</strong>
              <span class="kr-tag">${esc(q.questKr)}</span>
            </div>
            <div style="font-size:0.83rem;color:${unlocked ? "#d1fae5" : "#cbd5e1"};margin-top:4px;">
              <strong>NPC:</strong> ${esc(q.npcKr)} — ${esc(q.ar)}
            </div>
            ${q.whereAr ? `<div style="font-size:0.79rem;color:#93c5fd;margin-top:3px;">📍 ${esc(q.whereAr)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const deadlinesHtml = (ev.deadlines || [])
      .map(
        (d) => `
      <div class="event-deadline-card">
        <strong>${esc(d.badge)}</strong>
        <span class="event-deadline-date">${esc(d.dateAr)}</span>
        <p>${esc(d.itemsAr)}</p>
      </div>
    `
      )
      .join("");

    const routineHtml = (ev.routine2h || [])
      .map(
        (r) => `
      <div class="event-inline-step-row">
        <span class="event-inline-step-num">${esc(r.step)}</span>
        <div class="event-inline-step-body">
          <strong style="color:#fef08a;display:block;margin-bottom:3px;">${esc(r.titleAr)}</strong>
          <p>${esc(r.bodyAr)}</p>
        </div>
      </div>
    `
      )
      .join("");

    const oddsRowsHtml = (ev.shoulderOdds || [])
      .map(
        (o) => `
      <tr>
        <td><strong>${esc(o.hits)}</strong></td>
        <td style="font-family:'JetBrains Mono',monospace;color:#fde68a;">${esc(o.chance)}</td>
        <td style="color:#a7f3d0;">${esc(o.dexRange)}</td>
      </tr>
    `
      )
      .join("");

    const mistakesHtml = (ev.commonMistakes || []).map((m) => `<li>🚫 ${esc(m)}</li>`).join("");

    return `
      <div class="event-modal-box">
        ${switcherHtml}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
          <span class="event-timer-pill">⏳ باقي على انتهاء الإيفنت: <strong id="eventModalCountdownText">${esc(formatCountdownAr(msLeft))}</strong></span>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <a href="${esc(ev.officialUrl)}" target="_blank" rel="noopener" class="smart-mini-btn" style="text-decoration:none;">🔗 إعلان MapleLand الرسمي</a>
            ${ev.strategyUrl ? `<a href="${esc(ev.strategyUrl)}" target="_blank" rel="noopener" class="smart-mini-btn" style="text-decoration:none;">📖 مقال الاستراتيجية (1144)</a>` : ""}
          </div>
        </div>

        <h4 style="margin:0 0 8px;color:#7dd3fc;">1️⃣ الدخول لـ 행복한 마을 ومواعيد الانتهاء الـ 3 المهمة:</h4>
        <div class="job-step-media-grid" style="margin:0 0 12px;">
          ${renderFigure(ev.bannerImg, ev.titleAr, ev.titleAr, ev.titleAr)}
          ${renderFigure(ev.happyvilleImg, "خريطة قرية الثلج والشتاء (행복한 마을) — روح لها من «루피» في أي مدينة!", ev.titleKr, ev.titleKr)}
        </div>

        <div class="callout callout-info" style="margin-bottom:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong>🚕 خطوة الدخول (لكل شخصية لوحدها!):</strong>
            ${renderCopyKrBtn("루피", "انسخ اسم 루피")}
          </div>
          <div>${esc(ev.howToGoAr)}</div>
        </div>

        ${deadlinesHtml ? `<div class="event-deadlines-grid" style="margin-bottom:14px;">${deadlinesHtml}</div>` : ""}

        <h4 style="margin:0 0 8px;color:#7dd3fc;">2️⃣ الروتين اليومي الذهبي (دورة الساعتين: ساعة 2x + كتّافة + 4 لفات 60%):</h4>
        ${routineHtml ? `<div class="event-inline-steps" style="margin-bottom:12px;">${routineHtml}</div>` : ""}
        <div class="event-perks-grid" style="margin-bottom:14px;">${perksHtml}</div>

        ${
          oddsRowsHtml
            ? `
          <h4 style="margin:0 0 8px;color:#fde68a;">3️⃣ استراتيجية تطوير الكتّافة 4 مرات (+5 ← +13 DEX بدون نقصان!):</h4>
          <p style="margin:0 0 8px;font-size:0.84rem;color:#cbd5e1;">كل لفة ناجحة بترفع الكتّافة <strong>+0~2</strong> ومستحيل تنقص لو فشلت — ودي احتمالات النجاح من الـ 4 لفات:</p>
          <table class="event-odds-table" style="margin-bottom:14px;">
            <thead><tr><th>النجاح من 4</th><th>الاحتمال</th><th>مدى DEX للكتّافة</th></tr></thead>
            <tbody>${oddsRowsHtml}</tbody>
          </table>
        `
            : ""
        }

        <h4 style="margin:0 0 8px;color:#fde68a;">4️⃣ جدول الـ 41 كوبون خبرة 2x (10 ساعات و15 دقيقة — استلمهم على مراحل!):</h4>
        <div class="callout callout-warn" style="margin-bottom:10px;">
          <strong>⏱️ إزاي تستعمل كوبون الـ 2x EXP صح:</strong>
          <div>${esc(ev.howToUseCouponAr)}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">${questsHtml}</div>

        ${
          mistakesHtml
            ? `
          <h4 style="margin:0 0 8px;color:#fca5a5;">5️⃣ أشهر 6 غلطات إياك تعملها في الإيفنت:</h4>
          <ul class="event-mistakes-list">${mistakesHtml}</ul>
        `
            : ""
        }
      </div>
    `;
  }

  function buildGoldenTempleModalHtml(ev, curLvl, msLeft, switcherHtml) {
    const plan = typeof ev.getInlinePlanForLevel === "function" ? ev.getInlinePlanForLevel(curLvl) : null;
    const ticketsHtml = (ev.dailyTickets || [])
      .map(
        (t) => `
      <div class="event-perk-card" style="border-color:rgba(245,158,11,0.42);">
        <strong style="display:block;color:#fef08a;font-size:0.9rem;margin-bottom:4px;">${esc(t.badge)}</strong>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px;">
          <span class="kr-tag">${esc(t.questKr)}</span>
          <span class="screen-num-pill">${esc(t.npcKr)}</span>
        </div>
        <div style="font-size:0.82rem;color:#6ee7b7;font-weight:800;margin-bottom:4px;">🎁 ${esc(t.rewardAr)}</div>
        <p style="margin:0;font-size:0.82rem;color:#cbd5e1;line-height:1.55;">${esc(t.howAr)}</p>
      </div>
    `
      )
      .join("");

    const dungeonsRowsHtml = (ev.dungeons || [])
      .map((d) => {
        const isMatch = plan && plan.roomKr === d.kr;
        return `
      <tr class="${isMatch ? "is-match" : ""}">
        <td><strong>${esc(d.npc)}</strong> <span class="kr-tag" style="font-size:0.72rem;">${esc(d.opt)}</span></td>
        <td><strong style="color:${isMatch ? "#6ee7b7" : "#fef08a"};">${esc(d.kr)}</strong> ${isMatch ? "✅ لفلك!" : ""}</td>
        <td><span class="kr-tag" style="font-size:0.74rem;">${esc(d.mobKr)}</span></td>
        <td><strong style="color:#fde68a;"><bdi dir="ltr">${esc((d.expPer30Min || 0).toLocaleString("en-US"))}</bdi></strong> / 30د<br/><span style="font-size:0.76rem;color:#cbd5e1;"><bdi dir="ltr">${esc((d.expPerHr || 0).toLocaleString("en-US"))} / hr</bdi> · بـ <bdi dir="ltr">2x: ${(d.expPerHr2x || 0).toLocaleString("en-US")}</bdi></span></td>
        <td>${esc(d.ar)}</td>
      </tr>
    `;
      })
      .join("");

    const galleryHtml = (ev.dialogGallery || [])
      .map((g) => renderFigure(g.src, g.caption, g.caption, g.caption))
      .join("");

    const mistakesHtml = (ev.commonMistakes || []).map((m) => `<li>🚫 ${esc(m)}</li>`).join("");

    return `
      <div class="event-modal-box">
        ${switcherHtml}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
          <span class="event-timer-pill">⏳ باقي على انتهاء المعبد الذهبي: <strong id="eventModalCountdownText">${esc(formatCountdownAr(msLeft))}</strong></span>
          <a href="${esc(ev.officialUrl)}" target="_blank" rel="noopener" class="smart-mini-btn" style="text-decoration:none;">🔗 إعلان MapleLand الرسمي</a>
        </div>

        <h4 style="margin:0 0 8px;color:#fde68a;">1️⃣ شكل إيفنت المعبد الذهبي (황금사원) وطريقة الدخول:</h4>
        <div class="job-step-media-grid" style="margin:0 0 12px;">
          ${renderFigure(ev.bannerImg, ev.titleAr, ev.titleAr, ev.titleAr)}
          ${renderFigure(ev.viewImg, "قرية المعبد الذهبي (황금사원) — الحارس «찬» واقف يمين جنب البوابة، واللمبة والمهام فوق شمال!", ev.titleKr, ev.titleKr)}
        </div>

        <div class="callout callout-info" style="margin-bottom:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <img src="assets/events/golden26_ticket_icon.png" alt="골든 티켓" class="pixel-art" style="width:30px;height:30px;object-fit:contain;" />
              <img src="assets/events/golden26_shard_icon.png" alt="골든 티켓의 조각" class="pixel-art" style="width:26px;height:26px;object-fit:contain;" />
              <img src="${esc(ev.alertIconImg)}" alt="퀘스트 알림이" class="pixel-art" style="width:24px;height:24px;object-fit:contain;" />
              <strong>الدخول سولو 100% من لفل 15+:</strong>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${renderCopyKrBtn("황금사원", "المعبد")}
              ${renderCopyKrBtn("카산드라", "카산드라")}
              ${renderCopyKrBtn("유스", "유스")}
            </div>
          </div>
          <div>${esc(ev.howToGoAr)}</div>
        </div>

        <div class="callout callout-tip" style="margin-bottom:14px;">
          <strong>${esc(ev.synergyComboAr)}</strong>
        </div>

        <h4 style="margin:0 0 8px;color:#fde68a;">2️⃣ إزاي تاخد تذكرتين ذهبيتين (골든 티켓) كل يوم:</h4>
        <div class="event-perks-grid" style="margin-bottom:14px;">${ticketsHtml}</div>

        <h4 style="margin:0 0 8px;color:#6ee7b7;">3️⃣ جدول الأوض السولو (اختار حسب لفلك الحالي Lv.${curLvl}):</h4>
        <div style="overflow-x:auto;margin-bottom:14px;">
          <table class="event-dungeon-table">
            <thead><tr><th>الـ NPC</th><th>اسم الأوضة الكوري</th><th>الوحش الرسمي</th><th>⚡ الخبرة / تذكرة (30د)</th><th>الاستخدام لحرامي النجوم</th></tr></thead>
            <tbody>${dungeonsRowsHtml}</tbody>
          </table>
        </div>

        <h4 style="margin:0 0 8px;color:#7dd3fc;">4️⃣ صور الحوارات الرسمية من اللعبة (طابق الشكل والكوري!):</h4>
        <div class="job-step-media-grid" style="margin:0 0 14px;">${galleryHtml}</div>

        <h4 style="margin:0 0 8px;color:#fca5a5;">5️⃣ أخطاء مهمة إياك تعملها في المعبد الذهبي:</h4>
        <ul class="event-mistakes-list">${mistakesHtml}</ul>
      </div>
    `;
  }

  function openEventModal(eventId) {
    const activeList = getActiveEvents();
    if (!activeList.length) return;
    const ev = getActiveEventById(eventId);
    if (!ev) return;

    const modal = document.getElementById("eventModal");
    const titleEl = document.getElementById("eventModalTitle");
    const subEl = document.getElementById("eventModalSubtitle");
    const bodyEl = document.getElementById("eventModalBody");
    if (!modal || !bodyEl) return;

    activeModalEventId = ev.id;
    const msLeft = Math.max(0, Date.parse(ev.endsAtIso) - Date.now());
    const curLvl = Number(state.myLevel) || 1;
    if (titleEl) titleEl.textContent = `${ev.icon || "🎁"} ${ev.titleAr}`;
    if (subEl) subEl.textContent = `${ev.titleKr} — ${ev.endTextAr}`;

    const switcherHtml = renderEventModalSwitcher(activeList, ev.id);
    bodyEl.innerHTML =
      ev.theme === "golden"
        ? buildGoldenTempleModalHtml(ev, curLvl, msLeft, switcherHtml)
        : buildWinterEventModalHtml(ev, curLvl, msLeft, switcherHtml);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderActiveEventBar() {
    const host = document.getElementById("activeEventHost");
    if (!host) return;
    if (state.view !== "journey") {
      host.innerHTML = "";
      return;
    }
    const activeList = getActiveEvents();
    lastActiveEventSig = activeList.map((e) => e.id).join("|");
    if (!activeList.length) {
      host.innerHTML = "";
      closeEventModal();
      return;
    }
    host.innerHTML = `
      <div class="event-compact-bar" role="region" aria-label="الإيفنتات الحالية">
        <span class="event-compact-label">🎁 إيفنتات شغالة الآن:</span>
        <div class="event-compact-pills">
          ${activeList
            .map((ev) => {
              const msLeft = Math.max(0, Date.parse(ev.endsAtIso) - Date.now());
              const isGolden = ev.theme === "golden";
              const shortLabel = isGolden ? "المعبد الذهبي" : "القرية السعيدة";
              return `
                <button type="button" ${ev.id === activeList[0].id ? 'id="openEventModalBtn"' : ""} class="event-compact-pill ${isGolden ? "is-golden" : ""}" data-event-strip="${esc(ev.id)}" data-open-event-id="${esc(ev.id)}" title="${esc(ev.titleAr)} — اضغط للتفاصيل">
                  <span>${esc(ev.icon || "🎁")} ${esc(shortLabel)}</span>
                  <span class="event-compact-timer">⏳ <strong ${ev.id === "winter-2026-happyville" ? 'id="eventCountdownText"' : ""} data-event-countdown="${esc(ev.id)}">${esc(formatCountdownAr(msLeft))}</strong></span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function startEventCountdownTimer() {
    if (eventTimerHandle) {
      clearInterval(eventTimerHandle);
      eventTimerHandle = null;
    }
    const activeList = getActiveEvents();
    if (!activeList.length) return;
    eventTimerHandle = setInterval(() => {
      const nowActive = getActiveEvents();
      const sig = nowActive.map((e) => e.id).join("|");
      if (sig !== lastActiveEventSig) {
        renderActiveEventBar();
        renderGoalCountdownBar();
        if (activeModalEventId && !nowActive.some((e) => e.id === activeModalEventId)) {
          if (nowActive.length) openEventModal(nowActive[0].id);
          else closeEventModal();
        }
        if (state.view === "journey") renderJourneyView();
        if (!nowActive.length) {
          clearInterval(eventTimerHandle);
          eventTimerHandle = null;
        }
        return;
      }
      nowActive.forEach((ev) => {
        const txt = formatCountdownAr(Math.max(0, Date.parse(ev.endsAtIso) - Date.now()));
        const barEl = document.querySelector(`[data-event-countdown="${ev.id}"]`);
        if (barEl) barEl.textContent = txt;
        if (activeModalEventId === ev.id) {
          const modalEl = document.getElementById("eventModalCountdownText");
          if (modalEl) modalEl.textContent = txt;
        }
      });
    }, 1000);
  }

  window.NL_REFRESH_EVENT = () => {
    renderActiveEventBar();
    renderGoalCountdownBar();
    startEventCountdownTimer();
    if (state.view === "journey") renderJourneyView();
  };

  const SUBTABS = [
    { id: "build", label: "📊 النقط والمهارات" },
    { id: "maps", label: "⚔️ أماكن التلفيل الفردي" },
    { id: "travel", label: "🗺️ الخريطة والطريق شاشة بشاشة" },
    { id: "gear", label: "🛡️ السلاح والنجوم للمرحلة" },
    { id: "job", label: "👑 مهمات التخصصات (1→4)" }
  ];

  const state = {
    view: "journey",
    chapterId: "ch-start",
    huntTab: "prep",
    refTab: "weapons",
    routeShowAll: false,
    inlineQuizQuery: "",
    myLevel: 1,
    myStep: "spot",
    myRouteId: "",
    myStationIdx: 0,
    myTownId: "",
    myJobId: "",
    myJobStepIdx: 0,
    quickHelpTab: "messages",
    quickHelpQuery: "",
    quickHelpJob: "",
    routeInTownByKey: {},
    qhTownId: "",
    activeJobId: "job-1",
    jobsShowAllSteps: false,
    taxiFromCity: "lith",
    onboardingIdx: 0,
    maxObStep: 0,
    completedRoutes: {},
    maxRouteStation: {},
    maxJobStep: {},
    nameIdea: "",
    nameStyle: "nightlord_cool",
    beginnerTab: "move",
    beginnerTownId: "kerning",
    stageIdx: 0,
    subtab: "build",
    travelQuery: "",
    gearDropTab: "hats",
    gearDropQuery: "",
    faqQuery: "",
    townQuery: ""
  };

  let wmUid = 0;
  let promptUid = 0;
  const promptRegistry = new Map();
  let currentBasePrompt = { title: "", subtitle: "", prompt: "" };

  function esc(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNum(n) {
    if (!Number.isFinite(n)) return "0";
    return Math.round(n).toLocaleString("en-US");
  }

  function renderAiBtn(promptSpec, label = "🤖 برومبت AI: اشرحلي الحتة دي بالتفصيل الممل", compact = false) {
    if (!PROMPTS || !promptSpec || !promptSpec.prompt) return "";
    promptUid += 1;
    const pid = `p_${promptUid}`;
    promptRegistry.set(pid, promptSpec);
    return `<button type="button" class="btn-ai-prompt ${compact ? "btn-ai-prompt-xs" : ""}" data-ai-prompt="${pid}">${esc(label)}</button>`;
  }

  async function copyTextToClipboard(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function applyPromptModifiers(basePrompt) {
    let out = basePrompt || "";
    const refsCheckbox = document.querySelector('.ai-mod-check[value="refs"]');
    if (refsCheckbox && !refsCheckbox.checked) {
      out = out.replace(/\n*🔗 مراجع الداتا الموثّقة[\s\S]*$/, "");
    }
    const modTexts = {
      beginner: "عاملني كإني مبتدئ تماماً وفسر كل اختصار أو مصطلح من الصفر.",
      korean: "اكتب كل الأسامي والأزرار والقوائم بالحروف الكوري + معناها بالمصري.",
      keys: "فصّل بالضبط كل زرار في الكيبورد أو نقرة بالماوس أعملها بالترتيب.",
      rescue: "ضيف في الآخر خطة إنقاذ واضحة: لو تهت أو غلطت أعمل إيه فوراً."
    };
    const checked = [...document.querySelectorAll(".ai-mod-check:checked")]
      .filter((cb) => cb.value !== "refs")
      .map((cb) => modTexts[cb.value])
      .filter(Boolean);
    if (!checked.length) return out;
    return `${out}\n\n⚙️ تعليمات إضافية:\n${checked.map((line) => `- ${line}`).join("\n")}`;
  }

  function getCurrentLivePromptSnapshot() {
    const lvl = getEffectiveCurrentLevel();
    const ch = LEVEL_GUIDE?.getChapterById ? LEVEL_GUIDE.getChapterById(state.chapterId) : null;
    const plan = LEVEL_GUIDE?.getPlanForExactLevel ? LEVEL_GUIDE.getPlanForExactLevel(lvl) : null;
    const br = plan?.bracket || null;
    const bm = plan?.buyMilestone || null;
    return {
      lvl,
      chapterTitle: ch?.shortLabel || "",
      spotTitleAr: br?.spotTitleAr || "",
      spotKr: br?.spotKr || "",
      skillLine: plan?.skill ? `${plan.skill.krName} (${plan.skill.arName}) — ${plan.skill.actionNow}` : "",
      statLine: plan?.stats ? `${plan.stats.headline} | ${plan.stats.dexTarget}` : "",
      buyLine: bm ? `${bm.titleAr} (${bm.kr})` : ""
    };
  }

  async function openAiPromptModal(promptSpec, openCustom = false) {
    const modal = document.getElementById("aiPromptModal");
    const ttl = document.getElementById("aiPromptTitle");
    const sub = document.getElementById("aiPromptSubtitle");
    const ta = document.getElementById("aiPromptTextarea");
    const toast = document.getElementById("aiCopyToast");
    const customDetails = document.getElementById("aiCustomBuilderDetails");
    if (!modal || !ta) return;

    currentBasePrompt = promptSpec || { title: "صانع برومبتات AI", subtitle: "", prompt: "" };
    if (ttl) ttl.textContent = `🤖 ${currentBasePrompt.title || "برومبت AI جاهز للشرح الممل"}`;
    if (sub) sub.textContent = currentBasePrompt.subtitle || "";
    const finalPrompt = applyPromptModifiers(currentBasePrompt.prompt || "");
    ta.value = finalPrompt;
    if (customDetails) customDetails.open = Boolean(openCustom);
    modal.hidden = false;

    const copied = finalPrompt ? await copyTextToClipboard(finalPrompt) : false;
    if (toast) {
      toast.textContent = copied
        ? "✅ اتنسخ البرومبت تلقائياً! افتح ChatGPT أو Gemini أو Claude واعمل Paste فوراً."
        : "📋 البرومبت جاهز تحت — اضغط «نسخ البرومبت» واعمِل Paste في أي AI.";
    }
  }

  function closeAiPromptModal() {
    const modal = document.getElementById("aiPromptModal");
    if (modal) modal.hidden = true;
  }

  function loadStorage() {
    try {
      const savedUi = JSON.parse(localStorage.getItem(STORAGE_UI_KEY) || "{}");
      if (savedUi && typeof savedUi === "object") {
        if (["journey", "gear", "travel"].includes(savedUi.view)) {
          state.view = savedUi.view;
        }
        if (savedUi.chapterId && LEVEL_GUIDE?.JOURNEY_CHAPTERS?.some((c) => c.id === savedUi.chapterId)) {
          state.chapterId = savedUi.chapterId;
        }
        if (["prep", "route", "spot"].includes(savedUi.huntTab)) {
          state.huntTab = savedUi.huntTab;
        }
        if (["weapons", "cities", "controls"].includes(savedUi.refTab)) {
          state.refTab = savedUi.refTab;
        }
        if (["lith", "kerning", "henesys", "ellinia", "perion"].includes(savedUi.taxiFromCity)) {
          state.taxiFromCity = savedUi.taxiFromCity;
        }
        if (Number.isInteger(savedUi.myLevel) && savedUi.myLevel >= 0 && savedUi.myLevel <= 136) {
          state.myLevel = savedUi.myLevel;
        }
        if (Number.isInteger(savedUi.onboardingIdx) && savedUi.onboardingIdx >= 0 && savedUi.onboardingIdx < (ONBOARDING.STEPS?.length || 9)) {
          state.onboardingIdx = savedUi.onboardingIdx;
        }
        if (Number.isInteger(savedUi.myJobStepIdx) && savedUi.myJobStepIdx >= 0) {
          state.myJobStepIdx = savedUi.myJobStepIdx;
        }
        if (Number.isInteger(savedUi.maxObStep) && savedUi.maxObStep >= 0) {
          state.maxObStep = savedUi.maxObStep;
        }
        if (savedUi.completedRoutes && typeof savedUi.completedRoutes === "object") {
          state.completedRoutes = savedUi.completedRoutes;
        }
        if (savedUi.maxRouteStation && typeof savedUi.maxRouteStation === "object") {
          state.maxRouteStation = savedUi.maxRouteStation;
        }
        if (savedUi.maxJobStep && typeof savedUi.maxJobStep === "object") {
          state.maxJobStep = savedUi.maxJobStep;
        }
        if (["move", "ui", "taxis", "towns", "dict", "faq"].includes(savedUi.beginnerTab)) {
          state.beginnerTab = savedUi.beginnerTab;
        }
        if (Number.isInteger(savedUi.stageIdx) && savedUi.stageIdx >= 0 && savedUi.stageIdx < STAGES.length) {
          state.stageIdx = savedUi.stageIdx;
        }
      }
    } catch (_) {}
  }

  function saveUiState() {
    try {
      localStorage.setItem(
        STORAGE_UI_KEY,
        JSON.stringify({
          view: state.view,
          chapterId: state.chapterId,
          huntTab: state.huntTab,
          refTab: state.refTab,
          myLevel: state.myLevel,
          onboardingIdx: state.onboardingIdx,
          maxObStep: state.maxObStep,
          completedRoutes: state.completedRoutes,
          maxRouteStation: state.maxRouteStation,
          maxJobStep: state.maxJobStep,
          myJobStepIdx: state.myJobStepIdx,
          taxiFromCity: state.taxiFromCity,
          beginnerTab: state.beginnerTab,
          stageIdx: state.stageIdx
        })
      );
    } catch (_) {}
  }

  function cleanKrLabel(val) {
    if (!val) return "";
    return String(val)
      .replace(/\s*\([A-Za-z0-9\s,&'→\-.:/+]+\)/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function detectCityArrival(krStr) {
    if (!krStr) return null;
    const s = String(krStr);
    const rules = [
      { key: "오르비스 정거장", ar: "مطار مدينة السحاب أورابيس" },
      { key: "세 개의 문", ar: "معبد الزمن — بوابة الأبواب الثلاثة" },
      { key: "트렌드 존 메트로폴리스", ar: "مدينة ماليزيا الحديثة" },
      { key: "캄풍 마을", ar: "قرية ماليزيا الريفية كامبونج" },
      { key: "커닝시티", ar: "مدينة الحرامية كيرنينج سيتي", avoid: ["공사장"] },
      { key: "헤네시스", ar: "مدينة هينيسيس", avoid: ["사냥터", "동쪽"] },
      { key: "엘리니아", ar: "مدينة السحرة إلينيا" },
      { key: "페리온", ar: "مدينة المحاربين بيري온" },
      { key: "리스항구", ar: "مدينة ميناء ليث هاربر" },
      { key: "오르비스", ar: "مدينة السحاب أورابيس", avoid: ["오르비스 탑", "오르비스행"] },
      { key: "아리안트", ar: "مدينة الصحراء أريانت", avoid: ["입구", "티켓", "북쪽"] },
      { key: "루디브리엄", ar: "مدينة الألعاب لوديبريوم", avoid: ["시간의", "테라스", "티켓", "에오스"] },
      { key: "마가티아", ar: "مدينة العلم ماجاتيا", avoid: ["연구소", "201", "C-2"] },
      { key: "엘나스", ar: "مدينة الثلج إيل ناس", avoid: ["얼음골짜기"] },
      { key: "백초마을", ar: "قرية الأعشاب بيكتشو" },
      { key: "아쿠아리움", ar: "مدينة البحر أكواريوم" },
      { key: "리프레", ar: "مدينة الغابة ليفري", avoid: ["서쪽", "정거장", "티켓"] },
      { key: "암허스트", ar: "قرية أمهيرست على الجزيرة", avoid: ["동쪽"] },
      { key: "사우스페리", ar: "ميناء ساوث بيري" }
    ];
    for (const r of rules) {
      if (!s.includes(r.key)) continue;
      if (r.avoid && r.avoid.some((bad) => s.includes(bad))) continue;
      return { ar: r.ar, kr: r.key };
    }
    return null;
  }

  function renderCityArrivalBanner(cityObj) {
    if (!cityObj) return "";
    return `
      <div class="city-arrival-banner">
        <div class="city-arrival-head">
          <span>🏙️🎉 إنت وصلت لـ ${esc(cityObj.ar)}!</span>
          <span class="city-arrival-kr">${esc(cityObj.kr)}</span>
        </div>
        <div class="city-arrival-sub">بص فوق على الشمال في اللعبة — أول ما تشوف الكلمة الكوري «${esc(cityObj.kr)}» يبقى إنت وصلت المدينة الصح بسلام!</div>
      </div>
    `;
  }

  function renderFigure(src, caption, alt = "", title = "", extraClass = "", lazy = false) {
    if (!src) return "";
    const resolvedSrc = assetSrc(src);
    const cls = typeof extraClass === "string" && extraClass.trim() ? ` ${esc(extraClass.trim())}` : "";
    const lazyAttr = lazy ? ' loading="lazy" decoding="async"' : "";
    return `
      <figure class="zoomable-figure${cls}" data-src="${esc(resolvedSrc)}" data-title="${esc(title || caption || alt)}" data-caption="${esc(caption)}">
        <img src="${esc(resolvedSrc)}" alt="${esc(alt || caption)}"${lazyAttr} />
        ${
          caption
            ? `<figcaption><span class="zoom-pill">🔍 تكبير الصورة</span><span>${esc(caption)}</span></figcaption>`
            : `<figcaption><span class="zoom-pill">🔍 تكبير الصورة</span></figcaption>`
        }
      </figure>
    `;
  }

  function buildWorldMapSvgOverlay(wm, idPrefix) {
    const W = wm.width || 640;
    const H = wm.height || 470;
    const paths = wm.paths || [];
    const nodes = wm.nodes || [];

    const defsHtml = paths
      .map((p, idx) => {
        const c = p.color || "#f59e0b";
        return `
          <marker id="wm-arrow-${idPrefix}-${idx}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${esc(c)}" stroke="#090c14" stroke-width="1.2" />
          </marker>
        `;
      })
      .join("");

    const linesHtml = paths
      .map((p, idx) => {
        const pts = (p.points || []).map((pt) => `${pt[0]},${pt[1]}`).join(" ");
        const c = p.color || "#f59e0b";
        const dash = p.dashed ? 'stroke-dasharray="7 5"' : "";
        return `
          <polyline points="${pts}" fill="none" stroke="rgba(6, 9, 19, 0.9)" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" ${dash} />
          <polyline points="${pts}" fill="none" stroke="${esc(c)}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" ${dash} marker-end="url(#wm-arrow-${idPrefix}-${idx})" />
        `;
      })
      .join("");

    const nodesHtml = nodes
      .map((n) => {
        const c = n.color || "#f59e0b";
        const label = `${n.num}. ${n.kr}`;
        const pillW = Math.min(220, Math.max(82, label.length * 8.6 + 20));
        const pillH = 22;
        const rawCx = n.x + (n.dx || 0);
        const rawCy = n.y + (n.dy !== undefined ? n.dy : -26);
        const rx = Math.max(6, Math.min(W - pillW - 6, rawCx - pillW / 2));
        const ry = Math.max(6, Math.min(H - pillH - 6, rawCy - pillH / 2));
        const lx = rx + pillW / 2;
        const ly = ry + pillH / 2;

        return `
          <line x1="${n.x}" y1="${n.y}" x2="${lx}" y2="${ly}" stroke="${esc(c)}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.85" />
          <circle cx="${n.x}" cy="${n.y}" r="12" fill="rgba(9,12,20,0.85)" stroke="${esc(c)}" stroke-width="2.5" />
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#ffffff" font-family="Cairo, sans-serif" font-size="11.5" font-weight="900">${esc(n.num)}</text>
          <rect x="${rx}" y="${ry}" width="${pillW}" height="${pillH}" rx="6" fill="rgba(9, 12, 20, 0.92)" stroke="${esc(c)}" stroke-width="1.6" />
          <text x="${lx}" y="${ry + 15}" text-anchor="middle" fill="#fde68a" font-family="Cairo, sans-serif" font-size="11" font-weight="800">${esc(label)}</text>
        `;
      })
      .join("");

    return `
      <svg class="wm-overlay-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>${defsHtml}</defs>
        ${linesHtml}
        ${nodesHtml}
      </svg>
    `;
  }

  function renderAnnotatedWorldMap(wm, lazy = false) {
    wmUid += 1;
    const uid = wmUid;
    const svgHtml = buildWorldMapSvgOverlay(wm, uid);
    const lazyAttr = lazy ? ' loading="lazy" decoding="async"' : "";
    const legendHtml = (wm.nodes || [])
      .map(
        (n) => `
      <div class="wm-legend-item">
        <span class="wm-node-dot" style="background:${esc(n.color || "#f59e0b")};">${esc(n.num)}</span>
        <div class="wm-legend-text">
          <span class="wm-kr-big">${esc(n.kr)}</span>
          <span class="wm-sub">${esc(n.en)}</span>
        </div>
      </div>
    `
      )
      .join("");

    return `
      <div class="wm-annotated-card">
        <div class="wm-annotated-head">
          <div>
            <h3>🗺️ ${esc(wm.title)}</h3>
            ${wm.subtitle ? `<p style="margin:2px 0 0;font-size:0.86rem;color:var(--text-muted);">${esc(wm.subtitle)}</p>` : ""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <span class="map-badge badge-primary">اضغط على الخريطة للتكبير بالأسهم</span>
            ${PROMPTS ? renderAiBtn(PROMPTS.forWorldMap(wm), "🤖 برومبت قراءة الخريطة بالـ AI", true) : ""}
          </div>
        </div>
        <div class="wm-canvas-wrap" style="aspect-ratio:${esc(wm.width || 640)} / ${esc(wm.height || 470)};" data-wm-title="${esc(wm.title)}" data-wm-sub="${esc(wm.subtitle || "")}">
          <img src="${esc(assetSrc(wm.image))}" alt="${esc(wm.title)}" width="${esc(wm.width || 640)}" height="${esc(wm.height || 470)}"${lazyAttr} />
          ${svgHtml}
          <span class="wm-zoom-hint">🔍 تكبير الخريطة والخطوط</span>
        </div>
        <div class="wm-legend-grid">${legendHtml}</div>
      </div>
    `;
  }

  function buildMinimapPortalSvg(p) {
    if (!p || !p.w || !p.h) return "";
    const W = p.w;
    const H = p.h;

    if (Array.isArray(p.pins) && p.pins.length) {
      const palette = {
        potion: { ring: "#10b981", bg: "rgba(5, 150, 105, 0.96)", stroke: "#a7f3d0", label: "🧪 بوشن" },
        weapon: { ring: "#f59e0b", bg: "rgba(180, 83, 9, 0.96)", stroke: "#fde68a", label: "🗡️ أسلحة" },
        taxi: { ring: "#38bdf8", bg: "rgba(2, 132, 199, 0.96)", stroke: "#bae6fd", label: "🚕 تاكسي" },
        market: { ring: "#2dd4bf", bg: "rgba(15, 118, 110, 0.96)", stroke: "#99f6e4", label: "🧪🗡️ بوشن+أسلحة" }
      };
      const minDim = Math.min(W, H);
      const rOuter = Math.max(4.5, Math.min(8.2, minDim * 0.095));
      const rInner = Math.max(1.9, rOuter * 0.36);
      const sw = Math.max(1.1, rOuter * 0.22);
      const fontSize = Math.max(6.2, Math.min(8.8, W * 0.029));
      const boxH = fontSize + 5.2;

      const pinSvgs = p.pins
        .map((pin) => {
          const pal = palette[pin.type] || palette.taxi;
          const lbl = pin.shortLabel || pal.label;
          const x = Math.max(3, Math.min(W - 3, pin.x));
          const y = Math.max(3, Math.min(H - 3, pin.y));
          const arrowAbove = pin.pos === "bottom" ? false : pin.pos === "top" ? true : y - rOuter - boxH - 4 > 2;
          const boxW = Math.min(W * 0.44, Math.max(34, lbl.length * fontSize * 0.56 + 10));
          const bx = Math.max(2, Math.min(W - boxW - 2, x - boxW / 2));
          const by = arrowAbove
            ? Math.max(2, y - rOuter - boxH - 5)
            : Math.min(H - boxH - 2, y + rOuter + 5);
          const arrowPts = arrowAbove
            ? `${x},${y - rOuter - 0.8} ${x - 3.6},${y - rOuter - 5.2} ${x + 3.6},${y - rOuter - 5.2}`
            : `${x},${y + rOuter + 0.8} ${x - 3.6},${y + rOuter + 5.2} ${x + 3.6},${y + rOuter + 5.2}`;
          return `
            <g class="city-pin-group city-pin-${esc(pin.type || "taxi")}">
              <circle cx="${x}" cy="${y}" r="${(rOuter * 1.45).toFixed(1)}" fill="rgba(15,23,42,0.28)" stroke="${pal.stroke}" stroke-width="${(sw * 0.72).toFixed(2)}" stroke-dasharray="2.2 1.6" />
              <circle cx="${x}" cy="${y}" r="${rOuter.toFixed(1)}" fill="none" stroke="${pal.ring}" stroke-width="${sw.toFixed(2)}" />
              <circle cx="${x}" cy="${y}" r="${rInner.toFixed(1)}" fill="${pal.stroke}" stroke="#0f172a" stroke-width="${(sw * 0.45).toFixed(2)}" />
              <polygon points="${arrowPts}" fill="${pal.ring}" stroke="#0f172a" stroke-width="0.6" />
              <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="3.2" fill="${pal.bg}" stroke="${pal.stroke}" stroke-width="0.85" />
              <text x="${(bx + boxW / 2).toFixed(1)}" y="${(by + boxH - 3.4).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-family="Cairo, sans-serif" font-size="${fontSize.toFixed(1)}" font-weight="900">${esc(lbl)}</text>
            </g>
          `;
        })
        .join("");

      return `<svg class="wm-overlay-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${pinSvgs}</svg>`;
    }

    const x = p.x;
    const y = p.y;
    const minDim = Math.min(W, H);
    const rOuter = Math.max(5.5, Math.min(9.5, minDim * 0.11));
    const rInner = Math.max(2.2, rOuter * 0.36);
    const cross = rOuter + Math.max(3.5, rOuter * 0.45);
    const sw = Math.max(1.2, rOuter * 0.22);
    const arrowAbove = y - rOuter - 9 > 6;
    const arrowPts = arrowAbove
      ? `${x},${y - rOuter - 1.5} ${x - 4.8},${y - rOuter - 9} ${x + 4.8},${y - rOuter - 9}`
      : `${x},${y + rOuter + 1.5} ${x - 4.8},${y + rOuter + 9} ${x + 4.8},${y + rOuter + 9}`;
    const boxW = Math.min(40, Math.max(26, W * 0.16));
    const boxH = 12;
    const bx = Math.max(2, Math.min(W - boxW - 2, x - boxW / 2));
    const by = arrowAbove ? Math.max(2, y - rOuter - 21) : Math.min(H - boxH - 2, y + rOuter + 10);

    return `
      <svg class="wm-overlay-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <circle cx="${x}" cy="${y}" r="${(rOuter * 1.48).toFixed(1)}" fill="rgba(239, 68, 68, 0.18)" stroke="#fde047" stroke-width="${(sw * 0.85).toFixed(2)}" stroke-dasharray="2.5 1.8" />
        <circle cx="${x}" cy="${y}" r="${rOuter.toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="${sw.toFixed(2)}" />
        <circle cx="${x}" cy="${y}" r="${rInner.toFixed(1)}" fill="rgba(254, 240, 138, 0.45)" stroke="#991b1b" stroke-width="${(sw * 0.6).toFixed(2)}" />
        <line x1="${x - cross}" y1="${y}" x2="${x + cross}" y2="${y}" stroke="#ffffff" stroke-width="${(sw * 0.58).toFixed(2)}" opacity="0.92" />
        <line x1="${x}" y1="${y - cross}" x2="${x}" y2="${y + cross}" stroke="#ffffff" stroke-width="${(sw * 0.58).toFixed(2)}" opacity="0.92" />
        <polygon points="${arrowPts}" fill="#fef08a" stroke="#b91c1c" stroke-width="0.9" />
        <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH}" rx="3.5" fill="rgba(185, 28, 28, 0.94)" stroke="#fef08a" stroke-width="0.9" />
        <text x="${(bx + boxW / 2).toFixed(1)}" y="${(by + 9.0).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-family="Cairo, sans-serif" font-size="7.4" font-weight="900">هنا 🎯</text>
      </svg>
    `;
  }

  function renderMiniMapThumb(src, prefixLabel, kr, en, portalObj, lazy = false) {
    if (!src) return "";
    const resolvedSrc = assetSrc(src);
    const portalSvg = buildMinimapPortalSvg(portalObj);
    const hasMultiPins = Array.isArray(portalObj?.pins) && portalObj.pins.length > 0;
    const noteText = portalObj && portalObj.label ? portalObj.label : "";
    const capText = noteText ? `${kr} · علامات الخريطة: ${noteText}` : `${kr} — اضغط للتكبير`;
    const lazyAttr = lazy ? ' loading="lazy" decoding="async"' : "";
    const legendHtml = hasMultiPins
      ? `<div class="city-pins-legend" aria-label="دليل العلامات على الخريطة">
          <span class="pin-leg is-potion">🟢 🧪 بيّاع البوشن</span>
          <span class="pin-leg is-weapon">🟠 🗡️ بيّاع الأسلحة</span>
          <span class="pin-leg is-taxi">🔵 🚕 التاكسي / المواصلات</span>
        </div>`
      : "";
    return `
      <div class="mini-map-thumb" data-src="${esc(resolvedSrc)}" data-title="${esc(prefixLabel)}: ${esc(kr)}" data-caption="${esc(capText)}">
        <div class="mini-map-canvas">
          <img src="${esc(resolvedSrc)}" alt="${esc(en || kr)}"${lazyAttr} />
          ${portalSvg}
        </div>
        <span>${esc(prefixLabel)}: ${esc(kr)} 🔍</span>
        ${legendHtml}
        ${noteText ? `<span class="portal-target-note">🎯 ${esc(noteText)}</span>` : ""}
      </div>
    `;
  }

  function renderCopyKrBtn(krText, label = "انسخ الكوري") {
    if (!krText) return "";
    return `<button type="button" class="btn-copy-kr" data-copy-kr="${esc(krText)}" title="اضغط لنسخ الكلمة الكورية وبعدين اعمل Ctrl+V في اللعبة">📋 ${esc(label)}: <span>${esc(krText)}</span></button>`;
  }

  function renderPriorityBadge(priority) {
    const map = {
      must: { cls: "is-must", label: "🔴 مهم جداً" },
      free: { cls: "is-free", label: "🎁 مجاني (كويست / دوجو)" },
      recommended: { cls: "is-recommended", label: "🟡 مفيد (لو سعره حنين)" },
      optional: { cls: "is-optional", label: "⚪ اختياري (استنى لو غالي)" }
    };
    const info = map[priority];
    if (!info) return "";
    return `<span class="buy-prio-badge ${info.cls}">${info.label}</span>`;
  }

  function renderReturnScrollStrip(contextMode = "spot") {
    const title =
      contextMode === "route"
        ? "📜 اختصار الرجوع السريع للمدينة: اشترِ واستعمل «마을 귀환 주문서»!"
        : "📜 خلّصت نجومك أو بوشناتك أو وصلت لفل النقل؟ ارجع أقرب مدينة في ثانية بـ «마을 귀환 주문서»!";
    return `
      <div class="return-scroll-strip">
        <div class="rs-icon-col">
          <img src="${esc(assetSrc("assets/items/return_scroll.png"))}" alt="마을 귀환 주문서" class="rs-item-icon" />
        </div>
        <div class="rs-copy-col">
          <h4 class="rs-title">${esc(title)}</h4>
          <p class="rs-line">🛒 <strong>بتتجاب منين؟</strong> من أي بيّاع بوشنات (<span class="kr-tag">잡화상점</span>) في أي مدينة بـ <strong>500 ميزو بس</strong> — خلي معاك 10–20 لفة دايماً!</p>
          <p class="rs-line">🖱️ <strong>بتستعملها إزاي؟</strong> افتح شنطتك <kbd class="kbd-key-inline is-s">I</kbd> ← تاب <strong>소비</strong> ← دبل كليك عليها (أو اسحبها على زرار <strong>4</strong> في الكيبورد) ترجّعك أقرب مدينة فوراً بدون مشي!</p>
          <div class="rs-actions">
            ${renderCopyKrBtn("마을 귀환 주문서", "انسخ الاسم الكوري")}
            <button type="button" class="btn-card-guide is-stat" data-open-img="assets/items/return_scroll_ingame.jpg" data-open-title="شكل لفة الرجوع للمدينة جوه اللعبة (마을 귀환 주문서)" data-open-caption="마을 귀환 주문서 — بتتجاب من أي بيّاع بوشنات بـ 500 ميزو ودبل كليك ترجّعك أقرب مدينة فوراً!">🖼️ شوف شكلها جوه اللعبة</button>
          </div>
        </div>
        <div class="rs-shot-col">
          <button type="button" class="rs-shot-btn" data-open-img="assets/items/return_scroll_ingame.jpg" data-open-title="شكل لفة الرجوع للمدينة جوه اللعبة (마을 귀환 주문서)" data-open-caption="마을 귀환 주문서 — بتتجاب من أي بيّاع بوشنات بـ 500 ميزو ودبل كليك ترجّعك أقرب مدينة فوراً!" title="اضغط لتكبير الصورة">
            <img src="${esc(assetSrc("assets/items/return_scroll_ingame.jpg"))}" alt="마을 귀환 주문서 — شكلها جوه اللعبة" />
            <span>🔍 تكبير شكلها جوه اللعبة</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderMovementPrimerAccordion() {
    const items = BEGINNER.movementBasics || [];
    if (!items.length) return "";
    return `
      <details class="tier-details tier-alts" style="margin-bottom:14px;">
        <summary>
          <div>
            <span>🆘 أول مرة تتحرك في اللعبة؟ اضغط هنا تشوف إزاي تدخل البوابات، تطلع الحبال، وتقرأ الخريطة الصغيرة في ثواني!</span>
            <span class="tier-summary-sub">النقطة الصفرا 🟡 = إنت · النقط الزرقا 🔵 = البوابات · دخول البوابة بسهم فوق (⬆️) مش بالماوس!</span>
          </div>
        </summary>
        <div class="tier-details-body">
          <div class="movement-basics-grid">
            ${items
              .map(
                (mb) => `
              <div class="movement-basic-card">
                <span class="movement-basic-icon">${esc(mb.icon)}</span>
                <h5>${esc(mb.title)}</h5>
                <p>${esc(mb.text)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </details>
    `;
  }

  function renderScreenChainBox(routeId) {
    const chain = LEVEL_GUIDE?.ROUTE_SCREEN_CHAINS?.[routeId];
    if (!chain || !chain.length) return "";
    return `
      <div class="screen-chain-box">
        <div class="screen-chain-head">
          <h5>👣 عداد الشاشات خطوة بخطوة (قارن الكلمة الكوري اللي فوق شمال الشاشة وامشي مع السهم!)</h5>
          <span>مش محتاج إنجليزي ولا كوري — طابق الحروف بس!</span>
        </div>
        <div class="screen-chain-list">
          ${chain
            .map(
              (sc) => `
            <div class="screen-chain-row">
              <span class="screen-num-pill">${esc(sc.num)}</span>
              <span class="screen-dir-icon">${esc(sc.icon)}</span>
              <span class="screen-kr-sign">${esc(sc.kr)}</span>
              <div class="screen-ar-action">${esc(sc.ar)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function inferDialogNpcImg(mp) {
    if (mp?.npcImg) return mp.npcImg;
    const label = `${mp?.npc || ""} ${(mp?.items || []).map((i) => `${i.opt} ${i.kr}`).join(" ")}`;
    if (label.includes("중형택시") || label.includes("Regular Cab")) return "assets/npcs/regular_cab.png";
    if (label.includes("모범택시")) return "assets/npcs/vip_cab.png";
    if (label.includes("총알택시") || label.includes("Bullet Taxi")) return "assets/npcs/danger_taxi.png";
    if (label.includes("이프")) return "assets/npcs/npc_orbis_ticket.png";
    if (label.includes("스피넬") || label.includes("Spinel")) return "assets/npcs/spinel.png";
    if (label.includes("샹크스")) return "assets/npcs/shanks.png";
    if (label.includes("낙타")) return "assets/npcs/camel_cab.png";
    if (label.includes("돌고래")) return "assets/npcs/npc_dolphin.png";
    if (label.includes("학")) return "assets/npcs/npc_crane.png";
    if (label.includes("코르바")) return "assets/npcs/corba.png";
    if (label.includes("다크로드")) return "assets/npcs/dark_lord.png";
    if (label.includes("전직교관")) return "assets/npcs/thief_job_instructor.png";
    if (label.includes("아레크")) return "assets/npcs/arec.png";
    if (label.includes("성스러운 돌")) return "assets/npcs/holy_stone.png";
    if (label.includes("헬린")) return "assets/npcs/hellin.png";
    if (label.includes("타타모")) return "assets/npcs/tatamo.png";
    if (label.includes("미르겔")) return "assets/npcs/npc_mirgel.png";
    if (label.includes("로저")) return "assets/npcs/npc_roger.png";
    return "assets/npcs/regular_cab.png";
  }

  function renderMenuPickBox(mp) {
    if (!mp || !mp.items || !mp.items.length) return "";
    const npcImg = inferDialogNpcImg(mp);
    return `
      <div class="maple-npc-dialog">
        <div class="maple-npc-dialog-bar">
          <span>💬 ${esc(mp.npc || "شاشة الاختيارات جوه اللعبة — دوس الاختيار الأخضر!")}</span>
          <span class="kr-tag" style="font-size:0.73rem;">دبل كليك عالشخصية ثم طابق الحروف</span>
        </div>
        <div class="maple-npc-dialog-body">
          <div class="maple-npc-portrait">
            <img src="${esc(npcImg)}" alt="${esc(mp.npc || "NPC")}" class="pixel-art" />
            <span>${esc((mp.npc || "").split("—")[0].slice(0, 34))}</span>
          </div>
          <div class="maple-npc-choices">
            ${mp.items
              .map((it) => {
                const isAvoid = !it.pick && (String(it.opt).includes("🚫") || String(it.ar).includes("إياك") || String(it.ar).includes("غلط"));
                return `
                  <div class="maple-dialog-row${it.pick ? " is-target" : isAvoid ? " is-avoid" : ""}">
                    <span class="menu-pick-num">${esc(it.opt)}</span>
                    <span class="menu-pick-kr">${it.pick ? "✅ " : isAvoid ? "🚫 " : ""}${esc(it.kr)}</span>
                    <span>${it.pick ? "👈 " : ""}(${esc(it.ar)})</span>
                  </div>
                `;
              })
              .join("")}
            <div class="maple-dialog-foot">
              <span>${mp.note ? esc(mp.note) : "بعد ما تضغط الاختيار الصح دوس تحت زر التأكيد:"}</span>
              <span class="maple-yes-btn">예 / 확인 ✅</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderWhiteTaxiInteractiveBox(forcedCityId = null) {
    const cities = BEGINNER.whiteTaxiByCity || [];
    if (!cities.length) return "";
    const activeId = cities.some((c) => c.id === (forcedCityId || state.taxiFromCity))
      ? (forcedCityId || state.taxiFromCity)
      : "lith";
    const cur = cities.find((c) => c.id === activeId) || cities[0];
    return `
      <div class="panel-box" style="border-color:rgba(16,185,129,0.5);background:rgba(6,24,24,0.35);">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h4 style="margin:0 0 3px;color:#6ee7b7;font-size:1.05rem;">🚕 ترتيب اختيارات التاكسي الأبيض (중형택시) حسب المدينة اللي إنت واقف فيها!</h4>
            <div style="font-size:0.84rem;color:#cbd5e1;">في MapleLand المدينة اللي إنت فيها بتتشال أوتوماتيك من القائمة! اختار المدينة اللي واقف فيها حالياً تحت وشوف ترتيب الأرقام بالظبط:</div>
          </div>
          <span class="tier-pill-best">1,000 ميزو (100 للمبتدئ)</span>
        </div>

        <div class="taxi-city-tabs" role="tablist" aria-label="اختار مدينتك لرؤية ترتيب التاكسي الأبيض">
          ${cities
            .map(
              (c) => `<button type="button" class="taxi-city-pill ${c.id === cur.id ? "active" : ""}" data-taxi-city="${esc(c.id)}">📍 أنا في ${esc(c.cityKr)}</button>`
            )
            .join("")}
        </div>

        ${renderMenuPickBox({
          npc: `قائمة التاكسي الأبيض وانت في ${cur.cityKr}`,
          npcImg: "assets/npcs/regular_cab.png",
          items: cur.options
        })}

        <div class="callout callout-info" style="margin:10px 0 0;">
          <strong>🚕 مكان التاكسي الأبيض وانت في ${esc(cur.cityAr)} (${esc(cur.cityKr)}):</strong>
          <div>${esc(cur.whereInCityAr)}</div>
        </div>
      </div>
    `;
  }

  function renderDetailedRoutes(routes, lazy = false) {
    if (!routes || !routes.length) return "";
    return routes
      .map(
        (route) => `
      <div class="route-card"${route.id ? ` id="route-${esc(route.id)}"` : ""}>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <h4 style="margin:0;color:var(--gold);font-size:1.05rem;">📍 ${esc(route.title)}</h4>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            ${route.summaryTime ? `<span class="q-tag q-must">${esc(route.summaryTime)}</span>` : ""}
            ${PROMPTS ? renderAiBtn(PROMPTS.forRoute(route), "🤖 برومبت AI: شرح الطريق خطوة بخطوة", true) : ""}
          </div>
        </div>
        ${
          route.screenshot
            ? `<div style="margin:12px 0;">${renderFigure(route.screenshot, route.screenshotCaption || route.title, route.title, route.title, "", lazy)}</div>`
            : ""
        }
        <div class="route-steps">
          ${(route.steps || [])
            .map(
              (st, idx) => `
            <div class="route-step">
              <span class="step-num">${idx + 1}</span>
              <div style="flex:1;">
                <div class="route-transition-bar">
                  <span class="map-name-chip">${esc(cleanKrLabel(st.fromKr) || st.fromKr)}</span>
                  <span class="portal-dir-pill">◀ ${esc(st.portalHint)} ◀</span>
                  <span class="map-name-chip target-chip">${esc(cleanKrLabel(st.toKr) || st.toKr)}</span>
                </div>
                ${
                  st.fromMinimap || st.toMinimap
                    ? `
                      <div class="step-minimap-pair">
                        ${renderMiniMapThumb(st.fromMinimap, "مكانك دلوقتي", cleanKrLabel(st.fromKr) || st.fromKr, st.fromEn, st.fromPortal, lazy)}
                        <span class="mini-arrow-mid">◀ ${esc(st.portalHint)} ◀</span>
                        ${renderMiniMapThumb(st.toMinimap, "البوابة بتوديك", cleanKrLabel(st.toKr) || st.toKr, st.toEn, st.toPortal, lazy)}
                      </div>
                    `
                    : ""
                }
                ${
                  st.npcImg || (st.extraNpcs && st.extraNpcs.length)
                    ? `
                      <div class="npc-strip-row">
                        ${
                          st.npcImg
                            ? `<div class="npc-inline-card"><img src="${esc(st.npcImg)}" alt="${esc(st.npcName)}" class="pixel-art" /><div><strong>${esc(st.npcName)}</strong><span style="font-size:0.78rem;color:var(--text-muted);">اضغط على الشخصية دي جوه اللعبة</span></div></div>`
                            : ""
                        }
                        ${(st.extraNpcs || [])
                          .map(
                            (ex) => `<div class="npc-inline-card" style="border-color:rgba(16,185,129,0.35);background:rgba(16,185,129,0.08);"><img src="${esc(ex.img)}" alt="${esc(ex.name)}" class="pixel-art" /><div><strong>${esc(ex.name)}</strong><span style="font-size:0.78rem;color:#6ee7b7;">${esc(ex.note || "بياع / NPC مهم")}</span></div></div>`
                          )
                          .join("")}
                      </div>
                    `
                    : ""
                }
                ${st.menuPick ? renderMenuPickBox(st.menuPick) : ""}
                ${detectCityArrival(st.toKr) ? renderCityArrivalBanner(detectCityArrival(st.toKr)) : ""}
                <div class="route-text-panel">
                  <div class="route-text-label">👣 شرح التحرك في الخطوة دي:</div>
                  <p class="route-text-body">${esc(st.text)}</p>
                </div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        ${route.id ? renderScreenChainBox(route.id) : ""}
      </div>
    `
      )
      .join("");
  }

  function renderPatch20Banner() {
    const grid = document.getElementById("patch20Grid");
    if (!grid) return;
    grid.innerHTML = META_20.map(
      (item) => `
      <div class="patch-pill">
        <strong>${esc(item.title)}</strong>
        <div>${esc(item.text)}</div>
      </div>
    `
    ).join("");
  }

  function renderStageStepper() {
    const container = document.getElementById("stageStepper");
    if (!container) return;
    container.innerHTML = STAGES.map(
      (st, idx) => `
      <button type="button" class="stage-step-btn ${idx === state.stageIdx ? "active" : ""}" data-stage-idx="${idx}" role="tab" aria-selected="${idx === state.stageIdx}">
        <span class="step-lvl">${esc(st.levelRange)}</span>
        <span class="step-title">${esc(st.shortTitle)}</span>
        <span class="step-job">${esc(st.jobTitle)}</span>
      </button>
    `
    ).join("");
  }

  function renderStageBuildPanel(stage) {
    const b = stage.build || {};
    const routes = b.skillRoutes || [];
    const soloRoutes = routes.filter((r) => !r.tier || r.tier === "solo");
    const extraRoutes = routes.filter((r) => r.tier && r.tier !== "solo");

    const renderSkillRouteCard = (r) => `
      <div class="panel-box">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <h3 style="margin:0;">🎯 ${esc(r.name)}</h3>
          ${PROMPTS ? renderAiBtn(PROMPTS.forSkillRoute(stage, r), "🤖 برومبت AI: شرح الترتيب والكيبورد بالممل", true) : ""}
        </div>
        <p>${esc(r.desc)}</p>
        <div class="skill-visual-grid">
          ${(r.sequence || [])
            .map(
              (item, idx) => `
            <div class="skill-visual-card">
              <span class="skill-order-badge">خطوة ${idx + 1}</span>
              <div class="skill-icon-box">
                <img src="${esc(item.icon)}" alt="${esc(item.skill)}" class="pixel-art" />
              </div>
              <div class="skill-visual-info">
                <h4>${esc(item.skill)}</h4>
                <div>
                  <span class="skill-kr-big">${esc(item.krSkill)}</span>
                  <span class="skill-sp-pill">${esc(item.sp)}</span>
                </div>
                <p>${esc(item.whatItDoes)}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    const soloRoutesHtml = soloRoutes.map(renderSkillRouteCard).join("");

    const avoidHtml = b.avoidSkill
      ? `
      <div class="panel-box" style="border-color:rgba(239,68,68,0.45);">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <h3 style="color:#fca5a5;margin:0;">🚫 مهارة ممنوع تحط فيها نقط!</h3>
          ${PROMPTS ? renderAiBtn(PROMPTS.forAvoidSkill(stage, b.avoidSkill), "🤖 برومبت AI: ليه ممنوع ولو غلطت أعمل إيه؟", true) : ""}
        </div>
        <div class="skill-visual-card skill-avoid" style="max-width:440px;">
          <span class="skill-order-badge">ممنوع 0 SP</span>
          <div class="skill-icon-box">
            <img src="${esc(b.avoidSkill.icon)}" alt="${esc(b.avoidSkill.skill)}" class="pixel-art" />
          </div>
          <div class="skill-visual-info">
            <h4>${esc(b.avoidSkill.skill)}</h4>
            <span class="skill-kr-big">${esc(b.avoidSkill.krSkill)}</span>
            <p>${esc(b.avoidSkill.reason)}</p>
          </div>
        </div>
      </div>
    `
      : "";

    const partyBuildHtml =
      b.partyRouteNote || extraRoutes.length
        ? `
      <details class="tier-details tier-party">
        <summary>
          <div>
            <span>👥 لو هتلعب جروب / بارتي — تعديل توزيع السكيلات (تحت السولو)</span>
            <span class="tier-summary-sub">افتح الخانة دي فقط لو هتلعب بارتي/PQ أغلب المرحلة بدل السولو</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${b.partyRouteNote ? `<div class="callout callout-info"><strong>👥 تعديل مسار البارتي:</strong><div>${esc(b.partyRouteNote)}</div>${PROMPTS ? `<div class="ai-btn-bar">${renderAiBtn(PROMPTS.forStageSummary(stage), "🤖 برومبت AI: السولو vs البارتي هنا", true)}</div>` : ""}</div>` : ""}
          ${extraRoutes.map(renderSkillRouteCard).join("")}
        </div>
      </details>
    `
        : "";

    const hasExtras = Boolean(
      b.allLukWarning ||
        (b.skillExplanations && b.skillExplanations.length) ||
        (b.patch20Alerts && b.patch20Alerts.length)
    );

    const extrasBuildHtml = hasExtras
      ? `
      <details class="tier-details tier-extras">
        <summary>
          <div>
            <span>📎 حاجات إضافية للبيلد — تحت خالص (تفسيرات، تحذير النقط، وملاحظات 2.0)</span>
            <span class="tier-summary-sub">اضغط لو عايز تفهم سبب ترتيب السكيلات، خطة الـ All-LUK/DEX، وملاحظات باتش 2.0</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${b.allLukWarning ? `<div class="callout callout-warn"><strong>⚠️ نصيحة مهمة عشان متغلطش</strong><div>${esc(b.allLukWarning)}</div></div>` : ""}
          ${
            b.skillExplanations && b.skillExplanations.length
              ? `<div class="panel-box"><h3>💡 ليه وزعنا المهارات بالترتيب ده؟</h3><ul class="map-meta-list">${b.skillExplanations.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`
              : ""
          }
          ${
            b.patch20Alerts && b.patch20Alerts.length
              ? `<div class="callout callout-purple"><strong>⚡ حاجات مهمة في باتش MapleLand 2.0</strong><ul class="map-meta-list">${b.patch20Alerts.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>`
              : ""
          }
          ${PROMPTS ? `<div class="ai-btn-bar" style="margin-bottom:8px;">${renderAiBtn(PROMPTS.forBuildExtras(stage), "🤖 برومبت AI: اشرحلي ملاحظات البيلد وباتش 2.0 بالتفصيل الممل", true)}</div>` : ""}
        </div>
      </details>
    `
      : "";

    return `
      <div class="tier-section-solo">
        <div class="tier-solo-banner">
          <div>
            <h3>🥇 التوزيع الفردي #1 المعتمد (امشي بالترتيب ده وماتشتتش نفسك!)</h3>
            <p>اختيار واحد واضح للنقط (S) والمهارات (K) — بدون مصطلحات معقدة.</p>
          </div>
          <span class="tier-pill-best">أحسن طريق فردي</span>
        </div>
        <div class="panel-box">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">📈 توزيع نقط القوة (اضغط S في الكيبورد)</h3>
            ${PROMPTS ? renderAiBtn(PROMPTS.forStats(stage), "🤖 برومبت AI: شرح الـ DEX والـ LUK هنا بالممل", true) : ""}
          </div>
          <div style="margin-bottom:12px;">
            ${renderFigure("assets/ui/guide_stat_s_window.png", "شكل شاشة النقط (S) بالصور: حط DEX على قد السلاح وكل الباقي في LUK!", "شاشة النقط S", "شاشة النقط S")}
          </div>
          <p style="font-size:0.96rem;margin-bottom:0;">${esc(b.statRule)}</p>
        </div>
        <div style="margin-bottom:14px;">
          ${renderFigure("assets/ui/guide_skill_k_keyboard.png", "إزاي تطوّر المهارات في (K) بزرار [+] وتسحبها للكيبورد", "شاشة المهارات K والكيبورد", "شاشة المهارات K")}
        </div>
        ${soloRoutesHtml}
        ${avoidHtml}
      </div>
      ${partyBuildHtml}
      ${extrasBuildHtml}
    `;
  }

  function getBadgeClass(badgeType) {
    if (badgeType === "mini") return "badge-mini";
    if (badgeType === "party") return "badge-party";
    return "badge-primary";
  }

  function renderSpotCard(stage, spot, isSolo) {
    const hasTwo = false;
    const mobsHtml = (spot.mobSprites || []).length
      ? `
        <div style="padding:10px 16px 0;">
          <div style="font-size:0.84rem;font-weight:800;color:#c4b5fd;margin-bottom:6px;">👾 شكل الوحوش اللي هتضربها في الخريطة دي:</div>
          <div class="mob-strip" style="padding:0;">
            ${spot.mobSprites
              .map(
                (mb) => `
              <div class="mob-chip">
                <div class="mob-sprite-box"><img src="${esc(mb.img)}" alt="${esc(mb.name)}" /></div>
                <div class="mob-info">
                  <strong>${esc(mb.name)}</strong>
                  <span class="mob-kr">${esc(mb.krName)}</span>
                  <span class="mob-drop">${esc(mb.dropNote)}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    return `
      <div class="map-card ${isSolo ? "map-card-solo" : ""}" style="margin-bottom:16px;">
        <div class="map-hero-banner">
          <div>
            ${spot.stepLabel ? `<span class="step-sequence-badge">${esc(spot.stepLabel)}</span>` : ""}
            <span class="map-giant-kr">${esc(spot.krName)}</span>
            <span class="map-giant-sub">${esc(spot.name)}${spot.enName ? ` (${esc(spot.enName)})` : ""}</span>
            <span class="map-lvl-pill">${esc(spot.levelRec)}</span>
            <div class="ai-btn-bar">
              ${spot.routeId ? `<button type="button" class="btn-goto-route" style="margin-top:0;" data-goto-route="${esc(spot.routeId)}">🧭 إزاي أروح المكان ده بالتفصيل؟ ◀</button>` : ""}
              ${PROMPTS ? renderAiBtn(PROMPTS.forHuntingSpot(stage, spot), "🤖 برومبت AI: شرح طريقة الفارم هنا بالممل", true) : ""}
            </div>
          </div>
          <span class="map-badge ${getBadgeClass(spot.badgeType)}" style="font-size:0.84rem;padding:4px 12px;">${esc(spot.badge)}</span>
        </div>

        <div class="map-media-grid">
          ${spot.render ? renderFigure(spot.render, `شكل الخريطة الكبير: ${spot.krName}`, spot.name, spot.name) : spot.minimap ? renderFigure(spot.minimap, `شكل الخريطة: ${spot.krName}`, spot.name, spot.name) : ""}
        </div>

        ${mobsHtml}

        <div class="map-card-body">
          <div style="font-size:0.94rem;"><strong>💡 ليه تقف هنا (فارمينج صافي):</strong> ${esc(spot.why)}</div>
          ${spot.moveSignal ? `<div class="callout callout-tip" style="margin-top:10px;"><strong>🚦 إمتى تسيب الخريطة وتروح اللي بعدها؟</strong><div>${esc(spot.moveSignal)}</div></div>` : ""}
        </div>
      </div>
    `;
  }

  function renderStageMapsPanel(stage) {
    const m = stage.maps || {};
    const spots = m.huntingSpots || [];
    const soloSpots = spots.filter((s) => !s.tier || s.tier === "solo");
    const partySpots = spots.filter((s) => s.tier === "party");
    const altSpots = spots.filter((s) => s.tier === "alt");

    const soloHtml = `
      <div class="tier-section-solo">
        <div class="tier-solo-banner">
          <div>
            <h3>🥇 أحسن مكان للتلفيل سولو #1 — امشي هنا وخلاص!</h3>
            <p>مصفّى ومتراجع من بيانات ميتا MapleLand 2.0 عشان متحتارش بين 5 خرائط.</p>
          </div>
          <span class="tier-pill-best">أفضل مسار سولو</span>
        </div>
        ${
          m.verifiedNote
            ? `<div class="callout callout-tip" style="margin-bottom:12px;"><strong>✅ تأكيد أونلاين لميتا MapleLand 2.0</strong><div>${esc(m.verifiedNote)}</div></div>`
            : ""
        }
        <div class="callout callout-info" style="margin-bottom:14px;">
          <strong>⚔️ خطة الفارمينج السولو في ${esc(stage.levelRange)} (بدون مهمات!)</strong>
          <div>${esc(m.moveRuleSummary)}</div>
          ${PROMPTS ? `<div class="ai-btn-bar">${renderAiBtn(PROMPTS.forStageSummary(stage), "🤖 برومبت AI: اشرحلي خطة التلفيل في المرحلة دي خطوة بخطوة", true)}</div>` : ""}
        </div>
        ${soloSpots.map((s) => renderSpotCard(stage, s, true)).join("")}
      </div>
    `;

    const partyHtml = partySpots.length
      ? `
      <details class="tier-details tier-party">
        <summary>
          <div>
            <span>👥 لو حابب تلعب جروب / بارتي — تحت السولو (${partySpots.length})</span>
            <span class="tier-summary-sub">${partySpots.map((s) => s.krName).join("  |  ")}</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${partySpots.map((s) => renderSpotCard(stage, s, false)).join("")}
        </div>
      </details>
    `
      : "";

    const altsHtml = altSpots.length
      ? `
      <details class="tier-details tier-alts">
        <summary>
          <div>
            <span>🔀 خيارات بديلة لو المكان زحمة أو حابب تغيّر (${altSpots.length})</span>
            <span class="tier-summary-sub">${altSpots.map((s) => s.krName).join("  |  ")}</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${altSpots.map((s) => renderSpotCard(stage, s, false)).join("")}
        </div>
      </details>
    `
      : "";

    const miniHtml =
      m.minidungeons && m.minidungeons.length
        ? `
        <div class="panel-box" style="margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <h3 style="margin:0;">🚪 غرف الفارمينج الخاصة (Minidungeon ☆) لو الخريطة العادية زحمة</h3>
            ${PROMPTS ? renderAiBtn(PROMPTS.forMinidungeons(stage), "🤖 برومبت AI: شرح غرف الـ ☆", true) : ""}
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>الاسم الكوري والإنجليزي</th>
                  <th>تدخلها منين؟</th>
                  <th>لفل الوحوش</th>
                  <th>عدد الغرف</th>
                  <th>النصيحة</th>
                </tr>
              </thead>
              <tbody>
                ${m.minidungeons
                  .map(
                    (md) => `
                  <tr>
                    <td><strong style="color:var(--gold);">${esc(md.name)}</strong></td>
                    <td>${esc(md.entrance)}</td>
                    <td class="mono">${esc(md.level)}</td>
                    <td>${esc(md.rooms)}</td>
                    <td>${esc(md.verdict)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
        : "";

    const extrasListHtml =
      m.extras && m.extras.length
        ? `<div class="callout callout-purple" style="margin-bottom:8px;"><strong>📌 ملاحظات ونصائح إضافية للمرحلة</strong><ul class="map-meta-list">${m.extras.map((ex) => `<li>${esc(ex)}</li>`).join("")}</ul></div>`
        : "";

    const extrasSectionHtml =
      miniHtml || extrasListHtml
        ? `
      <details class="tier-details tier-extras">
        <summary>
          <div>
            <span>📎 حاجات إضافية — تحت خالص (غرف Minidungeon ☆ ونصائح التطوير)</span>
            <span class="tier-summary-sub">جداول الـ ☆ الخاصة وملاحظات جانبية اختيارية</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${miniHtml}
          ${extrasListHtml}
        </div>
      </details>
    `
        : "";

    return `${soloHtml}${partyHtml}${altsHtml}${extrasSectionHtml}`;
  }

  function renderTownMerchantCards(townIds, searchQuery = "") {
    const all = BEGINNER.townMerchants || [];
    const q = (searchQuery || "").trim().toLowerCase();
    const list = all.filter((tm) => {
      if (townIds && townIds.length) {
        return townIds.includes(tm.id);
      }
      if (!q) return true;
      const hay = [
        tm.city,
        tm.krCity,
        tm.potionNpc?.name,
        tm.potionNpc?.where,
        tm.taxiNpc?.name,
        tm.taxiNpc?.where,
        ...(tm.extraNpcs || []).flatMap((x) => [x.name, x.role, x.where])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      return `<div class="callout callout-warn"><strong>مفيش مدينة مطابقة للبحث "${esc(searchQuery)}"</strong><div>جرب Kerning أو Henesys أو Magatia أو Leafre أو El Nath أو Malaysia أو Aquarium.</div></div>`;
    }

    return `
      <div class="city-merchants-grid">
        ${list
          .map(
            (tm) => `
          <div class="city-guide-card">
            <div class="city-guide-head">
              <div>
                <h4>🏙️ ${esc(tm.city)}</h4>
                <span class="skill-kr-big">${esc(tm.krCity)}</span>
              </div>
              ${PROMPTS ? renderAiBtn(PROMPTS.forTownMerchant(tm), "🤖 برومبت AI للمدينة", true) : ""}
            </div>
            ${tm.minimap ? `<div style="text-align:center;">${renderMiniMapThumb(tm.minimap, "خريطة المدينة", tm.krCity, tm.city, tm.portal)}</div>` : ""}
            <div class="city-npc-row potion-row">
              <div class="city-npc-sprite"><img src="${esc(tm.potionNpc?.img)}" alt="${esc(tm.potionNpc?.name)}" /></div>
              <div class="city-npc-info">
                <strong>🧪 بيّاع المانا والدم وشحن النجمات (충전): ${esc(tm.potionNpc?.name)}</strong>
                <span><strong>المكان:</strong> ${esc(tm.potionNpc?.where)}</span>
                <span style="color:#a7f3d0;">${esc(tm.potionNpc?.tip)}</span>
              </div>
            </div>
            ${
              tm.weaponNpc
                ? `<div class="city-npc-row weapon-row">
                    <div class="city-npc-sprite"><img src="${esc(tm.weaponNpc?.img)}" alt="${esc(tm.weaponNpc?.name)}" /></div>
                    <div class="city-npc-info">
                      <strong>🗡️ بيّاع الأسلحة (무기점): ${esc(tm.weaponNpc?.name)}</strong>
                      <span><strong>المكان:</strong> ${esc(tm.weaponNpc?.where)}</span>
                      <span style="color:#fde68a;">${esc(tm.weaponNpc?.tip)}</span>
                    </div>
                  </div>`
                : ""
            }
            <div class="city-npc-row taxi-row">
              <div class="city-npc-sprite"><img src="${esc(tm.taxiNpc?.img)}" alt="${esc(tm.taxiNpc?.name)}" /></div>
              <div class="city-npc-info">
                <strong>🚕 التاكسي والمواصلات: ${esc(tm.taxiNpc?.name)}</strong>
                <span>${esc(tm.taxiNpc?.where)}</span>
              </div>
            </div>
            ${
              (tm.extraNpcs || []).length
                ? `
                  <div class="city-extras-strip">
                    ${tm.extraNpcs
                      .map(
                        (ex) => `
                      <div class="city-extra-chip">
                        <img src="${esc(ex.img)}" alt="${esc(ex.name)}" />
                        <div>
                          <strong>${esc(ex.name)} · ${esc(ex.role)}</strong>
                          <span>${esc(ex.where)}</span>
                        </div>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                `
                : ""
            }
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderStageTravelPanel(stage) {
    const t = stage.travel || {};
    const mapsHtml = (t.annotatedMaps || []).map(renderAnnotatedWorldMap).join("");
    const spotTierMap = {};
    (stage.maps?.huntingSpots || []).forEach((s) => {
      if (s.routeId && s.tier) spotTierMap[s.routeId] = s.tier;
    });
    const getRouteTier = (r) => r.tier || spotTierMap[r.id] || "solo";
    const routes = t.routes || [];
    const soloRoutes = routes.filter((r) => getRouteTier(r) === "solo");
    const partyRoutes = routes.filter((r) => getRouteTier(r) === "party");
    const altRoutes = routes.filter((r) => getRouteTier(r) === "alt");

    const townsHtml =
      t.relevantTowns && t.relevantTowns.length
        ? `
          <details class="tier-details tier-extras" style="margin-top:12px;">
            <summary>
              <div>
                <span>📎 حاجات إضافية — تحت خالص: بيّاع المانا والتاكسي والمخزن في مدن المرحلة (${t.relevantTowns.length})</span>
                <span class="tier-summary-sub">اعرف شكل و مكان بيّاع البوشن وشحن النجمات والـ Storage والتاكسي في كل مدينة</span>
              </div>
            </summary>
            <div class="tier-details-body">
              <div class="panel-box" style="margin-bottom:8px;">
                <h3>🏪 أشكال وأماكن بيّاع المانا والبوشن + التاكسي + المخزن في مدن المرحلة دي</h3>
                <p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 8px;">اعرف شكل الراجل بتاع البوشن والمانا وشحن النجمات (충전) وفين التاكسي واقف بالظبط في كل مدينة هتعدي عليها في ${esc(stage.levelRange)} (اضغط على الـ Minimap لتكبير العلامة):</p>
                ${renderTownMerchantCards(t.relevantTowns)}
              </div>
            </div>
          </details>
        `
        : "";

    const soloBlock = `
      <div class="tier-section-solo">
        <div class="tier-solo-banner">
          <div>
            <h3>🥇 طريق المسار الفردي #1 شاشة بشاشة (يمين / شمال / فوق / تحت)</h3>
            <p>معلّم على كل بوابة بالدايرة الحمراء على الخريطة الصغيرة وبالخريطة الكبيرة.</p>
          </div>
          <span class="tier-pill-best">طريق اللعب الفردي</span>
        </div>
        ${renderDetailedRoutes(soloRoutes)}
      </div>
    `;

    const partyBlock = partyRoutes.length
      ? `
      <details class="tier-details tier-party">
        <summary>
          <div>
            <span>👥 طرق أماكن الجروب / البارتي — تحت السولو (${partyRoutes.length})</span>
            <span class="tier-summary-sub">${partyRoutes.map((r) => r.title).join("  |  ")}</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${renderDetailedRoutes(partyRoutes)}
        </div>
      </details>
    `
      : "";

    const altsBlock = altRoutes.length
      ? `
      <details class="tier-details tier-alts">
        <summary>
          <div>
            <span>🔀 طرق الخرائط البديلة لو حابب تغيّر (${altRoutes.length})</span>
            <span class="tier-summary-sub">${altRoutes.map((r) => r.title).join("  |  ")}</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${renderDetailedRoutes(altRoutes)}
        </div>
      </details>
    `
      : "";

    return `
      ${renderMovementPrimerAccordion()}
      <div class="callout callout-info">
        <strong>🧭 شرح الطريق بالتفصيل للمبتدئ (افتح خريطة العالم W جوه اللعبة وقارن الأسامي الكبيرة!)</strong>
        <div>${esc(t.overview)}</div>
      </div>
      ${mapsHtml}
      ${soloBlock}
      ${partyBlock}
      ${altsBlock}
      ${townsHtml}
    `;
  }

  function renderStageGearPanel(stage) {
    const g = stage.gear || {};
    const items = g.items || [];
    const coreItems = items.filter((item) => !item.extra);
    const extraItems = items.filter((item) => item.extra);

    const renderGearGrid = (list) => `
      <div class="gear-grid">
        ${list
          .map(
            (item) => `
          <div class="gear-card">
            <div class="gear-icon-frame">
              <img src="${esc(item.icon)}" alt="${esc(item.name)}" class="pixel-art" />
            </div>
            <div class="gear-info">
              <span class="gear-slot-tag">${esc(item.slot)}</span>
              <h4>${esc(item.name)}</h4>
              <p>${esc(item.desc)}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    const extraGearHtml = extraItems.length
      ? `
      <details class="tier-details tier-extras" style="margin-top:14px;">
        <summary>
          <div>
            <span>📎 حاجات إضافية للجير — تحت خالص (${extraItems.length} قطع اختيارية لو معاك ميزو)</span>
            <span class="tier-summary-sub">${extraItems.map((i) => i.name).join("  ·  ")}</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${renderGearGrid(extraItems)}
        </div>
      </details>
    `
      : "";

    return `
      <div class="tier-section-solo">
        <div class="tier-solo-banner">
          <div>
            <h3>🥇 الجير الأساسي #1 المطلوب في ${esc(stage.levelRange)}</h3>
            <p>ركّز على القطع دي الأول عشان ما تضيعش فلوسك قبل اللبس الأعلى.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <span class="tier-pill-best">السلاح الأساسي</span>
            ${PROMPTS ? renderAiBtn(PROMPTS.forStageGear(stage), "🤖 برومبت AI: خطة شراء وتسعير الجير بالممل", true) : ""}
          </div>
        </div>
        <div class="callout callout-tip" style="margin-bottom:14px;">
          <strong>🛡️ تشتري وتلبس إيه في ${esc(stage.levelRange)}؟</strong>
          <div>${esc(g.priorityTip)}</div>
        </div>
        ${renderGearGrid(coreItems)}
      </div>
      ${extraGearHtml}
    `;
  }

  function renderJobChoicesBox(choices) {
    if (!choices) return "";
    const picksHtml = (choices.pick || [])
      .map(
        (p) => `
      <div class="job-choice-card">
        <span class="job-choice-kr">✅ اضغط: ${esc(p.kr)}</span>
        <span class="job-choice-ar">${esc(p.ar)}</span>
        <span class="job-choice-where">📌 فين؟ ${esc(p.where)}</span>
      </div>
    `
      )
      .join("");
    const avoidsHtml = (choices.avoid || [])
      .map(
        (a) => `
      <div class="job-choice-card avoid">
        <span class="job-choice-kr">🚫 إياك تضغط: ${esc(a.kr)}</span>
        <span class="job-choice-ar">${esc(a.ar)}</span>
        <span class="job-choice-where">⚠️ ليه؟ ${esc(a.warning)}</span>
      </div>
    `
      )
      .join("");
    return `
      <div class="job-choices-box">
        <h4>🎯 اختار إيه بالضبط في القوائم والحوارات الكوري؟ (عشان ما تغلطش التخصص!)</h4>
        <div style="font-size:0.86rem;color:var(--text-muted);">${esc(choices.summary)}</div>
        <div class="job-choice-grid">
          ${picksHtml}
          ${avoidsHtml}
        </div>
      </div>
    `;
  }

  function renderJobDetailedStepCard(stepObj, idx, total, job) {
    if (!stepObj) return "";
    const itemsHtml =
      stepObj.items && stepObj.items.length
        ? `
        <div class="job-items-strip">
          ${stepObj.items
            .map(
              (it) => `
            <div class="npc-inline-card">
              <img src="${esc(it.img)}" alt="${esc(it.name)}" class="pixel-art" />
              <div>
                <strong>${esc(it.name)}</strong>
                ${it.note ? `<span style="display:block;font-size:0.77rem;color:var(--text-muted);">${esc(it.note)}</span>` : ""}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `
        : "";

    const mediaList = [];
    if (stepObj.mainImg) {
      mediaList.push(renderFigure(stepObj.mainImg, stepObj.mainCaption || stepObj.title, stepObj.title, stepObj.title));
    }
    if (stepObj.subImg) {
      mediaList.push(renderFigure(stepObj.subImg, stepObj.subCaption || stepObj.title, stepObj.title, stepObj.title));
    }
    if (stepObj.minimapImg) {
      mediaList.push(renderMiniMapThumb(stepObj.minimapImg, "📍 مكان البوابة / الشخصية على الخريطة", stepObj.mapKr || stepObj.title, stepObj.title, stepObj.portal));
    }

    return `
      <div class="station-focus-card" style="margin-top:10px;">
        <div class="station-focus-head">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <span class="screen-num-pill">الخطوة ${idx + 1} من ${total}</span>
            <strong style="color:#ffffff;font-size:1.05rem;">${esc(stepObj.title)}</strong>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;">
            ${stepObj.mapKr ? `<span class="screen-kr-sign">${esc(stepObj.mapKr)}</span>` : ""}
            ${stepObj.copyKr ? renderCopyKrBtn(stepObj.copyKr, "انسخ الكوري") : ""}
          </div>
        </div>

        ${
          mediaList.length
            ? `<div class="job-step-media-grid">${mediaList.join("")}</div>`
            : ""
        }

        ${itemsHtml}

        ${stepObj.menuPick ? renderMenuPickBox(stepObj.menuPick) : ""}

        ${(() => {
          const destKr = stepObj.mapKr && stepObj.mapKr.includes("→") ? stepObj.mapKr.split("→").slice(-1)[0].trim() : stepObj.mapKr || "";
          const cityHit = detectCityArrival(destKr);
          return cityHit ? renderCityArrivalBanner(cityHit) : "";
        })()}

        ${
          stepObj.bullets && stepObj.bullets.length
            ? `<ul class="ob-bullet-list">${stepObj.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
            : ""
        }

        ${
          stepObj.openQuizBtn || (job.id === "job-3" && idx === total - 1)
            ? `
              <div class="inline-quiz-box">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
                  <strong style="color:#fde68a;font-size:0.96rem;">🧮 حل الـ 5 أسئلة بتوع الصخرة فوراً هنا (انسخ أو اكتب أول كلمتين كوري من السؤال):</strong>
                </div>
                <input type="search" id="inlineQuizSearchInput" style="width:100%;padding:9px 12px;border-radius:8px;background:#070b14;color:#fff;border:1.5px solid #38bdf8;font-family:inherit;font-size:0.92rem;" placeholder="اكتب أول كلمتين كوري من السؤال (مثلاً: 도둑، 하인즈، 아레크، 스톤볼)..." value="${esc(state.inlineQuizQuery)}" />
                <div id="inlineQuizResults">${renderInlineQuizRowsHtml()}</div>
              </div>
            `
            : ""
        }
      </div>
    `;
  }

  function renderSingleJobCard(job) {
    const extraNpcsHtml = (job.extraNpcs || []).length
      ? `
        <div class="mob-strip" style="padding:10px 0 0;">
          ${job.extraNpcs
            .map(
              (n) => `
            <div class="npc-inline-card">
              <img src="${esc(n.img)}" alt="${esc(n.name)}" class="pixel-art" />
              <strong>${esc(n.name)}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      `
      : "";

    const post120Html =
      job.post120Quests && job.post120Quests.length
        ? `
        <div class="panel-box" style="margin-top:14px;border-color:rgba(168,85,247,0.45);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <h4 style="margin:0;color:#d8b4fe;">📚 مهمات مهارات ما بعد لفل 120 + الـ Mastery Books</h4>
            ${PROMPTS ? renderAiBtn(PROMPTS.forPost120Skills(job.post120Quests), "🤖 برومبت AI: شرح كتب ومهمات 120+ بالممل", true) : ""}
          </div>
          <div class="post120-grid">
            ${job.post120Quests
              .map(
                (q) => `
              <div class="post120-card">
                <img src="${esc(q.icon)}" alt="${esc(q.skill)}" />
                <div>
                  <strong style="display:block;font-size:0.85rem;color:var(--gold);">${esc(q.skill)}</strong>
                  <span style="font-size:0.79rem;color:var(--text-muted);line-height:1.45;display:block;margin-top:2px;">${esc(q.how)}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const dSteps = job.detailedSteps || [];
    const stepsHtml = dSteps.length
      ? `<div style="margin-top:12px;">${dSteps.map((ds, idx) => renderJobDetailedStepCard(ds, idx, dSteps.length, job)).join("")}</div>`
      : `
        <div class="route-steps" style="margin-top:14px;">
          ${(job.steps || [])
            .map(
              (st, idx) => `
            <div class="route-step">
              <span class="step-num">${idx + 1}</span>
              <div>${esc(st)}</div>
            </div>
          `
            )
            .join("")}
        </div>
        ${job.screenshot ? `<div style="margin-top:14px;">${renderFigure(job.screenshot, job.screenshotCaption || job.title, job.title, job.title)}</div>` : ""}
      `;

    return `
      <div class="panel-box" style="margin-bottom:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
            <div class="mob-sprite-box" style="width:64px;height:64px;">
              <img src="${esc(job.npcImg)}" alt="${esc(job.npcName)}" class="pixel-art" />
            </div>
            <div>
              <span class="job-card-badge">${esc(job.badge || job.level)} · ${esc(job.level)}</span>
              <h3 style="margin:0;">${esc(job.title)}</h3>
              <div class="map-giant-kr" style="font-size:1.02rem;margin-top:3px;">${esc(job.mapKr)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted);">الشخصية (NPC): <strong>${esc(job.npcName)}</strong></div>
            </div>
          </div>
          ${PROMPTS ? renderAiBtn(PROMPTS.forJobQuest(job), `🤖 برومبت AI: حوارات واختيارات ${job.level} بالكوري`, true) : ""}
        </div>
        ${extraNpcsHtml}
        ${stepsHtml}
        <div class="callout callout-warn" style="margin-top:14px;">
          <strong>✅ شروط لازم تكون جاهزة قبل ما تبدأ:</strong>
          <div>${esc(job.prereq)}</div>
        </div>
        ${renderJobChoicesBox(job.choicesMustPick)}
        ${job.afterTip ? `<div class="callout callout-tip" style="margin-top:12px;"><strong>⚡ أول خطوة بعد ما تتحول مباشرة:</strong><div>${esc(job.afterTip)}</div></div>` : ""}
        ${post120Html}
      </div>
    `;
  }

  function renderJobsView() {
    const view = document.getElementById("view-jobs");
    if (!view) return;
    promptRegistry.clear();
    const quests = ALL_JOBS.quests || [];
    const curJob = quests.find((q) => q.id === state.activeJobId) || quests[0];
    if (!curJob) return;
    state.activeJobId = curJob.id;
    const lvlNum = parseInt(String(curJob.level).replace(/\D+/g, ""), 10) || 10;

    view.innerHTML = `
      <div class="onboarding-shell">
        <div class="ob-hero-strip">
          <div>
            <h2>👑 ${esc(ALL_JOBS.intro?.title || "مهمات الترقية الـ 4 بالصور")}</h2>
            <p>${esc(ALL_JOBS.intro?.desc || "")}</p>
          </div>
          <button type="button" class="btn-lvl-adj" id="toggleJobsAllStepsBtn">
            ${state.jobsShowAllSteps ? "🎯 عرض خطوة واحدة في المرة (بدون زحمة)" : "📄 عرض كل خطوات الترقية دي تحت بعض"}
          </button>
        </div>

        <div class="jobs-hub-cards" role="tablist" aria-label="اختيار التخصص">
          ${quests
            .map(
              (q) => `
            <button type="button" class="job-hub-card ${q.id === curJob.id ? "active" : ""}" data-select-job="${esc(q.id)}">
              <img src="${esc(q.npcImg)}" alt="${esc(q.npcName)}" />
              <div>
                <span class="job-card-badge" style="margin-bottom:3px;">${esc(q.level)} · ${esc(q.badge)}</span>
                <strong style="display:block;font-size:0.93rem;color:#ffffff;">${esc(q.krJobTitle)}</strong>
                <span style="font-size:0.78rem;color:#cbd5e1;">${esc(q.npcName.split("←")[0].trim())}</span>
              </div>
            </button>
          `
            )
            .join("")}
        </div>

        ${state.jobsShowAllSteps ? renderSingleJobCard(curJob) : renderFocusedJobStepper(curJob, lvlNum)}
      </div>
    `;
  }

  function renderStageJobPanel(stage) {
    const quests = ALL_JOBS.quests || [];
    const stageJobMap = {
      "stage-0": { jobId: "job-1", heading: "👑 التحول المطلوب عند نهاية المرحلة دي (Lv.10: Rogue)" },
      "stage-1": { jobId: "job-2", heading: "🔜 التحول القادم ليك في نهاية الطريق (Lv.30: Assassin)", prepNote: "التحول الأول (Rogue Lv.10) تم في بداية المرحلة — خلي بالك تفضل تصرف كل نقط الـ SP لـ 0 عشان أول ما توصل Lv.30 تنفذ مهمة الـ Assassin هنا:" },
      "stage-2": { jobId: "job-2", heading: "👑 التحول المطلوب في المرحلة دي (Lv.30: Assassin)" },
      "stage-3": { jobId: "job-3", heading: "🔜 التحول القادم ليك عند نهاية المرحلة (Lv.70: Hermit)", prepNote: "ما بين Lv.50 و Lv.70 كلها فارمينج — لكن من بدري جهّز 2x Dark Crystal واحفظ مهمة التحول التالت دي عشان أول ما تدق Lv.70:" },
      "stage-4": { jobId: "job-3", heading: "👑 التحول المطلوب في المرحلة دي (Lv.70: Hermit)" },
      "stage-5": { jobId: "job-4", heading: "🔜 التحول الأخير بعد المرحلة دي (Lv.120: Night Lord)", prepNote: "تركيزك من Lv.100 لـ Lv.120 تحوّش 10,000,000 ميزو و SP = 0 عشان يوم ما توصل 120 تنفذ مهمة الـ Night Lord دي بالترتيب الصح:" },
      "stage-6": { jobId: "job-4", heading: "👑 التحول الرابع والنهائي (Lv.120: Night Lord) + مهارات 120+" }
    };
    const cfg = stageJobMap[stage.id] || { jobId: "job-1", heading: "👑 مهمة التحول" };
    const featured = quests.find((q) => q.id === cfg.jobId) || quests[0];
    const others = quests.filter((q) => !featured || q.id !== featured.id);

    const introBanner = `
      <div class="tier-section-solo">
        <div class="tier-solo-banner">
          <div>
            <h3>${esc(cfg.heading)}</h3>
            <p>${esc(ALL_JOBS.intro?.desc || "المهمات الـ 4 الإجبارية فقط في اللعبة + الاختيارات الكوري الصح اللي تضغط عليها.")}</p>
          </div>
          <span class="tier-pill-best">الـ 4 تخصصات فقط</span>
        </div>
        ${cfg.prepNote ? `<div class="callout callout-info" style="margin-bottom:12px;"><strong>🧭 وضع المرحلة (${esc(stage.levelRange)}):</strong><div>${esc(cfg.prepNote)}</div></div>` : ""}
        ${featured ? renderSingleJobCard(featured) : ""}
      </div>
    `;

    const othersHtml = others.length
      ? `
      <div class="panel-box">
        <h3>📚 باقي مهمات التخصصات الـ 4 كلها (اضغط على أي تخصص عشان تشوف خطواته واختياراته الكوري)</h3>
        ${others
          .map(
            (q) => `
          <details class="tier-details tier-alts">
            <summary>
              <div>
                <span>${esc(q.badge)} — ${esc(q.title)}</span>
                <span class="tier-summary-sub">${esc(q.choicesMustPick?.pick?.[q.choicesMustPick.pick.length - 1]?.kr || q.krJobTitle)}</span>
              </div>
            </summary>
            <div class="tier-details-body">
              ${renderSingleJobCard(q)}
            </div>
          </details>
        `
          )
          .join("")}
      </div>
    `
      : "";

    return `${introBanner}${othersHtml}`;
  }

  function renderStageCard() {
    const container = document.getElementById("stageContent");
    if (!container || !STAGES.length) return;
    promptRegistry.clear();
    const stage = STAGES[state.stageIdx] || STAGES[0];
    const qs = stage.quickStart || {};

    let panelHtml = "";
    if (state.subtab === "build") panelHtml = renderStageBuildPanel(stage);
    else if (state.subtab === "maps") panelHtml = renderStageMapsPanel(stage);
    else if (state.subtab === "travel") panelHtml = renderStageTravelPanel(stage);
    else if (state.subtab === "gear") panelHtml = renderStageGearPanel(stage);
    else if (state.subtab === "job") panelHtml = renderStageJobPanel(stage);

    container.innerHTML = `
      <div class="stage-hero">
        <div class="stage-hero-title" style="justify-content:space-between;width:100%;">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="stage-icon-box">
              <img src="${esc(stage.icon)}" alt="${esc(stage.jobTitle)}" class="pixel-art" />
            </div>
            <div>
              <h2>${esc(stage.fullTitle)}</h2>
              <p>${esc(stage.jobTitle)} <span class="kr-tag">${esc(stage.krJob)}</span></p>
            </div>
          </div>
          ${PROMPTS ? renderAiBtn(PROMPTS.forStageSummary(stage), "🤖 برومبت AI يلخّصلك المرحلة دي بالتفصيل الممل") : ""}
        </div>
      </div>

      <div class="quick-start-grid">
        <div class="quick-tile">
          <div class="quick-tile-label">🎯 هدف المرحلة</div>
          <div class="quick-tile-val">${esc(qs.goal)}</div>
        </div>
        <div class="quick-tile">
          <div class="quick-tile-label">🗡️ السلاح والنجمات</div>
          <div class="quick-tile-val">${esc(qs.weapon)}</div>
        </div>
        <div class="quick-tile">
          <div class="quick-tile-label">🥇 أحسن مكان سولو #1 (الأساسي)</div>
          <div class="quick-tile-val big-kr">${esc(qs.bestMap)}</div>
          ${qs.bestMapWarmup ? `<div class="quick-tile-sub">${esc(qs.bestMapWarmup)}</div>` : ""}
          ${qs.bestRouteId ? `<button type="button" class="btn-goto-route btn-goto-route-sm" data-goto-route="${esc(qs.bestRouteId)}">🧭 إزاي أروح الخريطة دي بالتفصيل؟ ◀</button>` : ""}
        </div>
        <div class="quick-tile">
          <div class="quick-tile-label">📈 نقط الـ Stats (AP)</div>
          <div class="quick-tile-val">${esc(qs.statFocus)}</div>
        </div>
      </div>

      ${
        stage.id === "stage-0"
          ? `<div style="padding:14px 24px 0;"><div class="callout callout-info" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:0;"><div><strong>👶 أول مرة تفتح اللعبة ومش عارف تحط النقط والمهارات في الكيبورد؟</strong><div>شوف محاكاة نوافذ اللعبة بالصور خطوة بخطوة + 15 سؤال وإجابة للمبتدئين!</div></div><button type="button" class="btn-gold-sm" id="stage0ToBeginnerBtn" style="padding:8px 14px;">افتح الشرح المصور للمبتدئين ◀</button></div></div>`
          : ""
      }

      <div class="subtabs-bar" role="tablist" style="margin-top:16px;">
        ${SUBTABS.map(
          (t) => `<button type="button" class="subtab-btn ${state.subtab === t.id ? "active" : ""}" data-subtab="${t.id}">${esc(t.label)}</button>`
        ).join("")}
      </div>

      <div class="subtab-panel active">
        ${panelHtml}
      </div>

      <div class="stage-footer-nav">
        <button type="button" class="btn-nav-stage" id="prevStageBtn" ${state.stageIdx === 0 ? "disabled" : ""}>→ المرحلة السابقة</button>
        <button type="button" class="btn-nav-stage" id="nextStageBtn" ${state.stageIdx === STAGES.length - 1 ? "disabled" : ""}>المرحلة التالية ←</button>
      </div>
    `;
  }

  function renderFaqListHtml() {
    const q = state.faqQuery.trim().toLowerCase();
    const list = (BEGINNER.faqs || []).filter((item) => {
      if (!q) return true;
      return `${item.q} ${item.a}`.toLowerCase().includes(q);
    });
    if (!list.length) {
      return `<div class="callout callout-warn"><strong>مفيش أسئلة مطابقة لـ "${esc(state.faqQuery)}"</strong><div>جرب كلمة تانية زي كيبورد أو نجمات أو بوابة أو مهارة.</div></div>`;
    }
    return list
      .map(
        (item, idx) => `
      <details class="faq-card" ${idx < 3 && !q ? "open" : ""}>
        <summary>
          <span>${esc(item.q)}</span>
          <span class="q-tag q-lvl">إجابة</span>
        </summary>
        <div class="faq-body">
          <div>${esc(item.a)}</div>
          ${PROMPTS ? `<div class="ai-btn-bar">${renderAiBtn(PROMPTS.forFaq(item), "🤖 عايز شرح أطول للسؤال ده بالـ AI؟ انسخ برومبت", true)}</div>` : ""}
        </div>
      </details>
    `
      )
      .join("");
  }

  function renderBeginnerView() {
    const view = document.getElementById("view-beginner");
    if (!view) return;
    const intro = BEGINNER.intro || {};
    const stars = BEGINNER.starRule || {};
    const allTowns = BEGINNER.townMerchants || [];

    const topics = [
      { id: "move", label: "👣 1. الحركة والبوابات" },
      { id: "ui", label: "🖼️ 2. شاشات S و K والكيبورد" },
      { id: "taxis", label: "🚕 3. التاكسي الأبيض والسفن" },
      { id: "towns", label: "🏪 4. بيّاع البوشن في مدينتك" },
      { id: "dict", label: "🇰🇷 5. القاموس الكوري" },
      { id: "faq", label: "❓ 6. أسئلة المبتدئين" }
    ];
    const activeTab = topics.some((t) => t.id === state.beginnerTab) ? state.beginnerTab : "move";

    let topicHtml = "";
    if (activeTab === "move") {
      topicHtml = `
        <div class="panel-box" style="margin-bottom:0;">
          <h3>👣 أول مرة تتحرك في MapleLand؟ شوف الصور أولاً وبعدين 6 حركات تفهمك اللعبة في دقيقة!</h3>
          <div class="job-step-media-grid" style="margin-bottom:14px;">
            ${renderFigure("assets/ui/guide_controls_portals.png", "دليل الحركة، الضرب، قراءة الخريطة الصغيرة فوق عالشمال، ودخول البوابات بالصور", "الحركة والبوابات", "أساسيات الحركة والبوابات")}
            ${renderFigure("assets/blog/1610_3.png", "ده شكل البوابة الزرقاء المضيئة جوه اللعبة! اقف في نصها واضغط سهم لفوق (↑) تدخل الشاشة اللي بعدها — وبوابات الـ Minidungeon ☆ بنفس الشكل!", "شكل البوابة الزرقاء المضيئة", "دخول البوابة المضيئة")}
          </div>
          <div class="movement-basics-grid">
            ${(BEGINNER.movementBasics || [])
              .map(
                (mb) => `
              <div class="movement-basic-card">
                <span class="movement-basic-icon">${esc(mb.icon)}</span>
                <h5>${esc(mb.title)}</h5>
                <p>${esc(mb.text)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (activeTab === "ui") {
      topicHtml = `
        <div class="panel-box">
          <h3>🖼️ محاكاة شاشات اللعبة خطوة بخطوة (زرار S وزرار K والكيبورد وشحن النجوم 충전)</h3>

          <div class="ui-walkthrough-card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <h4 style="margin:0;color:var(--gold);font-size:1.04rem;">أولاً: إزاي تحط نقط القوة (AP) في شاشة <span class="mono">S</span></h4>
              ${PROMPTS ? renderAiBtn(PROMPTS.forBeginnerTopic("stats-ui", "شرح شاشة النقط AP (S)", "LUK أهم رقم، DEX على قد السلاح (25 عند 10، 40 عند Meba)، وممنوع لمس STR و INT."), "🤖 برومبت AI: شرح شاشة S بالتفصيل", true) : ""}
            </div>
            <div style="margin-bottom:10px;">
              ${renderFigure("assets/ui/guide_stat_s_window.png", "دليل شاشة النقط (S) بالصور: وصّل DEX لـ 25 قبل لفل 10 ثم كل باقي النقط في LUK!", "شاشة النقط S", "توزيع نقط القوة S")}
            </div>
            <div class="ui-walkthrough-grid">
              <div class="maple-win">
                <div class="maple-win-head">
                  <span>ABILITY (스탯창 — S)</span>
                  <span style="font-size:0.75rem;background:#10b981;color:#05261b;padding:1px 7px;border-radius:4px;">남은 AP: 5</span>
                </div>
                <div class="maple-win-body">
                  <div class="stat-ui-row highlight-ban">
                    <span><strong>STR (힘)</strong> · القوة</span>
                    <span>4 <span class="stat-plus-btn plus-ban">✕</span></span>
                  </div>
                  <div class="stat-ui-row highlight-sky">
                    <span><strong>DEX (민첩)</strong> · لشرط السلاح فقط</span>
                    <span>40 <span class="stat-plus-btn plus-active">▲</span></span>
                  </div>
                  <div class="stat-ui-row highlight-ban">
                    <span><strong>INT (지능)</strong> · السحر</span>
                    <span>4 <span class="stat-plus-btn plus-ban">✕</span></span>
                  </div>
                  <div class="stat-ui-row highlight-gold">
                    <span><strong>LUK (운)</strong> · قوتك الحقيقية!</span>
                    <span>55 <span class="stat-plus-btn plus-gold">▲</span></span>
                  </div>
                </div>
              </div>
              <div class="route-steps" style="margin:0;">
                <div class="route-step"><span class="step-num">1</span><div>لما تطلع لفل، افتح قايمة <strong>스탯</strong> بالضغط على زرار <span class="mono">S</span> (هتلاقي معاك 5 نقط في <strong>남은 AP</strong>).</div></div>
                <div class="route-step"><span class="step-num">2</span><div>قبل لفل 10: اضغط على السهم الأخضر جنب <strong>DEX (민첩)</strong> لحد ما يوصل الرقم <strong>25</strong> عشان التحول لحرامي.</div></div>
                <div class="route-step"><span class="step-num">3</span><div>بعد لفل 10: بص على سلاحك الجديد محتاج كام <strong>DEX</strong> (مثلاً 40 لسلاح لفل 20) ← ارفع DEX على قده بالظبط، وبعدين <strong>كل نقطك التانية حطها في LUK (운)</strong>!</div></div>
                <div class="route-step"><span class="step-num">4</span><div>ممنوع تلمس <strong>STR (힘)</strong> أو <strong>INT (지능)</strong> أبداً!</div></div>
              </div>
            </div>
          </div>

          <div class="ui-walkthrough-card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <h4 style="margin:0;color:var(--gold);font-size:1.04rem;">ثانياً: إزاي تطور المهارات (SP) وتفتح شاشة <span class="mono">K</span></h4>
              ${PROMPTS ? renderAiBtn(PROMPTS.forBeginnerTopic("skills-ui", "شرح شاشة المهارات SP (K)", "فتح K بالضغط عليها، التبديل بين تبويبات 1차/2차/3차/4차، التفرقة بين Passive و Active."), "🤖 برومبت AI: شرح شاشة K", true) : ""}
            </div>
            <div style="margin-bottom:10px;">
              ${renderFigure("assets/ui/guide_skill_k_keyboard.png", "إزاي تطوّر المهارات في (K) وتسحبها للكيبورد + شرط 남은 SP = 0 عند الترقية", "شاشة المهارات K والكيبورد", "شاشة المهارات K")}
            </div>
            <div class="ui-walkthrough-grid">
              <div class="maple-win">
                <div class="maple-win-head">
                  <span>SKILL (스킬창 — K)</span>
                  <span style="font-size:0.75rem;background:#f59e0b;color:#171002;padding:1px 7px;border-radius:4px;">남은 SP: 3</span>
                </div>
                <div class="maple-win-body">
                  <div class="maple-tabs-row">
                    <div class="maple-tab active">1차 도적</div>
                    <div class="maple-tab">2차 어쌔신</div>
                    <div class="maple-tab">3차 허밋</div>
                    <div class="maple-tab">4차 나이트로드</div>
                  </div>
                  <div class="skill-ui-row">
                    <img src="assets/skills/keen_eyes.png" alt="Keen Eyes" />
                    <div class="skill-ui-meta"><strong>킨 아이즈 (Keen Eyes)</strong><span>Lv.8 · تطويل المسافة</span></div>
                    <span class="maple-action-tag tag-passive">تلقائية</span>
                    <span class="stat-plus-btn plus-active">+</span>
                  </div>
                  <div class="skill-ui-row" style="border-color:#f59e0b;">
                    <img src="assets/skills/lucky_seven.png" alt="Lucky Seven" />
                    <div class="skill-ui-meta"><strong>럭키 세븐 (Lucky Seven)</strong><span>Lv.20 · الضربة الأساسية</span></div>
                    <span class="maple-action-tag tag-drag">اسحب عالكيبورد!</span>
                    <span class="stat-plus-btn plus-gold">+</span>
                  </div>
                  <div class="skill-ui-row" style="border-color:rgba(239,68,68,0.5);">
                    <img src="assets/skills/double_stab.png" alt="Double Stab" />
                    <div class="skill-ui-meta"><strong>더블 스탭 (Double Stab)</strong><span>مهارة خنجر — لا تستخدمها</span></div>
                    <span class="maple-action-tag tag-ban">🚫 ممنوع</span>
                  </div>
                </div>
              </div>
              <div class="route-steps" style="margin:0;">
                <div class="route-step"><span class="step-num">1</span><div>اضغط حرف <span class="mono">K</span> هتفتحلك شاشة <strong>스킬</strong>، ومع كل لفل بتاخد 3 نقط مهارة.</div></div>
                <div class="route-step"><span class="step-num">2</span><div>لو اتحولت وظيفة جديدة عند لفل 30 أو 70 أو 120، دوس على التبويب الجديد فوق (<strong>2차 / 3차 / 4차</strong>) عشان تظهرلك المهارات الجديدة!</div></div>
                <div class="route-step"><span class="step-num">3</span><div>اضغط زرار <strong>[+]</strong> جنب المهارة، واسحب مهارات الضرب والبافات بالماوس لشريط الكيبورد أسفل يمين الشاشة!</div></div>
              </div>
            </div>
          </div>

          <div class="ui-walkthrough-card">
            <h4 style="margin:0 0 8px;color:var(--gold);font-size:1.04rem;">ثالثاً: أحسن توزيعة أزرار كيبورد جاهزة لحرامي النجوم</h4>
            <div class="quickslot-grid">
              ${(BEGINNER.quickslotPreset || [])
                .map(
                  (q) => `
                <div class="quickslot-cell">
                  <span class="quickslot-key">${esc(q.key)}</span>
                  <img src="${esc(q.img)}" alt="${esc(q.label)}" />
                  <span class="quickslot-label">${esc(q.label)}</span>
                  <span class="quickslot-kr">${esc(q.kr)}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="ui-walkthrough-card" style="margin-bottom:0;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <h4 style="margin:0;color:var(--gold);font-size:1.04rem;">رابعاً: إزاي تشحن النجمات الفاضية (<span class="mono">충전</span>) بدل ما ترميها!</h4>
              ${PROMPTS ? renderAiBtn(PROMPTS.forBeginnerTopic("stars-portal", "شحن النجمات (충전)", (stars.steps || []).join(" | ")), "🤖 برومبت AI: شرح شحن النجمات", true) : ""}
            </div>
            <div style="margin-bottom:12px;">
              ${renderFigure("assets/ui/guide_shop_recharge.png", "شرح مصور جوه المحل (상점): التاب التاني 소비 ثم اضغط زرار 충전 الأصفر عشان تشحن النجوم الفاضية!", "شحن النجمات في المتجر", "شحن النجمات 충전")}
            </div>
            <div class="maple-win" style="max-width:560px;">
              <div class="maple-win-head">
                <span>상점 (المتجر) · شحن 표창</span>
                <span style="font-size:0.74rem;color:#6ee7b7;">إوعى ترمي النجمة الفاضية!</span>
              </div>
              <div class="maple-win-body">
                <div class="maple-tabs-row">
                  <div class="maple-tab">장비 (لبس)</div>
                  <div class="maple-tab active">소비 (بوشن & نجمات)</div>
                  <div class="maple-tab">기타 (غنايم)</div>
                </div>
                <div class="skill-ui-row" style="border-color:#f59e0b;">
                  <img src="assets/items/star_kumbi.png" alt="Kumbi Star" />
                  <div class="skill-ui-meta"><strong>금비 표창 (الكمية الحالية: 0)</strong><span>دوس على زرار الشحن الأصفر اللي جنبها جوه المحل</span></div>
                  <span class="maple-action-tag tag-drag" style="background:var(--gold);color:#171002;font-weight:900;">충전 (شحن!)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel-box" style="margin-bottom:0;">
          <h3>⌨️ ملخص اختصارات الكيبورد السريعة</h3>
          <div class="hotkey-grid">
            ${(BEGINNER.hotkeys || [])
              .map(
                (hk) => `
              <div class="hotkey-card">
                <div class="keycap">${esc(hk.key)}</div>
                <div>
                  <strong style="display:block;font-size:0.92rem;color:var(--text-main);">${esc(hk.title)}</strong>
                  <span style="font-size:0.81rem;color:var(--text-muted);">${esc(hk.desc)}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (activeTab === "taxis") {
      topicHtml = `
        <div class="panel-box" style="margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">🚕 التاكسي الأبيض (중형택시) والسفن والقوائم الكورية بالصور</h3>
            ${PROMPTS ? renderAiBtn(PROMPTS.forBeginnerTopic("taxis", "التاكسيات وسفر القارات والقوائم الكورية في MapleLand", (BEGINNER.travelNpcs || []).map((t) => `${t.npc} (${t.cost}): ${t.use}`).join(" | ")), "🤖 برومبت AI: شرح التاكسيات والسفن", true) : ""}
          </div>
          <div class="job-step-media-grid" style="margin-bottom:14px;">
            ${renderFigure("assets/ui/guide_white_vs_black_taxi.png", "الفرق بين التاكسي الأبيض العادي للمدن (중형택시 ✅) والتاكسي الأسود الفخ (모범택시 🚫)", "التاكسي الأبيض والأسود", "التاكسي الأبيض مقابل الأسود")}
            ${renderFigure("assets/ui/guide_orbis_ship_balrog.png", "دليل مركب إلينيا والكابينة (선실) ومطار أورابيس (이프) وتذاكر القارات بالصور", "مركب إلينيا ومطار أورابيس", "السفر بين القارات بالصور")}
          </div>
          ${renderWhiteTaxiInteractiveBox()}
          <div class="grid-2" style="margin-top:14px;">
            ${(BEGINNER.travelNpcs || [])
              .map(
                (n) => `
              <div class="gear-card" style="flex-direction:column;align-items:stretch;">
                ${n.minimap ? `<div>${renderMiniMapThumb(n.minimap, "مكان المواصلات على الخريطة", n.npc, n.where, n.portal)}</div>` : ""}
                <div class="gear-icon-frame"><img src="${esc(n.img)}" alt="${esc(n.npc)}" class="pixel-art" /></div>
                <div class="gear-info" style="flex:1;">
                  <span class="gear-slot-tag">${esc(n.cost)}</span>
                  <h4>${esc(n.npc)}</h4>
                  <p><strong>تلاقيه فين بالظبط:</strong> ${esc(n.where)}<br/><strong>يعملك إيه:</strong> ${esc(n.use)}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          ${
            (BEGINNER.menuGuides || []).length
              ? `
            <div style="margin-top:18px;padding-top:16px;border-top:1px dashed var(--border);">
              <h4 style="margin:0 0 6px;color:var(--gold);font-size:1.05rem;">📋 دليل القوائم الكورية المصوّرة بالرقم (طابق صورة الـ NPC والرقم!)</h4>
              <div class="korean-menus-grid">
                ${(BEGINNER.menuGuides || [])
                  .map(
                    (mg) => `
                  <div class="korean-menu-card" id="${esc(mg.id || "")}">
                    <h5>${esc(mg.title)}</h5>
                    ${renderMenuPickBox({ npc: mg.title, npcImg: mg.npcImg, items: mg.items })}
                    <p style="margin-top:8px;margin-bottom:0;">${esc(mg.subtitle)}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
              : ""
          }
        </div>
      `;
    } else if (activeTab === "towns") {
      const selectedTown = state.beginnerTownId || "kerning";
      const townIdsToShow = state.townQuery.trim()
        ? null
        : selectedTown === "all"
        ? null
        : [selectedTown];
      topicHtml = `
        <div class="panel-box" id="beginnerTownMerchantsSection" style="margin-bottom:0;">
          <h3>🏪 اختار المدينة اللي إنت واقف فيها حالياً — وهتشوف بيّاع البوشن والتاكسي بتاعها بس!</h3>
          <div class="town-picker-bar">
            <label for="beginnerTownSelect" style="font-weight:800;font-size:0.9rem;color:#7dd3fc;">📍 أنا واقف دلوقتي في مدينة:</label>
            <select id="beginnerTownSelect" class="town-picker-select">
              ${allTowns
                .map(
                  (tm) => `<option value="${esc(tm.id)}" ${selectedTown === tm.id ? "selected" : ""}>${esc(tm.shortNameAr || `${tm.krCity} — ${tm.city}`)}</option>`
                )
                .join("")}
              <option value="all" ${selectedTown === "all" ? "selected" : ""}>📚 عرض كل الـ ${allTowns.length} مدينة تحت بعض</option>
            </select>
          </div>
          <div class="filter-bar">
            <input type="search" id="townSearchInput" placeholder="أو ابحث باسم أي مدينة بالعربي أو الكوري أو الإنجليزي (مثلاً: 커닝시티, Kerning, Magatia, Leafre)..." value="${esc(state.townQuery)}" />
          </div>
          <div id="townMerchantsContainer" class="${townIdsToShow ? "single-city-wrap" : ""}">
            ${renderTownMerchantCards(townIdsToShow, state.townQuery)}
          </div>
        </div>
      `;
    } else if (activeTab === "dict") {
      topicHtml = `
        <div class="panel-box" style="margin-bottom:0;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <h3 style="margin:0;">🇰🇷 قاموس أهم الكلمات والأزرار الكورية اللي بتظهر قدامك في MapleLand</h3>
            ${PROMPTS ? renderAiBtn(PROMPTS.forBeginnerTopic("korean-screen", "قراءة وترجمة الشاشات والرسائل الكورية", (BEGINNER.koreanDictionary || []).map((k) => `${k.kr}: ${k.mean}`).join(" | ")), "🤖 برومبت AI: ازاي أقرأ أي رسالة كوري تطلعلي", true) : ""}
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>الكلمة الكوري زي ما مرسومة في اللعبة</th>
                  <th>معناها بالمصري البسيط</th>
                </tr>
              </thead>
              <tbody>
                ${(BEGINNER.koreanDictionary || [])
                  .map(
                    (d) => `
                  <tr>
                    <td><span class="skill-kr-big" style="font-size:1.04rem;">${esc(d.kr)}</span></td>
                    <td>${esc(d.mean)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      topicHtml = `
        <div class="panel-box" id="beginnerFaqSection" style="margin-bottom:0;">
          <h3>❓ أسئلة المبتدئين المشهورة (كل سؤال ييجي في بالك لو أول مرة تلعب!)</h3>
          <div class="filter-bar">
            <input type="search" id="faqSearchInput" placeholder="ابحث عن أي سؤال (مثلاً: كيبورد، نجمات، بوابة، زحمة، سفينة، تحول، بوشن)..." value="${esc(state.faqQuery)}" />
          </div>
          <div id="faqListContainer">
            ${renderFaqListHtml()}
          </div>
        </div>
      `;
    }

    view.innerHTML = `
      <div class="callout callout-tip" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
        <div style="flex:1;min-width:260px;">
          <strong style="font-size:1.08rem;">👶 ${esc(intro.title)}</strong>
          <div style="font-size:0.92rem;">بدل الزحمة: اختار الحاجة الوحيدة اللي عايز تعرفها دلوقتي من الزراير تحت!</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn-lvl-adj" data-go-onboarding="0">🚀 شرح عمل الشخصية وجزيرة البداية</button>
          <button type="button" class="btn-next-wizard" data-go-mylevel="1">🧭 ارجع لمكاني ولفلي الحالي ⬅️</button>
        </div>
      </div>

      <div class="beginner-topic-tabs" role="tablist" aria-label="أقسام أساسيات المبتدئين">
        ${topics
          .map(
            (t) => `<button type="button" class="beginner-topic-btn ${activeTab === t.id ? "active" : ""}" data-beginner-tab="${esc(t.id)}">${esc(t.label)}</button>`
          )
          .join("")}
      </div>

      ${topicHtml}
    `;
  }

  function renderTravelResultsHtml() {
    const q = state.travelQuery.trim().toLowerCase();
    const filtered = TRAVEL_ATLAS.filter((item) => {
      if (!q) return true;
      const hay = [
        item.region,
        item.krRegion,
        ...(item.annotatedMaps || []).flatMap((m) => [m.title, m.subtitle, ...(m.nodes || []).flatMap((n) => [n.kr, n.en])]),
        ...(item.routes || []).flatMap((r) => [r.title, ...(r.steps || []).flatMap((s) => [s.fromKr, s.fromEn, s.toKr, s.toEn, s.text])])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      return `<div class="callout callout-warn"><strong>مفيش نتائج مطابقة للبحث "${esc(state.travelQuery)}"</strong><div>جرب البحث باسم قارة أو مدينة أو خريطة (مثلاً: Sahel, Leafre, Magatia, Tulkas, Spinel, Eos, Squids, Oblivion).</div></div>`;
    }

    return filtered
      .map((reg, rIdx) => {
        const isLazy = rIdx > 0;
        return `
      <div class="panel-box">
        <div style="margin-bottom:12px;">
          <h3 style="margin:0 0 4px;">🌍 ${esc(reg.region)}</h3>
          <span class="skill-kr-big">${esc(reg.krRegion)}</span>
        </div>
        ${(reg.annotatedMaps || []).map((wm) => renderAnnotatedWorldMap(wm, isLazy)).join("")}
        ${
          (reg.extraImages || []).length
            ? `<div class="map-media-grid ${(reg.extraImages || []).length > 1 ? "two-col" : ""}" style="padding:0;margin-bottom:14px;">${reg.extraImages
                .map((ex) => renderFigure(ex.src, ex.caption, ex.caption, reg.region, "", isLazy))
                .join("")}</div>`
            : ""
        }
        ${renderDetailedRoutes(reg.routes, isLazy)}
      </div>
    `;
      })
      .join("");
  }

  function renderTravelAtlasView() {
    const view = document.getElementById("view-travel");
    if (!view) return;
    view.innerHTML = `
      <div class="filter-bar">
        <input type="search" id="travelSearchInput" placeholder="ابحث عن أي خريطة أو مدينة أو طريق (مثلاً: Leafre, Eos, Magatia, Tulkas, Spinel, Squids, Oblivion)..." value="${esc(state.travelQuery)}" />
      </div>
      <div id="travelResultsContainer">${renderTravelResultsHtml()}</div>
    `;
  }

  function renderGearDropRowsHtml() {
    const dropRows = (GEAR_DATA.dropTables && GEAR_DATA.dropTables[state.gearDropTab]) || [];
    const dq = state.gearDropQuery.trim().toLowerCase();
    const filteredDrops = dropRows.filter((row) => {
      if (!dq) return true;
      return `${row.level} ${row.item} ${row.monsters} ${row.source}`.toLowerCase().includes(dq);
    });
    if (!filteredDrops.length) {
      return `<tr><td colspan="4" style="text-align:center;color:var(--crimson);">مفيش قطع مطابقة للبحث "${esc(state.gearDropQuery)}" في القسم ده.</td></tr>`;
    }
    return filteredDrops
      .map(
        (r) => `
      <tr>
        <td class="mono">${esc(r.level)}</td>
        <td><strong>${esc(r.item)}</strong></td>
        <td>${esc(r.monsters)}</td>
        <td>${esc(r.source)}</td>
      </tr>
    `
      )
      .join("");
  }

  function renderInlineQuizRowsHtml() {
    const q = (state.inlineQuizQuery || "").trim().toLowerCase();
    const list = (TOOLS_DATA.quiz60 || []).filter((item) => {
      if (!q) return true;
      return `${item.no} ${item.questionKr} ${item.answerKr} ${item.arHint}`.toLowerCase().includes(q);
    });
    const shown = list.slice(0, 6);
    if (!shown.length) {
      return `<div style="color:#fca5a5;font-size:0.86rem;margin-top:8px;">مفيش سؤال مطابق لـ "${esc(state.inlineQuizQuery)}" — جرب حرفين كوري من السؤال (مثلاً: 도둑 أو 하인즈 أو 스톤볼).</div>`;
    }
    return shown
      .map(
        (it) => `
      <div class="inline-quiz-row">
        <div style="flex:1;min-width:220px;">
          <strong style="color:#fde68a;font-size:0.88rem;">#${it.no} · ${esc(it.questionKr)}</strong>
          <span style="display:block;font-size:0.78rem;color:#cbd5e1;">${esc(it.arHint)}</span>
        </div>
        <span class="tier-pill-best" style="font-size:0.84rem;">✅ ${esc(it.answerKr)}</span>
      </div>
    `
      )
      .join("");
  }

  function renderGearView() {
    const view = document.getElementById("view-gear");
    if (!view) return;
    promptRegistry.clear();

    const refTab = ["weapons", "cities", "controls"].includes(state.refTab) ? state.refTab : "weapons";
    const allTowns = BEGINNER.townMerchants || [];
    const selectedTown = state.beginnerTownId || "kerning";
    const townIdsToShow = state.townQuery.trim() ? null : selectedTown === "all" ? null : [selectedTown];

    const dropCategories = [
      { key: "hats", label: "🎩 الخوذ" },
      { key: "gloves", label: "🧤 القفازات" },
      { key: "shoes", label: "🥾 الأحذية" },
      { key: "overallsAndSets", label: "👘 الأفرولات والطقم" },
      { key: "capesAndEarrings", label: "🧣 الكيب والحلقان" },
      { key: "belts", label: "🥋 الأحزمة (الحزام!)" }
    ];

    let tabBody = "";
    if (refTab === "weapons") {
      tabBody = `
      <div class="panel-box">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">🛒 إزاي تشتري سلاح أو نجوم من السوق الكوري (بدون كتابة كوري!)</h3>
          ${PROMPTS ? renderAiBtn(PROMPTS.forGearGlobalSection("اختيار الأسلحة وترقياتها وشراء السوق من لفل 10 لـ 120", (GEAR_DATA.claws || []).map((c) => `Lv.${c.level} ${c.name} (${c.reqDex}): ${c.note}`)), "🤖 برومبت AI: شرح السوق والأسلحة", true) : ""}
        </div>
        <div class="job-step-media-grid" style="margin-bottom:14px;">
          ${renderFigure("assets/ui/guide_market_search_buy.png", "انسخ الكلمة الكوري من هنا ← افتح السوق (거래소) ← الصق بـ Ctrl+V ← اختار الأرخص واشترِ!", "الشراء من السوق الكوري", "الشراء من السوق الكوري")}
          ${renderFigure("assets/ui/guide_shop_recharge.png", "ولما النجوم تفضى (0개) إوعى ترميها! دوس زرار (충전) جوه أي بياع بوشن عشان تشحنها!", "شحن النجمات 충전", "شحن النجمات في المحل")}
        </div>
      </div>

      <div id="budget-gear-panel" class="panel-box">
        <h3 style="margin:0 0 6px;">💰 1. أرخص جير يرفع ضررك ودقتك بسرعة (الحزام + اللبس الاقتصادي!)</h3>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">دي القطع الرخيصة أو المجانية اللي ناس كتير بتنساها — بتوفّر ملايين ميزو وبترفع ضررك وسرعتك فوراً!</p>
        <div class="gear-grid">
          ${(GEAR_DATA.budgetEssentials || [])
            .map(
              (b) => `
            <div class="gear-card">
              <div class="gear-icon-frame"><img src="${esc(b.icon)}" alt="${esc(b.name)}" class="pixel-art" /></div>
              <div class="gear-info">
                <div class="gear-meta-tags">
                  <span class="gear-slot-tag">لفل ${esc(b.level)} · ${esc(b.slotAr)}</span>
                  ${renderPriorityBadge(b.priority)}
                </div>
                <h4>${esc(cleanKrLabel(b.name) || b.name)}</h4>
                <p><strong>السعر / المصدر:</strong> ${esc(b.priceAr)}<br/><strong>الفايدة:</strong> ${esc(b.statsAr)}<br/>${esc(b.tipAr)}</p>
                ${b.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(b.copyKr, "انسخ للبحث في السوق")}</div>` : ""}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="panel-box">
        <h3 style="margin:0 0 12px;">🗡️ 2. أسلحة الحرامي (아대) من لفل 10 لـ 120 + زرار نسخ الاسم الكوري</h3>
        <div class="gear-grid">
          ${(GEAR_DATA.claws || [])
            .map(
              (c) => `
            <div class="gear-card">
              <div class="gear-icon-frame"><img src="${esc(c.icon)}" alt="${esc(c.name)}" class="pixel-art" /></div>
              <div class="gear-info">
                <div class="gear-meta-tags">
                  <span class="gear-slot-tag">لفل ${c.level} · ${esc(c.reqDex)}</span>
                  ${renderPriorityBadge(c.priority)}
                </div>
                <h4>${esc(cleanKrLabel(c.name) || c.name)}</h4>
                <p><strong>تجيبه منين:</strong> ${esc(c.source)}<br/>${esc(c.note)}</p>
                ${c.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(c.copyKr, "انسخ للبحث في السوق")}</div>` : ""}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="panel-box">
        <h3 style="margin:0 0 12px;">⭐ 3. نجوم الرمي (표창) بالترتيب + زرار نسخ الاسم الكوري للسوق</h3>
        <div class="gear-grid">
          ${(GEAR_DATA.stars || [])
            .map(
              (s) => `
            <div class="gear-card">
              <div class="gear-icon-frame"><img src="${esc(s.icon)}" alt="${esc(s.name)}" class="pixel-art" /></div>
              <div class="gear-info">
                <div class="gear-meta-tags">
                  <span class="gear-slot-tag">لفل ${s.level} · ${esc(s.att)}</span>
                  ${renderPriorityBadge(s.priority)}
                </div>
                <h4>${esc(cleanKrLabel(s.name) || s.name)}</h4>
                <p>${esc(s.advice)}</p>
                ${s.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(s.copyKr, "انسخ للبحث في السوق")}</div>` : ""}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <details class="tier-details tier-alts" style="margin-bottom:14px;">
        <summary>
          <div>
            <span>📜 4. أماكن تجار لفات التقوية 100% (روب الحمام والجزمة — اضغط للفتح)</span>
            <span class="tier-summary-sub">تاجر أريانت تولكاس (트루카스) وتاجر إياوس 44 (미르겔)</span>
          </div>
        </summary>
        <div class="tier-details-body">
          <div class="grid-2">
            ${(GEAR_DATA.scrollMerchants || [])
              .map(
                (m) => `
              <div class="map-card">
                <div class="map-card-head">
                  <div>
                    <h4>${esc(m.npc)}</h4>
                    <span class="kr-tag">${esc(m.region)}</span>
                  </div>
                  <span class="map-badge badge-primary">${esc(m.price)}</span>
                </div>
                <div style="padding:12px 16px 0;">
                  ${renderFigure(m.image, m.caption, m.npc, m.npc)}
                </div>
                <div class="map-card-body">
                  <ul class="map-meta-list">
                    <li><strong>الطريق الدقيق:</strong> ${esc(m.path)}</li>
                    <li><strong>أهم اللفات الحصرية:</strong> ${esc(m.exclusive)}</li>
                  </ul>
                  ${PROMPTS ? `<div class="ai-btn-bar">${renderAiBtn(PROMPTS.forScrollMerchant(m), "🤖 برومبت AI: شرح الطريق لتاجر اللفات ده", true)}</div>` : ""}
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </details>

      <details class="tier-details tier-extras">
        <summary>
          <div>
            <span>🦊 5. جداول الأحزمة والطواقي واللبس والجوانتيات (اضغط للفتح)</span>
            <span class="tier-summary-sub">الحزام (허리띠) والطاقية الخوص (갈색 삿갓) والجوانتي البني (노가다 목장갑) هما الأهم</span>
          </div>
        </summary>
        <div class="tier-details-body">
          <div class="panel-box" style="margin-bottom:0;">
            <div class="subtabs-bar" style="background:transparent;border:none;padding:0 0 12px;">
              ${dropCategories
                .map(
                  (cat) => `
                <button type="button" class="subtab-btn ${state.gearDropTab === cat.key ? "active" : ""}" data-drop-tab="${cat.key}">${esc(cat.label)}</button>
              `
                )
                .join("")}
            </div>
            <div class="filter-bar">
              <input type="search" id="gearDropSearchInput" placeholder="ابحث باسم القطعة أو الوحش أو اللفل (مثلاً: 삿갓, 가운)..." value="${esc(state.gearDropQuery)}" />
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>اللفل</th>
                    <th>اسم القطعة</th>
                    <th>الوحوش / المميزات</th>
                    <th>تجيبه منين</th>
                  </tr>
                </thead>
                <tbody id="gearDropTableBody">
                  ${renderGearDropRowsHtml()}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </details>
      `;
    } else if (refTab === "cities") {
      tabBody = `
      <div class="panel-box">
        <h3 style="margin:0 0 10px;">🚕 التاكسي الأبيض (중형택시 ✅) والسفن بين القارات بالصور</h3>
        <div class="job-step-media-grid" style="margin-bottom:14px;">
          ${renderFigure("assets/ui/guide_white_vs_black_taxi.png", "الفرق بين التاكسي الأبيض للمدن (중형택시 ✅) والتاكسي الأسود الفخ (모범택시 🚫)", "التاكسي الأبيض والأسود", "التاكسي الأبيض مقابل الأسود")}
          ${renderFigure("assets/ui/guide_orbis_ship_balrog.png", "دليل مركب إلينيا والكابينة (선실) ومطار أورابيس (이프) بالصور", "مركب إلينيا ومطار أورابيس", "السفر بين القارات بالصور")}
        </div>
        ${renderWhiteTaxiInteractiveBox()}
      </div>

      <div class="panel-box" id="beginnerTownMerchantsSection" style="margin-bottom:0;">
        <h3>🏪 اختار المدينة اللي واقف فيها حالياً — شوف خريطتها وبيّاع البوشن وشحن النجمات (충전) والتاكسي</h3>
        <div class="town-picker-bar">
          <label for="beginnerTownSelect" style="font-weight:800;font-size:0.9rem;color:#7dd3fc;">📍 أنا واقف دلوقتي في مدينة:</label>
          <select id="beginnerTownSelect" class="town-picker-select">
            ${allTowns
              .map(
                (tm) => `<option value="${esc(tm.id)}" ${selectedTown === tm.id ? "selected" : ""}>${esc(tm.shortNameAr || `${tm.krCity} — ${tm.city}`)}</option>`
              )
              .join("")}
            <option value="all" ${selectedTown === "all" ? "selected" : ""}>📚 عرض كل الـ ${allTowns.length} مدينة</option>
          </select>
        </div>
        <div class="filter-bar">
          <input type="search" id="townSearchInput" placeholder="أو ابحث باسم المدينة بالعربي أو الكوري (مثلاً: 커닝시티, كيرنينج, ماجاتيا, ليفري)..." value="${esc(state.townQuery)}" />
        </div>
        <div id="townMerchantsContainer" class="${townIdsToShow ? "single-city-wrap" : ""}">
          ${renderTownMerchantCards(townIdsToShow, state.townQuery)}
        </div>
      </div>
      `;
    } else {
      tabBody = `
      <div class="panel-box">
        <h3>⌨️ دليل الزراير والبوابات وشاشات [S] و [K] بالصور</h3>
        <div class="job-step-media-grid" style="margin-bottom:14px;">
          ${renderFigure("assets/ui/guide_controls_portals.png", "الحركة، الضرب، دخول البوابات بسهم فوق (↑)، ورموز الخريطة الصغيرة فوق عالشمال", "الحركة والبوابات", "أساسيات الحركة والبوابات")}
          ${renderFigure("assets/ui/guide_stat_s_window.png", "شاشة نقط القوة (S): DEX على قد السلاح وكل الباقي في LUK", "شاشة النقط S", "توزيع النقط S")}
          ${renderFigure("assets/ui/guide_skill_k_keyboard.png", "شاشة المهارات (K): تطوير المهارات بزرار [+] وسحبها بالماوس على الكيبورد", "شاشة المهارات K", "شاشة المهارات K")}
          ${renderFigure("assets/ui/guide_shop_recharge.png", "شحن النجوم الفاضية بزرار (충전) جوه أي بياع بوشن", "شحن النجوم 충전", "شحن النجوم")}
        </div>
        <h4 style="margin:10px 0 8px;color:var(--gold);">⌨️ أفضل ترتيب زراير كيبورد جاهز:</h4>
        <div class="quickslot-grid">
          ${(BEGINNER.quickslotPreset || [])
            .map(
              (q) => `
            <div class="quickslot-cell">
              <span class="quickslot-key">${esc(q.key)}</span>
              <img src="${esc(q.img)}" alt="${esc(q.label)}" />
              <span class="quickslot-label">${esc(q.label)}</span>
              <span class="quickslot-kr">${esc(q.kr)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="panel-box">
        <h3>🇰🇷 قاموس الكلمات الكورية المهمة جوه اللعبة</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>الكلمة الكوري زي ما مرسومة في اللعبة</th>
                <th>معناها بالمصري البسيط</th>
              </tr>
            </thead>
            <tbody>
              ${(BEGINNER.koreanDictionary || [])
                .map(
                  (d) => `
                <tr>
                  <td><span class="skill-kr-big" style="font-size:1.04rem;">${esc(d.kr)}</span></td>
                  <td>${esc(d.mean)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-box" id="beginnerFaqSection" style="margin-bottom:0;">
        <h3>❓ أسئلة سريعة للمبتدئ</h3>
        <div class="filter-bar">
          <input type="search" id="faqSearchInput" placeholder="ابحث عن أي سؤال (مثلاً: كيبورد، نجمات، بوابة، سفينة، تحول)..." value="${esc(state.faqQuery)}" />
        </div>
        <div id="faqListContainer">
          ${renderFaqListHtml()}
        </div>
      </div>
      `;
    }

    view.innerHTML = `
      <div class="ref-sub-pills" role="tablist" aria-label="أقسام المرجع">
        <button type="button" class="beginner-topic-btn ${refTab === "weapons" ? "active" : ""}" data-ref-tab="weapons">🗡️ 1. الأسلحة والنجوم والسوق</button>
        <button type="button" class="beginner-topic-btn ${refTab === "cities" ? "active" : ""}" data-ref-tab="cities">🏪 2. بيّاع البوشن والتاكسي في كل مدينة</button>
        <button type="button" class="beginner-topic-btn ${refTab === "controls" ? "active" : ""}" data-ref-tab="controls">⌨️ 3. زراير اللعبة والقاموس الكوري</button>
        <button type="button" class="btn-next-wizard" data-go-journey="1" style="margin-right:auto;">🚀 ارجع لرحلتك خطوة بخطوة ⬅️</button>
      </div>
      ${tabBody}
    `;
  }

  function findRouteById(routeId) {
    if (!routeId) return null;
    for (const st of STAGES) {
      const found = (st.travel?.routes || []).find((r) => r.id === routeId);
      if (found) return { route: found, stage: st };
    }
    return null;
  }

  function goToChapter(chapterId, resetStep = true) {
    const chapters = LEVEL_GUIDE?.JOURNEY_CHAPTERS || [];
    const ch = chapters.find((c) => c.id === chapterId) || chapters[0];
    if (!ch) return;
    state.chapterId = ch.id;
    state.huntTab = "prep";
    if (ch.type === "hunt") {
      const br = (LEVEL_GUIDE?.LEVEL_BRACKETS || []).find((b) => b.min === ch.bracketMin);
      if (!br || state.myLevel < br.min || state.myLevel > br.max) {
        state.myLevel = ch.focusLvl || (br ? br.min : 10);
      }
    } else {
      state.myLevel = ch.focusLvl || 1;
    }
    state.routeShowAll = false;
    state.myStationIdx = 0;
    if (resetStep) {
      if (ch.type === "job") {
        state.myJobId = ch.jobId;
        state.myJobStepIdx = 0;
      } else if (ch.type === "onboarding") {
        state.onboardingIdx = 0;
      }
    }
    const hdrInput = document.getElementById("levelJumpInput");
    if (hdrInput) hdrInput.value = String(state.myLevel);
    saveUiState();
    if (state.view !== "journey") {
      switchView("journey");
    } else {
      renderJourneyView();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderJourneyChapterBar(chapters, ch, chIdx) {
    const pct = Math.max(5, Math.min(100, Math.round(((chIdx + 1) / chapters.length) * 100)));
    return `
      <div class="journey-topbar" data-active-chapter="${esc(ch.id)}">
        <div class="journey-topbar-row">
          <div class="journey-topbar-title">
            <span class="ob-card-badge">مرحلة ${chIdx + 1}/${chapters.length}</span>
            <h2>${esc(ch.shortLabel)}</h2>
          </div>
          <div class="journey-topbar-jump">
            <label for="journeyChapterSelect">نطّ لمرحلة:</label>
            <select id="journeyChapterSelect" class="town-picker-select">
              ${chapters
                .map(
                  (c) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${esc(c.shortLabel)}</option>`
                )
                .join("")}
            </select>
          </div>
        </div>
        <div class="journey-progress-track is-slim" aria-label="تقدمك في الرحلة ${pct}%">
          <div class="journey-progress-fill" style="width:${pct}%;"></div>
        </div>
      </div>
    `;
  }

  function renderJourneyOnboarding(ch, chIdx, chapters) {
    const steps = ONBOARDING.STEPS || [];
    const idx = Math.max(0, Math.min(steps.length - 1, state.onboardingIdx || 0));
    state.onboardingIdx = idx;
    const st = steps[idx];
    if (!st) return "";
    const nextCh = chapters[chIdx + 1];

    const visualsList = st.visuals && st.visuals.length
      ? st.visuals
      : st.bannerImg
      ? [{ src: st.bannerImg, caption: st.bannerCaption || st.title }]
      : [];

    const visualsHtml = visualsList.length
      ? `<div class="job-step-media-grid" style="margin-bottom:14px;">${visualsList.map((v) => renderFigure(v.src, v.caption || st.title, st.title, st.title)).join("")}</div>`
      : "";

    const npcsHtml =
      st.npcCards && st.npcCards.length
        ? `
        <div class="npc-strip-row" style="margin:12px 0;">
          ${st.npcCards
            .map(
              (nc) => `
            <div class="npc-inline-card">
              <img src="${esc(nc.img)}" alt="${esc(nc.name)}" class="pixel-art" />
              <div>
                <strong>${esc(nc.name)}</strong>
                ${nc.note ? `<span style="display:block;font-size:0.78rem;color:var(--text-muted);">${esc(nc.note)}</span>` : ""}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `
        : "";

    const nameGenHtml = st.hasNameGenerator
      ? `
        <div class="ai-name-box">
          <strong style="display:block;font-size:1.02rem;color:#e9d5ff;">🤖 صانع الأسماء الكورية (انسخ اسم جاهز أو ولّد بالـ AI)</strong>
          <div class="ai-name-form">
            <div class="calc-field" style="margin:0;">
              <label for="obNameIdeaInput">اسمك أو فكرة بالعربي</label>
              <input id="obNameIdeaInput" type="text" placeholder="مثلاً: كريم، شبح الليل، نجم..." value="${esc(state.nameIdea)}" />
            </div>
            <div class="calc-field" style="margin:0;">
              <label for="obNameStyleSelect">الستايل</label>
              <select id="obNameStyleSelect">
                <option value="nightlord_cool" ${state.nameStyle === "nightlord_cool" ? "selected" : ""}>🔥 فخم لحرامي النجوم</option>
                <option value="arabic_phonetic" ${state.nameStyle === "arabic_phonetic" ? "selected" : ""}>🗣️ نفس نطق اسمي بالعربي</option>
                <option value="short_rare" ${state.nameStyle === "short_rare" ? "selected" : ""}>💎 قصير ونادر (حرفين أو 3)</option>
              </select>
            </div>
            <button type="button" id="obGenerateAiNameBtn" class="btn-ai-copy-main" style="white-space:nowrap;">✨ ولّد 15 اسم كوري بالـ AI</button>
          </div>
          <div class="ai-name-samples" style="margin-top:12px;">
            ${(ONBOARDING.SAMPLE_KOREAN_NAMES || [])
              .map(
                (nm) => `
              <div class="name-sample-chip">
                <div>
                  <strong>${esc(nm.kr)}</strong>
                  <small>${esc(nm.mean)} · (${esc(nm.pron)})</small>
                </div>
                ${renderCopyKrBtn(nm.kr, "انسخ")}
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const maxObReached = Math.max(idx, state.maxObStep || 0);
    state.maxObStep = maxObReached;
    return `
      <div class="ob-progress-bar" role="tablist" aria-label="خطوات البداية وعمل الشخصية">
        ${steps
          .map(
            (s, i) => `
          <button type="button" class="ob-step-pill ${i === idx ? "active" : i < idx ? "is-done" : ""}" data-ob-idx="${i}" ${i > maxObReached ? "disabled" : ""}>
            ${i < idx ? "✅ " : i > maxObReached ? "🔒 " : ""}${esc(s.shortTab)}
          </button>
        `
          )
          .join("")}
      </div>

      <article class="ob-focus-card">
        <div style="margin-bottom:10px;">
          <span class="ob-card-badge">${esc(st.badge)}</span>
          <h3>${esc(st.title)}</h3>
          <div class="ob-kr-headline" style="margin-bottom:0;">
            <span class="map-giant-kr" style="font-size:1.02rem;">${esc(st.krHeadline)}</span>
            ${st.copyKr ? renderCopyKrBtn(st.copyKr, "انسخ الكلمة الكوري") : ""}
          </div>
        </div>

        ${visualsHtml}
        ${st.minimapImg && !(st.visuals || []).some((v) => String(v.src || "").includes("assets/maps/")) ? `<div style="margin:12px 0;">${renderFigure(st.minimapImg, `شكل الخريطة: ${st.krHeadline}`, st.title, st.title)}</div>` : ""}
        ${npcsHtml}
        ${st.menuPick ? renderMenuPickBox(st.menuPick) : ""}
        ${st.arrivedCity ? renderCityArrivalBanner(st.arrivedCity) : ""}

        <ul class="ob-bullet-list">
          ${(st.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>

        ${nameGenHtml}

        <div class="my-next-step-bar">
          ${idx > 0 ? `<button type="button" class="btn-lvl-adj" id="obPrevBtn">➡️ الخطوة السابقة</button>` : "<span></span>"}
          ${
            st.finishToLevel10Job
              ? `<button type="button" class="btn-next-wizard" id="obFinishToLvl10Btn">🎉 خلصت البداية ووصلت كيرنينج! ادخل الترقية لحرامي ⬅️</button>`
              : `<button type="button" class="btn-next-wizard" id="obNextBtn">✅ عملت خطوة ${idx + 1}/${steps.length} — هات خطوة ${idx + 2} ⬅️</button>`
          }
        </div>
      </article>
    `;
  }

  function buildReverseWalkBackSteps(prevBr) {
    if (!prevBr) return [];
    const prevKey = prevBr.chainKey || prevBr.routeId || "";
    const prevChain = LEVEL_GUIDE?.ROUTE_SCREEN_CHAINS?.[prevKey] || [];
    if (!prevChain.length) return [];
    const reversed = [...prevChain].reverse();
    return reversed
      .map((item) => {
        const krText = String(item.kr || "").trim();
        if (!krText) return "";
        if (krText.includes("→")) {
          const parts = krText.split("→").map((p) => p.trim()).filter(Boolean);
          if (parts.length >= 2) {
            return `${parts[parts.length - 1]} ← ${parts[0]}`;
          }
        }
        return krText;
      })
      .filter(Boolean);
  }

  function getSmartRouteEntryInfo(br, chainKey) {
    const brackets = LEVEL_GUIDE?.LEVEL_BRACKETS || [];
    const idx = brackets.findIndex((b) => b.min === br?.min && b.max === br?.max);
    const prevBr = idx > 0 ? brackets[idx - 1] : null;

    const directMap = {
      "rt-1-hhg1": "✅ إنت بالفعل في مدينة كيرنينج (커닝시티) بعد التخصص الأول — ابدأ خطوة 1 تحت فوراً!",
      "rt-2-sahel-stay": "✅ مش محتاج ترجع المدينة! إنت بالفعل واقف في صحراء ساهيل 2 (사헬지대 2).",
      "rt-3-magatia-c1": "✅ مش محتاج ترجع المدينة! الطريق ده بيبدأ مباشرة من مكان فارمك اللي فات (사헬지대 2).",
      "rt-3-magatia-c2-step": "✅ مش محتاج ترجع المدينة! بوابة واحدة يمين مباشرة من معمل C-1 لمعمل C-2."
    };
    if (directMap[chainKey]) {
      return { mode: "direct", text: directMap[chainKey] };
    }

    const returnMap = {
      15: {
        fromSpot: "ساحة الصيد 1 (헤네시스 사냥터 1)",
        targetTown: "مدينة هينيسيس (헤네시스)",
        fastScrollText: "دوس دبل كليك على لفة الرجوع (마을 귀환 주문서) أو امشي بوابة واحدة يمين ترجع وسط هينيسيس فوراً!",
        walkNote: "امشي بوابة واحدة ناحية اليمين ترجع هينيسيس.",
        usePrevReverse: false
      },
      22: {
        fromSpot: "مزرعة الخنازير (돼지 농장 ☆)",
        targetTown: "مدينة هينيسيس (헤네시스)",
        fastScrollText: "دوس دبل كليك على لفة الرجوع (마을 귀환 주문서) من شنطتك [I ← 소비] تنزّلك وسط هينيسيس في ثانية!",
        walkNote: "",
        usePrevReverse: true
      },
      30: {
        fromSpot: "أرض الخنازير البرية 2 (와일드보어의 땅 2) أو التخصص التاني (커닝시티)",
        targetTown: "بيريون (페리온) أو كيرنينج (커닝시티)",
        fastScrollText: "لو لسه في الخنازير البرية 2 دوس لفة الرجوع (마을 귀환 주문서) ترجعك مدينة بيري온 (페리온) ومن التاكسي الأبيض فيها اختار «엘리니아» مباشرة! (ولو لسه مخلص التخصص التاني في كيرنينج ابدأ خطوة 1 تحت على طول).",
        walkNote: "",
        usePrevReverse: true
      },
      70: {
        fromSpot: "معمل ماجاتيا C-2 (연구소 C-2 구역)",
        targetTown: "مدينة ماجاتيا (마가티아)",
        fastScrollText: "لو لسه في معمل C-2 دوس لفة الرجوع (마을 귀환 주문서) تنزّلك وسط مدينة ماجاتيا (마가티아) فوراً! (ولو لسه راجع من التخصص التالت في El Nath: انزل Orbis ← مركب Ariant ← الجمل لماجاتيا).",
        walkNote: "اطلع شمال لـ C-1 ← فوق لـ B-1 ← يمين لـ 중앙게이트 ← شمال لمبنى Alcadno ← اخرج وسط مدينة ماجاتيا.",
        usePrevReverse: false
      },
      82: {
        fromSpot: "معمل ماجاتيا أوضة 201 (201호)",
        targetTown: "أقرب مدينة فيها Spinel (스피넬)",
        fastScrollText: "دوس لفة الرجوع (마을 귀환 주문서) ترجعك وسط ماجاتيا (마가티아) ← اركب الجمل لـ Ariant ← السفينة لـ Orbis ومن مطار أورابيس (أو أي مدينة في فيكتوريا) كلّم Spinel (스피넬)!",
        walkNote: "بعد ما ترجع وسط ماجاتيا اركب الجمل لـ Ariant ثم السفينة لـ Orbis وكلّم Spinel (스피넬).",
        usePrevReverse: true
      },
      94: {
        fromSpot: "ملاهي ماليزيا 3 (판타지 테마파크 3)",
        targetTown: "مطار أورابيس (오르비스 정거장)",
        fastScrollText: "دوس لفة الرجوع (마을 귀환 주문서) ترجعك قرية كامبونج (캄풍 마을) ← امشي شمال لمدينة ماليزيا (Trend Zone Metropolis) وكلّم Spinel (스피넬) ترجعك القارة ← اطلع مطار أورابيس!",
        walkNote: "",
        usePrevReverse: true
      },
      105: {
        fromSpot: "الطاولة المستديرة (켄타우로스의 원탁 ☆)",
        targetTown: "قرية ليفري (리프레)",
        fastScrollText: "دوس دبل كليك على لفة الرجوع (마을 귀환 주문서) من شنطتك [I ← 소비] تنزّلك وسط قرية ليفري (리프레) في ثانية واحدة!",
        walkNote: "",
        usePrevReverse: true
      },
      120: {
        fromSpot: "غابة الكهنة بعد التخصص الرابع (사제의 숲)",
        targetTown: "قرية ليفري (리프레)",
        fastScrollText: "بعد ما تخلّص التخصص الرابع دوس لفة الرجوع (마을 귀환 주문서) ترجعك وسط قرية ليفري (리프레) فوراً، وبعدها ابدأ خطوة 1 تحت!",
        walkNote: "أو اخرج من غابة الكهنة وامشي شمال في خرائط الغابة لحد ما ترجع قرية ليفري (리프레).",
        usePrevReverse: false
      },
      129: {
        fromSpot: "عش التنانين المحمي (뉴트 보호구역 ☆)",
        targetTown: "قرية ليفري (리프레)",
        fastScrollText: "دوس دبل كليك على لفة الرجوع (마을 귀환 주문서) من شنطتك [I ← 소비] تنزّلك وسط قرية ليفري (리프레) في ثانية واحدة، وبعدها ابدأ خطوة 1 تحت!",
        walkNote: "",
        usePrevReverse: true
      }
    };

    const spec = returnMap[br?.min];
    if (!spec) return null;

    const reverseSteps = spec.usePrevReverse ? buildReverseWalkBackSteps(prevBr) : [];
    return {
      mode: "return_first",
      key: `br-${br.min}-${chainKey}`,
      fromSpot: spec.fromSpot,
      targetTown: spec.targetTown,
      fastScrollText: spec.fastScrollText,
      walkNote: spec.walkNote,
      reverseSteps
    };
  }

  function renderSmartRouteStartCard(br, chainKey) {
    const info = getSmartRouteEntryInfo(br, chainKey);
    if (!info) return "";

    if (info.mode === "direct") {
      return `<div class="smart-route-direct-pill">${esc(info.text)}</div>`;
    }

    const inTown = Boolean(state.routeInTownByKey && state.routeInTownByKey[info.key]);
    const walkListHtml = info.reverseSteps.length
      ? `<ol class="smart-reverse-list">${info.reverseSteps.map((s) => `<li><span class="kr-tag">${esc(s)}</span></li>`).join("")}</ol>`
      : "";

    return `
      <div class="smart-step0-wrap">
        <div class="smart-step0-toggle" role="group" aria-label="مكانك الحالي دلوقتي">
          <button type="button" class="smart-step0-toggle-btn ${!inTown ? "active" : ""}" data-route-in-town="0" data-route-key="${esc(info.key)}">⚔️ لسه في مكان الفارم اللي فات</button>
          <button type="button" class="smart-step0-toggle-btn ${inTown ? "active is-done" : ""}" data-route-in-town="1" data-route-key="${esc(info.key)}">✅ أنا أصلاً في المدينة</button>
        </div>
        ${
          inTown
            ? `<div class="smart-route-direct-pill">✅ تمام! طالما إنت في ${esc(info.targetTown)} ابدأ خريطة 1 تحت على طول.</div>`
            : `
              <article class="smart-step0-card">
                <div class="smart-step0-head">
                  <span class="smart-step0-badge">📍 خطوة 0: ارجع للمدينة الأول</span>
                  <span class="smart-step0-from">جاي من: <strong>${esc(info.fromSpot)}</strong></span>
                </div>
                <div class="smart-step0-scroll-row">
                  <img src="${esc(assetSrc("assets/items/return_scroll.png"))}" alt="마을 귀환 주문서" class="smart-step0-icon" />
                  <div class="smart-step0-copy">
                    <p>${esc(info.fastScrollText)}</p>
                    <div class="rs-actions">
                      ${renderCopyKrBtn("마을 귀환 주문서", "انسخ الاسم الكوري")}
                      <button type="button" class="btn-card-guide is-stat" data-open-img="assets/items/return_scroll_ingame.jpg" data-open-title="شكل لفة الرجوع للمدينة جوه اللعبة (마을 귀환 주문서)" data-open-caption="마을 귀환 주문서 — بتتجاب من أي بيّاع بوشنات بـ 500 ميزو ودبل كليك ترجّعك أقرب مدينة فوراً!">🖼️ شكل اللفة جوه اللعبة</button>
                    </div>
                  </div>
                </div>
                <details class="smart-step0-walk-details">
                  <summary>🚶 ممعكش لفة رجوع؟ شوف خطوات الرجوع مشي بالعكس</summary>
                  <div class="smart-step0-walk-body">
                    ${info.walkNote ? `<p class="smart-step0-walk-note">${esc(info.walkNote)}</p>` : ""}
                    ${walkListHtml}
                    <p class="smart-step0-shop-tip">💡 نصيحة: أول ما توصل ${esc(info.targetTown)} اشترِ 10–20 لفة (<strong>마을 귀환 주문서</strong>) من بيّاع البوشنات بـ 500 ميزو عشان ترجع بعد كده في ثانية!</p>
                  </div>
                </details>
              </article>
              <div class="route-step-connector is-step0" aria-hidden="true">
                <span class="route-arrow-label">بعد ما ترجع المدينة، ابدأ الطريق تحت</span>
                <svg class="route-down-arrow-svg" viewBox="0 0 64 56" width="64" height="56" focusable="false">
                  <path d="M32 4 L32 36" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
                  <path d="M14 26 L32 48 L50 26" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            `
        }
      </div>
    `;
  }

  function renderFocusedRouteStepper(chainKey, foundRoute, stage, lvl, br, inlineMode = false, chapterId = "") {
    const chain = LEVEL_GUIDE?.ROUTE_SCREEN_CHAINS?.[chainKey] || [];
    const route = foundRoute?.route || null;
    state.myRouteId = chainKey;
    state.myStationIdx = Math.max(0, chain.length - 1);

    if (!chain.length && route) {
      return renderDetailedRoutes([route]);
    }

    const activeChId = chapterId || state.chapterId || chainKey;
    if (!state.completedRoutes) state.completedRoutes = {};
    state.completedRoutes[activeChId] = true;

    const rSteps = route?.steps || [];
    const shownGuides = new Set();
    let lastShownMapSrc = "";

    const lastItem = chain[chain.length - 1] || null;
    const lastMappedIdx = lastItem
      ? Number.isInteger(lastItem.stepIdx)
        ? Math.min(rSteps.length - 1, lastItem.stepIdx)
        : Math.min(rSteps.length - 1, chain.length - 1)
      : -1;
    const lastVSt = rSteps.length && lastMappedIdx >= 0 ? rSteps[lastMappedIdx] : null;
    const willAppendGoalCard = Boolean(lastVSt && lastVSt.toMinimap && lastVSt.toMinimap !== lastVSt.fromMinimap);

    const cardsHtml = chain
      .map((item, i) => {
        const mIdx = Number.isInteger(item.stepIdx)
          ? Math.min(rSteps.length - 1, item.stepIdx)
          : Math.min(rSteps.length - 1, i);
        const vSt = rSteps.length && mIdx >= 0 ? rSteps[mIdx] : null;

        const nextItem = i + 1 < chain.length ? chain[i + 1] : null;
        const nextMIdx = nextItem
          ? Number.isInteger(nextItem.stepIdx)
            ? Math.min(rSteps.length - 1, nextItem.stepIdx)
            : Math.min(rSteps.length - 1, i + 1)
          : -1;
        const nextVSt = nextItem && rSteps.length && nextMIdx >= 0 ? rSteps[nextMIdx] : null;

        const isLast = i === chain.length - 1;
        const cleanKrForCopy = (item.kr || "").split("→")[0].split("(")[0].replace("☆", "").trim();
        const arrived = item.arrivedCity || detectCityArrival(vSt?.toKr || "");

        // Optional helper guide (deduplicated per route)
        const krCtx = `${item.kr || ""} ${vSt?.fromKr || ""} ${vSt?.toKr || ""}`;
        let helperGuideHtml = "";
        if (br?.routeId === "rt-0-amherst" && i === 0 && !shownGuides.has("maple-island")) {
          shownGuides.add("maple-island");
          helperGuideHtml = renderFigure("assets/ui/guide_maple_island_route.png", "خريطة جزيرة المبتدئين الكاملة بالصور من قرية المشروم لحد الميناء والتاكسي الأبيض", "مسار جزيرة المبتدئين", "خريطة جزيرة المبتدئين");
        } else if ((krCtx.includes("죠엘") || krCtx.includes("체리") || krCtx.includes("선실") || krCtx.includes("오르비스 정거장")) && !shownGuides.has("orbis-ship")) {
          shownGuides.add("orbis-ship");
          helperGuideHtml = renderFigure("assets/ui/guide_orbis_ship_balrog.png", "خريطة سفر السفينة، الكابينة (선실) هرباً من بالروج، وتذاكر مطار أورابيس بالصور", "مركب إلينيا ومطار أورابيس", "دليل المركب والمطار");
        } else if (krCtx.includes("중형택시") && !shownGuides.has("white-taxi")) {
          shownGuides.add("white-taxi");
          helperGuideHtml = renderFigure("assets/ui/guide_white_vs_black_taxi.png", "التاكسي الأبيض العادي للمدن (중형택시 ✅) مقابل التاكسي الأسود الفخ (모범택시 🚫)", "التاكسي الأبيض والأسود", "التاكسي الأبيض مقابل الأسود");
        }

        // Map image(s) — full-width HD, deduplicated across consecutive steps
        let mapsHtml = "";
        if (vSt && (vSt.fromMinimap || vSt.toMinimap)) {
          const mapChunks = [];
          if (vSt.fromMinimap && vSt.fromMinimap !== lastShownMapSrc) {
            mapChunks.push(renderMiniMapThumb(vSt.fromMinimap, `خريطة ${i + 1}`, cleanKrLabel(vSt.fromKr) || vSt.fromKr, vSt.fromEn, vSt.fromPortal, i > 2));
            lastShownMapSrc = vSt.fromMinimap;
          }
          const shouldAlsoShowTo =
            !isLast &&
            vSt.toMinimap &&
            vSt.toMinimap !== vSt.fromMinimap &&
            vSt.toMinimap !== lastShownMapSrc &&
            nextVSt?.fromMinimap !== vSt.toMinimap;
          if (shouldAlsoShowTo) {
            mapChunks.push(`<div class="mini-arrow-mid">◀ ${esc(vSt.portalHint)} ◀</div>`);
            mapChunks.push(renderMiniMapThumb(vSt.toMinimap, `خريطة ${i + 2}`, cleanKrLabel(vSt.toKr) || vSt.toKr, vSt.toEn, vSt.toPortal, i > 2));
            lastShownMapSrc = vSt.toMinimap;
          }
          if (mapChunks.length) {
            mapsHtml = `<div class="route-single-map-wrap">${mapChunks.join("")}</div>`;
          }
        } else if (chain.length === 1 && br && (br.renderImg || br.minimapImg)) {
          mapsHtml = `<div class="route-single-map-wrap">${renderFigure(br.renderImg || br.minimapImg, `🖼️ شكل الخريطة: ${br.spotTitleAr} (${br.spotKr})`, br.spotTitleAr, br.spotTitleAr)}</div>`;
        }

        const transitionHtml = vSt
          ? `
            <div class="route-transition-bar" style="margin-bottom:10px;">
              <span class="map-name-chip">${esc(cleanKrLabel(vSt.fromKr) || vSt.fromKr)}</span>
              <span class="portal-dir-pill">◀ ${esc(vSt.portalHint)} ◀</span>
              <span class="map-name-chip target-chip">${esc(cleanKrLabel(vSt.toKr) || vSt.toKr)}</span>
            </div>
          `
          : "";

        const npcsHtml =
          vSt && (vSt.npcImg || (vSt.extraNpcs && vSt.extraNpcs.length))
            ? `
              <div class="npc-strip-row">
                ${
                  vSt.npcImg
                    ? `<div class="npc-inline-card"><img src="${esc(vSt.npcImg)}" alt="${esc(vSt.npcName)}" class="pixel-art" /><div><strong>${esc(vSt.npcName)}</strong><span style="display:block;font-size:0.78rem;color:var(--text-muted);">الشخصية اللي هتتعامل معاها في الخطوة دي</span></div></div>`
                    : ""
                }
                ${(vSt.extraNpcs || [])
                  .map(
                    (ex) => `<div class="npc-inline-card" style="border-color:rgba(16,185,129,0.35);background:rgba(16,185,129,0.08);"><img src="${esc(ex.img)}" alt="${esc(ex.name)}" class="pixel-art" /><div><strong>${esc(ex.name)}</strong><span style="display:block;font-size:0.78rem;color:#6ee7b7;">${esc(ex.note || "")}</span></div></div>`
                  )
                  .join("")}
              </div>
            `
            : "";

        const inlineSpotArrivalHtml =
          isLast && !willAppendGoalCard && br
            ? `<div class="spot-arrival-banner">🎯🎉 إنت وصلت لخريطة الصيد المطلوبة: <strong>${esc(br.spotTitleAr)}</strong> <span class="city-arrival-kr">${esc(br.spotKr)}</span></div>`
            : "";

        const connectorHtml =
          i < chain.length - 1
            ? `<div class="route-step-connector" aria-hidden="true">
                <span class="route-arrow-label">الخطوة اللي بعدها</span>
                <svg class="route-down-arrow-svg" viewBox="0 0 64 56" width="64" height="56" focusable="false">
                  <path d="M32 4 L32 36" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
                  <path d="M14 26 L32 48 L50 26" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>`
            : "";

        return `
          <article class="route-gallery-card ${isLast && !willAppendGoalCard ? "is-goal" : ""}">
            <div class="route-gallery-head">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                <span class="screen-num-pill">${esc(item.num)}</span>
                <span class="screen-dir-icon">${esc(item.icon)}</span>
                <strong class="route-gallery-kr">${esc(item.kr)}</strong>
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;">
                ${cleanKrForCopy ? renderCopyKrBtn(cleanKrForCopy, "انسخ اسم المكان") : ""}
                ${isLast && !willAppendGoalCard ? `<span class="tier-pill-best">🎯 الوصول</span>` : ""}
              </div>
            </div>
            ${helperGuideHtml ? `<div style="margin-bottom:10px;">${helperGuideHtml}</div>` : ""}
            ${mapsHtml}
            ${transitionHtml}
            <div class="route-text-panel">
              <div class="route-text-label">👣 تعمل إيه في الخطوة دي بالظبط؟</div>
              <p class="route-text-body">${esc(item.ar)}</p>
              ${vSt?.text && vSt.text !== item.ar ? `<p class="route-text-extra">📌 <strong>تفاصيل البوابة:</strong> ${esc(vSt.text)}</p>` : ""}
            </div>
            ${npcsHtml}
            ${vSt?.menuPick ? renderMenuPickBox(vSt.menuPick) : ""}
            ${arrived ? renderCityArrivalBanner(arrived) : ""}
            ${inlineSpotArrivalHtml}
          </article>
          ${connectorHtml}
        `;
      })
      .join("");

    let finalArrivalHtml = "";
    if (lastVSt?.toMinimap && lastVSt.toMinimap !== lastShownMapSrc) {
      const destKr = cleanKrLabel(lastVSt.toKr) || br?.spotKr || "";
      const destCopyKr = destKr.split("·")[0].replace("☆", "").trim();
      finalArrivalHtml = `
        <div class="route-step-connector is-goal" aria-hidden="true">
          <span class="route-arrow-label">🎯 الوصول للخريطة المطلوبة!</span>
          <svg class="route-down-arrow-svg" viewBox="0 0 64 56" width="64" height="56" focusable="false">
            <path d="M32 4 L32 36" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
            <path d="M14 26 L32 48 L50 26" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <article class="route-gallery-card is-goal">
          <div class="route-gallery-head">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <span class="tier-pill-best">🎯 خريطة الوصول</span>
              <strong class="route-gallery-kr">${esc(destKr)}</strong>
            </div>
            ${destCopyKr ? renderCopyKrBtn(destCopyKr, "انسخ اسم الخريطة") : ""}
          </div>
          <div class="route-single-map-wrap">
            ${renderMiniMapThumb(lastVSt.toMinimap, "خريطة الوصول", destKr || lastVSt.toKr, lastVSt.toEn, lastVSt.toPortal, chain.length > 2)}
          </div>
          <div class="spot-arrival-banner">🎯🎉 إنت وصلت لخريطة الصيد المطلوبة: <strong>${esc(br?.spotTitleAr || lastVSt.toEn || "")}</strong> <span class="city-arrival-kr">${esc(br?.spotKr || destKr)}</span></div>
        </article>
      `;
    }

    return `
      <div class="station-focus-shell">
        <div class="station-shell-head-row">
          <strong style="color:#6ee7b7;font-size:1.02rem;">🗺️ كل خرائط الطريق ورا بعض (${chain.length === 1 ? "خطوة واحدة" : `${chain.length} خطوة`} — انزل تحت وشوف شرح كل صورة!)</strong>
        </div>
        <div class="route-all-maps-gallery">
          ${cardsHtml}
          ${finalArrivalHtml}
        </div>
        <div class="station-focus-nav" style="margin-top:12px;justify-content:flex-end;">
          <button type="button" class="btn-next-wizard" data-hunt-tab="spot">🎯 وصلت! 3️⃣ شوف هتضرب فين ⬅️</button>
        </div>
      </div>
      ${inlineMode ? "" : renderMovementPrimerAccordion()}
    `;
  }

  function renderJourneyJob(ch, chIdx, chapters) {
    const job = (ALL_JOBS.quests || []).find((q) => q.id === ch.jobId) || ALL_JOBS.quests?.[0];
    if (!job) return "";
    if (state.myJobId !== job.id) {
      state.myJobId = job.id;
      state.myJobStepIdx = 0;
    }
    const dSteps = job.detailedSteps || [];
    const total = dSteps.length || (job.steps || []).length || 1;
    const jIdx = Math.max(0, Math.min(total - 1, state.myJobStepIdx || 0));
    state.myJobStepIdx = jIdx;
    const isLast = jIdx >= total - 1;
    const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
    const nextCh = chapters[chIdx + 1];

    const currentBodyHtml = dSteps.length
      ? renderJobDetailedStepCard(dSteps[jIdx], jIdx, total, job)
      : `<div class="station-focus-card"><div class="visual-action-strip">${esc((job.steps || [])[jIdx] || "")}</div></div>`;

    const post120Short =
      job.post120Quests && job.post120Quests.length
        ? `
        <details class="tier-details tier-extras" style="margin-top:12px;">
          <summary>
            <div>
              <span>📚 مهارات ما بعد لفل 120+ (إيه المفتوح فوراً وإيه بكتاب)</span>
              <span class="tier-summary-sub">اضغط للمقارنة الكاملة</span>
            </div>
          </summary>
          <div class="tier-details-body">
            <div class="post120-grid">
              ${job.post120Quests
                .map(
                  (q) => `
                <div class="post120-card">
                  <img src="${esc(q.icon)}" alt="${esc(q.skill)}" />
                  <div>
                    <strong style="display:block;font-size:0.85rem;color:var(--gold);">${esc(q.skill)}</strong>
                    <span style="font-size:0.79rem;color:var(--text-muted);line-height:1.45;display:block;margin-top:2px;">${esc(q.how)}</span>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </details>
      `
        : "";

    const maxJobReached = Math.max(jIdx, (state.maxJobStep && state.maxJobStep[job.id]) || 0);
    if (!state.maxJobStep) state.maxJobStep = {};
    state.maxJobStep[job.id] = maxJobReached;
    const jobDone = maxJobReached >= total - 1 || isLast;
    return `
      <div class="panel-box" style="margin-bottom:0;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:10px;">
          <div class="mob-sprite-box" style="width:64px;height:64px;">
            <img src="${esc(job.npcImg)}" alt="${esc(job.npcName)}" class="pixel-art" />
          </div>
          <div>
            <span class="job-card-badge">${esc(job.badge || job.level)}</span>
            <h3 style="margin:0;">${esc(job.title)}</h3>
            <div class="map-giant-kr" style="font-size:0.96rem;margin-top:2px;">${esc(job.mapKr)}</div>
          </div>
        </div>

        <div class="station-focus-shell" style="margin-top:6px;">
          <div class="station-pills-bar" style="margin-top:0;">
            ${Array.from({ length: total })
              .map(
                (_, i) => `
              <button type="button" class="station-pill ${i === jIdx ? "active" : i < jIdx ? "is-done" : ""}" data-job-step-idx="${i}" ${i > maxJobReached ? "disabled" : ""}>
                ${i < jIdx ? "✅ " : i > maxJobReached ? "🔒 " : ""}خطوة ${i + 1}
              </button>
            `
              )
              .join("")}
          </div>

          ${currentBodyHtml}

          ${
            isLast
              ? (() => {
                  const jobSkillImgs = {
                    "job-1": "assets/ui/guide_skills_job1.png",
                    "job-2": "assets/ui/guide_skills_job2.png",
                    "job-3": "assets/ui/guide_skills_job3.png",
                    "job-4": "assets/ui/guide_skills_job4.png"
                  };
                  const skillImg = jobSkillImgs[job.id] || "assets/ui/guide_skills_job1.png";
                  const firstSkillPlan = LEVEL_GUIDE?.getPlanForExactLevel ? LEVEL_GUIDE.getPlanForExactLevel(ch.focusLvl || 10) : null;
                  return `
                    <div class="journey-section-block block-skills" style="margin-top:12px;">
                      <div class="journey-sec-head" style="margin-bottom:10px;padding-bottom:8px;">
                        <h3>⚡ أول ما تترقى: دي لوحة مهارات تخصصك الجديد [K]</h3>
                      </div>
                      ${renderFigure(skillImg, `ترتيب المهارات في شاشة [K] بعد التخصص (${job.title})`, "مهارات التخصص الجديد", "مهارات التخصص الجديد")}
                      ${
                        firstSkillPlan?.skill
                          ? `<div class="visual-action-strip purple" style="margin-top:10px;">⚡ ${esc(firstSkillPlan.skill.actionNow)}</div>`
                          : ""
                      }
                    </div>
                  `;
                })()
              : ""
          }

          <div class="station-focus-nav">
            ${jIdx > 0 ? `<button type="button" class="btn-lvl-adj" id="prevJobStepBtn">➡️ الخطوة السابقة</button>` : prevCh ? `<button type="button" class="btn-lvl-adj" data-go-chapter="${esc(prevCh.id)}">➡️ المرحلة اللي قبلها</button>` : "<span></span>"}
            ${
              isLast
                ? `<span class="tier-pill-best">🎯 خلصت كل خطوات الترقية!</span>`
                : `<button type="button" class="btn-next-wizard" id="nextJobStepBtn">✅ عملت خطوة ${jIdx + 1}/${total} — هات خطوة ${jIdx + 2} ⬅️</button>`
            }
          </div>
        </div>

        <details class="tier-details tier-alts" style="margin-top:14px;margin-bottom:0;">
          <summary>
            <div>
              <span>📌 شروط الترقية والاختيارات المهمة بالكوري (اضغط لو احتجت تتأكد)</span>
              <span class="tier-summary-sub">${esc(job.prereq)}</span>
            </div>
          </summary>
          <div class="tier-details-body">
            ${renderJobChoicesBox(job.choicesMustPick)}
            ${job.afterTip ? `<div class="callout callout-tip" style="margin-top:12px;margin-bottom:0;"><strong>⚡ أول ما تترقى:</strong><div>${esc(job.afterTip)}</div></div>` : ""}
          </div>
        </details>

        ${post120Short}

        ${
          nextCh
            ? `
          <div class="my-next-step-bar" style="margin-top:14px;padding-top:14px;border-top:1px dashed rgba(255,255,255,0.14);justify-content:flex-end;">
            ${
              jobDone
                ? `<button type="button" id="chapterNextBtn" class="btn-next-wizard" data-go-chapter="${esc(nextCh.id)}">🎉 خلصت الترقية! ادخل المرحلة الجاية: ${esc(nextCh.shortLabel)} ⬅️</button>`
                : `<button type="button" id="chapterNextBtn" class="btn-next-wizard is-locked" disabled>🔒 خلّص خطوات الترقية الأول (${jIdx + 1}/${total}) عشان يفتحلك «${esc(nextCh.shortLabel)}»</button>`
            }
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  function renderJourneyHunt(ch, chIdx, chapters) {
    const allBr = LEVEL_GUIDE?.LEVEL_BRACKETS || [];
    const br = allBr.find((b) => b.min === ch.bracketMin) || allBr[0];
    if (!br) return "";
    const curLvlInBracket = state.myLevel >= br.min && state.myLevel <= br.max ? state.myLevel : ch.focusLvl || br.min;
    const plan = LEVEL_GUIDE.getPlanForExactLevel(curLvlInBracket);
    const stage = STAGES[br.stageIdx] || STAGES[0];
    const foundRoute = findRouteById(br.routeId);
    const allTowns = BEGINNER.townMerchants || [];
    const activeTownId = allTowns.some((t) => t.id === state.myTownId) ? state.myTownId : br.townId;
    const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
    const nextCh = chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;
    const wp = br.weaponNow;
    const sr = br.starNow;
    const extraBuy = ch.extraBuyItem || null;
    const buyM = plan.buyMilestone;

    const exactLvlPills = Array.from({ length: br.max - br.min + 1 }, (_, i) => br.min + i)
      .map((l) => {
        const lt = typeof LEVEL_GUIDE.getTimeForLevel === "function" ? LEVEL_GUIDE.getTimeForLevel(l) : null;
        const hasBuy = Boolean(LEVEL_GUIDE.getBuyMilestoneAtLevel && LEVEL_GUIDE.getBuyMilestoneAtLevel(l));
        const buyDot = hasBuy ? `<span class="pill-buy-dot" title="في حزام / درع / تجهيز تشتريه في لفل ${l}">🛒</span>` : "";
        if (!lt) {
          return `<button type="button" class="exact-lvl-pill ${hasBuy ? "has-buy" : ""} ${l === curLvlInBracket ? "active" : ""}" data-exact-lvl="${l}"><span class="pill-lvl-main">Lv.${l}${buyDot}</span></button>`;
        }
        return `<button type="button" class="exact-lvl-pill ${hasBuy ? "has-buy" : ""} ${l === curLvlInBracket ? "active" : ""}" data-exact-lvl="${l}" title="لفل ${l} ← ${l + 1}: ${esc(lt.avgAr)} (بكوبون 2x: ${esc(lt.avg2xAr)})${hasBuy ? " · 🛒 فيه حزام/دروع/تجهيز!" : ""}">
          <span class="pill-time-top">⏱ ${esc(lt.avgShortAr)}</span>
          <span class="pill-lvl-main">${l === 0 ? "Lv.0" : `<bdi dir="ltr">${l}→${l + 1}</bdi>`}${buyDot}</span>
          <span class="pill-time-2x">⚡2x: ${esc(lt.avg2xShortAr)}</span>
        </button>`;
      })
      .join("");

    const chainKey = br.chainKey || br.routeId;
    const chain = LEVEL_GUIDE?.ROUTE_SCREEN_CHAINS?.[chainKey] || [];
    const sIdx = Math.max(0, Math.min(Math.max(0, chain.length - 1), state.myStationIdx || 0));
    if (chain.length <= 1 || sIdx >= chain.length - 1) {
      if (!state.completedRoutes) state.completedRoutes = {};
      state.completedRoutes[ch.id] = true;
    }
    const isRouteDone = true;
    const activeList = getActiveEvents();
    const activeWinter = activeList.find((e) => e.id === "winter-2026-happyville") || null;
    const activeGolden = activeList.find((e) => e.id === "golden-temple-2026") || null;
    const inlineEvPlan = activeWinter && typeof activeWinter.getInlinePlanForLevel === "function" ? activeWinter.getInlinePlanForLevel(curLvlInBracket) : null;
    const inlineGoldenPlan = activeGolden && typeof activeGolden.getInlinePlanForLevel === "function" ? activeGolden.getInlinePlanForLevel(curLvlInBracket) : null;
    const evDaysLeft = activeWinter ? Math.max(0, Math.floor(Math.max(0, Date.parse(activeWinter.endsAtIso) - Date.now()) / 86400000)) : 0;
    const goldenDaysLeft = activeGolden ? Math.max(0, Math.floor(Math.max(0, Date.parse(activeGolden.endsAtIso) - Date.now()) / 86400000)) : 0;

    const nextBuy = plan.nextBuyMilestone || null;
    const buyItemsList = buyM && Array.isArray(buyM.items) && buyM.items.length
      ? buyM.items
      : buyM
      ? [{ slotAr: "🛒 تجهيز", nameAr: buyM.titleAr, kr: buyM.kr, copyKr: buyM.copyKr, icon: buyM.icon, noteAr: buyM.noteAr }]
      : [];

    const smartBuyCardHtml = buyM
      ? `
        <div class="smart-lvl-card is-buy-urgent is-buy-wide">
          <div class="smart-lvl-card-head">
            <span>🔔 شراء / حزام / دروع لفل ${curLvlInBracket}!</span>
            <span class="kr-tag">${buyItemsList.length} قطع</span>
          </div>
          <div class="buy-items-list">
            ${buyItemsList
              .map(
                (it) => `
              <div class="buy-item-row ${it.priority ? `is-prio-${esc(it.priority)}` : ""}">
                <img src="${esc(it.icon)}" alt="${esc(it.nameAr)}" class="pixel-art buy-item-icon" />
                <div class="buy-item-meta">
                  <div class="buy-item-top">
                    <span class="buy-slot-tag">${esc(it.slotAr)}</span>
                    ${renderPriorityBadge(it.priority)}
                    <strong>${esc(it.nameAr)}</strong>
                  </div>
                  <div class="buy-item-sub">
                    <span class="kr-tag" style="font-size:0.72rem;">${esc(it.kr)}</span>
                    <span>${esc(it.noteAr)}</span>
                  </div>
                </div>
                ${it.copyKr ? `<div class="buy-item-act">${renderCopyKrBtn(it.copyKr, "انسخ")}</div>` : ""}
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : plan.jobAlert
      ? `
        <div class="smart-lvl-card is-buy-urgent" style="border-color:rgba(168,85,247,0.75);background:rgba(168,85,247,0.14);">
          <div class="smart-lvl-card-head" style="color:#e9d5ff;">
            <span>🚨 تنبيه ترقية قريبة (لفل ${curLvlInBracket})</span>
          </div>
          <div class="smart-lvl-card-body">
            <img src="assets/npcs/dark_lord.png" alt="ترقية قريبة" class="pixel-art" />
            <div>
              <strong>${esc(plan.jobAlert.title)}</strong>
              <p>${esc(plan.jobAlert.body)}</p>
            </div>
          </div>
        </div>
      `
      : `
        <div class="smart-lvl-card is-buy-idle">
          <div class="smart-lvl-card-head">
            <span>🛒 3. تجهيز لفل ${curLvlInBracket}</span>
          </div>
          <div class="smart-lvl-card-body">
            <img src="${esc((wp && wp.icon) || "assets/items/potion_white.png")}" alt="بدون شراء" class="pixel-art" />
            <div>
              <strong>✅ مفيش شراء جديد في لفل ${curLvlInBracket}</strong>
              <p>كمّل ضرب عادي بسلاحك وحزامك الحاليين — موفّر فلوسك!</p>
            </div>
          </div>
          ${
            nextBuy
              ? `
            <div class="next-buy-preview">
              <div class="next-buy-info">
                <span>⏭️ التجهيز الجاي في <strong>لفل ${nextBuy.lvl}</strong>: ${esc(nextBuy.milestone.titleAr)}</span>
                <span class="kr-tag" style="font-size:0.71rem;">${esc(nextBuy.milestone.kr)}</span>
              </div>
              <button type="button" class="btn-next-buy-jump" data-jump-lvl-spot="${nextBuy.lvl}">شوف لفل ${nextBuy.lvl}</button>
            </div>
          `
              : ""
          }
        </div>
      `;

    const goldenInlineCardHtml = inlineGoldenPlan
      ? `
        <div class="event-golden-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <img src="assets/events/golden26_ticket_icon.png" alt="골든 티켓" class="pixel-art" style="width:30px;height:30px;object-fit:contain;" />
              <img src="assets/events/golden26_shard_icon.png" alt="골든 티켓의 조각" class="pixel-art" style="width:26px;height:26px;object-fit:contain;" />
              <strong style="color:#fde68a;font-size:0.98rem;">🏛️ إيفنت المعبد الذهبي (황금사원 · فاضله ${goldenDaysLeft} يوم!)</strong>
            </div>
            <button type="button" class="event-inline-pill" style="border-color:rgba(251,191,36,0.75);color:#fde68a;background:rgba(180,83,9,0.28);" data-open-event-id="golden-temple-2026">🏛️ شرح المعبد بالصور</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:0.86rem;color:#f1f5f9;line-height:1.6;">
            <div>
              <strong>🎯 أوضتك السولو في لفل ${curLvlInBracket}:</strong>
              كلّم <span class="kr-tag">${esc(inlineGoldenPlan.roomNpc)}</span> ← اختار <span class="screen-num-pill">${esc(inlineGoldenPlan.roomOpt)}</span> <strong style="color:#6ee7b7;">${esc(inlineGoldenPlan.roomKr)}</strong> (<span class="kr-tag" style="font-size:0.75rem;">${esc(inlineGoldenPlan.mobKr)}</span>) — ${esc(inlineGoldenPlan.verdictAr)}
            </div>
            <div style="color:#fde68a;font-weight:800;">⚡ الخبرة المتوقعة هناك: <bdi dir="ltr">${esc(inlineGoldenPlan.expPer30MinFmt)} EXP</bdi> / تذكرة (30د) · <bdi dir="ltr">${esc(inlineGoldenPlan.expPerHrFmt)} EXP/hr</bdi> · مع كوبون <bdi dir="ltr">2x: ${esc(inlineGoldenPlan.expPerHr2xFmt)}/hr</bdi>!</div>
            <div>🎟️ ${esc(inlineGoldenPlan.ticketTipAr)}</div>
            ${activeWinter ? `<div style="color:#fde68a;">🔥 ${esc(inlineGoldenPlan.comboTipAr)}</div>` : ""}
          </div>
        </div>
      `
      : "";

    const goldenTeaserHtml =
      !inlineGoldenPlan && activeGolden && curLvlInBracket >= 13 && curLvlInBracket < 15
        ? `
        <div class="event-golden-teaser">
          <span>🏛️ قريباً في لفل 15: إيفنت المعبد الذهبي (황금사원) هيفتحلك أوضة تلفيل سولو خاصة تذكرتين يومياً!</span>
          <button type="button" class="event-inline-pill" style="border-color:rgba(251,191,36,0.7);color:#fde68a;" data-open-event-id="golden-temple-2026">شوف المعبد الذهبي</button>
        </div>
      `
        : "";

    const inlineEventHtml =
      inlineEvPlan || inlineGoldenPlan
        ? `
      <!-- 4. COLLAPSED ACTIVE SEASONAL EVENTS DRAWER (EACH AUTO-EXPIRES INDEPENDENTLY) -->
      <details id="block-event-inline" class="smart-on-demand-drawer event-drawer">
        <summary>
          <div>
            <span>${
              inlineEvPlan && inlineGoldenPlan
                ? `🎁 إيفنتات تزوّد خبرتك في لفل ${curLvlInBracket} (القرية السعيدة + المعبد الذهبي)`
                : inlineGoldenPlan
                ? `🏛️ إيفنت المعبد الذهبي في لفل ${curLvlInBracket} (فاضله ${goldenDaysLeft} يوم)`
                : `❄️ إيفنت القرية السعيدة في لفل ${curLvlInBracket} (فاضله ${evDaysLeft} يوم)`
            }</span>
            <span class="tier-summary-sub">${
              inlineEvPlan
                ? `مفتوح ليك ${inlineEvPlan.unlockedTotal} كوبون 2x${inlineGoldenPlan ? " + أوضة سولو بالمعبد" : ""} — اضغط للتفاصيل`
                : `أوضة سولو خاصة تذكرتين يومياً — اضغط للتفاصيل`
            }</span>
          </div>
        </summary>
        <div class="tier-details-body">
          ${
            inlineEvPlan
              ? `<div style="display:flex;justify-content:flex-end;margin-bottom:10px;"><button type="button" class="event-inline-pill" data-open-event-id="winter-2026-happyville">🎟️ جدول الـ 41 كوبون والصور</button></div>`
              : ""
          }
          ${goldenInlineCardHtml}

          ${
            inlineEvPlan
              ? `
          <div class="event-inline-steps">
            <div class="event-inline-step-row">
              <span class="event-inline-step-num">1</span>
              <div class="event-inline-step-body">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <img src="assets/events/winter26_buff_slush.png" alt="بف الكريسماس" class="pixel-art" style="width:28px;height:28px;object-fit:contain;" />
                  <img src="assets/events/winter26_shoulder.png" alt="كتّافة الكريسماس" class="pixel-art" style="width:28px;height:28px;object-fit:contain;" />
                  <img src="assets/events/winter26_chaos_scroll.png" alt="لفة التطوير 60%" class="pixel-art" style="width:28px;height:28px;object-fit:contain;" />
                  <strong style="color:#fef08a;">دورة الساعتين (قبل وأثناء الصيد):</strong>
                </div>
                <p>${esc(inlineEvPlan.step1Daily)}</p>
              </div>
            </div>

            <div class="event-inline-step-row">
              <span class="event-inline-step-num">2</span>
              <div class="event-inline-step-body">
                <strong style="color:#7dd3fc;display:block;margin-bottom:3px;">ربط الإيفنت بخريطة لفلك (Lv.${curLvlInBracket}):</strong>
                <p>${esc(inlineEvPlan.huntingTipAr)}</p>
              </div>
            </div>

            <div class="event-inline-step-row">
              <span class="event-inline-step-num">3</span>
              <div class="event-inline-step-body">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                  <img src="assets/events/winter26_exp_coupon.png" alt="كوبون 2x" class="pixel-art" style="width:28px;height:28px;object-fit:contain;" />
                  <strong style="color:#6ee7b7;">${esc(inlineEvPlan.step2Label)}</strong>
                </div>
                <div style="display:flex;flex-direction:column;gap:7px;">
                  ${(inlineEvPlan.step2Quests || [])
                    .map(
                      (q) => `
                    <div class="event-quest-row is-unlocked" style="margin:0;">
                      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;">
                        <strong style="color:#ffffff;">${esc(q.count)}× كوبون 2x</strong>
                        <span class="kr-tag">${esc(q.questKr)}</span>
                        ${renderCopyKrBtn(q.npcKr.split("(")[0].trim(), "انسخ اسم الـ NPC")}
                      </div>
                      <div style="font-size:0.83rem;color:#d1fae5;margin-top:3px;">${esc(q.whereAr)}</div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>

            <div class="event-inline-step-row">
              <span class="event-inline-step-num">4</span>
              <div class="event-inline-step-body">
                <strong style="color:#fde68a;display:block;margin-bottom:3px;">قاعدة التوقيت (إياك تضيعهم!):</strong>
                <p>${esc(inlineEvPlan.step3HowToActivate)}</p>
                <p style="margin-top:4px;font-size:0.82rem;color:#bae6fd;">📅 ${esc(inlineEvPlan.weekendNote)}</p>
                <div class="event-deadline-chips">
                  <span class="event-deadline-chip is-red">🔴 لفات 60%: حتى 7 يناير</span>
                  <span class="event-deadline-chip is-gold">🟡 الكتّافة والصودا: حتى 1 فبراير</span>
                  <span class="event-deadline-chip is-green">🟢 الكوبون: 7 أيام من الاستلام</span>
                </div>
              </div>
            </div>
          </div>
          ${goldenTeaserHtml}
          `
              : ""
          }
        </div>
      </details>
      `
        : "";

    const activeHuntTab = ["prep", "route", "spot"].includes(state.huntTab) ? state.huntTab : "prep";
    state.huntTab = activeHuntTab;

    const huntTabsHtml = `
      <div class="hunt-step-tabs" role="tablist" aria-label="خطوات المرحلة الحالية">
        <button type="button" class="hunt-step-tab ${activeHuntTab === "prep" ? "active" : ""}" data-hunt-tab="prep" role="tab" aria-selected="${activeHuntTab === "prep"}">
          <span>1️⃣ جهّز لفلك</span>
          <small>المهارة والنقط والشراء</small>
        </button>
        <button type="button" class="hunt-step-tab ${activeHuntTab === "route" ? "active" : ""} ${isRouteDone ? "is-done" : ""}" data-hunt-tab="route" role="tab" aria-selected="${activeHuntTab === "route"}">
          <span>${isRouteDone ? "✅ " : ""}2️⃣ الطريق بالصور</span>
          <small>${chain.length <= 1 ? "بدون سفر" : `${chain.length} خرائط ورا بعض`}</small>
        </button>
        <button type="button" class="hunt-step-tab ${activeHuntTab === "spot" ? "active" : ""}" data-hunt-tab="spot" role="tab" aria-selected="${activeHuntTab === "spot"}">
          <span>3️⃣ اضرب فين</span>
          <small>الخريطة والوحوش والنصايح</small>
        </button>
      </div>
    `;

    let activePanelHtml = "";
    if (activeHuntTab === "prep") {
      activePanelHtml = `
        <section id="smart-level-bar" class="smart-level-bar">
          <div class="smart-bar-head-row">
            <strong style="color:#fef08a;font-size:1.02rem;">1️⃣ دوس على رقم لفلك دلوقتي:</strong>
            ${buyM ? `<span class="lvl-buy-ping">🔔 فيه شراء مطلوب في لفل ${curLvlInBracket}</span>` : ""}
          </div>

          <div class="exact-lvl-pills" role="tablist" aria-label="اختار رقم لفلك بالظبط">
            ${exactLvlPills}
          </div>

          ${
            plan.timeEst
              ? (() => {
                  const stageRows =
                    typeof LEVEL_GUIDE.getBracketLevelTimes === "function" ? LEVEL_GUIDE.getBracketLevelTimes(br) : [];
                  const totalBrExp = stageRows.reduce((acc, r) => acc + (Number(r.expNeeded) || 0), 0);
                  const totalBrKills = stageRows.reduce((acc, r) => acc + (Number(r.killsNeeded) || 0), 0);
                  const brStartLbl = Math.max(1, br.min);
                  const rowsHtml = stageRows
                    .map(
                      (r) => `
                        <tr class="${r.lvl === curLvlInBracket ? "is-cur-lvl-row" : ""}">
                          <td><button type="button" class="lvl-row-jump-btn" data-exact-lvl="${r.lvl}"><bdi dir="ltr">Lv.${r.lvl} → ${r.lvl + 1}</bdi></button></td>
                          <td><bdi dir="ltr">${esc(r.expNeededFmt)}</bdi></td>
                          <td class="lvl-td-1x"><strong>${esc(r.avgAr)}</strong></td>
                          <td class="lvl-td-2x">${esc(r.avg2xAr)}</td>
                          <td><bdi dir="ltr">~${esc(r.killsNeededFmt)}</bdi></td>
                        </tr>
                      `
                    )
                    .join("");
                  return `
            <details class="lvl-formula-drawer">
              <summary>
                <span>⏱️ من لفل <strong>${curLvlInBracket} ← ${curLvlInBracket + 1}</strong>: <strong class="lvl-eta-hl">${esc(plan.timeEst.avgAr)}</strong> · ⚡ <bdi dir="ltr">2x</bdi>: <strong class="lvl-eta-2x">${esc(plan.timeEst.avg2xAr)}</strong> · 💀 ~<bdi dir="ltr">${esc(plan.timeEst.killsNeededFmt)}</bdi> قتلة</span>
                <span class="lvl-formula-more">📊 جدول كل لفل (${brStartLbl} ← ${br.leaveAtLevel}) + الحسبة ▾</span>
              </summary>
              ${
                stageRows.length
                  ? `
                <div class="lvl-breakdown-table-wrap">
                  <table class="lvl-breakdown-table">
                    <thead>
                      <tr>
                        <th>اللفل</th>
                        <th>الخبرة (EXP)</th>
                        <th>الوقت العادي (1x)</th>
                        <th>بكوبون 2x</th>
                        <th>القتلات</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rowsHtml}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td>📦 إجمالي المرحلة (${brStartLbl} ← ${br.leaveAtLevel})</td>
                        <td><bdi dir="ltr">${esc(totalBrExp.toLocaleString("en-US"))}</bdi></td>
                        <td class="lvl-td-1x"><strong>${esc(plan.timeEst.bracketAvgAr)}</strong></td>
                        <td class="lvl-td-2x">${esc(plan.timeEst.bracketAvg2xAr)}</td>
                        <td><bdi dir="ltr">~${esc(totalBrKills.toLocaleString("en-US"))}</bdi></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              `
                  : ""
              }
              <div class="lvl-time-formula-box" style="margin:8px 0 0;">
                <div class="lvl-tf-metrics">
                  <span class="lvl-tf-chip is-normal">⏱️ متوسط وقت لفل ${curLvlInBracket} ← ${curLvlInBracket + 1}: <strong>${esc(plan.timeEst.avgAr)}</strong></span>
                  <span class="lvl-tf-chip is-coupon">⚡ مع كوبون 2x: <strong>${esc(plan.timeEst.avg2xAr)}</strong></span>
                  <span class="lvl-tf-chip is-bracket">📦 المرحلة كلها (${br.min} ← ${br.leaveAtLevel}): <strong>${esc(plan.timeEst.bracketAvgAr)}</strong> · بـ 2x: <strong>${esc(plan.timeEst.bracketAvg2xAr)}</strong></span>
                </div>
                <div class="lvl-tf-formula">
                  🧮 <strong>الحسبة:</strong> إجمالي خبرة لفل ${curLvlInBracket} (<bdi dir="ltr">${esc(plan.timeEst.expNeededFmt)} EXP</bdi>) على متوسط (<bdi dir="ltr">${esc(plan.timeEst.killsPerMin)} × ${esc(plan.timeEst.avgMobExpFmt)} = ${esc(plan.timeEst.expPerMinFmt)} EXP/min</bdi>) ← حوالي <strong>${esc(plan.timeEst.killsNeededFmt)} قتلة</strong> ≈ <strong>${esc(plan.timeEst.avgAr)}</strong> · ومع كوبون <bdi dir="ltr">2x</bdi>: <strong>${esc(plan.timeEst.kills2xNeededFmt)} قتلة</strong> ≈ <strong>${esc(plan.timeEst.avg2xAr)}</strong>!
                </div>
                ${
                  plan.timeEst.golden
                    ? `<div class="lvl-tf-golden">🏛️ <strong>بالمعبد الذهبي (${esc(plan.timeEst.golden.roomKr)} · أسرع +${plan.timeEst.golden.fasterPct}%!):</strong> <bdi dir="ltr">${esc(plan.timeEst.golden.expPer30MinFmt)} EXP</bdi> / تذكرة (30د) · <bdi dir="ltr">${esc(plan.timeEst.golden.expPerHrFmt)}/hr</bdi> ← لفل ${curLvlInBracket} ياخد <strong>${esc(plan.timeEst.golden.avgAr)}</strong> (~${plan.timeEst.golden.tickets} تذكرة) · ومع كوبون <bdi dir="ltr">2x</bdi>: <strong>${esc(plan.timeEst.golden.avg2xAr)}</strong>!</div>`
                    : ""
                }
              </div>
            </details>
          `;
                })()
              : ""
          }

          ${(() => {
            const spBadgeAr =
              curLvlInBracket <= 1
                ? "لسه مفيش SP"
                : curLvlInBracket <= 7
                ? "+1 نقطة مبتدئ (SP)"
                : curLvlInBracket <= 9
                ? "مفيش SP (كمّل لـ 10)"
                : curLvlInBracket === 10 || curLvlInBracket === 30 || curLvlInBracket === 70 || curLvlInBracket === 120
                ? "+1 نقطة ترقية (SP)"
                : "+3 نقط مهارة (SP)";
            const howTxt = String(plan.skill.howToUse || "");
            const isPassiveSkill = /تلقائي|مبتتسحبش|مش محتاجة زرار/.test(howTxt);
            const skillTypeBadge = isPassiveSkill
              ? `<span class="skill-type-pill is-passive">🛡️ تلقائية (شغالة لوحدها)</span>`
              : `<span class="skill-type-pill is-active">🖱️ نشطة (اسحبها عالكيبورد)</span>`;
            const boardImg = ch.skillBoardImg || "assets/ui/guide_skills_job1.png";
            return `
          <div class="smart-lvl-grid">
            <div class="smart-lvl-card is-skill-card">
              <div class="smart-lvl-card-head">
                <div class="smart-head-key-group">
                  <kbd class="kbd-key-hero is-k" title="اضغط حرف K في الكيبورد">K</kbd>
                  <div>
                    <div class="smart-head-title">1. نقط المهارات (Skill Points)</div>
                    <div class="smart-head-meta">
                      <span class="sp-count-pill">${esc(spBadgeAr)}</span>
                      <span class="kr-tag">${esc(plan.skill.tabKr)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="skill-steps-strip">
                <span>① دوس <kbd class="kbd-key-inline is-k">K</kbd></span>
                <span class="step-arr">←</span>
                <span>② تاب <strong>${esc(plan.skill.tabKr.split(" ")[0])}</strong></span>
                <span class="step-arr">←</span>
                <span>③ دوس <strong>[+]</strong> اللي بينوّر</span>
              </div>

              <div class="smart-lvl-card-body">
                <img src="${esc(assetSrc(plan.skill.icon))}" alt="${esc(plan.skill.arName)}" class="skill-hero-icon" />
                <div class="skill-body-copy">
                  <div class="skill-title-row">
                    <strong>${esc(plan.skill.krName)}</strong>
                    <span class="skill-ar-sub">(${esc(plan.skill.arName)})</span>
                  </div>
                  ${skillTypeBadge}
                </div>
              </div>

              <div class="skill-action-box">
                <span class="skill-box-lbl">✅ تعمل إيه في لفل ${curLvlInBracket}؟</span>
                <p>${esc(plan.skill.actionNow)}</p>
              </div>

              ${
                howTxt
                  ? `<div class="skill-how-box">
                      <span class="skill-box-lbl">💡 إزاي تستعملها؟</span>
                      <p>${esc(howTxt)}</p>
                    </div>`
                  : ""
              }

              <div class="smart-card-quick-actions">
                <button type="button" class="btn-card-guide" data-open-img="assets/ui/guide_skill_k_keyboard.png" data-open-title="شاشة المهارات [K] والكيبورد بالصور" data-open-caption="اضغط K ← اختار التاب ← دوس زرار [+] اللي بينوّر ← اسحب المهارة النشطة بالماوس على الكيبورد">🖼️ شكل شاشة [K] بالصور</button>
                <button type="button" class="btn-card-guide is-secondary" data-open-img="${esc(boardImg)}" data-open-title="جدول مهارات المرحلة بالصور" data-open-caption="ترتيب توزيع نقط المهارات [K] في المرحلة دي خطوة بخطوة">📋 جدول مهارات المرحلة</button>
                <button type="button" class="btn-card-guide is-secondary" data-open-quick-help="keyboard">⌨️ ترتيب الكيبورد لتخصصك</button>
              </div>
            </div>

            <div class="smart-lvl-card is-stat-card">
              <div class="smart-lvl-card-head">
                <div class="smart-head-key-group">
                  <kbd class="kbd-key-hero is-s" title="اضغط حرف S في الكيبورد">S</kbd>
                  <div>
                    <div class="smart-head-title">2. نقط القوة (Stat Points)</div>
                    <div class="smart-head-meta">
                      <span class="ap-count-pill">+5 نقط (AP)</span>
                      <span class="kr-tag">${esc(plan.stats.dexTarget)}</span>
                    </div>
                  </div>
                </div>
              </div>

              ${
                plan.stats.autoAssign
                  ? `<div class="auto-assign-spotlight">
                      <div class="auto-assign-btn-wrap">
                        <span class="auto-assign-glow-btn">✨ 자동배분 <small>التوزيع التلقائي</small></span>
                        <span class="auto-assign-pointer">👆 اضغط ده!</span>
                      </div>
                      <div class="auto-assign-copy">
                        <strong>أسهل وأضمن طريقة: دوس على الزرار اللي بينوّر في شاشة <kbd class="kbd-key-inline is-s">S</kbd>!</strong>
                        <span>هيوزّعلك الـ 5 نقط تلقائياً صح بين LUK و DEX بضغطة واحدة ومن غير ما يلمس STR أو INT أبداً.</span>
                      </div>
                    </div>`
                  : `<div class="auto-assign-spotlight is-island">
                      <div class="auto-assign-copy">
                        <strong>⚠️ استثناء جزيرة المبتدئين (قبل لفل 10):</strong>
                        <span>دوس <kbd class="kbd-key-inline is-s">S</kbd> وزوّد <strong>DEX (민첩)</strong> يدوي بسهم ▲ لحد رقم <strong>25 بالظبط</strong> عشان مدرب الحرامية يحوّلك! ومن أول لفل 10 هتدوس على الزرار اللي بينوّر <strong>✨ 자동배분</strong> يوزّع تلقائي.</span>
                      </div>
                    </div>`
              }

              <div class="stat-detail-note">
                <p>${esc(plan.stats.detail)}</p>
                ${inlineEvPlan && inlineEvPlan.statSynergyAr ? `<p class="event-stat-synergy">${esc(inlineEvPlan.statSynergyAr)}</p>` : ""}
              </div>

              <div class="smart-card-quick-actions">
                <button type="button" class="btn-card-guide is-stat" data-open-img="assets/ui/guide_stat_s_window.png" data-open-title="شاشة النقط [S] والزرار اللي بينوّر 자동배분" data-open-caption="اضغط S ← ودوس على الزرار اللي بينوّر «자동배분» للتوزيع التلقائي الصحيح (وقبل لفل 10 DEX لـ 25 يدوي)">🖼️ مكان الزرار اللي بينوّر في [S]</button>
              </div>
            </div>

            ${smartBuyCardHtml}
          </div>
          `;
          })()}

          <div class="hunt-tab-cta">
            ${
              chain.length <= 1
                ? `<button type="button" class="btn-next-wizard" data-hunt-tab="spot">التالي: 3️⃣ اضرب فين (مفيش سفر) ⬅️</button>`
                : `<button type="button" class="btn-next-wizard" data-hunt-tab="route">التالي: 2️⃣ الطريق بالصور ⬅️</button>`
            }
          </div>
        </section>
      `;
    } else if (activeHuntTab === "route") {
      activePanelHtml = `
        <section id="block-route" class="journey-section-block block-route">
          <div class="journey-sec-head" style="margin-bottom:10px;">
            <h3>2️⃣ الطريق بالصور — كل الخرائط ورا بعض</h3>
          </div>
          ${renderSmartRouteStartCard(br, chainKey)}
          ${renderFocusedRouteStepper(chainKey, foundRoute, stage, curLvlInBracket, br, true, ch.id)}
        </section>
      `;
    } else {
      activePanelHtml = `
        <section id="block-spot" class="journey-section-block block-spot">
          <div class="journey-sec-head">
            <div>
              <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:6px;">
                <span class="wtl-stay-pill">🟢 اضرب هنا: من لفل ${br.min} لـ ${br.max}</span>
                <span class="wtl-leave-pill">${nextCh ? `🚦 امشي عند لفل ${br.leaveAtLevel}!` : "👑 قمة التلفيل الفردي!"}</span>
              </div>
              <h3>3️⃣ اضرب فين دلوقتي: ${esc(br.spotTitleAr)}</h3>
              <div style="margin-top:6px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                <span class="map-giant-kr" style="font-size:1.1rem;">${esc(br.spotKr)}</span>
                ${renderCopyKrBtn(br.spotKr.split("·")[0].replace("☆", "").trim(), "انسخ اسم الخريطة")}
              </div>
            </div>
          </div>

          ${
            br.expPerHrAr
              ? `
            <div class="spot-exp-metrics is-three">
              <div class="spot-metric-card is-exp">
                <span class="spot-metric-label">⚡ الخبرة المتوقعة / الساعة</span>
                <strong>${esc(br.expPerHrAr)}</strong>
                ${br.whyFastAr ? `<span class="spot-metric-sub">${esc(br.whyFastAr)}</span>` : ""}
              </div>
              <div class="spot-metric-card is-kill">
                <span class="spot-metric-label">🎯 سرعة القتل المطلوبة</span>
                <strong>${esc(br.killTargetAr || "1–2 ضربة")}</strong>
              </div>
              <div class="spot-metric-card is-why">
                <span class="spot-metric-label">🕹️ إزاي تضرب هنا بـ Night Lord</span>
                <strong>${esc(br.nlPlayTipAr || br.whyFastAr || "")}</strong>
              </div>
            </div>
          `
              : ""
          }

          <div class="job-step-media-grid" style="margin:0 0 14px;">
            ${renderFigure(br.renderImg || br.minimapImg, `🖼️ شكل الخريطة جوه اللعبة: ${br.spotTitleAr} (${br.spotKr})`, br.spotTitleAr, br.spotTitleAr)}
          </div>

          <div class="mob-strip" style="padding:0;margin-bottom:12px;">
            ${(br.mobs || [])
              .map(
                (m) => `
              <div class="mob-chip">
                <div class="mob-sprite-box"><img src="${esc(m.img)}" alt="${esc(m.ar)}" /></div>
                <div class="mob-info">
                  <strong>${esc(m.ar)}</strong>
                  <span>${esc(m.kr)}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="visual-action-strip">
            🎯 ${esc(br.shortActionAr || br.whatToDoNow)}
          </div>
          ${renderReturnScrollStrip("spot")}
          <div class="spot-quick-help-strip" aria-label="اختصارات سريعة">
            <button type="button" class="spot-qh-chip" data-open-quick-help="channel">🔄 الخريطة زحمة؟ غيّر القناة</button>
            <button type="button" class="spot-qh-chip" data-open-quick-help="recharge">⚡ شحن النجوم (충전)</button>
            <button type="button" class="spot-qh-chip" data-open-quick-help="messages">🇰🇷 رسالة كوري غريبة؟</button>
            <button type="button" class="spot-qh-chip" data-open-quick-help="market">🛒 السوق والأسعار</button>
          </div>
        </section>

        ${inlineEventHtml}

        <!-- ON-DEMAND COLLAPSED DRAWERS (HIDDEN UNTIL NEEDED) -->
        <details id="drawer-buy" class="smart-on-demand-drawer">
          <summary>
            <div>
              <span>🛒 السلاح والنجوم وبيّاع البوشن في مدينتك (اضغط للفتح)</span>
              <span class="tier-summary-sub">${buyM ? `🔔 في شراء في لفل ${curLvlInBracket}: ${esc(buyM.kr)}` : "مخفي لحد ما تحتاجه — افتحه لو خلصت نجومك أو عايز بوشن"}</span>
            </div>
          </summary>
          <div class="tier-details-body">
            <div class="gear-grid" style="margin-bottom:14px;">
              ${
                wp
                  ? `
                <div class="gear-card">
                  <div class="gear-icon-frame"><img src="${esc(wp.icon)}" alt="${esc(wp.ar)}" class="pixel-art" /></div>
                  <div class="gear-info">
                    <span class="gear-slot-tag">🗡️ سلاح إيدك هنا</span>
                    <h4>${esc(wp.ar)} <span class="kr-tag">${esc(wp.kr)}</span></h4>
                    <p>${esc(wp.howAr)}</p>
                    ${wp.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(wp.copyKr, "انسخ للسوق")}</div>` : ""}
                  </div>
                </div>
              `
                  : ""
              }
              ${
                sr
                  ? `
                <div class="gear-card">
                  <div class="gear-icon-frame"><img src="${esc(sr.icon)}" alt="${esc(sr.ar)}" class="pixel-art" /></div>
                  <div class="gear-info">
                    <span class="gear-slot-tag">⭐ نجوم الرمي هنا</span>
                    <h4>${esc(sr.ar)} <span class="kr-tag">${esc(sr.kr)}</span></h4>
                    <p>${esc(sr.howAr)}</p>
                    ${sr.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(sr.copyKr, "انسخ للسوق")}</div>` : ""}
                  </div>
                </div>
              `
                  : ""
              }
              ${
                extraBuy
                  ? `
                <div class="gear-card" style="border-color:rgba(168,85,247,0.55);">
                  <div class="gear-icon-frame"><img src="${esc(extraBuy.icon)}" alt="${esc(extraBuy.ar)}" class="pixel-art" /></div>
                  <div class="gear-info">
                    <span class="gear-slot-tag">🪨 مطلوب للتوأم الخفي</span>
                    <h4>${esc(extraBuy.ar)} <span class="kr-tag">${esc(extraBuy.kr)}</span></h4>
                    <p>${esc(extraBuy.howAr)}</p>
                    ${extraBuy.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(extraBuy.copyKr, "انسخ للسوق")}</div>` : ""}
                  </div>
                </div>
              `
                  : ""
              }
            </div>

            <div style="margin:0 0 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 13px;border-radius:10px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.35);">
              <span style="font-size:0.86rem;color:#d1fae5;font-weight:700;">💡 متنساش الحزام (허리띠) والطاقية الخوص (갈색 삿갓) وروب الحمام (가운) وجوانتي الهجوم الرخيص!</span>
              <button type="button" class="btn-secondary" data-open-budget-gear="1" style="padding:7px 12px;font-size:0.82rem;">💰 شوف قائمة الحزام واللبس الرخيص كاملة</button>
            </div>

            <div class="job-step-media-grid" style="margin:0 0 14px;">
              ${renderFigure("assets/ui/guide_market_search_buy.png", "طريقة الشراء من السوق الكوري بـ Ctrl + V بدون ما تكتب حرف كوري واحد!", "الشراء من السوق الكوري", "الشراء من السوق الكوري", "", true)}
              ${renderFigure("assets/ui/guide_shop_recharge.png", "طريقة شحن النجوم الفاضية بزرار (충전) جوه أي بياع بوشن!", "شحن النجمات 충전", "شحن النجمات في المحل", "", true)}
            </div>

            <div class="town-picker-bar">
              <strong style="color:var(--gold);font-size:0.94rem;">🏙️ اختار اسم المدينة — شوف مكان بيّاع البوشن والأسلحة والتاكسي على الخريطة:</strong>
              <select id="myCurrentTownSelect" class="town-picker-select" aria-label="اختار مدينتك الحالية">
                ${allTowns
                  .map(
                    (tm) => `<option value="${esc(tm.id)}" ${activeTownId === tm.id ? "selected" : ""}>${esc(tm.shortNameAr || `${tm.krCity} — ${tm.city}`)}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="single-city-wrap">
              ${renderTownMerchantCards([activeTownId])}
            </div>
          </div>
        </details>

        <details id="drawer-skills" class="smart-on-demand-drawer">
          <summary>
            <div>
              <span>📈 لوحة مهارات <kbd class="kbd-key-inline is-k">K</kbd> وشاشة توزيع النقط <kbd class="kbd-key-inline is-s">S</kbd> والزرار اللي بينوّر <strong style="color:#fde047;">자동배분</strong> (اضغط للفتح)</span>
              <span class="tier-summary-sub">لو نسيت شكل الشاشة الكوري أو الترتيب العام للتخصص من لفل ${br.min} لـ ${br.max}</span>
            </div>
          </summary>
          <div class="tier-details-body">
            <div class="job-step-media-grid" style="margin-top:0;">
              ${renderFigure(ch.skillBoardImg || "assets/ui/guide_skills_job1.png", "ترتيب المهارات بالصور في شاشة [K] للمرحلة دي", "ترتيب المهارات بالصور", "مهارات المرحلة", "", true)}
              ${renderFigure("assets/ui/guide_stat_s_window.png", "توزيع الـ 5 نقط في شاشة [S]: DEX على قد السلاح وكل الباقي في LUK!", "توزيع نقط القوة S", "شاشة النقط S", "", true)}
            </div>
            <div class="visual-action-strip gold">
              📊 ${esc(ch.statShortAr)}
            </div>
            <div class="visual-action-strip purple">
              ⚡ ${esc(ch.skillShortAr)}
            </div>
          </div>
        </details>
      `;
    }

    return `
      ${huntTabsHtml}
      ${activePanelHtml}

      <!-- NEXT CHAPTER BAR (GATED UNTIL ROUTE STATIONS FINISHED) -->
      <div class="my-next-step-bar hunt-next-bar">
        ${prevCh ? `<button type="button" class="btn-lvl-adj" data-go-chapter="${esc(prevCh.id)}">➡️ المرحلة اللي قبلها</button>` : "<span></span>"}
        ${
          nextCh
            ? isRouteDone
              ? `<button type="button" id="chapterNextBtn" class="btn-next-wizard" data-go-chapter="${esc(nextCh.id)}">🎉 وصلت لفل ${br.leaveAtLevel}؟ ادخل المرحلة الجاية: ${esc(nextCh.shortLabel)} ⬅️</button>`
              : `<div class="locked-next-wrap">
                  <button type="button" id="chapterNextBtn" class="btn-next-wizard is-locked" disabled>🔒 وصلت لفل ${br.leaveAtLevel}؟ (مقفول لحد ما تخلّص محطات الطريق ${sIdx + 1}/${chain.length})</button>
                  <button type="button" class="locked-scroll-hint" id="scrollToRouteBtn">👆 كمّل قراية محطة ${sIdx + 1}/${chain.length} الأول عشان الزرار يفتح</button>
                </div>`
            : `<span style="color:var(--emerald);font-weight:900;font-size:1.05rem;">👑 مبروك وصلت نهاية الدليل في لفل 136 بالمسار الفردي 100%!</span>`
        }
      </div>
    `;
  }

  function getEffectiveCurrentLevel() {
    if (!LEVEL_GUIDE) return state.myLevel || 0;
    const chapters = LEVEL_GUIDE.JOURNEY_CHAPTERS || [];
    const ch = chapters.find((c) => c.id === state.chapterId) || chapters[0];
    if (!ch) return state.myLevel || 0;
    if (ch.type === "hunt") {
      const br = (LEVEL_GUIDE.LEVEL_BRACKETS || []).find((b) => b.min === ch.bracketMin);
      if (br) {
        return state.myLevel >= br.min && state.myLevel <= br.max ? state.myLevel : ch.focusLvl || br.min;
      }
    }
    if (ch.type === "job" && typeof ch.focusLvl === "number") return ch.focusLvl;
    if (ch.type === "onboarding") return state.myLevel < 10 ? state.myLevel : 0;
    return state.myLevel || 0;
  }

  function renderGoalCountdownBar() {
    const host = document.getElementById("goalCountdownHost");
    if (!host) return;
    if (state.view !== "journey" || !LEVEL_GUIDE || typeof LEVEL_GUIDE.getRemainingTimeToTarget !== "function") {
      host.innerHTML = "";
      return;
    }
    const lvl = getEffectiveCurrentLevel();
    const nextLvlEst = lvl >= 1 && lvl <= 135 && typeof LEVEL_GUIDE.getTimeForLevel === "function" ? LEVEL_GUIDE.getTimeForLevel(lvl) : null;
    const to128 = LEVEL_GUIDE.getRemainingTimeToTarget(lvl, 128);
    const to130 = LEVEL_GUIDE.getRemainingTimeToTarget(lvl, 130);
    const to136 = LEVEL_GUIDE.getRemainingTimeToTarget(lvl, 136);
    const activeGolden = getActiveEvents().find((e) => e.id === "golden-temple-2026") || null;
    const gtDays = activeGolden ? Math.max(1, Math.floor((Date.parse(activeGolden.endsAtIso) - Date.now()) / 86400000)) : 0;
    const gtNow = activeGolden && typeof activeGolden.getGoldenStatsForLevel === "function" ? activeGolden.getGoldenStatsForLevel(lvl) : null;

    const renderGoalCard = (info, icon, toneClass) => `
      <div class="goal-cd-card ${toneClass} ${info.reached ? "is-done" : ""}" data-goal-target="${info.targetLvl}">
        <div class="goal-cd-top">
          <span class="goal-cd-label">${icon} المتبقي للوصول لفل <strong>${info.targetLvl}</strong></span>
          ${
            info.reached
              ? `<span class="goal-cd-done-badge">✅ وصلت لفل ${info.targetLvl}!</span>`
              : `<div class="goal-cd-times">
                  <strong class="goal-cd-main">⏱ ${esc(info.normalAr)}</strong>
                  <span class="goal-cd-2x-pill">⚡ بـ <bdi dir="ltr">2x</bdi>: ${esc(info.coupon2xAr)}</span>
                </div>`
          }
        </div>
        <div class="goal-cd-sub">
          ${
            info.reached
              ? `مبروك! حققت الهدف بالفعل وأنت الآن عند Lv.${lvl}`
              : `باقي <strong>${info.levelsLeft} لفل</strong> · ~<bdi dir="ltr">${esc(info.remKillsFmt)}</bdi> قتلة · إنجاز <strong>${info.pct}%</strong>`
          }
        </div>
        ${
          !info.reached && info.goldenActive && info.goldenSaved1xMins >= 5
            ? `<div class="goal-cd-golden-bonus">🏛️ بالمعبد (${info.goldenDaysLeft} يوم): <strong>${esc(info.withGolden1xAr)}</strong> (يوفر ${esc(info.goldenSaved1xAr)}) · بـ <bdi dir="ltr">2x</bdi>: <strong>${esc(info.withGolden2xAr)}</strong></div>`
            : ""
        }
        <div class="goal-cd-track" aria-hidden="true">
          <div class="goal-cd-fill" style="width:${info.pct}%"></div>
        </div>
      </div>
    `;

    const goldenStripHtml = activeGolden
      ? `
        <div class="goal-cd-golden-strip">
          <div class="goal-cd-golden-strip-txt">
            ${
              gtNow
                ? `🏛️ <strong>خبرة المعبد الذهبي في لفلك (<bdi dir="ltr">Lv.${lvl}</bdi> · <span class="kr-tag" style="font-size:0.72rem;">${esc(gtNow.roomKr)}</span>):</strong> <bdi dir="ltr">${esc(gtNow.expPer30MinFmt)} EXP</bdi> / تذكرة (30د) · <bdi dir="ltr">${esc(gtNow.expPerHrFmt)}/hr</bdi> · بـ <bdi dir="ltr">2x: ${esc(gtNow.expPerHr2xFmt)}/hr</bdi> (تذكرتين يومياً × ${gtNow.daysLeft} يوم متبقية!)`
                : lvl >= 82
                ? `🏛️ <strong>المعبد الذهبي (${gtDays} يوم متبقية):</strong> أقصى أوضة (<span class="kr-tag" style="font-size:0.72rem;">도깨비 동굴3</span> = <bdi dir="ltr">1,310,000 EXP/hr</bdi>) — خريطتك الحالية أعلى منها، كمّل في مسارك الأساسي!`
                : `🏛️ <strong>المعبد الذهبي (${gtDays} يوم متبقية):</strong> هيفتحلك عند لفل 15 (<bdi dir="ltr">120,000 → 1,310,000 EXP/hr</bdi> سولو) ويختصر من عدّادات 128 و130 و136 تلقائياً!`
            }
          </div>
          <button type="button" class="event-inline-pill" style="border-color:rgba(251,191,36,0.75);color:#fde68a;background:rgba(180,83,9,0.28);padding:4px 10px;font-size:0.75rem;" data-open-event-id="golden-temple-2026">🏛️ تفاصيل المعبد</button>
        </div>
      `
      : "";

    host.innerHTML = `
      <details class="goal-countdown-bar" data-goal-from-lvl="${lvl}">
        <summary class="goal-cd-summary">
          <span class="goal-cd-sum-title">⏳ من <span class="kr-tag">Lv.${lvl}</span>:</span>
          <div class="goal-cd-sum-chips">
            ${nextLvlEst ? `<span class="goal-sum-chip is-next-lvl">⏱️ لفل ${lvl} ← ${lvl + 1}: <strong>${esc(nextLvlEst.avgAr)}</strong> <small>(2x: ${esc(nextLvlEst.avg2xShortAr)})</small></span>` : ""}
            <span class="goal-sum-chip is-mid">🔥 128: <strong>${to128.reached ? "✅ وصلت!" : esc(to128.normalAr)}</strong></span>
            <span class="goal-sum-chip">🎯 130: <strong>${to130.reached ? "✅ وصلت!" : esc(to130.normalAr)}</strong></span>
            <span class="goal-sum-chip is-max">👑 136: <strong>${to136.reached ? "✅ وصلت!" : esc(to136.normalAr)}</strong></span>
            ${activeGolden ? `<span class="goal-sum-chip is-gold">🏛️ المعبد (${gtDays}ي)</span>` : ""}
          </div>
          <span class="goal-cd-toggle-hint">التفاصيل و 2x ▾</span>
        </summary>
        <div class="goal-cd-expanded">
          ${
            nextLvlEst
              ? `<div class="goal-next-lvl-banner">⏱️ <strong>الوقت التقريبي لرفع لفلك الحالي (${lvl} ← ${lvl + 1}):</strong> <strong class="lvl-eta-hl">${esc(nextLvlEst.avgAr)}</strong> · ⚡ بكوبون <bdi dir="ltr">2x</bdi>: <strong class="lvl-eta-2x">${esc(nextLvlEst.avg2xAr)}</strong> · 💀 ~<bdi dir="ltr">${esc(nextLvlEst.killsNeededFmt)}</bdi> قتلة (<bdi dir="ltr">${esc(nextLvlEst.expNeededFmt)} EXP</bdi>)</div>`
              : ""
          }
          <div class="goal-cd-grid">
            ${renderGoalCard(to128, "🔥", "is-mid")}
            ${renderGoalCard(to130, "🎯", "")}
            ${renderGoalCard(to136, "👑", "is-max")}
          </div>
          ${goldenStripHtml}
        </div>
      </details>
    `;
  }

  function renderJourneyView() {
    const view = document.getElementById("view-journey");
    if (!view || !LEVEL_GUIDE) return;
    promptRegistry.clear();

    const chapters = LEVEL_GUIDE.JOURNEY_CHAPTERS || [];
    let chIdx = chapters.findIndex((c) => c.id === state.chapterId);
    if (chIdx < 0) chIdx = 0;
    const ch = chapters[chIdx];
    if (!ch) return;
    state.chapterId = ch.id;

    let bodyHtml = "";
    if (ch.type === "onboarding") {
      bodyHtml = renderJourneyOnboarding(ch, chIdx, chapters);
    } else if (ch.type === "job") {
      bodyHtml = renderJourneyJob(ch, chIdx, chapters);
    } else {
      bodyHtml = renderJourneyHunt(ch, chIdx, chapters);
    }

    view.innerHTML = `
      <div class="my-level-shell">
        ${renderJourneyChapterBar(chapters, ch, chIdx)}
        ${bodyHtml}
      </div>
    `;
    renderGoalCountdownBar();
  }

  function setMyLevel(rawLvl) {
    const lvl = Math.max(0, Math.min(136, Math.floor(Number(rawLvl) || 0)));
    const prevCh = state.chapterId;
    state.myLevel = lvl;
    const chId = LEVEL_GUIDE?.getChapterIdForLevel ? LEVEL_GUIDE.getChapterIdForLevel(lvl) : "ch-start";
    state.chapterId = chId;
    if (chId !== prevCh) {
      state.huntTab = "prep";
    }
    const plan = LEVEL_GUIDE ? LEVEL_GUIDE.getPlanForExactLevel(lvl) : null;
    if (plan) {
      state.myTownId = plan.bracket.townId;
      state.myRouteId = plan.bracket.chainKey || plan.bracket.routeId;
      state.myStationIdx = 0;
      state.routeShowAll = false;
      if (plan.jobAlert?.urgent) {
        state.myJobId = plan.jobAlert.jobId;
        state.myJobStepIdx = 0;
      }
    }
    const hdrInput = document.getElementById("levelJumpInput");
    if (hdrInput) hdrInput.value = String(lvl);
    saveUiState();
    if (state.view === "journey") {
      renderJourneyView();
    } else {
      renderGoalCountdownBar();
    }
  }

  function switchView(viewName) {
    state.view = ["journey", "gear", "travel"].includes(viewName) ? viewName : "journey";
    saveUiState();
    promptRegistry.clear();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${state.view}`);
    });

    renderGoalCountdownBar();
    renderActiveEventBar();
    if (state.view === "journey") {
      renderJourneyView();
    } else if (state.view === "gear") {
      renderGearView();
    } else if (state.view === "travel") {
      renderTravelAtlasView();
    }
  }

  function jumpToLevel() {
    const input = document.getElementById("levelJumpInput");
    if (!input) return;
    let lvl = parseInt(input.value, 10);
    if (Number.isNaN(lvl)) return;
    lvl = Math.max(0, Math.min(136, lvl));
    input.value = String(lvl);
    setMyLevel(lvl);
    switchView("journey");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openImageLightbox(src, title, caption) {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    const ttl = document.getElementById("lightboxTitle");
    const cap = document.getElementById("lightboxCaption");
    if (!modal || !host) return;
    host.innerHTML = `<img class="lightbox-plain-img" src="${esc(assetSrc(src))}" alt="${esc(caption || title || "")}" />`;
    if (ttl) ttl.textContent = title || "معاينة الصورة";
    if (cap) cap.textContent = caption || "";
    modal.hidden = false;
  }

  function openAnnotatedMapLightbox(canvasWrapEl) {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    const ttl = document.getElementById("lightboxTitle");
    const cap = document.getElementById("lightboxCaption");
    if (!modal || !host) return;

    const cloneWrap = canvasWrapEl.cloneNode(true);
    const zoomPill = cloneWrap.querySelector(".wm-zoom-hint");
    if (zoomPill) zoomPill.remove();

    host.innerHTML = "";
    host.appendChild(cloneWrap);

    const card = canvasWrapEl.closest(".wm-annotated-card");
    const legend = card?.querySelector(".wm-legend-grid");
    if (legend) {
      host.appendChild(legend.cloneNode(true));
    }

    if (ttl) ttl.textContent = canvasWrapEl.dataset.wmTitle || "خريطة العالم والطريق";
    if (cap) cap.textContent = canvasWrapEl.dataset.wmSub || "";
    modal.hidden = false;
  }

  function openMiniMapLightbox(miniThumbEl) {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    const ttl = document.getElementById("lightboxTitle");
    const cap = document.getElementById("lightboxCaption");
    const canvasEl = miniThumbEl.querySelector(".mini-map-canvas");
    if (!modal || !host || !canvasEl) return false;

    host.innerHTML = "";
    host.appendChild(canvasEl.cloneNode(true));
    if (ttl) ttl.textContent = miniThumbEl.dataset.title || "معاينة الـ Minimap وعلامة البوابة";
    if (cap) cap.textContent = miniThumbEl.dataset.caption || "";
    modal.hidden = false;
    return true;
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    if (host) host.innerHTML = "";
    if (modal) modal.hidden = true;
  }

  function detectQuickHelpJobKey() {
    const lvl = getEffectiveCurrentLevel();
    if (lvl >= 120) return "job4";
    if (lvl >= 70) return "job3";
    if (lvl >= 30) return "job2";
    return "job1";
  }

  function renderQuickHelpModalBody() {
    const body = document.getElementById("quickHelpBody");
    if (!body || !QUICK_HELP) return;

    const tabs = QUICK_HELP.TABS || [];
    const activeTab = tabs.some((t) => t.id === state.quickHelpTab) ? state.quickHelpTab : "messages";
    state.quickHelpTab = activeTab;

    const tabsHtml = `
      <div class="qh-tabs-bar" role="tablist" aria-label="أقسام المساعد السريع">
        ${tabs
          .map(
            (t) => `<button type="button" class="qh-tab-btn ${t.id === activeTab ? "active" : ""}" data-qh-tab="${esc(t.id)}" role="tab" aria-selected="${t.id === activeTab}">${esc(t.label)}</button>`
          )
          .join("")}
      </div>
    `;

    let panelHtml = "";
    if (activeTab === "cities") {
      const allTowns = BEGINNER.townMerchants || [];
      const defaultTownId = LEVEL_GUIDE?.getPlanForExactLevel?.(getEffectiveCurrentLevel())?.bracket?.townId || "kerning";
      const activeTownId = allTowns.some((t) => t.id === state.qhTownId) ? state.qhTownId : allTowns.some((t) => t.id === defaultTownId) ? defaultTownId : "kerning";
      state.qhTownId = activeTownId;
      panelHtml = `
        <div class="qh-panel">
          <div class="town-picker-bar" style="margin:0;">
            <label for="qhTownSelect" style="font-weight:800;font-size:0.9rem;color:#7dd3fc;">🏙️ اختار اسم المدينة:</label>
            <select id="qhTownSelect" class="town-picker-select" aria-label="اختار اسم المدينة">
              ${allTowns
                .map(
                  (tm) => `<option value="${esc(tm.id)}" ${activeTownId === tm.id ? "selected" : ""}>${esc(tm.shortNameAr || `${tm.krCity} — ${tm.city}`)}</option>`
                )
                .join("")}
            </select>
          </div>
          <div class="single-city-wrap">
            ${renderTownMerchantCards([activeTownId])}
          </div>
        </div>
      `;
    } else if (activeTab === "messages") {
      const q = (state.quickHelpQuery || "").trim().toLowerCase();
      panelHtml = `
        <div class="qh-panel">
          <input id="qhMsgSearch" type="search" class="qh-search-input" value="${esc(state.quickHelpQuery || "")}" placeholder="🔍 اكتب كلمة كوري أو عربي (مثلاً: 표창 أو شنطة أو مكان)..." aria-label="ابحث في الرسائل الكورية" />
          <div class="qh-msg-grid" id="qhMsgGrid">
            ${(QUICK_HELP.KOREAN_MESSAGES || [])
              .map((m) => {
                const hay = `${m.kr} ${m.pron} ${m.ar} ${m.action}`.toLowerCase();
                const isHidden = q && !hay.includes(q);
                return `
                  <article class="qh-msg-card is-${esc(m.level || "info")}" data-qh-hay="${esc(hay)}" ${isHidden ? "hidden" : ""}>
                    <div class="qh-msg-head">
                      <span class="kr-tag qh-msg-kr">${esc(m.kr)}</span>
                      <span class="qh-msg-pron">${esc(m.pron)}</span>
                    </div>
                    <strong class="qh-msg-ar">${esc(m.ar)}</strong>
                    <p class="qh-msg-action">${esc(m.action)}</p>
                  </article>
                `;
              })
              .join("")}
          </div>
          <p id="qhMsgEmpty" class="qh-empty-note" hidden>مفيش رسالة مطابقة لبحثك — جرّب تمسح البحث أو تضغط «🤖 اسأل الـ AI» فوق!</p>
        </div>
      `;
    } else if (activeTab === "recharge") {
      panelHtml = `
        <div class="qh-panel">
          ${renderFigure("assets/ui/guide_recharge_vs_sell.png", "شحن النجوم (충전 ✅) مقابل البيع بالغلط (팔기 🚫) وقواعد تنظيف الشنطة", "شحن النجوم vs البيع", "شحن النجوم vs البيع")}
          <div class="qh-rules-grid">
            ${(QUICK_HELP.RECHARGE_RULES || [])
              .map(
                (r) => `
              <div class="qh-rule-card ${esc(r.cls || "")}">
                <span class="qh-rule-badge">${esc(r.badge)}</span>
                <strong>${esc(r.title)}</strong>
                <p>${esc(r.text)}</p>
              </div>
            `
              )
              .join("")}
          </div>
          <details class="qh-mini-details">
            <summary>🖼️ شوف شكل المحل من جوه (زرار 충전 الأصفر)</summary>
            <div style="margin-top:10px;">
              ${renderFigure("assets/ui/guide_shop_recharge.png", "شكل نافذة المحل (상점): التاب التاني 소비 ثم اضغط زرار 충전 الأصفر!", "شحن النجوم في المحل", "شحن النجوم")}
            </div>
          </details>
        </div>
      `;
    } else if (activeTab === "channel") {
      panelHtml = `
        <div class="qh-panel">
          ${renderFigure("assets/ui/guide_channel_jari.png", "خطوات تغيير القناة (ESC ← 채널 변경) ومعنى كلمة 자리 في الشات", "تغيير القناة و 자리", "تغيير القناة و 자리")}
          <div class="qh-steps-row">
            ${(QUICK_HELP.CHANNEL_STEPS || [])
              .map(
                (s) => `
              <div class="qh-step-mini">
                <span class="qh-step-num">${esc(s.num)}</span>
                <strong>${esc(s.title)}</strong>
                <p>${esc(s.text)}</p>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="qh-jari-strip">
            <div>
              <strong>⚠️ لو لاعب كوري كتب <span class="kr-tag">자리</span> أو <span class="kr-tag">자리요</span>:</strong>
              <span>معناها «المكان ده بتاعي» — ابعتله «آسف» وغير القناة فوراً.</span>
            </div>
            ${renderCopyKrBtn("죄송합니다", "انسخ: آسف")}
          </div>
        </div>
      `;
    } else if (activeTab === "keyboard") {
      const presets = QUICK_HELP.KEYBOARD_PRESETS || {};
      const activeJob = presets[state.quickHelpJob] ? state.quickHelpJob : detectQuickHelpJobKey();
      state.quickHelpJob = activeJob;
      const preset = presets[activeJob] || presets.job1;
      panelHtml = `
        <div class="qh-panel">
          <div class="qh-job-pills" role="group" aria-label="اختار التخصص">
            ${Object.entries(presets)
              .map(
                ([k, v]) => `<button type="button" class="qh-job-pill ${k === activeJob ? "active" : ""}" data-qh-job="${esc(k)}">${esc(v.label)}</button>`
              )
              .join("")}
          </div>
          <div class="qh-kbd-grid">
            ${(preset?.keys || [])
              .map(
                (item) => `
              <div class="qh-kbd-item">
                <kbd class="qh-keycap ${esc(item.tone || "")}">${esc(item.key)}</kbd>
                <img src="${esc(item.img)}" alt="${esc(item.ar)}" class="qh-kbd-sprite" />
                <div class="qh-kbd-info">
                  <strong>${esc(item.ar)}</strong>
                  <span class="kr-tag">${esc(item.kr)}</span>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
          <details class="qh-mini-details" open>
            <summary>🖼️ صورة التوزيع الكامل على الكيبورد</summary>
            <div style="margin-top:10px;">
              ${renderFigure("assets/ui/guide_nl_keyboard_layout.png", "أفضل توزيع كيبورد مريح للنايت لورد بالصور", "توزيع كيبورد النايت لورد", "كيبورد النايت لورد")}
            </div>
          </details>
        </div>
      `;
    } else {
      panelHtml = `
        <div class="qh-panel">
          ${renderFigure("assets/ui/guide_market_search_buy.png", "طريقة الشراء من السوق الكوري بـ Ctrl + V بدون كتابة حرف واحد", "الشراء من السوق الكوري", "الشراء من السوق")}
          <div class="qh-market-cta">
            <div>
              <strong>🔍 راجع السعر الحقيقي قبل ما تشتري (موقع 메랜지지)</strong>
              <span>انسخ اسم السلاح أو النجمة بالكوري من موقعنا ← الصقه في البحث عشان محدش يغلّي عليك السعر.</span>
            </div>
            <a href="https://mapleland.gg/" target="_blank" rel="noopener" class="qh-market-link">افتح mapleland.gg ↗</a>
          </div>
          <div class="qh-trade-grid">
            ${(QUICK_HELP.MARKET_GLOSSARY || [])
              .map(
                (g) => `
              <div class="qh-trade-card">
                <div class="qh-trade-head">
                  <span class="kr-tag">${esc(g.kr)}</span>
                  ${renderCopyKrBtn(g.kr, "نسخ")}
                </div>
                <strong>${esc(g.ar)}</strong>
                <p>${esc(g.note)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    body.innerHTML = tabsHtml + panelHtml;
  }

  function openQuickHelpModal(tabId = "messages") {
    const modal = document.getElementById("quickHelpModal");
    if (!modal || !QUICK_HELP) return;
    state.quickHelpTab = tabId || "messages";
    if (tabId === "keyboard") {
      state.quickHelpJob = detectQuickHelpJobKey();
    }
    renderQuickHelpModalBody();
    modal.hidden = false;
  }

  function closeQuickHelpModal() {
    const modal = document.getElementById("quickHelpModal");
    if (modal) modal.hidden = true;
  }

  function wireEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("openQuickHelpBtn")?.addEventListener("click", () => {
      openQuickHelpModal(state.quickHelpTab || "messages");
    });
    document.getElementById("quickHelpClose")?.addEventListener("click", closeQuickHelpModal);
    document.getElementById("quickHelpBackdrop")?.addEventListener("click", closeQuickHelpModal);

    document.getElementById("openAiPromptHubBtn")?.addEventListener("click", () => {
      const snap = getCurrentLivePromptSnapshot();
      const lvlEl = document.getElementById("aiCustomLvl");
      if (lvlEl) lvlEl.value = String(snap.lvl);
      const spec = PROMPTS
        ? PROMPTS.forCustomQuestion(
            snap.lvl,
            "مساعدة فورية في مكاني الحالي",
            "",
            snap
          )
        : { title: "صانع برومبتات AI", subtitle: "", prompt: "" };
      openAiPromptModal(spec, true);
    });

    document.getElementById("aiOpenGeminiBtn")?.addEventListener("click", async () => {
      const ta = document.getElementById("aiPromptTextarea");
      const toast = document.getElementById("aiCopyToast");
      if (ta) await copyTextToClipboard(ta.value);
      if (toast) toast.textContent = "✅ اتنسخ البرومبت! جاري فتح Gemini — اضغط Ctrl+V و Enter فوراً.";
      window.open("https://gemini.google.com/app", "_blank", "noopener");
    });

    document.getElementById("aiOpenChatGptBtn")?.addEventListener("click", async () => {
      const ta = document.getElementById("aiPromptTextarea");
      const toast = document.getElementById("aiCopyToast");
      if (ta) await copyTextToClipboard(ta.value);
      if (toast) toast.textContent = "✅ اتنسخ البرومبت! جاري فتح ChatGPT — اضغط Ctrl+V و Enter فوراً.";
      window.open("https://chatgpt.com/", "_blank", "noopener");
    });

    document.getElementById("levelJumpBtn")?.addEventListener("click", jumpToLevel);
    document.getElementById("levelJumpInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") jumpToLevel();
    });

    document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
    document.getElementById("aiPromptClose")?.addEventListener("click", closeAiPromptModal);
    document.getElementById("aiPromptBackdrop")?.addEventListener("click", closeAiPromptModal);
    document.getElementById("eventModalClose")?.addEventListener("click", closeEventModal);
    document.getElementById("eventModalBackdrop")?.addEventListener("click", closeEventModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        closeAiPromptModal();
        closeEventModal();
        closeQuickHelpModal();
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "qhMsgSearch") {
        const val = e.target.value || "";
        state.quickHelpQuery = val;
        const q = val.trim().toLowerCase();
        let shown = 0;
        document.querySelectorAll("#qhMsgGrid .qh-msg-card").forEach((card) => {
          const hay = (card.dataset.qhHay || "").toLowerCase();
          const hide = Boolean(q && !hay.includes(q));
          card.hidden = hide;
          if (!hide) shown += 1;
        });
        const emptyEl = document.getElementById("qhMsgEmpty");
        if (emptyEl) emptyEl.hidden = shown > 0;
      }
    });

    document.getElementById("aiCopyBtn")?.addEventListener("click", async () => {
      const ta = document.getElementById("aiPromptTextarea");
      const toast = document.getElementById("aiCopyToast");
      if (!ta) return;
      const ok = await copyTextToClipboard(ta.value);
      if (toast) {
        toast.textContent = ok
          ? "✅ اتنسخ البرومبت المحدّث للحافظة! روح اعمل Ctrl+V في أي AI دلوقتي."
          : "⚠️ حدّد النص تحت واضغط Ctrl+C للنسخ.";
      }
    });

    document.getElementById("aiCustomGenerateBtn")?.addEventListener("click", () => {
      if (!PROMPTS) return;
      const snap = getCurrentLivePromptSnapshot();
      const lvl = document.getElementById("aiCustomLvl")?.value.trim() || String(snap.lvl);
      const cat = document.getElementById("aiCustomCat")?.value || "";
      const q = document.getElementById("aiCustomQuestion")?.value.trim() || "";
      const spec = PROMPTS.forCustomQuestion(lvl, cat, q, snap);
      openAiPromptModal(spec, true);
    });

    document.querySelectorAll(".ai-mod-check").forEach((cb) => {
      cb.addEventListener("change", async () => {
        const ta = document.getElementById("aiPromptTextarea");
        const toast = document.getElementById("aiCopyToast");
        if (!ta || !currentBasePrompt?.prompt) return;
        ta.value = applyPromptModifiers(currentBasePrompt.prompt);
        const ok = await copyTextToClipboard(ta.value);
        if (toast && ok) {
          toast.textContent = "✅ تم تحديث البرومبت بالإضافة الجديدة ونسخه تلقائياً!";
        }
      });
    });

    document.addEventListener("click", (e) => {
      const copyKrBtn = e.target.closest("[data-copy-kr]");
      if (copyKrBtn) {
        const kr = copyKrBtn.dataset.copyKr || "";
        copyTextToClipboard(kr).then((ok) => {
          const orig = copyKrBtn.innerHTML;
          copyKrBtn.classList.add("copied");
          copyKrBtn.textContent = ok
            ? `✅ اتنسخت (${kr}) — اعمل Ctrl+V في اللعبة!`
            : `📋 انسخ الكلمة دي بـ Ctrl+C: ${kr}`;
          setTimeout(() => {
            copyKrBtn.classList.remove("copied");
            copyKrBtn.innerHTML = orig;
          }, 2200);
        });
        return;
      }

      const routeInTownBtn = e.target.closest("[data-route-in-town]");
      if (routeInTownBtn) {
        const key = routeInTownBtn.dataset.routeKey || "";
        const val = routeInTownBtn.dataset.routeInTown === "1";
        if (key) {
          if (!state.routeInTownByKey) state.routeInTownByKey = {};
          state.routeInTownByKey[key] = val;
          renderJourneyView();
        }
        return;
      }

      const qhOpenBtn = e.target.closest("[data-open-quick-help]");
      if (qhOpenBtn) {
        openQuickHelpModal(qhOpenBtn.dataset.openQuickHelp || "messages");
        return;
      }

      const qhTabBtn = e.target.closest("[data-qh-tab]");
      if (qhTabBtn) {
        state.quickHelpTab = qhTabBtn.dataset.qhTab || "messages";
        if (state.quickHelpTab === "keyboard" && !state.quickHelpJob) {
          state.quickHelpJob = detectQuickHelpJobKey();
        }
        renderQuickHelpModalBody();
        return;
      }

      const qhJobBtn = e.target.closest("[data-qh-job]");
      if (qhJobBtn) {
        state.quickHelpJob = qhJobBtn.dataset.qhJob || "job1";
        renderQuickHelpModalBody();
        return;
      }

      const openEvBtn = e.target.closest("[data-open-event-id], [data-switch-event-id], [data-open-event], #openEventModalBtn");
      if (openEvBtn) {
        const evId = openEvBtn.dataset.switchEventId || openEvBtn.dataset.openEventId || "";
        openEventModal(evId);
        return;
      }

      const chBtn = e.target.closest("[data-chapter-id], [data-go-chapter]");
      if (chBtn) {
        const targetId = chBtn.dataset.chapterId || chBtn.dataset.goChapter || "ch-start";
        goToChapter(targetId, true);
        return;
      }

      if (e.target.closest("[data-go-journey], [data-go-mylevel]")) {
        switchView("journey");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const refTabBtn = e.target.closest("[data-ref-tab]");
      if (refTabBtn) {
        state.refTab = refTabBtn.dataset.refTab || "weapons";
        saveUiState();
        renderGearView();
        return;
      }

      if (e.target.closest("#toggleAllRouteStationsBtn, [data-toggle-all-routes]")) {
        state.routeShowAll = !state.routeShowAll;
        saveUiState();
        renderJourneyView();
        return;
      }

      const exactLvlBtn = e.target.closest("[data-exact-lvl]");
      if (exactLvlBtn) {
        state.myLevel = Number(exactLvlBtn.dataset.exactLvl) || 1;
        const hdrInput = document.getElementById("levelJumpInput");
        if (hdrInput) hdrInput.value = String(state.myLevel);
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#smartLevelUpBtn")) {
        const oldCh = state.chapterId;
        const nextLvl = Math.min(136, (Number(state.myLevel) || 0) + 1);
        setMyLevel(nextLvl);
        if (state.chapterId !== oldCh) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById("smart-level-bar")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }

      const openDrawerBtn = e.target.closest("[data-open-drawer]");
      if (openDrawerBtn) {
        const d = document.getElementById(openDrawerBtn.dataset.openDrawer || "");
        if (d) {
          d.open = true;
          d.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      const presetBtn = e.target.closest("[data-lvl-preset]");
      if (presetBtn) {
        setMyLevel(Number(presetBtn.dataset.lvlPreset));
        return;
      }

      const goObBtn = e.target.closest("[data-go-onboarding]");
      if (goObBtn) {
        const obIdx = parseInt(goObBtn.dataset.goOnboarding, 10);
        if (!Number.isNaN(obIdx)) state.onboardingIdx = obIdx;
        goToChapter("ch-start", false);
        return;
      }

      const obPill = e.target.closest("[data-ob-idx]");
      if (obPill) {
        if (obPill.disabled) return;
        state.onboardingIdx = Number(obPill.dataset.obIdx) || 0;
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#obPrevBtn")) {
        state.onboardingIdx = Math.max(0, (state.onboardingIdx || 0) - 1);
        saveUiState();
        renderJourneyView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("#obNextBtn")) {
        const maxOb = (ONBOARDING.STEPS?.length || 1) - 1;
        state.onboardingIdx = Math.min(maxOb, (state.onboardingIdx || 0) + 1);
        state.maxObStep = Math.max(state.maxObStep || 0, state.onboardingIdx);
        saveUiState();
        renderJourneyView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("#obFinishToLvl10Btn")) {
        goToChapter("ch-job1", true);
        return;
      }

      const selectJobBtn = e.target.closest("[data-select-job]");
      if (selectJobBtn) {
        state.activeJobId = selectJobBtn.dataset.selectJob || "job-1";
        state.myJobId = state.activeJobId;
        state.myJobStepIdx = 0;
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#toggleJobsAllStepsBtn")) {
        state.jobsShowAllSteps = !state.jobsShowAllSteps;
        saveUiState();
        renderJourneyView();
        return;
      }

      const taxiCityBtn = e.target.closest("[data-taxi-city]");
      if (taxiCityBtn) {
        state.taxiFromCity = taxiCityBtn.dataset.taxiCity || "lith";
        saveUiState();
        if (state.view === "gear") renderGearView();
        else renderJourneyView();
        return;
      }

      const jumpLvlSpotBtn = e.target.closest("[data-jump-lvl-spot]");
      if (jumpLvlSpotBtn) {
        const tl = parseInt(jumpLvlSpotBtn.dataset.jumpLvlSpot, 10) || 10;
        setMyLevel(tl);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("#obGenerateAiNameBtn")) {
        const ideaEl = document.getElementById("obNameIdeaInput");
        const styleEl = document.getElementById("obNameStyleSelect");
        state.nameIdea = ideaEl ? ideaEl.value : state.nameIdea;
        state.nameStyle = styleEl ? styleEl.value : state.nameStyle;
        if (ONBOARDING.buildKoreanNamePrompt) {
          const spec = ONBOARDING.buildKoreanNamePrompt(state.nameIdea, state.nameStyle);
          openAiPromptModal(spec, false);
        }
        return;
      }

      const huntTabBtn = e.target.closest("[data-hunt-tab]");
      if (huntTabBtn) {
        state.huntTab = ["prep", "route", "spot"].includes(huntTabBtn.dataset.huntTab) ? huntTabBtn.dataset.huntTab : "prep";
        saveUiState();
        renderJourneyView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("#scrollToRouteBtn")) {
        state.huntTab = "route";
        saveUiState();
        renderJourneyView();
        setTimeout(() => {
          document.getElementById("block-route")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
        return;
      }

      const stationPill = e.target.closest("[data-station-idx]");
      if (stationPill) {
        if (stationPill.disabled) return;
        state.myStationIdx = Number(stationPill.dataset.stationIdx) || 0;
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#prevStationBtn")) {
        state.myStationIdx = Math.max(0, (state.myStationIdx || 0) - 1);
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#nextStationBtn")) {
        const chChain = LEVEL_GUIDE?.ROUTE_SCREEN_CHAINS?.[state.myRouteId] || [];
        const maxIdx = Math.max(0, chChain.length - 1);
        state.myStationIdx = Math.min(maxIdx, (state.myStationIdx || 0) + 1);
        if (!state.maxRouteStation) state.maxRouteStation = {};
        state.maxRouteStation[state.chapterId] = Math.max(state.maxRouteStation[state.chapterId] || 0, state.myStationIdx);
        if (state.myStationIdx >= maxIdx) {
          if (!state.completedRoutes) state.completedRoutes = {};
          state.completedRoutes[state.chapterId] = true;
        }
        saveUiState();
        renderJourneyView();
        document.getElementById("block-route")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      const jobStepPill = e.target.closest("[data-job-step-idx]");
      if (jobStepPill) {
        if (jobStepPill.disabled) return;
        state.myJobStepIdx = Number(jobStepPill.dataset.jobStepIdx) || 0;
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#prevJobStepBtn")) {
        state.myJobStepIdx = Math.max(0, (state.myJobStepIdx || 0) - 1);
        saveUiState();
        renderJourneyView();
        return;
      }

      if (e.target.closest("#nextJobStepBtn")) {
        const activeJob = (ALL_JOBS.quests || []).find((q) => q.id === state.myJobId);
        const maxJobIdx = Math.max(0, ((activeJob?.detailedSteps?.length || activeJob?.steps?.length || 1) - 1));
        state.myJobStepIdx = Math.min(maxJobIdx, (state.myJobStepIdx || 0) + 1);
        if (!state.maxJobStep) state.maxJobStep = {};
        state.maxJobStep[state.myJobId] = Math.max(state.maxJobStep[state.myJobId] || 0, state.myJobStepIdx);
        saveUiState();
        renderJourneyView();
        document.querySelector(".station-focus-shell")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      if (e.target.closest("#resetMyTownBtn")) {
        const ch = LEVEL_GUIDE?.getChapterById ? LEVEL_GUIDE.getChapterById(state.chapterId) : null;
        const plan = ch && ch.type === "hunt" ? LEVEL_GUIDE.getPlanForExactLevel(ch.minLevel) : null;
        state.myTownId = plan ? plan.bracket.townId : "";
        renderJourneyView();
        return;
      }

      const aiPresetBtn = e.target.closest("[data-ai-preset]");
      if (aiPresetBtn && PROMPTS) {
        const presetId = aiPresetBtn.dataset.aiPreset;
        const preset = (PROMPTS.QUICK_PRESETS || []).find((p) => p.id === presetId);
        if (preset) {
          const snap = getCurrentLivePromptSnapshot();
          const lvlEl = document.getElementById("aiCustomLvl");
          const catEl = document.getElementById("aiCustomCat");
          const qEl = document.getElementById("aiCustomQuestion");
          if (lvlEl) lvlEl.value = String(snap.lvl);
          if (catEl) catEl.value = preset.cat;
          if (qEl) qEl.value = preset.q;
          document.querySelectorAll("[data-ai-preset]").forEach((b) => b.classList.toggle("active", b === aiPresetBtn));
          const spec = PROMPTS.forCustomQuestion(snap.lvl, preset.cat, preset.q, snap);
          openAiPromptModal(spec, true);
        }
        return;
      }

      const aiPromptBtn = e.target.closest("[data-ai-prompt]");
      if (aiPromptBtn) {
        const spec = promptRegistry.get(aiPromptBtn.dataset.aiPrompt);
        if (spec) openAiPromptModal(spec, false);
        return;
      }

      if (e.target.closest("#stage0ToBeginnerBtn")) {
        state.refTab = "cities";
        saveUiState();
        switchView("gear");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("[data-open-budget-gear]")) {
        state.refTab = "weapons";
        saveUiState();
        switchView("gear");
        setTimeout(() => {
          document.getElementById("budget-gear-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
        return;
      }

      const dropTabBtn = e.target.closest(".subtab-btn[data-drop-tab]");
      if (dropTabBtn) {
        state.gearDropTab = dropTabBtn.dataset.dropTab;
        document.querySelectorAll(".subtab-btn[data-drop-tab]").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.dropTab === state.gearDropTab);
        });
        const tbody = document.getElementById("gearDropTableBody");
        if (tbody) tbody.innerHTML = renderGearDropRowsHtml();
        return;
      }

      const gotoRouteBtn = e.target.closest("[data-goto-route]");
      if (gotoRouteBtn) {
        gotoRouteBtn.blur();
        const routeId = gotoRouteBtn.dataset.gotoRoute || "";
        state.huntTab = "route";
        saveUiState();
        if (state.view !== "journey") {
          switchView("journey");
        } else {
          renderJourneyView();
        }
        const targetEl = (routeId && document.getElementById(`route-${routeId}`)) || document.getElementById("block-route");
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      const wmCanvas = e.target.closest(".wm-canvas-wrap");
      if (wmCanvas && !wmCanvas.closest("#lightboxVisualHost")) {
        openAnnotatedMapLightbox(wmCanvas);
        return;
      }

      const miniThumb = e.target.closest(".mini-map-thumb");
      if (miniThumb && !miniThumb.closest("#lightboxVisualHost")) {
        if (!openMiniMapLightbox(miniThumb)) {
          const src = miniThumb.dataset.src || miniThumb.querySelector("img")?.getAttribute("src");
          if (src) {
            openImageLightbox(src, miniThumb.dataset.title, miniThumb.dataset.caption);
          }
        }
        return;
      }

      const openImgBtn = e.target.closest("[data-open-img]");
      if (openImgBtn) {
        const src = openImgBtn.dataset.openImg;
        if (src) {
          openImageLightbox(src, openImgBtn.dataset.openTitle || "معاينة الدليل", openImgBtn.dataset.openCaption || "");
        }
        return;
      }

      const zoomFig = e.target.closest(".zoomable-figure");
      if (zoomFig) {
        const src = zoomFig.dataset.src || zoomFig.querySelector("img")?.getAttribute("src");
        if (src) {
          openImageLightbox(src, zoomFig.dataset.title, zoomFig.dataset.caption);
        }
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "journeyChapterSelect") {
        goToChapter(e.target.value, true);
      } else if (e.target.id === "myCurrentTownSelect") {
        state.myTownId = e.target.value;
        saveUiState();
        renderJourneyView();
      } else if (e.target.id === "qhTownSelect") {
        state.qhTownId = e.target.value;
        renderQuickHelpModalBody();
      } else if (e.target.id === "beginnerTownSelect") {
        state.beginnerTownId = e.target.value;
        state.townQuery = "";
        saveUiState();
        renderGearView();
      } else if (e.target.id === "obNameStyleSelect") {
        state.nameStyle = e.target.value;
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "myLvlSlider") {
        const v = parseInt(e.target.value, 10);
        if (!Number.isNaN(v)) {
          setMyLevel(v);
        }
      } else if (e.target.id === "faqSearchInput") {
        state.faqQuery = e.target.value;
        const el = document.getElementById("faqListContainer");
        if (el) el.innerHTML = renderFaqListHtml();
      } else if (e.target.id === "townSearchInput") {
        state.townQuery = e.target.value;
        const el = document.getElementById("townMerchantsContainer");
        if (el) {
          const selectedTown = state.beginnerTownId || "kerning";
          const townIds = state.townQuery.trim() ? null : selectedTown === "all" ? null : [selectedTown];
          el.className = townIds ? "single-city-wrap" : "";
          el.innerHTML = renderTownMerchantCards(townIds, state.townQuery);
        }
      } else if (e.target.id === "obNameIdeaInput") {
        state.nameIdea = e.target.value;
      } else if (e.target.id === "travelSearchInput") {
        state.travelQuery = e.target.value;
        const el = document.getElementById("travelResultsContainer");
        if (el) el.innerHTML = renderTravelResultsHtml();
      } else if (e.target.id === "gearDropSearchInput") {
        state.gearDropQuery = e.target.value;
        const el = document.getElementById("gearDropTableBody");
        if (el) el.innerHTML = renderGearDropRowsHtml();
      } else if (e.target.id === "inlineQuizSearchInput") {
        state.inlineQuizQuery = e.target.value;
        const box = document.getElementById("inlineQuizResults");
        if (box) box.innerHTML = renderInlineQuizRowsHtml();
      }
    });
  }

  function init() {
    loadStorage();
    renderPatch20Banner();
    renderActiveEventBar();
    startEventCountdownTimer();
    wireEvents();
    switchView(state.view);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
