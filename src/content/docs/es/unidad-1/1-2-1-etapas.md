---
title: "Descripción de los Elementos y Etapas de la Producción Multimedia"
description: "Etapas clásicas de producción audiovisual y multimedia articuladas con la metodología académica MEDESME de ocho fases, matriz de entregables y estándares ISO 9241-11 e ISO/IEC 25010."
---

## Introducción

Construir un sistema multimedia complejo —como un simulador médico interactivo, un videojuego educativo o una plataforma de capacitación empresarial— sin un plan metodológico equivale a intentar levantar un edificio sin planos arquitectónicos: las pantallas quedan inconexas, los videos pesan demasiado para la red y el usuario se pierde en la interfaz. El **proceso de producción multimedia** establece las fases secuenciales e iterativas que transforman una idea inicial en un producto de software robusto, usable y estéticamente coherente (García Sánchez et al., 2016; Ojeda Linares, 2012).

## Las Cuatro Etapas Clásicas de Producción Audiovisual y Multimedia

<div class="editorial-split">
<div class="editorial-split__body">

En la industria de los medios digitales (Ruiz, 2018; Ojeda Linares, 2012), el flujo de trabajo general se organiza en cuatro macro-etapas secuenciales:

1. **Preproducción:** Se define la idea rectora, el público objetivo, el presupuesto, el cronograma, el guion literario/técnico, el *storyboard* y la arquitectura de navegación. Es la etapa donde un cambio cuesta menos y previene retrabajos costosos.
2. **Producción:** Fase en la que se capturan, graban, modelan y digitalizan todos los activos primarios (fotografías, locuciones, rodaje de video, gráficos vectoriales, mallas 3D y código base).
3. **Posproducción:** Se editan, limpian, etalonan, componen, animan e integran los medios en el motor o sistema de autoría junto con las pruebas de aseguramiento de calidad (`QA`) y optimización de peso.
4. **Distribución y Despliegue:** Abarca el empaquetado final, la publicación web, móvil o en visor inmersivo, la entrega de documentación técnica y de usuario, y el seguimiento de métricas de desempeño en operación.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-2-1-storyboard-produccion-480.avif 480w, ../../../images/temas/u1/1-2-1-storyboard-produccion-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-2-1-storyboard-produccion-480.webp 480w, ../../../images/temas/u1/1-2-1-storyboard-produccion-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-2-1-storyboard-produccion-960.webp" alt="Hoja real de storyboard y arte conceptual de preproducción del cortometraje abierto Charge de Blender Studio, mostrando cuatro bocetos secuenciales de encuadre a la izquierda y dos paneles anotados de puesta en escena e intención visual a la derecha." width="960" height="679" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.8.</strong> <em>Storyboard</em> y anotaciones de diseño en etapa de preproducción (cortometraje abierto <em>Charge</em>, Blender Studio): artefacto esencial para validar encuadres, ritmo e intención visual antes del desarrollo.<span class="topic-figure__credit">Arte de preproducción: Andy Goralczyk / Blender Studio / Wikimedia Commons (CC BY 4.0).</span></figcaption>
</figure>
</div>
</div>

## La Metodología Académica de 8 Fases MEDESME (García Sánchez et al., 2016)

Para superar las carencias de los modelos puramente informáticos (que olvidan el diseño comunicacional y didáctico) y de los modelos puramente pedagógicos (que omiten la ingeniería de software y las bases de datos), García Sánchez et al. (2016) formularon en *CPU-e* la **Metodología para el Desarrollo de Software Multimedia Educativo (`MEDESME`)**, estructurada en ocho fases trazables:

