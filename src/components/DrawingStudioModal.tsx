import React, { useRef, useState, useEffect } from 'react';
import { CloseSvg, DownloadSvg, TrashSvg } from './SvgIcons';

export const DrawingStudioModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onCompleteMission?: () => void;
}> = ({
  isOpen,
  onClose,
  onCompleteMission,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pencil' | 'brush' | 'marker' | 'eraser' | 'starStamp'>('pencil');
  const [color, setColor] = useState('#2b2b2b');
  const [size, setSize] = useState(6);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyStep, setHistoryStep] = useState<number>(-1);
  const [showGuide, setShowGuide] = useState(true);
  const [challengeIdx, setChallengeIdx] = useState(0);

  const drawingChallenges = [
    { level: 'Básico', text: 'Dibuja un animal o personaje partiendo de las 3 figuras geométricas de la guía.' },
    { level: 'Intermedio', text: 'Sombrea el lado derecho de la esfera opuesto a la flecha de luz izquierda.' },
    { level: 'Avanzado', text: 'Crea un autorretrato expresivo combinando lápiz, pincel y marcador.' },
  ];

  const palette = [
    '#1e293b', // Carbón
    '#e11d48', // Rubí
    '#f97316', // Mandarina
    '#eab308', // Ocre
    '#10b981', // Esmeralda
    '#06b6d4', // Turquesa
    '#3b82f6', // Zafiro
    '#8b5cf6', // Violeta
    '#ec4899', // Rosa
    '#78350f', // Siena
    '#94a3b8', // Plata
    '#ffffff', // Blanco
  ];

  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill white background on initial open if empty
    if (historyStep === -1) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const initial = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setHistory([initial]);
      setHistoryStep(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const saveState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(data);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  const undo = () => {
    if (historyStep > 0) {
      const nextStep = historyStep - 1;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.putImageData(history[nextStep], 0, 0);
      setHistoryStep(nextStep);
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1) {
      const nextStep = historyStep + 1;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.putImageData(history[nextStep], 0, 0);
      setHistoryStep(nextStep);
    }
  };

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    if (tool === 'starStamp') {
      drawStar(ctx, x, y, 5, size * 2.5, size * 1.2);
      saveState();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(x, y);

    if (tool === 'eraser') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = size * 3;
      ctx.globalAlpha = 1.0;
    } else if (tool === 'brush') {
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 2.5;
      ctx.globalAlpha = 0.5;
    } else if (tool === 'marker') {
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 2;
      ctx.globalAlpha = 0.85;
    } else {
      // Pencil
      ctx.strokeStyle = color;
      ctx.lineWidth = size;
      ctx.globalAlpha = 1.0;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || tool === 'starStamp') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing && tool !== 'starStamp') {
      saveState();
    }
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `obra-artemisia-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border-4 border-purple-300 overflow-hidden max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-50 via-indigo-50 to-pink-50 px-6 py-3.5 border-b border-purple-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-purple-500 text-white flex items-center justify-center shadow-md font-bold text-lg font-heading">
              D
            </span>
            <div>
              <h2 className="text-xl font-bold text-purple-950 font-heading">
                Atelier de Dibujo Creativo
              </h2>
              <p className="text-xs text-purple-700">
                Desde garabatos hasta retratos. ¡Tus ideas a la vista!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-purple-100 text-purple-900 transition-colors"
          >
            <CloseSvg size={22} />
          </button>
        </div>

        {/* Cognitive Challenge Strip */}
        <div className="bg-purple-50/70 px-6 py-2.5 border-b border-purple-200 flex flex-wrap items-center justify-between gap-2 text-xs text-purple-950">
          <div className="flex flex-wrap items-center gap-2">
            {drawingChallenges.map((c, idx) => (
              <button
                key={c.level}
                type="button"
                onClick={() => setChallengeIdx(idx)}
                className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                  challengeIdx === idx ? 'bg-purple-700 text-white' : 'bg-white text-purple-800 border border-purple-200'
                }`}
              >
                {c.level}
              </button>
            ))}
            <span className="font-medium">{drawingChallenges[challengeIdx].text}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGuide((g) => !g)}
              className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer border ${
                showGuide ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-stone-300 text-stone-700'
              }`}
            >
              {showGuide ? 'Ocultar Guía Luz/Formas' : 'Mostrar Guía Luz/Formas'}
            </button>
            {historyStep >= 2 && onCompleteMission && (
              <button
                type="button"
                onClick={onCompleteMission}
                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
              >
                Completar Reto
              </button>
            )}
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-stone-50 px-6 py-2.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Tools */}
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-stone-200 shadow-sm">
            {[
              { id: 'pencil', label: 'Lápiz' },
              { id: 'brush', label: 'Pincel' },
              { id: 'marker', label: 'Marcador' },
              { id: 'starStamp', label: 'Estrellas' },
              { id: 'eraser', label: 'Borrador' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTool(t.id as any)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  tool === t.id
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-purple-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Stroke Size */}
          <div className="flex items-center gap-2 font-semibold text-stone-700">
            <span>Trazo:</span>
            <input
              type="range"
              min="2"
              max="36"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-20 accent-purple-600 cursor-pointer"
            />
            <span className="w-5 text-right font-mono tabular-nums">{size}</span>
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1">
            {palette.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                style={{ backgroundColor: c }}
                className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                  color === c ? 'border-gray-900 scale-125 shadow-md ring-2 ring-purple-300' : 'border-black/20 hover:scale-110'
                }`}
              />
            ))}
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-6 h-6 rounded-full cursor-pointer ml-1 border-0"
              title="Color personalizado"
            />
          </div>

          {/* History & Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={undo}
              disabled={historyStep <= 0}
              title="Deshacer"
              className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 disabled:opacity-40 font-bold cursor-pointer"
            >
              Deshacer
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={historyStep >= history.length - 1}
              title="Rehacer"
              className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 disabled:opacity-40 font-bold cursor-pointer"
            >
              Rehacer
            </button>
            <button
              type="button"
              onClick={clearCanvas}
              title="Limpiar lienzo"
              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 cursor-pointer"
            >
              <TrashSvg size={18} />
            </button>
            <button
              type="button"
              onClick={downloadDrawing}
              title="Descargar obra PNG"
              className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-sm cursor-pointer"
            >
              <DownloadSvg size={15} />
              Guardar PNG
            </button>
          </div>
        </div>

        {/* Canvas Workspace */}
        <div className="p-4 bg-stone-100 flex-1 flex items-center justify-center overflow-auto">
          <div className="bg-white p-3 rounded-2xl shadow-xl border-4 border-stone-300 relative">
            <canvas
              ref={canvasRef}
              width={750}
              height={450}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="bg-white cursor-crosshair rounded-xl border border-stone-200 touch-none shadow-inner max-w-full h-auto"
            />
            {showGuide && (
              <svg
                viewBox="0 0 750 450"
                className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] pointer-events-none opacity-45"
              >
                {/* Light source indicator */}
                <circle cx="70" cy="70" r="24" fill="#fde047" stroke="#ca8a04" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="100" y1="90" x2="170" y2="140" stroke="#ca8a04" strokeWidth="2" strokeDasharray="5 4" />
                <text x="45" y="115" fontSize="12" fontWeight="bold" fill="#854d0e">Luz</text>
                {/* Basic geometric scaffolding */}
                <circle cx="260" cy="210" r="75" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="6 6" />
                <polygon points="480,140 570,290 390,290" fill="none" stroke="#14b8a6" strokeWidth="2" strokeDasharray="6 6" />
                <rect x="595" y="160" width="105" height="125" rx="8" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="6 6" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
