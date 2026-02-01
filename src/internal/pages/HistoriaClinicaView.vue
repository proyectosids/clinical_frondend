<template>
  <div
    class="flex flex-col lg:flex-row gap-6 p-4 lg:p-8 bg-gray-50 min-h-screen"
  >
    <!-- Columna Izquierda: Perfil y Signos Vitales -->
    <div class="w-full lg:w-1/4 flex flex-col gap-6">
      <div class="bg-white rounded-xl shadow p-6 flex flex-col items-center">
        <img
          :src="paciente.foto"
          alt="Foto paciente"
          class="w-28 h-28 rounded-full object-cover mb-3 border-4 border-[#1C9A82]"
        />
        <div class="text-center mb-6">
          <h2 class="text-xl font-bold text-gray-800">{{ paciente.nombre }}</h2>
          <div class="text-gray-500 text-sm">
            {{ paciente.fechaNacimiento }} ({{ paciente.edad }} años)
          </div>
          <div class="text-gray-500 text-sm capitalize">
            {{ paciente.sexo }}
          </div>
        </div>
        <div class="w-full">
          <VitalSignsCard :signos="paciente.signosVitales" />
        </div>
      </div>
      <div class="bg-white rounded-xl shadow p-4">
        <h3 class="font-semibold mb-2 text-[#1C9A82]">Archivos</h3>
        <ul class="divide-y divide-gray-200">
          <li
            v-for="archivo in paciente.archivos"
            :key="archivo.id"
            class="flex items-center py-2 gap-3"
          >
            <DocumentTextIcon class="w-6 h-6 text-gray-400" />
            <div class="flex-1">
              <div class="font-medium text-gray-700">{{ archivo.nombre }}</div>
              <div class="text-xs text-gray-400">
                {{ archivo.tamano }} • {{ archivo.fecha }}
              </div>
            </div>
            <button class="text-blue-600 hover:underline text-xs">
              Descargar
            </button>
          </li>
        </ul>
      </div>
    </div>

    <!-- Columna Central: Antecedentes -->
    <div class="w-full lg:w-2/4 flex flex-col gap-6">
      <div class="bg-white rounded-xl shadow p-6">
        <h3 class="font-semibold mb-4 text-[#1C9A82]">Antecedentes médicos</h3>
        <AntecedentesCard :antecedentes="paciente.antecedentes" />
        <div class="flex flex-wrap gap-2 mt-4">
          <button
            class="bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs font-semibold"
          >
            Agregar No Patológicos
          </button>
          <button
            class="bg-pink-100 text-pink-700 px-3 py-1 rounded text-xs font-semibold"
          >
            Agregar Gineco-Obstétricos
          </button>
          <button
            class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-xs font-semibold"
          >
            Agregar Alergias
          </button>
        </div>
      </div>
    </div>

    <!-- Columna Derecha: Consultas y Citas -->
    <div class="w-full lg:w-1/4 flex flex-col gap-6">
      <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
        <button
          class="bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg mb-2"
        >
          Iniciar Nueva Consulta
        </button>
        <CitasCard
          :citasAgendadas="paciente.citasAgendadas"
          :citasPasadas="paciente.citasPasadas"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { DocumentTextIcon } from "@heroicons/vue/24/outline";
import VitalSignsCard from "../components/VitalSignsCard.vue";
import AntecedentesCard from "../components/AntecedentesCard.vue";
import CitasCard from "../components/CitasCard.vue";

const paciente = ref({
  foto: "/src/assets/images/paciente_varon.jpg",
  nombre: "Juan Pérez Martínez",
  fechaNacimiento: "1990-05-12",
  edad: 35,
  sexo: "masculino",
  signosVitales: {
    altura: 175,
    peso: 78,
    bmi: 25.5,
    temperatura: 36.7,
    fr: 18,
    presion: "120/80",
    fc: 72,
  },
  archivos: [
    {
      id: 1,
      nombre: "Radiografía Tórax.pdf",
      tamano: "1.2 MB",
      fecha: "2025-08-10",
    },
    {
      id: 2,
      nombre: "Laboratorio Sangre.pdf",
      tamano: "0.8 MB",
      fecha: "2025-08-15",
    },
  ],
  antecedentes: {
    patologicos: ["Traumatismo craneoencefálico", "Cirugía de apéndice (2010)"],
    heredofamiliares: ["Diabetes tipo 2", "Hipertensión arterial"],
  },
  citasAgendadas: [
    { id: 1, fecha: "2025-09-20", hora: "09:00", motivo: "Control anual" },
    {
      id: 2,
      fecha: "2025-10-05",
      hora: "11:30",
      motivo: "Revisión post-operatoria",
    },
  ],
  citasPasadas: [
    {
      id: 1,
      fecha: "2025-07-10",
      diagnostico: "Gripe común",
      tratamiento: "Reposo e hidratación",
    },
    {
      id: 2,
      fecha: "2025-06-01",
      diagnostico: "Hipertensión",
      tratamiento: "Ajuste de medicación",
    },
  ],
});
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
