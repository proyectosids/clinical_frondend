<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden"
  >
    <!-- Imagen de fondo -->
    <img
      src="/src/assets/images/grupo_medicos.jpg"
      alt="Grupo de médicos"
      class="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
    />
    <!-- Formulario en primer plano -->
    <form
      @submit.prevent="enviarFormulario"
      class="relative z-10 bg-white bg-opacity-90 p-8 rounded-lg shadow-lg w-full max-w-lg"
    >
      <h2 class="text-2xl font-bold mb-6 text-[#1C9A82] text-center">
        Contáctanos
      </h2>
      <div class="mb-4">
        <label class="block text-[#043C4B] font-semibold mb-1" for="nombre"
          >Nombre completo</label
        >
        <input
          v-model="form.nombre"
          id="nombre"
          type="text"
          required
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        />
      </div>
      <div class="mb-4">
        <label class="block text-[#043C4B] font-semibold mb-1" for="correo"
          >Correo electrónico</label
        >
        <input
          v-model="form.correo"
          id="correo"
          type="email"
          required
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        />
      </div>
      <div class="mb-4">
        <label class="block text-[#043C4B] font-semibold mb-1" for="telefono"
          >Teléfono</label
        >
        <input
          v-model="form.telefono"
          id="telefono"
          type="tel"
          required
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        />
      </div>
      <div class="mb-4">
        <label class="block text-[#043C4B] font-semibold mb-1" for="asunto"
          >Asunto</label
        >
        <input
          v-model="form.asunto"
          id="asunto"
          type="text"
          required
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        />
      </div>
      <div class="mb-4">
        <label
          class="block text-[#043C4B] font-semibold mb-1"
          for="medio_preferido"
          >Medio preferido de contacto</label
        >
        <select
          v-model="form.medio_preferido"
          id="medio_preferido"
          required
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        >
          <option value="" disabled>Selecciona medio</option>
          <option value="telefono">Teléfono</option>
          <option value="email">Email</option>
        </select>
      </div>
      <div class="mb-6">
        <label class="block text-[#043C4B] font-semibold mb-1" for="mensaje"
          >Mensaje</label
        >
        <textarea
          v-model="form.mensaje"
          id="mensaje"
          required
          rows="4"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
        ></textarea>
      </div>
      <button
        type="submit"
        class="w-full bg-[#1C9A82] text-white font-bold py-2 rounded hover:bg-[#157a67] transition"
      >
        Enviar
      </button>
      <p v-if="exito" class="mt-4 text-green-600 text-center font-semibold">
        Tu solicitud ha sido enviada, nos pondremos en contacto contigo.
      </p>
    </form>
  </div>
</template>

<script>
import api from "../../services/api";

export default {
  name: "ContactoView",
  data() {
    return {
      form: {
        nombre: "",
        email: "",
        telefono: "",
        asunto: "",
        mensaje: "",
        medio_preferido: "",
      },
      exito: false,
    };
  },
  methods: {
    async enviarFormulario() {
      try { 
        const res = await api.post("/contacto-mensajes", this.form);
        if (res.data && res.data.success) {
          this.exito = true;
          this.form = {
            nombre: "",
            email: "",
            telefono: "",
            asunto: "",
            mensaje: "",
            medio_preferido: "",
          };
        }
      } catch (e) {
        alert("Hubo un error al enviar tu solicitud.");
      }
    },
  },
};
</script>
