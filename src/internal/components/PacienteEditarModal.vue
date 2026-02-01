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
      <h2 class="text-xl font-bold mb-4 text-[#1C9A82]">Editar Paciente</h2>
      <div v-if="loading" class="text-center py-8">Cargando...</div>
      <form v-else @submit.prevent="guardarCambios">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="font-semibold">Nombre</label>
            <input
              v-model="form.nombre"
              class="w-full border rounded px-2 py-1"
              required
            />
          </div>
          <div>
            <label class="font-semibold">Apellido</label>
            <input
              v-model="form.apellido"
              class="w-full border rounded px-2 py-1"
              required
            />
          </div>
          <div>
            <label class="font-semibold">CURP</label>
            <input
              v-model="form.curp_paciente"
              class="w-full border rounded px-2 py-1"
              required
            />
          </div>
          <div>
            <label class="font-semibold">Fecha nacimiento</label>
            <input
              v-model="form.fecha_nacimiento"
              type="date"
              class="w-full border rounded px-2 py-1"
              required
            />
          </div>
          <div>
            <label class="font-semibold">Número contacto</label>
            <input
              v-model="form.numero_contacto"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Dirección</label>
            <input
              v-model="form.direccion"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Contacto emergencia</label>
            <input
              v-model="form.contacto_emergencia"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Edad</label>
            <input
              v-model="form.edad"
              type="number"
              min="0"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Género</label>
            <select
              v-model="form.genero"
              class="w-full border rounded px-2 py-1"
            >
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
          <div>
            <label class="font-semibold">Estado civil</label>
            <input
              v-model="form.estado_civil"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Ocupación</label>
            <input
              v-model="form.ocupacion"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Tipo sangre</label>
            <input
              v-model="form.tipo_sangre"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="font-semibold">Alergias</label>
            <input
              v-model="form.alergias"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div class="md:col-span-2">
            <label class="font-semibold">Foto (URL)</label>
            <input
              v-model="form.foto_url"
              class="w-full border rounded px-2 py-1"
            />
          </div>
        </div>
        <div class="flex justify-end gap-2 mt-6">
          <button
            type="button"
            class="bg-gray-300 px-4 py-2 rounded"
            @click="$emit('close')"
          >
            Cancelar
          </button>
          <button
            type="submit"
            class="bg-[#1C9A82] text-white px-4 py-2 rounded font-bold"
          >
            Guardar
          </button>
        </div>
      </form>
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
const emit = defineEmits(["close", "saved", "deleted"]);

const form = ref({});
const loading = ref(false);

watch(
  () => props.pacienteId,
  async (id) => {
    if (props.show && id) {
      loading.value = true;
      try {
        const { data } = await api.get(`/pacientes/${id}`);
        form.value = data.data || data;
      } catch (e) {
        form.value = {};
      }
      loading.value = false;
    }
  },
  { immediate: true }
);

async function guardarCambios() {
  if (!props.pacienteId) return;
  try {
    await api.put(`/pacientes/${props.pacienteId}`, form.value);
    emit("saved");
    emit("close");
  } catch (e) {
    alert("Error al guardar los cambios");
  }
}

async function eliminarPaciente() {
  if (!props.pacienteId) return;
  if (!confirm("¿Seguro que deseas eliminar este paciente?")) return;
  try {
    await api.delete(`/pacientes/${props.pacienteId}`);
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
