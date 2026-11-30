import { ActActivityRow, CuratedResource } from '../types';

export const ACT_CONTEXT = {
  title: 'ARTEMISIA: Ambiente Tecnológico de Aprendizaje para el Desarrollo de Procesos Cognitivos mediante el Arte',
  gradeLevel: '4° y 5° de Educación Básica Primaria',
  ageRange: '9 a 11 años',
  curricularAreas: [
    'Educación Artística (Artes Plásticas y Escénicas)',
    'Lenguaje y Expresión Narrativa',
    'Ciencias Naturales y Geometría Visual',
  ],
  generalObjective:
    'Potenciar procesos cognitivos básicos y superiores (atención selectiva, memoria de trabajo, análisis perceptual, pensamiento divergente, planificación espacial y metacognición) mediante tareas interactivas multimodales de creación plástica, experimentación cromática y apreciación estética.',
  priorKnowledge: [
    'Identificación intuitiva de colores primarios y formas geométricas básicas (círculo, triángulo, rectángulo).',
    'Coordinación visomotora elemental con ratón o pantalla táctil.',
    'Experiencias cotidianas observando fuentes de luz, sombras y narraciones orales breves.',
  ],
  defaultParticipants: [
    'Participante 1 (Diseño Pedagógico y ACT)',
    'Participante 2 (Curaduría de Recursos Hipermedia)',
    'Participante 3 (Integración Tecnológica e Interactividad)',
  ],
};

export const ACT_TASK_MATRIX: ActActivityRow[] = [
  {
    id: 'act-1',
    moment: '1. Activación y Atención',
    activityTitle: 'Diagnóstico Interactivo de Saberes Previos y Pizarra Exploratoria',
    cognitiveProcess: 'Atención selectiva y recuperación de memoria semántica',
    cognitiveDemand:
      'Evocar nociones previas de color, luz y forma, asociando conceptos artísticos con pistas visuales antes de iniciar la producción.',
    difficulty: 'Básico',
    priorKnowledge: 'Colores primarios, figuras geométricas y vocabulario visual cotidiano.',
    digitalResources: ['Hoja interactiva integrada ARTEMISIA', 'Pizarra de garabatos 2D'],
    integratorTools: ['Wordwall', 'Genially'],
    studentRole: 'Explora libremente el trazo y clasifica conceptos base recibiendo retroalimentación formativa inmediata.',
    targetModule: 'cognitive',
  },
  {
    id: 'act-2',
    moment: '2. Exploración Hipermedia',
    activityTitle: 'Museo Virtual y Cápsula Sonora "El Claroscuro de Artemisia"',
    cognitiveProcess: 'Percepción analítica, comprensión auditiva y comparación',
    cognitiveDemand:
      'Extraer relaciones entre dirección de la luz, volumen y emoción en obras maestras del Barroco, Renacimiento y Postimpresionismo.',
    difficulty: 'Básico',
    priorKnowledge: 'Diferenciación básica entre claridad, oscuridad y gestos faciales.',
    digitalResources: ['Museo Vectorial Interactivo', 'Podcast narrado con puntos de chequeo', 'Google Arts & Culture'],
    integratorTools: ['Edpuzzle', 'Prezi', 'Teachy AI'],
    studentRole: 'Escucha activamente, detiene la cápsula para responder preguntas de inferencia y compara detalles pictóricos.',
    targetModule: 'museum',
  },
  {
    id: 'act-3',
    moment: '3. Experimentación Analítica',
    activityTitle: 'Laboratorio Sustractivo de Pigmentos (CMYK) y Dilución',
    cognitiveProcess: 'Razonamiento hipotético-deductivo y control de variables',
    cognitiveDemand:
      'Predecir el tono resultante al combinar proporciones de pigmento cian, magenta, amarillo y agua en distintos aglutinantes (acuarela, témpera, óleo).',
    difficulty: 'Intermedio',
    priorKnowledge: 'Noción intuitiva de mezcla de colores y transparencia.',
    digitalResources: ['Mezclador sustractivo en tiempo real', 'Simulación PhET Visión del Color'],
    integratorTools: ['Genially', 'PhET Interactive Simulations'],
    studentRole: 'Formula hipótesis cromáticas, manipula gotas y porcentaje de dilución y verifica el trazo resultante.',
    targetModule: 'painting',
  },
  {
    id: 'act-4',
    moment: '4. Síntesis Creativa y Espacial',
    activityTitle: 'Atelier de Dibujo 2D y Modelado Escultórico Paramétrico',
    cognitiveProcess: 'Pensamiento divergente, rotación mental y planificación ejecutiva',
    cognitiveDemand:
      'Descomponer personajes en volúmenes geométricos, decidir poses, texturas y accesorios, y ejecutar pasos secuenciales hasta el horneado cerámico.',
    difficulty: 'Intermedio',
    priorKnowledge: 'Reconocimiento de simetría, proporciones corporales simples y uso de capas/herramientas.',
    digitalResources: ['Atelier Canvas 2D con historial Deshacer/Rehacer', 'Modelador SVG Paramétrico'],
    integratorTools: ['Canva', 'Educaplay'],
    studentRole: 'Diseña, evalúa errores mediante deshacer/rehacer, transforma proporciones y exporta su creación.',
    targetModule: 'sculpture',
  },
  {
    id: 'act-5',
    moment: '5. Narrativa y Metacognición',
    activityTitle: 'Teatro de Sombras, Dramatización y Bitácora Metacognitiva',
    cognitiveProcess: 'Integración narrativa, flexibilidad cognitiva y metacognición',
    cognitiveDemand:
      'Articular iluminación escénica, desplazamiento espacial de títeres y diálogo dramático; posteriormente reflexionar sobre las estrategias mentales empleadas.',
    difficulty: 'Avanzado',
    priorKnowledge: 'Estructura narrativa básica (inicio, nudo, desenlace) y uso de controles de posición.',
    digitalResources: ['Escenario de Sombras Interactivo', 'Bitácora de Autorregulación ACT'],
    integratorTools: ['Genially', 'Prezi', 'Teachy AI'],
    studentRole: 'Orquesta una escena multimodal y documenta qué estrategias cognitivas facilitaron su aprendizaje.',
    targetModule: 'teatro',
  },
];

