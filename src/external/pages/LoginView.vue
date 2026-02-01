<template>
  <div
    class="min-h-screen w-full flex items-center justify-center"
    :style="bgStyle"
  >
    <div class="w-full max-w-md mx-auto">
      <router-link
        to="/"
        class="flex flex-col items-center mb-6 cursor-pointer select-none"
      >
        <img
          src="/src/assets/images/logo.jpg"
          alt="Healthcare"
          class="w-16 h-16 rounded-full mb-2 shadow-lg"
        />
        <h1 class="text-3xl font-bold text-[#1C9A82] tracking-wide">
          Healthcare
        </h1>
      </router-link>
      <form
        @submit.prevent="login"
        class="bg-white bg-opacity-95 p-8 rounded-xl shadow-xl"
      >
        <h2 class="text-xl font-semibold text-center mb-6 text-[#18426A]">
          Acceso al sistema
        </h2>
        <div class="mb-4">
          <label for="email" class="block text-[#043C4B] font-semibold mb-1"
            >Usuario (correo electrónico)</label
          >
          <input
            v-model="form.email"
            id="email"
            type="email"
            required
            autocomplete="username"
            class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
          />
        </div>
        <div class="mb-4">
          <label for="password" class="block text-[#043C4B] font-semibold mb-1"
            >Contraseña</label
          >
          <input
            v-model="form.password"
            id="password"
            type="password"
            required
            autocomplete="current-password"
            class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C9A82]"
          />
        </div>
        <button
          type="submit"
          class="w-full bg-[#1C9A82] text-white font-bold py-2 rounded hover:bg-[#157a67] transition"
        >
          Ingresar
        </button>
        <p v-if="error" class="mt-4 text-red-600 text-center font-semibold">
          {{ error }}
        </p>
        <div class="flex justify-between mt-4 text-sm">
          <router-link to="/recuperar" class="text-[#18426A] hover:underline"
            >¿Olvidó su contraseña?</router-link
          >
          <router-link to="/registro" class="text-[#1C9A82] hover:underline"
            >¿No tiene una cuenta? Regístrese</router-link
          >
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import api from "../../services/api";
import { getPerfilUsuario } from "../../services/usuariosService";
import { useUserStore } from "../../store/user";

export default {
  name: "LoginView",
  data() {
    return {
      form: {
        email: "",
        password: "",
      },
      error: "",
    };
  },
  computed: {
    bgStyle() {
      return {
        backgroundImage: "url('/src/assets/images/grupo_medicos.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };
    },
  },
  methods: {
    async login() {
      this.error = "";
      const userStore = useUserStore();
      try {
        const res = await api.post("/auth/login", this.form);
        // Extraer token de diferentes estructuras posibles en la respuesta
        const token =
          (res.data && res.data.token) ||
          (res.data && res.data.data && res.data.data.token) ||
          null;
        if (token) {
          // Guardar token en el store (y en localStorage desde el store)
          userStore.setToken(token);
          // Intentar obtener perfil desde el backend y guardarlo en el store
          try {
            const perfil = await userStore.fetchPerfil();
            if (!perfil) {
              // opcional: intentar obtener directamente si la estructura es distinta
              const direct =
                (res.data && res.data.data && res.data.data.usuario) ||
                res.data.usuario ||
                null;
              if (direct) userStore.setUser(direct);
            }
          } catch (e) {
            console.debug("No se pudo precargar perfil tras login:", e);
          }
        } else {
          console.warn(
            "Login successful but no token found in response:",
            res.data
          );
        }
        // Puedes guardar más datos si el backend los retorna (usuario, rol, etc.)
        this.$router.push({ name: "HomeCitas" });
      } catch (err) {
        if (err.response && err.response.data && err.response.data.message) {
          this.error = err.response.data.message;
        } else {
          this.error = "Error de autenticación. Verifica tus datos.";
        }
      }
    },
  },
};
</script>
