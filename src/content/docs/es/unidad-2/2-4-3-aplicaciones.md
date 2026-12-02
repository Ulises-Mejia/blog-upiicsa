---
title: "Aplicaciones Multimedia: Perspectiva del Usuario Final vs. Desarrollador"
description: "Diseño de aplicaciones multimedia desde dos perspectivas complementarias: usabilidad ISO 9241-11 e inclusión para el usuario final frente a modularidad, seguridad AESS y Manual Técnico para desarrolladores."
---

## Introducción

Piensa en la diferencia entre conducir un automóvil moderno y diseñar su motor en la planta de ingeniería: como **conductor (usuario final)**, esperas controles intuitivos, respuesta inmediata y un tablero claro que no te exija conocer termodinámica para llegar a tu destino; en cambio, como **ingeniero (desarrollador)**, requieres planos normalizados, módulos desacoplados, puertos de diagnóstico y documentación técnica precisa para mantener y escalar el sistema. En las herramientas multimedia emergentes, diseñar equilibradamente para ambos perfiles —**Usuario Final vs. Desarrollador**— es una competencia distintiva del licenciado en ciencias de la informática (García Sánchez et al., 2016; Mihelič et al., 2023).

## La Perspectiva del Usuario Final: Usabilidad (ISO 9241-11), Inclusión y Transparencia

<div class="editorial-split">
<div class="editorial-split__body">

Una aplicación multimedia orientada al **Usuario Final** (estudiante, paciente, visitante de museo o cliente) persigue la **transparencia tecnológica**: toda la complejidad matemática de sombreadores, redes neuronales o matrices 3D debe permanecer invisible tras una interacción natural (Otero & Flores, 2011; García Sánchez et al., 2016).

Conforme a las Fases 6 y 8 de `MEDESME` y al estándar **`ISO 9241-11:2018`**, se evalúa bajo tres pilares prácticos:

* **Eficacia, Eficiencia y Satisfacción:** Lograr el objetivo con exactitud, mínima carga cognitiva y confort ergonómico (sin cinetosis en `XR` ni fricción en formularios o controles).
* **Accesibilidad e Inclusión (`WCAG 2.2`):** Soporte para diversidad funcional y de dispositivos (como en *MiCTL*, García García et al., 2023): alto contraste, subtítulos, navegación por teclado y modo de movimiento reducido.
* **Despliegue sin Fricción y Manual de Usuario:** Acceso instantáneo vía navegador (`PWA`/`WebXR`) o instaladores firmados, acompañados de un **Manual de Usuario** redactado en lenguaje claro y orientado a tareas.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-4-3-mesa-interactiva-ux-480.avif 480w, ../../../images/temas/u2/2-4-3-mesa-interactiva-ux-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-4-3-mesa-interactiva-ux-480.webp 480w, ../../../images/temas/u2/2-4-3-mesa-interactiva-ux-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-4-3-mesa-interactiva-ux-960.webp" alt="Visitante manipulando directamente con ambas manos una mesa multitáctil multimedia en una exposición interactiva con reproductores de video, tarjetas informativas y controles accesibles." width="960" height="640" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.25.</strong> Interacción directa del usuario final sobre una mesa multimedia multitáctil: ejemplo de transparencia tecnológica y usabilidad inmediata (<code>ISO 9241-11</code>) sin exponer la complejidad interna del sistema.<span class="topic-figure__credit">Fotografía: Daniel Mietchen / Wikimedia Commons (CC BY-SA 3.0).</span></figcaption>
</figure>
</div>
</div>

## La Perspectiva del Desarrollador: Modularidad, APIs, Seguridad (AESS) y Manual Técnico

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

Cuando el entregable multimedia se concibe para ser mantenido, auditado o extendido por otros **Desarrolladores** (un componente interactivo, una biblioteca gráfica o un repositorio académico vivo), rigen los estándares de ingeniería de software **`ISO/IEC/IEEE 12207:2017`**, **`ISO/IEC/IEEE 29148:2018`** y prácticas de ingeniería ágil de software seguro **`AESS`** (Mihelič et al., 2023):

