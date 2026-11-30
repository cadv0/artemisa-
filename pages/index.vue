<template>
  <div class="relative min-h-screen bg-[#fdfaf6] overflow-hidden flex flex-col justify-between">
    <!-- Interactive 2D Drawing Canvas Background -->
    <div class="absolute inset-0 pointer-events-auto overflow-hidden">
      <canvas
        ref="canvasRef"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="stopDrawing"
        @mouseleave="stopDrawing"
        @touchstart="startDrawing"
        @touchmove="draw"
        @touchend="stopDrawing"
        class="w-full h-full cursor-crosshair touch-none"
      ></canvas>

      <!-- Drawing controls floating bar -->
      <div class="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-purple-200/80 flex flex-wrap items-center gap-3">
        <div class="text-xs font-bold text-purple-900 tracking-wide uppercase flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse"></span>
          Pizarra Libre:
        </div>

        <div class="flex items-center gap-1.5">
          <button
            v-for="c in colorOptions"
            :key="c.name"
            type="button"
            :title="c.name"
            @click="selectColor(c.value)"
            :style="{ background: c.value === 'rainbow' ? 'linear-gradient(135deg, #f43f5e, #fbbf24, #10b981, #3b82f6, #8b5cf6)' : c.value }"
            :class="[
              'w-6 h-6 rounded-full border-2 transition-transform',
              (c.value === 'rainbow' && brushType === 'rainbow') || (brushType === 'solid' && strokeColor === c.value)
                ? 'border-gray-900 scale-125 shadow-md'
                : 'border-white/80 hover:scale-110'
            ]"
          ></button>
        </div>

        <div class="flex items-center gap-2 pl-2 border-l border-gray-200 text-xs font-semibold text-gray-700">
          <span>Grosor:</span>
          <input
            type="range"
            min="2"
            max="24"
            v-model.number="lineWidth"
            class="w-16 accent-purple-600 cursor-pointer"
          />
        </div>

        <div class="flex items-center gap-1 pl-2 border-l border-gray-200">
          <button
            type="button"
            @click="clearCanvas"
            title="Limpiar pizarra"
            class="p-1.5 text-gray-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors text-xs font-bold"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>

    <!-- Header Navigation -->
    <header class="relative z-20 max-w-6xl mx-auto w-full p-4 sm:p-6 flex items-center justify-between pointer-events-none">
      <div class="flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-purple-200 pointer-events-auto">
        <svg width="36" height="36" viewBox="0 0 100 100" fill="none">
          <path d="M36 52 C36 40 45 32 56 32 C67 32 72 40 70 54 C68 64 58 72 46 72 C32 72 24 60 26 44 C28 26 44 18 64 20 C78 22 84 32 82 46" stroke="#14b8a6" stroke-width="6" stroke-linecap="round"/>
          <path d="M36 52 H68" stroke="#14b8a6" stroke-width="5" stroke-linecap="round"/>
          <circle cx="20" cy="30" r="4.5" fill="#f43f5e" />
          <circle cx="32" cy="18" r="4" fill="#fb923c" />
          <circle cx="50" cy="14" r="5" fill="#fbbf24" />
          <circle cx="72" cy="16" r="4" fill="#22c55e" />
          <circle cx="86" cy="32" r="4.5" fill="#38bdf8" />
          <circle cx="82" cy="74" r="5" fill="#c084fc" />
          <circle cx="42" cy="86" r="4.5" fill="#10b981" />
        </svg>
        <span class="font-heading font-bold text-sm tracking-tight text-purple-950">
          ARTEMISIA
        </span>
      </div>

      <div class="flex items-center gap-2 pointer-events-auto">
        <NuxtLink
          to="/taller"
          class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-all hover:scale-105"
        >
          Ir al Taller
        </NuxtLink>
        <NuxtLink
          to="/calificaciones"
          class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all hover:scale-105 flex items-center gap-1.5"
        >
          <span>Sistema Unicor</span>
        </NuxtLink>
      </div>
    </header>

    <!-- Main Welcome Card -->
    <main class="relative z-20 max-w-3xl mx-auto px-4 py-8 text-center my-auto pointer-events-none">
      <div class="bg-white/95 backdrop-blur-md p-6 sm:p-10 rounded-3xl shadow-2xl border-4 border-purple-200 pointer-events-auto">
        <div class="flex justify-center mb-4">
          <div class="p-4 bg-purple-50 rounded-3xl border-2 border-purple-200 shadow-inner inline-block">
            <svg width="74" height="74" viewBox="0 0 100 100" fill="none">
              <path d="M36 52 C36 40 45 32 56 32 C67 32 72 40 70 54 C68 64 58 72 46 72 C32 72 24 60 26 44 C28 26 44 18 64 20 C78 22 84 32 82 46" stroke="#14b8a6" stroke-width="6" stroke-linecap="round"/>
              <path d="M36 52 H68" stroke="#14b8a6" stroke-width="5" stroke-linecap="round"/>
              <circle cx="20" cy="30" r="4.5" fill="#f43f5e" />
              <circle cx="32" cy="18" r="4" fill="#fb923c" />
              <circle cx="50" cy="14" r="5" fill="#fbbf24" />
              <circle cx="72" cy="16" r="4" fill="#22c55e" />
              <circle cx="86" cy="32" r="4.5" fill="#38bdf8" />
              <circle cx="88" cy="54" r="4" fill="#818cf8" />
              <circle cx="82" cy="74" r="5" fill="#c084fc" />
              <circle cx="64" cy="86" r="4" fill="#ec4899" />
              <circle cx="42" cy="86" r="4.5" fill="#10b981" />
              <circle cx="22" cy="74" r="4" fill="#f59e0b" />
            </svg>
          </div>
        </div>

        <span class="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
          Plataforma Pedagógica y Creativa Infantil
        </span>

        <h1 class="text-3xl sm:text-5xl font-bold font-heading text-purple-950 tracking-tight leading-tight mb-4">
          ARTEMISIA
          <span class="block text-2xl sm:text-3xl text-indigo-700 mt-1 font-semibold">
            ¡Crea y Descubre con el Arte!
          </span>
        </h1>

        <p class="text-sm sm:text-base text-stone-600 max-w-xl mx-auto leading-relaxed mb-8">
          Espacio educativo de experimentación plástica donde la imaginación infantil se encuentra con el rigor académico de la Universidad de Córdoba (Unicor). ¡Raya libremente en esta pantalla con el ratón o tus dedos o ingresa al taller!
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink
            to="/taller"
            class="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-800 text-white font-bold text-sm shadow-xl transition-transform hover:scale-105"
          >
            Ingresar a la Plataforma Artemisia (/taller)
          </NuxtLink>

          <NuxtLink
            to="/calificaciones"
            class="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition-transform hover:scale-105"
          >
            Sistema Calificaciones Unicor (/calificaciones)
          </NuxtLink>
        </div>

        <div class="mt-8 pt-6 border-t border-purple-100 grid grid-cols-3 gap-3 text-left">
          <div class="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
              Pintura
            </span>
            <p class="text-[11px] text-emerald-950 font-semibold mt-0.5">
              Mezclador sustractivo de pigmentos en tiempo real
            </p>
          </div>
          <div class="p-3 bg-purple-50 rounded-2xl border border-purple-200">
            <span class="text-[11px] font-bold uppercase tracking-wider text-purple-800 block">
              Dibujo
            </span>
            <p class="text-[11px] text-purple-950 font-semibold mt-0.5">
              Atelier 2D con lápices, paleta y descarga PNG
            </p>
          </div>
          <div class="p-3 bg-amber-50 rounded-2xl border border-amber-200">
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
              Escultura
            </span>
            <p class="text-[11px] text-amber-950 font-semibold mt-0.5">
              Generador paramétrico SVG de personajes de barro
            </p>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="relative z-20 p-4 text-center text-xs text-stone-500 pointer-events-none">
      <span class="bg-white/80 backdrop-blur-xs px-4 py-1.5 rounded-full border border-stone-200/80 shadow-xs pointer-events-auto">
        Pizarra de Garabatos 2D activa detrás de este contenido | Toca y arrastra para dibujar libremente
      </span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const canvasRef = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
