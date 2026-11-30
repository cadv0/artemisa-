import React, { useState } from 'react';
import { SmilingStar, CloseSvg, CheckSvg } from './SvgIcons';
import { CreativeLevel } from '../types';

export const ACT_STATIONS: Omit<CreativeLevel, 'completed'>[] = [
  {
    level: 1,
    title: 'Estación 1 · Atención Selectiva y Trazo Libre',
    cognitiveProcess: 'Coordinación visomotora y atención al trazo',
    cognitiveDemand: 'Explorar trazos continuos identificando dirección, grosor y ritmo sin temor al error.',
    priorKnowledge: 'Control motor básico del ratón o tacto y noción de línea curva y recta.',
    difficulty: 'Básico',
    starColor: '#f87171',
    description: 'Activa la atención visual y la fluidez del trazo en el Atelier de Dibujo.',
    challenge: 'Completa el reto Básico del Atelier de Dibujo usando formas geométricas.',
    badge: 'Explorador del Trazo',
    targetModule: 'drawing',
  },
  {
    level: 2,
    title: 'Estación 2 · Memoria Semántica y Saberes Previos',
    cognitiveProcess: 'Recuperación de saberes previos y categorización',
    cognitiveDemand: 'Asociar conceptos plásticos (claroscuro, sfumato, mezcla) con su principio visual.',
    priorKnowledge: 'Vocabulario cotidiano sobre colores, luces y formas geométricas.',
    difficulty: 'Básico',
    starColor: '#fb923c',
    description: 'Conecta lo que ya sabes del mundo visual con las técnicas de los grandes talleres.',
    challenge: 'Completa los 4 emparejamientos en la Hoja Interactiva de Saberes Previos.',
    badge: 'Arquitecto de Saberes',
    targetModule: 'cognitive',
  },
  {
    level: 3,
    title: 'Estación 3 · Percepción Analítica e Indagación',
    cognitiveProcess: 'Percepción visual analítica y comprensión auditiva',
    cognitiveDemand: 'Observar cómo la luz dirige la mirada en el Museo Virtual y responder pausas de la cápsula sonora.',
    priorKnowledge: 'Diferenciación básica entre zonas iluminadas, sombras y expresiones.',
    difficulty: 'Básico',
    starColor: '#fde047',
    description: 'Descubre por qué Van Gogh, Da Vinci y Artemisia organizaban la luz y el color de forma intencional.',
    challenge: 'Responde el análisis visual en el Museo Virtual o supera el Podcast Interactivo.',
    badge: 'Observador Crítico',
    targetModule: 'museum',
  },
  {
    level: 4,
    title: 'Estación 4 · Razonamiento Causal e Hipótesis Cromática',
    cognitiveProcess: 'Razonamiento hipotético-deductivo y control de variables',
    cognitiveDemand: 'Formular una hipótesis y predecir el color resultante combinando Cian, Magenta, Amarillo y agua.',
    priorKnowledge: 'Identificación de colores primarios y noción intuitiva de mezcla.',
    difficulty: 'Intermedio',
    starColor: '#86efac',
    description: 'Formula hipótesis antes de gotear en el Laboratorio de Pintura y compara acuarela, témpera y óleo.',
    challenge: 'Supera cualquiera de los 3 retos cromáticos guiados en el Mezclador de Pintura.',
    badge: 'Alquimista del Color',
    targetModule: 'painting',
  },
  {
    level: 5,
    title: 'Estación 5 · Análisis de Luz y Claroscuro',
    cognitiveProcess: 'Razonamiento espacial de causa y efecto luminoso',
    cognitiveDemand: 'Inferir la proyección opuesta de la sombra según la posición de la fuente de luz.',
    priorKnowledge: 'Observación cotidiana de sombras bajo el sol o una lámpara.',
    difficulty: 'Intermedio',
    starColor: '#38bdf8',
    description: 'Domina los contrastes de luz lateral y penumbra inspirados en Artemisia Gentileschi.',
    challenge: 'Resuelve los 3 Retos de Análisis Visual y Espacial en el Laboratorio Cognitivo.',
    badge: 'Guardián de la Luz',
    targetModule: 'cognitive',
  },
  {
    level: 6,
    title: 'Estación 6 · Síntesis Espacial y Modelado 3D',
    cognitiveProcess: 'Planificación ejecutiva y descomposición geométrica',
    cognitiveDemand: 'Integrar cabeza, torso, postura y textura siguiendo la secuencia constructiva hasta la cocción.',
    priorKnowledge: 'Reconocimiento de volumen, simetría bilateral y proporciones corporales.',
    difficulty: 'Intermedio',
    starColor: '#c084fc',
    description: 'Planifica y moldea un personaje equilibrado en el Taller de Escultura antes de hornearlo.',
    challenge: 'Completa la secuencia de modelado y hornea tu escultura a 980 °C.',
    badge: 'Escultor Estratégico',
    targetModule: 'sculpture',
  },
  {
    level: 7,
    title: 'Estación 7 · Pensamiento Divergente y Narrativa Escénica',
    cognitiveProcess: 'Flexibilidad cognitiva y composición multimodal',
    cognitiveDemand: 'Coordinar iluminación atmosférica, posición de siluetas y diálogo propio en el Teatro de Sombras.',
    priorKnowledge: 'Estructura narrativa simple (inicio, conflicto y desenlace).',
    difficulty: 'Avanzado',
    starColor: '#f472b6',
    description: 'Transforma tus personajes plásticos en protagonistas de una historia iluminada.',
    challenge: 'Crea o adapta un diálogo en el Teatro de Sombras y escúchalo en escena.',
    badge: 'Narrador Multimodal',
    targetModule: 'teatro',
  },
  {
    level: 8,
    title: 'Estación 8 · Metacognición y Autorregulación',
    cognitiveProcess: 'Metacognición y evaluación de estrategias propias',
    cognitiveDemand: 'Explicar qué estrategia cognitiva funcionó mejor y cómo aplicarla a nuevos retos.',
    priorKnowledge: 'Experiencia previa en al menos dos estaciones del taller Artemisia.',
    difficulty: 'Avanzado',
    starColor: '#facc15',
    description: 'Cierra tu ciclo de aprendizaje reflexionando sobre cómo aprendiste a observar, deducir y crear.',
    challenge: 'Guarda tu propia reflexión en la Bitácora Metacognitiva.',
    badge: 'Maestro Metacognitivo',
    targetModule: 'cognitive',
  },
];

