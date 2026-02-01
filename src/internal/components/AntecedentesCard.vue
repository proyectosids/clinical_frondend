<!-- AntecedentesCard.vue -->
<script setup>
const props = defineProps({ antecedentes: Object });
</script>
<template>
  <div>
    <div class="mb-2">
      <span class="font-semibold text-gray-700">Patológicos:</span>
      <ul class="list-disc ml-6 text-sm text-gray-600">
        <li v-for="(item, idx) in props.antecedentes.patologicos" :key="idx">
          {{ item }}
        </li>
      </ul>
    </div>
    <div class="mb-2">
      <span class="font-semibold text-gray-700">Heredo-familiares:</span>
      <ul class="list-disc ml-6 text-sm text-gray-600">
        <li
          v-for="(item, idx) in props.antecedentes.heredofamiliares"
          :key="idx"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>
