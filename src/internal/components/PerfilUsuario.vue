<template>
  <div class="flex items-center gap-3">
    <div v-if="loading" class="text-sm text-gray-500">Cargando...</div>
    <div
      v-else-if="!perfil || Object.keys(perfil).length === 0"
      class="text-sm text-gray-400"
    >
      &nbsp;
    </div>
    <div v-else class="flex items-center gap-3">
      <img
        :src="perfil.foto_url || '/src/assets/images/medico_cardiologo.png'"
        alt="Avatar"
        class="w-12 h-12 rounded-full object-cover border"
      />
      <div>
        <div class="font-semibold text-sm">{{ nombreCompleto }}</div>
        <div class="text-xs text-gray-500">
          {{ ocupacionText
          }}<span v-if="especialidadText"> · {{ especialidadText }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { getPerfilUsuario } from "../../services/usuariosService";
import { useUserStore } from "../../store/user";

const perfil = ref({});
const loading = ref(true);
const error = ref(false);
const userStore = useUserStore();

const nombreCompleto = computed(() => {
  if (!perfil.value) return "";
  if (perfil.value.nombre && perfil.value.apellido)
    return `${perfil.value.nombre} ${perfil.value.apellido}`;
  return perfil.value.nombre || perfil.value.nombre_completo || "";
});

const ocupacionText = computed(() => {
  const p = perfil.value || {};
  return (
    p.ocupacion ||
    (p.ocupacion && p.ocupacion.nombre) ||
    p.profesion ||
    p.puesto ||
    (p.id_ocupacion ? `Ocupación #${p.id_ocupacion}` : "") ||
    ""
  );
});

const especialidadText = computed(() => {
  const p = perfil.value || {};
  return (
    p.especialidad ||
    (p.especialidades &&
      p.especialidades[0] &&
      (p.especialidades[0].nombre || p.especialidades[0].especialidad)) ||
    p.especialidad_nombre ||
    ""
  );
});

onMounted(async () => {
  // Si el store ya tiene el usuario, usarlo y evitar llamada adicional
  if (userStore.user) {
    perfil.value = userStore.user;
    loading.value = false;
    return;
  }

  // Si no hay token, no intentamos cargar el perfil (evitamos 401 ruidoso)
  const token = localStorage.getItem("token") || userStore.token;
  if (!token) {
    loading.value = false;
    return;
  }

  loading.value = true;
  try {
    const data = await getPerfilUsuario();
    perfil.value = data || {};
    // Guardar en store para evitar futuras recargas
    userStore.setUser(perfil.value);
  } catch (e) {
    perfil.value = {};
    console.debug(
      "Perfil no disponible (posible 401):",
      e?.response?.status || e
    );
  }
  loading.value = false;
});
</script>

<style scoped>
.font-semibold {
  font-weight: 600;
}
</style>
