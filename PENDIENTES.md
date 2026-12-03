# 📋 Registro de Pendientes y Seguimiento — `blog-upiicsa`

> Documento vivo de seguimiento técnico y editorial de **UPII — Herramientas Multimedia (UPIICSA — IPN)**.  
> **Última actualización:** 2026-12-03  
> **Rama base:** `main` (commit de referencia: `553c3d4`)  
> **Relacionado:** Ver también `CONTEXTO_RV.md` para detalles históricos y decisiones específicas de la Sala RV.

---

## 📊 Resumen de Estado

| Bloque | Prioridad | Pendientes | En progreso | Completados |
| :--- | :---: | :---: | :---: | :---: |
| **1. Bugs y correcciones críticas** | 🔴 Alta | 0 | 0 | 5 |
| **2. Deuda técnica y arquitectura** | 🟠 Media-Alta | 0 | 0 | 5 |
| **3. Sala RV — Identidad IPN** | 🥽 Media | 1 | 0 | 5 |
| **4. Contenido, rendimiento y calidad** | 🟡 Media-Baja | 0 | 0 | 6 |
| **5. Mejoras de UX y secciones** | ✨ Iterativo | 1 | 0 | 3 |
| **6. Modernización Web (`modern-web-guidance`)** | 🌐 Estándares | 0 | 0 | 7 |
| **7. Enriquecimiento visual en temas** | 🖼️ Visual | 0 | 0 | 3 |
| **8. Identidad visual `UPII` y mascota** | 🐍 Marca | 0 | 0 | 4 |
| **9. Carrusel acumulativo RA/RV (Unidad III)** | 🎠 Inmersivo | 0 | 0 | 4 |
| **10. Ampliación de contenido y laboratorios interactivos** | 📚 Editorial | 1 | 0 | 3 |
| **11. Rediseño editorial dinámico (texto + imagen integrados)** | 🧩 Maquetación | 0 | 1 | 2 |
| **Total** | — | **3** | **1** | **47** |

**Leyenda de estados:** `[ ]` Pendiente · `[-]` En progreso · `[!]` Bloqueado / requiere decisión o hardware · `[x]` Completado

---

## 🧭 Dinámica de Trabajo (Guía para Futuras Sesiones)

Al retomar este proyecto en una nueva sesión o al abrir este archivo, seguir esta dinámica paso a paso:

1. **Sincronización inicial:** Revisar `PENDIENTES.md`, `git status -sb` y `git log -n 5 --oneline` para confirmar el estado real del repositorio antes de tocar código.
2. **Estructura por bloques e IDs:** Toda nueva auditoría o mejora se registra aquí agrupada por prioridad/frente con IDs trazables (`BUG-XX`, `ARQ-XX`, `RV-XX`, `CAL-XX`), indicando archivo(s), líneas afectadas y objetivo concreto.
3. **Ejecución directa vs. decisiones abiertas:**
   - Actuar directamente sobre correcciones técnicas inequívocas (bugs, tipado, limpieza de código muerto).
   - Antes de cambios que impliquen decisiones de UX, diseño, contenido o arquitectura, preguntar al usuario con opciones breves y claras (indicando la opción recomendada).
4. **Verificación obligatoria por bloque:** Antes de dar por cerrado un bloque, ejecutar y verificar:
   - `npm run check` (`astro check` → 0 errores y 0 advertencias).
   - `npm run clean && npm run build` (confirmando rutas generadas y construcción del índice Pagefind).
   - Si se modifica `public/rv/`, validar además `node --check public/rv/sala-identidad.js` y balance de etiquetas/IDs en `public/rv/sala-identidad.html`.
5. **Documento vivo siempre al día:** Al avanzar o cerrar cada bloque, actualizar en `PENDIENTES.md`:
   - Los checkboxes y el detalle de **Resuelto** en cada ítem.
   - Los contadores de la tabla **Resumen de Estado**.
   - La sección **Decisiones Abiertas por Confirmar** (retirando lo ya definido y agregando nuevas dudas).
   - La **Bitácora de Cambios** con fecha, bloque, resumen y hash del commit.
   - Si aplica a la Sala RV o arquitectura pública, mantener sincronizados `CONTEXTO_RV.md` y `README.md`.
6. **Control de versiones (Git):** No ejecutar `git commit` ni `git push` sin confirmación explícita del usuario. Cuando lo solicite, crear commits atómicos por bloque usando *Conventional Commits* en español (`fix:`, `refactor:`, `feat:`, `chore:`) listando los IDs resueltos.

---

## 🔴 Bloque 1 — Bugs y Correcciones Críticas

- [x] **BUG-01 — Etiquetas HTML duplicadas en la cámara de la Sala RV**
  - **Ubicación:** `public/rv/sala-identidad.html` (L228–L234)
  - **Problema:** Existe un `<a-cursor id="cursor">` duplicado (ID repetido en el DOM) y una etiqueta de cierre `</a-camera>` huérfana fuera de `<a-camera>`.
  - **Resuelto:** Eliminados el `<a-cursor>` y la etiqueta `</a-camera>` duplicados.

- [x] **BUG-02 — Última pregunta del cuestionario RA omite retroalimentación**
  - **Ubicación:** `src/components/quiz/scripts/ar-quiz.ts` (L434–L441 y L516–L518)
  - **Problema:** Al responder la última pregunta, `session.isFinished` se vuelve `true` de inmediato y `render()` entra en `if (this.session.isFinished)` dibujando `resultsCanvas` sin actualizar `questionCanvas` ni `optionMeshes`. El usuario no ve si acertó/falló ni la explicación durante los 2.4–3.4 s de espera, y el texto `"Calculando tus resultados..."` queda inalcanzable.
  - **Resuelto:** `render()` ahora verifica `this.session.isFinished && !this.session.lastAnswer` (igual que `quiz-2d.ts`) y `finish()` limpia `this.session.lastAnswer = null` antes de renderizar los resultados.

- [x] **BUG-03 — `plantilla-tema.md` publicada en producción con sintaxis MDX rota**
  - **Ubicación:** Movida de `src/content/docs/es/plantilla-tema.md` → `templates/plantilla-tema.md`
  - **Problema:** Al estar en `src/content/docs/es/`, se generaba como página pública (`/es/plantilla-tema/`) con el `import` MDX renderizado como texto plano y rutas sin `base`.
  - **Resuelto:** Movida fuera de `src/content/docs/` a `templates/plantilla-tema.md`, corregidos los ejemplos de `<Tabs>` (con nota `.mdx`) y rutas `/blog-upiicsa/...`, y actualizadas las referencias en `README.md`.

- [x] **BUG-04 — Fuga / duplicación de event listeners globales**
  - **Ubicación:** `src/components/Header.astro` (L200–L280) y `src/components/WelcomeCurtain.astro` (L113–L182)
  - **Problema:** `setupMenuToggle()` añade listeners en `document`/`window` sin limpieza aunque `initHeader()` corre en carga y en `astro:page-load`. En `WelcomeCurtain.astro`, cerrar la cortina por clic en botón u overlay no remueve el listener `keydown` de `window`.
  - **Resuelto:** Implementado `cleanupMenuToggle` en `Header.astro` y `cleanupWelcomeCurtain` en `WelcomeCurtain.astro` (limpia listeners al re-inicializar y al cerrar la cortina).

