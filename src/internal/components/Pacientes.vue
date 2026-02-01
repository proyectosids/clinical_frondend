<template>
  <div>
    <div class="overflow-x-auto bg-white rounded-lg shadow">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-[#1C9A82] text-white">
          <tr>
            <th class="px-4 py-3 text-left">Paciente</th>
            <th class="px-4 py-3 text-left">Celular</th>
            <th class="px-4 py-3 text-left">Sexo</th>
            <th class="px-4 py-3 text-left">Edad</th>
            <th class="px-4 py-3 text-left">NSS</th>
            <th class="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(paciente, idx) in paginatedPacientes"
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
                class="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold"
                @click="$emit('ver', paciente)"
              >
                Ver
              </button>
              <button
                class="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold"
                @click="$emit('modificar', paciente)"
              >
                Modificar
              </button>
              <button
                class="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold"
                @click="$emit('eliminar', paciente)"
              >
                Eliminar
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
            ? 'bg-[#1C9A82] text-white font-bold'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
        ]"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import api from "../../services/api";

const props = defineProps({
  searchTerm: { type: String, default: "" },
  archivados: { type: Boolean, default: false },
});

const pacientes = ref([]);
const currentPage = ref(1);
const pageSize = 10;

const fetchPacientes = async () => {
  try {
    const { data } = await api.get("/pacientes");
    pacientes.value = Array.isArray(data) ? data : data.data || [];
  } catch (e) {
    pacientes.value = [];
  }
};

onMounted(fetchPacientes);
defineExpose({ fetchPacientes });

const filteredPacientes = computed(() => {
  let lista = pacientes.value;
  if (props.archivados) {
    lista = lista.filter((p) => p.status === 0);
  } else {
    lista = lista.filter((p) => p.status !== 0);
  }
  if (!props.searchTerm) return lista;
  const term = props.searchTerm.toLowerCase();
  return lista.filter(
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

watch(
  () => props.searchTerm,
  () => {
    currentPage.value = 1;
  }
);
</script>
