<script setup>
import { reactive } from "vue";

// Roles disponibles
const roles = [
  { id: 1, nombre: "Administrador" },
  { id: 2, nombre: "Recepcionista" },
  { id: 3, nombre: "Médico" },
  { id: 4, nombre: "Enfermera" },
  { id: 5, nombre: "Farmacéutico" },
  { id: 6, nombre: "Laboratorista" },
  { id: 7, nombre: "Ginecología" },
  { id: 8, nombre: "Pediatría" },
];

// Pantallas disponibles (puedes agregar más según el sistema)
const pantallas = [
  { id: "home", nombre: "Inicio" },
  { id: "expedientes", nombre: "Expedientes" },
  { id: "historia_clinica", nombre: "Historia Clínica" },
  { id: "examenes_clinicos", nombre: "Exámenes Clínicos" },
  { id: "recetas", nombre: "Recetas" },
  { id: "cobros", nombre: "Cobros" },
  { id: "configuracion", nombre: "Configuración" },
  { id: "contacto", nombre: "Contacto" },
  { id: "servicios", nombre: "Servicios" },
  { id: "medicos", nombre: "Médicos" },
];

// Estado reactivo para los accesos
const accesos = reactive({
  1: pantallas.map((p) => p.id), // Admin por defecto tiene todo
  2: [],
  3: [],
  4: [],
  5: [],
  6: [],
  7: [],
  8: [],
});

function guardarAccesos() {
  // Aquí se podrá consumir el endpoint para guardar la configuración
  alert("Configuración guardada (simulado). Listo para consumir endpoint.");
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-[#18426A] mb-6">
      Configuración de Accesos para Roles de Usuarios
    </h1>
    <div class="bg-white p-6 rounded shadow max-w-2xl mx-auto">
      <h2 class="text-xl font-semibold text-[#1C9A82] mb-4">
        Selecciona los accesos para cada rol
      </h2>
      <div v-for="rol in roles" :key="rol.id" class="mb-6">
        <h3 class="text-lg font-bold text-[#18426A] mb-2">{{ rol.nombre }}</h3>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
          <label
            v-for="pantalla in pantallas"
            :key="pantalla.id"
            class="flex items-center space-x-2 bg-gray-50 rounded px-2 py-1"
          >
            <input
              type="checkbox"
              v-model="accesos[rol.id]"
              :value="pantalla.id"
            />
            <span>{{ pantalla.nombre }}</span>
          </label>
        </div>
      </div>
      <button
        class="mt-4 px-6 py-2 bg-[#1C9A82] text-white rounded hover:bg-[#18426A] font-bold"
        @click="guardarAccesos"
      >
        Guardar configuración
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Puedes agregar estilos adicionales si lo necesitas */
</style>
