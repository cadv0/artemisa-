import React, { useState, useEffect } from 'react';
import {
  SunHero,
  PaintingIllustration,
  DrawingIllustration,
  SculptureIllustration,
  MuseumIcon,
  LibraryIcon,
  ToolboxIcon,
  CognitiveBrainIcon,
  SmilingStar,
  ExternalLinkSvg,
} from '../components/SvgIcons';
import { Navbar } from '../components/Navbar';
import { CreativeStarsProgress } from '../components/CreativeStarsProgress';
import { PaintingMixerModal } from '../components/PaintingMixerModal';
import { DrawingStudioModal } from '../components/DrawingStudioModal';
import { SculptureStudioModal } from '../components/SculptureStudioModal';
import { MuseumModal } from '../components/MuseumModal';
import { ArtistsLibraryModal } from '../components/ArtistsLibraryModal';
import { TeatroModal } from '../components/TeatroModal';
import { CognitiveLabModal } from '../components/CognitiveLabModal';
import { CURATED_DIGITAL_RESOURCES } from '../data/actCurriculum';
import { CreativeLevel } from '../types';

const STATIONS_STORAGE_KEY = 'artemisia_completed_stations_v1';

export const WorkshopPage: React.FC = () => {
  const [paintingModalOpen, setPaintingModalOpen] = useState(false);
  const [drawingModalOpen, setDrawingModalOpen] = useState(false);
  const [sculptureModalOpen, setSculptureModalOpen] = useState(false);
  const [museumModalOpen, setMuseumModalOpen] = useState(false);
  const [libraryModalOpen, setLibraryModalOpen] = useState(false);
  const [teatroModalOpen, setTeatroModalOpen] = useState(false);
  const [cognitiveLabOpen, setCognitiveLabOpen] = useState(false);
  const [cognitiveLabTab, setCognitiveLabTab] = useState<'saberes' | 'podcast' | 'logica' | 'metacognicion'>('saberes');

  const [completedLevels, setCompletedLevels] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STATIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [1];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STATIONS_STORAGE_KEY, JSON.stringify(completedLevels));
    } catch {
      // ignore storage errors
    }
  }, [completedLevels]);

  const markStationComplete = (level: number) => {
    setCompletedLevels((prev) => (prev.includes(level) ? prev : [...prev, level]));
  };

  const toggleStationComplete = (level: number) => {
    setCompletedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const launchModule = (target: CreativeLevel['targetModule'], stationLevel?: number) => {
    if (target === 'painting') setPaintingModalOpen(true);
    else if (target === 'drawing') setDrawingModalOpen(true);
    else if (target === 'sculpture') setSculptureModalOpen(true);
    else if (target === 'museum') setMuseumModalOpen(true);
    else if (target === 'library') setLibraryModalOpen(true);
    else if (target === 'teatro') setTeatroModalOpen(true);
    else if (target === 'cognitive') {
      if (stationLevel === 5) setCognitiveLabTab('logica');
      else if (stationLevel === 8) setCognitiveLabTab('metacognicion');
      else setCognitiveLabTab('saberes');
      setCognitiveLabOpen(true);
    }
  };

  const learningJourneySteps = [
    {
      step: 'Paso 1 · Saberes Previos',
      title: 'Conecta lo que ya sabes',
      description: 'Empareja conceptos de color, luz y forma antes de empezar a crear.',
      actionLabel: 'Abrir Hoja Interactiva',
      onClick: () => {
        setCognitiveLabTab('saberes');
        setCognitiveLabOpen(true);
      },
    },
    {
      step: 'Paso 2 · Escucha y Observa',
      title: 'Podcast y Museo Virtual',
      description: 'Escucha la historia de Artemisia, responde pausas y analiza obras maestras.',
      actionLabel: 'Escuchar Cápsula',
      onClick: () => {
        setCognitiveLabTab('podcast');
        setCognitiveLabOpen(true);
      },
    },
    {
      step: 'Paso 3 · Formula Hipótesis',
      title: 'Laboratorio de Pigmentos',
      description: 'Predice qué colores debes mezclar y comprueba el resultado con agua o aceite.',
      actionLabel: 'Mezclar Pigmentos',
      onClick: () => setPaintingModalOpen(true),
    },
    {
      step: 'Paso 4 · Planifica y Modela',
      title: 'Dibujo 2D y Escultura 3D',
      description: 'Construye figuras desde formas geométricas y moldea tu escultura hasta hornearla.',
      actionLabel: 'Modelar Escultura',
      onClick: () => setSculptureModalOpen(true),
    },
    {
      step: 'Paso 5 · Crea y Reflexiona',
      title: 'Teatro y Bitácora Mental',
      description: 'Escribe tu propio diálogo en escena y anota qué estrategia te ayudó a aprender.',
      actionLabel: 'Escribir Reflexión',
      onClick: () => {
        setCognitiveLabTab('metacognicion');
        setCognitiveLabOpen(true);
      },
    },
  ];

  return (
    <div className="min-h-screen artemisia-page-bg relative pb-12 flex flex-col justify-between">
      {/* Main App Container */}
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 my-4">
        <div className="bg-white/95 rounded-3xl shadow-xl border border-stone-200 overflow-hidden flex flex-col">
          <Navbar
            onOpenPainting={() => setPaintingModalOpen(true)}
            onOpenDrawing={() => setDrawingModalOpen(true)}
            onOpenTeatro={() => setTeatroModalOpen(true)}
            onOpenCognitiveLab={() => {
              setCognitiveLabTab('saberes');
              setCognitiveLabOpen(true);
            }}
          />

          <div className="p-4 sm:p-8 space-y-8">
            {/* HERO BANNER */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-sky-100/80 via-indigo-50/70 to-purple-100/70 p-6 sm:p-8 border border-sky-200 shadow-xs flex flex-col md:flex-row items-center gap-6">
              <div className="shrink-0 flex items-center justify-center">
                <SunHero size={100} />
              </div>

              <div className="flex-1 w-full space-y-4">
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-xs font-bold text-indigo-800">
                    4° y 5° de Primaria · Explora, observa, predice y crea paso a paso
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-bold font-heading text-stone-900 tracking-tight text-balance">
                    ¡Hola! Vamos a pensar y crear juntos.
                  </h1>
                </div>

                {/* 8 Cognitive Stations */}
                <CreativeStarsProgress
                  completedLevels={completedLevels}
                  onToggleComplete={toggleStationComplete}
                  onLaunchModule={launchModule}
                />
              </div>
            </div>

            {/* TWO COLUMNS: ATELIER MODULES & COGNITIVE RESOURCES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: 3 Core Ateliers */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-stone-900 font-heading">
                    Talleres de Creación y Pensamiento
                  </h2>
                  <span className="text-xs text-stone-500 font-medium">
                    Cada taller entrena una habilidad mental distinta
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {/* Card 1: Técnicas de Pintura */}
                  <button
                    type="button"
                    onClick={() => setPaintingModalOpen(true)}
                    className="organic-card-mint p-5 text-left flex flex-col justify-between cursor-pointer group hover:-translate-y-1 transition-all duration-200 min-h-[310px]"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-teal-800 block mb-1">
                        Hipótesis y Mezcla · Intermedio
                      </span>
                      <h3 className="font-heading font-bold text-stone-900 text-lg leading-tight uppercase group-hover:text-teal-700 transition-colors">
                        Técnicas de Pintura
                      </h3>
                      <p className="text-xs text-stone-600 mt-2 font-medium leading-snug">
                        Predice colores, dosifica gotas de pigmento y controla la dilución en acuarela, témpera u óleo.
                      </p>
                    </div>

                    <div className="mt-4 pt-2">
                      <PaintingIllustration />
                    </div>

                    <span className="mt-3 text-xs font-bold text-teal-800 group-hover:underline">
                      Abrir Mezclador →
                    </span>
                  </button>

                  {/* Card 2: Dibujo Creativo */}
                  <button
                    type="button"
                    onClick={() => setDrawingModalOpen(true)}
                    className="organic-card-purple p-5 text-left flex flex-col justify-between cursor-pointer group hover:-translate-y-1 transition-all duration-200 min-h-[310px]"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-purple-800 block mb-1">
                        Atención y Luz · Básico
                      </span>
                      <h3 className="font-heading font-bold text-stone-900 text-lg leading-tight uppercase group-hover:text-purple-700 transition-colors">
                        Dibujo Creativo
                      </h3>
                      <p className="text-xs text-stone-600 mt-2 font-medium leading-snug">
                        Usa la guía de figuras y luz lateral para planificar tus trazos y corregir paso a paso.
                      </p>
                    </div>

                    <div className="mt-4 pt-2">
                      <DrawingIllustration />
                    </div>

                    <span className="mt-3 text-xs font-bold text-purple-800 group-hover:underline">
                      Abrir Atelier 2D →
                    </span>
                  </button>

                  {/* Card 3: Escultura Divertida */}
                  <button
                    type="button"
                    onClick={() => setSculptureModalOpen(true)}
                    className="organic-card-peach p-5 text-left flex flex-col justify-between cursor-pointer group hover:-translate-y-1 transition-all duration-200 min-h-[310px]"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-amber-800 block mb-1">
                        Planificación 3D · Intermedio
                      </span>
                      <h3 className="font-heading font-bold text-stone-900 text-lg leading-tight uppercase group-hover:text-amber-700 transition-colors">
                        Escultura en Arcilla
                      </h3>
                      <p className="text-xs text-stone-600 mt-2 font-medium leading-snug">
                        Arma tu figura por etapas: estructura base, rasgos, textura y cocción en horno a 980 °C.
                      </p>
                    </div>

                    <div className="mt-4 pt-2">
                      <SculptureIllustration />
                    </div>

                    <span className="mt-3 text-xs font-bold text-amber-900 group-hover:underline">
                      Moldear en Arcilla →
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Column: Cognitive Lab + Cultural / Narrative Modules */}
              <div className="lg:col-span-4 space-y-4">
                <h2 className="text-base font-bold text-stone-900 font-heading">
                  Actividades y Desafíos
                </h2>

                <div className="space-y-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCognitiveLabTab('saberes');
                      setCognitiveLabOpen(true);
                    }}
                    className="w-full text-left p-4 rounded-2xl border-2 border-indigo-300 bg-indigo-50/70 hover:bg-indigo-100/80 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                  >
                    <div className="p-1.5 rounded-xl bg-white shadow-xs group-hover:scale-105 transition-transform">
                      <CognitiveBrainIcon size={32} />
                    </div>
                    <div>
                      <span className="font-heading font-bold text-sm uppercase text-indigo-950 block">
                        Retos Cognitivos
                      </span>
                      <span className="text-xs text-indigo-800 font-semibold">
                        Saberes previos, podcast, lógica y bitácora
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMuseumModalOpen(true)}
                    className="w-full text-left p-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100/70 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                  >
                    <div className="p-1.5 rounded-xl bg-white shadow-xs group-hover:scale-105 transition-transform">
                      <MuseumIcon size={32} />
                    </div>
                    <div>
                      <span className="font-heading font-bold text-sm uppercase text-stone-900 block">
                        Museo Virtual
                      </span>
                      <span className="text-xs text-emerald-800 font-semibold">
                        Observa obras maestras y resuelve pistas
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLibraryModalOpen(true)}
                    className="w-full text-left p-4 rounded-2xl border-2 border-rose-300 bg-rose-50/60 hover:bg-rose-100/70 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                  >
                    <div className="p-1.5 rounded-xl bg-white shadow-xs group-hover:scale-105 transition-transform">
                      <LibraryIcon size={32} />
                    </div>
                    <div>
                      <span className="font-heading font-bold text-sm uppercase text-stone-900 block">
                        Biblioteca de Artistas
                      </span>
                      <span className="text-xs text-rose-800 font-semibold">
                        Historias y secretos de grandes pintores
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTeatroModalOpen(true)}
                    className="w-full text-left p-4 rounded-2xl border-2 border-amber-300 bg-amber-50/60 hover:bg-amber-100/70 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                  >
                    <div className="p-1.5 rounded-xl bg-white shadow-xs group-hover:scale-105 transition-transform">
                      <ToolboxIcon size={32} />
                    </div>
                    <div>
                      <span className="font-heading font-bold text-sm uppercase text-stone-900 block">
                        Teatro de Sombras
                      </span>
                      <span className="text-xs text-amber-900 font-semibold">
                        Crea diálogos, cambia luces y escúchalos
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* 5-STEP LEARNING ADVENTURE */}
            <section className="pt-4 border-t border-stone-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900 font-heading">
                  Tu Camino de Aprendizaje en 5 Pasos
                </h2>
                <p className="text-xs text-stone-600">
                  Sigue el recorrido en orden para activar tus conocimientos, investigar con audio e imagen, experimentar y reflexionar.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
                {learningJourneySteps.map((item) => (
                  <button
                    key={item.step}
                    type="button"
                    onClick={item.onClick}
                    className="text-left p-4 rounded-2xl bg-stone-50 hover:bg-white border border-stone-200 hover:border-indigo-300 transition-all flex flex-col justify-between space-y-3 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-indigo-700 block">
                        {item.step}
                      </span>
                      <h3 className="text-xs font-bold text-stone-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-stone-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-purple-700">
                      {item.actionLabel} →
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* CURATED INTERACTIVE SIMULATIONS & RESOURCES FOR STUDENTS */}
            <section className="pt-4 border-t border-stone-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900 font-heading">
                  Explora Simuladores, Juegos y Museos del Mundo
                </h2>
                <p className="text-xs text-stone-600">
                  Recursos digitales abiertos para seguir practicando color, observación visual y narración interactiva.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CURATED_DIGITAL_RESOURCES.map((res) => (
                  <a
                    key={res.id}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-white border border-stone-200 hover:border-indigo-300 hover:shadow-sm transition-all flex flex-col justify-between space-y-2"
                  >
                    <div className="space-y-1">
                      <div className="text-[11px] text-stone-500 font-medium">
                        {res.format} · {res.platform} · {res.difficulty}
                      </div>
                      <h3 className="text-sm font-bold text-stone-900 font-heading flex items-center justify-between gap-2">
                        <span>{res.title}</span>
                        <ExternalLinkSvg size={14} className="text-indigo-600 shrink-0" />
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">{res.description}</p>
                    </div>
                    <span className="text-[11px] font-bold text-indigo-700">
                      Entrenas: {res.cognitiveFocus}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </div>

          {/* Footer */}
          <footer className="mt-4 py-6 px-6 text-center text-xs text-stone-600 border-t border-stone-200/80 bg-stone-50/50 relative">
            <p className="font-heading font-bold text-stone-900 text-sm">
              ARTEMISIA · ¡Crea, Piensa y Descubre con el Arte!
            </p>
            <p className="mt-1 text-stone-500">
              Taller interactivo de creación plástica, observación y pensamiento creativo
            </p>

            <div className="absolute bottom-4 left-6 pointer-events-none hidden sm:block">
              <SmilingStar color="#38bdf8" size={28} />
            </div>
            <div className="absolute bottom-4 right-6 pointer-events-none hidden sm:block">
              <SmilingStar color="#f87171" size={28} />
            </div>
          </footer>
        </div>
      </div>

      {/* Interactive Modals */}
      <PaintingMixerModal
        isOpen={paintingModalOpen}
        onClose={() => setPaintingModalOpen(false)}
        onCompleteMission={() => markStationComplete(4)}
      />
      <DrawingStudioModal
        isOpen={drawingModalOpen}
        onClose={() => setDrawingModalOpen(false)}
        onCompleteMission={() => markStationComplete(1)}
      />
      <SculptureStudioModal
        isOpen={sculptureModalOpen}
        onClose={() => setSculptureModalOpen(false)}
        onCompleteMission={() => markStationComplete(6)}
      />
      <MuseumModal
        isOpen={museumModalOpen}
        onClose={() => setMuseumModalOpen(false)}
        onCompleteMission={() => markStationComplete(3)}
      />
      <ArtistsLibraryModal
        isOpen={libraryModalOpen}
        onClose={() => setLibraryModalOpen(false)}
      />
      <TeatroModal
        isOpen={teatroModalOpen}
        onClose={() => setTeatroModalOpen(false)}
        onCompleteMission={() => markStationComplete(7)}
      />
      <CognitiveLabModal
        isOpen={cognitiveLabOpen}
        onClose={() => setCognitiveLabOpen(false)}
        initialTab={cognitiveLabTab}
        onCompleteStation={markStationComplete}
      />
    </div>
  );
};
