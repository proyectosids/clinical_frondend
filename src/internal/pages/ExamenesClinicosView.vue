<template>
  <div class="p-4 lg:p-8 bg-gray-50 min-h-screen">
    <!-- Encabezado y breadcrumb -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-[#1C9A82]">Exámenes de laboratorio</h1>
      <div class="text-gray-500 text-sm mb-2">
        Solicitud de estudios clínicos para el paciente
      </div>
      <nav class="text-xs text-gray-400 flex gap-2 items-center mb-4">
        <span>Inicio</span>
        <span class="mx-1">&gt;</span>
        <span>Pacientes</span>
        <span class="mx-1">&gt;</span>
        <span class="text-[#1C9A82] font-semibold">Datos personales</span>
      </nav>
      <!-- Tabs -->
      <div class="flex flex-wrap gap-2 border-b border-gray-200 mb-4">
        <button
          class="px-4 py-2 text-sm font-semibold text-gray-600 border-b-2 border-transparent hover:border-[#1C9A82] hover:text-[#1C9A82]"
        >
          Ficha clínica
        </button>
        <button
          class="px-4 py-2 text-sm font-semibold text-gray-600 border-b-2 border-transparent hover:border-[#1C9A82] hover:text-[#1C9A82]"
        >
          Historia clínica
        </button>
        <button
          class="px-4 py-2 text-sm font-semibold text-[#1C9A82] border-b-2 border-[#1C9A82]"
        >
          Laboratorios clínicos
        </button>
        <button
          class="px-4 py-2 text-sm font-semibold text-gray-600 border-b-2 border-transparent hover:border-[#1C9A82] hover:text-[#1C9A82]"
        >
          Especialidad
        </button>
        <button
          class="px-4 py-2 text-sm font-semibold text-gray-600 border-b-2 border-transparent hover:border-[#1C9A82] hover:text-[#1C9A82]"
        >
          Archivos
        </button>
        <button
          class="px-4 py-2 text-sm font-semibold text-gray-600 border-b-2 border-transparent hover:border-[#1C9A82] hover:text-[#1C9A82]"
        >
          Recetas
        </button>
      </div>
    </div>
    <!-- Layout principal -->
    <div class="flex flex-col lg:flex-row gap-6">
      <div class="w-full lg:w-1/4">
        <PacienteCard :paciente="paciente" />
      </div>
      <div class="w-full lg:w-2/4">
        <ExamenForm :examen="examen" @guardar="guardarExamenes" />
      </div>
      <div class="w-full lg:w-1/4">
        <ClinicaInfo :clinica="clinica" :medico="medico" />
      </div>
    </div>
    <!-- Botones de acción -->
    <div class="flex flex-wrap gap-2 justify-end mt-8">
      <button
        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold"
      >
        Volver
      </button>
      <button
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
      >
        Editar
      </button>
      <button
        class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded font-semibold"
      >
        Imprimir
      </button>
      <button
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
        @click="guardarExamenes"
      >
        Guardar
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import PacienteCard from "../components/PacienteCard.vue";
import ExamenForm from "../components/ExamenForm.vue";
import ClinicaInfo from "../components/ClinicaInfo.vue";

const paciente = ref({
  nombre: "Juan Pérez Martínez",
  edad: 35,
  peso: 78,
  temperatura: 36.7,
  presion: "120/80",
  fc: 72,
  fr: 18,
  spo2: 98,
});

const examen = ref({
  fecha: new Date().toISOString().slice(0, 10),
  grupo: "",
  biometria: "",
  glucosa: "",
  reacciones: "",
  ego: "",
  diagnostico: "",
  notas: "",
});

const clinica = ref({
  nombre: "Clínica Sanare",
  info: "Certificada por la Asociación Nacional de Clínicas",
});
const medico = ref({
  nombre: "Dr. J Carlos Moscoso",
  cedula: "1234567",
  academico: "Universidad Nacional Autónoma de México",
  asociaciones: "Asociación Mexicana de Cardiología",
});

function guardarExamenes() {
  // Aquí irá el POST al backend en el futuro
  alert("Función de guardado lista para conectar con backend");
}
</script>

<style scoped>
@media (max-width: 1024px) {
  .lg\:flex-row {
    flex-direction: column !important;
  }
  .lg\:w-1\/4,
  .lg\:w-2\/4 {
    width: 100% !important;
  }
}
</style>
