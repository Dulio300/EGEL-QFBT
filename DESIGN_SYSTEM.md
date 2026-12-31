# Cyber-Med UI v2.0 — Estándar Base EGEL Plus QFB

Sistema modular reutilizable para construir una plataforma de estudio por materia con un solo chasis compartido (`core/`), 100% compatible con doble clic local (`file://`) y funcionamiento **offline** (sin dependencia de Tailwind CDN).

---

## 1. Estructura de Carpetas

```text
cybermed-egel-base/
├── index.html                # HUB Principal (3 Áreas EGEL + Contenido Extra + progreso)
├── hub-data.js               # Catálogo de materias por área
├── DESIGN_SYSTEM.md          # Esta guía de referencia
├── core/
│   ├── cybermed.css          # Chasis visual dual-theme + tokens + componentes + HUB
│   ├── cybermed.js           # Motor modular de materias (4 niveles, popovers, simulador)
│   └── hub.js                # Motor ligero del HUB (buscador, filtros y lectura localStorage)
├── plantilla/                # Molde listo para duplicar
│   ├── index.html
│   ├── data.js
│   └── docs/
├── area-01/                  # Análisis de muestras clínicas (50 reactivos + extra)
├── area-02/                  # Desarrollo y fabricación farmacéutica (50 reactivos + extra)
└── area-03/                  # Servicios farmacéuticos asistenciales (40 reactivos + extra)
```

> **Cómo crear una materia nueva dentro de su área:**
> 1. Copia `plantilla/` dentro de `area-01/`, `area-02/` o `area-03/` y renómbrala (ej. `area-01/virologia/`).
> 2. En su `index.html`, cambia `../core/` por `../../core/`.
> 3. En su `data.js`, pon `hubUrl: '../../index.html'`, un `meta.id` único y llena tus datos.
> 4. En `hub-data.js`, cambia esa materia de `status: 'pending'` a `status: 'ready'`.

---

## 2. Chasis Fijo vs. Zonas Modulares (4 y 4.1)

- **Secciones 1, 2 y 3 (Chasis fijo):** Cabecera Global, Barra de Navegación Principal y Barra de Estado/Atajos. Comparten `.hud-container` (`max-width: 1200px; padding-inline: 1.5rem;`).
- **Secciones 4 y 4.1 (Arquitectura modular):** Cada sección define su propia interfaz mediante `renderer` en `COURSE_DATA.sections`:
  - `portada`: Presentación, métricas, tarjeta resaltada del Área EGEL activa (con criterios Satisfactorio/Sobresaliente) y accesos rápidos.
  - `teoria`: Jerarquía de 4 niveles (`Secciones → Módulos → Temas desplegables TEMA-0X → Diapositivas [ DIAP-01 ]`) + switches `MOSTRAR PISTAS` y `MODO COMPACTO`.
  - `lab`: Módulos de laboratorio (`MÓDULO-0X ▾`) → Técnicas (`TÉCNICA-0X ▾`) con 4 pilares (`01 Definición`, `02 Utilidad`, `03 Fundamento`, `04 Aplicaciones`), visor táctico opcional (si se omite, los pilares pasan a cuadrícula `2×2` completa) y tabla condicional de Valores de Referencia con switch `VALORES REF ON/OFF`.
  - `casos`: Módulos de casos (`MÓDULO-0X ▾`) → Casos (`CASO-0X ▾`) con stepper `◁ CASO 01 / 0X ▷`, viñeta clínica, tabla opcional de hallazgos del paciente, switch `SIGNOS PIVOTE ON/OFF` e interruptor `GOLD STANDARD ON/OFF` para revelar el bloque `ESTÁNDAR DE ORO //`.
  - `normativa`: Módulos normativos (`MÓDULO-0X ▾`) → Normas (`NORMA-0X ▾`) con ficha ejecutiva (`LO QUE PREGUNTA EL EGEL //`), matriz de numerales clave con salto a página (`PÁG. N`), botón `MATRIZ GLOBAL` en modal y visor PDF embebido opcional (`VISOR PDF ON/OFF` + `ABRIR PDF ↗`) para documentos previamente subrayados en `docs/`.
  - `simulador`: Módulos (`MÓDULO-0X ▾` + `INTEGRAL · TODOS`) y modos (`MODO ESTUDIO`, `MODO EXAMEN EGEL` cronometrado, `SOLO FALLADAS` con banco persistente de errores en `localStorage`), filtro `TODOS/SAT/SOB`, `MEZCLAR ⇄`, `⚑ DUDA`, descarte de opciones (`⊘`), mapa de reactivos y Benchmark en 2 columnas con índice estimado CENEVAL (`700–1300`) y desglose por nivel y módulo.