- [x] **BUG-05 — Referencias a recursos estáticos inexistentes (404)**
  - **Ubicación:**
    - `src/content/docs/es/identidad-ipn.md` (L24) — eliminada etiqueta `<source>` `.ogg` inexistente.
    - `src/content/docs/es/autores.md` (L16–L26 y L87–L97) + `src/styles/custom.css` (L1081–L1088) — reemplazadas etiquetas `<img>` rotas por avatares tipográficos con iniciales (`UM` / `ML`), dejando comentado cómo reactivar las fotos cuando se suban a `public/images/`.
  - **Resuelto:** Cero peticiones 404 por assets faltantes.

---

## 🟠 Bloque 2 — Deuda Técnica y Arquitectura

- [x] **ARQ-01 — Unificar datos del quiz de Identidad RV y eliminar código muerto**
  - **Ubicación:** `src/data/identidad-quiz.ts`, `src/data/identidad-content.ts`, `public/rv/sala-identidad.js`, `src/content/docs/es/identidad-ipn.md`
  - **Resuelto:** `identidadQuiz` tipado y servido desde `/api/identidad-vr.json`; eliminado el objeto duplicado y `ttsUnavailable` de `sala-identidad.js`; actualizada la descripción de la Porra en `identidad-ipn.md`.

- [x] **ARQ-02 — Corregir bloques `.lang-es` / `.lang-en` inactivos en `identidad-ipn.md`**
  - **Ubicación:** `src/content/docs/es/identidad-ipn.md` (L135–L156)
  - **Resuelto:** Eliminados los spans `.lang-en` ocultos sin script; la sección RV ahora usa texto limpio en español compatible con Google Translate como el resto de la página.

- [x] **ARQ-03 — Eliminar o parametrizar rutas `/blog-upiicsa` hardcodeadas**
  - **Ubicación:** `astro.config.mjs`, `public/rv/sala-identidad.html`, `src/content/docs/es/identidad-ipn.md`, `index.md`, `autores.md` y CTAs de `1-4-2-base-rv.md`, `2-4-3-aplicaciones.md`, `3-2-bis-etapas-planeacion.md`
  - **Resuelto:** Inyectado `<meta name="base-url">` desde `astro.config.mjs` (`BASE_PATH`), cambiada `ipn-logo.png` a ruta relativa en la Sala RV y convertidos los enlaces internos de portada, CTAs de cuestionario y comentarios de autores a rutas relativas portables.

- [x] **ARQ-04 — Centralizar configuración de unidades y unificar rutas de cuestionario**
  - **Ubicación:** `src/config/units.ts`, `astro.config.mjs`, `Header.astro`, `PageSidebar.astro`, `WebXRQuiz.astro`, `src/pages/es/[unidad]/cuestionario.astro`
  - **Resuelto:** Creado `src/config/units.ts` como fuente única de verdad para las 3 unidades y consolidadas las 3 páginas clonadas en una sola ruta dinámica `src/pages/es/[unidad]/cuestionario.astro` con `getStaticPaths()`.

- [x] **ARQ-05 — Actualizar `README.md` y `CONTEXTO_RV.md` para reflejar el estado real**
  - **Ubicación:** `README.md`, `CONTEXTO_RV.md`
  - **Resuelto:** Sincronizada la estructura del proyecto, componentes, rutas multimedia, estado de `pagefind` y el estado vigente de la Sala RV alineado con `PENDIENTES.md`.

---

## 🥽 Bloque 3 — Sala de Realidad Virtual (Continuación de `CONTEXTO_RV.md`)

- [x] **RV-01 — Fase 2: Pulido visual y textos ES/EN faltantes**
  - **Ubicación:** `public/rv/sala-identidad.html`, `public/rv/sala-identidad.js`, `src/content/docs/es/identidad-ipn.md`
  - **Resuelto:** Placa inclinada legible `"ESCUDO IPN"` en el plinto central, mayor tamaño/legibilidad de autores del himno, aviso inicial `lookAround` en `#station-info`, traducción dinámica de `document.title` según `?lang=` y botón `"✕ Cerrar sala"` en `identidad-ipn.md` que descarga el iframe y libera el contexto WebGL.

- [x] **RV-02 — Fase 3: Decálogo en 10 paneles 3D con lectura por proximidad**
  - **Ubicación:** `public/rv/sala-identidad.html`, `public/rv/sala-identidad.js`
  - **Resuelto:** Galería 3D en cuadrícula 2×5 sobre la pared derecha (`x = 7.72`) generada desde `/api/identidad-vr.json`; al acercarse (`< 2.35 m`) o tocar/clicar un panel, se ilumina en dorado y muestra el punto completo en `#station-info`. Conservado el modal accesible (`#decalogue-panel`) desde el botón bajo la galería y desde el HUD (`Ver Decálogo`), con cierre por `Escape`.

- [x] **RV-03 — Fase 5: Optimización de rendimiento gráfico y loops**
  - **Ubicación:** `public/rv/sala-identidad.html` (L118, L151–L155), `public/rv/sala-identidad.js`
  - **Resuelto:** Luces `point` reducidas de 5 a 3; unificados los dos bucles `requestAnimationFrame` en `startSceneLoop()` con pausa en `document.hidden` y vectores preasignados; renderer ajustado con `precision: medium`, `maxCanvasWidth/Height: 1920` y tope de `pixelRatio` (`1.5` en móvil / `2` en escritorio).

- [x] **RV-04 — Fallback / timeout si falla el CDN de A-Frame**
  - **Ubicación:** `public/rv/sala-identidad.html` (L12–L13, L61–L65), `public/rv/sala-identidad.js`
  - **Resuelto:** Detección `onerror` del script de A-Frame + timeout de 12 s en `sceneReady()`, mostrando mensaje bilingüe de error de red y botón `Reintentar` / `Retry`.

- [x] **RV-05 — Optimización de audio del Himno (`himno_ipn.mp3`)**
  - **Ubicación:** `public/audios/himno_ipn.mp3`
  - **Resuelto:** Re-codificado a 128 kbps estéreo (44.1 kHz) con `ffmpeg`: reducido de **4.26 MB** a **1.71 MB** (**60 % menos peso**, conservando duración íntegra de 106.6 s).

- [!] **RV-06 — QA en visor VR real (`blink-controls`)**
  - **Ubicación:** `public/rv/sala-identidad.html` (L128, L215–L216)
  - **Estado:** Código revisado (paneles del Decálogo y botones marcados `.interactive` con `refreshRaycasters()`, colisión de `#wall-right` cubierta en `blink-controls`). **Pendiente de prueba en hardware VR físico** (Quest / Pico / etc.).

---

## 🟡 Bloque 4 — Contenido, Rendimiento, Estilos y Calidad

- [x] **CAL-01 — Completar `description` SEO real en los 26 temas de Unidad I y Unidad II**
  - **Ubicación:** `src/content/docs/es/unidad-1/*.md` (13 archivos) y `src/content/docs/es/unidad-2/*.md` (13 archivos)
  - **Resuelto:** Reemplazadas las 26 cadenas `"Plantilla académica para..."` por resúmenes académicos concisos y específicos por tema.

- [x] **CAL-02 — Modularizar `custom.css` y eliminar selectores posicionales frágiles**
  - **Ubicación:** `src/styles/{custom,tokens,sidebar,toc,content,authors,integrations}.css`
  - **Resuelto:** Dividido `custom.css` en 6 parciales temáticos importados en orden; sustituidos `li:nth-child(1..3)` por selectores semánticos `:has(a[href*="/unidad-N/"])` con una sola regla base compartida.

