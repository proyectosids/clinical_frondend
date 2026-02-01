<!-- VitalSignsCard.vue -->
<script setup>
import {
  ArrowTrendingUpIcon,
  ArrowDownCircleIcon,
  UserIcon,
  ArrowPathIcon,
  HeartIcon,
} from "@heroicons/vue/24/outline";
const props = defineProps({ signos: Object });
</script>
<template>
  <div class="bg-white rounded-xl shadow p-4">
    <h3 class="font-semibold mb-2 text-[#1C9A82]">Signos vitales</h3>
    <div class="grid grid-cols-2 gap-3">
      <div class="flex items-center gap-2">
        <ArrowTrendingUpIcon class="w-5 h-5 text-blue-400" />
        <span class="text-xs">Altura:</span>
        <span class="font-semibold ml-auto">{{ props.signos.altura }} cm</span>
      </div>
      <div class="flex items-center gap-2">
        <ArrowDownCircleIcon class="w-5 h-5 text-pink-400" />
        <span class="text-xs">Peso:</span>
        <span class="font-semibold ml-auto">{{ props.signos.peso }} kg</span>
      </div>
      <div class="flex items-center gap-2">
        <UserIcon class="w-5 h-5 text-yellow-400" />
        <span class="text-xs">BMI:</span>
        <span class="font-semibold ml-auto">{{ props.signos.bmi }}</span>
      </div>
      <div class="flex items-center gap-2">
        <ArrowPathIcon class="w-5 h-5 text-indigo-400" />
        <span class="text-xs">Temp.:</span>
        <span class="font-semibold ml-auto"
          >{{ props.signos.temperatura }}°C</span
        >
      </div>
      <div class="flex items-center gap-2">
        <HeartIcon class="w-5 h-5 text-red-400" />
        <span class="text-xs">Frec. Cardíaca:</span>
        <span class="font-semibold ml-auto">{{ props.signos.fc }} bpm</span>
      </div>
      <div class="flex items-center gap-2">
        <HeartIcon class="w-5 h-5 text-green-400" />
        <span class="text-xs">Frec. Resp.:</span>
        <span class="font-semibold ml-auto">{{ props.signos.fr }} rpm</span>
      </div>
      <div class="flex items-center gap-2">
        <HeartIcon class="w-5 h-5 text-gray-400" />
        <span class="text-xs">Presión:</span>
        <span class="font-semibold ml-auto">{{ props.signos.presion }}</span>
      </div>
    </div>
  </div>
</template>
