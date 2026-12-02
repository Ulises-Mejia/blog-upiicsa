---
title: "Diferencias entre Realidad Virtual, Aumentada y Mixta"
description: "Diferencias técnicas entre Realidad Virtual, Aumentada y Mixta en el Continuo de Virtualidad de Milgram y Kishino, criterios de Azuma, matriz XR y niveles evolutivos de la RA."
---

## Introducción

Es común que en el lenguaje cotidiano se confundan los términos Realidad Virtual (`RV`), Realidad Aumentada (`RA`) y Realidad Mixta (`RM`), pero en la ingeniería de sistemas informáticos responden a requisitos opuestos: si necesitas entrenar a un cirujano en un quirófano simulado desde su casa, empleas **Realidad Virtual** que reemplace su habitación por completo; en cambio, si ese cirujano ya opera sobre un paciente real y requiere ver proyectada la ubicación de una arteria sin perder de vista sus manos ni el instrumental físico, necesitas **Realidad Aumentada o Mixta** (Prendes Espinosa, 2015; Cejudo-Mejías et al., 2023).

## El Continuo de Virtualidad de Milgram y Kishino y el Marco XR

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

Para clasificar rigurosamente estas tecnologías, Paul Milgram y Fumio Kishino formularon en **1994** el **Continuo de Virtualidad (*Reality-Virtuality Continuum*)**, una escala continua cuyos extremos son el **Entorno Real** y el **Entorno Virtual Puro (`RV`)**. Todo el espectro donde convergen átomos físicos y objetos digitales se agrupa bajo el término **Realidad Extendida (`XR`)** (Milgram & Kishino, 1994; Cejudo-Mejías et al., 2023):

* **Realidad Virtual (`RV / VR`):** Aísla visual y auditivamente al usuario del entorno físico para sumergirlo en un mundo 100 % sintético.
* **Realidad Aumentada (`RA / AR`):** Conserva el mundo real como escenario base y **superpone capas digitales** (modelos 3D, texto, indicadores o audio). Conforme a Ronald Azuma (1997), todo sistema de `RA` cumple tres requisitos simultáneos:
  1. Combina elementos reales y virtuales.
  2. Es interactivo en tiempo real.
  3. Está registrado espacialmente en tres dimensiones (`3D`).
* **Virtualidad Aumentada (`VA / AV`):** Caso inverso donde el entorno dominante es virtual pero se incrustan elementos en vivo del mundo real (como recortar el teclado físico o las manos reales del usuario dentro de una oficina virtual).
* **Realidad Mixta (`RM / MR`):** Convergencia avanzada donde el sistema **reconstruye geométricamente el espacio físico en vivo**: los objetos virtuales respetan **oclusión espacial** (quedan ocultos detrás de muebles reales), **colisiones físicas** con paredes y pisos, y coherencia de iluminación ambiental.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-1-2-hololens-malla-espacial-480.avif 480w, ../../../images/temas/u2/2-1-2-hololens-malla-espacial-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-1-2-hololens-malla-espacial-480.webp 480w, ../../../images/temas/u2/2-1-2-hololens-malla-espacial-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-1-2-hololens-malla-espacial-960.webp" alt="Usuario portando un visor de realidad mixta Microsoft HoloLens e interactuando con gesto manual mientras la pantalla detrás muestra la malla poligonal de escaneo espacial triangulada en vivo sobre las sillas y muebles reales." width="960" height="641" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.3.</strong> Mapeo espacial tridimensional en Realidad Mixta (<em>Microsoft HoloLens</em>): la malla de triángulos reconstruida en vivo sobre el mobiliario real habilita oclusión y colisiones físicas con objetos virtuales.<span class="topic-figure__credit">Fotografía: Kai Kowalewski / Wikimedia Commons (CC BY-SA 4.0).</span></figcaption>
</figure>
</div>
</div>

## Los Cuatro Niveles Evolutivos de la Realidad Aumentada (Prendes Espinosa, 2015)

<div class="editorial-split editorial-split--reverse editorial-split--sticky">
<div class="editorial-split__body">

En su estudio en *Pixel-Bit*, Carlos Prendes Espinosa (2015) detalla la taxonomía evolutiva de la **Realidad Aumentada** propuesta por Lens-Fitzgerald según el tipo de activador (*trigger*) y la sofisticación del seguimiento espacial:

<ol class="editorial-timeline" aria-label="Cuatro niveles evolutivos de la Realidad Aumentada (Nivel 0 a Nivel 3)">
  <li>
    <details class="editorial-timeline__item" open>
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">Nivel 0</span><span class="editorial-timeline__title">Hiperenlazando el mundo físico</span></summary>
      <div class="editorial-timeline__body"><p>Basado en códigos de barras y códigos <code>QR</code> 2D que únicamente redirigen a una URL o recurso digital sin realizar registro espacial tridimensional.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">Nivel 1</span><span class="editorial-timeline__title">RA basada en marcadores</span></summary>
      <div class="editorial-timeline__body"><p>Reconoce patrones fiduciales impresos en blanco y negro o imágenes planas (<em>Image Targets</em>) para calcular la pose de cámara y anclar un modelo <code>3D</code> sobre el soporte físico.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">Nivel 2</span><span class="editorial-timeline__title">RA sin marcadores (Markerless) y geolocalizada</span></summary>
      <div class="editorial-timeline__body"><p>Utiliza <code>GPS</code>, brújula y acelerómetro del teléfono (guías urbanas, juegos geolocalizados) o algoritmos <code>SLAM</code> de detección de planos horizontales y verticales sin plantillas impresas.</p></div>
    </details>
  </li>
  <li>
    <details class="editorial-timeline__item">
      <summary class="editorial-timeline__trigger"><span class="editorial-timeline__year">Nivel 3</span><span class="editorial-timeline__title">Visión aumentada y Realidad Mixta con visores</span></summary>
      <div class="editorial-timeline__body"><p>Emplea gafas ópticas translúcidas (<em>Optical See-Through</em>) o visores con cámaras <em>Video Pass-Through</em> de baja latencia capaces de mapear mallas espaciales <code>3D</code> con operación manos libres.</p></div>
    </details>
  </li>
