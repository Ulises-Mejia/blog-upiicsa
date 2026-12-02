---
title: "Lenguajes de Desarrollo Web: HTML5, CSS3, JavaScript y PHP"
description: "Ecosistema de lenguajes web para multimedia: frontend moderno con HTML5, CSS3 (Grid, Container Queries) y JavaScript/APIs web, junto con backend en PHP, seguridad MIME y APIs REST."
---

## Introducción

Cada vez que reproduces un video adaptativo en una plataforma educativa, inspeccionas un modelo 3D dentro de una tienda virtual o comparas muestras de audio en el navegador, cooperan cuatro tecnologías con responsabilidades desacopladas: **`HTML5`** aporta la estructura semántica y los elementos multimedia nativos, **`CSS3`** gobierna la composición adaptativa y las transiciones aceleradas por GPU, **`JavaScript`** programa la lógica interactiva y las APIs gráficas/auditivas en el cliente, y lenguajes de servidor como **`PHP`** validan usuarios, procesan archivos pesados y exponen datos desde bases de datos (Adell, 2021; Chong Qui, 2019; WHATWG, 2025).

## El Lado del Cliente (Frontend Multimedia): HTML5, CSS3 y JavaScript

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

En la arquitectura web moderna, el navegador del usuario ejecuta directamente tres estándares abiertos mantenidos por WHATWG, W3C y ECMA (Adell, 2021; WHATWG, 2025):

* **HTML5 Semántico y Multimedia Nativa:** Además de la estructura accesible (`<header>`, `<main>`, `<article>`, `<dialog>`), ofrece contenedores nativos sin *plugins*: `<video>` y `<audio>` (con negociación de códecs `<source>`, carga diferida `loading="lazy"` y subtítulos `<track kind="captions">`), `<picture>` (selección responsiva de `AVIF`/`WebP`), `<svg>` (vectores manipulables en el DOM) y **`<canvas>`** (lienzo 2D/3D direccionable por script).
* **CSS3 Moderno y Diseño Adaptativo:** Combina **Flexbox**, **CSS Grid / Subgrid** y **Container Queries (`@container`)** para maquetaciones editoriales fluidas, junto con propiedades lógicas, `color-scheme` para modo claro/oscuro, degradados perceptuales `oklab` y animaciones en compositor (`transform`, `opacity`, *Scroll-Driven Animations*) respetando `prefers-reduced-motion`.
* **JavaScript (`ES2024+`) y APIs Multimedia:** Motor dirigido por eventos que orquesta los medios (`HTMLMediaElement`) y conecta directamente con la **Canvas 2D API**, **WebGL 2 / WebGPU** (*Three.js*, *Babylon.js*), **Web Audio API**, **WebRTC** (cámara y micrófono en vivo) y **WebXR**.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-3-1-codigo-html-css-480.avif 480w, ../../../images/temas/u2/2-3-1-codigo-html-css-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-3-1-codigo-html-css-480.webp 480w, ../../../images/temas/u2/2-3-1-codigo-html-css-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-3-1-codigo-html-css-960.webp" alt="Fotografía en primer plano de un monitor de desarrollo mostrando marcado semántico HTML5 con enlaces a hojas de estilo CSS3 y estructura de navegación junto a una vista previa responsiva en pantalla." width="960" height="640" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.17.</strong> Marcado semántico <code>HTML5</code>, vinculación de hojas de estilo <code>CSS3</code> y previsualización adaptativa en el flujo de desarrollo web del lado del cliente.<span class="topic-figure__credit">Fotografía: Sai Kiran Anagani / Wikimedia Commons (CC0).</span></figcaption>
</figure>
</div>
</div>

## El Lado del Servidor (Backend Multimedia en PHP) y Diagnóstico en Navegador

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

Mientras el cliente presenta e interactúa con los medios, el **servidor (*Backend*)** —programado en **PHP 8+** (o alternativas como Node.js, Python o Go) conectado a bases de datos relacionales (`PostgreSQL`/`MySQL`) y almacenamiento de objetos— asume las operaciones críticas de seguridad y persistencia:

