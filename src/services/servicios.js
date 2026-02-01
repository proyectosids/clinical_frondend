import api from "./api";

export async function fetchServicios() {
  const res = await api.get("/servicios");
  const arr = Array.isArray(res.data.data) ? res.data.data : [];
  const baseUrl = "http://localhost:3001";
  function isValidUrl(url) {
    // Valida URLs absolutas y rutas relativas simples
    return (
      typeof url === "string" &&
      (url.match(/^https?:\/\//) ||
        url.match(/^\/[\w\-\.\/]+\.(jpg|jpeg|png|gif)$/i))
    );
  }
  return arr.map((servicio) => {
    let imagen = "/src/assets/images/consulta1.jpg";
    if (servicio.url_imagen && isValidUrl(servicio.url_imagen)) {
      if (servicio.url_imagen.startsWith("http")) {
        imagen = servicio.url_imagen;
      } else {
        imagen = baseUrl + servicio.url_imagen;
      }
    }
    return {
      titulo: servicio.nombre_servicio || "",
      horario: servicio.horario || "",
      descripcion: servicio.descripcion || "",
      imagen,
      precio: servicio.costo || "",
    };
  });
}