</ol>

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-1-2-ra-movil-geolocalizada-480.avif 480w, ../../../images/temas/u2/2-1-2-ra-movil-geolocalizada-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-1-2-ra-movil-geolocalizada-480.webp 480w, ../../../images/temas/u2/2-1-2-ra-movil-geolocalizada-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-1-2-ra-movil-geolocalizada-960.webp" alt="Teléfono inteligente sostenido en la calle ejecutando una aplicación de Realidad Aumentada móvil geolocalizada (Nivel 2) que superpone elementos interactivos sobre la vista en vivo del entorno urbano." width="960" height="640" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.4.</strong> Realidad Aumentada móvil sin marcadores (Nivel 2): cámara, <code>GPS</code> y sensores inerciales del teléfono superponen elementos interactivos sobre el espacio físico cotidiano.<span class="topic-figure__credit">Fotografía: Mimzy / Wikimedia Commons (CC0).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u2-1-2" class="table-wrapper">
  <table>
    <caption id="tbl-u2-1-2">Tabla 2.2. Matriz comparativa de ingeniería dentro del Continuo de Realidad Extendida (XR).</caption>
    <thead>
      <tr>
        <th scope="col">Paradigma</th>
        <th scope="col">Proporción real / virtual</th>
        <th scope="col">Comprensión geométrica del entorno</th>
        <th scope="col">Dispositivo típico</th>
        <th scope="col">Fortaleza distintiva</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Realidad Virtual (<code>RV</code>)</th>
        <td>0 % real / 100 % virtual</td>
        <td>Solo límites de seguridad (<em>Guardian</em>)</td>
        <td>Cascos opacos <code>HMD</code> (Quest, Index, PSVR2)</td>
        <td>Inmersión total en mundos imposibles o remotos</td>
      </tr>
      <tr>
        <th scope="row">Realidad Aumentada (<code>RA</code>)</th>
        <td>Entorno real + capa digital</td>
        <td>Marcadores, planos básicos o <code>GPS</code></td>
        <td>Smartphones, tabletas, WebAR</td>
        <td>Adopción masiva inmediata sin hardware dedicado</td>
      </tr>
      <tr>
        <th scope="row">Virtualidad Aumentada (<code>VA</code>)</th>
        <td>Entorno virtual + recorte real</td>
        <td>Segmentación de manos, teclado o personas</td>
        <td>Visores con cámaras <em>passthrough</em> selectivo</td>
        <td>Productividad y ergonomía física dentro de espacios virtuales</td>
      </tr>
      <tr>
        <th scope="row">Realidad Mixta (<code>RM</code>)</th>
        <td>Fusión espacial bidireccional</td>
        <td>Malla 3D densa (<code>LiDAR</code>/profundidad), oclusión y luz</td>
        <td>HoloLens, Vision Pro, Quest 3 (<em>color passthrough</em>)</td>
        <td>Asistencia manos libres con interacción física real-virtual</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Comprender las diferencias técnicas entre `RV`, `RA`, `VA` y `RM` en el **Continuo de Virtualidad** permite seleccionar el paradigma exacto para cada problema informático: aislar para simular escenarios completos (`RV`), superponer información contextual en dispositivos cotidianos (`RA`) o fusionar geométricamente ambos mundos manos libres (`RM`).

## Fuentes Documentales

* Azuma, R. T. (1997). A survey of augmented reality. *Presence: Teleoperators & Virtual Environments*, 6(4), 355-385.  
* Cejudo-Mejías, V., Gallego-Trijueque, S., & Oliva-Marañón, C. (2023). Estudio del metaverso y las posibilidades de los entornos virtuales inmersivos. *Dialnet / UNIR*.  
* García García, L. I., et al. (2023). Realidad aumentada como mecanismo para incrementar el grado de aprendizaje. *Ciencia ergo-sum*, 30(3).  
* Milgram, P., & Kishino, F. (1994). A taxonomy of mixed reality visual displays. *IEICE Transactions on Information and Systems*, E77-D(12), 1321-1329.  
* Otero, A., & Flores, J. (2011). Realidad virtual: un medio de comunicación de contenidos. *Revista ICONO 14*, 9(2), 185-211.  
* Prendes Espinosa, C. (2015). Realidad aumentada y educación: análisis de experiencias prácticas. *Pixel-Bit. Revista de Medios y Educación*, (46), 187-203.
