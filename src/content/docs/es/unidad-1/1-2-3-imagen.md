---
title: "Procesamiento Digital de la Imagen: Lenguaje Visual y Semiótica"
description: "Procesamiento digital de imágenes: digitalización, muestreo, cuantificación, espacios de color (RGB, HSV, CIE Lab, Oklab), convolución espacial y semiótica visual."
---

## Introducción

Para el ojo humano, una fotografía es un recuerdo lleno de significado, colores y emociones; para el procesador de una computadora, esa misma fotografía es únicamente una tabla bidimensional de millones de números enteros entre `0` y `255` (o flotantes normalizados en `[0.0, 1.0]`). El subtema de **procesamiento digital de la imagen, lenguaje visual y semiótica** tiende un puente entre ambos mundos: por un lado, establece las leyes matemáticas para capturar, filtrar y analizar matrices de píxeles (González & Woods, 2017; Martínez Nistal, 2010), y por otro, revela las reglas compositivas y de signos visuales con las que el cerebro humano interpreta el significado de una imagen (Ojeda Linares, 2012).

## Fundamentos Matemáticos: Digitalización, Muestreo, Cuantificación y Espacios de Color

<div class="editorial-split">
<div class="editorial-split__body">

Como establecen González y Woods (2017, Cap. 2) y Martínez Nistal (2010, Cap. 3), una escena óptica continua se describe mediante una función bidimensional de intensidad luminosa *f*(*x*, *y*). Para convertirla en una matriz digital discreta se aplican dos procesos complementarios:

* **Muestreo Espacial (*Sampling*):** Discretiza las coordenadas espaciales (*x*, *y*) dividiendo la imagen en una rejilla de *M* filas por *N* columnas de píxeles. Determina la resolución espacial o geométrica de la imagen (por ejemplo, `1920 × 1080 = 2,073,600` píxeles).
* **Cuantificación de Intensidad (*Quantization*):** Discretiza la amplitud luminosa asignando a cada píxel un valor discreto dentro de *L* = 2<sup>*k*</sup> niveles de gris o color, donde *k* es la profundidad de bits (1 bit para imágenes binarias, 8 bits para 256 niveles en escala de grises, 24 bits para 16.7 millones de colores en **`RGB`**, y 30/36 bits en flujos **`HDR`** de 10/12 bits por canal para evitar escalonamiento o *banding*).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-2-3-subpixeles-rgb-lcd-480.avif 480w, ../../../images/temas/u1/1-2-3-subpixeles-rgb-lcd-960.avif 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-2-3-subpixeles-rgb-lcd-480.webp 480w, ../../../images/temas/u1/1-2-3-subpixeles-rgb-lcd-960.webp 960w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-2-3-subpixeles-rgb-lcd-960.webp" alt="Macrofotografía real de la matriz física de una pantalla LCD revelando las tríadas individuales de subpíxeles emisores rojo, verde y azul (RGB) que conforman cada píxel digital." width="960" height="640" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.12.</strong> Macrofotografía de una pantalla <code>LCD</code> mostrando la rejilla física de tríadas de subpíxeles <code>R</code>, <code>G</code> y <code>B</code>: la síntesis aditiva de luz convierte tres valores numéricos por celda en millones de colores percibidos.<span class="topic-figure__credit">Fotografía: Politelyinsulting / Wikimedia Commons (CC BY-SA 3.0).</span></figcaption>
</figure>
</div>
</div>

### Espacios de Color y Operaciones de Convolución Espacial

Elegir el espacio cromático adecuado simplifica drásticamente tanto el análisis por computadora como el diseño de interfaces modernas (González & Woods, 2017; Ottosson, 2020):

<div tabindex="0" role="region" aria-labelledby="tbl-u1-2-3" class="table-wrapper">
  <table>
    <caption id="tbl-u1-2-3">Tabla 1.8. Espacios de color y familias de operadores fundamentales en procesamiento digital de imágenes.</caption>
    <thead>
      <tr>
        <th scope="col">Modelo / Operador</th>
        <th scope="col">Naturaleza</th>
        <th scope="col">Componentes / Principio</th>
        <th scope="col">Uso principal en multimedia e informática</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><code>sRGB / Display-P3</code></th>
        <td>Síntesis aditiva (luz)</td>
        <td>Rojo (<code>R</code>), Verde (<code>G</code>), Azul (<code>B</code>)</td>
        <td>Sensores de cámara, monitores, gráficos en pantalla y Web</td>
      </tr>
      <tr>
        <th scope="row"><code>CMYK</code></th>
        <td>Síntesis sustractiva (tinta)</td>
        <td>Cian, Magenta, Amarillo y Negro clave</td>
        <td>Preprensa editorial e impresión física en papel</td>
      </tr>
      <tr>
        <th scope="row"><code>YCbCr</code></th>
        <td>Luminancia + Crominancia</td>
        <td>Brillo (<code>Y</code>) separado de color (<code>Cb</code>, <code>Cr</code>)</td>
        <td>Submuestreo cromático en <code>JPEG</code>, <code>WebP</code>, <code>H.264</code> y <code>AV1</code></td>
      </tr>
      <tr>
        <th scope="row"><code>HSV / HSL</code></th>
        <td>Cilíndrico intuitivo</td>
        <td>Matiz (<code>H</code>), Saturación (<code>S</code>), Valor/Luz (<code>V/L</code>)</td>
        <td>Segmentación por color en visión artificial (<code>OpenCV</code>) y selectores UI</td>
      </tr>
      <tr>
        <th scope="row"><code>CIE L*a*b*</code> / <code>Oklab</code></th>
        <td>Perceptualmente uniforme</td>
        <td>Luminosidad perceptual + ejes oponentes</td>
        <td>Cálculo exacto de diferencia cromática (Δ<em>E</em>), degradados sin tonos grises y sistemas de diseño <code>CSS</code></td>
      </tr>
      <tr>
        <th scope="row">Convolución espacial (<em>Kernels</em>)</th>
        <td>Operación de vecindad</td>
        <td>Producto matricial con máscara 3×3 o 5×5</td>
        <td>Suavizado gaussiano/mediana (ruido), enfoque (<em>sharpen</em>) y detección de bordes (Sobel, Prewitt, Canny)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="editorial-split editorial-split--reverse">
