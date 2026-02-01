<!-- CitasCard.vue -->
<script setup>
const props = defineProps({ citasAgendadas: Array, citasPasadas: Array });
</script>
<template>
  <div>
    <div class="mb-3">
      <h4 class="font-semibold text-[#1C9A82] mb-1">Citas agendadas</h4>
      <ul class="divide-y divide-gray-200">
        <li v-for="cita in props.citasAgendadas" :key="cita.id" class="py-2">
          <div class="text-sm font-medium text-gray-700">
            {{ cita.fecha }} - {{ cita.hora }}
          </div>
          <div class="text-xs text-gray-500">Motivo: {{ cita.motivo }}</div>
        </li>
      </ul>
    </div>
    <div>
      <h4 class="font-semibold text-[#1C9A82] mb-1">Citas pasadas</h4>
      <ul class="divide-y divide-gray-200">
        <li v-for="cita in props.citasPasadas" :key="cita.id" class="py-2">
          <div class="text-sm font-medium text-gray-700">{{ cita.fecha }}</div>
          <div class="text-xs text-gray-500">
            Diagnóstico: {{ cita.diagnostico }}
          </div>
          <div class="text-xs text-gray-400">
            Tratamiento: {{ cita.tratamiento }}
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
