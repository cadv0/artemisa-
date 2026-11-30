import React from 'react';
import { InteractiveCanvasBg } from '../components/InteractiveCanvasBg';
import { ArtemisiaLogo } from '../components/SvgIcons';
import { NuxtLink } from '../NuxtRouter';

export const WelcomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#fdfaf6] overflow-hidden flex flex-col justify-between">
      {/* Interactive 2D Drawing Canvas Background */}
      <InteractiveCanvasBg />

      {/* Top Navigation */}
      <header className="relative z-20 max-w-6xl mx-auto w-full p-4 sm:p-6 flex items-center justify-between gap-8 pointer-events-none">
        <div className="flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-purple-200 pointer-events-auto whitespace-nowrap shrink-0">
          <ArtemisiaLogo size={36} />
          <span className="font-heading font-bold text-base tracking-tight text-purple-950">
            ARTEMISIA
          </span>
        </div>

        <nav className="flex items-center gap-3 pointer-events-auto">
          <NuxtLink
            to="/taller"
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-colors whitespace-nowrap shrink-0"
          >
            Ingresar al Taller
          </NuxtLink>
        </nav>
      </header>

      {/* Main Interactive Hero Card */}
      <main className="relative z-20 max-w-3xl mx-auto px-4 py-6 text-center my-auto pointer-events-none">
        <div className="bg-white/95 backdrop-blur-md p-6 sm:p-10 rounded-3xl shadow-2xl border-2 border-purple-200 pointer-events-auto space-y-6">
          {/* Upgraded Vector Logo */}
          <div className="flex justify-center">
            <ArtemisiaLogo size={88} />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-700 tracking-wide">
              4° y 5° de Primaria · Edades 9–11 años · Arte, Lenguaje y Geometría Visual
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-purple-950 tracking-tight leading-tight text-balance">
              ARTEMISIA
              <span className="block text-xl sm:text-3xl text-indigo-700 mt-1 font-semibold">
                ¡Crea, Piensa y Descubre con el Arte!
              </span>
            </h1>
          </div>

          <p className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
            Explora la pizarra de trazos libres detrás de esta tarjeta o entra al taller interactivo para mezclar pigmentos, investigar luz y sombra, modelar esculturas en 3D, escuchar cápsulas sonoras y crear tu propia obra en el teatro de sombras.
          </p>

          {/* Primary Action */}
          <div className="flex items-center justify-center pt-1">
            <NuxtLink
              to="/taller"
              className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-800 text-white font-bold text-sm shadow-lg transition-transform hover:scale-[1.02] whitespace-nowrap"
            >
              Entrar al Taller de Actividades
            </NuxtLink>
          </div>

          {/* 3 Cognitive Pillars */}
          <div className="pt-6 border-t border-purple-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200">
              <span className="text-xs font-bold text-emerald-900 block">
                Observa y Predice
              </span>
              <p className="text-xs text-emerald-950 mt-1 leading-snug">
                Saberes previos, podcast con preguntas y mezcla de pigmentos por hipótesis.
              </p>
            </div>
            <div className="p-3.5 bg-purple-50/70 rounded-2xl border border-purple-200">
              <span className="text-xs font-bold text-purple-900 block">
                Planifica y Modela
              </span>
              <p className="text-xs text-purple-950 mt-1 leading-snug">
                Dibujo 2D con guías geométricas y escultura en arcilla paso a paso.
              </p>
            </div>
            <div className="p-3.5 bg-amber-50/70 rounded-2xl border border-amber-200">
              <span className="text-xs font-bold text-amber-900 block">
                Crea y Reflexiona
              </span>
              <p className="text-xs text-amber-950 mt-1 leading-snug">
                Museo interactivo, teatro narrativo con voz y tu bitácora de aprendizaje.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 p-4 text-center text-xs text-stone-600 pointer-events-none">
        <span className="bg-white/85 backdrop-blur-xs px-4 py-1.5 rounded-full border border-stone-200/80 shadow-xs pointer-events-auto">
          Pizarra de Garabatos 2D activa detrás de esta tarjeta · Arrastra para dibujar libremente
        </span>
      </footer>
    </div>
  );
};