- [x] **CAL-03 — Evitar asignaciones de memoria por frame en `ar-quiz.ts`**
  - **Ubicación:** `src/components/quiz/scripts/ar-quiz.ts`
  - **Resuelto:** Preasignados `Vector3`/`Vector2`/`Quaternion` reutilizables (`tmpForward`, `tmpOffset`, `tmpHoriz`, `tmpRayNdc`, `tmpInvSmoothed`, `tmpTremorQuat`, `tmpStabilizedQuat`) y retirado `THREE.Clock` deprecado sin uso.

- [x] **CAL-04 — Añadir verificación estática (`@astrojs/check` + TypeScript) al proyecto y CI**
  - **Ubicación:** `package.json`, `tsconfig.json`, `.github/workflows/deploy.yml`, `Footer.astro`, `PageFrame.astro`, `PageSidebar.astro`, `Header.astro`
  - **Resuelto:** Instalados `@astrojs/check` y `typescript`, añadido script `npm run check`, integrado paso de verificación en `deploy.yml` antes de `npm run build` y resueltos los 10 errores de tipado detectados (0 errores, 0 warnings).

- [x] **CAL-05 — Evaluar buscador interno (`pagefind`) y limpieza de `i18n/es.json`**
  - **Ubicación:** `astro.config.mjs`, `src/components/Header.astro`, `src/styles/integrations.css`, `src/content/i18n/es.json`
  - **Resuelto:** Activado `pagefind: true`, integrado `<Search />` compacto en `Header.astro` (con atajo `Ctrl+K` y modal estilizado en paleta verde/dorado) y poblado `src/content/i18n/es.json` con etiquetas de búsqueda en español.

- [x] **CAL-06 — Revisar telemetría de depuración en modo RA (`ar-status-pill`)**
  - **Ubicación:** `src/components/quiz/WebXRQuiz.astro`, `src/components/quiz/scripts/ar-quiz.ts`
  - **Resuelto:** La píldora `AR: Cam(...) | Q(...)` queda oculta por defecto en producción y se activa únicamente al incluir `?debug=1` en la URL (o ante un error 3D en ejecución).

---

## ✨ Bloque 5 — Mejoras de UX y Secciones

- [x] **UX-01 — Rediseño de Autores y Créditos (vista compacta sin scroll + desplegable)**
  - **Ubicación:** `src/content/docs/es/autores.md`, `src/styles/authors.css`, `README.md`
  - **Resuelto:** Desactivado TOC vacío (`tableOfContents: false`), centrado vertical sin scroll en escritorio (`min-height: 100dvh`), tarjetas compactas mostrando a primera vista solo foto/avatar pendiente, nombre, escuela/carrera y contacto clickeable (`mailto:` + slot web listo para descomentar), y acordeón `<details>` desplegable con rol, contexto académico, perfil y bloques comentados reservados para datos futuros.

- [x] **UX-02 — Ajuste responsive de la cabecera superior en móvil y tablet (sin encimamientos)**
  - **Ubicación:** `src/components/Header.astro`, `src/styles/integrations.css`, `src/styles/tokens.css`
  - **Resuelto:** Corregido el truncado flex (`brand-title-text` + `min-width: 0`) y alto vertical en móvil (`brand-swap-slot` de `46px` → `40px`), ocultado el botón redundante `🏠` en `≤ 540px` (escudos y `UPII` ya llevan al Inicio), escalonados los breakpoints de `badge`/`Índice`/`Search` (`1024px`, `900px`, `768px`, `620px`, `540px`, `359px`) para evitar cualquier colisión desde `320px` hasta escritorio.

- [x] **UX-03 — Identidad `UPII`, cortina/portada de bienvenida simplificadas y unidades colapsadas en menú lateral**
  - **Ubicación:** `astro.config.mjs`, `src/config/site.ts`, `src/components/WelcomeCurtain.astro`, `src/components/Header.astro`, `src/components/PageFrame.astro`, `src/content/docs/es/{index,autores}.md`, `src/pages/{index,404}.astro`, `src/styles/custom.css`
  - **Resuelto:** Configurado `collapsed: true` en las 3 unidades del sidebar y colapso automático en apertura de menú (escritorio y móvil) para mostrar siempre U-I, U-II y U-III cerradas de entrada; simplificada la cortina inicial a escudos IPN/UPIICSA + `"Bienvenido a UPII"` + botón `"Ingresar"`; unificada toda la identidad de marca (`title`, cabecera, pie inferior, portada `/es/`, autores y 404) a **`UPII`**.

- [ ] **UX-04 — Rediseño visual de barras superior e inferior (transparencias, degradados y detalles de identidad visual)**
  - **Ubicación:** `src/styles/tokens.css`, `src/components/Header.astro`, `src/components/PageFrame.astro`, `src/styles/integrations.css`
  - **Objetivo:** Renovar el estilo general de la cabecera superior (`header.header`) y de la barra inferior (`.shell-footer`) incorporando transparencias/cristal translúcido, degradados cuidados y añadidos alineados con la nueva identidad visual de **UPII** y su mascota (Bloque 8), manteniendo contraste WCAG AA en modo claro/oscuro, respaldos de accesibilidad y comportamiento responsive intacto.

---

## 🌐 Bloque 6 — Modernización Web (`modern-web-guidance`)

- [x] **MOD-01 — Esquema de color nativo y toggle de 2 estados conforme a estándares (`dark-mode-toggle`, `dark-mode`)**
  - **Ubicación:** `astro.config.mjs`, `src/styles/tokens.css`, `src/components/Header.astro`
  - **Resuelto:** Añadido `<meta name="color-scheme" content="light dark">` con script inline anti-FOUC inmediato, mapeo `:root:has(> head > meta[name="color-scheme"])` en CSS y toggle de 2 estados que vuelve al modo sistema (`removeItem`) cuando coincide con la preferencia del SO, sincroniza entre pestañas (`storage`) y reacciona a cambios del SO sin borrar overrides almacenados.

- [x] **MOD-02 — Migración a `<dialog>` nativo con contención de scroll y top-layer (`dialog`, `prevent-page-scroll-under-modal-dialog`, `animate-to-from-top-layer`)**
  - **Ubicación:** `src/components/WelcomeCurtain.astro`, `public/rv/sala-identidad.html`, `public/rv/sala-identidad.js`
  - **Resuelto:** Migrados la Cortina de Bienvenida y los 3 modales de la Sala RV (`#quiz-panel`, `#decalogue-panel`, `#lyrics-panel`) a `<dialog closedby="any">` + `.showModal()`, con `overscroll-behavior: contain` en `:modal` y `::backdrop` (`overflow: hidden`), animaciones discretas con fallback `data-closing` para Firefox/Safari, respaldo light-dismiss para Safari y limpieza de `innerHTML = ''` → `replaceChildren()` (`js`).

- [x] **MOD-03 — Accesibilidad de teclado, landmarks, zoom móvil y movimiento reducido (`accessibility`, `html`, `motion`)**
  - **Ubicación:** `src/components/Header.astro`, `src/components/PageFrame.astro`, `src/components/PageSidebar.astro`, `src/components/WelcomeCurtain.astro`, `src/content/docs/es/autores.md`, `src/styles/{integrations,authors,sidebar,toc,content}.css`, `public/rv/sala-identidad.html`
  - **Resuelto:** Retirados `outline: none` sin reemplazo y añadidos anillos `:focus-visible` de alto contraste; eliminado el `<footer>` duplicado en portada y `role="contentinfo"` redundante; corregidos `aria-label` en `<div>` genéricos; habilitado zoom de accesibilidad en `sala-identidad.html` (`touch-action: none` acotado al lienzo 3D/joystick); y completada la cobertura de `prefers-reduced-motion`.