export const CreativeStarsProgress: React.FC<{
  completedLevels: number[];
  onToggleComplete: (level: number) => void;
  onLaunchModule?: (module: CreativeLevel['targetModule'], stationLevel: number) => void;
}> = ({ completedLevels, onToggleComplete, onLaunchModule }) => {
  const [selectedLevelNum, setSelectedLevelNum] = useState<number | null>(null);

  const selectedLevel = selectedLevelNum
    ? ACT_STATIONS.find((s) => s.level === selectedLevelNum) || null
    : null;

  const isSelectedCompleted = selectedLevel ? completedLevels.includes(selectedLevel.level) : false;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/80 p-4 md:p-5 relative">
      {/* Title & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">
          Ruta de Habilidades y Retos Cognitivos
        </h3>
        <span className="text-xs font-bold text-purple-800 tabular-nums">
          {completedLevels.length} de 8 estaciones superadas · Haz clic en cada estrella
        </span>
      </div>

      {/* Track & 8 Smiling Stars */}
      <div className="relative py-4 px-2">
        <div className="h-6 w-full rainbow-track-bg rounded-full shadow-inner opacity-90 relative" />

        <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-auto">
          {ACT_STATIONS.map((lvl) => {
            const isCompleted = completedLevels.includes(lvl.level);
            const expression =
              lvl.level === 2
                ? 'smile'
                : lvl.level === 5
                ? 'sparkle'
                : lvl.level === 7
                ? 'wide'
                : lvl.level === 8
                ? 'sparkle'
                : 'happy';

            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => setSelectedLevelNum(lvl.level)}
                title={`${lvl.title} (${lvl.difficulty})`}
                className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-700 rounded-full"
              >
                <div className="relative">
                  <SmilingStar
                    color={lvl.starColor}
                    outlineColor="#333333"
                    expression={expression}
                    size={46}
                    active={isCompleted}
                    className="transform transition-transform group-hover:scale-115"
                  />
                  {isCompleted && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-600 rounded-full flex items-center justify-center text-white text-[9px] shadow-sm font-bold border border-white">
                      ✓
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Level Details Modal */}
      {selectedLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/50 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-2 border-amber-300 p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <SmilingStar
                  color={selectedLevel.starColor}
                  outlineColor="#333333"
                  expression={selectedLevel.level === 8 ? 'sparkle' : 'happy'}
                  size={48}
                />
                <div>
                  <h3 className="text-lg font-bold text-stone-900 font-heading">
                    {selectedLevel.title}
                  </h3>
                  <p className="text-xs text-stone-600 font-semibold">
                    Dificultad: {selectedLevel.difficulty} · Insignia: {selectedLevel.badge}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLevelNum(null)}
                aria-label="Cerrar detalle de estación"
                className="p-1.5 rounded-full hover:bg-stone-100 text-stone-600 transition-colors cursor-pointer"
              >
                <CloseSvg size={20} />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <span className="font-bold text-stone-800 block">Habilidad que Entrenas</span>
                <p className="text-stone-700">{selectedLevel.cognitiveProcess}</p>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1">
                <span className="font-bold text-indigo-950 block">¿Qué debes lograr?</span>
                <p className="text-indigo-900 leading-relaxed">{selectedLevel.cognitiveDemand}</p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <span className="font-bold text-amber-950 block">Lo que ya sabes y Tu Reto</span>
                <p className="text-amber-900">
                  <strong>Base previa:</strong> {selectedLevel.priorKnowledge}
                </p>
                <p className="text-amber-950 font-semibold mt-1">
                  <strong>Reto:</strong> {selectedLevel.challenge}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => onToggleComplete(selectedLevel.level)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer ${
                  isSelectedCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-stone-100 text-stone-800 hover:bg-emerald-50 hover:text-emerald-700 border border-stone-300'
                }`}
              >
                <CheckSvg size={15} />
                <span>{isSelectedCompleted ? 'Estación Superada' : 'Marcar como Completada'}</span>
              </button>

              <div className="flex items-center gap-2">
                {onLaunchModule && selectedLevel.targetModule && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedLevel.targetModule;
                      const lvl = selectedLevel.level;
                      setSelectedLevelNum(null);
                      onLaunchModule(target, lvl);
                    }}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-sm cursor-pointer"
                  >
                    Ir a la Actividad
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedLevelNum(null)}
                  className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold shadow-sm cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
