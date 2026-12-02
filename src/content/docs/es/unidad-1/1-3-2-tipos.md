---
title: "Tipos y Características de la Animación"
description: "Clasificación técnica de la animación digital: 2D cuadro a cuadro y por huesos, Motion Graphics, Stop-Motion, CGI 3D (con clip abierto de Blender), animación procedimental y matriz comparativa."
---

## Introducción

Desde los dibujos pintados a mano de las películas clásicas de estudio y las figuras de plastilina fotografiadas cuadro por cuadro en *stop-motion*, hasta los personajes tridimensionales de Pixar, los gráficos tipográficos animados de una interfaz web y las explosiones de humo calculadas por ecuaciones de dinámica de fluidos en un videojuego, no existe una sola forma de animar. Clasificar los **tipos de animación y sus características técnicas** permite al ingeniero en informática elegir la técnica óptima según el estilo visual, el presupuesto de cómputo y el grado de interactividad del proyecto (de Vega, 2017; Marschner & Shirley, 2016).

## Animación Bidimensional (Tradicional Cuadro a Cuadro, Interpolación/Huesos 2D y Motion Graphics)

En el espacio bidimensional (*X*, *Y*) se distinguen tres vertientes principales (de Vega, 2017; Williams, 2019):

* **Animación Tradicional 2D (*Cel / Frame-by-Frame*):** Cada fotograma se dibuja individualmente (actualmente en tabletas digitalizadoras usando capas vectoriales/raster y papel cebolla virtual u *onion skinning* en software como Toon Boom Harmony, Krita o TVPaint). Ofrece libertad expresiva absoluta en cambios de perspectiva, pero exige un alto costo de producción artesanal.
* **Animación 2D por Interpolación Vectorial (*Tweening* / *Morphing*) y Esqueletos 2D (*Cut-Out*):** El artista define únicamente los fotogramas clave (*Keyframes*) y el software calcula matemáticamente la posición, rotación, escala, opacidad o deformación de vértices en los cuadros intermedios. En la variante *Cut-Out* y de **huesos 2D** (Spine, Live2D, Rive o Adobe Animate), el personaje se divide en piezas articuladas vinculadas a una jerarquía de huesos y mallas deformables, reduciendo drásticamente el consumo de memoria y peso en videojuegos móviles y aplicaciones web.
* **Motion Graphics (Gráficos en Movimiento):** Se enfoca en animar elementos de diseño gráfico, tipografía cinética, logotipos, iconos y visualización dinámica de datos (mediante After Effects, `CSS3`, `SVG/WAAPI` o `Lottie/JSON`) para interfaces de usuario, microinteracciones y videos explicativos.

## Stop-Motion, Animación 3D por Computadora (CGI) y Animación Procedimental / Física

* **Animación *Stop-Motion* (Cuadro a Cuadro Físico):** Consiste en construir modelos físicos en un set iluminado, moverlos milimétricamente y capturar una fotografía digital por cada fracción de movimiento (utilizando software como Dragonframe). Incluye subgéneros como *Claymation* (plastilina o arcilla), marionetas con esqueleto metálico interno (*armatures*), *Cut-out* físico de papel y *Pixilación* (actores reales fotografiados cuadro a cuadro).
* **Animación 3D Generada por Computadora (`CGI`):** Los objetos se construyen como mallas poligonales tridimensionales en un espacio cartesiano (*X*, *Y*, *Z*), dotadas de un esqueleto virtual (*rig*), simulaciones de cabello/tela y materiales que reaccionan a luces y cámaras virtuales (Marschner & Shirley, 2016). Una vez modelado y articulado el personaje, puede filmarse desde cualquier ángulo y reutilizarse tanto en cine prerenderizado como en motores interactivos.
* **Animación Procedimental y Basada en Simulación Física:** En lugar de animarse manualmente cuadro a cuadro, el movimiento emerge en tiempo de ejecución a partir de algoritmos matemáticos, ecuaciones diferenciales de física (gravedad, cuerpos rígidos, telas, fluidos de Navier-Stokes, sistemas de partículas para fuego/lluvia) o reglas emergentes de comportamiento autónomo de multitudes (*boids* de Reynolds) (Marschner & Shirley, 2016, Cap. 16).

<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-3-2-stop-motion-set-480.avif 480w, ../../../images/temas/u1/1-3-2-stop-motion-set-960.avif 960w" sizes="(max-width: 640px) 100vw, 860px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-3-2-stop-motion-set-480.webp 480w, ../../../images/temas/u1/1-3-2-stop-motion-set-960.webp 960w" sizes="(max-width: 640px) 100vw, 860px" />
    <img src="../../../images/temas/u1/1-3-2-stop-motion-set-960.webp" alt="Escenario físico de producción en animación stop-motion con cámara DSLR montada sobre soporte, iluminación de estudio, marioneta en set a escala y computadora portátil ejecutando software de captura cuadro a cuadro Dragonframe." width="960" height="720" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.18.</strong> Producción en <em>stop-motion</em> sobre escenario físico iluminado con cámara fija y estación de captura cuadro a cuadro (<em>Dragonframe</em>).<span class="topic-figure__credit">Fotografía: CopperHerons35 / Wikimedia Commons (CC0).</span></figcaption>
