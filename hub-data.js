/* ============================================================================
   CATÁLOGO CENTRAL DEL HUB — EGEL PLUS QFB (CYBER-MED UI v2.0)
   ----------------------------------------------------------------------------
   Cómo activar una materia cuando termines de armarla:
   1. Copia "plantilla/" dentro de "area-01/", "area-02/" o "area-03/" y renómbrala
      (ej. area-01/virologia/).
   2. Dentro de su index.html cambia "../core/" por "../../core/".
   3. En su data.js pon hubUrl: '../../index.html' y un meta.id único.
   4. Aquí abajo cambia status: 'pending' -> status: 'ready' y verifica su url
      y courseId (el mismo meta.id de su data.js para leer Benchmark y falladas).
   ============================================================================ */

window.HUB_DATA = {
  meta: {
    initials: 'QFB',
    title: 'CENTRO DE ESTUDIO',
    accentTitle: 'EGEL PLUS QFB',
    subtitle: 'PÁGINA PRINCIPAL // QUÍMICO FARMACÉUTICO BIOTECNÓLOGO',
    description:
      'Mapa centralizado de estudio para el semestre y el examen <strong>EGEL Plus QFB</strong> (140 reactivos disciplinares). Cada materia vive en su propia carpeta dentro de su área oficial y sincroniza automáticamente su mejor Benchmark y banco de errores.',
    templateUrl: './plantilla/index.html',
    templateCourseId: 'plantilla-base-qfb'
  },

  areas: [
    /* ========================================================================
       ÁREA 01 // ANÁLISIS DE MUESTRAS CLÍNICAS (50 REACTIVOS)
       ======================================================================== */
    {
      id: 'AREA-01',
      code: 'ÁREA-01',
      shortTab: 'ÁREA-01 · CLÍNICO (50)',
      folder: 'area-01',
      reactivos: 50,
      title: 'Análisis de Muestras Clínicas',
      summary:
        'Química analítica, bioquímica clínica, hematología, parasitología, uroanálisis, bacteriología, inmunología, banco de sangre, biología molecular, bioestadística y gestión/legislación de laboratorio.',
      satisfactorio:
        'Ejecutar etapas preanalítica, analítica y postanalítica (toma, resguardo, procesamiento e informes); aplicar control y aseguramiento de calidad, residuos (RPBI) e infraestructura normativa.',
      sobresaliente:
        'Correlacionar fisiopatología con resultados, detectar notificaciones sanitarias, operar criterios de banco de sangre, aplicar biología molecular diagnóstica y validar métodos analíticos.',
      subjects: [
        // --- MATERIAS ESENCIALES EGEL ---
        { courseId: 'quimica-analitica', initials: 'QA', name: 'Química Analítica', type: 'egel', status: 'pending', url: './area-01/quimica-analitica/index.html', note: 'Volumetría, equilibrios, calibración y validación.' },
        { courseId: 'bioquimica-clinica', initials: 'BC', name: 'Bioquímica Clínica', type: 'egel', status: 'pending', url: './area-01/bioquimica-clinica/index.html', note: 'Perfiles metabólicos, enzimas, electrolitos y correlación.' },
        { courseId: 'hematologia', initials: 'HM', name: 'Hematología', type: 'egel', status: 'pending', url: './area-01/hematologia/index.html', note: 'Biometría hemática, frotis, anemias, leucemias y hemostasia.' },
        { courseId: 'parasitologia', initials: 'PR', name: 'Parasitología', type: 'egel', status: 'pending', url: './area-01/parasitologia/index.html', note: 'Protozoos, helmintos, coproparasitoscópicos y morfología.' },
        { courseId: 'uroanalisis', initials: 'UR', name: 'Uroanálisis', type: 'egel', status: 'pending', url: './area-01/uroanalisis/index.html', note: 'Examen físico, químico, sedimento urinario y función renal.' },
        { courseId: 'bacteriologia', initials: 'BA', name: 'Bacteriología', type: 'egel', status: 'pending', url: './area-01/bacteriologia/index.html', note: 'Tinciones, medios de cultivo, pruebas bioquímicas y antibiograma.' },
        { courseId: 'inmunologia', initials: 'IN', name: 'Inmunología', type: 'egel', status: 'pending', url: './area-01/inmunologia/index.html', note: 'Inmunidad innata/adaptativa, ELISA, serología e hipersensibilidad.' },
        { courseId: 'banco-de-sangre', initials: 'BS', name: 'Banco de Sangre', type: 'egel', status: 'pending', url: './area-01/banco-de-sangre/index.html', note: 'NOM-253, grupos ABO/Rh, pruebas cruzadas y hemovigilancia.' },
        { courseId: 'biologia-molecular', initials: 'BM', name: 'Biología Molecular', type: 'egel', status: 'pending', url: './area-01/biologia-molecular/index.html', note: 'Extracción, PCR, qPCR, electroforesis y diagnóstico molecular.' },
        { courseId: 'bioestadistica', initials: 'BE', name: 'Bioestadística', type: 'egel', status: 'pending', url: './area-01/bioestadistica/index.html', note: 'Control estadístico, intervalos de referencia, sensibilidad y Z-score.' },
        { courseId: 'gestion-legislacion-lab', initials: 'GL', name: 'Gestión y Legislación de Lab.', type: 'egel', status: 'pending', url: './area-01/gestion-legislacion-lab/index.html', note: 'NOM-007, NOM-087 (RPBI), ISO 15189 y notificaciones sanitarias.' },

        // --- CONTENIDO EXTRA (SEMESTRE Y REFUERZO) ---
        { courseId: 'biologia-celular', initials: 'BL', name: 'Biología Celular', type: 'extra', status: 'pending', url: './area-01/biologia-celular/index.html', note: 'Organelos, señalización, ciclo celular y transporte de membrana.' },
        { courseId: 'bioquimica', initials: 'BQ', name: 'Bioquímica', type: 'extra', status: 'pending', url: './area-01/bioquimica/index.html', note: 'Biomoléculas, enzimología y rutas metabólicas base.' },
        { courseId: 'anatomia', initials: 'AN', name: 'Anatomía', type: 'extra', status: 'pending', url: './area-01/anatomia/index.html', note: 'Organización por aparatos y sistemas para correlación clínica.' },
        { courseId: 'histologia', initials: 'HS', name: 'Histología', type: 'extra', status: 'pending', url: './area-01/histologia/index.html', note: 'Tejidos fundamentales y arquitectura microscópica normal.' },
        { courseId: 'histotecnologia', initials: 'HT', name: 'Histotecnología', type: 'extra', status: 'pending', url: './area-01/histotecnologia/index.html', note: 'Fijación, inclusión en parafina, microtomía y tinciones especiales.' },
        { courseId: 'anatomia-patologica', initials: 'AP', name: 'Anatomía Patológica', type: 'extra', status: 'pending', url: './area-01/anatomia-patologica/index.html', note: 'Lesión celular, inflamación, neoplasias y correlación de biopsias.' },
        { courseId: 'micologia', initials: 'MC', name: 'Micología', type: 'extra', status: 'pending', url: './area-01/micologia/index.html', note: 'Micosis superficiales, subcutáneas, sistémicas y diagnóstico micológico.' },
        { courseId: 'virologia', initials: 'VR', name: 'Virología', type: 'extra', status: 'pending', url: './area-01/virologia/index.html', note: 'Clasificación de Baltimore, replicación, serología y diagnóstico viral.' }
      ]
    },

    /* ========================================================================
       ÁREA 02 // DESARROLLO Y FABRICACIÓN DE PRODUCTOS FARMACÉUTICOS (50)
       ======================================================================== */
    {
      id: 'AREA-02',
      code: 'ÁREA-02',
      shortTab: 'ÁREA-02 · FARMACÉUTICO (50)',
      folder: 'area-02',
      reactivos: 50,
      title: 'Desarrollo y Fabricación Farmacéutica',
      summary:
        'Química orgánica, química farmacéutica, análisis instrumental, biofarmacia y farmacocinética, farmacología, toxicología, operaciones unitarias, tecnología farmacéutica, control y aseguramiento de calidad y biotecnología.',
      satisfactorio:
        'Obtener y caracterizar principios activos; diseñar estudios preclínicos/clínicos, preformulación y formulación; aplicar pruebas farmacopeicas, estabilidad, intercambiabilidad y documentación.',
      sobresaliente:
        'Aplicar técnicas analíticas avanzadas (RMN, IR, masas, AA, cristalografía), evaluar actividad biológica y SAR, determinar interacciones fármaco-excipiente-empaque, validar procesos y gestionar OOS.',
      subjects: [
        // --- MATERIAS ESENCIALES EGEL ---
        { courseId: 'quimica-organica', initials: 'QO', name: 'Química Orgánica', type: 'egel', status: 'pending', url: './area-02/quimica-organica/index.html', note: 'Estereoquímica, grupos funcionales, mecanismos y síntesis.' },
        { courseId: 'quimica-farmaceutica', initials: 'QF', name: 'Química Farmacéutica', type: 'egel', status: 'pending', url: './area-02/quimica-farmaceutica/index.html', note: 'Relación estructura-actividad (SAR), diseño y metabolismo de fármacos.' },
        { courseId: 'analisis-instrumental', initials: 'AI', name: 'Análisis Instrumental', type: 'egel', status: 'pending', url: './area-02/analisis-instrumental/index.html', note: 'HPLC, GC, UV-Vis, IR, RMN, espectrometría de masas y AA.' },
        { courseId: 'biofarmacia-farmacocinetica', initials: 'BF', name: 'Biofarmacia y Farmacocinética', type: 'egel', status: 'pending', url: './area-02/biofarmacia-farmacocinetica/index.html', note: 'LADME, biodisponibilidad, bioequivalencia y perfiles de disolución.' },
        { courseId: 'farmacologia', initials: 'FM', name: 'Farmacología', type: 'egel', status: 'pending', url: './area-02/farmacologia/index.html', note: 'Farmacodinamia, receptores, familias terapéuticas y mecanismos.' },
        { courseId: 'toxicologia', initials: 'TX', name: 'Toxicología', type: 'egel', status: 'pending', url: './area-02/toxicologia/index.html', note: 'DL50, toxicocinética, evaluación preclínica y antídotos.' },
        { courseId: 'operaciones-unitarias', initials: 'OU', name: 'Operaciones Unitarias', type: 'egel', status: 'pending', url: './area-02/operaciones-unitarias/index.html', note: 'Molienda, tamizado, mezclado, granulación, secado y filtración.' },
        { courseId: 'tecnologia-farmaceutica', initials: 'TF', name: 'Tecnología Farmacéutica', type: 'egel', status: 'pending', url: './area-02/tecnologia-farmaceutica/index.html', note: 'Formas farmacéuticas sólidas, líquidas, semisólidas y estériles.' },
        { courseId: 'control-estadistico-calidad', initials: 'CE', name: 'Control Estadístico de Calidad', type: 'egel', status: 'pending', url: './area-02/control-estadistico-calidad/index.html', note: 'Cartas de control, Cp/Cpk, planes de muestreo y gestión de OOS.' },
        { courseId: 'aseguramiento-calidad', initials: 'AC', name: 'Aseguramiento de Calidad', type: 'egel', status: 'pending', url: './area-02/aseguramiento-calidad/index.html', note: 'NOM-059, NOM-073 (estabilidad), validación, CAPA y FEUM.' },
        { courseId: 'biotecnologia-bioprocesos', initials: 'BT', name: 'Biotecnología y Bioprocesos', type: 'egel', status: 'pending', url: './area-02/biotecnologia-bioprocesos/index.html', note: 'Biorreactores, proteínas recombinantes, purificación y biocomparables.' },

        // --- CONTENIDO EXTRA (SEMESTRE Y REFUERZO) ---
        { courseId: 'quimica-inorganica', initials: 'QI', name: 'Química Inorgánica', type: 'extra', status: 'pending', url: './area-02/quimica-inorganica/index.html', note: 'Enlace, complejos de coordinación, sales y excipientes inorgánicos.' },
        { courseId: 'fisicoquimica', initials: 'FQ', name: 'Fisicoquímica', type: 'extra', status: 'pending', url: './area-02/fisicoquimica/index.html', note: 'Termodinámica, cinética de degradación, solubilidad, pH y coloides.' }
      ]
    },

    /* ========================================================================
       ÁREA 03 // SERVICIOS FARMACÉUTICOS ASISTENCIALES (40 REACTIVOS)
       ======================================================================== */
    {
      id: 'AREA-03',
      code: 'ÁREA-03',
      shortTab: 'ÁREA-03 · ASISTENCIAL (40)',
      folder: 'area-03',
      reactivos: 40,
      title: 'Servicios Farmacéuticos Asistenciales',
      summary:
        'Farmacología clínica, farmacoterapia, farmacovigilancia, farmacoepidemiología, biofarmacia, dispensación/mezclas estériles, administración hospitalaria, legislación sanitaria y farmacoeconomía.',
      satisfactorio:
        'Aplicar protocolos de atención farmacéutica, asesoría y monitoreo; estudios de utilización y farmacovigilancia; gestión de insumos; dispensación magistral, parenteral y dosis unitaria.',
      sobresaliente:
        'Realizar seguimiento farmacoterapéutico integral (fisiopatología, genética, interacciones, biodisponibilidad, RAM y contraindicaciones), verificar dosis unitarias y optimizar mediante farmacoeconomía.',
      subjects: [
        // --- MATERIAS ESENCIALES EGEL ---
        { courseId: 'farmacologia-clinica', initials: 'FC', name: 'Farmacología Clínica', type: 'egel', status: 'pending', url: './area-03/farmacologia-clinica/index.html', note: 'Ajuste de dosis, monitoreo terapéutico e interacciones fármaco-fármaco.' },
        { courseId: 'farmacoterapia', initials: 'FT', name: 'Farmacoterapia', type: 'egel', status: 'pending', url: './area-03/farmacoterapia/index.html', note: 'Guías clínicas, seguimiento farmacoterapéutico y resolución de PRM.' },
        { courseId: 'farmacovigilancia', initials: 'FV', name: 'Farmacovigilancia', type: 'egel', status: 'pending', url: './area-03/farmacovigilancia/index.html', note: 'NOM-220, notificación de SRAM/ESAVI, algoritmos de causalidad.' },
        { courseId: 'farmacoepidemiologia', initials: 'FE', name: 'Farmacoepidemiología', type: 'egel', status: 'pending', url: './area-03/farmacoepidemiologia/index.html', note: 'Estudios de utilización de medicamentos (EUM), DDD y uso racional.' },
        { courseId: 'biofarmacia-asistencial', initials: 'BA', name: 'Biofarmacia Aplicada', type: 'egel', status: 'pending', url: './area-03/biofarmacia-asistencial/index.html', note: 'Intercambiabilidad clínica, vías de administración y biodisponibilidad.' },
        { courseId: 'dispensacion-mezclas', initials: 'DM', name: 'Dispensación y Mezclas Estériles', type: 'egel', status: 'pending', url: './area-03/dispensacion-mezclas/index.html', note: 'NOM-249, nutrición parenteral, dosis unitaria y fórmulas magistrales.' },
        { courseId: 'administracion-hospitalaria', initials: 'AH', name: 'Administración Hospitalaria', type: 'egel', status: 'pending', url: './area-03/administracion-hospitalaria/index.html', note: 'Selección, adquisición, cadena de frío, custodia y disposición final.' },
        { courseId: 'legislacion-sanitaria', initials: 'LS', name: 'Legislación Sanitaria', type: 'egel', status: 'pending', url: './area-03/legislacion-sanitaria/index.html', note: 'LGS, Suplemento FEUM, recetarios controlados y requisitos de farmacias.' },
        { courseId: 'farmacoeconomia', initials: 'EC', name: 'Farmacoeconomía', type: 'egel', status: 'pending', url: './area-03/farmacoeconomia/index.html', note: 'Costo-efectividad, costo-utilidad, optimización de cuadros básicos.' },

        // --- CONTENIDO EXTRA (SEMESTRE Y REFUERZO) ---
        { courseId: 'genetica', initials: 'GN', name: 'Genética', type: 'extra', status: 'pending', url: './area-03/genetica/index.html', note: 'Herencia, polimorfismos CYP450 y bases de farmacogenética clínica.' }
      ]
    }
  ]
};
