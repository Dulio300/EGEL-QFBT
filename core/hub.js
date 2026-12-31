/* ==========================================================================
   CYBER-MED UI v2.0 // MOTOR DEL HUB PRINCIPAL (EGEL PLUS QFB)
   Ligero, 100% offline (file://), lee progreso en vivo desde localStorage
   ========================================================================== */
(function (global) {
  'use strict';

  const THEME_KEY = 'cybermed_theme';
  const HUB_STATE_KEY = 'cybermed_hub_state';

  const pad2 = (n) => String(n).padStart(2, '0');

  /* Íconos SVG geométricos monocromáticos por materia (100% offline, heredan color del tema) */
  const SUBJECT_ICONS = {
    // ÁREA 01 — ANÁLISIS DE MUESTRAS CLÍNICAS
    'quimica-analitica': '<path d="M9 3h6M10 3v5.2L5.2 17.5A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-3L14 8.2V3"/><path d="M7.8 14.5h8.4"/><circle cx="10.5" cy="17.2" r="0.9" fill="currentColor" stroke="none"/><circle cx="13.8" cy="16.6" r="0.7" fill="currentColor" stroke="none"/>',
    'bioquimica-clinica': '<path d="M8 3.4h8M9.2 3.4v13.2a2.8 2.8 0 0 0 5.6 0V3.4"/><path d="M9.2 12.2c1-.5 1.9-.5 2.8 0s1.8.5 2.8 0"/><path d="M13 6.8h1.8M13.4 9.2h1.4" opacity="0.7"/><circle cx="11.1" cy="15.4" r="0.8" fill="currentColor" stroke="none"/><circle cx="13" cy="14.2" r="0.6" fill="currentColor" stroke="none"/>',
    'hematologia': '<path d="M12 3C12 3 5.8 10.2 5.8 14.8a6.2 6.2 0 0 0 12.4 0C18.2 10.2 12 3 12 3z"/><path d="M9 14.8a3 3 0 0 0 2.1 2.8" opacity="0.72"/>',
    'parasitologia': '<path d="M4.2 16.5c1.1-3.8 3-6.6 5.6-6.6 2.1 0 2.5 3.1 4.1 3.1 1.5 0 2.6-2.4 3.3-4.6.4-1.3 2.5-1.1 2.7.4.3 2.5-1.4 7.4-5.5 7.6-2.4.1-3.1-2.8-4.5-2.8-1.4 0-2.5 2.1-3.2 4-.5 1.3-2.9.6-2.5-1.1z"/><circle cx="18.3" cy="9.2" r="0.75" fill="currentColor" stroke="none"/><path d="M14.4 13.4v2.4M10.4 10.6v2.4M6.6 13.6l1.4 1.6"/>',
    'uroanalisis': '<path d="M13.2 3.8c-4.4 0-7.4 3.6-7.4 8.2s3 8.2 7.4 8.2c2.6 0 4.2-1.4 4.2-3.4 0-1.6-1.1-2.6-1.1-4.8s1.1-3.2 1.1-4.8c0-2-1.6-3.4-4.2-3.4z"/><path d="M16.3 10.4h3.2M16.3 12.2h2.1c1 0 1.4.8 1.4 2.2v5.8"/><path d="M11.9 8.2c-1.8.8-2.6 2.2-2.6 3.8s.8 3 2.6 3.8" opacity="0.65"/>',
    'bacteriologia': '<rect x="7.5" y="9.2" width="9" height="5.6" rx="2.8" transform="rotate(-28 12 12)"/><path d="M10.2 12.5c.8-.6 1.4.4 2.2-.2.6-.4 1-.9 1.6-.6" opacity="0.7"/><path d="M8.2 14.2c-1.6.9-2.2 2.4-4 2.8M9.4 15.6c-.8 1.6-1.8 2.8-3.4 3.8M15.8 9.8c1.5-.8 2.4-2.1 4-2.5M14.2 8.2c.8-1.6 1.8-2.6 3.4-3.4M16.4 12.2c1.6.4 2.8 1.4 4 1M7.6 11.8c-1.6-.4-2.8-1.2-4-.8"/>',
    'inmunologia': '<path d="M10.6 20.5v-8.3L5.4 6.4M13.4 20.5v-8.3l5.2-5.8"/><path d="M10.6 13.6h2.8M10.6 15.6h2.8"/><path d="M7.8 4.4 3.6 9.1M16.2 4.4l4.2 4.7"/><path d="M6.4 7.5 4.9 6.2M17.6 7.5l1.5-1.3"/>',
    'banco-de-sangre': '<rect x="6" y="5.5" width="12" height="14.5" rx="2"/><path d="M9 5.5V3.5h6v2"/><path d="M12 9.4v5.6M9.2 12.2h5.6"/><path d="M9.5 20v1.8M14.5 20v1.8"/>',
    'biologia-molecular': '<g transform="rotate(35 12 12)"><path d="M8.2 2.5C8.2 6.8 15.8 7.4 15.8 12s-7.6 5.2-7.6 9.5"/><path d="M15.8 2.5C15.8 6.8 8.2 7.4 8.2 12s7.6 5.2 7.6 9.5"/><path d="M8.8 4.6h6.4M10.4 7.2h3.2M8.6 12h6.8M10.4 16.8h3.2M8.8 19.4h6.4"/><circle cx="8.2" cy="2.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="15.8" cy="2.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="8.2" cy="21.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="15.8" cy="21.5" r="0.9" fill="currentColor" stroke="none"/></g>',
    'bioestadistica': '<path d="M3.5 19h17"/><path d="M4.2 18.5c2.6 0 3.7-2.6 4.7-6.8C9.8 8 10.7 5.5 12 5.5s2.2 2.5 3.1 6.2c1 4.2 2.1 6.8 4.7 6.8"/><path d="M12 5.5V19" stroke-dasharray="2 2"/>',
    'gestion-legislacion-lab': '<path d="M12 3.2 5 6v5.8c0 4.4 2.9 7.5 7 9 4.1-1.5 7-4.6 7-9V6z"/><path d="m8.8 12.2 2.2 2.2 4.5-4.6"/>',
    'biologia-celular': '<path d="M7.5 5.5 6.4 3.2M9.8 6.4 11.8 4.2M5.5 7.8 3 7.2M5.6 10.6 3.5 12.8M7.8 11.8 7 14.5"/><circle cx="7.8" cy="8.8" r="3"/><circle cx="7.8" cy="8.8" r="1" fill="currentColor" stroke="none"/><path d="M10.2 10.6 17.5 16.5"/><rect x="11.2" y="10.8" width="2.8" height="1.8" rx="0.8" transform="rotate(39 12.6 11.7)"/><rect x="14.4" y="13.4" width="2.8" height="1.8" rx="0.8" transform="rotate(39 15.8 14.3)"/><path d="M17.5 16.5 20.8 16M17.5 16.5 20.2 19.6M17.5 16.5 16.8 20.5"/>',
    'bioquimica': '<circle cx="8.6" cy="8.6" r="4"/><circle cx="15.4" cy="8.6" r="4"/><circle cx="8.6" cy="15.4" r="4"/><circle cx="15.4" cy="15.4" r="4"/><path d="M7.2 7.8c.8-.8 2-.8 2.8 0M14 7.8c.8-.8 2-.8 2.8 0M7.2 16.2c.8.8 2 .8 2.8 0M14 16.2c.8.8 2 .8 2.8 0"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
    'anatomia': '<path d="M12 3.2v6.6m0 0-2.6 2.2M12 9.8l2.6 2.2M10.6 5.2h2.8M10.6 7.4h2.8"/><path d="M9.8 7.8C6.5 8 4 11.4 4 15.6c0 2.6 1.5 4.2 3.5 4.2 1.6 0 2.7-1.1 2.7-3.2V7.8z"/><path d="M14.2 7.8c3.3.2 5.8 3.6 5.8 7.8 0 2.6-1.5 4.2-3.5 4.2-1.6 0-2.7-1.1-2.7-3.2V7.8z"/><path d="M7.6 13.6l1.8-1.6M7.2 16l2.2-.8M16.4 13.6l-1.8-1.6M16.8 16l-2.2-.8" opacity="0.65"/>',
    'histologia': '<path d="M9.6 3.4h3.4v7.4H9.6zM10.5 3.4V2.3h1.6v1.1M11.3 10.8v2.2M6.8 15h9.2M5.2 20.4h13.6M8.2 20.4l1.8-5.4"/><path d="M13 6.8a6.2 6.2 0 0 1 2.8 11.8"/><circle cx="15.2" cy="12.2" r="1.2"/>',
    'histotecnologia': '<rect x="6.5" y="4.5" width="13.8" height="7.4" rx="0.9" transform="rotate(-12 13.4 8.2)"/><path d="M8.6 13.2 19.6 10.9"/><rect x="12.1" y="6.8" width="3.6" height="2.8" rx="0.4" transform="rotate(-12 13.9 8.2)"/><path d="M3.6 15.8c1.4-2.2 3.2-3.4 5.5-3.4h2.7c1 0 1.4.8 1.2 1.6-.2.8-1 1.2-2 1.2H8.6"/><path d="M3.6 15.8c.4 2.2 2 3.7 4.4 3.7h5.1c1.2 0 1.8-.9 1.6-1.8-.2-.8-1-1.3-2-1.3H9.4"/>',
    'anatomia-patologica': '<circle cx="10.6" cy="10.6" r="6.4"/><path d="M7.6 9a3.4 3.4 0 0 1 3-1.8" opacity="0.72"/><path d="m15.3 15.3 4.8 4.8" stroke-width="2.2"/>',
    'micologia': '<ellipse cx="9.6" cy="14.4" rx="4.2" ry="5.1"/><ellipse cx="6.6" cy="8.2" rx="2.1" ry="2.5"/><ellipse cx="16.4" cy="11.6" rx="3.4" ry="4.3"/><ellipse cx="18.8" cy="6.2" rx="1.6" ry="2"/><circle cx="9.6" cy="15.2" r="1.2"/><circle cx="16.4" cy="12.2" r="0.9"/>',
    'virologia': '<polygon points="12,2.8 16.4,5.3 16.4,9.8 12,12.3 7.6,9.8 7.6,5.3"/><path d="M10.4 12.3h3.2M12 12.3v5.4M10.8 14.1h2.4M10.8 15.8h2.4M9.6 17.7h4.8"/><path d="M9.6 17.7 5.8 19l-1.8 2.3M14.4 17.7l3.8 1.3 1.8 2.3M10.6 17.7l-2.6 2.5-.8 1.4M13.4 17.7l2.6 2.5.8 1.4"/>',

    // ÁREA 02 — DESARROLLO Y FABRICACIÓN FARMACÉUTICA
    'quimica-organica': '<polygon points="12,4 18.8,8 18.8,16 12,20 5.2,16 5.2,8"/><path d="M12 6.8 16.4 9.4M16.4 14.6 12 17.2M7.6 14.6V9.4"/>',
    'quimica-farmaceutica': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a5.5 5.5 0 0 1-7.3 7.3l-6.6 6.6a2.1 2.1 0 0 1-3-3l6.6-6.6a5.5 5.5 0 0 1 7.3-7.3z"/>',
    'analisis-instrumental': '<path d="M3.5 18.5h17"/><path d="M4.5 18.5h3l1.6-7.2 1.7 7.2h1.6l2.1-12 2.2 12h2.8"/><path d="M14.5 4.2v1.6" stroke-dasharray="1.5 1.5"/>',
    'biofarmacia-farmacocinetica': '<path d="M6.8 16.6c0-4 3.1-7 7-7 2.4 0 4.4 1.2 5.9 3.1.5.7.2 1.7-.7 1.9l-2.3.5c-.6 1-1.6 1.5-3 1.5H6.8z"/><circle cx="13.1" cy="8.2" r="2.3"/><circle cx="16.8" cy="12.4" r="0.85" fill="currentColor" stroke="none"/><path d="M6.8 16.3c-2.6 0-3.7-1.4-3.2-3.1.4-1.5 1.8-2.2 3-1.8M9.2 16.6v1.8M14.6 16.6v1.8"/>',
    'farmacologia': '<rect x="8.2" y="3.8" width="7.6" height="16.4" rx="3.8" transform="rotate(42 12 12)"/><path d="m9.4 9.2 5.2 5.6"/><path d="M13.8 7.5a2 2 0 0 1 2.2 1.2" opacity="0.72"/>',
    'toxicologia': '<path d="M12 3.6c-4.2 0-7.2 2.8-7.2 6.6 0 2.2 1 4 2.5 5.1v2.9h9.4v-2.9c1.5-1.1 2.5-2.9 2.5-5.1 0-3.8-3-6.6-7.2-6.6z"/><circle cx="9.4" cy="10.8" r="1.3" fill="currentColor" stroke="none"/><circle cx="14.6" cy="10.8" r="1.3" fill="currentColor" stroke="none"/><path d="M10.2 18.2v-2.2M12 18.2v-2.2M13.8 18.2v-2.2"/>',
    'operaciones-unitarias': '<circle cx="12" cy="12" r="3.4"/><path d="M12 4.2v2.4M12 17.4v2.4M4.2 12h2.4M17.4 12h2.4M6.5 6.5l1.7 1.7M15.8 15.8l1.7 1.7M17.5 6.5l-1.7 1.7M8.2 15.8l-1.7 1.7"/><circle cx="12" cy="12" r="6.6" stroke-dasharray="3.2 2.2"/>',
    'tecnologia-farmaceutica': '<path d="M4.5 11h15a7.5 7.5 0 0 1-15 0z"/><path d="M8 19.2h8M9.5 18.2v1M14.5 18.2v1"/><path d="m12.6 11 4.4-5.8a1.5 1.5 0 1 1 2.4 1.8L16.3 11"/>',
    'control-estadistico-calidad': '<path d="M3.8 6.5h16.4M3.8 17.5h16.4" stroke-dasharray="2.5 2"/><path d="M3.8 12h16.4" opacity="0.55"/><polyline points="4.5,14.5 8,9.2 11.5,13 15,8.2 19,11.2"/><circle cx="15" cy="8.2" r="1.2" fill="currentColor" stroke="none"/>',
    'aseguramiento-calidad': '<path d="M12 3.4 14.3 5l2.8-.2.8 2.7 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-.8 2.7-2.8-.2L12 20.6 9.7 19l-2.8.2-.8-2.7-2.4-1.5.8-2.7-.8-2.7 2.4-1.5.8-2.7 2.8.2z"/><path d="m9.2 12.1 2 2 3.8-4"/>',
    'biotecnologia-bioprocesos': '<rect x="8.5" y="3.2" width="7" height="2.6" rx="0.6"/><path d="M9.6 5.8v2.1M14.4 5.8v2.1"/><path d="M9.6 7.9 7.2 10v9.4a1.4 1.4 0 0 0 1.4 1.4h6.8a1.4 1.4 0 0 0 1.4-1.4V10l-2.4-2.1"/><path d="M7.2 13.8h9.6M10.2 16.4h3.6"/>',
    'quimica-inorganica': '<ellipse cx="12" cy="12" rx="8.8" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="8.8" ry="3.8" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="8.8" ry="3.8" transform="rotate(90 12 12)"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
    'fisicoquimica': '<path d="M10 4.5a2 2 0 0 1 4 0v9.2a3.6 3.6 0 1 1-4 0z"/><circle cx="12" cy="16.5" r="1.4" fill="currentColor" stroke="none"/><path d="M12 15.1v-5.5M16.5 7.5h2.8M16.5 10.5h2"/>',

    // ÁREA 03 — SERVICIOS FARMACÉUTICOS ASISTENCIALES
    'farmacologia-clinica': '<path d="M6.5 4.5v5a4.5 4.5 0 0 0 9 0v-5"/><path d="M11 14v2.2a3.8 3.8 0 0 0 7.6 0v-2.6"/><circle cx="18.6" cy="12" r="1.6"/><path d="M5.2 4.5h2.6M14.2 4.5h2.6"/>',
    'farmacoterapia': '<rect x="5.5" y="4.5" width="13" height="16" rx="1.6"/><path d="M9 4.5V3.2h6v1.3"/><path d="M8.8 10h6.4M8.8 13.5h4.2M8.8 17h6.4"/>',
    'farmacovigilancia': '<path d="M12 3.4 4.8 6.4v5.4c0 4.4 3 7.4 7.2 8.8 4.2-1.4 7.2-4.4 7.2-8.8V6.4z"/><path d="M12 8.5v4.2"/><circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none"/>',
    'farmacoepidemiologia': '<path d="M4 19.2h16"/><rect x="5.5" y="13.5" width="3" height="5.7"/><rect x="10.5" y="9.8" width="3" height="9.4"/><rect x="15.5" y="6.8" width="3" height="12.4"/><path d="M5.5 9.8 11 6.5l5.5-2"/>',
    'biofarmacia-asistencial': '<path d="m14.5 4.5 5 5M17 7l-9.5 9.5-3 .8.8-3L14.8 4.8"/><path d="m11.2 8.4 2.2 2.2M8.8 10.8 11 13"/>',
    'dispensacion-mezclas': '<rect x="6.5" y="4.5" width="11" height="11" rx="2"/><path d="M10 4.5V3h4v1.5M12 15.5v5.2M9.5 10h5M12 7.5v5"/><path d="M10.2 18.2h3.6"/>',
    'administracion-hospitalaria': '<rect x="4.5" y="5" width="15" height="15" rx="1.2"/><path d="M12 8.2v5.2M9.4 10.8h5.2"/><path d="M9.5 20v-3.8h5V20"/>',
    'legislacion-sanitaria': '<path d="M12 4.2v15.6M6.5 19.8h11M5.5 7.5h13"/><path d="m5.5 7.5-2.2 5.2h4.4zM18.5 7.5l-2.2 5.2h4.4z"/>',
    'farmacoeconomia': '<path d="M4.2 19h15.6"/><path d="M5.5 15.5 10 11l3.2 2.8 5.3-6.5"/><path d="M15 7.3h3.5v3.5"/>',
    'genetica': '<path d="M6.2 4.5c.6 3 1.4 5.2 2 7.5-.6 2.3-1.4 4.5-2 7.5M10.2 4.5c-.6 3-1.4 5.2-2 7.5.6 2.3 1.4 4.5 2 7.5"/><circle cx="8.2" cy="12" r="0.9" fill="currentColor" stroke="none"/><path d="M6.6 7.8h3.2M6.6 16.2h3.2"/><path d="M13.8 4.5c.6 3 1.4 5.2 2 7.5-.6 2.3-1.4 4.5-2 7.5M17.8 4.5c-.6 3-1.4 5.2-2 7.5.6 2.3 1.4 4.5 2 7.5"/><circle cx="15.8" cy="12" r="0.9" fill="currentColor" stroke="none"/><path d="M14.2 7.8h3.2M14.2 16.2h3.2"/>'
  };

  function getSubjectIconHtml(sub) {
    if (sub.iconSvg) return sub.iconSvg;
    const paths = SUBJECT_ICONS[sub.courseId];
    if (!paths) return escapeHtml(sub.initials || 'QFB');
    return `<svg class="hub-sub-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  }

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
            <div class="hub-sub-logo" title="${escapeHtml(sub.name)} (${escapeHtml(sub.initials)})">${getSubjectIconHtml(sub)}</div>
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
