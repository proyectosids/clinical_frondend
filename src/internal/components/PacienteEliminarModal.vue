<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
  >
    <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative">
      <button
        class="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-xl"
        @click="$emit('close')"
      >
        ✕
      </button>
      <h2 class="text-xl font-bold mb-4 text-red-600">Confirmar eliminación</h2>
      <div v-if="loading" class="text-center py-8">Cargando...</div>
      <div v-else-if="!paciente || (!paciente.id && !paciente.id_paciente)">
        <div class="text-center text-red-500 py-8">
          Paciente no encontrado o eliminado.
        </div>
      </div>
      <div v-else>
        <div class="flex gap-4 mb-4 items-center">
          <img
            :src="paciente.foto_url || '/src/assets/images/paciente_varon.jpg'"
            class="w-20 h-20 rounded-full object-cover border"
          />
          <div>
            <div class="font-bold text-lg">
              {{ paciente.nombre }} {{ paciente.apellido }}
            </div>
            <div class="text-gray-500">{{ paciente.email }}</div>
            <div class="text-gray-500">CURP: {{ paciente.curp_paciente }}</div>
          </div>
        </div>
        <div class="text-center text-red-600 font-semibold mb-4">
          ¿Estás seguro que deseas eliminar este paciente? Esta acción es
          reversible.
        </div>
        <div class="flex justify-end gap-4 mt-6">
          <button @click="$emit('close')" class="bg-gray-300 px-4 py-2 rounded">
            Cancelar
          </button>
          <button
            @click="confirmarEliminacion"
            class="bg-red-600 text-white px-4 py-2 rounded font-bold"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import api from "../../services/api";

const props = defineProps({
  show: Boolean,
  pacienteId: [String, Number],
});
const emit = defineEmits(["close", "deleted"]);

const paciente = ref({});
const loading = ref(false);

watch(
  () => props.pacienteId,
  async (id) => {
    if (props.show && id) {
      loading.value = true;
      try {
        const { data } = await api.get(`/pacientes/${id}`);
        paciente.value = data.data || data;
      } catch (e) {
        paciente.value = {};
      }
      loading.value = false;
    }
  },
  { immediate: true }
);

async function confirmarEliminacion() {
  if (!props.pacienteId) return;
  try {
    await api.put(`/pacientes/${props.pacienteId}`, { status: 0 });
    emit("deleted");
    emit("close");
  } catch (e) {
    alert("Error al eliminar el paciente");
  }
}
</script>

<style scoped>
.font-semibold {
  font-weight: 600;
}
</style>
