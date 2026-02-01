import { defineStore } from "pinia";
import api from "../services/api";
import { getPerfilUsuario } from "../services/usuariosService";

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null,
  }),
  actions: {
    setUser(user) {
      this.user = user;
    },
    setToken(token) {
      this.token = token;
      if (token) localStorage.setItem("token", token);
      else localStorage.removeItem("token");
    },
    clearUser() {
      this.user = null;
      this.setToken(null);
    },
    async fetchPerfil() {
      if (!this.token) return null;
      try {
        const perfil = await getPerfilUsuario();
        this.user = perfil;
        return perfil;
      } catch (e) {
        // On error clear user/token if unauthorized
        if (e?.response?.status === 401) {
          this.clearUser();
        }
        throw e;
      }
    },
  },
});