* **Gestión Segura de Subidas Multimedia:** Al recibir archivos vía `$_FILES`, el servidor jamás confía en la extensión enviada por el usuario; inspecciona los bytes mágicos reales (`finfo_file` / MIME real), impone límites de peso, renombra los archivos fuera de la raíz ejecutable e invoca procesos asíncronos de transcodificación (`FFmpeg` / `Sharp` / `GD` / `Imagick`) para generar variantes optimizadas.
* **APIs RESTful (`JSON`) y Control de Acceso:** Autentica sesiones, administra catálogos de videos, modelos `glTF` o cuestionarios y sirve manifiestos o URLs firmadas con encabezados de caché (`Cache-Control`, `ETag`) y seguridad (`Content-Security-Policy`, `CORS`).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-3-1-firefox-devtools-480.avif 480w, ../../../images/temas/u2/2-3-1-firefox-devtools-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-3-1-firefox-devtools-480.webp 480w, ../../../images/temas/u2/2-3-1-firefox-devtools-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-3-1-firefox-devtools-960.webp" alt="Herramientas para desarrolladores de Mozilla Firefox (DevTools) inspeccionando en vivo el árbol DOM HTML, las reglas CSS aplicadas y la depuración de scripts del lado del cliente." width="960" height="730" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.18.</strong> Inspector de <em>DevTools</em> en navegador web: depuración en vivo del árbol <code>DOM</code>, rejillas <code>CSS</code>, peticiones de red <code>HTTP/JSON</code> y rendimiento de renderizado.<span class="topic-figure__credit">Captura: Mozilla / Wikimedia Commons (MPL 2.0).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u2-3-1" class="table-wrapper">
  <table>
    <caption id="tbl-u2-3-1">Tabla 2.9. Separación de responsabilidades entre los lenguajes fundamentales del desarrollo web multimedia.</caption>
    <thead>
      <tr>
        <th scope="col">Lenguaje</th>
        <th scope="col">Lugar de ejecución</th>
        <th scope="col">Responsabilidad principal</th>
        <th scope="col">Capacidades multimedia clave</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><code>HTML5</code></th>
        <td>Cliente (Navegador)</td>
        <td>Estructura semántica y accesibilidad</td>
        <td><code>&lt;picture&gt;</code>, <code>&lt;video&gt;</code>, <code>&lt;audio&gt;</code>, <code>&lt;svg&gt;</code>, <code>&lt;canvas&gt;</code>, <code>&lt;dialog&gt;</code></td>
      </tr>
      <tr>
        <th scope="row"><code>CSS3</code></th>
        <td>Cliente (Motor de render)</td>
        <td>Diseño visual, maquetación y movimiento</td>
        <td><code>Grid/Subgrid</code>, <code>@container</code>, <code>oklab</code>, transiciones y scroll-driven</td>
      </tr>
      <tr>
        <th scope="row"><code>JavaScript</code></th>
        <td>Cliente (Motor V8 / SpiderMonkey)</td>
        <td>Lógica interactiva, estado y gráficos</td>
        <td><code>WebGL/WebGPU</code>, <code>Web Audio</code>, <code>WebRTC</code>, <code>WebXR</code>, <code>Fetch API</code></td>
      </tr>
      <tr>
        <th scope="row"><code>PHP</code></th>
        <td>Servidor (Backend)</td>
        <td>Autenticación, persistencia y seguridad</td>
        <td>Validación MIME, transcodificación, bases de datos y APIs <code>REST/JSON</code></td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> La separación limpia entre **`HTML5`** (estructura y medios), **`CSS3`** (maquetación y estética adaptativa), **`JavaScript`** (interactividad y cómputo gráfico en cliente) y **`PHP`** (seguridad, persistencia y entrega desde servidor) sustenta toda plataforma multimedia web escalable.

## Fuentes Documentales

* Adell, F. (2021). *Fundamentos y evolución de la multimedia*. Universitat Oberta de Catalunya (UOC).  
* Chong Qui, L. (2019). *Las Herramientas Multimedia en el Proceso de Aprendizaje Implícito: Entorno Web*. Editorial Académica Española.  
* ECMA International. (2024). *ECMA-262: ECMAScript Language Specification*. https://tc39.es/ecma262/  
* Ojeda Linares, N. D. (2012). *Introducción a la multimedia*. Red Tercer Milenio.  
* WHATWG. (2025). *HTML Living Standard*. https://html.spec.whatwg.org/
