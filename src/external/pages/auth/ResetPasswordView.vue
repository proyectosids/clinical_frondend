<template>
  <div class="form-container max-w-md mx-auto py-10">
    <h2 class="text-2xl font-bold mb-6 text-center text-[#1C9A82]">
      Restablecer contraseña
    </h2>
    <form
      @submit.prevent="resetPassword"
      class="bg-white p-8 rounded-xl shadow"
    >
      <input
        v-model="newPassword"
        type="password"
        placeholder="Nueva contraseña"
        required
        class="w-full mb-6 border rounded px-3 py-2"
      />
      <button
        type="submit"
        class="w-full bg-[#1C9A82] text-white font-bold py-2 rounded"
      >
        Actualizar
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
  name: "ResetPasswordView",
  data() {
    return { newPassword: "", message: "" };
  },
  methods: {
    async resetPassword() {
      const token = this.$route.query.token;
      try {
        const res = await api.post("/auth/reset-password", {
          token,
          newPassword: this.newPassword,
        });
        this.message = res.data.message;
        this.$router.push("/login");
      } catch (err) {
        this.message =
          err.response?.data?.message || "Error al resetear contraseña.";
      }
    },
  },
};
</script>