### Agregar una vista personalizada (4 y 4.1) para una materia específica
Sin modificar `core/cybermed.js`, puedes declarar una arquitectura propia dentro de `data.js`:

```js
sections: [
  // ...
  {
    id: 'proceso',
    navLabel: '02 · PROCESO Y ANÁLISIS',
    shortDesc: 'Espectros RMN/IR/Masas y gestión OOS.',
    renderer: 'visor-espectros',
    accentKey: 'lab'
  }
],
customRenderers: {
  'visor-espectros': (stage, ctx) => {
    stage.innerHTML = `<div class="hud-card">...</div>`;
  }
}
```

---

## 3. Jerarquía de 4 Niveles y Mapa de Zonas (1–4.3)

| Nivel | Ubicación | Control / Atajo |
|---|---|---|
| **1. Secciones** | Zona 2 (`PORTADA`, `01..05`) | Teclas `1–N` o clic en pestañas |
| **2. Módulos** | Zona 3 (`← → Navegación`) y Zona 4.1 (`MÓDULO-0X ▾`) | Botones `← →`, flechas del teclado o desplegable `MÓDULO-0X ▾` |
| **3. Temas** | Zona 4.1 (`TEMA-0X ▾`) y reflejo en Zona 4.2 (`Tema // Nombre`) | Menú desplegable `TEMA-0X ▾` dentro de cada módulo |
| **4. Diapositivas** | Zona 4.1 (`◁ DIAPOSITIVA 01 / 0X ▷`) y Zona 4.3 (`[ DIAP-01 ]`) | Stepper `◁ ▷`, `Shift + ←/→`, o teclas `[` / `]` |
| **Simulador** | Sección `05 · SIMULADOR` | `A–D` para responder, `Enter` para avanzar, `←/→` para revisar |
| **Popovers / Modales** | Global | `Esc` cierra cualquier popover, dropdown o modal |

---

## 4. Conceptos Clave y Citas APA Interactivas

- **Conceptos clave (`.key-concept`):**
  ```html
  <span class="key-concept" data-term="etapa-preanalitica">etapa preanalítica</span>
  ```
  - **Hover:** abre el popover táctico con la definición desde `COURSE_DATA.glossary`.
  - **Clic / Enter:** fija el popover para lectura cómoda o pantallas táctiles.
  - Si omites `data-term`, el motor busca el texto automáticamente en `glossary` y sus `aliases`.

- **Citas APA 7 (`<sup class="ref">[1]</sup>`):**
  ```html
  Texto académico.<sup class="ref">[1]</sup>
  ```
  - **Clic / Enter:** muestra la cita completa de `COURSE_DATA.references['1']`, nota EGEL y acceso directo al modal de bibliografía completa (`APA [N]` también en la Cabecera Global).

---

## 5. Persistencia en `localStorage`

- `cybermed_theme`: guarda `light` o `dark` de forma compartida entre materias.
- `cybermed_course_<meta.id>`: guarda por materia la última sección, módulo, tema, diapositiva, estado de pistas/modo compacto y el **mejor puntaje del Benchmark**.
