/* ==========================================================================
   CYBER-MED UI v2.0 // MOTOR MODULAR EGEL PLUS QFB
   Compatible con doble clic local (file://) — sin bundler ni ES Modules
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---------- MATRIZ OFICIAL EGEL PLUS QFB (3 ÁREAS) ---------- */
  const EGEL_AREAS = {
    'AREA-01': {
      code: 'ÁREA-01',
      reactivos: 50,
      title: 'Análisis de Muestras Clínicas',
      fullTitle: 'ÁREA-01 // ANÁLISIS DE MUESTRAS CLÍNICAS',
      summary: 'Química analítica, bioquímica clínica, hematología, parasitología, uroanálisis, bacteriología, inmunología, banco de sangre, biología molecular y calidad.',
      satisfactorio: 'Etapas preanalítica, analítica y postanalítica; control/aseguramiento de calidad, residuos (RPBI) e infraestructura normativa.',
      sobresaliente: 'Correlación fisiopatológica, notificaciones sanitarias, criterios de banco de sangre, biología molecular diagnóstica y validación de métodos.'
    },
    'AREA-02': {
      code: 'ÁREA-02',
      reactivos: 50,
      title: 'Desarrollo y Fabricación Farmacéutica',
      fullTitle: 'ÁREA-02 // DESARROLLO Y FABRICACIÓN DE PRODUCTOS FARMACÉUTICOS',
      summary: 'Química orgánica y farmacéutica, análisis instrumental, biofarmacia, farmacocinética, farmacología, toxicología, tecnología farmacéutica y bioprocesos.',
      satisfactorio: 'Obtención y caracterización de principios activos, preformulación/formulación, operaciones unitarias, pruebas farmacopeicas, estabilidad e intercambiabilidad.',
      sobresaliente: 'Técnicas analíticas avanzadas (RMN, IR, masas, AA, cristalografía), actividad biológica y SAR, interacciones fármaco-excipiente-empaque, validación y gestión de OOS.'
    },
    'AREA-03': {
      code: 'ÁREA-03',
      reactivos: 40,
      title: 'Servicios Farmacéuticos Asistenciales',
      fullTitle: 'ÁREA-03 // SERVICIOS FARMACÉUTICOS ASISTENCIALES',
      summary: 'Farmacología clínica, farmacoterapia, farmacovigilancia, farmacoepidemiología, biofarmacia, dispensación/mezclas estériles, legislación y farmacoeconomía.',
      satisfactorio: 'Protocolos de atención farmacéutica, asesoría y monitoreo, farmacovigilancia, gestión de insumos, elaboración/dispensación magistral, parenteral y dosis unitaria.',
      sobresaliente: 'Seguimiento farmacoterapéutico integral (fisiopatología, genética, interacciones, RAM y contraindicaciones), verificación de dosis unitarias y farmacoeconomía.'
    }
  };

  /* ---------- UTILIDADES ---------- */
  const pad2 = (n) => String(n).padStart(2, '0');

  function normalizeKey(str) {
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

  function safeStorageGet(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, value);
    } catch (_) {
      /* Silencioso si el navegador bloquea storage en file:// */
    }
  }

  function levelBadgeHtml(level) {
    if (!level) return '';
    const norm = normalizeKey(level);
    let cls = 'satisfactorio';
    if (norm.includes('sobresaliente')) cls = 'sobresaliente';
    else if (norm.includes('critica') || norm.includes('crítica')) cls = 'critica';
    return `<span class="egel-level ${cls}">${escapeHtml(level)}</span>`;
  }

  /* ---------- REGISTRO EXTENSIBLE DE ARQUITECTURAS (SECCIONES 4 & 4.1) ---------- */
  const RENDERERS = Object.create(null);

  function registerRenderer(name, fn) {
    if (typeof name === 'string' && typeof fn === 'function') {
      RENDERERS[name] = fn;
    }
  }

  /* ---------- ESTADO Y REFERENCIAS DEL MOTOR ---------- */
  let COURSE = null;
  let GLOSSARY_INDEX = new Map();
  let STORAGE_KEY = 'cybermed_course_default';
  const THEME_KEY = 'cybermed_theme';

  const state = {
    theme: 'light',
    activeSection: 'portada',
    moduleIdx: 0,
    topicIdx: 0,
    slideIdx: 0,
    hintsOn: true,
    compactOn: false,
    labModuleIdx: 0,
    labTechIdx: 0,
    labFilter: 'none',
    labZoom: false,
    labRefValuesOn: true,
    caseModuleIdx: 0,
    caseIdx: 0,
    casePivotOn: true,
    caseGoldOn: false,
    normModuleIdx: 0,
    normItemIdx: 0,
    normPdfOpen: false,
    normPdfPage: 1,
    normFilter: 'ALL',
    quizModuleIdx: 0,
    quizMode: 'study',
    quizLevelFilter: 'ALL',
    quizDeck: [],
    quizIdx: 0,
    quizAnswers: {},
    quizFlags: {},
    quizStruck: {},
    quizFinished: false,
    quizReviewing: false,
    quizSeconds: 0,
    missedBank: [],
    bestScore: null
  };

  let popoverPinned = false;
  let popoverHideTimer = null;
  let activeTriggerEl = null;
  let quizTimerId = null;

  /* ---------- PERSISTENCIA LOCALSTORAGE ---------- */
  function loadPersistedState() {
    const savedTheme = safeStorageGet(THEME_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      state.theme = savedTheme;
    } else if (COURSE?.meta?.defaultTheme === 'dark') {
      state.theme = 'dark';
    }

    const raw = safeStorageGet(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed.activeSection && COURSE.sections.some((s) => s.id === parsed.activeSection)) {
        state.activeSection = parsed.activeSection;
      }
      if (Number.isInteger(parsed.moduleIdx)) state.moduleIdx = parsed.moduleIdx;
      if (Number.isInteger(parsed.topicIdx)) state.topicIdx = parsed.topicIdx;
      if (Number.isInteger(parsed.slideIdx)) state.slideIdx = parsed.slideIdx;
      if (Number.isInteger(parsed.labModuleIdx)) state.labModuleIdx = parsed.labModuleIdx;
      if (Number.isInteger(parsed.labTechIdx)) state.labTechIdx = parsed.labTechIdx;
      if (typeof parsed.labRefValuesOn === 'boolean') state.labRefValuesOn = parsed.labRefValuesOn;
      if (Number.isInteger(parsed.caseModuleIdx)) state.caseModuleIdx = parsed.caseModuleIdx;
      if (Number.isInteger(parsed.caseIdx)) state.caseIdx = parsed.caseIdx;
      if (typeof parsed.casePivotOn === 'boolean') state.casePivotOn = parsed.casePivotOn;
      if (Number.isInteger(parsed.normModuleIdx)) state.normModuleIdx = parsed.normModuleIdx;
      if (Number.isInteger(parsed.normItemIdx)) state.normItemIdx = parsed.normItemIdx;
      if (Number.isInteger(parsed.quizModuleIdx)) state.quizModuleIdx = parsed.quizModuleIdx;
      if (Array.isArray(parsed.missedBank)) state.missedBank = parsed.missedBank;
      if (typeof parsed.hintsOn === 'boolean') state.hintsOn = parsed.hintsOn;
      if (typeof parsed.compactOn === 'boolean') state.compactOn = parsed.compactOn;
      if (parsed.bestScore && typeof parsed.bestScore === 'object') {
        state.bestScore = parsed.bestScore;
      }
    } catch (_) {
      /* Ignorar JSON corrupto */
    }
    clampIndices();
  }

  function savePersistedState() {
    safeStorageSet(THEME_KEY, state.theme);
    const payload = {
      activeSection: state.activeSection,
      moduleIdx: state.moduleIdx,
      topicIdx: state.topicIdx,
      slideIdx: state.slideIdx,
      labModuleIdx: state.labModuleIdx,
      labTechIdx: state.labTechIdx,
      labRefValuesOn: state.labRefValuesOn,
      caseModuleIdx: state.caseModuleIdx,
      caseIdx: state.caseIdx,
      casePivotOn: state.casePivotOn,
      normModuleIdx: state.normModuleIdx,
      normItemIdx: state.normItemIdx,
      quizModuleIdx: state.quizModuleIdx,
      missedBank: state.missedBank,
      hintsOn: state.hintsOn,
      compactOn: state.compactOn,
      bestScore: state.bestScore
    };
    safeStorageSet(STORAGE_KEY, JSON.stringify(payload));
  }

  function clampIndices() {
    const mods = COURSE.modules || [];
    if (mods.length === 0) {
      state.moduleIdx = 0;
      state.topicIdx = 0;
      state.slideIdx = 0;
    } else {
      state.moduleIdx = Math.max(0, Math.min(state.moduleIdx, mods.length - 1));
      const topics = mods[state.moduleIdx].topics || [];
      state.topicIdx = topics.length ? Math.max(0, Math.min(state.topicIdx, topics.length - 1)) : 0;
      const slides = topics[state.topicIdx]?.slides || [];
      state.slideIdx = slides.length ? Math.max(0, Math.min(state.slideIdx, slides.length - 1)) : 0;
    }

    const labMods = COURSE.lab?.modules || [];
    if (labMods.length === 0) {
      state.labModuleIdx = 0;
      state.labTechIdx = 0;
    } else {
      state.labModuleIdx = Math.max(0, Math.min(state.labModuleIdx, labMods.length - 1));
      const techs = labMods[state.labModuleIdx].techniques || [];
      state.labTechIdx = techs.length ? Math.max(0, Math.min(state.labTechIdx, techs.length - 1)) : 0;
    }

    const caseMods = getCaseModules();
    if (caseMods.length === 0) {
      state.caseModuleIdx = 0;
      state.caseIdx = 0;
    } else {
      state.caseModuleIdx = Math.max(0, Math.min(state.caseModuleIdx, caseMods.length - 1));
      const items = caseMods[state.caseModuleIdx].items || [];
      state.caseIdx = items.length ? Math.max(0, Math.min(state.caseIdx, items.length - 1)) : 0;
    }

    const normMods = getNormModules();
    if (normMods.length === 0) {
      state.normModuleIdx = 0;
      state.normItemIdx = 0;
    } else {
      state.normModuleIdx = Math.max(0, Math.min(state.normModuleIdx, normMods.length - 1));
      const norms = normMods[state.normModuleIdx].norms || [];
      state.normItemIdx = norms.length ? Math.max(0, Math.min(state.normItemIdx, norms.length - 1)) : 0;
    }

    const qMods = getQuizModules();
    if (qMods.length === 0) {
      state.quizModuleIdx = -1;
    } else if (state.quizModuleIdx >= qMods.length) {
      state.quizModuleIdx = 0;
    }
  }

  function getQuizModules() {
    if (!COURSE) return [];
    if (Array.isArray(COURSE.quiz?.modules)) {
      return COURSE.quiz.modules.map((m, mIdx) => ({
        code: m.code || `MÓDULO-${pad2(mIdx + 1)}`,
        title: m.title || `NOMBRE DE MÓDULO ${pad2(mIdx + 1)}`,
        items: (m.items || []).map((q, qIdx) => ({
          ...q,
          id: q.id || `m${mIdx + 1}-q${qIdx + 1}`,
          modIdx: mIdx,
          modCode: m.code || `MÓDULO-${pad2(mIdx + 1)}`,
          modTitle: m.title || `MÓDULO ${pad2(mIdx + 1)}`
        }))
      }));
    }
    if (Array.isArray(COURSE.quiz)) {
      return [{
        code: 'MÓDULO-01',
        title: 'BANCO GENERAL',
        items: COURSE.quiz.map((q, qIdx) => ({
          ...q,
          id: q.id || `m1-q${qIdx + 1}`,
          modIdx: 0,
          modCode: 'MÓDULO-01',
          modTitle: 'BANCO GENERAL'
        }))
      }];
    }
    return [];
  }

  function getAllQuizItems() {
    return getQuizModules().flatMap((m) => m.items);
  }

  function formatTimer(sec) {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${pad2(mins)}:${pad2(rem)}`;
  }

  function stopQuizTimer() {
    if (quizTimerId) {
      clearInterval(quizTimerId);
      quizTimerId = null;
    }
  }

  function startQuizTimer() {
    stopQuizTimer();
    quizTimerId = setInterval(() => {
      const sec = getActiveSectionObj();
      if (sec.renderer !== 'simulador' || state.quizFinished || state.quizReviewing || state.quizDeck.length === 0) {
        stopQuizTimer();
        return;
      }
      state.quizSeconds++;
      const el = document.getElementById('quizTimerVal');
      if (el) el.textContent = formatTimer(state.quizSeconds);
    }, 1000);
  }

  function buildQuizDeck({ shuffle = false, resetSession = true } = {}) {
    const mods = getQuizModules();
    let pool = [];

    if (state.quizMode === 'missed') {
      const bankSet = new Set(state.missedBank);
      pool = getAllQuizItems().filter((q) => bankSet.has(q.id));
    } else if (state.quizModuleIdx === -1) {
      pool = getAllQuizItems();
    } else if (mods[state.quizModuleIdx]) {
      pool = [...mods[state.quizModuleIdx].items];
    }

    if (state.quizLevelFilter !== 'ALL') {
      pool = pool.filter((q) => normalizeKey(q.level || 'SATISFACTORIO') === normalizeKey(state.quizLevelFilter));
    }

    if (shuffle) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }

    state.quizDeck = pool;
    if (resetSession) {
      state.quizIdx = 0;
      state.quizAnswers = {};
      state.quizFlags = {};
      state.quizStruck = {};
      state.quizFinished = false;
      state.quizReviewing = false;
      state.quizSeconds = 0;
    } else if (state.quizIdx >= pool.length) {
      state.quizIdx = 0;
    }
  }

  function syncMissedBank(questionId, isCorrect) {
    const set = new Set(state.missedBank);
    if (isCorrect) set.delete(questionId);
    else set.add(questionId);
    state.missedBank = Array.from(set);
    savePersistedState();
  }

  function getNormModules() {
    if (!COURSE) return [];
    if (Array.isArray(COURSE.normativa?.modules)) return COURSE.normativa.modules;
    if (Array.isArray(COURSE.normativa?.items)) {
      return [{
        code: 'MÓDULO-01',
        title: COURSE.normativa.title || 'MARCO NORMATIVO',
        norms: COURSE.normativa.items.map((it, idx) => ({
          code: `NORMA-${pad2(idx + 1)}`,
          officialCode: it.code,
          title: it.code,
          level: it.level,
          objective: it.focus,
          clauses: []
        }))
      }];
    }
    return [];
  }

  function getCaseModules() {
    if (!COURSE) return [];
    if (Array.isArray(COURSE.cases?.modules)) return COURSE.cases.modules;
    if (Array.isArray(COURSE.cases)) {
      return [{ code: 'MÓDULO-01', title: COURSE.casesMeta?.title || 'CASOS CLÍNICOS', items: COURSE.cases }];
    }
    return [];
  }

  /* ---------- ÍNDICE DE GLOSARIO (.key-concept) ---------- */
  function buildGlossaryIndex() {
    GLOSSARY_INDEX = new Map();
    const raw = COURSE.glossary || {};
    Object.keys(raw).forEach((key) => {
      const entry = typeof raw[key] === 'string'
        ? { term: key, definition: raw[key] }
        : { term: raw[key].term || key, ...raw[key] };

      GLOSSARY_INDEX.set(normalizeKey(key), entry);
      if (entry.term) GLOSSARY_INDEX.set(normalizeKey(entry.term), entry);
      if (Array.isArray(entry.aliases)) {
        entry.aliases.forEach((alias) => {
          GLOSSARY_INDEX.set(normalizeKey(alias), entry);
        });
      }
    });
  }

  function lookupGlossary(el) {
    const explicit = el.getAttribute('data-term');
    if (explicit) {
      const hit = GLOSSARY_INDEX.get(normalizeKey(explicit));
      if (hit) return hit;
    }
    const textHit = GLOSSARY_INDEX.get(normalizeKey(el.textContent));
    if (textHit) return textHit;
    return {
      term: el.textContent.trim(),
      category: 'CONCEPTO CLAVE',
      definition: 'Agrega la entrada correspondiente en COURSE_DATA.glossary dentro de data.js para mostrar aquí su definición.'
    };
  }

  function lookupReference(el) {
    const rawId = el.getAttribute('data-ref') || el.textContent.replace(/[^0-9a-zA-Z_-]/g, '');
    const refs = COURSE.references || {};
    const entry = refs[rawId];
    if (!entry) {
      return {
        id: rawId || '?',
        type: 'REFERENCIA APA',
        citation: `Referencia [${rawId || '?'}] no registrada aún en COURSE_DATA.references (data.js).`
      };
    }
    if (typeof entry === 'string') {
      return { id: rawId, type: 'REFERENCIA APA', citation: entry };
    }
    return { id: rawId, type: entry.type || 'REFERENCIA APA', ...entry };
  }

  /* ---------- CONSTRUCCIÓN DEL CHASIS FIJO (SECCIONES 1, 2, 3) ---------- */
  function buildChassis() {
    const root = document.getElementById('cybermedApp');
    const meta = COURSE.meta;
    const area = EGEL_AREAS[meta.activeArea] || EGEL_AREAS['AREA-01'];
    const modCount = pad2((COURSE.modules || []).length);

    document.title = `${meta.name} — Cyber-Med UI // EGEL Plus QFB`;

    const tabsHtml = COURSE.sections.map((sec) => `
      <button type="button" class="hud-tab" data-target="${escapeHtml(sec.id)}" role="tab">
        ${escapeHtml(sec.navLabel || sec.label)}
      </button>
    `).join('');

    root.innerHTML = `
      <!-- SECCIÓN 1: CABECERA GLOBAL -->
      <header class="hud-header">
        <div class="hud-container hud-header-row">
          <div class="hud-brand">
            <div class="hud-logo" aria-label="Iniciales de la materia">${escapeHtml(meta.initials || 'NM')}</div>
            <div>
              <div class="hud-brand-top">
                <h1 class="hud-title hud-brand-title">
                  ${escapeHtml(meta.name)}
                  <span id="headerAreaAccent" class="hud-area-accent">${escapeHtml(area.code)}</span>
                </h1>
                <span class="hud-badge-modules">${modCount} MÓDULOS</span>
              </div>
              <p class="hud-brand-sub">${escapeHtml(meta.subtitle || 'PLATAFORMA DE ESTUDIO // QUÍMICO FARMACÉUTICO BIOTECNÓLOGO')}</p>
            </div>
          </div>

          <div class="hud-header-actions">
            ${meta.hubUrl ? `<a class="hud-btn hud-btn-sm" href="${escapeHtml(meta.hubUrl)}" style="text-decoration:none;" title="Volver a la Página Principal EGEL Plus QFB">← PÁGINA PRINCIPAL</a>` : ''}
            <button type="button" id="openBibBtn" class="hud-btn hud-btn-sm" title="Ver referencias APA 7 de la materia">
              APA [${Object.keys(COURSE.references || {}).length}]
            </button>
            <button type="button" id="themeToggle" class="hud-btn" aria-label="Cambiar tema">
              <span id="themeToggleIcon" aria-hidden="true">🌙</span>
              <span id="themeToggleLabel">CAMBIAR A TEMA OSCURO</span>
            </button>
          </div>
        </div>
      </header>

      <!-- SECCIÓN 2: BARRA DE NAVEGACIÓN PRINCIPAL -->
      <nav class="hud-nav" aria-label="Navegación principal de secciones">
        <div class="hud-container hud-nav-row">
          <span class="hud-key" id="keyStart">1</span>
          <div class="hud-tabs" id="hudTabs" role="tablist">${tabsHtml}</div>
          <span class="hud-key" id="keyEnd">${COURSE.sections.length}</span>
        </div>
      </nav>

      <!-- CONTENIDO PRINCIPAL -->
      <main class="hud-container hud-main">
        <!-- SECCIÓN 3: BARRA DE ESTADO Y ATAJOS -->
        <div class="hud-status-bar">
          <div class="hud-status-left">
            <span id="statusAreaText" class="accent-text font-hud" style="font-weight:700;">${escapeHtml(area.fullTitle)}</span>
            <span class="hud-status-sep">|</span>
            <span>SECCIÓN: <span id="statusSectionText" class="coral-text" style="font-weight:700;">PORTADA</span></span>
            <span id="statusModuleWrap" class="hud-status-mod hidden">
              <span class="hud-status-sep">|</span>
              <span id="statusModulePill" class="accent-text font-hud" style="font-weight:700;">MOD 01 / 03</span>
            </span>
          </div>

          <div class="hud-status-right hidden" id="statusNavControls">
            <span class="hud-shortcut-group">
              <span id="shortcutRange" class="hud-key">1-${Math.max(1, (COURSE.modules || []).length)}</span>
              <span>Módulos</span>
            </span>
            <span class="hud-shortcut-group">
              <button type="button" class="hud-key-btn" id="navPrev" aria-label="Módulo anterior">←</button>
              <button type="button" class="hud-key-btn" id="navNext" aria-label="Módulo siguiente">→</button>
              <span id="navActionLabel">Navegación</span>
            </span>
          </div>
        </div>

        <!-- SECCIONES 4 & 4.1: ESCENARIO MODULAR -->
        <section id="sectionStage" class="section-stage" aria-live="polite"></section>
      </main>

      <!-- POPOVER TÁCTICO (GLOSARIO .key-concept & CITAS APA) -->
      <div id="hudPopover" class="hud-popover" role="dialog" aria-hidden="true">
        <div class="hud-popover-head">
          <div>
            <div id="popoverKicker" class="hud-popover-kicker">GLOSARIO // CONCEPTO CLAVE</div>
            <div id="popoverTitle" class="hud-popover-title"></div>
          </div>
          <button type="button" id="popoverClose" class="hud-popover-close" aria-label="Cerrar">×</button>
        </div>
        <div id="popoverBody" class="hud-popover-body"></div>
        <div id="popoverFoot" class="hud-popover-foot hidden"></div>
      </div>

      <!-- MODAL DE BIBLIOGRAFÍA APA 7 -->
      <div id="hudModalBackdrop" class="hud-modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">
        <div class="hud-modal">
          <div class="hud-modal-head">
            <span id="modalTitle" class="hud-label accent-text" style="font-size:0.78rem;font-weight:700;">REFERENCIAS APA 7</span>
            <button type="button" id="modalClose" class="hud-btn hud-btn-sm">CERRAR [ESC]</button>
          </div>
          <div id="modalBody" class="hud-modal-body"></div>
        </div>
      </div>
    `;

    bindChassisEvents();
  }

  /* ---------- TEMA CLARO / OSCURO ---------- */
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
    savePersistedState();
  }

  /* ---------- CAMBIO DE SECCIÓN Y BARRA 3 ---------- */
  function getActiveSectionObj() {
    return COURSE.sections.find((s) => s.id === state.activeSection) || COURSE.sections[0];
  }

  function updateStatusBar() {
    const sec = getActiveSectionObj();
    const sectionText = document.getElementById('statusSectionText');
    const modWrap = document.getElementById('statusModuleWrap');
    const modPill = document.getElementById('statusModulePill');
    const navControls = document.getElementById('statusNavControls');
    const navLabel = document.getElementById('navActionLabel');
    const prevBtn = document.getElementById('navPrev');
    const nextBtn = document.getElementById('navNext');
    const shortcutRange = document.getElementById('shortcutRange');

    sectionText.textContent = sec.navLabel || sec.label;
    navLabel.textContent = 'Navegación';
    if (shortcutRange) {
      const defaultMods = Math.max(1, (COURSE.modules || []).length);
      shortcutRange.textContent = `1-${defaultMods}`;
    }

    if (sec.renderer === 'teoria' && (COURSE.modules || []).length > 0) {
      modWrap.classList.remove('hidden');
      if (navControls) navControls.classList.remove('hidden');
      modPill.textContent = `MOD ${pad2(state.moduleIdx + 1)} / ${pad2(COURSE.modules.length)}`;
      prevBtn.title = 'Módulo anterior (←)';
      nextBtn.title = 'Módulo siguiente (→)';
    } else if (sec.renderer === 'lab' && (COURSE.lab?.modules || []).length > 0) {
      const totalLabMods = COURSE.lab.modules.length;
      modWrap.classList.remove('hidden');
      if (navControls) navControls.classList.remove('hidden');
      modPill.textContent = `MOD ${pad2(state.labModuleIdx + 1)} / ${pad2(totalLabMods)}`;
      if (shortcutRange) shortcutRange.textContent = `1-${totalLabMods}`;
      prevBtn.title = 'Módulo de laboratorio anterior (←)';
      nextBtn.title = 'Módulo de laboratorio siguiente (→)';
    } else if (sec.renderer === 'casos' && getCaseModules().length > 0) {
      const totalCaseMods = getCaseModules().length;
      modWrap.classList.remove('hidden');
      if (navControls) navControls.classList.remove('hidden');
      modPill.textContent = `MOD ${pad2(state.caseModuleIdx + 1)} / ${pad2(totalCaseMods)}`;
      if (shortcutRange) shortcutRange.textContent = `1-${totalCaseMods}`;
      prevBtn.title = 'Módulo de casos anterior (←)';
      nextBtn.title = 'Módulo de casos siguiente (→)';
    } else if (sec.renderer === 'normativa' && getNormModules().length > 0) {
      const totalNormMods = getNormModules().length;
      modWrap.classList.remove('hidden');
      if (navControls) navControls.classList.remove('hidden');
      modPill.textContent = `MOD ${pad2(state.normModuleIdx + 1)} / ${pad2(totalNormMods)}`;
      if (shortcutRange) shortcutRange.textContent = `1-${totalNormMods}`;
      prevBtn.title = 'Módulo normativo anterior (←)';
      nextBtn.title = 'Módulo normativo siguiente (→)';
    } else if (sec.renderer === 'simulador' && getQuizModules().length > 0) {
      const totalQMods = getQuizModules().length;
      modWrap.classList.remove('hidden');
      if (navControls) navControls.classList.remove('hidden');
      if (state.quizMode === 'missed') {
        modPill.textContent = `FALLADAS (${state.missedBank.length})`;
      } else if (state.quizModuleIdx === -1) {
        modPill.textContent = 'INTEGRAL';
      } else {
        modPill.textContent = `MOD ${pad2(state.quizModuleIdx + 1)} / ${pad2(totalQMods)}`;
      }
      if (shortcutRange) shortcutRange.textContent = `1-${totalQMods}`;
      prevBtn.title = 'Módulo del simulador anterior (←)';
      nextBtn.title = 'Módulo del simulador siguiente (→)';
    } else {
      modWrap.classList.add('hidden');
      if (navControls) navControls.classList.add('hidden');
    }
  }

  function switchSection(sectionId, persist = true) {
    const sec = COURSE.sections.find((s) => s.id === sectionId);
    if (!sec) return;
    closePopover(true);
    if (sec.renderer !== 'simulador') stopQuizTimer();
    state.activeSection = sec.id;
    document.documentElement.setAttribute('data-section', sec.accentKey || sec.id);

    document.querySelectorAll('#hudTabs .hud-tab').forEach((tab) => {
      const isAct = tab.dataset.target === sec.id;
      tab.classList.toggle('active', isAct);
      tab.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    if (persist) savePersistedState();
    renderActiveSection();
  }

  function renderActiveSection() {
    clampIndices();
    updateStatusBar();
    const sec = getActiveSectionObj();
    const stage = document.getElementById('sectionStage');
    const renderer = RENDERERS[sec.renderer || sec.id];

    // Re-disparar animación suave de entrada
    stage.classList.remove('section-stage');
    void stage.offsetWidth;
    stage.classList.add('section-stage');

    if (renderer) {
      renderer(stage, { course: COURSE, section: sec, state, areas: EGEL_AREAS, api: PublicAPI });
    } else {
      stage.innerHTML = `
        <div class="hud-card">
          <span class="hud-badge">VISTA PERSONALIZADA</span>
          <h2 class="hud-title hud-title-lg" style="margin-top:0.6rem;">${escapeHtml(sec.label)}</h2>
          <p class="body-text" style="margin-top:0.6rem;">
            No se encontró un renderizador registrado para <code>${escapeHtml(sec.renderer || sec.id)}</code>.
            Regístralo con <code>CyberMed.registerRenderer(...)</code>.
          </p>
        </div>
      `;
    }

    enhanceInteractiveText(stage);
    bindResponsiveDropdownGuard(stage);
  }

  /* Evita que cualquier menú desplegable se corte por el borde derecho en celular */
  function bindResponsiveDropdownGuard(stage) {
    stage.querySelectorAll('.topic-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const menu = trigger.parentElement?.querySelector('.topic-menu');
        if (!menu || !menu.classList.contains('open')) return;
        menu.style.left = '0';
        menu.style.right = 'auto';
        const rect = menu.getBoundingClientRect();
        if (rect.right > window.innerWidth - 10) {
          menu.style.left = 'auto';
          menu.style.right = '0';
          const adjusted = menu.getBoundingClientRect();
          if (adjusted.left < 10) {
            menu.style.right = 'auto';
            menu.style.left = `${Math.round(10 - trigger.getBoundingClientRect().left)}px`;
          }
        }
      });
    });
  }

  /* ---------- NAVEGACIÓN SECUENCIAL DE BARRA 3 (← →) ---------- */
  function navigateBar3(dir) {
    closePopover(true);
    const sec = getActiveSectionObj();

    if (sec.renderer === 'teoria' && (COURSE.modules || []).length > 0) {
      const total = COURSE.modules.length;
      state.moduleIdx = (state.moduleIdx + dir + total) % total;
      state.topicIdx = 0;
      state.slideIdx = 0;
      savePersistedState();
      renderActiveSection();
      return;
    }

    if (sec.renderer === 'lab' && (COURSE.lab?.modules || []).length > 0) {
      const total = COURSE.lab.modules.length;
      state.labModuleIdx = (state.labModuleIdx + dir + total) % total;
      state.labTechIdx = 0;
      savePersistedState();
      renderActiveSection();
      return;
    }

    if (sec.renderer === 'casos' && getCaseModules().length > 0) {
      const total = getCaseModules().length;
      state.caseModuleIdx = (state.caseModuleIdx + dir + total) % total;
      state.caseIdx = 0;
      state.caseGoldOn = false;
      savePersistedState();
      renderActiveSection();
      return;
    }

    if (sec.renderer === 'normativa' && getNormModules().length > 0) {
      const total = getNormModules().length;
      state.normModuleIdx = (state.normModuleIdx + dir + total) % total;
      state.normItemIdx = 0;
      state.normPdfOpen = false;
      state.normPdfPage = 1;
      savePersistedState();
      renderActiveSection();
      return;
    }

    if (sec.renderer === 'simulador' && getQuizModules().length > 0) {
      const total = getQuizModules().length;
      if (state.quizMode === 'missed') state.quizMode = 'study';
      // Ciclo: 0..total-1 -> -1 (Integral) -> 0
      const order = [...Array(total).keys(), -1];
      const curPos = order.indexOf(state.quizModuleIdx);
      const nextPos = (curPos + dir + order.length) % order.length;
      state.quizModuleIdx = order[nextPos];
      buildQuizDeck({ resetSession: true });
      savePersistedState();
      renderActiveSection();
      return;
    }
  }

  /* ==========================================================================
     INTERACTIVIDAD DE .key-concept (HOVER + CLICK) Y <sup class="ref"> (APA)
     ========================================================================== */
  function enhanceInteractiveText(container) {
    container.querySelectorAll('.key-concept').forEach((el) => {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-haspopup', 'dialog');
    });

    container.querySelectorAll('sup.ref').forEach((el) => {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('title', 'Ver referencia APA 7');
    });
  }

  function positionPopover(anchorEl) {
    const pop = document.getElementById('hudPopover');
    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;

    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - margin) {
      top = rect.top - popRect.height - 10;
    }
    if (top < margin) top = margin;

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    if (left < margin) left = margin;
    if (left + popRect.width > window.innerWidth - margin) {
      left = window.innerWidth - popRect.width - margin;
    }

    pop.style.top = `${Math.round(top)}px`;
    pop.style.left = `${Math.round(left)}px`;
  }

  function openPopover({ anchorEl, kicker, title, bodyHtml, footHtml = '', pin = false }) {
    clearTimeout(popoverHideTimer);
    if (activeTriggerEl && activeTriggerEl !== anchorEl) {
      activeTriggerEl.classList.remove('is-active');
    }
    activeTriggerEl = anchorEl;
    anchorEl.classList.add('is-active');
    popoverPinned = pin;

    const pop = document.getElementById('hudPopover');
    document.getElementById('popoverKicker').textContent = kicker;
    document.getElementById('popoverTitle').textContent = title;
    document.getElementById('popoverBody').innerHTML = bodyHtml;

    const foot = document.getElementById('popoverFoot');
    if (footHtml) {
      foot.innerHTML = footHtml;
      foot.classList.remove('hidden');
    } else {
      foot.innerHTML = '';
      foot.classList.add('hidden');
    }

    pop.classList.add('open');
    pop.setAttribute('aria-hidden', 'false');
    positionPopover(anchorEl);
  }

  function closePopover(force = false) {
    if (!force && popoverPinned) return;
    clearTimeout(popoverHideTimer);
    const pop = document.getElementById('hudPopover');
    if (pop) {
      pop.classList.remove('open');
      pop.setAttribute('aria-hidden', 'true');
    }
    if (activeTriggerEl) {
      activeTriggerEl.classList.remove('is-active');
      activeTriggerEl = null;
    }
    popoverPinned = false;
  }

  function schedulePopoverClose() {
    if (popoverPinned) return;
    clearTimeout(popoverHideTimer);
    popoverHideTimer = setTimeout(() => closePopover(false), 170);
  }

  function openGlossaryPopover(el, pin) {
    const entry = lookupGlossary(el);
    const kicker = entry.category ? `GLOSARIO // ${entry.category}` : 'GLOSARIO // CONCEPTO CLAVE';
    const foot = pin
      ? `<span>FIJADO · ESC PARA CERRAR</span>`
      : `<span>CLIC PARA FIJAR DEFINICIÓN</span>`;
    openPopover({
      anchorEl: el,
      kicker,
      title: entry.term,
      bodyHtml: `<p>${escapeHtml(entry.definition)}</p>`,
      footHtml: foot,
      pin
    });
  }

  function openReferencePopover(el) {
    const ref = lookupReference(el);
    const noteHtml = ref.note
      ? `<p style="margin-top:0.5rem;color:var(--text-caption);font-size:0.82rem;"><strong>Enfoque EGEL:</strong> ${escapeHtml(ref.note)}</p>`
      : '';
    const footHtml = `
      <span>CITA [${escapeHtml(ref.id)}] · APA 7</span>
      <button type="button" class="hud-btn hud-btn-sm" data-open-bib="true">BIBLIOGRAFÍA</button>
    `;
    openPopover({
      anchorEl: el,
      kicker: `REFERENCIA [${ref.id}] // ${ref.type}`,
      title: ref.shortTitle || `FUENTE BIBLIOGRÁFICA [${ref.id}]`,
      bodyHtml: `<p>${escapeHtml(ref.citation)}</p>${noteHtml}`,
      footHtml,
      pin: true
    });
  }

  function openBibliographyModal() {
    closePopover(true);
    const refs = COURSE.references || {};
    const keys = Object.keys(refs);
    const body = document.getElementById('modalBody');
    document.getElementById('modalTitle').textContent = `REFERENCIAS APA 7 // ${COURSE.meta.name}`;

    if (keys.length === 0) {
      body.innerHTML = `<p class="body-text">Aún no hay referencias registradas en <code>COURSE_DATA.references</code>.</p>`;
    } else {
      body.innerHTML = keys.map((k) => {
        const r = typeof refs[k] === 'string' ? { citation: refs[k], type: 'REFERENCIA APA' } : refs[k];
        return `
          <div class="ref-item-card">
            <div class="ref-item-head">
              <span class="accent-text" style="font-weight:700;">[${escapeHtml(k)}] ${escapeHtml(r.shortTitle || 'REFERENCIA')}</span>
              <span class="caption-text">${escapeHtml(r.type || 'APA 7')}</span>
            </div>
            <p class="body-text" style="font-size:0.9rem;">${escapeHtml(r.citation)}</p>
            ${r.note ? `<p class="lab-caption" style="margin-top:0.4rem;">EGEL // ${escapeHtml(r.note)}</p>` : ''}
          </div>
        `;
      }).join('');
    }

    const backdrop = document.getElementById('hudModalBackdrop');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const backdrop = document.getElementById('hudModalBackdrop');
    if (backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
  }

  /* ==========================================================================
     RENDERIZADORES BASE CONSOLIDADOS (6 VISTAS MODULARES PARA SECCIONES 4 & 4.1)
     ========================================================================== */

  /* ---------- 00 · PORTADA ---------- */
  registerRenderer('portada', (stage, { course, areas }) => {
    const meta = course.meta;
    const mods = course.modules || [];
    const totalTopics = mods.reduce((acc, m) => acc + (m.topics?.length || 0), 0);
    const totalSlides = mods.reduce(
      (acc, m) => acc + (m.topics || []).reduce((a, t) => a + (t.slides?.length || 0), 0),
      0
    );
    const bestLabel = state.bestScore
      ? `${state.bestScore.pct}% (${state.bestScore.score}/${state.bestScore.total})`
      : 'SIN REGISTRO';

    const canPreviewAreas = Boolean(meta.allowAreaPreview);
    const areaCardsHtml = ['AREA-01', 'AREA-02', 'AREA-03'].map((code) => {
      const a = areas[code];
      const isActive = meta.activeArea === code;
      const areaHubHref = meta.hubUrl ? `${meta.hubUrl}#${code}` : '';
      const innerCard = `
        <div class="area-card-head">
          <span class="accent-text">${a.code} // ${a.reactivos} REACTIVOS</span>
          ${isActive ? '<span class="area-active-pill">ÁREA ACTIVA</span>' : ''}
        </div>
        <h3 class="hud-title hud-title-sm">${escapeHtml(a.title)}</h3>
        <p class="lab-caption" style="margin-top:0.2rem;">${escapeHtml(a.summary)}</p>
        ${isActive ? `
          <div class="area-criteria">
            <div><strong style="color:var(--text-title);">Satisfactorio:</strong> ${escapeHtml(a.satisfactorio)}</div>
            <div><strong style="color:var(--text-title);">Sobresaliente:</strong> ${escapeHtml(a.sobresaliente)}</div>
          </div>
        ` : ''}
      `;

      if (canPreviewAreas) {
        const footHtml = isActive
          ? (areaHubHref
            ? `<div class="area-card-foot"><span class="caption-text">DEMO EN ${a.code}</span><a class="area-card-link" href="${escapeHtml(areaHubHref)}" data-area-hub-link="true">VER MATERIAS →</a></div>`
            : `<div class="area-card-foot"><span class="accent-text">VISTA DEMO ACTIVA</span></div>`)
          : `<div class="area-card-foot"><span class="accent-text">ADAPTAR DEMO</span>${areaHubHref ? `<a class="area-card-link" href="${escapeHtml(areaHubHref)}" data-area-hub-link="true">VER MATERIAS →</a>` : ''}</div>`;

        return `
          <div class="hud-inner-card area-card is-clickable ${isActive ? 'is-active-area' : ''}" data-preview-area="${code}" role="button" tabindex="0" aria-pressed="${isActive ? 'true' : 'false'}" title="Adaptar plantilla demo a ${escapeHtml(a.code)}">
            ${innerCard}
            ${footHtml}
          </div>
        `;
      }

      if (areaHubHref) {
        return `
          <a class="hud-inner-card area-card is-clickable ${isActive ? 'is-active-area' : ''}" href="${escapeHtml(areaHubHref)}" title="Ir al apartado de materias de ${escapeHtml(a.code)} en Página Principal">
            ${innerCard}
            <div class="area-card-foot">
              <span class="caption-text">PÁGINA PRINCIPAL</span>
              <span class="accent-text">VER MATERIAS →</span>
            </div>
          </a>
        `;
      }

      return `
        <div class="hud-inner-card area-card ${isActive ? 'is-active-area' : ''}">
          ${innerCard}
        </div>
      `;
    }).join('');

    const jumpSections = course.sections.filter((s) => s.id !== 'portada');
    const jumpGridClass = jumpSections.length === 5 ? 'grid-5' : 'grid-3';
    const jumpCardsHtml = jumpSections.map((s, idx) => {
      const toneCls = (s.accentKey === 'simulador' || s.id === 'simulador') ? 'is-sim' : 'is-cyan';
      return `
        <div class="quick-jump-slot ${toneCls}">
          <button type="button" class="quick-jump-card ${toneCls}" data-jump="${escapeHtml(s.id)}">
            <div class="qj-spine" aria-hidden="true">
              <span class="qj-spine-slot"></span>
              <span class="qj-spine-num">${pad2(idx + 1)}</span>
            </div>
            <div class="qj-panel">
              <div class="qj-bar">
                <span class="quick-jump-label">${escapeHtml(s.navLabel || s.label)}</span>
              </div>
              <div class="qj-body">
                <p class="lab-caption qj-desc">${escapeHtml(s.shortDesc || '')}</p>
              </div>
              <div class="qj-foot">
                <span>ABRIR →</span>
              </div>
            </div>
          </button>
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="hud-card hud-card-stack">
        <div class="hud-section-head">
          <div class="hud-head-left">
            <span class="hud-badge">EGEL PLUS QFB // PRESENTACIÓN GENERAL</span>
            <h2 class="hud-title hud-title-xl">${escapeHtml(meta.name)}</h2>
            <p class="body-text" style="max-width:44rem;">${course.cover?.description || ''}</p>
          </div>
          <div class="cover-metrics">
            <div class="hud-inner-card cover-metric-row">
              <span class="caption-text">MÓDULOS</span>
              <span class="accent-text" style="font-weight:700;">${pad2(mods.length)} UNIDADES</span>
            </div>
            <div class="hud-inner-card cover-metric-row">
              <span class="caption-text">TEMAS / DIAPS</span>
              <span class="accent-text" style="font-weight:700;">${pad2(totalTopics)} TEMAS · ${pad2(totalSlides)} DIAPS</span>
            </div>
            <div class="hud-inner-card cover-metric-row">
              <span class="caption-text">MEJOR BENCHMARK</span>
              <span class="accent-text" style="font-weight:700;">${escapeHtml(bestLabel)}</span>
            </div>
          </div>
        </div>

        <div class="grid-3">${areaCardsHtml}</div>

        <div class="${jumpGridClass}">${jumpCardsHtml}</div>
      </div>
    `;

    stage.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => switchSection(btn.dataset.jump));
    });

    if (canPreviewAreas) {
      stage.querySelectorAll('[data-area-hub-link]').forEach((link) => {
        link.addEventListener('click', (e) => e.stopPropagation());
      });

      const applyPreviewArea = (code) => {
        if (!EGEL_AREAS[code] || COURSE.meta.activeArea === code) return;
        COURSE.meta.activeArea = code;
        const nextArea = EGEL_AREAS[code];
        const accentEl = document.getElementById('headerAreaAccent');
        const statusEl = document.getElementById('statusAreaText');
        if (accentEl) accentEl.textContent = nextArea.code;
        if (statusEl) statusEl.textContent = nextArea.fullTitle;
        try {
          if (global.history && typeof global.history.replaceState === 'function') {
            const url = new URL(global.location.href);
            url.searchParams.set('area', code);
            global.history.replaceState(null, '', url.toString());
          }
        } catch (_) {}
        renderActiveSection();
      };

      stage.querySelectorAll('[data-preview-area]').forEach((card) => {
        card.addEventListener('click', () => applyPreviewArea(card.dataset.previewArea));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            applyPreviewArea(card.dataset.previewArea);
          }
        });
      });
    }
  });

  /* ---------- 01 · TEORÍA (JERARQUÍA REAL DE 4 NIVELES) ---------- */
  registerRenderer('teoria', (stage, { course }) => {
    const mods = course.modules || [];
    if (mods.length === 0) {
      stage.innerHTML = `<div class="hud-card"><p class="body-text">No hay módulos definidos en <code>COURSE_DATA.modules</code>.</p></div>`;
      return;
    }

    const mod = mods[state.moduleIdx];
    const topics = mod.topics || [];
    const topic = topics[state.topicIdx] || { code: 'TEMA-01', title: 'Sin tema', slides: [] };
    const slides = topic.slides || [];
    const slide = slides[state.slideIdx] || {
      title: 'Sin diapositiva',
      body: 'Agrega diapositivas en data.js.'
    };

    const moduleOptionsHtml = mods.map((m, idx) => `
      <button type="button" class="topic-option ${idx === state.moduleIdx ? 'active' : ''}" data-mod-idx="${idx}" role="option" aria-selected="${idx === state.moduleIdx}">
        <span class="topic-option-code">${escapeHtml(`MÓDULO-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(m.title)}</span>
      </button>
    `).join('');

    const topicOptionsHtml = topics.map((t, idx) => `
      <button type="button" class="topic-option ${idx === state.topicIdx ? 'active' : ''}" data-topic-idx="${idx}" role="option" aria-selected="${idx === state.topicIdx}">
        <span class="topic-option-code">${escapeHtml(t.code || `TEMA-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(t.title)}</span>
      </button>
    `).join('');

    const progressSegmentsHtml = slides.map((_, i) => `<span class="${i === state.slideIdx ? 'active' : ''}"></span>`).join('');

    stage.innerHTML = `
      <div class="hud-card">
        <!-- ZONA 4.1: Encabezado del Módulo (Desplegables MÓDULO-0X y TEMA-0X + Stepper de Diapositivas) -->
        <div class="hud-section-head">
          <div class="hud-head-left">
            <div class="hud-badge-row">
              <div class="topic-dropdown" id="moduleDropdown">
                <button type="button" class="topic-trigger" id="moduleTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>MÓDULO-${pad2(state.moduleIdx + 1)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="moduleMenu" role="listbox" aria-label="Seleccionar módulo">
                  ${moduleOptionsHtml}
                </div>
              </div>

              <div class="topic-dropdown" id="topicDropdown">
                <button type="button" class="topic-trigger" id="topicTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>${escapeHtml(topic.code || `TEMA-${pad2(state.topicIdx + 1)}`)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="topicMenu" role="listbox" aria-label="Seleccionar tema del módulo">
                  ${topicOptionsHtml}
                </div>
              </div>
            </div>
            <h2 class="hud-title hud-title-module">${escapeHtml(mod.title)}</h2>
          </div>

          <div class="hud-stepper-wrap">
            <div class="hud-stepper">
              <button type="button" id="slidePrev" aria-label="Diapositiva anterior" title="Diapositiva anterior (Shift + ←)">◁</button>
              <span id="slideCounter">DIAPOSITIVA ${pad2(state.slideIdx + 1)} / ${pad2(slides.length || 1)}</span>
              <button type="button" id="slideNext" aria-label="Diapositiva siguiente" title="Diapositiva siguiente (Shift + →)">▷</button>
            </div>
            <div class="hud-progress" aria-hidden="true">${progressSegmentsHtml}</div>
          </div>
        </div>

        <!-- ZONA 4.2: Franja de controles (izquierda: Tema // Nombre · derecha: switches) -->
        <div class="hud-controls-bar">
          <div class="hud-controls-topic">
            <span class="accent-text">Tema //</span>
            <span>${escapeHtml(topic.title)}</span>
          </div>
          <div class="hud-controls-switches">
            <div class="hud-switch-item">
              <span class="coral-text" style="font-weight:600;">MOSTRAR PISTAS</span>
              <span id="toggleHintsLabel" class="hud-switch-state ${state.hintsOn ? 'accent-text' : 'caption-text'}">${state.hintsOn ? 'ON' : 'OFF'}</span>
              <button type="button" id="toggleHints" class="hud-toggle ${state.hintsOn ? 'on' : ''}" aria-label="Mostrar pistas" aria-pressed="${state.hintsOn}"></button>
            </div>
            <div class="hud-switch-item">
              <span class="coral-text" style="font-weight:600;">MODO COMPACTO</span>
              <span id="toggleCompactLabel" class="hud-switch-state ${state.compactOn ? 'accent-text' : 'caption-text'}">${state.compactOn ? 'ON' : 'OFF'}</span>
              <button type="button" id="toggleCompact" class="hud-toggle ${state.compactOn ? 'on' : ''}" aria-label="Modo compacto" aria-pressed="${state.compactOn}"></button>
            </div>
          </div>
        </div>

        <!-- ZONA 4.3: Tarjeta de Diapositiva ([ DIAP-01 ]) -->
        <article id="slideCard" class="hud-inner-card slide-card-wrap ${state.compactOn ? 'compact' : ''}">
          <div class="slide-meta-row">
            <span class="slide-diap-tag">[ DIAP-${pad2(state.slideIdx + 1)} ]</span>
            <div class="hud-badge-row">
              ${slide.tag ? `<span class="caption-text">${escapeHtml(slide.tag)}</span>` : ''}
              ${levelBadgeHtml(slide.level)}
            </div>
          </div>
          <h3 class="hud-title hud-title-md accent-text slide-title">${escapeHtml(slide.title)}</h3>
          <div class="body-text">${slide.body || ''}</div>
          ${slide.hint ? `
            <div id="slideHint" class="hud-hint ${state.hintsOn ? '' : 'hidden'}">
              <span class="hud-label accent-text" style="font-weight:700;">PISTA CLAVE //</span>
              <span>${slide.hint}</span>
            </div>
          ` : ''}
          ${slide.caption ? `<p class="lab-caption">${escapeHtml(slide.caption)}</p>` : ''}
        </article>
      </div>
    `;

    // Dropdowns MÓDULO-0X y TEMA-0X
    const modTrigger = document.getElementById('moduleTrigger');
    const modMenu = document.getElementById('moduleMenu');
    const topicTrigger = document.getElementById('topicTrigger');
    const topicMenu = document.getElementById('topicMenu');

    modTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      topicMenu.classList.remove('open');
      topicTrigger.setAttribute('aria-expanded', 'false');
      const isOpen = modMenu.classList.toggle('open');
      modTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    modMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.moduleIdx = parseInt(opt.dataset.modIdx, 10);
        state.topicIdx = 0;
        state.slideIdx = 0;
        savePersistedState();
        renderActiveSection();
      });
    });

    topicTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      modMenu.classList.remove('open');
      modTrigger.setAttribute('aria-expanded', 'false');
      const isOpen = topicMenu.classList.toggle('open');
      topicTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    topicMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.topicIdx = parseInt(opt.dataset.topicIdx, 10);
        state.slideIdx = 0;
        savePersistedState();
        renderActiveSection();
      });
    });

    // Stepper de diapositivas
    document.getElementById('slidePrev').addEventListener('click', () => stepSlide(-1));
    document.getElementById('slideNext').addEventListener('click', () => stepSlide(1));

    // Switches tácticos
    document.getElementById('toggleHints').addEventListener('click', () => {
      state.hintsOn = !state.hintsOn;
      savePersistedState();
      renderActiveSection();
    });

    document.getElementById('toggleCompact').addEventListener('click', () => {
      state.compactOn = !state.compactOn;
      savePersistedState();
      renderActiveSection();
    });
  });

  function stepSlide(dir) {
    const mod = (COURSE.modules || [])[state.moduleIdx];
    const topic = mod?.topics?.[state.topicIdx];
    const total = topic?.slides?.length || 0;
    if (!total) return;
    closePopover(true);
    state.slideIdx = (state.slideIdx + dir + total) % total;
    savePersistedState();
    renderActiveSection();
  }

  /* ---------- 02 · LABORATORIO (MÓDULOS → TÉCNICAS · 4 PILARES · VISOR + VALORES REF) ---------- */
  registerRenderer('lab', (stage, { course }) => {
    const lab = course.lab || {};
    const labMods = lab.modules || [];
    if (labMods.length === 0) {
      stage.innerHTML = `<div class="hud-card"><p class="body-text">No hay módulos de laboratorio definidos en <code>COURSE_DATA.lab.modules</code>.</p></div>`;
      return;
    }

    const mod = labMods[state.labModuleIdx];
    const techs = mod.techniques || [];
    const tech = techs[state.labTechIdx] || {
      code: 'TÉCNICA-01',
      title: 'Sin técnica',
      pillars: {}
    };

    const hasVisual = Boolean(tech.visual && (tech.visual.svg || tech.visual.image));
    const hasRefValues = Boolean(tech.referenceValues && Array.isArray(tech.referenceValues.rows) && tech.referenceValues.rows.length > 0);

    const modOptionsHtml = labMods.map((m, idx) => `
      <button type="button" class="topic-option ${idx === state.labModuleIdx ? 'active' : ''}" data-lab-mod-idx="${idx}" role="option" aria-selected="${idx === state.labModuleIdx}">
        <span class="topic-option-code">${escapeHtml(`MÓDULO-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(m.title)}</span>
      </button>
    `).join('');

    const techOptionsHtml = techs.map((t, idx) => `
      <button type="button" class="topic-option ${idx === state.labTechIdx ? 'active' : ''}" data-lab-tech-idx="${idx}" role="option" aria-selected="${idx === state.labTechIdx}">
        <span class="topic-option-code">${escapeHtml(t.code || `TÉCNICA-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(t.title)}</span>
      </button>
    `).join('');

    const progressHtml = techs.map((_, i) => `<span class="${i === state.labTechIdx ? 'active' : ''}"></span>`).join('');

    const refSwitchHtml = hasRefValues ? `
      <div class="hud-switch-item">
        <span class="coral-text" style="font-weight:600;">VALORES REF</span>
        <span class="hud-switch-state ${state.labRefValuesOn ? 'accent-text' : 'caption-text'}">${state.labRefValuesOn ? 'ON' : 'OFF'}</span>
        <button type="button" id="toggleLabRef" class="hud-toggle ${state.labRefValuesOn ? 'on' : ''}" aria-label="Mostrar valores de referencia" aria-pressed="${state.labRefValuesOn}"></button>
      </div>
    ` : '';

    const p = tech.pillars || {};
    const pillarDefs = [
      { num: '01', label: 'DEFINICIÓN', q: '¿Qué es?', body: p.definicion || '' },
      { num: '02', label: 'UTILIDAD', q: '¿Para qué se usa?', body: p.utilidad || '' },
      { num: '03', label: 'FUNDAMENTO', q: '¿Cómo funciona?', body: p.fundamento || '' },
      { num: '04', label: 'APLICACIONES', q: '¿En dónde se usa?', body: p.aplicaciones || '' }
    ];

    let mainContentHtml = '';
    if (hasVisual) {
      const visualContent = tech.visual.image
        ? `<img id="microscopyTarget" class="microscopy-img" src="${escapeHtml(tech.visual.image)}" alt="${escapeHtml(tech.title)}" />`
        : `<div id="microscopyTarget" class="microscopy-svg">${tech.visual.svg || ''}</div>`;

      const stackedPillarsHtml = pillarDefs.map((item) => `
        <div class="lab-pillar-item">
          <div class="lab-pillar-head">
            <span class="accent-text" style="font-weight:700;">${item.num} · ${item.label}</span>
            <span class="lab-pillar-q">${item.q}</span>
          </div>
          <div class="body-text">${item.body}</div>
        </div>
      `).join('');

      mainContentHtml = `
        <div class="lab-split">
          <div class="hud-inner-card lab-visual-card">
            <div class="lab-block-head">
              <span class="accent-text" style="font-weight:700;">${escapeHtml(tech.visual.code || 'VIS-01')} // ${escapeHtml(tech.title)}</span>
              <span class="coral-text" style="font-weight:700;">${escapeHtml(tech.visual.objective || '')}</span>
            </div>
            <div class="microscopy-stage" id="labVisualStage" role="button" tabindex="0" title="Clic para ampliar imagen">${visualContent}</div>
            ${tech.visual.caption ? `<p class="lab-caption">${escapeHtml(tech.visual.caption)}</p>` : ''}
          </div>

          <div class="hud-inner-card lab-pillars-list">
            ${stackedPillarsHtml}
          </div>
        </div>
      `;
    } else {
      const gridPillarsHtml = pillarDefs.map((item) => `
        <article class="hud-inner-card">
          <div class="lab-pillar-head">
            <span class="accent-text" style="font-weight:700;">${item.num} · ${item.label}</span>
            <span class="lab-pillar-q">${item.q}</span>
          </div>
          <div class="body-text">${item.body}</div>
        </article>
      `).join('');

      mainContentHtml = `<div class="lab-pillars-grid">${gridPillarsHtml}</div>`;
    }

    let refTableHtml = '';
    if (hasRefValues && state.labRefValuesOn) {
      const refRowsHtml = tech.referenceValues.rows.map((r) => `
        <tr>
          <td class="norm-code">${escapeHtml(r.param)}</td>
          <td class="ref-range">${escapeHtml(r.range)}</td>
          <td class="ref-critical">${escapeHtml(r.critical || '—')}</td>
          <td>${r.correlation || ''}</td>
        </tr>
      `).join('');

      refTableHtml = `
        <div class="hud-inner-card table-scroll">
          <div class="lab-ref-head">
            <span class="hud-label accent-text" style="font-size:0.74rem;font-weight:700;">VALORES DE REFERENCIA CLÍNICA // ${escapeHtml(tech.title)}</span>
            <span class="caption-text font-hud" style="font-size:0.68rem;">${tech.referenceValues.rows.length} PARÁMETROS</span>
          </div>
          <table class="hud-table">
            <thead>
              <tr>
                <th>Parámetro</th>
                <th>Intervalo de Referencia</th>
                <th>Valor Crítico</th>
                <th>Correlación Clínica (↑ / ↓)</th>
              </tr>
            </thead>
            <tbody>${refRowsHtml}</tbody>
          </table>
          ${tech.referenceValues.caption ? `<p class="lab-caption">${escapeHtml(tech.referenceValues.caption)}</p>` : ''}
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="hud-card">
        <!-- ZONA 4.1: Encabezado del Módulo de Laboratorio -->
        <div class="hud-section-head">
          <div class="hud-head-left">
            <div class="hud-badge-row">
              <div class="topic-dropdown" id="labModuleDropdown">
                <button type="button" class="topic-trigger" id="labModuleTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>MÓDULO-${pad2(state.labModuleIdx + 1)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="labModuleMenu" role="listbox" aria-label="Seleccionar módulo de laboratorio">
                  ${modOptionsHtml}
                </div>
              </div>

              <div class="topic-dropdown" id="labTechDropdown">
                <button type="button" class="topic-trigger" id="labTechTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>${escapeHtml(tech.code || `TÉCNICA-${pad2(state.labTechIdx + 1)}`)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="labTechMenu" role="listbox" aria-label="Seleccionar técnica">
                  ${techOptionsHtml}
                </div>
              </div>
            </div>
            <h2 class="hud-title hud-title-module">${escapeHtml(mod.title)}</h2>
          </div>

          <div class="hud-stepper-wrap">
            <div class="hud-stepper">
              <button type="button" id="labTechPrev" aria-label="Técnica anterior" title="Técnica anterior (Shift + ←)">◁</button>
              <span>TÉCNICA ${pad2(state.labTechIdx + 1)} / ${pad2(techs.length || 1)}</span>
              <button type="button" id="labTechNext" aria-label="Técnica siguiente" title="Técnica siguiente (Shift + →)">▷</button>
            </div>
            <div class="hud-progress" aria-hidden="true">${progressHtml}</div>
          </div>
        </div>

        <!-- ZONA 4.2: Franja de controles (izquierda: Técnica // Nombre · derecha: switch valores ref + badge EGEL) -->
        <div class="hud-controls-bar">
          <div class="hud-controls-topic">
            <span class="accent-text">Técnica //</span>
            <span>${escapeHtml(tech.title)}</span>
          </div>
          <div class="hud-controls-switches">
            ${refSwitchHtml}
            ${levelBadgeHtml(tech.level)}
          </div>
        </div>

        <!-- ZONA 4.3: Visor adaptativo + 4 Pilares + Tabla condicional de Valores de Referencia -->
        <div class="lab-body-stack">
          ${mainContentHtml}
          ${refTableHtml}
        </div>
      </div>
    `;

    // Dropdowns de Laboratorio
    const modTrig = document.getElementById('labModuleTrigger');
    const modMenu = document.getElementById('labModuleMenu');
    const techTrig = document.getElementById('labTechTrigger');
    const techMenu = document.getElementById('labTechMenu');

    modTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      techMenu.classList.remove('open');
      techTrig.setAttribute('aria-expanded', 'false');
      const isOpen = modMenu.classList.toggle('open');
      modTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    modMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.labModuleIdx = parseInt(opt.dataset.labModIdx, 10);
        state.labTechIdx = 0;
        savePersistedState();
        renderActiveSection();
      });
    });

    techTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      modMenu.classList.remove('open');
      modTrig.setAttribute('aria-expanded', 'false');
      const isOpen = techMenu.classList.toggle('open');
      techTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    techMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.labTechIdx = parseInt(opt.dataset.labTechIdx, 10);
        savePersistedState();
        renderActiveSection();
      });
    });

    // Stepper de técnicas
    document.getElementById('labTechPrev').addEventListener('click', () => stepLabTechnique(-1));
    document.getElementById('labTechNext').addEventListener('click', () => stepLabTechnique(1));

    // Ampliar foto/visual real al hacer clic
    if (hasVisual) {
      const visualStage = document.getElementById('labVisualStage');
      const openVisualLightbox = () => {
        closePopover(true);
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        modalTitle.textContent = `${tech.visual.code || 'VIS-01'} // ${tech.title}`;
        const mediaHtml = tech.visual.image
          ? `<img class="lightbox-media" src="${escapeHtml(tech.visual.image)}" alt="${escapeHtml(tech.title)}" />`
          : `<div class="lightbox-media">${tech.visual.svg || ''}</div>`;
        modalBody.innerHTML = `
          <div class="lightbox-stage">${mediaHtml}</div>
          ${tech.visual.caption ? `<p class="lab-caption" style="margin-top:0.25rem;">${escapeHtml(tech.visual.caption)}</p>` : ''}
        `;
        const backdrop = document.getElementById('hudModalBackdrop');
        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
      };
      if (visualStage) {
        visualStage.addEventListener('click', openVisualLightbox);
        visualStage.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openVisualLightbox();
          }
        });
      }
    }

    // Switch de Valores de Referencia (solo si existen en esta técnica)
    const refBtn = document.getElementById('toggleLabRef');
    if (refBtn) {
      refBtn.addEventListener('click', () => {
        state.labRefValuesOn = !state.labRefValuesOn;
        savePersistedState();
        renderActiveSection();
      });
    }
  });

  function stepLabTechnique(dir) {
    const mod = (COURSE.lab?.modules || [])[state.labModuleIdx];
    const total = mod?.techniques?.length || 0;
    if (!total) return;
    closePopover(true);
    state.labTechIdx = (state.labTechIdx + dir + total) % total;
    savePersistedState();
    renderActiveSection();
  }

  /* ---------- 03 · CASOS CLÍNICOS (MÓDULOS → CASOS · PIVOTE + ESTÁNDAR DE ORO) ---------- */
  registerRenderer('casos', (stage) => {
    const caseMods = getCaseModules();
    if (caseMods.length === 0) {
      stage.innerHTML = `<div class="hud-card"><p class="body-text">No hay módulos de casos clínicos definidos en <code>COURSE_DATA.cases.modules</code>.</p></div>`;
      return;
    }

    const mod = caseMods[state.caseModuleIdx];
    const items = mod.items || [];
    const current = items[state.caseIdx] || {
      code: 'CASO-01',
      title: 'Sin caso registrado',
      level: 'SOBRESALIENTE',
      vignette: 'Agrega casos clínicos en data.js.'
    };

    const modOptionsHtml = caseMods.map((m, idx) => `
      <button type="button" class="topic-option ${idx === state.caseModuleIdx ? 'active' : ''}" data-case-mod-idx="${idx}" role="option" aria-selected="${idx === state.caseModuleIdx}">
        <span class="topic-option-code">${escapeHtml(`MÓDULO-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(m.title)}</span>
      </button>
    `).join('');

    const caseOptionsHtml = items.map((c, idx) => `
      <button type="button" class="topic-option ${idx === state.caseIdx ? 'active' : ''}" data-case-item-idx="${idx}" role="option" aria-selected="${idx === state.caseIdx}">
        <span class="topic-option-code">${escapeHtml(c.code || `CASO-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(c.title)}</span>
      </button>
    `).join('');

    const progressHtml = items.map((_, i) => `<span class="${i === state.caseIdx ? 'active' : ''}"></span>`).join('');

    const hasLabs = Array.isArray(current.labs) && current.labs.length > 0;
    const labsTableHtml = hasLabs ? `
      <div class="case-labs-box table-scroll">
        <div class="case-labs-title">HALLAZGOS / DATOS DEL PACIENTE</div>
        <table class="hud-table">
          <thead>
            <tr>
              <th>Parámetro</th>
              <th>Resultado</th>
              <th>Referencia</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${current.labs.map((row) => `
              <tr>
                <td class="norm-code">${escapeHtml(row.param)}</td>
                <td class="${row.flag ? 'case-val-alert' : 'ref-range'}">${escapeHtml(row.value)}</td>
                <td class="caption-text font-hud" style="font-size:0.74rem;">${escapeHtml(row.ref || '—')}</td>
                <td>${row.flag ? `<span class="case-flag">${escapeHtml(row.flag)}</span>` : '<span class="caption-text font-hud" style="font-size:0.72rem;">NORMAL</span>'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    stage.innerHTML = `
      <div class="hud-card">
        <!-- ZONA 4.1: Encabezado del Módulo de Casos Clínicos -->
        <div class="hud-section-head">
          <div class="hud-head-left">
            <div class="hud-badge-row">
              <div class="topic-dropdown" id="caseModuleDropdown">
                <button type="button" class="topic-trigger" id="caseModuleTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>MÓDULO-${pad2(state.caseModuleIdx + 1)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="caseModuleMenu" role="listbox" aria-label="Seleccionar módulo de casos clínicos">
                  ${modOptionsHtml}
                </div>
              </div>

              <div class="topic-dropdown" id="caseItemDropdown">
                <button type="button" class="topic-trigger" id="caseItemTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>${escapeHtml(current.code || `CASO-${pad2(state.caseIdx + 1)}`)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="caseItemMenu" role="listbox" aria-label="Seleccionar caso clínico">
                  ${caseOptionsHtml}
                </div>
              </div>
            </div>
            <h2 class="hud-title hud-title-module">${escapeHtml(mod.title)}</h2>
          </div>

          <div class="hud-stepper-wrap">
            <div class="hud-stepper">
              <button type="button" id="casePrev" aria-label="Caso anterior" title="Caso anterior (Shift + ←)">◁</button>
              <span>CASO ${pad2(state.caseIdx + 1)} / ${pad2(items.length || 1)}</span>
              <button type="button" id="caseNext" aria-label="Caso siguiente" title="Caso siguiente (Shift + →)">▷</button>
            </div>
            <div class="hud-progress" aria-hidden="true">${progressHtml}</div>
          </div>
        </div>

        <!-- ZONA 4.2: Franja de controles (izquierda: Caso // Nombre · derecha: switches + nivel EGEL) -->
        <div class="hud-controls-bar">
          <div class="hud-controls-topic">
            <span class="accent-text">Caso //</span>
            <span>${escapeHtml(current.title)}</span>
          </div>
          <div class="hud-controls-switches">
            ${current.pivot ? `
              <div class="hud-switch-item">
                <span class="coral-text" style="font-weight:600;">SIGNOS PIVOTE</span>
                <span class="hud-switch-state ${state.casePivotOn ? 'accent-text' : 'caption-text'}">${state.casePivotOn ? 'ON' : 'OFF'}</span>
                <button type="button" id="togglePivot" class="hud-toggle ${state.casePivotOn ? 'on' : ''}" aria-label="Mostrar signos pivote" aria-pressed="${state.casePivotOn}"></button>
              </div>
            ` : ''}
            <div class="hud-switch-item">
              <span class="coral-text" style="font-weight:600;">GOLD STANDARD</span>
              <span class="hud-switch-state ${state.caseGoldOn ? 'accent-text' : 'caption-text'}">${state.caseGoldOn ? 'ON' : 'OFF'}</span>
              <button type="button" id="toggleGold" class="hud-toggle ${state.caseGoldOn ? 'on' : ''}" aria-label="Mostrar estándar de oro" aria-pressed="${state.caseGoldOn}"></button>
            </div>
            ${levelBadgeHtml(current.level)}
          </div>
        </div>

        <!-- ZONA 4.3: Tarjeta interna del Caso Clínico -->
        <article class="hud-inner-card slide-card-wrap">
          <div class="slide-meta-row">
            <span class="slide-diap-tag">[ ${escapeHtml(current.code || `CASO-${pad2(state.caseIdx + 1)}`)} ]</span>
            ${current.patient ? `<span class="caption-text">${escapeHtml(current.patient)}</span>` : ''}
          </div>
          <h3 class="hud-title hud-title-md accent-text slide-title">${escapeHtml(current.title)}</h3>
          <div class="body-text">${current.vignette || ''}</div>

          ${labsTableHtml}

          ${current.pivot ? `
            <div class="hud-hint ${state.casePivotOn ? '' : 'hidden'}">
              <span class="hud-label accent-text" style="font-weight:700;">SIGNOS PIVOTE //</span>
              <span>${current.pivot}</span>
            </div>
          ` : ''}

          ${current.goldStandard ? `
            <div id="goldStandardBox" class="hud-hint ok ${state.caseGoldOn ? '' : 'hidden'}">
              <span class="hud-label accent-text" style="font-weight:700;">ESTÁNDAR DE ORO //</span>
              <span>${current.goldStandard}</span>
            </div>
          ` : ''}

          ${current.caption ? `<p class="lab-caption">${escapeHtml(current.caption)}</p>` : ''}
        </article>
      </div>
    `;

    // Dropdowns de Casos Clínicos
    const modTrig = document.getElementById('caseModuleTrigger');
    const modMenu = document.getElementById('caseModuleMenu');
    const itemTrig = document.getElementById('caseItemTrigger');
    const itemMenu = document.getElementById('caseItemMenu');

    modTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      itemMenu.classList.remove('open');
      itemTrig.setAttribute('aria-expanded', 'false');
      const isOpen = modMenu.classList.toggle('open');
      modTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    modMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.caseModuleIdx = parseInt(opt.dataset.caseModIdx, 10);
        state.caseIdx = 0;
        state.caseGoldOn = false;
        savePersistedState();
        renderActiveSection();
      });
    });

    itemTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      modMenu.classList.remove('open');
      modTrig.setAttribute('aria-expanded', 'false');
      const isOpen = itemMenu.classList.toggle('open');
      itemTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    itemMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.caseIdx = parseInt(opt.dataset.caseItemIdx, 10);
        state.caseGoldOn = false;
        savePersistedState();
        renderActiveSection();
      });
    });

    // Stepper de casos
    document.getElementById('casePrev').addEventListener('click', () => stepClinicalCase(-1));
    document.getElementById('caseNext').addEventListener('click', () => stepClinicalCase(1));

    // Switches
    const pivotBtn = document.getElementById('togglePivot');
    if (pivotBtn) {
      pivotBtn.addEventListener('click', () => {
        state.casePivotOn = !state.casePivotOn;
        savePersistedState();
        renderActiveSection();
      });
    }

    document.getElementById('toggleGold').addEventListener('click', () => {
      state.caseGoldOn = !state.caseGoldOn;
      renderActiveSection();
    });
  });

  function stepClinicalCase(dir) {
    const mod = getCaseModules()[state.caseModuleIdx];
    const total = mod?.items?.length || 0;
    if (!total) return;
    closePopover(true);
    state.caseIdx = (state.caseIdx + dir + total) % total;
    state.caseGoldOn = false;
    savePersistedState();
    renderActiveSection();
  }

  /* ---------- 04 · NORMATIVA (MÓDULOS → NORMAS · MATRIZ DE NUMERALES + VISOR PDF) ---------- */
  function openGlobalNormMatrixModal() {
    closePopover(true);
    const normMods = getNormModules();
    const flatList = [];
    normMods.forEach((m, mIdx) => {
      (m.norms || []).forEach((n, nIdx) => {
        flatList.push({ mIdx, nIdx, modTitle: m.title, ...n });
      });
    });

    const renderMatrixContent = () => {
      const filtered = state.normFilter === 'ALL'
        ? flatList
        : flatList.filter((n) => normalizeKey(n.level) === normalizeKey(state.normFilter));

      const filtersHtml = [
        { id: 'ALL', label: `TODAS (${flatList.length})` },
        { id: 'SATISFACTORIO', label: 'SATISFACTORIO' },
        { id: 'SOBRESALIENTE', label: 'SOBRESALIENTE' }
      ].map((f) => `
        <button type="button" class="hud-btn hud-btn-sm ${state.normFilter === f.id ? 'active' : ''}" data-global-norm-filter="${f.id}">
          ${f.label}
        </button>
      `).join('');

      const rowsHtml = filtered.map((n) => `
        <tr class="norm-matrix-row" data-jump-norm-mod="${n.mIdx}" data-jump-norm-item="${n.nIdx}" title="Ir a esta norma">
          <td class="norm-code">${escapeHtml(n.officialCode || n.code)}</td>
          <td>
            <div style="font-weight:600;color:var(--text-title);">${escapeHtml(n.title)}</div>
            <div class="lab-caption" style="margin-top:0.15rem;">MÓDULO-${pad2(n.mIdx + 1)} // ${escapeHtml(n.modTitle)}</div>
          </td>
          <td>${n.pdf ? '<span class="hud-badge">PDF</span>' : '<span class="caption-text font-hud" style="font-size:0.7rem;">—</span>'}</td>
          <td>${levelBadgeHtml(n.level)}</td>
        </tr>
      `).join('');

      const modalBody = document.getElementById('modalBody');
      modalBody.innerHTML = `
        <div class="lab-toolbar" style="margin-bottom:0.4rem;">${filtersHtml}</div>
        <div class="table-scroll">
          <table class="hud-table">
            <thead>
              <tr>
                <th>Norma</th>
                <th>Descripción y Módulo</th>
                <th>Doc</th>
                <th>Nivel EGEL</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="4" class="caption-text">Sin normas para este filtro.</td></tr>'}
            </tbody>
          </table>
        </div>
        <p class="lab-caption" style="margin-top:0.25rem;">Haz clic en cualquier norma para abrir su ficha, matriz de numerales y PDF subrayado.</p>
      `;

      modalBody.querySelectorAll('[data-global-norm-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.normFilter = btn.dataset.globalNormFilter;
          renderMatrixContent();
        });
      });

      modalBody.querySelectorAll('[data-jump-norm-mod]').forEach((row) => {
        row.addEventListener('click', () => {
          state.normModuleIdx = parseInt(row.dataset.jumpNormMod, 10);
          state.normItemIdx = parseInt(row.dataset.jumpNormItem, 10);
          state.normPdfOpen = false;
          state.normPdfPage = 1;
          savePersistedState();
          closeModal();
          renderActiveSection();
        });
      });
    };

    document.getElementById('modalTitle').textContent = `MATRIZ GLOBAL DE NORMATIVA // ${COURSE.meta.name}`;
    renderMatrixContent();
    const backdrop = document.getElementById('hudModalBackdrop');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  registerRenderer('normativa', (stage) => {
    const normMods = getNormModules();
    if (normMods.length === 0) {
      stage.innerHTML = `<div class="hud-card"><p class="body-text">No hay módulos normativos definidos en <code>COURSE_DATA.normativa.modules</code>.</p></div>`;
      return;
    }

    const mod = normMods[state.normModuleIdx];
    const norms = mod.norms || [];
    const current = norms[state.normItemIdx] || {
      code: 'NORMA-01',
      officialCode: 'NOM-000',
      title: 'Sin norma registrada',
      level: 'SATISFACTORIO',
      clauses: []
    };

    const hasPdf = Boolean(current.pdf);
    const pdfHref = hasPdf ? `${current.pdf}#page=${state.normPdfPage || 1}` : '';

    const modOptionsHtml = normMods.map((m, idx) => `
      <button type="button" class="topic-option ${idx === state.normModuleIdx ? 'active' : ''}" data-norm-mod-idx="${idx}" role="option" aria-selected="${idx === state.normModuleIdx}">
        <span class="topic-option-code">${escapeHtml(`MÓDULO-${pad2(idx + 1)}`)}</span>
        <span class="topic-option-name">${escapeHtml(m.title)}</span>
      </button>
    `).join('');

    const normOptionsHtml = norms.map((n, idx) => `
      <button type="button" class="topic-option ${idx === state.normItemIdx ? 'active' : ''}" data-norm-item-idx="${idx}" role="option" aria-selected="${idx === state.normItemIdx}">
        <span class="topic-option-code">${escapeHtml(n.code || `NORMA-${pad2(idx + 1)}`)} · ${escapeHtml(n.officialCode || '')}</span>
        <span class="topic-option-name">${escapeHtml(n.title)}</span>
      </button>
    `).join('');

    const progressHtml = norms.map((_, i) => `<span class="${i === state.normItemIdx ? 'active' : ''}"></span>`).join('');

    const clauses = current.clauses || [];
    const clausesHtml = clauses.length > 0 ? `
      <div class="hud-inner-card table-scroll">
        <div class="lab-ref-head">
          <span class="hud-label accent-text" style="font-size:0.74rem;font-weight:700;">MATRIZ DE NUMERALES CLAVE // ${escapeHtml(current.officialCode || current.code)}</span>
          <span class="caption-text font-hud" style="font-size:0.68rem;">${clauses.length} PUNTOS EGEL</span>
        </div>
        <table class="hud-table">
          <thead>
            <tr>
              <th>Numeral</th>
              <th>Requisito / Regla Clave</th>
              <th>Criterio / Límite</th>
              <th>Nivel EGEL</th>
              ${hasPdf ? '<th>PDF</th>' : ''}
            </tr>
          </thead>
          <tbody>
            ${clauses.map((c) => `
              <tr>
                <td class="norm-code">${escapeHtml(c.numeral)}</td>
                <td>${c.rule || ''}</td>
                <td class="ref-range">${escapeHtml(c.limit || '—')}</td>
                <td>${levelBadgeHtml(c.level)}</td>
                ${hasPdf ? `
                  <td>
                    ${c.page ? `<button type="button" class="hud-btn hud-btn-sm norm-page-btn" data-pdf-page="${c.page}">PÁG. ${c.page}</button>` : '<span class="caption-text font-hud" style="font-size:0.7rem;">—</span>'}
                  </td>
                ` : ''}
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${current.caption ? `<p class="lab-caption">${escapeHtml(current.caption)}</p>` : ''}
      </div>
    ` : '';

    const pdfPanelHtml = hasPdf && state.normPdfOpen ? `
      <div id="normPdfPanel" class="hud-inner-card norm-pdf-card">
        <div class="lab-ref-head">
          <span class="hud-label accent-text" style="font-size:0.74rem;font-weight:700;">DOCUMENTO SUBRAYADO // ${escapeHtml(current.officialCode || current.title)} · PÁG. ${state.normPdfPage || 1}</span>
          <a class="hud-btn hud-btn-sm" href="${escapeHtml(pdfHref)}" target="_blank" rel="noopener" style="text-decoration:none;">ABRIR EN PESTAÑA ↗</a>
        </div>
        <iframe class="norm-pdf-frame" src="${escapeHtml(pdfHref)}" title="Visor PDF ${escapeHtml(current.officialCode || current.title)}"></iframe>
        <p class="lab-caption">Si tu navegador bloquea la vista previa embebida, usa el botón ABRIR EN PESTAÑA ↗ para leer tus subrayados a pantalla completa.</p>
      </div>
    ` : '';

    stage.innerHTML = `
      <div class="hud-card">
        <!-- ZONA 4.1: Encabezado del Módulo Normativo -->
        <div class="hud-section-head">
          <div class="hud-head-left">
            <div class="hud-badge-row">
              <div class="topic-dropdown" id="normModuleDropdown">
                <button type="button" class="topic-trigger" id="normModuleTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>MÓDULO-${pad2(state.normModuleIdx + 1)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="normModuleMenu" role="listbox" aria-label="Seleccionar módulo normativo">
                  ${modOptionsHtml}
                </div>
              </div>

              <div class="topic-dropdown" id="normItemDropdown">
                <button type="button" class="topic-trigger" id="normItemTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>${escapeHtml(current.code || `NORMA-${pad2(state.normItemIdx + 1)}`)}</span>
                  <span class="topic-caret" aria-hidden="true">▾</span>
                </button>
                <div class="topic-menu" id="normItemMenu" role="listbox" aria-label="Seleccionar norma">
                  ${normOptionsHtml}
                </div>
              </div>
            </div>
            <h2 class="hud-title hud-title-module">${escapeHtml(mod.title)}</h2>
          </div>

          <div class="hud-stepper-wrap">
            <div class="hud-stepper">
              <button type="button" id="normPrev" aria-label="Norma anterior" title="Norma anterior (Shift + ←)">◁</button>
              <span>NORMA ${pad2(state.normItemIdx + 1)} / ${pad2(norms.length || 1)}</span>
              <button type="button" id="normNext" aria-label="Norma siguiente" title="Norma siguiente (Shift + →)">▷</button>
            </div>
            <div class="hud-progress" aria-hidden="true">${progressHtml}</div>
          </div>
        </div>

        <!-- ZONA 4.2: Franja de controles (izquierda: Norma // Clave · derecha: Matriz global + PDF + nivel EGEL) -->
        <div class="hud-controls-bar">
          <div class="hud-controls-topic">
            <span class="accent-text">Norma //</span>
            <span>${escapeHtml(current.officialCode || current.title)}</span>
          </div>
          <div class="hud-controls-switches">
            <button type="button" id="openNormMatrixBtn" class="hud-btn hud-btn-sm">MATRIZ GLOBAL</button>
            ${hasPdf ? `
              <a class="hud-btn hud-btn-sm" href="${escapeHtml(pdfHref)}" target="_blank" rel="noopener" style="text-decoration:none;">ABRIR PDF ↗</a>
              <div class="hud-switch-item">
                <span class="coral-text" style="font-weight:600;">VISOR PDF</span>
                <span class="hud-switch-state ${state.normPdfOpen ? 'accent-text' : 'caption-text'}">${state.normPdfOpen ? 'ON' : 'OFF'}</span>
                <button type="button" id="toggleNormPdf" class="hud-toggle ${state.normPdfOpen ? 'on' : ''}" aria-label="Mostrar visor PDF" aria-pressed="${state.normPdfOpen}"></button>
              </div>
            ` : ''}
            ${levelBadgeHtml(current.level)}
          </div>
        </div>

        <!-- ZONA 4.3: Ficha Ejecutiva + Matriz de Numerales + Visor PDF embebido -->
        <div class="lab-body-stack">
          <article class="hud-inner-card">
            <div class="slide-meta-row">
              <span class="slide-diap-tag">[ ${escapeHtml(current.officialCode || current.code)} ]</span>
              ${current.status ? `<span class="caption-text">${escapeHtml(current.status)}</span>` : ''}
            </div>
            <h3 class="hud-title hud-title-md accent-text slide-title">${escapeHtml(current.title)}</h3>
            <div class="body-text">${current.objective || ''}</div>
            ${current.egelFocus ? `
              <div class="hud-hint">
                <span class="hud-label accent-text" style="font-weight:700;">LO QUE PREGUNTA EL EGEL //</span>
                <span>${current.egelFocus}</span>
              </div>
            ` : ''}
          </article>

          ${clausesHtml}
          ${pdfPanelHtml}
        </div>
      </div>
    `;

    // Dropdowns de Normativa
    const modTrig = document.getElementById('normModuleTrigger');
    const modMenu = document.getElementById('normModuleMenu');
    const itemTrig = document.getElementById('normItemTrigger');
    const itemMenu = document.getElementById('normItemMenu');

    modTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      itemMenu.classList.remove('open');
      itemTrig.setAttribute('aria-expanded', 'false');
      const isOpen = modMenu.classList.toggle('open');
      modTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    modMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.normModuleIdx = parseInt(opt.dataset.normModIdx, 10);
        state.normItemIdx = 0;
        state.normPdfOpen = false;
        state.normPdfPage = 1;
        savePersistedState();
        renderActiveSection();
      });
    });

    itemTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      modMenu.classList.remove('open');
      modTrig.setAttribute('aria-expanded', 'false');
      const isOpen = itemMenu.classList.toggle('open');
      itemTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    itemMenu.querySelectorAll('.topic-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.normItemIdx = parseInt(opt.dataset.normItemIdx, 10);
        state.normPdfOpen = false;
        state.normPdfPage = 1;
        savePersistedState();
        renderActiveSection();
      });
    });

    // Stepper de normas
    document.getElementById('normPrev').addEventListener('click', () => stepNormItem(-1));
    document.getElementById('normNext').addEventListener('click', () => stepNormItem(1));

    // Botón Matriz Global
    document.getElementById('openNormMatrixBtn').addEventListener('click', openGlobalNormMatrixModal);

    // Switch Visor PDF
    const pdfSwitch = document.getElementById('toggleNormPdf');
    if (pdfSwitch) {
      pdfSwitch.addEventListener('click', () => {
        state.normPdfOpen = !state.normPdfOpen;
        renderActiveSection();
      });
    }

    // Saltos directos a página desde la Matriz de Numerales
    stage.querySelectorAll('[data-pdf-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.normPdfPage = parseInt(btn.dataset.pdfPage, 10) || 1;
        state.normPdfOpen = true;
        renderActiveSection();
        const panel = document.getElementById('normPdfPanel');
        if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  });

  function stepNormItem(dir) {
    const mod = getNormModules()[state.normModuleIdx];
    const total = mod?.norms?.length || 0;
    if (!total) return;
    closePopover(true);
    state.normItemIdx = (state.normItemIdx + dir + total) % total;
    state.normPdfOpen = false;
    state.normPdfPage = 1;
    savePersistedState();
    renderActiveSection();
  }

  /* ---------- 05 · SIMULADOR EGEL PRO (ESTUDIO · EXAMEN · FALLADAS · BENCHMARK) ---------- */
  registerRenderer('simulador', (stage) => {
    const qMods = getQuizModules();
    const allItems = getAllQuizItems();
    if (allItems.length === 0) {
      stage.innerHTML = `<div class="hud-card"><p class="body-text">No hay reactivos cargados en <code>COURSE_DATA.quiz</code>.</p></div>`;
      return;
    }

    if (state.quizDeck.length === 0 && state.quizMode !== 'missed' && state.quizLevelFilter === 'ALL') {
      buildQuizDeck({ resetSession: true });
    }

    const deck = state.quizDeck;
    const total = deck.length;
    const answeredCount = deck.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    const flaggedCount = deck.filter((q) => state.quizFlags[q.id]).length;

    const modeMeta = {
      study: { code: 'ESTUDIO', label: 'Modo Estudio (retroalimentación inmediata)' },
      exam: { code: 'EXAMEN', label: 'Modo Examen EGEL (sin pistas hasta entregar)' },
      missed: { code: `FALLADAS (${state.missedBank.length})`, label: 'Banco de Errores Persistente' }
    };

    const currentModCode = state.quizMode === 'missed'
      ? 'BANCO ERRORES'
      : state.quizModuleIdx === -1
        ? 'INTEGRAL'
        : `MÓDULO-${pad2(state.quizModuleIdx + 1)}`;

    const currentModTitle = state.quizMode === 'missed'
      ? 'REPASO DE REACTIVOS FALLADOS'
      : state.quizModuleIdx === -1
        ? 'SIMULACRO INTEGRAL EGEL'
        : qMods[state.quizModuleIdx]?.title || 'SIMULADOR';

    const modOptionsHtml = `
      <button type="button" class="topic-option ${state.quizModuleIdx === -1 && state.quizMode !== 'missed' ? 'active' : ''}" data-quiz-mod="-1" role="option">
        <span class="topic-option-code">INTEGRAL · TODOS LOS MÓDULOS (${allItems.length})</span>
        <span class="topic-option-name">Simulacro completo de la materia</span>
      </button>
      ${qMods.map((m, idx) => `
        <button type="button" class="topic-option ${state.quizModuleIdx === idx && state.quizMode !== 'missed' ? 'active' : ''}" data-quiz-mod="${idx}" role="option">
          <span class="topic-option-code">${escapeHtml(`MÓDULO-${pad2(idx + 1)}`)} (${m.items.length})</span>
          <span class="topic-option-name">${escapeHtml(m.title)}</span>
        </button>
      `).join('')}
    `;

    const modeOptionsHtml = [
      { id: 'study', code: 'MODO ESTUDIO', desc: 'Retroalimentación y cita inmediata en cada reactivo' },
      { id: 'exam', code: 'MODO EXAMEN EGEL', desc: 'Simulacro cronometrado; califica al entregar' },
      { id: 'missed', code: `SOLO FALLADAS (${state.missedBank.length})`, desc: 'Repasa únicamente los reactivos de tu banco de errores' }
    ].map((m) => `
      <button type="button" class="topic-option ${state.quizMode === m.id ? 'active' : ''}" data-quiz-mode="${m.id}" role="option">
        <span class="topic-option-code">${m.code}</span>
        <span class="topic-option-name">${m.desc}</span>
      </button>
    `).join('');

    const renderHeaderHtml = (rightBlockHtml) => `
      <!-- ZONA 4.1: Encabezado del Simulador -->
      <div class="hud-section-head">
        <div class="hud-head-left">
          <div class="hud-badge-row">
            <div class="topic-dropdown" id="quizModuleDropdown">
              <button type="button" class="topic-trigger" id="quizModuleTrigger" aria-haspopup="listbox" aria-expanded="false">
                <span>${escapeHtml(currentModCode)}</span>
                <span class="topic-caret" aria-hidden="true">▾</span>
              </button>
              <div class="topic-menu" id="quizModuleMenu" role="listbox" aria-label="Seleccionar módulo del simulador">
                ${modOptionsHtml}
              </div>
            </div>

            <div class="topic-dropdown" id="quizModeDropdown">
              <button type="button" class="topic-trigger" id="quizModeTrigger" aria-haspopup="listbox" aria-expanded="false">
                <span>${escapeHtml(modeMeta[state.quizMode].code)}</span>
                <span class="topic-caret" aria-hidden="true">▾</span>
              </button>
              <div class="topic-menu" id="quizModeMenu" role="listbox" aria-label="Seleccionar modo del simulador">
                ${modeOptionsHtml}
              </div>
            </div>
          </div>
          <h2 class="hud-title hud-title-module">${escapeHtml(currentModTitle)}</h2>
        </div>
        ${rightBlockHtml}
      </div>
    `;

    // ---------- PANTALLA BENCHMARK (RESULTADOS) ----------
    if (state.quizFinished && total > 0) {
      stopQuizTimer();
      let correct = 0;
      let satTotal = 0;
      let satOk = 0;
      let sobTotal = 0;
      let sobOk = 0;
      const modStats = new Map();
      const wrongIds = [];

      deck.forEach((it) => {
        const isOk = state.quizAnswers[it.id] === it.ans;
        if (isOk) correct++;
        else wrongIds.push(it.id);

        const isSob = normalizeKey(it.level).includes('sobresaliente');
        if (isSob) {
          sobTotal++;
          if (isOk) sobOk++;
        } else {
          satTotal++;
          if (isOk) satOk++;
        }

        const key = it.modCode || 'MÓDULO-01';
        if (!modStats.has(key)) modStats.set(key, { code: key, title: it.modTitle, ok: 0, total: 0 });
        const st = modStats.get(key);
        st.total++;
        if (isOk) st.ok++;
      });

      const pct = Math.round((correct / total) * 100);
      const cenevalIdx = Math.round(700 + (pct / 100) * 600);
      const levelLabel = cenevalIdx >= 1150 ? 'SOBRESALIENTE' : cenevalIdx >= 1000 ? 'SATISFACTORIO' : 'AÚN NO SATISFACTORIO';
      const avgSec = Math.round(state.quizSeconds / total);
      const msg = cenevalIdx >= 1150
        ? 'Nivel de excelencia: dominas tanto la base operativa como el criterio integrador Sobresaliente.'
        : cenevalIdx >= 1000
          ? 'Desempeño satisfactorio acreditado; refuerza los reactivos fallados para subir a Sobresaliente.'
          : 'Aún por debajo del corte de 1000 puntos; repasa los módulos con menor porcentaje y tu banco de errores.';

      if (!state.bestScore || pct >= state.bestScore.pct) {
        state.bestScore = { score: correct, total, pct, level: levelLabel, cenevalIdx };
        savePersistedState();
      }

      const satPct = satTotal ? Math.round((satOk / satTotal) * 100) : 0;
      const sobPct = sobTotal ? Math.round((sobOk / sobTotal) * 100) : 0;

      const modBreakdownHtml = Array.from(modStats.values()).map((st) => {
        const mPct = Math.round((st.ok / st.total) * 100);
        return `
          <div class="bench-mod-item">
            <div class="bench-row">
              <span class="caption-text">${escapeHtml(st.code)}</span>
              <span class="accent-text" style="font-weight:700;">${st.ok}/${st.total} (${mPct}%)</span>
            </div>
            <div class="hud-meter-track" style="height:5px;">
              <div class="hud-meter-fill" style="width:${mPct}%;"></div>
            </div>
          </div>
        `;
      }).join('');

      stage.innerHTML = `
        <div class="hud-card">
          ${renderHeaderHtml(`
            <div class="hud-stepper-wrap" style="align-items:flex-end;">
              <span class="quiz-timer">⏱ ${formatTimer(state.quizSeconds)} · ${avgSec}s / REACTIVO</span>
              <span class="font-hud caption-text" style="font-size:0.72rem;">COMPLETADO · ${total} REACTIVOS</span>
            </div>
          `)}

          <div class="grid-2" style="margin-top:1.2rem;">
            <div class="hud-inner-card">
              <span class="hud-label accent-text" style="font-size:0.72rem;font-weight:700;">BENCHMARK // DICTAMEN ESTIMADO EGEL</span>
              <div class="hud-title bench-score">${correct} / ${total}</div>
              <div class="bench-ceneval">
                <span>ÍNDICE ESTIMADO:</span>
                <strong>${cenevalIdx} / 1300 PTS</strong>
              </div>
              <p class="body-text" style="font-size:0.94rem;">${escapeHtml(msg)}</p>
              <div style="margin-top:1.15rem;display:flex;flex-wrap:wrap;gap:0.55rem;">
                ${wrongIds.length > 0 ? `<button type="button" id="quizPracticeMissedBtn" class="hud-btn">REPASAR FALLADAS (${wrongIds.length})</button>` : ''}
                <button type="button" id="quizReviewBtn" class="hud-btn hud-btn-sm">REVISAR RESPUESTAS</button>
                <button type="button" id="quizRestartBtn" class="hud-btn hud-btn-sm">NUEVO INTENTO</button>
              </div>
            </div>

            <div class="hud-inner-card hud-card-stack" style="gap:0.85rem;">
              <div>
                <div class="bench-row" style="margin-bottom:0.45rem;">
                  <span class="caption-text">PRECISIÓN GLOBAL</span>
                  <span class="accent-text" style="font-weight:700;">${pct}%</span>
                </div>
                <div class="hud-meter-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="hud-meter-fill" style="width:${pct}%;"></div>
                </div>
              </div>

              <div class="bench-row bench-divider">
                <span class="caption-text">CRITERIO SATISFACTORIO</span>
                <span style="font-weight:700;color:var(--sem-ok);">${satOk}/${satTotal} (${satPct}%)</span>
              </div>

              <div class="bench-row">
                <span class="caption-text">CRITERIO SOBRESALIENTE</span>
                <span style="font-weight:700;color:var(--sem-warn);">${sobOk}/${sobTotal} (${sobPct}%)</span>
              </div>

              <div class="bench-mod-list bench-divider">
                ${modBreakdownHtml}
              </div>

              <div class="bench-row bench-divider">
                <span class="caption-text">DICTAMEN ESTIMADO</span>
                <span class="coral-text" style="font-weight:700;">${levelLabel}</span>
              </div>

              <div class="bench-row">
                <span class="caption-text">MEJOR REGISTRO GUARDADO</span>
                <span class="accent-text" style="font-weight:700;">${state.bestScore.pct}% (${state.bestScore.score}/${state.bestScore.total})</span>
              </div>
            </div>
          </div>
        </div>
      `;

      bindSimDropdowns();

      const missedBtn = document.getElementById('quizPracticeMissedBtn');
      if (missedBtn) {
        missedBtn.addEventListener('click', () => {
          state.quizMode = 'missed';
          state.quizLevelFilter = 'ALL';
          buildQuizDeck({ shuffle: true, resetSession: true });
          renderActiveSection();
        });
      }

      document.getElementById('quizReviewBtn').addEventListener('click', () => {
        state.quizFinished = false;
        state.quizReviewing = true;
        state.quizIdx = 0;
        renderActiveSection();
      });

      document.getElementById('quizRestartBtn').addEventListener('click', () => {
        buildQuizDeck({ shuffle: true, resetSession: true });
        renderActiveSection();
      });
      return;
    }

    // ---------- ESTADO VACÍO (ej. Banco de falladas en 0 o filtro sin resultados) ----------
    if (total === 0) {
      stopQuizTimer();
      const emptyMsg = state.quizMode === 'missed'
        ? '¡Excelente! No tienes reactivos pendientes en tu banco de errores. Cambia a Modo Estudio o Modo Examen para seguir practicando.'
        : 'No hay reactivos para el filtro de nivel seleccionado en este módulo.';
      stage.innerHTML = `
        <div class="hud-card">
          ${renderHeaderHtml('')}
          <div class="hud-inner-card slide-card-wrap">
            <p class="body-text">${escapeHtml(emptyMsg)}</p>
            <div style="margin-top:0.9rem;display:flex;gap:0.6rem;flex-wrap:wrap;">
              <button type="button" id="quizBackStudyBtn" class="hud-btn hud-btn-sm">VOLVER A MODO ESTUDIO</button>
              <button type="button" id="quizResetFilterBtn" class="hud-btn hud-btn-sm">VER TODOS LOS NIVELES</button>
            </div>
          </div>
        </div>
      `;
      bindSimDropdowns();
      document.getElementById('quizBackStudyBtn').addEventListener('click', () => {
        state.quizMode = 'study';
        state.quizLevelFilter = 'ALL';
        buildQuizDeck({ resetSession: true });
        renderActiveSection();
      });
      document.getElementById('quizResetFilterBtn').addEventListener('click', () => {
        state.quizLevelFilter = 'ALL';
        buildQuizDeck({ resetSession: true });
        renderActiveSection();
      });
      return;
    }

    // ---------- SESIÓN ACTIVA DE REACTIVO ----------
    if (!state.quizReviewing) startQuizTimer();

    const item = deck[state.quizIdx];
    const picked = state.quizAnswers[item.id];
    const isAnswered = picked !== undefined;
    const isFlagged = Boolean(state.quizFlags[item.id]);
    const struckMap = state.quizStruck[item.id] || {};
    const revealTruth = state.quizReviewing || (state.quizMode !== 'exam' && isAnswered);

    const progressHtml = deck.map((q, idx) => {
      const ans = state.quizAnswers[q.id];
      const flg = state.quizFlags[q.id];
      let cls = '';
      if (state.quizReviewing || (state.quizMode !== 'exam' && ans !== undefined)) {
        cls = ans === q.ans ? 'is-ok' : (ans !== undefined ? 'is-err' : '');
      } else if (flg) {
        cls = 'is-flag';
      } else if (idx === state.quizIdx || ans !== undefined) {
        cls = 'active';
      }
      return `<span class="${cls}"></span>`;
    }).join('');

    const levelBtnsHtml = [
      { id: 'ALL', label: 'TODOS' },
      { id: 'SATISFACTORIO', label: 'SAT' },
      { id: 'SOBRESALIENTE', label: 'SOB' }
    ].map((lv) => `
      <button type="button" class="hud-btn hud-btn-sm ${state.quizLevelFilter === lv.id ? 'active' : ''}" data-quiz-level="${lv.id}" title="Filtrar por nivel EGEL">
        ${lv.label}
      </button>
    `).join('');

    const optionsHtml = item.opts.map((opt, idx) => {
      let cls = '';
      if (revealTruth) {
        if (idx === item.ans) cls = 'correct';
        else if (idx === picked) cls = 'wrong';
      } else if (idx === picked) {
        cls = 'selected';
      }
      const isStruck = Boolean(struckMap[idx]) && !revealTruth;
      if (isStruck) cls += ' struck';

      return `
        <div class="quiz-opt-row">
          <button type="button" class="quiz-option ${cls.trim()}" data-opt-idx="${idx}" ${revealTruth ? 'disabled' : ''}>
            <span class="hud-key">${String.fromCharCode(65 + idx)}</span>
            <span>${opt}</span>
          </button>
          ${!revealTruth ? `
            <button type="button" class="quiz-strike-btn ${isStruck ? 'active' : ''}" data-strike-idx="${idx}" title="Tachar/descartar opción">⊘</button>
          ` : ''}
        </div>
      `;
    }).join('');

    const dotsHtml = deck.map((q, idx) => {
      const ans = state.quizAnswers[q.id];
      const classes = ['quiz-dot'];
      if (idx === state.quizIdx) classes.push('current');
      else if (state.quizReviewing || (state.quizMode !== 'exam' && ans !== undefined)) {
        if (ans === q.ans) classes.push('ok');
        else if (ans !== undefined) classes.push('err');
      } else if (ans !== undefined) {
        classes.push('answered');
      }
      if (state.quizFlags[q.id]) classes.push('flagged');
      return `<button type="button" class="${classes.join(' ')}" data-jump-q="${idx}" title="Ir al reactivo ${pad2(idx + 1)}">${pad2(idx + 1)}</button>`;
    }).join('');

    const progressPct = total ? Math.round((answeredCount / total) * 100) : 0;

    function buildRationaleHtml() {
      const isOk = picked === item.ans;
      const correctLetter = String.fromCharCode(65 + item.ans);
      const pickedLetter = picked !== undefined ? String.fromCharCode(65 + picked) : '';
      const rat = item.rationale || {};
      const correctText = rat.correct || item.exp || '';
      const wrongMap = rat.wrong || {};

      let selectedWrongHtml = '';
      if (!isOk && picked !== undefined) {
        const whyPicked = wrongMap[picked]
          || 'Esta opción no corresponde al fundamento técnico ni al criterio clínico/normativo evaluado en el reactivo.';
        selectedWrongHtml = `
          <div class="quiz-rat-block">
            <span class="quiz-rat-label err">Por qué tu elección (${pickedLetter}) es incorrecta</span>
            <div>${whyPicked}</div>
          </div>
        `;
      }

      const otherWrongItems = item.opts
        .map((_, idx) => ({ idx, letter: String.fromCharCode(65 + idx), text: wrongMap[idx] }))
        .filter((o) => o.idx !== item.ans && (isOk || o.idx !== picked) && o.text);

      const othersHtml = otherWrongItems.length > 0 ? `
        <div class="quiz-rat-block">
          <span class="quiz-rat-label muted">${isOk ? 'Por qué se descartan las demás opciones' : 'Descarte de las otras opciones'}</span>
          <ul class="quiz-rat-list">
            ${otherWrongItems.map((o) => `<li><strong>Opción ${o.letter}:</strong> ${o.text}</li>`).join('')}
          </ul>
        </div>
      ` : '';

      const egelKeyHtml = rat.egelKey ? `
        <div class="quiz-rat-key">
          <span class="hud-label accent-text" style="font-weight:700;">CLAVE EGEL //</span>
          <span>${rat.egelKey}</span>
        </div>
      ` : '';

      return `
        <div class="quiz-rationale ${isOk ? 'ok' : 'err'}">
          <div class="quiz-rat-spine" aria-hidden="true"></div>
          <div class="quiz-rat-panel">
            <div class="quiz-rationale-head">
              <span class="quiz-rat-title">
                <span class="quiz-rat-icon" aria-hidden="true">${isOk ? '✓' : '!'}</span>
                <span>${isOk ? 'RESPUESTA CORRECTA' : 'RESPUESTA INCORRECTA'}</span>
              </span>
            </div>
            <div class="quiz-rat-subband">
              <span>RESPUESTA CORRECTA: OPCIÓN ${correctLetter}</span>
              <span>${isOk ? '✦' : '✦ REVISAR FUNDAMENTO'}</span>
            </div>
            <div class="quiz-rat-content">
              ${selectedWrongHtml}
              <div class="quiz-rat-block">
                <span class="quiz-rat-label ok">Por qué la opción ${correctLetter} es correcta</span>
                <div>${correctText}</div>
              </div>
              ${othersHtml}
              ${egelKeyHtml}
            </div>
          </div>
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="hud-card">
        ${renderHeaderHtml(`
          <div class="hud-stepper-wrap">
            <div class="hud-stepper">
              <button type="button" id="quizPrevBtn" aria-label="Reactivo anterior" title="Reactivo anterior (Shift + ←)">◁</button>
              <span>REACTIVO ${pad2(state.quizIdx + 1)} / ${pad2(total)}</span>
              <button type="button" id="quizNextTopBtn" aria-label="Reactivo siguiente" title="Reactivo siguiente (Shift + →)">▷</button>
            </div>
            <div class="hud-progress" aria-hidden="true">${progressHtml}</div>
          </div>
        `)}

        <!-- ZONA 4.2: Franja de controles -->
        <div class="hud-controls-bar">
          <div class="hud-controls-topic">
            <span class="accent-text">Simulador //</span>
            <span>${escapeHtml(state.quizReviewing ? 'Revisión de respuestas' : modeMeta[state.quizMode].code)}</span>
            <span class="quiz-timer">⏱ <span id="quizTimerVal">${formatTimer(state.quizSeconds)}</span></span>
            <span class="caption-text font-hud" style="font-size:0.72rem;">${answeredCount}/${total}</span>
          </div>
          <div class="hud-controls-switches" style="gap:0.55rem;">
            <div class="lab-toolbar">${levelBtnsHtml}</div>
            <button type="button" id="quizShuffleBtn" class="hud-btn hud-btn-sm" title="Barajar orden de reactivos">MEZCLAR ⇄</button>
            <button type="button" id="quizFlagBtn" class="hud-btn hud-btn-sm ${isFlagged ? 'active' : ''}" title="Marcar reactivo con duda">⚑ ${isFlagged ? 'MARCADA' : 'DUDA'}</button>
            ${levelBadgeHtml(item.level || 'SATISFACTORIO')}
          </div>
        </div>

        <!-- Barra de progreso de sesión debajo de Zona 4.2 -->
        <div class="quiz-progress-strip">
          <div class="quiz-progress-head">
            <span>PROGRESO DE RESPUESTAS</span>
            <span class="accent-text">${answeredCount} / ${total} (${progressPct}%)</span>
          </div>
          <div class="hud-meter-track" role="progressbar" aria-valuenow="${progressPct}" aria-valuemin="0" aria-valuemax="100">
            <div class="hud-meter-fill" style="width:${progressPct}%;"></div>
          </div>
        </div>

        <!-- ZONA 4.3: Tarjeta del Reactivo + Mapa rápido -->
        <div class="lab-body-stack" style="margin-top:0.75rem;">
          <article class="hud-inner-card">
            <div class="quiz-meta-row">
              <div class="hud-badge-row">
                <span class="slide-diap-tag">[ REACT-${pad2(state.quizIdx + 1)} ]</span>
                <span class="caption-text font-hud" style="font-size:0.72rem;">${escapeHtml(item.modCode)} // ${escapeHtml(item.refNote || 'EGEL PLUS QFB')}</span>
              </div>
              <div class="hud-badge-row">
                ${isFlagged ? '<span class="quiz-flag-pill">⚑ REVISAR DUDA</span>' : ''}
                ${!revealTruth ? '<span class="caption-text font-hud" style="font-size:0.7rem;">⊘ TACHAR DISTRACTOR</span>' : ''}
              </div>
            </div>

            ${item.stem ? `<div class="quiz-stem">${item.stem}</div>` : ''}
            <p class="quiz-question">${item.q}</p>
            <div class="quiz-options">${optionsHtml}</div>

            ${revealTruth ? buildRationaleHtml() : ''}

            <div class="quiz-footer">
              <span class="lab-caption" style="margin-top:0;">
                ${state.quizMode === 'exam' && !state.quizReviewing
                  ? `Modo Examen activo · Puedes cambiar tu respuesta o marcar dudas (${flaggedCount}) antes de entregar.`
                  : 'Haz clic en Siguiente o usa el mapa inferior para moverte entre reactivos.'}
              </span>
              <div class="quiz-footer-actions">
                ${state.quizReviewing ? `
                  <button type="button" id="quizBackBenchBtn" class="hud-btn hud-btn-sm">VOLVER AL BENCHMARK</button>
                ` : state.quizMode === 'exam' ? `
                  ${state.quizIdx < total - 1 ? '<button type="button" id="quizAdvanceBtn" class="hud-btn hud-btn-sm">SIGUIENTE →</button>' : ''}
                  <button type="button" id="quizSubmitExamBtn" class="hud-btn">ENTREGAR EXAMEN (${answeredCount}/${total})</button>
                ` : isAnswered ? `
                  <button type="button" id="quizAdvanceBtn" class="hud-btn">
                    ${state.quizIdx === total - 1 || answeredCount === total ? 'VER BENCHMARK →' : 'SIGUIENTE REACTIVO →'}
                  </button>
                ` : ''}
              </div>
            </div>
          </article>

          <!-- Mapa rápido de reactivos -->
          <div class="hud-inner-card quiz-map-bar">
            <span class="font-hud caption-text" style="font-size:0.7rem;">MAPA DE REACTIVOS ${flaggedCount ? `· ⚑ ${flaggedCount} DUDA(S)` : ''}</span>
            <div class="quiz-map-dots">${dotsHtml}</div>
          </div>
        </div>
      </div>
    `;

    bindSimDropdowns();

    document.getElementById('quizPrevBtn').addEventListener('click', () => stepQuizItem(-1));
    document.getElementById('quizNextTopBtn').addEventListener('click', () => stepQuizItem(1));

    stage.querySelectorAll('[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => answerQuizOption(parseInt(btn.dataset.optIdx, 10)));
    });

    stage.querySelectorAll('[data-strike-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.strikeIdx, 10);
        if (!state.quizStruck[item.id]) state.quizStruck[item.id] = {};
        state.quizStruck[item.id][idx] = !state.quizStruck[item.id][idx];
        renderActiveSection();
      });
    });

    stage.querySelectorAll('[data-quiz-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizLevelFilter = btn.dataset.quizLevel;
        buildQuizDeck({ resetSession: true });
        renderActiveSection();
      });
    });

    document.getElementById('quizShuffleBtn').addEventListener('click', () => {
      buildQuizDeck({ shuffle: true, resetSession: true });
      renderActiveSection();
    });

    document.getElementById('quizFlagBtn').addEventListener('click', () => {
      state.quizFlags[item.id] = !state.quizFlags[item.id];
      renderActiveSection();
    });

    stage.querySelectorAll('[data-jump-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizIdx = parseInt(btn.dataset.jumpQ, 10);
        renderActiveSection();
      });
    });

    const advBtn = document.getElementById('quizAdvanceBtn');
    if (advBtn) advBtn.addEventListener('click', advanceQuiz);

    const submitExamBtn = document.getElementById('quizSubmitExamBtn');
    if (submitExamBtn) submitExamBtn.addEventListener('click', finishExamSession);

    const backBenchBtn = document.getElementById('quizBackBenchBtn');
    if (backBenchBtn) {
      backBenchBtn.addEventListener('click', () => {
        state.quizReviewing = false;
        state.quizFinished = true;
        renderActiveSection();
      });
    }
  });

  function bindSimDropdowns() {
    const modTrig = document.getElementById('quizModuleTrigger');
    const modMenu = document.getElementById('quizModuleMenu');
    const modeTrig = document.getElementById('quizModeTrigger');
    const modeMenu = document.getElementById('quizModeMenu');
    if (!modTrig || !modMenu || !modeTrig || !modeMenu) return;

    modTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      modeMenu.classList.remove('open');
      modeTrig.setAttribute('aria-expanded', 'false');
      const isOpen = modMenu.classList.toggle('open');
      modTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    modMenu.querySelectorAll('[data-quiz-mod]').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.quizModuleIdx = parseInt(opt.dataset.quizMod, 10);
        if (state.quizMode === 'missed') state.quizMode = 'study';
        buildQuizDeck({ resetSession: true });
        savePersistedState();
        renderActiveSection();
      });
    });

    modeTrig.addEventListener('click', (e) => {
      e.stopPropagation();
      modMenu.classList.remove('open');
      modTrig.setAttribute('aria-expanded', 'false');
      const isOpen = modeMenu.classList.toggle('open');
      modeTrig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    modeMenu.querySelectorAll('[data-quiz-mode]').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.quizMode = opt.dataset.quizMode;
        buildQuizDeck({ shuffle: state.quizMode === 'exam', resetSession: true });
        renderActiveSection();
      });
    });
  }

  function stepQuizItem(dir) {
    const total = state.quizDeck.length;
    if (!total) return;
    closePopover(true);
    state.quizIdx = (state.quizIdx + dir + total) % total;
    renderActiveSection();
  }

  function answerQuizOption(optIdx) {
    const item = state.quizDeck[state.quizIdx];
    if (state.quizFinished || state.quizReviewing || !item) return;
    if (optIdx < 0 || optIdx >= item.opts.length) return;

    if (state.quizMode === 'exam') {
      state.quizAnswers[item.id] = optIdx;
      renderActiveSection();
      return;
    }

    if (state.quizAnswers[item.id] !== undefined) return;
    state.quizAnswers[item.id] = optIdx;
    syncMissedBank(item.id, optIdx === item.ans);
    renderActiveSection();
  }

  function finishExamSession() {
    state.quizDeck.forEach((q) => {
      syncMissedBank(q.id, state.quizAnswers[q.id] === q.ans);
    });
    state.quizFinished = true;
    state.quizReviewing = false;
    stopQuizTimer();
    renderActiveSection();
  }

  function advanceQuiz() {
    const total = state.quizDeck.length;
    if (!total) return;
    if (state.quizMode === 'exam') {
      if (state.quizIdx < total - 1) state.quizIdx++;
      renderActiveSection();
      return;
    }
    const answeredCount = state.quizDeck.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    if (state.quizIdx === total - 1 || answeredCount === total) {
      state.quizFinished = true;
      stopQuizTimer();
    } else {
      state.quizIdx++;
    }
    renderActiveSection();
  }

  /* ==========================================================================
     EVENTOS GLOBALES DEL CHASIS, TECLADO Y POPOVERS
     ========================================================================== */
  function bindChassisEvents() {
    document.getElementById('themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    document.getElementById('openBibBtn').addEventListener('click', openBibliographyModal);

    document.querySelectorAll('#hudTabs .hud-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchSection(tab.dataset.target));
    });

    document.getElementById('navPrev').addEventListener('click', () => navigateBar3(-1));
    document.getElementById('navNext').addEventListener('click', () => navigateBar3(1));

    // Popover close & hover grace
    const pop = document.getElementById('hudPopover');
    document.getElementById('popoverClose').addEventListener('click', () => closePopover(true));
    pop.addEventListener('mouseenter', () => clearTimeout(popoverHideTimer));
    pop.addEventListener('mouseleave', () => schedulePopoverClose());
    pop.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-bib]')) openBibliographyModal();
    });

    // Modal close
    const modalBackdrop = document.getElementById('hudModalBackdrop');
    document.getElementById('modalClose').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    // Delegación para .key-concept (hover + click) y sup.ref (click)
    const stage = document.getElementById('sectionStage');

    stage.addEventListener('mouseover', (e) => {
      const term = e.target.closest('.key-concept');
      if (!term || popoverPinned) return;
      openGlossaryPopover(term, false);
    });

    stage.addEventListener('mouseout', (e) => {
      const term = e.target.closest('.key-concept');
      if (!term) return;
      schedulePopoverClose();
    });

    stage.addEventListener('click', (e) => {
      const term = e.target.closest('.key-concept');
      if (term) {
        e.stopPropagation();
        if (popoverPinned && activeTriggerEl === term) {
          closePopover(true);
        } else {
          openGlossaryPopover(term, true);
        }
        return;
      }

      const ref = e.target.closest('sup.ref');
      if (ref) {
        e.stopPropagation();
        if (popoverPinned && activeTriggerEl === ref) {
          closePopover(true);
        } else {
          openReferencePopover(ref);
        }
      }
    });

    stage.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const term = e.target.closest('.key-concept');
      if (term) {
        e.preventDefault();
        openGlossaryPopover(term, true);
        return;
      }
      const ref = e.target.closest('sup.ref');
      if (ref) {
        e.preventDefault();
        openReferencePopover(ref);
      }
    });

    // Cerrar popover y dropdowns al hacer clic fuera
    function closeAllDropdowns() {
      [
        ['moduleMenu', 'moduleTrigger'],
        ['topicMenu', 'topicTrigger'],
        ['labModuleMenu', 'labModuleTrigger'],
        ['labTechMenu', 'labTechTrigger'],
        ['caseModuleMenu', 'caseModuleTrigger'],
        ['caseItemMenu', 'caseItemTrigger'],
        ['normModuleMenu', 'normModuleTrigger'],
        ['normItemMenu', 'normItemTrigger'],
        ['quizModuleMenu', 'quizModuleTrigger'],
        ['quizModeMenu', 'quizModeTrigger']
      ].forEach(([mId, tId]) => {
        const m = document.getElementById(mId);
        const t = document.getElementById(tId);
        if (m) m.classList.remove('open');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }

    document.addEventListener('click', (e) => {
      const popEl = document.getElementById('hudPopover');
      if (popEl && popEl.classList.contains('open') && !popEl.contains(e.target) && !e.target.closest('.key-concept, sup.ref')) {
        closePopover(true);
      }
      if (!e.target.closest('#moduleDropdown, #topicDropdown, #labModuleDropdown, #labTechDropdown, #caseModuleDropdown, #caseItemDropdown, #normModuleDropdown, #normItemDropdown, #quizModuleDropdown, #quizModeDropdown')) {
        closeAllDropdowns();
      }
    });

    // Atajos de teclado globales
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

      if (e.key === 'Escape') {
        closePopover(true);
        closeModal();
        closeAllDropdowns();
        return;
      }

      // Teclas 1..N -> Secciones (Barra 2)
      if (!e.ctrlKey && !e.altKey && !e.metaKey) {
        const idx = parseInt(e.key, 10) - 1;
        if (!Number.isNaN(idx) && idx >= 0 && idx < COURSE.sections.length) {
          switchSection(COURSE.sections[idx].id);
          return;
        }
      }

      const sec = getActiveSectionObj();

      // En Teoría: Shift + ←/→ o [ / ] cambian Diapositivas; en Lab cambian Técnicas
      if (sec.renderer === 'teoria') {
        if ((e.shiftKey && e.key === 'ArrowRight') || e.key === ']') {
          stepSlide(1);
          return;
        }
        if ((e.shiftKey && e.key === 'ArrowLeft') || e.key === '[') {
          stepSlide(-1);
          return;
        }
      }

      if (sec.renderer === 'lab') {
        if ((e.shiftKey && e.key === 'ArrowRight') || e.key === ']') {
          stepLabTechnique(1);
          return;
        }
        if ((e.shiftKey && e.key === 'ArrowLeft') || e.key === '[') {
          stepLabTechnique(-1);
          return;
        }
      }

      if (sec.renderer === 'casos') {
        if ((e.shiftKey && e.key === 'ArrowRight') || e.key === ']') {
          stepClinicalCase(1);
          return;
        }
        if ((e.shiftKey && e.key === 'ArrowLeft') || e.key === '[') {
          stepClinicalCase(-1);
          return;
        }
      }

      if (sec.renderer === 'normativa') {
        if ((e.shiftKey && e.key === 'ArrowRight') || e.key === ']') {
          stepNormItem(1);
          return;
        }
        if ((e.shiftKey && e.key === 'ArrowLeft') || e.key === '[') {
          stepNormItem(-1);
          return;
        }
      }

      if (sec.renderer === 'simulador' && !state.quizFinished) {
        if ((e.shiftKey && e.key === 'ArrowRight') || e.key === ']') {
          stepQuizItem(1);
          return;
        }
        if ((e.shiftKey && e.key === 'ArrowLeft') || e.key === '[') {
          stepQuizItem(-1);
          return;
        }
      }

      if (e.key === 'ArrowRight') {
        navigateBar3(1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        navigateBar3(-1);
        return;
      }

      // Simulador: Enter para avanzar tras responder (sin atajos A-D accidentales)
      if (sec.renderer === 'simulador' && !state.quizFinished && !state.quizReviewing) {
        const curItem = state.quizDeck[state.quizIdx];
        if (e.key === 'Enter' && curItem && state.quizAnswers[curItem.id] !== undefined) {
          advanceQuiz();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (activeTriggerEl && document.getElementById('hudPopover')?.classList.contains('open')) {
        positionPopover(activeTriggerEl);
      }
    });
  }

  /* ---------- ARRANQUE DEL MOTOR ---------- */
  function resolvePreviewAreaParam() {
    try {
      const params = new URLSearchParams(global.location?.search || '');
      const fromQuery = String(params.get('area') || '').trim().toUpperCase();
      if (EGEL_AREAS[fromQuery]) return fromQuery;
    } catch (_) {}
    const fromHash = String(global.location?.hash || '').replace(/^#/, '').trim().toUpperCase();
    if (EGEL_AREAS[fromHash]) return fromHash;
    return null;
  }

  function init(courseData) {
    COURSE = courseData || global.COURSE_DATA;
    if (!COURSE) {
      console.error('[CyberMed] No se encontró window.COURSE_DATA.');
      return;
    }

    // Permitir adaptar la plantilla demo a cualquiera de las 3 áreas vía ?area=AREA-0X
    if (COURSE.meta?.allowAreaPreview) {
      const previewArea = resolvePreviewAreaParam();
      if (previewArea) COURSE.meta.activeArea = previewArea;
    }

    // Registrar vistas personalizadas declaradas en la propia materia (si existen)
    if (COURSE.customRenderers && typeof COURSE.customRenderers === 'object') {
      Object.keys(COURSE.customRenderers).forEach((name) => {
        registerRenderer(name, COURSE.customRenderers[name]);
      });
    }

    STORAGE_KEY = `cybermed_course_${normalizeKey(COURSE.meta?.id || COURSE.meta?.name || 'plantilla').replace(/\s+/g, '_')}`;
    buildGlossaryIndex();
    loadPersistedState();
    buildChassis();
    applyTheme(state.theme);
    switchSection(state.activeSection, false);
  }

  const PublicAPI = {
    version: '2.0.0',
    areas: EGEL_AREAS,
    registerRenderer,
    init,
    switchSection,
    rerender: () => renderActiveSection(),
    openBibliography: openBibliographyModal
  };

  global.CyberMed = PublicAPI;

  document.addEventListener('DOMContentLoaded', () => {
    if (global.COURSE_DATA) init(global.COURSE_DATA);
  });
})(window);
