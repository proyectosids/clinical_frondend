<template>
  <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
    <h3 class="font-semibold text-[#1C9A82] mb-2">Solicitud de exámenes</h3>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">Fecha de solicitud</label>
      <input
        v-model="model.fecha"
        type="date"
        class="border rounded px-3 py-1"
      />
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">Grupo sanguíneo y RH</label>
      <input
        v-model="model.grupo"
        type="text"
        class="border rounded px-3 py-1"
      />
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">Biometría hemática</label>
      <textarea
        v-model="model.biometria"
        class="border rounded px-3 py-1"
        rows="2"
      ></textarea>
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold"
        >Glucosa, colesterol, triglicéridos</label
      >
      <textarea
        v-model="model.glucosa"
        class="border rounded px-3 py-1"
        rows="2"
      ></textarea>
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">Reacciones febriles</label>
      <textarea
        v-model="model.reacciones"
        class="border rounded px-3 py-1"
        rows="2"
      ></textarea>
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">EGO y COPRO</label>
      <textarea
        v-model="model.ego"
        class="border rounded px-3 py-1"
        rows="2"
      ></textarea>
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">Diagnóstico</label>
      <textarea
        v-model="model.diagnostico"
        class="border rounded px-3 py-1"
        rows="2"
      ></textarea>
    </div>
    <div class="flex flex-col gap-2">
      <label class="text-xs font-semibold">Notas</label>
      <textarea
        v-model="model.notas"
        class="border rounded px-3 py-1"
        rows="2"
      ></textarea>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({ examen: Object });
const emit = defineEmits(["guardar"]);
const model = props.examen;
</script>
