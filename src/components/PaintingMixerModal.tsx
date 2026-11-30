import React, { useState, useRef, useEffect } from 'react';
import { CloseSvg, TrashSvg, CheckSvg } from './SvgIcons';
import { DifficultyLevel, MediumType } from '../types';

interface Pigment {
  id: string;
  name: string;
  color: string;
  cmyk: [number, number, number, number]; // [c, m, y, k]
  density: number;
}

interface ColorChallenge {
  id: string;
  difficulty: DifficultyLevel;
  title: string;
  targetName: string;
  targetMedium: MediumType;
  minDilution: number;
  maxDilution: number;
  hypothesisQuestion: string;
  hypothesisOptions: { label: string; correct: boolean; hint: string }[];
  checkMatch: (r: number, g: number, b: number, medium: MediumType, dilution: number) => boolean;
}

const COLOR_CHALLENGES: ColorChallenge[] = [
  {
    id: 'ch-green',
    difficulty: 'Básico',
    title: 'Reto 1 · Verde Pradera en Témpera',
    targetName: 'Verde Pradera Fresca',
    targetMedium: 'Témpera',
    minDilution: 0,
    maxDilution: 35,
    hypothesisQuestion: 'Antes de mezclar, ¿qué pareja de pigmentos primarios produce el verde?',
    hypothesisOptions: [
      { label: 'Cian Primario + Amarillo Primario', correct: true, hint: '¡Buena hipótesis! Ahora gotea Cian y Amarillo en Témpera.' },
      { label: 'Magenta Primario + Amarillo Primario', correct: false, hint: 'Magenta + Amarillo forman naranja. Intenta con Cian + Amarillo.' },
      { label: 'Cian Primario + Magenta Primario', correct: false, hint: 'Cian + Magenta producen púrpura o azul violeta.' },
    ],
    checkMatch: (r, g, b, medium, dilution) =>
      medium === 'Témpera' && dilution <= 35 && r < 95 && g > 140 && b < 110,
  },
  {
    id: 'ch-orange',
    difficulty: 'Intermedio',
    title: 'Reto 2 · Naranja Mandarina en Acuarela (20%–50% agua)',
    targetName: 'Naranja Mandarina Vibrante',
    targetMedium: 'Acuarela',
    minDilution: 20,
    maxDilution: 50,
    hypothesisQuestion: 'Para lograr un naranja luminoso y traslúcido, ¿qué variable debes cuidar además de los pigmentos?',
    hypothesisOptions: [
      { label: 'Usar Magenta + Amarillo en Acuarela con 20% a 50% de agua', correct: true, hint: 'Exacto: controla el aglutinante Acuarela y el deslizador de agua.' },
      { label: 'Añadir Negro Marfil con 0% de agua', correct: false, hint: 'El negro oscurece la mezcla; necesitas transparencia con agua.' },
    ],
    checkMatch: (r, g, b, medium, dilution) =>
      medium === 'Acuarela' && dilution >= 20 && dilution <= 50 && r > 185 && g > 95 && g < 185 && b < 85,
  },
  {
    id: 'ch-purple',
    difficulty: 'Avanzado',
    title: 'Reto 3 · Púrpura Amatista en Óleo Espeso (≤15% trementina)',
    targetName: 'Púrpura Amatista',
    targetMedium: 'Óleo',
    minDilution: 0,
    maxDilution: 15,
    hypothesisQuestion: '¿Cómo lograr un tono púrpura profundo y espeso con técnica de empaste?',
    hypothesisOptions: [
      { label: 'Combinar Cian + Magenta en Óleo con poca trementina (0%–15%)', correct: true, hint: '¡Correcto! Menos diluyente mantiene el pigmento intenso y denso.' },
      { label: 'Combinar Amarillo + Ocre con 70% de dilución', correct: false, hint: 'Eso daría un tono tierra aguado. Prueba Cian + Magenta en Óleo.' },
    ],
    checkMatch: (r, g, b, medium, dilution) =>
      medium === 'Óleo' && dilution <= 15 && r > 110 && g < 90 && b > 130,
  },
];

