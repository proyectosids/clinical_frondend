<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 mb-1"
      >Método de pago</label
    >
    <select
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      class="w-full border rounded px-3 py-2 focus:ring-[#1C9A82] focus:border-[#1C9A82]"
    >
      <option value="efectivo">Efectivo</option>
      <option value="tarjeta">Tarjeta</option>
      <option value="transferencia">Transferencia</option>
      <option value="cheque">Cheque</option>
      <option value="otro">Otro</option>
    </select>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: String,
});
</script>
