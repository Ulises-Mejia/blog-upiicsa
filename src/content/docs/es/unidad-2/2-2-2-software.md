---
title: "Software de Entornos Virtuales"
description: "Clasificación funcional en cuatro capas del software para entornos virtuales, interoperabilidad glTF 2.0/OpenUSD, optimización de mallas (LODs, draw calls, KTX2) y matriz de herramientas."
---

## Introducción

Ningún entorno virtual interactivo se construye con un solo programa: igual que en la ingeniería web intervienen editores de interfaz, sistemas de diseño, gestores de bases de datos y servidores de despliegue, la creación de un mundo virtual exige una **cadena de software especializada (*pipeline* de entornos virtuales)** donde herramientas de modelado 3D, autoría de materiales `PBR`, reconstrucción fotogramétrica, audio espacial y motores de tiempo real operan en sincronía (García García et al., 2023; Glover & Linowes, 2019).

## Clasificación Funcional en Cuatro Capas Tecnológicas

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

Como documentan García García et al. (2023) y Glover y Linowes (2019), el ecosistema de software para construir y publicar entornos virtuales se estructura en cuatro capas complementarias:

* **1. Software de Creación de Contenido Digital 3D (`DCC`) y `CAD/BIM`:** Donde se modelan, retopologizan, mapean en `UV` y articulan (*rigging*) objetos, edificios y personajes. Destacan **Blender** (estándar abierto gratuito utilizado en proyectos académicos como *MiCTL*), **Autodesk Maya**, **3ds Max**, **Cinema 4D**, así como herramientas paramétricas `CAD/BIM` (**FreeCAD**, **Revit**, **SketchUp**) para importar geometría de ingeniería.
* **2. Autoría de Materiales Físicos (`PBR`) y Fotogrametría:** Software dedicado a sintetizar mapas físicamente calibrados (*Albedo, Roughness, Metallic, Normal, AO*) como **Substance 3D Painter/Designer**, **Quixel Mixer** o **ArmorPaint**, junto con motores de reconstrucción fotogramétrica (**Meshroom**, **RealityCapture**, **Metashape**) que generan mallas 3D a partir de fotografías reales.
* **3. Plataformas de Recorridos Panorámicos y Mundos Web:** Herramientas especializadas en ensamblar recorridos `360°` y escenas inmersivas ligeras en navegador sin programación de bajo nivel: **Pano2VR**, **3DVista**, **Krpano**, **Marzipano** y frameworks web declarativos/imperativos (**A-Frame**, **Three.js**, **Babylon.js**).
* **4. Motores de Simulación en Tiempo Real:** Entornos integradores donde convergen los activos anteriores con física, iluminación dinámica, audio espacial y programación interactiva (**Unity**, **Unreal Engine**, **Godot**).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-2-2-fotogrametria-meshroom-480.avif 480w, ../../../images/temas/u2/2-2-2-fotogrametria-meshroom-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-2-2-fotogrametria-meshroom-480.webp 480w, ../../../images/temas/u2/2-2-2-fotogrametria-meshroom-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-2-2-fotogrametria-meshroom-960.webp" alt="Interfaz del software libre de fotogrametría Meshroom mostrando la galería de fotografías fuente a la izquierda, la malla tridimensional texturizada de 183 mil triángulos en el visor 3D y el grafo nodal de reconstrucción en la parte inferior." width="960" height="503" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.9.</strong> Flujo fotogramétrico en <em>Meshroom</em> (código abierto): a partir de fotografías reales calcula posiciones de cámara (<em>StructureFromMotion</em>), malla poligonal y texturas listas para optimizar.<span class="topic-figure__credit">Captura: Colin Kranz / Wikimedia Commons (CC BY-SA 4.0).</span></figcaption>
</figure>
</div>
</div>

## Interoperabilidad, Optimización de Mallas (LODs, Draw Calls y Compresión GPU)

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

El reto crítico al mover activos desde un software `DCC`/`CAD` o fotogramétrico hacia un motor en tiempo real es respetar el **presupuesto de rendimiento en GPU** (Glover & Linowes, 2019; Khronos Group, 2022):