const isDrawing = ref(false);
const strokeColor = ref('#8b5cf6');
const lineWidth = ref(6);
const brushType = ref<'solid' | 'rainbow'>('rainbow');
let rainbowHue = 0;

const colorOptions = [
  { name: 'Arcoíris', value: 'rainbow' },
  { name: 'Violeta', value: '#8b5cf6' },
  { name: 'Cereza', value: '#f43f5e' },
  { name: 'Cian', value: '#06b6d4' },
  { name: 'Sol', value: '#eab308' },
  { name: 'Menta', value: '#10b981' },
];

const selectColor = (val: string) => {
  if (val === 'rainbow') {
    brushType.value = 'rainbow';
  } else {
    brushType.value = 'solid';
    strokeColor.value = val;
  }
};

const handleResize = () => {
  const canvas = canvasRef.current;
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ctx = canvas.getContext('2d');
};

onMounted(() => {
  handleResize();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});

const getCoords = (e: MouseEvent | TouchEvent) => {
  const canvas = canvasRef.current;
  if (!canvas) return { x: 0, y: 0 };
  const rect = canvas.getBoundingClientRect();
  if ('touches' in e && e.touches.length > 0) {
    return {
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
    };
  }
  const me = e as MouseEvent;
  return {
    x: me.clientX - rect.left,
    y: me.clientY - rect.top,
  };
};

const startDrawing = (e: MouseEvent | TouchEvent) => {
  isDrawing.value = true;
  if (!ctx) return;
  const { x, y } = getCoords(e);
  ctx.beginPath();
  ctx.moveTo(x, y);
};

const draw = (e: MouseEvent | TouchEvent) => {
  if (!isDrawing.value || !ctx) return;
  const { x, y } = getCoords(e);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lineWidth.value;

  if (brushType.value === 'rainbow') {
    rainbowHue = (rainbowHue + 4) % 360;
    ctx.strokeStyle = `hsl(${rainbowHue}, 85%, 60%)`;
  } else {
    ctx.strokeStyle = strokeColor.value;
  }

  ctx.lineTo(x, y);
  ctx.stroke();
};

const stopDrawing = () => {
  isDrawing.value = false;
  if (ctx) ctx.closePath();
};

const clearCanvas = () => {
  const canvas = canvasRef.current;
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};
</script>
