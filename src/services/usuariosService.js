// Servicio para usuarios
// Provee funciones para obtener el perfil del usuario autenticado.
import api from "./api";

/**
 * Obtiene el perfil del usuario autenticado.
 * @returns {Promise<Object>} objeto con la información del usuario normalizada.
 */
export async function getPerfilUsuario() {
  // El token ya será enviado por el interceptor en src/services/api.js
  const res = await api.get("/usuarios/me");
  // Normalizar la respuesta para devolver un objeto directo con los campos útiles
  // Según el backend, la respuesta puede estar en res.data.data.usuario
  const payload =
    res.data && res.data.data
      ? res.data.data.usuario || res.data.data
      : res.data;
  // Si el backend devuelve el usuario dentro de "usuario"
  if (payload && payload.usuario) {
    return payload.usuario;
  }
  return payload;
}
