---
title: "Características de la Realidad Virtual"
description: "Características esenciales de la Realidad Virtual: triángulo de las 3 'I', ilusiones de presencia y embodiment, grados de libertad (3DoF vs. 6DoF) y matriz de modalidades de inmersión."
---

## Introducción

Cuando un piloto de aviación entrena una maniobra de emergencia dentro de un simulador de vuelo inmersivo, su ritmo cardíaco se acelera igual que si estuviera a diez mil metros de altura, a pesar de saber racionalmente que se encuentra en una habitación segura en tierra. Esta capacidad de generar una experiencia sensorial y cognitiva convincente dentro de un entorno generado por computadora es lo que define a la **Realidad Virtual (`RV`)** y la distingue de cualquier pantalla bidimensional tradicional (Otero & Flores, 2011; Jerald, 2016; LaValle, 2023).

## Definición y el Triángulo Fundamental de la Realidad Virtual (Las 3 'I' + Presencia)

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

Como exponen Burdea y Coiffet (2003), Otero y Flores (2011) y Jerald (2016), la Realidad Virtual es una tecnología informática que sintetiza un entorno tridimensional interactivo en tiempo real a través de múltiples canales sensoriales. Su arquitectura conceptual se sostiene sobre cuatro características esenciales:

* **Inmersión (*Immersion*):** Grado **objetivo y medible** en que el hardware sustituye los estímulos del mundo físico por estímulos digitales envolventes: campo de visión amplio (`FOV` de `100°` a `120°`), estereoscopía binocular, seguimiento espacial de baja latencia, audio binaural `360°` (`HRTF`) y retroalimentación háptica.
* **Interacción en Tiempo Real (*Interaction*):** Capacidad del usuario para modificar el entorno virtual y manipular objetos mediante gestos naturales (girar la cabeza, desplazarse, asir herramientas) recibiendo respuesta inmediata sin demora perceptible (`< 20 ms`).
* **Imaginación (*Imagination*, modelo de Burdea y Coiffet):** Capacidad cognitiva del ser humano para integrar las señales multisensoriales y dotar de sentido, propósito y resolución de problemas a la simulación.
* **Sentido de Presencia y *Embodiment* (Slater, 2009):** Respuesta **subjetiva y psicológica** articulada en tres ilusiones: *Place Illusion* (sentir que «se está físicamente ahí»), *Plausibility Illusion* (aceptar que los eventos ocurren de manera coherente) y *Sense of Embodiment* (apropiación corporal de un avatar o manos virtuales).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-1-1-cave-rv-480.avif 480w, ../../../images/temas/u2/2-1-1-cave-rv-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-1-1-cave-rv-480.webp 480w, ../../../images/temas/u2/2-1-1-cave-rv-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-1-1-cave-rv-960.webp" alt="Investigador de pie dentro de una sala de realidad virtual multiproyector CAVE del Idaho National Laboratory usando lentes estereoscópicas y controlador manual para inspeccionar un modelo molecular tridimensional proyectado sobre las paredes y el suelo." width="960" height="637" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.1.</strong> Entorno virtual semi-inmersivo tipo <code>CAVE</code> (<em>Cave Automatic Virtual Environment</em>): proyección estereoscópica envolvente e interacción en tiempo real con modelos científicos tridimensionales.<span class="topic-figure__credit">Fotografía: Idaho National Laboratory / Wikimedia Commons (CC BY 2.0).</span></figcaption>
</figure>
</div>
</div>

## Grados de Libertad (3DoF vs. 6DoF) y Modalidades de Inmersión

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

Los sistemas de `RV` se clasifican tanto por su **nivel de inmersión física** (escritorio no inmersivo, salas semi-inmersivas tipo domo/`CAVE` y visores de casco `HMD` totalmente inmersivos) como por sus **Grados de Libertad (*Degrees of Freedom*, `DoF`)** de seguimiento espacial (Glover & Linowes, 2019; LaValle, 2023):

