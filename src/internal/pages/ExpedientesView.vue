<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold text-center mb-6 text-[#1C9A82]">
      Expedientes
    </h1>
    <div
      class="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4"
    >
      <div class="relative w-full md:w-72">
        <span
          class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
        </span>
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Buscar por nombre, número o NSS"
          class="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        />
      </div>
      <div class="flex gap-2 justify-end">
        <button
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
          @click="showModal = true"
        >
          Crear Expediente
        </button>
        <button
          class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
          @click="mostrarArchivados = !mostrarArchivados"
        >
          {{ mostrarArchivados ? "Ver activos" : "Pacientes Archivados" }}
        </button>
      </div>
    </div>
    <Pacientes
      :searchTerm="searchTerm"
      :archivados="mostrarArchivados"
      ref="pacientesRef"
      @ver="verPaciente"
      @modificar="modificarPaciente"
      @eliminar="eliminarPaciente"
    />
    <PacienteDetalleModal
      :show="showDetalle"
      :pacienteId="pacienteIdDetalle"
      @close="showDetalle = false"
    />
    <PacienteEditarModal
      :show="showEditar"
      :pacienteId="pacienteIdEditar"
      @close="showEditar = false"
      @saved="recargarPacientes"
      @deleted="recargarPacientes"
    />
    <PacienteEliminarModal
      :show="showEliminar"
      :pacienteId="pacienteIdEliminar"
      @close="cerrarEliminar"
      @deleted="pacienteEliminado"
    />
    <!-- Modal de detalle de paciente (solo una instancia) -->
    <PacienteModal
      :show="showModal"
      @close="showModal = false"
      @saved="crearPaciente"
    />
    <!-- La paginación se maneja dentro del componente Pacientes.vue -->
  </div>
</template>

<script setup>
import { ref } from "vue";
import Pacientes from "../components/Pacientes.vue";
import PacienteModal from "../components/PacienteModal.vue";
import PacienteDetalleModal from "../components/PacienteDetalleModal.vue";
import PacienteEditarModal from "../components/PacienteEditarModal.vue";
import PacienteEliminarModal from "../components/PacienteEliminarModal.vue";
import api from "../../services/api";
const showDetalle = ref(false);
const pacienteIdDetalle = ref(null);

const showEditar = ref(false);
const pacienteIdEditar = ref(null);
const showEliminar = ref(false);
const pacienteIdEliminar = ref(null);
const mostrarArchivados = ref(false);

function modificarPaciente(paciente) {
  pacienteIdEditar.value = paciente.id || paciente.id_paciente;
  showEditar.value = true;
}

function eliminarPaciente(paciente) {
  pacienteIdEliminar.value = paciente.id || paciente.id_paciente;
  showEliminar.value = true;
}

function cerrarEliminar() {
  showEliminar.value = false;
  pacienteIdEliminar.value = null;
}

function pacienteEliminado() {
  recargarPacientes();
  cerrarEliminar();
}

function recargarPacientes() {
  if (pacientesRef.value && pacientesRef.value.fetchPacientes) {
    pacientesRef.value.fetchPacientes();
  }
}

function verPaciente(paciente) {
  pacienteIdDetalle.value = paciente.id || paciente.id_paciente;
  showDetalle.value = true;
}

const searchTerm = ref("");
const showModal = ref(false);
const pacientesRef = ref(null);

async function crearPaciente(paciente) {
  try {
    // Basic client-side validation for required fields
    if (!paciente.nombre || !paciente.apellido || !paciente.curp_paciente || !paciente.fecha_nacimiento) {
      alert("Faltan campos obligatorios: nombre, apellido, CURP o fecha de nacimiento.");
      return;
    }

    // Sanitize payload: convert empty strings to null, parse numbers
    const payload = {};
    Object.keys(paciente).forEach((k) => {
      let v = paciente[k];
      if (typeof v === "string") v = v.trim();
      if (v === "" || v === undefined) {
        payload[k] = null;
        return;
      }
      if (k === "edad") {
        const n = Number(v);
        payload[k] = Number.isNaN(n) ? null : n;
        return;
      }
      payload[k] = v;
    });

    // Log sanitized payload for debugging
    console.log("[crearPaciente] sanitized payload:", payload);

    const response = await api.post("/pacientes", payload);
    console.log("[crearPaciente] response:", response);
    showModal.value = false;

    // Recargar la tabla de pacientes
    if (pacientesRef.value && pacientesRef.value.fetchPacientes) {
      pacientesRef.value.fetchPacientes();
    }
  } catch (e) {
    // Show detailed server error when available to help debugging
    console.error("[crearPaciente] error:", e);
    const serverMessage =
      e?.response?.data?.message || e?.response?.data || e?.message || "Error desconocido";
    alert("Error al guardar el paciente: " + JSON.stringify(serverMessage));
  }
}
</script>
