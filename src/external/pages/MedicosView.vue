<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden"
  >
    <!-- Imagen de fondo -->
    <img
      src="/src/assets/images/grupo_medicos.jpg"
      alt="Grupo de médicos"
      class="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
    />
    <!-- Contenido en primer plano -->
    <div class="relative z-10 w-full max-w-3xl py-10">
      <h1 class="text-3xl font-bold mb-8 text-center" style="color: #18426a">
        Nuestros Médicos
      </h1>
      <div v-if="medicos.length === 0" class="text-center text-gray-500 py-12">
        No hay médicos disponibles.
      </div>
      <div
        v-for="medico in medicos"
        :key="medico.id"
        class="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col md:flex-row items-center md:items-stretch mb-8 p-6 gap-6 transition-all"
      >
        <!-- Columna Izquierda -->
        <div
          class="flex flex-col items-center w-full md:w-1/3 justify-center mb-4 md:mb-0"
        >
          <img
            :src="medico.foto"
            alt="Foto Médico"
            class="w-28 h-28 rounded-full object-cover mb-4 border-4 border-[#1C9A82]"
          />
          <h2 class="text-xl font-bold mb-1" style="color: #1c9a82">
            {{ medico.nombre }} {{ medico.apellido }}
          </h2>
          <p class="text-base font-semibold mb-1" style="color: #18426a">
            {{ medico.titulo }}
          </p>
          <span class="text-sm text-gray-600 mb-2">{{
            medico.especialidades[0]
          }}</span>
        </div>
        <!-- Columna Derecha -->
        <div class="flex flex-col justify-center w-full md:w-2/3">
          <div class="mb-2">
            <span class="font-semibold text-gray-700">Datos Generales:</span>
            <ul class="list-disc list-inside text-sm text-gray-700">
              <li v-for="area in medico.especialidades" :key="area">
                {{ area }}
              </li>
            </ul>
          </div>
          <div class="mb-1">
            <span class="font-semibold text-gray-700">Email:</span>
            <span class="text-gray-600">{{ medico.email }}</span>
          </div>
          <div>
            <span class="font-semibold text-gray-700">Teléfono:</span>
            <span class="text-gray-600">{{ medico.telefono }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { fetchMedicos } from "../../services/medicos";

const medicos = ref([]);

onMounted(async () => {
  medicos.value = await fetchMedicos();
});
</script>

<style scoped>
@media (max-width: 768px) {
  .card-medico {
    flex-direction: column !important;
    align-items: stretch !important;
  }
}
</style>
