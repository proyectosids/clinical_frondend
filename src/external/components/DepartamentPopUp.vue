<template>
  <div class="relative">
    <div
      class="flex flex-col items-center group cursor-pointer"
      @mouseenter="showPopup"
      @mouseleave="closePopup"
    >
      <div
        class="w-20 h-20 bg-teal-600 rounded-2xl flex items-center justify-center mb-3 transition-all duration-300 group-hover:bg-teal-700 shadow-lg"
      >
        <component :is="icon" class="w-10 h-10 text-white" />
      </div>
      <span class="text-sm font-semibold text-gray-700 text-center">{{
        label
      }}</span>
    </div>
    <div
      v-if="visible"
      class="absolute z-50 left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-lg shadow-lg p-4"
    >
      <h3 class="text-lg font-bold mb-2 text-[#1C9A82]">{{ label }}</h3>
      <p class="text-gray-700">Aquí irá la información del departamento.</p>
      <!-- Aquí puedes consumir el endpoint y mostrar la info -->
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const props = defineProps({
  icon: {
    type: [Object, String],
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
});
const visible = ref(false);
function showPopup() {
  visible.value = true;
}
function closePopup() {
  visible.value = false;
}
</script>
