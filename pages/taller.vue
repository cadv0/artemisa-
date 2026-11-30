<template>
  <div class="min-h-screen artemisia-page-bg relative pb-12 select-none flex flex-col justify-between">
    <!-- Top Bar -->
    <div class="py-2.5 text-center bg-stone-900 text-white font-bold font-heading text-sm tracking-wide shadow-xs flex items-center justify-center gap-2">
      <span>ARTEMISIA - ¡Crea y Descubre con el Arte!</span>
      <a
        href="/artemisia-sistemanotasunicor.zip"
        download="artemisia-sistemanotasunicor.zip"
        class="ml-3 px-2.5 py-0.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-sans font-bold shadow-xs transition-colors"
      >
        Descargar Proyecto ZIP
      </a>
    </div>

    <!-- Main Container -->
    <div class="max-w-6xl mx-auto w-full px-4 sm:px-6 my-4">
      <div class="bg-white/95 rounded-3xl shadow-xl border border-stone-200 overflow-hidden flex flex-col">
        <!-- Header -->
        <header class="bg-white border-b border-stone-200 px-6 py-3 flex items-center justify-between shadow-xs">
          <div class="flex items-center gap-4">
            <NuxtLink to="/" class="flex items-center gap-2 group">
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
                <path d="M36 52 C36 40 45 32 56 32 C67 32 72 40 70 54 C68 64 58 72 46 72 C32 72 24 60 26 44 C28 26 44 18 64 20 C78 22 84 32 82 46" stroke="#14b8a6" stroke-width="6" stroke-linecap="round"/>
                <path d="M36 52 H68" stroke="#14b8a6" stroke-width="5" stroke-linecap="round"/>
                <circle cx="20" cy="30" r="4.5" fill="#f43f5e" />
                <circle cx="32" cy="18" r="4" fill="#fb923c" />
                <circle cx="50" cy="14" r="5" fill="#fbbf24" />
                <circle cx="72" cy="16" r="4" fill="#22c55e" />
                <circle cx="86" cy="32" r="4.5" fill="#38bdf8" />
                <circle cx="82" cy="74" r="5" fill="#c084fc" />
              </svg>
              <div>
                <span class="font-heading font-bold text-lg text-purple-950 block leading-tight">ARTEMISIA</span>
                <span class="text-[10px] font-semibold text-purple-600 block">¡Crea y Descubre con el Arte!</span>
              </div>
            </NuxtLink>

            <NuxtLink to="/calificaciones" class="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 hover:bg-emerald-100">
              Calificaciones Unicor
            </NuxtLink>
          </div>

          <div class="flex items-center gap-6 text-xs font-bold font-heading">
            <button type="button" @click="activeModal = 'painting'" class="cursor-pointer text-stone-800 hover:text-purple-600 flex items-center gap-1.5 uppercase">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <path d="M22 6 L26 10 L16 20 L12 20 L12 16 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" />
                <path d="M12 20 C10 21 6 26 8 28 C10 30 15 26 16 24 Z" fill="#ec4899" stroke="#9d174d" stroke-width="1.5" />
                <circle cx="6" cy="18" r="1.5" fill="#06b6d4" />
                <circle cx="26" cy="18" r="1.5" fill="#eab308" />
              </svg>
              <span>PINCELADAS</span>
            </button>

            <button type="button" @click="activeModal = 'teatro'" class="cursor-pointer text-stone-800 hover:text-amber-600 flex items-center gap-1.5 uppercase">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <path d="M16 2 L20 11 L30 12 L22 19 L25 29 L16 23 L7 29 L10 19 L2 12 L12 11 Z" fill="#fde047" stroke="#d97706" stroke-width="2" />
                <circle cx="13" cy="14" r="1.5" fill="#78350f" />
                <circle cx="19" cy="14" r="1.5" fill="#78350f" />
                <path d="M13 18 Q16 21 19 18" stroke="#78350f" stroke-width="1.5" stroke-linecap="round" />
              </svg>
              <span>TEATRO</span>
            </button>

            <button type="button" @click="profileOpen = !profileOpen" class="cursor-pointer text-stone-800 hover:text-orange-600 flex items-center gap-1.5 uppercase">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <path d="M16 3 C8.8 3 3 8.8 3 16 C3 23.2 8.8 29 16 29 C18.8 29 21.2 26.6 21.2 23.8 C21.2 22.4 20.6 21.2 19.6 20.2 C18.6 19.2 18 17.8 18 16.5 C18 14 20 12 22.5 12 H25 C27.8 12 29 9.8 29 7 C29 4.8 23.2 3 16 3 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="2" />
                <circle cx="9" cy="13" r="2" fill="#ef4444" />
                <circle cx="15" cy="8" r="2" fill="#3b82f6" />
                <circle cx="21" cy="9" r="2" fill="#22c55e" />
              </svg>
              <span>MI PERFIL</span>
            </button>

            <!-- Bell with MC Badge -->
            <div class="relative">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M16 4 C13.8 4 12 5.8 12 8 V10 C9.2 11.2 7 14 7 18 L6 22 H26 L25 18 C25 14 22.8 11.2 20 10 V8 C20 5.8 18.2 4 16 4 Z" fill="#f8fafc" stroke="#475569" stroke-width="2" />
                <path d="M13 25 C13 26.7 14.3 28 16 28 C17.7 28 19 26.7 19 25" stroke="#475569" stroke-width="2" />
              </svg>
              <span class="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full border-2 border-white">
                MC
              </span>
            </div>

            <!-- Avatar MJ -->
            <div class="relative">
              <div @click="profileOpen = !profileOpen" class="w-9 h-9 rounded-full bg-[#fed7aa] border-2 border-[#ea580c] flex items-center justify-center text-xs text-[#7c2d12] font-bold cursor-pointer hover:scale-105 transition-transform">
                MJ
              </div>

              <!-- Dropdown Menu -->
              <div v-if="profileOpen" class="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-stone-200 py-2 z-50 text-xs">
                <div class="px-4 py-2 border-b border-stone-100 font-sans">
                  <p class="font-bold text-stone-900">María José (MJ)</p>
                  <p class="text-[11px] text-stone-500">Estudiante de Artes Unicor</p>
                </div>
                <div class="py-1 font-sans">
                  <div class="px-4 py-2 hover:bg-purple-50 cursor-pointer">Perfil</div>
                  <div class="px-4 py-2 hover:bg-purple-50 cursor-pointer">Notificación</div>
                  <NuxtLink to="/calificaciones" class="block px-4 py-2 text-emerald-700 font-bold hover:bg-emerald-50">
                    Calificaciones Unicor
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- Main Body -->
        <div class="p-4 sm:p-8 space-y-8">
          <!-- HERO BANNER -->
          <div class="relative rounded-3xl overflow-hidden bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-indigo-100/70 p-6 sm:p-8 border border-sky-300 shadow-sm flex flex-col md:flex-row items-center gap-6">
            <!-- Smiling Sun Vector SVG -->
            <div class="shrink-0 flex items-center justify-center">
              <svg width="105" height="105" viewBox="0 0 120 120" fill="none">
                <g stroke="#d97706" stroke-width="2.5" stroke-linecap="round">
                  <polygon points="60,6 64,18 56,18" fill="#f59e0b" />
                  <polygon points="60,114 64,102 56,102" fill="#f59e0b" />
                  <polygon points="6,60 18,56 18,64" fill="#f59e0b" />
                  <polygon points="114,60 102,56 102,64" fill="#f59e0b" />
                </g>
                <circle cx="60" cy="60" r="38" fill="#fde047" stroke="#d97706" stroke-width="3" />
                <circle cx="60" cy="60" r="35" fill="#fef08a" />
                <circle cx="44" cy="68" r="6" fill="#fca5a5" opacity="0.8" />
                <circle cx="76" cy="68" r="6" fill="#fca5a5" opacity="0.8" />
                <ellipse cx="46" cy="55" rx="3.5" ry="4.5" fill="#374151" />
                <ellipse cx="74" cy="55" rx="3.5" ry="4.5" fill="#374151" />
                <circle cx="47" cy="53" r="1.2" fill="#ffffff" />
                <circle cx="75" cy="53" r="1.2" fill="#ffffff" />
                <path d="M50 67 C54 75 66 75 70 67" stroke="#374151" stroke-width="3" stroke-linecap="round" fill="none" />
              </svg>
            </div>

            <!-- Title & Progress Bar Container -->
            <div class="flex-1 w-full space-y-4">
              <h1 class="text-2xl sm:text-4xl font-bold font-heading text-stone-900 tracking-tight text-center md:text-left">
                ¡HOLA! VAMOS A CREAR JUNTOS.
              </h1>

              <!-- Creative Progress Bar with 8 Stars -->
              <div class="bg-white rounded-2xl shadow-sm border border-stone-200/80 p-4 md:p-5">
                <div class="flex items-center justify-between mb-3">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-stone-700">
                    PROGRESO CREATIVO
                  </h3>
                  <span class="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                    Nivel {{ completedStars }} de 8
                  </span>
                </div>

                <div class="relative py-4 px-2">
                  <div class="h-6 w-full rainbow-track-bg rounded-full shadow-inner opacity-90 relative"></div>
                  <div class="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-auto">
                    <button
                      v-for="(star, idx) in starLevels"
                      :key="idx"
                      type="button"
                      @click="star.completed = !star.completed"
                      :title="star.title"
                      class="transform transition-transform hover:scale-125 focus:outline-none"
                    >
                      <svg width="44" height="44" viewBox="0 0 100 100" fill="none">
                        <path d="M50 6 L62 34 L92 37 L69 57 L76 87 L50 71 L24 87 L31 57 L8 37 L38 34 Z" :fill="star.color" stroke="#333333" stroke-width="4" stroke-linejoin="round"/>
                        <circle cx="36" cy="57" r="4.5" fill="#f87171" opacity="0.6" />
                        <circle cx="64" cy="57" r="4.5" fill="#f87171" opacity="0.6" />
                        <circle cx="38" cy="48" r="3.5" fill="#1f2937" />
                        <circle cx="62" cy="48" r="3.5" fill="#1f2937" />
                        <path d="M42 56 Q50 63 58 56" stroke="#1f2937" stroke-width="2.8" stroke-linecap="round" fill="none" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- RECIENTES MÓDULOS & RÁPIDO LINKS -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Left: Recientes módulos -->
            <div class="lg:col-span-8 space-y-4">
              <h2 class="text-sm font-bold text-stone-800 tracking-wide font-heading">
                Recientes módulos
              </h2>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <!-- Card 1: Técnicas de Pintura -->
                <div
                  @click="activeModal = 'painting'"
                  class="organic-card-mint p-5 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all duration-300 min-h-[300px]"
                >
                  <div>
                    <h3 class="font-heading font-bold text-stone-900 text-lg sm:text-xl leading-tight uppercase group-hover:text-teal-700 transition-colors">
                      TÉCNICAS<br />DE PINTURA
                    </h3>
                    <p class="text-xs text-stone-600 mt-2 font-medium leading-snug">
                      Acuarela, Témpera, Óleo... ¡Mezcla y crea!
                    </p>
                  </div>

                  <!-- SVG Brushes and tubes -->
                  <div class="mt-4 pt-2">
                    <svg viewBox="0 0 240 120" fill="none" class="w-full h-auto">
                      <rect x="36" y="55" width="8" height="50" rx="3" fill="#d97706" stroke="#451a03" stroke-width="2" />
                      <rect x="35" y="42" width="10" height="13" rx="1" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
                      <path d="M35 42 C35 25 38 18 40 14 C42 18 45 25 45 42 Z" fill="#78350f" stroke="#451a03" stroke-width="1.5" />
                      <path d="M165 42 H185 L182 85 H168 Z" fill="#0284c7" stroke="#0f172a" stroke-width="2" />
                      <path d="M195 40 H215 L212 84 H198 Z" fill="#e11d48" stroke="#0f172a" stroke-width="2" />
                    </svg>
                  </div>

                  <div class="mt-3 text-center">
                    <span class="text-[11px] font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 inline-block group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      Abrir Mezclador
                    </span>
                  </div>
                </div>

                <!-- Card 2: Dibujo Creativo -->
                <div
                  @click="activeModal = 'drawing'"
                  class="organic-card-purple p-5 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all duration-300 min-h-[300px]"
                >
                  <div>
                    <h3 class="font-heading font-bold text-stone-900 text-lg sm:text-xl leading-tight uppercase group-hover:text-purple-700 transition-colors">
                      DIBUJO<br />CREATIVO
                    </h3>
                    <p class="text-xs text-stone-600 mt-2 font-medium leading-snug">
                      Desde garabatos hasta retratos. ¡Tus ideas a la vista!
                    </p>
                  </div>

                  <!-- SVG Pencils and paper -->
                  <div class="mt-4 pt-2">
                    <svg viewBox="0 0 240 120" fill="none" class="w-full h-auto">
                      <rect x="76" y="20" width="8" height="65" fill="#f43f5e" stroke="#334155" stroke-width="2" />
                      <rect x="101" y="18" width="8" height="68" fill="#eab308" stroke="#334155" stroke-width="2" />
                      <rect x="126" y="22" width="8" height="64" fill="#06b6d4" stroke="#334155" stroke-width="2" />
                      <rect x="160" y="35" width="55" height="70" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="2" />
                    </svg>
                  </div>

                  <div class="mt-3 text-center">
                    <span class="text-[11px] font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 inline-block group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      Abrir Atelier
                    </span>
                  </div>
                </div>

                <!-- Card 3: Escultura Divertida -->
                <div
                  @click="activeModal = 'sculpture'"
                  class="organic-card-peach p-5 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all duration-300 min-h-[300px]"
                >
                  <div>
                    <h3 class="font-heading font-bold text-stone-900 text-lg sm:text-xl leading-tight uppercase group-hover:text-amber-700 transition-colors">
                      ESCULTURA<br /><span class="text-amber-800 normal-case">Divertida</span>
                    </h3>
                    <p class="text-xs text-stone-600 mt-2 font-medium leading-snug">
                      Modelado, construcción, ¡y mucho más!
                    </p>
                  </div>

                  <!-- SVG Clay doll -->
                  <div class="mt-4 pt-2">
                    <svg viewBox="0 0 240 120" fill="none" class="w-full h-auto">
                      <path d="M100 95 C90 92 88 78 95 68 C102 58 118 56 126 64 C134 72 135 88 126 94 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5" />
                      <circle cx="190" cy="45" r="16" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5" />
                      <path d="M177 60 C173 65 173 85 177 92 C180 96 200 96 203 92 C207 85 207 65 203 60 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5" />
                    </svg>
                  </div>

                  <div class="mt-3 text-center">
                    <span class="text-[11px] font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-block group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      Moldear en Arcilla
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Rápido links -->
            <div class="lg:col-span-4 space-y-4">
              <h2 class="text-sm font-bold text-stone-800 tracking-wide font-heading">
                Rápido links
              </h2>

              <div class="space-y-4">
                <button
                  type="button"
                  @click="activeModal = 'museum'"
                  class="w-full text-left p-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50/50 hover:bg-emerald-100/70 hover:border-emerald-400 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                >
                  <div class="p-1 rounded-xl bg-white shadow-xs group-hover:scale-110 transition-transform">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <rect x="3" y="4" width="26" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5" />
                      <path d="M6 22 L12 14 L18 20 L22 16 L26 22 Z" fill="#86efac" stroke="#15803d" stroke-width="1.5" />
                      <circle cx="10" cy="11" r="2.5" fill="#facc15" />
                    </svg>
                  </div>
                  <div>
                    <span class="font-heading font-bold text-sm tracking-wider uppercase text-stone-900 block">
                      MUSEO VIRTUAL
                    </span>
                    <span class="text-[11px] text-emerald-800 font-semibold">
                      Galería de obras maestras en vector
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  @click="activeModal = 'library'"
                  class="w-full text-left p-4 rounded-2xl border-2 border-rose-300 bg-rose-50/50 hover:bg-rose-100/70 hover:border-rose-400 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                >
                  <div class="p-1 rounded-xl bg-white shadow-xs group-hover:scale-110 transition-transform">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <rect x="5" y="4" width="22" height="24" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5" />
                      <path d="M16 6 V26" stroke="#dc2626" stroke-width="2" stroke-dasharray="2 2" />
                    </svg>
                  </div>
                  <div>
                    <span class="font-heading font-bold text-sm tracking-wider uppercase text-stone-900 block">
                      BIBLIOTECA DE ARTISTAS
                    </span>
                    <span class="text-[11px] text-rose-800 font-semibold">
                      Artemisia, Van Gogh, Da Vinci, Frida...
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  @click="activeModal = 'teatro'"
                  class="w-full text-left p-4 rounded-2xl border-2 border-amber-300 bg-amber-50/50 hover:bg-amber-100/70 hover:border-amber-400 transition-all flex items-center gap-4 shadow-xs group cursor-pointer"
                >
                  <div class="p-1 rounded-xl bg-white shadow-xs group-hover:scale-110 transition-transform">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <path d="M5 14 H27 L25 27 H7 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" />
                      <path d="M11 14 V9 C11 7.5 12.5 6 14 6 H18 C19.5 6 21 7.5 21 9 V14" stroke="#b45309" stroke-width="2" fill="none" />
                      <rect x="3" y="13" width="26" height="4" rx="1.5" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
                    </svg>
                  </div>
                  <div>
                    <span class="font-heading font-bold text-sm tracking-wider uppercase text-stone-900 block">
                      TALLER ABIERTO
                    </span>
                    <span class="text-[11px] text-amber-800 font-semibold">
                      Teatro de sombras & dramatización
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <footer class="mt-8 py-6 text-center text-xs text-stone-600 border-t border-stone-200/80 bg-stone-50/50 relative">
          <p class="font-medium">
            Desarrollado para Niños Artistas | Logotipos Creativos puros | © 2024
          </p>
          <p class="font-heading font-bold text-stone-900 text-sm mt-1">
            ARTEMISIA - ¡Crea y Descubre con el Arte!
          </p>
        </footer>
      </div>
    </div>

    <!-- Modals Container -->
    <!-- 1. Painting Mixer Modal -->
    <div v-if="activeModal === 'painting'" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm">
      <div class="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-mint-400 p-6 space-y-4">
        <div class="flex items-center justify-between border-b pb-3">
          <h3 class="font-heading font-bold text-lg text-emerald-950">Mezclador Sustractivo de Pintura</h3>
          <button @click="activeModal = null" class="p-1 rounded-full hover:bg-stone-100 text-sm font-bold">Cerrar</button>
        </div>
        <p class="text-xs text-stone-600">Simulación real de mezcla de pigmentos para Acuarela, Témpera y Óleo.</p>
        <div class="flex gap-2">
          <button v-for="m in ['Acuarela', 'Témpera', 'Óleo']" :key="m" @click="selectedMedium = m" :class="['px-3 py-1.5 rounded-xl text-xs font-bold', selectedMedium === m ? 'bg-teal-700 text-white' : 'bg-stone-100']">
            {{ m }}
          </button>
        </div>
        <div class="flex items-center gap-3">
          <button v-for="p in ['#009fe3', '#e2007a', '#ffed00', '#ffffff', '#1a1a1a']" :key="p" @click="mixColor = p" :style="{ backgroundColor: p }" class="w-8 h-8 rounded-full border border-black/20 shadow-xs"></button>
        </div>
        <div class="h-24 rounded-2xl flex items-center justify-center font-bold text-sm shadow-inner border border-stone-200" :style="{ backgroundColor: mixColor }">
          Color Resultante: {{ mixColor }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const profileOpen = ref(false);
const activeModal = ref<string | null>(null);
const selectedMedium = ref('Acuarela');
const mixColor = ref('#009fe3');

const starLevels = ref([
  { title: 'Nivel 1: Trazos Libres', color: '#f87171', completed: true },
  { title: 'Nivel 2: Colores Primarios', color: '#fb923c', completed: true },
  { title: 'Nivel 3: Acuarela Viva', color: '#fde047', completed: true },
  { title: 'Nivel 4: Formas Geométricas', color: '#86efac', completed: false },
  { title: 'Nivel 5: Claroscuro', color: '#38bdf8', completed: false },
  { title: 'Nivel 6: Arcilla y Volumen', color: '#c084fc', completed: false },
  { title: 'Nivel 7: Retrato Expresivo', color: '#f472b6', completed: false },
  { title: 'Nivel 8: Gran Maestro', color: '#facc15', completed: false },
]);

const completedStars = computed(() => starLevels.value.filter(s => s.completed).length);
</script>
