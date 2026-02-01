import api from "./api";

export async function fetchMedicos() {
  const res = await api.get("/perfiles");
  console.log("Respuesta perfiles:", res.data);
  const arr = Array.isArray(res.data.data) ? res.data.data : [];
  // Filtrar por roles médicos relevantes
  const rolesMostrar = ["Médico", "Ginecologia", "Laboratorista"];
  return arr
    .filter((u) => rolesMostrar.includes(u.rol))
    .map((medico) => ({
      id: medico.id_usuario,
      nombre: medico.nombre,
      apellido: medico.apellido,
      titulo: medico.rol,
      especialidades: medico.especialidad ? [medico.especialidad] : [],
      email: medico.email,
      telefono: medico.telefono,
      foto: medico.foto_url || "/src/assets/images/paciente_varon.jpg",
      status: medico.status,
    }));
}
