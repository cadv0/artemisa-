import React, { useState, useEffect } from 'react';
import { CloseSvg, CheckSvg, AudioSvg, CognitiveBrainIcon } from './SvgIcons';
import { DifficultyLevel, MetacognitiveEntry } from '../types';

type LabTab = 'saberes' | 'podcast' | 'logica' | 'metacognicion';

interface MatchingPair {
  id: string;
  concept: string;
  definition: string;
  cognitiveProcess: string;
  hint: string;
}

const MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'claroscuro',
    concept: 'Claroscuro',
    definition: 'Contraste intencional entre luz directa y sombras profundas para crear sensación de volumen.',
    cognitiveProcess: 'Percepción visual y análisis de contraste',
    hint: 'Artemisia Gentileschi lo usaba como un foco teatral sobre sus personajes.',
  },
  {
    id: 'sustractiva',
    concept: 'Mezcla Sustractiva',
    definition: 'Unión física de pigmentos (cian, magenta, amarillo) que absorben luz y oscurecen el tono al sumarse.',
    cognitiveProcess: 'Razonamiento causal e inferencia',
    hint: 'Ocurre en acuarela, témpera y óleo cuando goteas dos colores en el plato.',
  },
  {
    id: 'sfumato',
    concept: 'Sfumato',
    definition: 'Difuminado suave de contornos sin líneas duras para dar naturalidad y atmósfera.',
    cognitiveProcess: 'Atención sostenida al detalle sutil',
    hint: 'Leonardo da Vinci lo aplicó en las comisuras de la sonrisa de La Gioconda.',
  },
  {
    id: 'proporcion',
    concept: 'Descomposición Geométrica',
    definition: 'Simplificar una figura compleja en esferas, cilindros o cubos antes de dibujarla o modelarla.',
    cognitiveProcess: 'Síntesis espacial y planificación ejecutiva',
    hint: 'Es el primer paso para construir una escultura de arcilla equilibrada.',
  },
];

interface LogicChallenge {
  id: string;
  difficulty: DifficultyLevel;
  cognitiveProcess: string;
  prompt: string;
  visualType: 'color' | 'shadow' | 'geometry';
  options: { id: string; label: string; isCorrect: boolean; feedback: string }[];
}

const LOGIC_CHALLENGES: LogicChallenge[] = [
  {
    id: 'c1',
    difficulty: 'Básico',
    cognitiveProcess: 'Inferencia cromática (Memoria de trabajo)',
    prompt:
      'Si en tu plato de témpera mezclas igual cantidad de Cian Primario y Amarillo Primario, y añades 10% de agua, ¿qué familia de color obtendrás?',
    visualType: 'color',
    options: [
      { id: 'a', label: 'Naranja mandarina cálido', isCorrect: false, feedback: 'El naranja nace al combinar magenta/rojo con amarillo, no con cian.' },
      { id: 'b', label: 'Verde pradera luminoso', isCorrect: true, feedback: 'Exacto: en mezcla sustractiva, cian + amarillo producen la gama de los verdes.' },
      { id: 'c', label: 'Violeta amatista profundo', isCorrect: false, feedback: 'El violeta surge al mezclar cian con magenta.' },
    ],
  },
  {
    id: 'c2',
    difficulty: 'Intermedio',
    cognitiveProcess: 'Análisis direccional de luz y sombra (Atención espacial)',
    prompt:
      'Observa la esfera en el escenario: la ventana iluminada está a la IZQUIERDA. ¿Hacia qué lado debe proyectarse la sombra sobre la mesa?',
    visualType: 'shadow',
    options: [
      { id: 'a', label: 'Hacia la izquierda, debajo de la ventana', isCorrect: false, feedback: 'La luz entra por la izquierda; la cara opuesta es la que queda bloqueada.' },
      { id: 'b', label: 'Exactamente centrada debajo sin inclinación', isCorrect: false, feedback: 'Una sombra centrada ocurre únicamente cuando la luz cae vertical desde el techo.' },
      { id: 'c', label: 'Hacia la derecha, en dirección opuesta al foco de luz', isCorrect: true, feedback: 'Correcto: el cuerpo opaco bloquea los rayos de luz y proyecta su sombra hacia el lado contrario.' },
    ],
  },
  {
    id: 'c3',
    difficulty: 'Avanzado',
    cognitiveProcess: 'Planificación ejecutiva y síntesis estructural 3D',
    prompt:
      'Para modelar un personaje de arcilla con brazos abiertos sin que se quiebre antes de entrar al horno, ¿cuál es la secuencia lógica más segura?',
    visualType: 'geometry',
    options: [
      { id: 'a', label: 'Hornear primero los brazos sueltos y pegarlos al final con agua', isCorrect: false, feedback: 'La arcilla ya cocida no se adhiere con agua a piezas nuevas.' },
      { id: 'b', label: 'Construir el torso estable, unir los brazos con ranuras y humedad (barbotina), y luego hornear', isCorrect: true, feedback: 'Excelente planificación: primero la estructura base, luego unión firme en crudo y finalmente cocción.' },
      { id: 'c', label: 'Pintar con acuarela la arcilla cruda y después formar la cabeza', isCorrect: false, feedback: 'La forma y estructura van antes del acabado superficial.' },
    ],
  },
];

