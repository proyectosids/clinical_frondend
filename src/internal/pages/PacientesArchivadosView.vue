<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold text-center mb-6 text-green-700">
      Pacientes Archivados
    </h1>
    <div
      class="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4"
    >
      <div class="relative w-full md:w-72">
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Buscar por nombre, número o CURP"
          class="pl-4 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
        />
      </div>
    </div>
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-green-700 text-white">
          <tr>
            <th class="px-4 py-3 text-left">Paciente</th>
            <th class="px-4 py-3 text-left">Celular</th>
            <th class="px-4 py-3 text-left">Sexo</th>
            <th class="px-4 py-3 text-left">Edad</th>
            <th class="px-4 py-3 text-left">CURP</th>
            <th class="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="paciente in paginatedPacientes"
            :key="paciente.id"
            class="hover:bg-gray-50"
          >
            <td class="flex items-center gap-3 px-4 py-2">
              <img
                :src="
                  paciente.foto_url || '/src/assets/images/paciente_varon.jpg'
                "
                alt="avatar"
                class="w-10 h-10 rounded-full object-cover border border-gray-200"
              />
              <span class="font-medium"
                >{{ paciente.nombre }} {{ paciente.apellido }}</span
              >
            </td>
            <td class="px-4 py-2">{{ paciente.numero_contacto }}</td>
            <td class="px-4 py-2">{{ paciente.genero }}</td>
            <td class="px-4 py-2">{{ paciente.edad }}</td>
            <td class="px-4 py-2">{{ paciente.curp_paciente }}</td>
            <td class="px-4 py-2 flex gap-2 justify-center">
              <button
                class="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs font-semibold"
                @click="verHistorial(paciente)"
              >
                Ver historial
              </button>
              <button
                class="bg-[#1C9A82] hover:bg-green-700 text-white px-2 py-1 rounded text-xs font-semibold"
                @click="reactivarPaciente(paciente)"
              >
                Reactivar
              </button>
              <button
                class="bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 rounded text-xs font-semibold"
                @click="verPaciente(paciente)"
              >
                Ver
              </button>
            </td>
          </tr>
          <tr v-if="paginatedPacientes.length === 0">
            <td colspan="6" class="text-center py-6 text-gray-400">
              No se encontraron resultados.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex justify-center mt-6 gap-2">
      <button
        v-for="page in totalPages"
        :key="page"
        @click="currentPage = page"
        :class="[
          'px-3 py-1 rounded',
          currentPage === page
            ? 'bg-green-700 text-white font-bold'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
        ]"
      >
        {{ page }}
      </button>
    </div>
    <!-- Modal de historial y ver paciente se pueden agregar aquí -->
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import api from "../../services/api";

const searchTerm = ref("");
const pacientes = ref([]);
const currentPage = ref(1);
const pageSize = 10;

const fetchPacientesArchivados = async () => {
  try {
    const { data } = await api.get("/pacientes");
    pacientes.value = (Array.isArray(data) ? data : data.data || []).filter(
      (p) => p.status === 0
    );
  } catch (e) {
    pacientes.value = [];
  }
};

onMounted(fetchPacientesArchivados);

const filteredPacientes = computed(() => {
  if (!searchTerm.value) return pacientes.value;
  const term = searchTerm.value.toLowerCase();
  return pacientes.value.filter(
    (p) =>
      p.nombre.toLowerCase().includes(term) ||
      p.numero_contacto?.toLowerCase().includes(term) ||
      p.curp_paciente?.toLowerCase().includes(term)
  );
});

const totalPages = computed(() =>
  Math.ceil(filteredPacientes.value.length / pageSize)
);
const paginatedPacientes = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return filteredPacientes.value.slice(start, start + pageSize);
});

function verHistorial(paciente) {
  // Aquí puedes abrir un modal o navegar a la vista de historial
  alert("Funcionalidad de historial pendiente");
}

async function reactivarPaciente(paciente) {
  try {
    await api.put(`/pacientes/${paciente.id || paciente.id_paciente}`, {
      status: 1,
    });
    fetchPacientesArchivados();
    alert("Paciente reactivado");
  } catch (e) {
    alert("Error al reactivar el paciente");
  }
}

function verPaciente(paciente) {
  // Aquí puedes abrir un modal de detalles reutilizando PacienteDetalleModal
  alert("Funcionalidad de ver paciente pendiente");
}
</script>

<style scoped>
.font-semibold {
  font-weight: 600;
}
</style>
