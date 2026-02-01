<template>
  <div class="p-4">
    <!-- Encabezado -->
    <div class="mb-4">
      <h1 class="text-2xl font-bold text-[#1C9A82]">Recetas</h1>
      <div class="text-gray-500 text-sm">Receta e indicaciones</div>
      <nav class="text-xs text-gray-400 mt-1 flex items-center gap-1">
        <span>Inicio</span>
        <span class="mx-1">&gt;</span>
        <span>Pacientes</span>
        <span class="mx-1">&gt;</span>
        <span class="text-[#1C9A82] font-semibold">Datos personales</span>
      </nav>
    </div>

    <!-- Menú de pestañas -->
    <div class="flex gap-2 border-b border-gray-200 mb-6 overflow-x-auto">
      <button
        class="px-4 py-2 text-gray-500 hover:text-[#1C9A82] border-b-2 border-transparent hover:border-[#1C9A82] font-medium"
      >
        Ficha clínica
      </button>
      <button
        class="px-4 py-2 text-gray-500 hover:text-[#1C9A82] border-b-2 border-transparent hover:border-[#1C9A82] font-medium"
      >
        Historia clínica
      </button>
      <button
        class="px-4 py-2 text-gray-500 hover:text-[#1C9A82] border-b-2 border-transparent hover:border-[#1C9A82] font-medium"
      >
        Notas de evolución
      </button>
      <button
        class="px-4 py-2 text-gray-500 hover:text-[#1C9A82] border-b-2 border-transparent hover:border-[#1C9A82] font-medium"
      >
        Especialidad
      </button>
      <button
        class="px-4 py-2 text-gray-500 hover:text-[#1C9A82] border-b-2 border-transparent hover:border-[#1C9A82] font-medium"
      >
        Archivos
      </button>
      <button
        class="px-4 py-2 text-[#1C9A82] border-b-2 border-[#1C9A82] font-semibold"
      >
        Recetas
      </button>
    </div>

    <!-- Layout principal -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
      <!-- Columna izquierda: Paciente -->
      <div class="md:col-span-3">
        <PacienteCard :paciente="paciente" />
      </div>
      <!-- Columna central: Formulario receta -->
      <div class="md:col-span-6">
        <RecetaForm @volver="volver" />
      </div>
      <!-- Columna derecha: Clínica/médico -->
      <div class="md:col-span-3">
        <ClinicaInfo :clinica="clinica" :medico="medico" />
      </div>
    </div>
  </div>
</template>

<script setup>
import PacienteCard from "../components/PacienteCard.vue";
import RecetaForm from "../components/RecetaForm.vue";
import ClinicaInfo from "../components/ClinicaInfo.vue";

import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// Mock data paciente
const paciente = ref({
  nombre: "María López Pérez",
  edad: 34,
  peso: 62,
  temperatura: 36.7,
  presion: "120/80",
  fc: 78,
  fr: 16,
  spo2: 98,
});

// Mock data clínica y médico
const clinica = ref({
  nombre: "Clínica Sanare",
  info: "Av. Salud 123, Col. Centro, CDMX",
});
const medico = ref({
  nombre: "Dr. Juan Carlos Moscoso",
  cedula: "1234567",
  academico: "Especialista en Medicina Interna, UNAM",
  asociaciones: "Asociación Mexicana de Medicina, Colegio Nacional de Médicos",
});

function volver() {
  router.push("/internal/expedientes");
}
</script>

<style scoped>
/* Personalización mínima, el resto lo maneja Tailwind */
</style>
