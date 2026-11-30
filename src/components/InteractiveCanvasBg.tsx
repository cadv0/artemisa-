import React, { useRef, useEffect, useState } from 'react';
import { DownloadSvg, TrashSvg } from './SvgIcons';

export const InteractiveCanvasBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeColor, setStrokeColor] = useState('#8b5cf6');
  const [lineWidth, setLineWidth] = useState(6);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [brushType, setBrushType] = useState<'solid' | 'rainbow' | 'chalk'>('rainbow');
  const rainbowHueRef = useRef(0);

  const colors = [
    { name: 'Arcoíris', value: 'rainbow' },
    { name: 'Violeta', value: '#8b5cf6' },
    { name: 'Cereza', value: '#f43f5e' },
    { name: 'Cian', value: '#06b6d4' },
    { name: 'Sol', value: '#eab308' },
    { name: 'Menta', value: '#10b981' },
    { name: 'Naranja', value: '#f97316' },
    { name: 'Chocolate', value: '#78350f' },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      // Preserve existing drawing on resize if any
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      // Restore
      if (tempCanvas.width > 0 && tempCanvas.height > 0) {
        ctx.drawImage(tempCanvas, 0, 0, rect.width, rect.height);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setHasDrawn(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = lineWidth;

    if (brushType === 'rainbow') {
      rainbowHueRef.current = (rainbowHueRef.current + 3) % 360;
      ctx.strokeStyle = `hsl(${rainbowHueRef.current}, 85%, 60%)`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsl(${rainbowHueRef.current}, 85%, 60%)`;
    } else if (brushType === 'chalk') {
      ctx.strokeStyle = strokeColor;
      ctx.shadowBlur = 4;
      ctx.shadowColor = strokeColor;
    } else {
      ctx.strokeStyle = strokeColor;
      ctx.shadowBlur = 0;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.closePath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `garabato-artemisia-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="absolute inset-0 pointer-events-auto overflow-hidden">
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        className="w-full h-full cursor-crosshair touch-none"
      />

      {/* Drawing controls toolbar in bottom-left */}
      <div className="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-purple-200/80 flex flex-wrap items-center gap-3 transition-opacity duration-300">
        <div className="text-xs font-bold text-purple-900 tracking-wide uppercase flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
          Pizarra Libre:
        </div>

        {/* Color buttons */}
        <div className="flex items-center gap-1.5">
          {colors.map((c) => (
            <button
              key={c.name}
              type="button"
              title={c.name}
              onClick={() => {
                if (c.value === 'rainbow') {
                  setBrushType('rainbow');
                } else {
                  setBrushType('solid');
                  setStrokeColor(c.value);
                }
              }}
              style={{
                background:
                  c.value === 'rainbow'
                    ? 'linear-gradient(135deg, #f43f5e, #fbbf24, #10b981, #3b82f6, #8b5cf6)'
                    : c.value,
              }}
              className={`w-6 h-6 rounded-full border-2 transition-transform ${
                (c.value === 'rainbow' && brushType === 'rainbow') ||
                (brushType === 'solid' && strokeColor === c.value)
                  ? 'border-gray-900 scale-125 shadow-md'
                  : 'border-white/80 hover:scale-110'
              }`}
            />
          ))}
        </div>

        {/* Brush Size */}
        <div className="flex items-center gap-2 pl-2 border-l border-gray-200 text-xs font-semibold text-gray-700">
          <span>Grosor:</span>
          <input
            type="range"
            min="2"
            max="24"
            value={lineWidth}
            onChange={(e) => setLineWidth(Number(e.target.value))}
            className="w-16 accent-purple-600 cursor-pointer"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 pl-2 border-l border-gray-200">
          <button
            type="button"
            onClick={clearCanvas}
            title="Limpiar pizarra"
            className="p-1.5 text-gray-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <TrashSvg size={16} />
          </button>
          {hasDrawn && (
            <button
              type="button"
              onClick={downloadDrawing}
              title="Descargar dibujo"
              className="p-1.5 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
            >
              <DownloadSvg size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