* **Seguimiento `3DoF` (Tres Grados de Libertad):** Registra únicamente las tres rotaciones de la cabeza sobre su propio eje mediante sensores inerciales `IMU` (cabeceo / *Pitch*, guiñada / *Yaw* y alabeo / *Roll*). Si el usuario camina hacia adelante, la escena no cambia de paralaje; resulta adecuado para video esférico `360°` en reposo.
* **Seguimiento `6DoF` (Seis Grados de Libertad):** Registra tanto las tres rotaciones (*Pitch, Yaw, Roll*) como las tres traslaciones posicionales (*X*, *Y*, *Z*) mediante seguimiento óptico *Inside-Out SLAM* con cámaras integradas en el casco o estaciones base externas, permitiendo caminar físicamente alrededor de objetos virtuales, agacharse e inspeccionarlos desde cualquier ángulo.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-1-1-visor-quest-6dof-480.avif 480w, ../../../images/temas/u2/2-1-1-visor-quest-6dof-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-1-1-visor-quest-6dof-480.webp 480w, ../../../images/temas/u2/2-1-1-visor-quest-6dof-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-1-1-visor-quest-6dof-960.webp" alt="Usuario portando un visor autónomo de Realidad Virtual y Mixta Meta Quest 3 con cámaras frontales integradas para seguimiento espacial inside-out de seis grados de libertad (6DoF) y manos libres." width="960" height="640" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.2.</strong> Visor autónomo totalmente inmersivo (<em>Meta Quest 3</em>): integra cámaras frontales para seguimiento posicional <code>6DoF</code> <em>inside-out</em>, óptica <em>pancake</em> y audio espacial sin cables externos.<span class="topic-figure__credit">Fotografía: Assembleia Legislativa do Paraná / Wikimedia Commons (Dominio público).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u2-1-1" class="table-wrapper">
  <table>
    <caption id="tbl-u2-1-1">Tabla 2.1. Comparativa técnica entre modalidades de inmersión y grados de libertad en Realidad Virtual.</caption>
    <thead>
      <tr>
        <th scope="col">Modalidad</th>
        <th scope="col">Hardware principal</th>
        <th scope="col">Seguimiento</th>
        <th scope="col">Aislamiento y presencia</th>
        <th scope="col">Caso de uso óptimo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">RV de escritorio (No inmersiva)</th>
        <td>Monitor, ratón/teclado, navegador WebGL</td>
        <td>Virtual (cámara controlada)</td>
        <td>Bajo — el usuario ve su entorno físico</td>
        <td>Acceso masivo en aulas, museos web y catálogos 3D</td>
      </tr>
      <tr>
        <th scope="row">RV Semi-inmersiva (<code>CAVE</code> / Domo)</th>
        <td>Proyectores sincronizados + lentes 3D</td>
        <td><code>6DoF</code> en zona acotada</td>
        <td>Alto y colaborativo (varias personas ven su cuerpo real)</td>
        <td>Ingeniería petrolera, simuladores de cabina, visualización científica</td>
      </tr>
      <tr>
        <th scope="row"><code>HMD</code> básico (<code>3DoF</code>)</th>
        <td>Visor móvil o visor de video esférico</td>
        <td>Rotación únicamente (<em>Pitch/Yaw/Roll</em>)</td>
        <td>Medio — sin paralaje al caminar</td>
        <td>Cine <code>360°</code>, recorridos panorámicos pasivos</td>
      </tr>
      <tr>
        <th scope="row"><code>HMD</code> completo (<code>6DoF</code>)</th>
        <td>Visor autónomo o PC-VR + mandos / manos</td>
        <td>Rotación + traslación <code>(X, Y, Z)</code></td>
        <td>Máximo (<em>Place + Plausibility + Embodiment</em>)</td>
        <td>Entrenamiento médico/industrial, laboratorios inmersivos, videojuegos XR</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Las características técnicas de la Realidad Virtual —inmersión multisensorial, interacción sin latencia, seguimiento espacial `6DoF` y sentido de presencia— transforman a la computadora de una ventana bidimensional en un entorno tridimensional habitable y medible.

## Fuentes Documentales

* Burdea, G. C., & Coiffet, P. (2003). *Virtual Reality Technology* (2nd ed.). Wiley-IEEE Press.  
* Glover, J., & Linowes, J. (2019). *Complete Virtual Reality and Augmented Reality Development with Unity*. Packt Publishing.  
* Jerald, J. (2016). *The VR Book: Human-Centered Design for Virtual Reality*. ACM Books / Morgan & Claypool.  
* LaValle, S. M. (2023). *Virtual Reality*. Cambridge University Press.  
* Otero, A., & Flores, J. (2011). Realidad virtual: un medio de comunicación de contenidos. *Revista ICONO 14*, 9(2), 185-211.  
* Slater, M. (2009). Place illusion and plausibility can lead to realistic behaviour in immersive virtual environments. *Philosophical Transactions of the Royal Society B*, 364(1535), 3549-3557.