- [x] **MOD-04 — Seguridad de subrecursos externos y carga bajo demanda de terceros (`secure-external-subresources`, `security`, `performance`)**
  - **Ubicación:** `astro.config.mjs`, `src/components/PageFrame.astro`, `src/components/Header.astro`, `public/rv/sala-identidad.html`
  - **Resuelto:** Fijada versión `aframe-blink-controls@0.4.3`, añadidos `integrity="sha384-..."`, `crossorigin="anonymous"` y `referrerpolicy="no-referrer"` en los 2 scripts CDN de la Sala RV; añadido `<meta name="referrer" content="strict-origin-when-cross-origin">`; sustituido `//translate.google.com/...` por carga bajo demanda vía `https://` (`__loadGoogleTranslate`) solo cuando se traduce o existe cookie `/en`.

- [x] **MOD-05 — Barras de progreso con CSS Scroll-Driven Animations y optimización de audio (`scroll-progress-indicator`, `performance`)**
  - **Ubicación:** `src/components/Header.astro`, `src/components/PageSidebar.astro`, `src/content/docs/es/identidad-ipn.md`
  - **Resuelto:** `#headerProgressBar` y `#tocReadingBar` ahora usan `animation-timeline: scroll(root block)` en compositor dentro de `@supports (animation-timeline: scroll())` + `prefers-reduced-motion: no-preference` (en regla separada para que LightningCSS no lo mezcle en el shorthand `animation`), con fallback JS automático; añadido `preload="metadata"` al audio del Himno.

- [x] **MOD-06 — CSS moderno, acordeones fluidos, tipografía y `@view-transition` (`accordion`, `responsive-design`, `typography`, `cross-document-transitions`, `html`)**
  - **Ubicación:** `src/styles/{tokens,content,authors,sidebar}.css`, `src/components/PageFrame.astro`, `src/components/quiz/WebXRQuiz.astro`, `src/content/docs/es/identidad-ipn.md`, `src/pages/index.astro`
  - **Resuelto:** Animación progresiva `::details-content` + `interpolate-size: allow-keywords` + `contain: layout` en acordeones; `.video-wrapper` migrado a `aspect-ratio: 16 / 9`; `100vh` → `100dvh`; `text-wrap: balance` en títulos/`th` y `pretty` en párrafos; extraídos estilos inline y hover JS de `identidad-ipn.md` a CSS; activado `@view-transition { navigation: auto; }` con `prefers-reduced-motion: no-preference`.

- [x] **MOD-07 — Corrección de `favicon.svg` 404 en las 39 páginas de Starlight (detectado en auditoría exhaustiva de `dist/`)**
  - **Ubicación:** `astro.config.mjs`
  - **Resuelto:** Configurado `favicon: '/upiicsa_logo.svg'` en Starlight para eliminar el 404 de `/blog-upiicsa/favicon.svg` en todas las rutas generadas.

---

## 🖼️ Bloque 7 — Enriquecimiento Visual y Multimedia en Temas

- [x] **VIS-01 — Enriquecimiento visual Unidad I (13 temas)**
  - **Ubicación:** `src/styles/content.css`, `public/images/temas/u1/` (52 archivos: 13 fotografías/capturas reales libres en AVIF + WebP responsivos `480w`/`960w`), `src/content/docs/es/unidad-1/*.md` (13 temas)
  - **Resuelto:** Integradas 13 fotografías/capturas reales con licencia libre verificada (Wikimedia Commons / Blender Studio / Comisión Europea / archivo histórico) convertidas con `sharp` a `<picture>` AVIF + WebP responsivos, con armonización visual clara/oscura en `.topic-figure` (incluyendo atenuación suave en modo oscuro para fondos claros `.topic-figure--bright-bg`) y líneas del tiempo editoriales sobrias y mínimamente interactivas (`<ol class="editorial-timeline">` con `<details>` nativo adaptable a modo claro/oscuro y `forced-colors`) en los 2 temas cronológicos (`1-1-2-evolucion` y `1-1-3-web`).

- [x] **VIS-02 — Enriquecimiento visual Unidad II (13 temas)**
  - **Ubicación:** `public/images/temas/u2/` (52 archivos: 13 fotografías/capturas reales libres en AVIF + WebP responsivos `480w`/`960w`), `src/content/docs/es/unidad-2/*.md` (13 temas)
  - **Resuelto:** Integradas Figuras 2.1–2.13 con fotografías y capturas técnicas reales verificadas (CAVE Idaho National Lab, HoloLens malla espacial, nube LiDAR Ouster, panorama equirrectangular 360°, Meshroom, NASA ISS HoloLens, simulador RV NASA Armstrong, Godot 4.6, código HTML/CSS, detección de objetos, VS Code, Centro de Datos CERN y mesa interactiva multitáctil) + línea del tiempo sobria `.editorial-timeline` para los 4 niveles evolutivos de RA en `2-1-2-diferencias.md`.

- [x] **VIS-03 — Enriquecimiento visual Unidad III (6 temas)**
  - **Ubicación:** `public/images/temas/u3/` (24 archivos: 6 fotografías/capturas reales libres en AVIF + WebP responsivos `480w`/`960w`), `src/content/docs/es/unidad-3/*.md` (6 temas)
  - **Resuelto:** Integradas Figuras 3.1–3.6 con fotografías y capturas reales verificadas (DaVinci Resolve Mini Panel, Kdenlive NLE multipista, Blender Geometry Nodes, SonarQube con `.topic-figure--bright-bg`, Biblioteca Vasconcelos CDMX y equipo ágil Scrum) + líneas del tiempo editoriales sobrias `.editorial-timeline` para las 6 etapas integradas MEDESME + ISO + AESS en `3-2-bis-etapas-planeacion.md`.

---

## 🐍 Bloque 8 — Identidad Visual Integral de `UPII` y Mascota (Serpiente Emplumada)

- [x] **ID-01 — Exploración e iteración de propuestas de logotipo `UPII` + serpiente emplumada**
  - **Ubicación:** Evaluación técnica y visual 3D sobre el modelo de serpiente emplumada con monograma `UP` en jade/oro
  - **Resuelto:** Auditado el modelo 3D oficial (`dragon symbol 3d model.glb`, originalmente `145.9 MB` / `4.89 M` triángulos), validado multi-ángulo en modo claro/oscuro y tamaños reales (`48/44/32/24/16 px`), definiendo arquitectura híbrida (renders de estudio ligeros + modelo 3D optimizado).

- [x] **ID-02 — Sistema de identidad visual completo alrededor de `UPII` y su mascota**
  - **Ubicación:** `src/config/site.ts`, `astro.config.mjs`
  - **Resuelto:** Centralizadas las rutas de identidad de marca en `siteBrand` (renders `96/256/512` AVIF/WebP, medallón circular para favicon/touch icon y modelo `.glb`), sustituyendo los dos escudos previos en cabecera, bienvenida y favicon mientras se conservan los escudos oficiales para la página `Identidad Institucional IPN`.

- [x] **ID-03 — Producción de activos optimizados de marca y mascota (GLB / AVIF / WebP / iconos)**
  - **Ubicación:** `public/models/upii-emblem.glb`, `public/images/brand/`, `public/favicon-upii.png`, `public/apple-touch-icon.png`
  - **Resuelto:** Comprimido el modelo 3D de `145.90 MB` → **`424 KB`** (`-99.7 %`, malla simplificada + texturas PBR optimizadas + Meshopt) y generados renders transparentes de estudio (`upii-emblem-96/256/512.{avif,webp}`, desde `3.9 KB` para cabecera) más favicon circular verde/oro (`9.6 KB`) y `apple-touch-icon.png` (`51 KB`).

