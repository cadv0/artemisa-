import React, { useState } from 'react';
import { CloseSvg } from './SvgIcons';

interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  period: string;
  description: string;
  pedagogicalTip: string;
  observationQuestion: string;
  observationOptions: { label: string; correct: boolean; feedback: string }[];
  svgRender: React.ReactNode;
}

export const MuseumModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCompleteMission?: () => void;
}> = ({
  isOpen,
  onClose,
  onCompleteMission,
}) => {
  const [selectedArtIndex, setSelectedArtIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  if (!isOpen) return null;

  const artworks: Artwork[] = [
    {
      id: 'starry-night',
      title: 'La Noche Estrellada',
      artist: 'Vincent van Gogh',
      year: '1889',
      period: 'Postimpresionismo',
      description:
        'Cielo nocturno en espiral con pinceladas rítmicas y empastadas que expresan el movimiento cósmico y la emoción interior del artista.',
      pedagogicalTip:
        'Fíjate cómo los remolinos de luz conectan el ciprés terrenal con la luna luminosa. El color no imita la realidad, ¡transmite sentimientos!',
      observationQuestion: '¿Qué sensación genera el movimiento en espiral del cielo nocturno?',
      observationOptions: [
        { label: 'Energía cósmica y emoción en movimiento', correct: true, feedback: '¡Exacto! Las líneas curvas rítmicas comunican dinamismo y sentimiento.' },
        { label: 'Quietud totalmente inmóvil y sin aire', correct: false, feedback: 'Observa las curvas repetidas: guían tu ojo como olas de viento.' },
      ],
      svgRender: (
        <svg viewBox="0 0 320 200" className="w-full h-full rounded-xl">
          {/* Deep night background */}
          <rect width="320" height="200" fill="#0f172a" />
          {/* Rolling hills */}
          <path d="M0 160 Q100 130 200 165 T320 150 L320 200 L0 200 Z" fill="#1e293b" />
          <path d="M0 175 Q150 155 320 170 L320 200 L0 200 Z" fill="#022c22" />
          {/* Swirling sky vortex in SVG */}
          <g stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8">
            <path d="M30 60 C80 30 140 100 200 50 C260 20 290 80 310 60" />
            <path d="M50 80 C100 45 150 110 220 70 C270 45 300 90 320 80" stroke="#818cf8" strokeWidth="3" />
            <path d="M20 40 C70 15 130 80 180 40 C230 15 280 60 300 40" stroke="#fef08a" strokeWidth="2.5" />
          </g>
          {/* Radiant Moon */}
          <circle cx="280" cy="40" r="24" fill="#fef08a" opacity="0.3" />
          <circle cx="280" cy="40" r="16" fill="#fde047" />
          <circle cx="284" cy="38" r="13" fill="#0f172a" />
          {/* Bright stars */}
          {[
            { cx: 50, cy: 35, r: 6 },
            { cx: 110, cy: 75, r: 8 },
            { cx: 160, cy: 30, r: 5 },
            { cx: 230, cy: 70, r: 7 },
          ].map((s, idx) => (
            <g key={idx}>
              <circle cx={s.cx} cy={s.cy} r={s.r * 2.5} fill="#fef08a" opacity="0.25" />
              <circle cx={s.cx} cy={s.cy} r={s.r} fill="#fef08a" />
              <circle cx={s.cx} cy={s.cy} r={s.r * 0.4} fill="#ffffff" />
            </g>
          ))}
          {/* Foreground Cypress Tree */}
          <path
            d="M35 200 C30 150 20 100 40 50 C45 100 65 140 55 200 Z"
            fill="#064e3b"
            stroke="#022c22"
            strokeWidth="2"
          />
          <path
            d="M45 200 C40 160 35 120 48 80 C52 120 60 160 55 200 Z"
            fill="#047857"
            opacity="0.6"
          />
        </svg>
      ),
    },
    {
      id: 'artemisia-allegory',
      title: 'Autorretrato como Alegoría de la Pintura',
      artist: 'Artemisia Gentileschi',
      year: '1638',
      period: 'Barroco Italiano',
      description:
        'Artemisia se retrata no solo como pintora, sino como la personificación misma del Arte: vestida de verde oliva, con cadena de oro y el pincel en plena acción.',
      pedagogicalTip:
        'Observa el contraste dramático de luz y sombra (claroscuro). Artemisia muestra el esfuerzo físico y la pasión intelectual que requiere crear una obra maestra.',
      observationQuestion: '¿Dónde concentra Artemisia el haz de luz principal en la pintura?',
      observationOptions: [
        { label: 'Sobre su rostro y su mano en acción con el pincel', correct: true, feedback: '¡Muy bien! El claroscuro dirige tu atención hacia la mente y la mano creadora.' },
        { label: 'Solo en el rincón inferior oscuro', correct: false, feedback: 'Fíjate en la diagonal luminosa que cae sobre su rostro y brazo.' },
      ],
      svgRender: (
        <svg viewBox="0 0 320 200" className="w-full h-full rounded-xl">
          <rect width="320" height="200" fill="#1c1917" />
          {/* Canvas on easel in angle */}
          <polygon points="20,180 80,40 130,45 70,185" fill="#e7e5e4" stroke="#78716c" strokeWidth="2" />
          {/* Artemisia figure */}
          <g transform="translate(110, 20)">
            {/* Dramatic light beam */}
            <polygon points="50,0 160,0 200,180 70,180" fill="#fef3c7" opacity="0.08" />
            {/* Dark green robe */}
            <path d="M40 90 C30 120 20 170 30 180 C50 185 140 185 150 180 C160 150 130 100 110 90 Z" fill="#14532d" />
            {/* Gold necklace */}
            <path d="M70 85 Q85 105 100 85" stroke="#facc15" strokeWidth="2.5" fill="none" />
            {/* Head and dynamic focus */}
            <ellipse cx="85" cy="55" rx="22" ry="26" fill="#fed7aa" />
            {/* Expressive dark hair */}
            <path d="M63 50 C60 25 105 25 107 50 C100 35 70 35 63 50 Z" fill="#292524" />
            {/* Concentrated profile */}
            <circle cx="76" cy="54" r="2.5" fill="#451a03" />
            <path d="M72 65 Q78 68 84 65" stroke="#7f1d1d" strokeWidth="1.5" fill="none" />
            {/* Arm reaching out to paint */}
            <path d="M50 95 C30 90 0 75 -20 70" stroke="#fed7aa" strokeWidth="10" strokeLinecap="round" />
            {/* Fine brush in hand */}
            <line x1="-20" y1="70" x2="-45" y2="60" stroke="#b45309" strokeWidth="2" />
            <polygon points="-45,60 -52,58 -48,63" fill="#e11d48" />
          </g>
        </svg>
      ),
    },
    {
      id: 'mona-lisa',
      title: 'La Gioconda (Mona Lisa)',
      artist: 'Leonardo da Vinci',
      year: '1503',
      period: 'Renacimiento',
      description:
        'Célebre por el sutil sfumato (difuminado sin líneas bruscas) y su enigmática sonrisa que parece cambiar según la mirada del espectador.',
      pedagogicalTip:
        'Leonardo difuminó las comisuras de los labios y los bordes de los ojos con capas casi invisibles de óleo para crear la ilusión de respiración y vida.',
      observationQuestion: '¿Qué efecto visual logra la técnica del sfumato en el rostro?',
      observationOptions: [
        { label: 'Transiciones suaves sin líneas duras de contorno', correct: true, feedback: 'Correcto: el difuminado suave hace que la expresión parezca viva.' },
        { label: 'Contornos gruesos y negros como caricatura', correct: false, feedback: 'Al contrario, Leonardo evitaba las líneas rígidas.' },
      ],
      svgRender: (
        <svg viewBox="0 0 320 200" className="w-full h-full rounded-xl">
          <rect width="320" height="200" fill="#292524" />
          {/* Renaissance landscape background */}
          <path d="M0 110 Q80 80 160 100 T320 95 L320 200 L0 200 Z" fill="#3f3f46" opacity="0.6" />
          <path d="M0 130 Q160 120 320 128 L320 200 L0 200 Z" fill="#15803d" opacity="0.4" />
          {/* Figure */}
          <g transform="translate(100, 25)">
            <ellipse cx="60" cy="55" rx="26" ry="32" fill="#fed7aa" />
            {/* Dark veil and hair */}
            <path d="M30 50 C30 15 90 15 90 50 C85 95 80 140 85 170 H35 C40 140 35 95 30 50 Z" fill="#1c1917" opacity="0.9" />
            {/* Face details */}
            <ellipse cx="60" cy="58" rx="20" ry="25" fill="#fde68a" opacity="0.5" />
            <circle cx="52" cy="52" r="2" fill="#44403c" />
            <circle cx="68" cy="52" r="2" fill="#44403c" />
            {/* Subtle smile */}
            <path d="M54 68 Q60 71 66 68" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            {/* Robe and folded hands */}
            <path d="M25 90 C15 125 15 160 20 175 H100 C105 160 105 125 95 90 Z" fill="#713f12" />
            {/* Hands crossed */}
            <ellipse cx="60" cy="165" rx="22" ry="10" fill="#fed7aa" stroke="#78350f" strokeWidth="1" />
          </g>
        </svg>
      ),
    },
    {
      id: 'sunflowers',
      title: 'Los Girasoles',
      artist: 'Vincent van Gogh',
      year: '1888',
      period: 'Postimpresionismo',
      description:
        'Sinfonía en amarillo donde Van Gogh exploró todas las tonalidades y texturas posibles del color solar para celebrar la gratitud y la amistad.',
      pedagogicalTip:
        'Fíjate cómo los girasoles están en distintas etapas: unos nacientes, otros en pleno esplendor y otros soltando semillas. ¡El ciclo de la vida en flor!',
      observationQuestion: '¿Qué familia cromática domina toda la composición de Van Gogh?',
      observationOptions: [
        { label: 'Gama cálida de amarillos, ocres y naranjas', correct: true, feedback: '¡Exacto! Exploró múltiples matices de amarillo para expresar calidez.' },
        { label: 'Gama fría de azules y grises oscuros', correct: false, feedback: 'Observa el fondo y los pétalos: predominan los tonos cálidos solares.' },
      ],
      svgRender: (
        <svg viewBox="0 0 320 200" className="w-full h-full rounded-xl">
          <rect width="320" height="200" fill="#fef08a" />
          {/* Table line */}
          <line x1="0" y1="150" x2="320" y2="150" stroke="#ca8a04" strokeWidth="3" />
          <rect x="0" y="150" width="320" height="50" fill="#fde047" />
          {/* Ceramic vase */}
          <path d="M125 120 C120 155 125 175 160 175 C195 175 200 155 195 120 Z" fill="#eab308" stroke="#854d0e" strokeWidth="2.5" />
          <line x1="123" y1="145" x2="197" y2="145" stroke="#78350f" strokeWidth="2" />
          {/* Sunflowers in vase */}
          {[
            { cx: 160, cy: 95, r: 16, pet: '#f59e0b' },
            { cx: 135, cy: 75, r: 14, pet: '#d97706' },
            { cx: 185, cy: 80, r: 15, pet: '#facc15' },
            { cx: 150, cy: 55, r: 14, pet: '#ea580c' },
            { cx: 175, cy: 55, r: 13, pet: '#eab308' },
          ].map((f, i) => (
            <g key={i}>
              <circle cx={f.cx} cy={f.cy} r={f.r * 1.6} fill={f.pet} opacity="0.8" />
              <circle cx={f.cx} cy={f.cy} r={f.r} fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
              <circle cx={f.cx} cy={f.cy} r={f.r * 0.4} fill="#451a03" />
            </g>
          ))}
        </svg>
      ),
    },
  ];

  const currentArt = artworks[selectedArtIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-emerald-300 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-green-50 px-6 py-4 border-b border-emerald-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md font-bold text-lg font-heading">
              M
            </span>
            <div>
              <h2 className="text-xl font-bold text-emerald-950 font-heading">
                Museo Virtual de Obras Maestras
              </h2>
              <p className="text-xs text-emerald-800">
                Paseo pedagógico por la historia del arte recreada en vector puro
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-emerald-100 text-emerald-900 transition-colors"
          >
            <CloseSvg size={22} />
          </button>
        </div>

        {/* Gallery Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200 text-xs text-emerald-950">
            <strong>Misión Cognitiva ACT (Percepción Analítica):</strong> Compara cada obra respondiendo mentalmente: ¿de dónde viene la luz principal y qué emoción comunican sus trazos?
          </div>

          {/* Main Stage */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Painting Frame */}
            <div className="md:col-span-7 bg-stone-900 p-4 rounded-3xl shadow-2xl border-8 border-amber-800">
              <div className="aspect-4/3 w-full bg-stone-950 rounded-xl overflow-hidden flex items-center justify-center shadow-inner">
                {currentArt.svgRender}
              </div>
            </div>

            {/* Pedagogy Card */}
            <div className="md:col-span-5 space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  {currentArt.period} • {currentArt.year}
                </span>
                <h3 className="text-2xl font-bold text-stone-900 font-heading mt-2">
                  {currentArt.title}
                </h3>
                <p className="text-sm font-bold text-stone-600">
                  {currentArt.artist}
                </p>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 text-xs text-stone-700 leading-relaxed">
                {currentArt.description}
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200">
                <span className="text-xs font-bold text-emerald-900 block mb-1">
                  Ojo de Artista:
                </span>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  {currentArt.pedagogicalTip}
                </p>
              </div>

              {/* Interactive Observation Question */}
              <div className="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-200 space-y-2">
                <span className="text-xs font-bold text-indigo-950 block">
                  Reto de Observación: {currentArt.observationQuestion}
                </span>
                <div className="space-y-1.5">
                  {currentArt.observationOptions.map((opt, idx) => {
                    const chosenIdx = selectedAnswers[currentArt.id];
                    const isChosen = chosenIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedAnswers((prev) => ({ ...prev, [currentArt.id]: idx }));
                          if (opt.correct) onCompleteMission?.();
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                          isChosen
                            ? opt.correct
                              ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                              : 'bg-rose-100 border-rose-400 text-rose-950'
                            : 'bg-white border-indigo-200 hover:border-indigo-400 text-stone-800'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {selectedAnswers[currentArt.id] !== undefined && (
                  <p className="text-[11px] font-bold text-indigo-900">
                    {currentArt.observationOptions[selectedAnswers[currentArt.id]].feedback}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Thumbnails list */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600 block">
              Colección de Salas del Museo:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {artworks.map((art, idx) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setSelectedArtIndex(idx)}
                  className={`p-2 rounded-2xl text-left border-2 transition-all ${
                    selectedArtIndex === idx
                      ? 'border-emerald-600 bg-emerald-50 shadow-md scale-102'
                      : 'border-stone-200 hover:border-emerald-300 bg-white'
                  }`}
                >
                  <div className="aspect-16/9 w-full bg-stone-900 rounded-lg overflow-hidden mb-2">
                    {art.svgRender}
                  </div>
                  <h4 className="text-xs font-bold text-stone-900 truncate">
                    {art.title}
                  </h4>
                  <p className="text-[10px] text-stone-500 truncate">{art.artist}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
