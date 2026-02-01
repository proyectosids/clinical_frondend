<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
  >
    <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative">
      <button
        class="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        @click="$emit('close')"
      >
        ✕
      </button>
      <h2 class="text-xl font-bold mb-4 text-[#1C9A82]">
        Crear nuevo paciente
      </h2>
      <form @submit.prevent="handleSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block font-semibold mb-1">Nombre</label>
            <input
              v-model="form.nombre"
              required
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Apellido</label>
            <input
              v-model="form.apellido"
              required
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">CURP</label>
            <input
              v-model="form.curp_paciente"
              required
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Fecha de nacimiento</label>
            <input
              v-model="form.fecha_nacimiento"
              type="date"
              required
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Número de contacto</label>
            <input
              v-model="form.numero_contacto"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Dirección</label>
            <input
              v-model="form.direccion"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1"
              >Contacto de emergencia</label
            >
            <input
              v-model="form.contacto_emergencia"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Edad</label>
            <input
              v-model="form.edad"
              type="number"
              min="0"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Género</label>
            <select
              v-model="form.genero"
              class="w-full border rounded px-2 py-1"
            >
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Estado civil</label>
            <input
              v-model="form.estado_civil"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Ocupación</label>
            <input
              v-model="form.ocupacion"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Tipo de sangre</label>
            <input
              v-model="form.tipo_sangre"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div>
            <label class="block font-semibold mb-1">Alergias</label>
            <input
              v-model="form.alergias"
              class="w-full border rounded px-2 py-1"
            />
          </div>
          <div class="md:col-span-2">
            <label class="block font-semibold mb-1">Foto (URL)</label>
            <input
              v-model="form.foto_url"
              class="w-full border rounded px-2 py-1"
            />
          </div>
        </div>
        <div class="flex justify-end gap-2 mt-6">
          <button
            type="button"
            @click="$emit('close')"
            class="bg-gray-300 px-4 py-2 rounded"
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
import { reactive, watch, toRefs } from "vue";

const props = defineProps({
  show: Boolean,
});
const emit = defineEmits(["close", "saved"]);

const form = reactive({
  nombre: "",
  apellido: "",
  curp_paciente: "",
  fecha_nacimiento: "",
  numero_contacto: "",
  direccion: "",
  email: "",
  contacto_emergencia: "",
  edad: "",
  genero: "",
  estado_civil: "",
  ocupacion: "",
  tipo_sangre: "",
  alergias: "",
  foto_url: "",
});

function resetForm() {
  Object.keys(form).forEach((k) => (form[k] = ""));
}

watch(
  () => props.show,
  (val) => {
    if (val) resetForm();
  }
);

async function handleSubmit() {
  emit("saved", { ...form });
}
</script>
