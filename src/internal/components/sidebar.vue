<template>
  <aside
    class="fixed top-0 left-0 h-screen z-50 transition-all duration-300 shadow-lg flex flex-col"
    :class="[
      'bg-gradient-to-b from-[#1C9A82] to-[#157a67] overflow-x-hidden',
      isExpanded ? 'w-[250px]' : 'w-[60px]',
    ]"
    @mouseenter="expandSidebar"
    @mouseleave="collapseSidebar"
  >
    <div class="flex items-center border-b border-white/10 px-4 py-5">
      <div class="user-info flex items-center gap-3">
        <img
          :src="
            (user && user.foto_url) ||
            '/src/assets/images/medico_cardiologo.png'
          "
          alt="medico cardiologo"
          class="logo rounded-full w-12 h-12 object-cover"
        />
        <div
          class="text-white whitespace-nowrap overflow-hidden transition-all duration-300"
          :class="isExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'"
        >
          <h3 class="text-lg font-bold leading-tight mb-0.5">
            {{
              (user &&
                (user.nombre
                  ? user.nombre + " " + (user.apellido || "")
                  : user.nombre_completo)) ||
              "Usuario"
            }}
          </h3>
          <p class="text-xs opacity-80">
            {{ user && (user.ocupacion || "")
            }}<span v-if="user && user.especialidad">
              · {{ user.especialidad }}</span
            >
          </p>
        </div>
      </div>
    </div>
    <ul class="pt-4">
      <li v-for="item in menuItems" :key="item.text">
        <router-link
          :to="item.route"
          class="flex items-center px-5 py-3 text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 relative whitespace-nowrap"
          :class="[item.active ? 'bg-white/15 text-white' : '', 'group']"
        >
          <span
            class="w-6 h-6 flex items-center justify-center mr-4 flex-shrink-0"
          >
            <component :is="item.icon" class="w-6 h-6" aria-hidden="true" />
          </span>
          <span
            class="font-medium transition-opacity duration-300"
            :class="isExpanded ? 'opacity-100' : 'opacity-0'"
            >{{ item.text }}</span
          >
        </router-link>
      </li>
    </ul>
    <div
      class="mt-auto w-full border-t border-white/10 bg-gradient-to-b from-transparent to-[#157a67]"
    >
      <button
        @click="logout"
        class="flex items-center w-full px-5 py-3 text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 logout-item"
      >
        <span
          class="w-6 h-6 flex items-center justify-center mr-4 flex-shrink-0"
        >
          <component
            :is="BackspaceIcon"
            class="w-6 h-6 text-red-500"
            aria-hidden="true"
          />
        </span>
        <span
          class="font-medium transition-opacity duration-300"
          :class="isExpanded ? 'opacity-100' : 'opacity-0'"
          >Cerrar sesión</span
        >
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "../../store/user";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";
import {
  HomeIcon,
  FolderIcon,
  ClockIcon,
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  CurrencyDollarIcon,
  BackspaceIcon,
} from "@heroicons/vue/24/outline";

const router = useRouter();
const isExpanded = ref(false);
const isMobile = ref(false);
const userStore = useUserStore();
const { user } = storeToRefs(userStore);

const expandSidebar = () => {
  if (!isMobile.value) isExpanded.value = true;
};
const collapseSidebar = () => {
  if (!isMobile.value) isExpanded.value = false;
};

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768;
  if (!isMobile.value) isExpanded.value = false;
};

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

const menuItems = ref([
  {
    text: "Inicio",
    route: "/internal",
    icon: HomeIcon,
    active: true,
  },
  {
    text: "Expedientes",
    route: "/internal/expedientes",
    icon: FolderIcon,
    active: false,
  },
  {
    text: "Historial médico",
    route: "/internal/historia-clinica",
    icon: ClockIcon,
    active: false,
  },
  {
    text: "Exámenes clínicos",
    route: "/internal/examenes-clinicos",
    icon: DocumentTextIcon,
    active: false,
  },
  {
    text: "Receta médica",
    route: "/internal/recetas",
    icon: ClipboardDocumentListIcon,
    active: false,
  },
  {
    text: "Cobros y facturación",
    route: "/internal/cobros",
    icon: CurrencyDollarIcon,
    active: false,
  },
  {
    text: "Configuración",
    route: "/internal/configuracion",
    icon: Cog6ToothIcon,
    active: false,
  },
]);

function logout() {
  // Aquí podrías limpiar el estado de autenticación si lo tienes
  router.push("/");
}
</script>

<style scoped>
/* Solo estilos mínimos para compatibilidad, el resto lo maneja Tailwind */
@media (max-width: 768px) {
  aside {
    width: 60px !important;
    z-index: 1000;
  }
}
</style>
