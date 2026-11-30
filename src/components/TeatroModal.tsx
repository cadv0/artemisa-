import React, { useState, useEffect } from 'react';
import { CloseSvg, AudioSvg } from './SvgIcons';

export const TeatroModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCompleteMission?: () => void;
}> = ({
  isOpen,
  onClose,
  onCompleteMission,
}) => {
  const [lightMode, setLightMode] = useState<'warm' | 'moon' | 'sunset' | 'spotlight'>('warm');
  const [puppetX1, setPuppetX1] = useState(120);
  const [puppetX2, setPuppetX2] = useState(380);
  const [activeStory, setActiveStory] = useState(0);
  const [customDialogue, setCustomDialogue] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isOpen && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const stories = [
    {
      title: 'Acto 1: El dragón que no escupía fuego, ¡sino témpera!',
      dialogue:
        'Personaje 1: "¡Cuidado con la cueva de la montaña!" — Personaje 2: "¡No tengas miedo! Este dragón solo estornuda gotitas de azul ultramar para pintar el cielo."',
    },
    {
      title: 'Acto 2: El barro que quería ser un pájaro',
      dialogue:
        'Personaje 1: "Manos a la obra, alfarero. Modélame un par de alas fuertes." — Personaje 2: "¡Y te hornearé con esmalte dorado para que vueles hasta el sol!"',
    },
    {
      title: 'Acto 3: La noche donde las estrellas bajaron al lienzo',
      dialogue:
        'Personaje 1: "¿Ves ese remolino en lo alto?" — Personaje 2: "Es Van Gogh pintando un vals cósmico entre las nubes."',
    },
  ];

  const lightStyles = {
    warm: 'bg-amber-100/90 shadow-[inset_0_0_80px_rgba(245,158,11,0.3)]',
    moon: 'bg-slate-900 shadow-[inset_0_0_80px_rgba(56,189,248,0.25)]',
    sunset: 'bg-gradient-to-t from-orange-400/80 via-pink-400/70 to-purple-900/80',
    spotlight: 'bg-stone-900 shadow-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.9)_0%,rgba(20,20,20,0.95)_70%)]',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-yellow-400 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md font-bold text-lg font-heading">
              T
            </span>
            <div>
              <h2 className="text-xl font-bold text-amber-950 font-heading">
                Teatro de Sombras y Títeres Artemisia
              </h2>
              <p className="text-xs text-amber-800">
                Escenario interactivo de dramatización artística y narrativa
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-amber-100 text-amber-900 transition-colors"
          >
            <CloseSvg size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-amber-50/70 p-3 rounded-2xl border border-amber-200 text-xs text-amber-950">
            <strong>Misión Cognitiva ACT (Pensamiento Divergente y Narrativa Multimodal):</strong> Selecciona la iluminación acorde al clima emocional del acto y coordina la distancia entre ambos títeres.
          </div>

          {/* Lighting Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200 text-xs">
            <span className="font-bold text-stone-700 uppercase tracking-wider">
              Iluminación de Escena:
            </span>
            <div className="flex items-center gap-2">
              {[
                { id: 'warm', label: 'Cálida de Taller' },
                { id: 'moon', label: 'Noche de Luna' },
                { id: 'sunset', label: 'Atardecer Dorado' },
                { id: 'spotlight', label: 'Foco Central' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLightMode(l.id as any)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    lightMode === l.id
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Theatre Stage */}
          <div className="relative rounded-3xl border-8 border-red-900 overflow-hidden shadow-2xl h-80 flex flex-col justify-end">
            {/* Theatre Curtains Header in SVG */}
            <div className="absolute top-0 inset-x-0 h-16 pointer-events-none z-20 flex">
              <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M0 0 H600 V20 Q550 50 500 20 Q450 50 400 20 Q350 50 300 20 Q250 50 200 20 Q150 50 100 20 Q50 50 0 20 Z"
                  fill="#991b1b"
                />
                <path
                  d="M0 0 H600 V12 Q550 35 500 12 Q450 35 400 12 Q350 35 300 12 Q250 35 200 12 Q150 35 100 12 Q50 35 0 12 Z"
                  fill="#b91c1c"
                />
                {/* Gold fringe */}
                <line x1="0" y1="20" x2="600" y2="20" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
            </div>

            {/* Stage Backlight Screen */}
            <div className={`absolute inset-0 transition-colors duration-700 ${lightStyles[lightMode]}`} />

            {/* Stage Floor */}
            <div className="h-10 bg-gradient-to-t from-stone-900 to-amber-950 border-t-2 border-amber-700 relative z-10 w-full" />

            {/* Puppet 1: Alfarero / Artista (Movable with slider or drag) */}
            <div
              style={{ left: `${puppetX1}px` }}
              className="absolute bottom-9 z-15 transition-all duration-75 select-none"
            >
              <svg width="100" height="150" viewBox="0 0 100 150">
                {/* Puppet Stick */}
                <line x1="50" y1="90" x2="50" y2="150" stroke="#78350f" strokeWidth="4" />
                {/* Shadow Figure in silhouette */}
                <circle cx="50" cy="35" r="18" fill="#1c1917" />
                {/* Hat */}
                <ellipse cx="50" cy="20" rx="22" ry="7" fill="#1c1917" />
                <rect x="42" y="10" width="16" height="10" fill="#1c1917" />
                {/* Body */}
                <path d="M35 52 L65 52 L68 95 L32 95 Z" fill="#1c1917" />
                {/* Arm holding a brush */}
                <line x1="60" y1="60" x2="85" y2="45" stroke="#1c1917" strokeWidth="6" strokeLinecap="round" />
                <line x1="85" y1="45" x2="98" y2="35" stroke="#1c1917" strokeWidth="3" />
              </svg>
            </div>

            {/* Puppet 2: Criatura Mágica de Barro / Dragón */}
            <div
              style={{ left: `${puppetX2}px` }}
              className="absolute bottom-9 z-15 transition-all duration-75 select-none"
            >
              <svg width="120" height="150" viewBox="0 0 120 150">
                {/* Puppet Stick */}
                <line x1="60" y1="90" x2="60" y2="150" stroke="#78350f" strokeWidth="4" />
                {/* Creature Silhouette */}
                <path
                  d="M40 70 C30 50 35 30 55 25 C75 20 85 40 75 60 C85 65 95 75 90 90 C80 100 45 100 35 85 Z"
                  fill="#1c1917"
                />
                {/* Wings */}
                <path d="M50 45 C30 30 10 35 5 45 C15 55 35 55 45 50" fill="#1c1917" />
                {/* Little horns */}
                <polygon points="50,25 45,12 55,20" fill="#1c1917" />
                <polygon points="65,22 72,10 70,24" fill="#1c1917" />
                {/* Glowing eye */}
                <circle cx="68" cy="35" r="2.5" fill="#fde047" />
              </svg>
            </div>
          </div>

          {/* Puppet Sliders */}
          <div className="grid grid-cols-2 gap-4 bg-stone-50 p-3 rounded-2xl border border-stone-200 text-xs font-semibold text-stone-700">
            <div>
              <span className="block mb-1">Mover Títere 1 (El Pintor):</span>
              <input
                type="range"
                min="20"
                max="260"
                value={puppetX1}
                onChange={(e) => setPuppetX1(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>
            <div>
              <span className="block mb-1">Mover Títere 2 (La Criatura Mágica):</span>
              <input
                type="range"
                min="280"
                max="560"
                value={puppetX2}
                onChange={(e) => setPuppetX2(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>
          </div>

          {/* Dialogue Prompter + Creative Script Writer */}
          <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Guion Teatral e Invención Propia:
              </span>
              <div className="flex items-center gap-2">
                {stories.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setActiveStory(i);
                      setCustomDialogue('');
                    }}
                    className={`w-6 h-6 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      activeStory === i && !customDialogue
                        ? 'bg-amber-600 text-white'
                        : 'bg-white text-stone-700 hover:bg-amber-100'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
                    if (isSpeaking) {
                      window.speechSynthesis.cancel();
                      setIsSpeaking(false);
                      return;
                    }
                    const textToSpeak = customDialogue.trim() || stories[activeStory].dialogue;
                    window.speechSynthesis.cancel();
                    const u = new SpeechSynthesisUtterance(textToSpeak);
                    u.lang = 'es-ES';
                    u.onend = () => setIsSpeaking(false);
                    u.onerror = () => setIsSpeaking(false);
                    setIsSpeaking(true);
                    window.speechSynthesis.speak(u);
                    onCompleteMission?.();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold cursor-pointer"
                >
                  <AudioSvg size={14} />
                  <span>{isSpeaking ? 'Detener Voz' : 'Escuchar Escena'}</span>
                </button>
              </div>
            </div>

            <h4 className="text-sm font-bold text-stone-900">
              {customDialogue.trim() ? 'Acto Propio: Tu Creación Escénica' : stories[activeStory].title}
            </h4>
            <p className="text-xs text-stone-700 italic bg-white p-3 rounded-xl border border-amber-100">
              {customDialogue.trim() || stories[activeStory].dialogue}
            </p>

            <div>
              <label className="text-[11px] font-bold text-amber-900 block mb-1">
                O escribe tu propio diálogo entre el Pintor y la Criatura:
              </label>
              <input
                type="text"
                value={customDialogue}
                onChange={(e) => setCustomDialogue(e.target.value)}
                placeholder="Ej: Pintor: ¿Qué color ves en la luna? — Criatura: ¡Veo amarillo y turquesa brillante!"
                className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs text-stone-800"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
