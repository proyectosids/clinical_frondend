import api from "./api";

export async function loginUsuario({ email, password }) {
  const res = await api.post("/auth/login", { email, password });
  if (res.data && res.data.token) {
    localStorage.setItem("token", res.data.token);
  }
  return res.data;
}