* **Arquitectura Modular y Bajo Acoplamiento:** Separación estricta entre configuración/datos, lógica de dominio y presentación visual, exponiendo interfaces (`APIs` / `SDKs`) tipadas y predecibles.
* **Manual Técnico y Trazabilidad (`MEDESME` Fase 4):** Documentación viva de arquitectura, diagramas `UML`/`E-R`, dependencias, scripts de compilación y registro de decisiones técnicas.
* **Seguridad desde el Diseño (`AESS`):** Validación de entradas, integridad de subrecursos externos (`SRI`), gestión de vulnerabilidades en dependencias y pruebas automatizadas en `CI`.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u2/2-4-3-codigo-documentacion-dev-480.avif 480w, ../../../images/temas/u2/2-4-3-codigo-documentacion-dev-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u2/2-4-3-codigo-documentacion-dev-480.webp 480w, ../../../images/temas/u2/2-4-3-codigo-documentacion-dev-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u2/2-4-3-codigo-documentacion-dev-960.webp" alt="Entorno de ingeniería de software mostrando estructura modular de paquetes, código fuente tipado con análisis estático y consola de compilación orientada al desarrollador." width="960" height="522" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 2.26.</strong> Vista interna del desarrollador: estructura modular de paquetes, tipado estático y flujo reproducible de compilación documentados en el Manual Técnico.<span class="topic-figure__credit">Captura: Google LLC / JetBrains / VulcanSphere / Wikimedia Commons (Apache License 2.0).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u2-4-3" class="table-wrapper">
  <table>
    <caption id="tbl-u2-4-3">Tabla 2.13. Contraste de requisitos, entregables y métricas entre la perspectiva del Usuario Final y la del Desarrollador.</caption>
    <thead>
      <tr>
        <th scope="col">Dimensión</th>
        <th scope="col">Perspectiva del Usuario Final</th>
        <th scope="col">Perspectiva del Desarrollador</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Prioridad central</th>
        <td>Claridad, rapidez percibida, confort e inclusión</td>
        <td>Modularidad, mantenibilidad, tipado y seguridad</td>
      </tr>
      <tr>
        <th scope="row">Estándares de referencia</th>
        <td><code>ISO 9241-11</code>, <code>WCAG 2.2</code>, Core Web Vitals</td>
        <td><code>ISO/IEC 25010</code>, <code>ISO/IEC/IEEE 12207</code>, <code>AESS</code></td>
      </tr>
      <tr>
        <th scope="row">Documentación clave</th>
        <td>Manual de Usuario y guías contextuales breves</td>
        <td>Manual Técnico, diagramas <code>UML/E-R</code> y bitácora de cambios</td>
      </tr>
      <tr>
        <th scope="row">Indicador de éxito</th>
        <td>Completa la tarea sin dudas ni fatiga sensorial</td>
        <td>Otro ingeniero puede compilar, depurar y extender sin fricción</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> Un ingeniero en ciencias de la informática completo domina ambas caras del producto: diseña hacia afuera experiencias multimedia tan transparentes y accesibles (`ISO 9241-11`) que cualquier persona las usa sin esfuerzo, mientras hacia adentro construye código modular, seguro (`AESS`) y documentado para evolucionar en el tiempo.

## Fuentes Documentales

* García García, L. I., et al. (2023). Realidad aumentada como mecanismo para incrementar el grado de aprendizaje. *Ciencia ergo-sum*, 30(3).  
* García Sánchez, E., et al. (2016). Metodología para el desarrollo de software multimedia educativo MEDESME. *CPU-e*, (23), 216-226.  
* ISO 9241-11. (2018). *Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts*. ISO.  
* Mihelič, A., Hovelja, T., & Vrhovec, S. (2023). Identifying Key Activities, Artifacts and Roles in Agile Engineering of Secure Software with Hierarchical Clustering. *Applied Sciences*, 13(7), 4563.  
* Otero, A., & Flores, J. (2011). Realidad virtual: un medio de comunicación de contenidos. *Revista ICONO 14*, 9(2), 185-211.

---

:::tip[¿Listo para poner a prueba tus conocimientos?]
Has concluido todos los temas de la **Unidad II: Tecnologías Emergentes en las Herramientas Multimedias**. Pon a prueba lo aprendido interactuando con preguntas en Realidad Aumentada o en modo clásico:

<div style="text-align: center; margin: 1.5rem 0 0.5rem 0;">
  <a href="../cuestionario/" class="quiz-cta-btn">
    🥽 Iniciar Cuestionario de Evaluación (Unidad II) →
  </a>
</div>
:::
