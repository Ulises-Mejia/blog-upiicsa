/**
 * Datos estructurados del Carrusel Acumulativo RA/RV de la Unidad III (Bloque 9: U3X-01..U3X-04).
 * Agrupa los subtemas reales de Unidad III en tres secciones progresivas:
 *   - 3.1 -> Capa 1: Textura emblemática persistente (inspirada en el emblema UPII)
 *   - 3.2 -> Capa 2: Textura + Audio ambiental (Web Audio API)
 *   - 3.3 -> Capa 3: Textura + Audio + Escena interactiva 3D / RA-RV (Three.js + WebXR)
 */

export interface CarouselSubtopic {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  /** Ruta relativa bajo /es/unidad-3/ (se resuelve con BASE_URL absoluto en el componente) */
  pathSegment: string;
  ctaLabel: string;
  image?: {
    baseName: string; // relativo a /images/temas/u3/
    width: number;
    height: number;
    alt: string;
    caption: string;
    credit: string;
    brightBg?: boolean;
  };
}

export interface CarouselSection {
  index: 0 | 1 | 2;
  id: '3-1' | '3-2' | '3-3';
  code: '3.1' | '3.2' | '3.3';
  title: string;
  subtitle: string;
  markerName: string;
  markerShort: string;
  layerKey: 'texture' | 'audio' | 'xr';
  layerBadge: string;
  layerSummary: string;
  activeLayersList: readonly string[];
  subtopics: readonly CarouselSubtopic[];
}

