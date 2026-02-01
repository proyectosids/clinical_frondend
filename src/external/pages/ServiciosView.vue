<template>
  <section class="max-w-5xl mx-auto py-12 px-4">
    <h2 class="text-3xl font-bold text-center mb-12 text-[#1C9A82]">
      Nuestros Servicios
    </h2>
    <div
      v-if="Array.isArray(servicios) && servicios.length === 0"
      class="text-center text-gray-500 py-12"
    >
      No hay servicios disponibles.
    </div>
    <div
      v-for="(servicio, idx) in servicios"
      :key="servicio.titulo"
      class="mb-12"
    >
      <div
        class="flex flex-col md:flex-row items-center md:justify-between gap-8 md:gap-0"
      >
        <!-- Texto -->
        <div class="md:w-1/2 w-full">
          <h3 class="text-2xl font-semibold mb-2 text-[#1C9A82]">
            {{ servicio.titulo || servicio.nombre }}
          </h3>
          <p class="mb-2 text-[#18426A] font-medium">
            Horario: {{ servicio.horario }}
          </p>
          <p class="text-base text-[#043C4B]">{{ servicio.descripcion }}</p>
        </div>
        <!-- Imagen -->
        <div class="md:w-1/2 w-full flex justify-center">
          <img
            :src="servicio.imagen"
            alt="Servicio"
            class="rounded-lg shadow-lg max-h-64 object-cover w-full md:w-11/12"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { fetchServicios } from "../../services/servicios";

export default {
  name: "ServiciosView",
  data() {
    return {
      servicios: [],
    };
  },
  async created() {
    try {
      this.servicios = await fetchServicios();
    } catch (error) {
      this.servicios = [];
      console.error("Error al cargar servicios:", error);
    }
  },
};
</script>

<style scoped>
/* No se requieren estilos adicionales, todo se maneja con TailwindCSS */
</style>