- [x] **ID-04 — Integración de la nueva identidad visual y mascota en todo el sitio**
  - **Ubicación:** `src/components/brand/UpiiEmblem3D.astro`, `src/components/brand/emblem-viewer.ts`, `src/components/brand/HomeBrandHero.astro`, `src/components/Header.astro`, `src/components/WelcomeCurtain.astro`, `src/content/docs/es/index.mdx`, `src/pages/404.astro`
  - **Resuelto:** Integrado el emblema ligero (`AVIF/WebP`) en `Header.astro` y `404.astro`, el favicon medallón en `astro.config.mjs`, y el visor 3D interactivo diferido (`UpiiEmblem3D.astro` con `Three.js` + `MeshoptDecoder` + `RoomEnvironment`, respaldo inmediato `AVIF/WebP`, respeto a `prefers-reduced-motion` y liberación de WebGL al cerrar) en `WelcomeCurtain.astro` y la portada `index.mdx`.

---

## 🎠 Bloque 9 — Experiencia Carrusel Acumulativa RA/RV (Unidad III)

> **Concepto rector:** Al abrir el desplegable de temas de la **Unidad III** en la barra lateral, se guardan/ocultan las barras laterales y se despliega un carrusel con las secciones **`3.1`**, **`3.2`** y **`3.3`** anidadas. Cada sección suma una capa sensorial/tecnológica **sin retirar la anterior**, construyendo progresivamente una experiencia completa de **RA/RV**.

- [x] **U3X-01 — Modo foco (ocultar barras laterales) y estructura anidada `3.1`, `3.2` y `3.3` desde el menú de Unidad III**
  - **Ubicación:** `src/pages/es/unidad-3/experiencia.astro`, `src/data/unidad3-carousel.ts`, `src/components/Header.astro`, `src/components/PageSidebar.astro`, `src/config/units.ts`, `src/styles/sidebar.css`, `src/content/docs/es/index.md`
  - **Resuelto:** Creada ruta dedicada `/es/unidad-3/experiencia/` en modo foco (`template: 'splash'` + `hasSidebar: true` cerrado por defecto, sin panel derecho TOC). Al hacer clic en **Unidad III** en el sidebar desde cualquier página, cierra el menú y entra directo al carrusel con los subtemas agrupados en `3.1` (`3-1-1`, `3-1-2`), `3.2` (`3-2-1`..`3-2-3`) y `3.3` (`3-2-bis` + Cuestionario RA/RV); incluye botones visibles **`☰ Lista clásica U-III`** (despliega el menú real de temas de Unidad III) y **`✕ Salir del carrusel`**, además de atajo `🎠 Carrusel U-III` en `PageSidebar.astro`.

- [x] **U3X-02 — Carrusel interactivo y Capa 1 (`3.1`: fondo con textura visual persistente)**
  - **Ubicación:** `src/components/carousel/Unit3Carousel.astro`, `src/styles/unit3-carousel.css`
  - **Resuelto:** Carrusel horizontal accesible con `scroll-snap-type: x mandatory`, `overscroll-behavior-x: contain`, redirección de foco al deshabilitar extremos, sincronización `scrollsnapchange`/`scrollend` con fallback debounced, marcadores con indicador de forma+borde, subtemas anidados con `tabs` (`focusgroup="tablist nomemory"` + `hidden="until-found"` + `beforematch`), y Capa 1 fija de textura editorial táctil (retícula geométrica + grano óptico SVG inline adaptable a claro/oscuro y oculta en `forced-colors`) que permanece encendida al avanzar.

- [x] **U3X-03 — Capa acumulativa 2 (`3.2`: textura previa + capa de audio ambiental/espacial)**
  - **Ubicación:** `src/components/carousel/ambient-audio.ts`, `src/components/carousel/Unit3Carousel.astro`
  - **Resuelto:** Motor procedimental Web Audio API (`AmbientAudioEngine`) que conserva la textura de `3.1` y suma una atmósfera armónica suave con filtro paso-bajo modulado por LFO, fades sin clics, control de silencio/activación, deslizador de volumen accesible (`slider`), manejo seguro de políticas de autoplay, `AnalyserNode` para acoplar energía sonora a la Capa 3 y cierre limpio (`dispose()`) en `pagehide`.

- [x] **U3X-04 — Capa acumulativa 3 (`3.3`: textura + audio + añadido interactivo de RA/RV)**
  - **Ubicación:** `src/components/carousel/xr-stage.ts`, `src/components/carousel/Unit3Carousel.astro`
  - **Resuelto:** Escena 3D Three.js cargada dinámicamente solo al llegar a `3.3` (chunk diferido `xr-stage`), conservando Textura + Audio e integrando un artefacto poliédrico institucional con 3 anillos orbitales (reactivos al audio de la Capa 2) y 6 nodos `MEDESME/AESS`, control por puntero/teclado/pantalla completa, soporte WebXR nativo (`immersive-ar` / `immersive-vr`) cuando está disponible, respeto a `prefers-reduced-motion`, acceso al Cuestionario RA/RV y liberación total de WebGL/XR en `dispose()`.

---

## 📚 Bloque 10 — Ampliación Integral de Contenido, Multimedia Real y Laboratorios Interactivos

> **Alcance (Opción 4):** Profundización académica de los 32 temas con especificaciones técnicas actuales, tablas comparativas accesibles (`responsive-table`), casos reales y bibliografía verificada (W3C/ISO/Khronos/IEEE), ampliación a 2–3 fotografías/capturas reales por tema cuando aporte valor, integración de muestras reales de audio/video con licencia libre (`lazy-load-video-and-audio`) y laboratorios interactivos didácticos adaptados a modo claro y oscuro.

- [x] **CONT-01 — Laboratorio interactivo de formatos de imagen con zoom en vivo (`1-1-4-formatos`)**
  - **Ubicación:** `src/components/labs/ImageFormatLab.astro`, `src/data/format-lab-manifest.json`, `public/images/labs/formatos/`, `src/content/docs/es/unidad-1/1-1-4-formatos.mdx`
  - **Resuelto:** Construido laboratorio interactivo en vivo con dos escenas reales: fotografía del Palacio de Bellas Artes CDMX (`960×640`, Diego Delso CC BY-SA 3.0) codificada realmente en 6 formatos (`PNG 1,397.6 KB`, `GIF 256 426.4 KB`, `JPEG Q92 293.1 KB`, `WebP Q75 76.6 KB`, `JPEG Q22 42.9 KB` y `AVIF Q45 36.6 KB`) y espécimen técnico **Vector (`SVG 5.0 KB`) vs. Raster 320 px (`PNG`/`WebP`/`JPEG Q28`)**. Incluye zoom interactivo `1×–8×` con modo `pixelated` para raster (manteniendo `SVG` vectorialmente nítido), paneo por arrastre/teclado, vista cortina deslizable o lado a lado, zonas rápidas de enfoque y comparador real de peso/ahorro en KB.

