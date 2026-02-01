<template>
  <section class="appointments-section">
    <h2 class="section-title">Mensajes de Contacto</h2>
    <input
      v-model="searchTerm"
      type="text"
      placeholder="Buscar por nombre, mensaje, teléfono, etc."
      class="search-input"
    />
    <div class="overflow-x-auto bg-white rounded-lg shadow mt-4">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-[#1C9A82] text-white">
          <tr>
            <th class="px-4 py-3 text-left">#</th>
            <th class="px-4 py-3 text-left">Nombre</th>
            <th class="px-4 py-3 text-left">Email</th>
            <th class="px-4 py-3 text-left">Teléfono</th>
            <th class="px-4 py-3 text-left">Mensaje</th>
            <th class="px-4 py-3 text-left">Fecha</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(msg, index) in filteredMensajes"
            :key="msg.id_contacto || index"
            class="hover:bg-gray-50"
          >
            <td class="px-4 py-2">{{ index + 1 }}</td>
            <td class="px-4 py-2">{{ msg.nombre }} {{ msg.apellido }}</td>
            <td class="px-4 py-2">{{ msg.email }}</td>
            <td class="px-4 py-2">{{ msg.telefono || "-" }}</td>
            <td class="px-4 py-2 max-w-xs truncate" :title="msg.mensaje">
              {{ msg.mensaje }}
            </td>
            <td class="px-4 py-2">
              {{ msg.fecha ? new Date(msg.fecha).toLocaleString() : "-" }}
            </td>
          </tr>
          <tr v-if="filteredMensajes.length === 0">
            <td colspan="6" class="text-center py-6 text-gray-400">
              No se encontraron mensajes.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import api from "../../services/api";

const searchTerm = ref("");
const mensajes = ref([]);

const fetchMensajes = async () => {
  try {
    const { data } = await api.get("/contacto-mensajes");
    mensajes.value = Array.isArray(data) ? data : data.data || [];
  } catch (e) {
    mensajes.value = [];
  }
};

onMounted(fetchMensajes);

const filteredMensajes = computed(() => {
  if (!searchTerm.value) return mensajes.value;
  const term = searchTerm.value.toLowerCase();
  return mensajes.value.filter(
    (m) =>
      (m.nombre && m.nombre.toLowerCase().includes(term)) ||
      (m.apellido && m.apellido.toLowerCase().includes(term)) ||
      (m.email && m.email.toLowerCase().includes(term)) ||
      (m.mensaje && m.mensaje.toLowerCase().includes(term)) ||
      (m.telefono && m.telefono.toLowerCase().includes(term))
  );
});
</script>

<style scoped></style>

table { font-size: 15px; border-radius: 10px; overflow: hidden; } th, td {
border-bottom: 1px solid #e5f0ee; } th { background: #1c9a82; color: #fff;
font-weight: 600; } tr:last-child td { border-bottom: none; } tr:hover td {
background: #f8fcfb; } td { background: #fff; transition: background 0.2s; }
.max-w-xs { max-width: 250px; white-space: nowrap; overflow: hidden;
text-overflow: ellipsis; }
