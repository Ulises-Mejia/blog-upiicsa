---
title: "La Evolución de la Computación Gráfica en la Multimedia"
description: "Recorrido histórico y técnico de la computación gráfica en la multimedia, desde los precursores conceptuales y el framebuffer raster hasta las GPU programables con ray tracing."
---

## Introducción

Hoy resulta natural que un teléfono inteligente renderice mundos tridimensionales con sombras suaves y reflejos en tiempo real a 120 cuadros por segundo. Sin embargo, en la década de 1950 las computadoras ocupaban habitaciones enteras y solo entregaban resultados mediante tarjetas perforadas o teletipos de papel. La evolución de la computación gráfica es la historia de cómo transformamos los números binarios abstractos de la memoria en imágenes interactivas en pantalla, pasando de trazar líneas verdes en osciloscopios militares a las actuales Unidades de Procesamiento Gráfico (`GPUs`) con miles de núcleos paralelos (Marschner & Shirley, 2016; Akenine-Möller et al., 2018).

## De los Precursores Conceptuales a las Primeras Interfaces Gráficas (1945–1980)

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

La genealogía de la computación gráfica y la multimedia interactiva se articula en hitos fundacionales que pueden explorarse cronológicamente (Ojeda Linares, 2012; Adell, 2021):

<ol class="editorial-timeline" aria-label="Hitos fundacionales de la computación gráfica (1945–1980)">
  <li>
    <details class="editorial-timeline__item" open>
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">1945</span><span class="editorial-timeline__title">El Memex de Vannevar Bush</span></summary>
      <div class="editorial-timeline__body"><p>En su ensayo <em>As We May Think</em>, Bush concibió un escritorio electromecánico capaz de almacenar libros, fotografías y notas enlazándolos por asociación de ideas en lugar de índices alfabéticos, sentando la base teórica de la hipermedia.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">1963</span><span class="editorial-timeline__title">Sketchpad de Ivan Sutherland (MIT)</span></summary>
      <div class="editorial-timeline__body"><p>Considerado el nacimiento de la computación gráfica interactiva moderna y del diseño asistido por computadora (CAD). Utilizando un lápiz óptico sobre un monitor vectorial CRT en la computadora TX-2, Sutherland introdujo estructuras de datos jerárquicas de objetos gráficos, restricciones geométricas y zoom interactivo (Sutherland, 1963).</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">1965–1968</span><span class="editorial-timeline__title">Proyecto Xanadu (Ted Nelson) y sistema NLS (Douglas Engelbart)</span></summary>
      <div class="editorial-timeline__body"><p>Nelson acuñó los términos <em>hipertexto</em> e <em>hipermedia</em>, mientras que Engelbart demostró en <em>The Mother of All Demos</em> (1968) el primer ratón (<em>mouse</em>), ventanas múltiples, videoconferencia en pantalla y edición colaborativa en tiempo real.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">Década de 1970</span><span class="editorial-timeline__title">Del display vectorial al framebuffer raster (Xerox PARC y Universidad de Utah)</span></summary>
      <div class="editorial-timeline__body"><p>Se sustituyeron los monitores vectoriales por pantallas de barrido (<em>raster</em>) respaldadas por una memoria de cuadro (<em>framebuffer</em>) donde cada píxel correspondía a una dirección de memoria RAM. Pioneros como Gouraud, Phong, Catmull y Blinn formularon los algoritmos de sombreado suave, mapeo de texturas, curvas spline y el búfer de profundidad (<em>Z-Buffer</em>) (Marschner &amp; Shirley, 2016).</p></div>
    </details>
  </li>
</ol>

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-1-2-xerox-alto-480.avif 480w, ../../../images/temas/u1/1-1-2-xerox-alto-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-1-2-xerox-alto-480.webp 480w, ../../../images/temas/u1/1-1-2-xerox-alto-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-1-2-xerox-alto-960.webp" alt="Estación de trabajo histórica Xerox Alto I de 1973 con monitor raster vertical, teclado principal, teclado de acordes de cinco teclas y ratón de tres botones." width="960" height="768" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.3.</strong> Estación de trabajo <em>Xerox Alto I</em> (1973, Xerox PARC): hito en la transición hacia pantallas <em>raster</em> con <em>framebuffer</em>, interfaz gráfica de ventanas (<code>GUI</code>) y ratón.<span class="topic-figure__credit">Fotografía: The wub (Computer History Museum) / Wikimedia Commons (CC BY-SA 4.0).</span></figcaption>
</figure>
</div>
</div>