<div tabindex="0" role="region" aria-labelledby="tbl-u1-2-1" class="table-wrapper">
  <table>
    <caption id="tbl-u1-2-1">Tabla 1.6. Fases, roles multidisciplinarios y entregables clave de la metodología MEDESME articulada con estándares ISO.</caption>
    <thead>
      <tr>
        <th scope="col">Fase MEDESME</th>
        <th scope="col">Equivalencia clásica</th>
        <th scope="col">Roles principales</th>
        <th scope="col">Entregables de ingeniería y diseño</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">1. Concepto / Preproducción</th>
        <td>Preproducción</td>
        <td>Director, pedagogo, cliente</td>
        <td>Idea rectora, justificación, estudio de viabilidad material/temporal</td>
      </tr>
      <tr>
        <th scope="row">2. Análisis</th>
        <td>Preproducción</td>
        <td>Analista, experto en contenido</td>
        <td>Objetivos, perfil de usuario, inventario multimedia, requerimientos funcionales y técnicos</td>
      </tr>
      <tr>
        <th scope="row">3. Diseño (Lógico, Funcional y Estructural)</th>
        <td>Preproducción</td>
        <td>Diseñador UX/UI, arquitecto</td>
        <td>Fichas psicopedagógica y técnica, mapa de navegación, <em>storyboard</em>, casos de uso <code>UML</code> y diagrama <code>E-R</code></td>
      </tr>
      <tr>
        <th scope="row">4. Desarrollo</th>
        <td>Producción</td>
        <td>Desarrollador, artistas 2D/3D, audio</td>
        <td>Selección de herramientas, activos digitalizados/optimizados y borrador del Manual Técnico</td>
      </tr>
      <tr>
        <th scope="row">5. Implementación</th>
        <td>Posproducción</td>
        <td>Programador multimedia</td>
        <td>Integración algorítmica de interfaz, lógica interactiva y primer prototipo funcional</td>
      </tr>
      <tr>
        <th scope="row">6. Evaluación y Validación</th>
        <td>Posproducción / QA</td>
        <td>QA, usuarios piloto, expertos</td>
        <td>Prueba piloto iterativa bajo criterios de <strong>ISO 9241-11</strong> (usabilidad) e <strong>ISO/IEC 25010</strong> (sucesora de ISO/IEC 9126)</td>
      </tr>
      <tr>
        <th scope="row">7. Producción</th>
        <td>Distribución</td>
        <td>Ingeniero de despliegue</td>
        <td>Versión maestra validada, empaquetado final, versionado y despliegue en producción</td>
      </tr>
      <tr>
        <th scope="row">8. Material Complementario</th>
        <td>Distribución</td>
        <td>Redactor técnico, docente</td>
        <td>Manual de Usuario (requisitos y operación) y Manual de Actividades Didácticas</td>
      </tr>
    </tbody>
  </table>
</div>

### Aseguramiento de Calidad: De ISO/IEC 9126 a ISO/IEC 25010 e ISO 9241-11

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

Durante la **Fase 6 (Evaluación y Validación)** no basta con verificar que el software «no arroje errores»: la ingeniería multimedia profesional valida simultáneamente tres dimensiones medibles con usuarios reales:

* **Usabilidad (`ISO 9241-11:2018`):** Mide **eficacia** (porcentaje de tareas completadas sin error), **eficiencia** (tiempo y esfuerzo necesarios para completar cada objetivo) y **satisfacción** subjetiva del usuario en su contexto real de uso.
* **Calidad del Producto de Software (`ISO/IEC 25010`, evolución vigente de `ISO/IEC 9126`):** Evalúa adecuación funcional, eficiencia de desempeño (tiempos de carga, consumo de RAM y `FPS` estables), compatibilidad entre navegadores/dispositivos, accesibilidad, fiabilidad, seguridad y mantenibilidad.
* **Pertinencia Didáctica y Comunicacional:** Confirma que los recursos visuales, auditivos e interactivos refuerzan los objetivos de aprendizaje sin introducir ruido ni ambigüedad.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-2-1-prueba-usabilidad-ux-480.avif 480w, ../../../images/temas/u1/1-2-1-prueba-usabilidad-ux-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-2-1-prueba-usabilidad-ux-480.webp 480w, ../../../images/temas/u1/1-2-1-prueba-usabilidad-ux-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-2-1-prueba-usabilidad-ux-960.webp" alt="Sesión real de evaluación de experiencia de usuario y prueba piloto de usabilidad con participantes observando y probando un prototipo digital mientras se registran hallazgos de interacción." width="960" height="643" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.9.</strong> Sesión de prueba piloto y evaluación de experiencia de usuario (<code>UX</code>): etapa clave de la Fase 6 de <code>MEDESME</code> para validar eficacia, eficiencia y satisfacción conforme a <code>ISO 9241-11</code> antes del despliegue definitivo.<span class="topic-figure__credit">Fotografía: Samuel Mann / Wikimedia Commons (CC BY 2.0).</span></figcaption>
</figure>
</div>
</div>

## Conclusiones

> La aplicación rigurosa de metodologías como `MEDESME` garantiza que un proyecto multimedia no sea una colección improvisada de archivos vistosos, sino un producto de ingeniería de software documentado, validado con estándares `ISO 9241-11` e `ISO/IEC 25010` y centrado en las necesidades reales del usuario.

## Fuentes Documentales

* García Sánchez, E., Vite Chávez, O., Navarrete Sánchez, M. Á., García Sánchez, M. Á., & Torres Cosío, V. (2016). Metodología para el desarrollo de software multimedia educativo MEDESME. *CPU-e, Revista de Investigación Educativa*, (23), 216-226.  
* ISO 9241-11. (2018). *Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts*. International Organization for Standardization.  
* ISO/IEC 25010. (2023). *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*. International Organization for Standardization.  
* Ojeda Linares, N. D. (2012). *Introducción a la multimedia* (Unidades 2 y 3). Red Tercer Milenio.  
* Ruiz, D. (2018). *Manual de Producción Multimedia: De la idea al remake*. Ediciones Promonet.