- [x] **CONT-02 — Ampliación profunda, tablas, multimedia real y laboratorio de audio en Unidad I (13 temas)**
  - **Ubicación:** `src/content/docs/es/unidad-1/*.{md,mdx}`, `src/components/labs/AudioSampleLab.astro`, `src/data/audio-lab-manifest.json`, `public/images/temas/u1/`, `public/audios/u1/`, `public/videos/u1/`, `src/styles/content.css`
  - **Resuelto:** Enriquecidos los 13 temas de Unidad I con 14 tablas comparativas responsivas accesibles (`.table-wrapper` con container queries y encabezados pegajosos), 10 fotografías/capturas técnicas adicionales con licencia libre verificada (`23` `<picture>` AVIF+WebP totales en U-I), laboratorio auditivo real con 4 pistas del mismo fragmento de piano (`FLAC 44.1k/16b`, `Opus 48k`, `MP3 64k` y submuestreo `8 kHz/8-bit PCM`) en `1-2-4-audio.mdx`, 2 clips de video libre optimizados con `loading="lazy"` (`Muybridge` en `1-3-1` y `Big Buck Bunny` en `1-3-2`) y bibliografía ampliada con estándares W3C, ISO/IEC, IETF y Khronos.

- [x] **CONT-03 — Ampliación profunda, tablas, multimedia real y visor 360° interactivo en Unidad II (13 temas)**
  - **Ubicación:** `src/content/docs/es/unidad-2/*.{md,mdx}`, `src/components/labs/Panorama360Lab.astro`, `public/images/temas/u2/`, `public/images/labs/recorrido-360/`, `public/videos/u2/`
  - **Resuelto:** Profundizados los 13 temas de Unidad II con 13 tablas comparativas responsivas accesibles (`2.1–2.13`), 12 nuevas fotografías/capturas reales optimizadas en AVIF/WebP (`25` `<picture>` totales en U-II), video libre de recorrido arquitectónico 3D (`loading="lazy"`) y laboratorio interactivo `Panorama360Lab.astro` (Three.js sobre esfera 360° con 4 *hotspots*, brújula en vivo y control de `FOV`) en `2-2-1-recorridos.mdx`, todo maquetado en el sistema dinámico `55/45` (`24` bloques `.editorial-split` y `1` `.media-pair`).

- [ ] **CONT-04 — Ampliación profunda, tablas y multimedia real en Unidad III (6 temas)**
  - **Ubicación:** `src/content/docs/es/unidad-3/*.{md,mdx}`, `public/images/temas/u3/`, `public/videos/u3/`
  - **Objetivo:** Profundizar los 6 temas de Unidad III (edición NLE, herramientas, autoría, originalidad, registro INDAUTOR/licencias CC y planeación disruptiva) con matrices comparativas, documentación legal/técnica actualizada, capturas reales adicionales y ejemplos multimedia verificados.

---

## 🧩 Bloque 11 — Rediseño Editorial Dinámico (Texto + Multimedia Compartiendo Espacio)

> **Concepto rector:** Romper la monotonía vertical de «párrafo → imagen debajo → párrafo» adoptando un sistema editorial moderno tipo revista técnica/académica con **CSS Grid y Container Queries (`@container`)**, donde fotografías, notas técnicas y texto comparten el espacio horizontal en escritorio y se apilan con limpieza en tablet/móvil.

- [x] **LAY-01 — Sistema CSS de módulos editoriales integrados (`content.css`)**
  - **Ubicación:** `src/styles/content.css`
  - **Resuelto:** Implementado contenedor con nombre (`container: editorial-flow / inline-size`) y módulos CSS Grid `55 % / 45 %` (`minmax(0, 1.22fr) minmax(0, 1fr)`): `.editorial-split`, `.editorial-split--reverse` (con `grid-template-areas` preservando orden DOM), `.editorial-split--sticky` (figura fija al desplazar listas) y `.media-pair` (dos figuras alineadas con `subgrid` + fallback en cascada), con colapso limpio a 1 columna bajo `680px`/`640px`.

- [x] **LAY-02 — Despliegue editorial dinámico en toda la Unidad I (13 temas)**
  - **Ubicación:** `src/content/docs/es/unidad-1/*.{md,mdx}`
  - **Resuelto:** Reestructurados los 13 temas de la Unidad I alternando bloques `.editorial-split` / `.editorial-split--reverse`, figuras *sticky* acompañando listas largas y líneas del tiempo, y pares visuales `.media-pair` en `1-3-1` (lámina estática vs. video de Muybridge) y `1-3-2` (Stop-Motion físico vs. clip 3D CGI de Blender).

- [-] **LAY-03 — Adopción del sistema editorial dinámico en Unidades II y III (`CONT-03` y `CONT-04`)**
  - **Ubicación:** `src/content/docs/es/unidad-2/*.{md,mdx}` (completado), `src/content/docs/es/unidad-3/*.{md,mdx}` (pendiente)
  - **Estado:** Completada la maquetación dinámica `55/45` en los 13 temas de **Unidad II** junto con `CONT-03`; pendiente únicamente replicar el patrón en los 6 temas de **Unidad III** al abordar `CONT-04`.

---

## ❓ Decisiones Abiertas por Confirmar

- **`UX-04` (barras superior e inferior):** Antes de implementar, confirmar el grado de transparencia/difuminado deseado y la dirección cromática de los degradados en modo claro y oscuro armonizados con el nuevo emblema **UPII**.
- **`RV-06`:** Prueba física en visor VR real cuando se disponga de hardware.

---

## 🗓️ Bitácora de Cambios

### 2026-11-24
- Auditoría integral de estructura, código, contenido, cuestionarios WebXR/2D y Sala RV sobre `main` (`7837689`).
- Creación de `PENDIENTES.md` con el inventario completo priorizado en 4 bloques (22 pendientes identificados).
- **Bloque 1 completado (5/5 — commit `6e9119d`):**
  - `BUG-01`: eliminados `<a-cursor id="cursor">` y `</a-camera>` duplicados en `public/rv/sala-identidad.html`.
  - `BUG-02`: corregida la condición de finalización en `src/components/quiz/scripts/ar-quiz.ts` para mostrar la retroalimentación de la última pregunta antes de pasar a resultados.
  - `BUG-03`: movida `plantilla-tema.md` a `templates/plantilla-tema.md` (fuera de `src/content/docs/`), corregidos ejemplos `.mdx` y rutas con `/blog-upiicsa`, y actualizadas referencias en `README.md`.
  - `BUG-04`: agregada limpieza de listeners globales (`cleanupMenuToggle` en `Header.astro` y `cleanupWelcomeCurtain` en `WelcomeCurtain.astro`).
  - `BUG-05`: eliminada referencia inexistente `himno_ipn.ogg` en `identidad-ipn.md` y sustituidas las etiquetas `<img>` 404 de `autores.md` por avatares tipográficos con iniciales (`UM`/`ML`) y guía comentada para activar fotos reales.
- **Bloque 2 completado (5/5 — commit `ed04c70`):**
  - `ARQ-01`: unificado `src/data/identidad-quiz.ts` en `/api/identidad-vr.json`, retirado el quiz duplicado y `ttsUnavailable` de `sala-identidad.js`, y corregida la descripción de la Porra en `identidad-ipn.md`.
  - `ARQ-02`: limpiados los bloques `.lang-es`/`.lang-en` inactivos en `identidad-ipn.md` dejando texto en español compatible con Google Translate.
  - `ARQ-03`: inyectado `<meta name="base-url">` desde `astro.config.mjs` y eliminadas las rutas `/blog-upiicsa` hardcodeadas en `src/` y `public/rv/`.
  - `ARQ-04`: creada fuente única de unidades en `src/config/units.ts` y consolidados los cuestionarios en la ruta dinámica `src/pages/es/[unidad]/cuestionario.astro`.
  - `ARQ-05`: actualizados `README.md` y `CONTEXTO_RV.md` al estado real del proyecto.
