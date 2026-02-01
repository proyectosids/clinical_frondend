<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-2xl font-bold text-[#18426A] mb-4">Calendario de Citas</h2>
    <div class="mb-4 flex flex-col md:flex-row md:items-center gap-4">
      <label class="font-semibold">Filtrar por médico:</label>
      <select
        v-model="medicoSeleccionado"
        class="border rounded px-2 py-1 w-full md:w-64"
      >
        <option value="">Todos</option>
        <option v-for="medico in medicos" :key="medico.id" :value="medico.id">
          {{ medico.nombre }}
        </option>
      </select>
    </div>
    <vue-cal
      style="height: 600px"
      :events="eventosFiltrados"
      :on-event-click="onEventClick"
      :on-cell-click="onCellClick"
      :time="true"
      default-view="month"
      :disable-views="['years', 'year']"
      :event-render="customEventRender"
    />

    <!-- Formulario para nueva cita -->
    <div v-if="showForm" class="mt-6 bg-gray-50 p-4 rounded shadow">
      <h3 class="text-lg font-semibold mb-2">Nueva cita</h3>
      <form @submit.prevent="guardarCita">
        <div class="mb-2">
          <label class="block mb-1 font-semibold">Médico</label>
          <select
            v-model="form.medicoId"
            required
            class="w-full border rounded px-2 py-1"
          >
            <option disabled value="">Selecciona un médico</option>
            <option
              v-for="medico in medicos"
              :key="medico.id"
              :value="medico.id"
            >
              {{ medico.nombre }}
            </option>
          </select>
        </div>
        <div class="mb-2">
          <label class="block mb-1 font-semibold">Paciente</label>
          <select
            v-model="form.pacienteId"
            required
            class="w-full border rounded px-2 py-1"
          >
            <option disabled value="">Selecciona un paciente</option>
            <option
              v-for="paciente in pacientes"
              :key="paciente.id"
              :value="paciente.id"
            >
              {{ paciente.nombre }}
            </option>
          </select>
        </div>
        <div class="mb-2">
          <label class="block mb-1 font-semibold">Fecha y hora inicio</label>
          <input
            v-model="form.start"
            type="datetime-local"
            required
            class="w-full border rounded px-2 py-1"
          />
        </div>
        <div class="mb-2">
          <label class="block mb-1 font-semibold">Fecha y hora fin</label>
          <input
            v-model="form.end"
            type="datetime-local"
            required
            class="w-full border rounded px-2 py-1"
          />
        </div>
        <div class="mb-2">
          <label class="block mb-1 font-semibold">Estado</label>
          <select
            v-model="form.estado"
            required
            class="w-full border rounded px-2 py-1"
          >
            <option value="pendiente">Pendiente</option>
            <option value="confirmada">Confirmada</option>
            <option value="completada">Completada</option>
          </select>
        </div>
        <div class="flex gap-2 mt-4">
          <button
            type="submit"
            class="bg-[#1C9A82] text-white px-4 py-2 rounded font-bold"
          >
            Guardar
          </button>
          <button
            type="button"
            @click="showForm = false"
            class="bg-gray-300 px-4 py-2 rounded"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import VueCal from "vue-cal";
import "vue-cal/dist/vuecal.css";

const medicos = ref([
  { id: 1, nombre: "Dra. Ana López", color: "#1C9A82" },
  { id: 2, nombre: "Dr. Juan Pérez", color: "#18426A" },
  { id: 3, nombre: "Dr. Luis Gómez", color: "#F59E42" },
]);

const medicoSeleccionado = ref("");
const pacientes = ref([
  { id: 1, nombre: "Carlos Ramírez" },
  { id: 2, nombre: "María Torres" },
  { id: 3, nombre: "Lucía Fernández" },
]);

const eventos = ref([
  {
    start: "2025-10-07 09:00",
    end: "2025-10-07 09:30",
    title: "Cita con Dra. Ana López",
    content: "Paciente: Carlos Ramírez",
    class: "bg-green-500 text-white",
    medicoId: 1,
    pacienteId: 1,
    estado: "pendiente",
    color: "#1C9A82",
  },
]);

const eventosFiltrados = computed(() => {
  if (!medicoSeleccionado.value) return eventos.value;
  return eventos.value.filter(
    (e) => e.medicoId === Number(medicoSeleccionado.value)
  );
});

const showForm = ref(false);
const form = ref({
  medicoId: "",
  pacienteId: "",
  start: "",
  end: "",
  estado: "pendiente",
});

function onEventClick(event) {
  alert(`${event.title}\n${event.content || ""}\nEstado: ${event.estado}`);
}

function onCellClick(date) {
  form.value = {
    medicoId: "",
    pacienteId: "",
    start: date.date + "T09:00",
    end: date.date + "T09:30",
    estado: "pendiente",
  };
  showForm.value = true;
}

// Métodos preparados para conectar con backend
function obtenerCitas() {
  // TODO: Consumir endpoint para obtener citas
}
function guardarCita() {
  // TODO: Consumir endpoint para guardar cita
  const medico = medicos.value.find(
    (m) => m.id === Number(form.value.medicoId)
  );
  const paciente = pacientes.value.find(
    (p) => p.id === Number(form.value.pacienteId)
  );
  eventos.value.push({
    start: form.value.start.replace("T", " "),
    end: form.value.end.replace("T", " "),
    title: `Cita con ${medico.nombre}`,
    content: `Paciente: ${paciente.nombre}`,
    class: "",
    medicoId: medico.id,
    pacienteId: paciente.id,
    estado: form.value.estado,
    color: medico.color,
  });
  showForm.value = false;
}

function customEventRender(args) {
  const { event, el } = args;
  if (event.color) {
    el.style.backgroundColor = event.color;
    el.style.color = "#fff";
  }
}
function eliminarCita(id) {
  // TODO: Consumir endpoint para eliminar cita
  eventos.value = eventos.value.filter((e, idx) => idx !== id);
}
function actualizarCita(cita) {
  // TODO: Consumir endpoint para actualizar cita
}
</script>

<style scoped>
.vuecal__event {
  cursor: pointer;
}
</style>