export const UNIT3_CAROUSEL_SECTIONS: readonly CarouselSection[] = [
  {
    index: 0,
    id: '3-1',
    code: '3.1',
    title: 'Edición y Posproducción de Video Digital',
    subtitle: 'Montaje no lineal (NLE), parámetros de señal de video, composición nodal y automatización en servidor.',
    markerName: 'Ir a sección 3.1: Edición de video y Capa Textura',
    markerShort: '3.1 · Edición',
    layerKey: 'texture',
    layerBadge: 'Capa 1 · Textura UPII',
    layerSummary:
      'Despliega una trama de escamas emplumadas y filigrana grabada del emblema UPII sobre el fondo, persistente al avanzar a 3.2 y 3.3.',
    activeLayersList: ['Textura UPII'],
    subtopics: [
      {
        id: 'u3-tab-3-1-1',
        code: '3.1.1',
        tabLabel: '3.1.1 Edición NLE',
        title: 'Edición del Video en las Herramientas Multimedia',
        summary:
          'Manipulación no destructiva mediante listas de decisiones (EDL) y código de tiempo SMPTE, control de crominancia (4:4:4 / 4:2:2 / 4:2:0), estructura GOP (cuadros I, P y B), tasas CBR/VBR y distribución adaptativa por segmentos HLS y MPEG-DASH.',
        highlights: [
          'Edición no lineal (NLE) con proxies para montaje 4K fluido sin alterar el material fuente.',
          'Corrección primaria y etalonaje asistidos por Histograma, Waveform y Vectorscopio.',
          'Streaming adaptativo (ABR) con escalera de bitrates y manifiestos .m3u8 / .mpd.',
        ],
        pathSegment: '3-1-1-edicion-video',
        ctaLabel: 'Leer tema 3.1.1 completo',
        image: {
          baseName: '3-1-1-panel-etalonaje-davinci',
          width: 960,
          height: 598,
          alt: 'Superficie de control física DaVinci Resolve Mini Panel con tres ruedas de seguimiento cromático y controles de posproducción de video.',
          caption: 'Figura 3.1. Panel físico de corrección primaria y etalonaje (DaVinci Resolve Mini Panel).',
          credit: 'TaurusEmerald / Wikimedia Commons (CC BY-SA 4.0).',
        },
      },
      {
        id: 'u3-tab-3-1-2',
        code: '3.1.2',
        tabLabel: '3.1.2 Herramientas y FFmpeg',
        title: 'Herramientas de Edición de Video',
        summary:
          'Comparativa arquitectónica entre editores NLE horizontales (DaVinci Resolve, Premiere, Kdenlive), compositores VFX por capas (After Effects) frente a grafos nodales DAG (Fusion, Nuke, Blender) y procesamiento automatizado en servidores con FFmpeg.',
        highlights: [
          'Composición por capas (Motion Graphics) frente a grafos acíclicos dirigidos por nodos (VFX complejos).',
          'Ecosistema abierto multiplataforma con Kdenlive, Shotcut, Natron y Blender VSE.',
          'Automatización backend con FFmpeg (libavcodec/libavformat) para transcodificación y empaquetado HLS/DASH.',
        ],
        pathSegment: '3-1-2-herramientas',
        ctaLabel: 'Leer tema 3.1.2 completo',
        image: {
          baseName: '3-1-2-editor-nle-kdenlive',
          width: 960,
          height: 540,
          alt: 'Interfaz del editor de video no lineal Kdenlive con monitor de proyecto, ruedas cromáticas y línea de tiempo multipista.',
          caption: 'Figura 3.2. Editor no lineal libre Kdenlive con línea de tiempo multipista y corrección de color.',
          credit: 'KDE y Wildfire Games / Wikimedia Commons (GPL).',
        },
      },
    ],
  },
  {
    index: 1,
    id: '3-2',
    code: '3.2',
    title: 'Autoría Multimedia, Originalidad y Registro Legal',
    subtitle: 'Sistemas de autoría visual, auditoría de código y activos criptográficos, y marco jurídico mexicano (LFDA / INDAUTOR).',
    markerName: 'Ir a sección 3.2: Autoría, registro y Capa Audio',
    markerShort: '3.2 · Autoría',
    layerKey: 'audio',
    layerBadge: 'Capa 2 · + Lo-Fi',
    layerSummary:
      'Conserva la textura emblemática de 3.1 y suma un beat chill lo-fi generado en vivo con Web Audio API (piano Rhodes, ritmo suave y textura de vinilo).',
    activeLayersList: ['Textura UPII', 'Audio lo-fi'],
    subtopics: [
      {
        id: 'u3-tab-3-2-1',
        code: '3.2.1',
        tabLabel: '3.2.1 Software de Autoría',
        title: 'Software de Autoría Multimedia',
        summary:
          'Integración de medios, navegación e interactividad frente a programación desde cero, clasificada en cinco metáforas: tarjetas/páginas, diagramas de flujo y nodos, líneas de tiempo, estándares e-learning (SCORM/xAPI) y motores espaciales 3D.',
        highlights: [
          'Cinco metáforas: Tarjetas (Genially/Figma), Flujo (Blueprints/Twine), Tiempo (Animate), E-learning (H5P/Captivate) y Motores 3D.',
          'Extensibilidad por scripting sin perder rapidez de prototipado visual.',
          'Alineación directa con el Mapa de Navegación y Fichas Técnicas de MEDESME.',
        ],
        pathSegment: '3-2-1-software-autoria',
        ctaLabel: 'Leer tema 3.2.1 completo',
        image: {
          baseName: '3-2-1-autoria-nodal-3d',
          width: 960,
          height: 539,
          alt: 'Entorno de autoría visual por nodos en Blender Geometry Nodes mostrando el visor 3D acoplado al grafo de flujo.',
          caption: 'Figura 3.3. Autoría visual nodal acoplada en tiempo real a una escena tridimensional (Blender).',
          credit: 'Simon Thommes / Blender Foundation / Wikimedia Commons (CC BY 4.0).',
        },
      },
      {
        id: 'u3-tab-3-2-2',
        code: '3.2.2',
        tabLabel: '3.2.2 Originalidad y C2PA',
        title: 'Software de Originalidad y Detección de Plagio',
        summary:
          'Verificación de similitud documental (n-gramas y embeddings), análisis estructural de código fuente por árboles AST (MOSS, JPlag) y auditoría SCA (SonarQube), junto con integridad criptográfica SHA-256, marcas de agua en DCT/DWT y procedencia C2PA.',
        highlights: [
          'Detección de copias estructurales de código vía Árboles de Sintaxis Abstracta (AST) y composición SCA.',
          'Huellas criptográficas inmutables SHA-256 frente a huellas perceptuales (pHash) resistentes a recompresión.',
          'Estándar abierto C2PA para firmar criptográficamente la cadena de creación y edición multimedia.',
        ],
        pathSegment: '3-2-2-software-originalidad',
        ctaLabel: 'Leer tema 3.2.2 completo',
        image: {
          baseName: '3-2-2-analisis-codigo-sonarqube',
          width: 960,
          height: 541,
          alt: 'Tablero de análisis estático y auditoría de código en SonarQube con compuertas de calidad, seguridad y duplicaciones.',
          caption: 'Figura 3.4. Auditoría automatizada de duplicaciones, calidad y seguridad en SonarQube.',
          credit: 'Felicitousavians / Wikimedia Commons (CC BY-SA 4.0).',
          brightBg: true,
        },
      },
      {
        id: 'u3-tab-3-2-3',
        code: '3.2.3',
        tabLabel: '3.2.3 Registro INDAUTOR',
        title: 'Registro de Mi Autoría y Marco Legal',
        summary:
          'Protección jurídica de obras audiovisuales y programas de cómputo en México bajo la LFDA (Art. 13): derechos morales perpetuos frente a derechos patrimoniales, trámite ante INDAUTOR (formato RPDA-01) y elección de licencias Copyright, Creative Commons u Open Source.',
        highlights: [
          'Derechos morales inalienables e irrenunciables frente a derechos patrimoniales explotables y licenciables.',
          'Expediente RPDA-01 ante INDAUTOR con código fuente, ejecutable y memoria descriptiva.',
          'Licenciamiento informado: Copyright, Creative Commons (BY/SA/NC/ND) y software libre (MIT, Apache 2.0, GPL v3).',
        ],
        pathSegment: '3-2-3-registro',
        ctaLabel: 'Leer tema 3.2.3 completo',
        image: {
          baseName: '3-2-3-biblioteca-vasconcelos-cdmx',
          width: 960,
          height: 652,
          alt: 'Vista interior de la Biblioteca Vasconcelos en la Ciudad de México con estanterías suspendidas de acero y cristal.',
          caption: 'Figura 3.5. Biblioteca Vasconcelos (CDMX): resguardo del conocimiento bajo licencias y derechos claros.',
          credit: 'Diego Delso / Wikimedia Commons (CC BY-SA 4.0).',
        },
      },
    ],
  },
  {
    index: 2,
    id: '3-3',
    code: '3.3',
    title: 'Planeación Disruptiva e Integración RA/RV',
    subtitle: 'Hoja de ruta MEDESME + AESS, visor RV (Emblema UPII) y RA móvil (Escudo 3D UPIICSA), más evaluación en Realidad Aumentada.',
    markerName: 'Ir a sección 3.3: Planeación, escenario RV/RA y Cuestionario',
    markerShort: '3.3 · RA/RV',
    layerKey: 'xr',
    layerBadge: 'Capa 3 · + RV / RA',
    layerSummary:
      'Culmina la experiencia acumulativa: conserva la textura UPII y el audio de 3.2, sumando el Emblema UPII en RV y el Escudo 3D UPIICSA animado para RA móvil.',
    activeLayersList: ['Textura UPII', 'Audio ambiental', 'Escena 3D / RA-RV'],
    subtopics: [
      {
        id: 'u3-tab-3-3-1',
        code: '3.2 bis',
        tabLabel: 'Planeación MEDESME + AESS',
        title: 'Etapas de Planeación para Proyectos Disruptivos',
        summary:
          'Articulación en seis etapas de la metodología MEDESME con los estándares ISO/IEC/IEEE 12207, 24748 y 29148, la usabilidad ISO 9241-11 y el marco de Ingeniería Ágil de Software Seguro (AESS) hasta el registro legal y despliegue en CDN.',
        highlights: [
          'Etapas 1–3: Viabilidad, requisitos multimedia críticos (60–90 FPS, latencia < 20 ms) y diseño arquitectónico.',
          'Etapas 4–6: Desarrollo iterativo con gobernanza AESS, pruebas piloto ISO 9241-11, registro INDAUTOR y despliegue CDN.',
          'Integra en un solo proyecto real todos los medios vistos en las Unidades I, II y III.',
        ],
        pathSegment: '3-2-bis-etapas-planeacion',
        ctaLabel: 'Leer tema de planeación completo',
        image: {
          baseName: '3-2-bis-planeacion-agil-scrum',
          width: 960,
          height: 647,
          alt: 'Equipo multidisciplinario de ingeniería frente a un tablero ágil Scrum con columnas de tareas, pruebas y gráfica de avance.',
          caption: 'Figura 3.6. Seguimiento iterativo ágil (Scrum) articulando MEDESME y gobernanza segura AESS.',
          credit: 'Nghungdo / Wikimedia Commons (CC BY-SA 4.0).',
        },
      },
      {
        id: 'u3-tab-3-3-2',
        code: 'Quiz U-III',
        tabLabel: 'Cuestionario RA/RV',
        title: 'Evaluación Interactiva de la Unidad III (2D y Realidad Aumentada)',
        summary:
          'Pon a prueba tus conocimientos de edición de video, software de autoría, originalidad, derechos de autor ante INDAUTOR y planeación MEDESME/AESS en el cuestionario oficial de UPII con soporte para Realidad Aumentada (WebXR) y modo clásico 2D.',
        highlights: [
          'Preguntas técnicas alineadas con los 6 temas oficiales de la Unidad III.',
          'Retroalimentación pedagógica inmediata por pregunta y puntuación final.',
          'Compatible con sesión inmersiva de Realidad Aumentada en dispositivos WebXR o modo 2D universal.',
        ],
        pathSegment: 'cuestionario',
        ctaLabel: 'Iniciar Cuestionario Unidad III',
      },
    ],
  },
] as const;