export const CURATED_DIGITAL_RESOURCES: CuratedResource[] = [
  {
    id: 'res-phet',
    title: 'Visión del Color (Simulación Interactiva)',
    platform: 'PhET · University of Colorado',
    format: 'Simulación',
    cognitiveFocus: 'Deducción causal y comparación entre mezcla aditiva de luz y sustractiva de pigmentos',
    difficulty: 'Intermedio',
    description: 'Simulador científico libre para experimentar cómo los filtros y haces de luz interactúan con la percepción humana.',
    actJustification:
      'Complementa el Laboratorio de Pigmentos de ARTEMISIA evitando confusiones conceptuales entre luz RGB y pintura física CMYK.',
    url: 'https://phet.colorado.edu/es/simulations/color-vision',
  },
  {
    id: 'res-google-arts',
    title: 'Colección Artemisia Gentileschi y el Barroco',
    platform: 'Google Arts & Culture',
    format: 'Colección Digital',
    cognitiveFocus: 'Atención al detalle visual y contextualización histórico-cultural',
    difficulty: 'Básico',
    description: 'Recorrido digital de alta resolución por lienzos barrocos para observar pinceladas, telas y contrastes de iluminación.',
    actJustification:
      'Amplía la Biblioteca de Artistas con fuentes museográficas auténticas que despiertan curiosidad e indagación guiada.',
    url: 'https://artsandculture.google.com/entity/artemisia-gentileschi/m026y2b',
  },
  {
    id: 'res-genially',
    title: 'Guía de Diseño Hipermedia e Infografías Interactivas',
    platform: 'Genially',
    format: 'Hipermedia',
    cognitiveFocus: 'Organización jerárquica de la información y navegación no lineal',
    difficulty: 'Intermedio',
    description: 'Entorno integrador para encapsular retos por estaciones, botones interactivos y rutas de escape educativo artístico.',
    actJustification:
      'Estructura el ambiente en capas de complejidad creciente para que el estudiante de 9-11 años no se sature de texto.',
    url: 'https://genially.com/es/',
  },
  {
    id: 'res-edpuzzle',
    title: 'Videoclips con Preguntas de Comprensión Integradas',
    platform: 'Edpuzzle',
    format: 'Video Interactivo',
    cognitiveFocus: 'Monitoreo de la comprensión y memoria de trabajo',
    difficulty: 'Básico',
    description: 'Permite insertar pausas reflexivas dentro de videos explicativos breves sobre teoría del color y modelado.',
    actJustification:
      'Transforma el visionado pasivo de un video en una tarea cognitiva activa con verificación inmediata de saberes.',
    url: 'https://edpuzzle.com/',
  },
  {
    id: 'res-educaplay',
    title: 'Actividades Lúdicas de Relación y Secuencia',
    platform: 'Educaplay / Wordwall',
    format: 'Juego Cognitivo',
    cognitiveFocus: 'Categorización, agilidad mental y consolidación de vocabulario plástico',
    difficulty: 'Básico',
    description: 'Crucigramas visuales, ruletas y juegos de emparejamiento reutilizables sobre técnicas pictóricas y herramientas.',
    actJustification:
      'Refuerza el recuerdo activo con baja carga cognitiva extrínseca y retroalimentación lúdica acorde a primaria.',
    url: 'https://es.educaplay.com/',
  },
  {
    id: 'res-teachy',
    title: 'Diseño de Secuencias y Rúbricas Diferenciadas',
    platform: 'Teachy AI / Canva Educación',
    format: 'Hipermedia',
    cognitiveFocus: 'Andamiaje adaptativo y expresión multimodal del aprendizaje',
    difficulty: 'Avanzado',
    description: 'Herramientas de apoyo docente y creación visual estudiantil para adaptar retos según ritmos y presentar portafolios.',
    actJustification:
      'Favorece la personalización de niveles de dificultad y la producción final de murales o afiches narrativos.',
    url: 'https://www.teachy.app/',
  },
];
