<template>
  <div class="p-4">
    <!-- Encabezado y breadcrumb -->
    <div class="mb-4">
      <h1 class="text-2xl font-bold text-[#1C9A82]">
        Sistema cobros y facturas
      </h1>
      <div class="text-gray-500 text-sm">Lista de servicios y precios</div>
      <nav class="text-xs text-gray-400 mt-1 flex items-center gap-1">
        <span>Inicio</span>
        <span class="mx-1">&gt;</span>
        <span>Pacientes</span>
        <span class="mx-1">&gt;</span>
        <span class="text-[#1C9A82] font-semibold">Datos personales</span>
      </nav>
    </div>

    <!-- Pestañas -->
    <div class="flex gap-2 border-b border-gray-200 mb-6 overflow-x-auto">
      <button
        class="px-4 py-2 text-[#1C9A82] border-b-2 border-[#1C9A82] font-semibold"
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
        class="px-4 py-2 text-gray-500 hover:text-[#1C9A82] border-b-2 border-transparent hover:border-[#1C9A82] font-medium"
      >
        Recetas
      </button>
    </div>

    <!-- Layout principal -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
      <!-- Columna izquierda: Tabla de servicios -->
      <div class="md:col-span-7">
        <ServiciosTable
          :servicios="servicios"
          v-model:seleccionados="seleccionados"
        />
      </div>
      <!-- Columna derecha: Resumen de pago -->
      <div class="md:col-span-5">
        <ResumenPago
          :seleccionados="seleccionados"
          :metodoPago="metodoPago"
          @update-metodo="(val) => (metodoPago = val)"
          @registrar-pago="registrarPago"
          @procesar-pago="procesarPago"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ServiciosTable from "../components/ServiciosTable.vue";
import ResumenPago from "../components/ResumenPago.vue";

const servicios = ref([
  {
    id: "QWE1QWE2",
    nombre: "Análisis de laboratorio",
    precio: 170,
    publico: 187.5,
  },
  { id: "ASD4ASD5A", nombre: "Consulta general", precio: 45.5, publico: 59.56 },
  { id: "ZXC8ZXC9", nombre: "Rayos X", precio: 120, publico: 139.2 },
  { id: "TYU7TYU8", nombre: "Ultrasonido", precio: 200, publico: 232 },
  { id: "BNM3BNM4", nombre: "Electrocardiograma", precio: 90, publico: 104.4 },
]);

const seleccionados = ref([]); // [{ id, nombre, cantidad, precio, publico }]
const metodoPago = ref("efectivo");

function registrarPago() {
  // Simula registro y deja lista estructura para POST
  const data = {
    servicios: seleccionados.value,
    metodo: metodoPago.value,
    total: calcularTotal(),
    fecha: new Date().toISOString(),
  };
  console.log("Registrar pago:", data);
  // await api.post('/pagos', data)
}

function procesarPago() {
  alert("Procesando pago... (simulación)");
}

function calcularTotal() {
  const subtotal = seleccionados.value.reduce(
    (acc, s) => acc + s.publico * s.cantidad,
    0
  );
  return Math.round(subtotal * 1.16 * 100) / 100; // IVA 16%
}
</script>

<style scoped>
/* Personalización mínima, el resto lo maneja Tailwind */
</style>
