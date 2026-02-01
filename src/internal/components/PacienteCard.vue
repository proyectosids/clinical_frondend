<template>
  <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-2">
    <h3 class="font-semibold text-[#1C9A82] mb-2">Datos del paciente</h3>
    <div class="flex flex-col gap-1">
      <div>
        <span class="font-semibold">Nombre:</span> {{ paciente.nombre }}
      </div>
      <div>
        <span class="font-semibold">Edad:</span> {{ paciente.edad }} años
      </div>
      <div><span class="font-semibold">Peso:</span> {{ paciente.peso }} kg</div>
      <div>
        <span class="font-semibold">Temperatura:</span>
        {{ paciente.temperatura }} °C
      </div>
      <div>
        <span class="font-semibold">Presión arterial:</span>
        {{ paciente.presion }}
      </div>
      <div>
        <span class="font-semibold">Frecuencia cardíaca:</span>
        {{ paciente.fc }} bpm
      </div>
      <div>
        <span class="font-semibold">Frecuencia respiratoria:</span>
        {{ paciente.fr }} rpm
      </div>
      <div>
        <span class="font-semibold">Saturación O2:</span> {{ paciente.spo2 }}%
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({ paciente: Object });
</script>
