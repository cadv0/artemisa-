import React, { useState } from 'react';
import { CloseSvg, DownloadSvg } from './SvgIcons';
import { SculptureConfig } from '../types';

export const SculptureStudioModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCompleteMission?: () => void;
}> = ({
  isOpen,
  onClose,
  onCompleteMission,
}) => {
  const [config, setConfig] = useState<SculptureConfig>({
    headShape: 'round',
    bodyShape: 'chubby',
    clayColor: '#c2410c', // Terracota
    eyeType: 'happy',
    mouthType: 'smile',
    armPose: 'wave',
    texture: 'smooth',
    accessory: 'beret',
    isBaked: false,
  });

  const [isBaking, setIsBaking] = useState(false);

  if (!isOpen) return null;

  const bakeKiln = () => {
    setIsBaking(true);
    setTimeout(() => {
      setConfig((prev) => ({ ...prev, isBaked: true }));
      setIsBaking(false);
      onCompleteMission?.();
    }, 1800);
  };

  const clayPalette = [
    { name: 'Terracota Tradicional', color: '#c2410c', stroke: '#7c2d12' },
    { name: 'Greda Gris de Río', color: '#64748b', stroke: '#334155' },
    { name: 'Arcilla Blanca Porcelana', color: '#e2e8f0', stroke: '#94a3b8' },
    { name: 'Barro Rojo Ocre', color: '#b45309', stroke: '#78350f' },
    { name: 'Plastilina Turquesa', color: '#0d9488', stroke: '#115e59' },
    { name: 'Masa Rosa Creativa', color: '#f43f5e', stroke: '#be123c' },
  ];

  const currentClay = clayPalette.find((c) => c.color === config.clayColor) || clayPalette[0];

  const exportSvg = () => {
    const svgEl = document.getElementById('sculpture-svg-canvas');
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgEl);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `escultura-artemisia-${Date.now()}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md font-bold text-lg font-heading">
              E
            </span>
            <div>
              <h2 className="text-xl font-bold text-amber-950 font-heading">
                Taller de Escultura y Modelado
              </h2>
              <p className="text-xs text-amber-800">
                Generador paramétrico SVG de personajes de barro y arcilla en tiempo real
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

        {/* Sequence Construction Guide */}
        <div className="bg-amber-50/70 px-6 py-2.5 border-b border-amber-200 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>Planifica tu Escultura:</strong> 1. Elige material y cabeza · 2. Define expresión, postura y accesorio · 3. Hornea a 980 °C para fijar la pieza.
          </span>
          <span className="font-semibold text-amber-800">
            Estado: {config.isBaked ? 'Vitrificado (Completado)' : 'Modelado en crudo'}
          </span>
        </div>

        {/* Studio Content */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Interactive Sculpture Viewport */}
          <div className="md:col-span-6 flex flex-col items-center justify-center p-6 bg-stone-100 rounded-3xl border-2 border-stone-200 shadow-inner relative min-h-[360px]">
            {isBaking && (
              <div className="absolute inset-0 bg-orange-600/80 backdrop-blur-xs rounded-3xl z-20 flex flex-col items-center justify-center text-white p-6 animate-pulse">
                <span className="text-2xl font-bold font-heading mb-2">¡Cociendo en el Horno a 980°C!</span>
                <span className="text-sm">Vitrificando arcilla y fijando pigmentos...</span>
              </div>
            )}

            {/* Pedestal */}
            <div className="w-48 h-8 bg-stone-300 rounded-t-xl border-t-2 border-x-2 border-stone-400 absolute bottom-6 shadow-md" />

            {/* Procedural SVG Sculpture */}
            <svg
              id="sculpture-svg-canvas"
              viewBox="0 0 240 280"
              width="240"
              height="280"
              className={`transition-all duration-500 z-10 ${
                config.isBaked ? 'filter drop-shadow(0 12px 16px rgba(0,0,0,0.25))' : 'drop-shadow-md'
              }`}
            >
              <defs>
                <radialGradient id="bakedGlow" cx="40%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={config.isBaked ? '0.45' : '0.15'} />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
                </radialGradient>
              </defs>

              {/* ARMS */}
              {config.armPose === 'wave' && (
                <g>
                  {/* Left waving arm */}
                  <path
                    d="M75 130 C45 110 30 80 42 65 C50 55 60 75 75 110 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                  {/* Right resting arm */}
                  <path
                    d="M165 130 C185 145 195 170 185 180 C175 185 165 160 160 140 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                </g>
              )}

              {config.armPose === 'hips' && (
                <g>
                  <path
                    d="M75 130 C40 140 45 175 60 170 C70 165 65 145 75 138 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                  <path
                    d="M165 130 C200 140 195 175 180 170 C170 165 175 145 165 138 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                </g>
              )}

              {config.armPose === 'open' && (
                <g>
                  <path
                    d="M75 135 C35 125 15 135 25 150 C35 160 55 148 75 145 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                  <path
                    d="M165 135 C205 125 225 135 215 150 C205 160 185 148 165 145 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                </g>
              )}

              {config.armPose === 'brush' && (
                <g>
                  <path
                    d="M75 135 C50 145 40 165 55 170 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                  <path
                    d="M165 130 C190 115 195 90 180 85 C170 85 165 110 160 135 Z"
                    fill={config.clayColor}
                    stroke={currentClay.stroke}
                    strokeWidth="3"
                  />
                  {/* Paintbrush in hand */}
                  <rect x="180" y="55" width="4" height="40" rx="1" fill="#78350f" stroke="#451a03" strokeWidth="1" />
                  <polygon points="178,55 186,55 182,45" fill="#f43f5e" />
                </g>
              )}

              {/* BODY */}
              {config.bodyShape === 'chubby' && (
                <path
                  d="M70 115 C55 130 50 190 65 215 C80 230 160 230 175 215 C190 190 185 130 170 115 Z"
                  fill={config.clayColor}
                  stroke={currentClay.stroke}
                  strokeWidth="3.5"
                />
              )}
              {config.bodyShape === 'tall' && (
                <path
                  d="M80 115 C70 140 70 195 78 220 C85 228 155 228 162 220 C170 195 170 140 160 115 Z"
                  fill={config.clayColor}
                  stroke={currentClay.stroke}
                  strokeWidth="3.5"
                />
              )}
              {config.bodyShape === 'pear' && (
                <path
                  d="M85 115 C75 140 45 185 60 218 C75 232 165 232 180 218 C195 185 165 140 155 115 Z"
                  fill={config.clayColor}
                  stroke={currentClay.stroke}
                  strokeWidth="3.5"
                />
              )}
              {config.bodyShape === 'pot' && (
                <path
                  d="M80 120 C60 135 55 165 65 190 C75 220 85 225 155 225 C165 220 175 190 185 165 C195 135 175 120 160 120 Z"
                  fill={config.clayColor}
                  stroke={currentClay.stroke}
                  strokeWidth="3.5"
                />
              )}

              {/* Legs */}
              <rect x="90" y="218" width="18" height="24" rx="6" fill={config.clayColor} stroke={currentClay.stroke} strokeWidth="3" />
              <rect x="132" y="218" width="18" height="24" rx="6" fill={config.clayColor} stroke={currentClay.stroke} strokeWidth="3" />

              {/* HEAD */}
              {config.headShape === 'round' && (
                <circle cx="120" cy="78" r="38" fill={config.clayColor} stroke={currentClay.stroke} strokeWidth="3.5" />
              )}
              {config.headShape === 'oval' && (
                <ellipse cx="120" cy="76" rx="34" ry="42" fill={config.clayColor} stroke={currentClay.stroke} strokeWidth="3.5" />
              )}
              {config.headShape === 'block' && (
                <rect x="85" y="42" width="70" height="68" rx="16" fill={config.clayColor} stroke={currentClay.stroke} strokeWidth="3.5" />
              )}
              {config.headShape === 'alien' && (
                <path
                  d="M120 40 C85 40 75 75 90 105 C105 120 135 120 150 105 C165 75 155 40 120 40 Z"
                  fill={config.clayColor}
                  stroke={currentClay.stroke}
                  strokeWidth="3.5"
                />
              )}

              {/* Glaze sheen if baked */}
              <circle cx="120" cy="78" r="36" fill="url(#bakedGlow)" pointerEvents="none" />

              {/* EYES */}
              {config.eyeType === 'happy' && (
                <g fill="#1f2937">
                  <circle cx="106" cy="74" r="4.5" />
                  <circle cx="134" cy="74" r="4.5" />
                  <circle cx="108" cy="72" r="1.5" fill="#ffffff" />
                  <circle cx="136" cy="72" r="1.5" fill="#ffffff" />
                </g>
              )}
              {config.eyeType === 'wink' && (
                <g>
                  <circle cx="106" cy="74" r="4.5" fill="#1f2937" />
                  <circle cx="108" cy="72" r="1.5" fill="#ffffff" />
                  <path d="M129 74 Q134 70 139 74" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" fill="none" />
                </g>
              )}
              {config.eyeType === 'wide' && (
                <g fill="#1f2937">
                  <circle cx="106" cy="74" r="6" fill="#ffffff" stroke="#1f2937" strokeWidth="2" />
                  <circle cx="134" cy="74" r="6" fill="#ffffff" stroke="#1f2937" strokeWidth="2" />
                  <circle cx="106" cy="74" r="3" fill="#1f2937" />
                  <circle cx="134" cy="74" r="3" fill="#1f2937" />
                </g>
              )}
              {config.eyeType === 'sleepy' && (
                <g stroke="#1f2937" strokeWidth="3" strokeLinecap="round" fill="none">
                  <path d="M101 75 Q106 79 111 75" />
                  <path d="M129 75 Q134 79 139 75" />
                </g>
              )}

              {/* Rosy clay cheeks */}
              <circle cx="97" cy="84" r="5" fill="#f87171" opacity="0.6" />
              <circle cx="143" cy="84" r="5" fill="#f87171" opacity="0.6" />

              {/* MOUTH */}
              {config.mouthType === 'smile' && (
                <path d="M110 88 Q120 98 130 88" stroke="#374151" strokeWidth="3" strokeLinecap="round" fill="none" />
              )}
              {config.mouthType === 'laugh' && (
                <path d="M108 86 Q120 102 132 86 Z" fill="#ef4444" stroke="#374151" strokeWidth="2.5" />
              )}
              {config.mouthType === 'ooh' && (
                <ellipse cx="120" cy="90" rx="4" ry="6" fill="#374151" />
              )}
              {config.mouthType === 'neutral' && (
                <line x1="112" y1="90" x2="128" y2="90" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
              )}

              {/* Clay Buttons on Belly */}
              <circle cx="120" cy="145" r="3.5" fill="#fde047" stroke={currentClay.stroke} strokeWidth="1.5" />
              <circle cx="120" cy="165" r="3.5" fill="#fde047" stroke={currentClay.stroke} strokeWidth="1.5" />
              <circle cx="120" cy="185" r="3.5" fill="#fde047" stroke={currentClay.stroke} strokeWidth="1.5" />

              {/* Texture overlays */}
              {config.texture === 'fingerprints' && (
                <g stroke={currentClay.stroke} strokeWidth="1" strokeLinecap="round" opacity="0.4" fill="none">
                  <path d="M105 140 C108 138 112 142 110 148" />
                  <path d="M135 150 C138 148 142 152 140 158" />
                  <path d="M95 175 C98 173 102 177 100 182" />
                </g>
              )}
              {config.texture === 'cracked' && (
                <g stroke={currentClay.stroke} strokeWidth="1.5" opacity="0.6">
                  <path d="M110 135 L116 142 L114 150" />
                  <path d="M130 170 L136 178 L142 180" />
                </g>
              )}

              {/* ACCESSORIES */}
              {config.accessory === 'beret' && (
                <g>
                  {/* French artist beret */}
                  <ellipse cx="120" cy="45" rx="34" ry="14" fill="#1e3a8a" stroke="#0f172a" strokeWidth="2.5" />
                  <circle cx="120" cy="35" r="3" fill="#1e3a8a" />
                </g>
              )}
              {config.accessory === 'crown' && (
                <polygon points="100,50 108,35 120,45 132,35 140,50" fill="#facc15" stroke="#854d0e" strokeWidth="2" />
              )}
              {config.accessory === 'flower' && (
                <g transform="translate(142, 45)">
                  <circle cx="0" cy="0" r="5" fill="#f43f5e" />
                  <circle cx="0" cy="0" r="2.5" fill="#fde047" />
                </g>
              )}
              {config.accessory === 'scarf' && (
                <path d="M90 114 C105 125 135 125 150 114 L145 145 L135 145 L135 122 L105 122 Z" fill="#ec4899" stroke="#9d174d" strokeWidth="2" />
              )}
            </svg>

            {/* Baking status badge */}
            <div className="mt-4 flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  config.isBaked
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}
              >
                {config.isBaked ? 'Arcilla Horneada & Esmaltada' : 'Arcilla Cruda Modelable'}
              </span>
            </div>
          </div>

          {/* Right: Parametric Customization Controls */}
          <div className="md:col-span-6 space-y-4">
            {/* Clay Color */}
            <div>
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                Tipo de Arcilla / Color de Masa
              </span>
              <div className="grid grid-cols-3 gap-2">
                {clayPalette.map((c) => (
                  <button
                    key={c.color}
                    type="button"
                    onClick={() => setConfig({ ...config, clayColor: c.color, isBaked: false })}
                    className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-semibold transition-all ${
                      config.clayColor === c.color
                        ? 'border-amber-600 bg-amber-50 shadow-sm'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: c.color }}
                      className="w-4 h-4 rounded-full border border-black/20"
                    />
                    <span className="truncate">{c.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Head Shape */}
            <div>
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                Forma de la Cabeza
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'round', label: 'Redonda' },
                  { id: 'oval', label: 'Ovalada' },
                  { id: 'block', label: 'Cúbica' },
                  { id: 'alien', label: 'Fantasía' },
                ].map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setConfig({ ...config, headShape: h.id as any })}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                      config.headShape === h.id
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Eye Expression */}
            <div>
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                Expresión en Ojos y Sonrisa
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'happy', label: 'Alegre' },
                  { id: 'wink', label: 'Guiño' },
                  { id: 'wide', label: 'Asombro' },
                  { id: 'sleepy', label: 'Sereno' },
                ].map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setConfig({ ...config, eyeType: e.id as any })}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                      config.eyeType === e.id
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Arms Pose */}
            <div>
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                Postura de Brazos
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'wave', label: 'Saludando' },
                  { id: 'hips', label: 'En Jarras' },
                  { id: 'open', label: 'Abiertos' },
                  { id: 'brush', label: 'Con Pincel' },
                ].map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setConfig({ ...config, armPose: a.id as any })}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                      config.armPose === a.id
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Accessory */}
            <div>
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                Accesorios de Modelado
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'none', label: 'Ninguno' },
                  { id: 'beret', label: 'Boina' },
                  { id: 'crown', label: 'Corona' },
                  { id: 'flower', label: 'Flor' },
                ].map((ac) => (
                  <button
                    key={ac.id}
                    type="button"
                    onClick={() => setConfig({ ...config, accessory: ac.id as any })}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                      config.accessory === ac.id
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {ac.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-stone-200 flex items-center gap-3">
              <button
                type="button"
                onClick={bakeKiln}
                disabled={isBaking || config.isBaked}
                className="flex-1 py-2.5 px-4 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-xs rounded-xl shadow-md disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                <span>{config.isBaked ? '¡Escultura Ya Horneada!' : 'Hornear en Horno Cerámico (980°C)'}</span>
              </button>
              <button
                type="button"
                onClick={exportSvg}
                title="Descargar Escultura Vectorial SVG"
                className="py-2.5 px-4 bg-stone-800 hover:bg-stone-900 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-colors"
              >
                <DownloadSvg size={15} />
                <span>Exportar SVG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
