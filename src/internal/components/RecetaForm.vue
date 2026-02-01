<template>
  <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-2">
    <h3 class="font-semibold text-[#1C9A82] mb-2">Receta médica</h3>
    <form @submit.prevent="guardarReceta">
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700"
          >Fecha de emisión</label
        >
        <input
          type="date"
          v-model="fecha"
          class="mt-1 block w-full rounded border-gray-300 shadow-sm focus:ring-[#1C9A82] focus:border-[#1C9A82]"
          required
        />
      </div>
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700"
          >Medicamentos e indicaciones</label
        >
        <div
          v-for="(med, idx) in medicamentos"
          :key="idx"
          class="flex gap-2 mb-2"
        >
          <input
            v-model="med.nombre"
            placeholder="Medicamento"
            class="flex-1 rounded border-gray-300"
            required
          />
          <input
            v-model="med.dosis"
            placeholder="Dosis"
            class="w-24 rounded border-gray-300"
            required
          />
          <input
            v-model="med.frecuencia"
            placeholder="Frecuencia"
            class="w-28 rounded border-gray-300"
            required
          />
          <input
            v-model="med.duracion"
            placeholder="Duración"
            class="w-24 rounded border-gray-300"
            required
          />
          <button
            type="button"
            @click="eliminarMedicamento(idx)"
            class="text-red-500 font-bold"
          >
            ×
          </button>
        </div>
        <button
          type="button"
          @click="agregarMedicamento"
          class="text-[#1C9A82] font-semibold mt-1"
        >
          + Agregar medicamento
        </button>
      </div>
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700"
          >Diagnóstico</label
        >
        <input
          v-model="diagnostico"
          class="mt-1 block w-full rounded border-gray-300"
          required
        />
      </div>
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700"
          >Notas del médico</label
        >
        <textarea
          v-model="notas"
          rows="3"
          class="mt-1 block w-full rounded border-gray-300"
        ></textarea>
      </div>
      <div class="flex gap-2 justify-end mt-6">
        <button
          type="button"
          @click="$emit('volver')"
          class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Volver
        </button>
        <button
          type="button"
          @click="editar = !editar"
          class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Editar
        </button>
        <button
          type="button"
          @click="imprimirReceta"
          class="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Imprimir
        </button>
        <button
          type="submit"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Guardar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  receta: Object,
});
const emit = defineEmits(["volver"]);

const fecha = ref("");
const medicamentos = ref([
  { nombre: "", dosis: "", frecuencia: "", duracion: "" },
]);
const diagnostico = ref("");
const notas = ref("");
const editar = ref(false);

function agregarMedicamento() {
  medicamentos.value.push({
    nombre: "",
    dosis: "",
    frecuencia: "",
    duracion: "",
  });
}
function eliminarMedicamento(idx) {
  medicamentos.value.splice(idx, 1);
}
function imprimirReceta() {
  window.print();
}
function guardarReceta() {
  const data = {
    fecha: fecha.value,
    medicamentos: medicamentos.value,
    diagnostico: diagnostico.value,
    notas: notas.value,
  };
  console.log("Receta a guardar:", data);
  // Aquí se deja lista la estructura para un POST al backend
  // await api.post('/recetas', data)
}
</script>
