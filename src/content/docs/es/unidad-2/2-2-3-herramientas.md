---
title: "Herramientas de Realidad Virtual y Realidad Aumentada"
description: "Arquitectura y SDKs para Realidad Aumentada y Virtual: Vuforia, ARCore, ARKit, AR Foundation, WebAR/WebXR, OpenXR y XR Interaction Toolkit con matriz técnica comparativa."
---

## Introducción

Para que un teléfono inteligente reconozca la portada de un libro de texto y proyecte sobre ella un corazón humano tridimensional latiendo, o para que un visor de realidad virtual rastree exactamente la posición de tus dedos en el aire sin controles, el programador no reescribe desde cero las matrices ópticas ni los filtros de fusión de sensores: emplea **Kits de Desarrollo de Software (`SDKs`) y estándares abiertos de RV y RA** que encapsulan décadas de investigación en visión por computadora y odometría visual-inercial (Prendes Espinosa, 2015; García García et al., 2023).

## Arquitectura y SDKs de Realidad Aumentada

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

Con base en Prendes Espinosa (2015) y el desarrollo experimental de García García et al. (2023), todo sistema de Realidad Aumentada articula cuatro componentes: **(1) sensor óptico e inercial (`cámara + IMU`)**, **(2) unidad de cómputo con el `SDK` de seguimiento**, **(3) disparador o *trigger*** (marcador fiducial, plano físico o coordenada `GPS`) y **(4) pantalla de despliegue mezclado**. Los `SDKs` dominantes en la industria son:

