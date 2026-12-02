---
title: "El Proceso en los Diferentes Tipos de Animación"
description: "Pipeline de producción animada: preproducción visual, modelado, mapeo UV y PBR, rigging/skinning, comparativa FK vs. IK, curvas spline, cuaterniones SLERP y renderizado."
---

## Introducción

Detrás de una escena animada de apenas diez segundos donde un personaje 3D camina, recoge un objeto y sonríe, existe una cadena de ingeniería gráfica altamente especializada conocida como **pipeline de producción de animación**. Igual que una línea de ensamblaje automotriz donde cada estación construye y valida un subsistema antes de pasarlo a la siguiente, el proceso de animación transforma un boceto conceptual en una malla geométrica articulada, iluminada y renderizada mediante algoritmos matemáticos precisos (Marschner & Shirley, 2016; Parent, 2012; de Vega, 2017).

## Preproducción Visual y Construcción de Activos (Modelado, Mapeo UV y PBR)

<div class="editorial-split editorial-split--sticky">
<div class="editorial-split__body">

El proceso inicia en la fase de **Preproducción Visual**, donde el guion escrito se traduce en un **Storyboard** (viñetas secuenciales que definen encuadre, acción y movimientos de cámara) y en un **Animatic o *Leica Reel***, que monta los cuadros del *storyboard* en una línea de tiempo sincronizada con una pista temporal de audio (*scratch track*) para validar el ritmo (*timing*) antes de producir un solo cuadro definitivo (de Vega, 2017; Ruiz, 2018).

En la animación 3D, la construcción de activos (*Asset Creation*) comprende tres etapas geométricas y ópticas críticas (Marschner & Shirley, 2016):

* **Modelado 3D y Topología:** Creación de la superficie en el espacio (*X*, *Y*, *Z*) mediante mallas poligonales —preferentemente cuadriláteros (*quads*) dispuestos en anillos continuos (*edge loops*) alrededor de ojos, boca y articulaciones para deformarse limpiamente—, superficies paramétricas *NURBS* o escultura digital de alta densidad seguida de *retopología*.
* **Mapeo UV (*UV Unwrapping*):** Proyección bidimensional (*u*, *v*) de la malla 3D —equivalente a desplegar un poliedro sobre un plano— para pintar o proyectar texturas 2D sobre la superficie sin estiramientos ni costuras visibles.
* **Texturizado y Materiales PBR (*Physically Based Rendering*):** Asignación de mapas de textura basados en conservación de energía óptica: color base (*Albedo*), rugosidad microscópica (*Roughness*), carácter metálico (*Metallic*), oclusión ambiental (*AO*) y mapa de normales (*Normal Map*, que altera la orientación normal por píxel para simular micro-relieves sin multiplicar polígonos).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-3-3-mapeo-uv-cubo-480.avif 480w, ../../../images/temas/u1/1-3-3-mapeo-uv-cubo-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-3-3-mapeo-uv-cubo-480.webp 480w, ../../../images/temas/u1/1-3-3-mapeo-uv-cubo-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-3-3-mapeo-uv-cubo-960.webp" alt="Visualización técnica del despliegue de coordenadas UV transformando un cubo tridimensional en una plantilla bidimensional plana para proyectar texturas de mapa de bits sobre cada cara sin distorsión." width="960" height="640" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.20.</strong> Principio geométrico del <em>UV Unwrapping</em>: cada vértice 3D (<em>X, Y, Z</em>) se asigna a una coordenada 2D (<em>U, V</em>) en el plano de textura para mapear materiales <code>PBR</code> con precisión.<span class="topic-figure__credit">Ilustración técnica: Zephyris / Wikimedia Commons (CC BY-SA 3.0).</span></figcaption>
</figure>
</div>
</div>

## Esqueletización (Rigging, Skinning, FK/IK), Interpolación Matemática y Renderizado

<div class="editorial-split editorial-split--reverse editorial-split--sticky">
<div class="editorial-split__body">

Para articular la malla estática y calcular trayectorias fluidas se aplican los algoritmos cinemáticos de la computación gráfica (Marschner & Shirley, 2016, Cap. 15–16; Shoemake, 1985; Aristidou & Lasenby, 2011):

