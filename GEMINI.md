---
description: Convenciones, estructura y flujo de trabajo del proyecto EGEL-QFBT (Cyber-Med UI v2.0).
---

# Reglas del Proyecto — EGEL Plus QFB (`EGEL-QFBT`)

Este workspace contiene la plataforma modular de estudio **EGEL Plus QFB (Cyber-Med UI v2.0)**.
- **Repositorio GitHub:** https://github.com/Dulio300/EGEL-QFBT.git (rama principal: `main`)
- **Sitio publicado (GitHub Pages):** https://dulio300.github.io/EGEL-QFBT/
- **Referencia arquitectónica:** consulta siempre `DESIGN_SYSTEM.md`, `hub-data.js` y `plantilla/data.js` antes de crear o modificar materias.

---

## 1. Principios Técnicos Innegociables

1. **Compatibilidad dual (`file://` + offline + GitHub Pages):**
   - No introducir bundlers, dependencias npm en runtime ni CDNs obligatorios (sin Tailwind CDN).
   - Usar únicamente rutas relativas y cuidar **exactitud de mayúsculas/minúsculas** en nombres de archivos y carpetas (GitHub Pages es case-sensitive).
2. **Chasis compartido intacto:**
   - `core/` (`cybermed.css`, `cybermed.js`, `hub.js`) y `plantilla/` son el molde global. **No los modifiques** al armar o editar una materia individual, salvo solicitud explícita del usuario.
   - Si una materia requiere una vista especial, declárala en `customRenderers` dentro de su propio `data.js`.
3. **Respeto a otras materias:**
   - Al trabajar en una materia específica, no alteres archivos de otras carpetas de materias ya construidas.

---

## 2. Estructura de Áreas Oficiales

- `area-01/` → `activeArea: 'AREA-01'` — Análisis de Muestras Clínicas (50 reactivos + extra)
- `area-02/` → `activeArea: 'AREA-02'` — Desarrollo y Fabricación Farmacéutica (50 reactivos + extra)
- `area-03/` → `activeArea: 'AREA-03'` — Servicios Farmacéuticos Asistenciales (40 reactivos + extra)

Antes de crear una materia, revisa `hub-data.js` para usar el `courseId`, `initials`, `url` y nombre de carpeta exactos ya definidos (o agrégala al área correspondiente si no existe).

---

## 3. Flujo Estándar para Crear una Materia Nueva

Cuando el usuario pida armar una materia (ej. `area-01/hematologia` con apuntes, temario o PDFs):

1. **Crear la carpeta desde `plantilla/`:**
   - Crea `<area>/<slug>/` copiando `plantilla/index.html` y `plantilla/data.js`.
   - Crea `<area>/<slug>/docs/` **solo si** la materia incluye PDFs reales (no copies `plantilla/docs/NOM-ejemplo.pdf` si no se usará).
2. **Ajustar `<area>/<slug>/index.html`:**
   - Actualiza `<title>` a `<Nombre de la Materia> — Cyber-Med UI // EGEL Plus QFB`.
   - Cambia `../core/cybermed.css` → `../../core/cybermed.css`.
   - Cambia `../core/cybermed.js` → `../../core/cybermed.js`.
3. **Llenar `<area>/<slug>/data.js` (`window.COURSE_DATA`):**
   - `meta.id`: exactamente igual al `courseId` en `hub-data.js` (sincroniza Benchmark y banco de errores en `localStorage`).
   - `meta.initials`, `meta.name`, `meta.activeArea` (`'AREA-01'`, `'AREA-02'` o `'AREA-03'`), `meta.hubUrl: '../../index.html'`, `meta.defaultTheme: 'light'` (y **elimina** `allowAreaPreview: true`, que es exclusivo de la plantilla demo).
   - `glossary`: define los términos clave usados con `<span class="key-concept" data-term="clave">...</span>`.
   - `references`: citas en formato **APA 7** numeradas (`'1'`, `'2'`, ...) correspondientes a cada `<sup class="ref">[n]</sup>`.
   - Secciones (`modules` en Teoría, `lab.modules`, `cases.modules`, `normativa.modules`, `quiz.modules`):
     - Elimina por completo cualquier *Lorem ipsum* o texto placeholder de la plantilla.
     - Etiqueta cada diapositiva, técnica, caso, norma y reactivo con `level: 'SATISFACTORIO'` o `'SOBRESALIENTE'` acorde al enfoque EGEL Plus QFB.
     - En `lab`: `visual` y `referenceValues` son opcionales; omítelos cuando no aporten valor para aprovechar el layout adaptativo.
     - En `normativa`: incluye `pdf: './docs/archivo.pdf'` únicamente si el PDF existe en `<area>/<slug>/docs/`.
     - En `quiz`: usa `id` único por reactivo (`m1-q1`, `m1-q2`, ...), 4 opciones (`opts`), índice `ans` (0–3) y `rationale` completo (`correct`, `wrong` explicando cada distractor y `egelKey`).
4. **Activar la materia en `hub-data.js`:**
   - Cambia `status: 'pending'` → `status: 'ready'`.
   - Confirma que `courseId` coincida con `meta.id` y `url` sea `./<area>/<slug>/index.html`.

---

## 4. Verificación Obligatoria Antes de Cerrar

Antes de confirmar al usuario que la materia está lista:
- Verifica que `<area>/<slug>/data.js` y `hub-data.js` no tengan errores de sintaxis JS.
- Confirma que `<area>/<slug>/index.html` apunta a `../../core/` (y no a `../core/`).
- Confirma que `meta.hubUrl` es `'../../index.html'` y `meta.id` coincide con `courseId` en `hub-data.js`.
- Verifica que no quede texto placeholder (`Lorem ipsum`, `NOMBRE DE LA MATERIA`, `NOMBRE DE MÓDULO`).
- Verifica que todos los `data-term="..."` existan en `glossary` y todos los `<sup class="ref">[n]</sup>` existan en `references`.

---

## 5. Git y Publicación en GitHub Pages

- Al finalizar cambios o cuando el usuario pida guardar/subir avances:
  1. Revisa `git status` para asegurar que solo se incluyan archivos del proyecto.
  2. Haz un commit claro en español en la rama `main` (ej. `Agregar materia area-01/hematologia y activarla en el HUB`).
  3. Ejecuta `git push origin main` para actualizar https://dulio300.github.io/EGEL-QFBT/.
