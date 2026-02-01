<template>
  <div class="bg-white rounded-xl shadow p-4 flex flex-col gap-4">
    <h3 class="font-semibold text-[#1C9A82] mb-2">Resumen de pago</h3>
    <MetodoPagoSelect
      :model-value="metodoPago"
      @update:model-value="$emit('update-metodo', $event)"
    />
    <div class="border-t border-gray-200 pt-2">
      <div
        v-for="s in seleccionados"
        :key="s.id"
        class="flex justify-between text-sm mb-1"
      >
        <span
          >{{ s.nombre }}
          <span class="text-xs text-gray-400">x{{ s.cantidad }}</span></span
        >
        <span>${{ (s.publico * s.cantidad).toFixed(2) }}</span>
      </div>
      <div class="flex justify-between font-semibold mt-2">
        <span>Subtotal</span>
        <span>${{ subtotal.toFixed(2) }}</span>
      </div>
      <div class="flex justify-between">
        <span>IVA (16%)</span>
        <span>${{ iva.toFixed(2) }}</span>
      </div>
      <div class="flex justify-between text-lg font-bold mt-2">
        <span>Total</span>
        <span>${{ total.toFixed(2) }}</span>
      </div>
    </div>
    <div class="flex flex-col gap-2 mt-4">
      <div class="flex items-center gap-2">
        <span class="text-xs text-gray-500">Estado de pago:</span>
        <span class="text-xs font-semibold text-yellow-600">En proceso</span>
      </div>
      <div class="flex gap-2">
        <button
          @click="$emit('registrar-pago')"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Registrar pago
        </button>
        <button
          @click="$emit('procesar-pago')"
          class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Procesar pago
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import MetodoPagoSelect from "./MetodoPagoSelect.vue";
const props = defineProps({
  seleccionados: Array,
  metodoPago: String,
});
const subtotal = computed(() =>
  props.seleccionados.reduce((acc, s) => acc + s.publico * s.cantidad, 0)
);
const iva = computed(() => subtotal.value * 0.16);
const total = computed(() => subtotal.value * 1.16);
</script>