## La Era de la Multimedia Personal y las GPUs Programables (1987–Actualidad)

<div class="editorial-split editorial-split--reverse editorial-split--sticky">
<div class="editorial-split__body">

A partir de finales de los años ochenta, la evolución gráfica aceleró su llegada al usuario final a través de etapas tecnológicas que transformaron el cómputo personal en un laboratorio audiovisual completo:

<ol class="editorial-timeline" aria-label="Evolución de la multimedia personal y las GPU programables (1987–Actualidad)">
  <li>
    <details class="editorial-timeline__item" open>
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">1987</span><span class="editorial-timeline__title">Autoría Hipermedia Personal (Apple HyperCard)</span></summary>
      <div class="editorial-timeline__body"><p>Apple lanzó <strong>HyperCard</strong>, el primer sistema de autoría hipermedia masivo basado en la metáfora de pilas de tarjetas interactivas enlazables mediante el lenguaje de guiones HyperTalk.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">1990–1995</span><span class="editorial-timeline__title">Estándar MPC, OpenGL 1.0 y aceleración 3D dedicada</span></summary>
      <div class="editorial-timeline__body"><p>Un consorcio liderado por Microsoft estableció la especificación <code>MPC</code> (unidades <code>CD-ROM</code> de 650 MB y tarjetas de sonido de 16 bits) (Ojeda Linares, 2012), mientras Silicon Graphics liberó <code>OpenGL</code> (1992) estandarizando el dibujo 3D sobre hardware.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">1999–2015</span><span class="editorial-timeline__title">GPUs con sombreadores programables (Shaders) y PBR</span></summary>
      <div class="editorial-timeline__body"><p>Con la introducción de la primera <code>GPU</code> dedicada con transformación e iluminación en hardware (GeForce 256) y las especificaciones <code>OpenGL 2.0</code> / <code>DirectX 9</code>, el hardware abandonó el pipeline de función fija para ejecutar programas paralelos por vértice y por píxel (<em>Vertex &amp; Fragment Shaders</em>), habilitando el renderizado físicamente basado (<code>PBR</code>).</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">2018–Actualidad</span><span class="editorial-timeline__title">APIs explícitas de bajo nivel, Ray Tracing en tiempo real y reconstrucción neuronal</span></summary>
      <div class="editorial-timeline__body"><p>Arquitecturas con núcleos dedicados a estructuras de aceleración <code>BVH</code> (<em>RT Cores</em>) y multiplicación de matrices (<em>Tensor Cores</em>), operadas por APIs de baja sobrecarga como <code>Vulkan</code>, <code>DirectX 12</code>, <code>Metal</code> y <code>WebGPU</code>, integran trazado de rayos híbrido e iluminación global en tiempo real (Akenine-Möller et al., 2018).</p></div>
    </details>
  </li>
</ol>

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-1-2-gpu-pcb-paralela-480.avif 480w, ../../../images/temas/u1/1-1-2-gpu-pcb-paralela-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-1-2-gpu-pcb-paralela-480.webp 480w, ../../../images/temas/u1/1-1-2-gpu-pcb-paralela-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-1-2-gpu-pcb-paralela-960.webp" alt="Placa de circuito impreso expuesta de una tarjeta gráfica multipropósito NVIDIA GRID K1 mostrando cuatro procesadores GPU en silicio rodeados por módulos de memoria gráfica VRAM de alto ancho de banda." width="960" height="445" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.4.</strong> Placa de circuito impreso (<code>PCB</code>) expuesta con múltiples procesadores gráficos (<code>GPU</code>) y módulos de memoria <code>VRAM</code> dedicados al procesamiento masivamente paralelo de vértices y píxeles.<span class="topic-figure__credit">Fotografía: Phiarc / Wikimedia Commons (CC BY-SA 4.0).</span></figcaption>
</figure>
</div>
</div>

