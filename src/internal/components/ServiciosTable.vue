<template>
  <div class="bg-white rounded-xl shadow p-4 overflow-x-auto">
    <h3 class="font-semibold text-[#1C9A82] mb-2">Servicios disponibles</h3>
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-[#1C9A82] text-white">
        <tr>
          <th class="px-2 py-2">Agregar</th>
          <th class="px-2 py-2">ID Servicio</th>
          <th class="px-2 py-2">Nombre Servicio</th>
          <th class="px-2 py-2">Precio unidad</th>
          <th class="px-2 py-2">Precio público</th>
          <th class="px-2 py-2">Cantidad</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="serv in servicios" :key="serv.id" class="hover:bg-gray-50">
          <td class="px-2 py-2 text-center">
            <input
              type="checkbox"
              :checked="isChecked(serv.id)"
              @change="toggleServicio(serv)"
            />
          </td>
          <td class="px-2 py-2">{{ serv.id }}</td>
          <td class="px-2 py-2">{{ serv.nombre }}</td>
          <td class="px-2 py-2">${{ serv.precio.toFixed(2) }}</td>
          <td class="px-2 py-2">${{ serv.publico.toFixed(2) }}</td>
          <td class="px-2 py-2">
            <input
              type="number"
              min="1"
              :disabled="!isChecked(serv.id)"
              :value="getCantidad(serv.id)"
              @input="updateCantidad(serv.id, $event.target.value)"
              class="w-16 border rounded px-2 py-1 text-center"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed, watch, toRefs } from "vue";
const props = defineProps({
  servicios: Array,
  seleccionados: Array,
});
const emit = defineEmits(["update:seleccionados"]);

function isChecked(id) {
  return props.seleccionados.some((s) => s.id === id);
}
function getCantidad(id) {
  const found = props.seleccionados.find((s) => s.id === id);
  return found ? found.cantidad : 1;
}
function toggleServicio(serv) {
  if (isChecked(serv.id)) {
    emit(
      "update:seleccionados",
      props.seleccionados.filter((s) => s.id !== serv.id)
    );
  } else {
    emit("update:seleccionados", [
      ...props.seleccionados,
      { ...serv, cantidad: 1 },
    ]);
  }
}
function updateCantidad(id, value) {
  const cantidad = Math.max(1, parseInt(value) || 1);
  emit(
    "update:seleccionados",
    props.seleccionados.map((s) => (s.id === id ? { ...s, cantidad } : s))
  );
}
</script>
