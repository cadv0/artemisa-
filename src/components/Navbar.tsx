import React from 'react';
import { ArtemisiaLogo, CognitiveBrainIcon } from './SvgIcons';
import { NuxtLink, useNuxtRoute } from '../NuxtRouter';

export const Navbar: React.FC<{
  onOpenPainting?: () => void;
  onOpenDrawing?: () => void;
  onOpenTeatro?: () => void;
  onOpenCognitiveLab?: () => void;
}> = ({ onOpenPainting, onOpenDrawing, onOpenTeatro, onOpenCognitiveLab }) => {
  const { path } = useNuxtRoute();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <NuxtLink
          to="/"
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0"
        >
          <ArtemisiaLogo
            size={38}
            className="group-hover:scale-105 transition-transform duration-200"
          />
          <span className="font-heading font-bold text-lg tracking-tight text-purple-950">
            ARTEMISIA
          </span>
        </NuxtLink>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-600">
          <NuxtLink
            to="/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              path === '/'
                ? 'border-purple-600 text-purple-950 font-bold'
                : 'border-transparent hover:text-stone-950 hover:border-stone-300'
            }`}
          >
            Inicio
          </NuxtLink>
          <NuxtLink
            to="/taller"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              path === '/taller'
                ? 'border-purple-600 text-purple-950 font-bold'
                : 'border-transparent hover:text-stone-950 hover:border-stone-300'
            }`}
          >
            Taller
          </NuxtLink>
          {onOpenPainting && (
            <button
              type="button"
              onClick={onOpenPainting}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-teal-700 hover:border-teal-300 transition-colors cursor-pointer"
            >
              Pintura
            </button>
          )}
          {onOpenDrawing && (
            <button
              type="button"
              onClick={onOpenDrawing}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-purple-700 hover:border-purple-300 transition-colors cursor-pointer"
            >
              Dibujo
            </button>
          )}
          {onOpenTeatro && (
            <button
              type="button"
              onClick={onOpenTeatro}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-amber-700 hover:border-amber-300 transition-colors cursor-pointer"
            >
              Teatro
            </button>
          )}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {onOpenCognitiveLab ? (
            <button
              type="button"
              onClick={onOpenCognitiveLab}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CognitiveBrainIcon size={18} />
              <span>Retos Cognitivos</span>
            </button>
          ) : (
            <NuxtLink
              to="/taller"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              Ir al Taller
            </NuxtLink>
          )}
        </div>
      </div>

      {/* Mobile Sub-navigation */}
      <div className="md:hidden flex items-center justify-around border-t border-stone-100 px-3 py-2 text-xs font-bold text-stone-600">
        <NuxtLink to="/" className={path === '/' ? 'text-purple-700' : ''}>
          Inicio
        </NuxtLink>
        <NuxtLink to="/taller" className={path === '/taller' ? 'text-purple-700' : ''}>
          Taller
        </NuxtLink>
        {onOpenCognitiveLab && (
          <button
            type="button"
            onClick={onOpenCognitiveLab}
            className="text-indigo-700"
          >
            Retos
          </button>
        )}
      </div>
    </header>
  );
};