## Comparativa de Arquitecturas del Pipeline Gráfico

Mientras una `CPU` optimiza la latencia de unos pocos hilos complejos de ejecución secuencial, una `GPU` organiza miles de unidades aritmético-lógicas en arquitectura **`SIMT` (*Single Instruction, Multiple Threads*)** para evaluar millones de vértices y fragmentos en paralelo (Akenine-Möller et al., 2018):

<div tabindex="0" role="region" aria-labelledby="tbl-u1-1-2" class="table-wrapper">
  <table>
    <caption id="tbl-u1-1-2">Tabla 1.2. Evolución técnica de las generaciones de computación gráfica en sistemas multimedia.</caption>
    <thead>
      <tr>
        <th scope="col">Generación</th>
        <th scope="col">Memoria y despliegue</th>
        <th scope="col">Modelo de programación</th>
        <th scope="col">APIs representativas</th>
        <th scope="col">Capacidad visual clave</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Vectorial (1960s)</th>
        <td>Haz CRT dirigido por coordenadas</td>
        <td>Listas de despliegue en CPU</td>
        <td>Software propietario (TX-2 / PDP)</td>
        <td>Alambre (<em>wireframe</em>) monocromático interactivo</td>
      </tr>
      <tr>
        <th scope="row">Raster / Framebuffer (1970s–1980s)</th>
        <td>RAM dedicada por píxel + Z-Buffer</td>
        <td>Algoritmos por software en CPU</td>
        <td>GKS, PHIGS, QuickDraw</td>
        <td>Polígonos rellenos, sombreado Gouraud/Phong, GUI</td>
      </tr>
      <tr>
        <th scope="row">Función fija 3D (1995–2001)</th>
        <td>VRAM dedicada y bus AGP</td>
        <td>Estados configurables fijos</td>
        <td><code>OpenGL 1.x</code>, <code>Direct3D 7</code></td>
        <td>Mapeo de texturas bilineal y T&amp;L en hardware</td>
      </tr>
      <tr>
        <th scope="row">Shaders programables (2002–2016)</th>
        <td>GDDR de alto ancho de banda</td>
        <td>Vertex, Geometry y Fragment Shaders</td>
        <td><code>OpenGL 2–4</code>, <code>WebGL</code>, <code>DirectX 9–11</code></td>
        <td>Materiales <code>PBR</code>, sombras dinámicas, post-proceso</td>
      </tr>
      <tr>
        <th scope="row">Explícita + Ray Tracing (2018–hoy)</th>
        <td>GDDR6X/HBM + núcleos RT/Tensor</td>
        <td>Mesh/Compute/Ray Shaders + IA</td>
        <td><code>Vulkan</code>, <code>DirectX 12</code>, <code>Metal</code>, <code>WebGPU</code></td>
        <td>Iluminación global híbrida y reescalado neuronal en tiempo real</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Comprender la evolución de la computación gráfica demuestra que cada salto en la expresividad de las herramientas multimedia ha sido impulsado por innovaciones matemáticas en estructuras de datos (árboles jerárquicos, `Z-Buffer`, `BVH`) y por la transición del procesamiento secuencial en `CPU` al paralelismo masivo programable en `GPU`.

## Fuentes Documentales

* Adell, F. (2021). *Fundamentos y evolución de la multimedia*. Universitat Oberta de Catalunya (UOC).  
* Akenine-Möller, T., Haines, E., Hoffman, N., Pesce, A., Iwanicki, M., & Hillaire, S. (2018). *Real-Time Rendering* (4th ed.). CRC Press.  
* Marschner, S., & Shirley, P. (2016). *Fundamentals of Computer Graphics* (4th ed.). CRC Press.  
* Ojeda Linares, N. D. (2012). *Introducción a la multimedia*. Red Tercer Milenio.  
* Sutherland, I. E. (1963). *Sketchpad: A man-machine graphical communication system* (Technical Report No. 296). MIT Lincoln Laboratory.