* **Retopología y *Normal Map Baking*:** Un escaneo fotogramétrico o pieza `CAD` puede superar millones de triángulos; se simplifica hacia una malla *Low-Poly* limpia transfiriendo los micro-relieves a un mapa de normales.
* **Niveles de Detalle (`LOD`) y Reducción de *Draw Calls*:** Sustituir automáticamente la malla por versiones progresivamente más ligeras conforme se aleja de la cámara y agrupar materiales mediante **atlas de texturas** o **instanciado en GPU (*GPU Instancing*)** para minimizar llamadas de dibujo desde la CPU.
* **Estándares de Entrega y Texturas Comprimidas en VRAM:** Exportar en **`glTF 2.0 / GLB`** con compresión geométrica **`Draco`** / **`Meshopt`** y texturas **`KTX2` (`Basis Universal`)** que permanecen comprimidas directamente en memoria gráfica (`VRAM`), reduciendo hasta un 75 % el consumo de RAM en móviles y visores autónomos.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure topic-figure--bright-bg">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-2-2-freecad-modelado-3d-480.avif 480w, ../../../images/temas/u2/2-2-2-freecad-modelado-3d-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-2-2-freecad-modelado-3d-480.webp 480w, ../../../images/temas/u2/2-2-2-freecad-modelado-3d-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-2-2-freecad-modelado-3d-960.webp" alt="Interfaz del modelador 3D paramétrico libre FreeCAD mostrando el árbol de operaciones geométricas a la izquierda y una pieza sólida tridimensional con croquis y restricciones en el visor central." width="960" height="548" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.10.</strong> Modelado paramétrico en <em>FreeCAD</em> (software abierto): las piezas de precisión <code>CAD/STEP</code> requieren teselado controlado y optimización antes de integrarse a motores interactivos.<span class="topic-figure__credit">Captura: MarinSile / Wikimedia Commons (CC BY-SA 4.0).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u2-2-2" class="table-wrapper">
  <table>
    <caption id="tbl-u2-2-2">Tabla 2.5. Capas funcionales del software de entornos virtuales, herramientas clave y formatos de intercambio.</caption>
    <thead>
      <tr>
        <th scope="col">Capa del pipeline</th>
        <th scope="col">Opciones abiertas</th>
        <th scope="col">Opciones comerciales</th>
        <th scope="col">Formatos de salida</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Modelado 3D (<code>DCC</code> / <code>CAD</code>)</th>
        <td>Blender, FreeCAD</td>
        <td>Maya, 3ds Max, Cinema 4D, Revit</td>
        <td><code>.blend</code>, <code>.step</code>, <code>.usd</code>, <code>.fbx</code></td>
      </tr>
      <tr>
        <th scope="row">Fotogrametría y <code>PBR</code></th>
        <td>Meshroom, ArmorPaint</td>
        <td>RealityCapture, Metashape, Substance 3D</td>
        <td><code>.obj</code>, <code>.glb</code>, mapas <code>PNG/KTX2</code></td>
      </tr>
      <tr>
        <th scope="row">Visores <code>360°</code> y WebXR</th>
        <td>Three.js, A-Frame, Babylon.js, Marzipano</td>
        <td>3DVista, Pano2VR, Krpano</td>
        <td><code>HTML5/WebGL</code>, <code>glTF 2.0</code>, teselas <code>WebP</code></td>
      </tr>
      <tr>
        <th scope="row">Motores en tiempo real</th>
        <td>Godot Engine</td>
        <td>Unity, Unreal Engine</td>
        <td><code>.apk</code>, <code>.ipa</code>, <code>.exe</code>, <code>WebAssembly</code></td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Articular correctamente las cuatro capas del software de entornos virtuales permite desacoplar la creación artística y paramétrica de la programación lógica, optimizando mallas (`LOD`, *draw calls*, `KTX2`) sobre estándares abiertos como **`glTF 2.0`** y **`OpenUSD`**.

## Fuentes Documentales

* García García, L. I., et al. (2023). Realidad aumentada como mecanismo para incrementar el grado de aprendizaje en individuos con discapacidades. *Ciencia ergo-sum*, 30(3).  
* Glover, J., & Linowes, J. (2019). *Complete Virtual Reality and Augmented Reality Development with Unity*. Packt Publishing.  
* Khronos Group. (2022). *glTF 2.0 Specification (ISO/IEC 12113:2022) & KTX 2.0 Texture Container*. https://registry.khronos.org/glTF/  
* Marschner, S., & Shirley, P. (2016). *Fundamentals of Computer Graphics* (4th ed.). CRC Press.  
* Otero, A., & Flores, J. (2011). Realidad virtual: un medio de comunicación de contenidos. *Revista ICONO 14*, 9(2), 185-211.