* **Vuforia Engine:** Referente multiplataforma en educación e industria (empleado junto con Unity y C# en el proyecto *MiCTL* de García García et al., 2023). Detecta características naturales de alto contraste para rastrear **Image Targets** (evaluados de 1 a 5 estrellas por densidad y asimetría de esquinas), **Model Targets** (objetos físicos 3D reconocidos por su silueta CAD), cilindros y planos del suelo (*Ground Plane*).
* **Google ARCore (Android) y Apple ARKit (iOS/visionOS):** Frameworks nativos a nivel de sistema operativo que ejecutan **Odometría Visual-Inercial (`VIO`)** fusionando la cámara a `60 FPS` con el acelerómetro y giroscopio (`IMU`) a `200+ Hz` para detectar mesas, pisos y paredes sin marcadores, estimar la iluminación ambiental y calcular mapas de profundidad (o `LiDAR`) para oclusión realista.
* **Unity AR Foundation:** Capa de abstracción unificada que permite codificar la lógica de `RA` una sola vez en C# y compilarla nativamente hacia ARCore, ARKit y visores de Realidad Mixta (Glover & Linowes, 2019).
* **WebAR y WebXR (`<model-viewer>`, MindAR, AR.js, Three.js WebXR):** Ejecutan experiencias de `RA` directamente en el navegador mediante un enlace o código `QR`, eliminando la fricción de instalar una aplicación nativa (`.apk` / `.ipa`).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure topic-figure--bright-bg">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-2-3-marcadores-fiduciales-ra-480.avif 480w, ../../../images/temas/u2/2-2-3-marcadores-fiduciales-ra-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-2-3-marcadores-fiduciales-ra-480.webp 480w, ../../../images/temas/u2/2-2-3-marcadores-fiduciales-ra-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-2-3-marcadores-fiduciales-ra-960.webp" alt="Comparativa técnica de distintos tipos de marcadores fiduciales utilizados en Realidad Aumentada: matrices binarias tipo ArUco/AprilTag, plantillas con borde negro de alto contraste y marcadores basados en patrones geométricos." width="960" height="482" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.11.</strong> Taxonomía de marcadores fiduciales en <code>RA</code>: bordes de alto contraste y matrices binarias que permiten estimar en tiempo real la matriz de pose (rotación y traslación) de la cámara.<span class="topic-figure__credit">Esquema técnico: Afyfah / Wikimedia Commons (CC BY 4.0).</span></figcaption>
</figure>
</div>
</div>

## Estándares y Herramientas para Realidad Virtual (OpenXR y XR Interaction Toolkit)

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

Históricamente, cada fabricante de visores (Meta/Oculus, HTC Vive, Valve, Sony, Microsoft) imponía su propio `SDK` incompatible con los demás. Para erradicar esta fragmentación, el consorcio Khronos Group estandarizó **`OpenXR`**, una API abierta y libre de regalías que abstrae el hardware de visores, controladores, seguimiento ocular y manos para todos los motores gráficos (Khronos Group, 2024).

Sobre `OpenXR` operan marcos de interacción de alto nivel como **Unity XR Interaction Toolkit (`XRI`)** y los nodos nativos **`XRTools` de Godot**, que resuelven de forma declarativa la locomoción confortable (teletransportación parabólica, giro discreto *snap-turn* para prevenir cinetosis), agarre físico de objetos (*Grab Interactables*), interfaces de usuario en espacio de mundo (*World Space UI*) y respuesta háptica (Glover & Linowes, 2019).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-2-3-hololens-iss-nasa-480.avif 480w, ../../../images/temas/u2/2-2-3-hololens-iss-nasa-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-2-3-hololens-iss-nasa-480.webp 480w, ../../../images/temas/u2/2-2-3-hololens-iss-nasa-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-2-3-hololens-iss-nasa-960.webp" alt="Astronauta Scott Kelly utilizando un visor de realidad mixta Microsoft HoloLens equipado con sensores frontales ópticos y de profundidad dentro del laboratorio Destiny de la Estación Espacial Internacional." width="960" height="639" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.12.</strong> Visor óptico translúcido (<em>Microsoft HoloLens</em>) en pruebas operativas de la NASA a bordo de la Estación Espacial Internacional: integra cámaras de seguimiento espacial, <code>IMU</code> y proyección holográfica.<span class="topic-figure__credit">Fotografía: NASA / Wikimedia Commons (Dominio público).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u2-2-3" class="table-wrapper">
  <table>
    <caption id="tbl-u2-2-3">Tabla 2.6. Comparativa técnica de los principales SDKs y estándares de desarrollo para RA y RV.</caption>
    <thead>
      <tr>
        <th scope="col">Herramienta / Estándar</th>
        <th scope="col">Ámbito</th>
        <th scope="col">Tipo de seguimiento</th>
        <th scope="col">Plataformas destino</th>
        <th scope="col">Ventaja principal</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Vuforia Engine</th>
        <td><code>RA</code></td>
        <td><em>Image/Model/Area Targets</em> y planos</td>
        <td>Android, iOS, UWP, Unity</td>
        <td>Alta robustez reconociendo objetos físicos y marcadores impresos</td>
      </tr>
      <tr>
        <th scope="row">ARCore / ARKit (+ AR Foundation)</th>
        <td><code>RA / RM</code></td>
        <td><code>VIO</code>, planos, luz ambiental, oclusión <code>LiDAR</code></td>
        <td>Android, iOS, visionOS</td>
        <td>Integración nativa de hardware y unificación vía Unity</td>
      </tr>
      <tr>
        <th scope="row"><code>WebXR</code> / MindAR / <code>&lt;model-viewer&gt;</code></th>
        <td><code>RA / RV</code> web</td>
        <td>Hit-test, marcadores web, <code>3DoF/6DoF</code></td>
        <td>Navegadores móviles y visores web</td>
        <td>Cero instalación: acceso inmediato por URL o código QR</td>
      </tr>
      <tr>
        <th scope="row"><code>OpenXR</code> (+ XRI / Godot XR)</th>
        <td><code>RV / RM</code></td>
        <td><code>6DoF</code>, manos, mirada, <em>passthrough</em></td>
        <td>Quest, PC-VR, Pico, HoloLens, SteamVR</td>
        <td>Estándar abierto libre de regalías que evita reescribir por visor</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Dominar herramientas como **Vuforia**, **AR Foundation**, **WebXR** y **`OpenXR`** permite abstraer la complejidad matemática de la odometría visual-inercial (`VIO`) y concentrarse en diseñar interacciones espaciales accesibles, portables y centradas en la tarea.

## Fuentes Documentales

* García García, L. I., et al. (2023). Realidad aumentada como mecanismo para incrementar el grado de aprendizaje en individuos con discapacidades. *Ciencia ergo-sum*, 30(3).  
* Glover, J., & Linowes, J. (2019). *Complete Virtual Reality and Augmented Reality Development with Unity*. Packt Publishing.  
* Khronos Group. (2024). *OpenXR 1.1 Specification*. https://www.khronos.org/openxr/  
* Prendes Espinosa, C. (2015). Realidad aumentada y educación: análisis de experiencias prácticas. *Pixel-Bit. Revista de Medios y Educación*, (46), 187-203.  
* World Wide Web Consortium (W3C). (2024). *WebXR Device API*. https://www.w3.org/TR/webxr/
