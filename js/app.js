(() => {
  "use strict";

  const STORAGE_QUESTS_KEY = "nl_ml20_done_quests";
  const STORAGE_UI_KEY = "nl_ml20_ui_state";

  const META_20 = window.NL_META_20 || [];
  const STAGES = window.NL_STAGES || [];
  const TRAVEL_ATLAS = window.NL_TRAVEL_ATLAS || [];
  const GEAR_DATA = window.NL_GEAR_DATA || {};
  const QUESTS = window.NL_QUESTS || [];
  const CHARLIE_TABLE = window.NL_CHARLIE_TABLE || [];
  const FAME_SUMMARY = window.NL_FAME_SUMMARY || [];
  const TOOLS_DATA = window.NL_TOOLS_DATA || {};

  const SUBTABS = [
    { id: "build", label: "📊 البيلد والستات (Build)" },
    { id: "maps", label: "🗺️ الخرائط والـ Minidungeons" },
    { id: "travel", label: "🧭 التنقل خطوة بخطوة" },
    { id: "gear", label: "🛡️ الجير والنجمات للمرحلة" },
    { id: "quests", label: "📜 مهمات المرحلة (Quests)" }
  ];

  const state = {
    view: "stages",
    stageIdx: 0,
    subtab: "build",
    doneQuests: new Set(),
    travelQuery: "",
    gearDropTab: "hats",
    gearDropQuery: "",
    questQuery: "",
    questStageFilter: "all",
    questPriorityFilter: "all",
    questStatusFilter: "all",
    quizQuery: "",
    quizCategory: "all"
  };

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

  function loadStorage() {
    try {
      const savedQ = JSON.parse(localStorage.getItem(STORAGE_QUESTS_KEY) || "[]");
      if (Array.isArray(savedQ)) {
        savedQ.forEach((id) => state.doneQuests.add(id));
      }
      const savedUi = JSON.parse(localStorage.getItem(STORAGE_UI_KEY) || "{}");
      if (savedUi && typeof savedUi === "object") {
        if (["stages", "travel", "gear", "quests", "tools"].includes(savedUi.view)) {
          state.view = savedUi.view;
        }
        if (Number.isInteger(savedUi.stageIdx) && savedUi.stageIdx >= 0 && savedUi.stageIdx < STAGES.length) {
          state.stageIdx = savedUi.stageIdx;
        }
        if (SUBTABS.some((t) => t.id === savedUi.subtab)) {
          state.subtab = savedUi.subtab;
        }
      }
    } catch (_) {
      // Ignore storage failures in restricted browsing modes
    }
  }

  function saveQuests() {
    try {
      localStorage.setItem(STORAGE_QUESTS_KEY, JSON.stringify([...state.doneQuests]));
    } catch (_) {}
  }

  function saveUiState() {
    try {
      localStorage.setItem(
        STORAGE_UI_KEY,
        JSON.stringify({ view: state.view, stageIdx: state.stageIdx, subtab: state.subtab })
      );
    } catch (_) {}
  }

  function renderFigure(src, caption, alt = "", title = "") {
    if (!src) return "";
    return `
      <figure class="zoomable-figure" data-src="${esc(src)}" data-title="${esc(title || caption || alt)}" data-caption="${esc(caption)}">
        <img src="${esc(src)}" alt="${esc(alt || caption)}" loading="lazy" />
        <span class="zoom-pill">🔍 تكبير الصورة</span>
        ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}
      </figure>
    `;
  }

  function renderRouteCards(routes) {
    if (!routes || !routes.length) return "<p>لا توجد مسارات مسجلة لهذه المرحلة.</p>";
    return routes
      .map(
        (route) => `
      <div class="route-card">
        <h4>📍 ${esc(route.title)}</h4>
        <div class="route-steps">
          ${(route.steps || [])
            .map(
              (step, idx) => `
            <div class="route-step">
              <span class="step-num">${idx + 1}</span>
              <div>${esc(step)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");
  }

  function getPriorityClass(priorityType) {
    if (priorityType === "must") return "q-must";
    if (priorityType === "warn") return "q-warn";
    return "q-opt";
  }

  function renderQuestCard(q) {
    const done = state.doneQuests.has(q.id);
    const prClass = getPriorityClass(q.priorityType);
    return `
      <div class="quest-card ${done ? "completed" : ""}" data-quest-card="${esc(q.id)}">
        <div class="quest-head">
          <label class="quest-check-label">
            <input type="checkbox" class="quest-checkbox" data-quest-id="${esc(q.id)}" ${done ? "checked" : ""} />
            <span>${esc(q.title)}</span>
          </label>
          <div class="quest-tags">
            <span class="q-tag q-lvl">${esc(q.level)}</span>
            <span class="q-tag ${prClass}">${esc(q.priority)}</span>
            ${q.npc ? `<span class="q-tag q-npc">NPC: ${esc(q.npc)}</span>` : ""}
          </div>
        </div>
        ${q.krTitle ? `<div style="margin-bottom:8px;"><span class="kr-tag">${esc(q.krTitle)}</span> <span class="kr-tag">📌 ${esc(q.location)}</span></div>` : ""}
        <div class="grid-2">
          <div>
            ${
              q.materials && q.materials.length
                ? `<h4>🎒 المتطلبات والتجهيز المسبق:</h4><ul class="map-meta-list">${q.materials.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`
                : ""
            }
            ${
              q.rewards && q.rewards.length
                ? `<h4>🎁 الجوائز:</h4><ul class="map-meta-list">${q.rewards.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`
                : ""
            }
          </div>
          <div>
            ${
              q.steps && q.steps.length
                ? `<h4>👣 الخطوات بالتفصيل:</h4><div class="route-steps">${q.steps
                    .map((st, idx) => `<div class="route-step"><span class="step-num">${idx + 1}</span><div>${esc(st)}</div></div>`)
                    .join("")}</div>`
                : ""
            }
          </div>
        </div>
        ${q.image ? `<div style="margin-top:12px;">${renderFigure(q.image, q.imageCaption || q.title, q.title, q.title)}</div>` : ""}
      </div>
    `;
  }

  function updateQuestProgressPill() {
    const el = document.getElementById("questProgressText");
    if (!el) return;
    el.textContent = `المهمات: ${state.doneQuests.size} / ${QUESTS.length}`;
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
    container.innerHTML = STAGES.map((st, idx) => {
      const doneInStage = (st.questIds || []).filter((id) => state.doneQuests.has(id)).length;
      const totalInStage = (st.questIds || []).length;
      return `
        <button type="button" class="stage-step-btn ${idx === state.stageIdx ? "active" : ""}" data-stage-idx="${idx}" role="tab" aria-selected="${idx === state.stageIdx}">
          <span class="step-lvl">${esc(st.levelRange)}</span>
          <span class="step-title">${esc(st.shortTitle)}</span>
          <span class="step-job">${esc(st.jobTitle)} ${totalInStage ? `· [${doneInStage}/${totalInStage}]` : ""}</span>
        </button>
      `;
    }).join("");
  }

  function renderBuildPanel(stage) {
    const b = stage.build || {};
    const routesHtml = (b.skillRoutes || [])
      .map(
        (r) => `
      <div class="panel-box">
        <h3>🎯 ${esc(r.name)}</h3>
        <p>${esc(r.desc)}</p>
        <div class="skill-flow">
          ${(r.sequence || [])
            .map(
              (item, idx) =>
                `${idx > 0 ? `<span class="flow-arrow">←</span>` : ""}<div class="skill-chip">${esc(item.skill)} <span class="sp-lvl">${esc(item.sp)}</span></div>`
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    return `
      <div class="panel-box">
        <h3>📈 قاعدة توزيع الـ AP والـ Stats في هذه المرحلة</h3>
        <p>${esc(b.statRule)}</p>
        ${b.allLukWarning ? `<div class="callout callout-warn"><strong>⚠️ تحذير بخصوص All-LUK و MapleLand 2.0</strong><div>${esc(b.allLukWarning)}</div></div>` : ""}
      </div>
      ${routesHtml}
      ${
        b.skillExplanations && b.skillExplanations.length
          ? `<div class="panel-box"><h3>💡 ليه التوزيعة دي بالذات؟</h3><ul class="map-meta-list">${b.skillExplanations.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`
          : ""
      }
      ${
        b.patch20Alerts && b.patch20Alerts.length
          ? `<div class="callout callout-purple"><strong>⚡ تنبيهات باتش MapleLand 2.0 لهذه المرحلة</strong><ul class="map-meta-list">${b.patch20Alerts.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>`
          : ""
      }
    `;
  }

  function getBadgeClass(badgeType) {
    if (badgeType === "mini") return "badge-mini";
    if (badgeType === "party") return "badge-party";
    return "badge-primary";
  }

  function renderMapsPanel(stage) {
    const m = stage.maps || {};
    const spotsHtml = (m.huntingSpots || [])
      .map((spot) => {
        const hasTwo = Boolean(spot.render && spot.minimap);
        return `
        <div class="map-card" style="margin-bottom:16px;">
          <div class="map-card-head">
            <div>
              <h4>${esc(spot.name)}</h4>
              <span class="kr-tag">${esc(spot.krName)}</span>
              <span class="kr-tag">${esc(spot.levelRec)}</span>
            </div>
            <span class="map-badge ${getBadgeClass(spot.badgeType)}">${esc(spot.badge)}</span>
          </div>
          <div class="map-media-grid ${hasTwo ? "two-col" : ""}">
            ${spot.render ? renderFigure(spot.render, `شكل الخريطة الكامل: ${spot.name}`, spot.name, spot.name) : ""}
            ${spot.minimap ? renderFigure(spot.minimap, `الـ Minimap: ${spot.krName}`, `${spot.name} minimap`, `${spot.name} — Minimap`) : ""}
          </div>
          <div class="map-card-body">
            <ul class="map-meta-list">
              <li><strong>الوحوش:</strong> ${esc(spot.mobs)}</li>
              <li><strong>ليه المكان ده ممتاز:</strong> ${esc(spot.why)}</li>
            </ul>
            ${spot.moveSignal ? `<div class="callout callout-tip" style="margin-top:10px;"><strong>🚦 إمتى تنقل من الخريطة؟</strong><div>${esc(spot.moveSignal)}</div></div>` : ""}
          </div>
        </div>
      `;
      })
      .join("");

    const miniHtml =
      m.minidungeons && m.minidungeons.length
        ? `
        <div class="panel-box">
          <h3>🚪 خرائط الـ Minidungeon (☆) المتاحة في المرحلة دي</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>اسم الـ Minidungeon</th>
                  <th>المدخل (Entrance)</th>
                  <th>اللفل</th>
                  <th>عدد الغرف</th>
                  <th>الحكم في 2.0</th>
                </tr>
              </thead>
              <tbody>
                ${m.minidungeons
                  .map(
                    (md) => `
                  <tr>
                    <td><strong>${esc(md.name)}</strong></td>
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

    return `
      <div class="callout callout-info">
        <strong>🧭 ملخص خطة الصيد والتنقل في ${esc(stage.levelRange)}</strong>
        <div>${esc(m.moveRuleSummary)}</div>
      </div>
      ${spotsHtml}
      ${miniHtml}
    `;
  }

  function renderTravelPanel(stage) {
    const t = stage.travel || {};
    return `
      <div class="panel-box">
        <h3>🧭 نظرة عامة على طرق المرحلة</h3>
        <p>${esc(t.overview)}</p>
        ${t.worldMap ? renderFigure(t.worldMap, t.worldMapCaption || stage.shortTitle, stage.shortTitle, stage.shortTitle) : ""}
      </div>
      ${renderRouteCards(t.routes)}
    `;
  }

  function renderGearPanel(stage) {
    const g = stage.gear || {};
    return `
      <div class="callout callout-tip">
        <strong>🛡️ نصيحة تطوير الجير في ${esc(stage.levelRange)}</strong>
        <div>${esc(g.priorityTip)}</div>
      </div>
      <div class="gear-grid">
        ${(g.items || [])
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
  }

  function renderStageQuestsPanel(stage) {
    const ids = stage.questIds || [];
    const list = QUESTS.filter((q) => ids.includes(q.id));
    if (!list.length) {
      return `<div class="callout callout-info"><strong>لا توجد مهمات إجبارية مسجلة لهذه المرحلة</strong><div>يمكنك التركيز بالكامل على التلفيل أو مراجعة تبويب كل المهمات أعلى الصفحة.</div></div>`;
    }
    return `
      <div class="callout callout-info">
        <strong>✅ علم صح على كل مهمة تخلصها</strong>
        <div>تقدمك بيتحفظ أوتوماتيكياً على متصفحك (LocalStorage) ومترابط مع صفحة "كل المهمات".</div>
      </div>
      ${list.map(renderQuestCard).join("")}
    `;
  }

  function renderStageCard() {
    const container = document.getElementById("stageContent");
    if (!container || !STAGES.length) return;
    const stage = STAGES[state.stageIdx] || STAGES[0];

    let panelHtml = "";
    if (state.subtab === "build") panelHtml = renderBuildPanel(stage);
    else if (state.subtab === "maps") panelHtml = renderMapsPanel(stage);
    else if (state.subtab === "travel") panelHtml = renderTravelPanel(stage);
    else if (state.subtab === "gear") panelHtml = renderGearPanel(stage);
    else if (state.subtab === "quests") panelHtml = renderStageQuestsPanel(stage);

    const questCount = (stage.questIds || []).length;

    container.innerHTML = `
      <div class="stage-hero">
        <div class="stage-hero-title">
          <div class="stage-icon-box">
            <img src="${esc(stage.icon)}" alt="${esc(stage.jobTitle)}" class="pixel-art" />
          </div>
          <div>
            <h2>${esc(stage.fullTitle)}</h2>
            <p>${esc(stage.jobTitle)} <span class="kr-tag">${esc(stage.krJob)}</span></p>
          </div>
        </div>
        <div class="stage-kpis">
          ${(stage.kpis || [])
            .map(
              (k) => `
            <div class="kpi-chip">
              <span>${esc(k.label)}</span>
              <strong>${esc(k.val)}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="subtabs-bar" role="tablist">
        ${SUBTABS.map((t) => {
          const badge = t.id === "quests" ? ` (${questCount})` : "";
          return `<button type="button" class="subtab-btn ${state.subtab === t.id ? "active" : ""}" data-subtab="${t.id}">${esc(t.label)}${badge}</button>`;
        }).join("")}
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

  function renderTravelResultsHtml() {
    const q = state.travelQuery.trim().toLowerCase();
    const filtered = TRAVEL_ATLAS.filter((item) => {
      if (!q) return true;
      const hay = [
        item.region,
        item.krRegion,
        item.worldMapCaption,
        ...(item.routes || []).flatMap((r) => [r.title, ...(r.steps || [])])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      return `<div class="callout callout-warn"><strong>مفيش نتائج مطابقة للبحث "${esc(state.travelQuery)}"</strong><div>جرب البحث باسم قارة أو مدينة تانية (مثل Spinel, Orbis, Magatia, Tulkas, Leafre).</div></div>`;
    }

    return filtered
      .map(
        (reg) => `
      <div class="panel-box">
        <h3>🌍 ${esc(reg.region)} <span class="kr-tag">${esc(reg.krRegion)}</span></h3>
        <div class="map-media-grid ${(reg.extraImages || []).length ? "two-col" : ""}" style="padding:0; margin-bottom:14px;">
          ${renderFigure(reg.worldMap, reg.worldMapCaption, reg.region, reg.region)}
          ${
            (reg.extraImages || []).length
              ? `<div style="display:flex;flex-direction:column;gap:10px;">${reg.extraImages
                  .map((ex) => renderFigure(ex.src, ex.caption, ex.caption, reg.region))
                  .join("")}</div>`
              : ""
          }
        </div>
        ${renderRouteCards(reg.routes)}
      </div>
    `
      )
      .join("");
  }

  function renderTravelAtlasView() {
    const view = document.getElementById("view-travel");
    if (!view) return;
    view.innerHTML = `
      <div class="filter-bar">
        <input type="search" id="travelSearchInput" placeholder="ابحث عن أي قارة، تاكسي، بوابة سرية، سفينة أو مدينة (مثلاً: Leafre, Eos, Magatia, Tulkas, Spinel)..." value="${esc(state.travelQuery)}" />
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

  function renderGearView() {
    const view = document.getElementById("view-gear");
    if (!view) return;

    const dropCategories = [
      { key: "hats", label: "🎩 الخوذ (Hats)" },
      { key: "gloves", label: "🧤 القفازات (Gloves)" },
      { key: "shoes", label: "🥾 الأحذية (Shoes)" },
      { key: "overallsAndSets", label: "👘 الأفرولات والطقم (Top/Bottom/Overall)" },
      { key: "capesAndEarrings", label: "🧣 الكيب والحلقان (Cape & Earrings)" }
    ];

    view.innerHTML = `
      <div class="panel-box">
        <h3>📊 1. أولوية تطوير الجير في MapleLand 2.0 (متشتريش بالترتيب الغلط!)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>الترتيب</th>
                <th>الهدف</th>
                <th>الجير المطلوب</th>
                <th>القاعدة الذهبية في 2.0</th>
              </tr>
            </thead>
            <tbody>
              ${(GEAR_DATA.upgradePriority || [])
                .map(
                  (p) => `
                <tr>
                  <td><span class="step-num">${p.step}</span></td>
                  <td><strong>${esc(p.goal)}</strong></td>
                  <td><span class="kr-tag">${esc(p.item)}</span></td>
                  <td>${esc(p.rule)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-box">
        <h3>🗡️ 2. سلسلة الـ Claws (아대) والـ DEX المطلوب من Lv.10 لـ Lv.120</h3>
        <div class="gear-grid">
          ${(GEAR_DATA.claws || [])
            .map(
              (c) => `
            <div class="gear-card">
              <div class="gear-icon-frame"><img src="${esc(c.icon)}" alt="${esc(c.name)}" class="pixel-art" /></div>
              <div class="gear-info">
                <span class="gear-slot-tag">Lv.${c.level} · ${esc(c.reqDex)}</span>
                <h4>${esc(c.name)}</h4>
                <p><strong>المصدر:</strong> ${esc(c.source)}<br/>${esc(c.note)}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="panel-box">
        <h3>⭐ 3. ترسانة النجمات (Throwing Stars / 표창) في ميتا نوفمبر 2026</h3>
        <div class="gear-grid">
          ${(GEAR_DATA.stars || [])
            .map(
              (s) => `
            <div class="gear-card">
              <div class="gear-icon-frame"><img src="${esc(s.icon)}" alt="${esc(s.name)}" class="pixel-art" /></div>
              <div class="gear-info">
                <span class="gear-slot-tag">Lv.${s.level} · ${esc(s.att)}</span>
                <h4>${esc(s.name)}</h4>
                <p>${esc(s.advice)}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="panel-box">
        <h3>📜 4. أماكن تجار سكرولات الـ 100% السريين (متشتريش Overall DEX 100% أو Secret Spell Scroll بأغلى من سعرهم!)</h3>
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
                  <li><strong>أهم السكرولات الحصرية:</strong> ${esc(m.exclusive)}</li>
                </ul>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="panel-box">
        <h3>🦊 5. جداول دروب دروع الحرامي الكاملة (Hats, Gloves, Shoes, Overalls, Capes)</h3>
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
          <input type="search" id="gearDropSearchInput" placeholder="ابحث باسم القطعة أو الوحش أو اللفل (مثلاً: Sauna, Nine-Tailed Fox, ZHelm, Pilfer)..." value="${esc(state.gearDropQuery)}" />
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>اللفل</th>
                <th>اسم القطعة</th>
                <th>الوحوش اللي بتوقعها</th>
                <th>ملاحظات ومصادر بديلة</th>
              </tr>
            </thead>
            <tbody id="gearDropTableBody">
              ${renderGearDropRowsHtml()}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderQuestsListHtml() {
    const q = state.questQuery.trim().toLowerCase();
    const filtered = QUESTS.filter((item) => {
      if (state.questStageFilter !== "all" && item.stageId !== state.questStageFilter) return false;
      if (state.questPriorityFilter !== "all" && item.priorityType !== state.questPriorityFilter) return false;
      const isDone = state.doneQuests.has(item.id);
      if (state.questStatusFilter === "done" && !isDone) return false;
      if (state.questStatusFilter === "todo" && isDone) return false;
      if (q) {
        const hay = `${item.title} ${item.krTitle} ${item.npc} ${item.location} ${(item.materials || []).join(" ")} ${(item.rewards || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return filtered.length
      ? filtered.map(renderQuestCard).join("")
      : `<div class="callout callout-warn"><strong>مفيش مهمات مطابقة للفلتر ده</strong><div>غيّر الفلتر أو امسح كلمة البحث.</div></div>`;
  }

  function renderQuestsView() {
    const view = document.getElementById("view-quests");
    if (!view) return;

    view.innerHTML = `
      <div class="callout callout-tip" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <strong id="questViewSummaryTitle">📜 متابع مهمات الـ Night Lord (تم إنجاز ${state.doneQuests.size} من أصل ${QUESTS.length} مهمة)</strong>
          <div>تقدر تفلتر حسب المرحلة أو الأولوية (المهمات الإجبارية واللي لازم تجهز لها بدري) وتعلّم صح على اللي خلصته.</div>
        </div>
        <button type="button" class="btn-nav-stage" id="resetQuestsBtn">🗑️ تصفير كل التحديد</button>
      </div>

      <div class="filter-bar">
        <input type="search" id="questSearchInput" placeholder="ابحث باسم الكويست أو الـ NPC أو الجائزة (مثل: Icarus, GFA, Alcaster, Ilbi, Manon)..." value="${esc(state.questQuery)}" />
        <select id="questStageSelect">
          <option value="all" ${state.questStageFilter === "all" ? "selected" : ""}>كل المراحل (0 → 136)</option>
          ${STAGES.map(
            (st) => `<option value="${esc(st.id)}" ${state.questStageFilter === st.id ? "selected" : ""}>${esc(st.shortTitle)} (${esc(st.levelRange)})</option>`
          ).join("")}
        </select>
        <select id="questPrioritySelect">
          <option value="all" ${state.questPriorityFilter === "all" ? "selected" : ""}>كل الأولويات</option>
          <option value="must" ${state.questPriorityFilter === "must" ? "selected" : ""}>إجباري / عائد عالي</option>
          <option value="warn" ${state.questPriorityFilter === "warn" ? "selected" : ""}>مهمات فيها تحذير خاص</option>
          <option value="opt" ${state.questPriorityFilter === "opt" ? "selected" : ""}>اختياري / بديل</option>
        </select>
        <select id="questStatusSelect">
          <option value="all" ${state.questStatusFilter === "all" ? "selected" : ""}>الكل (اللي خلص واللي لسه)</option>
          <option value="todo" ${state.questStatusFilter === "todo" ? "selected" : ""}>لسه متعملتش</option>
          <option value="done" ${state.questStatusFilter === "done" ? "selected" : ""}>اللي خلصت فقط ✓</option>
        </select>
      </div>

      <div id="questsListContainer">
        ${renderQuestsListHtml()}
      </div>

      <div class="panel-box" style="margin-top:20px;">
        <h3>🎖️ جدول تبديلات الرقيب Charlie (찰리중사 — 25 Etc مقابل سكرولات و Ores في Orbis)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>أداة الوحش (100 حبة = أفضل سعر؟ احسب!)</th>
                <th>السكرول المستهدف</th>
                <th>المنطقة</th>
                <th>نصيحة 2.0</th>
              </tr>
            </thead>
            <tbody>
              ${CHARLIE_TABLE.map(
                (r) => `
                <tr>
                  <td><strong>${esc(r.item)}</strong></td>
                  <td><span class="kr-tag">${esc(r.targetScroll)}</span></td>
                  <td>${esc(r.region)}</td>
                  <td>${esc(r.note)}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-box">
        <h3>🌟 ملخص نقاط الشهرة (Fame) حسب كل قارة</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>القارة / المنطقة</th>
                <th>إجمالي Fame</th>
                <th>أهم الكويستات</th>
              </tr>
            </thead>
            <tbody>
              ${FAME_SUMMARY.map(
                (r) => `
                <tr>
                  <td><strong>${esc(r.region)}</strong></td>
                  <td class="mono" style="color:var(--gold);font-weight:800;">${esc(r.total)}</td>
                  <td>${esc(r.highlights)}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>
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
    const baseDex = Math.max(0, parseInt(document.getElementById("calcBaseDex")?.value || "40", 10) || 0);
    const gearDex = Math.max(0, parseInt(document.getElementById("calcGearDex")?.value || "20", 10) || 0);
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
      advice = `✅ تمام جداً! معاك زيادة <strong style="color:var(--emerald);">+${diff} DEX</strong> فوق شرط السلاح. تقدر تحط أي نقط جديدة في LUK (أو تقلل Base DEX لو هتعمل Gear أقوى).`;
    } else {
      const missing = Math.abs(diff);
      const saunaNote = missing <= 10 ? " (تقدر تعوّضه فوراً بـ Blue/Red Sauna Robe 10x DEX 100% بـ 350k عند Tulkas!)" : ` (محتاج ${missing} نقطة من Base DEX أو Gear زي Sauna +10 و ZHelm +15 وغيرها).`;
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
        </div>
      </div>

      <div class="panel-box">
        <h3>👥 بونص الـ Party EXP في MapleLand 2.0</h3>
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
        <h3>🚨 مصائد امتحان التحول التالت TOP 7 (عشان متخسرش Dark Crystal!)</h3>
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

  function switchView(viewName) {
    state.view = viewName;
    saveUiState();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });

    if (viewName === "stages") {
      renderStageStepper();
      renderStageCard();
    } else if (viewName === "travel") {
      renderTravelAtlasView();
    } else if (viewName === "gear") {
      renderGearView();
    } else if (viewName === "quests") {
      renderQuestsView();
    } else if (viewName === "tools") {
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

    let foundIdx = STAGES.findIndex((st) => lvl >= st.minLevel && lvl < st.maxLevel);
    if (foundIdx < 0) {
      foundIdx = STAGES.findIndex((st) => lvl >= st.minLevel && lvl <= st.maxLevel);
    }
    state.stageIdx = foundIdx >= 0 ? foundIdx : STAGES.length - 1;
    switchView("stages");
    document.getElementById("stageStepper")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function openLightbox(src, title, caption) {
    const modal = document.getElementById("lightboxModal");
    const img = document.getElementById("lightboxImg");
    const ttl = document.getElementById("lightboxTitle");
    const cap = document.getElementById("lightboxCaption");
    if (!modal || !img) return;
    img.src = src;
    img.alt = caption || title || "";
    if (ttl) ttl.textContent = title || "معاينة الخريطة";
    if (cap) cap.textContent = caption || "";
    modal.hidden = false;
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    if (modal) modal.hidden = true;
  }

  function refreshQuestsList() {
    const el = document.getElementById("questsListContainer");
    if (el) el.innerHTML = renderQuestsListHtml();
  }

  function wireEvents() {
    // Top Navigation
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Level Jump
    document.getElementById("levelJumpBtn")?.addEventListener("click", jumpToLevel);
    document.getElementById("levelJumpInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") jumpToLevel();
    });

    // Lightbox close triggers
    document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Delegated clicks across dynamic content
    document.addEventListener("click", (e) => {
      const stageBtn = e.target.closest(".stage-step-btn");
      if (stageBtn) {
        state.stageIdx = Number(stageBtn.dataset.stageIdx) || 0;
        saveUiState();
        renderStageStepper();
        renderStageCard();
        return;
      }

      const subtabBtn = e.target.closest(".subtab-btn[data-subtab]");
      if (subtabBtn) {
        state.subtab = subtabBtn.dataset.subtab;
        saveUiState();
        renderStageCard();
        return;
      }

      if (e.target.closest("#prevStageBtn") && state.stageIdx > 0) {
        state.stageIdx -= 1;
        saveUiState();
        renderStageStepper();
        renderStageCard();
        document.getElementById("stageStepper")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      if (e.target.closest("#nextStageBtn") && state.stageIdx < STAGES.length - 1) {
        state.stageIdx += 1;
        saveUiState();
        renderStageStepper();
        renderStageCard();
        document.getElementById("stageStepper")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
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

      if (e.target.closest("#resetQuestsBtn")) {
        state.doneQuests.clear();
        saveQuests();
        updateQuestProgressPill();
        renderStageStepper();
        renderQuestsView();
        return;
      }

      const zoomFig = e.target.closest(".zoomable-figure");
      if (zoomFig) {
        const src = zoomFig.dataset.src || zoomFig.querySelector("img")?.getAttribute("src");
        if (src) {
          openLightbox(src, zoomFig.dataset.title, zoomFig.dataset.caption);
        }
      }
    });

    // Delegated change/input events for checkboxes, filters & calculators
    document.addEventListener("change", (e) => {
      if (e.target.classList.contains("quest-checkbox")) {
        const id = e.target.dataset.questId;
        if (e.target.checked) state.doneQuests.add(id);
        else state.doneQuests.delete(id);
        saveQuests();
        updateQuestProgressPill();
        renderStageStepper();
        const card = e.target.closest(".quest-card");
        if (card) card.classList.toggle("completed", e.target.checked);
        const summaryTitle = document.getElementById("questViewSummaryTitle");
        if (summaryTitle) {
          summaryTitle.textContent = `📜 متابع مهمات الـ Night Lord (تم إنجاز ${state.doneQuests.size} من أصل ${QUESTS.length} مهمة)`;
        }
        return;
      }

      if (e.target.id === "questStageSelect") {
        state.questStageFilter = e.target.value;
        refreshQuestsList();
      } else if (e.target.id === "questPrioritySelect") {
        state.questPriorityFilter = e.target.value;
        refreshQuestsList();
      } else if (e.target.id === "questStatusSelect") {
        state.questStatusFilter = e.target.value;
        refreshQuestsList();
      } else if (e.target.id === "quizCategorySelect") {
        state.quizCategory = e.target.value;
        const tbody = document.getElementById("quizTableBody");
        const countEl = document.getElementById("quizCountText");
        const items = filterQuizItems();
        if (tbody) tbody.innerHTML = renderQuizRowsHtml(items);
        if (countEl) countEl.textContent = `عرض ${items.length} من أصل ${(TOOLS_DATA.quiz60 || []).length} سؤال`;
      } else if (["calcTargetClaw", "calcMwToggle"].includes(e.target.id)) {
        updateDexCalc();
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "travelSearchInput") {
        state.travelQuery = e.target.value;
        const el = document.getElementById("travelResultsContainer");
        if (el) el.innerHTML = renderTravelResultsHtml();
      } else if (e.target.id === "gearDropSearchInput") {
        state.gearDropQuery = e.target.value;
        const el = document.getElementById("gearDropTableBody");
        if (el) el.innerHTML = renderGearDropRowsHtml();
      } else if (e.target.id === "questSearchInput") {
        state.questQuery = e.target.value;
        const el = document.getElementById("questsListContainer");
        if (el) el.innerHTML = renderQuestsListHtml();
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
    updateQuestProgressPill();
    wireEvents();
    switchView(state.view);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
