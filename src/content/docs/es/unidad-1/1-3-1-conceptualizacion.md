---
title: "La Animación y su Conceptualización"
description: "Bases psicofisiológicas del movimiento aparente, tabla de tasas de fotogramas (FPS), demostración real en video de Muybridge y aplicación de los doce principios de la animación a sistemas digitales."
---

## Introducción

Si pasas rápidamente con el pulgar las hojas de una libreta donde dibujaste un personaje cambiando ligeramente de postura en cada página (*flipbook*), tu cerebro deja de ver dibujos sueltos y percibe al personaje corriendo con fluidez. La **animación en la multimedia** lleva este fenómeno psicofisiológico al terreno computacional: consiste en dar vida, movimiento e intención comunicativa a objetos gráficos, textos, interfaces o modelos tridimensionales inanimados mediante la sucesión controlada de estados visuales en el tiempo (de Vega, 2017; Marschner & Shirley, 2016).

## Bases Psicofisiológicas del Movimiento Aparente y Tasa de Fotogramas (FPS)

La percepción de movimiento continuo a partir de imágenes estáticas discretas no ocurre en la pantalla, sino en el sistema visual y la corteza cerebral del observador gracias a la interacción de dos mecanismos estudiados por la psicofísica (Wertheimer, 1912; Ojeda Linares, 2012; de Vega, 2017):

* **El Fenómeno Phi y el Movimiento Beta:** Demostrados por Max Wertheimer (1912), explican cómo dos estímulos visuales estáticos presentados en posiciones cercanas en rápida sucesión llevan a la corteza visual a interpolar automáticamente una trayectoria continua de desplazamiento.
* **La Frecuencia Crítica de Fusión de Parpadeo (*Critical Flicker Fusion*) y los `FPS`:** Por debajo de `10` a `12 FPS`, el observador distingue saltos discretos entre imágenes. Conforme aumenta la cadencia de fotogramas disminuye el **presupuesto temporal disponible por cuadro (`1000 ms / FPS`)**, exigiendo mayor potencia de cómputo en tiempo real (Marschner & Shirley, 2016):

<div tabindex="0" role="region" aria-labelledby="tbl-u1-3-1" class="table-wrapper">
  <table>
    <caption id="tbl-u1-3-1">Tabla 1.10. Tasas de fotogramas estándar, presupuesto de cómputo por cuadro y uso en multimedia.</caption>
    <thead>
      <tr>
        <th scope="col">Cadencia (FPS)</th>
        <th scope="col">Tiempo por cuadro</th>
        <th scope="col">Percepción visual</th>
        <th scope="col">Ámbito multimedia típico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">12 FPS («a doses»)</th>
        <td>83.3 ms</td>
        <td>Movimiento estilizado legible con leve escalonamiento</td>
        <td>Animación tradicional 2D, <em>stop-motion</em> expresivo y <em>animatics</em></td>
      </tr>
      <tr>
        <th scope="row">24 FPS</th>
        <td>41.6 ms</td>
        <td>Fluidez cinematográfica clásica con desenfoque de movimiento natural</td>
        <td>Cine sonoro, largometrajes CGI y narrativa audiovisual</td>
      </tr>
      <tr>
        <th scope="row">30 FPS</th>
        <td>33.3 ms</td>
        <td>Fluidez estándar en video digital y transmisiones</td>
        <td>Televisión digital, video educativo web y videoconferencia</td>
      </tr>
      <tr>
        <th scope="row">60 FPS</th>
        <td>16.6 ms</td>
        <td>Alta nitidez temporal y baja latencia de respuesta táctil</td>
        <td>Interfaces web (<code>CSS/WAAPI</code>), videojuegos competitivos y deportes</td>
      </tr>
      <tr>
        <th scope="row">90–120 FPS</th>
        <td>11.1–8.3 ms</td>
        <td>Sincronía sensoriomotriz con el sistema vestibular</td>
        <td>Realidad Virtual estereoscópica (<code>HMD</code>) y simuladores interactivos</td>
      </tr>
    </tbody>
  </table>
</div>

<figure class="media-container topic-figure topic-figure--bright-bg">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-3-1-muybridge-movimiento-480.avif 480w, ../../../images/temas/u1/1-3-1-muybridge-movimiento-960.avif 960w" sizes="(max-width: 640px) 100vw, 860px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-3-1-muybridge-movimiento-480.webp 480w, ../../../images/temas/u1/1-3-1-muybridge-movimiento-960.webp 960w" sizes="(max-width: 640px) 100vw, 860px" />
    <img src="../../../images/temas/u1/1-3-1-muybridge-movimiento-960.webp" alt="Secuencia cronofotográfica histórica The Horse in Motion de Eadweard Muybridge (1878), mostrando once fotogramas sucesivos de un caballo al galope que ilustran la descomposición discreta del movimiento." width="960" height="595" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.16.</strong> <em>The Horse in Motion</em> (1878), serie cronofotográfica pionera de Eadweard Muybridge que demostró la descomposición del movimiento continuo en fotogramas discretos.<span class="topic-figure__credit">Archivo histórico: Eadweard Muybridge (1878) / Wikimedia Commons (Dominio público).</span></figcaption>