<div class="editorial-split__body">

Sobre la matriz digital se aplican además **operaciones puntuales** (ajuste de brillo, contraste, corrección gamma y ecualización de histograma), **operaciones de vecindad por convolución** (como suavizado gaussiano y operadores de gradiente para detectar bordes) y **operaciones morfológicas** (erosión, dilatación, apertura y cierre para depurar máscaras binarias en visión artificial) (González & Woods, 2017; Guzmán et al., 2020).

</div>
<div class="editorial-split__media">
<figure class="media-container topic-figure">
  <picture>
    <source type="image/avif" srcset="../../../images/temas/u1/1-2-3-gradiente-canny-480.avif 480w, ../../../images/temas/u1/1-2-3-gradiente-canny-960.avif 800w" sizes="(max-width: 680px) 100vw, 420px" />
    <source type="image/webp" srcset="../../../images/temas/u1/1-2-3-gradiente-canny-480.webp 480w, ../../../images/temas/u1/1-2-3-gradiente-canny-960.webp 800w" sizes="(max-width: 680px) 100vw, 420px" />
    <img src="../../../images/temas/u1/1-2-3-gradiente-canny-960.webp" alt="Mapa de magnitud del gradiente de intensidad obtenido mediante convolución espacial en el algoritmo de detección de bordes Canny sobre una fotografía de reptil, resaltando contornos en blanco sobre fondo negro." width="800" height="565" loading="lazy" decoding="async" />
  </picture>
  <figcaption><strong>Figura 1.13.</strong> Detección de contornos por magnitud de gradiente de intensidad (etapa de convolución espacial del operador <em>Canny</em>) sobre una matriz de píxeles en escala de grises.<span class="topic-figure__credit">Imagen técnica: Babujayan / Wikimedia Commons (CC BY 3.0).</span></figcaption>
</figure>
</div>
</div>

## Lenguaje Visual, Leyes de Composición y Semiótica de la Imagen

En el plano comunicacional (Ojeda Linares, 2012, Unidad 3; Dondis, 2017), el **lenguaje visual** articula los elementos morfológicos básicos (punto, línea, contorno, dirección, tono, textura, escala y color) mediante leyes compositivas como la **Regla de los Tercios**, la **Proporción Áurea**, la jerarquía de contraste, la simetría/asimetría y las **Leyes de la Gestalt** (proximidad, semejanza, cierre, continuidad y figura-fondo), indispensables para organizar botones, tarjetas y métricas en una interfaz sin confusión visual.

A su vez, la **semiótica visual** (fundamentada en Charles Sanders Peirce y Roland Barthes) estudia cómo las imágenes producen sentido en dos niveles —el nivel **denotativo** (descripción literal y objetiva de lo que aparece en pantalla) y el nivel **connotativo** (significado cultural, institucional o emocional evocado)— y clasifica los signos visuales en tres categorías operativas para el diseño de software:

* **Icono:** Signo que guarda relación de semejanza física o estructural con el objeto que representa (ej. la silueta de una lupa para buscar o una carpeta para un directorio).
* **Índice (o Indicio):** Signo que mantiene conexión causal o huella directa con un estado del sistema (ej. un indicador de barra de progreso o un punto de estado activo que revela actividad en curso).
* **Símbolo:** Signo cuya relación con el significado es puramente convencional y aprendida culturalmente (ej. el símbolo internacional de encendido formado por `1` y `0`, o el triángulo de advertencia).

## Conclusiones

> La combinación del procesamiento matemático de matrices digitales (`RGB`, `YCbCr`, `Oklab`, filtros de convolución) con las leyes de la Gestalt y la semiótica visual permite al profesional de la informática construir sistemas que no solo analizan imágenes con eficiencia algorítmica, sino que comunican significados inequívocos en cualquier interfaz.

## Fuentes Documentales

* Dondis, D. A. (2017). *La sintaxis de la imagen: Introducción al alfabeto visual* (2.ª ed.). Gustavo Gili.  
* González, R. C., & Woods, R. E. (2017). *Digital Image Processing* (4th ed.). Pearson Education.  
* Guzmán, J., et al. (2020). Visión artificial profunda aplicada a la identificación temprana. *Computación y Sistemas*, 24(2), 751-764.  
* Martínez Nistal, Á. (2010). Capítulo 3. Bases Teóricas, Digitalización y Análisis de Imágenes. En *Manual de Telepatología*. SEAP.  
* Ojeda Linares, N. D. (2012). *Introducción a la multimedia* (Unidad 3). Red Tercer Milenio.  
* Ottosson, B. (2020). *A perceptual color space for image processing (Oklab)*. https://bottosson.github.io/posts/oklab/