- **Bloque 3 completado en código (5/6 — commit `6a2fd48`; `RV-06` pendiente solo de visor VR físico):**
  - `RV-01`: placa inclinada `"ESCUDO IPN"` en plinto, mejora de legibilidad de autores del Himno, aviso `lookAround`, traducción de `<title>` y botón `"✕ Cerrar sala"` en `identidad-ipn.md` para liberar WebGL.
  - `RV-02`: galería 3D del Decálogo en 10 paneles (2×5 en pared derecha) con iluminación y lectura por proximidad/clic + modal accesible de respaldo en HUD y bajo la galería.
  - `RV-03`: reducción de luces `point` (5 → 3), bucle único `startSceneLoop()`, `precision: medium`, límite `1920` de canvas y tope de `pixelRatio` móvil.
  - `RV-04`: manejo de fallo de CDN A-Frame + timeout de 12 s con botón `Reintentar`.
  - `RV-05`: compresión de `public/audios/himno_ipn.mp3` a 128 kbps estéreo (4.26 MB → 1.71 MB, -60 %).
- **Bloque 4 completado (6/6 — commit `48f0615`):**
  - `CAL-01`: actualizadas las 26 `description` SEO de Unidad I y Unidad II con resúmenes académicos reales.
  - `CAL-02`: modularizado `src/styles/custom.css` en 6 parciales (`tokens`, `sidebar`, `toc`, `content`, `authors`, `integrations`) y reemplazados selectores `nth-child` por `:has(a[href*="/unidad-N/"])`.
  - `CAL-03`: reutilización de vectores y cuaterniones temporales en `ar-quiz.ts` (cero asignaciones por frame) y eliminación de `THREE.Clock` deprecado.
  - `CAL-04`: añadidos `@astrojs/check` y `typescript`, script `npm run check`, paso en CI (`deploy.yml`) y corregidos los 10 errores de tipos existentes.
  - `CAL-05`: activado Pagefind (`pagefind: true`), integrado `<Search />` en `Header.astro` con estilos UPIICSA y poblado `src/content/i18n/es.json`.
  - `CAL-06`: telemetría `ar-status-pill` oculta por defecto y activable vía `?debug=1`.
- **Bloque 5 (`UX-01` — commit `67cf0fa`):** rediseñada `src/content/docs/es/autores.md` y `src/styles/authors.css` con vista compacta sin scroll en escritorio (`tableOfContents: false`), información clave a primera vista (foto pendiente, nombre, escuela/carrera, contacto `mailto:` + slot web) y acordeón `<details>` con rol, perfil y bloques comentados para datos futuros.

### 2026-11-25
- **Hotfix `UX-01` (`autores.md` — commit `030d3da`):** eliminadas líneas en blanco dentro del bloque HTML de las tarjetas para evitar que CommonMark convirtiera líneas con sangría de 4+ espacios en bloques de código (`expressive-code`) exponiendo HTML crudo en la página en vivo. Verificado `0` bloques `expressive-code` en todo `dist/`.
- **Bloque 5 (`UX-02` — commit `1f7c7d8`):** corregidos los encimamientos en móvil (`320–540px`), móvil ancho (`541–620px`) y tablet (`769–1024px`) en `Header.astro`, `integrations.css` y `tokens.css`: truncado seguro en `brand-title-text`, alto ajustado de `brand-swap-slot` (`40px`), ocultado botón `🏠` redundante en `≤ 540px` y botones solo-icono en tablet `≤ 1024px`.

### 2026-11-26
- **Bloque 6 completado (`MOD-01`..`MOD-07` — commit `b81714c`, modernización web con `modern-web-guidance`):**
  - `MOD-01`: `<meta name="color-scheme" content="light dark">` + script anti-FOUC + mapeo `:root:has(...)` + toggle de 2 estados con retorno a sistema y sincronización `storage`/`matchMedia`.
  - `MOD-02`: Cortina de bienvenida y los 3 modales de Sala RV migrados a `<dialog closedby="any">` + `showModal()`, `overscroll-behavior: contain` en `:modal`/`::backdrop`, transiciones top-layer con fallback y `replaceChildren()` en `sala-identidad.js` (0 hallazgos en `legacy-scan`).
  - `MOD-03`: anillos `:focus-visible` en cabecera, cortina, pie, autores e identidad; landmarks sin duplicar `contentinfo`; zoom móvil habilitado en Sala RV; cobertura completa de `prefers-reduced-motion`.
  - `MOD-04`: `aframe-blink-controls@0.4.3` fijado + SRI `sha384` + `crossorigin="anonymous"` + `referrerpolicy="no-referrer"`, `<meta name="referrer">`, y Google Translate cargado bajo demanda por `https://`.
  - `MOD-05`: barras de lectura con `animation-timeline: scroll(root block)` (en regla separada para preservar el CSS minificado) + fallback JS y `preload="metadata"` en el audio del Himno.
  - `MOD-06`: acordeones `<details>` animados con `::details-content` + `interpolate-size`, `aspect-ratio: 16/9`, `100dvh`, `text-wrap: balance/pretty`, `@view-transition` MPA y estilos inline extraídos de `identidad-ipn.md`.
  - `MOD-07`: `favicon: '/upiicsa_logo.svg'` en `astro.config.mjs` corrigiendo 39 peticiones 404 a `/blog-upiicsa/favicon.svg` detectadas en la auditoría final de `dist/`.
- **Bloque 7 (`VIS-01` — Unidad I completada, commits `33b47ec` y `d114ad8`, 100 % imágenes reales y adaptación claro/oscuro):**
  - Sustituidos los 7 diagramas SVG iniciales por fotografías/capturas reales con licencia libre verificada (`13/13` temas de Unidad I con `<picture>` AVIF + WebP responsivos en `public/images/temas/u1/`, 52 archivos).
  - Armonizados `.topic-figure` (incluyendo `.topic-figure--bright-bg` para fondos claros en modo oscuro) y añadido componente `.editorial-timeline` sobrio y mínimamente interactivo (`<ol>` + `<details>` nativo adaptable a modo claro, oscuro y `forced-colors`) en los 2 temas cronológicos (`1-1-2-evolucion.md` y `1-1-3-web.md`). Verificado con `npm run check`, `npm run clean && npm run build` y auditoría de `dist/`.
- **Bloque 5 (`UX-03` — commit `ee6326b`, identidad `UPII`, bienvenida simplificada y unidades colapsadas en sidebar):**
  - Configurado `collapsed: true` + colapso al abrir menú lateral en escritorio (`Header.astro`) y móvil (`PageFrame.astro`) para mostrar las 3 unidades cerradas al desplegar el menú.
  - Simplificada la cortina de bienvenida (`WelcomeCurtain.astro`) a escudos IPN/UPIICSA, título `"Bienvenido a UPII"` y botón `"Ingresar"`, y actualizada la portada (`/es/`) con `"Bienvenido a UPII"` conservando el índice de unidades.
  - Migrados los textos de identidad de marca en todo el sitio (`astro.config.mjs`, `site.ts`, `PageFrame.astro`, `autores.md`, `index.astro`, `404.astro`) a **`UPII`**.