const PODCAST_SEGMENTS = [
  {
    title: 'Capítulo 1 · El Taller de Orazio y los Pigmentos',
    text: 'En la Roma de 1605, una niña llamada Artemisia Gentileschi aprendió a moler minerales y aceites antes de tomar su primer pincel. Descubrir cómo nacía cada color entrenaba su paciencia y su atención visual.',
    question: 'Según el relato, ¿qué habilidad cognitiva entrenaba Artemisia al preparar sus propios pigmentos?',
    choices: [
      { label: 'Atención visual y comprensión de la materia', correct: true },
      { label: 'Memorizar precios de marcos dorados', correct: false },
    ],
  },
  {
    title: 'Capítulo 2 · La Luz como Narradora de Historias',
    text: 'Artemisia descubrió que iluminar solo un lado del rostro dejaba el resto en penumbra dramática. A esto lo llamaron claroscuro: la luz decide qué parte de la historia mira primero tu cerebro.',
    question: '¿Para qué sirve el claroscuro en una composición visual?',
    choices: [
      { label: 'Para dirigir la atención del espectador y dar volumen real', correct: true },
      { label: 'Para eliminar todas las sombras del lienzo', correct: false },
    ],
  },
];

const METACOG_KEY = 'artemisia_metacog_entries_v1';