* **Rigging y Skinning (Pesado de Vértices):** El *Rigging* construye un árbol jerárquico de huesos (*bones/joints*) donde las transformaciones de un padre se heredan a sus hijos, complementado con expresiones faciales mediante *Blend Shapes / Morph Targets*. El *Skinning* (*Linear Blend Skinning* o *Dual Quaternion Skinning*) asigna pesos *w*<sub>*i*</sub> ∈ [0, 1] (con ∑ *w*<sub>*i*</sub> = 1) que ponderan cómo cada hueso deforma cada vértice.
* **Interpolación de Traslaciones y Rotaciones:** En el editor de curvas (*Graph Editor*), las traslaciones se interpolan con polinomios cúbicos de **Hermite, Catmull-Rom o Bézier** *P*(*t*) = (1 − *t*)<sup>3</sup>*P*<sub>0</sub> + 3(1 − *t*)<sup>2</sup>*tP*<sub>1</sub> + 3(1 − *t*)*t*<sup>2</sup>*P*<sub>2</sub> + *t*<sup>3</sup>*P*<sub>3</sub>. Para las rotaciones 3D se utiliza **interpolación esférica de cuaterniones unitarios (`SLERP`)** (Shoemake, 1985), evitando el bloqueo de cardán (*Gimbal Lock*) propio de los ángulos de Euler.
* **Iluminación, Renderizado y Composición:** Finalmente, el motor calcula el transporte de luz —mediante **rasterización** de milisegundos en tiempo real o **trazado de caminos (*Path Tracing*)** físicamente exacto en producción *offline*— y entrega pases separados (*difuso, especular, profundidad Z, criptomate*) para la composición final.

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-3-3-sintel-topologia-rig-480.avif 480w, ../../../images/temas/u1/1-3-3-sintel-topologia-rig-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-3-3-sintel-topologia-rig-480.webp 480w, ../../../images/temas/u1/1-3-3-sintel-topologia-rig-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-3-3-sintel-topologia-rig-960.webp" alt="Secuencia de seis vistas del modelo tridimensional del personaje Sintel de Blender Foundation mostrando la superficie sombreada y la malla poligonal de cuadriláteros faciales deformada mediante controles de rig y blend shapes para expresiones de boca." width="960" height="768" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.21.</strong> Topología facial en cuadriláteros (<em>quads</em>), controles de <em>rigging</em> y deformaciones por <em>Blend Shapes / Morph Targets</em> aplicados al personaje <em>Sintel</em> en producción real de animación 3D.<span class="topic-figure__credit">Modelo y captura: Angela Guenette, Ben Dansie y Fama Clamosa (Blender Foundation) / Wikimedia Commons (CC BY-SA 3.0).</span></figcaption>
</figure>
</div>
</div>

<div tabindex="0" role="region" aria-labelledby="tbl-u1-3-3" class="table-wrapper">
  <table>
    <caption id="tbl-u1-3-3">Tabla 1.12. Comparativa de técnicas matemáticas clave en el pipeline de animación 3D.</caption>
    <thead>
      <tr>
        <th scope="col">Técnica</th>
        <th scope="col">Dirección / Mecanismo</th>
        <th scope="col">Ventaja principal</th>
        <th scope="col">Caso de uso típico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Cinemática Directa (<code>FK</code>)</th>
        <td>Padre → Hijo (θ<sub>1</sub> → θ<sub>2</sub> → θ<sub>3</sub>)</td>
        <td>Control exacto de arcos naturales y balanceo libre</td>
        <td>Movimiento de brazos al caminar, colas, antenas</td>
      </tr>
      <tr>
        <th scope="row">Cinemática Inversa (<code>IK</code>)</th>
        <td>Extremo final → Articulaciones (<code>FABRIK</code> / Jacobiano)</td>
        <td>Fija el contacto físico sobre superficies sin deslizamiento</td>
        <td>Pies firmes en escalones, manos sujetando objetos o en RV</td>
      </tr>
      <tr>
        <th scope="row"><em>Blend Shapes / Morph Targets</em></th>
        <td>Combinación lineal de vértices objetivo</td>
        <td>Control artístico fino imposible solo con huesos rígidos</td>
        <td>Sincronización labial (<em>lip-sync</em>) y microexpresiones faciales</td>
      </tr>
      <tr>
        <th scope="row">Ángulos de Euler vs. <code>SLERP</code></th>
        <td>3 rotaciones secuenciales vs. cuaternión unitario en <em>S</em><sup>3</sup></td>
        <td><code>SLERP</code> garantiza trayectoria más corta, velocidad angular uniforme y cero <em>Gimbal Lock</em></td>
        <td>Cámaras orbitales, vuelo de aeronaves y articulaciones esféricas (hombros)</td>
      </tr>
    </tbody>
  </table>
</div>

## Conclusiones

> El éxito técnico de cualquier producción animada reside en la disciplina de su pipeline: una topología limpia en cuadriláteros y un mapeo `UV` sin distorsión facilitan el *skinning* y el sombreado `PBR`, mientras que los controles `FK/IK`, las curvas de Bézier y los cuaterniones (`SLERP`) garantizan movimientos precisos y creíbles.

## Fuentes Documentales

* Aristidou, A., & Lasenby, J. (2011). FABRIK: A fast, iterative solver for the Inverse Kinematics problem. *Graphical Models*, 73(5), 243-260.  
* de Vega, A. (2017). *Animación de elementos*. Alfaomega.  
* Marschner, S., & Shirley, P. (2016). *Fundamentals of Computer Graphics* (4th ed., Cap. 15 y 16). CRC Press.  
* Parent, R. (2012). *Computer Animation: Algorithms and Techniques* (3rd ed.). Morgan Kaufmann.  
* Ruiz, D. (2018). *Manual de Producción Multimedia: De la idea al remake*. Ediciones Promonet.  
* Shoemake, K. (1985). Animating rotation with quaternion curves. *ACM SIGGRAPH Computer Graphics*, 19(3), 245-254.  
* Williams, R. (2019). *Técnicas de animación. Dibujos animados, animación 3D y videojuegos*. Anaya Multimedia.
