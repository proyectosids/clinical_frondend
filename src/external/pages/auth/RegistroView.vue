<template>
  <div class="form-container max-w-md mx-auto py-10">
    <router-link to="/login">
      <h2
        class="text-2xl font-bold mb-6 text-center text-[#1C9A82] cursor-pointer hover:underline"
      >
        Crear cuenta nueva
      </h2>
    </router-link>
    <form @submit.prevent="register" class="bg-white p-8 rounded-xl shadow">
      <input
        v-model="form.nombre"
        type="text"
        placeholder="Nombre"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.apellido"
        type="text"
        placeholder="Apellido"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.curp"
        type="text"
        placeholder="CURP"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.fecha_nacimiento"
        type="date"
        placeholder="Fecha de nacimiento"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.direccion"
        type="text"
        placeholder="Dirección"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.email"
        type="email"
        placeholder="Correo electrónico"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.telefono"
        type="tel"
        placeholder="Teléfono"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="form.password"
        type="password"
        placeholder="Contraseña"
        required
        class="w-full mb-4 border rounded px-3 py-2"
      />
      <input
        v-model="repeatPassword"
        type="password"
        placeholder="Repetir contraseña"
        required
        class="w-full mb-6 border rounded px-3 py-2"
      />
      <select
        v-model="form.rol"
        required
        class="w-full mb-6 border rounded px-3 py-2"
      >
        <option disabled value="">Selecciona un rol</option>
        <option value="1">Administrador</option>
        <option value="2">Recepcionista</option>
        <option value="3">Médico</option>
        <option value="4">Enfermera</option>
        <option value="5">Farmacéutico</option>
        <option value="6">Laboratorista</option>
        <option value="7">Ginecología</option>
        <option value="8">Pediatría</option>
      </select>
      <button
        type="submit"
        class="w-full bg-[#1C9A82] text-white font-bold py-2 rounded"
      >
        Registrarse
      </button>
      <p v-if="error" class="mt-2 text-center text-red-600">{{ error }}</p>
      <p v-if="message" class="mt-4 text-center text-[#18426A]">
        {{ message }}
      </p>
    </form>
  </div>
</template>

<script>
import api from "../../../services/api";

export default {
  name: "RegistroView",
  data() {
    return {
      form: {
        nombre: "",
        apellido: "",
        curp: "",
        fecha_nacimiento: "",
        direccion: "",
        email: "",
        telefono: "",
        password: "",
        rol: "",
      },
      repeatPassword: "",
      error: "",
      message: "",
    };
  },
  methods: {
    async register() {
      this.error = "";
      if (this.form.password !== this.repeatPassword) {
        this.error = "Las contraseñas no coinciden.";
        return;
      }
      try {
        const res = await api.post("/auth/register", this.form);
        this.message =
          res.data.message || "Registro exitoso. Ahora puedes iniciar sesión.";
        this.$router.push("/login");
      } catch (err) {
        this.message = err.response?.data?.message || "Error en el registro";
      }
    },
  },
};
</script>
