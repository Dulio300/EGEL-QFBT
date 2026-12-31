/* ============================================================================
   PLANTILLA DE DATOS POR MATERIA — CYBER-MED UI v2.0 (EGEL PLUS QFB)
   ----------------------------------------------------------------------------
   Duplica la carpeta "plantilla/" para cada nueva materia y edita únicamente
   este archivo. El diseño y motor viven centralizados en "../core/".
   ============================================================================ */

window.COURSE_DATA = {
  /* --------------------------------------------------------------------------
     1. METADATOS DE LA MATERIA Y ÁREA OFICIAL EGEL PLUS QFB
     Valores válidos para activeArea:
       - 'AREA-01' : Análisis de muestras clínicas (50 reactivos)
       - 'AREA-02' : Desarrollo y fabricación de productos farmacéuticos (50 reactivos)
       - 'AREA-03' : Servicios farmacéuticos asistenciales (40 reactivos)
     -------------------------------------------------------------------------- */
  meta: {
    id: 'plantilla-base-qfb',
    initials: 'NM',
    name: 'NOMBRE DE LA MATERIA',
    activeArea: 'AREA-01',
    subtitle: 'PLATAFORMA DE ESTUDIO // QUÍMICO FARMACÉUTICO BIOTECNÓLOGO',
    hubUrl: '../index.html', // Cambia a '../../index.html' al copiarla dentro de area-01/, area-02/ o area-03/
    defaultTheme: 'light',
    allowAreaPreview: true // Solo para la plantilla demo (permite probar ÁREA-01, 02 y 03); omítelo al crear una materia real
  },

  /* --------------------------------------------------------------------------
     2. SECCIONES CONFIGURABLES POR MATERIA / ÁREA EGEL
     - renderer: vista de las zonas 4 y 4.1 ('portada', 'teoria', 'lab', 'casos',
       'normativa', 'simulador', o cualquier vista custom en customRenderers).
     - accentKey: define el color dinámico de la sección en modo claro y oscuro.
     -------------------------------------------------------------------------- */
  sections: [
    {
      id: 'portada',
      navLabel: 'PORTADA',
      shortDesc: 'Resumen general, área EGEL activa y accesos rápidos.',
      renderer: 'portada',
      accentKey: 'portada'
    },
    {
      id: 'teoria',
      navLabel: '01 · TEORÍA',
      shortDesc: 'Fundamentos en 4 niveles: módulos, temas y diapositivas.',
      renderer: 'teoria',
      accentKey: 'teoria'
    },
    {
      id: 'lab',
      navLabel: '02 · LABORATORIO',
      shortDesc: 'Etapas analíticas, visor táctico con filtros y validación.',
      renderer: 'lab',
      accentKey: 'lab'
    },
    {
      id: 'casos',
      navLabel: '03 · CASOS CLÍNICOS',
      shortDesc: 'Correlación fisiopatológica e interruptor Gold Standard.',
      renderer: 'casos',
      accentKey: 'casos'
    },
    {
      id: 'normativa',
      navLabel: '04 · NORMATIVA',
      shortDesc: 'NOMs, residuos, aseguramiento de calidad y trazabilidad.',
      renderer: 'normativa',
      accentKey: 'normativa'
    },
    {
      id: 'simulador',
      navLabel: '05 · SIMULADOR',
      shortDesc: 'Reactivos tipo EGEL (A–D) y pantalla de resultados Benchmark.',
      renderer: 'simulador',
      accentKey: 'simulador'
    }
  ],

  /* --------------------------------------------------------------------------
     3. PORTADA
     -------------------------------------------------------------------------- */
  cover: {
    description:
      'Plataforma modular bajo el sistema <span class="key-concept" data-term="cyber-lab">Cyber-Lab Clínico</span> diseñada para preparar los criterios <span class="key-concept" data-term="criterio-satisfactorio">Satisfactorio</span> y <span class="key-concept" data-term="criterio-sobresaliente">Sobresaliente</span> de las tres áreas oficiales del EGEL Plus QFB.<sup class="ref">[1]</sup>'
  },

  /* --------------------------------------------------------------------------
     4. GLOSARIO INTERACTIVO (.key-concept -> hover o clic)
     Puedes referenciar una entrada por su clave en data-term="..." o dejando
     que el motor busque el texto exacto / aliases automáticamente.
     -------------------------------------------------------------------------- */
  glossary: {
    'cyber-lab': {
      term: 'Cyber-Lab Clínico',
      category: 'ARQUITECTURA UI',
      definition: 'Modo claro predeterminado del sistema Cyber-Med UI: fondo gris clínico limpio, tarjetas blancas biseladas y acentos oscurecidos para lectura académica prolongada sin fatiga visual.'
    },
    'criterio-satisfactorio': {
      term: 'Criterio Satisfactorio',
      category: 'EGEL PLUS QFB',
      aliases: ['Satisfactorio'],
      definition: 'Nivel de desempeño base obligatorio evaluado por CENEVAL: dominio operativo de etapas analíticas, procesos fundamentales, normativa vigente y protocolos estándar.'
    },
    'criterio-sobresaliente': {
      term: 'Criterio Sobresaliente',
      category: 'EGEL PLUS QFB',
      aliases: ['Sobresaliente'],
      definition: 'Nivel de desempeño de valor agregado: integración fisiopatológica, validación analítica, gestión de fuera de especificaciones (OOS) y toma de decisiones clínicas o regulatorias complejas.'
    },
    'etapa-preanalitica': {
      term: 'Etapa Preanalítica',
      category: 'CONTROL DE CALIDAD',
      aliases: ['fase preanalítica', 'preanalítica'],
      definition: 'Conjunto de procedimientos previos al análisis instrumental o manual (solicitud, preparación del paciente, toma, identificación, conservación y transporte). Concentra la mayor tasa de errores de laboratorio.'
    },
    'levey-jennings': {
      term: 'Gráficas de Levey-Jennings',
      category: 'ASEGURAMIENTO DE CALIDAD',
      aliases: ['Levey-Jennings'],
      definition: 'Herramienta estadística que grafica los valores de control interno contra la media y desviaciones estándar (±1 DE, ±2 DE, ±3 DE) para detectar errores aleatorios y sistemáticos con reglas de Westgard.'
    },
    'validacion-analitica': {
      term: 'Validación Analítica',
      category: 'METROLOGÍA',
      aliases: ['validación de métodos'],
      definition: 'Evidencia documentada de que un método cumple los parámetros de desempeño requeridos (exactitud, precisión, linealidad, límite de detección y cuantificación) para su uso previsto.'
    },
    'rpbi': {
      term: 'RPBI',
      category: 'NORMATIVA SANITARIA',
      definition: 'Residuos Peligrosos Biológico-Infecciosos generados durante servicios de atención médica y laboratorio clínico; su clasificación, envasado y disposición final se rigen por la NOM-087-ECOL-SSA1-2002.'
    },
    'gold-standard': {
      term: 'Estándar de Oro (Gold Standard)',
      category: 'DIAGNÓSTICO',
      aliases: ['Gold Standard', 'estándar de oro'],
      definition: 'Prueba diagnóstica o criterio de referencia aceptado con la máxima sensibilidad y especificidad disponibles para confirmar una patología o validar métodos alternativos.'
    },
    'trazabilidad': {
      term: 'Trazabilidad Metrológica',
      category: 'CALIDAD',
      aliases: ['trazabilidad'],
      definition: 'Propiedad del resultado de una medición por la cual puede relacionarse con una referencia nacional o internacional a través de una cadena ininterrumpida y documentada de calibraciones.'
    },
    'ferritina': {
      term: 'Ferritina Sérica',
      category: 'BIOQUÍMICA / HEMATOLOGÍA',
      aliases: ['Ferritina'],
      definition: 'Proteína intracelular de almacenamiento de hierro; su concentración sérica refleja los depósitos corporales totales y es el indicador más sensible para confirmar anemia ferropénica (< 30 ng/mL).'
    }
  },

  /* --------------------------------------------------------------------------
     5. REFERENCIAS BIBLIOGRÁFICAS APA 7 (<sup class="ref">[n]</sup>)
     -------------------------------------------------------------------------- */
  references: {
    '1': {
      shortTitle: 'CENEVAL — Guía EGEL Plus QFB',
      type: 'GUÍA OFICIAL EGEL',
      citation: 'Centro Nacional de Evaluación para la Educación Superior [CENEVAL]. (2025). Guía para el sustentante: Examen General para el Egreso de la Licenciatura en Química Farmacéutico Biológica (EGEL Plus QFB). CENEVAL.',
      note: 'Define la distribución de 140 reactivos disciplinares en las tres áreas oficiales y los niveles Satisfactorio / Sobresaliente.'
    },
    '2': {
      shortTitle: 'NOM-007-SSA3-2011',
      type: 'NORMA OFICIAL MEXICANA',
      citation: 'Secretaría de Salud. (2012). Norma Oficial Mexicana NOM-007-SSA3-2011, Para la organización y funcionamiento de los laboratorios clínicos. Diario Oficial de la Federación.',
      note: 'Establece los requisitos de infraestructura, control de calidad interno/externo y etapas preanalítica, analítica y postanalítica.'
    },
    '3': {
      shortTitle: 'NOM-087-ECOL-SSA1-2002',
      type: 'NORMA OFICIAL MEXICANA',
      citation: 'Secretaría de Medio Ambiente y Recursos Naturales. (2003). Norma Oficial Mexicana NOM-087-ECOL-SSA1-2002, Protección ambiental - Salud ambiental - Residuos peligrosos biológico-infecciosos - Clasificación y especificaciones de manejo. Diario Oficial de la Federación.',
      note: 'Referencia obligatoria en Área 1 y Área 3 para segregación por colores (rojo, amarillo, bolsas y recipientes rígidos).'
    },
    '4': {
      shortTitle: 'Rodak — Hematología Clínica',
      type: 'TEXTO DE REFERENCIA',
      citation: 'Keohane, E. M., Otto, C. N., & Walenga, J. M. (2020). Rodak’s Hematology: Clinical Principles and Applications (6th ed.). Elsevier.',
      note: 'Correlación morfológica de frotis sanguíneo, índices eritrocitarios (VCM, HCM, RDW) y diagnóstico de anemias.'
    }
  },

  /* --------------------------------------------------------------------------
     6. SECCIÓN 01 · TEORÍA — JERARQUÍA DE 4 NIVELES
     3 MÓDULOS × 3 TEMAS × 3 DIAPOSITIVAS (Lorem ipsum estructurado de ejemplo)
     -------------------------------------------------------------------------- */
  modules: [
    {
      code: 'MÓDULO-01',
      title: 'NOMBRE DE MÓDULO 01',
      topics: [
        {
          code: 'TEMA-01',
          title: 'Recepción y Criterios de Aceptación',
          slides: [
            {
              tag: 'FUNDAMENTOS',
              level: 'SATISFACTORIO',
              title: 'LOREM IPSUM DOLOR SIT AMET — CONCEPTO INICIAL',
              body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.<sup class="ref">[1]</sup> Durante la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span>, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.<sup class="ref">[2]</sup>',
              hint: 'Revisa siempre los criterios de rechazo inmediato (hemólisis, volumen insuficiente, identificación incompleta).',
              caption: 'FIG. 1.1.1 — Esquema placeholder de recepción y verificación de muestras (IBM Plex Mono, 11.75px).'
            },
            {
              tag: 'PROCESAMIENTO',
              level: 'SATISFACTORIO',
              title: 'CONSECTETUR ADIPISCING — TRAZABILIDAD DE MUESTRA',
              body: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Garantizar la <span class="key-concept" data-term="trazabilidad">trazabilidad</span> reduce errores de transcripción e identificación.<sup class="ref">[2]</sup>',
              hint: 'Dos identificadores únicos del paciente (nombre completo y fecha de nacimiento o expediente) son obligatorios.',
              caption: 'FIG. 1.1.2 — Flujo de cadena de custodia y etiquetado interno.'
            },
            {
              tag: 'BIOSEGURIDAD',
              level: 'SOBRESALIENTE',
              title: 'SED DO EIUSMOD — SEGREGACIÓN Y RESGUARDO',
              body: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. La disposición oportuna de <span class="key-concept" data-term="rpbi">RPBI</span> forma parte del cumplimiento normativo integral.<sup class="ref">[3]</sup>',
              hint: 'Asocia cada tipo de residuo con su envase correspondiente: punzocortantes en contenedor rígido rojo.',
              caption: 'FIG. 1.1.3 — Clasificación operativa de contenedores en estación preanalítica.'
            }
          ]
        },
        {
          code: 'TEMA-02',
          title: 'Variables Biológicas y Conservación',
          slides: [
            {
              tag: 'VARIABLES',
              level: 'SATISFACTORIO',
              title: 'QUIS NOSTRUD EXERCITATION — AYUNO Y POSTURA',
              body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Las variaciones previas a la toma alteran el desempeño del <span class="key-concept" data-term="criterio-satisfactorio">criterio satisfactorio</span>.<sup class="ref">[1]</sup>',
              hint: 'Distingue factores controlables (ayuno, torniquete, ejercicio) de no controlables (edad, sexo, embarazo).',
              caption: 'FIG. 1.2.1 — Matriz de interferencias fisiológicas preanalíticas.'
            },
            {
              tag: 'ESTABILIDAD',
              level: 'SATISFACTORIO',
              title: 'ULLAMCO LABORIS — TEMPERATURA Y TRANSPORTE',
              body: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Respetar tiempos de centrifugación preserva la integridad del analito.<sup class="ref">[2]</sup>',
              hint: 'Un retraso prolongado antes de separar el suero disminuye glucosa por glucólisis eritrocitaria.',
              caption: 'FIG. 1.2.2 — Tiempos máximos de estabilidad térmica antes de separación.'
            },
            {
              tag: 'INTERFERENCIAS',
              level: 'SOBRESALIENTE',
              title: 'ALIQUIP EX EA COMMODO — HEMÓLISIS, ICTERICIA Y LIPEMIA',
              body: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Evaluar índices séricos HIL aporta rigor de nivel <span class="key-concept" data-term="criterio-sobresaliente">Sobresaliente</span>.<sup class="ref">[4]</sup>',
              hint: 'La hemólisis eleva falsamente potasio, LDH y AST por liberación intracelular.',
              caption: 'FIG. 1.2.3 — Escala visual y espectrofotométrica de índices HIL.'
            }
          ]
        },
        {
          code: 'TEMA-03',
          title: 'Documentación y Registro Técnico',
          slides: [
            {
              tag: 'BITÁCORA',
              level: 'SATISFACTORIO',
              title: 'DUIS AUTE IRURE — SOLICITUD Y ORDEN CLÍNICA',
              body: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit. Toda orden técnica debe quedar vinculada con <span class="key-concept" data-term="trazabilidad">trazabilidad</span> completa al expediente.<sup class="ref">[2]</sup>',
              hint: 'Verifica concordancia entre diagnóstico presuntivo, muestra recibida y estudios solicitados.',
              caption: 'FIG. 1.3.1 — Campos obligatorios en formato de solicitud y recepción.'
            },
            {
              tag: 'REGISTRO',
              level: 'SATISFACTORIO',
              title: 'VOLUPTATE VELIT ESSE — CONTROL DOCUMENTAL',
              body: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. Los procedimientos normalizados de operación (PNO) deben mantenerse vigentes en el área de trabajo.<sup class="ref">[2]</sup>',
              hint: 'Un PNO vigente exige código, versión, fecha de emisión, responsable y firmas de autorización.',
              caption: 'FIG. 1.3.2 — Ciclo de vida de un Procedimiento Normalizado de Operación.'
            },
            {
              tag: 'AUDITORÍA',
              level: 'SOBRESALIENTE',
              title: 'CILLUM DOLORE EU FUGIAT — INDICADORES DE RECHAZO',
              body: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam. Medir la tasa mensual de rechazos en la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span> guía acciones correctivas.<sup class="ref">[1]</sup>',
              hint: 'Registra siempre causa raíz, turno y servicio solicitante para reducir recurrencias.',
              caption: 'FIG. 1.3.3 — Tablero de indicadores de calidad preanalítica.'
            }
          ]
        }
      ]
    },
    {
      code: 'MÓDULO-02',
      title: 'NOMBRE DE MÓDULO 02',
      topics: [
        {
          code: 'TEMA-01',
          title: 'Control Estadístico Interno',
          slides: [
            {
              tag: 'CONTROL INTERNO',
              level: 'SATISFACTORIO',
              title: 'LOREM IPSUM ANALÍTICO — MEDIA Y DESVIACIÓN ESTÁNDAR',
              body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Las <span class="key-concept" data-term="levey-jennings">gráficas de Levey-Jennings</span> permiten vigilar diariamente el desempeño del sistema analítico.<sup class="ref">[2]</sup>',
              hint: 'Recuerda: 1-2s es regla de advertencia; 1-3s y 2-2s son reglas de rechazo.',
              caption: 'FIG. 2.1.1 — Distribución gaussiana y límites de control ±1, ±2 y ±3 DE.'
            },
            {
              tag: 'WESTGARD',
              level: 'SOBRESALIENTE',
              title: 'QUIA VOLUPTAS SIT — ERRORES ALEATORIOS VS. SISTEMÁTICOS',
              body: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur. Una regla 1-3s o R-4s señala error aleatorio; 2-2s, 4-1s y 10x señalan error sistemático.<sup class="ref">[1]</sup>',
              hint: 'Tendencias progresivas suelen indicar degradación de reactivo o lámpara; saltos bruscos sugieren cambio de lote.',
              caption: 'FIG. 2.1.2 — Árbol de decisión multirregla de Westgard.'
            },
            {
              tag: 'ACCIÓN CORRECTIVA',
              level: 'SOBRESALIENTE',
              title: 'AT VERO EOS ET ACCUSAMUS — LIBERACIÓN DE CORRIDA',
              body: 'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet. Nunca se liberan resultados de pacientes si el control interno viola una regla de rechazo.<sup class="ref">[2]</sup>',
              hint: 'Primero investiga causa raíz y recalibra/reprocesa; repetir el control hasta que "pase" es mala práctica.',
              caption: 'FIG. 2.1.3 — Protocolo ante corrida fuera de control estadístico.'
            }
          ]
        },
        {
          code: 'TEMA-02',
          title: 'Validación y Verificación de Métodos',
          slides: [
            {
              tag: 'DESEMPEÑO',
              level: 'SOBRESALIENTE',
              title: 'ET HARUM QUIDEM RERUM — PRECISIÓN Y EXACTITUD',
              body: 'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. La <span class="key-concept" data-term="validacion-analitica">validación analítica</span> contrasta repetibilidad, precisión intermedia y sesgo.<sup class="ref">[1]</sup>',
              hint: 'Precisión se evalúa con CV%; exactitud/veracidad con porcentaje de recuperación o error relativo.',
              caption: 'FIG. 2.2.1 — Comparación visual entre precisión y exactitud metrológica.'
            },
            {
              tag: 'LINEALIDAD',
              level: 'SOBRESALIENTE',
              title: 'FACILIS EST ET EXPEDITA — RANGO REPORTABLE',
              body: 'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias. El coeficiente de determinación y la verificación de diluciones definen el intervalo reportable.<sup class="ref">[1]</sup>',
              hint: 'Una muestra por encima del límite de linealidad requiere dilución validada con diluyente apropiado.',
              caption: 'FIG. 2.2.2 — Curva de calibración y límites de cuantificación.'
            },
            {
              tag: 'CALIBRACIÓN',
              level: 'SATISFACTORIO',
              title: 'TEMPORIBUS AUTEM — TRAZABILIDAD DE CALIBRADORES',
              body: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem. Mantener <span class="key-concept" data-term="trazabilidad">trazabilidad</span> hacia materiales de referencia certificados asegura comparabilidad entre laboratorios.<sup class="ref">[2]</sup>',
              hint: 'Distingue calibrador (ajusta la curva del equipo) de material de control (verifica el desempeño).',
              caption: 'FIG. 2.2.3 — Cadena metrológica de calibradores y controles.'
            }
          ]
        },
        {
          code: 'TEMA-03',
          title: 'Evaluación Externa de la Calidad',
          slides: [
            {
              tag: 'PEEC',
              level: 'SATISFACTORIO',
              title: 'OMNIS VOLUPTAS ASSUMENDA — COMPARACIÓN INTERLABORATORIO',
              body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. La participación en programas de evaluación externa es obligatoria para mantener el <span class="key-concept" data-term="criterio-satisfactorio">criterio satisfactorio</span>.<sup class="ref">[2]</sup>',
              hint: 'Las muestras de evaluación externa deben procesarse exactamente igual que las muestras de pacientes.',
              caption: 'FIG. 2.3.1 — Flujo de procesamiento y reporte en programas externos.'
            },
            {
              tag: 'ÍNDICE Z',
              level: 'SOBRESALIENTE',
              title: 'REPUDIANDAE SINT ET — INTERPRETACIÓN DE Z-SCORE',
              body: 'Ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Un valor absoluto de Z ≤ 2 indica desempeño satisfactorio frente al grupo par.<sup class="ref">[1]</sup>',
              hint: 'Z entre 2 y 3 es señal de alerta; |Z| > 3 obliga a investigación documentada y CAPA.',
              caption: 'FIG. 2.3.2 — Bandas de interpretación estadística de Z-score.'
            },
            {
              tag: 'MEJORA',
              level: 'SOBRESALIENTE',
              title: 'MAIORES ALIAS CONSEQUATUR — PLAN DE ACCIÓN CAPA',
              body: 'Quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi. Documentar acciones correctivas y preventivas consolida el nivel <span class="key-concept" data-term="criterio-sobresaliente">Sobresaliente</span>.<sup class="ref">[1]</sup>',
              hint: 'Toda CAPA debe incluir análisis de causa raíz, acción inmediata, verificación de eficacia y cierre.',
              caption: 'FIG. 2.3.3 — Estructura estándar de registro CAPA.'
            }
          ]
        }
      ]
    },
    {
      code: 'MÓDULO-03',
      title: 'NOMBRE DE MÓDULO 03',
      topics: [
        {
          code: 'TEMA-01',
          title: 'Validación Facultativa y Valores Críticos',
          slides: [
            {
              tag: 'POSTANALÍTICA',
              level: 'SATISFACTORIO',
              title: 'LOREM IPSUM POSTANALÍTICO — REVISIÓN DEL INFORME',
              body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. El informe final debe expresar unidades estandarizadas e intervalos biológicos de referencia.<sup class="ref">[2]</sup>',
              hint: 'Revisa coherencia interna entre analitos relacionados (delta check y relaciones fisiológicas).',
              caption: 'FIG. 3.1.1 — Lista de verificación antes de firma y liberación del informe.'
            },
            {
              tag: 'ALERTAS',
              level: 'SOBRESALIENTE',
              title: 'EIUSMOD TEMPOR — NOTIFICACIÓN DE VALORES CRÍTICOS',
              body: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Un resultado que compromete la vida exige comunicación inmediata, confirmación de lectura (read-back) y bitácora.<sup class="ref">[1]</sup>',
              hint: 'Registra hora exacta, persona que recibe el aviso, valor reportado y confirmación verbal.',
              caption: 'FIG. 3.1.2 — Protocolo de notificación inmediata de valores de pánico.'
            },
            {
              tag: 'VIGILANCIA',
              level: 'SOBRESALIENTE',
              title: 'MAGNA ALIQUA — NOTIFICACIÓN SANITARIA OBLIGATORIA',
              body: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Detectar eventos de notificación epidemiológica y activar el procedimiento oficial es clave en el EGEL.<sup class="ref">[1]</sup>',
              hint: 'Identifica qué hallazgos requieren notificación inmediata a jurisdicción sanitaria / SINAVE.',
              caption: 'FIG. 3.1.3 — Ruta de notificación epidemiológica y resguardo de cepa/muestra.'
            }
          ]
        },
        {
          code: 'TEMA-02',
          title: 'Correlación Fisiopatológica',
          slides: [
            {
              tag: 'INTEGRACIÓN',
              level: 'SOBRESALIENTE',
              title: 'QUIA DOLOR SIT AMET — PATRONES DE LABORATORIO',
              body: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium. Integrar la clínica con marcadores clave como <span class="key-concept" data-term="ferritina">ferritina sérica</span> evita diagnósticos fragmentados.<sup class="ref">[4]</sup>',
              hint: 'Correlaciona siempre morfología + índices cuantitativos + historia clínica del paciente.',
              caption: 'FIG. 3.2.1 — Mapa de correlación entre cuadro clínico y biomarcadores.'
            },
            {
              tag: 'CONFIRMACIÓN',
              level: 'SOBRESALIENTE',
              title: 'CONSECTETUR ADIPISCI — ALGORITMO HACIA GOLD STANDARD',
              body: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit. Seleccionar pruebas de tamizaje de alta sensibilidad y confirmar con el <span class="key-concept" data-term="gold-standard">estándar de oro</span> optimiza recursos.<sup class="ref">[4]</sup>',
              hint: 'Tamizaje = alta sensibilidad (descarta); confirmatoria = alta especificidad (confirma).',
              caption: 'FIG. 3.2.2 — Cascada diagnóstica tamizaje → prueba confirmatoria.'
            },
            {
              tag: 'DISCREPANCIAS',
              level: 'SOBRESALIENTE',
              title: 'NEQUE PORRO QUISQUAM — RESULTADOS INCONGRUENTES',
              body: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit. Ante una discrepancia clínica evidente, verifica primero errores de la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span>.<sup class="ref">[2]</sup>',
              hint: 'Antes de reportar un valor improbable, descarta muestra tomada arriba de catéter IV o contaminación con EDTA.',
              caption: 'FIG. 3.2.3 — Flujo de resolución de resultados discordantes.'
            }
          ]
        },
        {
          code: 'TEMA-03',
          title: 'Confidencialidad y Disposición Final',
          slides: [
            {
              tag: 'ÉTICA',
              level: 'SATISFACTORIO',
              title: 'QUIS AUTEM VEL EUM — CONFIDENCIALIDAD DEL INFORME',
              body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Los resultados clínicos son datos sensibles que solo se entregan al paciente, médico tratante o representante autorizado.<sup class="ref">[2]</sup>',
              hint: 'La custodia de registros y resultados responde a la normativa sanitaria y protección de datos.',
              caption: 'FIG. 3.3.1 — Reglas de resguardo y entrega segura de resultados.'
            },
            {
              tag: 'RESGUARDO',
              level: 'SATISFACTORIO',
              title: 'IURE REPREHENDERIT — ARCHIVO DE MUESTRAS Y LÁMINAS',
              body: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Conservar serotecas o laminillas por el periodo normativo respalda auditorías y <span class="key-concept" data-term="trazabilidad">trazabilidad</span>.<sup class="ref">[2]</sup>',
              hint: 'Verifica los tiempos mínimos de conservación documental y biológica establecidos por norma.',
              caption: 'FIG. 3.3.2 — Matriz de tiempos de retención de registros y muestras.'
            },
            {
              tag: 'CIERRE',
              level: 'SATISFACTORIO',
              title: 'NIHIL MOLESTIAE — INACTIVACIÓN Y DISPOSICIÓN DE RPBI',
              body: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium. Cerrar el ciclo con manejo seguro de <span class="key-concept" data-term="rpbi">RPBI</span> protege al personal y al entorno.<sup class="ref">[3]</sup>',
              hint: 'El almacenamiento temporal tiene plazos máximos según el nivel de establecimiento generador.',
              caption: 'FIG. 3.3.3 — Resumen de cierre seguro postanalítico.'
            }
          ]
        }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     7. SECCIÓN 02 · LABORATORIO (MÓDULOS → TÉCNICAS · 4 PILARES + VISOR + REF)
     - visual: opcional (si se omite, los 4 pilares se expanden a cuadrícula 2×2)
     - referenceValues: opcional (si se omite, no aparece tabla ni switch VALORES REF)
     -------------------------------------------------------------------------- */
  lab: {
    modules: [
      {
        code: 'MÓDULO-01',
        title: 'NOMBRE DE MÓDULO LAB 01',
        techniques: [
          {
            code: 'TÉCNICA-01',
            title: 'Técnica con Visor y Valores de Referencia',
            level: 'SATISFACTORIO',
            visual: {
              code: 'IMG-001',
              objective: 'OBJ. 100x',
              svg: `
                <svg viewBox="0 0 260 180" width="260" height="180" role="img" aria-label="Esquema celular de frotis">
                  <circle cx="130" cy="90" r="68" fill="#181C2E" stroke="#FACC15" stroke-width="2" stroke-dasharray="6 5" />
                  <circle cx="105" cy="76" r="21" fill="#6366F1" />
                  <circle cx="99" cy="72" r="8" fill="#312E81" />
                  <circle cx="152" cy="100" r="18" fill="#DB2777" />
                  <circle cx="157" cy="97" r="6" fill="#831843" />
                  <circle cx="118" cy="122" r="12" fill="#0EA5E9" />
                  <circle cx="155" cy="62" r="9" fill="#EAB308" />
                  <text x="130" y="150" text-anchor="middle" fill="#FACC15" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1">ESQUEMA CELULAR</text>
                </svg>
              `,
              caption: 'FIG. L1.1 — Ejemplo con imagen/visor (clic para ampliar) + tabla inferior de valores de referencia.'
            },
            pillars: {
              definicion: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Describe de forma precisa qué es la técnica analítica o morfológica.<sup class="ref">[2]</sup>',
              utilidad: 'Responde para qué se utiliza en el diagnóstico o control de la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span> y analítica.<sup class="ref">[4]</sup>',
              fundamento: 'Explica el principio fisicoquímico, óptico o inmunológico que hace funcionar la determinación y su <span class="key-concept" data-term="validacion-analitica">validación analítica</span>.<sup class="ref">[1]</sup>',
              aplicaciones: 'Detalla en qué áreas clínicas, industriales o asistenciales se aplica y cuándo actúa como <span class="key-concept" data-term="gold-standard">estándar de oro</span>.<sup class="ref">[4]</sup>'
            },
            referenceValues: {
              caption: 'TAB. L1.1 — Valores de referencia de ejemplo (ocúltalos con el switch VALORES REF para repaso activo).',
              rows: [
                {
                  param: 'Hemoglobina (Hb)',
                  range: 'M: 12.0–16.0 g/dL · H: 13.5–17.5 g/dL',
                  critical: '< 7.0 / > 20.0 g/dL',
                  correlation: '↓ Anemias, hemorragia; ↑ Policitemia, hipoxia crónica.<sup class="ref">[4]</sup>'
                },
                {
                  param: 'VCM',
                  range: '80 – 100 fL',
                  critical: '—',
                  correlation: '↓ Microcitosis (ferropenia, talasemia); ↑ Macrocitosis (déficit B12/folatos).'
                },
                {
                  param: 'Ferritina sérica',
                  range: '30 – 300 ng/mL',
                  critical: '< 15 ng/mL',
                  correlation: '↓ Confirma agotamiento de depósitos de hierro (<span class="key-concept" data-term="ferritina">ferritina</span>).<sup class="ref">[4]</sup>'
                }
              ]
            }
          },
          {
            code: 'TÉCNICA-02',
            title: 'Técnica con Visor (Sin Valores de Referencia)',
            level: 'SOBRESALIENTE',
            visual: {
              code: 'IMG-002',
              objective: 'QC // WESTGARD',
              svg: `
                <svg viewBox="0 0 260 180" width="260" height="180" role="img" aria-label="Gráfica esquemática de control de calidad">
                  <rect x="18" y="20" width="224" height="132" fill="#121626" stroke="#5CE1E6" stroke-width="1.2" />
                  <line x1="18" y1="86" x2="242" y2="86" stroke="#5CE1E6" stroke-width="1.5" />
                  <line x1="18" y1="54" x2="242" y2="54" stroke="#FACC15" stroke-width="1" stroke-dasharray="4 4" />
                  <line x1="18" y1="118" x2="242" y2="118" stroke="#FACC15" stroke-width="1" stroke-dasharray="4 4" />
                  <line x1="18" y1="34" x2="242" y2="34" stroke="#FF4D6D" stroke-width="1" stroke-dasharray="3 3" />
                  <line x1="18" y1="138" x2="242" y2="138" stroke="#FF4D6D" stroke-width="1" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="#39FF88" stroke-width="2" points="35,92 65,78 95,84 125,70 155,62 185,46 215,30" />
                  <circle cx="215" cy="30" r="4.5" fill="#FF4D6D" />
                  <text x="130" y="168" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">CONTROL LEVEY-JENNINGS</text>
                </svg>
              `,
              caption: 'FIG. L1.2 — Ejemplo sin tabla de valores de referencia: observa cómo desaparece el switch VALORES REF.'
            },
            pillars: {
              definicion: 'Lorem ipsum dolor sit amet: método gráfico de control estadístico diario mediante <span class="key-concept" data-term="levey-jennings">gráficas de Levey-Jennings</span>.<sup class="ref">[2]</sup>',
              utilidad: 'Detecta errores aleatorios y sistemáticos antes de liberar informes clínicos al médico tratante.<sup class="ref">[1]</sup>',
              fundamento: 'Compara mediciones repetidas de controles conocidos frente a límites de ±1, ±2 y ±3 desviaciones estándar.',
              aplicaciones: 'Química clínica, hematología automatizada, inmunología y verificación continua de <span class="key-concept" data-term="trazabilidad">trazabilidad</span>.<sup class="ref">[2]</sup>'
            }
          },
          {
            code: 'TÉCNICA-03',
            title: 'Técnica Sin Visor (Cuadrícula 2×2 + Valores Ref)',
            level: 'SATISFACTORIO',
            pillars: {
              definicion: 'Lorem ipsum dolor sit amet: ejemplo de ficha cuando la técnica no requiere imagen y los 4 pilares se expanden a cuadrícula 2×2.<sup class="ref">[1]</sup>',
              utilidad: 'Permite estudiar parámetros bioquímicos y criterios de aceptación sin depender de una micrografía o esquema.',
              fundamento: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua; explica reacción enzimática o colorimétrica paso a paso.<sup class="ref">[2]</sup>',
              aplicaciones: 'Tamizaje metabólico, urgencias hospitalarias y seguimiento ambulatorio en laboratorio clínico.<sup class="ref">[1]</sup>'
            },
            referenceValues: {
              caption: 'TAB. L1.3 — Ejemplo de valores de referencia con ficha en cuadrícula 2×2.',
              rows: [
                {
                  param: 'Glucosa en ayuno',
                  range: '70 – 99 mg/dL',
                  critical: '< 45 / > 450 mg/dL',
                  correlation: '↓ Hipoglucemia, ayuno prolongado; ↑ Diabetes mellitus, estrés agudo.'
                },
                {
                  param: 'Potasio sérico (K⁺)',
                  range: '3.5 – 5.1 mEq/L',
                  critical: '< 2.8 / > 6.2 mEq/L',
                  correlation: '↑ Falso positivo por hemólisis en <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span>; daño renal.<sup class="ref">[2]</sup>'
                }
              ]
            }
          }
        ]
      },
      {
        code: 'MÓDULO-02',
        title: 'NOMBRE DE MÓDULO LAB 02',
        techniques: [
          {
            code: 'TÉCNICA-01',
            title: 'Lorem Ipsum — Técnica Instrumental 01',
            level: 'SOBRESALIENTE',
            pillars: {
              definicion: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Definición base de técnica instrumental o molecular.<sup class="ref">[1]</sup>',
              utilidad: 'Cuantificación sensible de analitos traza o caracterización estructural de compuestos.',
              fundamento: 'Interacción de radiación electromagnética o separación cromatográfica bajo <span class="key-concept" data-term="validacion-analitica">validación analítica</span>.<sup class="ref">[1]</sup>',
              aplicaciones: 'Bioquímica especializada, toxicología y control de calidad farmacéutico.'
            }
          },
          {
            code: 'TÉCNICA-02',
            title: 'Lorem Ipsum — Técnica Instrumental 02',
            level: 'SATISFACTORIO',
            pillars: {
              definicion: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.<sup class="ref">[2]</sup>',
              utilidad: 'Identificación cualitativa y semicuantitativa en flujo de trabajo rutinario.',
              fundamento: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
              aplicaciones: 'Laboratorio general, confirmación rápida y manejo seguro de <span class="key-concept" data-term="rpbi">RPBI</span>.<sup class="ref">[3]</sup>'
            }
          },
          {
            code: 'TÉCNICA-03',
            title: 'Lorem Ipsum — Técnica Instrumental 03',
            level: 'SOBRESALIENTE',
            pillars: {
              definicion: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.<sup class="ref">[1]</sup>',
              utilidad: 'Verificación de desempeño y trazabilidad frente a materiales de referencia certificados.',
              fundamento: 'Asegura exactitud y repetibilidad mediante calibración multipunto y <span class="key-concept" data-term="trazabilidad">trazabilidad</span>.<sup class="ref">[2]</sup>',
              aplicaciones: 'Auditorías técnicas, acreditación ISO 15189 y laboratorios de referencia.'
            }
          }
        ]
      },
      {
        code: 'MÓDULO-03',
        title: 'NOMBRE DE MÓDULO LAB 03',
        techniques: [
          {
            code: 'TÉCNICA-01',
            title: 'Lorem Ipsum — Protocolo Especial 01',
            level: 'SATISFACTORIO',
            pillars: {
              definicion: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.<sup class="ref">[2]</sup>',
              utilidad: 'Estandarizar la interpretación final de resultados críticos y concordancia clínica.',
              fundamento: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
              aplicaciones: 'Validación postanalítica, urgencias y vigilancia sanitaria.'
            }
          },
          {
            code: 'TÉCNICA-02',
            title: 'Lorem Ipsum — Protocolo Especial 02',
            level: 'SOBRESALIENTE',
            pillars: {
              definicion: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.<sup class="ref">[1]</sup>',
              utilidad: 'Contrastar pruebas de tamizaje frente al <span class="key-concept" data-term="gold-standard">estándar de oro</span>.',
              fundamento: 'Evaluación de sensibilidad, especificidad y valores predictivos en población clínica.',
              aplicaciones: 'Diagnóstico confirmatorio en microbiología, inmunología y banco de sangre.'
            }
          },
          {
            code: 'TÉCNICA-03',
            title: 'Lorem Ipsum — Protocolo Especial 03',
            level: 'SATISFACTORIO',
            pillars: {
              definicion: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.<sup class="ref">[3]</sup>',
              utilidad: 'Inactivación, clasificación y disposición final segura de muestras biológicas.',
              fundamento: 'Cumplimiento normativo de segregación y tiempos máximos de almacenamiento de <span class="key-concept" data-term="rpbi">RPBI</span>.<sup class="ref">[3]</sup>',
              aplicaciones: 'Laboratorios clínicos de primer, segundo y tercer nivel de atención.'
            }
          }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
     8. SECCIÓN 03 · CASOS CLÍNICOS (MÓDULOS → CASOS · PIVOTE + ESTÁNDAR DE ORO)
     - labs: tabla opcional de hallazgos del paciente (se omite si no aplica)
     -------------------------------------------------------------------------- */
  cases: {
    modules: [
      {
        code: 'MÓDULO-01',
        title: 'NOMBRE DE MÓDULO CASOS 01',
        items: [
          {
            code: 'CASO-01',
            title: 'Síndrome Anémico Microcítico',
            patient: 'FEMENINO · 24 AÑOS · CONSULTA EXTERNA',
            level: 'SOBRESALIENTE',
            vignette:
              'Paciente femenino de 24 años con fatiga progresiva y palidez mucocutánea. La biometría hemática evidencia alteraciones eritrocitarias compatibles con deficiencia de hierro.<sup class="ref">[4]</sup> Activa el interruptor para contrastar con el <span class="key-concept" data-term="gold-standard">estándar de oro</span> diagnóstico.',
            labs: [
              { param: 'Hemoglobina (Hb)', value: '8.6 g/dL', ref: '12.0–16.0 g/dL', flag: '↓ BAJA' },
              { param: 'VCM', value: '71 fL', ref: '80–100 fL', flag: '↓ MICROCITOSIS' },
              { param: 'RDW', value: '17.8 %', ref: '11.5–14.5 %', flag: '↑ ANISOCITOSIS' },
              { param: 'Plaquetas', value: '310 ×10³/µL', ref: '150–450 ×10³/µL', flag: '' }
            ],
            pivot: 'Anemia microcítica hipocrómica con anisocitosis marcada; correlacionar con cinética de hierro y <span class="key-concept" data-term="ferritina">ferritina sérica</span>.',
            goldStandard: '<span class="key-concept" data-term="ferritina">Ferritina sérica</span> baja (&lt; 30 ng/mL) confirma deficiencia de hierro; evaluar tinción de Perls en médula ósea en casos refractarios.<sup class="ref">[4]</sup>',
            caption: 'FIG. C1.1 — Ejemplo de caso con tabla de hallazgos del paciente + Estándar de Oro revelable.'
          },
          {
            code: 'CASO-02',
            title: 'Interferencia en Etapa Preanalítica',
            patient: 'MASCULINO · 41 AÑOS · TOMA AMBULATORIA',
            level: 'SATISFACTORIO',
            vignette:
              'Lorem ipsum dolor sit amet, se recibe muestra de suero con hemólisis intensa reportando potasio de <strong>7.4 mEq/L</strong> en paciente ambulatorio asintomático con electrocardiograma normal.<sup class="ref">[2]</sup>',
            pivot: 'Discrepancia clínica marcada compatible con pseudohiperkalemia originada en la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span>.',
            goldStandard: 'Rechazar la muestra hemolizada, documentar la incidencia con <span class="key-concept" data-term="trazabilidad">trazabilidad</span> y solicitar nueva toma evitando estasis venosa prolongada.<sup class="ref">[2]</sup>',
            caption: 'FIG. C1.2 — Ejemplo de caso de viñeta pura (sin tabla de hallazgos).'
          },
          {
            code: 'CASO-03',
            title: 'Corrida Fuera de Control Estadístico',
            patient: 'ÁREA QUÍMICA CLÍNICA · CONTROL INTERNO',
            level: 'SOBRESALIENTE',
            vignette:
              'Ut enim ad minim veniam, durante la corrida matutina dos niveles consecutivos de control de glucosa superan +2 DE en el mismo sentido dentro de las <span class="key-concept" data-term="levey-jennings">gráficas de Levey-Jennings</span>.<sup class="ref">[1]</sup>',
            pivot: 'Violación de la regla de rechazo <strong>2-2s</strong>, indicativa de error sistemático en el analizador o lote de reactivo.',
            goldStandard: 'Detener la liberación de informes, investigar causa raíz, recalibrar bajo protocolo de <span class="key-concept" data-term="validacion-analitica">validación analítica</span> y reprocesar controles antes de reportar.<sup class="ref">[2]</sup>',
            caption: 'FIG. C1.3 — Caso orientado a toma de decisiones en aseguramiento de calidad.'
          }
        ]
      },
      {
        code: 'MÓDULO-02',
        title: 'NOMBRE DE MÓDULO CASOS 02',
        items: [
          {
            code: 'CASO-01',
            title: 'Lorem Ipsum — Caso Integrador 01',
            patient: 'PACIENTE EJEMPLO · 35 AÑOS',
            level: 'SATISFACTORIO',
            vignette:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.<sup class="ref">[1]</sup>',
            pivot: 'Identificar el hallazgo pivote que conecta el cuadro clínico con el <span class="key-concept" data-term="criterio-satisfactorio">criterio satisfactorio</span>.',
            goldStandard: 'Confirmación mediante el <span class="key-concept" data-term="gold-standard">estándar de oro</span> correspondiente y documentación con <span class="key-concept" data-term="trazabilidad">trazabilidad</span>.<sup class="ref">[2]</sup>',
            caption: 'FIG. C2.1 — Caso placeholder de ejemplo 01 (Módulo 02).'
          },
          {
            code: 'CASO-02',
            title: 'Lorem Ipsum — Caso Integrador 02',
            patient: 'PACIENTE EJEMPLO · 58 AÑOS',
            level: 'SOBRESALIENTE',
            vignette:
              'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.<sup class="ref">[4]</sup>',
            pivot: 'Correlacionar signos clínicos con resultados de laboratorio para alcanzar nivel <span class="key-concept" data-term="criterio-sobresaliente">Sobresaliente</span>.',
            goldStandard: 'Aplicar algoritmo confirmatorio definitivo y verificar notificación oportuna de valores críticos.<sup class="ref">[1]</sup>',
            caption: 'FIG. C2.2 — Caso placeholder de ejemplo 02 (Módulo 02).'
          },
          {
            code: 'CASO-03',
            title: 'Lorem Ipsum — Caso Integrador 03',
            patient: 'SERVICIO DE URGENCIAS · EJEMPLO',
            level: 'SATISFACTORIO',
            vignette:
              'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.<sup class="ref">[3]</sup>',
            pivot: 'Verificar bioseguridad y segregación inmediata de <span class="key-concept" data-term="rpbi">RPBI</span> durante el manejo del espécimen.',
            goldStandard: 'Seguir lineamientos de la NOM-087-ECOL-SSA1-2002 y registrar bitácora del área.<sup class="ref">[3]</sup>',
            caption: 'FIG. C2.3 — Caso placeholder de ejemplo 03 (Módulo 02).'
          }
        ]
      },
      {
        code: 'MÓDULO-03',
        title: 'NOMBRE DE MÓDULO CASOS 03',
        items: [
          {
            code: 'CASO-01',
            title: 'Lorem Ipsum — Correlación Especial 01',
            patient: 'CONTROL CLÍNICO · EJEMPLO',
            level: 'SOBRESALIENTE',
            vignette:
              'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.<sup class="ref">[1]</sup>',
            pivot: 'Contrastar sensibilidad del tamizaje inicial frente a especificidad de la prueba confirmatoria.',
            goldStandard: 'Definir conducta diagnóstica definitiva basada en el <span class="key-concept" data-term="gold-standard">estándar de oro</span> vigente.<sup class="ref">[4]</sup>',
            caption: 'FIG. C3.1 — Caso placeholder de ejemplo 01 (Módulo 03).'
          },
          {
            code: 'CASO-02',
            title: 'Lorem Ipsum — Correlación Especial 02',
            patient: 'SEGUIMIENTO · EJEMPLO',
            level: 'SATISFACTORIO',
            vignette:
              'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.<sup class="ref">[2]</sup>',
            pivot: 'Confirmar integridad de la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span> antes de emitir el informe final.',
            goldStandard: 'Validar técnicamente el informe y garantizar entrega confidencial con <span class="key-concept" data-term="trazabilidad">trazabilidad</span>.<sup class="ref">[2]</sup>',
            caption: 'FIG. C3.2 — Caso placeholder de ejemplo 02 (Módulo 03).'
          },
          {
            code: 'CASO-03',
            title: 'Lorem Ipsum — Correlación Especial 03',
            patient: 'EVALUACIÓN INTEGRAL · EJEMPLO',
            level: 'SOBRESALIENTE',
            vignette:
              'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.<sup class="ref">[1]</sup>',
            pivot: 'Integrar fisiopatología, control de calidad y normativa sanitaria en una sola decisión.',
            goldStandard: 'Emitir dictamen fundamentado con criterios de <span class="key-concept" data-term="validacion-analitica">validación analítica</span> y referencia oficial.<sup class="ref">[1]</sup>',
            caption: 'FIG. C3.3 — Caso placeholder de ejemplo 03 (Módulo 03).'
          }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
     9. SECCIÓN 04 · NORMATIVA (MÓDULOS → NORMAS · MATRIZ DE NUMERALES + PDF)
     - pdf: ruta relativa al documento subrayado (ej. './docs/NOM-087.pdf').
       Si se omite, los controles de PDF no se muestran.
     - clauses[].page: opcional, crea un botón PÁG. N que abre el visor en esa hoja.
     -------------------------------------------------------------------------- */
  normativa: {
    modules: [
      {
        code: 'MÓDULO-01',
        title: 'NOMBRE DE MÓDULO NORMATIVO 01',
        norms: [
          {
            code: 'NORMA-01',
            officialCode: 'NOM-087-ECOL-SSA1-2002',
            title: 'Clasificación y Especificaciones de Manejo de RPBI',
            status: 'VIGENTE · DOF · PDF SUBRAYADO',
            level: 'SATISFACTORIO',
            pdf: './docs/NOM-ejemplo.pdf',
            objective:
              'Establece la clasificación de los <span class="key-concept" data-term="rpbi">RPBI</span> y las especificaciones obligatorias para su identificación, envasado, almacenamiento temporal, transporte y disposición final.<sup class="ref">[3]</sup>',
            egelFocus:
              'CENEVAL pregunta con frecuencia el tipo de envase/color por residuo (bolsa roja, bolsa amarilla, contenedor rígido rojo para punzocortantes) y los días máximos de almacenamiento temporal según el nivel del establecimiento.',
            clauses: [
              {
                numeral: '4.1 – 4.5',
                rule: 'Clasificación de residuos (sangre, cultivos y cepas, patológicos, no anatómicos y objetos punzocortantes).',
                limit: '5 categorías oficiales',
                level: 'SATISFACTORIO',
                page: 1
              },
              {
                numeral: '6.2.1',
                rule: 'Envasado de punzocortantes y llenado máximo permitido para evitar derrames o punciones.',
                limit: 'Recipiente rígido rojo · máx. 80%',
                level: 'SATISFACTORIO',
                page: 1
              },
              {
                numeral: '6.3.1',
                rule: 'Plazo máximo de almacenamiento temporal de <span class="key-concept" data-term="rpbi">RPBI</span> según nivel generador (Nivel I / II / III).',
                limit: '30 d / 15 d / 7 d',
                level: 'SOBRESALIENTE',
                page: 2
              },
              {
                numeral: '6.3.2',
                rule: 'Temperatura máxima para resguardo de residuos patológicos humanos o animales sin formol.',
                limit: '≤ 4 °C',
                level: 'SOBRESALIENTE',
                page: 2
              }
            ],
            caption: 'TAB. N1.1 — Pulsa cualquier botón PÁG. N para saltar directo al fragmento subrayado en el PDF.'
          },
          {
            code: 'NORMA-02',
            officialCode: 'NOM-007-SSA3-2011',
            title: 'Organización y Funcionamiento de los Laboratorios Clínicos',
            status: 'VIGENTE · DOF · PDF SUBRAYADO',
            level: 'SATISFACTORIO',
            pdf: './docs/NOM-ejemplo.pdf',
            objective:
              'Regula los requisitos mínimos de infraestructura, equipamiento, personal y aseguramiento de calidad en las etapas <span class="key-concept" data-term="etapa-preanalitica">preanalítica</span>, analítica y postanalítica.<sup class="ref">[2]</sup>',
            egelFocus:
              'Verifica quién puede fungir como responsable sanitario, obligatoriedad del control de calidad interno y externo, y requisitos mínimos del informe de resultados.',
            clauses: [
              {
                numeral: '5.1 – 5.4',
                rule: 'Requisitos del responsable sanitario (QFB, QC, Médico especialista en patología clínica) y aviso de funcionamiento.',
                limit: 'Título y cédula vigentes',
                level: 'SATISFACTORIO',
                page: 1
              },
              {
                numeral: '8.1 – 8.3',
                rule: 'Control de calidad interno (ej. <span class="key-concept" data-term="levey-jennings">Levey-Jennings</span>) y participación en evaluación externa.',
                limit: 'Obligatorio y documentado',
                level: 'SATISFACTORIO',
                page: 2
              },
              {
                numeral: '9.2',
                rule: 'Conservación de registros, bitácoras y <span class="key-concept" data-term="trazabilidad">trazabilidad</span> documental del laboratorio.',
                limit: 'Resguardo normativo',
                level: 'SOBRESALIENTE',
                page: 2
              }
            ],
            caption: 'TAB. N1.2 — Ejemplo de norma con PDF adjunto y numerales enlazados.'
          },
          {
            code: 'NORMA-03',
            officialCode: 'NOM-253-SSA1-2012',
            title: 'Disposición de Sangre Humana y sus Componentes con Fines Terapéuticos',
            status: 'VIGENTE · SIN PDF ADJUNTO',
            level: 'SOBRESALIENTE',
            objective:
              'Establece criterios de selección de donantes, extracción, fraccionamiento, pruebas serológicas obligatorias, conservación y trazabilidad en banco de sangre.<sup class="ref">[1]</sup>',
            egelFocus:
              'Ejemplo sin PDF adjunto: observa cómo los botones de PDF y el visor se ocultan automáticamente hasta que agregues la ruta en data.js.',
            clauses: [
              {
                numeral: '6.1',
                rule: 'Criterios de selección y diferimiento temporal/definitivo de donantes de sangre.',
                limit: 'Edad 18–65 · Peso ≥ 50 kg',
                level: 'SOBRESALIENTE'
              },
              {
                numeral: '9.4',
                rule: 'Tamizaje obligatorio de agentes transmisibles por transfusión (VIH, VHB, VHC, T. cruzi, T. pallidum).',
                limit: '100% de unidades',
                level: 'SOBRESALIENTE'
              }
            ],
            caption: 'TAB. N1.3 — Ejemplo limpio cuando la norma aún no tiene documento PDF adjunto.'
          }
        ]
      },
      {
        code: 'MÓDULO-02',
        title: 'NOMBRE DE MÓDULO NORMATIVO 02',
        norms: [
          {
            code: 'NORMA-01',
            officialCode: 'NMX-EC-15189-IMNC',
            title: 'Laboratorios Clínicos — Requisitos de Calidad y Competencia',
            status: 'ESTÁNDAR INTERNACIONAL',
            level: 'SOBRESALIENTE',
            objective:
              'Lorem ipsum dolor sit amet: especifica requisitos de gestión y competencia técnica, incluyendo <span class="key-concept" data-term="validacion-analitica">validación analítica</span> y <span class="key-concept" data-term="trazabilidad">trazabilidad</span>.<sup class="ref">[1]</sup>',
            egelFocus:
              'Distingue acreditación voluntaria (ISO 15189) frente al cumplimiento sanitario obligatorio (NOM-007).',
            clauses: [
              {
                numeral: '5.5.1',
                rule: 'Verificación de métodos validados y validación de métodos desarrollados en el laboratorio.',
                limit: 'Documentado previo al uso',
                level: 'SOBRESALIENTE'
              }
            ]
          },
          {
            code: 'NORMA-02',
            officialCode: 'NOM-EJEMPLO-02',
            title: 'Lorem Ipsum — Documento Regulatorio 02',
            status: 'PLANTILLA',
            level: 'SATISFACTORIO',
            objective: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.<sup class="ref">[2]</sup>',
            egelFocus: 'Resume aquí los 2 o 3 datos clave de esta norma que suelen convertirse en reactivos EGEL.',
            clauses: [
              {
                numeral: '5.1',
                rule: 'Requisito operativo base del <span class="key-concept" data-term="criterio-satisfactorio">criterio satisfactorio</span>.',
                limit: 'Obligatorio',
                level: 'SATISFACTORIO'
              }
            ]
          },
          {
            code: 'NORMA-03',
            officialCode: 'NOM-EJEMPLO-03',
            title: 'Lorem Ipsum — Documento Regulatorio 03',
            status: 'PLANTILLA',
            level: 'SOBRESALIENTE',
            objective: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.<sup class="ref">[1]</sup>',
            egelFocus: 'Enfoca este bloque en criterios de valor agregado (<span class="key-concept" data-term="criterio-sobresaliente">Sobresaliente</span>).',
            clauses: [
              {
                numeral: '7.2',
                rule: 'Gestión de desviaciones, auditorías internas y plan CAPA.',
                limit: 'Trazabilidad integral',
                level: 'SOBRESALIENTE'
              }
            ]
          }
        ]
      },
      {
        code: 'MÓDULO-03',
        title: 'NOMBRE DE MÓDULO NORMATIVO 03',
        norms: [
          {
            code: 'NORMA-01',
            officialCode: 'NOM-EJEMPLO-04',
            title: 'Lorem Ipsum — Vigilancia y Notificación 01',
            status: 'PLANTILLA',
            level: 'SOBRESALIENTE',
            objective: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.<sup class="ref">[1]</sup>',
            egelFocus: 'Enfermedades de notificación inmediata vs. notificación semanal al sistema de vigilancia epidemiológica.',
            clauses: [
              {
                numeral: '6.1',
                rule: 'Notificación inmediata ante eventos de interés epidemiológico.',
                limit: '< 24 horas',
                level: 'SOBRESALIENTE'
              }
            ]
          },
          {
            code: 'NORMA-02',
            officialCode: 'NOM-EJEMPLO-05',
            title: 'Lorem Ipsum — Expediente y Confidencialidad 02',
            status: 'PLANTILLA',
            level: 'SATISFACTORIO',
            objective: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.<sup class="ref">[2]</sup>',
            egelFocus: 'Requisitos de confidencialidad, custodia de resultados y consentimiento informado.',
            clauses: [
              {
                numeral: '5.3',
                rule: 'Conservación del expediente y reportes de resultados clínicos.',
                limit: 'Mínimo 5 años',
                level: 'SATISFACTORIO'
              }
            ]
          },
          {
            code: 'NORMA-03',
            officialCode: 'NOM-EJEMPLO-06',
            title: 'Lorem Ipsum — Buenas Prácticas de Documentación 03',
            status: 'PLANTILLA',
            level: 'SATISFACTORIO',
            objective: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.<sup class="ref">[2]</sup>',
            egelFocus: 'Integridad de datos (ALCOA+), control de versiones en PNOs y firmas autógrafas/electrónicas.',
            clauses: [
              {
                numeral: '8.4',
                rule: 'Corrección de registros sin tachaduras ni corrector, con fecha, firma y motivo.',
                limit: 'ALCOA+',
                level: 'SATISFACTORIO'
              }
            ]
          }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
     10. SECCIÓN 05 · SIMULADOR EGEL PRO (MÓDULOS → REACTIVOS + INTEGRAL)
     - stem: contexto/viñeta opcional tipo caso CENEVAL
     - id: identificador único para el banco persistente de errores (localStorage)
     -------------------------------------------------------------------------- */
  quiz: {
    modules: [
      {
        code: 'MÓDULO-01',
        title: 'NOMBRE DE MÓDULO SIMULADOR 01',
        items: [
          {
            id: 'm1-q1',
            level: 'SATISFACTORIO',
            q: '¿Qué diferencia principal distingue al plasma del suero en la obtención de muestras clínicas?',
            opts: [
              'El plasma se obtiene con anticoagulante y conserva el fibrinógeno',
              'El suero contiene anticoagulante EDTA en concentración isotónica',
              'El plasma carece de albúmina e inmunoglobulinas',
              'No existe diferencia bioquímica entre ambos especímenes'
            ],
            ans: 0,
            rationale: {
              correct: 'Al recolectar sangre en un tubo con anticoagulante (EDTA, citrato o heparina) se inhibe la cascada de coagulación, por lo que al centrifugar se obtiene <strong>plasma</strong> con sus factores de coagulación y fibrinógeno intactos.<sup class="ref">[2]</sup>',
              wrong: {
                1: 'El suero se obtiene precisamente en tubos <em>sin</em> anticoagulante (tapa roja o gel separador) después de permitir la formación y retracción del coágulo.',
                2: 'Tanto el plasma como el suero conservan albúmina e inmunoglobulinas; lo que se consume al formar el coágulo es el fibrinógeno y factores lábiles.',
                3: 'Sí existe una diferencia bioquímica y clínica clave: el suero carece de fibrinógeno y no sirve para pruebas de coagulación (TP/TTPa).'
              },
              egelKey: 'Plasma = con anticoagulante + conserva fibrinógeno · Suero = tras coagulación + sin fibrinógeno.'
            },
            refNote: 'Área 1 · Etapa preanalítica'
          },
          {
            id: 'm1-q2',
            level: 'SATISFACTORIO',
            stem: 'En el área de recepción se recibe un tubo sin anticoagulante con hemólisis intensa para cuantificación de electrolitos séricos en paciente ambulatorio asintomático.',
            q: '¿Cuál es la acción técnica correcta antes de emitir resultados?',
            opts: [
              'Reportar los valores tal cual y añadir una nota libre al final',
              'Diluir el suero hemolizado 1:10 con solución salina fisiológica',
              'Rechazar la muestra por interferencia preanalítica y solicitar nueva toma',
              'Centrifugar a mayor velocidad para eliminar la hemoglobina libre'
            ],
            ans: 2,
            rationale: {
              correct: 'La lisis eritrocitaria durante la <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span> libera electrolitos y enzimas intracelulares (especialmente K⁺, LDH y AST), produciendo pseudohiperkalemia. La conducta normativa es rechazar el espécimen, documentar con <span class="key-concept" data-term="trazabilidad">trazabilidad</span> y solicitar nueva muestra.<sup class="ref">[2]</sup>',
              wrong: {
                0: 'Liberar un potasio falsamente elevado en un paciente sano puede inducir conductas terapéuticas peligrosas innecesarias.',
                1: 'Diluir con solución salina añade sodio/cloro y no elimina el potasio intracelular ya liberado al suero.',
                3: 'La hemoglobina libre y los iones liberados están disueltos en el sobrenadante; recentrifugar no los remueve e incluso agrava la lisis.'
              },
              egelKey: 'Muestra hemolizada en electrolitos (K⁺) = rechazo obligatorio en etapa preanalítica.'
            },
            refNote: 'Área 1 · Criterios de aceptación'
          },
          {
            id: 'm1-q3',
            level: 'SOBRESALIENTE',
            q: '¿Qué analito disminuye falsamente si la sangre total permanece varias horas a temperatura ambiente antes de separar el suero?',
            opts: [
              'Glucosa por consumo glucolítico eritrocitario',
              'Albúmina por polimerización inmediata',
              'Colesterol total por precipitación osmótica',
              'Sodio sérico por evaporación térmica'
            ],
            ans: 0,
            rationale: {
              correct: 'Mientras los eritrocitos y leucocitos permanecen en contacto con el suero/plasma a temperatura ambiente, continúan metabolizando glucosa por glucólisis in vitro a una tasa aproximada de 5–7% por hora (aún mayor si hay leucocitosis marcada), generando falsa hipoglucemia.<sup class="ref">[2]</sup>',
              wrong: {
                1: 'La albúmina es una proteína plasmática muy estable a temperatura ambiente durante horas y no polimeriza de forma inmediata.',
                2: 'El colesterol total no precipita osmóticamente por retraso de algunas horas antes de centrifugar.',
                3: 'El sodio no disminuye por evaporación térmica en un tubo cerrado; por el contrario, una evaporación severa en tubo abierto lo concentraría.'
              },
              egelKey: 'Separa el suero en < 2 h o usa tubo con fluoruro de sodio (inhibidor de enolasa) para preservar glucosa.'
            },
            refNote: 'Área 1 · Estabilidad preanalítica'
          }
        ]
      },
      {
        code: 'MÓDULO-02',
        title: 'NOMBRE DE MÓDULO SIMULADOR 02',
        items: [
          {
            id: 'm2-q1',
            level: 'SOBRESALIENTE',
            q: 'En el análisis de gráficas de Levey-Jennings, ¿qué tipo de error sugiere principalmente una violación de la regla 2-2s o 10x?',
            opts: [
              'Error aleatorio aislado por burbuja en la pipeta',
              'Error sistemático (sesgo o tendencia del método)',
              'Error exclusivo de transcripción postanalítica',
              'Variación biológica normal sin impacto en la corrida'
            ],
            ans: 1,
            rationale: {
              correct: 'En las <span class="key-concept" data-term="levey-jennings">gráficas de Levey-Jennings</span>, las reglas <strong>2-2s</strong>, <strong>4-1s</strong> y <strong>10x</strong> detectan desplazamientos consistentes hacia un mismo lado de la media, lo que caracteriza a un <strong>error sistemático</strong> (descalibración, cambio de lote o deterioro de reactivo).<sup class="ref">[1]</sup>',
              wrong: {
                0: 'Los errores aleatorios aislados (burbujas, fluctuación eléctrica o pipeteo irregular) se detectan con las reglas 1-3s y R-4s.',
                2: 'Un error postanalítico de transcripción ocurre fuera de la corrida instrumental y no produce tendencias repetidas en controles.',
                3: 'Una regla de rechazo de Westgard nunca debe atribuirse a variación biológica porque los controles son materiales estandarizados.'
              },
              egelKey: '1-3s / R-4s = Error aleatorio · 2-2s / 4-1s / 10x = Error sistemático.'
            },
            refNote: 'Área 1 · Control estadístico interno'
          },
          {
            id: 'm2-q2',
            level: 'SOBRESALIENTE',
            stem: 'Un laboratorio implementa un método cuantitativo nuevo para creatinina y requiere demostrar que los resultados se aproximan al valor real y son reproducibles entre días.',
            q: '¿Qué par de parámetros de desempeño está evaluando directamente?',
            opts: [
              'Sensibilidad diagnóstica y especificidad clínica',
              'Exactitud (veracidad) y precisión intermedia',
              'Límite de blanco y temperatura de almacenamiento',
              'Incertidumbre expandida y tasa de rechazo'
            ],
            ans: 1,
            rationale: {
              correct: 'Dentro de la <span class="key-concept" data-term="validacion-analitica">validación analítica</span>, la <strong>exactitud/veracidad</strong> mide la cercanía al valor verdadero (sesgo o recuperación) y la <strong>precisión intermedia</strong> mide la reproducibilidad entre distintos días, operadores o corridas (CV%).<sup class="ref">[1]</sup>',
              wrong: {
                0: 'Sensibilidad y especificidad diagnósticas evalúan capacidad clínica para clasificar enfermos y sanos, no reproducibilidad analítica.',
                2: 'El límite de blanco evalúa señal mínima en ausencia de analito y la temperatura es una condición preanalítica, no exactitud/precisión.',
                3: 'La tasa de rechazo es un indicador preanalítico administrativo, distinto a los parámetros de verificación analítica del método.'
              },
              egelKey: 'Cercanía al valor real = Exactitud/Veracidad · Reproducibilidad entre días = Precisión intermedia.'
            },
            refNote: 'Área 1 · Validación de métodos'
          },
          {
            id: 'm2-q3',
            level: 'SATISFACTORIO',
            q: '¿Cuál es el propósito principal de participar en un Programa de Evaluación Externa de la Calidad (PEEC)?',
            opts: [
              'Sustituir por completo las calibraciones del fabricante',
              'Comparar el desempeño analítico del laboratorio frente a un grupo par',
              'Eliminar la necesidad de controles internos diarios',
              'Reducir el volumen de muestra solicitado a cada paciente'
            ],
            ans: 1,
            rationale: {
              correct: 'El PEEC evalúa periódicamente la exactitud y comparabilidad del laboratorio frente a un grupo par o valor de consenso (ej. Z-score), requisito obligatorio en la NOM-007-SSA3-2011.<sup class="ref">[2]</sup>',
              wrong: {
                0: 'La calibración ajusta la respuesta del equipo; el PEEC no calibra sino que audita el desempeño externo.',
                2: 'El control interno diario vigila estabilidad en tiempo real; el PEEC lo complementa pero jamás lo reemplaza.',
                3: 'El volumen de muestra depende del método analítico y la fase preanalítica, no de la evaluación externa.'
              },
              egelKey: 'Control interno = precisión diaria · Evaluación externa (PEEC) = exactitud interlaboratorio.'
            },
            refNote: 'Área 1 · Aseguramiento de calidad'
          }
        ]
      },
      {
        code: 'MÓDULO-03',
        title: 'NOMBRE DE MÓDULO SIMULADOR 03',
        items: [
          {
            id: 'm3-q1',
            level: 'SOBRESALIENTE',
            stem: 'Paciente femenino de 24 años con fatiga y palidez presenta Hb 8.6 g/dL, VCM 71 fL y RDW 17.8%.',
            q: '¿Qué determinación confirma de manera más sensible el agotamiento de depósitos de hierro?',
            opts: [
              'Bilirrubina indirecta sérica',
              'Ferritina sérica',
              'Tiempo de protrombina (TP)',
              'Recuento aislado de plaquetas'
            ],
            ans: 1,
            rationale: {
              correct: 'La <span class="key-concept" data-term="ferritina">ferritina sérica</span> refleja directamente las reservas corporales totales de hierro; un valor &lt; 30 ng/mL confirma anemia ferropénica frente a otras causas de microcitosis como talasemia.<sup class="ref">[4]</sup>',
              wrong: {
                0: 'La bilirrubina indirecta se eleva en anemias hemolíticas (habitualmente normocíticas), no confirma déficit de hierro.',
                2: 'El tiempo de protrombina evalúa la vía extrínseca de la coagulación y no guarda relación diagnóstica con el metabolismo del hierro.',
                3: 'Aunque puede haber trombocitosis reactiva en ferropenia, el conteo plaquetario aislado carece de sensibilidad y especificidad diagnóstica.'
              },
              egelKey: 'Anemia microcítica + RDW ↑ → confirmar depósitos con Ferritina sérica.'
            },
            refNote: 'Área 1 · Correlación fisiopatológica'
          },
          {
            id: 'm3-q2',
            level: 'SATISFACTORIO',
            q: '¿Qué Norma Oficial Mexicana regula la clasificación y especificaciones de manejo de los RPBI?',
            opts: [
              'NOM-007-SSA3-2011',
              'NOM-087-ECOL-SSA1-2002',
              'NOM-253-SSA1-2012',
              'NOM-059-SSA1-2015'
            ],
            ans: 1,
            rationale: {
              correct: 'La <strong>NOM-087-ECOL-SSA1-2002</strong> define las 5 categorías de <span class="key-concept" data-term="rpbi">RPBI</span>, su envasado por color, almacenamiento temporal y disposición final.<sup class="ref">[3]</sup>',
              wrong: {
                0: 'La NOM-007-SSA3-2011 regula la organización y funcionamiento general de los laboratorios clínicos.',
                2: 'La NOM-253-SSA1-2012 regula la disposición de sangre humana y sus componentes con fines terapéuticos.',
                3: 'La NOM-059-SSA1-2015 corresponde a Buenas Prácticas de Fabricación de medicamentos (Área 2).'
              },
              egelKey: 'RPBI = NOM-087 · Laboratorio clínico = NOM-007 · Banco de sangre = NOM-253 · BPF = NOM-059.'
            },
            refNote: 'Área 1 · Marco normativo'
          },
          {
            id: 'm3-q3',
            level: 'SOBRESALIENTE',
            q: 'De acuerdo con la NOM-087-ECOL-SSA1-2002, ¿cuál es el plazo máximo de almacenamiento temporal de RPBI para un establecimiento generador Nivel III?',
            opts: [
              'Hasta 30 días naturales',
              'Hasta 15 días naturales',
              'Hasta 7 días naturales',
              'Hasta 60 días naturales'
            ],
            ans: 2,
            rationale: {
              correct: 'El numeral 6.3.1 de la NOM-087 establece un máximo de <strong>7 días</strong> para establecimientos Nivel III (hospitales con > 60 camas o laboratorios con > 200 muestras diarias) debido al alto volumen generado de <span class="key-concept" data-term="rpbi">RPBI</span>.<sup class="ref">[3]</sup>',
              wrong: {
                0: '30 días corresponde a establecimientos generadores de <strong>Nivel I</strong> (unidades pequeñas, < 5 camas o < 50 muestras diarias).',
                1: '15 días corresponde a establecimientos generadores de <strong>Nivel II</strong> (6 a 60 camas o 51 a 200 muestras diarias).',
                3: '60 días rebasa todos los límites sanitarios permitidos por la norma vigente.'
              },
              egelKey: 'Almacenamiento temporal RPBI: Nivel I = 30 d · Nivel II = 15 d · Nivel III = 7 d.'
            },
            refNote: 'Área 1 · NOM-087 almacenamiento'
          }
        ]
      }
    ]
  }

  /* --------------------------------------------------------------------------
     11. VISTAS PERSONALIZADAS OPCIONALES PARA SECCIONES 4 Y 4.1 (EJEMPLO)
     Descomenta para agregar una interfaz propia en una materia específica:
     --------------------------------------------------------------------------
  ,customRenderers: {
    'mi-vista-custom': (stage, ctx) => {
      stage.innerHTML = `<div class="hud-card">...</div>`;
    }
  }
  */
};
