/* ==========================================================================
   CYBER-MED UI v2.0 // MOTOR DEL HUB PRINCIPAL (EGEL PLUS QFB)
   Ligero, 100% offline (file://), lee progreso en vivo desde localStorage
   ========================================================================== */
(function (global) {
  'use strict';

  const THEME_KEY = 'cybermed_theme';
  const HUB_STATE_KEY = 'cybermed_hub_state';

  const pad2 = (n) => String(n).padStart(2, '0');

  function normalize(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeGet(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, val);
    } catch (_) {
      /* Silencioso en contextos sin storage */
    }
  }

  function readCourseProgress(courseId) {
    if (!courseId) return null;
    const key = `cybermed_course_${normalize(courseId).replace(/\s+/g, '_')}`;
    const raw = safeGet(key);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return {
        bestScore: parsed.bestScore || null,
        missedCount: Array.isArray(parsed.missedBank) ? parsed.missedBank.length : 0
      };
    } catch (_) {
      return null;
    }
  }

  let DATA = null;
  const state = {
    theme: 'light',
    activeTab: 'resumen', // 'resumen' | 'AREA-01' | 'AREA-02' | 'AREA-03'
    scopeFilter: 'ALL',   // 'ALL' | 'egel' | 'extra'
    search: ''
  };

  function resolveHashTab() {
    const rawHash = String(global.location?.hash || '').replace(/^#/, '').trim();
    if (!rawHash) return null;
    if (rawHash.toLowerCase() === 'resumen') return 'resumen';
    const upper = rawHash.toUpperCase();
    if (['AREA-01', 'AREA-02', 'AREA-03'].includes(upper)) return upper;
    return null;
  }

  function loadHubState() {
    const savedTheme = safeGet(THEME_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;

    const raw = safeGet(HUB_STATE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (['resumen', 'AREA-01', 'AREA-02', 'AREA-03'].includes(parsed.activeTab)) {
          state.activeTab = parsed.activeTab;
        }
        if (['ALL', 'egel', 'extra'].includes(parsed.scopeFilter)) {
          state.scopeFilter = parsed.scopeFilter;
        }
      } catch (_) {}
    }

    const hashTab = resolveHashTab();
    if (hashTab) state.activeTab = hashTab;
  }

  function selectHubTab(tabId, { scrollTop = false } = {}) {
    if (!['resumen', 'AREA-01', 'AREA-02', 'AREA-03'].includes(tabId)) return;
    state.activeTab = tabId;
    saveHubState();
    try {
      if (global.history && typeof global.history.replaceState === 'function') {
        global.history.replaceState(null, '', `#${tabId}`);
      }
    } catch (_) {}
    renderHub();
    if (scrollTop) global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function saveHubState() {
    safeSet(THEME_KEY, state.theme);
    safeSet(HUB_STATE_KEY, JSON.stringify({
      activeTab: state.activeTab,
      scopeFilter: state.scopeFilter
    }));
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeToggleIcon');
    const label = document.getElementById('themeToggleLabel');
    if (icon && label) {
      if (state.theme === 'light') {
        icon.textContent = '🌙';
        label.textContent = 'CAMBIAR A TEMA OSCURO';
      } else {
        icon.textContent = '☀️';
        label.textContent = 'CAMBIAR A TEMA CLARO';
      }
    }
    saveHubState();
  }

  function getAreaMetrics(area) {
    const subjects = area.subjects || [];
    const egelSubs = subjects.filter((s) => s.type === 'egel');
    const extraSubs = subjects.filter((s) => s.type === 'extra');
    const readySubs = subjects.filter((s) => s.status === 'ready');

    let scoreSum = 0;
    let scoreCount = 0;
    let totalMissed = 0;

    subjects.forEach((s) => {
      const p = readCourseProgress(s.courseId);
      if (p?.bestScore && Number.isFinite(p.bestScore.pct)) {
        scoreSum += p.bestScore.pct;
        scoreCount++;
      }
      if (p?.missedCount) totalMissed += p.missedCount;
    });

    const avgPct = scoreCount ? Math.round(scoreSum / scoreCount) : 0;
    return {
      total: subjects.length,
      egelCount: egelSubs.length,
      extraCount: extraSubs.length,
      readyCount: readySubs.length,
      avgPct,
      scoredCount: scoreCount,
      totalMissed
    };
  }

  function buildChassis() {
    const root = document.getElementById('cybermedHub');
    const meta = DATA.meta;
    const allSubjects = DATA.areas.flatMap((a) => a.subjects || []);
    const readyTotal = allSubjects.filter((s) => s.status === 'ready').length;
    const totalCount = allSubjects.length;

    const tabs = [
      { id: 'resumen', label: 'RESUMEN GENERAL' },
      ...DATA.areas.map((a) => ({ id: a.id, label: a.shortTab || a.code }))
    ];

    const tabsHtml = tabs.map((t) => `
      <button type="button" class="hud-tab" data-hub-tab="${escapeHtml(t.id)}" role="tab">
        ${escapeHtml(t.label)}
      </button>
    `).join('');

    root.innerHTML = `
      <!-- ZONA 1: CABECERA GLOBAL -->
      <header class="hud-header">
        <div class="hud-container hud-header-row">
          <div class="hud-brand">
            <div class="hud-logo" aria-label="Iniciales QFB">${escapeHtml(meta.initials || 'QFB')}</div>
            <div>
              <div class="hud-brand-top">
                <h1 class="hud-title hud-brand-title">
                  ${escapeHtml(meta.title)}
                  <span class="hud-area-accent">${escapeHtml(meta.accentTitle)}</span>
                </h1>
                <span class="hud-badge-modules">${pad2(readyTotal)} / ${pad2(totalCount)} ACTIVAS</span>
              </div>
              <p class="hud-brand-sub">${escapeHtml(meta.subtitle)}</p>
            </div>
          </div>

          <div class="hud-header-actions">
            <button type="button" id="themeToggle" class="hud-btn" aria-label="Cambiar tema">
              <span id="themeToggleIcon" aria-hidden="true">🌙</span>
              <span id="themeToggleLabel">CAMBIAR A TEMA OSCURO</span>
            </button>
          </div>
        </div>
      </header>

      <!-- ZONA 2: NAVEGACIÓN PRINCIPAL -->
      <nav class="hud-nav" aria-label="Navegación de áreas EGEL">
        <div class="hud-container hud-nav-row">
          <span class="hud-key" id="keyStart">1</span>
          <div class="hud-tabs" id="hubTabs" role="tablist">${tabsHtml}</div>
          <span class="hud-key" id="keyEnd">${tabs.length}</span>
        </div>
      </nav>

      <!-- CONTENIDO PRINCIPAL -->
      <main class="hud-container hud-main">
        <!-- ZONA 3: BARRA DE ESTADO, BUSCADOR Y FILTRO DE ALCANCE -->
        <div class="hub-toolbar">
          <div class="hud-status-left">
            <span class="accent-text" style="font-weight:700;">EGEL PLUS QFB // 140 REACTIVOS</span>
            <span class="hud-status-sep">|</span>
            <span>VISTA: <span id="hubStatusTab" class="coral-text" style="font-weight:700;">RESUMEN GENERAL</span></span>
          </div>

          <div class="hub-controls-right">
            <label class="hub-search-wrap" aria-label="Buscar materia">
              <span class="accent-text">⌕</span>
              <input type="search" id="hubSearch" class="hub-search-input" placeholder="Buscar materia..." value="${escapeHtml(state.search)}" />
            </label>

            <div class="lab-toolbar" role="group" aria-label="Filtrar alcance de materias">
              <button type="button" class="hud-btn hud-btn-sm" data-scope="ALL">TODAS</button>
              <button type="button" class="hud-btn hud-btn-sm" data-scope="egel">SOLO EGEL</button>
              <button type="button" class="hud-btn hud-btn-sm" data-scope="extra">CONTENIDO EXTRA</button>
            </div>
          </div>
        </div>

        <!-- ZONA 4: ESCENARIO DEL HUB -->
        <section id="hubStage" class="section-stage" aria-live="polite"></section>
      </main>
    `;

    bindEvents(tabs);
  }

  function renderSubjectCard(sub, area, idx = 0) {
    const isReady = sub.status === 'ready';
    const isExtra = sub.type === 'extra';
    const progress = readCourseProgress(sub.courseId);
    const pillCls = isExtra ? 'extra' : 'egel';
    const pillText = isExtra ? 'EXTRA' : 'EGEL';
    const slotCode = `${isExtra ? 'EXT' : 'MAT'}.${pad2(idx + 1)}`;

    let footLeft = isReady
      ? '<span class="hub-sub-status is-ready">● ABRIR PLATAFORMA →</span>'
      : '<span class="hub-sub-status is-pending">◇ EN PREPARACIÓN</span>';

    let footRight = '';
    if (progress?.bestScore) {
      footRight += `<span class="hub-stat-ok">BENCH ${progress.bestScore.pct}%</span>`;
    }
    if (progress?.missedCount > 0) {
      footRight += `${footRight ? ' · ' : ''}<span class="hub-stat-warn">⚑ ${progress.missedCount}</span>`;
    }
    if (!footRight) {
      footRight = `<span class="caption-text">${escapeHtml(area.folder)}/</span>`;
    }

    const stateCls = isReady ? 'is-ready' : 'is-pending';
    const typeCls = isExtra ? 'is-extra' : 'is-egel';

    const innerHtml = `
      <div class="hub-sub-spine" aria-hidden="true">
        <span class="hub-spine-slot"></span>
        <span class="hub-spine-label">${escapeHtml(sub.initials)}·${pad2(idx + 1)}</span>
      </div>
      <div class="hub-sub-panel">
        <div class="hub-sub-bar">
          <span class="hub-sub-code">${escapeHtml(slotCode)} // ${escapeHtml(area.code)}</span>
          <div class="hub-sub-bar-right">
            <span class="hub-pill ${pillCls}">${pillText}</span>
            <span class="hub-sub-corner-tri" aria-hidden="true"></span>
          </div>
        </div>
        <div class="hub-sub-body">
          <div class="hub-sub-id">
            <div class="hub-sub-logo">${escapeHtml(sub.initials)}</div>
            <div class="hub-sub-titles">
              <div class="hub-sub-name">${escapeHtml(sub.name)}</div>
              <div class="hub-sub-folder">${escapeHtml(area.folder)}/${escapeHtml(sub.courseId)}/</div>
            </div>
          </div>
          <p class="lab-caption hub-sub-note">${escapeHtml(sub.note || '')}</p>
        </div>
        <div class="hub-sub-foot">
          <span>${footLeft}</span>
          <span>${footRight}</span>
        </div>
      </div>
    `;

    const cardHtml = isReady
      ? `<a class="hub-subject-card ${stateCls} ${typeCls}" href="${escapeHtml(sub.url)}">${innerHtml}</a>`
      : `<div class="hub-subject-card ${stateCls} ${typeCls}" title="Duplica plantilla/ dentro de ${escapeHtml(area.folder)}/${escapeHtml(sub.courseId)}/ y cámbiala a status: 'ready' en hub-data.js">${innerHtml}</div>`;

    return `<div class="hub-subject-slot ${stateCls} ${typeCls}">${cardHtml}</div>`;
  }

  function renderAreaCatalog(area) {
    const q = normalize(state.search);
    const matches = (sub) => {
      if (state.scopeFilter !== 'ALL' && sub.type !== state.scopeFilter) return false;
      if (!q) return true;
      return normalize(`${sub.name} ${sub.note || ''} ${sub.initials} ${area.code}`).includes(q);
    };

    const egelList = (area.subjects || []).filter((s) => s.type === 'egel' && matches(s));
    const extraList = (area.subjects || []).filter((s) => s.type === 'extra' && matches(s));

    if (egelList.length === 0 && extraList.length === 0) return '';

    const egelBlock = egelList.length > 0 ? `
      <div class="hub-block-section">
        <div class="hub-block-head">
          <span class="hub-block-title">
            <span class="accent-text">${escapeHtml(area.code)} //</span>
            <span>MATERIAS ESENCIALES EGEL</span>
          </span>
          <span class="caption-text font-hud" style="font-size:0.7rem;">${egelList.length} MATERIAS · ${area.reactivos} REACTIVOS</span>
        </div>
        <div class="hub-subject-grid">
          ${egelList.map((s, i) => renderSubjectCard(s, area, i)).join('')}
        </div>
      </div>
    ` : '';

    const extraBlock = extraList.length > 0 ? `
      <div class="hub-block-section">
        <div class="hub-block-head">
          <span class="hub-block-title">
            <span class="hub-pill extra">CONTENIDO EXTRA</span>
            <span>${escapeHtml(area.code)} // SEMESTRE Y REFUERZO</span>
          </span>
          <span class="caption-text font-hud" style="font-size:0.7rem;">${extraList.length} MATERIAS COMPLEMENTARIAS</span>
        </div>
        <div class="hub-subject-grid">
          ${extraList.map((s, i) => renderSubjectCard(s, area, i)).join('')}
        </div>
      </div>
    ` : '';

    const hasReadyInArea = (area.subjects || []).some((s) => s.status === 'ready');

    return `
      <div class="hud-card hud-card-stack">
        <div class="hud-section-head">
          <div class="hud-head-left">
            <div class="hud-badge-row">
              <span class="hud-badge">${escapeHtml(area.code)} // ${area.reactivos} REACTIVOS</span>
              <span class="hud-badge hud-badge-muted">CARPETA: ${escapeHtml(area.folder)}/</span>
            </div>
            <h2 class="hud-title hud-title-module">${escapeHtml(area.title)}</h2>
            <div class="area-criteria" style="border-top:none;margin-top:0.2rem;padding-top:0;">
              <div><strong style="color:var(--text-title);">Satisfactorio:</strong> ${escapeHtml(area.satisfactorio)}</div>
              <div><strong style="color:var(--text-title);">Sobresaliente:</strong> ${escapeHtml(area.sobresaliente)}</div>
            </div>
          </div>
          ${!hasReadyInArea && DATA.meta.templateUrl ? `<a class="hud-btn hud-btn-sm" href="${escapeHtml(DATA.meta.templateUrl)}?area=${encodeURIComponent(area.id)}" style="text-decoration:none;flex-shrink:0;" title="Abrir plantilla demo adaptada a ${escapeHtml(area.code)}">PLANTILLA DEMO ${escapeHtml(area.code)} ↗</a>` : ''}
        </div>

        ${egelBlock}
        ${extraBlock}
      </div>
    `;
  }

  function renderHub() {
    document.querySelectorAll('#hubTabs .hud-tab').forEach((tab) => {
      const isAct = tab.dataset.hubTab === state.activeTab;
      tab.classList.toggle('active', isAct);
      tab.setAttribute('aria-selected', isAct ? 'true' : 'false');
      if (isAct) {
        const statusEl = document.getElementById('hubStatusTab');
        if (statusEl) statusEl.textContent = tab.textContent.trim();
      }
    });

    document.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.scope === state.scopeFilter);
    });

    const stage = document.getElementById('hubStage');
    stage.classList.remove('section-stage');
    void stage.offsetWidth;
    stage.classList.add('section-stage');

    if (state.activeTab === 'resumen') {
      const allSubs = DATA.areas.flatMap((a) => a.subjects || []);
      const egelCount = allSubs.filter((s) => s.type === 'egel').length;
      const extraCount = allSubs.filter((s) => s.type === 'extra').length;
      const readyTotal = allSubs.filter((s) => s.status === 'ready').length;

      let globalScoreSum = 0;
      let globalScoreCount = 0;
      allSubs.forEach((s) => {
        const p = readCourseProgress(s.courseId);
        if (p?.bestScore && Number.isFinite(p.bestScore.pct)) {
          globalScoreSum += p.bestScore.pct;
          globalScoreCount++;
        }
      });
      const globalAvgPct = globalScoreCount ? Math.round(globalScoreSum / globalScoreCount) : 0;

      const tplProgress = readCourseProgress(DATA.meta.templateCourseId);
      const tplLabel = tplProgress?.bestScore
        ? `${tplProgress.bestScore.pct}% (${tplProgress.bestScore.score}/${tplProgress.bestScore.total})`
        : '3 ÁREAS · DEMO';

      const thirdMetricHtml = readyTotal === 0 && DATA.meta.templateUrl
        ? `
          <a class="hud-inner-card cover-metric-row" href="${escapeHtml(DATA.meta.templateUrl)}" style="text-decoration:none;border-color:var(--accent);">
            <span class="caption-text">PLANTILLA DEMO</span>
            <span class="accent-text" style="font-weight:700;">${escapeHtml(tplLabel)} →</span>
          </a>
        `
        : `
          <div class="hud-inner-card cover-metric-row">
            <span class="caption-text">${globalScoreCount ? 'PROM. BENCHMARK' : 'PROGRESO GLOBAL'}</span>
            <span class="accent-text" style="font-weight:700;">${globalScoreCount ? `${globalAvgPct}% · ` : ''}${pad2(readyTotal)} / ${pad2(allSubs.length)} ACTIVAS</span>
          </div>
        `;

      const areaOverviewHtml = DATA.areas.map((a) => {
        const m = getAreaMetrics(a);
        return `
          <button type="button" class="hud-inner-card hub-area-card" data-open-area="${escapeHtml(a.id)}">
            <div>
              <div class="area-card-head">
                <span class="accent-text">${escapeHtml(a.code)} // ${a.reactivos} REACTIVOS</span>
                <span class="caption-text">${escapeHtml(a.folder)}/</span>
              </div>
              <h3 class="hud-title hud-title-md" style="margin-top:0.35rem;">${escapeHtml(a.title)}</h3>
              <p class="lab-caption" style="margin-top:0.35rem;">${escapeHtml(a.summary)}</p>
            </div>

            <div class="hub-area-footer">
              <div class="bench-row" style="font-size:0.69rem;">
                <span class="caption-text">${m.egelCount} EGEL · ${m.extraCount} EXTRA</span>
                <span class="accent-text" style="font-weight:700;">${m.readyCount}/${m.total} ACTIVAS</span>
              </div>
              <div class="hud-meter-track" style="height:5px;">
                <div class="hud-meter-fill" style="width:${m.total ? Math.round((m.readyCount / m.total) * 100) : 0}%;"></div>
              </div>
              <div class="bench-row" style="font-size:0.68rem;">
                <span class="caption-text">${m.scoredCount ? `PROM. BENCH: ${m.avgPct}%` : 'EXPLORAR ÁREA →'}</span>
                ${m.totalMissed ? `<span class="hub-stat-warn">⚑ ${m.totalMissed} FALLADAS</span>` : '<span class="accent-text">VER MATERIAS →</span>'}
              </div>
            </div>
          </button>
        `;
      }).join('');

      const filteredCatalogs = DATA.areas.map(renderAreaCatalog).filter(Boolean).join('');

      stage.innerHTML = `
        <div class="hud-card-stack">
          <div class="hud-card hud-card-stack">
            <div class="hud-section-head">
              <div class="hud-head-left">
                <span class="hud-badge">EGEL PLUS QFB // CENTRO DE CONTROL</span>
                <h2 class="hud-title hud-title-xl">${escapeHtml(DATA.meta.title)} · ${escapeHtml(DATA.meta.accentTitle)}</h2>
                <p class="body-text" style="max-width:46rem;">${DATA.meta.description}</p>
              </div>
              <div class="cover-metrics">
                <div class="hud-inner-card cover-metric-row">
                  <span class="caption-text">ESENCIALES EGEL</span>
                  <span class="accent-text" style="font-weight:700;">${pad2(egelCount)} MATERIAS</span>
                </div>
                <div class="hud-inner-card cover-metric-row">
                  <span class="caption-text">CONTENIDO EXTRA</span>
                  <span class="accent-text" style="font-weight:700;">${pad2(extraCount)} MATERIAS</span>
                </div>
                ${thirdMetricHtml}
              </div>
            </div>

            <div class="grid-3">${areaOverviewHtml}</div>
          </div>

          ${filteredCatalogs || '<div class="hud-card"><p class="body-text">No se encontraron materias que coincidan con tu búsqueda o filtro.</p></div>'}
        </div>
      `;

      stage.querySelectorAll('[data-open-area]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectHubTab(btn.dataset.openArea, { scrollTop: true });
        });
      });
      return;
    }

    const area = DATA.areas.find((a) => a.id === state.activeTab) || DATA.areas[0];
    const html = renderAreaCatalog(area);
    stage.innerHTML = html || `
      <div class="hud-card">
        <p class="body-text">No hay materias en <strong>${escapeHtml(area.code)}</strong> que coincidan con tu búsqueda o filtro actual.</p>
      </div>
    `;
  }

  function bindEvents(tabs) {
    document.getElementById('themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    document.querySelectorAll('#hubTabs .hud-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        selectHubTab(tab.dataset.hubTab);
      });
    });

    document.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scopeFilter = btn.dataset.scope;
        saveHubState();
        renderHub();
      });
    });

    const searchInput = document.getElementById('hubSearch');
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderHub();
    });

    window.addEventListener('hashchange', () => {
      const hashTab = resolveHashTab();
      if (hashTab && hashTab !== state.activeTab) {
        state.activeTab = hashTab;
        saveHubState();
        renderHub();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (!e.ctrlKey && !e.altKey && !e.metaKey) {
        const idx = parseInt(e.key, 10) - 1;
        if (!Number.isNaN(idx) && idx >= 0 && idx < tabs.length) {
          selectHubTab(tabs[idx].id);
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    DATA = global.HUB_DATA;
    if (!DATA) return;
    loadHubState();
    buildChassis();
    applyTheme(state.theme);
    renderHub();
  });
})(window);
