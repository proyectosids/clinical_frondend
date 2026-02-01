<template>
  <div class="form-container max-w-md mx-auto py-10">
    <router-link to="/login">
      <h2
        class="text-2xl font-bold mb-6 text-center text-[#1C9A82] cursor-pointer hover:underline"
      >
        Recuperar contraseña
      </h2>
    </router-link>
    <form @submit.prevent="sendRecovery" class="bg-white p-8 rounded-xl shadow">
      <input
        v-model="email"
        type="email"
        placeholder="Tu correo electrónico"
        required
        class="w-full mb-6 border rounded px-3 py-2"
      />
      <button
        type="submit"
        class="w-full bg-[#1C9A82] text-white font-bold py-2 rounded"
      >
        Enviar enlace
      </button>
      <p v-if="message" class="mt-4 text-center text-[#18426A]">
        {{ message }}
      </p>
    </form>
  </div>
</template>

<script>
import api from "../../../services/api";

export default {
  name: "RecuperarView",
  data() {
    return { email: "", message: "" };
  },
  methods: {
    async sendRecovery() {
      try {
        const res = await api.post("/auth/forgot-password", {
          email: this.email,
        });
        this.message = res.data.message;
      } catch (err) {
        this.message =
          err.response?.data?.message || "Error al enviar recuperación.";
      }
    },
  },
};
</script>