export const CognitiveLabModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LabTab;
  onCompleteStation?: (stationLevel: number) => void;
}> = ({ isOpen, onClose, initialTab = 'saberes', onCompleteStation }) => {
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);

  // Tab 1: Matching prior knowledge
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchFeedback, setMatchFeedback] = useState<string>(
    'Selecciona un concepto de la izquierda y luego haz clic en su explicación correspondiente.'
  );
  const [showHintId, setShowHintId] = useState<string | null>(null);

  // Tab 2: Podcast speech synthesis
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [speechRate, setSpeechRate] = useState(1);
  const [podcastAnswers, setPodcastAnswers] = useState<Record<number, boolean | null>>({});

  // Tab 3: Logic & Visual Analysis
  const [logicAnswers, setLogicAnswers] = useState<Record<string, string>>({});

  // Tab 4: Metacognitive journal
  const [entries, setEntries] = useState<MetacognitiveEntry[]>(() => {
    try {
      const saved = localStorage.getItem(METACOG_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'seed-1',
        station: 'Laboratorio de Pigmentos',
        strategyUsed: 'Formular una hipótesis antes de gotear',
        insight: 'Me di cuenta de que añadir más agua vuelve más luminosa la acuarela sin cambiar el tono base.',
        createdAt: 'Ejemplo inicial',
      },
    ];
  });
  const [stationInput, setStationInput] = useState('Hoja de Saberes Previos');
  const [strategyInput, setStrategyInput] = useState('Comparar pistas visuales antes de responder');
  const [insightInput, setInsightInput] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!isOpen && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const shuffledDefinitions = [
    MATCHING_PAIRS[1],
    MATCHING_PAIRS[3],
    MATCHING_PAIRS[0],
    MATCHING_PAIRS[2],
  ];

  const handleDefinitionClick = (defId: string) => {
    if (!selectedConceptId) {
      setMatchFeedback('Primero selecciona un concepto de la columna izquierda.');
      return;
    }
    if (matchedIds.includes(defId)) return;

    if (selectedConceptId === defId) {
      const pair = MATCHING_PAIRS.find((p) => p.id === defId)!;
      const nextMatched = [...matchedIds, defId];
      setMatchedIds(nextMatched);
      setSelectedConceptId(null);
      setMatchFeedback(`¡Correcto! "${pair.concept}" fortalece: ${pair.cognitiveProcess}.`);
      if (nextMatched.length === MATCHING_PAIRS.length) {
        onCompleteStation?.(2);
      }
    } else {
      const pair = MATCHING_PAIRS.find((p) => p.id === selectedConceptId)!;
      setMatchFeedback(`Aún no coincide. Pista para "${pair.concept}": ${pair.hint}`);
    }
  };

  const togglePodcastAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setMatchFeedback('Tu navegador no soporta síntesis de voz; puedes leer la cápsula en pantalla.');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${PODCAST_SEGMENTS[segmentIndex].title}. ${PODCAST_SEGMENTS[segmentIndex].text}`
    );
    utterance.lang = 'es-ES';
    utterance.rate = speechRate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const saveMetacogEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!insightInput.trim()) return;
    const newEntry: MetacognitiveEntry = {
      id: `meta-${Date.now()}`,
      station: stationInput,
      strategyUsed: strategyInput,
      insight: insightInput.trim(),
      createdAt: new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'short' }),
    };
    const next = [newEntry, ...entries];
    setEntries(next);
    setInsightInput('');
    onCompleteStation?.(8);
    try {
      localStorage.setItem(METACOG_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border-2 border-indigo-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-teal-50 px-6 py-4 border-b border-indigo-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <CognitiveBrainIcon size={24} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-indigo-950 font-heading">
                Laboratorio Cognitivo ACT · Actividades Integradas
              </h2>
              <p className="text-xs text-indigo-800">
                Grado 4° y 5° (9–11 años) · Saberes previos, cápsula sonora, inferencia visual y metacognición
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar laboratorio cognitivo"
            className="p-2 rounded-full hover:bg-indigo-100 text-indigo-900 transition-colors cursor-pointer"
          >
            <CloseSvg size={22} />
          </button>
        </div>

        {/* Interactive Tabs */}
        <div className="bg-stone-50 px-6 py-2.5 border-b border-stone-200 flex flex-wrap items-center gap-2">
          {[
            { id: 'saberes', label: '1. Hoja de Saberes Previos' },
            { id: 'podcast', label: '2. Podcast Interactivo' },
            { id: 'logica', label: '3. Retos de Análisis Visual' },
            { id: 'metacognicion', label: '4. Bitácora Metacognitiva' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as LabTab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-indigo-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: SABERES PREVIOS */}
          {activeTab === 'saberes' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200">
                <div>
                  <h3 className="text-base font-bold text-stone-900 font-heading">
                    Actividad ACT 1: Activación de Saberes Previos y Memoria Semántica
                  </h3>
                  <p className="text-xs text-stone-600 mt-0.5">
                    Proceso cognitivo: Atención selectiva y asociación conceptual · Dificultad: Básico ({matchedIds.length}/4 completados)
                  </p>
                </div>
                {matchedIds.length === MATCHING_PAIRS.length && (
                  <button
                    type="button"
                    onClick={() => {
                      setMatchedIds([]);
                      setSelectedConceptId(null);
                      setMatchFeedback('¡Reiniciado! Vuelve a emparejar cada concepto con su definición.');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                  >
                    Reiniciar Hoja
                  </button>
                )}
              </div>

              {/* Feedback Callout */}
              <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-950">
                {matchFeedback}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: Concepts */}
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-stone-600 block">
                    Paso A · Elige un concepto plástico:
                  </span>
                  {MATCHING_PAIRS.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isSelected = selectedConceptId === pair.id;
                    return (
                      <div key={pair.id} className="space-y-1">
                        <button
                          type="button"
                          disabled={isMatched}
                          onClick={() => setSelectedConceptId(pair.id)}
                          className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer ${
                            isMatched
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : isSelected
                              ? 'bg-indigo-600 border-indigo-700 text-white shadow-md'
                              : 'bg-white border-stone-200 hover:border-indigo-300 text-stone-900'
                          }`}
                        >
                          <div>
                            <span className="font-bold text-sm block">{pair.concept}</span>
                            <span className={`text-[11px] ${isSelected ? 'text-indigo-100' : 'text-stone-500'}`}>
                              {pair.cognitiveProcess}
                            </span>
                          </div>
                          {isMatched && <CheckSvg size={18} className="text-emerald-700 shrink-0" />}
                        </button>
                        {!isMatched && (
                          <button
                            type="button"
                            onClick={() => setShowHintId(showHintId === pair.id ? null : pair.id)}
                            className="text-[11px] font-semibold text-indigo-700 hover:underline px-2 cursor-pointer"
                          >
                            {showHintId === pair.id ? `Ocultar pista · ${pair.hint}` : 'Ver pista cognitiva'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Right: Definitions */}
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-stone-600 block">
                    Paso B · Conéctalo con su significado:
                  </span>
                  {shuffledDefinitions.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleDefinitionClick(pair.id)}
                        className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-stone-50 border-stone-200 hover:border-indigo-400 hover:bg-white text-stone-800'
                        }`}
                      >
                        <p className="text-xs font-medium leading-relaxed">{pair.definition}</p>
                        {isMatched && (
                          <span className="text-[11px] font-bold text-emerald-700 block mt-1.5">
                            Emparejado con: {pair.concept}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PODCAST INTERACTIVO */}
          {activeTab === 'podcast' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200">
                <div>
                  <h3 className="text-base font-bold text-stone-900 font-heading">
                    Actividad ACT 2: Cápsula Sonora y Puntos de Chequeo (Estilo Edpuzzle / Podcast)
                  </h3>
                  <p className="text-xs text-stone-600 mt-0.5">
                    Proceso cognitivo: Comprensión auditiva, atención sostenida e inferencia · Dificultad: Básico
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {PODCAST_SEGMENTS.map((seg, idx) => (
                    <button
                      key={seg.title}
                      type="button"
                      onClick={() => {
                        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                        setIsSpeaking(false);
                        setSegmentIndex(idx);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                        segmentIndex === idx
                          ? 'bg-purple-600 text-white'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      Episodio {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Audio Player Card */}
                <div className="lg:col-span-7 bg-stone-900 text-white rounded-3xl p-6 space-y-4 shadow-lg">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-teal-300">
                      Cápsula Narrativa · Español
                    </span>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-stone-400">Velocidad:</span>
                      {[0.9, 1, 1.15].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setSpeechRate(r)}
                          className={`px-2 py-0.5 rounded-md font-mono text-xs cursor-pointer ${
                            speechRate === r ? 'bg-teal-500 text-stone-950 font-bold' : 'bg-stone-800 text-stone-300'
                          }`}
                        >
                          {r}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <h4 className="text-lg font-bold font-heading text-amber-200">
                    {PODCAST_SEGMENTS[segmentIndex].title}
                  </h4>

                  <p className="text-sm text-stone-200 leading-relaxed bg-stone-800/80 p-4 rounded-2xl border border-stone-700">
                    {PODCAST_SEGMENTS[segmentIndex].text}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={togglePodcastAudio}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-stone-950 font-bold text-xs transition-colors cursor-pointer"
                    >
                      <AudioSvg size={18} />
                      <span>{isSpeaking ? 'Detener Narración' : 'Escuchar Cápsula de Audio'}</span>
                    </button>
                    <span className="text-xs text-stone-400">
                      {isSpeaking ? 'Reproduciendo voz...' : 'Listo para reproducir'}
                    </span>
                  </div>
                </div>

                {/* Comprehension Checkpoint */}
                <div className="lg:col-span-5 bg-amber-50/70 rounded-3xl p-5 border border-amber-200 space-y-4">
                  <span className="text-xs font-bold text-amber-900 block">
                    Pausa Activa de Comprensión
                  </span>
                  <p className="text-sm font-bold text-stone-900">
                    {PODCAST_SEGMENTS[segmentIndex].question}
                  </p>
                  <div className="space-y-2">
                    {PODCAST_SEGMENTS[segmentIndex].choices.map((ch, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setPodcastAnswers((prev) => ({ ...prev, [segmentIndex]: ch.correct }));
                          if (ch.correct) onCompleteStation?.(3);
                        }}
                        className="w-full text-left p-3 rounded-xl bg-white border border-amber-200 hover:border-amber-500 text-xs font-semibold text-stone-800 transition-all cursor-pointer"
                      >
                        {ch.label}
                      </button>
                    ))}
                  </div>

                  {podcastAnswers[segmentIndex] !== undefined && podcastAnswers[segmentIndex] !== null && (
                    <div
                      className={`p-3 rounded-xl text-xs font-bold ${
                        podcastAnswers[segmentIndex]
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-rose-100 text-rose-900 border border-rose-300'
                      }`}
                    >
                      {podcastAnswers[segmentIndex]
                        ? '¡Comprensión lograda! Identificaste el proceso cognitivo clave de la narración.'
                        : 'Escucha o relee la cápsula: piensa en cómo la observación y la luz guían la mente.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: RETOS DE ANÁLISIS VISUAL */}
          {activeTab === 'logica' && (
            <div className="space-y-5">
              <div className="pb-3 border-b border-stone-200">
                <h3 className="text-base font-bold text-stone-900 font-heading">
                  Actividad ACT 3: Desafíos Progresivos de Razonamiento Visual y Espacial
                </h3>
                <p className="text-xs text-stone-600 mt-0.5">
                  Escalamiento progresivo de dificultad según ACT: Nivel Básico → Intermedio → Avanzado
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {LOGIC_CHALLENGES.map((challenge) => {
                  const chosenId = logicAnswers[challenge.id];
                  const chosenOption = challenge.options.find((o) => o.id === chosenId);

                  return (
                    <div
                      key={challenge.id}
                      className="bg-stone-50 rounded-2xl border border-stone-200 p-4 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="text-xs text-stone-500 font-medium">
                          <span>Nivel {challenge.difficulty}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{challenge.cognitiveProcess}</span>
                        </div>

                        {/* Interactive SVG Diagram per challenge */}
                        <div className="bg-white rounded-xl border border-stone-200 p-3 flex items-center justify-center h-28">
                          {challenge.visualType === 'color' && (
                            <svg viewBox="0 0 180 70" className="w-44 h-16">
                              <circle cx="50" cy="35" r="22" fill="#009fe3" opacity="0.85" />
                              <text x="82" y="40" fontSize="16" fontWeight="bold" fill="#334155">+</text>
                              <circle cx="115" cy="35" r="22" fill="#ffed00" opacity="0.85" />
                              <text x="145" y="40" fontSize="16" fontWeight="bold" fill="#334155">= ?</text>
                            </svg>
                          )}
                          {challenge.visualType === 'shadow' && (
                            <svg viewBox="0 0 180 70" className="w-44 h-16">
                              <rect x="8" y="10" width="10" height="45" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
                              <line x1="20" y1="22" x2="55" y2="30" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
                              <line x1="20" y1="35" x2="55" y2="35" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
                              <circle cx="85" cy="38" r="18" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
                              <path d="M85 20 A18 18 0 0 1 85 56 Z" fill="#64748b" opacity="0.45" />
                              <text x="115" y="42" fontSize="11" fontWeight="bold" fill="#475569">¿Sombra?</text>
                            </svg>
                          )}
                          {challenge.visualType === 'geometry' && (
                            <svg viewBox="0 0 180 70" className="w-44 h-16">
                              <circle cx="50" cy="22" r="12" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
                              <rect x="38" y="36" width="24" height="26" rx="5" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
                              <text x="76" y="40" fontSize="14" fontWeight="bold" fill="#334155">→</text>
                              <path d="M110 52 C110 25 145 25 145 52 Z" fill="#ea580c" opacity="0.85" />
                              <text x="112" y="64" fontSize="9" fontWeight="bold" fill="#7c2d12">Horno 980°C</text>
                            </svg>
                          )}
                        </div>

                        <p className="text-xs font-bold text-stone-900 leading-relaxed">
                          {challenge.prompt}
                        </p>

                        <div className="space-y-1.5">
                          {challenge.options.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                const nextAns = { ...logicAnswers, [challenge.id]: opt.id };
                                setLogicAnswers(nextAns);
                                const allCorrect = LOGIC_CHALLENGES.every((c) => {
                                  const selected = nextAns[c.id];
                                  return c.options.find((o) => o.id === selected)?.isCorrect;
                                });
                                if (allCorrect) onCompleteStation?.(5);
                              }}
                              className={`w-full text-left p-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                                chosenId === opt.id
                                  ? opt.isCorrect
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                                    : 'bg-rose-50 border-rose-400 text-rose-950'
                                  : 'bg-white border-stone-200 hover:border-indigo-300 text-stone-700'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {chosenOption && (
                        <div
                          className={`p-2.5 rounded-xl text-[11px] font-semibold ${
                            chosenOption.isCorrect
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {chosenOption.feedback}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: BITÁCORA METACOGNITIVA */}
          {activeTab === 'metacognicion' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={saveMetacogEntry}
                className="lg:col-span-5 bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4"
              >
                <div>
                  <h3 className="text-base font-bold text-stone-900 font-heading">
                    Diario Metacognitivo (Autorregulación)
                  </h3>
                  <p className="text-xs text-stone-600 mt-1">
                    Reflexiona sobre cómo pensaste y qué estrategia mental te ayudó a resolver una actividad del taller.
                  </p>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">
                    Estación o Taller realizado
                  </label>
                  <select
                    value={stationInput}
                    onChange={(e) => setStationInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-800"
                  >
                    <option>Hoja de Saberes Previos</option>
                    <option>Laboratorio de Pigmentos</option>
                    <option>Atelier de Dibujo Creativo</option>
                    <option>Taller de Escultura Paramétrica</option>
                    <option>Museo Virtual y Cápsula Sonora</option>
                    <option>Teatro de Sombras</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">
                    Estrategia cognitiva que utilicé
                  </label>
                  <select
                    value={strategyInput}
                    onChange={(e) => setStrategyInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-800"
                  >
                    <option>Comparar pistas visuales antes de responder</option>
                    <option>Formular una hipótesis y probarla paso a paso</option>
                    <option>Dividir la figura en formas geométricas simples</option>
                    <option>Revisar mis errores con Deshacer y volver a intentar</option>
                    <option>Relacionar la obra con una historia o emoción</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">
                    ¿Qué descubrí sobre mi forma de aprender?
                  </label>
                  <textarea
                    rows={3}
                    value={insightInput}
                    onChange={(e) => setInsightInput(e.target.value)}
                    placeholder="Ej: Al observar hacia dónde apuntaba la luz, pude decidir dónde dibujar la sombra..."
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  Guardar Reflexión en mi Bitácora
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h4 className="text-sm font-bold text-stone-800 font-heading">
                  Registros de Aprendizaje ({entries.length})
                </h4>
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {entries.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-white border border-stone-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs text-stone-500">
                        <span className="font-bold text-indigo-800">{item.station}</span>
                        <span>{item.createdAt}</span>
                      </div>
                      <p className="text-xs font-semibold text-teal-800">
                        Estrategia: {item.strategyUsed}
                      </p>
                      <p className="text-xs text-stone-700 leading-relaxed">{item.insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-3 border-t border-stone-200 flex items-center justify-between">
          <span className="text-xs text-stone-600">
            Ambiente diseñado bajo criterios de Análisis Cognitivo de Tareas (ACT).
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer"
          >
            Volver al Taller
          </button>
        </div>
      </div>
    </div>
  );
};
