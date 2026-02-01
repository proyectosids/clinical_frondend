<template>
  <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-2">
    <h3 class="font-semibold text-[#1C9A82] mb-2">
      Datos de la clínica y médico
    </h3>
    <div class="flex flex-col gap-1">
      <div>
        <span class="font-semibold">Clínica:</span> {{ clinica.nombre }}
      </div>
      <div class="text-xs text-gray-500 mb-2">{{ clinica.info }}</div>
      <div><span class="font-semibold">Médico:</span> {{ medico.nombre }}</div>
      <div>
        <span class="font-semibold">Cédula profesional:</span>
        {{ medico.cedula }}
      </div>
      <div>
        <span class="font-semibold">Formación:</span> {{ medico.academico }}
      </div>
      <div>
        <span class="font-semibold">Asociaciones:</span>
        {{ medico.asociaciones }}
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({ clinica: Object, medico: Object });
</script>
