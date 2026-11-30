<template>
  <div class="min-h-screen bg-stone-100 flex flex-col justify-between select-none">
    <!-- Header -->
    <header class="bg-emerald-900 text-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="#15803d" stroke="#166534" stroke-width="2" />
            <path d="M20 11 L31 16 L20 21 L9 16 Z" fill="#ffffff" />
            <path d="M14 18.5 V24 C14 26 20 28 20 28 C20 28 26 26 26 24 V18.5" fill="#86efac" />
          </svg>
          <div>
            <span class="text-[11px] font-bold text-emerald-300 uppercase tracking-widest block">
              Universidad de Córdoba • Sistema Académico Unicor
            </span>
            <h1 class="text-lg sm:text-xl font-bold font-heading leading-tight">
              Facultad de Educación y Ciencias Humanas - Bellas Artes
            </h1>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <NuxtLink
            to="/taller"
            class="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            Volver al Taller Artemisia
          </NuxtLink>
        </div>
      </div>

      <!-- Tabs -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 text-xs font-bold border-t border-emerald-800/60 pt-2 pb-1">
        <button
          type="button"
          @click="activeTab = 'grades'"
          :class="['px-4 py-2 rounded-t-xl transition-all', activeTab === 'grades' ? 'bg-stone-100 text-emerald-950 font-bold' : 'text-emerald-200 hover:text-white']"
        >
          Calificaciones ({{ grades.length }})
        </button>
        <button
          type="button"
          @click="activeTab = 'students'"
          :class="['px-4 py-2 rounded-t-xl transition-all', activeTab === 'students' ? 'bg-stone-100 text-emerald-950 font-bold' : 'text-emerald-200 hover:text-white']"
        >
          Alumnos ({{ students.length }})
        </button>
        <button
          type="button"
          @click="activeTab = 'subjects'"
          :class="['px-4 py-2 rounded-t-xl transition-all', activeTab === 'subjects' ? 'bg-stone-100 text-emerald-950 font-bold' : 'text-emerald-200 hover:text-white']"
        >
          Asignaturas ({{ subjects.length }})
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6 flex-1">
      <!-- Search & Filters -->
      <div class="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar alumno, cédula o asignatura..."
          class="flex-1 min-w-[200px] p-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-sans"
        />

        <div class="flex items-center gap-2">
          <button
            @click="modalOpen = true"
            class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
          >
            Nueva Calificación
          </button>
        </div>
      </div>

      <!-- Grades Table -->
      <div v-if="activeTab === 'grades'" class="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <table class="w-full text-left text-xs font-sans">
          <thead class="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[11px] font-bold">
            <tr>
              <th class="py-3 px-4">Estudiante / Cédula</th>
              <th class="py-3 px-4">Asignatura</th>
              <th class="py-3 px-4 text-center">Corte 1 (30%)</th>
              <th class="py-3 px-4 text-center">Corte 2 (30%)</th>
              <th class="py-3 px-4 text-center">Corte 3 (40%)</th>
              <th class="py-3 px-4 text-center">Definitiva</th>
              <th class="py-3 px-4 text-center">Estado</th>
              <th class="py-3 px-4 text-right">Acción</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-100">
            <tr v-for="g in filteredGrades" :key="g.id" class="hover:bg-stone-50">
              <td class="py-3 px-4 font-bold">{{ g.studentName }} <span class="text-stone-400 block text-[10px]">CC: {{ g.studentId }}</span></td>
              <td class="py-3 px-4">{{ g.subjectName }}</td>
              <td class="py-3 px-4 text-center">{{ g.corte1 }}</td>
              <td class="py-3 px-4 text-center">{{ g.corte2 }}</td>
              <td class="py-3 px-4 text-center">{{ g.corte3 }}</td>
              <td class="py-3 px-4 text-center font-bold text-emerald-800">{{ g.finalGrade }}</td>
              <td class="py-3 px-4 text-center">
                <span :class="g.finalGrade >= 3.0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'" class="px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {{ g.finalGrade >= 3.0 ? 'Aprobado' : 'Reprobado' }}
                </span>
              </td>
              <td class="py-3 px-4 text-right">
                <button @click="deleteGrade(g.id)" class="text-rose-600 hover:underline font-bold">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Students Table -->
      <div v-if="activeTab === 'students'" class="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <table class="w-full text-left text-xs font-sans">
          <thead class="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[11px] font-bold">
            <tr>
              <th class="py-3 px-4">Cédula</th>
              <th class="py-3 px-4">Nombre Completo</th>
              <th class="py-3 px-4">Correo Institucional</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-100">
            <tr v-for="s in students" :key="s.id" class="hover:bg-stone-50">
              <td class="py-3 px-4 font-mono font-bold">{{ s.id }}</td>
              <td class="py-3 px-4 font-semibold">{{ s.name }}</td>
              <td class="py-3 px-4 font-mono text-stone-600">{{ s.email }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Subjects Table -->
      <div v-if="activeTab === 'subjects'" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div v-for="sub in subjects" :key="sub.code" class="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
          <span class="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold">{{ sub.code }}</span>
          <h4 class="font-bold text-sm text-stone-900 mt-2">{{ sub.name }}</h4>
        </div>
      </div>
    </main>

    <!-- Modal Form -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-xs">
      <div class="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl border-4 border-emerald-300">
        <h3 class="font-bold text-base text-emerald-950">Registrar Calificación Unicor</h3>
        <div class="space-y-2 text-xs">
          <input v-model="form.studentName" placeholder="Nombre Alumno" class="w-full p-2 border rounded-xl" />
          <input v-model="form.studentId" placeholder="Cédula" class="w-full p-2 border rounded-xl font-mono" />
          <input v-model="form.subjectName" placeholder="Asignatura" class="w-full p-2 border rounded-xl" />
          <div class="grid grid-cols-3 gap-2">
            <input v-model.number="form.corte1" type="number" step="0.1" min="1.0" max="5.0" placeholder="Corte 1 (30%)" class="p-2 border rounded-xl text-center" />
            <input v-model.number="form.corte2" type="number" step="0.1" min="1.0" max="5.0" placeholder="Corte 2 (30%)" class="p-2 border rounded-xl text-center" />
            <input v-model.number="form.corte3" type="number" step="0.1" min="1.0" max="5.0" placeholder="Corte 3 (40%)" class="p-2 border rounded-xl text-center" />
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button @click="modalOpen = false" class="px-4 py-2 bg-stone-100 rounded-xl text-xs font-bold">Cancelar</button>
          <button @click="saveGrade" class="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold">Guardar</button>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-white border-t border-stone-200 py-4 text-center text-xs text-stone-500">
      Universidad de Córdoba - Colombia | Sistema de Calificaciones Integrado con Taller Artemisia
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';

const activeTab = ref<'grades' | 'students' | 'subjects'>('grades');
const searchQuery = ref('');
const modalOpen = ref(false);

const form = ref({
  studentName: '',
  studentId: '',
  subjectName: 'Técnicas de Pintura I',
  corte1: 4.5,
  corte2: 4.0,
  corte3: 4.2
});

const students = ref([
  { id: '1067894521', name: 'María José Martínez', email: 'mmartinez@correo.unicordoba.edu.co' },
  { id: '1065432198', name: 'Carlos Andrés Vega', email: 'cvega@correo.unicordoba.edu.co' },
  { id: '1069871234', name: 'Valentina Sofía Gómez', email: 'vgomez@correo.unicordoba.edu.co' }
]);

const subjects = ref([
  { code: 'ART-101', name: 'Técnicas de Pintura y Pigmentología' },
  { code: 'ART-202', name: 'Dibujo Artístico y Expresión Infantil' },
  { code: 'ART-303', name: 'Escultura, Cerámica y Modelado' }
]);

const grades = ref([
  { id: '1', studentId: '1067894521', studentName: 'María José Martínez', subjectName: 'Técnicas de Pintura', corte1: 4.8, corte2: 4.6, corte3: 4.9, finalGrade: 4.78 },
  { id: '2', studentId: '1065432198', studentName: 'Carlos Andrés Vega', subjectName: 'Dibujo Artístico', corte1: 3.5, corte2: 3.8, corte3: 4.0, finalGrade: 3.79 }
]);

onMounted(() => {
  const stored = localStorage.getItem('unicor_grades_vue');
  if (stored) {
    try {
      grades.value = JSON.parse(stored);
    } catch {}
  }
});

const filteredGrades = computed(() => {
  if (!searchQuery.value) return grades.value;
  const q = searchQuery.value.toLowerCase();
  return grades.value.filter(g =>
    g.studentName.toLowerCase().includes(q) ||
    g.studentId.includes(q) ||
    g.subjectName.toLowerCase().includes(q)
  );
});

const saveGrade = () => {
  if (!form.value.studentName) return;
  const def = (form.value.corte1 * 0.3) + (form.value.corte2 * 0.3) + (form.value.corte3 * 0.4);
  const newRec = {
    id: String(Date.now()),
    studentId: form.value.studentId || '1060000000',
    studentName: form.value.studentName,
    subjectName: form.value.subjectName,
    corte1: form.value.corte1,
    corte2: form.value.corte2,
    corte3: form.value.corte3,
    finalGrade: Math.round(def * 100) / 100
  };
  grades.value.unshift(newRec);
  localStorage.setItem('unicor_grades_vue', JSON.stringify(grades.value));
  modalOpen.value = false;
};

const deleteGrade = (id: string) => {
  grades.value = grades.value.filter(g => g.id !== id);
  localStorage.setItem('unicor_grades_vue', JSON.stringify(grades.value));
};
</script>