const PALETTE_PIGMENTS: Pigment[] = [
  { id: 'cyan', name: 'Cian Primario', color: '#009fe3', cmyk: [100, 0, 0, 0], density: 1 },
  { id: 'magenta', name: 'Magenta Primario', color: '#e2007a', cmyk: [0, 100, 0, 0], density: 1 },
  { id: 'yellow', name: 'Amarillo Primario', color: '#ffed00', cmyk: [0, 0, 100, 0], density: 1 },
  { id: 'white', name: 'Blanco Titanio', color: '#ffffff', cmyk: [0, 0, 0, 0], density: 0.5 },
  { id: 'black', name: 'Negro Marfil', color: '#1a1a1a', cmyk: [40, 40, 40, 95], density: 1.5 },
  { id: 'ultramarine', name: 'Azul Ultramar', color: '#1e3a8a', cmyk: [90, 75, 0, 20], density: 1.2 },
  { id: 'ochre', name: 'Ocre Dorado', color: '#b45309', cmyk: [20, 65, 95, 25], density: 1 },
];

export const PaintingMixerModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCompleteMission?: () => void;
}> = ({ isOpen, onClose, onCompleteMission }) => {
  const [medium, setMedium] = useState<MediumType>('Acuarela');
  const [drops, setDrops] = useState<{ pigment: Pigment; count: number }[]>([]);
  const [waterDilution, setWaterDilution] = useState(20);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [hypothesisFeedback, setHypothesisFeedback] = useState<string | null>(null);
  const [solvedChallenges, setSolvedChallenges] = useState<string[]>([]);
  const testCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const totalDrops = drops.reduce((sum, d) => sum + d.count, 0);

  const calculateMixedColor = () => {
    if (totalDrops === 0) {
      return { r: 250, g: 250, b: 248, hex: '#fafaf8', name: 'Lienzo en Blanco' };
    }

    let avgC = 0;
    let avgM = 0;
    let avgY = 0;
    let avgK = 0;

    drops.forEach(({ pigment, count }) => {
      const weight = count / totalDrops;
      avgC += pigment.cmyk[0] * weight;
      avgM += pigment.cmyk[1] * weight;
      avgY += pigment.cmyk[2] * weight;
      avgK += pigment.cmyk[3] * weight;
    });

    const dilutionFactor = (100 - waterDilution) / 100;
    avgC *= dilutionFactor;
    avgM *= dilutionFactor;
    avgY *= dilutionFactor;
    avgK *= dilutionFactor;

    const c = Math.min(1, avgC / 100);
    const m = Math.min(1, avgM / 100);
    const y = Math.min(1, avgY / 100);
    const k = Math.min(1, avgK / 100);

    const r = Math.round(255 * (1 - c) * (1 - k));
    const g = Math.round(255 * (1 - m) * (1 - k));
    const b = Math.round(255 * (1 - y) * (1 - k));

    const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;

    let name = 'Tono Mezclado Personalizado';
    if (r > 200 && g > 200 && b > 200) name = 'Blanco Luminoso Aguado';
    else if (r > 180 && g < 80 && b < 80) name = 'Rojo Carmesí Intenso';
    else if (r > 200 && g > 120 && b < 60) name = 'Naranja Mandarina Vibrante';
    else if (r > 210 && g > 200 && b < 70) name = 'Amarillo Sol Radiante';
    else if (r < 95 && g > 140 && b < 110) name = 'Verde Pradera Fresca';
    else if (r < 60 && g > 180 && b > 180) name = 'Turquesa Caribeño';
    else if (r < 80 && g < 100 && b > 180) name = 'Azul Marino Profundo';
    else if (r > 110 && g < 90 && b > 130) name = 'Púrpura Amatista';
    else if (r > 100 && g > 60 && b < 50) name = 'Tierra Siena Tostada';
    else if (r < 60 && g < 60 && b < 60) name = 'Negro Carbón Prensado';

    return { r, g, b, hex, name };
  };

  const mixed = calculateMixedColor();
  const activeChallenge = COLOR_CHALLENGES[challengeIndex];
  const isCurrentSolved =
    totalDrops > 0 &&
    activeChallenge.checkMatch(mixed.r, mixed.g, mixed.b, medium, waterDilution);

  useEffect(() => {
    if (isCurrentSolved && !solvedChallenges.includes(activeChallenge.id)) {
      setSolvedChallenges((prev) => [...prev, activeChallenge.id]);
      onCompleteMission?.();
    }
  }, [isCurrentSolved, activeChallenge.id, solvedChallenges, onCompleteMission]);

  // Draw stroke test on paper strip
  useEffect(() => {
    if (!isOpen) return;
    const canvas = testCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#faf8f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (totalDrops === 0) {
      ctx.fillStyle = '#9ca3af';
      ctx.font = '14px Quicksand, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Añade gotas para ver la pincelada de prueba', canvas.width / 2, canvas.height / 2);
      return;
    }

    const opacity = medium === 'Acuarela' ? 0.65 : medium === 'Témpera' ? 0.95 : 0.88;
    ctx.save();
    ctx.globalAlpha = opacity;

    const grad = ctx.createLinearGradient(40, 30, canvas.width - 40, canvas.height - 30);
    grad.addColorStop(0, mixed.hex);
    grad.addColorStop(1, `${mixed.hex}dd`);

    ctx.strokeStyle = grad;
    ctx.lineWidth = medium === 'Óleo' ? 32 : medium === 'Témpera' ? 24 : 20;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(50, 45);
    ctx.bezierCurveTo(120, 20, 180, 70, 260, 45);
    ctx.bezierCurveTo(340, 20, 380, 65, 450, 40);
    ctx.stroke();

    if (medium === 'Óleo') {
      ctx.strokeStyle = '#ffffff40';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(60, 40);
      ctx.bezierCurveTo(125, 16, 180, 66, 260, 41);
      ctx.stroke();
    } else if (medium === 'Acuarela') {
      ctx.fillStyle = `${mixed.hex}40`;
      ctx.beginPath();
      ctx.arc(150, 45, 14, 0, Math.PI * 2);
      ctx.arc(320, 52, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }, [isOpen, mixed.hex, totalDrops, medium, waterDilution]);

  if (!isOpen) return null;

  const addDrop = (pigment: Pigment) => {
    setDrops((prev) => {
      const existing = prev.find((d) => d.pigment.id === pigment.id);
      if (existing) {
        return prev.map((d) =>
          d.pigment.id === pigment.id ? { ...d, count: d.count + 1 } : d
        );
      }
      return [...prev, { pigment, count: 1 }];
    });
  };

  const removeDrop = (id: string) => {
    setDrops((prev) =>
      prev
        .map((d) => (d.pigment.id === id ? { ...d, count: d.count - 1 } : d))
        .filter((d) => d.count > 0)
    );
  };

  const clearPalette = () => {
    setDrops([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-emerald-300 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 px-6 py-4 border-b border-teal-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md font-bold text-lg font-heading">
              P
            </span>
            <div>
              <h2 className="text-xl font-bold text-emerald-950 font-heading">
                Laboratorio de Técnicas de Pintura
              </h2>
              <p className="text-xs text-emerald-700">
                Mezclador sustractivo por hipótesis (Acuarela, Témpera y Óleo)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar mezclador"
            className="p-2 rounded-full hover:bg-emerald-100 text-emerald-900 transition-colors cursor-pointer"
          >
            <CloseSvg size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Progressive Color Mission + Hypothesis */}
          <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {COLOR_CHALLENGES.map((ch, idx) => {
                  const isDone = solvedChallenges.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setChallengeIndex(idx);
                        setHypothesisFeedback(null);
                      }}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer ${
                        challengeIndex === idx
                          ? 'bg-emerald-700 text-white'
                          : isDone
                          ? 'bg-emerald-200 text-emerald-950'
                          : 'bg-white text-stone-700 border border-emerald-200'
                      }`}
                    >
                      {isDone && <CheckSvg size={13} />}
                      <span>{ch.difficulty}</span>
                    </button>
                  );
                })}
              </div>

              <span
                className={`text-xs font-bold ${
                  isCurrentSolved ? 'text-emerald-800' : 'text-stone-600'
                }`}
              >
                {isCurrentSolved ? '¡Reto verificado con éxito!' : `Meta: ${activeChallenge.title}`}
              </span>
            </div>

            <div className="bg-white/90 p-3 rounded-xl border border-emerald-100 space-y-2">
              <p className="text-xs font-bold text-stone-800">
                Paso 1 · Formula tu hipótesis: {activeChallenge.hypothesisQuestion}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeChallenge.hypothesisOptions.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHypothesisFeedback(opt.hint)}
                    className="px-3 py-1.5 rounded-lg bg-stone-50 hover:bg-emerald-50 border border-stone-200 text-xs font-semibold text-stone-800 cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {hypothesisFeedback && (
                <p className="text-xs font-semibold text-emerald-900 pt-1">{hypothesisFeedback}</p>
              )}
            </div>
          </div>

          {/* Medium Selector */}
          <div className="bg-teal-50/60 p-4 rounded-2xl border border-teal-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-900 block mb-1">
                Paso 2 · Técnica & Aglutinante
              </span>
              <p className="text-xs text-teal-700">
                {medium === 'Acuarela' && 'Acuarela: Pigmento fino con goma arábiga y agua. Traslúcida y luminosa.'}
                {medium === 'Témpera' && 'Témpera (Gouache): Pigmento con aglutinante opaco. Gran poder cubriente y secado mate.'}
                {medium === 'Óleo' && 'Óleo: Pigmento con aceite de linaza. Viscoso, brillante y con textura en relieve.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {(['Acuarela', 'Témpera', 'Óleo'] as MediumType[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMedium(m)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer ${
                    medium === m
                      ? 'bg-teal-700 text-white shadow-md scale-105'
                      : 'bg-white text-teal-800 hover:bg-teal-100 border border-teal-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Mixing Arena */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left: Pigment Dispenser Tubes */}
            <div className="md:col-span-5 space-y-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Paso 3 · Tubos de Pigmento
                </span>
                <span className="text-[11px] text-stone-500 font-semibold">Toca para gotear</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {PALETTE_PIGMENTS.map((pigment) => (
                  <button
                    key={pigment.id}
                    type="button"
                    onClick={() => addDrop(pigment)}
                    className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-stone-200 hover:border-emerald-500 hover:shadow-md transition-all text-left group cursor-pointer"
                  >
                    <span
                      style={{ backgroundColor: pigment.color }}
                      className="w-5 h-5 rounded-full border border-black/20 shadow-inner group-hover:scale-110 transition-transform"
                    />
                    <span className="text-xs font-bold text-stone-800 leading-tight">
                      {pigment.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Dilution Slider */}
              <div className="pt-2 border-t border-stone-200 space-y-1">
                <div className="flex justify-between text-xs font-bold text-stone-700">
                  <span>{medium === 'Óleo' ? 'Dilución con Trementina:' : 'Dilución con Agua:'}</span>
                  <span className="tabular-nums">{waterDilution}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="80"
                  value={waterDilution}
                  onChange={(e) => setWaterDilution(Number(e.target.value))}
                  className="w-full accent-teal-600"
                />
              </div>
            </div>

            {/* Right: Mixing Dish */}
            <div className="md:col-span-7 flex flex-col items-center justify-center p-6 bg-amber-50/50 rounded-2xl border border-amber-200 relative">
              <div className="text-center mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900 block">
                  Plato de Mezcla Activa
                </span>
                <h3 className="text-lg font-bold text-stone-900 font-heading">
                  {mixed.name}
                </h3>
                <span className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest tabular-nums">
                  {mixed.hex} | RGB({mixed.r}, {mixed.g}, {mixed.b})
                </span>
              </div>

              <div
                style={{ backgroundColor: mixed.hex }}
                className="w-36 h-36 rounded-full border-8 border-stone-100 shadow-2xl flex items-center justify-center transition-colors duration-500 relative"
              >
                <div className="absolute inset-2 rounded-full border border-white/30 shadow-inner pointer-events-none" />
                {totalDrops === 0 ? (
                  <span className="text-xs font-bold text-stone-400 text-center px-4">
                    Añade gotas
                  </span>
                ) : (
                  <div className="bg-white/85 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-stone-800 shadow tabular-nums">
                    {totalDrops} {totalDrops === 1 ? 'Gota' : 'Gotas'}
                  </div>
                )}
              </div>

              {drops.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 justify-center max-w-sm">
                  {drops.map(({ pigment, count }) => (
                    <button
                      key={pigment.id}
                      type="button"
                      onClick={() => removeDrop(pigment.id)}
                      title="Clic para restar 1 gota"
                      className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-full border border-stone-200 text-xs font-bold shadow-sm hover:bg-rose-50 hover:border-rose-300 transition-colors cursor-pointer"
                    >
                      <span
                        style={{ backgroundColor: pigment.color }}
                        className="w-3 h-3 rounded-full border border-black/20"
                      />
                      <span>{pigment.name}: {count}</span>
                      <span className="text-rose-500 font-bold ml-1">×</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={clearPalette}
                    className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-xs font-bold hover:bg-rose-200 transition-colors cursor-pointer"
                  >
                    <TrashSvg size={13} />
                    Limpiar
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stroke Test Canvas Strip */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
              Prueba de Pincelada sobre Papel de Grano Fino
            </span>
            <div className="rounded-2xl border-2 border-stone-300 overflow-hidden shadow-inner">
              <canvas
                ref={testCanvasRef}
                width={500}
                height={90}
                className="w-full h-24 bg-[#faf8f5]"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-3 border-t border-stone-200 flex items-center justify-between">
          <span className="text-xs text-stone-500">
            Retos resueltos: {solvedChallenges.length} de 3 · Mezcla sustractiva real.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
          >
            Listo, Volver al Taller
          </button>
        </div>
      </div>
    </div>
  );
};
