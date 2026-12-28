(() => {
  "use strict";

  const STORAGE_UI_KEY = "nl_ml20_ui_v4";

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
    const activeList = getActiveEvents();
    lastActiveEventSig = activeList.map((e) => e.id).join("|");
    if (!activeList.length) {
      host.innerHTML = "";
      closeEventModal();
      return;
    }
    host.innerHTML = `
      <div class="event-live-strip-stack">
        ${activeList
          .map((ev) => {
            const msLeft = Math.max(0, Date.parse(ev.endsAtIso) - Date.now());
            const isGolden = ev.theme === "golden";
            return `
              <div class="event-live-strip ${isGolden ? "is-golden" : ""}" role="region" aria-label="${esc(ev.titleAr)}" data-event-strip="${esc(ev.id)}">
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
                  <span style="font-size:1.15rem;">${esc(ev.icon || "🎁")}</span>
                  <div>
                    <strong style="color:#ffffff;font-size:0.95rem;">${esc(ev.titleAr)}</strong>
                    <span style="display:block;font-size:0.78rem;color:${isGolden ? "#fde68a" : "#bae6fd"};">${esc(ev.titleKr)} · ${esc(ev.stripSubAr || "")}</span>
                  </div>
                </div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
                  <span class="event-timer-pill">⏳ باقي: <strong ${ev.id === "winter-2026-happyville" ? 'id="eventCountdownText"' : ""} data-event-countdown="${esc(ev.id)}">${esc(formatCountdownAr(msLeft))}</strong></span>
                  <button type="button" ${ev.id === activeList[0].id ? 'id="openEventModalBtn"' : ""} class="event-open-btn ${isGolden ? "is-golden" : ""}" data-open-event-id="${esc(ev.id)}">${esc(ev.openBtnAr || "🎁 التفاصيل")}</button>
                </div>
              </div>
            `;
          })
          .join("")}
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
    quizQuery: "",
    quizCategory: "all",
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
    const modTexts = {
      beginner: "عاملني كإني مبتدئ تماماً بأول مرة أفتح اللعبة وفسر كل اختصار أو مصطلح من الصفر.",
      korean: "اكتب لي كل الأسامي والأزرار والقوائم بالحروف الكوري + معناها بالإنجليزي والمصري.",
      keys: "فصّل بالضبط كل زرار في الكيبورد أو نقرة بالماوس أعملها على الشاشة بالترتيب.",
      rescue: "ضيف في الآخر خطة إنقاذ واضحة: لو تهت، حطيت نقطة غلطة، أو مت، أعمل إيه فوراً."
    };
    const checked = [...document.querySelectorAll(".ai-mod-check:checked")]
      .map((cb) => modTexts[cb.value])
      .filter(Boolean);
    if (!checked.length) return basePrompt;
    return `${basePrompt}\n\n⚙️ تعليمات إضافية للأسلوب:\n${checked.map((line) => `- ${line}`).join("\n")}`;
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
        if (["journey", "gear", "travel", "tools"].includes(savedUi.view)) {
          state.view = savedUi.view;
        }
        if (savedUi.chapterId && LEVEL_GUIDE?.JOURNEY_CHAPTERS?.some((c) => c.id === savedUi.chapterId)) {
          state.chapterId = savedUi.chapterId;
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
    const cls = typeof extraClass === "string" && extraClass.trim() ? ` ${esc(extraClass.trim())}` : "";
    const lazyAttr = lazy ? ' loading="lazy" decoding="async"' : "";
    return `
      <figure class="zoomable-figure${cls}" data-src="${esc(src)}" data-title="${esc(title || caption || alt)}" data-caption="${esc(caption)}">
        <img src="${esc(src)}" alt="${esc(alt || caption)}"${lazyAttr} />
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
          <img src="${esc(wm.image)}" alt="${esc(wm.title)}" width="${esc(wm.width || 640)}" height="${esc(wm.height || 470)}"${lazyAttr} />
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
    const x = p.x;
    const y = p.y;
    const minDim = Math.min(W, H);
    const rOuter = Math.max(7, Math.min(14, minDim * 0.16));
    const rInner = Math.max(3, rOuter * 0.48);
    const cross = rOuter + Math.max(4, rOuter * 0.5);
    const sw = Math.max(1.5, rOuter * 0.24);
    const arrowAbove = y - rOuter - 10 > 6;
    const arrowPts = arrowAbove
      ? `${x},${y - rOuter - 1.5} ${x - 5.5},${y - rOuter - 10} ${x + 5.5},${y - rOuter - 10}`
      : `${x},${y + rOuter + 1.5} ${x - 5.5},${y + rOuter + 10} ${x + 5.5},${y + rOuter + 10}`;
    const boxW = Math.min(44, Math.max(30, W * 0.19));
    const boxH = 13;
    const bx = Math.max(2, Math.min(W - boxW - 2, x - boxW / 2));
    const by = arrowAbove ? Math.max(2, y - rOuter - 24) : Math.min(H - boxH - 2, y + rOuter + 12);

    return `
      <svg class="wm-overlay-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <circle cx="${x}" cy="${y}" r="${(rOuter * 1.5).toFixed(1)}" fill="rgba(239, 68, 68, 0.28)" stroke="#fde047" stroke-width="${(sw * 0.85).toFixed(2)}" stroke-dasharray="3 2" />
        <circle cx="${x}" cy="${y}" r="${rOuter.toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="${sw.toFixed(2)}" />
        <circle cx="${x}" cy="${y}" r="${rInner.toFixed(1)}" fill="#fef08a" stroke="#991b1b" stroke-width="${(sw * 0.65).toFixed(2)}" />
        <line x1="${x - cross}" y1="${y}" x2="${x + cross}" y2="${y}" stroke="#ffffff" stroke-width="${(sw * 0.65).toFixed(2)}" opacity="0.95" />
        <line x1="${x}" y1="${y - cross}" x2="${x}" y2="${y + cross}" stroke="#ffffff" stroke-width="${(sw * 0.65).toFixed(2)}" opacity="0.95" />
        <polygon points="${arrowPts}" fill="#fef08a" stroke="#b91c1c" stroke-width="1" />
        <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH}" rx="4" fill="rgba(185, 28, 28, 0.94)" stroke="#fef08a" stroke-width="1" />
        <text x="${(bx + boxW / 2).toFixed(1)}" y="${(by + 9.8).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-family="Cairo, sans-serif" font-size="8.2" font-weight="900">هنا 🎯</text>
      </svg>
    `;
  }

  function renderMiniMapThumb(src, prefixLabel, kr, en, portalObj, lazy = false) {
    if (!src) return "";
    const portalSvg = buildMinimapPortalSvg(portalObj);
    const noteText = portalObj && portalObj.label ? portalObj.label : "";
    const capText = noteText ? `${kr} · علامة البوابة: ${noteText}` : `${kr} — اضغط للتكبير`;
    const lazyAttr = lazy ? ' loading="lazy" decoding="async"' : "";
    return `
      <div class="mini-map-thumb" data-src="${esc(src)}" data-title="${esc(prefixLabel)}: ${esc(kr)}" data-caption="${esc(capText)}">
        <div class="mini-map-canvas">
          <img src="${esc(src)}" alt="${esc(en || kr)}"${lazyAttr} />
          ${portalSvg}
        </div>
        <span>${esc(prefixLabel)}: ${esc(kr)} 🔍</span>
        ${noteText ? `<span class="portal-target-note">🎯 ${esc(noteText)}</span>` : ""}
      </div>
    `;
  }

  function renderCopyKrBtn(krText, label = "انسخ الكوري") {
    if (!krText) return "";
    return `<button type="button" class="btn-copy-kr" data-copy-kr="${esc(krText)}" title="اضغط لنسخ الكلمة الكورية وبعدين اعمل Ctrl+V في اللعبة">📋 ${esc(label)}: <span>${esc(krText)}</span></button>`;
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
    const hasTwo = Boolean(spot.render && spot.minimap);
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

        <div class="map-media-grid ${hasTwo ? "two-col" : ""}">
          ${spot.render ? renderFigure(spot.render, `شكل الخريطة الكبير: ${spot.krName}`, spot.name, spot.name) : ""}
          ${spot.minimap ? renderFigure(spot.minimap, `الـ Minimap اللي فوق شمال الشاشة: ${spot.krName}`, `${spot.name} minimap`, `${spot.name} — Minimap`, "is-pixel-minimap") : ""}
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
      mediaList.push(renderMiniMapThumb(stepObj.minimapImg, "الخريطة الصغيرة فوق عالشمال", stepObj.mapKr || stepObj.title, stepObj.title, stepObj.portal));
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
                  <button type="button" class="btn-gold-sm" id="jumpToQuizSolverBtn" style="padding:5px 10px;">📖 الجدول الكامل للـ 60 سؤال</button>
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
        ${
          job.id === "job-3"
            ? `<div style="margin-top:12px;"><button type="button" class="btn-gold-sm" id="jumpToQuizSolverBtn" style="padding:10px 16px;font-size:0.92rem;">🧮 افتح أداة حل امتحان الـ 3rd Job (60 سؤال فوراً)</button></div>`
            : ""
        }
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
                  (tm) => `<option value="${esc(tm.id)}" ${selectedTown === tm.id ? "selected" : ""}>${esc(tm.krCity)} — ${esc(tm.city)}</option>`
                )
                .join("")}
              <option value="all" ${selectedTown === "all" ? "selected" : ""}>📚 عرض كل الـ 15 مدينة تحت بعض</option>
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
                <span class="gear-slot-tag">لفل ${esc(b.level)} · ${esc(b.slotAr)}</span>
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
                <span class="gear-slot-tag">لفل ${c.level} · ${esc(c.reqDex)}</span>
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
                <span class="gear-slot-tag">لفل ${s.level} · ${esc(s.att)}</span>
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
                (tm) => `<option value="${esc(tm.id)}" ${selectedTown === tm.id ? "selected" : ""}>${esc(tm.krCity)} — ${esc(tm.city)}</option>`
              )
              .join("")}
            <option value="all" ${selectedTown === "all" ? "selected" : ""}>📚 عرض كل الـ 15 مدينة</option>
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

  function filterQuizItems() {
    const q = state.quizQuery.trim().toLowerCase();
    return (TOOLS_DATA.quiz60 || []).filter((item) => {
      if (state.quizCategory !== "all" && item.category !== state.quizCategory) return false;
      if (!q) return true;
      const hay = `${item.no} ${item.category} ${item.questionKr} ${item.answerKr} ${item.noteKr} ${item.arHint}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderQuizRowsHtml(items) {
    if (!items.length) {
      return `<tr><td colspan="4" style="text-align:center;color:var(--crimson);">مفيش أسئلة مطابقة لـ "${esc(state.quizQuery)}" — جرب كلمة واحدة من السؤال الكوري زي 도둑 أو 하인즈 أو 스톤볼.</td></tr>`;
    }
    return items
      .map(
        (item) => `
      <tr>
        <td class="mono">${item.no}</td>
        <td>
          <div style="font-weight:700;">${esc(item.questionKr)}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);">${esc(item.arHint)}</div>
        </td>
        <td><strong style="color:var(--emerald);">${esc(item.answerKr)}</strong></td>
        <td style="font-size:0.82rem;color:var(--text-muted);">${esc(item.noteKr)}</td>
      </tr>
    `
      )
      .join("");
  }

  function updateExpCalc() {
    const startLvl = Math.max(1, Math.min(135, parseInt(document.getElementById("calcStartLvl")?.value || "50", 10) || 1));
    const curPct = Math.max(0, Math.min(99.9, parseFloat(document.getElementById("calcCurPct")?.value || "0") || 0));
    const targetLvl = Math.max(startLvl + 1, Math.min(136, parseInt(document.getElementById("calcTargetLvl")?.value || "70", 10) || startLvl + 1));
    const expPerHr = Math.max(0, parseFloat(document.getElementById("calcExpHr")?.value || "0") || 0);
    const out = document.getElementById("expCalcResult");
    if (!out) return;

    const table = TOOLS_DATA.expTable1to136 || [];
    const curLevelFullExp = table[startLvl] || 0;
    const remainingCurrent = curLevelFullExp * (1 - curPct / 100);
    let totalExp = remainingCurrent;
    for (let l = startLvl + 1; l < targetLvl; l++) {
      totalExp += table[l] || 0;
    }

    const hoursStr = expPerHr > 0 ? `${(totalExp / expPerHr).toFixed(2)} ساعة` : "اكتب EXP/ساعة لحساب الوقت";
    out.innerHTML = `
      <div><strong>الـ EXP المطلوب للفل الحالي (${startLvl} → ${startLvl + 1}):</strong> <span class="mono">${formatNum(curLevelFullExp)}</span> (المتبقي لك: <span class="mono">${formatNum(remainingCurrent)}</span>)</div>
      <div style="margin-top:6px;"><strong>إجمالي الـ EXP من Lv.${startLvl} (${curPct}%) → Lv.${targetLvl}:</strong> <span class="mono" style="color:var(--gold);font-size:1.05rem;">${formatNum(totalExp)}</span></div>
      <div style="margin-top:6px;"><strong>الوقت المتوقع عند سرعتك:</strong> <span style="color:var(--emerald);font-weight:800;">${esc(hoursStr)}</span></div>
    `;
  }

  function updateDexCalc() {
    const targetDex = Math.max(0, parseInt(document.getElementById("calcTargetClaw")?.value || "140", 10) || 0);
    const baseDex = Math.max(0, parseInt(document.getElementById("calcBaseDex")?.value || "80", 10) || 0);
    const gearDex = Math.max(0, parseInt(document.getElementById("calcGearDex")?.value || "35", 10) || 0);
    const mwOn = Boolean(document.getElementById("calcMwToggle")?.checked);
    const out = document.getElementById("dexCalcResult");
    if (!out) return;

    const mwBonus = mwOn ? Math.floor(baseDex * 0.1) : 0;
    const effectiveDex = baseDex + mwBonus + gearDex;
    const diff = effectiveDex - targetDex;

    let advice = "";
    if (targetDex === 0) {
      advice = "السلاح ده 0 DEX (Maple Series)! يعني مش محتاج أي DEX زيادة عشان تلبسه — ركز كل الباقي في LUK.";
    } else if (diff >= 0) {
      advice = `✅ تمام جداً! معاك زيادة <strong style="color:var(--emerald);">+${diff} DEX</strong> فوق شرط السلاح. تقدر تحط أي نقط جديدة في LUK.`;
    } else {
      const missing = Math.abs(diff);
      const saunaNote = missing <= 10 ? " (تقدر تعوّضه فوراً بـ Blue/Red Sauna Robe 10x DEX 100% بـ 350k عند Tulkas!)" : ` (محتاج ${missing} نقطة من Base DEX أو Gear زي Sauna +10).`;
      advice = `⚠️ ناقصك <strong style="color:var(--crimson);">${missing} DEX</strong> عشان تلبس السلاح المطلوب${saunaNote}`;
    }

    out.innerHTML = `
      <div><strong>إجمالي الـ DEX الفعلي:</strong> <span class="mono" style="color:var(--gold);">${effectiveDex} DEX</span> (${baseDex} Base${mwOn ? ` + ${mwBonus} MW19` : ""} + ${gearDex} Gear)</div>
      <div style="margin-top:6px;">${advice}</div>
    `;
  }

  function updateTenMinCalc() {
    const exp10 = Math.max(0, parseFloat(document.getElementById("calc10Exp")?.value || "0") || 0);
    const meso10 = parseFloat(document.getElementById("calc10Meso")?.value || "0") || 0;
    const cost10 = Math.max(0, parseFloat(document.getElementById("calc10Cost")?.value || "0") || 0);
    const hits = Math.max(1, parseInt(document.getElementById("calc10Hits")?.value || "2", 10) || 2);
    const lvl = Math.max(1, Math.min(136, parseInt(document.getElementById("calc10Lvl")?.value || "50", 10) || 50));
    const out = document.getElementById("tenMinCalcResult");
    if (!out) return;

    const expHr = exp10 * 6;
    const netHr = (meso10 - cost10) * 6;
    const lvlNeed = (TOOLS_DATA.expTable1to136 || [])[lvl] || 1;
    const pctHr = (expHr / lvlNeed) * 100;

    const hitVerdict =
      hits <= 3
        ? `<span style="color:var(--emerald);font-weight:800;">✅ ممتاز (${hits} ضربات = مكسب صافي في 2.0)</span>`
        : `<span style="color:var(--crimson);font-weight:800;">⚠️ بطيء (${hits} ضربات! في 2.0 يفضّل تغير الـ Claw الأول أو تنزل ماب أقل)</span>`;

    out.innerHTML = `
      <div><strong>EXP في الساعة (× 6):</strong> <span class="mono" style="color:var(--gold);">${formatNum(expHr)}</span> (${pctHr.toFixed(1)}% من Lv.${lvl})</div>
      <div style="margin-top:5px;"><strong>صافي الميزو / ساعة (순메소):</strong> <span class="mono" style="color:${netHr >= 0 ? "var(--emerald)" : "var(--crimson)"};">${netHr >= 0 ? "+" : ""}${formatNum(netHr)}</span></div>
      <div style="margin-top:5px;"><strong>تقييم 2.0 (Hits-to-Kill):</strong> ${hitVerdict}</div>
    `;
  }

  function renderToolsView() {
    const view = document.getElementById("view-tools");
    if (!view) return;

    const categories = [...new Set((TOOLS_DATA.quiz60 || []).map((q) => q.category))];
    const filteredQuiz = filterQuizItems();

    view.innerHTML = `
      <div class="calc-grid" style="margin-bottom:18px;">
        <div class="panel-box" style="margin-bottom:0;">
          <h3>📈 حاسبة الـ EXP (الجدول الرسمي Lv.1 → Lv.136)</h3>
          <div class="calc-field">
            <label for="calcStartLvl">لفلك الحالي (1 – 135)</label>
            <input id="calcStartLvl" type="number" min="1" max="135" value="50" />
          </div>
          <div class="calc-field">
            <label for="calcCurPct">نسبة الـ EXP الحالية (%)</label>
            <input id="calcCurPct" type="number" min="0" max="99.9" step="0.1" value="0" />
          </div>
          <div class="calc-field">
            <label for="calcTargetLvl">اللفل المستهدف (2 – 136)</label>
            <input id="calcTargetLvl" type="number" min="2" max="136" value="70" />
          </div>
          <div class="calc-field">
            <label for="calcExpHr">سرعتك في الساعة (EXP/hr — اختياري)</label>
            <input id="calcExpHr" type="number" min="0" step="10000" value="300000" />
          </div>
          <div class="calc-result" id="expCalcResult"></div>
          <div class="ai-btn-bar"><button type="button" class="btn-ai-prompt btn-ai-prompt-xs" data-ai-live-tool="exp">🤖 برومبت AI يحلل أرقام الـ EXP بتاعتك دلوقتي</button></div>
        </div>

        <div class="panel-box" style="margin-bottom:0;">
          <h3>🎯 حاسبة الـ DEX والـ Claw القادمة (Normal vs All-LUK)</h3>
          <div class="calc-field">
            <label for="calcTargetClaw">اختار الـ Claw اللي عايز تلبسها</label>
            <select id="calcTargetClaw">
              ${(TOOLS_DATA.clawDexTargets || [])
                .map((c) => `<option value="${c.dex}" ${c.dex === 140 ? "selected" : ""}>${esc(c.label)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="calc-field">
            <label for="calcBaseDex">Base DEX بتاعك (النقط الأصلية)</label>
            <input id="calcBaseDex" type="number" min="4" max="300" value="80" />
          </div>
          <div class="calc-field">
            <label for="calcGearDex">إجمالي DEX من اللبس (Sauna + ZHelm + إلخ)</label>
            <input id="calcGearDex" type="number" min="0" max="200" value="35" />
          </div>
          <label style="display:flex;align-items:center;gap:8px;margin:8px 0;cursor:pointer;font-size:0.86rem;">
            <input id="calcMwToggle" type="checkbox" />
            <span>تفعيل بونص Maple Warrior Lv.19 (+10% من Base DEX)</span>
          </label>
          <div class="calc-result" id="dexCalcResult"></div>
          <div class="ai-btn-bar"><button type="button" class="btn-ai-prompt btn-ai-prompt-xs" data-ai-live-tool="dex">🤖 برومبت AI يراجع الـ DEX والـ Claw معاك</button></div>
        </div>

        <div class="panel-box" style="margin-bottom:0;">
          <h3>⏱️ حاسبة اختبار الـ 10 دقائق (ميتا MapleLand 2.0)</h3>
          <div class="calc-field">
            <label for="calc10Lvl">لفلك الحالي</label>
            <input id="calc10Lvl" type="number" min="1" max="136" value="75" />
          </div>
          <div class="calc-field">
            <label for="calc10Exp">الـ EXP اللي جبته في 10 دقائق</label>
            <input id="calc10Exp" type="number" min="0" step="1000" value="180000" />
          </div>
          <div class="calc-field">
            <label for="calc10Meso">الميزو + الدروبات في 10 دقائق</label>
            <input id="calc10Meso" type="number" min="0" step="1000" value="45000" />
          </div>
          <div class="calc-field">
            <label for="calc10Cost">تكلفة البوشنات والنجمات في 10 دقائق</label>
            <input id="calc10Cost" type="number" min="0" step="1000" value="25000" />
          </div>
          <div class="calc-field">
            <label for="calc10Hits">بتقتل الوحش في كام ضربة (Hits-to-Kill)؟</label>
            <input id="calc10Hits" type="number" min="1" max="20" value="2" />
          </div>
          <div class="calc-result" id="tenMinCalcResult"></div>
          <div class="ai-btn-bar"><button type="button" class="btn-ai-prompt btn-ai-prompt-xs" data-ai-live-tool="tenmin">🤖 برومبت AI يقيّم خريطتك من نتيجة الـ 10 دقايق</button></div>
        </div>
      </div>

      <div class="panel-box">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <h3 style="margin:0;">👥 بونص الـ Party EXP في MapleLand 2.0</h3>
          ${PROMPTS ? renderAiBtn(PROMPTS.forGearGlobalSection("نظام الـ Party EXP في باتش 2.0 وقانون فرق الـ 6 لفلات", ["صاحب أعلى ضرر 20% والـ 80% بنسبة اللفل × بونص البارتي، بس فرق 6 لفلات يوقف الشير، والـ AFK دقيقتين يتحرم."]), "🤖 برومبت AI: شرح نظام البارتي في 2.0", true) : ""}
        </div>
        <div class="callout callout-warn">
          <strong>⚠️ قاعدة 9 يناير 2026:</strong>
          <div>صاحب أعلى ضرر بياخد 20% والـ 80% بتتوزع بنسبة اللفل × البونص. بس لو فرق اللفل بينك وبين الوحش <strong>6 لفلات أو أكتر</strong>، بتاخد EXP على قد ضررك فقط! والـ AFK لأكتر من دقيقتين بيتشال من التوزيع.</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>عدد أفراد البارتي</th>
                <th>مُعامل البونص</th>
                <th>ملاحظة الـ Break-Even (المكافئ للسولو)</th>
              </tr>
            </thead>
            <tbody>
              ${(TOOLS_DATA.partyBonuses || [])
                .map(
                  (pb) => `
                <tr>
                  <td><strong>${pb.members} لاعب</strong></td>
                  <td class="mono" style="color:var(--gold);">${pb.bonus.toFixed(2)}x</td>
                  <td>${esc(pb.note)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-box">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <h3 style="margin:0;">🚨 مصائد امتحان التحول التالت TOP 7 (عشان متخسرش Dark Crystal!)</h3>
          ${PROMPTS ? renderAiBtn(PROMPTS.forGearGlobalSection("امتحان الصخرة (Holy Stone Quiz 60) في التحول التالت Lv.70", (TOOLS_DATA.top7Traps || []).map((t) => `${t.rank} ${t.keyword}: الغلط (${t.arTrap}) | الصح: ${t.answer}`)), "🤖 برومبت AI: شرح ألغاز امتحان الـ 3rd Job ومصائده", true) : ""}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>الترتيب</th>
                <th>موضوع السؤال</th>
                <th>المصيدة (الغلط)</th>
                <th>الإجابة الصح والتفسير</th>
              </tr>
            </thead>
            <tbody>
              ${(TOOLS_DATA.top7Traps || [])
                .map(
                  (t) => `
                <tr>
                  <td><strong style="color:var(--crimson);">${esc(t.rank)}</strong></td>
                  <td>${esc(t.arKeyword)} <span class="kr-tag">${esc(t.keyword)}</span></td>
                  <td style="color:#fca5a5;">${esc(t.arTrap)}</td>
                  <td style="color:#6ee7b7;"><strong>${esc(t.answer)}</strong><br/><span style="color:var(--text-muted);font-size:0.83rem;">${esc(t.arAnswer)}</span></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-box">
        <h3>🔍 بنك أسئلة الـ Holy Stone Quiz الكامل (60 سؤال — بحث فوري أثناء الامتحان!)</h3>
        <div class="filter-bar">
          <input type="search" id="quizSearchInput" placeholder="اكتب أي كلمة كورية من السؤال في اللعبة (مثلاً: 도둑, 하인즈, 스톤볼, 새벽, 아지트, 네펜데스) أو كلمة عربي..." value="${esc(state.quizQuery)}" />
          <select id="quizCategorySelect">
            <option value="all" ${state.quizCategory === "all" ? "selected" : ""}>كل الأقسام (60 سؤال)</option>
            ${categories.map((cat) => `<option value="${esc(cat)}" ${state.quizCategory === cat ? "selected" : ""}>${esc(cat)}</option>`).join("")}
          </select>
        </div>
        <p id="quizCountText" style="font-size:0.86rem;color:var(--text-muted);margin:0 0 8px;">عرض ${filteredQuiz.length} من أصل ${(TOOLS_DATA.quiz60 || []).length} سؤال</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>السؤال الكوري + التوضيح المصري</th>
                <th>الإجابة الصح</th>
                <th>التنبيه الكوري</th>
              </tr>
            </thead>
            <tbody id="quizTableBody">
              ${renderQuizRowsHtml(filteredQuiz)}
            </tbody>
          </table>
        </div>
      </div>
    `;

    updateExpCalc();
    updateDexCalc();
    updateTenMinCalc();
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
          <div>
            <span class="ob-card-badge" style="margin-bottom:4px;">المرحلة ${chIdx + 1} من ${chapters.length} · رحلة موحدة من الصفر لـ 136</span>
            <h2 style="margin:0;font-size:1.22rem;color:#ffffff;">${esc(ch.shortLabel)}</h2>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <label for="journeyChapterSelect" style="font-size:0.84rem;font-weight:800;color:#7dd3fc;">📍 نطّ لأي مرحلة:</label>
            <select id="journeyChapterSelect" class="town-picker-select" style="min-width:230px;">
              ${chapters
                .map(
                  (c, i) => `<option value="${esc(c.id)}" ${c.id === ch.id ? "selected" : ""}>${i + 1}. ${esc(c.shortLabel)}</option>`
                )
                .join("")}
            </select>
          </div>
        </div>
        <div class="journey-progress-wrap" aria-label="نسبة التقدم في الرحلة">
          <div class="journey-progress-meta">
            <span>📊 تقدمك في الرحلة: <strong>المرحلة ${chIdx + 1} من ${chapters.length}</strong> · <code>Lv.${state.myLevel || ch.focusLvl || 1} / 136</code></span>
            <span class="journey-progress-pct">${pct}%</span>
          </div>
          <div class="journey-progress-track">
            <div class="journey-progress-fill" style="width:${pct}%;"></div>
          </div>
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
        ${st.minimapImg ? `<div style="margin:12px 0;">${renderFigure(st.minimapImg, `الخريطة الصغيرة فوق عالشمال: ${st.krHeadline}`, st.title, st.title, "is-pixel-minimap")}</div>` : ""}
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

  function renderFocusedVisualStep(vStep, sc, br, sIdx) {
    const krCtx = `${sc?.kr || ""} ${vStep?.fromKr || ""} ${vStep?.toKr || ""}`;
    let helperGuideHtml = "";
    if (br?.routeId === "rt-0-amherst" && sIdx === 0) {
      helperGuideHtml = renderFigure("assets/ui/guide_maple_island_route.png", "خريطة جزيرة المبتدئين الكاملة بالصور من قرية المشروم لحد الميناء والتاكسي الأبيض", "مسار جزيرة المبتدئين", "خريطة جزيرة المبتدئين");
    } else if (krCtx.includes("죠엘") || krCtx.includes("체리") || krCtx.includes("선실") || krCtx.includes("오르비스 정거장")) {
      helperGuideHtml = renderFigure("assets/ui/guide_orbis_ship_balrog.png", "خريطة سفر السفينة، الكابينة (선실) هرباً من بالروج، وتذاكر مطار أورابيس بالصور", "مركب إلينيا ومطار أورابيس", "دليل المركب والمطار");
    } else if (krCtx.includes("중형택시")) {
      helperGuideHtml = renderFigure("assets/ui/guide_white_vs_black_taxi.png", "التاكسي الأبيض العادي للمدن (중형택시 ✅) مقابل التاكسي الأسود الفخ (모범택시 🚫)", "التاكسي الأبيض والأسود", "التاكسي الأبيض مقابل الأسود");
    }

    const hasMinimaps = Boolean(vStep && (vStep.fromMinimap || vStep.toMinimap));
    const visualMapsHtml = hasMinimaps
      ? `
        <div class="step-minimap-pair">
          ${renderMiniMapThumb(vStep.fromMinimap, "مكانك دلوقتي", cleanKrLabel(vStep.fromKr) || vStep.fromKr, vStep.fromEn, vStep.fromPortal)}
          <span class="mini-arrow-mid">◀ ${esc(vStep.portalHint)} ◀</span>
          ${renderMiniMapThumb(vStep.toMinimap, "البوابة بتوديك", cleanKrLabel(vStep.toKr) || vStep.toKr, vStep.toEn, vStep.toPortal)}
        </div>
      `
      : br
      ? `
        <div class="job-step-media-grid" style="margin-top:8px;">
          ${renderFigure(br.renderImg, `شكل الوجهة النهائية جوه اللعبة: ${br.spotTitleAr} (${br.spotKr})`, br.spotTitleAr, br.spotTitleAr)}
          ${br.minimapImg ? renderMiniMapThumb(br.minimapImg, "خريطة الوصول (فوق شمال الشاشة)", br.spotKr, br.spotTitleAr) : ""}
        </div>
      `
      : "";

    const transitionHtml = vStep
      ? `
        <div class="route-transition-bar" style="margin-bottom:10px;">
          <span class="map-name-chip">${esc(cleanKrLabel(vStep.fromKr) || vStep.fromKr)}</span>
          <span class="portal-dir-pill">◀ ${esc(vStep.portalHint)} ◀</span>
          <span class="map-name-chip target-chip">${esc(cleanKrLabel(vStep.toKr) || vStep.toKr)}</span>
        </div>
      `
      : "";

    const npcsHtml =
      vStep && (vStep.npcImg || (vStep.extraNpcs && vStep.extraNpcs.length))
        ? `
          <div class="npc-strip-row">
            ${
              vStep.npcImg
                ? `<div class="npc-inline-card"><img src="${esc(vStep.npcImg)}" alt="${esc(vStep.npcName)}" class="pixel-art" /><div><strong>${esc(vStep.npcName)}</strong><span style="display:block;font-size:0.78rem;color:var(--text-muted);">الشخصية اللي هتتعامل معاها في المحطة دي</span></div></div>`
                : ""
            }
            ${(vStep.extraNpcs || [])
              .map(
                (ex) => `<div class="npc-inline-card" style="border-color:rgba(16,185,129,0.35);background:rgba(16,185,129,0.08);"><img src="${esc(ex.img)}" alt="${esc(ex.name)}" class="pixel-art" /><div><strong>${esc(ex.name)}</strong><span style="display:block;font-size:0.78rem;color:#6ee7b7;">${esc(ex.note || "")}</span></div></div>`
              )
              .join("")}
          </div>
        `
        : "";

    return `
      <div style="margin-top:8px;">
        ${transitionHtml}
        ${helperGuideHtml ? `<div style="margin-bottom:12px;">${helperGuideHtml}</div>` : ""}
        ${visualMapsHtml}
        ${npcsHtml}
        ${vStep?.menuPick ? renderMenuPickBox(vStep.menuPick) : ""}
      </div>
    `;
  }

  function renderFocusedRouteStepper(chainKey, foundRoute, stage, lvl, br, inlineMode = false, chapterId = "") {
    const chain = LEVEL_GUIDE?.ROUTE_SCREEN_CHAINS?.[chainKey] || [];
    const route = foundRoute?.route || null;
    if (state.myRouteId !== chainKey) {
      state.myRouteId = chainKey;
      state.myStationIdx = 0;
    }

    if (!chain.length && route) {
      return renderDetailedRoutes([route]);
    }

    const activeChId = chapterId || state.chapterId || chainKey;
    const sIdx = Math.max(0, Math.min(chain.length - 1, state.myStationIdx || 0));
    state.myStationIdx = sIdx;
    const maxVisited = Math.max(sIdx, (state.maxRouteStation && state.maxRouteStation[activeChId]) || 0);
    if (!state.maxRouteStation) state.maxRouteStation = {};
    state.maxRouteStation[activeChId] = maxVisited;
    if (sIdx >= chain.length - 1) {
      if (!state.completedRoutes) state.completedRoutes = {};
      state.completedRoutes[activeChId] = true;
    }

    const sc = chain[sIdx];
    const rSteps = route?.steps || [];
    const mappedIdx = Number.isInteger(sc.stepIdx) ? Math.min(rSteps.length - 1, sc.stepIdx) : Math.min(rSteps.length - 1, sIdx);
    const visualStep = rSteps.length && mappedIdx >= 0 ? rSteps[mappedIdx] : null;
    const cleanKrForCopy = (sc.kr || "").split("→")[0].split("(")[0].replace("☆", "").trim();
    const isLastStation = sIdx >= chain.length - 1;
    const arrived = sc.arrivedCity || detectCityArrival(visualStep?.toKr || "");

    return `
      <div class="station-focus-shell">
        <div>
          <strong style="color:#6ee7b7;font-size:1.02rem;">🧭 محطة ${sIdx + 1} من ${chain.length} — خلّصهم بالترتيب عشان المرحلة الجاية تفتحلك</strong>
        </div>

        <div class="station-pills-bar" role="tablist" aria-label="محطات الطريق">
          ${chain
            .map(
              (item, i) => `
            <button type="button" class="station-pill ${i === sIdx ? "active" : i < sIdx ? "is-done" : ""}" data-station-idx="${i}" ${i > maxVisited ? "disabled" : ""}>
              ${i < sIdx ? "✅ " : i > maxVisited ? "🔒 " : ""}${esc(item.num)}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="station-focus-card">
          <div class="station-focus-head">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <span class="screen-num-pill">${esc(sc.num)}</span>
              <span class="screen-dir-icon">${esc(sc.icon)}</span>
              <span class="screen-kr-sign" style="font-size:1.02rem;">${esc(sc.kr)}</span>
            </div>
            ${cleanKrForCopy ? renderCopyKrBtn(cleanKrForCopy, "انسخ اسم المكان") : ""}
          </div>

          ${renderFocusedVisualStep(visualStep, sc, br, sIdx)}

          ${
            arrived
              ? renderCityArrivalBanner(arrived)
              : isLastStation && br
              ? `<div class="spot-arrival-banner">🎯🎉 إنت وصلت لخريطة الصيد المطلوبة: <strong>${esc(br.spotTitleAr)}</strong> <span class="city-arrival-kr">${esc(br.spotKr)}</span></div>`
              : ""
          }

          <div class="route-text-panel">
            <div class="route-text-label">👣 تعمل إيه في الخطوة دي بالظبط؟</div>
            <p class="route-text-body">${esc(sc.ar)}</p>
            ${visualStep?.text && visualStep.text !== sc.ar ? `<p class="route-text-extra">📌 <strong>تفاصيل البوابة:</strong> ${esc(visualStep.text)}</p>` : ""}
          </div>

          <div class="station-focus-nav">
            ${sIdx > 0 ? `<button type="button" class="btn-lvl-adj" id="prevStationBtn">➡️ المحطة اللي قبلها</button>` : "<span></span>"}
            ${
              isLastStation
                ? `<span class="tier-pill-best">🎯 وصلت الخريطة! انزل للخطوة 3 تحت (تضرب فين) 👇</span>`
                : `<button type="button" class="btn-next-wizard" id="nextStationBtn">✅ خلصت محطة ${sIdx + 1}/${chain.length} — هات محطة ${sIdx + 2} ⬅️</button>`
            }
          </div>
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
        if (!lt) {
          return `<button type="button" class="exact-lvl-pill ${l === curLvlInBracket ? "active" : ""}" data-exact-lvl="${l}"><span class="pill-lvl-main">Lv.${l}</span></button>`;
        }
        return `<button type="button" class="exact-lvl-pill ${l === curLvlInBracket ? "active" : ""}" data-exact-lvl="${l}" title="لفل ${l} ← ${l + 1}: ${esc(lt.avgAr)} (بكوبون 2x: ${esc(lt.avg2xAr)})">
          <span class="pill-time-top">⏱ ${esc(lt.avgShortAr)}</span>
          <span class="pill-lvl-main">Lv.${l}</span>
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
    const isRouteDone = Boolean(state.completedRoutes && state.completedRoutes[ch.id]) || chain.length <= 1 || sIdx >= chain.length - 1;
    const activeList = getActiveEvents();
    const activeWinter = activeList.find((e) => e.id === "winter-2026-happyville") || null;
    const activeGolden = activeList.find((e) => e.id === "golden-temple-2026") || null;
    const inlineEvPlan = activeWinter && typeof activeWinter.getInlinePlanForLevel === "function" ? activeWinter.getInlinePlanForLevel(curLvlInBracket) : null;
    const inlineGoldenPlan = activeGolden && typeof activeGolden.getInlinePlanForLevel === "function" ? activeGolden.getInlinePlanForLevel(curLvlInBracket) : null;
    const evDaysLeft = activeWinter ? Math.max(0, Math.floor(Math.max(0, Date.parse(activeWinter.endsAtIso) - Date.now()) / 86400000)) : 0;
    const goldenDaysLeft = activeGolden ? Math.max(0, Math.floor(Math.max(0, Date.parse(activeGolden.endsAtIso) - Date.now()) / 86400000)) : 0;

    const smartBuyCardHtml = buyM
      ? `
        <div class="smart-lvl-card is-buy-urgent">
          <div class="smart-lvl-card-head">
            <span>${`🔔 شراء مطلوب في لفل ${curLvlInBracket}!`}</span>
            <span class="kr-tag">${esc(buyM.kr)}</span>
          </div>
          <div class="smart-lvl-card-body">
            <img src="${esc(buyM.icon)}" alt="${esc(buyM.titleAr)}" class="pixel-art" />
            <div>
              <strong>${esc(buyM.titleAr)}</strong>
              <p>${esc(buyM.noteAr)}</p>
              ${buyM.copyKr ? `<div style="margin-top:6px;">${renderCopyKrBtn(buyM.copyKr, "انسخ للسوق")}</div>` : ""}
            </div>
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
              <strong>✅ مفيش سلاح جديد تشتريه في لفل ${curLvlInBracket}</strong>
              <p>كمّل ضرب عادي بسلاحك الحالي — موفّر فلوسك!</p>
            </div>
          </div>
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
      <!-- 4. ORGANIZED ACTIVE SEASONAL EVENTS (EACH AUTO-EXPIRES INDEPENDENTLY) -->
      <section id="block-event-inline" class="journey-section-block block-event">
        <div class="journey-sec-head" style="margin-bottom:10px;padding-bottom:10px;">
          <div>
            <h3>${
              inlineEvPlan && inlineGoldenPlan
                ? `🎁 4. إيفنتات حالية تساعدك تلفّل أسرع (القرية السعيدة + المعبد الذهبي!)`
                : inlineGoldenPlan
                ? `🏛️ 4. إيفنت المعبد الذهبي (مؤقت — فاضله ${goldenDaysLeft} يوم!) — أوضة سولو خاصة`
                : `❄️ 4. إيفنت القرية السعيدة (مؤقت — فاضله ${evDaysLeft} يوم!) — اعمله وانت بتلفل`
            }</h3>
            <span style="display:block;font-size:0.84rem;color:#bae6fd;margin-top:3px;">${
              inlineEvPlan
                ? `${esc(activeWinter.titleKr)} · مفتوح ليك حتى الآن <strong>${inlineEvPlan.unlockedTotal} كوبون خبرة 2x</strong>`
                : `${esc(activeGolden.titleKr)} · تذكرتين يومياً (골든 티켓) لحد 1 فبراير 2027`
            }</span>
          </div>
          ${
            inlineEvPlan
              ? `<button type="button" class="event-inline-pill" data-open-event-id="winter-2026-happyville">🎟️ جدول الـ 41 كوبون والصور</button>`
              : ""
          }
        </div>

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
      </section>
      `
        : "";

    return `
      <!-- 1. SMART PER-LEVEL ACTION BAR -->
      <section id="smart-level-bar" class="smart-level-bar">
        <div class="smart-bar-head-row">
          <strong style="color:#fef08a;font-size:1.06rem;">1️⃣ جهّز لفلك دلوقتي (الوقت محسوب فوق كل لفل — دوس على لفلك):</strong>
        </div>

        <div class="exact-lvl-pills" role="tablist" aria-label="اختار رقم لفلك بالظبط">
          ${exactLvlPills}
        </div>

        ${
          plan.timeEst
            ? `
          <div class="lvl-time-formula-box">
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
        `
            : ""
        }

        <div class="smart-lvl-grid">
          <div class="smart-lvl-card">
            <div class="smart-lvl-card-head">
              <span>⚡ 1. مهارة لفل ${curLvlInBracket} [K]</span>
              <span class="kr-tag">${esc(plan.skill.tabKr)}</span>
            </div>
            <div class="smart-lvl-card-body">
              <img src="${esc(plan.skill.icon)}" alt="${esc(plan.skill.arName)}" class="pixel-art" />
              <div>
                <strong>${esc(plan.skill.krName)} (${esc(plan.skill.arName)})</strong>
                <p>${esc(plan.skill.actionNow)}</p>
              </div>
            </div>
          </div>

          <div class="smart-lvl-card">
            <div class="smart-lvl-card-head">
              <span>📊 2. نقط لفل ${curLvlInBracket} [S]</span>
              <span class="kr-tag">${esc(plan.stats.dexTarget)}</span>
            </div>
            <div class="smart-lvl-card-body">
              <div class="smart-stat-badge">📊<span>[S]</span></div>
              <div>
                <strong>${esc(plan.stats.headline)}</strong>
                <p>${esc(plan.stats.detail)}</p>
                ${inlineEvPlan && inlineEvPlan.statSynergyAr ? `<p class="event-stat-synergy">${esc(inlineEvPlan.statSynergyAr)}</p>` : ""}
              </div>
            </div>
          </div>

          ${smartBuyCardHtml}
        </div>
      </section>

      <!-- 2. HOW TO GET THERE (SPACIOUS VISUAL STEPPER) -->
      <section id="block-route" class="journey-section-block block-route">
        <div class="journey-sec-head" style="margin-bottom:10px;">
          <h3>2️⃣ الطريق بالصور — محطة بمحطة</h3>
        </div>
        ${renderFocusedRouteStepper(chainKey, foundRoute, stage, curLvlInBracket, br, true, ch.id)}
      </section>

      <!-- 3. WHERE TO HUNT + WHEN TO LEAVE -->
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
          <div class="spot-exp-metrics">
            <div class="spot-metric-card is-exp">
              <span class="spot-metric-label">⚡ الخبرة المتوقعة / الساعة</span>
              <strong>${esc(br.expPerHrAr)}</strong>
              ${br.whyFastAr ? `<span class="spot-metric-sub">${esc(br.whyFastAr)}</span>` : ""}
            </div>
            ${
              plan.timeEst
                ? `
            <div class="spot-metric-card is-time">
              <span class="spot-metric-label">⏱️ متوسط الوقت والحسبة (لفل ${curLvlInBracket} ← ${curLvlInBracket + 1})</span>
              <strong>${esc(plan.timeEst.avgAr)} · مع كوبون <bdi dir="ltr">2x</bdi>: ${esc(plan.timeEst.avg2xAr)}</strong>
              <span class="spot-metric-sub">🧮 <bdi dir="ltr">${esc(plan.timeEst.expNeededFmt)} EXP</bdi> ÷ (<bdi dir="ltr">${esc(plan.timeEst.killsPerMin)} × ${esc(plan.timeEst.avgMobExpFmt)} = ${esc(plan.timeEst.expPerMinFmt)}/min</bdi>) ≈ ${esc(plan.timeEst.killsNeededFmt)} قتلة · المرحلة كلها: ${esc(plan.timeEst.bracketAvgAr)} (بـ <bdi dir="ltr">2x</bdi>: ${esc(plan.timeEst.bracketAvg2xAr)})</span>
              ${
                plan.timeEst.golden
                  ? `<span class="spot-metric-sub" style="color:#fde68a;font-weight:700;">🏛️ بالمعبد الذهبي (${esc(plan.timeEst.golden.roomKr)} · أسرع +${plan.timeEst.golden.fasterPct}%): ${esc(plan.timeEst.golden.avgAr)} · بـ <bdi dir="ltr">2x</bdi>: ${esc(plan.timeEst.golden.avg2xAr)}</span>`
                  : ""
              }
            </div>
            `
                : ""
            }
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
          ${renderFigure(br.renderImg, `🖼️ شكل الخريطة جوه اللعبة: ${br.spotTitleAr} (${br.spotKr})`, br.spotTitleAr, br.spotTitleAr)}
          ${renderFigure(br.minimapImg, `🧭 الخريطة الصغيرة فوق عالشمال — طابق الكلمة الكوري: ${br.spotKr}`, br.spotKr, br.spotKr, "is-pixel-minimap")}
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
      </section>

      ${inlineEventHtml}

      <!-- ON-DEMAND COLLAPSED DRAWERS (HIDDEN UNTIL NEEDED) -->
      <details id="drawer-buy" class="smart-on-demand-drawer">
        <summary>
          <div>
            <span>🛒 لو احتجت تشتري سلاح أو نجوم أو تروح لبيّاع البوشن في المدينة (اضغط للفتح بالصور)</span>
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
            <strong style="color:var(--gold);font-size:0.94rem;">🏪 بيّاع البوشن وشحن النجمات في مدينتك الحالية:</strong>
            <select id="myCurrentTownSelect" class="town-picker-select" aria-label="اختار مدينتك الحالية">
              ${allTowns
                .map(
                  (tm) => `<option value="${esc(tm.id)}" ${activeTownId === tm.id ? "selected" : ""}>${esc(tm.krCity)} — ${esc(tm.city)}</option>`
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
            <span>📈 لو احتجت تشوف لوحة مهارات [K] وشاشة توزيع النقط [S] الكاملة بالصور (اضغط للفتح)</span>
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

      <!-- NEXT CHAPTER BAR (GATED UNTIL ROUTE STATIONS FINISHED) -->
      <div class="my-next-step-bar" style="padding:14px 18px;background:rgba(13,19,34,0.92);border-radius:14px;border:1.5px solid rgba(16,185,129,0.45);">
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
    if (!host || !LEVEL_GUIDE || typeof LEVEL_GUIDE.getRemainingTimeToTarget !== "function") return;
    const lvl = getEffectiveCurrentLevel();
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
      <div class="goal-countdown-bar" data-goal-from-lvl="${lvl}">
        <div class="goal-cd-head">
          <span>⏳ عدّاد الوقت التقريبي المتبقي من لفلك الحالي <span class="kr-tag">Lv.${lvl}</span></span>
          <span class="goal-cd-hint">محسوب تلقائياً من خبرة كل مستوى ÷ سرعة القتل في كل خريطة</span>
        </div>
        <div class="goal-cd-grid">
          ${renderGoalCard(to128, "🔥", "is-mid")}
          ${renderGoalCard(to130, "🎯", "")}
          ${renderGoalCard(to136, "👑", "is-max")}
        </div>
        ${goldenStripHtml}
      </div>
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
    state.myLevel = lvl;
    const chId = LEVEL_GUIDE?.getChapterIdForLevel ? LEVEL_GUIDE.getChapterIdForLevel(lvl) : "ch-start";
    state.chapterId = chId;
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
    state.view = ["journey", "gear", "travel", "tools"].includes(viewName) ? viewName : "journey";
    saveUiState();
    promptRegistry.clear();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${state.view}`);
    });

    renderGoalCountdownBar();
    if (state.view === "journey") {
      renderJourneyView();
    } else if (state.view === "gear") {
      renderGearView();
    } else if (state.view === "travel") {
      renderTravelAtlasView();
    } else if (state.view === "tools") {
      renderToolsView();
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
    host.innerHTML = `<img class="lightbox-plain-img" src="${esc(src)}" alt="${esc(caption || title || "")}" />`;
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

  function buildLiveToolPrompt(toolKey) {
    if (!PROMPTS) return null;
    if (toolKey === "exp") {
      const start = document.getElementById("calcStartLvl")?.value || "50";
      const pct = document.getElementById("calcCurPct")?.value || "0";
      const target = document.getElementById("calcTargetLvl")?.value || "70";
      const expHr = document.getElementById("calcExpHr")?.value || "300000";
      const summary = document.getElementById("expCalcResult")?.textContent || "";
      return PROMPTS.forToolsLive("حاسبة الـ EXP", `اللفل الحالي: Lv.${start} (${pct}%) -> المستهدف: Lv.${target} | سرعتي: ${expHr} EXP/ساعة | النتيجة: ${summary}`);
    }
    if (toolKey === "dex") {
      const sel = document.getElementById("calcTargetClaw");
      const targetLabel = sel?.options?.[sel.selectedIndex]?.text || "";
      const base = document.getElementById("calcBaseDex")?.value || "80";
      const gear = document.getElementById("calcGearDex")?.value || "35";
      const mw = document.getElementById("calcMwToggle")?.checked ? "مفعّل MW19 (+10%)" : "بدون MW19";
      const summary = document.getElementById("dexCalcResult")?.textContent || "";
      return PROMPTS.forToolsLive("حاسبة الـ DEX والـ Claw", `الكلو المستهدفة: ${targetLabel} | Base DEX: ${base} | Gear DEX: ${gear} | ${mw} | النتيجة: ${summary}`);
    }
    const lvl = document.getElementById("calc10Lvl")?.value || "75";
    const exp10 = document.getElementById("calc10Exp")?.value || "0";
    const meso10 = document.getElementById("calc10Meso")?.value || "0";
    const cost10 = document.getElementById("calc10Cost")?.value || "0";
    const hits = document.getElementById("calc10Hits")?.value || "2";
    const summary = document.getElementById("tenMinCalcResult")?.textContent || "";
    return PROMPTS.forToolsLive("اختبار الـ 10 دقائق في 2.0", `Lv.${lvl} | EXP في 10 دقايق: ${exp10} | مكسب الميزو/دروب: ${meso10} | تكلفة بوشن ونجمات: ${cost10} | عدد الضربات لقتل الوحش: ${hits} | النتيجة: ${summary}`);
  }

  function wireEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("openAiPromptHubBtn")?.addEventListener("click", () => {
      const ch = LEVEL_GUIDE?.getChapterById ? LEVEL_GUIDE.getChapterById(state.chapterId) : null;
      const spec = PROMPTS
        ? PROMPTS.forCustomQuestion(
            ch ? ch.shortLabel : "",
            "سؤال عام عن MapleLand 2.0 (Night Lord)",
            "أهلاً! أنا حالياً في المرحلة دي وعايزك تشرحلي أعمل إيه بالتفصيل الممل أو تترجملي حاجة في اللعبة..."
          )
        : { title: "صانع برومبتات AI", subtitle: "", prompt: "" };
      openAiPromptModal(spec, true);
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
      const lvl = document.getElementById("aiCustomLvl")?.value.trim() || "";
      const cat = document.getElementById("aiCustomCat")?.value || "";
      const q = document.getElementById("aiCustomQuestion")?.value.trim() || "";
      const spec = PROMPTS.forCustomQuestion(lvl, cat, q);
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

      if (e.target.closest("#toggleAllRouteStationsBtn")) {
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

      if (e.target.closest("#scrollToRouteBtn")) {
        document.getElementById("block-route")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

      const aiPromptBtn = e.target.closest("[data-ai-prompt]");
      if (aiPromptBtn) {
        const spec = promptRegistry.get(aiPromptBtn.dataset.aiPrompt);
        if (spec) openAiPromptModal(spec, false);
        return;
      }

      const aiLiveBtn = e.target.closest("[data-ai-live-tool]");
      if (aiLiveBtn) {
        const spec = buildLiveToolPrompt(aiLiveBtn.dataset.aiLiveTool);
        if (spec) openAiPromptModal(spec, false);
        return;
      }

      if (e.target.closest("#jumpToQuizSolverBtn")) {
        switchView("tools");
        setTimeout(() => {
          document.getElementById("quizSearchInput")?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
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
        if (state.view !== "journey") {
          switchView("journey");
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

      const zoomFig = e.target.closest(".zoomable-figure");
      if (zoomFig) {
        const src = zoomFig.dataset.src || zoomFig.querySelector("img")?.getAttribute("src");
        if (src) {
          openImageLightbox(src, zoomFig.dataset.title, zoomFig.dataset.caption);
        }
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "quizCategorySelect") {
        state.quizCategory = e.target.value;
        const tbody = document.getElementById("quizTableBody");
        const countEl = document.getElementById("quizCountText");
        const items = filterQuizItems();
        if (tbody) tbody.innerHTML = renderQuizRowsHtml(items);
        if (countEl) countEl.textContent = `عرض ${items.length} من أصل ${(TOOLS_DATA.quiz60 || []).length} سؤال`;
      } else if (e.target.id === "journeyChapterSelect") {
        goToChapter(e.target.value, true);
      } else if (e.target.id === "myCurrentTownSelect") {
        state.myTownId = e.target.value;
        saveUiState();
        renderJourneyView();
      } else if (e.target.id === "beginnerTownSelect") {
        state.beginnerTownId = e.target.value;
        state.townQuery = "";
        saveUiState();
        renderGearView();
      } else if (e.target.id === "obNameStyleSelect") {
        state.nameStyle = e.target.value;
      } else if (["calcTargetClaw", "calcMwToggle"].includes(e.target.id)) {
        updateDexCalc();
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
      } else if (e.target.id === "quizSearchInput") {
        state.quizQuery = e.target.value;
        const tbody = document.getElementById("quizTableBody");
        const countEl = document.getElementById("quizCountText");
        const items = filterQuizItems();
        if (tbody) tbody.innerHTML = renderQuizRowsHtml(items);
        if (countEl) countEl.textContent = `عرض ${items.length} من أصل ${(TOOLS_DATA.quiz60 || []).length} سؤال`;
      } else if (["calcStartLvl", "calcCurPct", "calcTargetLvl", "calcExpHr"].includes(e.target.id)) {
        updateExpCalc();
      } else if (["calcBaseDex", "calcGearDex"].includes(e.target.id)) {
        updateDexCalc();
      } else if (["calc10Lvl", "calc10Exp", "calc10Meso", "calc10Cost", "calc10Hits"].includes(e.target.id)) {
        updateTenMinCalc();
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