- **Bloque 7 completado (`VIS-02` Unidad II + `VIS-03` Unidad III — commit `22c5054`, 32/32 temas con imágenes reales optimizadas):**
  - `VIS-02`: generados 52 activos en `public/images/temas/u2/` e integradas Figuras 2.1–2.13 en los 13 temas de Unidad II + `.editorial-timeline` en `2-1-2-diferencias.md`.
  - `VIS-03`: generados 24 activos en `public/images/temas/u3/` e integradas Figuras 3.1–3.6 en los 6 temas de Unidad III + `.editorial-timeline` en `3-2-bis-etapas-planeacion.md`.
  - Auditoría completa de los 32 temas en `dist/`: 100 % `<picture>` AVIF+WebP con dimensiones verificadas vía `sharp`, `0` errores en `astro check`, `0` bloques `expressive-code`.
- **Planificación de Bloque 8 (`ID-01`..`ID-04`):** registrado nuevo frente de trabajo para iterar el logotipo de **UPII** y diseñar una identidad visual integral en torno a la mascota institucional (**serpiente emplumada**), incluyendo exploración de propuestas, sistema de marca claro/oscuro, paquete de activos optimizados e integración en el sitio.
- **Planificación de Bloque 9 (`U3X-01`..`U3X-04`):** registrado el carrusel acumulativo de **Unidad III** (`3.1`, `3.2` y `3.3`) activable desde el menú lateral ocultando las barras laterales, sumando progresivamente capas sin desactivar las previas (**`3.1` textura → `3.2` + audio → `3.3` + añadido RA/RV**) para conformar una experiencia inmersiva completa.
- **Planificación de `UX-04` (barras superior e inferior) y reversión de prototipo (`a89290f` → `e88a8b1`):** revertidos los cambios de estilo de cabecera y barra inferior al estado previo (`22c5054`) y registrada la tarea **`UX-04`** como pendiente en el Bloque 5 para diseñarla e implementarla en conjunto con la nueva identidad visual (`Bloque 8`).

### 2026-12-01
- **Bloque 10 (`CONT-01` y `CONT-02` — Unidad I ampliada + laboratorios interactivos de imagen y audio):**
  - `CONT-01`: implementado `src/components/labs/ImageFormatLab.astro` e integrado en `src/content/docs/es/unidad-1/1-1-4-formatos.mdx` con comparativa en vivo (`1×–8×`, cortina deslizable / lado a lado, paneo, `pixelated` en raster y nitidez nativa en `SVG`) sobre 6 codificaciones reales del Palacio de Bellas Artes CDMX (`PNG`, `JPEG Q92/Q22`, `WebP Q75`, `AVIF Q45`, `GIF 256`) y espécimen `SVG` vs. raster.
  - `CONT-02`: ampliados los 13 temas de Unidad I con 14 tablas comparativas responsivas accesibles, 10 nuevas fotografías/capturas verificadas (40 archivos AVIF/WebP en `public/images/temas/u1/`), laboratorio auditivo real `AudioSampleLab.astro` con 4 muestras de piano en `1-2-4-audio.mdx`, 2 clips de video libre con `loading="lazy"` (`Muybridge` en `1-3-1` y `Big Buck Bunny` en `1-3-2`) y referencias a estándares W3C, ISO/IEC, IETF y Khronos. Pendientes `CONT-03` (Unidad II) y `CONT-04` (Unidad III).
- **Refinamiento de `CONT-01` (`3bcde48`) y Bloque 11 (`LAY-01` y `LAY-02` — estructura editorial `55/45` en Unidad I):**
  - `3bcde48`: simplificado `ImageFormatLab.astro` con deslizador directo sobre toda el área de la imagen, zoom rápido `1×–8×` iniciando en `4×` y muestras de mayor contraste visual (`JPEG Q12` y rasters `240×160` vs. `SVG`).
  - `LAY-01` y `LAY-02` (`bdb0a68`): creado sistema editorial dinámico `55 % / 45 %` en `src/styles/content.css` (`@container editorial-flow`, `.editorial-split`, `--reverse`, `--sticky` y `.media-pair` con `subgrid`) y aplicado en los 13 temas de Unidad I.
- **Bloque 10 (`CONT-03`) + Bloque 11 (`LAY-03` parcial — commit `02541d4`, Unidad II ampliada y maquetada en `55/45`):**
  - Implementado `src/components/labs/Panorama360Lab.astro` (visor esférico `360°` en Three.js con carga diferida `IntersectionObserver`, 4 *hotspots*, brújula y control de `FOV`) en `2-2-1-recorridos.mdx`.
  - Integrados 12 nuevas fotografías/capturas técnicas reales (48 archivos AVIF/WebP en `public/images/temas/u2/`), 1 clip de video 3D arquitectónico libre con `loading="lazy"`, 13 tablas comparativas responsivas accesibles (`2.1–2.13`) y maquetación dinámica `55/45` en los 13 temas de Unidad II. Queda pendiente replicar en Unidad III (`CONT-04` + cierre de `LAY-03`).

### 2026-12-03
- **Bloque 9 completado (`U3X-01`..`U3X-04` — commits `2772429` y `553c3d4`, Carrusel Acumulativo RA/RV de Unidad III):**
  - `U3X-01`: creada ruta dedicada `src/pages/es/unidad-3/experiencia.astro` en modo foco (sin barras laterales visibles por defecto), entrada directa desde el desplegable de Unidad III en `Header.astro`, atajo `Carrusel U-III` en `PageSidebar.astro` e `index.mdx`, y controles visibles `Lista clásica` y `Salir`.
  - `U3X-02`: implementado `Unit3Carousel.astro` y `src/styles/unit3-carousel.css` con scroll-snap nativo accesible (`carousel`, `scroll-snap-state-sync`), subtemas anidados con `tabs` (`focusgroup="tablist nomemory"` + `hidden="until-found"`), layout de un solo viewport y Capa 1 de textura visual editorial persistente.
  - `U3X-03`: implementado `src/components/carousel/ambient-audio.ts` (Web Audio API procedimental con fades suaves, control de silencio/volumen y `AnalyserNode` acoplado a la Capa 3).
  - `U3X-04`: implementado `src/components/carousel/xr-stage.ts` (Three.js + WebXR `immersive-ar`/`immersive-vr` cargado en chunk diferido solo al entrar a `3.3`, promovido a columna protagonista y con limpieza total de WebGL/XR al salir).
- **Bloque 8 completado (`ID-01`..`ID-04` — Identidad visual híbrida 3D de `UPII`):**
  - Optimizado el emblema 3D de serpiente emplumada (`145.90 MB` → `424 KB` en `public/models/upii-emblem.glb` con Meshopt) y generados renders transparentes de estudio (`public/images/brand/upii-emblem-96/256/512.{avif,webp}`), `public/favicon-upii.png` y `public/apple-touch-icon.png`.
  - Creado visor 3D diferido `src/components/brand/UpiiEmblem3D.astro` + `emblem-viewer.ts` (`Three.js` + `MeshoptDecoder` + `RoomEnvironment` con respaldo inmediato `AVIF/WebP`, respeto a `prefers-reduced-motion` y limpieza WebGL al cerrar) e integrado en `WelcomeCurtain.astro` y la portada `src/content/docs/es/index.mdx` (`HomeBrandHero.astro`).
  - Sustituidos los dos escudos previos por el nuevo emblema **UPII** en `Header.astro`, `WelcomeCurtain.astro`, `404.astro`, `astro.config.mjs` y `src/config/site.ts`. Verificado con `npm run check` (`34` archivos, `0` errores), `npm run clean && npm run build` (`41` páginas) e inspección visual de capturas en escritorio y móvil.