</figure>

<figure class="media-container topic-figure">
  <video controls loading="lazy" preload="metadata" width="720" height="406" poster="../../../videos/u1/1-3-1-muybridge-poster.webp" playsinline>
    <source src="../../../videos/u1/1-3-1-muybridge-galope.webm" type="video/webm" />
    <source src="../../../videos/u1/1-3-1-muybridge-galope.mp4" type="video/mp4" />
    Tu navegador no admite la reproducción de video HTML5.
  </video>
  <figcaption><strong>Figura 1.17.</strong> Reconstrucción en movimiento de la secuencia fotográfica de Muybridge: al proyectar los fotogramas estáticos de la Figura 1.16 en sucesión temporal rápida, el sistema visual sintetiza un galope continuo.<span class="topic-figure__credit">Video histórico reconstruido: Eadweard Muybridge / Wikimedia Commons (Dominio público).</span></figcaption>
</figure>

## Los 12 Principios Fundamentales de la Animación Aplicados a Sistemas Digitales

Sistematizados por Frank Thomas y Ollie Johnston (1981) en los estudios Disney y adaptados tanto a la animación 3D como a la ingeniería de interfaces modernas (Williams, 2019; de Vega, 2017), los **12 principios de la animación** constituyen las leyes de credibilidad física y expresiva de cualquier elemento en movimiento:

1. **Encoger y estirar (*Squash and Stretch*):** Deformación del objeto al impactar o acelerar conservando siempre su volumen total, comunicando elasticidad y masa.
2. **Anticipación (*Anticipation*):** Movimiento previo en sentido opuesto a la acción principal (ej. flexionar las rodillas antes de saltar o contraer un control antes de desplegar un panel) que prepara la atención del usuario.
3. **Puesta en escena (*Staging*):** Presentación inequívoca de la acción en pantalla para dirigir la mirada sin distracciones ni elementos compitiendo simultáneamente.
4. **Acción directa y Pose a pose (*Straight Ahead & Pose to Pose*):** Animar cuadro a cuadro de forma orgánica frente a planificar primero los fotogramas clave extremos (*Keyframes*) y calcular después los intermedios (*In-betweens*).
5. **Acción continuada y superpuesta (*Follow Through & Overlapping Action*):** Las distintas partes de un cuerpo no se detienen al mismo instante debido a la inercia física.
6. **Aceleración y desaceleración (*Slow In and Slow Out / Easing*):** Ningún objeto físico pasa instantáneamente del reposo a velocidad máxima; en CSS y motores 3D se modela mediante curvas de aceleración no lineales (`cubic-bezier`, *ease-in-out*).
7. **Arcos (*Arcs*):** Las trayectorias naturales de articulaciones y proyectiles describen curvas parabólicas o circulares, evitando desplazamientos mecánicos en línea recta.
8. **Acción secundaria (*Secondary Action*):** Gestos complementarios que refuerzan la acción principal sin robarle protagonismo.
9. **Sentido del tiempo (*Timing*):** El número de fotogramas y la duración en milisegundos asignados a una transición definen su peso percibido, urgencia e intención dramática.
10. **Exageración (*Exaggeration*):** Acentuación controlada de poses o respuestas visuales para volverlas inmediatamente legibles.
11. **Dibujo o modelado sólido (*Solid Drawing*):** Coherencia tridimensional de volumen, iluminación, peso y equilibrio espacial.
12. **Atractivo (*Appeal*):** Claridad formal y carisma visual del personaje o componente interactivo.

### Accesibilidad del Movimiento en la Web Moderna

Al aplicar estos principios en interfaces interactivas (`CSS Transitions`, `WAAPI`, `Canvas`), el ingeniero multimedia debe consultar la preferencia del sistema operativo `@media (prefers-reduced-motion: reduce)` para desactivar desplazamientos amplios o paralajes en usuarios sensibles a estímulos vestibulares, sustituyéndolos por transiciones de opacidad discretas o cambios instantáneos (W3C, 2023).

## Conclusiones

> La conceptualización de la animación une la psicología de la percepción visual con las leyes de la cinemática: dominar las tasas de fotogramas, los **12 principios** y el respeto a `prefers-reduced-motion` transforma simples cambios de coordenadas en experiencias naturales, expresivas y accesibles.

## Fuentes Documentales

* de Vega, A. (2017). *Animación de elementos*. Alfaomega.  
* Marschner, S., & Shirley, P. (2016). *Fundamentals of Computer Graphics* (4th ed., Cap. 16: Computer Animation). CRC Press.  
* Ojeda Linares, N. D. (2012). *Introducción a la multimedia* (Unidad 5). Red Tercer Milenio.  
* Thomas, F., & Johnston, O. (1981). *The Illusion of Life: Disney Animation*. Abbeville Press.  
* Wertheimer, M. (1912). Experimentelle Studien über das Sehen von Bewegung. *Zeitschrift für Psychologie*, 61, 161-265.  
* Williams, R. (2019). *Técnicas de animación. Dibujos animados, animación 3D y videojuegos*. Anaya Multimedia.
