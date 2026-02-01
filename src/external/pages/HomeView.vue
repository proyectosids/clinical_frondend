<template>
  <section class="py-8 bg-white">
    <div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="relative">
        <img
          :src="images[currentIndex]"
          alt="Imagen carrusel"
          class="rounded-lg shadow-lg w-full h-64 object-cover"
        />
        <div
          class="absolute bottom-0 left-0 w-full bg-white bg-opacity-80 p-4 rounded-b-lg text-center"
        >
          <h3 class="text-lg font-bold text-teal-700 mb-1">
            {{ descriptions[currentIndex].title }}
          </h3>
          <p class="text-sm text-gray-700">
            {{ descriptions[currentIndex].text }}
          </p>
        </div>
        <button
          @click="prevImage"
          class="absolute left-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 shadow hover:bg-opacity-100"
          aria-label="Anterior"
        >
          &#8592;
        </button>
        <button
          @click="nextImage"
          class="absolute right-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 shadow hover:bg-opacity-100"
          aria-label="Siguiente"
        >
          &#8594;
        </button>
      </div>
      <div class="flex justify-center mt-2 space-x-2">
        <span
          v-for="(img, idx) in images"
          :key="idx"
          :class="[
            'w-3 h-3 rounded-full inline-block',
            currentIndex === idx ? 'bg-teal-600' : 'bg-gray-300',
          ]"
        ></span>
      </div>
    </div>
  </section>

  <section class="py-16 bg-gray-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-3xl font-bold mb-8 text-center" style="color: #043c4b">
        Departamentos
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <DepartamentPopUp :icon="TestTubeIcon" label="Laboratorio" />
        <DepartamentPopUp :icon="ScanIcon" label="Imagenología" />
        <DepartamentPopUp :icon="BabyIcon" label="Gestación" />
        <DepartamentPopUp :icon="HeartIcon" label="Pediatría" />
        <DepartamentPopUp :icon="HeartPulseIcon" label="Cardiología" />
        <DepartamentPopUp :icon="UserIcon" label="Ginecología" />
        <DepartamentPopUp :icon="ActivityIcon" label="Terapia Intensiva" />
        <DepartamentPopUp :icon="ZapIcon" label="Rehabilitación" />
      </div>
    </div>
  </section>
</template>

<script setup>
import DepartamentPopUp from "../../external/components/DepartamentPopUp.vue";
import { ref } from "vue";
import TestTubeIcon from "../../external/components/icons/TestTubeIcon.vue";
import ScanIcon from "../../external/components/icons/ScanIcon.vue";
import BabyIcon from "../../external/components/icons/BabyIcon.vue";
import HeartIcon from "../../external/components/icons/HeartIcon.vue";
import HeartPulseIcon from "../../external/components/icons/HeartPulseIcon.vue";
import UserIcon from "../../external/components/icons/UserIcon.vue";
import ActivityIcon from "../../external/components/icons/ActivityIcon.vue";
import ZapIcon from "../../external/components/icons/ZapIcon.vue";

const images = [
  new URL("../../assets/images/grupo_medicos.jpg", import.meta.url).href,
  new URL("../../assets/images/controles_vitales.png", import.meta.url).href,
  new URL("../../assets/images/consulta_especializada.jpg", import.meta.url)
    .href,
];

const descriptions = [
  {
    title: "CLINICA A LA VANGUARDIA EN TECNOLOGÍA MÉDICA",
    text: "Somos un Clinica de Alta Especialidad Médica de Tercer Nivel. Nos sentimos orgullosos de ofrecer el Mejor Servicio y la Mejor Tecnología.",
  },
  {
    title: "CLINICA A LA VANGUARDIA EN TECNOLOGÍA MÉDICA",
    text: "Somos un Clinica de Alta Especialidad Médica de Tercer Nivel. Nos sentimos orgullosos de ofrecer el Mejor Servicio y la Mejor Tecnología.",
  },
  {
    title: "CLINICA A LA VANGUARDIA EN TECNOLOGÍA MÉDICA",
    text: "Somos un Clinica de Alta Especialidad Médica de Tercer Nivel. Nos sentimos orgullosos de ofrecer el Mejor Servicio y la Mejor Tecnología.",
  },
];

const currentIndex = ref(0);

function prevImage() {
  currentIndex.value = (currentIndex.value - 1 + images.length) % images.length;
}

function nextImage() {
  currentIndex.value = (currentIndex.value + 1) % images.length;
}

// Carrusel automático cada 30 segundos
import { onMounted, onUnmounted } from "vue";
let intervalId = null;
onMounted(() => {
  intervalId = setInterval(() => {
    nextImage();
  }, 30000); // 30 segundos
});
onUnmounted(() => {
  if (intervalId) clearInterval(intervalId);
});
</script>