</figure>

<figure class="media-container topic-figure">
  <video controls loading="lazy" preload="metadata" width="800" height="450" poster="../../../videos/u1/1-3-2-big-buck-bunny-poster.webp" playsinline>
    <source src="../../../videos/u1/1-3-2-big-buck-bunny-cgi.webm" type="video/webm" />
    <source src="../../../videos/u1/1-3-2-big-buck-bunny-cgi.mp4" type="video/mp4" />
    Tu navegador no admite la reproducción de video HTML5.
  </video>
  <figcaption><strong>Figura 1.19.</strong> Extracto de animación <code>3D CGI</code> del proyecto abierto <em>Big Buck Bunny</em> (Blender Foundation): se aprecian simulación de pelaje, iluminación global, acción secundaria y exageración física generadas íntegramente con software libre.<span class="topic-figure__credit">Clip abierto: Blender Foundation / Wikimedia Commons (CC BY 3.0).</span></figcaption>
</figure>

## Matriz Comparativa de Selección Técnica

<div tabindex="0" role="region" aria-labelledby="tbl-u1-3-2" class="table-wrapper">
  <table>
    <caption id="tbl-u1-3-2">Tabla 1.11. Comparativa de ingeniería entre los tipos de animación multimedia según costo, peso e interactividad.</caption>
    <thead>
      <tr>
        <th scope="col">Tipo de animación</th>
        <th scope="col">Espacio / Activo</th>
        <th scope="col">Interactividad en tiempo real</th>
        <th scope="col">Peso / Costo de cómputo</th>
        <th scope="col">Herramientas representativas</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">2D Tradicional (cuadro a cuadro)</th>
        <td>2D raster o vectorial</td>
        <td>Limitada (<em>spritesheets</em> precalculados)</td>
        <td>Alto en horas-artista; bajo en GPU</td>
        <td>Krita, TVPaint, Toon Boom Harmony</td>
      </tr>
      <tr>
        <th scope="row">2D Vectorial / Huesos (<em>Rig 2D</em>)</th>
        <td>2D jerárquico + mallas</td>
        <td>Alta (mezcla de estados en tiempo real)</td>
        <td>Muy ligero (ideal para Web y móvil)</td>
        <td>Spine, Rive, Synfig, Godot 2D</td>
      </tr>
      <tr>
        <th scope="row">Motion Graphics</th>
        <td>2D/2.5D tipografía y UI</td>
        <td>Alta en web (<code>CSS/WAAPI/Lottie</code>)</td>
        <td>Muy bajo (KB en JSON/CSS)</td>
        <td>After Effects, Rive, CSS Animations</td>
      </tr>
      <tr>
        <th scope="row">Stop-Motion</th>
        <td>Modelos físicos reales</td>
        <td>Nula (secuencia fotográfica fija)</td>
        <td>Alto en montaje físico y fotografía</td>
        <td>Dragonframe + cámaras DSLR/mirrorless</td>
      </tr>
      <tr>
        <th scope="row">3D CGI (Prerenderizado / Real-time)</th>
        <td>3D mallas + PBR + <em>rigs</em></td>
        <td>Total en motores 3D; fija en cine</td>
        <td>Alto en GPU/VRAM o granja de render</td>
        <td>Blender, Maya, Unreal Engine, Unity</td>
      </tr>
      <tr>
        <th scope="row">Procedimental / Física</th>
        <td>Ecuaciones y partículas</td>
        <td>Total (reacciona a fuerzas y eventos)</td>
        <td>Variable (CPU/Compute Shaders en GPU)</td>
        <td>Houdini, Blender Geometry Nodes, PhysX/Jolt</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Conocer las características técnicas de cada tipo de animación permite combinar lo mejor de cada enfoque dentro de un mismo producto: *Motion Graphics* vectoriales ligeros para la interfaz, animación `3D` esquelética para un avatar interactivo y simulaciones procedimentales para efectos ambientales reactivos.

## Fuentes Documentales

* de Vega, A. (2017). *Animación de elementos*. Alfaomega.  
* Marschner, S., & Shirley, P. (2016). *Fundamentals of Computer Graphics* (4th ed., Cap. 16). CRC Press.  
* Ojeda Linares, N. D. (2012). *Introducción a la multimedia* (Unidad 5). Red Tercer Milenio.  
* Parent, R. (2012). *Computer Animation: Algorithms and Techniques* (3rd ed.). Morgan Kaufmann.  
* Williams, R. (2019). *Técnicas de animación. Dibujos animados, animación 3D y videojuegos*. Anaya Multimedia.
